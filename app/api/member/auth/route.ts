import { json, memberSettings, requestJson, sameOrigin, saveSession, signOutMember, supabase } from "@/lib/member-auth";
import { validEmail } from "@/lib/inquiry";

// The provider and hosting firewall supply shared limits; this is additional per-instance protection.
const attempts = new Map<string, number>();
let limitReset = 0;
function limited(request: Request) {
  const now = Date.now();
  if (now >= limitReset) { attempts.clear(); limitReset = now + 60000; }
  const ip = request.headers.get("x-vercel-forwarded-for") || "local";
  const count = attempts.get(ip) ?? 0;
  if (count >= 12 || attempts.size >= 5000) return true;
  attempts.set(ip, count + 1);
  return false;
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!memberSettings()) return json({ error: "Member registration is not enabled yet." }, 503);
  let input: Record<string, unknown>;
  try {
    const body = await requestJson(request);
    if (!body || typeof body !== "object") throw Error();
    input = body as Record<string, unknown>;
  } catch { return json({ error: "Invalid request." }, 400); }
  try {
    if (input.action === "logout") {
      const revoked = await signOutMember();
      return json({ ok: true, revoked });
    }
    if (limited(request)) return json({ error: "Too many attempts. Wait before trying again." }, 429);
    const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
    if (!validEmail(email)) return json({ error: "Enter a valid email address." }, 400);
    if (input.action === "send") {
      if (input.agreed !== true) return json({ error: "Accept the privacy notice and terms." }, 400);
      const result = await supabase("/auth/v1/otp", { method: "POST", body: JSON.stringify({ email, create_user: true }) });
      if (result.status === 429) return json({ error: "Too many requests. Wait before trying again." }, 429);
      if (!result.ok) return json({ error: "Unable to send a sign-in code. Try again later." }, 503);
      return json({ ok: true });
    }
    if (input.action === "verify") {
      if (typeof input.code !== "string" || !/^\d{6}$/.test(input.code)) return json({ error: "Enter the six-digit email code." }, 400);
      const result = await supabase("/auth/v1/verify", { method: "POST", body: JSON.stringify({ email, token: input.code, type: "email" }) });
      if (result.status === 429) return json({ error: "Too many attempts. Wait before trying again." }, 429);
      if (!result.ok) return json({ error: "Code invalid or expired. Request a new code." }, 400);
      if (!await saveSession(await result.json())) return json({ error: "Could not establish a session." }, 503);
      return json({ ok: true });
    }
    return json({ error: "Invalid action." }, 400);
  } catch { return json({ error: "Membership service temporarily unavailable." }, 503); }
}
