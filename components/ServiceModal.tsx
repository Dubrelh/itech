"use client";

// Modale de demande de service pre-remplie avec le service selectionne
import { useState, type FormEvent } from "react";
import { useLanguage } from "./LanguageProvider";
import { Icon } from "./Icon";

interface ServiceModalProps {
  open: boolean;
  domainLabel: string;
  serviceName: string;
  onClose: () => void;
}

export function ServiceModal({ open, domainLabel, serviceName, onClose }: ServiceModalProps) {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fullName, setFullName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [message, setMessage] = useState("");

  if (!open) return null;

  // Gere la fermeture et reinitialise le formulaire
  const handleClose = () => {
    setSubmitted(false);
    setError("");
    setFullName("");
    setContactInfo("");
    setMessage("");
    onClose();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const response = await fetch("https://formspree.io/f/meakgpwy", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: "NOUVELLE DEMANDE DU SITE ITECH SERVICE",
          "Nom du client": fullName.trim() || "Non renseigné",
          "Numéro de téléphone": contactInfo.trim(),
          "Message": message.trim() || "Aucun message",
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError(t.services.modal.failed);
      }
    } catch {
      setError(t.services.modal.failed);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 bg-obsidian-black/70 flex items-center justify-center p-gutter-md"
    >
      <div className="rounded-none bg-light-surface text-light-on-surface border border-obsidian-black w-full max-w-lg p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b border-warm-grey-border">
          <div>
            <span className="font-mono text-label-sm uppercase text-primary-40 block mb-1">
              {domainLabel || t.services.modal.defaultDomain}
            </span>
            <h2 id="modal-title" className="font-headline text-headline-md-mobile lg:text-headline-md text-light-on-surface">
              {t.services.modal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.services.modal.closeAria}
            className="rounded-none w-11 h-11 border border-warm-grey-border flex items-center justify-center hover:border-sky-cyan active:scale-[0.97] cursor-pointer"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                {t.services.modal.selectedService}
              </span>
              <input
                type="text"
                readOnly
                value={serviceName}
                className="rounded-none bg-light-surface-dim border border-warm-grey-border px-gutter-sm py-2.5 font-body text-body-md text-light-on-surface"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                {t.services.modal.fullName} ({t.services.modal.optional})
              </span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.services.modal.fullNamePlaceholder}
                className="rounded-none bg-pure-white border border-warm-grey-border px-gutter-sm py-2.5 font-body text-body-md text-light-on-surface focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                {t.services.modal.contactLabel}
              </span>
              <input
                type="tel"
                inputMode="tel"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder={t.services.modal.contactPlaceholder}
                className="rounded-none bg-pure-white border border-warm-grey-border px-gutter-sm py-2.5 font-body text-body-md text-light-on-surface focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                {t.services.modal.message} ({t.services.modal.optional})
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={5000}
                rows={4}
                className="rounded-none bg-pure-white border border-warm-grey-border px-gutter-sm py-2.5 font-body text-body-md text-light-on-surface focus:border-sky-cyan focus:ring-1 focus:ring-sky-cyan focus:outline-none"
              />
            </label>

            <div className="pt-gutter-xs flex items-center justify-end gap-gutter-sm">
              <button
                type="submit"
                disabled={sending}
                className="btn-cyan-sweep min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] transition-colors duration-hover-sweep cursor-pointer"
              >
                {sending ? t.services.modal.sending : t.services.modal.submit}
              </button>
            </div>
            {error && (
              <p role="alert" className="font-body text-body-sm text-red-600">
                {error}
              </p>
            )}
          </form>
        ) : (
          <p className="font-body text-body-md text-primary-40 border border-sky-cyan bg-primary-95 p-gutter-sm">
            {t.services.modal.success}
          </p>
        )}
      </div>
    </div>
  );
}
