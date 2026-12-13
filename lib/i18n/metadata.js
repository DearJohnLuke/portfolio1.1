import { locales, localizedPath, SITE_URL } from "./config";
import { getMessages } from "./messages";

// Page title, canonical URL and the hreflang links to the same page in the other languages.
export function pageMetadata(locale, path, pageKey) {
  const t = getMessages(locale);
  const languages = Object.fromEntries(locales.map((l) => [l, localizedPath(l, path)]));
  languages["x-default"] = path;
  return {
    ...(pageKey ? { title: t.meta.pages[pageKey] } : {}),
    alternates: { canonical: localizedPath(locale, path), languages },
    openGraph: { url: `${SITE_URL}${localizedPath(locale, path)}` },
  };
}
