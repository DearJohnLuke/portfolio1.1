"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import { useI18n } from "./I18nProvider";
import { navLinks } from "./navLinks";
import { localizedPath } from "@/lib/i18n/config";

const MobileNav = () => {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center" aria-label={t.nav.menu}>
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        {/* logo */}
        <div className="mt-32 mb-40 text-center text-2xl">
          <Link href={localizedPath(locale)}>
            <h1 className="text-4xl font-semibold">
              Jean-Luc<span className="text-accent">.</span>
            </h1>
          </Link>
        </div>
        {/* nav */}
        <nav className="flex flex-col justify-center items-center gap-8">
          {navLinks.map((link) => {
            const href = localizedPath(locale, link.path);
            return (
              <Link
                href={href}
                key={link.key}
                className={`${
                  href === pathname && "text-accent border-b-2 border-accent"
                } text-xl hover:text-accent transition-all`}
              >
                {t.nav.links[link.key]}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
