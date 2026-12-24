import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ReminderDialog } from '../src/scripts/reminder-dialog.ts';

const dialog = () => new ReminderDialog(() => new Date(2026, 11, 31, 12, 0));

test('creates a reminder only after the farmer confirms', () => {
  const agent = dialog();
  assert.deepEqual(agent.ask({ days: 1, hour: '10:00' }), { verdict: 'waiting', text: 'Alarma 01-01-2027 10:00 (tono1). ¿La creo?' });
  assert.deepEqual(agent.confirm(true), { verdict: 'created', text: 'Recordatorio creado para el 01-01-2027 10:00.' });
});

test('rejects a time in the past, and a yes afterwards creates nothing', () => {
  const agent = dialog();
  assert.equal(agent.ask({ days: 0, hour: '09:00' }).verdict, 'rejected');
  assert.equal(agent.confirm(true).verdict, 'ask');
});

test('asks for what is missing', () => {
  assert.equal(dialog().ask({ days: 1, hour: null }).text, '¿A qué hora?');
  assert.equal(dialog().ask({ days: null, hour: '10:00' }).text, '¿Qué día?');
});

test('a no keeps nothing and a repeated time gets a warning', () => {
  const agent = dialog();
  agent.ask({ days: 1, hour: '10:00' });
  assert.equal(agent.confirm(false).verdict, 'ask');
  assert.equal(agent.confirm(true).verdict, 'ask');
  agent.ask({ days: 1, hour: '10:00' });
  agent.confirm(true);
  assert.match(agent.ask({ days: 1, hour: '10:00' }).text, /^Ya tienes una a esa hora\./);
});
