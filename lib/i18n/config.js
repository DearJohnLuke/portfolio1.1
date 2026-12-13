// Languages of the site. The first segment of every URL is one of these: /en, /fr, /nl.
export const locales = ["en", "fr", "nl"];
export const defaultLocale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const SITE_URL = "https://jeanlucluzemba.tech";

// The site's pages, without the language prefix.
export const pagePaths = ["/", "/services", "/resume", "/work", "/contact"];

export const isLocale = (value) => locales.includes(value);

// "/" -> "/fr", "/work" -> "/fr/work"
export const localizedPath = (locale, path = "/") => (path === "/" ? `/${locale}` : `/${locale}${path}`);

// "/fr/work" -> "/work"
export const stripLocale = (pathname) => {
  const parts = (pathname || "/").split("/");
  if (isLocale(parts[1])) parts.splice(1, 1);
  return parts.join("/") || "/";
};
