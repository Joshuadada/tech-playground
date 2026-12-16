import { describe, it, expect } from 'vitest'
import { splitDataset, validateSplitRatios, seededShuffle } from './dataset-splitting'
import type { DataPoint, SplitRatios } from './dataset-types'

describe('Dataset Splitting Engine', () => {
  const dummyPoints: DataPoint[] = Array.from({ length: 100 }, (_, i) => ({
    id: `pt-${i}`,
    features: [i, i * 2],
    label: i % 2,
  }))

  describe('Ratio Validation', () => {
    it('throws when ratios do not sum to 1.0', () => {
      const invalidRatios: SplitRatios = { train: 0.6, validation: 0.2, test: 0.1 } // sum = 0.9
      expect(() => validateSplitRatios(invalidRatios)).toThrow(/must sum to 1\.0/i)
    })

    it('throws when any ratio is negative', () => {
      const negativeRatios: SplitRatios = { train: 1.1, validation: -0.1, test: 0 }
      expect(() => validateSplitRatios(negativeRatios)).toThrow(/cannot be negative/i)
    })

    it('throws when any ratio is non-finite', () => {
      const nanRatios: SplitRatios = { train: NaN, validation: 0.5, test: 0.5 }
      expect(() => validateSplitRatios(nanRatios)).toThrow(/finite numbers/i)
    })

    it('accepts valid 70/15/15 ratio', () => {
      expect(() => validateSplitRatios({ train: 0.7, validation: 0.15, test: 0.15 })).not.toThrow()
    })

    it('accepts 80/20/0 ratio (no test set)', () => {
      expect(() => validateSplitRatios({ train: 0.8, validation: 0.2, test: 0 })).not.toThrow()
    })
  })

  describe('Partitioning Proportions & Counts', () => {
    it('partitions 100 points accurately according to 70/15/15 ratios', () => {
      const split = splitDataset(dummyPoints, { train: 0.7, validation: 0.15, test: 0.15 }, 42)

      expect(split.counts.train).toBe(70)
      expect(split.counts.validation).toBe(15)
      expect(split.counts.test).toBe(15)
      expect(split.counts.total).toBe(100)
    })

    it('handles non-round fractions without losing or duplicating points', () => {
      // 33 points with 70/15/15 -> train: 23, val: 4, test: 6 => total: 33
      const thirtyThreePoints = dummyPoints.slice(0, 33)
      const split = splitDataset(
        thirtyThreePoints,
        { train: 0.7, validation: 0.15, test: 0.15 },
        123
      )

      expect(split.counts.train + split.counts.validation + split.counts.test).toBe(33)
      expect(split.counts.total).toBe(33)
    })

    it('handles empty dataset safely', () => {
      const split = splitDataset([], { train: 0.7, validation: 0.15, test: 0.15 }, 42)
      expect(split.counts.total).toBe(0)
      expect(split.train).toHaveLength(0)
    })
  })

  describe('Disjoint Sets & Completeness Guarantees', () => {
    it('ensures zero overlap between subsets (disjoint sets)', () => {
      const split = splitDataset(dummyPoints, { train: 0.6, validation: 0.2, test: 0.2 }, 999)

      const trainIds = new Set(split.train.map((p) => p.id))
      const valIds = new Set(split.validation.map((p) => p.id))
      const testIds = new Set(split.test.map((p) => p.id))

      // No train point in validation or test
      for (const id of trainIds) {
        expect(valIds.has(id)).toBe(false)
        expect(testIds.has(id)).toBe(false)
      }

      // No validation point in test
      for (const id of valIds) {
        expect(testIds.has(id)).toBe(false)
      }
    })

    it('preserves all original data (Train ∪ Val ∪ Test = Original)', () => {
      const split = splitDataset(dummyPoints, { train: 0.7, validation: 0.15, test: 0.15 }, 42)

      const allSplitIds = new Set([
        ...split.train.map((p) => p.id),
        ...split.validation.map((p) => p.id),
        ...split.test.map((p) => p.id),
      ])

      expect(allSplitIds.size).toBe(dummyPoints.length)
      for (const pt of dummyPoints) {
        expect(allSplitIds.has(pt.id)).toBe(true)
      }
    })

    it('does not mutate the source array', () => {
      const clone = [...dummyPoints]
      splitDataset(dummyPoints, { train: 0.7, validation: 0.15, test: 0.15 }, 42)

      expect(dummyPoints).toEqual(clone)
    })
  })

  describe('Reproducibility & Shuffling', () => {
    it('reproduces identical splits with identical seeds', () => {
      const splitA = splitDataset(dummyPoints, { train: 0.7, validation: 0.15, test: 0.15 }, 888)
      const splitB = splitDataset(dummyPoints, { train: 0.7, validation: 0.15, test: 0.15 }, 888)

      expect(splitA.train.map((p) => p.id)).toEqual(splitB.train.map((p) => p.id))
    })

    it('produces different shuffles with different seeds', () => {
      const shuffledA = seededShuffle(dummyPoints, 123)
      const shuffledB = seededShuffle(dummyPoints, 456)

      expect(shuffledA.map((p) => p.id)).not.toEqual(shuffledB.map((p) => p.id))
    })
  })
})
