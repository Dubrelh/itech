// Redirection vers la page des services localisée.
import { redirect } from "next/navigation";

export default async function ServicesEditorialRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/services`);
}
