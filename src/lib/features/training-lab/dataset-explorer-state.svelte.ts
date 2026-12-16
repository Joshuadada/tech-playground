/**
 * Reactive State Management for Dataset Explorer (Svelte 5 Runes).
 *
 * Coordinates dataset generation, live mathematical statistics calculation,
 * train/val/test partitioning, visual scatter-plot filtering, and inspection.
 */

import { SvelteMap } from 'svelte/reactivity'
import {
  generateDataset,
  DATASET_METADATA_REGISTRY,
  computeDatasetStatistics,
  splitDataset,
  type DataPoint,
  type DatasetId,
  type DatasetMetadata,
  type DatasetSplit,
  type DatasetStatistics,
  type SplitRatios,
} from '../../engines/training'

export type ActiveDataTab = 'explorer' | 'table' | 'training' | 'theory'
export type ActiveDataSubset = 'all' | 'train' | 'validation' | 'test'

export class DatasetExplorerStore {
  // Reactive State variables
  selectedDatasetId = $state<DatasetId>('xor')
  sampleCount = $state<number>(200)
  seed = $state<number>(42)
  noise = $state<number>(0.35)
  splitRatios = $state<SplitRatios>({ train: 0.7, validation: 0.15, test: 0.15 })
  activeSubset = $state<ActiveDataSubset>('all')
  activeTab = $state<ActiveDataTab>('explorer')
  selectedPoint = $state<DataPoint | null>(null)
  hoveredPoint = $state<DataPoint | null>(null)

  private datasetChangeListeners: Array<() => void> = []

  onDatasetChange(listener: () => void): () => void {
    this.datasetChangeListeners.push(listener)
    return () => {
      this.datasetChangeListeners = this.datasetChangeListeners.filter((fn) => fn !== listener)
    }
  }

  private notifyDatasetChange(): void {
    for (const listener of this.datasetChangeListeners) {
      listener()
    }
  }

  // Derived mathematical contracts
  metadata = $derived<DatasetMetadata>(DATASET_METADATA_REGISTRY[this.selectedDatasetId])

  rawPoints = $derived.by<DataPoint[]>(() => {
    return generateDataset(this.selectedDatasetId, {
      sampleCount: this.sampleCount,
      seed: this.seed,
      noise: this.noise,
    })
  })

  statistics = $derived.by<DatasetStatistics>(() => {
    return computeDatasetStatistics(this.rawPoints, this.metadata)
  })

  split = $derived.by<DatasetSplit>(() => {
    return splitDataset(this.rawPoints, this.splitRatios, this.seed)
  })

  splitMap = $derived.by<Map<string, 'train' | 'validation' | 'test'>>(() => {
    const map = new SvelteMap<string, 'train' | 'validation' | 'test'>()
    for (const p of this.split.train) map.set(p.id, 'train')
    for (const p of this.split.validation) map.set(p.id, 'validation')
    for (const p of this.split.test) map.set(p.id, 'test')
    return map
  })

  visiblePoints = $derived.by<DataPoint[]>(() => {
    if (this.activeSubset === 'train') return this.split.train
    if (this.activeSubset === 'validation') return this.split.validation
    if (this.activeSubset === 'test') return this.split.test
    return this.rawPoints
  })

  // State manipulation methods
  selectDataset(id: DatasetId): void {
    this.selectedDatasetId = id
    this.selectedPoint = null
    this.hoveredPoint = null
    this.notifyDatasetChange()
  }

  setSampleCount(count: number): void {
    const clamped = Math.max(20, Math.min(600, Math.round(count)))
    this.sampleCount = clamped
    this.selectedPoint = null
    this.notifyDatasetChange()
  }

  regenerateSeed(): void {
    // Generate a fresh random integer seed [1, 99999]
    this.seed = Math.floor(Math.random() * 99000) + 1000
    this.selectedPoint = null
    this.notifyDatasetChange()
  }

  setSeed(newSeed: number): void {
    if (Number.isFinite(newSeed)) {
      this.seed = Math.floor(Math.abs(newSeed)) || 1
      this.selectedPoint = null
      this.notifyDatasetChange()
    }
  }

  setSplitRatios(train: number, validation: number, test: number): void {
    this.splitRatios = { train, validation, test }
    this.notifyDatasetChange()
  }

  setActiveSubset(subset: ActiveDataSubset): void {
    this.activeSubset = subset
  }

  selectPoint(point: DataPoint | null): void {
    this.selectedPoint = point
  }

  setHoveredPoint(point: DataPoint | null): void {
    this.hoveredPoint = point
  }

  resetToDefaults(): void {
    this.selectedDatasetId = 'xor'
    this.sampleCount = 200
    this.seed = 42
    this.noise = 0.35
    this.splitRatios = { train: 0.7, validation: 0.15, test: 0.15 }
    this.activeSubset = 'all'
    this.selectedPoint = null
    this.hoveredPoint = null
    this.notifyDatasetChange()
  }
}

export const datasetExplorerStore = new DatasetExplorerStore()
