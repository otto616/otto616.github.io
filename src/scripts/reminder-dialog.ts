/**
 * Rules of the reminders agent in https://github.com/EliasBalcells/reto_vallcompanys
 * (Recordatorios/). In the real watch a language model turns speech into this
 * request. Here the sentences are fixed, but the checks and messages are the same.
 */

export interface Request {
  /** Days from today, or null when the farmer did not say. */
  days: number | null;
  hour: string | null;
}

export type Verdict = 'ask' | 'rejected' | 'waiting' | 'created';

export interface Reply {
  verdict: Verdict;
  text: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

export class ReminderDialog {
  private readonly now: () => Date;
  private readonly created = new Set<string>();
  private pending: string | null = null;

  constructor(now: () => Date = () => new Date()) {
    this.now = now;
  }

  ask({ days, hour }: Request): Reply {
    this.pending = null;
    if (days === null) return { verdict: 'ask', text: '¿Qué día?' };
    if (hour === null) return { verdict: 'ask', text: '¿A qué hora?' };

    const when = this.now();
    const [hours, minutes] = hour.split(':').map(Number);
    when.setDate(when.getDate() + days);
    when.setHours(hours, minutes, 0, 0);
    if (when <= this.now()) return { verdict: 'rejected', text: 'Esa fecha y hora ya han pasado. ¿Para cuándo lo programo?' };

    this.pending = `${pad(when.getDate())}-${pad(when.getMonth() + 1)}-${when.getFullYear()} ${hour}`;
    const duplicate = this.created.has(this.pending) ? 'Ya tienes una a esa hora. ' : '';
    return { verdict: 'waiting', text: `${duplicate}Alarma ${this.pending} (tono1). ¿La creo?` };
  }

  /** Nothing is created without this step. */
  confirm(yes: boolean): Reply {
    if (this.pending === null) return { verdict: 'ask', text: 'Dime la fecha y la hora.' };
    if (!yes) {
      this.pending = null;
      return { verdict: 'ask', text: '¿Qué quieres cambiar?' };
    }
    const text = `Recordatorio creado para el ${this.pending}.`;
    this.created.add(this.pending);
    this.pending = null;
    return { verdict: 'created', text };
  }
}
