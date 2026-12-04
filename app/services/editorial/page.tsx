// Redirection propre vers /services qui porte desormais la presentation editoriale
import { redirect } from "next/navigation";

export default function ServicesEditorialRedirectPage() {
  redirect("/services");
}
