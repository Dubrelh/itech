// Icones SVG minimalistes alignees sur les symboles de la maquette
import React from "react";

interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className = "w-5 h-5" }: IconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: `inline-block shrink-0 ${className}`,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "light_mode":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      );
    case "dark_mode":
      return (
        <svg {...common}>
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        </svg>
      );
    case "arrow_forward":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case "arrow_back":
      return (
        <svg {...common}>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
    case "north_east":
      return (
        <svg {...common}>
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      );
    case "north":
      return (
        <svg {...common}>
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      );
    case "south":
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      );
    case "expand_more":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "call":
      return (
        <svg {...common}>
          <path d="M7.5 3.5h-3A1.5 1.5 0 0 0 3 5c0 8.84 7.16 16 16 16a1.5 1.5 0 0 0 1.5-1.5v-3l-4.5-2-2 2.5a13.6 13.6 0 0 1-7-7L9.5 8z" />
        </svg>
      );
    case "devices":
      return (
        <svg {...common}>
          <rect x="2" y="4" width="14" height="10" />
          <path d="M6 18h6" />
          <rect x="16" y="8" width="6" height="12" />
        </svg>
      );
    case "videocam":
      return (
        <svg {...common}>
          <rect x="2" y="6" width="14" height="12" />
          <path d="m16 10 6-3v10l-6-3z" />
        </svg>
      );
    case "fingerprint":
      return (
        <svg {...common}>
          <path d="M12 11a2 2 0 0 1 2 2v4" />
          <path d="M8 15v-2a4 4 0 0 1 8 0v4" />
          <path d="M5 13a7 7 0 0 1 14 0" />
          <path d="M12 3a9 9 0 0 1 9 9" />
          <path d="M3 12a9 9 0 0 1 5-8" />
        </svg>
      );
    case "hub":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M6.5 6.5 10 10M17.5 6.5 14 10M6.5 17.5 10 14M17.5 17.5 14 14" />
        </svg>
      );
    case "cable":
      return (
        <svg {...common}>
          <path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1" />
          <path d="M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9" />
          <path d="M21 21v-2h-4" />
          <path d="M3 5h4V3" />
          <path d="M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3" />
        </svg>
      );
    case "location_on":
      return (
        <svg {...common}>
          <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "settings_ethernet":
      return (
        <svg {...common}>
          <path d="M4 12h16" />
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...common}>
          <path d="M2 8.8a15 15 0 0 1 20 0" />
          <path d="M5.5 12.5a10 10 0 0 1 13 0" />
          <path d="M9 16.2a5 5 0 0 1 6 0" />
          <circle cx="12" cy="19.5" r="1" fill="currentColor" />
        </svg>
      );
    case "shopping_bag":
      return (
        <svg {...common}>
          <path d="M5 8h14l-1 12H6L5 8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="m8 7-5 5 5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m14 4-4 16" />
        </svg>
      );
    case "architecture":
      return (
        <svg {...common}>
          <path d="M12 3v3" />
          <circle cx="12" cy="8" r="2" />
          <path d="m10.5 9.5-5.5 11" />
          <path d="m13.5 9.5 5.5 11" />
          <path d="M7 15h10" />
        </svg>
      );
    case "build":
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "travel_explore":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M4 11h14" />
          <path d="M11 4a11 11 0 0 1 0 14" />
          <path d="m16.5 16.5 4 4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" />
        </svg>
      );
  }
}
