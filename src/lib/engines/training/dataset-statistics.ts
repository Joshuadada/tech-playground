/**
 * Pure Mathematical Dataset Statistics Engine.
 *
 * Computes descriptive statistical summaries directly from raw DataPoint arrays:
 * - Sample count, feature dimensions, distinct class count
 * - Class frequency distribution and percentage representation
 * - Feature-level minimums, maximums, arithmetic means, and ranges
 */

import type { DataPoint, DatasetMetadata, DatasetStatistics } from './dataset-types'

/**
 * Computes descriptive statistics for a dataset.
 *
 * @param data Array of DataPoints
 * @param metadata Dataset metadata providing feature names and symbols
 * @returns Fully populated DatasetStatistics object
 */
export function computeDatasetStatistics(
  data: DataPoint[],
  metadata: DatasetMetadata
): DatasetStatistics {
  const totalSamples = data.length

  if (totalSamples === 0) {
    return {
      totalSamples: 0,
      featureCount: 2,
      classCount: 0,
      classDistribution: {},
      featureStats: [
        {
          featureIndex: 0,
          name: metadata.featureNames[0],
          symbol: metadata.featureSymbols[0],
          min: 0,
          max: 0,
          mean: 0,
          range: 0,
        },
        {
          featureIndex: 1,
          name: metadata.featureNames[1],
          symbol: metadata.featureSymbols[1],
          min: 0,
          max: 0,
          mean: 0,
          range: 0,
        },
      ],
    }
  }

  // 1. Class Distribution Analysis
  const classCounts: Record<number, number> = {}
  for (const pt of data) {
    classCounts[pt.label] = (classCounts[pt.label] || 0) + 1
  }

  const classLabels = Object.keys(classCounts).map(Number)
  const classCount = classLabels.length

  const classDistribution: DatasetStatistics['classDistribution'] = {}
  for (const label of classLabels) {
    const count = classCounts[label] ?? 0
    const percentage = Math.round((count / totalSamples) * 1000) / 10 // Round to 1 decimal place
    const labelName = metadata.classLabels[label] || `Class ${label}`
    classDistribution[label] = {
      labelName,
      count,
      percentage,
    }
  }

  // 2. Feature Statistics (Dimension 0 and 1)
  const featureStats: DatasetStatistics['featureStats'] = ([0, 1] as const).map((fIdx) => {
    let min = Infinity
    let max = -Infinity
    let sum = 0

    for (const pt of data) {
      const val = pt.features[fIdx]
      if (val < min) min = val
      if (val > max) max = val
      sum += val
    }

    const mean = Math.round((sum / totalSamples) * 10000) / 10000
    const range = Math.round((max - min) * 10000) / 10000

    return {
      featureIndex: fIdx,
      name: metadata.featureNames[fIdx],
      symbol: metadata.featureSymbols[fIdx],
      min: Math.round(min * 10000) / 10000,
      max: Math.round(max * 10000) / 10000,
      mean,
      range,
    }
  })

  return {
    totalSamples,
    featureCount: 2,
    classCount,
    classDistribution,
    featureStats,
  }
}
