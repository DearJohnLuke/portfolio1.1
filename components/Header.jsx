"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { useI18n } from "./I18nProvider";
import { localizedPath } from "@/lib/i18n/config";

// components
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const { locale, t } = useI18n();
  return (
    <header className="py-8 xl:py-12 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href={localizedPath(locale)}>
          <h1 className="text-4xl font-semibold">
            Jean-Luc<span className="text-accent">.</span>
          </h1>
        </Link>

        {/* desktop nav, language & hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <LanguageSwitcher />
          <Link href={localizedPath(locale, "/contact")}>
            <Button>{t.nav.hire}</Button>
          </Link>
        </div>

        {/* mobile: language + menu */}
        <div className="xl:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
