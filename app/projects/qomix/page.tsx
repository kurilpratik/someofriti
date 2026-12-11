import type { Metadata } from "next";
import Image from "next/image";

import { REVEAL } from "@/components/motion/config";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import NextProject from "@/components/project/NextProject";
import ProjectIntro, { ColumnBreak } from "@/components/project/ProjectIntro";
import ProjectSubHero from "@/components/project/ProjectSubHero";
import { requireProject } from "@/lib/projects";
import { pageMetadata, projectShareImage } from "@/lib/site";

const project = requireProject("qomix");

export const metadata: Metadata = pageMetadata({
  title: project.title,
  description:
    "Editorial design, an illustration system and social campaigns for Qomix — science and ideas told as comics, knowledge beyond curriculum.",
  path: `/projects/${project.slug}`,
  type: "article",
  image: projectShareImage(project),
});

const DIR = "/images/projects/qomix";

type Shot = { src: string; alt: string; width: number; height: number };

/** App screens, left to right. */
const SCREENS: Shot[] = [
  {
    src: `${DIR}/1.webp`,
    alt: "Qomix app splash screen — the owl mascot above a comic panel of a figure leaping past a classical temple",
    width: 1001,
    height: 2153,
  },
  {
    src: `${DIR}/2.webp`,
    alt: "Qomix story screen — “Forget Me Not”, a silhouetted head filled with jigsaw pieces, above two columns of text on memory science",
    width: 1001,
    height: 2153,
  },
  {
    src: `${DIR}/3.png`,
    alt: "Qomix home feed — category tabs, a “Bug appétit!” story card and a Rubik's Cube antibiotic post under Science and Technology",
    width: 1127,
    height: 2441,
  },
];

/** Social posts, left to right. */
const POSTS: Shot[] = [
  {
    src: `${DIR}/4.webp`,
    alt: "Qomix post — “An antibiotic inspired by a Rubik's Cube” in green on black over a line-drawn cube",
    width: 1167,
    height: 1815,
  },
  {
    src: `${DIR}/5.webp`,
    alt: "Qomix post — “Eat this battery, orders the doc” inside a cartoon mouth about to bite an edible battery",
    width: 1163,
    height: 1809,
  },
  {
    src: `${DIR}/6.webp`,
    alt: "Qomix post — “The Destroyer of Worlds”, Oppenheimer half-masked by a smiley face, on a red field with missiles",
    width: 1165,
    height: 1816,
  },
  {
    src: `${DIR}/7.webp`,
    alt: "Qomix post — “Meet Vampire Einstein!”, Einstein drawn with fangs and red eyes on a red jigsaw pattern",
    width: 1170,
    height: 1822,
  },
  {
    src: `${DIR}/8.webp`,
    alt: "Qomix post — “How bad is your bread?” in hand lettering above a hollowed-out bread crust",
    width: 1152,
    height: 1795,
  },
];

/** Comic covers, left to right. */
const COVERS: Shot[] = [
  {
    src: `${DIR}/11.webp`,
    alt: "Qomix comic cover — “Good Science, Bad Poetry: the truth about the moth and the flame metaphor”, moths circling a glowing title",
    width: 1443,
    height: 1799,
  },
  {
    src: `${DIR}/12.webp`,
    alt: "Qomix comic cover — “Secrets of the Siberian Permafrost”, woolly mammoths on snow with two children in the foreground",
    width: 1443,
    height: 1799,
  },
  {
    src: `${DIR}/13.png`,
    alt: "The (Fine) Art of Protest cover — a raised fist with Arabic script on the wrist above a crowd waving Lebanese flags",
    width: 1764,
    height: 2199,
  },
];

