import { Breadcrumbs } from "@/components/SeoMarkup";
import NewsletterSignup from "@/components/NewsletterSignup";
import Tracker from "@/components/ClinicalTracker";
export const metadata = {
  title: "In vivo CAR-T clinical tracker | LentivirusVector.com",
  description:
    "Track reported in vivo CAR-T clinical programs across oncology and autoimmune indications by sponsor and target. Review cohort outcomes, follow-up, safety and original public disclosures.",
  alternates: { canonical: "/tracker" },
};
export default function Page() {
  return (
    <>
    <main className="mx-auto max-w-7xl px-6 py-16">
    <Breadcrumbs items={[{"name": "In vivo CAR-T clinical tracker", "path": "/tracker"}]} />
      <h1 className="text-4xl font-bold tracking-tight">
        In vivo CAR-T clinical & platform tracker
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-600">
        Reviewed December 29, 2026 · Selected human studies in oncology and autoimmune disease. Each row represents a disclosure, not necessarily an independent cohort. Expand a report for safety, follow-up and original sources.
      </p>
      <aside className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm leading-6 text-slate-800">
        <h2 className="font-semibold text-teal-900">New in the December 29 review</h2>
        <p className="mt-2">Five additional reports: Tempest TPST-4903 and TPST-1617 (December 16), Umoja UB-VV410 (ASH), JY231 in systemic sclerosis (ACR), and IASO206 (IMS). Select the therapeutic area to view oncology or autoimmune evidence separately. Earlier disclosures remain available.</p>
      </aside>
      <Tracker />
      <p className="mt-6 text-sm text-slate-600">
        The editorial team reviewed journal reports, ASH abstracts, sponsor
        disclosures and conference coverage, including ACR and IMS. Dates identify publications or
        presentations. Study cutoffs appear separately. Unverified fields and
        omitted endpoints do not imply zero events. Read the{" "}
        <a
          href="/articles/in-vivo-car-t-clinical-results-2026"
          className="underline"
        >
          clinical analysis and December update
        </a>
        .
      </p>
    </main>
    <NewsletterSignup context="tracker" />
    </>
  );
}
