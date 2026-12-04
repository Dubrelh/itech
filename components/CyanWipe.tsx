"use client";

// Panneau de transition cyan plein ecran entre liste et etude de cas
interface CyanWipeProps {
  phase: "idle" | "in" | "out";
}

export function CyanWipe({ phase }: CyanWipeProps) {
  let translateClass = "translate-x-full";
  if (phase === "in") translateClass = "translate-x-0";
  if (phase === "out") translateClass = "-translate-x-full";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-sky-cyan pointer-events-none transition-transform duration-page-transition ease-page-transition ${translateClass}`}
    />
  );
}
