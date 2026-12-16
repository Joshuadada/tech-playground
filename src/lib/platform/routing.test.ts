import { describe, it, expect } from 'vitest'
import {
  getDomainMetaBySlug,
  getLessonIdBySlug,
  getLessonUrl,
  getProjectBySlug,
  getProjectUrl,
  getSectionUrl,
  resolveRouteFromPathname,
} from './routing'

describe('Platform Routing & Curriculum Slug Resolution', () => {
  it('maps domain slugs cleanly and returns null for unknown domains', () => {
    expect(getDomainMetaBySlug('programming')?.domainId).toBe('programming')
    expect(getDomainMetaBySlug('artificial-intelligence')?.domainId).toBe('ai-ml')
    expect(getDomainMetaBySlug('data-science')?.domainId).toBe('data-science')
    expect(getDomainMetaBySlug('cybersecurity')?.domainId).toBe('cybersecurity')
    expect(getDomainMetaBySlug('unknown-domain')).toBeNull()
  })

  it('builds hierarchical course/lesson URLs and resolves lesson slugs back to IDs', () => {
    const progUrl = getLessonUrl('programming', 'prog-2-variables')
    expect(progUrl).toBe('/learn/programming/programming-foundations/variables-and-types')
    expect(getLessonIdBySlug('programming', 'variables-and-types')).toBe('prog-2-variables')

    const aiUrl = getLessonUrl('ai-ml', 'module-1-neurons')
    expect(aiUrl).toBe('/learn/artificial-intelligence/machine-learning-foundations/how-neurons-think')
    expect(getLessonIdBySlug('ai-ml', 'how-neurons-think')).toBe('module-1-neurons')

    // Cross-domain slug mismatch must return null
    expect(getLessonIdBySlug('programming', 'how-neurons-think')).toBeNull()
    expect(getLessonIdBySlug('ai-ml', 'non-existent-lesson')).toBeNull()
  })

  it('resolves project slugs and returns null for unknown projects', () => {
    expect(getProjectUrl('proj-xor-classifier')).toBe('/projects/solve-xor-puzzle')
    expect(getProjectBySlug('solve-xor-puzzle')?.id).toBe('proj-xor-classifier')
    expect(getProjectBySlug('does-not-exist')).toBeNull()
  })

  it('maps sections to clean SvelteKit URLs and resolves pathnames accurately', () => {
    expect(getSectionUrl('builder')).toBe('/playground/ai/visual-ai-builder')
    expect(getSectionUrl('programming-lab')).toBe('/playground/programming')
    expect(getSectionUrl('progress')).toBe('/dashboard/progress')

    expect(resolveRouteFromPathname('/explore')).toEqual({ section: 'explore' })
    expect(resolveRouteFromPathname('/playground/data')).toEqual({
      section: 'data-lab',
      domainId: 'data-science',
    })
    expect(
      resolveRouteFromPathname('/learn/artificial-intelligence/machine-learning-foundations/how-networks-learn')
    ).toEqual({
      section: 'learning',
      domainId: 'ai-ml',
      lessonId: 'module-3-training',
      moduleId: 'module-3-training',
    })
  })
})
