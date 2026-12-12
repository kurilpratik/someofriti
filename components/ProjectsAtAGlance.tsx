"use client";

import Image from "next/image";
import Link from "next/link";
import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { RangeSlider } from "@/components/ui/be-ui-range-slider";
import { PROJECTS as PROJECT_LIST, type ProjectSummary } from "@/lib/projects";

type GridSpan = {
  col: number;
  row: number;
  colSpan: number;
  rowSpan: number;
};

type Project = ProjectSummary & {
  /** intrinsic width / height — keeps orbiting cards on their true proportions */
  aspect: number;
  /**
   * Desktop placement on a 4 × 3 grid of equal rows. `row` and `rowSpan` may be
   * fractional, which lets a column split its rows unevenly (a tall tile over a
   * short one) while staying aligned with the gaps of its neighbours.
   */
  grid: GridSpan;
  /** Placement on the 2-column phone grid. */
  compact: GridSpan;
  /** 0 = outer loop, 1 = inner loop */
  ring: 0 | 1;
  /** starting position on its loop, 0–1 */
  phase: number;
  /** card height while orbiting, as a fraction of the stage */
  size: number;
  /** `object-position` for the cropped tile. Defaults to centred. */
  position?: string;
  /**
   * Show the whole image inside a frame instead of cropping it to the tile.
   * `background` is any CSS background and should match the artwork's own edges
   * (a gradient works for artwork with more than one edge colour); `padding` is
   * the gap kept between the artwork and the tile edge.
   */
  matte?: { background: string; padding: string };
  /** Images the tile slides through, in order, in place of `src`. */
  slides?: string[];
};

type Rect = { x: number; y: number; w: number; h: number };

type Layout = Pick<
  Project,
  | "aspect"
  | "grid"
  | "compact"
  | "ring"
  | "phase"
  | "size"
  | "position"
  | "matte"
  | "slides"
>;

/**
 * Nature Morte's poster runs from the middle row into the bottom one, with
 * Regalium tucked underneath. This is where that split falls, in rows.
 */
const TALL_SPLIT = 1.42;

/** How each project sits in the grid and on the orbit, keyed by slug. */
const LAYOUT: Record<string, Layout> = {
  wallis: {
    aspect: 503 / 550,
    grid: { col: 0, row: 0, colSpan: 1, rowSpan: 1 },
    compact: { col: 0, row: 0, colSpan: 1, rowSpan: 1 },
    ring: 0,
    phase: 0,
    size: 0.22,
  },
  "bira-netflix": {
    aspect: 509 / 555,
    grid: { col: 1, row: 1, colSpan: 1, rowSpan: 1 },
    compact: { col: 1, row: 2, colSpan: 1, rowSpan: 1 },
    ring: 1,
    phase: 0.1,
    size: 0.2,
    // The cell is wider than this portrait artwork, so cropping it cut the
    // "Stranger Things" wordmark at the bottom edge.
    matte: { background: "#ef0016", padding: "6%" },
  },
  pooof: {
    aspect: 2673 / 997,
    grid: { col: 2, row: 2, colSpan: 2, rowSpan: 1 },
    compact: { col: 0, row: 5, colSpan: 2, rowSpan: 1 },
    ring: 1,
    phase: 0.3,
    size: 0.12,
    // Show the whole banner. The bands above and below continue its white
    // sketch panel and yellow pack panel, which meet 58.2% across.
    matte: {
      background: "linear-gradient(to right, #fff 58.2%, #fcf250 58.2%)",
      padding: "0",
    },
  },
  "nature-morte": {
    aspect: 524 / 734,
    grid: { col: 0, row: 1, colSpan: 1, rowSpan: TALL_SPLIT },
    compact: { col: 0, row: 2, colSpan: 1, rowSpan: 1 },
    ring: 0,
    phase: 0.25,
    size: 0.28,
    slides: [3, 2, 1, 4].map((n) => `/images/projects/nature/${n}.webp`),
  },
  "bangalore-art-weekend": {
    aspect: 504 / 552,
    grid: { col: 1, row: 0, colSpan: 1, rowSpan: 1 },
    compact: { col: 1, row: 0, colSpan: 1, rowSpan: 1 },
    ring: 0,
    phase: 0.5,
    size: 0.21,
  },
  regalium: {
    aspect: 2048 / 1536,
    grid: { col: 0, row: 1 + TALL_SPLIT, colSpan: 1, rowSpan: 2 - TALL_SPLIT },
    compact: { col: 0, row: 4, colSpan: 1, rowSpan: 1 },
    ring: 1,
    phase: 0.7,
    size: 0.2,
  },
  "sbac-law": {
    aspect: 507 / 555,
    grid: { col: 1, row: 2, colSpan: 1, rowSpan: 1 },
    compact: { col: 1, row: 4, colSpan: 1, rowSpan: 1 },
    ring: 1,
    phase: 0.5,
    size: 0.21,
  },
  "ms-kumars": {
    aspect: 5979 / 4551,
    grid: { col: 2, row: 0, colSpan: 2, rowSpan: 1 },
    compact: { col: 0, row: 1, colSpan: 2, rowSpan: 1 },
    ring: 0,
    phase: 0.75,
    size: 0.2,
  },
  qomix: {
    aspect: 1119 / 560,
    // Show the whole artwork: its near-black background fills any gap, so the
    // letterboxing is invisible and the cube is never trimmed.
    matte: { background: "#020202", padding: "0" },
    grid: { col: 2, row: 1, colSpan: 2, rowSpan: 1 },
    compact: { col: 0, row: 3, colSpan: 2, rowSpan: 1 },
    ring: 1,
    phase: 0.9,
    size: 0.13,
  },
};

