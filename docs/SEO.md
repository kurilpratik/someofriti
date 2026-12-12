# SEO

What has been done on the site for SEO. The goal is to bring in projects, collaborations and work, from Delhi and remotely from anywhere.

Add to this list whenever a change is made for SEO.

## Already in place

- Per-page titles, descriptions and canonical URLs (`pageMetadata` in `lib/site.ts`).
- Open Graph and Twitter share cards, with a 1200 × 630 share image per project (`public/images/share/`).
- `sitemap.xml` (`app/sitemap.ts`) and `robots.txt` (`app/robots.ts`).
- One `<h1>` per page and descriptive alt text on images.

## Actions taken

- **Linked social profiles.** Instagram and LinkedIn are listed in the Person structured data (`sameAs`), so Google can tie them to the site. Driven by `SOCIALS` in `lib/site.ts`.
- **Listed services.** The structured data lists six services, each serving New Delhi, India and worldwide (remote). Edit `SERVICES_OFFERED` in `lib/site.ts`; keep it in line with `components/about/Services.tsx`.
- **One identity across pages.** The person and website have fixed ids (`https://someofriti.com/#person`, `/#website`) that every page points to. Builders are in `lib/jsonld.ts`.
- **Structured data on every project page.** Each project describes itself as a CreativeWork: client, year, work types, share image, creator. Rendered from `components/project/ProjectSubHero.tsx`, so new project pages get it automatically.
- **Said she works remotely.** The site title ends "in New Delhi & Remote". The home, About and Hire descriptions and the footer say she works with clients worldwide.
- **Added keywords** for freelance, remote, brand identity, illustration and packaging searches (`app/layout.tsx`).
- **Removed fake sitemap dates.** `lastModified` was the build time on every deploy, which Google learns to ignore.
- **Fixed structured data escaping.** `components/JsonLd.tsx` now escapes `<` correctly.
- **Confirmed the domain.** Canonicals, the sitemap and structured data all use `https://someofriti.com`. `www` and `http` redirect there. `NEXT_PUBLIC_SITE_URL` is deliberately left unset, so the value in `lib/site.ts` is used. If it is ever set, it must be set where the site is built (it is copied in at build time), with no trailing slash.
