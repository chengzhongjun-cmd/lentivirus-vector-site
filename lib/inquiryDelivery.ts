import "server-only";
import { validEmail } from "./inquiry";

export function mailSettings() {
  const to = process.env.COLLABORATION_EMAIL?.trim() ?? "";
  const sender = process.env.COLLABORATION_FROM?.trim() ?? "";
  // Accept a bare address or a display name with one address in brackets.
  const from = /^[^<>\r\n,]+<([^<>]+)>$/.exec(sender)?.[1]?.trim() ?? sender;
  const key = process.env.RESEND_API_KEY?.trim();
  return validEmail(to) && validEmail(from) && key ? { to, from, key } : null;
}
