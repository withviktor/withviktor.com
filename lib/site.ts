// Everything you see on the page lives here. Edit freely.

export const site = {
  name: "Viktor Čierňava",
  url: "https://withviktor.com",
  avatar: "/avatar.jpg",
  email: "business@withviktor.com",
  studio: "https://hej.studio",
};

// The tiles that sit inline with the text. `kind` picks the artwork in components/tiles.tsx.
export type Tile = {
  kind:
    | "hej"
    | "shop"
    | "next"
    | "x"
    | "github"
    | "linkedin"
    | "instagram"
    | "youtube"
    | "swift"
    | "typescript"
    | "php"
    | "react"
    | "nextjs"
    | "laravel"
    | "vashosting"
    | "convex"
    | "supabase"
    | "wordpress"
    | "stripe"
    | "posthog"
    | "codex"
    | "claudecode"
    | "mobbin"
    | "wisprflow";
  label: string;
  href?: string;
  /** The platform's name, shown on cards and in the footer. */
  platform?: string;
};

// TODO: confirm the GitHub and LinkedIn URLs
export const socialTiles: Tile[] = [
  {
    kind: "instagram",
    platform: "Instagram",
    label: "@withviktor_",
    href: "https://instagram.com/withviktor_",
  },
  {
    kind: "youtube",
    platform: "YouTube",
    label: "@withviktor",
    href: "https://youtube.com/@withviktor",
  },
  {
    kind: "github",
    platform: "GitHub",
    label: "withviktor",
    href: "https://github.com/withviktor",
  },
  {
    kind: "linkedin",
    platform: "LinkedIn",
    label: "Viktor Čierňava",
    href: "https://www.linkedin.com/in/withviktor",
  },
  {
    kind: "x",
    platform: "X",
    label: "@withviktor_",
    href: "https://x.com/withviktor_",
  },
];

// The /stack page, laid out like a Tech Specs sheet: one row per category.
// Category names and what each tool is used for live in lib/dictionaries (cs.ts, en.ts).
export type StackItem = { kind: Tile["kind"]; name: string; href: string };
export type StackCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "services"
  | "development"
  | "everyday";

export const stack: { id: StackCategory; items: StackItem[] }[] = [
  {
    id: "languages",
    items: [
      {
        kind: "swift",
        name: "Swift",
        href: "https://developer.apple.com/swift/",
      },
      {
        kind: "typescript",
        name: "TypeScript",
        href: "https://www.typescriptlang.org",
      },
      { kind: "php", name: "PHP", href: "https://www.php.net" },
    ],
  },
  {
    id: "frontend",
    items: [
      { kind: "react", name: "React", href: "https://react.dev" },
      { kind: "nextjs", name: "Next.js", href: "https://nextjs.org" },
      { kind: "laravel", name: "Laravel", href: "https://laravel.com" },
    ],
  },
  {
    id: "backend",
    items: [
      { kind: "convex", name: "Convex", href: "https://www.convex.dev" },
      { kind: "supabase", name: "Supabase", href: "https://supabase.com" },
      { kind: "wordpress", name: "WordPress", href: "https://wordpress.org" },
    ],
  },
  {
    id: "services",
    items: [
      { kind: "stripe", name: "Stripe", href: "https://stripe.com" },
      { kind: "posthog", name: "PostHog", href: "https://posthog.com" },
      {
        kind: "vashosting",
        name: "Váš Hosting",
        href: "https://vas-hosting.cz",
      },
    ],
  },
  {
    id: "development",
    items: [
      {
        kind: "claudecode",
        name: "Claude Code",
        href: "https://claude.com/claude-code",
      },
      { kind: "codex", name: "Codex", href: "https://openai.com/codex/" },
    ],
  },
  {
    id: "everyday",
    items: [
      { kind: "mobbin", name: "Mobbin", href: "https://mobbin.com" },
      { kind: "wisprflow", name: "Wispr Flow", href: "https://wisprflow.ai" },
    ],
  },
];
