"use client";

import { useState, type FormEvent } from "react";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/components/LanguageProvider";
import { REQUEST_FORM_COPY } from "@/messages/request-form";

interface RequestFormProps {
  initialServiceSlug?: string;
  initialDomainId?: string;
  compact?: boolean;
  dark?: boolean;
  subscription?: boolean;
}

export function RequestForm({
  initialServiceSlug,
  initialDomainId,
  compact = false,
  dark = false,
  subscription = false,
}: RequestFormProps) {
  const { lang } = useLanguage();
  const copy = REQUEST_FORM_COPY[lang];
  const initialService = SERVICES.find(
    (service) => service.slug === initialServiceSlug
  );
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const fieldClass = `min-h-[44px] w-full border px-gutter-sm py-3 font-body text-body-md focus:border-sky-cyan focus:outline-none focus:ring-1 focus:ring-sky-cyan ${
    dark
      ? "border-dark-outline bg-dark-surface-container text-dark-on-surface placeholder:text-dark-on-surface-variant"
      : "border-warm-grey-border bg-pure-white text-light-on-surface placeholder:text-warm-grey-muted"
  }`;
  const labelClass = `flex flex-col gap-2 font-label text-label-lg ${
    dark ? "text-dark-on-surface" : "text-light-on-surface"
  }`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, lang }),
      });
      const result = (await response.json()) as { error?: string };

      if (response.ok) {
        setSubmitted(true);
      } else if (result.error === "EMAIL_NOT_CONFIGURED") {
        setError(copy.unavailable);
      } else if (result.error === "INVALID_REQUEST") {
        setError(copy.invalid);
      } else {
        setError(copy.failed);
      }
    } catch {
      setError(copy.failed);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <p role="status" className="border border-sky-cyan p-gutter-md text-body-md">
        {copy.success}
      </p>
    );
  }

  const services = initialDomainId
    ? SERVICES.filter((service) => service.domainId === initialDomainId)
    : SERVICES;
  const resolvedDomainId =
    initialService?.domainId ?? initialDomainId ?? "";

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-gutter-md ${compact ? "md:grid-cols-2" : ""}`}
    >
      <input type="hidden" name="domain" value={resolvedDomainId} />
      <input
        type="hidden"
        name="requestType"
        value={subscription ? "subscription" : "standard"}
      />
      {subscription ? (
        <>
          <label className={labelClass}>
            {copy.name} ({lang === "fr" ? "facultatif" : "optional"})
            <input name="name" autoComplete="name" maxLength={120} className={fieldClass} />
          </label>

          <label className={labelClass}>
            <span>
              {copy.phone} <span aria-hidden="true">*</span>
            </span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={40}
              className={fieldClass}
            />
          </label>

          <input type="hidden" name="service" value="general" />
          <label className={`${labelClass} ${compact ? "md:col-span-2" : ""}`}>
            {copy.message} ({lang === "fr" ? "facultatif" : "optional"})
            <textarea
              name="message"
              maxLength={5000}
              rows={compact ? 3 : 5}
              className={fieldClass}
            />
          </label>
        </>
      ) : (
        <>
          <label className={labelClass}>
            {copy.name}
            <input name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
          </label>

          <label className={labelClass}>
            {copy.phone}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={40}
              className={fieldClass}
            />
          </label>

          <label className={labelClass}>
            {copy.email}
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className={fieldClass}
            />
          </label>

          <label className={labelClass}>
            {copy.service}
            <select
              name="service"
              defaultValue={initialService?.slug ?? "general"}
              className={fieldClass}
            >
              <option value="general">{copy.general}</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title[lang]}
                </option>
              ))}
            </select>
          </label>

          <label className={`${labelClass} ${compact ? "md:col-span-2" : ""}`}>
            {copy.message}
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={compact ? 3 : 5}
              className={fieldClass}
            />
          </label>

          <label className={`${labelClass} ${compact ? "md:col-span-2" : ""}`}>
            {copy.budget}
            <input name="budget" maxLength={100} className={fieldClass} />
          </label>
        </>
      )}

      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
      >
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p role="alert" className={`text-body-sm ${compact ? "md:col-span-2" : ""}`}>
          {error}
        </p>
      )}

      <div className={compact ? "md:col-span-2" : ""}>
        <button
          type="submit"
          disabled={sending}
          className="btn-cyan-sweep inline-flex min-h-[44px] items-center justify-center bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black transition-colors hover:bg-pure-white disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? copy.sending : copy.submit}
        </button>
      </div>
    </form>
  );
}
