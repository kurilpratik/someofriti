import type { Metadata } from "next";
import Image from "next/image";

import { REVEAL } from "@/components/motion/config";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import NextProject from "@/components/project/NextProject";
import ProjectIntro from "@/components/project/ProjectIntro";
import ProjectSubHero from "@/components/project/ProjectSubHero";
import { requireProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";

const project = requireProject("ms-kumars");

export const metadata: Metadata = pageMetadata({
  title: project.title,
  description:
    "Branding, identity and packaging for Ms. Kumar’s Farm Shop — a farm-to-table brand rooted in tradition, craft and conscious sourcing.",
  path: `/projects/${project.slug}`,
  type: "article",
});

const DIR = "/images/projects/Kumars";

type Shot = { src: string; alt: string; width: number; height: number };

/** The part of an image to show, in its own pixels. */
type Crop = { x: number; y: number; width: number; height: number };

const POST = { width: 2946, height: 3465 };
const SLIDE = { width: 6240, height: 3510 };

/** The social grid, three to a row with no gutters, left to right. */
const TILES: (Shot & { crop?: Crop })[] = [
  {
    src: `${DIR}/3.webp`,
    alt: "Ms. Kumar’s post — the Star Fruit Pickle jar framed in coral pink",
    ...POST,
  },
  {
    src: `${DIR}/4.webp`,
    alt: "Ms. Kumar’s post — “Our ingredient list: sunshine, soil, seeds, and stubborn love” in white on red",
    ...POST,
  },
  {
    src: `${DIR}/5.webp`,
    alt: "Ms. Kumar’s post — “not your usual Sunday brunch”, an invitation to a farm-feast picnic in the garden",
    width: 3564,
    height: 5457,
    // The post sits on a black story-sized canvas; show only the post.
    crop: { x: 125, y: 980, width: 2951, height: 3478 },
  },
  {
    src: `${DIR}/6.webp`,
    alt: "Ms. Kumar’s post — “Centuries of wisdom, condensed” over hands holding a bowl of turmeric milk among spices",
    width: 3072,
    height: 4752,
    crop: { x: 97, y: 336, width: 2950, height: 3463 },
  },
  {
    src: `${DIR}/7.webp`,
    alt: "Ms. Kumar’s post — “No pesticides. No preservatives. No pretending.” in red on pink",
    ...POST,
  },
  {
    src: `${DIR}/8.webp`,
    alt: "Ms. Kumar’s post — “The Organic Reality Check”, on getting our hands muddy so your food stays clean",
    ...POST,
  },
];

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
                    src: `${DIR}/2.webp`,
                    alt: "Ms. Kumar’s Raw Mango Pickle jar among sliced mangoes, shallots and chilli powder",
                    width: 7434,
                    height: 7434,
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

          {/* Three to a row with an even gutter, narrower than the page and
              centred. Every tile takes the posts' shape; the taller ones are
              cropped to it. */}
          {/* Each tile fades up on its own, in a diagonal wave from the top
              left, with a shorter rise than the default to keep it gentle. */}
          <ul className="mx-auto grid grid-cols-3 gap-0.5 sm:w-[64%] sm:gap-1">
            {TILES.map(({ crop, ...shot }, index) => (
              <li key={shot.src}>
                <Reveal
                  distance={40}
                  delay={REVEAL.stagger * ((index % 3) + Math.floor(index / 3))}
                >
                  <div className="relative aspect-[2946/3465] overflow-hidden">
                    {crop ? (
                      // Scale the whole image up so the crop fills the tile.
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 640px) 30vw, 45vw"
                        className="absolute max-w-none"
                        style={{
                          width: `${(shot.width / crop.width) * 100}%`,
                          height: `${(shot.height / crop.height) * 100}%`,
                          left: `${(-crop.x / crop.width) * 100}%`,
                          top: `${(-crop.y / crop.height) * 100}%`,
                        }}
                      />
                    ) : (
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(min-width: 640px) 22vw, 33vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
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
              35.3 − 21.2 − 25.5 = −11.4% (right → left). One column on
              phones. */}
          {/* Each spread fades up gently as it arrives; the right-hand ones
              also drift a little behind the scroll, so the two sides slide
              apart in depth. The shadow rides with the image, so it fades in
              with it. */}
          <ul className="space-y-6 sm:space-y-0">
            {GUIDELINES.map((shot, index) => {
              const left = index % 2 === 0;
              const image = (
                <Shot shot={shot} sizes="(min-width: 640px) 45vw, 100vw" />
              );

              return (
                <li
                  key={shot.src}
                  className={`relative sm:w-[45.4%] ${
                    left
                      ? "sm:z-10 sm:ml-[5.9%] sm:not-first:-mt-[11.4%]"
                      : "sm:-mt-[4.3%] sm:ml-[48.6%]"
                  }`}
                >
                  <Reveal
                    distance={60}
                    className={
                      left
                        ? "sm:shadow-[0_1.5vw_3vw_rgba(0,0,0,0.6)]"
                        : undefined
                    }
                  >
                    {left ? image : <Parallax depth={40}>{image}</Parallax>}
                  </Reveal>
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
