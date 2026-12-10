import Link from "next/link";
import { LanguageLinks } from "@/components/language-links";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";
import { site, socialTiles } from "@/lib/site";

/** Cached, so the prerendered shell stays static (Cache Components forbids a bare `new Date()`). */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

/** Dense, quiet footer in columns, as on apple.com. */
export async function SiteFooter() {
  const lang = await getLocale();
  const { footer: t, links } = await getDictionary();

  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: t.explore,
      links: [
        { label: t.home, href: localePath(lang) },
        { label: t.latest, href: localePath(lang, "/#latest") },
        { label: t.difference, href: localePath(lang, "/#difference") },
        { label: t.stack, href: localePath(lang, "/stack") },
      ],
    },
    {
      title: t.work,
      links: [
        { label: "Hej Studio", href: links.studio, external: true },
        { label: t.email, href: `mailto:${site.email}` },
      ],
    },
    {
      title: t.follow,
      links: socialTiles
        .filter((s) => s.href)
        .map((s) => ({ label: s.platform ?? s.label, href: s.href!, external: true })),
    },
  ];

  return (
    <footer className="border-t border-hairline/60 bg-surface text-[12px] leading-[1.33] tracking-[-0.01em] text-muted-foreground">
      <div className="mx-auto max-w-[1024px] px-4 pt-4 pb-5 sm:px-[22px]">
        <p className="border-b border-hairline pb-4">
          {t.lineStart}
          <a href={links.studio} target="_blank" rel="noopener noreferrer" className="link">
            {t.lineStudio}
          </a>
          {t.lineMiddle}
          <a href={`mailto:${site.email}`} className="link">
            {t.lineEmail}
          </a>
          {t.lineEnd}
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

        <div className="flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © <Year /> {site.name}. {t.rights}
          </p>
          <LanguageLinks current={lang} label={t.language} />
        </div>
      </div>
    </footer>
  );
}
