import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "@/lib/i18n";
import { cs } from "./cs";
import { en, type Dictionary } from "./en";

const dictionaries: Record<Locale, Dictionary> = { cs, en };

/** The current page's language, read from the [lang] root segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** The copy for the current page's language. Server Components only. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()];
}

/** The copy for a given language, for places without root params (e.g. the OG image route). */
export const dictionaryFor = (locale: Locale): Dictionary => dictionaries[locale];

export type { Dictionary };
