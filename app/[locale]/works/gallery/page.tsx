// Redirection vers la liste localisée des réalisations.
import { redirect } from "next/navigation";

export default async function WorksGalleryRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/works`);
}
