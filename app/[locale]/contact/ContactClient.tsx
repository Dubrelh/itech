"use client";

// Page Contact : ecran divise anime, formulaire 0px <Magnetic>, vraie carte Google Maps Douala et horaires
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocationMap } from "@/components/LocationMap";
import { COMPANY_CONTACT } from "@/lib/data";
import type { DomainId } from "@/data/types";
import { RequestForm } from "@/components/RequestForm";
import {
  Reveal,
  SlideReveal,
  TextReveal,
} from "@/components/motion";

function ContactContent({
  initialDomainId,
  initialServiceSlug,
}: {
  initialDomainId: DomainId | null;
  initialServiceSlug?: string;
}) {
  const { lang, t } = useLanguage();

  return (
    <main id="contact-top" className="flex-1 overflow-x-clip">
      {/* ECRAN DIVISE : COORDONNEES A GAUCHE / FORMULAIRE A DROITE */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Colonne gauche */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-xl">
              <div>
                <TextReveal
                  as="h1"
                  mode="words"
                  text={t.contact.title}
                  immediate
                  className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface mb-gutter-md"
                />
                <Reveal immediate delay={0.12}>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-md">
                    {t.contact.sub}
                  </p>
                </Reveal>
              </div>

              <Reveal immediate delay={0.18} className="border-t border-warm-grey-border pt-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div>
                  <span className="font-mono text-label-sm uppercase text-primary-40 block mb-1">
                    {t.contact.addressLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {t.contact.addressStreet}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {t.contact.addressCity}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                    {t.contact.phoneLabel}
                  </span>
                  <a
                    href={`tel:${COMPANY_CONTACT.phone.replace(/\s/g, "")}`}
                    className="font-body text-body-md text-light-on-surface tabular-nums hover:text-primary-40"
                  >
                    {COMPANY_CONTACT.phone}
                  </a>
                </div>
                <div>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                    {t.contact.emailLabel}
                  </span>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="font-body text-body-md text-light-on-surface hover:text-primary-40"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Colonne droite : formulaire partagé */}
            <SlideReveal direction="right" delay={0.12} className="lg:col-span-6 lg:pl-gutter-lg">
              <div
                id="contact-form"
                className="border border-warm-grey-border bg-light-surface-dim p-gutter-lg lg:p-gutter-xl"
              >
                <h2 className="mb-gutter-lg font-headline text-headline-sm text-light-on-surface">
                  {lang === "fr"
                    ? "Parlez-nous de votre besoin"
                    : "Tell us what you need"}
                </h2>
                <RequestForm
                  initialDomainId={initialDomainId ?? undefined}
                  initialServiceSlug={initialServiceSlug}
                />
              </div>
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* VRAIE CARTE GOOGLE MAPS DOUALA + HORAIRES + RESEAUX SOCIAUX */}
      <section className="bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-8">
              <LocationMap
                minHeightClass="min-h-[320px]"
              />
            </div>

            <Reveal delay={0.12} className="lg:col-span-4 flex flex-col justify-between gap-gutter-lg bg-pure-white border border-warm-grey-border p-gutter-xl">
              <div>
                <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                  {t.footer.shopLabel}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-md">
                  {lang === "fr"
                    ? "Consultez la boutique en ligne pour les équipements proposés."
                    : "Visit the online store to browse available equipment."}
                </p>
                <a
                  href={COMPANY_CONTACT.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline-cyan inline-flex items-center justify-between w-full min-h-[44px] font-label text-label-lg text-light-on-surface hover:text-primary-40 transition-colors"
                >
                  <span>{t.services.storeCta}</span>
                  <Icon name="north_east" className="w-5 h-5" />
                </a>
                <a
                  href={`https://wa.me/${COMPANY_CONTACT.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-gutter-sm inline-flex min-h-[44px] items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-primary-40"
                >
                  <span>{lang === "fr" ? "Discuter sur WhatsApp" : "Chat on WhatsApp"}</span>
                  <Icon name="north_east" className="w-5 h-5" />
                </a>
                <div className="mt-gutter-lg border-t border-warm-grey-border pt-gutter-md">
                  <p className="font-label text-label-md text-light-on-surface">
                    {lang === "fr" ? "Horaires d’ouverture" : "Opening hours"}
                  </p>
                  <p className="mt-1 text-body-sm text-light-on-surface-variant">
                    {lang === "fr" ? "À confirmer." : "To be confirmed."}
                  </p>
                  <p className="mt-gutter-sm font-label text-label-md text-light-on-surface">
                    {lang === "fr" ? "Délai de réponse" : "Response time"}
                  </p>
                  <p className="mt-1 text-body-sm text-light-on-surface-variant">
                    {lang === "fr" ? "À confirmer." : "To be confirmed."}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactClient({
  initialDomainId,
  initialServiceSlug,
}: {
  initialDomainId: DomainId | null;
  initialServiceSlug?: string;
}) {
  return (
    <ContactContent
      initialDomainId={initialDomainId}
      initialServiceSlug={initialServiceSlug}
    />
  );
}
