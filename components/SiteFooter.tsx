"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink";
import Image from "next/image";
import { Suspense } from "react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import { Icon } from "./Icon";
import { COMPANY_CONTACT, COMPANY_NAME } from "@/data/company";
import { DOMAINS } from "@/data/domains";

function CopyrightNotice() {
  return (
    <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
      © {new Date().getFullYear()} {COMPANY_NAME}
    </span>
  );
}

export function SiteFooter() {
  const { lang, toggleLang, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin pt-gutter-xl pb-gutter-lg border-b border-dark-outline">
        <Link
          href="/contact"
          className="group flex items-center justify-between gap-gutter-md py-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
        >
          <span className="font-display text-display-md-mobile lg:text-display-lg text-dark-on-surface group-hover:text-sky-cyan transition-colors duration-300">
            {t.contact.title}
          </span>
          <span className="w-14 h-14 border border-dark-outline group-hover:border-sky-cyan group-hover:bg-sky-cyan group-hover:text-obsidian-black flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-2">
            <Icon name="arrow_forward" className="w-6 h-6" />
          </span>
        </Link>
      </div>

      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col items-start gap-gutter-md">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <Image
              src={
                isDark
                  ? "/images/itech%20logo%20blanc.png"
                  : "/images/LOGO%20ITECH-PNG.png"
              }
              alt={COMPANY_NAME}
              width={821}
              height={376}
              className={`${isDark ? "" : "site-logo"} h-9 w-auto`}
            />
            <span className="font-headline text-title-md text-dark-on-surface">
              {COMPANY_NAME}
            </span>
          </Link>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
            {t.footer.addressLabel}
          </h2>
          <p className="font-body text-body-md text-dark-on-surface">
            {COMPANY_CONTACT.address}, {lang === "fr" ? "Douala, Cameroun" : COMPANY_CONTACT.city}
          </p>
          <a
            href={`tel:${COMPANY_CONTACT.phone.replace(/\s/g, "")}`}
            className="font-body text-body-md text-dark-on-surface hover:text-sky-cyan"
          >
            {COMPANY_CONTACT.phone}
          </a>
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="font-body text-body-md text-dark-on-surface hover:text-sky-cyan"
          >
            {COMPANY_CONTACT.email}
          </a>
        </div>

        <nav aria-label={t.footer.domainsLabel} className="flex flex-col gap-gutter-sm">
          <h2 className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
            {t.footer.domainsLabel}
          </h2>
          {DOMAINS.map((domain) => (
            <Link
              key={domain.id}
              href={`/services#domain-${domain.letter.toLowerCase()}`}
              className="link-underline-cyan self-start font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan py-1"
            >
              {domain.shortTitle[lang]}
            </Link>
          ))}
          <a
            href={COMPANY_CONTACT.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline-cyan self-start font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan py-1"
          >
            {t.footer.shopLabel}
            <Icon name="north_east" className="ml-1 inline h-4 w-4" />
          </a>
        </nav>

        <nav aria-label={t.footer.legalLabel} className="flex flex-col gap-gutter-sm">
          <h2 className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
            {t.footer.legalLabel}
          </h2>
          <Link href="/privacy" className="font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan py-1">
            {t.footer.privacy}
          </Link>
          <Link href="/terms" className="font-label text-label-lg text-dark-on-surface-variant hover:text-sky-cyan py-1">
            {t.footer.terms}
          </Link>
          <button
            type="button"
            onClick={toggleLang}
            className="self-start min-h-[44px] border border-dark-outline px-gutter-sm font-label text-label-lg text-dark-on-surface hover:border-sky-cyan"
          >
            {lang.toUpperCase()} · {t.footer.switchLanguage}
          </button>
          <Suspense
            fallback={
              <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
                © {COMPANY_NAME}
              </span>
            }
          >
            <CopyrightNotice />
          </Suspense>
        </nav>
      </div>
    </footer>
  );
}
