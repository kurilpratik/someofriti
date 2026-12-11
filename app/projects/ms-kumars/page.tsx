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

const project = requireProject("ms-kumars");

export const metadata: Metadata = pageMetadata({
  title: project.title,
  description:
    "Branding, identity and packaging for Ms. Kumar’s Farm Shop — a farm-to-table brand rooted in tradition, craft and conscious sourcing.",
  path: `/projects/${project.slug}`,
  type: "article",
  image: projectShareImage(project),
});

const DIR = "/images/projects/Kumars";

type Shot = { src: string; alt: string; width: number; height: number };

/** The part of an image to show, in its own pixels. */
type Crop = { x: number; y: number; width: number; height: number };

const SLIDE = { width: 6240, height: 3510 };

/** The social grid: six posts, three to a row, in one image. */
const GRID: Shot & { crop: Crop } = {
  src: `${DIR}/grid.png`,
  alt: "Ms. Kumar’s social grid — the Star Fruit Pickle jar on coral pink; “Our ingredient list: sunshine, soil, seeds, and stubborn love”; a Sunday brunch picnic invitation; “Centuries of wisdom, condensed” over a bowl of turmeric milk; “No pesticides. No preservatives. No pretending.”; and “The Organic Reality Check”",
  width: 2405,
  height: 1940,
  // The posts sit on a white margin; show only the posts.
  crop: { x: 75, y: 70, width: 2232, height: 1751 },
};

/** Brand guideline spreads, alternating left and right. */
const GUIDELINES: Shot[] = [
  {
    src: `${DIR}/9.webp`,
    alt: "Brand guidelines — primary colour palette of deep maroon, coral pink and bright red",
    ...SLIDE,
  },
  {
    src: `${DIR}/10.webp`,
    alt: "Brand guidelines — secondary colour palette of turmeric yellow, sky blue and pale green",
    ...SLIDE,
  },
  {
    src: `${DIR}/11.webp`,
    alt: "Brand guidelines — monotone palette of charcoal, warm off-white and white",
    ...SLIDE,
  },
  {
    src: `${DIR}/12.webp`,
    alt: "Brand guidelines — IM Fell Greater Primer typeface in italic and regular",
    ...SLIDE,
  },
  {
    src: `${DIR}/13.webp`,
    alt: "Brand guidelines — Mrs Eaves typeface in roman small caps",
    ...SLIDE,
  },
  {
    src: `${DIR}/14.webp`,
    alt: "Brand guidelines — type size settings for headers and body copy",
    ...SLIDE,
  },
  {
    src: `${DIR}/15.webp`,
    alt: "Brand guidelines — light, natural photography: tomatoes, wheat, salad and a jar in sunlit outdoor scenes",
    ...SLIDE,
  },
  {
    src: `${DIR}/16.webp`,
    alt: "Brand guidelines — moody, dark photography: a jar held against red, rice being poured, a seedling in soil",
    ...SLIDE,
  },
];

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

