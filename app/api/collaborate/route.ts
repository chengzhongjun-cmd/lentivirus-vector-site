import { getMember } from "@/lib/member-auth";
import { createHash } from "node:crypto";
import { parseInquiry } from "@/lib/inquiry";
import { mailSettings } from "@/lib/inquiryDelivery";

// Per-instance burst protection. Use the hosting firewall for a shared limit.
const bursts = new Map<string, number>();
let resetAt = 0;
function limited(request: Request) {
  const now = Date.now();
  if (now >= resetAt) {
    bursts.clear();
    resetAt = now + 60000;
  }
  const client = request.headers.get("x-vercel-forwarded-for") || "local";
  const count = bursts.get(client) ?? 0;
  if (count >= 5 || bursts.size >= 5000) return true;
  bursts.set(client, count + 1);
  return false;
}
export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  const host = request.headers.get("host") ?? "";
  const local = /^(localhost|127[.]0[.]0[.]1)(:[0-9]+)?$/.test(host);
  const origin = request.headers.get("origin");
  if (!host || origin !== (local ? "http://" : "https://") + host)
    return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (Number(request.headers.get("content-length")) > 24576) return fail(413);
  const settings = mailSettings();
  if (!settings) return fail(503);
  if (limited(request)) return fail(429);
  const reader = request.body?.getReader();
  if (!reader) return fail(400);
  let inquiry;
  try {
    const decoder = new TextDecoder();
    let raw = "",
      bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 24576) {
        await reader.cancel();
        return fail(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    inquiry = parseInquiry(JSON.parse(raw + decoder.decode()));
  } catch {
    return fail(400);
  }
  if (!inquiry) return fail(400);
  if (inquiry.type === "shortlist") {
    try { if (!await getMember()) return fail(401); } catch { return fail(503); }
  }
  const { to, from, key } = settings;
  const body = JSON.stringify({
    from,
    to: [to],
    reply_to: inquiry.email,
    subject: inquiry.subject,
    text: inquiry.text,
  });
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(9000),
      redirect: "error",
    });
    if (!res.ok) return fail(502);
    const result = await res.json();
    if (typeof result?.id !== "string" || !result.id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
