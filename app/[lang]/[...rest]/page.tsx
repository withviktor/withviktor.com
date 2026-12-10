import { notFound } from "next/navigation";

// Any address that matches no page (e.g. /nope or /en/nope) lands here and shows app/[lang]/not-found.tsx,
// so the 404 page keeps the site's nav, footer and language instead of Next's bare default.
export default function CatchAll() {
  notFound();
}
