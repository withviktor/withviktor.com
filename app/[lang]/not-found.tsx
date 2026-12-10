import { ChevronRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary()).notFound;
  return { title: t.metaTitle, robots: { index: false } };
}

/** Apple's 404: one plain sentence and a way back. */
export default async function NotFound() {
  const lang = await getLocale();
  const t = (await getDictionary()).notFound;

  return (
    <main className="mx-auto flex min-h-[60svh] max-w-[1024px] flex-col items-center justify-center px-4 py-24 text-center sm:px-[22px]">
      <p className="text-[17px] font-semibold text-muted-foreground">404</p>
      <h1 className="mt-3 max-w-[20ch] text-[32px] leading-[1.125] font-semibold text-balance sm:text-[40px] sm:leading-[1.1]">
        {t.title}
      </h1>
      <p className="mt-4 text-[17px] text-muted-foreground">{t.text}</p>
      <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px]">
        {[
          { href: localePath(lang), label: t.home },
          { href: localePath(lang, "/stack"), label: t.stack },
        ].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link inline-flex items-center">
              {l.label}
              <ChevronRightIcon aria-hidden className="ml-0.5 size-[0.85em]" strokeWidth={2.5} />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
