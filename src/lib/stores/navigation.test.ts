import { describe, it, expect, beforeEach } from 'vitest'
import { navigationStore } from './navigation.svelte'

describe('navigationStore', () => {
  beforeEach(() => {
    navigationStore.navigate('dashboard')
    navigationStore.closeMobileSidebar()
    if (navigationStore.isGuidedLearningOpen) navigationStore.toggleGuidedLearning()
    if (navigationStore.isSandboxToolsOpen) navigationStore.toggleSandboxTools()
    navigationStore.clearBuilderStarterPrompt()
  })

  it('initializes on dashboard by default', () => {
    expect(navigationStore.currentSection).toBe('dashboard')
    expect(navigationStore.getActiveItem().label).toBe('Home')
    expect(navigationStore.isGuidedLearningOpen).toBe(false)
    expect(navigationStore.isSandboxToolsOpen).toBe(false)
  })

  it('updates current section and active item when navigating', () => {
    navigationStore.navigate('builder')
    expect(navigationStore.currentSection).toBe('builder')
    expect(navigationStore.getActiveItem().id).toBe('builder')
    expect(navigationStore.getActiveItem().label).toBe('Visual AI Builder')
  })

  it('supports all 7 core platform sections', () => {
    const requiredSections = [
      'dashboard',
      'learning',
      'builder',
      'neural-network',
      'training-lab',
      'challenges',
      'progress',
    ] as const

    for (const sectionId of requiredSections) {
      navigationStore.navigate(sectionId)
      expect(navigationStore.currentSection).toBe(sectionId)
      expect(navigationStore.getActiveItem().id).toBe(sectionId)
    }
  })

  it('toggles and closes mobile drawer correctly', () => {
    expect(navigationStore.isSidebarOpenMobile).toBe(false)
    navigationStore.toggleMobileSidebar()
    expect(navigationStore.isSidebarOpenMobile).toBe(true)
    navigationStore.closeMobileSidebar()
    expect(navigationStore.isSidebarOpenMobile).toBe(false)
  })

  it('automatically closes mobile drawer when navigating', () => {
    navigationStore.toggleMobileSidebar()
    expect(navigationStore.isSidebarOpenMobile).toBe(true)

    navigationStore.navigate('learning')
    expect(navigationStore.isSidebarOpenMobile).toBe(false)
    expect(navigationStore.currentSection).toBe('learning')
  })

  it('navigates directly to a specific guided module and expands Track 1 accordion', () => {
    navigationStore.navigateToModule('module-3-training')
    expect(navigationStore.currentSection).toBe('learning')
    expect(navigationStore.activeModuleId).toBe('module-3-training')
    expect(navigationStore.isGuidedLearningOpen).toBe(true)
  })

  it('expands Sandbox Tools accordion automatically when navigating to standalone tools', () => {
    expect(navigationStore.isSandboxToolsOpen).toBe(false)
    navigationStore.navigate('neural-network')
    expect(navigationStore.isSandboxToolsOpen).toBe(true)
  })

  it('launches Visual AI Builder with a starter mission prompt', () => {
    navigationStore.launchBuilderWithPrompt('Try changing hidden neurons from 4 to 1')
    expect(navigationStore.currentSection).toBe('builder')
    expect(navigationStore.builderStarterPrompt).toBe('Try changing hidden neurons from 4 to 1')

    navigationStore.clearBuilderStarterPrompt()
    expect(navigationStore.builderStarterPrompt).toBeNull()
  })
})
