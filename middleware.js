import { NextResponse } from "next/server";
import { locales, defaultLocale, isLocale, LOCALE_COOKIE } from "@/lib/i18n/config";

// Picks the visitor's language: saved choice first, then the browser's languages, else English.
function pickLocale(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const header = request.headers.get("accept-language") || "";
  const wanted = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
    })
    .filter((x) => x.lang)
    .sort((a, b) => b.q - a.q);
  const match = wanted.find((x) => locales.includes(x.lang));
  return match ? match.lang : defaultLocale;
}

export function middleware(request) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  // Old links without a language (/, /work, ...) keep working: they go to the same page in the visitor's language.
  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Everything except the API, Next internals and files (anything with a dot: /assets/..., favicon.ico, sitemap.xml).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
