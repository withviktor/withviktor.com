import { ArrowUpRightIcon, BadgeCheckIcon, ChevronRightIcon, KeyRoundIcon, MailIcon, MessagesSquareIcon, TrendingUpIcon } from "lucide-react";
import Link from "next/link";
import { Art } from "@/components/tiles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";
import { site, socialTiles, type Tile } from "@/lib/site";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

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
function SectionTitle({ id, title, tagline }: { id: string; title: string; tagline: string }) {
  return (
    <h2 id={id} className="scroll-mt-16 max-w-[24ch] text-[28px] leading-[1.14] font-semibold tracking-[0.007em] text-balance sm:text-[40px] sm:leading-[1.1] sm:tracking-normal">
      {title} <span className="text-muted-foreground">{tagline}</span>
    </h2>
  );
}

// Each "why" card leads with one highlighted phrase, as on the Apple Store. Copy is in lib/dictionaries.
const reasonStyles = [
  { icon: MessagesSquareIcon, color: "text-[#0071e3] dark:text-[#2997ff]" },
  { icon: BadgeCheckIcon, color: "text-[#bf4800] dark:text-[#ff8a3d]" },
  { icon: KeyRoundIcon, color: "text-[#008009] dark:text-[#30d158]" },
  { icon: TrendingUpIcon, color: "text-[#a83ac8] dark:text-[#bf5af2]" },
];

