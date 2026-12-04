import type { Metadata } from "next";
import Image from "next/image";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/motion/Reveal";
import { REVEAL } from "@/components/motion/config";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "More Work",
  description:
    "Other clients Riti Wig has worked with through the years — from Indian Accent and PepsiCo to The Kimono Club and the Andamans Conservancy Foundation.",
  path: "/more-work",
});

const DIR = "/images/projects/logos";

/**
 * `size` is the logo's width in px in the reference layout, where each of the
 * four columns is 196.5px wide. It's kept as a share of the column, so the
 * logos scale with the container and keep the reference's proportions.
 */
type Logo = {
  file: string;
  size: number;
  name: string;
  width: number;
  height: number;
};

const COLUMN = 196.5;

const LOGOS: Logo[] = [
  { file: "eb.webp", size: 159, name: "Eastbound", width: 846, height: 160 },
  {
    file: "winerack.webp",
    size: 103,
    name: "The Wine Rack",
    width: 546,
    height: 321,
  },
  { file: "triveni.webp", size: 55, name: "Triveni", width: 296, height: 363 },
  {
    file: "indian-accent.webp",
    size: 185,
    name: "Indian Accent",
    width: 990,
    height: 178,
  },
  {
    file: "chor-bizzare.webp",
    size: 105,
    name: "Chor Bizarre",
    width: 563,
    height: 185,
  },
  { file: "comorin.webp", size: 120, name: "Comorin", width: 636, height: 210 },
  { file: "pepsico.webp", size: 125, name: "PepsiCo", width: 670, height: 205 },
  { file: "her-haq.webp", size: 93, name: "Her Haq", width: 497, height: 202 },
  {
    file: "foodhall.webp",
    size: 126,
    name: "Foodhall",
    width: 681,
    height: 234,
  },
  {
    file: "the-wine-company.webp",
    size: 176,
    name: "The Wine Company",
    width: 941,
    height: 165,
  },
  {
    file: "kimono.webp",
    size: 101,
    name: "The Kimono Club",
    width: 532,
    height: 380,
  },
  { file: "xarpie.webp", size: 152, name: "Xarpie", width: 811, height: 105 },
  { file: "herbalo.webp", size: 126, name: "Herbalo", width: 676, height: 235 },
  {
    file: "indivillage.webp",
    size: 100,
    name: "IndiVillage Technology",
    width: 531,
    height: 331,
  },
  { file: "adb.webp", size: 65, name: "ADB", width: 347, height: 347 },
  {
    file: "whiskysamba.webp",
    size: 181,
    name: "Whisky Samba",
    width: 966,
    height: 93,
  },
  {
    file: "cofee.webp",
    size: 138,
    name: "Coffee Refinery",
    width: 732,
    height: 238,
  },
  {
    file: "andamans.webp",
    size: 151,
    name: "Andamans Conservancy Foundation",
    width: 805,
    height: 435,
  },
];

function logoWidth({ size }: Logo) {
  return `${((size / COLUMN) * 100).toFixed(1)}%`;
}

/**
 * /more-work: clients from outside the case studies, as a wall of logos. They
 * are all the same mid grey on transparent, and brighten towards white on
 * hover (or while tapped on touch screens).
 */
export default function MoreWorkPage() {
  return (
    <>
      <Navbar />
      <main className="text-brand-ivory min-h-[calc(100svh-var(--nav-height))] bg-black">
        {/* Four columns across the container, as in the reference layout:
            the outer columns' logos flush with its edges, the inner two
            centred. Phones get two centred columns. */}
        <div className="page-container pt-12 pb-24 sm:pt-16 lg:pt-20 lg:pb-32">
          <Reveal>
            <h1 className="font-degular! text-[0.8rem] font-normal tracking-[0.2em] text-[#f5f1ea]/85 uppercase">
              Other clients through the years:
            </h1>
          </Reveal>

          <ul className="mt-6 grid grid-cols-2 sm:mt-8 sm:grid-cols-4">
            {LOGOS.map((logo, index) => (
              <li key={logo.file}>
                <Reveal
                  delay={REVEAL.stagger * (index % 4)}
                  className="flex aspect-[196.5/130] items-center justify-center sm:in-[li:nth-child(4n)]:justify-end sm:in-[li:nth-child(4n+1)]:justify-start"
                >
                  <Image
                    src={`${DIR}/${logo.file}`}
                    alt={logo.name}
                    width={logo.width}
                    height={logo.height}
                    sizes="(min-width: 640px) 25vw, 45vw"
                    style={{ width: logoWidth(logo) }}
                    className="h-auto max-h-[80%] object-contain transition-[filter] duration-300 hover:brightness-[1.85] active:brightness-[1.85]"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
