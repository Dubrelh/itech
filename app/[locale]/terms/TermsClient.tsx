"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { useLanguage } from "@/components/LanguageProvider";
import { COMPANY_NAME } from "@/data/company";

export default function TermsPage() {
  const { lang } = useLanguage();

  return (
    <main className="flex-1 bg-light-surface py-section-mobile lg:py-section">
      <div className="mx-auto max-w-3xl px-page-margin-mobile lg:px-page-margin">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
          {lang === "fr" ? "Conditions d’utilisation" : "Terms of use"}
        </h1>
        <p className="mt-gutter-lg font-body text-body-lg text-light-on-surface-variant">
          {lang === "fr"
            ? "Cette page est en préparation. Contactez-nous pour toute question concernant les services."
            : "This page is being prepared. Contact us with questions about the services."}
        </p>
        <p className="mt-gutter-xl font-mono text-label-sm uppercase text-warm-grey-muted">
          {COMPANY_NAME}
        </p>
        <Link href="/" className="mt-gutter-lg inline-flex min-h-[44px] items-center underline">
          {lang === "fr" ? "Retour à l’accueil" : "Back to home"}
        </Link>
      </div>
    </main>
  );
}

// TODO(content): add reviewed terms of use before publishing.
