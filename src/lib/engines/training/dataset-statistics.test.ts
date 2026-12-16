import { describe, it, expect } from 'vitest'
import { computeDatasetStatistics } from './dataset-statistics'
import { DATASET_METADATA_REGISTRY } from './dataset-generators'
import type { DataPoint } from './dataset-types'

describe('Dataset Statistics Engine', () => {
  const metadata = DATASET_METADATA_REGISTRY['linearly-separable']

  it('computes accurate statistics for a known dataset', () => {
    const sampleData: DataPoint[] = [
      { id: 'p1', features: [1.0, 2.0], label: 0 },
      { id: 'p2', features: [3.0, 4.0], label: 0 },
      { id: 'p3', features: [5.0, 6.0], label: 1 },
      { id: 'p4', features: [7.0, 8.0], label: 1 },
    ]

    const stats = computeDatasetStatistics(sampleData, metadata)

    expect(stats.totalSamples).toBe(4)
    expect(stats.featureCount).toBe(2)
    expect(stats.classCount).toBe(2)

    // Class distribution
    expect(stats.classDistribution[0]!.count).toBe(2)
    expect(stats.classDistribution[0]!.percentage).toBe(50)
    expect(stats.classDistribution[1]!.count).toBe(2)
    expect(stats.classDistribution[1]!.percentage).toBe(50)

    // Feature 0 (1, 3, 5, 7): min=1, max=7, mean=4, range=6
    expect(stats.featureStats[0]!.min).toBe(1.0)
    expect(stats.featureStats[0]!.max).toBe(7.0)
    expect(stats.featureStats[0]!.mean).toBe(4.0)
    expect(stats.featureStats[0]!.range).toBe(6.0)

    // Feature 1 (2, 4, 6, 8): min=2, max=8, mean=5, range=6
    expect(stats.featureStats[1]!.min).toBe(2.0)
    expect(stats.featureStats[1]!.max).toBe(8.0)
    expect(stats.featureStats[1]!.mean).toBe(5.0)
    expect(stats.featureStats[1]!.range).toBe(6.0)
  })

  it('safely handles empty datasets without dividing by zero or throwing', () => {
    const stats = computeDatasetStatistics([], metadata)

    expect(stats.totalSamples).toBe(0)
    expect(stats.classCount).toBe(0)
    expect(stats.classDistribution).toEqual({})
    expect(stats.featureStats[0]!.min).toBe(0)
    expect(stats.featureStats[0]!.max).toBe(0)
    expect(stats.featureStats[0]!.mean).toBe(0)
  })

  it('computes accurate distribution with imbalanced classes', () => {
    const imbalancedData: DataPoint[] = [
      { id: 'p1', features: [1, 1], label: 0 },
      { id: 'p2', features: [2, 2], label: 0 },
      { id: 'p3', features: [3, 3], label: 0 },
      { id: 'p4', features: [4, 4], label: 1 },
    ]

    const stats = computeDatasetStatistics(imbalancedData, metadata)
    expect(stats.classDistribution[0]!.count).toBe(3)
    expect(stats.classDistribution[0]!.percentage).toBe(75)
    expect(stats.classDistribution[1]!.count).toBe(1)
    expect(stats.classDistribution[1]!.percentage).toBe(25)
  })
})
