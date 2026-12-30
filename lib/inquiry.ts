export const topics = [
  ["biotech", "CDMO / biotech"],
  ["supplier", "Supplier / technology provider"],
  ["sponsorship", "Sponsorship"],
  ["directory", "CDMO directory update"],
  ["shortlist", "CDMO shortlist request"],
  ["clinical-intelligence", "Clinical intelligence inquiry"],
  ["research", "Research / strategic partner"],
  ["toolkit", "Educational toolkit"],
  ["editorial", "Editorial / correction"],
] as const;
export const resources = [
  "LVV transfer checklist",
  "CDMO scorecard",
  "CMC risk matrix",
  "Process characterization study plan",
  "AI-CMC documentation workflow",
];
export const validEmail = (v: string) =>
  v.length <= 254 &&
  /^[A-Za-z0-9_+.'%-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(v);
export function parseInquiry(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const read = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const topic = topics.find(([id]) => id === data.type)?.[1];
  const name = read("name"),
    email = read("email"),
    org = read("org"),
    message = read("message");
  if (
    !topic ||
    !name ||
    name.length > 100 ||
    org.length > 150 ||
    /[\r\n]/.test(name + org) ||
    !validEmail(email) ||
    !message ||
    message.length > 3000 ||
    data.website
  )
    return null;
  return {
    type: data.type,
    email,
    subject: "LentivirusVector.com inquiry | " + topic,
    text: [
      topic,
      "Name: " + name,
      "Reply to: " + email,
      org ? "Organization: " + org : "",
      "",
      message,
    ].join("\n"),
  };
}
