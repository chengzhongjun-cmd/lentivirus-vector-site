export const criteria = [
  { name: "LVV platform experience", weight: 15, evidence: "Relevant vector platforms, project history and manufacturing stage." },
  { name: "cGMP and regulatory track record", weight: 15, evidence: "GMP scope, regulatory inspection history and relevant submissions." },
  { name: "Manufacturing capacity & availability", weight: 12, evidence: "Qualified production scale, equipment fit and confirmed manufacturing slots." },
  { name: "Process development capabilities", weight: 12, evidence: "Upstream, downstream, formulation and scale-up expertise." },
  { name: "Analytical & potency testing", weight: 10, evidence: "Product-specific potency, characterization and release methods." },
  { name: "Manufacturing cost", weight: 10, evidence: "Comparable quote scope, cost per usable output and excluded charges." },
  { name: "Technology transfer readiness", weight: 8, evidence: "Transfer plan, receiving-site readiness and engineering runs." },
  { name: "Quality systems & compliance", weight: 8, evidence: "Audit results, deviations, CAPA, data integrity and change control." },
  { name: "Project timeline", weight: 5, evidence: "Credible milestones, lead times and schedule contingencies." },
  { name: "Commercial flexibility & IP", weight: 5, evidence: "Contract terms, IP rights, supply commitments and governance." },
];

export function defaultAssessment() {
  return {
    count: 5,
    names: ["CDMO A", "CDMO B", "CDMO C", "CDMO D", "CDMO E"],
    weights: criteria.map(c => c.weight),
    scores: [
      [5,5,4,5,4,3,4,5,3,4],
      [4,5,5,4,5,3,5,5,4,3],
      [4,4,3,5,4,5,4,4,4,5],
      [3,4,4,3,3,5,3,4,5,4],
      [5,4,4,4,5,3,4,4,4,4],
    ],
  };
}

export type Assessment = ReturnType<typeof defaultAssessment>;

// Zero represents pending (not a rating); zero-weight criteria may remain pending.
export function blankAssessment(): Assessment {
  const a = defaultAssessment();
  return { ...a, count: 3, scores: a.scores.map(row => row.map(() => 0)) };
}

export function scoreAssessment(a: Assessment) {
  const totalWeight = a.weights.reduce((sum, w) => sum + w, 0);
  // Integer weighted sums avoid false tie-breaking due to floating-point rounding.
  const results = a.scores.slice(0, a.count).map((scores, i) => {
    const points = scores.reduce((sum, score, j) => sum + score * a.weights[j], 0);
    const complete = scores.every((score, j) => a.weights[j] === 0 || score >= 1);
    return { i, points, score: totalWeight > 0 && complete ? points / (5 * totalWeight) * 100 : null };
  });
  const ranking = totalWeight > 0 ? results.filter(r => r.score !== null).sort((a, b) => b.points - a.points || a.i - b.i) : [];
  return { totalWeight, results, ranking };
}

function csvCell(value: string | number) {
  // Escape quotes and protect user-entered names from spreadsheet formula execution.
  let s = String(value);
  if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
}

export function assessmentCsv(a: Assessment) {
  const { results, totalWeight } = scoreAssessment(a);
  const rows: (string | number)[][] = [
    ["CDMO assessment (verify all scores; pending is not a rating)"],
    ["Criterion", "Weight", ...a.names.slice(0, a.count)],
    ...criteria.map((c, i) => [c.name, a.weights[i], ...a.scores.slice(0, a.count).map(s => s[i] || "Pending")]),
    ["Total score / 100", totalWeight, ...results.map(r => r.score === null ? "Not calculated" : r.score.toFixed(1))],
  ];
  return rows.map(row => row.map(csvCell).join(",")).join("\r\n");
}
