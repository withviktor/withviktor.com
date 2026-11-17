// Everything you see on the page lives here. Edit freely.

export const site = {
  name: "Viktor Čierňava",
  url: "https://withviktor.com",
  description:
    "Viktor Čierňava is a software engineer building Hej Studio, a development company, and independent apps with Swift and TypeScript.",
  avatar: "/avatar.jpg",
  email: "business@withviktor.com",
  studio: "https://hej.studio",
};

// The tiles that sit inline with the text. `kind` picks the artwork in components/tiles.tsx.
export type Tile = {
  kind:
    | "hej" | "next"
    | "x" | "github" | "linkedin" | "instagram" | "youtube"
    | "swift" | "typescript" | "react" | "nextjs" | "express" | "trpc" | "betterauth"
    | "codex" | "stripe" | "railway" | "claudecode" | "mobbin" | "wisprflow"
    | "convex" | "supabase" | "firebase" | "posthog";
  label: string;
  href?: string;
};

export const studioTiles: Tile[] = [
  { kind: "hej", label: "Hej Studio · Software development", href: "https://hej.studio" },
];

export const appTiles: Tile[] = [
  { kind: "next", label: "Something new · In the making" },
];

// TODO: confirm the GitHub and LinkedIn URLs
export const socialTiles: Tile[] = [
  { kind: "instagram", label: "@withviktor_", href: "https://instagram.com/withviktor_" },
  { kind: "youtube", label: "@withviktor", href: "https://youtube.com/@withviktor" },
  { kind: "github", label: "withviktor", href: "https://github.com/withviktor" },
  { kind: "linkedin", label: "Viktor Čierňava", href: "https://www.linkedin.com/in/withviktor" },
  { kind: "x", label: "@withviktor_", href: "https://x.com/withviktor_" },
];

// The /stack page.
export type StackItem = { kind: Tile["kind"]; name: string; use: string; href: string };

export const stack: { title: string; items: StackItem[] }[] = [
  {
    title: "Apple",
    items: [
      { kind: "swift", name: "Swift", use: "Native apps for Apple platforms", href: "https://developer.apple.com/swift/" },
    ],
  },
  {
    title: "Web",
    items: [
      { kind: "typescript", name: "TypeScript", use: "For everything", href: "https://www.typescriptlang.org" },
      { kind: "react", name: "React", use: "Frontend", href: "https://react.dev" },
      { kind: "nextjs", name: "Next.js", use: "When the project needs it", href: "https://nextjs.org" },
    ],
  },
  {
    title: "Backend",
    items: [
      { kind: "express", name: "Express", use: "Server", href: "https://expressjs.com" },
      { kind: "trpc", name: "tRPC", use: "Connects it all, because it's cool", href: "https://trpc.io" },
      { kind: "betterauth", name: "Better Auth", use: "Authentication", href: "https://www.better-auth.com" },
      { kind: "stripe", name: "Stripe", use: "Payments", href: "https://stripe.com" },
      { kind: "railway", name: "Railway", use: "Hosting", href: "https://railway.com" },
    ],
  },
  {
    title: "Tools",
    items: [
      { kind: "claudecode", name: "Claude Code", use: "Coding alongside AI", href: "https://claude.com/claude-code" },
      { kind: "codex", name: "Codex", use: "OpenAI's coding app, now and then", href: "https://openai.com/codex/" },
      { kind: "mobbin", name: "Mobbin", use: "Design inspiration", href: "https://mobbin.com" },
      { kind: "wisprflow", name: "Wispr Flow", use: "Dictation", href: "https://wisprflow.ai" },
    ],
  },
  {
    title: "On my radar",
    items: [
      { kind: "convex", name: "Convex", use: "Reactive TypeScript backend", href: "https://www.convex.dev" },
      { kind: "supabase", name: "Supabase", use: "Postgres with extras", href: "https://supabase.com" },
      { kind: "firebase", name: "Firebase", use: "Push and crash reports for iOS", href: "https://firebase.google.com" },
      { kind: "posthog", name: "PostHog", use: "Product analytics", href: "https://posthog.com" },
    ],
  },
];
