"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectArchiveSectionProps {
  sectionIndex?: string;
}

export function ProjectArchiveSection({
  sectionIndex = "04",
}: ProjectArchiveSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  useGSAP(
    () => {
      const pinEl = pinContainerRef.current;
      const viewportEl = viewportRef.current;
      const trackEl = trackRef.current;
      if (!pinEl || !viewportEl || !trackEl) return;

      // Reset track transform & progress bar whenever category changes
      gsap.set(trackEl, { x: 0 });
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

        const distance = getScrollDistance();
        if (distance <= 24) {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = "scaleX(1)";
          }
          return;
        }

        gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            scrub: 0.75,
            start: "top top",
            end: () => `+=${Math.max(200, getScrollDistance())}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
            },
          },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [selectedCategory] }
  );

  const handleViewportScroll = () => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const viewportEl = viewportRef.current;
    const barEl = progressBarRef.current;
    if (!viewportEl || !barEl) return;

    const maxScroll = Math.max(1, viewportEl.scrollWidth - viewportEl.clientWidth);
    const progress = Math.min(1, Math.max(0, viewportEl.scrollLeft / maxScroll));
    barEl.style.transform = `scaleX(${progress.toFixed(4)})`;
  };

  const handleManualScroll = (direction: -1 | 1) => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    // On desktop when pinned, scroll window vertically so ScrollTrigger advances smoothly;
    // on mobile/tablet, scroll the horizontal container directly.
    if (window.innerWidth >= 1024) {
      window.scrollBy({
        top: direction * 460,
        behavior: "smooth",
      });
    } else {
      viewportEl.scrollBy({
        left: direction * Math.min(viewportEl.clientWidth * 0.85, 420),
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="works"
      ref={sectionRef}
      className="border-b border-border-subtle bg-bg-primary"
    >
      <div
        ref={pinContainerRef}
        className="flex flex-col justify-between gap-6 py-16 md:py-20 lg:min-h-svh lg:gap-0 lg:overflow-x-hidden lg:pt-20 lg:pb-6"
      >
        {/* Header + Category Filter Bar */}
        <div className="editorial-container space-y-4">
          <SectionHeader
            index={sectionIndex}
            eyebrow="Project Archive · Horizontal Reel"
            title="BUILT & EXPLORED"
            description="Swipe horizontally on mobile or scroll down on desktop to glide through all documented projects across web, mobile, and game development."
            className="pb-5 md:pb-5"
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-3"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer sm:px-3.5 sm:tracking-[0.14em]",
                    active
                      ? "border-accent text-accent-ink font-semibold"
                      : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-text-primary hover:text-text-primary"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-category-pill"
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}

            <span className="w-full pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary sm:ml-auto sm:w-auto sm:pt-0">
              {String(filteredProjects.length).padStart(2, "0")} Entries
            </span>
          </div>
        </div>

        {/* Horizontal Project Track */}
        <div className="my-auto py-2 sm:py-4">
          <div
            ref={viewportRef}
            onScroll={handleViewportScroll}
            className="snap-x snap-mandatory scroll-px-[clamp(1rem,4vw,3.5rem)] overflow-x-auto lg:snap-none lg:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              ref={trackRef}
              className="flex w-max flex-nowrap items-stretch gap-4 px-[clamp(1rem,4vw,3.5rem)] sm:gap-5 lg:gap-7 will-change-transform"
            >
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.slug}
                  className="group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col sm:w-[360px] lg:w-[370px] xl:w-[400px]"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-surface transition-colors duration-300 group-hover:border-accent/80"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(max-width: 640px) 82vw, 400px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-3 top-3">
                      <Tag accent={project.featured} className="text-[10px] px-2 py-0.5">
                        {String(idx + 1).padStart(2, "0")} · {project.category}
                      </Tag>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-3 pt-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <Link
                          href={`/work/${project.slug}`}
                          className="truncate font-display text-base font-semibold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent lg:text-lg"
                        >
                          {project.title}
                        </Link>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                          {project.year}
                        </span>
                      </div>

                      <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary lg:text-[13px]">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <Tag key={tech} className="px-2 py-0.5 text-[10px]">
                            {tech}
                          </Tag>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle/80 pt-2.5">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:text-accent"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>

                        <div className="flex items-center gap-4">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary transition-colors duration-200 hover:text-accent"
                            >
                              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Code</span>
                            </a>
                          )}
                          {project.liveDemo && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary transition-colors duration-200 hover:text-accent"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Demo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Progress Rail & Controls */}
        <div className="editorial-container flex items-center justify-between gap-6">
          <div className="flex flex-1 items-center gap-4">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary sm:inline">
              Scroll Horizontally
            </span>
            <div className="relative h-px flex-1 max-w-md bg-border-subtle overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-accent will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleManualScroll(-1)}
              aria-label="Scroll projects left"
              className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-secondary text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleManualScroll(1)}
              aria-label="Scroll projects right"
              className="inline-flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-secondary text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
