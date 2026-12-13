"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localizedPath, stripLocale, LOCALE_COOKIE } from "@/lib/i18n/config";
import { useI18n } from "@/components/I18nProvider";

// EN · FR · NL — keeps the visitor on the same page and remembers the choice for a year.
const LanguageSwitcher = ({ className = "" }) => {
  const { locale, t } = useI18n();
  const path = stripLocale(usePathname());

  const remember = (code) => {
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <nav aria-label={t.nav.language} className={`flex items-center gap-1 text-sm font-medium ${className}`}>
      {locales.map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="text-white/30">·</span>}
          <Link
            href={localizedPath(code, path)}
            hrefLang={code}
            lang={code}
            onClick={() => remember(code)}
            aria-current={code === locale ? "true" : undefined}
            className={`${
              code === locale ? "text-accent" : "text-white/60 hover:text-accent"
            } uppercase px-1 transition-all`}
          >
            {code}
          </Link>
        </span>
      ))}
    </nav>
  );
};

export default LanguageSwitcher;
