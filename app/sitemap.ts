import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { SUPPORTED_LOCALES } from "@/data/types";
import { SITE_URL } from "@/lib/metadata";

const publicPaths = [
  "",
  "/about",
  "/clients",
  "/contact",
  "/services",
  "/works",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = publicPaths.flatMap((path) =>
    SUPPORTED_LOCALES.map((locale) => {
      const localizedPath = path ? `/${locale}${path}` : `/${locale}`;
      const englishPath = path ? `/en${path}` : "/en";
      const frenchPath = path ? `/fr${path}` : "/fr";

      return {
        url: new URL(localizedPath, SITE_URL).toString(),
        alternates: {
          languages: {
            en: new URL(englishPath, SITE_URL).toString(),
            fr: new URL(frenchPath, SITE_URL).toString(),
          },
        },
      };
    })
  );

  const serviceRoutes = SERVICES.flatMap((service) =>
    SUPPORTED_LOCALES.map((locale) => {
      const path = `/services/${service.domainSlug}/${service.slug}`;
      return {
        url: new URL(`/${locale}${path}`, SITE_URL).toString(),
        alternates: {
          languages: {
            en: new URL(`/en${path}`, SITE_URL).toString(),
            fr: new URL(`/fr${path}`, SITE_URL).toString(),
          },
        },
      };
    })
  );

  const projectRoutes = PROJECTS.flatMap((project) =>
    SUPPORTED_LOCALES.map((locale) => {
      const path = `/works/${project.slug}`;
      return {
        url: new URL(`/${locale}${path}`, SITE_URL).toString(),
        alternates: {
          languages: {
            en: new URL(`/en${path}`, SITE_URL).toString(),
            fr: new URL(`/fr${path}`, SITE_URL).toString(),
          },
        },
      };
    })
  );

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
