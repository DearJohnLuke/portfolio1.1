"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { navLinks } from "./navLinks";
import { localizedPath } from "@/lib/i18n/config";

const Nav = () => {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  return (
    <nav className="flex gap-8">
      {navLinks.map((link) => {
        const href = localizedPath(locale, link.path);
        return (
          <Link
            href={href}
            key={link.key}
            className={`${
              href === pathname && "text-accent border-b-2 border-accent"
            } font-medium hover:text-accent transition-all`}
          >
            {t.nav.links[link.key]}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
