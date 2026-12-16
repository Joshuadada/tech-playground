/**
 * Pure Mathematical Dataset Splitting and Partitioning Engine.
 *
 * Implements deterministic train/validation/test partitioning:
 * - Fisher-Yates shuffle driven by seeded PRNG for reproducible randomisation
 * - Strict ratio validation
 * - Guarantees zero duplicate points across subsets and zero missing samples
 * - Disjoint partition guarantees: Train ∩ Val = ∅, Val ∩ Test = ∅, Train ∪ Val ∪ Test = Dataset
 */

import { SeededRandom } from './prng'
import type { DataPoint, DatasetSplit, SplitRatios } from './dataset-types'

/**
 * Validates partition ratios and dataset integrity.
 */
export function validateSplitRatios(ratios: SplitRatios): void {
  const { train, validation, test } = ratios

  if (!Number.isFinite(train) || !Number.isFinite(validation) || !Number.isFinite(test)) {
    throw new Error('Split ratios must all be finite numbers.')
  }

  if (train < 0 || validation < 0 || test < 0) {
    throw new Error('Split ratios cannot be negative.')
  }

  if (train === 0 && validation === 0 && test === 0) {
    throw new Error('At least one split ratio must be greater than zero.')
  }

  const sum = train + validation + test
  if (Math.abs(sum - 1.0) > 0.001) {
    throw new Error(`Split ratios must sum to 1.0 (100%). Received sum: ${sum.toFixed(4)}`)
  }
}

/**
 * Deterministically shuffles a shallow copy of an array using the seeded Fisher-Yates algorithm.
 */
export function seededShuffle<T>(array: T[], seed: number): T[] {
  const result = [...array]
  const rng = new SeededRandom(seed)

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1))
    const itemI = result[i]!
    const itemJ = result[j]!
    result[i] = itemJ
    result[j] = itemI
  }

  return result
}

/**
 * Partitions a dataset into Training, Validation, and Test subsets.
 *
 * @param data Source array of DataPoints
 * @param ratios Ratios for train, validation, test (must sum to 1.0)
 * @param seed Random seed for shuffle
 * @returns Partitioned DatasetSplit structure
 */
export function splitDataset(data: DataPoint[], ratios: SplitRatios, seed: number): DatasetSplit {
  validateSplitRatios(ratios)

  const total = data.length
  if (total === 0) {
    return {
      train: [],
      validation: [],
      test: [],
      ratios: { ...ratios },
      counts: { train: 0, validation: 0, test: 0, total: 0 },
    }
  }

  // Shuffle a clone of the dataset deterministically
  const shuffled = seededShuffle(data, seed)

  // Calculate slice boundaries
  // Ensure the sum of counts matches the total count exactly
  const trainCount = Math.floor(total * ratios.train)
  const validationCount = Math.floor(total * ratios.validation)

  const train = shuffled.slice(0, trainCount)
  const validation = shuffled.slice(trainCount, trainCount + validationCount)
  const test = shuffled.slice(trainCount + validationCount)

  return {
    train,
    validation,
    test,
    ratios: { ...ratios },
    counts: {
      train: train.length,
      validation: validation.length,
      test: test.length,
      total,
    },
  }
}

/**
 * Educational explanations of split subset purposes for secondary school learners.
 */
export const SPLIT_EDUCATIONAL_DESCRIPTIONS = {
  train: {
    title: 'Training Set (The Study Guide)',
    role: 'The primary material the machine learning model reads and learns from.',
    analogy: 'Like textbook chapters and practice questions that students study before an exam.',
    typicalPercentage: '60% – 80%',
  },
  validation: {
    title: 'Validation Set (The Practice Quiz)',
    role: 'Used during development to test whether the model is learning patterns or just memorising.',
    analogy:
      'Like an un-graded practice quiz taken midway through the semester to gauge understanding.',
    typicalPercentage: '10% – 20%',
  },
  test: {
    title: 'Test Set (The Final Exam)',
    role: 'Kept completely secret until development is finished, to measure genuine real-world accuracy.',
    analogy: 'Like the final exam with unseen questions that proves true mastery.',
    typicalPercentage: '10% – 20%',
  },
}
