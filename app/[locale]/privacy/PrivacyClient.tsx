"use client";

import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { useLanguage } from "@/components/LanguageProvider";
import { COMPANY_CONTACT, COMPANY_NAME } from "@/data/company";

export default function PrivacyPage() {
  const { lang } = useLanguage();

  return (
    <main className="flex-1 bg-light-surface py-section-mobile lg:py-section">
      <div className="mx-auto max-w-3xl px-page-margin-mobile lg:px-page-margin">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
          {lang === "fr" ? "Politique de confidentialité" : "Privacy policy"}
        </h1>
        <p className="mt-gutter-lg font-body text-body-lg text-light-on-surface-variant">
          {lang === "fr"
            ? "Cette page est en préparation. Pour toute question, contactez-nous par email."
            : "This page is being prepared. For questions, contact us by email."}
        </p>
        <a
          href={`mailto:${COMPANY_CONTACT.email}`}
          className="mt-gutter-md inline-flex min-h-[44px] items-center font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
        >
          {COMPANY_CONTACT.email}
        </a>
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

// TODO(content): add the reviewed privacy policy before collecting request-form data.
