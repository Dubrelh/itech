import { NextResponse } from "next/server";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/meakgpwy";

interface RequestSubmission {
  name: string;
  phone: string;
  message: string;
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
    message: readText(body.message),
    website: readText(body.website),
  };
  const phonePattern = /^[+()\d\s.-]{7,40}$/;

  if (
    submission.website ||
    submission.name.length > 120 ||
    !phonePattern.test(submission.phone) ||
    submission.message.length > 5000
  ) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  let response: Response;
  try {
    response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        _subject: "NOUVELLE DEMANDE DU SITE ITECH SERVICE",
        "Nom du client": submission.name || "Non renseigné",
        "Numéro de téléphone": submission.phone,
        "Message": submission.message || "Aucun message",
      }),
    });
  } catch (error) {
    console.error("Formspree delivery failed", error);
    return NextResponse.json(
      { error: "EMAIL_DELIVERY_FAILED" },
      { status: 502 }
    );
  }

  if (!response.ok) {
    console.error("Formspree returned an unsuccessful status", response.status);
    return NextResponse.json(
      { error: "EMAIL_DELIVERY_FAILED" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
