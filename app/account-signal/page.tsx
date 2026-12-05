import { redirect } from "next/navigation";
import { robotsNoindex } from "@/lib/indexing";
export const metadata = { robots: robotsNoindex };
export default function AccountSignalPage() {
  redirect("/work/account-intelligence");
}
