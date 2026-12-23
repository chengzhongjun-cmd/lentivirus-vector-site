"use client";
import Link from "next/link";
const previews = [
 ["Review process description and knowledge package","Confirm receiving-site equipment and material availability","Check analytical transfer, training and change control","Agree acceptance criteria and escalation ownership"],
 ["Quality-system scope and audit history","Facility capacity and equipment compatibility","Analytical and supply-chain capabilities","Contract governance and escalation process"],
 ["Risk statement and evidence source","Severity, likelihood and detection rationale","Mitigation owner and due date"],
 ["Study objective and stage-appropriate scope","Evidence inventory and decision criteria","Review and approval responsibilities"],
 ["Source provenance and access controls","Human review and approval gate","Version history and document traceability"],
];
export default function Toolbox({lang,titles}:{lang:"en"|"zh";titles:readonly string[]}) {
 const zh=lang==="zh";
 return <div className="space-y-3">{titles.map((title,i)=><details key={title} className="rounded-2xl border border-slate-200 bg-white p-5"><summary className="cursor-pointer font-semibold">{title} <span className="ml-2 text-sm font-normal text-teal-800">{i===0?(zh?"免费下载":"Free download"):i===1?(zh?"交互式评分（英文）":"Interactive scorecard"):(zh?"英文预览":"Preview")}</span></summary><ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">{previews[i].map(v=><li key={v} lang="en">{v}</li>)}</ul>{i===0?<a href="/toolkit/lvv-tech-transfer-checklist.csv" download className="mt-4 inline-block font-semibold text-teal-800 underline">{zh?"下载 CSV（英文）":"Download CSV checklist"}</a>:i===1?<Link href="/tools/cdmo-scorecard" className="mt-4 inline-block font-semibold text-teal-800 underline">{zh?"打开 CDMO 评分工具（英文）":"Open CDMO selection scorecard"}</Link>:<a href={"/collaborate?type=toolkit&resource="+i} className="mt-4 inline-block font-semibold text-teal-800 underline">{zh?"申请完整模板":"Request full template"}</a>}</details>)}</div>;
}
