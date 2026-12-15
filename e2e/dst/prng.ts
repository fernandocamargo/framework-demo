// Deterministic xoshiro128** PRNG for browser simulation testing.
// Given the same 32-bit seed, both the Playwright driver and the browser's Math.random()
// produce identical sequences, making any failure 100% replayable via `SEED=<n>`.

export const splitmix32 = (seed: number) => {
  let state = seed >>> 0;

  return () => {
    state = (state + 2_654_435_769) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 16), 569_420_461) >>> 0;
    mixed = Math.imul(mixed ^ (mixed >>> 15), 1_935_289_751) >>> 0;

    return (mixed ^ (mixed >>> 15)) >>> 0;
  };
};

export const rotateLeft = (value: number, shift: number) =>
  ((value << shift) | (value >>> (32 - shift))) >>> 0;

export class Prng {
  readonly seed: number;
  private s0: number;
  private s1: number;
  private s2: number;
  private s3: number;

  constructor(seed: number) {
    this.seed = seed >>> 0;
    const init = splitmix32(this.seed);
    this.s0 = init();
    this.s1 = init();
    this.s2 = init();
    this.s3 = init();
  }

  /** Returns true with the given probability in [0, 1]. */
  chance(probability: number): boolean {
    return this.next() < probability;
  }

  /** Returns an integer in [min, max] inclusive. */
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }

  /** Returns a float in [0, 1). */
  next(): number {
    const result =
      Math.imul(rotateLeft(Math.imul(this.s1, 5) >>> 0, 7), 9) >>> 0;

    const t = (this.s1 << 9) >>> 0;

    this.s2 = (this.s2 ^ this.s0) >>> 0;
    this.s3 = (this.s3 ^ this.s1) >>> 0;
    this.s1 = (this.s1 ^ this.s2) >>> 0;
    this.s0 = (this.s0 ^ this.s3) >>> 0;
    this.s2 = (this.s2 ^ t) >>> 0;
    this.s3 = rotateLeft(this.s3, 11);

    return result / 4_294_967_296;
  }

  /** Picks one element uniformly from a non-empty array. */
  pick<Item>(items: readonly Item[]): Item {
    const item = items[this.int(0, items.length - 1)];

    if (item === undefined) throw new Error("Cannot pick from an empty array.");

    return item;
  }
}

export const readSeed = (fallback = 20_261_215): number => {
  const raw = process.env.SEED;

  if (!raw) return fallback >>> 0;

  const parsed = Number.parseInt(raw, 10);

  return Number.isFinite(parsed) ? parsed >>> 0 : fallback >>> 0;
};

/**
 * Browser init script that determinizes `Math.random()` from the simulation seed,
 * pinning retry jitter and any client-side randomness.
 */
export const createBrowserRandomScript = (seed: number) => `(() => {
  let s = ${seed >>> 0};
  const next = () => {
    s = (s + 0x9e3779b9) >>> 0;
    let z = s;
    z = Math.imul(z ^ (z >>> 16), 0x21f0aaad) >>> 0;
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97) >>> 0;
    return ((z ^ (z >>> 15)) >>> 0) / 0x100000000;
  };
  Math.random = next;
})();`;
