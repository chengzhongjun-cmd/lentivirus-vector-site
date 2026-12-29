"use client";
import { useState } from "react";
import rows from "@/lib/clinical-studies.json";

type Study = (typeof rows)[number];
function download(data: Study[]) {
  const fields = Object.keys(rows[0]) as (keyof Study)[];
  const quote = (value: string | number) =>
    '"' + String(value).replaceAll('"', '""') + '"';
  const csv = [
    fields.join(","),
    ...data.map((row) => fields.map((k) => quote(row[k])).join(",")),
  ].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = "in-vivo-car-t-reports-2026-12-29.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
const options = ["category", "target", "disease", "evidence"] as const;
const control =
  "block mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 font-normal text-slate-900";
const max = Math.max(...rows.map((r) => r.n));
export default function Tracker() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    target: "",
    disease: "",
    evidence: "",
  });
  const [sort, setSort] = useState("Newest");
  const data = rows
    .filter(
      (r) =>
        options.every((k) => !filters[k] || filters[k] === r[k]) &&
        [r.program, r.sponsor, r.trial, r.platform, r.target, r.disease, r.phase]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Largest cohort"
        ? b.n - a.n
        : sort === "Program A–Z"
          ? a.program.localeCompare(b.program)
          : b.date.localeCompare(a.date),
    );
  const count = new Set(data.map((r) => r.program)).size;
  return (
    <section
      aria-label="Clinical evidence"
      className="mt-8 text-sm text-slate-800"
    >
      <div className="rounded-2xl bg-slate-100 p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 font-semibold">
          <label>
            Search
            <input
              type="search"
              className={control}
              value={query}
              placeholder="Program, sponsor or ID"
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {options.map((k) => (
            <label key={k}>
              {k === "category"
                ? "Therapeutic area"
                : k === "target"
                ? "Target combination"
                : k === "disease"
                  ? "Indication"
                  : "Source type"}
              <select
                className={control}
                value={filters[k]}
                onChange={(e) =>
                  setFilters({ ...filters, [k]: e.target.value })
                }
              >
                <option value="">All</option>
                {Array.from(new Set(rows.map((r) => r[k])))
                  .sort()
                  .map((v) => (
                    <option key={v}>{v}</option>
                  ))}
              </select>
            </label>
          ))}
          <label>
            Sort by
            <select
              className={control}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {["Newest", "Largest cohort", "Program A–Z"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span aria-live="polite" className="font-semibold">
            {count} {count === 1 ? "program" : "programs"} · {data.length}{" "}
            {data.length === 1 ? "report" : "reports"}
          </span>
          <button
            className="underline"
            onClick={() => {
              setQuery("");
              setFilters({ category: "", target: "", disease: "", evidence: "" });
              setSort("Newest");
            }}
          >
            Reset
          </button>
          <button
            disabled={!data.length}
            onClick={() => download(data)}
            className="ml-auto rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white disabled:opacity-50"
          >
            Export filtered CSV
          </button>
          <a href="/collaborate?type=clinical-intelligence" className="rounded-lg border border-teal-700 bg-white px-3 py-2 font-semibold text-teal-900 hover:bg-teal-50">Request clinical intelligence</a>
        </div>
      </div>
      <p className="my-5 leading-6">
        Bars show reported cohort size on a fixed 0–{max} scale. Response
        denominators may be smaller. Differences in eligibility, dose units,
        response criteria and follow-up prevent head-to-head comparisons. Autoimmune endpoints are not oncology response rates. Reports may contain overlapping cohorts; do not sum patient counts.
      </p>
      <div className="hidden lg:grid grid-cols-[1.3fr_1.1fr_.8fr_1.6fr_1fr] gap-4 px-5 py-3 text-xs uppercase tracking-wide text-slate-600 font-semibold">
        {["Program", "Target", "Cohort", "Reported outcomes", "Disclosure"].map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {!data.length && (
        <p>No matches. Reset filters or try a shorter search.</p>
      )}
      {data.map((r) => (
        <details
          key={[r.program, r.trial, r.date, r.disease].join("|")}
          className="group mb-3 rounded-xl border border-slate-200 open:border-teal-700"
        >
          <summary className="grid cursor-pointer list-none grid-cols-2 items-center gap-4 p-5 lg:grid-cols-[1.3fr_1.1fr_.8fr_1.6fr_1fr] hover:bg-slate-50">
            <span>
              <strong className="block text-base text-teal-800">
                {r.program}
              </strong>
              {r.sponsor}
            </span>
            <span>
              <strong className="block">{r.target}</strong>
              {r.disease}
              <span className="block text-xs text-slate-500">{r.category}</span>
            </span>
            <span className="font-semibold">
              n = {r.n}
              <span
                aria-hidden="true"
                className="mt-2 block h-2 rounded bg-slate-100"
              >
                <span
                  className="block h-full rounded bg-teal-600"
                  style={{ width: (100 * r.n) / max + "%" }}
                />
              </span>
            </span>
            <span>{r.response}</span>
            <span>
              {r.date}
              <span className="block text-slate-600">{r.evidence}</span>
              <span className="text-teal-800 font-semibold group-open:hidden">
                Details +
              </span>
              <span className="hidden text-teal-800 font-semibold group-open:inline">
                Close −
              </span>
            </span>
          </summary>
          <div className="border-t border-slate-200 bg-slate-50 p-5 leading-6">
            <dl className="grid gap-4 sm:grid-cols-2">
              {Object.entries({
                "Trial registration": r.trial,
                "Data cutoff": r.cutoff,
                "Study and platform": r.phase + " · " + r.platform,
                "Reported dose": r.dose,
                "Follow-up and response depth": r.durability,
                "Safety highlights": r.safety,
                "Earlier evidence": r.history,
              }).map(
                ([k, v]) =>
                  v && (
                    <div key={k}>
                      <dt className="font-semibold">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ),
              )}
            </dl>
            <div className="mt-4 flex flex-wrap gap-5 font-semibold text-teal-800 underline">
              <a href={r.source} target="_blank" rel="noreferrer">
                Read disclosure ↗
              </a>
              {r.otherSource && (
                <a href={r.otherSource} target="_blank" rel="noreferrer">
                  Additional source ↗
                </a>
              )}
              {r.trial.split("; ").filter(id => /^NCT\d{8}$/.test(id)).map(id => (
                <a key={id}
                  href={"https://clinicaltrials.gov/study/" + id}
                  target="_blank"
                  rel="noreferrer"
                >
                  {id} ↗
                </a>
              ))}
            </div>
          </div>
        </details>
      ))}
      <p className="mt-6 leading-6 text-slate-600">
        ORR = overall response rate · CR = complete response · sCR = stringent
        CR · MRD = measurable residual disease · PFS = progression-free survival
        · DL = dose level · CRS = cytokine release syndrome · ICANS = immune
        effector cell-associated neurotoxicity syndrome.
      </p>
    </section>
  );
}
