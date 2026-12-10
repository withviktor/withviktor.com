// Everything you see on the page lives here. Edit freely.

export const site = {
  name: "Viktor Čierňava",
  url: "https://withviktor.com",
  description:
    "Viktor Čierňava is a web designer from Ostrava. He runs Hej Studio, a studio for websites, online shops and marketing,.",
  avatar: "/avatar.jpg",
  email: "business@withviktor.com",
  studio: "https://hej.studio",
};

// The tiles that sit inline with the text. `kind` picks the artwork in components/tiles.tsx.
export type Tile = {
  kind:
    | "hej" | "shop" | "next"
    | "x" | "github" | "linkedin" | "instagram" | "youtube"
    | "swift" | "typescript" | "react" | "nextjs" | "railway"
    | "convex" | "supabase" | "stripe" | "posthog"
    | "codex" | "claudecode" | "mobbin" | "wisprflow";
  label: string;
  href?: string;
  /** The platform's name, shown on cards and in the footer. */
  platform?: string;
};

// TODO: confirm the GitHub and LinkedIn URLs
export const socialTiles: Tile[] = [
  { kind: "instagram", platform: "Instagram", label: "@withviktor_", href: "https://instagram.com/withviktor_" },
  { kind: "youtube", platform: "YouTube", label: "@withviktor", href: "https://youtube.com/@withviktor" },
  { kind: "github", platform: "GitHub", label: "withviktor", href: "https://github.com/withviktor" },
  { kind: "linkedin", platform: "LinkedIn", label: "Viktor Čierňava", href: "https://www.linkedin.com/in/withviktor" },
  { kind: "x", platform: "X", label: "@withviktor_", href: "https://x.com/withviktor_" },
];

// The /stack page, laid out like a Tech Specs sheet: one row per category.
export type StackItem = { kind: Tile["kind"]; name: string; use: string; href: string };

export const stack: { title: string; items: StackItem[] }[] = [
  {
    title: "Languages",
    items: [
      { kind: "swift", name: "Swift", use: "Native apps for Apple platforms", href: "https://developer.apple.com/swift/" },
      { kind: "typescript", name: "TypeScript", use: "Everything else", href: "https://www.typescriptlang.org" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { kind: "react", name: "React", use: "Interfaces", href: "https://react.dev" },
      { kind: "nextjs", name: "Next.js", use: "When the project needs it", href: "https://nextjs.org" },
    ],
  },
  {
    title: "Backend",
    items: [
      { kind: "convex", name: "Convex", use: "Reactive backend", href: "https://www.convex.dev" },
      { kind: "supabase", name: "Supabase", use: "Postgres database", href: "https://supabase.com" },
    ],
  },
  {
    title: "Services",
    items: [
      { kind: "stripe", name: "Stripe", use: "Payments", href: "https://stripe.com" },
      { kind: "posthog", name: "PostHog", use: "Product analytics", href: "https://posthog.com" },
      { kind: "railway", name: "Railway", use: "Hosting, frontend and backend", href: "https://railway.com" },
    ],
  },
  {
    title: "Development",
    items: [
      { kind: "claudecode", name: "Claude Code", use: "Coding alongside AI", href: "https://claude.com/claude-code" },
      { kind: "codex", name: "Codex", use: "OpenAI's coding app, now and then", href: "https://openai.com/codex/" },
    ],
  },
  {
    title: "Everyday",
    items: [
      { kind: "mobbin", name: "Mobbin", use: "Design inspiration", href: "https://mobbin.com" },
      { kind: "wisprflow", name: "Wispr Flow", use: "Dictation", href: "https://wisprflow.ai" },
    ],
  },
];
