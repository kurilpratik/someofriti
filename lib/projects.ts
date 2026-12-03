/**
 * `position` is a CSS object-position, e.g. "50% 40%". Use it to choose which part
 * of the cover stays in view when it is cropped to the banner.
 */
/**
 * Phone-only framing (below the `sm` breakpoint). `aspect` is the banner's
 * width/height there, e.g. "2/1" (default "3/2"); `position` replaces the
 * cover's own `position`. Use it to crop away something that should only show
 * on wide screens, such as text burned into the artwork.
 */
export type ProjectCoverMobile = { aspect?: string; position?: string };

/** One side of a `split` cover. */
export type ProjectCoverHalf = {
  type: "image" | "video";
  src: string;
  alt: string;
  position?: string;
};

export type ProjectCover =
  | {
      /**
       * Two media side by side, each filling half the banner — e.g. a still
       * on the left and a looping video on the right.
       */
      type: "split";
      left: ProjectCoverHalf;
      right: ProjectCoverHalf;
      mobile?: Pick<ProjectCoverMobile, "aspect">;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      position?: string;
      /** The banner's width/height from `sm` up (default "10/3"). */
      aspect?: string;
      mobile?: ProjectCoverMobile;
    }
  | {
      type: "video";
      src: string;
      poster?: string;
      alt: string;
      position?: string;
      /** The banner's width/height from `sm` up (default "10/3"). */
      aspect?: string;
      mobile?: ProjectCoverMobile;
      /**
       * Play the cover with its audio. Browsers only allow that once the viewer
       * has engaged with the site, so the cover starts silent, asks for sound,
       * and carries a toggle either way — see components/project/CoverVideo.tsx.
       */
      sound?: boolean;
    };

export type ProjectSummary = {
  slug: string;
  title: string;
  /** Short description, also used as the image alt text. */
  alt: string;
  /** Image shown in "Projects at a glance". */
  src: string;
  /**
   * Set when `src` is a video file, so the glance tile renders a looping
   * `<video>` instead of an `<Image>`.
   */
  srcType?: "video";
  /** Sub-hero details. Anything left out is simply not rendered. */
  client?: string;
  /** Year the work was done. */
  year?: number | string;
  workTypes?: string[];
  /**
   * Exact line breaks for the sub-hero, one string per line, when the natural
   * wrap doesn't match the design. Leave out to let the text wrap on its own.
   */
  subHeroLines?: { client?: string[]; workType?: string[] };
  /** Full-bleed cover under the sub-hero. Falls back to the glance image. */
  cover?: ProjectCover;
};

/**
 * Every project, in the order shown in "Projects at a glance" and used for the
 * "Next project" link. Each slug maps to /projects/[slug].
 *
 * Titles are placeholders inferred from the artwork — swap for the real ones.
 * Add `client`, `year`, `workTypes` and `cover` as each page gets built.
 */
