import { localizedUrls } from "@/lib/seo";
import HomePage from "@/components/HomePage";
export const metadata = { alternates: localizedUrls() };
export default function Page() {return <HomePage lang="en" />;}
