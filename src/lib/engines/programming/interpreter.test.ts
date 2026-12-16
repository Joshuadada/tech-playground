import { describe, it, expect } from 'vitest'
import {
  executeProgram,
  generateJavaScriptCode,
  getPresetById,
  PROGRAM_PRESETS,
} from './interpreter'

describe('Programming Execution Engine (interpreter)', () => {
  it('traces sequential variable assignment and console output accurately', () => {
    const preset = getPresetById('jollof-algorithm')
    const instructions = preset.buildInstructions({ cupsOfRice: 4 })
    const frames = executeProgram(instructions)

    expect(frames.length).toBe(5)
    const last = frames[frames.length - 1]!
    expect(last.memory.find((m) => m.name === 'waterCups')?.value).toBe(8)
    expect(last.output).toContain('Step 2: Simmer with 8 cups of broth.')
  })

  it('evaluates if/else conditional branches at exact boundary scores', () => {
    const preset = getPresetById('grade-evaluator')

    const frames70 = executeProgram(preset.buildInstructions({ score: 70 }))
    expect(frames70[frames70.length - 1]!.memory.find((m) => m.name === 'grade')?.value).toBe(
      'A (Distinction)'
    )

    const frames48 = executeProgram(preset.buildInstructions({ score: 48 }))
    expect(frames48[frames48.length - 1]!.memory.find((m) => m.name === 'grade')?.value).toBe(
      'Needs Review'
    )
  })

  it('accumulates loop totals cleanly and evaluates post-loop goal condition', () => {
    const preset = getPresetById('savings-goal')
    const frames = executeProgram(
      preset.buildInstructions({ weeklyDeposit: 2000, weeks: 4, goal: 7000 })
    )
    const last = frames[frames.length - 1]!
    expect(last.memory.find((m) => m.name === 'saved')?.value).toBe(8000)
    expect(last.output[last.output.length - 1]).toContain('Goal reached!')
  })

  it('executes built-in reusable functions with parameters and return values', () => {
    const preset = getPresetById('discount-function')
    const frames = executeProgram(preset.buildInstructions({ discount: 20 }))
    const last = frames[frames.length - 1]!
    expect(last.memory.find((m) => m.name === 'notebookFinal')?.value).toBe(2000)
    expect(last.memory.find((m) => m.name === 'backpackFinal')?.value).toBe(9600)
  })

  it('generates clean equivalent JavaScript code for every preset', () => {
    for (const preset of PROGRAM_PRESETS) {
      const defaults: Record<string, number> = {}
      for (const param of preset.params) {
        defaults[param.key] = param.defaultValue
      }
      const instructions = preset.buildInstructions(defaults)
      const js = generateJavaScriptCode(instructions)
      expect(js.length).toBeGreaterThan(20)
      expect(js).toContain('console.log')
    }
  })
})
