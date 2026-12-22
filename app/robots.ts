import type { MetadataRoute } from "next";
import { SITE } from "@/lib/editorial";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: SITE + "/sitemap.xml" };
}
