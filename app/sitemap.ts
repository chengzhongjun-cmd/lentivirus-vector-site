import type {MetadataRoute} from "next";
import {SITE,articles} from "@/lib/editorial";
export default function sitemap():MetadataRoute.Sitemap {
 return [
 {url:SITE,alternates:{languages:{en:SITE,"zh-CN":SITE+"/zh"}}},
 {url:SITE+"/zh",alternates:{languages:{en:SITE,"zh-CN":SITE+"/zh"}}},
 ...["about","collaborate","tracker","outcomes","directory/lentiviral-vector-cdmo","privacy","terms"].map(path=>({url:SITE+"/"+path})),
 ...articles.flatMap(a=>[{url:SITE+"/articles/"+a.slug,lastModified:a.date??undefined},{url:SITE+"/zh/articles/"+a.slug}]),
 ];
}
