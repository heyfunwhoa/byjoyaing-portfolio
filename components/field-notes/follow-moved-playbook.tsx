"use client";

import { useEffect } from "react";

export function FollowMovedPlaybook() {
  useEffect(() => {
    function followBookmark() {
      const link = document.getElementById(window.location.hash.slice(1));
      if (link instanceof HTMLAnchorElement && link.hasAttribute("data-moved-playbook")) {
        window.location.replace(link.href);
      }
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, []);
  return null;
}
