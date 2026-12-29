"use client";

import Script from "next/script";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { useState, useSyncExternalStore } from "react";

const GA_ID = "G-MZMSDEFC7E";
const KEY = "lvv-analytics-consent-v2";
const LEGACY_KEY = "lvv-analytics-consent-v1";
const CHANGE = "lvv-analytics-consent-change";
type Choice = "granted" | "denied";
let fallback: Choice | null = null;

function readChoice(): Choice | null {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "granted" || stored === "denied") return stored;
    // Preserve prior refusals; request fresh permission for the additional provider.
    return localStorage.getItem(LEGACY_KEY) === "denied" ? "denied" : null;
  } catch {
    return fallback;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE, callback);
  const syncStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    if (readChoice() !== "granted") {
      Object.assign(window, { ["ga-disable-" + GA_ID]: true });
      clearAnalyticsCookies();
      if (document.getElementById("lvv-ga-config") || window.vai) window.location.reload();
    }
    callback();
  };
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(CHANGE, callback);
    window.removeEventListener("storage", syncStorage);
  };
}

// Check current consent at send time, including withdrawal in another tab.
function filterVercelAnalytics(event: BeforeSendEvent): BeforeSendEvent | null {
  if (readChoice() !== "granted" || event.type !== "pageview") return null;
  try {
    const url = new URL(event.url, window.location.origin);
    url.search = "";
    url.hash = "";
    return { ...event, url: url.toString() };
  } catch {
    return null;
  }
}

function serverChoice() { return null; }
function hydrated() { return true; }
function notHydrated() { return false; }
function noSubscription() { return () => {}; }

function saveChoice(choice: Choice) {
  fallback = choice;
  try { localStorage.setItem(KEY, choice); } catch { /* session-only fallback */ }
  window.dispatchEvent(new Event(CHANGE));
}

function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    const expired = name + "=; Max-Age=0; Path=/";
    document.cookie = expired;
    document.cookie = expired + "; Domain=" + location.hostname;
    document.cookie = expired + "; Domain=lentivirusvector.com";
  }
}

export default function AnalyticsConsent({ zh }: { zh: boolean }) {
  const ready = useSyncExternalStore(noSubscription, hydrated, notHydrated);
  const choice = useSyncExternalStore(subscribe, readChoice, serverChoice);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const showPanel = ready && (choice === null || settingsOpen);

  function choose(next: Choice) {
    // Stop tracking immediately on withdrawal, then reload without the tag.
    const disableKey = "ga-disable-" + GA_ID;
    Object.assign(window, { [disableKey]: next === "denied" });
    saveChoice(next);
    setSettingsOpen(false);
    if (next === "denied") {
      clearAnalyticsCookies();
      if (choice === "granted") window.location.reload();
    }
  }

  return <>
    {choice === "granted" && <>
      <Analytics beforeSend={filterVercelAnalytics} />
      <Script id="lvv-ga-config" strategy="afterInteractive">
        {`window['ga-disable-${GA_ID}'] = false;
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {allow_google_signals:false, allow_ad_personalization_signals:false});`}
      </Script>
      <Script id="lvv-ga-library" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>}
    <button type="button" className="hover:underline" onClick={() => setSettingsOpen(true)}>
      {zh ? "分析偏好设置" : "Analytics preferences"}
    </button>
    {showPanel && <section aria-label={zh ? "网站分析偏好" : "Website analytics preferences"} className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-lg sm:p-5">
      <p className="font-semibold">{zh ? "帮助我们改进网站" : "Help us improve the website"}</p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        {zh ? "您可以选择允许 Google Analytics 和无 Cookie 的 Vercel Web Analytics 统计访问量和文章阅读情况，也可以拒绝。网站功能不受影响。我们不启用个性化广告。" : "Optional Google Analytics and cookieless Vercel Web Analytics help us measure visits and article engagement. You can decline without affecting site access. Personalized advertising is disabled."}
        {" "}<a href="/privacy" className="underline">{zh ? "隐私说明（英文）" : "Privacy notice"}</a>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold" onClick={() => choose("denied")}>{zh ? "拒绝分析" : "Decline analytics"}</button>
        <button type="button" className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold" onClick={() => choose("granted")}>{zh ? "允许分析" : "Allow analytics"}</button>
        {choice !== null && <button type="button" className="px-3 py-2 text-sm underline" onClick={() => setSettingsOpen(false)}>{zh ? "关闭" : "Close"}</button>}
      </div>
    </section>}
  </>;
}
