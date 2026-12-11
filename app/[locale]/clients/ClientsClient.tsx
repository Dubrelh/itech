"use client";

// Page clients : logos des clients et accès à la page Contact
import Image from "next/image";
import { useState } from "react";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { CLIENTS } from "@/data/clients";
import { PARTNERS } from "@/data/partners";
import { DOMAINS } from "@/data/domains";
import type { DomainId } from "@/data/types";
import { useLanguage } from "@/components/LanguageProvider";
import {
  Magnetic,
  Reveal,
  ScrollDrift,
  SlideReveal,
  TextReveal,
} from "@/components/motion";

const PAGE_CLIENTS = CLIENTS.filter(
  (client) =>
    !["ma-es", "ste-shamsa-distribution", "dangote", "cte"].includes(client.id),
);

export default function ClientsPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | DomainId>("all");
  const filteredClients =
    filter === "all"
      ? PAGE_CLIENTS
      : PAGE_CLIENTS.filter((client) => client.domainTags.includes(filter));

  return (
    <main id="clients-top" className="flex-1 overflow-x-clip">
      {/* En-tete de page */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-gutter-xl border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-8">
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

      <section className="bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin divide-y divide-warm-grey-border">
          <div className="flex flex-wrap gap-gutter-xs py-gutter-lg" role="group" aria-label={lang === "fr" ? "Filtrer les clients par domaine" : "Filter clients by domain"}>
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
              className={`min-h-[44px] border px-gutter-sm font-label text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan ${
                filter === "all" ? "border-sky-cyan bg-sky-cyan text-obsidian-black" : "border-warm-grey-border text-light-on-surface hover:border-sky-cyan"
              }`}
            >
              {lang === "fr" ? "Tous" : "All"}
            </button>
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                aria-pressed={filter === domain.id}
                onClick={() => setFilter(domain.id)}
                className={`min-h-[44px] border px-gutter-sm font-label text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan ${
                  filter === domain.id ? "border-sky-cyan bg-sky-cyan text-obsidian-black" : "border-warm-grey-border text-light-on-surface hover:border-sky-cyan"
                }`}
              >
                {domain.shortTitle[lang]}
              </button>
            ))}
          </div>
          {filteredClients.length === 0 && (
            <p className="py-gutter-xl text-body-md text-light-on-surface-variant">
              {lang === "fr"
                ? "Aucun client ne correspond à ce filtre."
                : "No clients match this filter."}
            </p>
          )}
          {filteredClients.map((client, idx) => {
            const isFlipped = idx % 2 === 1;

            return (
              <article
                key={client.id}
                className="py-section-mobile lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
              >
                <SlideReveal
                  direction={isFlipped ? "right" : "left"}
                  className={`lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-center gap-gutter-md ${
                    isFlipped ? "lg:order-2 lg:justify-end" : ""
                  }`}
                >
                  <ScrollDrift distance={isFlipped ? 10 : -10} className="w-full sm:w-2/3">
                    <div className="relative flex aspect-[16/9] w-full items-center justify-center border border-warm-grey-border bg-pure-white p-gutter-md">
                      {client.logo ? (
                        <Image
                          src={client.logo}
                          alt={client.name[lang]}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                          className="object-contain p-gutter-md"
                        />
                      ) : (
                        <span className="font-headline text-title-lg text-light-on-surface">
                          {client.name[lang]}
                        </span>
                      )}
                    </div>
                  </ScrollDrift>
                </SlideReveal>

                <SlideReveal
                  direction={isFlipped ? "left" : "right"}
                  delay={0.08}
                  className={`lg:col-span-6 flex flex-col gap-gutter-md ${
                    isFlipped ? "lg:order-1" : ""
                  }`}
                >
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {client.name[lang]}
                  </h2>
                  {client.description && (
                    <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                      {client.description[lang]}
                    </p>
                  )}
                </SlideReveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-light-surface-dim py-section-mobile lg:py-section border-t border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface lg:col-span-6">
              {t.clients.partnersTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant lg:col-span-6">
              {t.clients.partnersSub}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-warm-grey-border">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="min-h-32 border-r border-b border-warm-grey-border bg-light-surface p-gutter-md flex flex-col items-center justify-center gap-gutter-sm"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={180}
                  height={80}
                  sizes="(max-width: 640px) 40vw, (max-width: 1024px) 25vw, 15vw"
                  className="h-14 w-full object-contain"
                />
                <span className="font-label text-label-lg text-light-on-surface">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA de cloture */}
      <section
        id="next-client-cta"
        className="bg-light-surface-dim border-t border-warm-grey-border py-section-mobile lg:py-section"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin text-center flex flex-col items-center gap-gutter-lg">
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
