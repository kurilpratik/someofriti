import type { ProjectSummary } from "@/lib/projects";
import { PROJECTS } from "@/lib/projects";
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  CONTACT_EMAIL,
  SERVICES_OFFERED,
  SHARE_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIALS,
  projectShareImage,
} from "@/lib/site";

/**
 * Structured data (schema.org JSON-LD), rendered with components/JsonLd.tsx.
 *
 * The person has a stable `@id`, so every project page can point at the same
 * entity instead of repeating it. That, plus `sameAs`, is what lets Google
 * join the site, Instagram and LinkedIn into one knowledge panel.
 */
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Where she takes work: Delhi in person, everywhere else remotely. */
const AREA_SERVED = [
  { "@type": "City", name: "New Delhi" },
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Worldwide (remote)" },
];

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: AUTHOR_NAME,
  alternateName: SITE_NAME,
  url: SITE_URL,
  email: `mailto:${CONTACT_EMAIL}`,
  image: `${SITE_URL}${SHARE_IMAGE.url}`,
  jobTitle: AUTHOR_ROLE,
  description: SITE_DESCRIPTION,
  sameAs: SOCIALS.map((social) => social.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Brand identity",
    "Visual systems",
    "Illustration",
    "Art direction",
    "Exhibition design",
    "Campaign design",
    "Editorial design",
    "Packaging design",
    "Website design",
  ],
  makesOffer: SERVICES_OFFERED.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: { "@id": PERSON_ID },
      areaServed: AREA_SERVED,
    },
  })),
  worksFor: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en-IN",
  author: { "@id": PERSON_ID },
  hasPart: PROJECTS.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    url: `${SITE_URL}/projects/${project.slug}`,
    ...yearOf(project),
    creator: { "@id": PERSON_ID },
  })),
};

/** One project page: the work, who made it, who it was for and what it was. */
export function projectJsonLd(project: ProjectSummary) {
  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.title,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${projectShareImage(project).url}`,
    ...yearOf(project),
    creator: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    ...(project.client
      ? { sourceOrganization: { "@type": "Organization", name: project.client } }
      : {}),
    ...(project.workTypes?.length
      ? {
          genre: project.workTypes,
          keywords: [project.client, ...project.workTypes]
            .filter(Boolean)
            .join(", "),
        }
      : {}),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/**
 * Years in lib/projects.ts are numbers or ranges like "2024-25"; schema.org
 * wants an ISO date, so use the first year.
 */
function yearOf(project: ProjectSummary) {
  const year = String(project.year ?? "").match(/^\d{4}/)?.[0];

  return year ? { dateCreated: year } : {};
}
