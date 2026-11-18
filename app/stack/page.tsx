import type { Metadata } from "next";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { Art } from "@/components/tiles";
import { Button } from "@/components/ui/button";
import { site, stack } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stack",
  description: `The languages, frameworks and tools ${site.name} builds with: Swift, TypeScript, React, Next.js, Express, tRPC and more.`,
  alternates: { canonical: "/stack" },
};

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function StackPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-7 pt-20 pb-24 sm:pt-36">
      <header className="reveal" style={delay(0)}>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Back to home"
            className="-ml-1 rounded-full text-muted-foreground transition-[color,translate] before:shadow-none! group-hover:-translate-x-0.5 group-hover:text-foreground"
          >
            <ChevronLeftIcon className="size-5" />
          </Button>
          Return to home
        </Link>
        <h1 className="mt-8 text-[1.4rem] leading-snug font-light tracking-[-0.02em] text-foreground/85 sm:text-[1.75rem]">
          My stack, right now
        </h1>
      </header>

      <div className="mt-12 flex flex-col gap-10">
        {stack.map((group, g) => (
          <section key={group.title} className="reveal" style={delay(g + 1)}>
            <h2 className="mb-2 text-[13px] text-muted-foreground">
              {group.title}
            </h2>
            <ul className="-mx-3 flex flex-col">
              {group.items.map((item, i) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-accent"
                  >
                    <span
                      className="tile-wrap relative rounded-[11px] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110"
                      style={{ rotate: i % 2 ? "3deg" : "-3deg" }}
                    >
                      <Art kind={item.kind} />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="glow-text text-[17px] text-foreground">
                        {item.name}
                      </span>
                      <span className="text-[15px] font-light text-muted-foreground">
                        {item.use}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
