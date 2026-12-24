import solar from '../data/solar.json';
import { fitCanvas, onceVisible, reducedMotion, whileVisible } from './motion';

type Point = [x: number, y: number];

interface County {
  name: string;
  mw: number[];
  ring: Point[];
  centre: Point;
}

const TILT = 0.56;
const TALLEST = 330;
const FIRST_YEAR = 2016;
const first = solar.years.indexOf(FIRST_YEAR);
const years = solar.years.slice(first);
const max = Math.max(...solar.counties.flatMap(({ mw }) => mw));

const counties: County[] = solar.counties.map(({ name, mw, ring }) => {
  const points: Point[] = [];
  for (let i = 0; i < ring.length; i += 2) points.push([ring[i], ring[i + 1]]);
  const centre = points.reduce<Point>(([x, y], point) => [x + point[0] / points.length, y + point[1] / points.length], [0, 0]);
  return { name, mw: mw.slice(first), ring: points, centre };
});

/** From deep green, through orange, to bright yellow. */
const RAMP = [[18, 96, 74], [64, 158, 92], [240, 168, 48], [255, 222, 74]];

function rampColor(share: number, shade: number): string {
  const position = Math.min(Math.max(share, 0), 1) * (RAMP.length - 1);
  const index = Math.min(Math.floor(position), RAMP.length - 2);
  const mixed = RAMP[index].map((value, i) => Math.round((value + (RAMP[index + 1][i] - value) * (position - index)) * shade));
  return `rgb(${mixed.join()})`;
}

function inside([x, y]: Point, ring: Point[]): boolean {
  let result = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) result = !result;
  }
  return result;
}

