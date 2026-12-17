"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/content/profile";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../../primitives";
import { ViewToggle } from "../../view-mode";
import { CommandPaletteTrigger } from "./command-palette";
import { DEV_SECTIONS } from "./sections";

// Highlights the tab for whichever section sits in the top band of the
// viewport, or the last section (Contact) once the page is scrolled to the
// bottom: the page is too short for Contact to ever reach the top band.
function useActiveSection() {
  const [active, setActive] = useState(DEV_SECTIONS[0].id);

  useEffect(() => {
    const visible = new Set();
    const pick = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const current = atBottom
        ? DEV_SECTIONS.at(-1)
        : DEV_SECTIONS.find((s) => visible.has(s.id));
      if (current) setActive(current.id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting
            ? visible.add(entry.target.id)
            : visible.delete(entry.target.id),
        );
        pick();
      },
      { rootMargin: "-120px 0px -55% 0px" },
    );
    DEV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Reaching (or leaving) the bottom doesn't move any section across the
    // observer's band, so re-check on scroll too, once per frame.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(pick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

// Width of the edge fades on the section tab strip.
const FADE = 40;

// The section tab strip scrolls sideways on narrow screens. Fade whichever
// edge has more tabs beyond it, so a cut-off tab reads as "more this way",
// and keep the active tab scrolled into view as the page moves.
function useTabStrip(active) {
  const ref = useRef(null);
  const [more, setMore] = useState({ start: false, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setMore({
        start: el.scrollLeft > 4,
        end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    const tab = el?.querySelector('[aria-current="location"]');
    if (!el || !tab) return;
    // Bring the whole tab clear of the fades, scrolling as little as possible.
    const left = tab.offsetLeft - FADE;
    const right = tab.offsetLeft + tab.offsetWidth + FADE - el.clientWidth;
    const target =
      el.scrollLeft > left ? left : el.scrollLeft < right ? right : null;
    if (target === null) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  const stops = [
    more.start ? `transparent, #000 ${FADE}px` : "#000",
    more.end ? `#000 calc(100% - ${FADE}px), transparent` : "#000",
  ].join(", ");
  const mask =
    more.start || more.end ? `linear-gradient(to right, ${stops})` : undefined;

  return [ref, { maskImage: mask, WebkitMaskImage: mask }];
}

export default function DevHeader() {
  const active = useActiveSection();
  const [stripRef, stripStyle] = useTabStrip(active);

  return (
    // On short screens (phones in landscape) the header sticks 3.5rem above
    // the top, so the bar row scrolls away and only the section tabs stay
    // pinned (about 12% of the screen instead of over 25%).
    <header className="sticky top-0 z-50 border-b border-pf-border bg-pf-surface/90 backdrop-blur-md [@media(max-height:30rem)]:-top-14">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:px-8">
        <a
          href="#overview"
          className="pf-tap flex min-w-0 items-center gap-2.5 font-code text-[13px]"
        >
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-full border border-pf-border bg-pf-card font-display text-xs text-pf-accent"
          >
            MC
          </span>
          {/* Wraps (at the slash) rather than truncating with enlarged text. */}
          <span className="min-w-0 leading-tight text-pf-muted [overflow-wrap:anywhere]">
            {PROFILE.handle}
            <wbr />
            <span aria-hidden className="px-1.5">/</span>
            <span className="text-pf-text">portfolio</span>
          </span>
        </a>

        <div className="ml-auto flex items-center gap-3">
          <CommandPaletteTrigger />
          <ViewToggle className="hidden sm:inline-flex" />
          <ButtonLink
            href={PROFILE.resume}
            variant="primary"
            size="sm"
            icon={ArrowUpRight}
            external
            className="hidden md:inline-flex"
          >
            Resume
            <span className="sr-only">({PROFILE.resumeInfo})</span>
          </ButtonLink>
        </div>
      </div>

      <nav aria-label="Sections" className="mx-auto max-w-6xl px-2 md:px-6">
        <ul
          ref={stripRef}
          style={stripStyle}
          className="-mb-px flex overflow-x-auto [scrollbar-width:none]"
        >
          {DEV_SECTIONS.map(({ id, label, icon: Icon, count }) => {
            const current = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    // Tabs sit in a scrolling strip that would clip pf-tap, so they
                    // grow with padding instead on touch screens (44px tall).
                    "flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-[13px] transition-colors pointer-coarse:py-3",
                    current
                      ? "border-pf-orange text-pf-text"
                      : "border-transparent text-pf-muted hover:text-pf-text",
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                  {label}
                  {count != null && (
                    <span className="rounded-full bg-pf-border px-1.5 py-px font-code text-xs text-pf-text">
                      {count}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
