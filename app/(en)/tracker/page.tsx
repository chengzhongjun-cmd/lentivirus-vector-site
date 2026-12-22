import Tracker from "@/components/ClinicalTracker";
export const metadata = {
  title: "In vivo CAR-T clinical tracker | LentivirusVector.com",
  description:
    "Filter published clinical program disclosures by target and sponsor.",
  alternates: { canonical: "/tracker" },
};
export default function Page() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        In vivo CAR-T clinical & platform tracker
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-600">
        Reviewed December 20, 2026 · Selected human studies in relapsed or
        refractory lymphoma and multiple myeloma. Each row represents one study.
        Expand a program for safety, follow-up and earlier reports.
      </p>
      <a href="/outcomes" className="mt-4 inline-block font-semibold text-teal-800 underline">Explore U.S. cancer survival and CAR-T trial outcomes →</a>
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
  );
}
