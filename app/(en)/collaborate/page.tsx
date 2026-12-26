import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { mailSettings } from "@/lib/inquiryDelivery";
import { connection } from "next/server";

export const metadata = {
  title: "Collaboration & contact | LentivirusVector.com",
  description: "Contact the editorial team about collaborations, sponsorships, educational resources and corrections to articles or the U.S. CDMO directory.",
  alternates: { canonical: "/collaborate" },
};

export default async function Page() {
  await connection();
  const enabled = Boolean(mailSettings());
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-widest text-teal-800">LentivirusVector.com editorial team</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Collaboration &amp; contact</h1>
      <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
        Propose a partnership, request a resource or suggest a correction to an article or directory listing.
      </p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.65fr_1fr]">
        <InquiryForm enabled={enabled} />
        <aside className="space-y-6 text-sm leading-6 text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="font-semibold text-slate-950">Looking to stay informed rather than send an inquiry?</p>
            <Link href="/#newsletter" className="mt-2 inline-block font-semibold text-teal-800 underline underline-offset-4">Subscribe to Viral Vector Intelligence →</Link>
          </div>
          <h2 className="text-xl font-bold text-slate-950">What to include</h2>
          <section>
            <h3 className="font-bold text-slate-900">Research &amp; partnerships</h3>
            <p>Describe your organization, the question you want to explore and how you would like to work together.</p>
          </section>
          <section>
            <h3 className="font-bold text-slate-900">Sponsorships</h3>
            <p>Share your intended audience, format and timing. Sponsorship inquiries are separate from editorial decisions.</p>
          </section>
          <section>
            <h3 className="font-bold text-slate-900">Corrections &amp; directory updates</h3>
            <p>Include the article link or organization name, the proposed change and a public source we can check.</p>
          </section>
          <nav aria-label="Related resources" className="flex flex-col items-start gap-3 border-t border-slate-200 pt-5 font-semibold text-teal-800 underline underline-offset-4">
            <Link href="/directory/lentiviral-vector-cdmo">Global lentivirus CDMO directory</Link>
            <Link href="/#toolbox">Educational resources</Link>
            <Link href="/about">Editorial policy</Link>
          </nav>
        </aside>
      </div>
    </main>
  );
}
