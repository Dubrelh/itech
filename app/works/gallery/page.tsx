// Redirection propre vers /works qui porte desormais la presentation galerie
import { redirect } from "next/navigation";

export default function WorksGalleryRedirectPage() {
  redirect("/works");
}
