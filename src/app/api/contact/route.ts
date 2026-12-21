import { siteConfig } from "@/data/site";
import { validateContact, type ContactPayload } from "@/lib/contact";

type ContactApiResponse =
  | { ok: true; delivery: "email" }
  | { ok: true; delivery: "mailto"; mailto: string }
  | { ok: false; message: string };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const current = attempts.get(key);

  if (!current || current.resetAt <= now) {
    if (attempts.size > 500) {
      for (const [entryKey, entry] of attempts) {
        if (entry.resetAt <= now) attempts.delete(entryKey);
      }
    }
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (current.count >= MAX_REQUESTS) return true;

  current.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });
}

function toText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

function buildMailto(values: ContactPayload, subject: string): string {
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    "",
    values.message.trim(),
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function POST(request: Request) {
  let raw: unknown;

  try {
    raw = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Invalid request. Please try again." } satisfies ContactApiResponse,
      { status: 400 },
    );
  }

  if (!raw || typeof raw !== "object") {
    return Response.json(
      { ok: false, message: "Invalid request. Please try again." } satisfies ContactApiResponse,
      { status: 400 },
    );
  }

  const record = raw as Record<string, unknown>;
  const values: ContactPayload = {
    name: toText(record.name, 500),
    email: toText(record.email, 500),
    subject: toText(record.subject, 500),
    message: toText(record.message, 5000),
    website: toText(record.website, 200),
  };

  // Honeypot: accept silently so bots do not learn that they were caught.
  if (values.website.trim() !== "") {
    return Response.json({ ok: true, delivery: "email" } satisfies ContactApiResponse);
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
      } satisfies ContactApiResponse,
      { status: 422 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        message:
          "Too many messages in a short time. Please try again in a few minutes or email me directly.",
      } satisfies ContactApiResponse,
      { status: 429 },
    );
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();
  const subjectLine = subject
    ? `${subject} — ${name}`
    : `Portfolio enquiry — ${name}`;

  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (apiKey) {
    const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
    const from =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>";

    const text = [
      "New message from your portfolio contact form.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject || "(none)"}`,
      "",
      message,
    ].join("\n");

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#000">
        <h2 style="margin:0 0 16px">New portfolio enquiry</h2>
        <p style="margin:0"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(subject || "(none)")}</p>
        <div style="border-top:2px solid #000;padding-top:16px;white-space:pre-wrap">${escapeHtml(message)}</div>
      </div>
    `.trim();

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: subjectLine,
          text,
          html,
        }),
      });

      if (!response.ok) {
        console.error(
          "Resend delivery failed:",
          response.status,
          await response.text().catch(() => ""),
        );
        return Response.json(
          {
            ok: false,
            message:
              "The message could not be sent right now. Please email me directly instead.",
          } satisfies ContactApiResponse,
          { status: 502 },
        );
      }

      return Response.json({ ok: true, delivery: "email" } satisfies ContactApiResponse);
    } catch (error) {
      console.error("Resend request error:", error);
      return Response.json(
        {
          ok: false,
          message:
            "The message could not be sent right now. Please email me directly instead.",
        } satisfies ContactApiResponse,
        { status: 502 },
      );
    }
  }

  // No email provider configured yet: hand the client a ready-to-send draft.
  return Response.json({
    ok: true,
    delivery: "mailto",
    mailto: buildMailto(values, subjectLine),
  } satisfies ContactApiResponse);
}
