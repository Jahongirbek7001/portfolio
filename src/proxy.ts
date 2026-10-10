import { NextResponse, type NextRequest } from "next/server";
import { negotiateLocale, pathnameLocale } from "@/i18n/routing";
import { projectSlugs } from "@/content/slugs";

const knownRoutes = [
  /^\/[^/]+\/?$/,
  new RegExp(`^/[^/]+/work/(${projectSlugs.join("|")})/?$`),
  /^\/[^/]+\/opengraph-image(-\w+)?$/,
  // The 404 page itself; the proxy fetches it below.
  /^\/[^/]+\/lost\/?$/,
];

const metadataRoutes = ["/icon", "/apple-icon", "/opengraph-image"];

function isMetadataRoute(pathname: string): boolean {
  return metadataRoutes.some((route) => pathname === route || pathname.startsWith(`${route}-`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.includes(".") || isMetadataRoute(pathname)) return;

  const locale = pathnameLocale(pathname);
  if (locale) {
    if (knownRoutes.some((route) => route.test(pathname))) return;
    // Streamed pages can't change their status once rendering starts, and rewrites
    // keep the target's 200, so unknown URLs are answered here: the prerendered
    // localized 404 page, sent with a real 404 status.
    const page = await fetch(new URL(`/${locale}/lost`, request.url));
    return new NextResponse(page.body, {
      status: 404,
      headers: { "content-type": page.headers.get("content-type") ?? "text/html; charset=utf-8" },
    });
  }

  const preferred = negotiateLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Files (anything with a dot) are skipped inside the proxy itself.
  matcher: ["/((?!_next|api).*)"],
};
