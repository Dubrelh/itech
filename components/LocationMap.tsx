"use client";

// Carte interactive Google Maps centree sur i-tech (Rue Pau, Akwa, Douala)
import { ImageReveal } from "./motion";

interface LocationMapProps {
  minHeightClass?: string;
}

const DOUALA_LAT = "4.04256";
const DOUALA_LNG = "9.70394";
const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${DOUALA_LAT},${DOUALA_LNG}!6i16`;

export function LocationMap({
  minHeightClass = "min-h-[320px]",
}: LocationMapProps) {
  return (
    <ImageReveal className="rounded-none overflow-hidden border border-warm-grey-border bg-pure-white flex flex-col h-full">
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
