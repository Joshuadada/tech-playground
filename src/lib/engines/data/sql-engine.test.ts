import { describe, it, expect } from 'vitest'
import { computeColumnStats, executeSqlQuery, getDatasetById } from './sql-engine'

describe('Data & SQL Educational Engine', () => {
  const cities = getDatasetById('african_cities')

  it('computes accurate summary statistics (count, mean, min, max)', () => {
    const stats = computeColumnStats(cities.rows, 'tech_hub_score')
    expect(stats.count).toBe(8)
    expect(stats.min).toBe(75)
    expect(stats.max).toBe(91)
    expect(stats.mean).toBeGreaterThan(80)
  })

  it('executes SELECT with WHERE, ORDER BY DESC, and LIMIT', () => {
    const res = executeSqlQuery(
      "SELECT city, tech_hub_score FROM cities WHERE region = 'West' ORDER BY tech_hub_score DESC LIMIT 2",
      cities
    )
    expect(res.ok).toBe(true)
    if (res.ok) {
      expect(res.columns).toEqual(['city', 'tech_hub_score'])
      expect(res.rowCount).toBe(2)
      expect(res.rows[0]!.city).toBe('Lagos')
    }
  })

  it('returns clear beginner-friendly errors for unknown tables or columns', () => {
    const badTable = executeSqlQuery('SELECT * FROM rockets', cities)
    expect(badTable.ok).toBe(false)
    if (!badTable.ok) expect(badTable.error).toContain('Unknown table')

    const badCol = executeSqlQuery('SELECT rainfall FROM cities', cities)
    expect(badCol.ok).toBe(false)
    if (!badCol.ok) expect(badCol.error).toContain('Unknown column')
  })
})
