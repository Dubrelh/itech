import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sora,
  Instrument_Sans,
  Source_Code_Pro,
} from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BackToTop } from "@/components/BackToTop";
import {
  MotionRoot,
  PageTransition,
  SmoothScrollProvider,
} from "@/components/motion";
import {
  BRAND_NAME,
  COMPANY_CONTACT,
  COMPANY_NAME,
} from "@/data/company";
import { isLang, SUPPORTED_LOCALES } from "@/data/types";
import { SITE_URL } from "@/lib/metadata";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} | Solutions informatiques au Cameroun`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "i-tech accompagne les entreprises et les particuliers au Cameroun avec des solutions informatiques et numériques adaptées à leurs besoins et à leur budget.",
  icons: {
    icon: "/icon.svg",
  },
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const businessStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    alternateName: BRAND_NAME,
    url: SITE_URL,
    email: COMPANY_CONTACT.email,
    telephone: COMPANY_CONTACT.phone,
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_NAME,
    url: SITE_URL,
    email: COMPANY_CONTACT.email,
    telephone: COMPANY_CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONTACT.address,
      addressLocality: "Douala",
      addressCountry: "CM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 4.04256,
      longitude: 9.70394,
    },
  },
];

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();

  return (
    <html
      lang={locale}
      data-theme="light"
      className={`scroll-smooth ${sora.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-sky-cyan selection:text-obsidian-black overflow-x-clip">
        <MotionRoot>
          <SmoothScrollProvider>
            <ThemeProvider>
              <LanguageProvider lang={locale}>
                <div className="min-h-dvh flex flex-col">
                  <PageTransition />
                  <CustomCursor variant="cyan" />
                  <SiteHeader />
                  <div className="flex-1 flex flex-col">{children}</div>
                  <SiteFooter />
                  <FloatingWhatsApp />
                  <BackToTop />
                </div>
              </LanguageProvider>
            </ThemeProvider>
          </SmoothScrollProvider>
        </MotionRoot>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessStructuredData),
          }}
        />
      </body>
    </html>
  );
}
