"use client";

// Contexte global pour gerer la langue EN / FR sur toutes les pages
import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Lang } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (typeof UI_COPY)["en"];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_EVENT = "itech-lang-change";

// Abonnement au stockage navigateur sans setState dans useEffect
function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLangSnapshot(): Lang {
  const saved = window.localStorage.getItem("itech_lang");
  return saved === "fr" ? "fr" : "en";
}

function getServerLangSnapshot(): Lang {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot
  );

  // Synchronise l attribut lang sur la balise html
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Bascule entre anglais et francais
  const toggleLang = () => {
    const next: Lang = lang === "en" ? "fr" : "en";
    window.localStorage.setItem("itech_lang", next);
    window.dispatchEvent(new Event(LANG_EVENT));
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
