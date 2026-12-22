import { localizedUrls } from "@/lib/seo";
import HomePage from "@/components/HomePage";
export const metadata = { alternates: localizedUrls("", true) };
export default function Page() {return <HomePage lang="zh" />;}
