"use client";

import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  PARALLAX_DEPTH,
  PARALLAX_DEPTH_MOBILE,
  PARALLAX_DEPTH_MOBILE_SUBTLE,
  PARALLAX_DESKTOP_QUERY,
  type ParallaxDepth,
} from "@/components/motion/config";

type ParallaxProps = {
  children: ReactNode;
  /**
   * A preset from `PARALLAX_DEPTH` or a number of px. Give neighbouring images
   * different depths and they slide past each other as the page scrolls.
   */
  depth?: ParallaxDepth | number;
  /** Layout classes for the wrapper — it takes the child's place in the layout. */
  className?: string;
  /**
   * Drift below `lg`: "minimal" (default) nearly holds still; "subtle" uses
   * `PARALLAX_DEPTH_MOBILE_SUBTLE` for a gentle but visible drift; "off"
   * holds still (pair it with a mobile-only `Reveal`).
   */
  mobile?: "minimal" | "subtle" | "off";
  /**
   * Px of drift below `lg`, in place of `mobile`. For neighbours that overlap
   * on phones, where the presets would slide one too far over the other.
   */
  mobileDepth?: number;
};

const MOBILE_DEPTHS = {
  minimal: PARALLAX_DEPTH_MOBILE,
  subtle: PARALLAX_DEPTH_MOBILE_SUBTLE,
  off: { near: 0, mid: 0, far: 0 },
} as const;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(PARALLAX_DESKTOP_QUERY);
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

/**
 * Drifts its children a little slower (or faster) than the page while they
 * cross the screen, so layered images separate into depth. Only the wrapper
 * moves; nothing is clipped or rescaled, so shadows and overlaps stay intact.
 *
 * Below the `lg` breakpoint the drift shrinks to `PARALLAX_DEPTH_MOBILE`, so
 * stacked images stay clear of each other. Disabled under
 * `prefers-reduced-motion` in globals.css.
 */
export default function Parallax({
  children,
  depth = "mid",
  className,
  mobile = "minimal",
  mobileDepth,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const mobileDepths = MOBILE_DEPTHS[mobile];
  // Px numbers shrink on mobile by the same ratio as the `far` preset.
  const range =
    !isDesktop && mobileDepth !== undefined
      ? mobileDepth
      : typeof depth === "number"
        ? isDesktop
          ? depth
          : depth * (mobileDepths.far / PARALLAX_DEPTH.far)
        : (isDesktop ? PARALLAX_DEPTH : mobileDepths)[depth];

  // Kept as a motion value so a breakpoint change re-drives the transform.
  const rangeValue = useMotionValue(range);
  useEffect(() => rangeValue.set(range), [range, rangeValue]);

  // 0 as the element's top meets the bottom of the screen, 1 as its bottom
  // leaves the top — so it rests at its true position mid-screen.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    [scrollYProgress, rangeValue],
    ([progress, r]: number[]) => (progress * 2 - 1) * r,
  );

  return (
    <motion.div
      ref={ref}
      data-scroll-motion
      className={className}
      style={{ y }}
    >
      {children}
    </motion.div>
  );
}
