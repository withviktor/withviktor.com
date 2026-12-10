import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

// Every page in Czech (the main language) with its English alternate, so search engines pair them.
const pages = [
  { path: "/", priority: 1 },
  { path: "/stack", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority }) => {
    const languages = { cs: `${site.url}${localePath("cs", path)}`, en: `${site.url}${localePath("en", path)}` };
    return (["cs", "en"] as const).map((lang) => ({
      url: languages[lang],
      changeFrequency: "monthly" as const,
      priority: lang === "cs" ? priority : priority * 0.9,
      alternates: { languages },
    }));
  });
}
