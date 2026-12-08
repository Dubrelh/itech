import type { Lang } from "@/data/types";

export const REQUEST_FORM_COPY = {
  en: {
    name: "Name",
    phone: "Phone or WhatsApp",
    email: "Email",
    service: "Service",
    general: "General inquiry",
    message: "How can we help?",
    budget: "Optional budget range",
    submit: "Send request",
    sending: "Sending…",
    success: "Your request has been sent. Thank you for contacting i-tech.",
    invalid: "Please check your details and try again.",
    unavailable:
      "The request form is temporarily unavailable. Please contact us by phone or WhatsApp.",
    failed:
      "We could not send your request. Please try again or contact us by phone or WhatsApp.",
  },
  fr: {
    name: "Nom",
    phone: "Téléphone ou WhatsApp",
    email: "E-mail",
    service: "Service",
    general: "Demande générale",
    message: "Comment pouvons-nous vous aider ?",
    budget: "Fourchette de budget (facultatif)",
    submit: "Envoyer une demande",
    sending: "Envoi en cours…",
    success: "Votre demande a été envoyée. Merci d’avoir contacté i-tech.",
    invalid: "Vérifiez les informations saisies puis réessayez.",
    unavailable:
      "Le formulaire est temporairement indisponible. Contactez-nous par téléphone ou WhatsApp.",
    failed:
      "Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous par téléphone ou WhatsApp.",
  },
} satisfies Record<Lang, Record<string, string>>;
