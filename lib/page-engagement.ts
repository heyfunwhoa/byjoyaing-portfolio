const milestones = [30, 60] as const;
type Milestone = (typeof milestones)[number];

/** Start a new measurement for one visit to a pathname. */
export function observePageEngagement(pathname: string, report: (seconds: Milestone) => void) {
  let elapsed = 0;
  let started: number | null = null;
  let timer: number | undefined;
  let next = 0;

  function pause() {
    window.clearTimeout(timer);
    if (started === null) return;
    elapsed += performance.now() - started;
    started = null;

    // A navigation can update the browser URL before React cleans up this visit.
    if (window.location.pathname !== pathname) return;
    while (next < milestones.length && elapsed >= milestones[next] * 1000) {
      report(milestones[next]);
      next += 1;
    }
  }

  function resume() {
    if (started !== null || next === milestones.length || document.visibilityState !== "visible") return;
    if (window.location.pathname !== pathname) return;
    started = performance.now();
    timer = window.setTimeout(sync, milestones[next] * 1000 - elapsed);
  }

  function sync() {
    pause();
    resume();
  }

  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", pause);
  window.addEventListener("pageshow", resume);
  resume();

  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pagehide", pause);
    window.removeEventListener("pageshow", resume);
  };
}
