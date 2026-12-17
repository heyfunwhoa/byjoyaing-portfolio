"use client";

import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isReviewedVercelPublicPage } from "@/lib/analytics-routes";
import { socialProfiles } from "@/lib/portfolio/external-links";
import { observePageEngagement } from "@/lib/page-engagement";
import { filterSpeedInsightsEvent, filterVercelEvent, isOptedOut, isWorkProject } from "@/lib/vercel-analytics";

export function VercelAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!pathname || !isReviewedVercelPublicPage(url)) return;
    return observePageEngagement(pathname, (seconds) => {
      if (!isOptedOut(new URL(window.location.href))) {
        track(`page_visible_${seconds}s`, { page: pathname });
      }
    });
  }, [pathname]);

  useEffect(() => {
    if (!pathname || !isReviewedVercelPublicPage(new URL(window.location.href))) return;
    let coachingOpened = false;
    function onSelection(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      const url = new URL(window.location.href);
      if (url.pathname !== pathname || !isReviewedVercelPublicPage(url) || isOptedOut(url)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      const profile = anchor && socialProfiles.find((item) => item.href === anchor.href);
      if (profile) track("social_profile_opened", { page: pathname, profile: profile.id });

      const control = event.target.closest<HTMLElement>("[data-work-project]");
      if (pathname !== "/experience" || !control) return;
      if (event.type === "auxclick" && !(control instanceof HTMLAnchorElement)) return;
      const project = control.dataset.workProject;
      if (isWorkProject(project)) track("project_opened", { page: "/experience", project });
    }
    function onCoachingReveal(event: Event) {
      if (pathname !== "/field-notes/sales-coaching" || coachingOpened ||
          !(event.target instanceof HTMLDetailsElement) || !event.target.open ||
          !event.target.hasAttribute("data-coaching-reveal")) return;
      const url = new URL(window.location.href);
      if (url.pathname !== pathname || !isReviewedVercelPublicPage(url) || isOptedOut(url)) return;
      coachingOpened = true;
      track("coaching_notes_opened", { page: pathname });
    }
    document.addEventListener("click", onSelection, true);
    document.addEventListener("auxclick", onSelection, true);
    document.addEventListener("toggle", onCoachingReveal, true);
    return () => {
      document.removeEventListener("click", onSelection, true);
      document.removeEventListener("auxclick", onSelection, true);
      document.removeEventListener("toggle", onCoachingReveal, true);
    };
  }, [pathname]);

  return (
    <>
      <Analytics beforeSend={(event) => filterVercelEvent(event)} />
      <SpeedInsights beforeSend={(event) => filterSpeedInsightsEvent(event)} />
    </>
  );
}
