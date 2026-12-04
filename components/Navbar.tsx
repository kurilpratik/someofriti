"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import NavHeightSync from "@/components/NavHeightSync";
import { handleSamePageClick } from "@/components/SamePageLink";

/** `match` lists the path prefixes (besides the link's own page) that count as active. */
const navItems = [
  { label: "Projects", href: "/#projects", match: ["/projects", "/more-work"] },
  { label: "Services", href: "/about#services", match: [] },
  { label: "About", href: "/about", match: [] },
  { label: "Contact", href: "/hire", match: [] },
  { label: "Playtime", href: "/playtime", match: [] },
];

type NavItem = (typeof navItems)[number];

function splitHref(href: string) {
  const hashIndex = href.indexOf("#");

  return hashIndex === -1
    ? { path: href, hash: null }
    : { path: href.slice(0, hashIndex), hash: href.slice(hashIndex + 1) };
}

function startsWithPath(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Which section link is in view on the current page. A link with a hash
 * (`/about#services`) is active while its section crosses a line 40% down the
 * viewport; the page's plain link (`/about`) is active the rest of the time.
 */
function useActiveSection(pathname: string) {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const ids = navItems
      .map((item) => splitHref(item.href))
      .filter(({ path, hash }) => hash && path === pathname)
      .map(({ hash }) => hash as string);

    if (ids.length === 0) {
      setSection(null);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.4;
      const current = ids.find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();

        return rect ? rect.top <= probe && rect.bottom > probe : false;
      });

      setSection(current ?? null);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return section;
}

function isActive(item: NavItem, pathname: string, section: string | null) {
  const { path, hash } = splitHref(item.href);

  if (item.match.some((prefix) => startsWithPath(pathname, prefix))) {
    return true;
  }

  if (path !== pathname) return false;

  return hash ? section === hash : section === null;
}

/**
 * The hand-drawn red double underline from the Services heading, scaled down
 * for the nav labels.
 */
function NavUnderline() {
  return (
    <svg
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="text-brand-red pointer-events-none absolute -inset-x-1.5 -bottom-2.5 h-2 w-[calc(100%+0.75rem)] overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    >
      <path d="M5 1.5c28-.5 58 0 90 1" vectorEffect="non-scaling-stroke" />
      <path d="M1 6.5c32-.5 66 0 98 1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const MENU_ID = "mobile-nav-menu";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuHeight, setMenuHeight] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  const section = useActiveSection(pathname);

  // The panel is absolutely positioned, so `fr` grid tracks can't size it.
  // Measure the list instead and animate an exact max-height, which keeps the
  // slide the same speed as the menu however many items it holds.
  useEffect(() => {
    const list = listRef.current;

    if (!list) return;

    const update = () => setMenuHeight(list.scrollHeight);

    update();

    const observer = new ResizeObserver(update);

    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  // Close on Escape, and whenever the viewport grows past the mobile
  // breakpoint so the panel can't stay open behind the desktop links.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 48rem)");
    const onBreakpointChange = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };

    onBreakpointChange();
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [isMenuOpen]);

  return (
    <header
      data-site-header
      className="text-brand-ivory sticky top-0 z-50 w-full bg-black"
    >
      <NavHeightSync />
      <nav
        aria-label="Main navigation"
        className="page-container flex items-center justify-between gap-6 py-6"
      >
        <Link
          href="/"
          aria-label="Home"
          onClick={() => setIsMenuOpen(false)}
          className="inline-flex items-center"
          data-cursor="none"
        >
          <Image
            src="/images/logo/someofriti-logo.png"
            alt="someofriti logo"
            width={260}
            height={80}
            priority
            className="h-auto w-[120px] sm:w-[150px] lg:w-[160px]"
          />
        </Link>

        <ul className="hidden items-center gap-5 text-[0.78rem] font-medium tracking-[0.2em] text-[#f5f1ea]/85 uppercase sm:gap-8 md:flex md:text-[0.9rem]">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={(event) => handleSamePageClick(event, item.href)}
                aria-current={
                  isActive(item, pathname, section) ? "page" : undefined
                }
                className="relative inline-block transition-opacity duration-200 hover:opacity-100"
              >
                {item.label}
                {isActive(item, pathname, section) && <NavUnderline />}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="-mr-2 inline-flex h-10 w-10 flex-col items-center justify-center gap-[7px] p-2 md:hidden"
        >
          <span
            aria-hidden
            className={`bg-brand-ivory block h-px w-6 origin-center transition-transform duration-300 ease-out motion-reduce:transition-none ${
              isMenuOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden
            className={`bg-brand-ivory block h-px w-6 origin-center transition-transform duration-300 ease-out motion-reduce:transition-none ${
              isMenuOpen ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/*
        Slide-down panel. It sits absolutely under the nav so the sticky header
        keeps its height (and `--nav-height` stays correct) while the menu is
        open, and the page below is never pushed down.
      */}
      <div
        id={MENU_ID}
        inert={!isMenuOpen}
        style={{ maxHeight: isMenuOpen ? menuHeight : 0 }}
        className={`absolute inset-x-0 top-full overflow-hidden bg-black transition-[max-height,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul
          ref={listRef}
          className="page-container space-y-4 pb-7 text-[0.8rem] font-medium tracking-[0.2em] text-[#f5f1ea]/85 uppercase"
        >
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={(event) => {
                  handleSamePageClick(event, item.href);
                  setIsMenuOpen(false);
                }}
                aria-current={
                  isActive(item, pathname, section) ? "page" : undefined
                }
                className="relative inline-block transition-opacity duration-200 hover:opacity-100"
              >
                {item.label}
                {isActive(item, pathname, section) && <NavUnderline />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