// Only projects with an entry in LAYOUT get a tile, so a project can have a page
// without being in the grid.
const PROJECTS: Project[] = PROJECT_LIST.filter(
  (project) => project.slug in LAYOUT,
).map((project) => ({
  ...project,
  ...LAYOUT[project.slug],
}));

const COMPACT_BREAKPOINT = 640;
const COLS = 4;
const ROWS = 3;
const COMPACT_COLS = 2;
const COMPACT_ROWS = 6;

/**
 * The orbit is sized as if the stage had this width / height ratio, and sits at
 * the bottom of it. That keeps the loops the same size and close to the slider
 * however tall the grid is made.
 */
const ORBIT_ASPECT = 1.6;
const COMPACT_ORBIT_ASPECT = 0.62;

/**
 * Vertical centre of the orbit as a fraction of that orbit area. Sitting below
 * the middle keeps the loops close to the slider so both fit on screen.
 */
const ORBIT_CENTER_Y = 0.6;

/** Seconds for one full trip around a loop. */
const ORBIT_PERIOD = 26;

/** The two loops the cards travel on — radii are fractions of the stage. */
const RINGS = [
  { rx: 0.4, ry: 0.17, tilt: -10, direction: 1 },
  { rx: 0.31, ry: 0.13, tilt: 7, direction: 1 },
] as const;

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t));

  return x * x * (3 - 2 * x);
}

function gridRect(
  span: GridSpan,
  width: number,
  height: number,
  cols: number,
  rows: number,
  gap: number,
): Rect {
  const cellW = (width - gap * (cols - 1)) / cols;
  const cellH = (height - gap * (rows - 1)) / rows;

  return {
    x: span.col * (cellW + gap),
    y: span.row * (cellH + gap),
    w: span.colSpan * (cellW + gap) - gap,
    h: span.rowSpan * (cellH + gap) - gap,
  };
}

