import directory from "./cdmo-directory.json";
import events from "./corporate-events.json";

export const profiles = [...directory.records].sort((a,b) => a.organization.localeCompare(b.organization, "en"));
export type Profile = typeof profiles[number];
export const snapshot = directory.as_of;
export const changes = profiles.filter(p => p.previous_category !== p.category);
export const indexable = (p: Profile) => !["Review","Historical"].includes(p.category);
export const catalog = "/directory/lentiviral-vector-cdmo";
export const labels: Record<string,string> = {
  Site: "Commercial site", Institution: "Institution", Network: "Network only",
  Historical: "Historical record", Review: "Previously unconfirmed", Research: "Research"
};
export const transactions = events.map(e => {
  const profile = profiles.find(p => p.id === e.organizationId);
  if (!profile) throw new Error("Unknown organization " + e.organizationId);
  return {...e, profile};
}).sort((a,b) => b.date.localeCompare(a.date));
