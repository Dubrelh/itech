import { useLanguage } from "@/components/LanguageProvider";

export function ServiceOfferBadge() {
  const { lang } = useLanguage();

  return (
    <span className="mt-3 inline-flex w-fit items-center border border-sky-cyan bg-sky-cyan px-2.5 py-1 font-label text-label-sm text-obsidian-black">
      {lang === "fr" ? "1er devis : 25 % de réduction" : "25% off your first quote"}
    </span>
  );
}
