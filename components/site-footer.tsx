import Link from "next/link";
import { site, socialTiles } from "@/lib/site";

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "The latest", href: "/#latest" },
      { label: "Why work with me", href: "/#difference" },
      { label: "Tech Specs", href: "/stack" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Hej Studio", href: site.studio, external: true },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
  {
    title: "Follow",
    links: socialTiles
      .filter((t) => t.href)
      .map((t) => ({ label: t.platform ?? t.label, href: t.href!, external: true })),
  },
];

/** Cached, so the prerendered shell stays static (Cache Components forbids a bare `new Date()`). */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

/** Dense, quiet footer in columns, as on apple.com. */
export function SiteFooter() {
  return (
    <footer className="bg-surface text-[12px] leading-[1.33] tracking-[-0.01em] text-muted-foreground">
      <div className="mx-auto max-w-[1024px] px-4 pt-4 pb-5 sm:px-[22px]">
        <p className="border-b border-hairline pb-4">
          Websites, online shops and marketing are made at{" "}
          <a href={site.studio} target="_blank" rel="noopener noreferrer" className="link">
            Hej Studio
          </a>
          . Everything else starts with an{" "}
          <a href={`mailto:${site.email}`} className="link">
            email
          </a>
          .
        </p>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 py-5 sm:grid-cols-3 md:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-2 font-semibold text-foreground/90">{col.title}</h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:underline">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="hover:text-foreground hover:underline">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-hairline pt-4 sm:flex-row sm:justify-between">
          <p>Copyright © <Year /> {site.name}. All rights reserved.</p>
          <a href={`mailto:${site.email}`} className="hover:text-foreground hover:underline">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
