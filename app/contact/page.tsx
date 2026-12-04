"use client";

// Page Contact : ecran divise anime, formulaire 0px <Magnetic>, vraie carte Google Maps Douala et horaires
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocationMap } from "@/components/LocationMap";
import {
  Magnetic,
  Reveal,
  SlideReveal,
  TextReveal,
} from "@/components/motion";

function ContactContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();

  const initialDomain = searchParams.get("domain");
  const [domain, setDomain] = useState(
    initialDomain && ["A", "B", "C", "D"].includes(initialDomain)
      ? initialDomain
      : "A"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="contact-top" className="flex-1 overflow-x-clip">
      {/* ECRAN DIVISE : COORDONNEES A GAUCHE / FORMULAIRE A DROITE */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Colonne gauche */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-xl">
              <div>
                <Reveal immediate>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-md">
                    {t.contact.eyebrow}
                  </span>
                </Reveal>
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
                    {t.contact.doualaLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {t.contact.doualaStreet}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {t.contact.doualaCity}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-label-sm uppercase text-primary-40 block mb-1">
                    {t.contact.yaoundeLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {t.contact.yaoundeStreet}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {t.contact.yaoundeCity}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                    {t.contact.phoneLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface tabular-nums">
                    +237 6 99 00 42 10
                  </p>
                </div>
                <div>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                    {t.contact.emailLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    bonjour@itech-services.cm
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Colonne droite : formulaire minimal 0px */}
            <SlideReveal direction="right" delay={0.12} className="lg:col-span-6 lg:pl-gutter-lg">
              {!submitted ? (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="border border-warm-grey-border bg-light-surface-dim p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg"
                >
                  <label className="flex flex-col gap-2 w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {t.contact.formName}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jean-Paul Mbarga"
                      className="min-h-[44px] rounded-none w-full bg-pure-white border border-warm-grey-border px-gutter-sm py-3 font-body text-body-md text-light-on-surface placeholder:text-warm-grey-muted focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none transition-colors duration-hover-sweep"
                    />
                  </label>

                  <label className="flex flex-col gap-2 w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {t.contact.formEmail}
                    </span>
                    <div className="relative flex items-center">
                      <Icon
                        name="mail"
                        className="w-5 h-5 absolute left-3 text-warm-grey-muted"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contact@company.cm"
                        inputMode="email"
                        className="min-h-[44px] rounded-none w-full bg-pure-white border border-warm-grey-border pl-11 pr-gutter-sm py-3 font-body text-body-md text-light-on-surface placeholder:text-warm-grey-muted focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none transition-colors duration-hover-sweep"
                      />
                    </div>
                  </label>

                  <label className="flex flex-col gap-2 w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {t.contact.formDomain}
                    </span>
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="min-h-[44px] rounded-none w-full bg-pure-white border border-warm-grey-border px-gutter-sm py-3 font-body text-body-md text-light-on-surface focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none transition-colors duration-hover-sweep"
                    >
                      {t.contact.domainOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {t.contact.formScope}
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      placeholder={t.contact.formScopePlaceholder}
                      className="rounded-none w-full bg-pure-white border border-warm-grey-border px-gutter-sm py-3 font-body text-body-md text-light-on-surface placeholder:text-warm-grey-muted focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none transition-colors duration-hover-sweep"
                    />
                  </label>

                  <div className="pt-gutter-xs flex items-center justify-between gap-gutter-md">
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
                      {t.contact.supportBadge}
                    </span>
                    <Magnetic>
                      <button
                        type="submit"
                        className="btn-cyan-sweep min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black cursor-pointer"
                      >
                        {t.contact.submitBtn}
                      </button>
                    </Magnetic>
                  </div>
                </form>
              ) : (
                <div className="border border-sky-cyan bg-primary-95 p-gutter-xl flex flex-col gap-gutter-md">
                  <span className="font-mono text-label-sm uppercase text-primary-40 block">
                    {t.contact.successTag}
                  </span>
                  <p className="font-body text-body-lg text-light-on-surface">
                    {t.contact.successMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setScope("");
                    }}
                    className="self-start min-h-[44px] rounded-none border border-obsidian-black px-gutter-sm py-2 font-label text-label-lg text-obsidian-black hover:bg-obsidian-black hover:text-pure-white transition-colors cursor-pointer"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              )}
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
                headerLabel="4.0453° N, 9.7041° E · IMMEUBLE CAMCCUL, RUE PAU — AKWA, DOUALA"
                badgeLabel="PIN"
                minHeightClass="min-h-[320px]"
              />
            </div>

            <Reveal delay={0.12} className="lg:col-span-4 flex flex-col justify-between gap-gutter-lg bg-pure-white border border-warm-grey-border p-gutter-xl">
              <div>
                <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                  {t.contact.hoursLabel}
                </span>
                <div className="flex flex-col gap-2 border-b border-warm-grey-border pb-gutter-md mb-gutter-md">
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-light-on-surface">{t.contact.monFri}</span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      08:00 – 18:00 WAT
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-light-on-surface">{t.contact.saturday}</span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      09:00 – 13:00 WAT
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-light-on-surface">{t.contact.slaLabel}</span>
                    <span className="text-primary-40 font-mono text-label-sm uppercase">
                      24 / 7
                    </span>
                  </div>
                </div>

                <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                  {t.contact.socialLabel}
                </span>
                <ul className="flex flex-col gap-2">
                  {["LinkedIn", "Instagram", "X / Twitter", "GitHub"].map((net) => (
                    <li key={net}>
                      <a
                        href="#contact-top"
                        className="link-underline-cyan inline-flex items-center justify-between w-full min-h-[44px] font-label text-label-lg text-light-on-surface hover:text-primary-40 transition-colors"
                      >
                        <span>{net}</span>
                        <Icon name="north_east" className="w-5 h-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-light-surface" />}>
      <ContactContent />
    </Suspense>
  );
}
