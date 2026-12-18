import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  company?: unknown;
  scope?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const scope =
    typeof body.scope === "string"
      ? body.scope.trim()
      : "Single Outlet POS + QR Menu";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length !== 10) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit mobile number." },
      { status: 400 }
    );
  }

  if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address, or leave it blank." },
      { status: 400 }
    );
  }

  const referenceId = `OYE-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      received: {
        name,
        phone,
        email: email || undefined,
        company: company || undefined,
        scope,
        message: message || undefined,
      },
    },
    { status: 201 }
  );
}
