import { ArrowUpRightIcon, BadgeCheckIcon, ChevronRightIcon, KeyRoundIcon, MailIcon, MessagesSquareIcon, TrendingUpIcon } from "lucide-react";
import Link from "next/link";
import { Art } from "@/components/tiles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { site, socialTiles, type Tile } from "@/lib/site";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

// Tells search engines who this site is about, so it can show up for your name.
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
      jobTitle: "Web Designer",
      worksFor: { "@type": "Organization", name: "Hej Studio", url: site.studio },
      address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressCountry: "CZ" },
      knowsAbout: ["Web design", "Online shops", "Marketing", "Swift", "TypeScript", "React", "Next.js"],
      sameAs: socialTiles.map((t) => t.href).filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

/** Opens in a new tab when the link leaves the site. */
function A({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

const Chevron = () => <ChevronRightIcon aria-hidden className="ml-0.5 inline size-[0.85em] -translate-y-px" strokeWidth={2.5} />;

/** "Title. Tagline." in two tones, the way every section on the Apple Store opens. */
function SectionTitle({ id, title, tagline, as: Tag = "h2" }: { id?: string; title: string; tagline: string; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className="scroll-mt-16 max-w-[24ch] text-[28px] leading-[1.14] font-semibold tracking-[0.007em] text-balance sm:text-[40px] sm:leading-[1.1] sm:tracking-normal">
      {title} <span className="text-muted-foreground">{tagline}</span>
    </Tag>
  );
}

// The icon row under the header: Apple's category strip, as a way into everything here.
const shortcuts: { kind: Tile["kind"]; label: string; href: string }[] = [
  { kind: "hej", label: "Hej Studio", href: site.studio },
  ...socialTiles.map((t) => ({ kind: t.kind, label: t.platform ?? t.label, href: t.href! })),
];

// "The latest." shelf.
const latest = [
  {
    eyebrow: "Web design studio",
    title: "Hej Studio",
    tagline: "Websites, online shops and marketing.",
    note: "For startups and small businesses. From Ostrava, for anywhere.",
    href: site.studio,
    cta: "Visit Hej Studio",
    kind: "hej" as const,
    dark: true,
  },
  {
    eyebrow: "Selected work",
    title: "Koutek Beth",
    tagline: "A shop for children's card sets.",
    note: "Parents find the right set in seconds, and buy it as an instant PDF or a printed pack.",
    href: `${site.studio}/work/koutek-beth`,
    cta: "Read the case study",
    kind: "shop" as const,
  },
  {
    eyebrow: "Tech specs",
    title: "My stack",
    tagline: "Swift, TypeScript and everything in between.",
    note: "The languages, services and tools I use today.",
    href: "/stack",
    cta: "See the stack",
    kind: "typescript" as const,
  },
];

// "The difference." Each card leads with one highlighted phrase, as on the Apple Store.
const reasons = [
  { icon: MessagesSquareIcon, color: "text-[#0071e3] dark:text-[#2997ff]", lead: "Straight to the maker.", rest: "You talk to the person designing your site, from the first call to launch." },
  { icon: BadgeCheckIcon, color: "text-[#bf4800] dark:text-[#ff8a3d]", lead: "A fixed price,", rest: "agreed before we start and written into the proposal." },
  { icon: KeyRoundIcon, color: "text-[#008009] dark:text-[#30d158]", lead: "Everything is yours.", rest: "The site, the accounts and the data, from day one." },
  { icon: TrendingUpIcon, color: "text-[#a83ac8] dark:text-[#bf5af2]", lead: "Still here after launch,", rest: "with a clear report every month on what worked." },
];

export default function Home() {
  return (
    <main className="bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />

      {/* Header: two-tone title on the left, help links on the right */}
      <header className="mx-auto flex max-w-[1024px] flex-col gap-8 px-4 pt-12 pb-10 sm:px-[22px] md:flex-row md:items-end md:justify-between md:pt-20 md:pb-14">
        <div className="reveal" style={delay(0)}>
          <h1 className="max-w-[18ch] text-[40px] leading-[1.1] font-semibold tracking-[0] text-balance sm:text-[48px] sm:leading-[1.08] sm:tracking-[-0.003em]">
            Viktor Čierňava. <span className="text-muted-foreground">Web designer, building what feels right.</span>
          </h1>
        </div>
        <ul className="reveal flex shrink-0 flex-col gap-4 text-[14px] leading-[1.3]" style={delay(1)}>
          <li className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={site.avatar} alt="" />
              <AvatarFallback>VČ</AvatarFallback>
            </Avatar>
            <span>
              <span className="block font-semibold">Need a website or shop?</span>
              <A href={site.studio} className="link">
                Work with Hej Studio
                <ArrowUpRightIcon aria-hidden className="ml-0.5 inline size-[0.9em] -translate-y-px" />
              </A>
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-tile text-muted-foreground">
              <MailIcon aria-hidden className="size-4" />
            </span>
            <span>
              <span className="block font-semibold">Just want to talk?</span>
              <A href={`mailto:${site.email}`} className="link">
                Send an email
                <ArrowUpRightIcon aria-hidden className="ml-0.5 inline size-[0.9em] -translate-y-px" />
              </A>
            </span>
          </li>
        </ul>
      </header>

      {/* Icon strip */}
      <nav aria-label="Shortcuts" className="reveal" style={delay(2)}>
        <ul className="no-scrollbar mx-auto flex max-w-[1024px] snap-x gap-2 overflow-x-auto px-4 pb-4 sm:px-[22px] md:justify-between md:gap-0">
          {shortcuts.map((s) => (
            <li key={s.label} className="snap-start">
              <A href={s.href} className="group flex w-[88px] flex-col items-center gap-3 py-2 text-center">
                <span className="transition-transform duration-300 ease-out group-hover:scale-105" style={{ zoom: 1.4 }}>
                  <Art kind={s.kind} />
                </span>
                <span className="text-[14px] leading-tight font-semibold tracking-[-0.016em] text-foreground/90 group-hover:text-link">
                  {s.label}
                </span>
              </A>
            </li>
          ))}
        </ul>
      </nav>

      {/* The latest. */}
      <section aria-labelledby="latest" className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
          <SectionTitle id="latest" title="The latest." tagline="Take a look at what's new, right now." />
        </div>
        <ul className="no-scrollbar mx-auto mt-8 flex max-w-[1024px] snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 sm:px-[22px] md:grid md:grid-cols-3 md:overflow-visible">
          {latest.map((card, i) => (
            <li key={card.title} className="reveal w-[82%] shrink-0 snap-center sm:w-[340px] md:w-auto" style={delay(3 + i)}>
              <A
                href={card.href}
                className={`group flex h-[460px] flex-col overflow-hidden rounded-[18px] p-[30px] shadow-[2px_4px_12px_rgb(0_0_0/0.08)] transition-[box-shadow,scale] duration-300 hover:scale-[1.01] hover:shadow-[2px_4px_16px_rgb(0_0_0/0.16)] sm:h-[500px] ${
                  card.dark ? "bg-black text-[#f5f5f7] dark:bg-tile" : "bg-tile"
                }`}
              >
                <p className={`text-[12px] font-semibold tracking-[0.04em] uppercase ${card.dark ? "text-[#86868b]" : "text-muted-foreground"}`}>
                  {card.eyebrow}
                </p>
                <h3 className="mt-2 text-[28px] leading-[1.14] font-semibold tracking-[0.007em]">{card.title}</h3>
                <p className="mt-1 text-[17px] leading-[1.35] font-semibold">{card.tagline}</p>
                <p className={`mt-1 text-[14px] leading-[1.4] ${card.dark ? "text-[#a1a1a6]" : "text-muted-foreground"}`}>{card.note}</p>
                <div className="flex flex-1 items-center justify-center">
                  <span className="transition-transform duration-500 ease-out group-hover:scale-105" style={{ zoom: 3.6 }}>
                    <Art kind={card.kind} />
                  </span>
                </div>
                <span className={`text-[17px] group-hover:underline ${card.dark ? "text-[#2997ff]" : "text-link"}`}>
                  {card.cta}
                  <Chevron />
                </span>
              </A>
            </li>
          ))}
        </ul>
      </section>

      {/* The difference. */}
      <section aria-labelledby="difference" className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
          <SectionTitle id="difference" title="Why work with me." tagline="A partner, not a supplier." />
        </div>
        <ul className="no-scrollbar mx-auto mt-8 flex max-w-[1024px] snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 sm:px-[22px] lg:grid lg:grid-cols-4 lg:overflow-visible">
          {reasons.map((r) => (
            <li
              key={r.lead}
              className="flex w-[260px] shrink-0 snap-center flex-col rounded-[18px] bg-tile p-7 shadow-[2px_4px_12px_rgb(0_0_0/0.08)] lg:w-auto"
            >
              <r.icon aria-hidden className={`size-7 ${r.color}`} strokeWidth={1.75} />
              <p className="mt-5 text-[19px] leading-[1.21] font-semibold tracking-[0.012em]">
                <span className={r.color}>{r.lead}</span> {r.rest}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Say hello. */}
      <section aria-labelledby="contact" className="scroll-mt-11 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
          <SectionTitle id="contact" title="Say hello." tagline="However you like." />
          <ul className="mt-8 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[18px] bg-tile shadow-[2px_4px_12px_rgb(0_0_0/0.08)] sm:grid-cols-2">
            <li className="border-b border-hairline/70 sm:col-span-2">
              <A href={`mailto:${site.email}`} className="group flex items-center gap-4 p-5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-[#0071e3] text-white">
                  <MailIcon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold">Email</span>
                  <span className="block truncate text-[14px] text-muted-foreground">{site.email}</span>
                </span>
                <span className="hidden text-[17px] text-link group-hover:underline sm:inline">
                  Write
                  <Chevron />
                </span>
                <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground sm:hidden" />
              </A>
            </li>
            {socialTiles.map((t, i) => (
              <li key={t.kind} className={`border-hairline/70 ${i < socialTiles.length - 1 ? "border-b" : ""} sm:even:border-r ${i >= socialTiles.length - 1 ? "sm:col-span-2" : ""}`}>
                <A href={t.href!} className="group flex items-center gap-4 p-5 sm:p-6">
                  <Art kind={t.kind} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-semibold">{t.platform}</span>
                    <span className="block truncate text-[14px] text-muted-foreground">{t.label}</span>
                  </span>
                  <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </A>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
