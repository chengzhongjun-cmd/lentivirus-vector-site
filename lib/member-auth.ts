import "server-only";
import { cookies } from "next/headers";

const ACCESS = "lvv_member_access";
const REFRESH = "lvv_member_refresh";
const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/" };

export function memberSettings() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/$/, "");
  const key = process.env.SUPABASE_ANON_KEY?.trim();
  if (!url || !key || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) return null;
  return { url, key };
}
export async function supabase(path: string, init: RequestInit = {}, token?: string) {
  const settings = memberSettings();
  if (!settings) throw new Error("Membership is not configured");
  const headers = new Headers(init.headers);
  headers.set("apikey", settings.key);
  if (token) headers.set("Authorization", "Bearer " + token);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  return fetch(settings.url + path, { ...init, headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000) });
}
type Session = { access_token: string; refresh_token: string; expires_in: number };
function isSession(value: unknown): value is Session {
  if (typeof value !== "object" || !value) return false;
  const s = value as Record<string, unknown>;
  return typeof s.access_token === "string" && s.access_token.length > 0 && typeof s.refresh_token === "string" && s.refresh_token.length > 0 && typeof s.expires_in === "number" && s.expires_in > 0;
}
export async function saveSession(value: unknown) {
  if (!isSession(value)) return null;
  const jar = await cookies();
  jar.set(ACCESS, value.access_token, { ...cookieOptions, maxAge: Math.min(value.expires_in, 86400) });
  jar.set(REFRESH, value.refresh_token, { ...cookieOptions, maxAge: 30 * 86400 });
  return value.access_token;
}
export async function clearSession() {
  const jar = await cookies();
  jar.set(ACCESS, "", { ...cookieOptions, maxAge: 0 });
  jar.set(REFRESH, "", { ...cookieOptions, maxAge: 0 });
}
export type Member = { id: string; email: string; token: string };
/** Call only from route handlers, where refreshed HTTP-only cookies can be written. */
export async function getMember(): Promise<Member | null> {
  if (!memberSettings()) return null;
  const jar = await cookies();
  let token = jar.get(ACCESS)?.value;
  let user = token ? await supabase("/auth/v1/user", {}, token) : null;
  if (user && !user.ok && ![401, 403].includes(user.status)) throw new Error("Authentication temporarily unavailable");
  if (!user?.ok) {
    const refresh = jar.get(REFRESH)?.value;
    if (!refresh) return null;
    const renewed = await supabase("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: refresh }) });
    if (!renewed.ok) {
      if ([400, 401, 403].includes(renewed.status)) return null;
      throw new Error("Authentication temporarily unavailable");
    }
    token = (await saveSession(await renewed.json())) ?? undefined;
    if (!token) return null;
    user = await supabase("/auth/v1/user", {}, token);
  }
  if (!user.ok || !token) return null;
  const body = await user.json();
  if (typeof body.id !== "string" || typeof body.email !== "string" || !body.email_confirmed_at) return null;
  return { id: body.id, email: body.email, token };
}
export async function signOutMember() {
  const token = (await cookies()).get(ACCESS)?.value;
  const member = token ? { token } : await getMember().catch(() => null);
  try {
    if (member && memberSettings()) {
      const response = await supabase("/auth/v1/logout?scope=local", { method: "POST" }, member.token);
      return response.ok;
    }
    return !((await cookies()).get(REFRESH)?.value);
  } catch {
    return false;
  } finally {
    await clearSession();
  }
}
export function sameOrigin(request: Request) {
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!host || !origin) return false;
  const local = /^(localhost|127[.]0[.]0[.]1)(:[0-9]+)?$/.test(host);
  return origin === (local ? "http://" : "https://") + host;
}
export function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
export async function requestJson(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.startsWith("application/json") || Number(request.headers.get("content-length")) > 16384) throw new Error("Invalid request");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder();
  let raw = "", size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 16384) { await reader.cancel(); throw new Error("Request too large"); }
    raw += decoder.decode(value, { stream: true });
  }
  return JSON.parse(raw + decoder.decode());
}
