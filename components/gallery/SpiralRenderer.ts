import { EdgeEffects } from "./EdgeEffects";
import type { ImageLoader } from "./ImageLoader";
import type { ProjectedCard, SpiralConfig } from "./types";

interface AmbientParticle {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  size: number;
  alpha: number;
  depth: number; // parallax multiplier
}

function createAmbientParticles(count: number): AmbientParticle[] {
  const particles: AmbientParticle[] = [];
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    particles.push({
      x: nextRand(),
      y: nextRand(),
      size: 0.7 + nextRand() * 1.4,
      alpha: 0.12 + nextRand() * 0.34,
      depth: 0.3 + nextRand() * 1.1,
    });
  }
  return particles;
}

/**
 * Spatial Canvas 2D renderer for the 3D Orbital Spiral Reel.
 * Renders ambient depth dust, intersecting 3D orbital wireframe rings,
 * banked depth-sorted project slabs, REEL FLUX edge treatments, and focus reticles.
 */
export class SpiralRenderer {
  private edgeEffects = new EdgeEffects();
  private particles = createAmbientParticles(64);

  render(
    ctx: CanvasRenderingContext2D,
    viewportWidth: number,
    viewportHeight: number,
    cards: ProjectedCard[],
    velocity: number,
    config: SpiralConfig,
    imageLoader: ImageLoader,
    activeIndex: number,
    totalItems: number,
    orbitX = 0,
    orbitY = 0
  ) {
    ctx.clearRect(0, 0, viewportWidth, viewportHeight);

    this.renderSpatialBackdrop(
      ctx,
      viewportWidth,
      viewportHeight,
      config,
      orbitX,
      orbitY
    );

    // Render depth-sorted 3D project objects (back -> front)
    for (const card of cards) {
      this.renderCard(ctx, card, velocity, config, imageLoader);
    }

    this.renderCornerLabels(
      ctx,
      viewportWidth,
      viewportHeight,
      config,
      activeIndex,
      totalItems
    );
  }

