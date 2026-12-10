import { NextResponse, type NextRequest } from "next/server";

/**
 * Czech is the main language and has no prefix (/, /stack); English lives under /en.
 * Pages live in app/[lang], so unprefixed paths are rewritten to /cs behind the scenes,
 * and /cs/... is redirected to the clean URL, so each page has exactly one address. Same scheme as hej.studio.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  if (pathname === "/cs" || pathname.startsWith("/cs/")) {
    // Leave Next's generated metadata images (e.g. /cs/opengraph-image) alone; they are linked with the prefix.
    if (pathname.includes("opengraph-image")) return;
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/cs${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, the favicon and app icon, robots and sitemap, and any file with an extension (public/).
  matcher: ["/((?!_next/|icon|apple-icon|robots\\.txt|sitemap\\.xml|.*\\..*).*)"],
};
