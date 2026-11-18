import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { EasterEggs } from "@/components/easter-eggs";
import { Providers } from "@/components/providers";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
// Hej Pixel, the Hej Studio font. Only used by the "pixel" Easter egg, so it isn't preloaded;
// components/easter-eggs.tsx warms it up in the background instead.
const pixel = localFont({ src: "./fonts/hej-pixel.otf", variable: "--font-pixel", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Software engineer`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    "Viktor Ciernava",
    "Viktor Čierňava software engineer",
    "Hej Studio",
    "withviktor",
    "software engineer Czech Republic",
    "Swift developer",
    "TypeScript developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · Software engineer`,
    description: site.description,
    locale: "en_US",
    firstName: "Viktor",
    lastName: "Čierňava",
    username: "withviktor",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · Software engineer`,
    description: site.description,
    creator: "@withviktor_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable, mono.variable, pixel.variable)}
    >
      <body className="relative font-sans">
        <Providers>
          <div className="screen-scale isolate relative flex min-h-svh flex-col">{children}</div>
          <EasterEggs />
        </Providers>
      </body>
    </html>
  );
}
