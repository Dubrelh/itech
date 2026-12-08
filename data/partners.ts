export interface TechnologyPartner {
  id: string;
  name: string;
  logo: string;
  category: "networking" | "security" | "tracking";
}

export const PARTNERS: TechnologyPartner[] = [
  { id: "dahua", name: "Dahua", logo: "/images/partners/partner-dahua.png", category: "security" },
  { id: "hikvision", name: "Hikvision", logo: "/images/partners/partner-hikvision.png", category: "security" },
  { id: "sinotrack", name: "SinoTrack", logo: "/images/partners/partener-sinoTrack.png", category: "tracking" },
  { id: "tp-link", name: "TP-Link", logo: "/images/partners/partner-TpLink.png", category: "networking" },
  { id: "tenda", name: "Tenda", logo: "/images/partners/partner-Tenda.png", category: "networking" },
];
