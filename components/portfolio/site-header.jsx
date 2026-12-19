"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import {
  restoreMotionPaused,
  setMotionPaused,
  useMotionPaused,
} from "@/lib/motion-pause";
import { NAV_LINKS, PROFILE } from "@/lib/content/profile";
import { ButtonLink } from "./primitives";
import { ViewToggle } from "./view-mode";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const motionPaused = useMotionPaused();
  const headerRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(restoreMotionPaused, []);

  // While the mobile menu is open: focus its first link, lock the page
  // behind it, and close it on Escape (focus back to the menu button), on a
  // tap outside the header, or when the window widens past lg (where the
  // menu is hidden and the lock would otherwise stick).
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector("a, button")?.focus();

    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  // Tabbing out of the header closes the menu, so focus never ends up on
  // page content that can't scroll into view behind it.
  const onHeaderBlur = (e) => {
    if (open && !headerRef.current?.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onBlur={onHeaderBlur}
      className="sticky top-0 z-50 border-b border-pf-border bg-pf-bg/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-8">
        <a
          href="#top"
          className="pf-tap font-code text-[13px] font-medium tracking-[0.08em] text-pf-text"
        >
          {PROFILE.wordmark}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[13px] text-pf-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-pf-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden items-center gap-4 lg:flex">
            <ViewToggle />
            <ButtonLink
              href={PROFILE.resume}
              variant="primary"
              size="sm"
              icon={ArrowUpRight}
              external
            >
              Resume
              <span className="sr-only">({PROFILE.resumeInfo})</span>
            </ButtonLink>
          </div>

          {/* WCAG 2.2.2: stops the marquee, glyph field, water ripple and
              status ping. Same label in both states; aria-pressed says which. */}
          <button
            type="button"
            className="pf-tap grid size-9 place-items-center rounded-full border border-pf-border text-pf-muted transition-colors hover:text-pf-text"
            aria-pressed={motionPaused}
            aria-label="Pause animations"
            title={motionPaused ? "Play animations" : "Pause animations"}
            onClick={() => setMotionPaused(!motionPaused)}
          >
            {motionPaused ? (
              <Play aria-hidden className="size-4" />
            ) : (
              <Pause aria-hidden className="size-4" />
            )}
          </button>

          <button
            ref={buttonRef}
            type="button"
            className="pf-tap -mr-2 rounded-md p-2 text-pf-text lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          ref={menuRef}
          id="mobile-menu"
          aria-label="Mobile"
          // The page behind is locked, so a menu taller than a short
          // (landscape) screen scrolls on its own.
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-pf-border bg-pf-bg px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-pf-border py-3 text-sm text-pf-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={PROFILE.resume}
            variant="primary"
            icon={ArrowUpRight}
            external
            meta={PROFILE.resumeInfo}
            className="mt-5 w-full"
          >
            Resume
          </ButtonLink>
        </nav>
      )}

    </header>
  );
}
