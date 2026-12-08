import type { Metadata } from "next";
import type { Lang } from "@/data/types";
import { BRAND_NAME } from "@/data/company";

export const SITE_URL = "https://itech-ivory.vercel.app";

interface PageMetadataInput {
  lang: Lang;
  path: string;
  title: string;
  description: string;
}

export function createPageMetadata({
  lang,
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  const localizedPath = path === "/" ? `/${lang}` : `/${lang}${path}`;
  const canonical = new URL(localizedPath, SITE_URL).toString();
  const englishAlternate = new URL(
    path === "/" ? "/en" : `/en${path}`,
    SITE_URL
  ).toString();
  const frenchAlternate = new URL(
    path === "/" ? "/fr" : `/fr${path}`,
    SITE_URL
  ).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: englishAlternate,
        fr: frenchAlternate,
        "x-default": frenchAlternate,
      },
    },
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title,
      description,
      url: canonical,
      locale: lang === "fr" ? "fr_CM" : "en_CM",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
