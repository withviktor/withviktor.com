import { PlusIcon, ShoppingBagIcon } from "lucide-react";
import {
  siClaude,
  siGithub,
  siInstagram,
  siNextdotjs,
  siConvex,
  siPosthog,
  siRailway,
  siStripe,
  siSupabase,
  siReact,
  siSwift,
  siTypescript,
  siX,
  siYoutube,
  siPhp,
  siLaravel,
  siWordpress,
} from "simple-icons";
import { openaiPath } from "@/components/logos/openai";
import type { Tile } from "@/lib/site";
import { cn } from "@/lib/utils";

// LinkedIn is no longer in Simple Icons, so its mark lives here.
const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z";

/** Brand marks from Simple Icons, drawn on an app-icon tile. */
const brands: Partial<
  Record<
    Tile["kind"],
    {
      path: string;
      tile: string;
      glyph: string;
      size?: string;
      viewBox?: string;
    }
  >
> = {
  swift: {
    path: siSwift.path,
    tile: "bg-white",
    glyph: "text-[#f05138]",
    size: "size-full scale-[1.12]",
  },
  typescript: {
    path: siTypescript.path,
    tile: "bg-white",
    glyph: "text-[#3178c6]",
    size: "size-full scale-[1.08]",
  },
  php: {
    path: siPhp.path,
    tile: "bg-[#777bb3]",
    glyph: "text-white",
    size: "size-6",
  },
  laravel: {
    path: siLaravel.path,
    tile: "bg-[#f55247]",
    glyph: "text-white",
    size: "size-6",
  },
  wordpress: {
    path: siWordpress.path,
    tile: "bg-[#00749c]",
    glyph: "text-white",
    size: "size-6",
  },
  react: {
    path: siReact.path,
    tile: "bg-[#20232a]",
    glyph: "text-[#61dafb]",
    size: "size-6",
  },
  nextjs: {
    path: siNextdotjs.path,
    tile: "bg-black",
    glyph: "text-white",
    size: "size-6",
  },
  convex: {
    path: siConvex.path,
    tile: "bg-white",
    glyph: "text-[#ee342f]",
    size: "size-6",
  },
  supabase: {
    path: siSupabase.path,
    tile: "bg-[#1c1c1c] dark:bg-[#2e2e2e]",
    glyph: "text-[#3ecf8e]",
  },
  posthog: {
    path: siPosthog.path,
    tile: "bg-[#eeefe9]",
    glyph: "text-black",
    size: "size-6",
  },
  stripe: { path: siStripe.path, tile: "bg-[#635bff]", glyph: "text-white" },
  railway: { path: siRailway.path, tile: "bg-[#0b0d0e]", glyph: "text-white" },
  codex: {
    path: openaiPath,
    tile: "bg-black",
    glyph: "text-white",
    size: "size-6",
    viewBox: "0 0 180 180",
  },
  claudecode: {
    path: siClaude.path,
    tile: "bg-[#d97757]",
    glyph: "text-white",
    size: "size-6",
  },
  instagram: {
    path: siInstagram.path,
    tile: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)]",
    glyph: "text-white",
  },
  youtube: {
    path: siYoutube.path,
    tile: "bg-white",
    glyph: "text-[#ff0000]",
    size: "size-6",
  },
  github: {
    path: siGithub.path,
    tile: "bg-[#24292f] dark:bg-neutral-800",
    glyph: "text-white",
  },
  x: {
    path: siX.path,
    tile: "bg-black",
    glyph: "text-white",
    size: "size-4.5",
  },
  linkedin: { path: linkedinPath, tile: "bg-[#0a66c2]", glyph: "text-white" },
};

/** Logos that are app icons themselves, taken from each product's site. */
const images: Partial<Record<Tile["kind"], string>> = {
  hej: "/logos/hej-studio.png",
  mobbin: "/logos/mobbin.png",
  wisprflow: "/logos/wispr-flow.png",
};

const base =
  "tile grid size-10 place-items-center overflow-hidden rounded-icon shadow-[0_1px_2px_rgb(0_0_0/0.08),0_4px_12px_-4px_rgb(0_0_0/0.18)] inset-ring inset-ring-black/5 dark:inset-ring-0";

/** The artwork for each tile: app-icon squircles with a soft inner highlight. */
export function Art({ kind }: { kind: Tile["kind"] }) {
  const brand = brands[kind];
  if (brand) {
    return (
      <span className={cn(base, brand.tile, brand.glyph)}>
        <svg
          viewBox={brand.viewBox ?? "0 0 24 24"}
          aria-hidden
          className={brand.size ?? "size-5"}
          fill="currentColor"
        >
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

  // "shop": a client's online shop, for case studies.
  if (kind === "shop") {
    return (
      <span
        className={cn(
          base,
          "bg-gradient-to-b from-[#ff9f0a] to-[#ff6b00] text-white",
        )}
      >
        <ShoppingBagIcon aria-hidden className="size-5" strokeWidth={2} />
      </span>
    );
  }

  // "next": the app that isn't out yet. A blank icon, waiting for its artwork.
  return (
    <span
      className={cn(
        base,
        "bg-gradient-to-b from-white to-[#e8e8ed] text-[#86868b] dark:from-[#2c2c2e] dark:to-[#1d1d1f]",
      )}
    >
      <PlusIcon aria-hidden className="size-5" strokeWidth={2} />
    </span>
  );
}
