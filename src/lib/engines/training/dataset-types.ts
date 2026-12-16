/**
 * Dataset Engine Type Definitions and Mathematical Models.
 *
 * Provides strongly-typed representations for features, target labels,
 * synthetic 2D data points, dataset statistics, and train/val/test splits.
 */

export type DatasetId = 'linearly-separable' | 'xor' | 'circle' | 'spiral'

export type DatasetDifficulty = 'Beginner' | 'Intermediate' | 'Advanced'

/**
 * Metadata definition for an input feature dimension.
 */
export interface Feature {
  id: string
  name: string
  symbol: string
  description: string
}

/**
 * Definition for a target classification category.
 */
export interface Label {
  id: number
  name: string
  color: string
  symbol: string
  description: string
}

/**
 * A single data sample with 2D numeric features and an integer target label.
 */
export interface DataPoint {
  /** Unique sample identifier (e.g., "point-0", "point-1") */
  id: string
  /** 2D continuous input coordinates [x1, x2] */
  features: [number, number]
  /** Ground truth class index (e.g. 0 or 1) */
  label: number
}

/**
 * Informative metadata describing a dataset's educational context.
 */
export interface DatasetMetadata {
  id: DatasetId
  name: string
  shortDescription: string
  longDescription: string
  difficulty: DatasetDifficulty
  featureNames: [string, string]
  featureSymbols: [string, string]
  classLabels: Record<number, string>
  targetConcept: string
  mathematicalRule: string
}

/**
 * Statistical summary computed directly from raw dataset points.
 */
export interface DatasetStatistics {
  totalSamples: number
  featureCount: number
  classCount: number
  classDistribution: Record<
    number,
    {
      labelName: string
      count: number
      percentage: number
    }
  >
  featureStats: Array<{
    featureIndex: number
    name: string
    symbol: string
    min: number
    max: number
    mean: number
    range: number
  }>
}

/**
 * Configurable ratio specifications for partitioning data.
 */
export interface SplitRatios {
  train: number
  validation: number
  test: number
}

/**
 * Partitioned dataset slices for supervised learning workflows.
 */
export interface DatasetSplit {
  train: DataPoint[]
  validation: DataPoint[]
  test: DataPoint[]
  ratios: SplitRatios
  counts: {
    train: number
    validation: number
    test: number
    total: number
  }
}

/**
 * Full dataset container bundling metadata, raw samples, and cached statistics.
 */
export interface Dataset {
  id: DatasetId
  metadata: DatasetMetadata
  data: DataPoint[]
  statistics: DatasetStatistics
}

/**
 * Configuration options supplied to deterministic dataset generators.
 */
export interface DatasetGeneratorOptions {
  sampleCount: number
  seed: number
  noise?: number
}
