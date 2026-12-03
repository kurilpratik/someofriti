import Image from "next/image";

import { REVEAL } from "@/components/motion/config";
import Reveal from "@/components/motion/Reveal";

const BASE = "/images/projects/nature";

/**
 * The mosaic, placed explicitly rather than left to auto-flow, so the third
 * column stays empty on the first and last rows the way the layout wants.
 * Asset 7 is already a two-panel composite, so it spans those two columns.
 */
const SHOTS = [
  {
    src: `${BASE}/Asset 9@4x.webp`,
    width: 715,
    height: 477,
    alt: "Gallery corner — the Manicured Techniques wall graphic on the left, four columns of stacked wooden blocks mounted on the right wall",
    cell: "lg:col-start-1 lg:row-start-1",
    sizes: "(max-width: 1024px) 100vw, 31vw",
  },
  {
    src: `${BASE}/Asset 10@4x.webp`,
    width: 715,
    height: 477,
    alt: "Wide view of the gallery under track lighting, plinths carrying black outline sculptures and a large wooden cluster on the far wall",
    cell: "lg:col-start-2 lg:row-start-1",
    sizes: "(max-width: 1024px) 100vw, 31vw",
  },
  {
    src: `${BASE}/Asset 8@4x.webp`,
    width: 715,
    height: 488,
    alt: "A black outline sculpture of a building on its plinth, the wooden cluster mounted on the wall behind it",
    cell: "lg:col-start-1 lg:row-start-2",
    sizes: "(max-width: 1024px) 100vw, 31vw",
  },
  {
    src: `${BASE}/Asset 7@4x.webp`,
    width: 1480,
    height: 488,
    alt: "The Manicured Techniques wall graphic with the artists’ names set beneath it, beside a dark sculpture resting on a wooden stool",
    cell: "lg:col-start-2 lg:row-start-2 lg:col-span-2",
    sizes: "(max-width: 1024px) 100vw, 64vw",
  },
  {
    src: `${BASE}/Asset 6@4x.webp`,
    width: 713,
    height: 488,
    alt: "Gallery corner — a wooden cluster on the back wall, black outline sculptures along a plinth, and a dark rock form on a stool",
    cell: "lg:col-start-1 lg:row-start-3",
    sizes: "(max-width: 1024px) 100vw, 31vw",
  },
  {
    src: `${BASE}/Asset 5@4x.webp`,
    width: 715,
    height: 488,
    alt: "The black outline sculpture seen closer, with the wooden cluster and its shadow filling the wall behind",
    cell: "lg:col-start-2 lg:row-start-3",
    sizes: "(max-width: 1024px) 100vw, 31vw",
  },
] as const;

/**
 * Nature Morte — Manicured Techniques in the room. Installation photographs on
 * black.
 *
 * The column gutter is 2.24% of the container on purpose: Asset 7 is a 3.033
 * ratio composite and the single shots beside it are 1.465, so that gutter is
 * exactly what makes a two-column span come out the same height as its
 * neighbour. Change it and the middle row stops lining up.
 */
export default function ManicuredInstall() {
  return (
    <section className="bg-black">
      <div className="page-container py-21 sm:py-30 lg:py-36">
        <h2 className="sr-only">Manicured Techniques — the exhibition</h2>

        <ul className="grid grid-cols-1 gap-y-3 lg:grid-cols-3 lg:gap-x-[2.24%] lg:gap-y-7">
          {SHOTS.map((shot, index) => (
            <li key={shot.src} className={shot.cell}>
              {/* Each row runs left to right. */}
              <Reveal delay={(index % 2) * REVEAL.stagger}>
                <Image
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  sizes={shot.sizes}
                  className="h-auto w-full"
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          {/* Breaks fixed from sm up so it reads as the deck's two lines (phones wrap
              freely); the size is tied to the viewport so neither line outgrows the container. */}
          <p className="font-ivy-ora mt-24 flex flex-col items-center text-center text-[clamp(1rem,3vw,2.75rem)] leading-[1.1] font-light tracking-[-0.019em] text-white italic sm:mt-36 lg:mt-48">
            <span className="block sm:whitespace-nowrap">
              The system allowed each element to have a presence
            </span>{" "}
            <span className="block sm:whitespace-nowrap">
              while remaining secondary to the sculptures themselves.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
