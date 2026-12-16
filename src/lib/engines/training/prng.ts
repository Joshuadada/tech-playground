/**
 * Seeded Pseudo-Random Number Generator (PRNG) for deterministic dataset generation.
 *
 * Uses the Mulberry32 32-bit PRNG algorithm:
 * - Deterministic: Same seed produces identical sequence across all platforms.
 * - Uniform distribution between [0, 1).
 * - Period of ~2^32.
 */

export class SeededRandom {
  private state: number

  constructor(seed: number) {
    this.state = Math.floor(Math.abs(seed)) || 1
  }

  /**
   * Generates a floating-point number in the half-open interval [0, 1).
   */
  next(): number {
    let t = (this.state += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  /**
   * Generates a float in the range [min, max).
   */
  nextInRange(min: number, max: number): number {
    return min + this.next() * (max - min)
  }

  /**
   * Generates a standard normally distributed number (Gaussian)
   * with mean 0 and standard deviation 1 using the Box-Muller transform.
   */
  nextGaussian(mean = 0, stdDev = 1): number {
    let u1 = this.next()
    const u2 = this.next()

    // Avoid Math.log(0) which is -Infinity
    while (u1 <= 1e-15) {
      u1 = this.next()
    }

    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2)
    return mean + z0 * stdDev
  }
}
