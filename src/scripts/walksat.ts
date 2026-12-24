/** WalkSAT, ported from Solver.py in https://github.com/otto616/SolverRace */

export type Random = () => number;

export function randomClauses(variables: number, count: number, random: Random = Math.random): number[][] {
  return Array.from({ length: count }, () => {
    const chosen = new Set<number>();
    while (chosen.size < 3) chosen.add(1 + Math.floor(random() * variables));
    return [...chosen].map((variable) => (random() < 0.5 ? variable : -variable));
  });
}

export class WalkSat {
  readonly clauses: number[][];
  readonly assignment: boolean[];
  readonly unsatisfied = new Set<number>();
  flips = 0;
  private readonly appearsIn: [clause: number, literal: number][][];
  private readonly trueLiterals: number[];
  private readonly random: Random;

  constructor(variables: number, clauses: number[][], random: Random = Math.random) {
    this.clauses = clauses;
    this.random = random;
    this.assignment = Array.from({ length: variables + 1 }, () => random() < 0.5);
    this.appearsIn = Array.from({ length: variables + 1 }, () => []);
    this.trueLiterals = clauses.map((clause, index) => {
      for (const literal of clause) this.appearsIn[Math.abs(literal)].push([index, literal]);
      const count = clause.filter((literal) => this.isTrue(literal)).length;
      if (count === 0) this.unsatisfied.add(index);
      return count;
    });
  }

  get solved(): boolean {
    return this.unsatisfied.size === 0;
  }

  /** Flips one variable of a random broken clause. Returns the clauses it touched. */
  step(): number[] {
    if (this.solved) return [];
    const broken = [...this.unsatisfied];
    const clause = this.clauses[broken[Math.floor(this.random() * broken.length)]];
    return this.flip(this.pickVariable(clause));
  }

  private isTrue(literal: number): boolean {
    return literal > 0 === this.assignment[Math.abs(literal)];
  }

  /** How many clauses would break if this variable flipped. */
  private breakCount(variable: number): number {
    return this.appearsIn[variable].filter(([index, literal]) => this.trueLiterals[index] === 1 && this.isTrue(literal)).length;
  }

  private pickVariable(clause: number[]): number {
    let best = 0;
    let leastDamage = Infinity;
    for (const literal of clause) {
      const damage = this.breakCount(Math.abs(literal));
      if (damage === 0) return Math.abs(literal);
      if (damage < leastDamage) {
        leastDamage = damage;
        best = Math.abs(literal);
      }
    }
    return this.random() < 0.5 ? Math.abs(clause[Math.floor(this.random() * clause.length)]) : best;
  }

  private flip(variable: number): number[] {
    this.flips += 1;
    this.assignment[variable] = !this.assignment[variable];
    return this.appearsIn[variable].map(([index, literal]) => {
      this.trueLiterals[index] += this.isTrue(literal) ? 1 : -1;
      if (this.trueLiterals[index] === 0) this.unsatisfied.add(index);
      else this.unsatisfied.delete(index);
      return index;
    });
  }
}
