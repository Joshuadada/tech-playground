import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import { datasetExplorerStore } from '../../../src/lib/features/training-lab/dataset-explorer-state.svelte'
import DatasetSelector from '../../../src/lib/features/training-lab/DatasetSelector.svelte'
import DatasetScatterPlot from '../../../src/lib/features/training-lab/DatasetScatterPlot.svelte'
import DatasetStatisticsPanel from '../../../src/lib/features/training-lab/DatasetStatisticsPanel.svelte'
import DatasetSplitPanel from '../../../src/lib/features/training-lab/DatasetSplitPanel.svelte'
import DatasetEducationalGuide from '../../../src/lib/features/training-lab/DatasetEducationalGuide.svelte'

describe('Dataset Explorer UI Components & State', () => {
  beforeEach(() => {
    datasetExplorerStore.resetToDefaults()
  })

  describe('DatasetExplorerStore Reactivity', () => {
    it('initializes with default XOR configuration', () => {
      expect(datasetExplorerStore.selectedDatasetId).toBe('xor')
      expect(datasetExplorerStore.sampleCount).toBe(200)
      expect(datasetExplorerStore.rawPoints).toHaveLength(200)
      expect(datasetExplorerStore.metadata.name).toBe('XOR (Exclusive OR)')
    })

    it('updates rawPoints and statistics when switching datasets', () => {
      datasetExplorerStore.selectDataset('circle')
      expect(datasetExplorerStore.selectedDatasetId).toBe('circle')
      expect(datasetExplorerStore.metadata.name).toBe('Concentric Circles')
      expect(datasetExplorerStore.rawPoints).toHaveLength(200)
      expect(datasetExplorerStore.statistics.totalSamples).toBe(200)

      datasetExplorerStore.selectDataset('spiral')
      expect(datasetExplorerStore.selectedDatasetId).toBe('spiral')
      expect(datasetExplorerStore.metadata.name).toBe('Two Spirals')
    })

    it('updates sample count within valid bounds', () => {
      datasetExplorerStore.setSampleCount(350)
      expect(datasetExplorerStore.sampleCount).toBe(350)
      expect(datasetExplorerStore.rawPoints).toHaveLength(350)
      expect(datasetExplorerStore.split.counts.total).toBe(350)

      // Test clamping
      datasetExplorerStore.setSampleCount(5)
      expect(datasetExplorerStore.sampleCount).toBe(20)

      datasetExplorerStore.setSampleCount(1000)
      expect(datasetExplorerStore.sampleCount).toBe(600)
    })

    it('updates split partitions when ratios change', () => {
      datasetExplorerStore.setSplitRatios(0.8, 0.1, 0.1)
      expect(datasetExplorerStore.split.counts.train).toBe(160) // 80% of 200
      expect(datasetExplorerStore.split.counts.validation).toBe(20) // 10% of 200
      expect(datasetExplorerStore.split.counts.test).toBe(20) // 10% of 200
    })

    it('filters visible points by active subset', () => {
      datasetExplorerStore.setActiveSubset('train')
      expect(datasetExplorerStore.visiblePoints).toHaveLength(140) // 70% of 200

      datasetExplorerStore.setActiveSubset('test')
      expect(datasetExplorerStore.visiblePoints).toHaveLength(30) // 15% of 200

      datasetExplorerStore.setActiveSubset('all')
      expect(datasetExplorerStore.visiblePoints).toHaveLength(200)
    })
  })

  describe('Component Rendering', () => {
    it('renders DatasetSelector with all 4 dataset cards', async () => {
      render(DatasetSelector)

      expect(screen.getByText('Linearly Separable')).toBeTruthy()
      expect(screen.getByText('XOR (Exclusive OR)')).toBeTruthy()
      expect(screen.getByText('Concentric Circles')).toBeTruthy()
      expect(screen.getByText('Two Spirals')).toBeTruthy()

      // Click on Concentric Circles card
      const circleBtn = screen.getByText('Concentric Circles').closest('button')!
      await fireEvent.click(circleBtn)
      expect(datasetExplorerStore.selectedDatasetId).toBe('circle')
    })

    it('renders DatasetScatterPlot with interactive points and legend', () => {
      render(DatasetScatterPlot)

      const svg = screen.getByRole('img', { name: /Interactive 2D Dataset Scatter Plot/i })
      expect(svg).toBeTruthy()

      expect(screen.getByText(/200 Points Displayed/i)).toBeTruthy()
      expect(screen.getByText(/Class A \(Diagonal 1\)/i)).toBeTruthy()
    })

    it('renders DatasetStatisticsPanel with live counts and distribution', () => {
      render(DatasetStatisticsPanel)

      expect(screen.getByText('Total Samples (N)')).toBeTruthy()
      expect(screen.getByText('Class Balance Distribution')).toBeTruthy()
      expect(screen.getByText('Feature Distributions')).toBeTruthy()
    })

    it('renders DatasetSplitPanel and switches ratio presets', async () => {
      render(DatasetSplitPanel)

      const heavyBtn = screen.getByText('Heavy Train (80 / 10 / 10)')
      await fireEvent.click(heavyBtn)

      expect(datasetExplorerStore.splitRatios.train).toBe(0.8)
      expect(datasetExplorerStore.split.counts.train).toBe(160)
    })

    it('renders EducationalGuide and completes interactive quiz', async () => {
      render(DatasetEducationalGuide)

      expect(screen.getByText('Interactive Knowledge Check')).toBeTruthy()

      // Answer question 1 correctly (option B)
      const q1Correct = screen.getByText(
        'The input measurements or properties used by the model to make predictions.'
      )
      await fireEvent.click(q1Correct)

      // Answer question 2 correctly (option B)
      const q2Correct = screen.getByText(
        'To verify whether the model learned general concepts or merely memorised the examples.'
      )
      await fireEvent.click(q2Correct)

      // Answer question 3 correctly (option B)
      const q3Correct = screen.getByText('XOR (Exclusive OR) diagonal distribution.')
      await fireEvent.click(q3Correct)

      // Answer question 4 correctly (option A)
      const q4Correct = screen.getByText(
        'The target category or correct answer the model is trying to predict.'
      )
      await fireEvent.click(q4Correct)

      // Submit
      const submitBtn = screen.getByRole('button', { name: /Check My Answers/i })
      await fireEvent.click(submitBtn)

      // Check score
      expect(screen.getByText(/Score: 4 \/ 4/i)).toBeTruthy()
    })
  })
})
