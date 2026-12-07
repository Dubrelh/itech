"use client";

// Pied de page adaptatif avec grand lien de contact et liens soulignes en cyan
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import { Icon } from "./Icon";

export function SiteFooter() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline pb-[env(safe-area-inset-bottom)]">
      {/* Grand lien editorial "Let's talk." avec fleche animee */}
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin pt-gutter-xl pb-gutter-lg border-b border-dark-outline">
        <Link
          href="/contact"
          className="group flex items-center justify-between gap-gutter-md py-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
        >
          <div>
            <span className="font-display text-display-md-mobile lg:text-display-lg text-dark-on-surface group-hover:text-sky-cyan transition-colors duration-300">
              {t.contact.title}
            </span>
          </div>
          <span className="w-14 h-14 border border-dark-outline group-hover:border-sky-cyan group-hover:bg-sky-cyan group-hover:text-obsidian-black flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-2">
            <Icon name="arrow_forward" className="w-6 h-6" />
          </span>
        </Link>
      </div>

      {/* Ligne inferieure du pied de page */}
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <Image
            src={
              isDark
                ? "/images/itech%20logo%20blanc.png"
                : "/images/LOGO%20ITECH-PNG.png"
            }
            alt="ITECH SERVICES SARL"
            width={821}
            height={376}
            className={`${isDark ? "" : "site-logo"} h-9 w-auto`}
          />
          <span className="font-headline text-title-md text-dark-on-surface">
            ITECH SERVICES SARL
          </span>
          <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant hidden sm:inline">
            · DOUALA, CAMEROUN
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-lg">
          <Link
            href="/works"
            className="link-underline-cyan font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan transition-colors py-1"
          >
            {t.nav.works}
          </Link>
          <Link
            href="/clients"
            className="link-underline-cyan font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan transition-colors py-1"
          >
            {t.nav.clients}
          </Link>
          <Link
            href="/services"
            className="link-underline-cyan font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan transition-colors py-1"
          >
            {t.nav.services}
          </Link>
          <Link
            href="/about"
            className="link-underline-cyan font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan transition-colors py-1"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/contact"
            className="link-underline-cyan font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan transition-colors py-1"
          >
            {t.nav.contact}
          </Link>
        </nav>

        <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
          © 2026 I-TECH SERVICES SARL
        </span>
      </div>
    </footer>
  );
}
