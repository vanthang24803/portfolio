import { flushSync } from "react-dom";

/**
 * Applies a change that reflows the page while holding the reader's place:
 * whatever section or row sits under the header stays at the same height.
 */
export function keepPlace(change: () => void, headerHeight = 80) {
  const anchor = [...document.querySelectorAll<HTMLElement>('main section[id], main [id^="work-"], main [id^="education-"]')]
    .filter((el) => el.getBoundingClientRect().top <= headerHeight)
    .pop();
  const before = anchor?.getBoundingClientRect().top;

  flushSync(change);

  const after = anchor && document.getElementById(anchor.id)?.getBoundingClientRect().top;
  if (before !== undefined && after !== undefined) window.scrollBy({ top: after - before, behavior: "instant" });
}
