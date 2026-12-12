import type { Metadata } from "next";

/**
 * Site-wide constants used by metadata, the sitemap and robots.txt.
 *
 * The domain isn't final yet: set NEXT_PUBLIC_SITE_URL in the deploy
 * environment (and .env.local) and every absolute URL follows.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://someofriti.com";

export const SITE_NAME = "someofriti";
export const AUTHOR_NAME = "Riti Wig";
export const AUTHOR_ROLE = "Senior Graphic Designer & Illustrator";
export const LOCATION = "New Delhi, India";

export const CONTACT_EMAIL = "getstarted@someofriti.com";

/** Social profiles listed in the footer. */
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/someofriti" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/riti-wig-11515616b",
  },
] as const;

/** How the footer and metadata say she works beyond Delhi. */
export const WORKS_REMOTELY = "working with clients worldwide";

export const SITE_TITLE = `${SITE_NAME} - ${AUTHOR_NAME}, Senior Graphic Designer in New Delhi & Remote`;

export const SITE_DESCRIPTION =
  "Riti Wig is a senior graphic designer and illustrator in New Delhi, working with clients worldwide — brand identity, campaigns, print and exhibition design for culture and luxury brands.";

/**
 * What she can be hired for, as structured data (lib/jsonld.ts). Keep in step
 * with the list on /about (components/about/Services.tsx).
 */
export const SERVICES_OFFERED = [
  {
    name: "Brand identity design",
    description:
      "Identities built from what a brand stands for: logos, visual systems, print and stationery.",
  },
  {
    name: "Illustration",
    description:
      "Illustration systems for campaigns, editorial, packaging and albums.",
  },
  {
    name: "Visualisation and art direction",
    description:
      "Giving form to ideas and narratives: campaigns, exhibitions and festival collateral.",
  },
  {
    name: "Packaging design",
    description: "Packaging and labels for food, drink and lifestyle brands.",
  },
  {
    name: "Exhibition and print design",
    description:
      "Exhibition graphics, catalogues, coffee table books and printed matter.",
  },
  {
    name: "Website design",
    description:
      "Extending a brand's personality into websites that are clear to navigate.",
  },
] as const;

/** The image social platforms show when a link to the site is shared. */
export const SHARE_IMAGE = {
  url: "/images/share/site.jpg",
  width: 1200,
  height: 630,
  alt: `${AUTHOR_NAME} — senior graphic designer and illustrator based in ${LOCATION}`,
} as const;

/**
 * A project's own share image. Every project in lib/projects.ts needs a
 * 1200x630 file at public/images/share/<slug>.jpg.
 */
export function projectShareImage({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  return {
    url: `/images/share/${slug}.jpg`,
    width: 1200,
    height: 630,
    alt: `${title} — design work by ${AUTHOR_NAME}`,
  };
}

/**
 * Per-page metadata: title, description, canonical URL and matching
 * Open Graph / Twitter cards. Uses the site's share image unless given `image`.
 *
 * `path` is the route, e.g. "/about" or "/projects/nature-morte".
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image = SHARE_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
