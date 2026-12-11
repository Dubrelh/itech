import { NextResponse } from "next/server";
import { COMPANY_CONTACT } from "@/data/company";
import { DOMAINS } from "@/data/domains";
import { SERVICES } from "@/data/services";

interface RequestSubmission {
  name: string;
  phone: string;
  email: string;
  service: string;
  domain: string;
  message: string;
  budget: string;
  website: string;
  requestType: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const submission: RequestSubmission = {
    name: readText(body.name),
    phone: readText(body.phone),
    email: readText(body.email),
    service: readText(body.service),
    domain: readText(body.domain),
    message: readText(body.message),
    budget: readText(body.budget),
    website: readText(body.website),
    requestType: readText(body.requestType) || "standard",
  };
  const isSubscription = submission.requestType === "subscription";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+()\d\s.-]{7,40}$/;
  const selectedService = SERVICES.find(
    (service) => service.slug === submission.service
  );
  const validDomains = ["infrastructure", "software", "digital", "brand"];
  const serviceExists =
    isSubscription
      ? submission.service === "general" &&
        validDomains.includes(submission.domain)
      : submission.service === "general"
        ? !submission.domain || validDomains.includes(submission.domain)
        : selectedService?.domainId === submission.domain;
  const validRequestType =
    submission.requestType === "standard" || isSubscription;
  const validName = isSubscription
    ? submission.name.length <= 120
    : submission.name.length >= 2 && submission.name.length <= 120;
  const validEmail = isSubscription
    ? submission.email.length <= 254 &&
      (!submission.email || emailPattern.test(submission.email))
    : submission.email.length <= 254 && emailPattern.test(submission.email);
  const validMessage = isSubscription
    ? submission.message.length <= 5000
    : submission.message.length >= 10 && submission.message.length <= 5000;

  if (
    submission.website ||
    !validRequestType ||
    !validName ||
    !phonePattern.test(submission.phone) ||
    !validEmail ||
    !serviceExists ||
    !validMessage ||
    submission.budget.length > 100
  ) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const serverToken = process.env.POSTMARK_SERVER_TOKEN;
  const sender = process.env.POSTMARK_FROM_EMAIL;
  if (!serverToken || !sender) {
    return NextResponse.json(
      { error: "EMAIL_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  const selectedDomain = DOMAINS.find(
    (domain) => domain.id === submission.domain
  );
  const serviceName = selectedService
    ? `${selectedService.title.en} / ${selectedService.title.fr}`
    : isSubscription && selectedDomain
      ? `${selectedDomain.fullTitle.en} / ${selectedDomain.fullTitle.fr}`
      : "General inquiry";
  const emailText = [
    `Request type: ${isSubscription ? "Service subscription" : "Website request"}`,
    `Name: ${submission.name || "Not provided"}`,
    `Phone or WhatsApp: ${submission.phone}`,
    `Email: ${submission.email || "Not provided"}`,
    `Domain: ${selectedService?.domainSlug ?? submission.domain ?? "General inquiry"}`,
    `Service: ${serviceName}`,
    `Budget: ${submission.budget || "Not provided"}`,
    "",
    submission.message || "No additional details provided.",
  ].join("\n");

  let response: Response;
  try {
    response = await fetch("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Postmark-Server-Token": serverToken,
      },
      body: JSON.stringify({
        From: sender,
        To: COMPANY_CONTACT.email,
        ...(submission.email ? { ReplyTo: submission.email } : {}),
        Subject: isSubscription
          ? `Website service subscription: ${serviceName}`
          : `Website request: ${serviceName}`,
        TextBody: emailText,
        MessageStream: "outbound",
      }),
    });
  } catch (error) {
    console.error("Request email delivery failed", error);
    return NextResponse.json(
      { error: "EMAIL_DELIVERY_FAILED" },
      { status: 502 }
    );
  }

  if (!response.ok) {
    console.error("Postmark returned an unsuccessful status", response.status);
    return NextResponse.json(
      { error: "EMAIL_DELIVERY_FAILED" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
