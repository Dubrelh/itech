"use client";

// Page Clients : rangees alternees avec glissement lateral oppose au scroll et apparition des textes
import Link from "next/link";
import { CLIENTS } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Magnetic,
  Reveal,
  ScrollDrift,
  SlideReveal,
  TextReveal,
} from "@/components/motion";

function ClientLogo({ id }: { id: string }) {
  switch (id) {
    case "douala-maritime":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="2" y="2" width="10" height="10" fill="#0A0A0A" />
          <rect x="16" y="2" width="10" height="10" fill="#34C1FA" />
          <rect x="2" y="16" width="24" height="10" fill="#0A0A0A" />
        </svg>
      );
    case "trans-cemac":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="11" stroke="#0A0A0A" strokeWidth="2.5" />
          <circle cx="14" cy="14" r="4" fill="#34C1FA" />
        </svg>
      );
    case "equatorial-solar":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <polygon points="14,2 26,24 2,24" fill="#0A0A0A" />
          <rect x="11" y="14" width="6" height="6" fill="#34C1FA" />
        </svg>
      );
    case "banque-atlantique":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="3" y="3" width="22" height="22" stroke="#0A0A0A" strokeWidth="2.5" />
          <line x1="3" y1="14" x2="25" y2="14" stroke="#34C1FA" strokeWidth="2.5" />
        </svg>
      );
    default:
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="8" height="20" fill="#0A0A0A" />
          <rect x="16" y="10" width="8" height="14" fill="#34C1FA" />
        </svg>
      );
  }
}

export default function ClientsPage() {
  const { lang, t } = useLanguage();

  return (
    <main id="clients-top" className="flex-1 overflow-x-clip">
      {/* En-tete de page */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-gutter-xl border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-8">
              <Reveal immediate>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-sm">
                  {t.clients.eyebrow}
                </span>
              </Reveal>
              <TextReveal
                as="h1"
                mode="words"
                text={t.clients.title}
                immediate
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
              />
            </div>
            <Reveal immediate delay={0.14} className="lg:col-span-4 lg:text-right">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.clients.sub}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Liste des clients en colonnes alternees avec mouvement lateral au scroll */}
      <section className="bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin divide-y divide-warm-grey-border">
          {CLIENTS.map((client, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <article
                key={client.id}
                className="py-section-mobile lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
              >
                <SlideReveal
                  direction={isFlipped ? "right" : "left"}
                  className={`lg:col-span-6 flex items-center gap-gutter-md ${
                    isFlipped ? "lg:order-2 lg:justify-end" : ""
                  }`}
                >
                  <ScrollDrift distance={isFlipped ? 10 : -10}>
                    <div
                      className={`w-16 h-16 shrink-0 border border-warm-grey-border bg-light-surface-dim flex items-center justify-center ${
                        isFlipped ? "lg:order-2" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <ClientLogo id={client.id} />
                    </div>
                  </ScrollDrift>
                  <div className={isFlipped ? "lg:text-right lg:order-1" : ""}>
                    <span className="font-mono text-label-sm uppercase text-primary-40 block mb-1">
                      {client.location[lang]}
                    </span>
                    <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                      {client.name}
                    </h2>
                  </div>
                </SlideReveal>

                <SlideReveal
                  direction={isFlipped ? "left" : "right"}
                  delay={0.08}
                  className={`lg:col-span-6 flex flex-col gap-gutter-md ${
                    isFlipped ? "lg:order-1" : ""
                  }`}
                >
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {client.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    {client.tags[lang].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-none border border-warm-grey-border bg-light-surface-dim px-3 py-1 font-mono text-label-sm uppercase text-light-on-surface"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SlideReveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA de cloture */}
      <section
        id="next-client-cta"
        className="bg-light-surface-dim border-t border-warm-grey-border py-section-mobile lg:py-section"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin text-center flex flex-col items-center gap-gutter-lg">
          <Reveal>
            <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
              {t.clients.nextIdx}
            </span>
          </Reveal>
          <TextReveal
            as="h2"
            mode="words"
            text={t.clients.nextHeadline}
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          />
          <Magnetic>
            <Link
              href="/contact"
              className="btn-cyan-sweep inline-flex items-center justify-center min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black"
            >
              {t.nav.startProject}
            </Link>
          </Magnetic>
        </div>
      </section>
    </main>
  );
}
