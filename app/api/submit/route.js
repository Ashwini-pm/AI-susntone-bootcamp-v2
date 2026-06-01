import { FORM_ENDPOINT } from "@/lib/config";

// Server-side proxy for task/LIP submissions.
// Why a proxy: Apps Script POST responses aren't reliably readable from the browser, but GET
// responses are. So we READ enrolment via GET (?email=) and WRITE the submission via POST.
// Same-origin for the browser (no CORS), zero extra cost (Vercel serverless, free at this scale).
// Any valid email accepted — students don't have @sunstone.in addresses (matches /api/register).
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

  // 1) Read enrolment status (GET → reliably readable JSON).
  let enrolled = false;
  let userId = "unmatched";
  try {
    const r = await fetch(`${FORM_ENDPOINT}?email=${encodeURIComponent(email)}`, { redirect: "follow" });
    const d = await r.json();
    enrolled = !!d.enrolled;
    userId = d.userId || "unmatched";
  } catch (e) {
    // If the lookup fails, we still log below; treat as not-enrolled for the message.
  }

  // 2) Log the submission (POST → writes reliably; response isn't read).
  try {
    await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...body, type: "submission", email }),
      redirect: "follow",
    });
  } catch (e) {
    return Response.json({ ok: false, error: "Could not reach the server. Try again." }, { status: 502 });
  }

  return Response.json({ ok: true, enrolled, userId });
}
