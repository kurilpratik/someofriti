import Link from "next/link";
import { Fragment } from "react";

import Reveal from "@/components/motion/Reveal";
import { REVEAL } from "@/components/motion/config";

/** Each `description` entry starts on its own line. */
const SERVICES = [
  {
    title: "Branding",
    description: [
      "Building identities from the inside out. Understanding what a brand stands for before deciding what it should look like.",
    ],
  },
  {
    title: "Visualisation",
    description: [
      "Giving form to ideas that don’t quite have one yet. Translating thoughts, narratives, and concepts into visual experiences that people can understand, feel, and engage with.",
    ],
  },
  {
    title: "Website Design",
    description: [
      "Extending a brand’s personality into the digital world, where aesthetics, functionality, and the way people navigate information are equally important.",
    ],
  },
  {
    title: "Design for Impact",
    description: [
      "Working with organisations that address meaningful issues, using design to make complex information clearer, more accessible, and harder to overlook. An area I am particularly keen to explore further.",
    ],
  },
  {
    title: "Also, soup",
    description: [
      "A wildly underrated food group.",
      "Much like design, a good soup requires a solid base, a little experimentation, and knowing when to stop adding things.",
      "Unlike design, however, I rarely overthink my soup.",
    ],
  },
];

/**
 * The services list under the /about intro. The nav and footer "Services"
 * links land here (`/about#services`), and `scroll-padding-top` in
 * globals.css keeps the heading clear of the sticky nav.
 *
 * Under the heading, numbered rows of number, title and description, set in
 * from the container edge on large screens.
 */
export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="text-brand-ivory bg-black"
    >
      <div className="page-container pt-16 pb-20 sm:pt-20 lg:pt-24 lg:pb-28">
        {/* The heading is inline-block so the hand-drawn double underline
            sizes to the words, not the container. The strokes stretch with
            the heading (`preserveAspectRatio="none"`) at a fixed weight. */}
        <h2
          id="services-heading"
          className="font-ivy-ora relative inline-block pb-9 text-[clamp(2.75rem,5vw,4.5rem)] leading-[1] font-normal italic"
        >
          Things I can
          <br />
          help you with
          <svg
            viewBox="0 0 340 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="text-brand-red pointer-events-none absolute -inset-x-3 bottom-0 h-4 w-[calc(100%+1.5rem)] overflow-visible"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M13 3c90-1 200 0 308 2" vectorEffect="non-scaling-stroke" />
            <path d="M1 13c110-1 230 0 334 2" vectorEffect="non-scaling-stroke" />
          </svg>
        </h2>

        <ol className="mt-14 lg:mt-24 lg:ml-[12%]">
          {SERVICES.map((service, index) => (
            <li key={service.title}>
              <Reveal
                delay={index * REVEAL.stagger}
                distance={40}
                className="grid gap-x-10 gap-y-3 border-t border-[#f5f1ea]/30 py-10 sm:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:py-16"
              >
                <span className="body-copy pt-1 text-[0.95rem] text-[#f5f1ea]/55 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-ivy-ora text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1] font-light italic">
                  {service.title}
                </h3>
                {/* Degular Text Thin: the lowest optical size ("Text") at the
                    lightest weight the Adobe kit serves (200; Thin's 100 is
                    clamped to it). */}
                <p className="body-copy text-[0.95rem] font-extralight text-pretty text-[#f5f1ea]/80 [font-variation-settings:'opsz'_6] sm:col-start-2 sm:text-[1rem] lg:col-start-3 lg:text-[1.05rem]">
                  {service.description.map((line, lineIndex) => (
                    <Fragment key={line}>
                      {lineIndex > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="border-t border-[#f5f1ea]/30 pt-10 lg:ml-[12%]">
          {/* Same hand-drawn red ring as the Hero buttons, drawn around the
              label (like the footer email) so the text keeps the column's
              left edge instead of being centred in a fixed-size box. */}
          <Link
            href="/hire"
            className="group relative inline-block border-b border-[#f5f1ea]/30 pb-0.5 text-[0.8rem] font-medium tracking-[0.18em] text-[#f5f1ea]/85 uppercase transition-colors duration-200 hover:border-transparent hover:text-[#f5f1ea] focus-visible:border-transparent focus-visible:text-[#f5f1ea] active:border-transparent active:text-[#f5f1ea]"
          >
            <svg
              viewBox="0 0 240 76"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="text-brand-red pointer-events-none absolute -inset-x-7 -inset-y-5 h-[calc(100%+2.5rem)] w-[calc(100%+3.5rem)] overflow-visible opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <ellipse
                cx="120"
                cy="36"
                rx="117"
                ry="35"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M62 69c35 1 71 3 112 8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className="relative">Start a project →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