export default function QomixPage() {
  return (
    <>
      <ProjectSubHero project={project} />

      {/* TODO: draft copy — replace with the real Qomix write-up. */}
      <ProjectIntro>
        <p>
          Qomix tells science, history and ideas as comics — short, illustrated
          stories that take curious readers beyond the curriculum. I worked
          across the platform&rsquo;s editorial design, shaping how its stories
          looked in the app, on the page and in the feed.
        </p>
        <ColumnBreak />
        <p>
          Every story needed a voice of its own while still reading as Qomix.
          The system gave each one room to be loud, strange or tender, held
          together by a consistent frame of type, layout and the Qomix mark.
        </p>
      </ProjectIntro>

      {/* Everything below is bespoke to this project: any layout, any markup. */}

      <section className="text-brand-ivory bg-black">
        <div className="page-container pt-18 pb-30 sm:pt-24 sm:pb-42 lg:pt-36 lg:pb-60">
          <h2 className="sr-only">Qomix — app screens</h2>

          {/* Three phones in a row; the middle one sits a touch deeper, so
              the row separates on scroll. */}
          <div className="mx-auto grid grid-cols-3 gap-3 sm:gap-[6%] lg:w-[80%]">
            {SCREENS.map((shot, index) => {
              const image = (
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1024px) 24vw, 33vw"
                  className="h-auto w-full"
                />
              );

              return (
                <Reveal key={shot.src} delay={REVEAL.stagger * index}>
                  {index === 1 ? (
                    <Parallax depth="far">{image}</Parallax>
                  ) : (
                    image
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="text-brand-ivory bg-black">
        <div className="page-container pb-30 sm:pb-42 lg:pb-60">
          <h2 className="sr-only">Qomix — social campaigns</h2>

          {/* Three to a row, narrower than the page and centred. */}
          <ul className="mx-auto grid grid-cols-2 gap-3 sm:w-[72%] sm:grid-cols-3 sm:gap-[2%]">
            {POSTS.map((shot, index) => (
              <li key={shot.src}>
                <Reveal delay={REVEAL.stagger * (index % 3)}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 640px) 24vw, 50vw"
                    className="h-auto w-full"
                  />
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-30 sm:mt-42 lg:mt-60">
            <div className="font-ivy-ora text-[clamp(1.4rem,3.2vw,3rem)] leading-[1.2] font-light text-pretty italic [&>p+p]:mt-[1.2em]">
              <p>
                There&rsquo;s something particularly satisfying about taking an
                idea from a conversation to something you can physically hold.
              </p>
              <p>
                What began as a digital-first concept made its way onto printed
                pages and into the hands of readers at literature festivals.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="text-brand-ivory bg-black">
        <div className="page-container pb-30 sm:pb-42 lg:pb-60">
          <h2 className="sr-only">Qomix — in print</h2>

          {/* A small cover beside the printed comics, centred against them; the pair spans the full container.
              Stacks on phones. */}
          <div className="grid items-center gap-y-10 sm:grid-cols-[27fr_65fr] sm:gap-x-[8%]">
            <Reveal className="mx-auto w-[55%] sm:w-full">
              <Image
                src={`${DIR}/9.webp`}
                alt="Ramanujan and the Goddess cover — a young mathematician writing on a slate beside the goddess Namagiri, against a stormy purple sky"
                width={1195}
                height={1490}
                sizes="(min-width: 640px) 27vw, 55vw"
                className="h-auto w-full"
              />
            </Reveal>
            <Reveal delay={REVEAL.stagger}>
              <Image
                src={`${DIR}/10.webp`}
                alt="Printed Qomix comic books on Srinivasa Ramanujan, fanned out and opened to his story"
                width={2903}
                height={2177}
                sizes="(min-width: 640px) 65vw, 100vw"
                className="h-auto w-full"
              />
            </Reveal>
          </div>

          {/* Three covers in a row, spanning the full container. */}
          <div className="mt-30 grid gap-6 sm:mt-42 sm:grid-cols-3 sm:gap-[2.5%] lg:mt-60">
            {COVERS.map((shot, index) => (
              <Reveal key={shot.src} delay={REVEAL.stagger * index}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 640px) 32vw, 100vw"
                  className="h-auto w-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NextProject slug={project.slug} />
    </>
  );
}
