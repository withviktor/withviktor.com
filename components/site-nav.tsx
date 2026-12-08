import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#latest", label: "Latest" },
  { href: "/#difference", label: "Why me" },
  { href: "/stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

/** A slim, translucent bar that stays on top, like apple.com's global nav. */
export function SiteNav() {
  return (
    <header className="global-nav sticky top-0 z-40 border-b border-hairline/60">
      <nav
        aria-label="Main"
        className="mx-auto flex h-11 max-w-[1024px] items-center justify-between gap-6 px-4 text-[12px] tracking-[-0.01em] sm:px-[22px]"
      >
        <Link href="/" className="text-[14px] font-semibold text-foreground/90 transition-opacity hover:opacity-70">
          {site.name}
        </Link>
        <ul className="flex items-center gap-5 sm:gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-foreground/80 transition-colors hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
