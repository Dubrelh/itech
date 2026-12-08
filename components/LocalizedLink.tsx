"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type LocalizedLinkProps = LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>;

function localizeHref(href: LinkProps["href"], locale: string): LinkProps["href"] {
  if (typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  if (href === "/" || href.startsWith("/#")) {
    return `/${locale}${href.slice(1)}`;
  }

  if (/^\/(fr|en)(\/|$)/.test(href)) {
    return href;
  }

  return `/${locale}${href}`;
}

export function LocalizedLink({ href, ...props }: LocalizedLinkProps) {
  const { lang } = useLanguage();

  return <Link href={localizeHref(href, lang)} {...props} />;
}
