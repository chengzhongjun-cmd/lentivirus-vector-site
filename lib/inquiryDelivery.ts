import "server-only";
import { validEmail } from "./inquiry";

export function mailSettings() {
  const to = process.env.COLLABORATION_EMAIL?.trim() ?? "";
  const from = process.env.COLLABORATION_FROM?.trim() ?? "";
  const key = process.env.RESEND_API_KEY?.trim();
  return validEmail(to) && validEmail(from) && key ? { to, from, key } : null;
}
