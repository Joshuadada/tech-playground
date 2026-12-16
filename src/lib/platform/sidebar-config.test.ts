import { describe, it, expect } from 'vitest'
import {
  DISCOVER_LINKS,
  LABORATORY_LINKS,
  LEARNING_TOP_LINKS,
  UNIVERSE_LINKS,
  isSidebarLinkActive,
} from './sidebar-config'

describe('sidebar-config active route detection', () => {
  it('matches exact Home route only at /home', () => {
    const home = DISCOVER_LINKS[0]!
    expect(isSidebarLinkActive('/home', '', home)).toBe(true)
    expect(isSidebarLinkActive('/explore', '', home)).toBe(false)
  })

  it('matches My Adventures across nested /learn domain and lesson routes', () => {
    const adventures = LEARNING_TOP_LINKS[0]!
    expect(isSidebarLinkActive('/learn', '', adventures)).toBe(true)
    expect(isSidebarLinkActive('/learn/programming', '', adventures)).toBe(true)
    expect(
      isSidebarLinkActive('/learn/programming/programming-foundations/variables', '', adventures)
    ).toBe(true)
    expect(isSidebarLinkActive('/playground', '', adventures)).toBe(false)
  })

  it('distinguishes Achievements (#achievements) from My Progress on /dashboard/progress', () => {
    const achievements = UNIVERSE_LINKS.find((l) => l.id === 'achievements')!
    const progress = UNIVERSE_LINKS.find((l) => l.id === 'my-progress')!

    expect(isSidebarLinkActive('/dashboard/progress', '', progress)).toBe(true)
    expect(isSidebarLinkActive('/dashboard/progress', '', achievements)).toBe(false)

    expect(isSidebarLinkActive('/dashboard/progress', '#achievements', achievements)).toBe(true)
    expect(isSidebarLinkActive('/dashboard/progress', '#achievements', progress)).toBe(false)
  })

  it('includes All Playgrounds plus all 6 interactive laboratory routes', () => {
    expect(LABORATORY_LINKS.length).toBe(7)
    expect(LABORATORY_LINKS[0]?.href).toBe('/playground')
    expect(LABORATORY_LINKS.some((l) => l.href === '/playground/ai/visual-ai-builder')).toBe(true)
  })
})
