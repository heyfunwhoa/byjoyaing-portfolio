/**
 * Thin bar at the top of the viewport that fills as the reader scrolls a long guide.
 * Adopted from the Design Lab "Reading progression" prototype (KRU-399).
 * Pure CSS (scroll-driven animation): no JavaScript, no dependency. Browsers without
 * support render nothing. Decorative: position is also visible from the scrollbar, and
 * it is not a measure of understanding, so it is hidden from assistive technology.
 */
export function ReadingProgress() {
  return <div aria-hidden="true" data-reading-progress className="reading-progress" />;
}
