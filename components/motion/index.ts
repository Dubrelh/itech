/*
 * SYSTEME DE MOUVEMENT I-TECH (/components/motion)
 * ------------------------------------------------------------------
 * Tokens partages :
 * - MOTION_DURATIONS : fast (0.3s), base (0.6s), slow (1.0s)
 * - MOTION_EASE : [0.22, 1, 0.36, 1]
 * - MOTION_VIEWPORT : { once: true, amount: 0.2 }
 *
 * Composants disponibles :
 * - <MotionRoot> : enveloppe racine configurant reducedMotion="user"
 * - <SmoothScrollProvider> : defilement fluide Lenis + barre de progression 2px
 * - <Reveal> : fondu + translation verticale 24px
 * - <TextReveal> : apparition par masque ligne ou mot
 * - <ImageReveal> : voile clip-path + dezoom leger (1.1 -> 1)
 * - <Stagger> / <StaggerItem> : cascade des enfants
 * - <Magnetic> : attraction legere au survol (desktop souris fine uniquement)
 * - <Parallax> : decalage leger au scroll (desktop uniquement)
 *
 * Regle perf : uniquement transform, opacity et clip-path.
 */

export * from "./tokens";
export * from "./primitives";
export * from "./SmoothScroll";
export * from "./PageTransition";
