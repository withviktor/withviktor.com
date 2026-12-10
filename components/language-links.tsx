"use client";

import { usePathname } from "next/navigation";
import { localePath, locales, stripLocale, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { cs: "Čeština", en: "English" };

/**
 * "Čeština | English", linking to the current page in each language, as at the bottom of apple.com.
 * Plain <a>, not <Link>: switching language loads a fresh document, since <html lang> and the whole layout change.
 */
export function LanguageLinks({ current, label }: { current: Locale; label: string }) {
  const path = stripLocale(usePathname());
  return (
    <nav aria-label={label}>
      <ul className="flex items-center">
        {locales.map((l, i) => (
          <li key={l} className={i > 0 ? "border-l border-hairline pl-2.5 ml-2.5" : undefined}>
            {l === current ? (
              <span aria-current="true" className="font-semibold text-foreground/90">
                {names[l]}
              </span>
            ) : (
              <a href={localePath(l, path)} hrefLang={l} lang={l} className="hover:text-foreground hover:underline">
                {names[l]}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
