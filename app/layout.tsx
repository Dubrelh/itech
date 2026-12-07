// Layout racine Next.js avec polices Google, theme Tailwind, MotionRoot et SmoothScroll Lenis
import type { Metadata } from "next";
import {
  Wix_Madefor_Display,
  Instrument_Sans,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionRoot, SmoothScrollProvider } from "@/components/motion";

const wixDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-wix-madefor-display",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "ITECH SERVICES SARL | Solutions informatiques au Cameroun",
  description:
    "ITECH SERVICES SARL accompagne entreprises et particuliers au Cameroun : équipements informatiques, installation, maintenance, réseaux, Internet et sécurité.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`scroll-smooth ${wixDisplay.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-sky-cyan selection:text-obsidian-black overflow-x-clip">
        <MotionRoot>
          <SmoothScrollProvider>
            <ThemeProvider>
              <LanguageProvider>
                <div className="min-h-dvh flex flex-col">
                  <SiteHeader />
                  <div className="flex-1 flex flex-col">{children}</div>
                  <SiteFooter />
                </div>
              </LanguageProvider>
            </ThemeProvider>
          </SmoothScrollProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