  private renderSpatialBackdrop(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    config: SpiralConfig,
    orbitX: number,
    orbitY: number
  ) {
    const cx = w * 0.5 + orbitX * 16;
    const cy = h * 0.5 + orbitY * 12;

    // Subtle deep-space ambient core glow
    const bgGrad = ctx.createRadialGradient(
      cx,
      cy,
      18,
      cx,
      cy,
      Math.max(w, h) * 0.62
    );
    bgGrad.addColorStop(0, "rgba(32, 36, 44, 0.52)");
    bgGrad.addColorStop(0.45, "rgba(16, 18, 23, 0.28)");
    bgGrad.addColorStop(1, "rgba(9, 10, 12, 0)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle spatial particle dust with pointer parallax
    ctx.save();
    for (const p of this.particles) {
      const px = ((p.x * w - orbitX * 18 * p.depth) % w + w) % w;
      const py = ((p.y * h - orbitY * 14 * p.depth) % h + h) % h;
      ctx.fillStyle = `rgba(242, 242, 237, ${p.alpha.toFixed(2)})`;
      ctx.fillRect(px, py, p.size, p.size);
    }
    ctx.restore();

    // Fine horizon & diagonal telemetry axes
    ctx.save();
    ctx.strokeStyle = "rgba(40, 43, 48, 0.45)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(24, cy);
    ctx.lineTo(w - 24, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, 28);
    ctx.lineTo(cx, h - 28);
    ctx.stroke();

    // Intersecting 3D orbital wireframe rings inspired by spatial design sculptures
    const ringRadius = Math.min(config.spiralRadius * 0.88, Math.min(w, h) * 0.42);
    const ringTilts = [
      { rx: ringRadius, ry: ringRadius * 0.36, rot: -0.26 + orbitX * 0.08, dash: [3, 6], alpha: 0.42 },
      { rx: ringRadius * 0.86, ry: ringRadius * 0.58, rot: 0.44 - orbitY * 0.08, dash: [], alpha: 0.26 },
      { rx: ringRadius * 0.64, ry: ringRadius * 0.64, rot: 0, dash: [2, 8], alpha: 0.22 },
    ];

    for (const ring of ringTilts) {
      ctx.save();
      ctx.strokeStyle = `rgba(242, 242, 237, ${ring.alpha})`;
      ctx.setLineDash(ring.dash);
      ctx.beginPath();
      ctx.ellipse(cx, cy, ring.rx, ring.ry, ring.rot, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Small orbital reticles on left and right margins
    const drawReticle = (rx: number, ry: number) => {
      ctx.strokeStyle = "rgba(161, 164, 170, 0.4)";
      ctx.beginPath();
      ctx.arc(rx, ry, 6, 0, Math.PI * 2);
      ctx.stroke();
    };
    if (w >= 540) {
      drawReticle(24, cy);
      drawReticle(w - 24, cy);
    }

    ctx.restore();
  }

  private renderCard(
    ctx: CanvasRenderingContext2D,
    card: ProjectedCard,
    velocity: number,
    config: SpiralConfig,
    imageLoader: ImageLoader
  ) {
    if (card.width < 6 || card.height < 6 || card.opacity < 0.02) return;

    const entry = imageLoader.get(card.item.src);
    const img = entry.status === "loaded" ? entry.image : null;

    // 1. REEL FLUX Motion Smear (world-space trailing passes)
    this.edgeEffects.renderMotionSmear(ctx, card, img, velocity, config);

    const halfW = card.width * 0.5;
    const halfH = card.height * 0.5;

    ctx.save();
    ctx.translate(card.screenX, card.screenY);
    ctx.rotate(card.rotation);
    ctx.globalAlpha = card.opacity;

    // Subtle layered 3D slab shadow/bevel depth for front-facing visual objects
    if (card.isFront) {
      const slabOffsetX = -card.edgeSide * Math.max(2, 5 * card.scale);
      const slabOffsetY = Math.max(3, 7 * card.scale);
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.fillRect(-halfW + slabOffsetX, -halfH + slabOffsetY, card.width, card.height);
    }

    // Surface base
    ctx.fillStyle = config.accentColors.surface;
    ctx.fillRect(-halfW, -halfH, card.width, card.height);

    // Draw image (cover crop) or editorial fallback
    if (img) {
      this.drawCoverImage(ctx, img, -halfW, -halfH, card.width, card.height);
    } else {
      this.drawFallbackCard(ctx, -halfW, -halfH, card, entry.status === "error", config);
    }

    // Subtle dark tonal veil on far-facing objects so front objects command attention
    if (!card.isFront) {
      ctx.fillStyle = `rgba(9, 10, 12, ${(0.54 * (1 - (card.depth + 1) * 0.5)).toFixed(3)})`;
      ctx.fillRect(-halfW, -halfH, card.width, card.height);
    }

    // Crisp editorial border (lime accent on focused or hovered object)
    const isHighlighted = card.isFocused || card.isHovered;
    ctx.strokeStyle = isHighlighted
      ? config.accentColors.primary
      : card.isFront
        ? "rgba(242, 242, 237, 0.28)"
        : config.accentColors.border;
    ctx.lineWidth = isHighlighted ? 1.6 : 1;
    ctx.strokeRect(-halfW, -halfH, card.width, card.height);

    // Corner focus brackets on focused/hovered object
    if (isHighlighted && card.width > 90) {
      const b = Math.min(14, card.width * 0.08);
      const pad = 6;
      ctx.strokeStyle = config.accentColors.primary;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(-halfW - pad, -halfH - pad + b);
      ctx.lineTo(-halfW - pad, -halfH - pad);
      ctx.lineTo(-halfW - pad + b, -halfH - pad);
      // Top-right
      ctx.moveTo(halfW + pad - b, -halfH - pad);
      ctx.lineTo(halfW + pad, -halfH - pad);
      ctx.lineTo(halfW + pad, -halfH - pad + b);
      // Bottom-left
      ctx.moveTo(-halfW - pad, halfH + pad - b);
      ctx.lineTo(-halfW - pad, halfH + pad);
      ctx.lineTo(-halfW - pad + b, halfH + pad);
      // Bottom-right
      ctx.moveTo(halfW + pad - b, halfH + pad);
      ctx.lineTo(halfW + pad, halfH + pad);
      ctx.lineTo(halfW + pad, halfH + pad - b);
      ctx.stroke();
    }

    // Bottom metadata strip on front-facing objects
    if (card.isFront && card.width > 100) {
      const stripH = Math.min(38, card.height * 0.25);
      const grad = ctx.createLinearGradient(0, halfH - stripH * 1.5, 0, halfH);
      grad.addColorStop(0, "rgba(9, 10, 12, 0)");
      grad.addColorStop(1, "rgba(9, 10, 12, 0.92)");
      ctx.fillStyle = grad;
      ctx.fillRect(-halfW, halfH - stripH * 1.5, card.width, stripH * 1.5);

      const fontSize = Math.max(9, Math.min(11, Math.round(10 * card.scale)));
      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillStyle = isHighlighted
        ? config.accentColors.primary
        : config.accentColors.textPrimary;
      ctx.textBaseline = "bottom";
      ctx.textAlign = "left";
      ctx.fillText(
        `${String(card.index + 1).padStart(2, "0")} · ${card.item.title.toUpperCase()}`,
        -halfW + 10,
        halfH - 8,
        Math.max(20, card.width - 20)
      );
    }

    ctx.restore();

    // 2. REEL FLUX Chromatic Fringe
    this.edgeEffects.renderChromaticFringe(ctx, card, velocity, config);

    // 3. REEL FLUX Edge Flare
    this.edgeEffects.renderEdgeFlare(ctx, card, velocity, config);
  }

  private drawCoverImage(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number
  ) {
    const imgW = img.naturalWidth || img.width || 1200;
    const imgH = img.naturalHeight || img.height || 840;
    const targetRatio = w / h;
    const sourceRatio = imgW / imgH;

    let sx = 0;
    let sy = 0;
    let sw = imgW;
    let sh = imgH;

    if (sourceRatio > targetRatio) {
      sw = imgH * targetRatio;
      sx = (imgW - sw) * 0.5;
    } else {
      sh = imgW / targetRatio;
      sy = (imgH - sh) * 0.5;
    }

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  private drawFallbackCard(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    card: ProjectedCard,
    isError: boolean,
    config: SpiralConfig
  ) {
    ctx.fillStyle = "#12151A";
    ctx.fillRect(x, y, card.width, card.height);

    ctx.strokeStyle = config.accentColors.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + card.width, y + card.height);
    ctx.stroke();

    if (card.width > 90) {
      ctx.fillStyle = isError ? config.accentColors.primary : config.accentColors.textSecondary;
      ctx.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      ctx.fillText(
        isError ? "ASSET FALLBACK" : "LOADING OBJECT",
        x + 12,
        y + card.height * 0.5,
        Math.max(20, card.width - 24)
      );
    }
  }

  private renderCornerLabels(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    config: SpiralConfig,
    activeIndex: number,
    totalItems: number
  ) {
    const padX = w < 640 ? 16 : 24;
    const padY = w < 640 ? 18 : 22;

    ctx.save();
    ctx.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "rgba(161, 164, 170, 0.78)";

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(config.cornerLabels.topLeft, padX, padY);

    ctx.textAlign = "right";
    ctx.fillText(
      `${config.cornerLabels.topRight} · ${String(activeIndex + 1).padStart(2, "0")}/${String(totalItems).padStart(2, "0")}`,
      w - padX,
      padY
    );

    if (w >= 520) {
      ctx.textBaseline = "bottom";
      ctx.textAlign = "left";
      ctx.fillText(config.cornerLabels.bottomLeft, padX, h - padY);

      ctx.textAlign = "right";
      ctx.fillStyle = config.accentColors.primary;
      ctx.fillText(config.cornerLabels.bottomRight, w - padX, h - padY);
    }

    ctx.restore();
  }

  hitTest(cards: ProjectedCard[], x: number, y: number): ProjectedCard | null {
    for (let i = cards.length - 1; i >= 0; i--) {
      const card = cards[i];
      if (!card.isFront) continue;

      // Transform pointer into card's rotated local coordinates
      const dx = x - card.screenX;
      const dy = y - card.screenY;
      const cosR = Math.cos(-card.rotation);
      const sinR = Math.sin(-card.rotation);
      const localX = dx * cosR - dy * sinR;
      const localY = dx * sinR + dy * cosR;

      const halfW = card.width * 0.5;
      const halfH = card.height * 0.5;
      if (
        localX >= -halfW &&
        localX <= halfW &&
        localY >= -halfH &&
        localY <= halfH
      ) {
        return card;
      }
    }
    return null;
  }
}
