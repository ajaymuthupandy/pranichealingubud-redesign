import { NextResponse, type NextRequest } from "next/server";
import { isItemSlug } from "@/content/items";

/**
 * app/[slug] streams its page, so an unknown slug would answer 200 (with noindex).
 * Checking here first lets unknown single-segment URLs return a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = decodeURIComponent(request.nextUrl.pathname.replace(/^\/|\/$/g, ""));
  if (isItemSlug(slug)) return NextResponse.next();
  // No route has two segments, so this renders the not-found page with a 404 status.
  return NextResponse.rewrite(new URL("/_/not-found", request.url));
}

export const config = {
  // Single-segment paths (e.g. /old-page, /wp-login.php), minus the site's own routes and files.
  matcher: [
    "/((?!_next|media|privacy-policy$|robots\\.txt$|sitemap\\.xml$|icon\\.png$|apple-icon\\.png$|favicon\\.ico$)[^/]+)",
  ],
};
