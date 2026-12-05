import { ConnectionCard } from "@/components/connection-card";
import { robotsNoindex } from "@/lib/indexing";
import { completePageMetadata } from "@/lib/page-metadata";

// A reusable work contact card for business cards and event QR codes.
// Kept out of search results so it never sits beside job-search pages.
export const metadata = {
  ...completePageMetadata(
    {
      title: "Connect with Kristen at work",
      description: "Kristen Aing's work contact card. Connect on LinkedIn.",
    },
    "/connect/work",
  ),
  robots: robotsNoindex,
};

export default function WorkConnectPage() {
  return <ConnectionCard variant="work" />;
}