export default function MsKumarsPage() {
  return (
    <>
      <ProjectSubHero project={project} />

      <ProjectIntro>
        <p>
          Ms. Kumar&rsquo;s Farm Shop is a modern farm-to-table brand rooted in
          tradition, craft, and conscious sourcing. The visual identity was
          developed to feel elevated yet approachable, drawing inspiration from
          vintage French packaging and the warmth of homegrown produce in India.
        </p>
        <p>
          The brand language blends rich colour stories, nostalgic typography,
          and hand-drawn illustrative elements that reflect ingredients,
          processes, and everyday farm life. Every touchpoint was designed to
          feel thoughtful and tactile, creating a sense of familiarity while
          positioning the brand as premium, intentional, and contemporary.
        </p>
        <p>
          Built as a flexible system, the identity extends seamlessly across
          packaging, social content, and campaign visuals, allowing the brand to
          grow while staying grounded in its origins.
        </p>
      </ProjectIntro>

      <section className="text-brand-ivory bg-black">
        <div className="page-container pt-18 pb-12 sm:pt-24 sm:pb-16 lg:pt-36 lg:pb-20">
          <h2 className="sr-only">Ms. Kumar&rsquo;s — packaging</h2>

          {/* A smaller still beside a larger close-up, centred against it.
              Stacks on phones. */}
          <div className="mx-auto grid items-center gap-6 sm:w-[90%] sm:grid-cols-[42fr_51fr] sm:gap-[5%]">
            <Reveal>
              <Shot
                shot={{
                  src: `${DIR}/1.webp`,
                  alt: "Ms. Kumar’s Star Fruit Pickle jar with its scalloped red label, surrounded by ripe tomatoes on a red set",
                  width: 5979,
                  height: 4551,
                }}
                sizes="(min-width: 640px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal delay={REVEAL.stagger}>
              <Parallax depth="far">
                <Shot
                  shot={{
                    src: `${DIR}/2.png`,
                    alt: "Ms. Kumar’s Raw Mango Pickle jar among sliced mangoes, shallots and chilli powder",
                    width: 1863,
                    height: 1863,
                  }}
                  sizes="(min-width: 640px) 48vw, 100vw"
                />
              </Parallax>
            </Reveal>
          </div>

          <Reveal className="mt-30 sm:mt-42 lg:mt-60">
            {/* Breaks after "product" from `sm` up, as in the design; phones
                wrap it on their own. */}
            <p className="font-ivy-ora text-center text-[clamp(1.4rem,3.2vw,3rem)] leading-[1.2] font-light text-balance italic">
              <span className="sm:block sm:whitespace-nowrap">
                A brand that does not throw the product
              </span>{" "}
              <span className="sm:block sm:whitespace-nowrap">
                to your face, but a conversation
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="text-brand-ivory bg-black">
        <div className="page-container pb-30 sm:pb-42 lg:pb-60">
          <h2 className="sr-only">Ms. Kumar&rsquo;s — social content</h2>

          {/* Narrower than the page and centred. */}
          <Reveal distance={40} className="mx-auto sm:w-[64%]">
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: `${GRID.crop.width} / ${GRID.crop.height}`,
              }}
            >
              {/* Scale the whole image up so the crop fills the frame. */}
              <Image
                src={GRID.src}
                alt={GRID.alt}
                width={GRID.width}
                height={GRID.height}
                sizes="(min-width: 640px) 64vw, 100vw"
                className="absolute max-w-none"
                style={{
                  width: `${(GRID.width / GRID.crop.width) * 100}%`,
                  height: `${(GRID.height / GRID.crop.height) * 100}%`,
                  left: `${(-GRID.crop.x / GRID.crop.width) * 100}%`,
                  top: `${(-GRID.crop.y / GRID.crop.height) * 100}%`,
                }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="text-brand-ivory bg-black">
        <div className="page-container pb-30 sm:pb-42 lg:pb-60">
          <h2 className="sr-only">Ms. Kumar&rsquo;s — brand guidelines</h2>

          {/* A loose stack of spreads, alternating left and right and
              overlapping, the left ones on top with a soft shadow. Each spread
              is 45.4% wide, so 25.5% tall (16:9); percentage margins are of
              the list's width, so the stack scales as one. A spread on one
              side starts 35.3% below the last on that side, and the right
              side runs 21.2% behind the left, so the negative top margins
              are 21.2 − 25.5 = −4.3% (left → right) and
              35.3 − 21.2 − 25.5 = −11.4% (right → left). On phones the
              spreads are wider so they stay legible: 85% wide (47.8% tall),
              the right ones 15% in, each 44.8% below the last, so the overlap
              is 44.8 − 47.8 = −3% both ways. Each one also sits on top of
              the last, so only a strip at the foot of a spread is covered and
              the headings at the top stay readable. */}
          {/* The two sides drift at different speeds as the page scrolls —
              the left ones a little ahead of it, the right ones behind — so
              they slide past each other in depth. Each rests at its true place
              mid-screen. The shadow rides with the image. */}
          <ul>
            {GUIDELINES.map((shot, index) => {
              const left = index % 2 === 0;
              const image = (
                <Shot shot={shot} sizes="(min-width: 640px) 45vw, 85vw" />
              );

              return (
                <li
                  key={shot.src}
                  className={`relative w-[85%] sm:w-[45.4%] ${
                    left
                      ? "not-first:-mt-[3%] sm:z-10 sm:ml-[5.9%] sm:not-first:-mt-[11.4%]"
                      : "-mt-[3%] ml-[15%] sm:-mt-[4.3%] sm:ml-[48.6%]"
                  }`}
                >
                  <Parallax
                    depth={left ? "near" : "mid"}
                    mobile="subtle"
                    className={
                      left
                        ? "shadow-[0_1.5vw_3vw_rgba(0,0,0,0.6)]"
                        : "shadow-[0_1.5vw_3vw_rgba(0,0,0,0.6)] sm:shadow-none"
                    }
                  >
                    {image}
                  </Parallax>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <NextProject slug={project.slug} />
    </>
  );
}
