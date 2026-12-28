/** Shared editorial language for public-source directories and exports. */
export const publicUnknown = "Not established in reviewed public sources";
export const publicEvidenceBasis = "Public-source review; not supplier-confirmed or independently audited";
export const publicEvidenceNotice = "Public-source listings are screening evidence, not a supplier endorsement, regulatory qualification, quality audit or confirmation of current manufacturing availability. Missing evidence does not establish absence of a capability.";
export const methodologyPath = "/terms#editorial-methodology";
export const usCategoryLabels: Record<string,string> = {
  Site:"U.S. manufacturing-linked record", Network:"Network offering; local site unconfirmed", Institution:"Institutional record",
  Research:"Research record", Historical:"Historical record; current scope unconfirmed", Review:"Pending further review"
};
export const regionalStatusLabels: Record<string,string> = {
  listed:"Publicly documented offering", documented:"Publicly documented offering", emerging:"Announced / emerging offering",
  institutional:"Institutional record", watchlist:"Historical / further review"
};
export const trackRecordLabel = (v?:string) => v==="GMP production" ? "Reported GMP production experience" :
  v==="Named clinical program" ? "Reported named clinical program" :
  v==="Commercial supply" ? "Reported commercial supply experience" : publicUnknown;
export const stageLabel = (v?:string[]) => v?.length ? v.map(s=>s==="Clinical"?"Clinical service reported":"Commercial service reported").join(" / ") : publicUnknown;
export const publicValue = (value?:string|null) => !value || value==="Not established" || value==="Not publicly disclosed" ? publicUnknown : value;
export function csvCell(value: unknown) {
  let s=String(value??"");
  if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(s)) s="'"+s;
  return '"'+s.replaceAll('"','""')+'"';
}
