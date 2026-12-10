// Languages. Czech is the main language and lives at the root (/, /stack);
// English lives under /en (/en, /en/stack). Same layout as hej.studio.

export const locales = ["cs", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "cs";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The URL of `path` (e.g. "/stack" or "/#contact") in a language. */
export function localePath(lang: Locale, path = "/"): string {
  if (lang === defaultLocale) return path;
  if (path === "/") return "/en";
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  return `/en${path}`;
}

/** The language-free part of a browser path: "/en/stack" and "/stack" both give "/stack". */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(cs|en)(?=\/|$)/);
  const rest = match ? pathname.slice(match[0].length) : pathname;
  return rest || "/";
}
