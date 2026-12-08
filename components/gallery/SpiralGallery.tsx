"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Pause,
  Play,
  SlidersHorizontal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Tag } from "@/components/ui/Tag";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { SpiralCanvas, type SpiralCanvasHandle } from "./SpiralCanvas";
import type { SpiralConfig, SpiralItem } from "./types";

interface SpiralGalleryProps {
  items: SpiralItem[];
  config?: Partial<SpiralConfig>;
}

export function SpiralGallery({ items, config }: SpiralGalleryProps) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const canvasHandleRef = useRef<SpiralCanvasHandle>(null);

  const boundedItems = useMemo(() => items.slice(0, 20), [items]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sensitivity, setSensitivity] = useState(1);
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);
  const [showStaticFallback, setShowStaticFallback] = useState(false);

  const effectivePlaying = isPlaying && !reducedMotion;
  const activeItem = boundedItems[activeIndex] ?? boundedItems[0];

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleCardActivate = useCallback(
    (item: SpiralItem) => {
      router.push(`/work/${item.slug}`);
    },
    [router]
  );

  if (boundedItems.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Main 3D Orbital Stage or Accessible Static Fallback */}
      {canvasUnavailable || showStaticFallback ? (
        <div
          role="region"
          aria-label="Selected Works static gallery fallback"
          className="grid grid-cols-1 gap-4 border border-border-subtle bg-bg-secondary p-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {boundedItems.map((item, idx) => (
            <Link
              key={item.id}
              href={`/work/${item.slug}`}
              className="group border border-border-subtle bg-bg-primary p-3 transition-colors hover:border-accent"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.frameLabel}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {String(idx + 1).padStart(2, "0")} · {item.category}
                  </p>
                  <p className="mt-1 truncate font-display text-sm font-semibold uppercase text-text-primary">
                    {item.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-text-secondary transition-colors group-hover:text-accent" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <SpiralCanvas
          ref={canvasHandleRef}
          items={boundedItems}
          config={config}
          isPlaying={effectivePlaying}
          sensitivity={sensitivity}
          reducedMotion={reducedMotion}
          onActiveIndexChange={setActiveIndex}
          onCardActivate={handleCardActivate}
          onTogglePlay={handleTogglePlay}
          onCanvasUnavailable={() => setCanvasUnavailable(true)}
        />
      )}

      {/* Interactive Project Explorer HUD */}
      <div className="border border-border-subtle bg-bg-secondary">
        {/* Top Explorer Row: Active Project Specs & Actions */}
        <div className="grid grid-cols-1 gap-5 border-b border-border-subtle p-4 sm:gap-6 sm:p-5 lg:grid-cols-12 lg:items-center lg:p-6">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(boundedItems.length).padStart(2, "0")}
                  </span>
                  <span className="text-border-subtle" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
                    {activeItem.category}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
                    · {activeItem.year}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-text-primary md:text-3xl">
                  {activeItem.title}
                </h3>

                <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                  {activeItem.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeItem.technologies.slice(0, 6).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href={`/work/${activeItem.slug}`}
              className="inline-flex w-full items-center justify-center gap-2 border border-accent bg-accent px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink transition-colors duration-200 hover:bg-[#e4ff7a] sm:w-auto"
            >
              <span>Explore Case Study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {activeItem.github && (
              <a
                href={activeItem.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-border-subtle bg-bg-primary px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Control Row: Direct Orbital Jump Rail + Playback Controls */}
        <div className="flex flex-col gap-4 px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          {/* Direct 01..08 Orbital Object Selector */}
          <div
            role="tablist"
            aria-label="Jump to project object in 3D spiral"
            className="flex flex-wrap items-center gap-1.5"
          >
            {boundedItems.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  title={item.title}
                  onClick={() => {
                    setActiveIndex(idx);
                    canvasHandleRef.current?.focusIndex(idx);
                  }}
                  disabled={canvasUnavailable || showStaticFallback}
                  className={cn(
                    "h-9 min-w-9 border px-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer disabled:opacity-40 sm:h-8 sm:min-w-8",
                    isCurrent
                      ? "border-accent bg-accent text-accent-ink font-semibold"
                      : "border-border-subtle bg-bg-primary text-text-secondary hover:border-text-primary hover:text-text-primary"
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </button>
              );
            })}
          </div>

          {/* Step, Autoplay, Sensitivity & View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => canvasHandleRef.current?.stepPrev()}
                disabled={canvasUnavailable || showStaticFallback}
                aria-label="Previous project object"
                className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-primary text-text-primary transition-colors hover:border-accent hover:text-accent disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={canvasUnavailable || showStaticFallback || reducedMotion}
                aria-label={effectivePlaying ? "Pause spiral orbit" : "Resume spiral orbit"}
                className="inline-flex h-9 items-center gap-2 border border-border-subtle bg-bg-primary px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-accent hover:text-accent disabled:opacity-40 cursor-pointer"
              >
                {effectivePlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Orbit</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => canvasHandleRef.current?.stepNext()}
                disabled={canvasUnavailable || showStaticFallback}
                aria-label="Next project object"
                className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-primary text-text-primary transition-colors hover:border-accent hover:text-accent disabled:opacity-40 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <label className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
              <SlidersHorizontal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="sr-only">Orbit sensitivity</span>
              <input
                type="range"
                min={0.4}
                max={2}
                step={0.1}
                value={sensitivity}
                onChange={(event) => setSensitivity(Number(event.target.value))}
                disabled={canvasUnavailable || showStaticFallback}
                aria-label="Spiral orbit sensitivity"
                className="h-1 w-20 cursor-pointer accent-[#D7FF48]"
              />
              <span className="w-8 text-right text-text-primary">
                {sensitivity.toFixed(1)}x
              </span>
            </label>

            {!canvasUnavailable && (
              <button
                type="button"
                onClick={() => setShowStaticFallback((prev) => !prev)}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline cursor-pointer"
              >
                {showStaticFallback ? "3D Spiral View" : "Grid View"}
              </button>
            )}
          </div>
        </div>
      </div>

      {reducedMotion && !showStaticFallback && (
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
          Reduced motion preference detected — auto-orbit paused. Use index buttons or arrow keys to explore projects.
        </p>
      )}
    </div>
  );
}
