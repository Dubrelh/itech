import { NextResponse } from "next/server";
import { COMPANY_CONTACT } from "@/data/company";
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
  };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+()\d\s.-]{7,40}$/;
  const selectedService = SERVICES.find(
    (service) => service.slug === submission.service
  );
  const validDomains = ["infrastructure", "software", "digital", "brand"];
  const serviceExists =
    submission.service === "general"
      ? !submission.domain || validDomains.includes(submission.domain)
      : selectedService?.domainId === submission.domain;

  if (
    submission.website ||
    submission.name.length < 2 ||
    submission.name.length > 120 ||
    !phonePattern.test(submission.phone) ||
    submission.email.length > 254 ||
    !emailPattern.test(submission.email) ||
    !serviceExists ||
    submission.message.length < 10 ||
    submission.message.length > 5000 ||
    submission.budget.length > 100
  ) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !sender) {
    return NextResponse.json(
      { error: "EMAIL_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  const serviceName = selectedService
    ? `${selectedService.title.en} / ${selectedService.title.fr}`
    : "General inquiry";
  const emailText = [
    `Name: ${submission.name}`,
    `Phone or WhatsApp: ${submission.phone}`,
    `Email: ${submission.email}`,
    `Domain: ${selectedService?.domainSlug ?? submission.domain ?? "General inquiry"}`,
    `Service: ${serviceName}`,
    `Budget: ${submission.budget || "Not provided"}`,
    "",
    submission.message,
  ].join("\n");

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [COMPANY_CONTACT.email],
        reply_to: submission.email,
        subject: `Website request: ${serviceName}`,
        text: emailText,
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
    console.error("Request email provider returned an unsuccessful status");
    return NextResponse.json(
      { error: "EMAIL_DELIVERY_FAILED" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