export function startSolarMap(root: HTMLElement): void {
  const canvas = root.querySelector('canvas')!;
  const context = canvas.getContext('2d')!;
  const slider = root.querySelector<HTMLInputElement>('input[type="range"]')!;
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const yearLabel = root.querySelector<HTMLElement>('[data-year]')!;
  const total = root.querySelector<HTMLElement>('[data-total]')!;
  const top = root.querySelector<HTMLElement>('[data-top]')!;
  const tip = root.querySelector<HTMLElement>('[data-tip]')!;
  const format = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'ca-ES', { useGrouping: true });

  let width = 0;
  let height = 0;
  let year = 0;
  let turn = -0.5;
  let turnTarget = -0.32;
  let playing = false;
  let hovered: County | null = null;
  let dirty = true;
  let tops: { county: County; ring: Point[] }[] = [];

  slider.max = String(years.length - 1);

  const valueAt = ({ mw }: County) => {
    const index = Math.min(Math.floor(year), mw.length - 2);
    return mw[index] + (mw[index + 1] - mw[index]) * (year - index);
  };

  const tipText = (county: County) => `${county.name}, ${format.format(Math.round(valueAt(county)))} MW`;

  const draw = () => {
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    // Keep the whole map in view at any angle.
    let [left, right] = [0, 0];
    for (const { ring } of counties) {
      for (const [x, y] of ring) {
        const across = x * cos - y * sin;
        left = Math.min(left, across);
        right = Math.max(right, across);
      }
    }
    const scale = Math.min(width / (right - left + 20), height / 900);
    const originY = height * 0.6;
    const project = ([x, y]: Point, up: number): Point => [
      width / 2 + (x * cos - y * sin - (left + right) / 2) * scale,
      originY + ((x * sin + y * cos) * TILT - up) * scale,
    ];

    context.clearRect(0, 0, width, height);
    context.lineJoin = 'round';
    context.lineWidth = 0.8;
    tops = [];
    const depth = ({ centre: [x, y] }: County) => x * sin + y * cos;

    for (const county of [...counties].sort((a, b) => depth(a) - depth(b))) {
      const value = valueAt(county);
      const up = 12 + (value / max) * TALLEST;
      const share = Math.sqrt(value / max);
      const bright = county === hovered ? 1.18 : 1;
      const base = county.ring.map((point) => project(point, 0));
      const area = base.reduce((sum, [x, y], i) => {
        const [nx, ny] = base[(i + 1) % base.length];
        return sum + x * ny - nx * y;
      }, 0);
      const lift = up * scale;

      base.forEach(([x1, y1], i) => {
        const [x2, y2] = base[(i + 1) % base.length];
        const facing = (x1 - x2) * Math.sign(area);
        if (facing <= 0) return;
        const slope = ((y2 - y1) * Math.sign(area)) / Math.hypot(x2 - x1, y2 - y1);
        context.fillStyle = rampColor(share, (0.5 + 0.16 * slope) * bright);
        context.beginPath();
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.lineTo(x2, y2 - lift);
        context.lineTo(x1, y1 - lift);
        context.fill();
      });

      const ring = base.map(([x, y]): Point => [x, y - lift]);
      context.fillStyle = rampColor(share, bright);
      context.strokeStyle = 'rgb(0 40 30 / 0.55)';
      context.beginPath();
      ring.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y)));
      context.closePath();
      context.fill();
      context.stroke();
      tops.push({ county, ring });
    }
  };

  let shownYear = -1;
  const updateText = () => {
    total.textContent = format.format(Math.round(counties.reduce((sum, county) => sum + valueAt(county), 0)));
    if (hovered) tip.textContent = tipText(hovered);
    const index = Math.round(year);
    if (index === shownYear) return;
    shownYear = index;
    yearLabel.textContent = String(years[index]);
    slider.value = String(index);
    slider.setAttribute('aria-valuetext', String(years[index]));
    top.replaceChildren(
      ...[...counties]
        .sort((a, b) => b.mw[index] - a.mw[index])
        .slice(0, 4)
        .map((county) => {
          const item = document.createElement('li');
          const bar = document.createElement('i');
          bar.style.transform = `scaleX(${county.mw[index] / max})`;
          const value = document.createElement('b');
          value.textContent = `${format.format(Math.round(county.mw[index]))} MW`;
          item.append(county.name, value, bar);
          return item;
        }),
    );
  };

  const setPlaying = (next: boolean) => {
    playing = next;
    play.setAttribute('aria-label', next ? play.dataset.pause! : play.dataset.play!);
    play.toggleAttribute('data-on', next);
  };

  fitCanvas(canvas, (w, h, ratio) => {
    width = w;
    height = h;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  });

  let goal: number | null = null;
  slider.addEventListener('input', () => {
    setPlaying(false);
    goal = Number(slider.value);
    yearLabel.textContent = String(years[goal]);
  });
  play.addEventListener('click', () => {
    goal = null;
    if (!playing && year >= years.length - 1.01) year = 0;
    setPlaying(!playing);
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    root.toggleAttribute('data-dragged', true);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (canvas.hasPointerCapture(event.pointerId)) turnTarget += event.movementX * 0.006;
    const box = canvas.getBoundingClientRect();
    const point: Point = [event.clientX - box.left, event.clientY - box.top];
    const found = tops.findLast(({ ring }) => inside(point, ring))?.county ?? null;
    dirty ||= found !== hovered;
    hovered = found;
    tip.hidden = !found;
    if (!found) return;
    tip.textContent = tipText(found);
    tip.style.transform = `translate(${Math.min(point[0] + 14, width - tip.offsetWidth - 8)}px, ${point[1] - 40}px)`;
  });
  canvas.addEventListener('pointerleave', () => {
    hovered = null;
    dirty = tip.hidden = true;
  });

  if (reducedMotion.matches) {
    year = years.length - 1;
    turn = turnTarget;
  } else {
    onceVisible(canvas, () => setPlaying(true), 0.35);
  }
  updateText();

  whileVisible(canvas, (_, delta) => {
    const before = year + turn;
    if (playing) {
      year = Math.min(year + delta * 1.7, years.length - 1);
      if (year === years.length - 1) setPlaying(false);
    } else if (goal !== null) {
      year += (goal - year) * (reducedMotion.matches ? 1 : 1 - Math.exp(-delta * 10));
      if (Math.abs(goal - year) < 0.002) {
        year = goal;
        goal = null;
      }
    }
    turn += (turnTarget - turn) * (1 - Math.exp(-delta * 7));
    if (Math.abs(turnTarget - turn) < 0.0005) turn = turnTarget;
    if (before === year + turn && !dirty) return;
    dirty = false;
    draw();
    updateText();
  });
}
