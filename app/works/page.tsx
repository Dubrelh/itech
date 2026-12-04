"use client";

// Page Works : cartes d images en 1 colonne sur mobile et 2 colonnes sur desktop (style works_gallery.html) + animations scroll
import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { PROJECTS, type DomainKey, type ProjectItem } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { useLanguage } from "@/components/LanguageProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { CyanWipe } from "@/components/CyanWipe";
import { Icon } from "@/components/Icon";
import {
  ImageReveal,
  MOTION_EASE,
  Parallax,
  Reveal,
  ScrollDrift,
  ScrollZoomMedia,
  Stagger,
  StaggerItem,
  TextReveal,
  useMediaQuery,
} from "@/components/motion";

function WorksGalleryContent() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const paramId = searchParams.get("project");
  const [filter, setFilter] = useState<"all" | DomainKey>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(
    paramId && PROJECTS.some((p) => p.id === paramId) ? paramId : null
  );
  const [wipePhase, setWipePhase] = useState<"idle" | "in" | "out">("idle");

  // Apercu flottant fluide lerp suivant le curseur sur desktop uniquement
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const rawPreviewX = useMotionValue(-400);
  const rawPreviewY = useMotionValue(-400);
  const previewX = useSpring(rawPreviewX, { stiffness: 220, damping: 28, mass: 0.5 });
  const previewY = useSpring(rawPreviewY, { stiffness: 220, damping: 28, mass: 0.5 });

  const activeFilterOption =
    t.works.galleryOptions.find((o) => o.key === filter) ||
    t.works.galleryOptions[0];

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domainKey === filter);

  const currentIdx = PROJECTS.findIndex((p) => p.id === selectedId);
  const activeProject: ProjectItem | null =
    currentIdx >= 0 ? PROJECTS[currentIdx] : null;
  const nextProject: ProjectItem =
    PROJECTS[(Math.max(currentIdx, 0) + 1) % PROJECTS.length];

  const runWipe = (cb: () => void) => {
    setHoveredProject(null);
    setWipePhase("in");
    setTimeout(() => {
      cb();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setWipePhase("out");
      setTimeout(() => {
        setWipePhase("idle");
      }, 650);
    }, 320);
  };

  return (
    <main className="flex-1 bg-dark-surface text-dark-on-surface overflow-x-clip">
      <CustomCursor variant="dark" />
      <CyanWipe phase={wipePhase} />

      {/* Apercu flottant fluide lerp sur desktop uniquement */}
      {finePointer && !prefersReduced && !activeProject && (
        <motion.div
          aria-hidden="true"
          style={{
            x: previewX,
            y: previewY,
            translateX: "18%",
            translateY: "-55%",
          }}
          animate={{
            opacity: hoveredProject ? 1 : 0,
            scale: hoveredProject ? 1 : 0.92,
          }}
          transition={{ duration: 0.24, ease: MOTION_EASE }}
          className="hidden lg:block fixed top-0 left-0 w-[300px] h-[190px] pointer-events-none z-40 rounded-media overflow-hidden border border-sky-cyan bg-dark-surface-container"
        >
          {hoveredProject && (
            <Image
              src={hoveredProject.image}
              alt={hoveredProject.imageAlt}
              fill
              sizes="300px"
              className="object-cover"
            />
          )}
        </motion.div>
      )}

      {!activeProject ? (
        /* VUE 1 : GALERIE SOMBRE EN CARTES D IMAGES (1 COLONNE MOBILE, 2 COLONNES DESKTOP) */
        <div id="works-gallery-view" className="relative py-gutter-xl lg:py-section">
          {/* En-tete avec filtre deroulant */}
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin mb-gutter-xl">
            <Reveal immediate>
              <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant block mb-1">
                {t.works.filterPrefix}
              </span>
            </Reveal>

            <div className="relative inline-block">
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="listbox"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-gutter-sm min-h-[44px] font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface hover:text-sky-cyan transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan cursor-pointer"
              >
                <TextReveal
                  key={activeFilterOption.label}
                  as="span"
                  text={activeFilterOption.label}
                  immediate
                />
                <Icon name="expand_more" className="w-8 h-8 text-sky-cyan" />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    role="listbox"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: MOTION_EASE }}
                    className="absolute left-0 mt-2 w-72 bg-dark-surface-container border border-dark-outline z-30 flex flex-col divide-y divide-dark-outline"
                  >
                    {t.works.galleryOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        role="option"
                        aria-selected={filter === opt.key}
                        onClick={() => {
                          setFilter(opt.key);
                          setMenuOpen(false);
                        }}
                        className={`min-h-[44px] px-gutter-md py-3 text-left font-label text-label-lg hover:bg-dark-surface transition-colors cursor-pointer ${
                          filter === opt.key
                            ? "text-sky-cyan"
                            : "text-dark-on-surface hover:text-sky-cyan"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Fleches de defilement laterales sur grand ecran */}
          <div className="hidden xl:flex flex-col justify-center fixed left-6 top-1/2 -translate-y-1/2 z-20">
            <a
              href="#works-gallery-view"
              aria-label="Top of gallery"
              className="text-dark-on-surface-variant hover:text-sky-cyan transition-colors p-2"
            >
              <Icon name="north" className="w-6 h-6" />
            </a>
          </div>
          <div className="hidden xl:flex flex-col justify-center fixed right-6 top-1/2 -translate-y-1/2 z-20">
            <a
              href="#gallery-bottom"
              aria-label="Bottom of gallery"
              className="text-dark-on-surface-variant hover:text-sky-cyan transition-colors p-2"
            >
              <Icon name="south" className="w-6 h-6" />
            </a>
          </div>

          {/* Grille unifiee : 1 colonne de cartes d images sur mobile, 2 colonnes sur desktop */}
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
            <Stagger
              key={filter}
              immediate
              className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-xl md:gap-y-section-mobile"
            >
              {filteredProjects.map((project, idx) => {
                return (
                  <StaggerItem key={project.id}>
                    <Parallax offset={idx % 2 === 0 ? 12 : 22}>
                      <button
                        type="button"
                        data-cursor="View"
                        onClick={() => runWipe(() => setSelectedId(project.id))}
                        onMouseMove={(e) => {
                          rawPreviewX.set(e.clientX);
                          rawPreviewY.set(e.clientY);
                          if (hoveredProject?.id !== project.id) {
                            setHoveredProject(project);
                          }
                        }}
                        onMouseLeave={() => setHoveredProject(null)}
                        className="gallery-card card-interactive group w-full text-center flex flex-col items-center gap-gutter-md cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
                      >
                        <ImageReveal
                          delay={idx < 2 ? idx * 0.08 : 0}
                          className="w-full aspect-[16/10] rounded-none overflow-hidden border border-dark-outline group-hover:border-sky-cyan bg-dark-surface-container relative transition-colors"
                        >
                          <ScrollZoomMedia className="w-full h-full">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 45vw"
                              placeholder="blur"
                              blurDataURL={BLUR_DATA_URL}
                              className="gallery-card-img object-cover"
                            />
                          </ScrollZoomMedia>
                        </ImageReveal>

                        <div className="flex flex-col items-center gap-1">
                          <span className="font-mono text-label-lg uppercase tracking-wider text-dark-on-surface group-hover:text-sky-cyan transition-colors">
                            {project.title}
                          </span>
                          <span className="font-body text-body-md text-dark-on-surface-variant">
                            {project.client[lang].replace(/^CLIENT\s*:\s*/i, "")} ·{" "}
                            {project.domainLabel[lang]}
                          </span>
                        </div>
                      </button>
                    </Parallax>
                  </StaggerItem>
                );
              })}
            </Stagger>
            <div id="gallery-bottom" />
          </div>
        </div>
      ) : (
        /* VUE 2 : ETUDE DE CAS DETAILLEE */
        <article id="case-study-view" className="bg-light-surface text-light-on-surface">
          <div className="bg-light-surface border-b border-warm-grey-border">
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-gutter-sm flex items-center justify-between">
              <button
                type="button"
                onClick={() => runWipe(() => setSelectedId(null))}
                className="inline-flex items-center gap-gutter-xs min-h-[44px] font-label text-label-lg text-light-on-surface hover:text-primary-40 transition-colors cursor-pointer"
              >
                <Icon name="arrow_back" className="w-5 h-5" />
                <span>{t.works.backToGallery}</span>
              </button>
              <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
                {activeProject.domainLabel[lang]}
              </span>
            </div>
          </div>

          <ImageReveal
            immediate
            className="w-full aspect-[21/9] bg-obsidian-black overflow-hidden border-b border-warm-grey-border relative"
          >
            <ScrollZoomMedia className="w-full h-full">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
                priority
              />
            </ScrollZoomMedia>
          </ImageReveal>

          <section className="bg-light-surface py-section-mobile lg:py-gutter-xl border-b border-warm-grey-border">
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                <div className="lg:col-span-8">
                  <Reveal immediate>
                    <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                      {activeProject.client[lang]}
                    </span>
                  </Reveal>
                  <TextReveal
                    as="h1"
                    mode="words"
                    text={activeProject.title}
                    immediate
                    className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
                  />
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href={`/contact?domain=${
                      activeProject.domainKey === "infrastructure"
                        ? "A"
                        : activeProject.domainKey === "software"
                        ? "B"
                        : activeProject.domainKey === "digital"
                        ? "C"
                        : "D"
                    }`}
                    className="btn-cyan-sweep min-h-[44px] rounded-none bg-obsidian-black text-pure-white px-gutter-lg py-gutter-sm font-label text-label-lg inline-flex items-center gap-gutter-xs hover:text-obsidian-black active:scale-[0.97] transition-colors duration-hover-sweep"
                  >
                    <span>{t.works.visitProject}</span>
                    <Icon name="north_east" className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border">
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
              <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl mb-gutter-xl pb-gutter-xl border-b border-warm-grey-border">
                <StaggerItem>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-sm">
                    {t.works.challengeLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {activeProject.challenge[lang]}
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-sm">
                    {t.works.solutionLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {activeProject.solution[lang]}
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-sm">
                    {t.works.resultLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {activeProject.result[lang]}
                  </p>
                </StaggerItem>
              </Stagger>

              <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted shrink-0">
                  {t.works.skillsLabel}
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {activeProject.tools[lang].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-none border border-warm-grey-border bg-pure-white px-gutter-sm py-1.5 font-mono text-label-sm uppercase text-light-on-surface"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Galerie du projet avec revelation clip-path + scroll-zoom */}
          <section className="bg-light-surface-dim py-section-mobile lg:py-section border-b border-warm-grey-border">
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
              <ImageReveal className="rounded-none overflow-hidden aspect-[16/9] border border-warm-grey-border bg-obsidian-black relative">
                <ScrollZoomMedia className="w-full h-full">
                  <Image
                    src={activeProject.gallery[0]}
                    alt={`${activeProject.title} — vue 1`}
                    fill
                    sizes="100vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover"
                  />
                </ScrollZoomMedia>
              </ImageReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <ImageReveal className="rounded-media overflow-hidden aspect-[16/10] border border-warm-grey-border bg-obsidian-black relative">
                  <ScrollZoomMedia className="w-full h-full">
                    <Image
                      src={activeProject.gallery[1]}
                      alt={`${activeProject.title} — vue 2`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover"
                    />
                  </ScrollZoomMedia>
                </ImageReveal>
                <ImageReveal delay={0.1} className="rounded-media overflow-hidden aspect-[16/10] border border-warm-grey-border bg-obsidian-black relative">
                  <ScrollZoomMedia className="w-full h-full">
                    <Image
                      src={activeProject.gallery[2]}
                      alt={`${activeProject.title} — vue 3`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover"
                    />
                  </ScrollZoomMedia>
                </ImageReveal>
              </div>
            </div>
          </section>

          {/* Bandeau geant Projet Suivant */}
          <section className="bg-dark-surface text-dark-on-surface py-section-mobile lg:py-section border-b border-dark-outline">
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
              <ScrollDrift distance={16}>
                <span className="font-mono text-label-sm uppercase text-sky-cyan block mb-gutter-sm">
                  {t.works.nextProject}
                </span>
                <button
                  type="button"
                  onClick={() => runWipe(() => setSelectedId(nextProject.id))}
                  className="group w-full text-left flex items-center justify-between gap-gutter-lg cursor-pointer"
                >
                  <span className="font-display text-display-lg-mobile lg:text-display-xl text-dark-on-surface group-hover:text-sky-cyan transition-colors duration-hover-sweep">
                    {nextProject.title}
                  </span>
                  <Icon
                    name="arrow_forward"
                    className="w-10 h-10 lg:w-12 lg:h-12 text-sky-cyan shrink-0 group-hover:translate-x-3 transition-transform duration-hover-sweep"
                  />
                </button>
              </ScrollDrift>
            </div>
          </section>
        </article>
      )}
    </main>
  );
}

export default function WorksPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-dark-surface" />}>
      <WorksGalleryContent />
    </Suspense>
  );
}
