import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import Sidebar from '../../../src/lib/components/layout/Sidebar.svelte'
import GuidedModuleShell from '../../../src/lib/features/learning/GuidedModuleShell.svelte'
import ModuleQuickCheck from '../../../src/lib/features/learning/ModuleQuickCheck.svelte'
import VisualBuilderOrientationBanner from '../../../src/lib/features/builder/VisualBuilderOrientationBanner.svelte'
import VisualBuilderSettingsPanel from '../../../src/lib/features/builder/VisualBuilderSettingsPanel.svelte'
import { navigationStore } from '../../../src/lib/stores/navigation.svelte'
import { progressStore } from '../../../src/lib/stores/progress.svelte'
import { getGuidedModuleById } from '../../../src/lib/data/guided-curriculum'
import type { WorkflowConfig } from '../../../src/lib/engines/workflow/workflow-types'

describe('Two-Track Navigation & Beginner UX Components', () => {
  beforeEach(() => {
    navigationStore.navigate('dashboard')
    if (navigationStore.isGuidedLearningOpen) navigationStore.toggleGuidedLearning()
    if (navigationStore.isSandboxToolsOpen) navigationStore.toggleSandboxTools()
    progressStore.resetProgress()
  })

  describe('Sidebar Learner Navigation', () => {
    it('shows multi-domain Tech Playground navigation (Home, Explore, Learn, Playground, Projects, My Progress)', () => {
      render(Sidebar)

      expect(screen.getByRole('button', { name: /Home/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Explore/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /^Learn/i })).toHaveAttribute(
        'aria-expanded',
        'false'
      )
      expect(screen.getByRole('button', { name: /^Playground/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Projects/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /My Progress/i })).toBeInTheDocument()

      // Learn sub-items should not be rendered while collapsed
      expect(screen.queryByText('Intro to AI & ML')).not.toBeInTheDocument()
    })

    it('expands Learn accordion, switches to AI & ML domain, shows all 6 guided lessons, and navigates on click', async () => {
      render(Sidebar)

      const learnTrigger = screen.getByRole('button', { name: /^Learn/i })
      await fireEvent.click(learnTrigger)

      expect(learnTrigger).toHaveAttribute('aria-expanded', 'true')

      // Switch domain pill to AI & ML
      await fireEvent.click(screen.getByRole('button', { name: 'AI & ML' }))

      expect(screen.getByText('Intro to AI & ML')).toBeInTheDocument()
      expect(screen.getByText('How Neurons Think')).toBeInTheDocument()
      expect(screen.getByText('Data & Splitting')).toBeInTheDocument()
      expect(screen.getByText('How Networks Learn')).toBeInTheDocument()
      expect(screen.getByText('Multi-Layer Networks')).toBeInTheDocument()
      expect(screen.getByText('Full AI Pipelines')).toBeInTheDocument()

      await fireEvent.click(screen.getByRole('button', { name: /Data & Splitting/i }))
      expect(navigationStore.currentSection).toBe('learning')
      expect(navigationStore.activeModuleId).toBe('module-2-data')
    })
  })

  describe('GuidedModuleShell Tabbed Flow', () => {
    it('splits module content into Learn, Try It, and Quick Check tabs with accessible state', async () => {
      const mod1 = getGuidedModuleById('module-1-neurons')
      render(GuidedModuleShell, { module: mod1 })

      const learnTab = screen.getByRole('tab', { name: /1\. Learn/i })
      const tryTab = screen.getByRole('tab', { name: /2\. Try It/i })
      const checkTab = screen.getByRole('tab', { name: /3\. Quick Check/i })

      expect(learnTab).toHaveAttribute('aria-selected', 'true')
      expect(tryTab).toHaveAttribute('aria-selected', 'false')
      expect(checkTab).toHaveAttribute('aria-selected', 'false')

      // Switch to Try It tab
      await fireEvent.click(tryTab)
      expect(tryTab).toHaveAttribute('aria-selected', 'true')
      expect(learnTab).toHaveAttribute('aria-selected', 'false')

      // ArrowRight from Try It moves to Quick Check
      await fireEvent.keyDown(tryTab, { key: 'ArrowRight' })
      expect(checkTab).toHaveAttribute('aria-selected', 'true')
    })
  })

  describe('ModuleQuickCheck Component', () => {
    it('checks answers, shows immediate explanations, and marks module complete on full score', async () => {
      const mod1 = getGuidedModuleById('module-1-neurons')
      render(ModuleQuickCheck, { moduleId: mod1.id, questions: mod1.quickCheck })

      const checkBtn = screen.getByRole('button', { name: /Check Quick Check answers/i })
      expect(checkBtn).toBeDisabled()

      // Select correct option for Q1 and Q2
      await fireEvent.click(screen.getByText(mod1.quickCheck[0]!.options[0]!))
      await fireEvent.click(screen.getByText(mod1.quickCheck[1]!.options[1]!))

      expect(checkBtn).toBeEnabled()
      await fireEvent.click(checkBtn)

      expect(screen.getByText(/Score: 2 \/ 2/i)).toBeInTheDocument()
      expect(screen.getAllByText(/Spot on!/i)).toHaveLength(2)
      expect(progressStore.data.completedModuleIds).toContain('module-1-neurons')
    })
  })

  describe('VisualBuilderOrientationBanner Component', () => {
    it('renders 4-step guide, starter prompt, dismiss button, and Track 1 refresher link', async () => {
      const ondismiss = vi.fn()
      render(VisualBuilderOrientationBanner, {
        starterPrompt: 'Run XOR first, then reduce hidden neurons to 1.',
        ondismiss,
      })

      expect(screen.getByText('How to Use the Visual AI Builder')).toBeInTheDocument()
      expect(screen.getByText('Review connected blocks')).toBeInTheDocument()
      expect(screen.getByText('Click Run Pipeline')).toBeInTheDocument()
      expect(
        screen.getByText('Run XOR first, then reduce hidden neurons to 1.')
      ).toBeInTheDocument()

      await fireEvent.click(screen.getByRole('button', { name: /Hide quick start guide/i }))
      expect(ondismiss).toHaveBeenCalledTimes(1)

      await fireEvent.click(
        screen.getByRole('button', { name: /Need a refresher\? Learn how layers & training work/i })
      )
      expect(navigationStore.currentSection).toBe('learning')
      expect(navigationStore.activeModuleId).toBe('module-4-layers')
    })
  })

  describe('VisualBuilderSettingsPanel Progressive Disclosure', () => {
    const sampleConfig: WorkflowConfig = {
      id: 'wf_1',
      name: 'XOR Classifier',
      dataset: {
        datasetId: 'xor',
        sampleCount: 200,
        noise: 0.15,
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
        epochs: 100,
        lossFunction: 'binary-cross-entropy',
        initStrategy: 'xavier',
        seed: 42,
      },
      evaluateOnTest: true,
    }

    it('displays core settings prominently and keeps advanced settings behind a collapsed disclosure', async () => {
      const onupdateadvanced = vi.fn()
      const onresetadvanced = vi.fn()

      render(VisualBuilderSettingsPanel, {
        config: sampleConfig,
        advancedSettings: {
          lossFunction: 'binary-cross-entropy',
          initStrategy: 'xavier',
          seed: 42,
        },
        onupdateadvanced,
        onresetadvanced,
      })

      expect(screen.getByText('XOR Pattern')).toBeInTheDocument()
      expect(screen.getByText('200')).toBeInTheDocument()
      expect(screen.getByText('4 (RELU)')).toBeInTheDocument()
      expect(screen.getByText('0.5')).toBeInTheDocument()
      expect(screen.getByText('100')).toBeInTheDocument()

      const summary = screen.getByText(/Advanced Settings \(Seed, Weight Initialisation/i)
      const detailsEl = summary.closest('details')
      expect(detailsEl).not.toBeNull()
      expect(detailsEl?.open).toBe(false)

      // Update seed input inside advanced settings
      const seedInput = screen.getByLabelText('Random Seed')
      await fireEvent.input(seedInput, { target: { value: '99' } })
      expect(onupdateadvanced).toHaveBeenCalledWith({ seed: 99 })
    })
  })
})
