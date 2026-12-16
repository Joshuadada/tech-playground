import { describe, it, expect } from 'vitest'
import { BlocklyWorkspaceService, DEFAULT_AI_TOOLBOX } from './blockly-service'

describe('BlocklyWorkspaceService', () => {
  it('detects browser environment appropriately', () => {
    const service = new BlocklyWorkspaceService()
    expect(service.isBrowserEnvironment()).toBe(true)
  })

  it('exposes a valid default AI toolbox schema with categories', () => {
    expect(DEFAULT_AI_TOOLBOX.kind).toBe('categoryToolbox')
    expect(DEFAULT_AI_TOOLBOX.contents.length).toBeGreaterThanOrEqual(4)

    const categoryNames = DEFAULT_AI_TOOLBOX.contents.map((c) => c.name)
    expect(categoryNames).toContain('Inputs & Data')
    expect(categoryNames).toContain('Network Layers')
    expect(categoryNames).toContain('Training & Loss')
    expect(categoryNames).toContain('Control & Logic')
  })

  it('safely handles dispose when not mounted', () => {
    const service = new BlocklyWorkspaceService()
    expect(() => service.dispose()).not.toThrow()
    expect(service.getWorkspace()).toBeNull()
  })
})
