export type CellValue = string | number

export interface DataColumn {
  key: string
  label: string
  type: 'string' | 'number'
  unit?: string
}

export interface TabularDataset {
  id: 'african_cities' | 'student_study'
  tableName: string
  title: string
  description: string
  columns: DataColumn[]
  rows: Record<string, CellValue>[]
  starterQueries: { label: string; sql: string }[]
}

export interface ColumnStats {
  count: number
  mean: number
  min: number
  max: number
}

export interface SqlQueryResult {
  ok: true
  columns: string[]
  rows: Record<string, CellValue>[]
  rowCount: number
  summary: string
}

export interface SqlQueryError {
  ok: false
  error: string
}

export type SqlExecutionResponse = SqlQueryResult | SqlQueryError

export const SAMPLE_DATASETS: TabularDataset[] = [
  {
    id: 'african_cities',
    tableName: 'cities',
    title: 'African Cities Tech & Climate Snapshot',
    description:
      'Educational sample table comparing regional cities across sunlight hours, average temperature, and tech ecosystem index.',
    columns: [
      { key: 'city', label: 'City', type: 'string' },
      { key: 'country', label: 'Country', type: 'string' },
      { key: 'region', label: 'Region', type: 'string' },
      { key: 'solar_hours', label: 'Solar Hours/Yr', type: 'number', unit: 'hrs' },
      { key: 'avg_temp_c', label: 'Avg Temp', type: 'number', unit: '°C' },
      { key: 'tech_hub_score', label: 'Tech Hub Score', type: 'number', unit: '/100' },
    ],
    rows: [
      { city: 'Lagos', country: 'Nigeria', region: 'West', solar_hours: 1920, avg_temp_c: 27, tech_hub_score: 91 },
      { city: 'Nairobi', country: 'Kenya', region: 'East', solar_hours: 2490, avg_temp_c: 19, tech_hub_score: 88 },
      { city: 'Kigali', country: 'Rwanda', region: 'East', solar_hours: 2150, avg_temp_c: 21, tech_hub_score: 82 },
      { city: 'Accra', country: 'Ghana', region: 'West', solar_hours: 2380, avg_temp_c: 27, tech_hub_score: 79 },
      { city: 'Cape Town', country: 'South Africa', region: 'South', solar_hours: 3090, avg_temp_c: 17, tech_hub_score: 90 },
      { city: 'Cairo', country: 'Egypt', region: 'North', solar_hours: 3450, avg_temp_c: 22, tech_hub_score: 86 },
      { city: 'Abuja', country: 'Nigeria', region: 'West', solar_hours: 2620, avg_temp_c: 26, tech_hub_score: 76 },
      { city: 'Dakar', country: 'Senegal', region: 'West', solar_hours: 2980, avg_temp_c: 25, tech_hub_score: 75 },
    ],
    starterQueries: [
      { label: 'All Cities', sql: 'SELECT * FROM cities' },
      { label: 'West African Cities', sql: "SELECT city, country, tech_hub_score FROM cities WHERE region = 'West' ORDER BY tech_hub_score DESC" },
      { label: 'Top 3 Sunniest', sql: 'SELECT city, country, solar_hours FROM cities ORDER BY solar_hours DESC LIMIT 3' },
      { label: 'Tech Score > 85', sql: 'SELECT city, tech_hub_score FROM cities WHERE tech_hub_score > 85 ORDER BY tech_hub_score DESC' },
    ],
  },
  {
    id: 'student_study',
    tableName: 'study_logs',
    title: 'Student Study Habits (Sample Dataset)',
    description:
      'Synthetic educational records exploring weekly study hours, sleep hours, and quiz scores across subjects.',
    columns: [
      { key: 'student', label: 'Student', type: 'string' },
      { key: 'subject', label: 'Subject', type: 'string' },
      { key: 'study_hours', label: 'Study Hours', type: 'number', unit: 'hrs' },
      { key: 'sleep_hours', label: 'Sleep Hours', type: 'number', unit: 'hrs' },
      { key: 'quiz_score', label: 'Quiz Score', type: 'number', unit: '%' },
    ],
    rows: [
      { student: 'Chidi', subject: 'Math', study_hours: 6, sleep_hours: 8, quiz_score: 88 },
      { student: 'Zainab', subject: 'Computing', study_hours: 7, sleep_hours: 8, quiz_score: 94 },
      { student: 'Tunde', subject: 'Physics', study_hours: 3, sleep_hours: 6, quiz_score: 64 },
      { student: 'Amina', subject: 'Computing', study_hours: 5, sleep_hours: 7, quiz_score: 85 },
      { student: 'Kofi', subject: 'Math', study_hours: 4, sleep_hours: 8, quiz_score: 76 },
      { student: 'Ngozi', subject: 'Physics', study_hours: 6, sleep_hours: 7, quiz_score: 82 },
      { student: 'Bola', subject: 'Computing', study_hours: 2, sleep_hours: 5, quiz_score: 58 },
      { student: 'Lina', subject: 'Math', study_hours: 8, sleep_hours: 8, quiz_score: 96 },
    ],
    starterQueries: [
      { label: 'All Logs', sql: 'SELECT * FROM study_logs' },
      { label: 'Top 3 Quiz Scores', sql: 'SELECT student, subject, quiz_score FROM study_logs ORDER BY quiz_score DESC LIMIT 3' },
      { label: 'Computing Students', sql: "SELECT student, study_hours, quiz_score FROM study_logs WHERE subject = 'Computing'" },
      { label: 'Score >= 85', sql: 'SELECT student, study_hours, quiz_score FROM study_logs WHERE quiz_score >= 85 ORDER BY quiz_score DESC' },
    ],
  },
]

