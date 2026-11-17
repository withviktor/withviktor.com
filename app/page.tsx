import { CodeTyper } from "@/components/code-typer";
import { TileStack } from "@/components/tiles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { appTiles, site, socialTiles, studioTiles } from "@/lib/site";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

const link = "link";

/** One sentence of the page: text with its tiles beside it. Wraps under on small screens. */
function Line({
  i,
  children,
  className,
  as: Tag = "p",
}: {
  i: number;
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h1";
}) {
  return (
    <Tag
      className={`reveal flex flex-col items-start gap-2.5 font-light sm:flex-row sm:items-center sm:gap-3 ${className ?? ""}`}
      style={delay(i)}
    >
      {children}
    </Tag>
  );
}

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
      jobTitle: "Software Engineer",
      worksFor: { "@type": "Organization", name: "Hej Studio", url: site.studio },
      knowsAbout: ["Swift", "TypeScript", "React", "Next.js", "Express", "tRPC"],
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

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-7 pt-20 pb-24 sm:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />
      <div className="text-[1.4rem] leading-snug font-light tracking-[-0.02em] text-foreground/85 sm:text-[1.75rem]">
        <Line i={0} as="h1" className="mb-12">
          <span>
            Hi, I&apos;m <span className="glow-text font-normal text-foreground">Viktor Čierňava</span>
          </span>
          <CodeTyper>
            <button
              type="button"
              aria-label="Play a little typing game"
              title="Click me"
              className="tile-wrap group/avatar relative cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar className="size-10 ring-1 ring-black/5 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/avatar:scale-110 group-hover/avatar:-rotate-6 group-active/avatar:scale-95 dark:ring-white/10">
                <AvatarImage src={site.avatar} alt="" />
                <AvatarFallback>VČ</AvatarFallback>
              </Avatar>
            </button>
          </CodeTyper>
        </Line>

        <div className="flex flex-col gap-5">
          <Line i={1}>
            <span>Software engineer building Hej Studio</span>
            <TileStack tiles={studioTiles} />
          </Line>
          <Line i={2}>
            <span>and my own apps, solo</span>
            <TileStack tiles={appTiles} />
          </Line>
          <Line i={3}>
            <span className="text-muted-foreground">Doing my own thing, seeing where it leads.</span>
          </Line>
          <Line i={4} className="mt-8">
            <span>Say hi on</span>
            <TileStack tiles={socialTiles} />
          </Line>
        </div>
      </div>

      <hr className="reveal my-12 border-0 border-t border-dotted border-foreground/20" style={delay(5)} />

      <div className="reveal flex flex-col gap-2 text-lg font-light text-foreground/85" style={delay(6)}>
        <p>
          Need software built for your company?{" "}
          <a href={site.studio} target="_blank" rel="noopener noreferrer" className={link}>
            Work with Hej Studio.
          </a>
        </p>
        <p>
          Curious what I build with?{" "}
          <Link href="/stack" className={link}>
            See my stack.
          </Link>
        </p>
        <p>
          Just want to say hello?{" "}
          <a href={`mailto:${site.email}`} className={link}>
            Send me an email.
          </a>
        </p>
      </div>
    </main>
  );
}
