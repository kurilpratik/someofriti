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
- **Cover stills load first, resized.** A cover video's still used to be its `poster`, downloaded at full size (1.3 MB on Nature Morte, which took 9.8 s to finish loading its main content on mobile). It is now an `<Image>` under the video, loaded eagerly at high priority and resized for the screen (`CoverStill` in `components/project/ProjectSubHero.tsx`).
- **Fonts still block the first paint, on purpose.** Loading the Adobe Fonts stylesheet without blocking saved about 1.5 s on mobile, but text jumped from Arial/Georgia to the real fonts, so it was reverted. Both Adobe hosts (`use.typekit.net`, `p.typekit.net`) are preconnected to shorten the wait (`app/layout.tsx`).
- **Homepage grid images load eagerly**, since they are on screen at load and Next.js flagged them as the main content (`components/ProjectsAtAGlance.tsx`).
- **Compressed the videos** from 94 MB to 20 MB in total, with no visible quality loss (similarity to the originals 0.985–0.997 SSIM). Settings: H.264, CRF 26 (21 for Nature Morte's cover), `-preset slow`, at most 1920 px wide, at most 30 fps, `+faststart` so playback starts before the file finishes downloading, and audio removed from muted videos (kept on the SBAC cover, which plays with sound). The Wallis video went from `.mov` to `.mp4`. Originals are in git history. For new videos, use the same settings; ffmpeg ships with ShareX at `C:\Program Files\ShareX\ffmpeg.exe`:

  ```
  ffmpeg -i in.mp4 -vf "scale='min(1920,iw)':-2,fps='min(30,source_fps)'" -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -movflags +faststart -an out.mp4
  ```
- **Raised text contrast.** Footer column headings and the Hire form's hints and placeholders went from 45% to 60% opacity ivory on black (4.0:1 to 6.6:1; the minimum is 4.5:1) (`components/Footer.tsx`, `components/hire/HireForm.tsx`). Keep faint text at 50% or more on black.
- **Set up Google Search Console** and submitted `https://someofriti.com/sitemap.xml`. The site is hosted on Vercel; DNS is on Cloudflare (DNS only, not proxied), so the DNS verification record lives in Cloudflare.
