"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Icon } from "@/components/Icon";
import { LocalizedLink } from "@/components/LocalizedLink";
import { useLanguage } from "@/components/LanguageProvider";
import { getProjectBySlug } from "@/data/projects";

export interface WhyChooseReason {
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  proof?: { label: { en: string; fr: string }; href: string };
  icon?: string;
}

interface WhyChooseProps {
  reasons?: WhyChooseReason[];
  eyebrow?: { en: string; fr: string };
  title?: { en: string; fr: string };
  projectProofOnly?: boolean;
  showPhilosophy?: boolean;
}

const homeReasons: WhyChooseReason[] = [
  {
    title: { en: "Understanding first", fr: "Comprendre d'abord" },
    description: {
      en: "We analyse your real needs before proposing anything, so you only pay for what makes sense.",
      fr: "Nous analysons vos besoins réels avant de proposer quoi que ce soit, pour que vous ne payiez que ce qui a du sens.",
    },
    proof: {
      label: {
        en: "IT needs assessment",
        fr: "Évaluation des besoins informatiques",
      },
      href: "/services/it-infrastructure/it-needs-assessment",
    },
    icon: "fact_check",
  },
  {
    title: { en: "Qualified installations", fr: "Installations qualifiées" },
    description: {
      en: "The work is carried out by qualified technicians according to professional standards.",
      fr: "Les travaux sont réalisés par des techniciens qualifiés selon les standards professionnels.",
    },
    proof: {
      label: { en: "48 cameras - The Yard", fr: "48 caméras - The Yard" },
      href: "/works/the-yard-cctv-installation",
    },
    icon: "videocam",
  },
  {
    title: { en: "Responsive support", fr: "Support réactif" },
    description: {
      en: "Technical support is available to help resolve incidents efficiently.",
      fr: "Un support technique est disponible pour aider à résoudre efficacement les incidents.",
    },
    proof: {
      label: {
        en: "Network maintenance - 5 structures ICE / ARKAYS",
        fr: "Maintenance réseau - 5 structures ICE / ARKAYS",
      },
      href: "/works/ice-arkay-network-maintenance",
    },
    icon: "build",
  },
  {
    title: {
      en: "Selected equipment, tailored solutions",
      fr: "Équipements et solutions sur mesure",
    },
    description: {
      en: "Equipment is selected for its intended use, and services are adapted to each customer's needs and budget.",
      fr: "Les équipements sont sélectionnés selon l’usage prévu, et les services adaptés aux besoins et au budget de chaque client.",
    },
    proof: {
      label: {
        en: "13 + 16 cameras - Naya Food",
        fr: "13 + 16 caméras - Naya Food",
      },
      href: "/works/naya-food-cctv-expansion",
    },
    icon: "devices",
  },
];

export function WhyChoose({
  reasons,
  eyebrow,
  title,
  projectProofOnly = true,
  showPhilosophy = true,
}: WhyChooseProps) {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 30%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const items = reasons ?? homeReasons;

  function visibleProof(reason: WhyChooseReason) {
    if (!reason.proof) return null;
    if (!projectProofOnly) return reason.proof;
    if (!reason.proof.href.includes("/works/")) return reason.proof;
    const projectSlug = reason.proof.href.split("/").filter(Boolean).pop();
    return projectSlug && getProjectBySlug(projectSlug) ? reason.proof : null;
  }

  return (
    <section
      ref={sectionRef}
      className="border-b border-warm-grey-border bg-dark-surface py-section-mobile text-dark-on-surface lg:py-section"
    >
      <div className="mx-auto grid max-w-[1440px] gap-gutter-xl px-page-margin-mobile lg:grid-cols-12 lg:px-page-margin">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="font-mono text-label-sm uppercase text-sky-cyan">
              {eyebrow?.[lang] ?? (lang === "fr" ? "03 - Pourquoi i-tech" : "03 - Why i-tech")}
            </p>
            <h2 className="mt-gutter-sm font-display text-headline-lg-mobile lg:text-headline-lg">
              {title?.[lang] ?? (lang === "fr" ? "Pourquoi choisir i-tech." : "Why choose i-tech.")}
            </h2>
            <div className="mt-gutter-xl border border-dark-outline bg-obsidian-black p-gutter-lg">
              <span className="block h-[2px] w-16 bg-sky-cyan" aria-hidden="true" />
              {showPhilosophy && (
                <p className="mt-gutter-md hidden font-display text-headline-md-mobile text-pure-white lg:block lg:text-headline-md">
                  {lang === "fr" ? "Comprendre avant de construire." : "Understand before building."}
                </p>
              )}
              <LocalizedLink
                href="/contact"
                className={`${showPhilosophy ? "mt-gutter-lg" : "mt-gutter-md"} inline-flex min-h-[44px] items-center bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black`}
              >
                {lang === "fr" ? "Démarrer un projet" : "Start a project"}
              </LocalizedLink>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div
            className="absolute bottom-0 left-0 top-0 hidden w-px bg-dark-outline lg:block"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-top bg-sky-cyan"
              style={{ scaleY: progress }}
            />
          </div>
          <div className="divide-y divide-dark-outline border-y border-dark-outline lg:ml-gutter-md">
            {items.map((reason, index) => {
              const proof = visibleProof(reason);
              return (
                <motion.article
                  key={reason.title.en}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="why-row relative py-gutter-lg lg:py-gutter-xl"
                >
                  <span
                    className="why-number absolute right-gutter-sm top-gutter-md -z-0 font-display text-[64px] leading-none lg:text-[96px]"
                    style={{ WebkitTextStroke: "1px #34C1FA", color: "transparent" }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative z-10 pr-[72px] lg:pr-[116px]">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="flex h-11 w-11 items-center justify-center border border-sky-cyan/60">
                        <Icon name={reason.icon ?? "build"} className="h-5 w-5 text-sky-cyan" />
                      </span>
                      <h3 className="font-headline text-title-lg">{reason.title[lang]}</h3>
                    </div>
                    <p className="mt-gutter-sm max-w-2xl text-body-md text-dark-on-surface-variant">
                      {reason.description[lang]}
                    </p>
                    {proof && (
                      <LocalizedLink
                        href={proof.href}
                        className="mt-gutter-sm inline-flex min-h-[44px] items-center border border-sky-cyan/70 px-gutter-sm font-label text-label-md text-sky-cyan"
                      >
                        {proof.label[lang]}
                      </LocalizedLink>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
