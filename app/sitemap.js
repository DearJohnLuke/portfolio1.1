import { locales, pagePaths, localizedPath, SITE_URL } from "@/lib/i18n/config";

// Every page in every language, each listing its translations.
export default function sitemap() {
  return pagePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      changeFrequency: "monthly",
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}${localizedPath(l, path)}`])),
      },
    }))
  );
}
