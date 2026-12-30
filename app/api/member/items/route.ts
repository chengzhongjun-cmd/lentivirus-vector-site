import { getMember, json, memberSettings, requestJson, sameOrigin, supabase } from "@/lib/member-auth";
import { alertPrograms, clinicalFingerprint } from "@/lib/clinical-alerts";
import { validAssessment, validNames, validUuid, type MemberItem } from "@/lib/member-validation";

const table = "/rest/v1/member_items";
const fields = "id,kind,title,payload,created_at";
const unavailable = () => json({ error: "Membership storage is temporarily unavailable." }, 503);
export async function GET() {
  if (!memberSettings()) return unavailable();
  try {
    const member = await getMember();
    if (!member) return json({ error: "Sign in to view saved items." }, 401);
    const res = await supabase(table + "?select=" + fields + "&order=created_at.desc&limit=100", {}, member.token);
    if (!res.ok) return unavailable();
    const items = (await res.json()) as MemberItem[];
    return json({ items: items.map(item => ({ ...item, updated: item.kind === "alert" && typeof item.payload.program === "string" && item.payload.fingerprint !== clinicalFingerprint(item.payload.program) })), programs: alertPrograms });
  } catch { return unavailable(); }
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!memberSettings()) return unavailable();
  try {
    const member = await getMember();
    if (!member) return json({ error: "Sign in to save items." }, 401);
    let input: Record<string, unknown>;
    try {
      const data = await requestJson(request);
      if (!data || typeof data !== "object") throw Error();
      input = data as Record<string, unknown>;
    } catch { return json({ error: "Invalid data." }, 400); }
    if (input.action === "delete" || input.action === "read") {
      if (!validUuid(input.id)) return json({ error: "Invalid item." }, 400);
      const path = table + "?id=eq." + input.id;
      if (input.action === "delete") {
        const removed = await supabase(path, { method: "DELETE" }, member.token);
        return removed.ok ? json({ ok: true }) : unavailable();
      }
      const existing = await supabase(path + "&select=" + fields + "&kind=eq.alert", {}, member.token);
      if (!existing.ok) return unavailable();
      const [item] = await existing.json() as MemberItem[];
      const program = item?.payload.program;
      if (typeof program !== "string") return json({ error: "Alert not found." }, 404);
      const response = await supabase(path + "&kind=eq.alert", { method: "PATCH", body: JSON.stringify({ payload: { program, fingerprint: clinicalFingerprint(program) } }) }, member.token);
      return response.ok ? json({ ok: true }) : unavailable();
    }
    const title = typeof input.title === "string" ? input.title.trim().slice(0, 160) : "";
    const kind = input.kind;
    const supplied = input.payload;
    if (!title || !supplied || typeof supplied !== "object") return json({ error: "Add a title and valid data." }, 400);
    const data = supplied as Record<string, unknown>;
    let payload: Record<string, unknown>;
    if (kind === "comparison" && validAssessment(data.assessment)) payload = { assessment: data.assessment };
    else if (kind === "shortlist" && validNames(data.names)) payload = { names: [...new Set(data.names.map(n => n.trim()))] };
    else if (kind === "alert" && typeof data.program === "string" && (data.program === "all" || alertPrograms.includes(data.program))) payload = { program: data.program, fingerprint: clinicalFingerprint(data.program) };
    else return json({ error: "Unsupported or invalid item." }, 400);
    const existing = await supabase(table + "?select=id&limit=100", {}, member.token);
    if (!existing.ok) return unavailable();
    if ((await existing.json()).length >= 100) return json({ error: "You can save up to 100 items. Remove an older item first." }, 409);
    const res = await supabase(table, { method: "POST", body: JSON.stringify({ kind, title, payload, user_id: member.id }) }, member.token);
    if (res.status === 409 && kind === "alert") return json({ error: "You already follow this program." }, 409);
    return res.ok ? json({ ok: true }, 201) : unavailable();
  } catch { return unavailable(); }
}
