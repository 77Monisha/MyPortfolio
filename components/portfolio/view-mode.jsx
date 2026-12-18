"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// Professional (the GitHub-style profile at /) is the
// default; Developer (/developer) is the more detailed alternative. Each view is its
// own route, so the toggle is navigation rather than local state.
const VIEWS = [
  { href: "/", label: "Professional", paths: ["/"] },
  { href: "/developer", label: "Developer", paths: ["/developer"] },
];

export function ViewToggle({ className, fullWidth = false }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Portfolio view"
      className={cn(
        "inline-flex rounded-full border border-pf-border bg-pf-bg p-1",
        fullWidth && "flex w-full",
        className,
      )}
    >
      {/* Wraps instead of overflowing when text is enlarged on narrow screens. */}
      <ul className={cn("flex flex-wrap", fullWidth && "w-full")}>
        {VIEWS.map((view) => {
          const active = view.paths.includes(pathname);
          return (
            <li key={view.href} className={cn(fullWidth && "flex-1")}>
              <Link
                href={view.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "pf-tap block rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200",
                  fullWidth && "py-2.5 text-center text-sm",
                  active
                    ? "bg-pf-accent text-pf-bg"
                    : "text-pf-muted hover:text-pf-text",
                )}
              >
                {view.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
