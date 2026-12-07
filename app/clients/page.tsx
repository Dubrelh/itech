"use client";

// Page clients : logos des clients et accès à la page Contact
import Image from "next/image";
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

export default function ClientsPage() {
  const { lang, t } = useLanguage();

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
          {CLIENTS.map((client, idx) => {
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
                    <div className="relative aspect-[16/9] w-full border border-warm-grey-border bg-pure-white">
                      <Image
                        src={client.logo}
                        alt={client.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                        className="object-contain p-gutter-md"
                      />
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
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {client.description[lang]}
                  </p>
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
