import { onceVisible, reducedMotion } from './motion';
import { ReminderDialog, type Reply } from './reminder-dialog';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? Math.min(ms, 250) : ms));

/** The watch from HackEPS: record, think, answer. The model's reading is fixed, the checks are real. */
export function startWatch(root: HTMLElement): void {
  const screen = root.querySelector<HTMLElement>('[data-screen]')!;
  const chat = root.querySelector<HTMLElement>('[data-chat]')!;
  const clock = root.querySelector<HTMLElement>('[data-clock]')!;
  const date = root.querySelector<HTMLElement>('[data-date]')!;
  const timer = root.querySelector<HTMLElement>('[data-timer]')!;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const phrases = [...root.querySelectorAll<HTMLButtonElement>('[data-said]')];
  const answers = [...root.querySelectorAll<HTMLButtonElement>('[data-answer]')];
  const answerRow = root.querySelector<HTMLElement>('[data-answers]')!;
  const agent = new ReminderDialog();
  let busy = false;
  let touched = false;

  const now = new Date();
  clock.textContent = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  date.textContent = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  const mark = (states: (string | null)[]) => steps.forEach((step, i) => (states[i] ? (step.dataset.state = states[i]!) : delete step.dataset.state));

  const bubble = (text: string, who: 'farmer' | 'agent') => {
    const item = document.createElement('p');
    item.className = who;
    item.textContent = text;
    chat.append(item);
    while (chat.children.length > 6) chat.firstElementChild!.remove();
  };

  const speak = async (said: string, answer: () => Reply, isAnswer: boolean) => {
    if (busy) return;
    busy = true;
    [...phrases, ...answers].forEach((button) => button.setAttribute('aria-disabled', 'true'));
    if (!isAnswer) mark([]);
    screen.dataset.view = 'recording';
    for (let tenths = 0; tenths <= 11; tenths += 1) {
      timer.textContent = `0:0${Math.floor(tenths / 10)},${tenths % 10}`;
      await wait(100);
    }
    screen.dataset.view = 'thinking';
    if (!isAnswer) mark(['now']);
    await wait(900);

    const reply = answer();
    bubble(said, 'farmer');
    screen.dataset.view = 'chat';
    await wait(260);
    bubble(reply.text, 'agent');
    mark({ ask: ['ok', 'no', null], rejected: ['ok', 'no', null], waiting: ['ok', 'ok', 'now'], created: ['ok', 'ok', 'ok'] }[reply.verdict]);
    answerRow.toggleAttribute('data-open', reply.verdict === 'waiting');
    answers.forEach((button) => (button.disabled = reply.verdict !== 'waiting'));
    [...phrases, ...answers].forEach((button) => button.removeAttribute('aria-disabled'));
    busy = false;
  };

  const ask = (button: HTMLButtonElement) => {
    const { said, days, hour } = button.dataset;
    return speak(said!, () => agent.ask({ days: days ? Number(days) : null, hour: hour || null }), false);
  };
  phrases.forEach((button) =>
    button.addEventListener('click', () => {
      touched = true;
      ask(button);
    }),
  );
  answers.forEach((button) =>
    button.addEventListener('click', () => {
      touched = true;
      speak(button.textContent!.trim(), () => agent.confirm(button.dataset.answer === 'yes'), true);
    }),
  );

  onceVisible(
    root,
    async () => {
      await wait(1100);
      if (!touched) ask(phrases[0]);
    },
    0.5,
  );
}
