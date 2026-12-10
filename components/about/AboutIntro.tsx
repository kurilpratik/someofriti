import Image from "next/image";
import { Fragment } from "react";

/**
 * The copy as columns → paragraphs → lines, broken exactly where the design
 * breaks them. From `xl` up each line is its own row; below that the lines
 * run together and wrap naturally.
 */
const COPY = [
  [
    [
      "I’m an independent designer and art director with a decade of experience",
      "across identity, visual systems and brand storytelling. I’m particularly",
      "drawn to things that don’t quite exist yet — an abstract thought, a",
      "complicated brief, or a brand finding its feet.",
    ],
    [
      "My work sits somewhere between structure and instinct. I like things to be",
      "considered, intentional and built to last — at least until they stop making",
      "sense or need a little makeover.",
    ],
    [
      "I come from the belief that nothing lasts forever *(a philosophy honours",
      "degree will do that to you).* Design and language evolve, but purpose,",
      "values and intent give a brand something steady to stand on.",
    ],
  ],
  [
    [
      "I almost always begin with structure, but leave plenty of room for fluidity.",
      "One establishes what a brand needs to be; the other explores what it could",
      "become.",
    ],
    [
      "Over the years, I’ve worked across luxury, hospitality, FMCG, culture,",
      "technology and the arts, alongside founders, creative teams and",
      "organisations of varying scales.",
    ],
    [
      "Outside of work, I’m particularly fond of wholesome soups and boxing.",
      "I’d like to think both find their way into my work — something with",
      "substance, something with warmth, and occasionally, something with a",
      "little **pow!**",
    ],
  ],
];

/** Lines the design ends early on purpose, kept as breaks from `md` up. */
const HARD_BREAKS = new Set([
  "Outside of work, I’m particularly fond of wholesome soups and boxing.",
]);

/**
 * Star placements over the portrait, as percentages of the 2800×1104 frame.
 * Each box is the star's slot; red-star.svg is padded 5% inside it so the
 * star fills ~90% of the box. `left` and `top` are the box's corner, not the
 * star's tip, and can go negative or past 100% so a star breaks the frame.
 * `spin` is the hover turn — neighbours go opposite ways so they read as a
 * group rather than one rigid pattern.
 */
const STARS = [
  // Large star breaking out of the top edge, over the sea.
  { left: "70.8%", top: "-12.8%", width: "19%", rotate: "0deg", spin: "group-hover:rotate-180" },
  // Over the bottom-left edge, by the path.
  { left: "14.1%", top: "60.5%", width: "17.6%", rotate: "-8deg", spin: "group-hover:-rotate-180" },
  // Small one sitting on the bottom-right edge.
  { left: "83.2%", top: "90.3%", width: "6.9%", rotate: "6deg", spin: "group-hover:rotate-180" },
];

/**
 * The top of /about: the portrait with its red stars across the full
 * container width, then "Hello," and two equal columns of copy.
 */
export default function AboutIntro() {
  return (
    <section className="text-brand-ivory bg-black">
      <div className="page-container @container pt-16 pb-16 sm:pt-20 lg:pt-28 lg:pb-24">
        {/*
          The photo is clipped by its own wrapper; the stars sit on the outer
          frame so they can break past the photo's edges.
        */}
        <div className="group relative aspect-[2800/1104] w-full">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/about-2.webp"
              alt="Riti Wig standing on a seaside path beside a concrete wall, with cliffs and rocks behind her"
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>

          {/* The span holds the resting tilt; the image inside spins on
              hover, so the two rotations don't fight over `rotate`. */}
          {STARS.map((star) => (
            <span
              key={`${star.left}-${star.top}`}
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: star.left,
                top: star.top,
                width: star.width,
                rotate: star.rotate,
              }}
            >
              <Image
                src="/images/logo/red-star.svg"
                alt=""
                width={76}
                height={76}
                unoptimized
                className={`block h-auto w-full p-[5%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${star.spin}`}
              />
            </span>
          ))}
        </div>

        <h1 className="font-ivy-ora mt-14 text-[clamp(3.25rem,7.8vw,7rem)] leading-[0.95] font-normal italic sm:mt-16 lg:mt-20 xl:text-[9.85cqw]">
          Hello,
        </h1>

        {/*
          Measured off the design, where the content is 1137px wide: 14.6px
          type on 1.7 leading, one blank line between paragraphs, and a ~61px
          gutter (5.4%) between two equal columns. From `xl` up the type is
          sized in container units (14.6 / 1137 = 1.284cqw) so it scales with
          the content width, and the design's line breaks are set explicitly
          (with `nowrap`, so sub-pixel rounding can't push a word down).
        */}
        <div className="body-copy mt-8 grid gap-y-[1lh] text-[0.95rem] text-pretty sm:text-[1rem] md:grid-cols-2 md:gap-x-[5.4%] md:text-[0.9125rem] md:leading-[1.7] md:text-wrap lg:mt-10 xl:text-[1.284cqw] xl:whitespace-nowrap [&_p+p]:mt-[1lh]">
          {COPY.map((column, c) => (
            <div key={c}>
              {column.map((lines, p) => (
                <p key={p}>
                  {lines.map((line, l) => (
                    <Fragment key={l}>
                      {l > 0 && (
                        <>
                          {" "}
                          <br
                            className={
                              HARD_BREAKS.has(lines[l - 1])
                                ? "max-md:hidden"
                                : "hidden xl:inline"
                            }
                          />
                        </>
                      )}
                      {line}
                    </Fragment>
                  ))}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
