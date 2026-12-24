import { fitCanvas, reducedMotion, whileVisible } from './motion';
import { randomClauses, WalkSat } from './walksat';

const COLS = 28;
const ROWS = 20;
const VARIABLES = 172;
/** Almost every problem of this size is solved long before. A few have no solution, so another one takes over. */
const PATIENCE = 4000;
const FLIPS_PER_SECOND = 40;

export function startSatBoard(root: HTMLElement): void {
  const canvas = root.querySelector('canvas')!;
  const context = canvas.getContext('2d')!;
  const broken = root.querySelector<HTMLElement>('[data-broken]')!;
  const flips = root.querySelector<HTMLElement>('[data-flips]')!;
  const state = root.querySelector<HTMLElement>('[data-state]')!;
  /** How recently each clause changed, from 1 to 0. */
  const heat = new Float32Array(COLS * ROWS);
  let solver: WalkSat;
  let width = 0;
  let height = 0;
  let waiting = 0;
  let party = 0;

  const start = () => {
    solver = new WalkSat(VARIABLES, randomClauses(VARIABLES, COLS * ROWS));
    heat.fill(0);
    party = waiting = 0;
    state.textContent = root.dataset.running!;
    root.toggleAttribute('data-solved', false);
  };

  const draw = () => {
    const gap = 3;
    const size = Math.min((width + gap) / COLS, (height + gap) / ROWS);
    context.clearRect(0, 0, width, height);
    for (let index = 0; index < COLS * ROWS; index += 1) {
      const col = index % COLS;
      const row = Math.floor(index / COLS);
      const isBroken = solver.unsatisfied.has(index);
      const wave = party > 0 ? Math.max(0, 1 - Math.abs(party * 46 - col - row) / 7) : 0;
      const scale = isBroken ? 1 : 0.42 + 0.3 * heat[index] + 0.5 * wave;
      const side = (size - gap) * Math.min(scale, 1);
      const offset = (size - gap - side) / 2;
      context.fillStyle = isBroken ? '#fff3b0' : `rgb(60 12 0 / ${0.42 + 0.5 * Math.max(heat[index], wave)})`;
      context.beginPath();
      context.roundRect(col * size + offset, row * size + offset, side, side, side * 0.28);
      context.fill();
    }
  };

  const step = () => {
    for (const index of solver.step()) heat[index] = 1;
    if (solver.flips > PATIENCE) start();
    if (!solver.solved) return;
    party = 0.001;
    state.textContent = root.dataset.done!;
    root.toggleAttribute('data-solved', true);
  };

  const updateText = () => {
    broken.textContent = String(solver.unsatisfied.size);
    flips.textContent = String(solver.flips);
  };

  root.querySelector('[data-again]')!.addEventListener('click', start);
  start();
  if (reducedMotion.matches) while (!solver!.solved) step();
  updateText();

  fitCanvas(canvas, (w, h, ratio) => {
    width = w;
    height = h;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  });

  whileVisible(canvas, (_, delta) => {
    waiting += delta * FLIPS_PER_SECOND;
    for (; waiting >= 1 && !solver.solved; waiting -= 1) step();
    for (let i = 0; i < heat.length; i += 1) heat[i] *= Math.exp(-delta * 3.2);
    if (party > 0 && party < 1.4) party += delta * (reducedMotion.matches ? 100 : 0.9);
    draw();
    updateText();
  });
}
