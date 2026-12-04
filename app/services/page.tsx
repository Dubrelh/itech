"use client";

// Page Services : style editorial (services_editorial.html) + motifs visuels animes au scroll + Stagger
import { useState } from "react";
import Image from "next/image";
import {
  DOMAIN_A_SERVICES,
  DOMAIN_B_SERVICES,
  DOMAIN_C_SERVICES,
  DOMAIN_D_SERVICES,
} from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { useLanguage } from "@/components/LanguageProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { ServiceModal } from "@/components/ServiceModal";
import { Icon } from "@/components/Icon";
import {
  ImageReveal,
  Parallax,
  Reveal,
  ScrollZoomMedia,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export default function ServicesPage() {
  const { lang, t } = useLanguage();

  const [modalState, setModalState] = useState<{
    open: boolean;
    domainLabel: string;
    serviceName: string;
  }>({
    open: false,
    domainLabel: "",
    serviceName: "",
  });

  const editorialSections = [
    {
      id: "domain-a",
      idxLabel: t.services.editorial.domainAIdx,
      title: t.services.editorial.domainATitle,
      sub: t.services.editorial.domainASub,
      items: DOMAIN_A_SERVICES,
      headingTag: "h1" as const,
      motif: "blueprint" as const,
    },
    {
      id: "domain-b",
      idxLabel: t.services.editorial.domainBIdx,
      title: t.services.editorial.domainBTitle,
      sub: t.services.editorial.domainBSub,
      items: DOMAIN_B_SERVICES,
      headingTag: "h2" as const,
      motif: "browser" as const,
    },
    {
      id: "domain-c",
      idxLabel: t.services.editorial.domainCIdx,
      title: t.services.editorial.domainCTitle,
      sub: t.services.editorial.domainCSub,
      items: DOMAIN_C_SERVICES,
      headingTag: "h2" as const,
      motif: "mosaic" as const,
    },
    {
      id: "domain-d",
      idxLabel: t.services.editorial.domainDIdx,
      title: t.services.editorial.domainDTitle,
      sub: t.services.editorial.domainDSub,
      items: DOMAIN_D_SERVICES,
      headingTag: "h2" as const,
      motif: "gallery" as const,
    },
  ];

  const subscribeLabel = lang === "fr" ? "Souscrire" : "Subscribe";

  return (
    <main id="services-top" className="flex-1 bg-light-surface overflow-x-clip">
      <CustomCursor variant="cyan" />

      <ServiceModal
        open={modalState.open}
        domainLabel={modalState.domainLabel}
        serviceName={modalState.serviceName}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
      />

      {editorialSections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className="py-section-mobile lg:py-section border-b border-warm-grey-border"
        >
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Colonne editoriale principale */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                <div>
                  <Reveal immediate={sec.headingTag === "h1"}>
                    <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                      {sec.idxLabel}
                    </span>
                  </Reveal>
                  {sec.headingTag === "h1" ? (
                    <TextReveal
                      as="h1"
                      mode="words"
                      text={sec.title}
                      immediate
                      className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md"
                    />
                  ) : (
                    <TextReveal
                      as="h2"
                      mode="words"
                      text={sec.title}
                      className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md"
                    />
                  )}
                  <Reveal immediate={sec.headingTag === "h1"} delay={0.08}>
                    <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                      {sec.sub}
                    </p>
                  </Reveal>
                </div>

                {/* Liste interactive en cascade */}
                <Stagger immediate={sec.headingTag === "h1"}>
                  <ul className="flex flex-col gap-2 pt-gutter-xs">
                    {sec.items.map((item) => (
                      <StaggerItem key={item.id}>
                        <li data-cursor="Subscribe">
                          <button
                            type="button"
                            onClick={() =>
                              setModalState({
                                open: true,
                                domainLabel: `${sec.idxLabel} — ${sec.title.toUpperCase()}`,
                                serviceName: item.title[lang],
                              })
                            }
                            className="service-item group w-full flex items-center justify-between gap-3 py-2 min-h-[44px] font-headline text-title-md text-light-on-surface hover:text-primary-40 text-left cursor-pointer active:scale-[0.99]"
                          >
                            <span className="inline-flex items-center gap-2">
                              <span>{item.title[lang]}</span>
                              <Icon
                                name="arrow_forward"
                                className="w-5 h-5 text-sky-cyan opacity-0 group-hover:opacity-100 transition-opacity"
                              />
                            </span>
                            <span className="font-mono text-label-sm uppercase text-warm-grey-muted group-hover:text-primary-40 shrink-0">
                              {subscribeLabel}
                            </span>
                          </button>
                        </li>
                      </StaggerItem>
                    ))}
                  </ul>
                </Stagger>
              </div>

              {/* Colonne droite aeree avec motif visuel + parallax & scroll-zoom */}
              <div className="hidden lg:flex lg:col-span-7 lg:justify-end pt-gutter-xl">
                <Parallax offset={18} className="w-full flex justify-end">
                  {sec.motif === "blueprint" && (
                    <SlideReveal direction="right" className="w-full max-w-md rounded-none border border-warm-grey-border bg-dark-surface blueprint-grid p-gutter-lg text-dark-on-surface">
                      <div className="flex items-center justify-between mb-gutter-sm">
                        <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
                          {t.services.topologyLabel}
                        </span>
                        <span className="w-2 h-2 bg-sky-cyan inline-block" aria-hidden="true" />
                      </div>
                      <svg viewBox="0 0 360 120" className="w-full h-auto" fill="none" aria-hidden="true">
                        <line x1="40" y1="60" x2="180" y2="25" stroke="#34C1FA" strokeWidth="1.5" />
                        <line x1="40" y1="60" x2="180" y2="95" stroke="#2C3135" strokeWidth="1.5" />
                        <line x1="180" y1="25" x2="320" y2="60" stroke="#34C1FA" strokeWidth="1.5" />
                        <line x1="180" y1="95" x2="320" y2="60" stroke="#34C1FA" strokeWidth="1.5" />
                        <rect x="30" y="50" width="20" height="20" fill="#0A0A0A" stroke="#34C1FA" strokeWidth="1.5" />
                        <rect x="170" y="15" width="20" height="20" fill="#34C1FA" />
                        <rect x="170" y="85" width="20" height="20" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="1.5" />
                        <rect x="310" y="50" width="20" height="20" fill="#0A0A0A" stroke="#34C1FA" strokeWidth="1.5" />
                      </svg>
                    </SlideReveal>
                  )}

                  {sec.motif === "browser" && (
                    <SlideReveal direction="right" className="w-full max-w-md rounded-none border border-warm-grey-border bg-light-surface-dim">
                      <div className="px-gutter-sm py-2 border-b border-warm-grey-border flex items-center justify-between bg-pure-white">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 bg-obsidian-black inline-block" />
                          <span className="w-2.5 h-2.5 bg-sky-cyan inline-block" />
                          <span className="w-2.5 h-2.5 bg-warm-grey-border inline-block" />
                        </div>
                        <span className="font-mono text-label-sm text-warm-grey-muted">
                          https://api.itech-services.cm/v2
                        </span>
                      </div>
                      <div className="p-gutter-md font-mono text-label-sm text-light-on-surface space-y-1.5">
                        <div>
                          <span className="text-primary-40">const</span> platform ={" "}
                          <span className="text-primary-40">await</span> itech.deploy({"{"}
                        </div>
                        <div className="pl-4">
                          stack: [<span className="text-primary-40">&apos;Next.js&apos;</span>,{" "}
                          <span className="text-primary-40">&apos;TypeScript&apos;</span>,{" "}
                          <span className="text-primary-40">&apos;SEO&apos;</span>],
                        </div>
                        <div className="pl-4">
                          uptimeTarget: <span className="text-primary-40">&apos;99.95%&apos;</span>
                        </div>
                        <div>{"});"}</div>
                      </div>
                    </SlideReveal>
                  )}

                  {sec.motif === "mosaic" && (
                    <ImageReveal className="w-full max-w-sm rounded-none bg-obsidian-black p-gutter-md border border-obsidian-black">
                      <div className="rounded-none overflow-hidden bg-pure-white p-gutter-sm flex flex-col gap-gutter-sm">
                        <div className="flex items-center justify-between pb-2 border-b border-warm-grey-border">
                          <span className="font-headline text-title-md text-obsidian-black">@itech.cm</span>
                          <span className="bg-sky-cyan text-obsidian-black px-2 py-0.5 font-mono text-label-sm uppercase">
                            {t.services.liveFeed}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-none overflow-hidden aspect-square bg-obsidian-black relative">
                            <ScrollZoomMedia className="w-full h-full">
                              <Image
                                src="/images/work_digital_campaign.jpg"
                                alt="Social campaign preview"
                                fill
                                sizes="200px"
                                placeholder="blur"
                                blurDataURL={BLUR_DATA_URL}
                                className="object-cover"
                              />
                            </ScrollZoomMedia>
                          </div>
                          <div className="rounded-none bg-sky-cyan p-gutter-sm flex flex-col justify-between aspect-square">
                            <span className="font-mono text-label-sm uppercase text-obsidian-black">
                              {t.services.reach}
                            </span>
                            <span className="font-display text-headline-md text-obsidian-black tabular-nums">
                              +210%
                            </span>
                          </div>
                        </div>
                      </div>
                    </ImageReveal>
                  )}

                  {sec.motif === "gallery" && (
                    <ImageReveal className="w-full max-w-md rounded-none border border-warm-grey-border bg-pure-white p-gutter-md">
                      <div className="rounded-none overflow-hidden aspect-[16/10] bg-light-surface-dim border border-warm-grey-border relative">
                        <ScrollZoomMedia className="w-full h-full">
                          <Image
                            src="/images/work_yaounde_identity.jpg"
                            alt="Brand guidelines gallery frame"
                            fill
                            sizes="400px"
                            placeholder="blur"
                            blurDataURL={BLUR_DATA_URL}
                            className="object-cover"
                          />
                        </ScrollZoomMedia>
                      </div>
                    </ImageReveal>
                  )}
                </Parallax>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
