export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Calls `draw` on every frame, but only while the element is on screen and the tab is visible. */
export function whileVisible(element: Element, draw: (seconds: number, delta: number) => void): void {
  let frame = 0;
  let visible = false;
  let last = 0;

  const tick = (now: number) => {
    // The first frame can carry a timestamp from before `last` was read.
    draw(now / 1000, Math.min(Math.max(now - last, 0) / 1000, 0.05));
    last = now;
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(element);
  document.addEventListener('visibilitychange', update);
}

export function onceVisible(element: Element, run: () => void, threshold = 0.4): void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      run();
    },
    { threshold },
  );
  observer.observe(element);
}

/** Matches the canvas to its size on screen. Returns the pixel ratio, and calls back on each resize. */
export function fitCanvas(canvas: HTMLCanvasElement, onResize: (width: number, height: number, ratio: number) => void): void {
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    canvas.width = Math.round(clientWidth * ratio);
    canvas.height = Math.round(clientHeight * ratio);
    onResize(clientWidth, clientHeight, ratio);
  }).observe(canvas);
}