function orbitState(
  project: Project,
  elapsed: number,
  width: number,
  height: number,
  offsetY: number,
) {
  const ring = RINGS[project.ring];
  const angle =
    project.phase * TAU + elapsed * (TAU / ORBIT_PERIOD) * ring.direction;

  // A point on the upright ellipse, then rotated so the whole loop is tilted.
  const ex = width * ring.rx * Math.cos(angle);
  const ey = height * ring.ry * Math.sin(angle);
  const t = ring.tilt * DEG;
  const cx = width / 2 + ex * Math.cos(t) - ey * Math.sin(t);
  const cy =
    offsetY + height * ORBIT_CENTER_Y + ex * Math.sin(t) + ey * Math.cos(t);

  // The front of the loop (sin > 0) reads as nearest the viewer.
  const depth = (Math.sin(angle) + 1) / 2;
  const h = Math.min(width, height) * project.size;
  const w = h * project.aspect;

  return {
    rect: { x: cx - w / 2, y: cy - h / 2, w, h } satisfies Rect,
    depth,
  };
}

function layoutCards(
  mix: number,
  elapsed: number,
  width: number,
  height: number,
  cards: Array<HTMLElement | null>,
) {
  if (width === 0 || height === 0) return;

  const amount = smoothstep(mix);
  const compact = width < COMPACT_BREAKPOINT;
  const cols = compact ? COMPACT_COLS : COLS;
  const rows = compact ? COMPACT_ROWS : ROWS;
  const gap = compact ? 10 : 16;

  // Orbit area: a fixed-ratio band at the bottom of the (taller) stage.
  const orbitHeight = Math.min(
    height,
    width / (compact ? COMPACT_ORBIT_ASPECT : ORBIT_ASPECT),
  );
  const orbitOffsetY = height - orbitHeight;

  for (let i = 0; i < PROJECTS.length; i += 1) {
    const el = cards[i];

    if (!el) continue;

    const project = PROJECTS[i];
    const span = compact ? project.compact : project.grid;
    const grid = gridRect(span, width, height, cols, rows, gap);
    const { rect: orbit, depth } = orbitState(
      project,
      elapsed,
      width,
      orbitHeight,
      orbitOffsetY,
    );

    const x = lerp(grid.x, orbit.x, amount);
    const y = lerp(grid.y, orbit.y, amount);
    const scale = lerp(1, 0.78 + depth * 0.34, amount);

    // Cards on the front half of the loop stay fully clear; the further a card
    // travels round the back, the more it fades and greys out.
    const back = Math.min(1, Math.max(0, (0.55 - depth) / 0.55)) * amount;

    el.style.width = `${lerp(grid.w, orbit.w, amount)}px`;
    el.style.height = `${lerp(grid.h, orbit.h, amount)}px`;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    el.style.zIndex = String(Math.round(lerp(10, 1 + depth * 40, amount)));
    el.style.opacity = String(1 - back * 0.35);
    el.style.filter =
      back > 0.001
        ? `grayscale(${back * 0.85}) brightness(${1 - back * 0.3})`
        : "none";
  }
}

/** How long each slide stays put, and how long the slide across takes, in ms. */
const SLIDE_HOLD = 3200;
const SLIDE_DURATION = 800;

/**
 * Slides right to left through `slides`, looping. Each slide sits one tile-width
 * from the current one by its distance in the loop; only the slide leaving and
 * the one arriving animate, so the rest reposition off-screen unseen.
 */
