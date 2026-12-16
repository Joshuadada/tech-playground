import { describe, it, expect } from 'vitest'
import {
  generateDataset,
  generateLinearlySeparable,
  generateXOR,
  generateCircle,
  generateSpiral,
  validateGeneratorOptions,
  DATASET_METADATA_REGISTRY,
} from './dataset-generators'
import type { DatasetId } from './dataset-types'

describe('Dataset Generators Engine', () => {
  const datasetIds: DatasetId[] = ['linearly-separable', 'xor', 'circle', 'spiral']

  describe('Validation & Edge Cases', () => {
    it('throws error for sampleCount < 10', () => {
      expect(() => generateLinearlySeparable({ sampleCount: 5, seed: 42 })).toThrow(
        /sample count must be an integer >= 10/i
      )
    })

    it('throws error for non-integer sampleCount', () => {
      expect(() => generateXOR({ sampleCount: 25.5, seed: 42 })).toThrow(
        /sample count must be an integer/i
      )
    })

    it('throws error for sampleCount > 2000', () => {
      expect(() => generateCircle({ sampleCount: 2500, seed: 42 })).toThrow(/cannot exceed 2000/i)
    })

    it('throws error for non-finite seed', () => {
      expect(() => generateSpiral({ sampleCount: 50, seed: NaN })).toThrow(/finite number/i)
    })

    it('throws error for negative noise', () => {
      expect(() => validateGeneratorOptions({ sampleCount: 50, seed: 42, noise: -0.5 })).toThrow(
        /non-negative/i
      )
    })
  })

  describe('Sample Count & Output Integrity', () => {
    datasetIds.forEach((id) => {
      it(`generates exactly requested sample count for ${id}`, () => {
        const points100 = generateDataset(id, { sampleCount: 100, seed: 1234 })
        expect(points100).toHaveLength(100)

        const points47 = generateDataset(id, { sampleCount: 47, seed: 99 })
        expect(points47).toHaveLength(47)
      })

      it(`ensures all features are finite numbers without NaN/Infinity for ${id}`, () => {
        const points = generateDataset(id, { sampleCount: 80, seed: 777 })
        for (const pt of points) {
          expect(Number.isFinite(pt.features[0])).toBe(true)
          expect(Number.isFinite(pt.features[1])).toBe(true)
          expect(Number.isNaN(pt.features[0])).toBe(false)
          expect(Number.isNaN(pt.features[1])).toBe(false)
          expect([0, 1]).toContain(pt.label)
        }
      })
    })
  })

  describe('Determinism & Seed Reproducibility', () => {
    datasetIds.forEach((id) => {
      it(`produces identical points with identical seed for ${id}`, () => {
        const runA = generateDataset(id, { sampleCount: 60, seed: 4242 })
        const runB = generateDataset(id, { sampleCount: 60, seed: 4242 })

        expect(runA).toEqual(runB)
      })

      it(`produces different points with different seeds for ${id}`, () => {
        const runA = generateDataset(id, { sampleCount: 60, seed: 1111 })
        const runB = generateDataset(id, { sampleCount: 60, seed: 2222 })

        expect(runA[0]!.features).not.toEqual(runB[0]!.features)
      })
    })
  })

  describe('Pattern Specific Characteristics', () => {
    it('Linearly Separable separates Class 0 (negative coords) and Class 1 (positive coords)', () => {
      const points = generateLinearlySeparable({ sampleCount: 80, seed: 42, noise: 0.1 })
      const class0 = points.filter((p) => p.label === 0)
      const class1 = points.filter((p) => p.label === 1)

      expect(class0.length).toBe(40)
      expect(class1.length).toBe(40)

      // With low noise, Class 0 mean should be near (-2, -2) and Class 1 near (+2, +2)
      const mean0x = class0.reduce((s, p) => s + p.features[0], 0) / 40
      const mean0y = class0.reduce((s, p) => s + p.features[1], 0) / 40
      const mean1x = class1.reduce((s, p) => s + p.features[0], 0) / 40
      const mean1y = class1.reduce((s, p) => s + p.features[1], 0) / 40

      expect(mean0x).toBeLessThan(0)
      expect(mean0y).toBeLessThan(0)
      expect(mean1x).toBeGreaterThan(0)
      expect(mean1y).toBeGreaterThan(0)
    })

    it('XOR produces four distinct quadrant clusters', () => {
      const points = generateXOR({ sampleCount: 100, seed: 42, noise: 0.1 })
      const q1And3 = points.filter((p) => p.label === 1)
      const q2And4 = points.filter((p) => p.label === 0)

      expect(q1And3.length).toBe(50)
      expect(q2And4.length).toBe(50)

      // Points in Class 1 should have same signs (x1*x2 > 0)
      for (const p of q1And3) {
        expect(p.features[0] * p.features[1]).toBeGreaterThan(0)
      }
      // Points in Class 0 should have opposite signs (x1*x2 < 0)
      for (const p of q2And4) {
        expect(p.features[0] * p.features[1]).toBeLessThan(0)
      }
    })

    it('Circle produces inner cluster with radius < outer ring', () => {
      const points = generateCircle({ sampleCount: 100, seed: 42, noise: 0.05 })
      const inner = points.filter((p) => p.label === 0)
      const outer = points.filter((p) => p.label === 1)

      const innerAvgR =
        inner.reduce((s, p) => s + Math.hypot(p.features[0], p.features[1]), 0) / inner.length
      const outerAvgR =
        outer.reduce((s, p) => s + Math.hypot(p.features[0], p.features[1]), 0) / outer.length

      expect(innerAvgR).toBeLessThan(2.0)
      expect(outerAvgR).toBeGreaterThan(2.5)
      expect(outerAvgR).toBeGreaterThan(innerAvgR)
    })

    it('Spiral generates distinct winding arms', () => {
      const points = generateSpiral({ sampleCount: 100, seed: 42, noise: 0.05 })
      const arm0 = points.filter((p) => p.label === 0)
      const arm1 = points.filter((p) => p.label === 1)

      expect(arm0.length).toBe(50)
      expect(arm1.length).toBe(50)

      // First point of arm 0 should be near origin (t=0)
      expect(Math.hypot(arm0[0]!.features[0], arm0[0]!.features[1])).toBeLessThan(1.0)
    })
  })

  describe('Metadata Registry', () => {
    it('has valid metadata entries for all 4 dataset types', () => {
      datasetIds.forEach((id) => {
        const meta = DATASET_METADATA_REGISTRY[id]
        expect(meta.id).toBe(id)
        expect(meta.name).toBeTruthy()
        expect(meta.shortDescription).toBeTruthy()
        expect(meta.featureNames).toHaveLength(2)
        expect(meta.classLabels[0]).toBeTruthy()
        expect(meta.classLabels[1]).toBeTruthy()
      })
    })
  })
})
