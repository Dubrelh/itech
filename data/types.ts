export type Lang = "en" | "fr";

export const SUPPORTED_LOCALES: readonly Lang[] = ["fr", "en"];

export function isLang(locale: string): locale is Lang {
  return SUPPORTED_LOCALES.some((supportedLocale) => supportedLocale === locale);
}

export type LocalizedText = Record<Lang, string>;

export type DomainId = "infrastructure" | "software" | "digital" | "brand";
