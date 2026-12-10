import type { Metadata } from "next";
import { Art } from "@/components/tiles";
import { dictionaryFor, getDictionary } from "@/lib/dictionaries";
import { hasLocale, localePath } from "@/lib/i18n";
import { stack } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/stack">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "cs";
  const t = dictionaryFor(locale).stack;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: localePath(locale, "/stack"),
      languages: { cs: localePath("cs", "/stack"), en: localePath("en", "/stack"), "x-default": localePath("cs", "/stack") },
    },
  };
}

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Laid out like an Apple Tech Specs page: a category on the left, the details on the right, hairlines between. */
export default async function StackPage() {
  const t = (await getDictionary()).stack;

  return (
    <main>
      {/* Local nav bar, like the product name bar under Apple's global nav */}
      <div className="border-b border-hairline/70">
        <div className="mx-auto flex h-[52px] max-w-[1024px] items-center px-4 sm:px-[22px]">
          <p className="text-[21px] font-semibold tracking-[0.011em]">{t.bar}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
        <header className="reveal border-b border-hairline/70 pt-12 pb-10 sm:pt-16 sm:pb-14" style={delay(0)}>
          <h1 className="text-[40px] leading-[1.1] font-semibold text-balance sm:text-[56px] sm:leading-[1.07]">{t.title}</h1>
          <p className="mt-3 text-[17px] text-muted-foreground">{t.subtitle}¹</p>
        </header>

        {stack.map((group, g) => (
          <section
            key={group.id}
            aria-labelledby={`spec-${group.id}`}
            className="reveal grid gap-6 border-b border-hairline/70 py-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:gap-8 sm:py-12"
            style={delay(g + 1)}
          >
            <h2 id={`spec-${group.id}`} className="text-[24px] leading-[1.17] font-semibold tracking-[0.009em] sm:text-[28px] sm:leading-[1.14]">
              {t.categories[group.id]}
            </h2>
            <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <Art kind={item.kind} />
                    <p className="mt-4 text-[17px] font-semibold group-hover:text-link group-hover:underline">{item.name}</p>
                    <p className="mt-1 text-[14px] leading-[1.43] text-muted-foreground">
                      {t.uses[item.kind as keyof typeof t.uses]}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="py-10 text-[12px] leading-[1.33] text-muted-foreground">1. {t.footnote}</p>
      </div>
    </main>
  );
}
