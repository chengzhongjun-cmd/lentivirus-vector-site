import { Breadcrumbs } from "@/components/SeoMarkup";
import NewsletterSignup from "@/components/NewsletterSignup";
import Tracker from "@/components/ClinicalTracker";
export const metadata = {
  title: "In vivo CAR-T clinical tracker | LentivirusVector.com",
  description:
    "Track reported in vivo CAR-T clinical programs by sponsor and target. Review dose levels, response, follow-up, safety and original public disclosures.",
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
        Reviewed December 22, 2026 · Selected human studies in relapsed or
        refractory lymphoma and multiple myeloma. Each row represents a report.
        The JY231 report pools three patients from two trials and counts them once.
        Expand a program for safety, follow-up and earlier reports.
      </p>
      <Tracker />
      <p className="mt-6 text-sm text-slate-600">
        The editorial team reviewed journal reports, ASH abstracts, sponsor
        disclosures and conference coverage. Dates identify publications or
        presentations. Study cutoffs appear separately. Unverified fields and
        omitted endpoints do not imply zero events. Read the{" "}
        <a
          href="/articles/in-vivo-car-t-clinical-results-2026"
          className="underline"
        >
          earlier clinical analysis
        </a>
        .
      </p>
    </main>
    <NewsletterSignup context="tracker" />
    </>
  );
}
