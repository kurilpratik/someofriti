import type { Metadata, Viewport } from "next";

import {
  AUTHOR_NAME,
  SHARE_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

import MediaCursor from "@/components/MediaCursor";

import "./globals.css";

const FONT_KIT = "https://use.typekit.net/exs8xre.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Child pages set a bare title, e.g. "Nature Morte" -> "Nature Morte | someofriti".
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  category: "design",
  keywords: [
    "Riti Wig",
    "someofriti",
    "senior graphic designer",
    "graphic designer Delhi",
    "graphic designer New Delhi",
    "freelance graphic designer",
    "remote graphic designer",
    "illustrator India",
    "freelance illustrator",
    "brand identity designer",
    "brand identity designer India",
    "packaging designer",
    "visual identity",
    "art direction",
    "exhibition design",
    "campaign design",
    "design portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  // Matches the body background, so mobile browser chrome blends in.
  themeColor: "#f1f5f9",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <head>
        {/* Adobe Fonts kit: Degular ("degular-variable", 200-800) and Ivy Ora ("ivyora-display", 100-700, upright + italic).
            Kept as a blocking stylesheet on purpose: loading it without
            blocking was ~1.5 s faster on mobile, but the text visibly jumped
            from the fallback fonts to the kit, and the design relies on the
            real fonts from the first paint. Both Adobe hosts are preconnected
            to shorten the wait. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href={FONT_KIT} />
      </head>
      <body className="flex min-h-full flex-col bg-slate-100 text-slate-900">
        {children}
        <MediaCursor />
      </body>
    </html>
  );
}
