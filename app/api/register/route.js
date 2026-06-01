import { FORM_ENDPOINT } from "@/lib/config";

// Server-side proxy for registrations — keeps the Apps Script URL OFF the frontend.
// The browser posts to same-origin /api/register; only this server function knows the real endpoint.
// Any valid email is accepted — students don't have @sunstone.in addresses. Email is still the
// identity / dedup key, just with no domain restriction.
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email." });
  }

  try {
    await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...body, type: "registration", email }),
      redirect: "follow",
    });
  } catch (e) {
    return Response.json({ ok: false, error: "Couldn't reach the server. Try again." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
