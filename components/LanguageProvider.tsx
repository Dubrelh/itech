"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Lang } from "@/data/types";
import { UI_COPY } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (typeof UI_COPY)["en"];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Lang;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const toggleLang = () => {
    const next: Lang = lang === "en" ? "fr" : "en";
    const localizedPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
    router.push(localizedPath ? `/${next}${localizedPath}` : `/${next}`);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: UI_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook simple pour acceder aux traductions dans n importe quel composant client
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage doit etre utilise dans LanguageProvider");
  }
  return ctx;
}
