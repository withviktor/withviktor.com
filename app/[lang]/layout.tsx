import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "../globals.css";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { dictionaryFor, getDictionary, getLocale } from "@/lib/dictionaries";
import { hasLocale, localePath, locales } from "@/lib/i18n";
import { site, socialTiles } from "@/lib/site";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Both languages are prerendered: Czech at /, English at /en (see proxy.ts).
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "cs";
  const dict = dictionaryFor(locale);

  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s · ${site.name}` },
    description: dict.meta.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    keywords: [
      site.name,
      "Viktor Ciernava",
      "Hej Studio",
      "withviktor",
      ...(locale === "cs"
        ? ["webdesignér Ostrava", "tvorba webů Ostrava", "webdesign", "e-shop na míru", "Viktor Čierňava webdesignér"]
        : ["web designer Ostrava", "web design Czech Republic", "online shop design", "Viktor Čierňava web designer"]),
    ],
    alternates: {
      canonical: localePath(locale),
      languages: { cs: localePath("cs"), en: localePath("en"), "x-default": localePath("cs") },
    },
    openGraph: {
      type: "profile",
      url: localePath(locale),
      siteName: site.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: dict.meta.ogLocale,
      alternateLocale: locale === "cs" ? ["en_US"] : ["cs_CZ"],
      firstName: "Viktor",
      lastName: "Čierňava",
      username: "withviktor",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      creator: "@withviktor_",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const dict = await getDictionary();

  const nav = {
    label: dict.nav.label,
    home: localePath(lang),
    links: [
      { href: localePath(lang, "/#latest"), label: dict.nav.latest },
      { href: localePath(lang, "/#difference"), label: dict.nav.difference },
      { href: localePath(lang, "/stack"), label: dict.nav.stack },
      { href: localePath(lang, "/#contact"), label: dict.nav.contact },
    ],
    openMenu: dict.nav.openMenu,
    closeMenu: dict.nav.closeMenu,
    switchTo: dict.nav.switchTo,
  };

  // Tells search engines who this site is about, so it can show up for your name.
  // It lives in the layout, not a page: the layout stays mounted while browsing, so React never has to
  // create this <script> in the browser (it warns about that, since such scripts never run).
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: ["Viktor Ciernava", "withviktor"],
        givenName: "Viktor",
        familyName: "Čierňava",
        url: site.url,
        image: `${site.url}${site.avatar}`,
        email: `mailto:${site.email}`,
        jobTitle: dict.meta.jobTitle,
        worksFor: { "@type": "Organization", name: "Hej Studio", url: site.studio },
        address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressCountry: "CZ" },
        knowsLanguage: ["cs", "en"],
        knowsAbout: ["Web design", "Online shops", "Marketing", "Swift", "TypeScript", "React", "Next.js"],
        sameAs: socialTiles.map((s) => s.href).filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ["cs", "en"],
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <html lang={lang} suppressHydrationWarning className={cn("antialiased", inter.variable, mono.variable)}>
      <body className="relative font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <div className="screen-scale isolate relative flex min-h-svh flex-col">
            <SiteNav {...nav} />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
