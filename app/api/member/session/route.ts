import { getMember, json, memberSettings } from "@/lib/member-auth";
export async function GET() {
  if (!memberSettings()) return json({ member: null, enabled: false });
  try {
    const member = await getMember();
    return json({ member: member ? { email: member.email } : null, enabled: true });
  } catch { return json({ error: "Membership service temporarily unavailable." }, 503); }
}
