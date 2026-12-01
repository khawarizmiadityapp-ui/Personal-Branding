"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ParallaxProps {
  children: ReactNode;
  /** Vertical travel distance in pixels across the scroll range (positive moves down, negative moves up). */
  offset?: number;
  /** Optional subtle scale-in/out while scrolling (e.g. 1.06 for image inner parallax). */
  scale?: number;
  className?: string;
}

export function Parallax({
  children,
  offset = -36,
  scale,
  className,
}: ParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const target = targetRef.current;
      if (!wrapper || !target) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      gsap.fromTo(
        target,
        {
          y: -offset * 0.5,
          ...(scale ? { scale } : {}),
        },
        {
          y: offset * 0.5,
          ...(scale ? { scale: 1 } : {}),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: wrapperRef, dependencies: [offset, scale] }
  );

  return (
    <div ref={wrapperRef} className={cn(className)}>
      <div ref={targetRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
