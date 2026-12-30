import { getMember, json, memberSettings, supabase, requestJson, sameOrigin } from "@/lib/member-auth";
import { assessmentCsv } from "@/lib/cdmo-scorecard";
import { validAssessment } from "@/lib/member-validation";
import { memberCsv } from "@/lib/member-exports";

const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const filename = "Anito_Cel_Cilta_Cel_2027_2030_Sales_Model.xlsx";
export async function GET(request: Request) {
  if (!memberSettings()) return json({ error: "Member downloads are not enabled yet." }, 503);
  try {
    const member = await getMember();
    if (!member) return json({ error: "Sign in for free to download." }, 401);
    const dataset = new URL(request.url).searchParams.get("dataset") || "";
    if (dataset === "sales-model") {
      const res = await supabase("/storage/v1/object/authenticated/member-downloads/" + filename, {}, member.token);
      if (!res.ok || !res.body) return json({ error: "The workbook is not available yet." }, 503);
      return new Response(res.body, { headers: { ...privateHeaders, "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": 'attachment; filename="' + filename + '"' } });
    }
    const file = memberCsv(dataset);
    if (!file) return json({ error: "Unknown download." }, 404);
    return new Response("\uFEFF" + file.csv, { headers: { ...privateHeaders, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="' + file.filename + '"' } });
  } catch { return json({ error: "Download temporarily unavailable." }, 503); }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!memberSettings()) return json({ error: "Member downloads are not enabled yet." }, 503);
  try {
    if (!await getMember()) return json({ error: "Sign in for free to export your comparison." }, 401);
    let data: unknown;
    try { data = await requestJson(request); } catch { return json({ error: "Invalid assessment." }, 400); }
    if (!validAssessment(data)) return json({ error: "Invalid assessment." }, 400);
    return new Response("\uFEFF" + assessmentCsv(data), { headers: { ...privateHeaders, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="lvv-cdmo-scorecard.csv"' } });
  } catch { return json({ error: "Download temporarily unavailable." }, 503); }
}
