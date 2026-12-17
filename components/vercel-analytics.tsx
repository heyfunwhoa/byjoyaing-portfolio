"use client";

import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isReviewedPublicPage } from "@/lib/analytics-routes";
import { observePageEngagement } from "@/lib/page-engagement";
import { filterSpeedInsightsEvent, filterVercelEvent, isOptedOut, isWorkProject } from "@/lib/vercel-analytics";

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

  useEffect(() => {
    if (pathname !== "/experience") return;
    function onProjectOpen(event: MouseEvent) {
      const control = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-work-project]") : null;
      if (!control || event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      if (event.type === "auxclick" && !(control instanceof HTMLAnchorElement)) return;
      const url = new URL(window.location.href);
      const project = control.dataset.workProject;
      if (url.pathname === "/experience" && isReviewedPublicPage(url) && !isOptedOut(url) && isWorkProject(project)) {
        track("project_opened", { page: "/experience", project });
      }
    }
    document.addEventListener("click", onProjectOpen, true);
    document.addEventListener("auxclick", onProjectOpen, true);
    return () => {
      document.removeEventListener("click", onProjectOpen, true);
      document.removeEventListener("auxclick", onProjectOpen, true);
    };
  }, [pathname]);

  return (
    <>
      <Analytics beforeSend={(event) => filterVercelEvent(event)} />
      <SpeedInsights beforeSend={(event) => filterSpeedInsightsEvent(event)} />
    </>
  );
}
