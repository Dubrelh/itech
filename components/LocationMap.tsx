"use client";

// Carte interactive Google Maps centree sur i-tech (Rue Pau, Akwa, Douala)
import { Icon } from "./Icon";
import { ImageReveal } from "./motion";

interface LocationMapProps {
  headerLabel: string;
  badgeLabel: string;
  minHeightClass?: string;
}

const DOUALA_LAT = "4.0453072";
const DOUALA_LNG = "9.7041340";
const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${DOUALA_LAT},${DOUALA_LNG}!6i16`;
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${DOUALA_LAT},${DOUALA_LNG}`;

export function LocationMap({
  headerLabel,
  badgeLabel,
  minHeightClass = "min-h-[320px]",
}: LocationMapProps) {
  return (
    <ImageReveal className="rounded-none overflow-hidden border border-warm-grey-border bg-pure-white flex flex-col h-full">
      <div className="px-gutter-md py-gutter-sm border-b border-warm-grey-border flex items-center justify-between gap-2 bg-pure-white">
        <span className="font-mono text-label-sm uppercase text-light-on-surface truncate">
          {headerLabel}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="link-underline-cyan inline-flex items-center gap-1 font-mono text-label-sm uppercase text-primary-40 hover:text-obsidian-black transition-colors"
          >
            <span>Google Maps</span>
            <Icon name="north_east" className="w-3.5 h-3.5" />
          </a>
          <span className="bg-sky-cyan text-obsidian-black px-2 py-0.5 font-mono text-label-sm uppercase">
            {badgeLabel}
          </span>
        </div>
      </div>

      <div className={`relative flex-1 ${minHeightClass} bg-light-surface-dim`}>
        <iframe
          title="i-tech services SARL — Akwa, Douala"
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full h-full min-h-[300px] border-0 block"
        />
      </div>
    </ImageReveal>
  );
}
