import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import { trainingLabStore } from '../../../src/lib/features/training-lab/training-lab-state.svelte'
import { datasetExplorerStore } from '../../../src/lib/features/training-lab/dataset-explorer-state.svelte'
import TrainingControlsPanel from '../../../src/lib/features/training-lab/TrainingControlsPanel.svelte'
import TrainingHyperparametersConfig from '../../../src/lib/features/training-lab/TrainingHyperparametersConfig.svelte'
import TrainingMetricsCharts from '../../../src/lib/features/training-lab/TrainingMetricsCharts.svelte'
import PredictionInspectionCard from '../../../src/lib/features/training-lab/PredictionInspectionCard.svelte'
import TrainingParameterDiffModal from '../../../src/lib/features/training-lab/TrainingParameterDiffModal.svelte'
import TrainingEducationalGuide from '../../../src/lib/features/training-lab/TrainingEducationalGuide.svelte'

describe('Training Lab UI Components & State', () => {
  beforeEach(() => {
    datasetExplorerStore.resetToDefaults()
    trainingLabStore.resetParameters()
  })

  describe('TrainingLabStore Reactivity', () => {
    it('initializes with default XOR solver preset', () => {
      expect(trainingLabStore.selectedPresetId).toBe('xor-mlp-sigmoid')
      expect(trainingLabStore.learningRate).toBe(0.8)
      expect(trainingLabStore.totalEpochs).toBe(250)
      expect(trainingLabStore.layers).toHaveLength(3)
      expect(trainingLabStore.currentEpoch).toBe(0)
      expect(trainingLabStore.status).toBe('idle')
      expect(trainingLabStore.history).toHaveLength(1)
      expect(trainingLabStore.latestMetrics.epoch).toBe(0)
      expect(trainingLabStore.latestMetrics.trainLoss).toBeGreaterThan(0)
    })

    it('loads architecture presets correctly', () => {
      trainingLabStore.loadPreset('linear-perceptron')
      expect(trainingLabStore.selectedPresetId).toBe('linear-perceptron')
      expect(trainingLabStore.layers).toHaveLength(2)
      expect(trainingLabStore.learningRate).toBe(0.3)
      expect(trainingLabStore.totalEpochs).toBe(100)

      trainingLabStore.loadPreset('xor-mlp-relu')
      expect(trainingLabStore.selectedPresetId).toBe('xor-mlp-relu')
      expect(trainingLabStore.layers).toHaveLength(3)
      expect(trainingLabStore.learningRate).toBe(0.2)
    })

    it('updates learning rate and total epochs with valid constraints', () => {
      trainingLabStore.setLearningRate(0.45)
      expect(trainingLabStore.learningRate).toBe(0.45)

      trainingLabStore.setTotalEpochs(400)
      expect(trainingLabStore.totalEpochs).toBe(400)

      trainingLabStore.setTotalEpochs(5) // Clamped to min 10
      expect(trainingLabStore.totalEpochs).toBe(10)
    })

    it('executes a single epoch step analytically', () => {
      const initialEpoch = trainingLabStore.currentEpoch
      trainingLabStore.stepOnce()

      expect(trainingLabStore.currentEpoch).toBe(initialEpoch + 1)
      expect(trainingLabStore.history).toHaveLength(2)
      expect(trainingLabStore.history[1]!.epoch).toBe(1)
      expect(trainingLabStore.history[1]!.trainLoss).toBeGreaterThan(0)
      expect(trainingLabStore.decisionGrid).not.toBeNull()
      expect(trainingLabStore.decisionGrid?.points.length).toBeGreaterThan(0)
    })

    it('selects and deselects both training and validation sample predictions with live updates', () => {
      expect(trainingLabStore.selectedPrediction).toBeNull()

      const trainTarget = trainingLabStore.predictions[0]!
      trainingLabStore.selectPrediction(trainTarget)
      expect(trainingLabStore.selectedPrediction?.id).toBe(trainTarget.id)

      // Validation samples can also be inspected on the decision boundary
      const valTarget = trainingLabStore.valPredictions[0]!
      expect(valTarget).toBeDefined()
      trainingLabStore.selectPrediction(valTarget)
      expect(trainingLabStore.selectedPrediction?.id).toBe(valTarget.id)

      // Stepping an epoch updates the selected prediction live
      trainingLabStore.stepOnce()
      expect(trainingLabStore.selectedPrediction?.id).toBe(valTarget.id)

      trainingLabStore.selectPrediction(null)
      expect(trainingLabStore.selectedPrediction).toBeNull()
    })

    it('automatically resets training epoch and history when switching datasets', () => {
      trainingLabStore.stepOnce()
      expect(trainingLabStore.currentEpoch).toBe(1)
      expect(trainingLabStore.history).toHaveLength(2)

      datasetExplorerStore.selectDataset('circle')
      expect(trainingLabStore.currentEpoch).toBe(0)
      expect(trainingLabStore.status).toBe('idle')
      expect(trainingLabStore.history).toHaveLength(1)
    })
  })

  describe('Component Rendering', () => {
    it('renders TrainingControlsPanel with buttons and KPI metrics', () => {
      render(TrainingControlsPanel)

      expect(screen.getByRole('button', { name: /Start Training/i })).toBeDefined()
      expect(screen.getByRole('button', { name: /Step 1 Epoch/i })).toBeDefined()
      expect(screen.getByRole('button', { name: /Reset/i })).toBeDefined()
      expect(screen.getByRole('button', { name: /Shuffle Seed/i })).toBeDefined()
      expect(screen.getByText(/Training Loss \(BCE\)/i)).toBeDefined()
      expect(screen.getByText(/Validation Loss \(BCE\)/i)).toBeDefined()
      expect(screen.getByText(/Training Accuracy/i)).toBeDefined()
      expect(screen.getByText(/Validation Accuracy/i)).toBeDefined()
    })

    it('updates TrainingControlsPanel loss badge dynamically when switching to MSE', () => {
      trainingLabStore.lossFunction = 'mean-squared-error'
      render(TrainingControlsPanel)

      expect(screen.getByText(/Training Loss \(MSE\)/i)).toBeDefined()
      expect(screen.getByText(/Validation Loss \(MSE\)/i)).toBeDefined()
      trainingLabStore.lossFunction = 'binary-cross-entropy'
    })

    it('renders TrainingHyperparametersConfig with presets and controls', () => {
      render(TrainingHyperparametersConfig)

      expect(screen.getByText(/Network & Training Configuration/i)).toBeDefined()
      expect(screen.getByLabelText(/Architecture Preset/i)).toBeDefined()
      expect(screen.getByLabelText(/Learning Rate/i)).toBeDefined()
      expect(screen.getByLabelText(/Total Epochs/i)).toBeDefined()
      expect(screen.getByLabelText(/Loss Function/i)).toBeDefined()
    })

    it('renders TrainingMetricsCharts with SVG loss and accuracy containers', () => {
      render(TrainingMetricsCharts)

      expect(screen.getByText(/Loss Curve/i)).toBeDefined()
      expect(screen.getByText(/Classification Accuracy Curve/i)).toBeDefined()
    })

    it('renders PredictionInspectionCard empty state and details state', () => {
      const { unmount } = render(PredictionInspectionCard)
      expect(screen.getByText(/No Sample Selected/i)).toBeDefined()
      unmount()

      // Select a sample prediction
      const sample = trainingLabStore.predictions[0]
      if (sample) {
        trainingLabStore.selectPrediction(sample)
        render(PredictionInspectionCard)
        expect(screen.getByText(/Sample Prediction Inspector/i)).toBeDefined()
        expect(screen.getByText(/True Ground Label/i)).toBeDefined()
        expect(screen.getByText(/Predicted Class/i)).toBeDefined()
      }
    })

    it('renders TrainingParameterDiffModal when open is true', () => {
      render(TrainingParameterDiffModal, { props: { open: true, onclose: () => {} } })

      expect(screen.getByText(/Parameter Evolution & Gradient Updates/i)).toBeDefined()
      expect(screen.getAllByText(/Initial \(Epoch 0\)/i).length).toBeGreaterThan(0)
      expect(screen.getByRole('button', { name: /Close Inspector/i })).toBeDefined()
    })

    it('renders TrainingEducationalGuide and handles quiz interactions', async () => {
      render(TrainingEducationalGuide)

      expect(
        screen.getByText(/How Neural Networks Learn: The Mathematics of Training/i)
      ).toBeDefined()
      expect(screen.getByText(/The 4-Step Learning Cycle/i)).toBeDefined()
      expect(screen.getByText(/The Historic XOR Challenge/i)).toBeDefined()
      expect(screen.getByText(/Check Your Understanding/i)).toBeDefined()

      // Find an option and click it
      const optionBtn = screen.getByText(
        /It calculates the gradient of the loss with respect to each weight using the chain rule/i
      )
      await fireEvent.click(optionBtn)

      // Find and click the Check Answer button
      const checkBtn = screen.getAllByRole('button', { name: /Check Answer/i })[0]
      if (checkBtn) {
        await fireEvent.click(checkBtn)
        expect(screen.getByText(/Correct!/i)).toBeDefined()
      }
    })
  })
})