export const PROJECTS: ProjectSummary[] = [
  {
    slug: "nature-morte",
    title: "Nature Morte",
    alt: "Strange Attractors exhibition poster for Bharti Kher",
    src: "/images/glance/Asset 14@4x.jpg",
    client: "Nature Morte",
    year: 2021,
    workTypes: [
      "Ideation",
      "Coffee table Designs",
      "Marketing",
      "Exhibition Graphics",
    ],
    cover: {
      type: "video",
      src: "/images/projects/nature/nature-morte-video.mp4", // or a full https:// URL
      poster: "/images/projects/nature/nature-cover-img.webp", // optional
      alt: "Nature Morte — Strange Attractors exhibition poster for Bharti Kher",
      position: "50% 44%", // keeps the gold sphere vertically centred
      // The artist's name is burned into the bottom of the video. Phones show
      // the cover at the video's own 3:2 shape, so nothing would be cropped:
      // a wider frame pinned to the top cuts the name off. The text starts 75%
      // down the frame; 21:10 pinned at the top shows only the top ~71%.
      mobile: { aspect: "21/10", position: "50% 0%" },
    },
  },
  {
    slug: "bira-netflix",
    title: "Bira + Netflix",
    alt: "Stranger Things character illustration",
    src: "/images/projects/netflix/Asset 1@4x.webp",
    client: "Bira + Netflix",
    workTypes: ["Campaign", "Print", "Illustration", "Social Media"],
    year: 2021,
    cover: {
      type: "video",
      src: "/images/projects/netflix/bira+netflix.mp4",
      poster: "", // optional
      alt: "Nature Morte — Strange Attractors exhibition poster for Bharti Kher",
      position: "50% 50%",
    },
  },
  {
    slug: "regalium",
    title: "Regalium",
    alt: "Regalium — leather bags film",
    src: "/images/glance/regalium.mp4",
    srcType: "video",
    // TODO: client / work types / year were copied from a reference screenshot
    // of another project — replace with the real Regalium details.
    client: "Regalium",
    year: "2024-25",
    workTypes: ["Branding", "Identity", "print"],
    cover: {
      type: "image",
      src: "/images/projects/regalium/regalium-cover-img.jpg",
      alt: "Regalium — leather bags film",
      position: "50% 50%",
    },
  },
  {
    slug: "sbac-law",
    title: "SBAC Law",
    alt: "SBAC Law printed stationery",
    src: "/images/glance/Asset 8@4x.webp",
    client: "SBAC Law",
    year: 2026,
    workTypes: ["Branding", "Identity", "Print"],
    cover: {
      type: "video",
      src: "/images/projects/sbac/sbac-hero-video.mp4",
      poster: "/images/projects/sbac/sbac-cover-img.png",
      alt: "Molten lava flowing between cracks in dark volcanic rock",
      position: "50% 50%",
      sound: true,
    },
  },
  {
    slug: "bangalore-art-weekend",
    title: "Bangalore Art Weekend",
    alt: "Bangalore Art Weekend booklet",
    src: "/images/glance/Asset 9@4x.webp",
    client: "Bangalore Art Weekend + Delhi Art Weekend",
    workTypes: ["Art Direction", "Design"],
    year: 2023,
    cover: {
      type: "image",
      src: "/images/projects/bangalore/bangalore-cover-img.webp",
      alt: "Bangalore Art Weekend booklet",
      position: "50% 50%",
      // A wide banner: the default 3:2 phone frame would cut off both sides,
      // so phones show it at its own shape, uncropped.
      mobile: { aspect: "2567/958" },
    },
  },
  {
    slug: "xarpie",
    title: "Xarpie",
    alt: "Xarpie AI solutions book cover",
    src: "/images/glance/Asset 10@4x.webp",
  },
  {
    slug: "madstarbase",
    title: "MadStarBase",
    alt: "Saat Samundar cover — a film star cut out against pink dahlias in a plum frame",
    src: "/images/projects/madstar/saat samundar-03.jpg",
    client: "MadStarBase",
    year: "2024-25",
    workTypes: ["Branding", "Identity", "print"],
    cover: {
      type: "image",
      src: "/images/projects/madstar/madstar-hero.jpg",
      alt: "MadStarBase wordmark beside the DJ duo on a basketball court, ringed by UFOs and rainbow trails",
      position: "50% 50%",
      // A wide banner: phones show it at its own shape, uncropped.
      mobile: { aspect: "2562/959" },
    },
  },
  {
    slug: "wallis",
    title: "Wallis",
    alt: "Wallis identity — business cards held in hand",
    src: "/images/glance/Asset 6@4x.webp",
    client: "Wallis",
    year: "2024-25",
    workTypes: ["Branding", "Identity", "print"],
    cover: {
      type: "split",
      left: {
        type: "image",
        src: "/images/projects/wallis/wallis-header-w.webp",
        alt: "Wallis W monogram on a patterned white field",
      },
      right: {
        type: "video",
        src: "/images/projects/wallis/wallis header half.mp4",
        alt: "The wallis wordmark animating on its construction grid",
      },
      mobile: { aspect: "2563/962" },
    },
  },
  {
    slug: "qomix",
    title: "Qomix",
    alt: "Qomix — Good Science, Bad Poetry comic cover",
    src: "/images/projects/qomix/11.webp",
    client: "Qomix",
    year: 2023,
    workTypes: [
      "Editorial Design",
      "Illustration System",
      "Social Campaigns",
    ],
    cover: {
      type: "image",
      src: "/images/projects/qomix/qomix-hero.webp",
      alt: "Qomix wordmark and the line “Knowledge Beyond Curriculum” beside a fan of comic covers and pages",
      position: "50% 50%",
      // A wide banner: phones show it at its own shape, uncropped.
      mobile: { aspect: "5329/1996" },
    },
  },
  {
    slug: "ms-kumars",
    title: "Ms. Kumar’s Farm Shop",
    alt: "Ms. Kumar’s Star Fruit Pickle jar among tomatoes on a red set",
    src: "/images/projects/Kumars/1.webp",
    client: "Ms. Kumar’s Farm Shop",
    year: "2024-25",
    workTypes: ["Branding", "Identity", "Packaging"],
    subHeroLines: {
      client: ["Ms. Kumar’s", "Farm Shop"],
      workType: ["Branding, Identity,", "Packaging"],
    },
    cover: {
      type: "video",
      src: "/images/projects/Kumars/kumars-hero.mp4",
      poster: "/images/projects/Kumars/1.webp",
      alt: "Ms. Kumar’s Farm Shop — hand-drawn ingredient medallions for Star Fruit Pickle, Wheat and Risotto mix on a red label",
      position: "50% 50%",
      // Shown whole at every width: the banner takes the video's own shape.
      aspect: "2048/764",
      mobile: { aspect: "2048/764" },
    },
  },
  {
    slug: "pooof",
    title: "Pooof",
    alt: "POOOF! Sea Salt and Kaffir Lime kettle chips pack, covered in hand-drawn characters",
    src: "/images/projects/pooof/3.webp",
    client: "Pooof",
    year: 2015,
    workTypes: ["Identity", "Packaging"],
    cover: {
      type: "image",
      src: "/images/projects/pooof/poof-hero.webp",
      alt: "Doodle sketches in progress on the desk beside the finished POOOF! Sea Salt and Kaffir Lime pack on yellow",
      position: "50% 50%",
      // Shown whole at every width: the banner takes the image's own shape.
      aspect: "5347/1996",
      mobile: { aspect: "5347/1996" },
    },
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

/** For hand-coded pages, where the slug is known to exist. */
export function requireProject(slug: string) {
  const project = getProject(slug);

  if (!project) throw new Error(`Unknown project slug: ${slug}`);

  return project;
}

/** The project after this one in the list, wrapping round to the first. */
export function getNextProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);

  return PROJECTS[(index + 1) % PROJECTS.length];
}
