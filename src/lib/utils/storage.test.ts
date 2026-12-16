import { describe, it, expect, beforeEach, vi } from 'vitest'
import { safeStorage } from './storage'

describe('safeStorage persistence utility', () => {
  beforeEach(() => {
    safeStorage.clearMemoryFallback()
    window.localStorage.clear()
    vi.restoreAllMocks()
  })

  it('returns fallback when key does not exist', () => {
    const value = safeStorage.get({
      key: 'test_missing_key',
      version: 1,
      fallback: { score: 42 },
    })
    expect(value).toEqual({ score: 42 })
  })

  it('persists and retrieves typed data successfully', () => {
    const payload = { userId: 'student-1', progress: 85 }
    const success = safeStorage.set('test_learner_progress', payload, 1)

    expect(success).toBe(true)

    const retrieved = safeStorage.get({
      key: 'test_learner_progress',
      version: 1,
      fallback: { userId: 'default', progress: 0 },
    })

    expect(retrieved).toEqual(payload)
  })

  it('safely recovers from invalid JSON in storage without throwing', () => {
    window.localStorage.setItem('corrupted_key', 'INVALID{{JSON')

    const retrieved = safeStorage.get({
      key: 'corrupted_key',
      version: 1,
      fallback: { recovered: true },
    })

    expect(retrieved).toEqual({ recovered: true })
  })

  it('executes schema migration when stored version is outdated', () => {
    interface V1Data {
      name: string
    }
    interface V2Data {
      name: string
      level: number
    }

    safeStorage.set<V1Data>('migration_test', { name: 'Alex' }, 1)

    const migrated = safeStorage.get<V2Data>({
      key: 'migration_test',
      version: 2,
      fallback: { name: 'Alex', level: 1 },
      migrate: (oldData: unknown, oldVersion: number) => {
        expect(oldVersion).toBe(1)
        const typed = oldData as V1Data
        return {
          name: typed.name,
          level: 2, // migrated field
        }
      },
    })

    expect(migrated).toEqual({ name: 'Alex', level: 2 })
  })

  it('removes keys cleanly from storage and memory', () => {
    safeStorage.set('to_remove', { hello: 'world' }, 1)
    safeStorage.remove('to_remove')

    const val = safeStorage.get({
      key: 'to_remove',
      version: 1,
      fallback: null,
    })
    expect(val).toBeNull()
  })
})
