"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * Smooth-scrolls instead of navigating when a link points at the page we're
 * already on:
 * - `/about#services` (or `#services`) on /about scrolls to that section.
 * - `/about` on /about#services scrolls back to the top. Next treats this as
 *   a hash-only change and leaves the scroll position alone, so without this
 *   the click appears to do nothing.
 *
 * Any other link is left to navigate normally.
 */
export function handleSamePageClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const hashIndex = href.indexOf("#");
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);

  if (path && path !== window.location.pathname) return;

  if (hashIndex === -1) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState(null, "", href);
    return;
  }

  const target = document.getElementById(href.slice(hashIndex + 1));

  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", href);
}

type SamePageLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

/** A `Link` that smooth-scrolls on same-page clicks (see `handleSamePageClick`). */
export default function SamePageLink({
  href,
  onClick,
  ...props
}: SamePageLinkProps) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        handleSamePageClick(event, href);
        onClick?.(event);
      }}
      {...props}
    />
  );
}
