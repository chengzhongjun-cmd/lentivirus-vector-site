import "server-only";
import { createHash } from "node:crypto";
import studies from "@/lib/clinical-studies.json";
export const alertPrograms = [...new Set(studies.map(s => s.program))].sort();
export function clinicalFingerprint(program: string) {
  const rows = studies.filter(s => program === "all" || s.program === program);
  return createHash("sha256").update(JSON.stringify(rows.map(r => JSON.stringify(r)).sort())).digest("hex");
}
