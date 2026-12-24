import { fitCanvas, reducedMotion } from './motion';

const STITCH = 13;
const GAP = 7;
const LIFE = 2600;
const COLORS = ['#e23d5b', '#1d5fa8', '#f0a21c', '#2f8f5b'];

/** Sews a line of stitches behind the pointer. */
export function startThread(tile: HTMLElement, canvas: HTMLCanvasElement): void {
  if (reducedMotion.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const context = canvas.getContext('2d')!;
  const stitches: { from: [number, number]; to: [number, number]; color: string; born: number }[] = [];
  let needle: [number, number] | null = null;
  let color = 0;
  let frame = 0;
  let width = 0;
  let height = 0;

  fitCanvas(canvas, (w, h, ratio) => {
    width = w;
    height = h;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  });

  const draw = (now: number) => {
    context.clearRect(0, 0, width, height);
    context.lineCap = 'round';
    context.lineWidth = 4.5;
    while (stitches.length && now - stitches[0].born > LIFE) stitches.shift();
    for (const { from, to, color, born } of stitches) {
      context.globalAlpha = Math.min(1, (LIFE - (now - born)) / 700);
      context.strokeStyle = color;
      context.beginPath();
      context.moveTo(...from);
      context.lineTo(...to);
      context.stroke();
    }
    frame = stitches.length ? requestAnimationFrame(draw) : 0;
  };

  tile.addEventListener('pointerenter', () => {
    needle = null;
    color = (color + 1) % COLORS.length;
  });
  tile.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    const point: [number, number] = [event.clientX - box.left, event.clientY - box.top];
    needle ??= point;
    for (;;) {
      const [dx, dy] = [point[0] - needle[0], point[1] - needle[1]];
      const distance = Math.hypot(dx, dy);
      if (distance < STITCH + GAP) break;
      const at = (length: number): [number, number] => [needle![0] + (dx / distance) * length, needle![1] + (dy / distance) * length];
      stitches.push({ from: needle, to: at(STITCH), color: COLORS[color], born: performance.now() });
      needle = at(STITCH + GAP);
    }
    if (!frame) frame = requestAnimationFrame(draw);
  });
}
