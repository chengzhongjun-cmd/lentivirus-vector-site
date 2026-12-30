// Events record intent or provider acceptance only, never email addresses or message content.
export function trackConversion(event: "newsletter_submit" | "inquiry_accepted" | "member_login" | "member_download" | "member_save", details: Record<string, string>) {
  try {
    if (localStorage.getItem("lvv-analytics-consent-v2") !== "granted") return;
    const client = window as Window & { gtag?: (...args: unknown[]) => void };
    client.gtag?.("event", event, details);
  } catch { /* Analytics must not interfere with a visitor's action. */ }
}