export function getDatasetById(id: string): TabularDataset {
  return SAMPLE_DATASETS.find((d) => d.id === id) ?? SAMPLE_DATASETS[0]!
}

export function computeColumnStats(
  rows: Record<string, CellValue>[],
  columnKey: string
): ColumnStats {
  const nums = rows
    .map((r) => r[columnKey])
    .filter((v): v is number => typeof v === 'number' && !Number.isNaN(v))

  if (nums.length === 0) {
    return { count: 0, mean: 0, min: 0, max: 0 }
  }

  const sum = nums.reduce((acc, n) => acc + n, 0)
  return {
    count: nums.length,
    mean: Math.round((sum / nums.length) * 10) / 10,
    min: Math.min(...nums),
    max: Math.max(...nums),
  }
}

export function executeSqlQuery(sqlInput: string, dataset: TabularDataset): SqlExecutionResponse {
  const cleaned = sqlInput.trim().replace(/;+$/, '').replace(/\s+/g, ' ')
  if (!cleaned) {
    return { ok: false, error: 'Please enter a SQL query, such as: SELECT * FROM ' + dataset.tableName }
  }

  const regex =
    /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+WHERE\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(=|!=|>=|<=|>|<)\s*(.+?))?(?:\s+ORDER\s+BY\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i

  const match = cleaned.match(regex)
  if (!match) {
    return {
      ok: false,
      error: `Could not parse SQL. Use: SELECT <columns or *> FROM ${dataset.tableName} [WHERE col op value] [ORDER BY col ASC|DESC] [LIMIT n]`,
    }
  }

  const [, rawCols, tableName, whereCol, whereOp, rawWhereVal, orderCol, orderDir, rawLimit] = match

  if (tableName!.toLowerCase() !== dataset.tableName.toLowerCase()) {
    return {
      ok: false,
      error: `Unknown table "${tableName}". The active table is "${dataset.tableName}".`,
    }
  }

  const validColKeys = dataset.columns.map((c) => c.key)
  let selectedCols: string[]
  if (rawCols!.trim() === '*') {
    selectedCols = [...validColKeys]
  } else {
    selectedCols = rawCols!
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const invalid = selectedCols.find((c) => !validColKeys.includes(c))
    if (invalid) {
      return {
        ok: false,
        error: `Unknown column "${invalid}". Available columns: ${validColKeys.join(', ')}.`,
      }
    }
  }

  let workingRows = [...dataset.rows]

  if (whereCol && whereOp && rawWhereVal !== undefined) {
    if (!validColKeys.includes(whereCol)) {
      return {
        ok: false,
        error: `Unknown WHERE column "${whereCol}". Available columns: ${validColKeys.join(', ')}.`,
      }
    }
    const trimmedVal = rawWhereVal.trim()
    const isQuoted =
      (trimmedVal.startsWith("'") && trimmedVal.endsWith("'")) ||
      (trimmedVal.startsWith('"') && trimmedVal.endsWith('"'))
    const parsedVal: CellValue = isQuoted
      ? trimmedVal.slice(1, -1)
      : !Number.isNaN(Number(trimmedVal))
        ? Number(trimmedVal)
        : trimmedVal

    workingRows = workingRows.filter((row) => {
      const cell = row[whereCol]
      if (cell === undefined) return false
      if (typeof parsedVal === 'string' && typeof cell === 'string') {
        const a = cell.toLowerCase()
        const b = parsedVal.toLowerCase()
        if (whereOp === '=') return a === b
        if (whereOp === '!=') return a !== b
        return false
      }
      const cn = Number(cell)
      const pn = Number(parsedVal)
      switch (whereOp) {
        case '=':
          return cn === pn
        case '!=':
          return cn !== pn
        case '>':
          return cn > pn
        case '>=':
          return cn >= pn
        case '<':
          return cn < pn
        case '<=':
          return cn <= pn
        default:
          return false
      }
    })
  }

  if (orderCol) {
    if (!validColKeys.includes(orderCol)) {
      return {
        ok: false,
        error: `Unknown ORDER BY column "${orderCol}". Available columns: ${validColKeys.join(', ')}.`,
      }
    }
    const dir = orderDir?.toUpperCase() === 'DESC' ? -1 : 1
    workingRows.sort((a, b) => {
      const av = a[orderCol]!
      const bv = b[orderCol]!
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * dir
      }
      return String(av).localeCompare(String(bv)) * dir
    })
  }

  if (rawLimit) {
    const limitNum = Math.max(0, parseInt(rawLimit, 10))
    workingRows = workingRows.slice(0, limitNum)
  }

  const projectedRows = workingRows.map((row) => {
    const projected: Record<string, CellValue> = {}
    for (const col of selectedCols) {
      projected[col] = row[col]!
    }
    return projected
  })

  return {
    ok: true,
    columns: selectedCols,
    rows: projectedRows,
    rowCount: projectedRows.length,
    summary: `Returned ${projectedRows.length} ${projectedRows.length === 1 ? 'row' : 'rows'} from "${dataset.tableName}".`,
  }
}
