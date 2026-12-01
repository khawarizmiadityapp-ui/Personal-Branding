import type { ProjectedCard, SpiralConfig, SpiralItem } from "./types";

/**
 * Pure 3D tilted orbital helix geometry & perspective projection for Canvas 2D.
 * Creates a sweeping spatial ribbon where every project behaves like a banked 3D object
 * with subtle cursor-reactive orbital camera parallax.
 */
export class SpiralGeometry {
  computeResponsiveConfig(
    base: SpiralConfig,
    viewportWidth: number,
    viewportHeight: number
  ): SpiralConfig {
    const minDim = Math.min(viewportWidth, viewportHeight);
    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

    const scaleFactor = isMobile
      ? Math.max(0.56, Math.min(0.74, viewportWidth / 500))
      : isTablet
        ? Math.max(0.76, Math.min(0.92, viewportWidth / 940))
        : Math.max(0.94, Math.min(1.16, minDim / 620));

    return {
      ...base,
      photoWidth: Math.round(base.photoWidth * scaleFactor),
      spiralRadius: Math.round(
        Math.min(
          base.spiralRadius * scaleFactor,
          viewportWidth * (isMobile ? 0.35 : 0.33)
        )
      ),
      turnHeight: Math.round(
        Math.min(base.turnHeight * scaleFactor, viewportHeight * 0.56)
      ),
      perspective: Math.round(base.perspective * Math.max(0.78, scaleFactor)),
    };
  }

  projectItems(
    items: SpiralItem[],
    phase: number,
    timeSec: number,
    viewportWidth: number,
    viewportHeight: number,
    config: SpiralConfig,
    orbitX = 0,
    orbitY = 0,
    hoveredIndex: number | null = null
  ): { cards: ProjectedCard[]; activeIndex: number } {
    const count = items.length;
    if (count === 0) {
      return { cards: [], activeIndex: 0 };
    }

    const totalArc = count * config.imageSpacing;
    const halfArc = totalArc * 0.5;
    const centerX = viewportWidth * 0.5 + orbitX * 18;
    const centerY = viewportHeight * 0.5 + orbitY * 14;
    const baseHeight = config.photoWidth / config.photoAspectRatio;

    // Combined orbital pitch (X) and diagonal spatial roll (Z) inspired by 3D orbital sculptures
    const pitchX = config.tilt + orbitY * 0.14;
    const rollZ = -0.22 + orbitX * 0.08;
    const cosPitch = Math.cos(pitchX);
    const sinPitch = Math.sin(pitchX);
    const cosRoll = Math.cos(rollZ);
    const sinRoll = Math.sin(rollZ);

    const cards: ProjectedCard[] = [];
    let bestFocusScore = -Infinity;
    let activeIndex = 0;

    for (let i = 0; i < count; i++) {
      // Wrap angular offset continuously into [-halfArc, +halfArc]
      let rawTheta = i * config.imageSpacing - phase;
      rawTheta = ((((rawTheta + halfArc) % totalArc) + totalArc) % totalArc) - halfArc;

      const theta = rawTheta;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // 3D helix coordinates
      const x0 = sinT * config.spiralRadius;
      const waveOffset = Math.sin(theta * 1.6 + timeSec * 0.85) * config.waveAmplitude;
      const y0 = (theta / (Math.PI * 2)) * config.turnHeight + waveOffset;
      const z0 = cosT * config.spiralRadius * config.spiralDepth;

      // Apply diagonal Z-roll for sweeping spatial ribbon silhouette
      const x1 = x0 * cosRoll - y0 * sinRoll;
      const y1 = x0 * sinRoll + y0 * cosRoll;
      const z1 = z0;

      // Apply camera X-pitch for depth elevation
      const x3d = x1;
      const y3d = y1 * cosPitch - z1 * sinPitch;
      const z3d = y1 * sinPitch + z1 * cosPitch;

      const isHovered = hoveredIndex === i && cosT > 0.1;

      // Perspective camera projection (hover gently lifts the object toward viewer)
      const hoverZBoost = isHovered ? 58 : 0;
      const cameraDistance = config.perspective + config.spiralRadius * 1.15;
      const denom = Math.max(140, cameraDistance - (z3d + hoverZBoost));
      const scale = config.perspective / denom;

      const screenX = centerX + x3d * scale;
      const screenY = centerY + y3d * scale - (isHovered ? 6 : 0);

      // Foreshorten width smoothly as each visual object banks around the spiral limb
      const absCos = Math.abs(cosT);
      const foreshortenX = 0.34 + 0.66 * Math.pow(absCos, 0.68);
      const width = config.photoWidth * scale * foreshortenX;
      const height = baseHeight * scale;

      // Natural 3D banking roll angle along the orbital ribbon (levels out when focused front-center)
      const focusFlatten = Math.pow(Math.max(0, cosT), 2.2);
      const rotation = (rollZ * 0.65 - sinT * 0.14) * (1 - focusFlatten * 0.72);

      // Depth normalized [-1, 1]
      const depth = Math.max(-1, Math.min(1, cosT));
      const isFront = cosT >= 0;

      // Smooth fade near top/bottom vertical bounds
      const verticalNorm = Math.min(1, Math.abs(theta) / Math.max(0.01, halfArc));
      const verticalFade = 1 - Math.pow(Math.max(0, (verticalNorm - 0.64) / 0.36), 1.75);

      const depthOpacity = isFront
        ? 0.56 + 0.44 * Math.pow(cosT, 0.6)
        : config.backFaceOpacity + (0.56 - config.backFaceOpacity) * Math.pow(1 + cosT, 1.45);

      const opacity = Math.max(0.05, Math.min(1, depthOpacity * verticalFade));

      // REEL FLUX Edge Zone: peaks at left/right helix limbs
      const limbProximity = Math.max(0, 1 - absCos / 0.56);
      const edgeZone = Math.pow(limbProximity, 1.4) * verticalFade;
      const edgeSide: -1 | 1 = sinT >= 0 ? 1 : -1;

      // Screen-space tangent direction along the tilted ribbon
      const tx0 = cosT * config.spiralRadius;
      const ty0 = config.turnHeight / (Math.PI * 2);
      const tx = tx0 * cosRoll - ty0 * sinRoll;
      const ty = tx0 * sinRoll + ty0 * cosRoll;
      const tLen = Math.hypot(tx, ty) || 1;

      // Focus score: closest to front-center (theta = 0)
      const focusScore = cosT - Math.abs(theta) * 0.65;
      if (focusScore > bestFocusScore) {
        bestFocusScore = focusScore;
        activeIndex = i;
      }

      cards.push({
        index: i,
        item: items[i],
        theta,
        screenX,
        screenY,
        width,
        height,
        foreshortenX,
        rotation,
        scale,
        depth,
        opacity,
        edgeZone,
        edgeSide,
        tangentX: tx / tLen,
        tangentY: ty / tLen,
        isFront,
        isFocused: false,
        isHovered,
      });
    }

    for (const card of cards) {
      if (card.index === activeIndex) {
        card.isFocused = true;
      }
    }

    // Painter's algorithm: far objects first, front/hovered objects last
    cards.sort((a, b) => {
      if (a.isHovered !== b.isHovered) return a.isHovered ? 1 : -1;
      return a.depth - b.depth;
    });

    return { cards, activeIndex };
  }
}
