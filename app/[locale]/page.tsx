import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang } from "@/data/types";
import { getPageMetadata } from "@/lib/page-metadata";
import HomeClient from "./home.client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  return getPageMetadata(locale, "home");
}

export default function HomePage() {
  return <HomeClient />;
}
