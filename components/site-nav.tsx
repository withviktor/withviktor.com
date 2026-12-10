"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/#latest", label: "Latest" },
  { href: "/#difference", label: "Why me" },
  { href: "/stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

/**
 * A slim, translucent bar that stays on top, like apple.com's global nav.
 * On phones the links fold into a full-screen menu behind a two-line button, as on apple.com.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close when the route changes (e.g. the back button). Done during render, as React recommends over an effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Close on Escape, and stop the page behind from scrolling while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 ${open ? "bg-background" : "global-nav border-b border-hairline/60"}`}>
      <nav
        aria-label="Main"
        className="mx-auto flex h-11 max-w-[1024px] items-center justify-between gap-6 px-4 text-[12px] tracking-[-0.01em] sm:px-[22px]"
      >
        <Link
          href="/"
          className="text-[14px] font-semibold whitespace-nowrap text-foreground/90 transition-opacity hover:opacity-70"
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-9 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="whitespace-nowrap text-foreground/80 transition-colors hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 grid size-11 place-items-center rounded-full text-foreground/80 outline-none focus-visible:ring-2 focus-visible:ring-action sm:hidden"
        >
          <span aria-hidden className="relative block h-3 w-[18px]">
            <span
              className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                open ? "top-[5.25px] rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                open ? "top-[5.25px] -rotate-45" : "top-2"
              }`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-11 bottom-0 overflow-y-auto bg-background sm:hidden">
          <ul className="flex flex-col gap-1 px-12 pt-6 pb-10">
            {links.map((l, i) => (
              <li key={l.href} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-[28px] leading-[1.14] font-semibold tracking-[0.007em] text-foreground/90 hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
