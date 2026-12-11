import type { Metadata } from "next";
import Image from "next/image";

import { REVEAL } from "@/components/motion/config";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import NextProject from "@/components/project/NextProject";
import ProjectIntro from "@/components/project/ProjectIntro";
import ProjectSubHero from "@/components/project/ProjectSubHero";
import { requireProject } from "@/lib/projects";
import { pageMetadata, projectShareImage } from "@/lib/site";

const project = requireProject("pooof");

export const metadata: Metadata = pageMetadata({
  title: project.title,
  description:
    "Identity and packaging for POOOF! — a loud, mischievous kettle chips brand with a hand-illustrated world for every flavour.",
  path: `/projects/${project.slug}`,
  type: "article",
  image: projectShareImage(project),
});

const DIR = "/images/projects/pooof";

type Shot = { src: string; alt: string; width: number; height: number };

const BOXES: Shot[] = [
  {
    src: `${DIR}/1.webp`,
    alt: "POOF popcorn box — a zentangle-haired girl with a tub of popcorn: “I’m easy to please as long as I’ve my chocolate”",
    width: 1166,
    height: 1336,
  },
  {
    src: `${DIR}/box-2.webp`,
    alt: "POOF popcorn box — a doodled couple sharing popcorn on pink: “Love is sharing your Smoked BBQ popcorn”",
    width: 364,
    height: 417,
  },
];

const TEAL: Shot = {
  src: `${DIR}/3.webp`,
  alt: "POOOF! Sea Salt and Kaffir Lime pack in teal, crowded with beach characters, lime and sea salt",
  width: 1499,
  height: 1733,
};
const PURPLE: Shot = {
  src: `${DIR}/4.webp`,
  alt: "POOOF! Cheese and Jalapeño pack in purple, with a mariachi, dancers and a cheese-loving mouse",
  width: 2139,
  height: 2819,
};
const YELLOW: Shot = {
  src: `${DIR}/5.webp`,
  alt: "POOOF! Spicy Peri-Peri pack in yellow, with chilli rockets, a hot-air balloon and “Keep calm, eat Pooof”",
  width: 857,
  height: 1277,
};
const ORANGE: Shot = {
  src: `${DIR}/6.webp`,
  alt: "POOOF! Smokey Barbeque pack in orange, with a chef, a grill stall and skewers",
  width: 869,
  height: 1201,
};

function Shot({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      className="h-auto w-full"
    />
  );
}

export default function PooofPage() {
  return (
    <>
      <ProjectSubHero project={project} />

      <ProjectIntro>
        <p>
          While working at Freddy Birdy and Naved Akhtar&rsquo;s studio, I was
          part of the team developing the packaging system for POOOF! &mdash; a
          playful, youth-first kettle chips brand built to stand out in a
          crowded FMCG aisle.
        </p>
        <p>
          The brief was clear: create a brand that felt loud, mischievous and
          instantly ownable. We developed a hand-illustrated visual world for
          the range, designing flavour-specific characters and scenes that
          reflected the personality and origin of each variant. Every pack
          became its own universe, while staying cohesive as a system on shelf.
        </p>
        <p>
          Beyond illustration, the focus was on recall, scalability and retail
          impact. Bold typography, high-contrast colour blocking and dynamic
          composition ensured strong visibility from a distance, while layered
          storytelling rewarded closer interaction.
        </p>
      </ProjectIntro>

      <section className="overflow-x-clip bg-white text-black">
        <div className="page-container pt-12 pb-30 sm:pt-[4.5vw] sm:pb-[20vw] 2xl:pt-16 2xl:pb-72">
          <h2 className="sr-only">Pooof — packaging</h2>

          {/* The line on the left, flush with the container, set in three
              fixed lines; the two popcorn boxes on the right, the second's
              shadow ending at the container's edge. Every image here but the
              teal pack has an opaque white ground, so neighbours are spaced
              for white to land only on white. Stacks on phones. */}
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-0">
            <Reveal className="sm:w-[40%] sm:flex-none">
              <p className="font-ivy-ora text-[clamp(1.4rem,2.8vw,2.6rem)] leading-[1.15] font-light text-balance italic text-center sm:text-left sm:text-wrap">
                <span className="sm:block sm:whitespace-nowrap">
                  Translating our individual doodle
                </span>{" "}
                <span className="sm:block sm:whitespace-nowrap">
                  styles, combining and executing a
                </span>{" "}
                <span className="sm:block sm:whitespace-nowrap">
                  new packaging style
                </span>
              </p>
            </Reveal>
            <div className="flex sm:ml-[13.8%] sm:w-[50.1%] sm:flex-none">
              {BOXES.map((shot, index) => (
                <Reveal
                  key={shot.src}
                  delay={REVEAL.stagger * (index + 1)}
                  className={`w-[53.9%] flex-none ${index > 0 ? "-ml-[7.8%]" : ""}`}
                >
                  <Shot shot={shot} sizes="(min-width: 640px) 27vw, 55vw" />
                </Reveal>
              ))}
            </div>
          </div>

          {/* The four flavours in a row, the hero pack large among them and
              each centred on the others. The packs sit in uneven margins, so
              widths and offsets are set from the packs themselves: the teal
              pack's left edge and the orange pack's right edge meet the
              container's. The teal image is the only transparent one, so it
              sits on top where its margin overlaps the purple pack's white.
              Phones put the hero pack on its own row above the other three. */}
          <div className="mt-20 grid grid-cols-3 items-center gap-x-2 gap-y-6 sm:mt-[14.5vw] sm:flex sm:gap-0 2xl:mt-52">
            <Reveal className="relative z-10 sm:-ml-[6.3%] sm:w-[32.3%] sm:flex-none">
              {/* Its wide margin makes it read small in a phone's even cells. */}
              <div className="scale-130 sm:scale-100">
                <Shot shot={TEAL} sizes="(min-width: 640px) 32vw, 45vw" />
              </div>
            </Reveal>
            <Reveal
              delay={REVEAL.stagger}
              className="order-first col-span-3 mx-auto w-[75%] sm:order-none sm:mx-0 sm:-ml-[9.5%] sm:w-[45.5%] sm:flex-none"
            >
              <Parallax depth="far">
                <Shot shot={PURPLE} sizes="(min-width: 640px) 46vw, 75vw" />
              </Parallax>
            </Reveal>
            <Reveal
              delay={REVEAL.stagger * 2}
              className="sm:-ml-[0.7%] sm:w-[18.4%] sm:flex-none"
            >
              <Shot shot={YELLOW} sizes="(min-width: 640px) 19vw, 33vw" />
            </Reveal>
            <Reveal
              delay={REVEAL.stagger * 3}
              className="sm:ml-[2.9%] sm:w-[19%] sm:flex-none"
            >
              <Shot shot={ORANGE} sizes="(min-width: 640px) 19vw, 33vw" />
            </Reveal>
          </div>
        </div>
      </section>

      <NextProject slug={project.slug} />
    </>
  );
}
