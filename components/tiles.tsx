import { SparklesIcon } from "lucide-react";
import {
  siBetterauth,
  siClaude,
  siExpress,
  siGithub,
  siInstagram,
  siNextdotjs,
  siConvex,
  siFirebase,
  siPosthog,
  siRailway,
  siStripe,
  siSupabase,
  siReact,
  siSwift,
  siTrpc,
  siTypescript,
  siX,
  siYoutube,
} from "simple-icons";
import { openaiPath } from "@/components/logos/openai";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@/components/ui/tooltip";
import type { Tile } from "@/lib/site";
import { cn } from "@/lib/utils";

// LinkedIn is no longer in Simple Icons, so its mark lives here.
const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z";

/** Brand marks from Simple Icons, drawn on an app-icon tile. */
const brands: Partial<
  Record<Tile["kind"], { path: string; tile: string; glyph: string; size?: string; viewBox?: string }>
> = {
  swift: { path: siSwift.path, tile: "bg-white", glyph: "text-[#f05138]", size: "size-full scale-[1.12]" },
  typescript: { path: siTypescript.path, tile: "bg-white", glyph: "text-[#3178c6]", size: "size-full scale-[1.08]" },
  react: { path: siReact.path, tile: "bg-[#20232a]", glyph: "text-[#61dafb]", size: "size-6" },
  nextjs: { path: siNextdotjs.path, tile: "bg-black", glyph: "text-white", size: "size-6" },
  express: { path: siExpress.path, tile: "bg-white", glyph: "text-neutral-900", size: "size-6" },
  trpc: { path: siTrpc.path, tile: "bg-white", glyph: "text-[#2596be]", size: "size-full" },
  betterauth: { path: siBetterauth.path, tile: "bg-black", glyph: "text-white", size: "size-4.5" },
  convex: { path: siConvex.path, tile: "bg-white", glyph: "text-[#ee342f]", size: "size-6" },
  supabase: { path: siSupabase.path, tile: "bg-[#1c1c1c] dark:bg-[#2e2e2e]", glyph: "text-[#3ecf8e]" },
  firebase: { path: siFirebase.path, tile: "bg-white", glyph: "text-[#ff9100]", size: "size-6" },
  posthog: { path: siPosthog.path, tile: "bg-[#eeefe9]", glyph: "text-black", size: "size-6" },
  stripe: { path: siStripe.path, tile: "bg-[#635bff]", glyph: "text-white" },
  railway: { path: siRailway.path, tile: "bg-[#0b0d0e]", glyph: "text-white" },
  codex: { path: openaiPath, tile: "bg-black", glyph: "text-white", size: "size-6", viewBox: "0 0 180 180" },
  claudecode: { path: siClaude.path, tile: "bg-[#d97757]", glyph: "text-white", size: "size-6" },
  instagram: {
    path: siInstagram.path,
    tile: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)]",
    glyph: "text-white",
  },
  youtube: { path: siYoutube.path, tile: "bg-white", glyph: "text-[#ff0000]", size: "size-6" },
  github: { path: siGithub.path, tile: "bg-[#24292f] dark:bg-neutral-800", glyph: "text-white" },
  x: { path: siX.path, tile: "bg-black", glyph: "text-white", size: "size-4.5" },
  linkedin: { path: linkedinPath, tile: "bg-[#0a66c2]", glyph: "text-white" },
};

/** Logos that are app icons themselves, taken from each product's site. */
const images: Partial<Record<Tile["kind"], string>> = {
  hej: "/logos/hej-studio.png",
  mobbin: "/logos/mobbin.png",
  wisprflow: "/logos/wispr-flow.png",
};

const base =
  "tile grid size-10 place-items-center overflow-hidden rounded-[11px] shadow-[0_1px_2px_rgb(0_0_0/0.08),0_4px_12px_-4px_rgb(0_0_0/0.18)] ring-1 ring-black/5 dark:ring-0";

/** The artwork for each tile: app-icon squircles with a soft inner highlight. */
export function Art({ kind }: { kind: Tile["kind"] }) {
  const brand = brands[kind];
  if (brand) {
    return (
      <span className={cn(base, brand.tile, brand.glyph)}>
        <svg viewBox={brand.viewBox ?? "0 0 24 24"} aria-hidden className={brand.size ?? "size-5"} fill="currentColor">
          <path d={brand.path} />
        </svg>
      </span>
    );
  }

  const image = images[kind];
  if (image) {
    return (
      <span className={base}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static icon */}
        <img src={image} alt="" className="size-full object-cover" />
      </span>
    );
  }

  // "next": an empty slot for the next app. Dashes, glow and sparkle live in globals.css (.magic-tile).
  return (
    <span className="magic-tile grid size-10 place-items-center">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="magic-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9a5c" />
            <stop offset="0.35" stopColor="#ff5fa2" />
            <stop offset="0.65" stopColor="#b06bff" />
            <stop offset="1" stopColor="#3fa8ff" />
          </linearGradient>
        </defs>
      </svg>
      <SparklesIcon className="magic-icon relative size-5" stroke="url(#magic-stroke)" strokeWidth={2} />
    </span>
  );
}

// Each tile starts slightly tilted; the whole stack straightens and spreads on hover.
const tilts = ["-6deg", "4deg", "-3deg", "6deg"];

export function TileStack({ tiles, className }: { tiles: Tile[]; className?: string }) {
  return (
    <span className={cn("group/stack inline-flex items-center align-middle", className)}>
      {tiles.map((t, i) => {
        const tile = (
          <span
            className="block rotate-(--tilt) transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/stack:rotate-0 hover:!-translate-y-1 hover:!scale-110"
            style={{ "--tilt": tilts[i % tilts.length] } as React.CSSProperties}
          >
            <Art kind={t.kind} />
          </span>
        );
        const wrap = cn(
          "tile-wrap relative block transition-[margin] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] outline-none focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-ring rounded-[11px]",
          i > 0 && "-ml-2 group-hover/stack:ml-1.5",
        );
        return (
          <Tooltip key={t.kind}>
            <TooltipTrigger
              style={{ zIndex: i + 1 }}
              render={
                t.href ? (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" aria-label={t.label} className={wrap} />
                ) : (
                  <span tabIndex={0} aria-label={t.label} className={wrap} />
                )
              }
            >
              {tile}
            </TooltipTrigger>
            <TooltipPopup
              sideOffset={8}
              className="rounded-full border-0 bg-neutral-900/90 px-1 text-white backdrop-blur-md before:hidden dark:bg-white/90 dark:text-neutral-900"
            >
              {t.label}
            </TooltipPopup>
          </Tooltip>
        );
      })}
    </span>
  );
}