function Slideshow({ slides }: { slides: string[] }) {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (reduceMotion || count < 2) return;

    const id = window.setInterval(
      () => setCurrent((index) => (index + 1) % count),
      SLIDE_HOLD + SLIDE_DURATION,
    );

    return () => window.clearInterval(id);
  }, [reduceMotion, count]);

  return (
    <>
      {slides.map((src, index) => {
        const offset = (index - current + count) % count;
        const leaving = offset === count - 1;
        const visible = offset === 0 || leaving;

        return (
          <div
            key={src}
            className="absolute inset-0"
            style={{
              transform: `translateX(${leaving ? -100 : offset * 100}%)`,
              transition: visible
                ? `transform ${SLIDE_DURATION}ms cubic-bezier(0.65, 0, 0.35, 1)`
                : "none",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              priority={index === 0}
              className="object-cover"
            />
          </div>
        );
      })}
    </>
  );
}

export default function ProjectsAtAGlance() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const sizeRef = useRef({ width: 0, height: 0 });
  const elapsedRef = useRef(0);
  const targetRef = useRef(0);
  const mixRef = useRef(0);
  const [value, setValue] = useState(0);

  const paint = useCallback(() => {
    layoutCards(
      mixRef.current,
      elapsedRef.current,
      sizeRef.current.width,
      sizeRef.current.height,
      cardRefs.current,
    );
  }, []);

  const handleChange = useCallback((next: number) => {
    targetRef.current = next / 100;
    setValue(next);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) return;

    const measure = () => {
      sizeRef.current = {
        width: stage.clientWidth,
        height: stage.clientHeight,
      };
      paint();
    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(stage);

    return () => observer.disconnect();
  }, [paint]);

  useAnimationFrame((_, delta) => {
    // Frame-rate independent easing towards the slider position, so the morph
    // glides the same way the slider thumb does.
    const step = Math.min(delta, 64);

    mixRef.current +=
      (targetRef.current - mixRef.current) * (1 - Math.exp(-step / 110));

    if (!reduceMotion) {
      // The loop spins up as the slider travels towards "Creative".
      elapsedRef.current += (step / 1000) * smoothstep(mixRef.current);
    }

    paint();
  });

  return (
    <section id="projects" className="text-brand-ivory bg-black py-20 sm:py-28">
      {/* Same container as the navbar so both line up edge to edge. */}
      <div className="page-container">
        <header className="flex w-full flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] font-light tracking-tight italic">
            Projects at a glance
          </h2>
        </header>

        <div
          ref={stageRef}
          className="relative isolate mt-10 aspect-[0.36] w-full overflow-hidden sm:mt-14 sm:aspect-[1.24]"
        >
          {PROJECTS.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`${project.title} — ${project.alt}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="focus-visible:outline-brand-primary absolute top-0 left-0 block overflow-hidden bg-black will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                transformOrigin: "center center",
                width: "25%",
                height: "33%",
              }}
            >
              {project.slides ? (
                <Slideshow slides={project.slides} />
              ) : project.srcType === "video" ? (
                <video
                  src={project.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="absolute inset-0 size-full object-cover"
                />
              ) : project.matte ? (
                <div
                  className="absolute inset-0"
                  style={{
                    background: project.matte.background,
                    padding: project.matte.padding,
                  }}
                >
                  <div className="relative size-full">
                    <Image
                      src={project.src}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      loading="eager"
                      className="object-contain"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={project.src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  loading="eager"
                  className="object-cover"
                  style={
                    project.position
                      ? { objectPosition: project.position }
                      : undefined
                  }
                />
              )}
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-146 flex-col gap-4 sm:mt-16">
          <div className="flex items-center justify-between text-[0.72rem] font-medium tracking-[0.22em] uppercase">
            <span
              className={
                value > 50
                  ? "text-muted-foreground transition-colors duration-300"
                  : "text-brand-ivory transition-colors duration-300"
              }
            >
              Structure
            </span>
            <span
              className={
                value > 50
                  ? "text-brand-ivory transition-colors duration-300"
                  : "text-muted-foreground transition-colors duration-300"
              }
            >
              Fluid
            </span>
          </div>

          <RangeSlider
            value={value}
            onValueChange={handleChange}
            step={5}
            aria-label="Shift the projects from structure to creative"
            className="**:[[role=slider]]:bg-brand-primary **:[[role=slider]]:ring-brand-primary/30 [&>div:first-of-type]:bg-brand-primary/45 h-9 **:[[role=slider]]:h-4.5"
          />

          <p className="body-copy text-brand-ivory/85 text-center text-[0.95rem]">
            Control the slider to go from structure to creative,
            <br />
            or see{" "}
            <Link
              href="/more-work"
              className="group text-brand-ivory hover:text-brand-primary focus-visible:outline-brand-primary inline-flex items-center gap-1 font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              more work
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[0.85em] transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
