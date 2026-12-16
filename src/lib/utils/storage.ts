/**
 * Safe, typed localStorage persistence wrapper with versioning and fallback.
 */

export interface StorageOptions<T> {
  key: string
  version: number
  fallback: T
  migrate?: (storedData: unknown, oldVersion: number) => T
}

class SafeStorageService {
  private memoryFallback: Map<string, string> = new Map()

  /**
   * Verify if browser localStorage is actually accessible and working.
   */
  public isStorageAvailable(): boolean {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
      return false
    }
    try {
      const probeKey = '__storage_test_probe__'
      window.localStorage.setItem(probeKey, '1')
      window.localStorage.removeItem(probeKey)
      return true
    } catch {
      return false
    }
  }

  /**
   * Read raw string from available storage or in-memory fallback.
   */
  private getRaw(key: string): string | null {
    if (this.isStorageAvailable()) {
      try {
        return window.localStorage.getItem(key)
      } catch (err) {
        console.warn(`[SafeStorage] Failed reading item "${key}" from localStorage:`, err)
      }
    }
    return this.memoryFallback.get(key) ?? null
  }

  /**
   * Write raw string to available storage or in-memory fallback.
   */
  private setRaw(key: string, value: string): boolean {
    let success = false
    if (this.isStorageAvailable()) {
      try {
        window.localStorage.setItem(key, value)
        success = true
      } catch (err) {
        console.warn(`[SafeStorage] Failed writing item "${key}" to localStorage:`, err)
      }
    }
    this.memoryFallback.set(key, value)
    return success || this.memoryFallback.has(key)
  }

  /**
   * Retrieve a typed, versioned object from storage.
   */
  public get<T>(options: StorageOptions<T>): T {
    const raw = this.getRaw(options.key)
    if (raw === null) {
      return options.fallback
    }

    try {
      const parsed = JSON.parse(raw) as { version?: number; data?: unknown }
      if (!parsed || typeof parsed !== 'object') {
        return options.fallback
      }

      const storedVersion = typeof parsed.version === 'number' ? parsed.version : 0

      // Match version
      if (storedVersion === options.version && 'data' in parsed) {
        return parsed.data as T
      }

      // Run migration if version differs
      if (options.migrate && 'data' in parsed) {
        try {
          const migrated = options.migrate(parsed.data, storedVersion)
          this.set(options.key, migrated, options.version)
          return migrated
        } catch (migErr) {
          console.warn(`[SafeStorage] Migration failed for key "${options.key}":`, migErr)
          return options.fallback
        }
      }

      // If no migration was provided or format mismatch, return fallback
      return options.fallback
    } catch (parseErr) {
      console.warn(`[SafeStorage] Invalid JSON for key "${options.key}":`, parseErr)
      return options.fallback
    }
  }

  /**
   * Persist typed, versioned data to storage.
   */
  public set<T>(key: string, data: T, version: number): boolean {
    try {
      const payload = JSON.stringify({
        version,
        timestamp: new Date().toISOString(),
        data,
      })
      return this.setRaw(key, payload)
    } catch (err) {
      console.warn(`[SafeStorage] Failed to serialize data for key "${key}":`, err)
      return false
    }
  }

  /**
   * Remove item from storage.
   */
  public remove(key: string): void {
    if (this.isStorageAvailable()) {
      try {
        window.localStorage.removeItem(key)
      } catch (err) {
        console.warn(`[SafeStorage] Failed to remove item "${key}":`, err)
      }
    }
    this.memoryFallback.delete(key)
  }

  /**
   * Clear all items in memory fallback.
   */
  public clearMemoryFallback(): void {
    this.memoryFallback.clear()
  }
}

export const safeStorage = new SafeStorageService()
