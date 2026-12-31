export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field (should remain empty for humans)
}

export interface ValidatedContact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  raw: unknown
): { ok: true; data: ValidatedContact } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const body = raw as Record<string, unknown>;
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return { ok: false, error: "Spam check triggered." };
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Please enter a name between 2 and 100 characters." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { ok: false, error: "Please provide a valid email address." };
  }
  if (subject.length < 2 || subject.length > 160) {
    return { ok: false, error: "Please enter a subject between 2 and 160 characters." };
  }
  if (message.length < 8 || message.length > 3000) {
    return { ok: false, error: "Please enter a message between 8 and 3000 characters." };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}
