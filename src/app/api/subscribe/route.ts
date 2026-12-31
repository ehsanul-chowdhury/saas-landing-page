import { isEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!isEmail(email)) {
    return Response.json(
      { error: "That email doesn't look right. Check it and try again." },
      { status: 400 },
    );
  }
  const source = body?.source === "signup" ? "signup" : "updates";
  const url = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!url) {
    console.error("NEWSLETTER_WEBHOOK_URL is not set, so this signup was not saved.");
    return Response.json(
      { error: "Signups aren't connected yet. Please try again later." },
      { status: 503 },
    );
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "We couldn't save that. Please try again in a minute." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
