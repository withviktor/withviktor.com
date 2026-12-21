// English copy. The Czech file (cs.ts) must have the same shape.

export const en = {
  meta: {
    title: "Viktor Čierňava · Web designer",
    description:
      "Viktor Čierňava is a web designer from Ostrava. He runs Hej Studio, a studio for websites, online shops and marketing.",
    ogLocale: "en_US",
    ogTagline: "Web designer, building what feels right.",
    jobTitle: "Web Designer",
  },
  links: {
    studio: "https://hej.studio/en",
    caseStudy: "https://hej.studio/en/work/koutek-beth",
  },
  nav: {
    label: "Main",
    latest: "Latest",
    difference: "Why me",
    stack: "Stack",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    /** The link to the other language. */
    switchTo: { short: "CZ", long: "Čeština", lang: "cs" },
  },
  home: {
    title: "Viktor Čierňava.",
    tagline: "Web designer, building what feels right.",
    help: {
      studioQuestion: "Need a website or shop?",
      studioLink: "Work with Hej Studio",
      emailQuestion: "Just want to talk?",
      emailLink: "Send an email",
    },
    shortcutsLabel: "Shortcuts",
    latest: {
      title: "The latest.",
      tagline: "Take a look at what's new, right now.",
      studio: {
        eyebrow: "Web design studio",
        title: "Hej Studio",
        tagline: "Websites, online shops and marketing.",
        note: "For startups and small businesses. From Ostrava, for anywhere.",
        cta: "Visit Hej Studio",
      },
      work: {
        eyebrow: "Selected work",
        title: "Koutek Beth",
        tagline: "A shop for children's card sets.",
        note: "Parents find the right set in seconds, and buy it as an instant PDF or a printed pack.",
        cta: "Read the case study",
      },
      stack: {
        eyebrow: "Tech specs",
        title: "My stack",
        tagline: "Swift, TypeScript and everything in between.",
        note: "The languages, services and tools I use today.",
        cta: "See the stack",
      },
    },
    difference: {
      title: "Why work with me.",
      tagline: "A partner, not a supplier.",
      reasons: [
        {
          lead: "Straight to the maker.",
          rest: "You talk to the person designing your site, from the first call to launch.",
        },
        {
          lead: "A fixed price,",
          rest: "agreed before we start and written into the proposal.",
        },
        {
          lead: "Everything is yours.",
          rest: "The site, the accounts and the data, from day one.",
        },
        {
          lead: "Still here after launch,",
          rest: "with a clear report every month on what worked.",
        },
      ],
    },
    contact: {
      title: "Say hello.",
      tagline: "However you like.",
      email: "Email",
      write: "Write",
    },
  },
  stack: {
    metaTitle: "Stack · Tech Specs",
    metaDescription:
      "The languages, frameworks and tools Viktor Čierňava builds with: Swift, TypeScript, React, Next.js, Convex, Supabase and more.",
    bar: "Stack",
    title: "Tech Specs",
    subtitle: "What I build with, right now.",
    footnote:
      "Tools change. This page lists what I use today, and is updated as that changes.",
    categories: {
      languages: "Languages",
      frontend: "Frontend",
      backend: "Backend",
      services: "Services",
      development: "Development",
      everyday: "Everyday",
    },
    uses: {
      swift: "Native apps for Apple platforms",
      typescript: "Everything else",
      php: "WordPress and other PHP apps",
      react: "Interfaces",
      nextjs: "When the project needs it",
      laravel: "PHP framework",
      convex: "Reactive backend",
      supabase: "Postgres database",
      wordpress: "Content management",
      stripe: "Payments",
      posthog: "Product analytics",
      vashosting: "Hosting, frontend and backend",
      claudecode: "Coding alongside AI",
      codex: "OpenAI's coding app, now and then",
      mobbin: "Design inspiration",
      wisprflow: "Dictation",
    },
  },
  notFound: {
    metaTitle: "Page not found",
    title: "The page you're looking for can't be found.",
    text: "It may have moved, or the address may be mistyped.",
    home: "Go to the home page",
    stack: "See the stack",
  },
  footer: {
    lineStart: "Websites, online shops and marketing are made at ",
    lineStudio: "Hej Studio",
    lineMiddle: ". Everything else starts with an ",
    lineEmail: "email",
    lineEnd: ".",
    explore: "Explore",
    home: "Home",
    latest: "The latest",
    difference: "Why work with me",
    stack: "Tech Specs",
    work: "Work",
    email: "Email",
    follow: "Follow",
    rights: "All rights reserved.",
    language: "Language",
  },
};

/** Widen every string literal to `string`, so the Czech file can say different words in the same shape. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
