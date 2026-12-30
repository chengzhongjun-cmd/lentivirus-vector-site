export const criteriaCount = 10;
export type AssessmentData = { count: number; names: string[]; weights: number[]; illustrative: boolean[]; scores: number[][] };
export type MemberKind = "comparison" | "shortlist" | "alert";
export type MemberItem = { id: string; kind: MemberKind; title: string; payload: Record<string, unknown>; created_at: string; updated?: boolean };
const isRecord = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const integers = (x: unknown, length: number, min: number, max: number): x is number[] =>
  Array.isArray(x) && x.length === length && x.every(n => Number.isInteger(n) && n >= min && n <= max);
export function validAssessment(x: unknown): x is AssessmentData {
  if (!isRecord(x) || !Number.isInteger(x.count) || Number(x.count) < 2 || Number(x.count) > 5) return false;
  return Array.isArray(x.names) && x.names.length === 5 && x.names.every(n => typeof n === "string" && n.length <= 100)
    && integers(x.weights, criteriaCount, 0, 100)
    && Array.isArray(x.illustrative) && x.illustrative.length === 5 && x.illustrative.every(v => typeof v === "boolean")
    && Array.isArray(x.scores) && x.scores.length === 5 && x.scores.every(s => integers(s, criteriaCount, 0, 5));
}
export function validNames(x: unknown): x is string[] {
  return Array.isArray(x) && x.length >= 1 && x.length <= 30 && x.every(n => typeof n === "string" && n.trim().length > 0 && n.length <= 150);
}
export const validUuid = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v);
