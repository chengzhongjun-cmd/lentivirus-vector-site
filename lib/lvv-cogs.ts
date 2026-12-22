export type CogsInputs = {
  volume: string; titer: string; recovery: string; retention: string;
  dose: string; release: string; cost: string; failedCost: string;
};

export const initialInputs: CogsInputs = {
  volume: "", titer: "", recovery: "", retention: "100",
  dose: "2e9", release: "", cost: "835000", failedCost: "100",
};

export function calculateCogs(input: CogsInputs) {
  const fields = Object.keys(initialInputs) as (keyof CogsInputs)[];
  if (fields.some(k => input[k].trim() === "")) return { status: "incomplete" } as const;
  const { volume, titer, recovery, retention, dose, release, cost, failedCost } =
    Object.fromEntries(fields.map(k => [k, Number(input[k].replaceAll(",", ""))])) as Record<keyof CogsInputs, number>;
  if (![volume,titer,recovery,retention,dose,release,cost,failedCost].every(Number.isFinite)
      || [volume,titer,dose,cost].some(n => n <= 0)
      || [recovery,retention,release,failedCost].some(n => n < 0 || n > 100)) {
    return { status: "invalid" } as const;
  }
  const harvest = volume * 1000 * titer;
  const afterDsp = harvest * recovery / 100;
  const usable = afterDsp * retention / 100;
  const p = release / 100;
  const fullDoses = Math.floor(usable / dose);
  const expectedDoses = fullDoses * p;
  const expectedTU = usable * p;
  const expectedCost = cost * p + cost * (1-p) * failedCost / 100;
  if (![harvest,afterDsp,usable,fullDoses,expectedDoses,expectedTU,expectedCost].every(Number.isFinite)
      || !Number.isSafeInteger(fullDoses)) return {status:"invalid"} as const;
  const perDose = expectedDoses > 0 ? expectedCost / expectedDoses : null;
  const perBillion = expectedTU > 0 ? expectedCost / expectedTU * 1e9 : null;
  if ((perDose !== null && !Number.isFinite(perDose)) || (perBillion !== null && !Number.isFinite(perBillion))) return {status:"invalid"} as const;
  return { status:"ready", harvest, afterDsp, usable, fullDoses, expectedDoses, expectedTU, expectedCost, perDose, perBillion } as const;
}
