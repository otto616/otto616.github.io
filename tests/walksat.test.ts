import assert from 'node:assert/strict';
import { test } from 'node:test';
import { randomClauses, WalkSat } from '../src/scripts/walksat.ts';

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const holds = (solver: WalkSat, clause: number[]) => clause.some((literal) => literal > 0 === solver.assignment[Math.abs(literal)]);

test('each random clause has three different variables', () => {
  for (const clause of randomClauses(20, 200, seeded(1))) {
    assert.equal(new Set(clause.map(Math.abs)).size, 3);
    assert.ok(clause.every((literal) => literal !== 0 && Math.abs(literal) <= 20));
  }
});

test('the broken set always matches the assignment', () => {
  const random = seeded(2);
  const solver = new WalkSat(40, randomClauses(40, 160, random), random);
  for (let i = 0; i < 300 && !solver.solved; i += 1) {
    solver.step();
    const broken = solver.clauses.flatMap((clause, index) => (holds(solver, clause) ? [] : [index]));
    assert.deepEqual([...solver.unsatisfied].sort((a, b) => a - b), broken);
  }
});

test('a solved problem satisfies every clause and stops', () => {
  const random = seeded(3);
  const solver = new WalkSat(160, randomClauses(160, 600, random), random);
  while (!solver.solved && solver.flips < 100_000) solver.step();
  assert.ok(solver.solved);
  assert.ok(solver.clauses.every((clause) => holds(solver, clause)));
  assert.deepEqual(solver.step(), []);
});