export default async function Home() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.home;

  // The icon row under the header: Apple's category strip, as a way into everything here.
  const shortcuts: { kind: Tile["kind"]; label: string; href: string }[] = [
    { kind: "hej", label: "Hej Studio", href: dict.links.studio },
    ...socialTiles.map((s) => ({ kind: s.kind, label: s.platform ?? s.label, href: s.href! })),
  ];

  // "The latest." shelf.
  const latest = [
    { ...t.latest.studio, href: dict.links.studio, kind: "hej" as const, featured: true },
    { ...t.latest.work, href: dict.links.koutekBeth, kind: "shop" as const, featured: false },
    { ...t.latest.stack, href: localePath(lang, "/stack"), kind: "typescript" as const, featured: false },
  ];

  return (
    <main className="bg-surface">

      {/* Header: two-tone title on the left, help links on the right */}
      <header className="mx-auto flex max-w-[1024px] flex-col gap-8 px-4 pt-12 pb-10 sm:px-[22px] md:flex-row md:items-end md:justify-between md:pt-20 md:pb-14">
        <div className="reveal" style={delay(0)}>
          <h1 className="max-w-[18ch] text-[40px] leading-[1.1] font-semibold tracking-[0] text-balance sm:text-[48px] sm:leading-[1.08] sm:tracking-[-0.003em]">
            {t.title} <span className="text-muted-foreground">{t.tagline}</span>
          </h1>
        </div>
        <ul className="reveal flex shrink-0 flex-col gap-4 text-[14px] leading-[1.3]" style={delay(1)}>
          <li className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={site.avatar} alt="" />
              <AvatarFallback>VČ</AvatarFallback>
            </Avatar>
            <span>
              <span className="block font-semibold">{t.help.studioQuestion}</span>
              <A href={dict.links.studio} className="link">
                {t.help.studioLink}
                <ArrowUpRightIcon aria-hidden className="ml-0.5 inline size-[0.9em] -translate-y-px" />
              </A>
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-tile text-muted-foreground">
              <MailIcon aria-hidden className="size-4" />
            </span>
            <span>
              <span className="block font-semibold">{t.help.emailQuestion}</span>
              <A href={`mailto:${site.email}`} className="link">
                {t.help.emailLink}
                <ArrowUpRightIcon aria-hidden className="ml-0.5 inline size-[0.9em] -translate-y-px" />
              </A>
            </span>
          </li>
        </ul>
      </header>

      {/* Icon strip */}
      <nav aria-label={t.shortcutsLabel} className="reveal" style={delay(2)}>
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
          <SectionTitle id="latest" title={t.latest.title} tagline={t.latest.tagline} />
        </div>
        <ul className="no-scrollbar mx-auto mt-8 flex max-w-[1024px] snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 sm:px-[22px] md:grid md:grid-cols-3 md:overflow-visible">
          {latest.map((card, i) => (
            <li key={card.title} className="reveal w-[82%] shrink-0 snap-center sm:w-[340px] md:w-auto" style={delay(3 + i)}>
              <A
                href={card.href}
                className={`group flex h-[460px] flex-col overflow-hidden rounded-card p-[30px] shadow-[2px_4px_12px_rgb(0_0_0/0.08)] transition-[box-shadow,scale] duration-300 hover:scale-[1.01] hover:shadow-[2px_4px_16px_rgb(0_0_0/0.16)] sm:h-[500px] ${
                  // The featured card is black in light mode and inverts to light in dark mode, so it always stands out.
                  card.featured ? "bg-black text-[#f5f5f7] dark:bg-[#f5f5f7] dark:text-[#1d1d1f]" : "bg-tile"
                }`}
              >
                <p
                  className={`text-[12px] font-semibold tracking-[0.04em] uppercase ${
                    card.featured ? "text-[#86868b] dark:text-[#6e6e73]" : "text-muted-foreground"
                  }`}
                >
                  {card.eyebrow}
                </p>
                <h3 className="mt-2 text-[28px] leading-[1.14] font-semibold tracking-[0.007em]">{card.title}</h3>
                <p className="mt-1 text-[17px] leading-[1.35] font-semibold">{card.tagline}</p>
                <p
                  className={`mt-1 text-[14px] leading-[1.4] ${
                    card.featured ? "text-[#a1a1a6] dark:text-[#6e6e73]" : "text-muted-foreground"
                  }`}
                >
                  {card.note}
                </p>
                <div className="flex flex-1 items-center justify-center">
                  <span className="transition-transform duration-500 ease-out group-hover:scale-105" style={{ zoom: 3.6 }}>
                    <Art kind={card.kind} />
                  </span>
                </div>
                <span
                  className={`text-[17px] group-hover:underline ${
                    card.featured ? "text-[#2997ff] dark:text-[#0066cc]" : "text-link"
                  }`}
                >
                  {card.cta}
                  <Chevron />
                </span>
              </A>
            </li>
          ))}
        </ul>
      </section>

      {/* Why work with me. */}
      <section aria-labelledby="difference" className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
          <SectionTitle id="difference" title={t.difference.title} tagline={t.difference.tagline} />
        </div>
        <ul className="no-scrollbar mx-auto mt-8 flex max-w-[1024px] snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 sm:px-[22px] lg:grid lg:grid-cols-4 lg:overflow-visible">
          {t.difference.reasons.map((r, i) => {
            const { icon: Icon, color } = reasonStyles[i % reasonStyles.length];
            return (
              <li
                key={r.lead}
                className="flex w-[260px] shrink-0 snap-center flex-col rounded-card bg-tile p-7 shadow-[2px_4px_12px_rgb(0_0_0/0.08)] lg:w-auto"
              >
                <Icon aria-hidden className={`size-7 ${color}`} strokeWidth={1.75} />
                <p className="mt-5 text-[19px] leading-[1.21] font-semibold tracking-[0.012em]">
                  <span className={color}>{r.lead}</span> {r.rest}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Say hello. */}
      <section aria-labelledby="contact" className="scroll-mt-11 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-[1024px] px-4 sm:px-[22px]">
          <SectionTitle id="contact" title={t.contact.title} tagline={t.contact.tagline} />
          <ul className="mt-8 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-card bg-tile shadow-[2px_4px_12px_rgb(0_0_0/0.08)] sm:grid-cols-2">
            <li className="border-b border-hairline/70 sm:col-span-2">
              <A href={`mailto:${site.email}`} className="focus-inset group flex items-center gap-4 p-5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-icon bg-[#0071e3] text-white">
                  <MailIcon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold">{t.contact.email}</span>
                  <span className="block truncate text-[14px] text-muted-foreground">{site.email}</span>
                </span>
                <span className="hidden text-[17px] text-link group-hover:underline sm:inline">
                  {t.contact.write}
                  <Chevron />
                </span>
                <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground sm:hidden" />
              </A>
            </li>
            {socialTiles.map((s, i) => (
              <li
                key={s.kind}
                className={`border-hairline/70 ${
                  // The last row spans both columns, so it gets no divider (it would sit on the card's curved edge).
                  i < socialTiles.length - 1 ? "border-b sm:even:border-r" : "sm:col-span-2"
                }`}
              >
                <A href={s.href!} className="focus-inset group flex items-center gap-4 p-5 sm:p-6">
                  <Art kind={s.kind} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-semibold">{s.platform}</span>
                    <span className="block truncate text-[14px] text-muted-foreground">{s.label}</span>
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
