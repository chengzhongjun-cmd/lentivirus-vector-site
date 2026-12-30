"use client";
import { useSyncExternalStore, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { trackConversion } from "@/lib/analytics";
import { topics, resources, parseInquiry } from "@/lib/inquiry";

const subscribe = () => () => {};

export default function InquiryForm({ enabled: resendEnabled, shortlist = false }: { enabled: boolean; shortlist?: boolean }) {
  // Only the public browser form identifier belongs here.
  const accessKey = shortlist ? undefined : process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  const enabled = Boolean(accessKey) || resendEnabled;
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const params = useSearchParams();
  const type =
    shortlist ? "shortlist" : topics.find(([id]) => id !== "shortlist" && id === params.get("type"))?.[0] ?? "biotech";
  const resource = resources[Number(params.get("resource") ?? -1)];
  const initial =
    type === "toolkit" && resource
      ? "I would like to request the " + resource + "."
      : type === "shortlist" ? "I would like help building an LVV CDMO shortlist." + (params.get("companies") ? "\nCompanies of interest: "+(params.get("companies")??"").slice(0,500) : "") + "\nRegion, project stage and requirements: "
      : type === "directory" && params.get("company") ? "I would like to claim or update the public listing for "+(params.get("company")??"").slice(0,150)+".\nProposed correction and public source: "
      : type === "clinical-intelligence" ? "I would like to discuss in vivo CAR-T clinical intelligence.\nQuestion or requested report: "
      : "";
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  const field =
    "mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-950";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (shortlist) {
      const fields = [["modality", "Therapeutic modality"], ["stage", "Development stage"], ["scope", "Required service scope"], ["region", "Preferred geography"], ["timeline", "Target start window"], ["capacity", "Estimated requirements"], ["budget", "Budget range"], ["companies", "Companies of interest"]];
      data.type = "shortlist";
      data.message = fields.map(([key, label]) => label + ": " + (String(data[key] ?? "").trim() || "Not specified")).join("\n") + "\nAdditional non-confidential details: " + String(data.message ?? "").trim();
      for (const [key] of fields) delete data[key];
    }
    if (!enabled) {
      const topic = topics.find(([id]) => id === data.type)?.[1];
      const draft = [topic, String(data.message).trim()].join("\n\n");
      if (!String(data.message).trim()) {
        setStatus("Enter a message to copy.");
        return;
      }
      try {
        await navigator.clipboard.writeText(draft);
        setStatus("Draft copied to your device. Nothing was sent.");
      } catch {
        setManual(draft);
        setStatus("Select and copy the draft below. Nothing was sent.");
      }
      return;
    }
    const inquiry = parseInquiry(data);
    if (!inquiry) {
      setStatus("Check your name, email address and message, then try again.");
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const endpoint = accessKey ? "https://api.web3forms.com/submit" : "/api/collaborate";
      const payload = accessKey ? {
        access_key: accessKey,
        subject: inquiry.subject,
        name: String(data.name).trim(),
        email: inquiry.email,
        organization: String(data.org ?? "").trim(),
        message: String(data.message).trim(),
        botcheck: Boolean(data.website),
      } : data;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const result = response.ok ? await response.json() : null;
      if (accessKey ? result?.success === true : result?.ok === true) {
        trackConversion("inquiry_accepted", { inquiry_type: String(data.type) });
        setSent(true);
        return;
      }
      if (response.status === 401) {
        setStatus("Your member session expired. Sign in again in your member account, then retry.");
        return;
      }
      if (response.status === 429) {
        setStatus("Too many attempts. Please try again later.");
        return;
      }
      if (!accessKey && response.status === 400) {
        setStatus("Please check your entries and try again.");
        return;
      }
      if (response.status === 503) {
        setStatus("Sending is temporarily unavailable. Copy your message before leaving this page.");
        return;
      }
      throw Error();
    } catch {
      setStatus(
        "We couldn’t confirm submission. Your draft is still here. Please try again in a moment.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (sent)
    return (
      <section
        role="status"
        className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-6"
      >
        <h2 className="text-xl font-bold text-teal-950">Inquiry submitted</h2>
        <p className="mt-2">
          Our email service accepted your message for delivery to the editorial
          team. Replies will go to the address you provided.
        </p>
        <button
          className="mt-4 font-semibold underline"
          onClick={() => setSent(false)}
        >
          Start another inquiry
        </button>
      </section>
    );
  return (
    <form
      key={type + initial}
      method="post"
      action="/api/collaborate"
      onSubmit={submit}
      onChange={() => {
        setStatus("");
        setManual("");
      }}
      className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7"
    >
      <h2 className="mb-2 text-xl font-bold text-slate-950">{enabled ? (shortlist ? "Request a CDMO shortlist" : "Send an inquiry") : "Prepare a draft"}</h2>
      <p className="mb-5 text-sm leading-6 text-slate-700">
        {enabled ? "The editorial team will use your email address to reply." : "Online submissions are closed for now. You can copy a draft to your device and return later to send it. This page does not save drafts."}
      </p>
      <noscript>Enable JavaScript to use this form.</noscript>
      <fieldset
        disabled={!ready || busy}
        className="space-y-5 font-semibold text-slate-800"
      >
        {shortlist ? <input type="hidden" name="type" value="shortlist"/> : <label className="block">
          Inquiry type
          <select name="type" className={field} defaultValue={type}>
            {topics.filter(([v])=>v!=="shortlist").map(([v, l]) => (
              <option value={v} key={v}>
                {l}
              </option>
            ))}
          </select>
        </label>}
        {enabled && <>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            Name
            <input
              name="name"
              maxLength={100}
              required
              autoComplete="name"
              className={field}
            />
          </label>
          <label>
            Reply email
            <input
              type="email"
              name="email"
              maxLength={254}
              required
              autoComplete="email"
              className={field}
            />
          </label>
        </div>
        <label className="block">
          Organization{" "}
          <span className="font-normal text-slate-500">(optional)</span>
          <input
            className={field}
            name="org"
            maxLength={150}
            autoComplete="organization"
          />
        </label>
        <input
          name="website"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className="hidden"
        />
        </>}
        {shortlist && <div className="grid gap-4 sm:grid-cols-2">
          {[
            {name:"modality",label:"Therapeutic modality",options:["Ex vivo cell therapy","In vivo cell therapy","Gene therapy","Other / undecided"]},
            {name:"stage",label:"Development stage",options:["Preclinical","Early clinical","Pivotal / late clinical","Commercial","Undecided"]},
            {name:"scope",label:"Required service scope",options:["Process development","GMP manufacturing","Analytical / testing","End-to-end services","Other / undecided"]},
            {name:"region",label:"Preferred geography",options:["United States","Europe / UK","Asia","No preference","Other"]},
          ].map(f => <label key={f.name} className="block">{f.label}<select name={f.name} className={field} required defaultValue=""><option value="" disabled>Select an option</option>{f.options.map(o => <option key={o}>{o}</option>)}</select></label>)}
          <label>Target start window<input name="timeline" className={field} maxLength={100} required placeholder="e.g. Q3 2027"/></label>
          <label>Estimated requirements (optional)<input name="capacity" className={field} maxLength={150} placeholder="High-level scope only"/></label>
          <label>Budget range (optional)<input name="budget" className={field} maxLength={100}/></label>
          <label>Companies of interest (optional)<input name="companies" className={field} maxLength={500} defaultValue={(params.get("companies") ?? "").slice(0,500)}/></label>
        </div>}
        <label className="block">
          {shortlist ? "Additional non-confidential details (optional)" : "What would you like to discuss?"}
          <textarea
            name="message"
            className={field}
            required={!shortlist}
            rows={shortlist ? 4 : 6}
            maxLength={shortlist ? 1200 : 3000}
            defaultValue={shortlist ? "" : initial}
            placeholder="Share your question and the next step you have in mind."
          />
        </label>
        <p className="text-sm font-normal leading-6 text-slate-600">
          Please omit confidential, proprietary and patient information.{" "}
          {enabled
            ? `Your message goes to the editorial team via ${accessKey ? "Web3Forms" : "Resend"}. This does not subscribe you to the newsletter. `
            : ""}
          <a href="/privacy" className="text-teal-800 underline">
            Privacy notice
          </a>
        </p>
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-teal-800 px-6 py-3 text-base text-white hover:bg-teal-900 disabled:opacity-60 sm:w-auto"
        >
          {busy ? "Sending…" : enabled ? (shortlist ? "Send shortlist request" : "Send inquiry") : "Copy draft"}
        </button>
      </fieldset>
      <p className="mt-3 text-sm text-slate-800" role="status" aria-live="polite">
        {status}
      </p>
      {manual && (
        <textarea
          aria-label="Copy this draft"
          readOnly
          className={field}
          rows={6}
          value={manual}
        />
      )}
    </form>
  );
}
