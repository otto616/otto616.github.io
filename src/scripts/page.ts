import portrait from '../data/portrait.json';
import { decodePicture, drawDots, wordPicture } from './dots';
import { startTimeline } from './timeline';
import { reducedMotion } from './motion';
import { startSatBoard } from './sat-board';
import { startSolarMap } from './solar-map';
import { startThread } from './thread';
import { startWatch } from './watch';

const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);
const findAll = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

function startDots(): void {
  const face = find<HTMLCanvasElement>('[data-portrait]');
  if (face && !drawDots(face, decodePicture(portrait))) face.closest('figure')!.classList.add('still');
  const word = find<HTMLCanvasElement>('[data-word]');
  if (word) {
    wordPicture(word.dataset.word!, innerWidth < 700 ? 96 : 190).then((picture) => {
      word.style.aspectRatio = `${picture.cols} / ${picture.rows}`;
      drawDots(word, picture);
    });
  }
}

function startStack(): void {
  const root = find('[data-stack]');
  if (!root) return;
  const items = [...root.querySelectorAll<HTMLButtonElement>('[data-tech]')];
  const filters = [...root.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const panel = root.querySelector<HTMLElement>('[data-used]')!;

  const choose = (item: HTMLButtonElement) => {
    items.forEach((other) => other.setAttribute('aria-pressed', String(other === item)));
    panel.replaceChildren(item.querySelector('template')!.content.cloneNode(true));
  };
  items.forEach((item) => {
    item.addEventListener('click', () => choose(item));
    item.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && choose(item));
  });
  filters.forEach((filter) =>
    filter.addEventListener('click', () => {
      filters.forEach((other) => other.setAttribute('aria-pressed', String(other === filter)));
      const { group } = filter.dataset;
      items.forEach((item) => item.toggleAttribute('data-off', group !== 'all' && item.dataset.of !== group));
    }),
  );

  // Icons lean towards the pointer, like a dock.
  if (reducedMotion.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const grid = root.querySelector<HTMLElement>('[data-icons]')!;
  const icons = items.map((item) => item.querySelector<HTMLElement>('.chip')!);
  let centres: [number, number][] = [];
  const measure = () => {
    centres = items.map((item) => [item.offsetLeft + item.offsetWidth / 2, item.offsetTop + item.offsetHeight / 2]);
  };
  grid.addEventListener('pointerenter', measure);
  grid.addEventListener('pointermove', (event) => {
    const box = grid.getBoundingClientRect();
    icons.forEach((icon, i) => {
      const distance = Math.hypot(event.clientX - box.left - centres[i][0], event.clientY - box.top - centres[i][1]);
      icon.style.transform = `scale(${1 + 0.22 * Math.exp(-(distance ** 2) / 11000)})`;
    });
  });
  grid.addEventListener('pointerleave', () => icons.forEach((icon) => (icon.style.transform = '')));
}

function startApi(): void {
  findAll('[data-api]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-tool]')];
    const output = root.querySelector<HTMLElement>('[data-output]')!;
    tabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        tabs.forEach((other) => other.setAttribute('aria-pressed', String(other === tab)));
        output.replaceChildren(tab.querySelector('template')!.content.cloneNode(true));
      }),
    );
  });
}

function startTheme(): void {
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  findAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) =>
    button.addEventListener('click', async () => {
      const swap = () => {
        document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
        try {
          localStorage.setItem('theme', document.documentElement.dataset.theme);
        } catch {
          // Private windows can refuse storage. The theme still changes for this visit.
        }
      };
      if (!document.startViewTransition || reducedMotion.matches) return swap();

      const { left, top, width, height } = button.getBoundingClientRect();
      const x = width ? left + width / 2 : innerWidth / 2;
      const y = width ? top + height / 2 : innerHeight / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      await document.startViewTransition(swap).ready;
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 520, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }),
  );
}

function startCopy(): void {
  findAll<HTMLButtonElement>('[data-copy]').forEach((button) =>
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy!);
      } catch {
        // Without clipboard permission, the mail link next to the button still works.
        return;
      }
      button.toggleAttribute('data-done', true);
      setTimeout(() => button.removeAttribute('data-done'), 1800);
    }),
  );
}

function startPalette(): void {
  const dialog = find<HTMLDialogElement>('[data-palette]');
  if (!dialog) return;
  const input = dialog.querySelector('input')!;
  const entries = [...dialog.querySelectorAll<HTMLElement>('[data-entry]')];
  const empty = dialog.querySelector<HTMLElement>('[data-empty]')!;
  const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const shown = () => entries.filter((entry) => !entry.hidden);

  const filter = () => {
    const query = plain(input.value.trim());
    entries.forEach((entry) => (entry.hidden = !plain(entry.dataset.entry!).includes(query)));
    dialog.querySelectorAll<HTMLElement>('[data-list]').forEach((list) => (list.hidden = !list.querySelector('[data-entry]:not([hidden])')));
    empty.hidden = shown().length > 0;
  };
  const open = () => {
    input.value = '';
    filter();
    dialog.showModal();
  };

  findAll('[data-palette-open]').forEach((button) => button.addEventListener('click', open));
  addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      dialog.open ? dialog.close() : open();
    }
  });
  input.addEventListener('input', filter);
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      shown()[0]?.click();
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const list: HTMLElement[] = [input, ...shown()];
    const move = event.key === 'ArrowDown' ? 1 : -1;
    list[(list.indexOf(document.activeElement as HTMLElement) + move + list.length) % list.length].focus();
  });
  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog || target.closest('a, [data-closes]')) dialog.close();
  });
}

function startDock(): void {
  const links = findAll<HTMLAnchorElement>('[data-dock] a[href^="#"]');
  const sections = links.map((link) => find(link.hash)!);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.find(({ isIntersecting }) => isIntersecting);
      if (!entry) return;
      links.forEach((link, i) => (sections[i] === entry.target ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  sections.forEach((section) => observer.observe(section));
}

startDots();
startTheme();
startDock();
startPalette();
startCopy();
startStack();
startApi();
findAll('[data-timeline]').forEach(startTimeline);
findAll('[data-solar]').forEach(startSolarMap);
findAll('[data-watch]').forEach(startWatch);
findAll('[data-sat]').forEach(startSatBoard);
findAll('[data-sew]').forEach((tile) => startThread(tile, tile.querySelector('canvas')!));
