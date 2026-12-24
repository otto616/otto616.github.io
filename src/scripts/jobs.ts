import { onceVisible, reducedMotion } from './motion';

const TURN = 4400;

/** Shows the scene of the chosen task. The first time on screen it goes through all of them once. */
export function startJob(root: HTMLElement): void {
  const tasks = [...root.querySelectorAll<HTMLButtonElement>('[data-task]')];
  const scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')];
  let timer = 0;

  const choose = (index: number) => {
    tasks.forEach((task, i) => task.setAttribute('aria-pressed', String(i === index)));
    scenes.forEach((scene, i) => (scene.hidden = i !== index));
  };
  const take = (index: number) => {
    clearTimeout(timer);
    delete root.dataset.wait;
    if (tasks[index].getAttribute('aria-pressed') !== 'true') choose(index);
  };
  const tour = (index: number) => {
    if (index === tasks.length) return choose(0);
    if (index > 0) choose(index);
    timer = window.setTimeout(tour, TURN, index + 1);
  };

  tasks.forEach((task, i) => {
    task.addEventListener('click', () => take(i));
    task.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && take(i));
  });

  if (reducedMotion.matches) return;
  root.dataset.wait = '';
  onceVisible(root.querySelector('.stage')!, () => {
    if (root.dataset.wait === undefined) return;
    delete root.dataset.wait;
    tour(0);
  });
}
