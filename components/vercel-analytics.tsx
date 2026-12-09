"use client";

import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isReviewedPublicPage } from "@/lib/analytics-routes";
import { observePageEngagement } from "@/lib/page-engagement";
import { filterVercelEvent, isOptedOut } from "@/lib/vercel-analytics";

export function VercelAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!pathname || !isReviewedPublicPage(url)) return;
    return observePageEngagement(pathname, (seconds) => {
      if (!isOptedOut(new URL(window.location.href))) {
        track(`page_visible_${seconds}s`, { page: pathname });
      }
    });
  }, [pathname]);

  return <Analytics beforeSend={(event) => filterVercelEvent(event)} />;
}
