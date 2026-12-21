"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { topics, resources, parseInquiry } from "@/lib/inquiry";

export default function InquiryForm({ enabled }: { enabled: boolean }) {
  const params = useSearchParams();
  const type =
    topics.find(([id]) => id === params.get("type"))?.[0] ?? "biotech";
  const resource = resources[Number(params.get("resource") ?? -1)];
  const initial =
    type === "toolkit" && resource
      ? "I would like to request the " + resource + "."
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
    const inquiry = parseInquiry(data);
    if (!inquiry) {
      setStatus("Check your name, email address and message, then try again.");
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      if (!enabled) {
        try {
          await navigator.clipboard.writeText(inquiry.text);
          setStatus("Draft copied. Nothing was sent.");
        } catch {
          setManual(inquiry.text);
          setStatus("Select and copy the text below. Nothing was sent.");
        }
        return;
      }
      const response = await fetch("/api/collaborate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json()).ok === true) {
        setSent(true);
        return;
      }
      if (response.status === 429) {
        setStatus("Too many attempts. Wait one minute and try again.");
        return;
      }
      if (response.status === 400) {
        setStatus("Please check your entries and try again.");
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
      onSubmit={submit}
      onChange={() => {
        setStatus("");
        setManual("");
      }}
      className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7"
    >
      {!enabled && (
        <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          Online submissions are temporarily unavailable. You can prepare and
          copy a draft here. It stays in your browser until you copy it.
        </p>
      )}
      <fieldset
        disabled={busy}
        className="space-y-5 font-semibold text-slate-800"
      >
        <label className="block">
          Inquiry type
          <select name="type" className={field} defaultValue={type}>
            {topics.map(([v, l]) => (
              <option value={v} key={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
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
        <label className="block">
          What would you like to discuss?
          <textarea
            name="message"
            className={field}
            required
            rows={6}
            maxLength={3000}
            defaultValue={initial}
            placeholder="Share your question and the next step you have in mind."
          />
        </label>
        <p className="text-sm font-normal leading-6 text-slate-600">
          Please omit confidential, proprietary and patient information.{" "}
          {enabled
            ? "Your message goes to the editorial team via Resend. This does not subscribe you to the newsletter. "
            : ""}
          <a href="/privacy" className="text-teal-800 underline">
            Privacy notice
          </a>
        </p>
        <button
          type="submit"
          className="rounded-lg bg-teal-800 px-6 py-3 text-white hover:bg-teal-900 disabled:opacity-60"
        >
          {busy ? "Working…" : enabled ? "Send inquiry" : "Copy draft"}
        </button>
      </fieldset>
      <p className="mt-3 text-sm text-slate-800" role="status">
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
