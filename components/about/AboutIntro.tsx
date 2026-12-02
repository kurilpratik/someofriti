import Image from "next/image";

/**
 * Star placements over the portrait, as percentages of the 1561×692 frame.
 * Each box is the star's slot; red-star.svg is padded 5% inside it so the
 * star fills ~90% of the box, as the placements were tuned for. `left` and
 * `top` are the box's corner, not the star's tip. Tweak these to nudge.
 * `spin` is the hover turn — neighbours go opposite ways so they read as a
 * group rather than one rigid pattern.
 */
const STARS = [
  // Large star breaking out of the top edge, over the hedge.
  { left: "44.7%", top: "0.6%", width: "27.4%", rotate: "0deg", spin: "group-hover:rotate-180" },
  // Beside her hair on the left.
  { left: "1.7%", top: "42.2%", width: "10%", rotate: "-8deg", spin: "group-hover:-rotate-180" },
  // Peeking up from the bottom edge, cut off by the frame.
  { left: "28.5%", top: "85%", width: "8.5%", rotate: "6deg", spin: "group-hover:rotate-180" },
  // Small one on the right edge, half off the photo.
  { left: "92.6%", top: "56.4%", width: "7.7%", rotate: "0deg", spin: "group-hover:-rotate-180" },
];

/**
 * The whole of /about: the oversized "Hello.", two columns of copy that sit
 * indented from the left edge, the portrait with its red stars, and the
 * section label pinned to the bottom of the viewport.
 *
 * The copy columns and the portrait share the same left edge on large screens:
 * one two-column grid, offset from the container's left edge, with the portrait
 * living inside the right column under its paragraph.
 */
export default function AboutIntro() {
  // `overflow-x-clip` catches the few pixels the portrait's right bleed can
  // overshoot on a wide window; see `bleed-right` in globals.css.
  return (
    <section className="text-brand-ivory flex min-h-[calc(100svh-var(--nav-height))] flex-col overflow-x-clip bg-black">
      <div className="page-container flex flex-1 flex-col pt-8 pb-8 sm:pt-10 lg:pt-12">
        <h1 className="font-ivy-ora text-[clamp(3.25rem,9vw,8rem)] leading-[0.95] font-normal italic">
          Hello.
        </h1>

        {/*
          The left offset is what sets the composition: on large screens the
          copy starts roughly a quarter of the way across, leaving the "Hello."
          alone above it. Below `lg` it is a single stacked column.
        */}
        <div className="body-copy mt-8 grid gap-x-12 gap-y-10 text-[0.95rem] text-pretty sm:text-[1rem] lg:mt-10 lg:ml-[22%] lg:grid-cols-2 lg:gap-x-14 lg:text-[1.05rem] xl:gap-x-20 [&_p+p]:mt-[1.5em]">
          <div>
            <p>
              I’m a designer working across identity, systems, and brand
              storytelling. My work sits somewhere between structure and
              instinct — where clarity matters, details are intentional, and
              things are built to last, at least until they stop making sense
              or need a little makeover.
            </p>
            <p>
              I come from the belief that nothing lasts forever (
              <span className="font-ivy-ora font-light italic">
                a philosophy honours degree will do that to you
              </span>
              ), and that design and language are constantly evolving. What
              should remain steady are purpose, values, and intent — the things
              a brand stands on long before the visuals show up.
            </p>
            <p>
              I almost always begin with structure, but I believe thought needs
              to remain fluid. Structure helps establish what a brand needs to
              be; fluidity allows us to explore what it could become. It is
              this interplay between logic, intuition, and experimentation that
              gives an identity its own character.
            </p>
          </div>

          <div className="flex flex-col">
            <p>
              Over the years, my practice has grown across luxury, hospitality,
              FMCG, culture, technology, and the arts. I’m particularly drawn to
              projects that require me to make sense of complexity, give form
              to an abstract thought, or build something from the ground up.
            </p>
            <p>
              Outside of work, I’m an absolute lover of warm, wholesome soups
              and boxing. I like to think both find their way into my work —
              something considered, something with substance, and
              occasionally, something with a little pow!
            </p>

            {/*
              A 1561×692 frame: the photo sits in its lower-left with headroom
              above, and the stars are laid over it by percentage so they scale
              with the frame. `overflow-hidden` trims the star that sinks past
              the photo's bottom edge. The wordmark sits over the bottom-right
              corner, and the frame runs past the container to the screen edge.
            */}
            <div className="bleed-right mt-10 w-auto lg:-mt-8">
              <div className="group relative aspect-[1561/692] w-full overflow-hidden">
                <Image
                  src="/images/about-raw.jpg"
                  alt="Riti Wig outdoors, resting her chin on her hand in front of a hedgerow"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="!top-[27.02%] !h-[72.98%] !w-[96.86%] object-cover object-left"
                />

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

                <Image
                  src="/images/logo/someofriti-logo.png"
                  alt=""
                  aria-hidden="true"
                  width={260}
                  height={80}
                  className="absolute right-[6%] bottom-[5%] h-auto w-[24%] max-w-[120px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* `mt-auto` pins the label to the bottom of the viewport when the copy
            leaves room, and falls back to the padding gap when it doesn't. */}
        <p className="text-brand-ivory mt-auto flex items-center gap-3 pt-12 text-[0.7rem] font-medium tracking-[0.22em] uppercase sm:text-[0.72rem]">
          Portfolio
          <span aria-hidden="true" className="text-muted-foreground">
            |
          </span>
          First things first
        </p>
      </div>
    </section>
  );
}
