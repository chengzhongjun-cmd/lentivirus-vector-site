import Dashboard from "./Dashboard";

export const metadata = {
  title: "Cancer Survival & CAR-T Outcomes | LentivirusVector.com",
  description: "Explore five-year relative survival for 16 cancers in U.S. registries, historical estimates and long-term results from three CAR-T trials.",
  alternates: { canonical: "/outcomes" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 text-slate-950 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Clinical data · December 22, 2026</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Cancer survival &amp; CAR-T outcomes</h1>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">Explore survival after diagnosis across U.S. registries or read about people treated in a CAR-T trial. Each view covers a different population. Neither predicts an individual’s prognosis.</p>
      <Dashboard />
      <p className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-600">LentivirusVector.com editorial team · Selected reports, updated manually. For investigational programs, visit the <a className="underline" href="/tracker">in vivo CAR-T tracker</a>.</p>
    </main>
  );
}
