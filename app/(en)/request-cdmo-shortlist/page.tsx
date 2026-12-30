import Link from "next/link";
import { connection } from "next/server";
import { MemberGate } from "@/components/MemberActions";
import InquiryForm from "@/components/InquiryForm";
import { Breadcrumbs } from "@/components/SeoMarkup";
import { mailSettings } from "@/lib/inquiryDelivery";

export const metadata = {
  title: "Request a Lentiviral Vector CDMO Shortlist",
  description: "Share non-confidential project requirements for an LVV manufacturing partner shortlist inquiry, including stage, scope, geography and timeline.",
  alternates: { canonical: "/request-cdmo-shortlist" },
};

export default async function Page() {
  await connection();
  return <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
    <Breadcrumbs items={[{name:"CDMO directory",path:"/directory/lentiviral-vector-cdmo"},{name:"Request a shortlist",path:"/request-cdmo-shortlist"}]}/>
    <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Find the right lentiviral vector CDMO</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Tell us about your program and manufacturing requirements. Submit a shortlist inquiry for review by the LentivirusVector.com editorial team.</p>
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
      <MemberGate><InquiryForm enabled={Boolean(mailSettings())} shortlist/></MemberGate>
      <aside className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-700">
        <h2 className="text-xl font-bold text-slate-950">What to expect</h2>
        <ol className="list-decimal space-y-3 pl-5"><li>Share your non-confidential project requirements.</li><li>If delivery is enabled, the editorial team can review your inquiry and contact you about next steps.</li><li>Evaluate potential providers and independently verify capabilities, availability and qualification.</li></ol>
        <p>Submission does not guarantee a shortlist, manufacturing capacity, or a supplier recommendation. Your inquiry does not subscribe you to the newsletter.</p>
        <nav aria-label="Related resources" className="flex flex-col gap-3 border-t border-slate-200 pt-4 font-semibold text-teal-800 underline">
          <Link href="/directory/lentiviral-vector-cdmo">Global lentiviral vector CDMO directory</Link>
          <Link href="/articles/how-to-select-a-lentiviral-vector-cdmo">How to select a lentiviral vector CDMO</Link>
          <Link href="/tools/cdmo-scorecard">Compare up to five CDMOs</Link>
        </nav>
      </aside>
    </div>
  </main>;
}
