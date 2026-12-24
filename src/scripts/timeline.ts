import { reducedMotion, whileVisible } from './motion';

/** Fills the line down to the middle of the screen and lights each stop as it goes past. */
export function startTimeline(root: HTMLElement): void {
  if (reducedMotion.matches) return;
  const line = root.querySelector<HTMLElement>('[data-line]')!;
  const stops = [...root.querySelectorAll<HTMLElement>('[data-stop]')];
  let reached = -1;

  root.dataset.live = '';
  whileVisible(root, () => {
    const box = root.getBoundingClientRect();
    const target = Math.round(Math.min(Math.max(innerHeight * 0.62 - box.top, 0), box.height));
    if (target === reached) return;
    reached = target;
    line.style.transform = `scaleY(${target / box.height})`;
    stops.forEach((stop) => stop.toggleAttribute('data-on', stop.offsetTop + 28 <= target));
  });
}
