"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS, type DomainKey } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { LocalizedLink } from "@/components/LocalizedLink";
import { useLanguage } from "@/components/LanguageProvider";
import { ImageReveal, Reveal, Stagger, StaggerItem, TextReveal } from "@/components/motion";

type WorksFilter = "all" | DomainKey;

export default function WorksClient() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<WorksFilter>("all");
  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.domainKey === filter);
  const availableTabs = t.works.tabs.filter(
    (option) =>
      option.key === "all" ||
      PROJECTS.some((project) => project.domainKey === option.key),
  );

  return (
    <main className="flex-1 bg-dark-surface text-dark-on-surface">
      <section className="border-b border-dark-outline pb-gutter-md pt-gutter-xl lg:pb-gutter-lg lg:pt-gutter-xl">
        <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
          <TextReveal
            as="h1"
            mode="words"
            text={t.works.title}
            immediate
            className="font-display text-display-lg-mobile lg:text-display-lg"
          />
          <Reveal immediate delay={0.12}>
            <p className="mt-gutter-md max-w-2xl text-body-lg text-dark-on-surface-variant">
              {t.works.sub}
            </p>
          </Reveal>

          <div className="mt-gutter-xl flex flex-wrap gap-gutter-xs" role="group" aria-label={t.works.filterPrefix}>
            {availableTabs.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={filter === option.key}
                onClick={() => setFilter(option.key)}
                className={`min-h-[44px] border px-gutter-sm font-label text-label-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan ${
                  filter === option.key
                    ? "border-sky-cyan bg-sky-cyan text-obsidian-black"
                    : "border-dark-outline text-dark-on-surface hover:border-sky-cyan"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto min-h-[30vh] max-w-[1440px] px-page-margin-mobile pb-section-mobile pt-gutter-lg lg:px-page-margin lg:pb-section lg:pt-gutter-xl">
        {filteredProjects.length === 0 ? (
          <p className="border-t border-dark-outline pt-gutter-md text-body-md text-dark-on-surface-variant">
            {t.works.empty}
          </p>
        ) : (
          <Stagger key={filter} className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2">
            {filteredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <LocalizedLink
                  href={`/works/${project.id}`}
                  data-cursor={lang === "fr" ? "Voir" : "View"}
                  className="group flex h-full flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
                >
                  {project.image && (
                    <ImageReveal className="relative aspect-[2/1] w-full overflow-hidden border border-dark-outline bg-dark-surface-container group-hover:border-sky-cyan">
                      <Image
                        src={project.image}
                        alt={project.imageAlt[lang]}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </ImageReveal>
                  )}
                  <div>
                    <h2 className="font-headline text-title-lg group-hover:text-sky-cyan">
                      {project.title[lang]}
                    </h2>
                    <p className="mt-gutter-sm text-body-md text-dark-on-surface-variant">
                      {project.client[lang]} · {project.domainLabel[lang]}
                      {project.year?.[lang] && ` · ${project.year[lang]}`}
                    </p>
                  </div>
                </LocalizedLink>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </section>
    </main>
  );
}
