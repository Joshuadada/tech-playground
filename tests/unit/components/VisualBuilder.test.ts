import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import { VisualBuilderState } from '../../../src/lib/features/builder/visual-builder-state.svelte'
import VisualBuilderValidationAlert from '../../../src/lib/features/builder/VisualBuilderValidationAlert.svelte'
import VisualBuilderResultsPanel from '../../../src/lib/features/builder/VisualBuilderResultsPanel.svelte'
import type {
  WorkflowExecutionResult,
  WorkflowValidationResult,
} from '../../../src/lib/engines/workflow/workflow-types'

describe('Visual AI Builder State and Components', () => {
  describe('VisualBuilderState', () => {
    it('initializes in idle state with no active workflow', () => {
      const state = new VisualBuilderState()
      expect(state.executionStatus).toBe('idle')
      expect(state.isRunning).toBe(false)
      expect(state.hasResult).toBe(false)
      expect(state.validation.isValid).toBe(false)
    })

    it('synchronizes and validates workflow from attached service', () => {
      const state = new VisualBuilderState()

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mockService: any = {
        compile: vi.fn().mockReturnValue({
          id: 'test_wf',
          name: 'Test XOR',
          dataset: {
            datasetId: 'xor',
            sampleCount: 100,
            noise: 0.1,
            splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
          },
          architecture: {
            layers: [
              { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
              { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden 1' },
              { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
            ],
          },
          training: {
            learningRate: 0.5,
            epochs: 20,
            lossFunction: 'binary-cross-entropy',
            initStrategy: 'xavier',
            seed: 42,
          },
          evaluateOnTest: true,
        }),
      }

      state.attachService(mockService)
      expect(mockService.compile).toHaveBeenCalled()
      expect(state.validation.isValid).toBe(true)
      expect(state.config?.name).toBe('Test XOR')
    })

    it('executes workflow and updates status to completed', async () => {
      const state = new VisualBuilderState()

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mockService: any = {
        compile: vi.fn().mockReturnValue({
          id: 'exec_wf',
          name: 'Fast Execution',
          dataset: {
            datasetId: 'linearly-separable',
            sampleCount: 40,
            noise: 0.1,
            splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
          },
          architecture: {
            layers: [
              { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
              { id: 'l1', type: 'hidden', neuronCount: 2, activation: 'relu', label: 'Hidden 1' },
              { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
            ],
          },
          training: {
            learningRate: 0.5,
            epochs: 10,
            lossFunction: 'binary-cross-entropy',
            initStrategy: 'xavier',
            seed: 42,
          },
          evaluateOnTest: true,
        }),
      }

      state.attachService(mockService)
      await state.run()

      expect(state.executionStatus).toBe('completed')
      expect(state.hasResult).toBe(true)
      expect(state.result?.status).toBe('success')
      expect(state.result?.history.epochs.length).toBeGreaterThan(0)
    })
  })

  describe('VisualBuilderValidationAlert Component', () => {
    it('renders valid workflow status badge when configuration is valid', () => {
      const validation: WorkflowValidationResult = {
        isValid: true,
        errors: [],
        warnings: [],
        config: {
          id: 'test',
          name: 'Sample Model',
          dataset: {
            datasetId: 'xor',
            sampleCount: 200,
            noise: 0.1,
            splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
          },
          architecture: {
            layers: [
              { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
              { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
            ],
          },
          training: {
            learningRate: 0.5,
            epochs: 100,
            lossFunction: 'binary-cross-entropy',
            initStrategy: 'xavier',
            seed: 42,
          },
          evaluateOnTest: true,
        },
      }

      render(VisualBuilderValidationAlert, { validation })
      expect(screen.getByText('Valid Machine Learning Workflow')).toBeInTheDocument()
      expect(screen.getByText('Ready to Train')).toBeInTheDocument()
    })

    it('renders educational explanations when errors are present', () => {
      const validation: WorkflowValidationResult = {
        isValid: false,
        errors: [
          {
            code: 'INPUT_DIMENSION_MISMATCH',
            message: 'Input layer has 4 neurons, but the dataset has 2 features.',
            explanation: 'In supervised learning, input neurons must match dataset coordinates.',
          },
        ],
        warnings: [],
      }

      render(VisualBuilderValidationAlert, { validation })
      expect(screen.getByText(/Workflow Configuration Incomplete/i)).toBeInTheDocument()
      expect(
        screen.getByText('Input layer has 4 neurons, but the dataset has 2 features.')
      ).toBeInTheDocument()
      expect(
        screen.getByText('In supervised learning, input neurons must match dataset coordinates.')
      ).toBeInTheDocument()
    })
  })

  describe('VisualBuilderResultsPanel Component', () => {
    const mockResult: WorkflowExecutionResult = {
      status: 'success',
      config: {
        id: 'res_wf',
        name: 'Panel Test Model',
        dataset: {
          datasetId: 'xor',
          sampleCount: 100,
          noise: 0.1,
          splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
        },
        architecture: {
          layers: [
            { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
            { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'relu', label: 'Hidden 1' },
            { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
          ],
        },
        training: {
          learningRate: 0.5,
          epochs: 20,
          lossFunction: 'binary-cross-entropy',
          initStrategy: 'xavier',
          seed: 42,
        },
        evaluateOnTest: true,
      },
      finalState: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'relu', label: 'Hidden 1' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
        weights: [
          [
            [0.1, -0.2],
            [0.3, 0.4],
            [-0.1, 0.5],
          ],
          [[0.2, -0.3, 0.1]],
        ],
        biases: [[0.01, -0.02, 0.03], [0.05]],
        inputs: [0, 0],
      },
      history: {
        epochs: [
          {
            epoch: 0,
            trainLoss: 0.693,
            valLoss: 0.693,
            trainAccuracy: 0.5,
            valAccuracy: 0.5,
            learningRate: 0.5,
          },
          {
            epoch: 20,
            trainLoss: 0.125,
            valLoss: 0.145,
            trainAccuracy: 0.98,
            valAccuracy: 0.95,
            learningRate: 0.5,
          },
        ],
        finalTrainLoss: 0.125,
        finalValLoss: 0.145,
        finalTrainAccuracy: 0.98,
        finalValAccuracy: 0.95,
        converged: true,
        totalTimeMs: 85,
      },
      datasetSplit: {
        train: [
          { id: '1', features: [1, 1], label: 0 },
          { id: '2', features: [-1, 1], label: 1 },
        ],
        validation: [{ id: '3', features: [1, -1], label: 1 }],
        test: [{ id: '4', features: [-1, -1], label: 0 }],
        counts: { total: 4, train: 2, validation: 1, test: 1 },
        ratios: { train: 0.5, validation: 0.25, test: 0.25 },
      },
      testEvaluation: {
        loss: 0.14,
        accuracy: 1.0,
        predictions: [
          {
            id: '4',
            features: [-1, -1],
            actualLabel: 0,
            predictedProbability: 0.08,
            predictedClass: 0,
            isCorrect: true,
            loss: 0.083,
          },
        ],
      },
      decisionGrid: {
        resolution: 10,
        bounds: { xMin: -5.5, xMax: 5.5, yMin: -5.5, yMax: 5.5 },
        points: [
          { x: -5, y: -5, probability: 0.1, predictedClass: 0 },
          { x: 5, y: 5, probability: 0.9, predictedClass: 1 },
        ],
      },
      executionTimeMs: 85,
    }

    it('renders overview metrics cards', () => {
      render(VisualBuilderResultsPanel, { result: mockResult })
      expect(screen.getByText('Workflow Execution Complete')).toBeInTheDocument()
      expect(screen.getByText('Final Training Loss')).toBeInTheDocument()
      expect(screen.getByText('0.1250')).toBeInTheDocument()
      expect(screen.getByText('98.0%')).toBeInTheDocument()
    })

    it('switches between tabs on tab button click', async () => {
      render(VisualBuilderResultsPanel, { result: mockResult })

      // Click Decision Boundary tab
      const boundaryTabBtn = screen.getByRole('button', { name: /Decision Boundary/i })
      await fireEvent.click(boundaryTabBtn)
      expect(screen.getByText('2D Decision Boundary Field')).toBeInTheDocument()

      // Click Learning Curves tab
      const curvesTabBtn = screen.getByRole('button', { name: /Learning Curves/i })
      await fireEvent.click(curvesTabBtn)
      expect(screen.getByText(/Loss Curves \(Objective Minimisation\)/i)).toBeInTheDocument()

      // Click Predictions tab
      const predTabBtn = screen.getByRole('button', { name: /Predictions/i })
      await fireEvent.click(predTabBtn)
      expect(screen.getByText('Test Set Predictions')).toBeInTheDocument()
      expect(screen.getByText('Point (x₁, x₂)')).toBeInTheDocument()
      expect(screen.getByText('✓ Correct')).toBeInTheDocument()

      // Click Architecture tab
      const archTabBtn = screen.getByRole('button', { name: /Network Architecture/i })
      await fireEvent.click(archTabBtn)
      expect(screen.getByText('Trained Layer Parameters')).toBeInTheDocument()
      expect(screen.getByText(/Layer 0: input/i)).toBeInTheDocument()
    })
  })
})
