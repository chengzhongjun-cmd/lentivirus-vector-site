import {SITE,articles} from "@/lib/editorial";
const escape=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export function GET(){
 const items=articles.map(a=>`<item><title>${escape(a.title)}</title><link>${SITE}/articles/${a.slug}</link><guid>${SITE}/articles/${a.slug}</guid><description>${escape(a.summary)}</description>${a.date?"<pubDate>"+new Date(a.date+"T00:00:00Z").toUTCString()+"</pubDate>":""}</item>`).join("");
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>LentivirusVector.com</title><link>${SITE}</link><description>LVV and CGT industrialization analysis</description><language>en</language>${items}</channel></rss>`,{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
