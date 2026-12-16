export type ProgValue = number | string | boolean

export type ComparisonOp = '>' | '>=' | '<' | '<=' | '===' | '!=='
export type ArithmeticOp = '+' | '-' | '*' | '/' | '%'

export type Expr =
  | { kind: 'literal'; value: ProgValue }
  | { kind: 'var'; name: string }
  | { kind: 'binary'; op: ArithmeticOp; left: Expr; right: Expr }

export type ProgramInstruction =
  | {
      id: string
      kind: 'set'
      varName: string
      expr: Expr
      label?: string
    }
  | {
      id: string
      kind: 'print'
      template: string
    }
  | {
      id: string
      kind: 'if'
      left: Expr
      op: ComparisonOp
      right: Expr
      thenBody: ProgramInstruction[]
      elseBody?: ProgramInstruction[]
    }
  | {
      id: string
      kind: 'repeat'
      counterVar: string
      from: number
      to: number
      body: ProgramInstruction[]
    }
  | {
      id: string
      kind: 'call'
      fnName: 'applyDiscount' | 'evaluateGrade'
      args: Expr[]
      resultVar: string
    }

export interface MemoryEntry {
  name: string
  value: ProgValue
  valueType: 'number' | 'string' | 'boolean'
}

export interface ExecutionFrame {
  stepIndex: number
  instructionId: string
  kind: ProgramInstruction['kind'] | 'condition-check' | 'loop-check'
  codeLine: string
  explanation: string
  memory: MemoryEntry[]
  output: string[]
  changedVar: string | null
  branchTaken?: 'then' | 'else'
}

export interface ProgramPresetParam {
  key: string
  label: string
  min: number
  max: number
  step: number
  defaultValue: number
  unit?: string
}

export interface ProgramPreset {
  id: string
  title: string
  shortTitle: string
  lessonId: string
  description: string
  params: ProgramPresetParam[]
  buildInstructions: (paramValues: Record<string, number>) => ProgramInstruction[]
}

const MAX_EXECUTION_STEPS = 250

function formatLiteral(val: ProgValue): string {
  if (typeof val === 'string') return `"${val}"`
  return String(val)
}

export function exprToJs(expr: Expr): string {
  switch (expr.kind) {
    case 'literal':
      return formatLiteral(expr.value)
    case 'var':
      return expr.name
    case 'binary':
      return `${exprToJs(expr.left)} ${expr.op} ${exprToJs(expr.right)}`
  }
}

function evalExpr(expr: Expr, env: Map<string, ProgValue>): ProgValue {
  switch (expr.kind) {
    case 'literal':
      return expr.value
    case 'var': {
      const val = env.get(expr.name)
      return val !== undefined ? val : 0
    }
    case 'binary': {
      const l = evalExpr(expr.left, env)
      const r = evalExpr(expr.right, env)
      if (expr.op === '+' && (typeof l === 'string' || typeof r === 'string')) {
        return `${l}${r}`
      }
      const ln = Number(l)
      const rn = Number(r)
      switch (expr.op) {
        case '+':
          return Math.round((ln + rn) * 1000) / 1000
        case '-':
          return Math.round((ln - rn) * 1000) / 1000
        case '*':
          return Math.round(ln * rn * 1000) / 1000
        case '/':
          return rn === 0 ? 0 : Math.round((ln / rn) * 100) / 100
        case '%':
          return rn === 0 ? 0 : ln % rn
      }
    }
  }
}

function evalComparison(left: ProgValue, op: ComparisonOp, right: ProgValue): boolean {
  switch (op) {
    case '>':
      return Number(left) > Number(right)
    case '>=':
      return Number(left) >= Number(right)
    case '<':
      return Number(left) < Number(right)
    case '<=':
      return Number(left) <= Number(right)
    case '===':
      return left === right
    case '!==':
      return left !== right
  }
}

function interpolateTemplate(template: string, env: Map<string, ProgValue>): string {
  return template.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, (_, key: string) => {
    const val = env.get(key)
    return val !== undefined ? String(val) : `{${key}}`
  })
}

function snapshotMemory(env: Map<string, ProgValue>): MemoryEntry[] {
  return Array.from(env.entries()).map(([name, value]) => ({
    name,
    value,
    valueType: typeof value as 'number' | 'string' | 'boolean',
  }))
}

function callBuiltinFunction(fnName: 'applyDiscount' | 'evaluateGrade', args: ProgValue[]): ProgValue {
  if (fnName === 'applyDiscount') {
    const price = Number(args[0] ?? 0)
    const pct = Number(args[1] ?? 0)
    return Math.round(price * (1 - pct / 100))
  }
  const score = Number(args[0] ?? 0)
  if (score >= 70) return 'A (Excellent)'
  if (score >= 60) return 'B (Very Good)'
  if (score >= 50) return 'C (Credit)'
  if (score >= 40) return 'D (Pass)'
  return 'F (Needs Practice)'
}

export function executeProgram(instructions: ProgramInstruction[]): ExecutionFrame[] {
  const env = new Map<string, ProgValue>()
  const output: string[] = []
  const frames: ExecutionFrame[] = []

  function pushFrame(
    instructionId: string,
    kind: ExecutionFrame['kind'],
    codeLine: string,
    explanation: string,
    changedVar: string | null = null,
    branchTaken?: 'then' | 'else'
  ): void {
    if (frames.length >= MAX_EXECUTION_STEPS) return
    frames.push({
      stepIndex: frames.length,
      instructionId,
      kind,
      codeLine,
      explanation,
      memory: snapshotMemory(env),
      output: [...output],
      changedVar,
      branchTaken,
    })
  }

  function runBlock(block: ProgramInstruction[]): void {
    for (const instr of block) {
      if (frames.length >= MAX_EXECUTION_STEPS) return

      if (instr.kind === 'set') {
        const isUpdate = env.has(instr.varName)
        const val = evalExpr(instr.expr, env)
        env.set(instr.varName, val)
        const js = `${isUpdate ? '' : 'let '}${instr.varName} = ${exprToJs(instr.expr)};`
        pushFrame(
          instr.id,
          'set',
          js,
          `${isUpdate ? 'Updated' : 'Created'} variable "${instr.varName}" → ${formatLiteral(val)} (${typeof val}).`,
          instr.varName
        )
      } else if (instr.kind === 'print') {
        const rendered = interpolateTemplate(instr.template, env)
        output.push(rendered)
        pushFrame(
          instr.id,
          'print',
          `console.log("${rendered}");`,
          `Printed to console: "${rendered}".`,
          null
        )
      } else if (instr.kind === 'if') {
        const leftVal = evalExpr(instr.left, env)
        const rightVal = evalExpr(instr.right, env)
        const result = evalComparison(leftVal, instr.op, rightVal)
        const js = `if (${exprToJs(instr.left)} ${instr.op} ${exprToJs(instr.right)})`
        pushFrame(
          instr.id,
          'condition-check',
          js,
          `Checked ${formatLiteral(leftVal)} ${instr.op} ${formatLiteral(rightVal)} → ${result ? 'TRUE (enter if branch)' : 'FALSE (skip to else branch)'}.`,
          null,
          result ? 'then' : 'else'
        )
        if (result) {
          runBlock(instr.thenBody)
        } else if (instr.elseBody && instr.elseBody.length > 0) {
          runBlock(instr.elseBody)
        }
      } else if (instr.kind === 'repeat') {
        const safeFrom = Math.floor(instr.from)
        const safeTo = Math.min(Math.floor(instr.to), safeFrom + 24)
        for (let i = safeFrom; i <= safeTo; i++) {
          if (frames.length >= MAX_EXECUTION_STEPS) break
          env.set(instr.counterVar, i)
          pushFrame(
            instr.id,
            'loop-check',
            `for (let ${instr.counterVar} = ${safeFrom}; ${instr.counterVar} <= ${safeTo}; ${instr.counterVar}++)`,
            `Loop iteration ${i - safeFrom + 1}: set ${instr.counterVar} = ${i} (condition ${i} <= ${safeTo} is true).`,
            instr.counterVar
          )
          runBlock(instr.body)
        }
      } else if (instr.kind === 'call') {
        const evaluatedArgs = instr.args.map((a) => evalExpr(a, env))
        const result = callBuiltinFunction(instr.fnName, evaluatedArgs)
        const isUpdate = env.has(instr.resultVar)
        env.set(instr.resultVar, result)
        const argCode = instr.args.map(exprToJs).join(', ')
        pushFrame(
          instr.id,
          'call',
          `${isUpdate ? '' : 'let '}${instr.resultVar} = ${instr.fnName}(${argCode});`,
          `Called function ${instr.fnName}(${evaluatedArgs.map(formatLiteral).join(', ')}) → returned ${formatLiteral(result)} into "${instr.resultVar}".`,
          instr.resultVar
        )
      }
    }
  }

  runBlock(instructions)
  return frames
}

export function generateJavaScriptCode(
  instructions: ProgramInstruction[],
  indent = ''
): string {
  const seenVars = new Set<string>()

  function render(block: ProgramInstruction[], pad: string): string[] {
    const lines: string[] = []
    for (const instr of block) {
      if (instr.kind === 'set') {
        const keyword = seenVars.has(instr.varName) ? '' : 'let '
        seenVars.add(instr.varName)
        lines.push(`${pad}${keyword}${instr.varName} = ${exprToJs(instr.expr)};`)
      } else if (instr.kind === 'print') {
        const jsTemplate = instr.template.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, '${$1}')
        lines.push(`${pad}console.log(\`${jsTemplate}\`);`)
      } else if (instr.kind === 'if') {
        lines.push(`${pad}if (${exprToJs(instr.left)} ${instr.op} ${exprToJs(instr.right)}) {`)
        lines.push(...render(instr.thenBody, pad + '  '))
        if (instr.elseBody && instr.elseBody.length > 0) {
          lines.push(`${pad}} else {`)
          lines.push(...render(instr.elseBody, pad + '  '))
        }
        lines.push(`${pad}}`)
      } else if (instr.kind === 'repeat') {
        lines.push(
          `${pad}for (let ${instr.counterVar} = ${instr.from}; ${instr.counterVar} <= ${instr.to}; ${instr.counterVar}++) {`
        )
        lines.push(...render(instr.body, pad + '  '))
        lines.push(`${pad}}`)
      } else if (instr.kind === 'call') {
        const keyword = seenVars.has(instr.resultVar) ? '' : 'let '
        seenVars.add(instr.resultVar)
        const argCode = instr.args.map(exprToJs).join(', ')
        lines.push(`${pad}${keyword}${instr.resultVar} = ${instr.fnName}(${argCode});`)
      }
    }
    return lines
  }

  return render(instructions, indent).join('\n')
}

export const PROGRAM_PRESETS: ProgramPreset[] = [
  {
    id: 'jollof-algorithm',
    title: 'Step-by-Step Recipe Algorithm',
    shortTitle: 'Algorithm Sequence',
    lessonId: 'prog-1-algorithms',
    description:
      'Watch how a computer executes ordered steps top-to-bottom to calculate cooking time and print status.',
    params: [
      { key: 'cupsOfRice', label: 'Cups of Rice', min: 1, max: 6, step: 1, defaultValue: 3, unit: 'cups' },
    ],
    buildInstructions: (p) => [
      { id: 'a1', kind: 'set', varName: 'cupsOfRice', expr: { kind: 'literal', value: p.cupsOfRice ?? 3 } },
      {
        id: 'a2',
        kind: 'set',
        varName: 'waterCups',
        expr: {
          kind: 'binary',
          op: '*',
          left: { kind: 'var', name: 'cupsOfRice' },
          right: { kind: 'literal', value: 2 },
        },
      },
      { id: 'a3', kind: 'print', template: 'Step 1: Rinse {cupsOfRice} cups of rice.' },
      { id: 'a4', kind: 'print', template: 'Step 2: Simmer with {waterCups} cups of broth.' },
      { id: 'a5', kind: 'print', template: 'Step 3: Serve hot jollof rice!' },
    ],
  },
  {
    id: 'allowance-budget',
    title: 'Weekly Allowance & Variables',
    shortTitle: 'Variables & Memory',
    lessonId: 'prog-2-variables',
    description:
      'Explore Numbers, Strings, and Booleans as variables update in live memory.',
    params: [
      { key: 'allowance', label: 'Weekly Allowance', min: 500, max: 5000, step: 250, defaultValue: 1500, unit: '₦' },
      { key: 'snackCost', label: 'Snack & Bus Cost', min: 200, max: 3000, step: 100, defaultValue: 900, unit: '₦' },
    ],
    buildInstructions: (p) => [
      { id: 'v1', kind: 'set', varName: 'student', expr: { kind: 'literal', value: 'Amara' } },
      { id: 'v2', kind: 'set', varName: 'allowance', expr: { kind: 'literal', value: p.allowance ?? 1500 } },
      { id: 'v3', kind: 'set', varName: 'snackCost', expr: { kind: 'literal', value: p.snackCost ?? 900 } },
      {
        id: 'v4',
        kind: 'set',
        varName: 'remaining',
        expr: {
          kind: 'binary',
          op: '-',
          left: { kind: 'var', name: 'allowance' },
          right: { kind: 'var', name: 'snackCost' },
        },
      },
      { id: 'v5', kind: 'set', varName: 'hasSavings', expr: { kind: 'literal', value: (p.allowance ?? 1500) > (p.snackCost ?? 900) } },
      { id: 'v6', kind: 'print', template: '{student} has ₦{remaining} left (saved? {hasSavings}).' },
    ],
  },
  {
    id: 'grade-evaluator',
    title: 'Exam Score & Grade Evaluator',
    shortTitle: 'If / Else Conditions',
    lessonId: 'prog-3-conditions',
    description:
      'Adjust the exam score and trace which conditional branch runs at boundary values (70, 50, 40).',
    params: [
      { key: 'score', label: 'Exam Score', min: 0, max: 100, step: 2, defaultValue: 78, unit: '%' },
    ],
    buildInstructions: (p) => [
      { id: 'c1', kind: 'set', varName: 'score', expr: { kind: 'literal', value: p.score ?? 78 } },
      {
        id: 'c2',
        kind: 'if',
        left: { kind: 'var', name: 'score' },
        op: '>=',
        right: { kind: 'literal', value: 70 },
        thenBody: [
          { id: 'c2a', kind: 'set', varName: 'grade', expr: { kind: 'literal', value: 'A (Distinction)' } },
          { id: 'c2b', kind: 'print', template: 'Score {score}% → {grade}. Fantastic work!' },
        ],
        elseBody: [
          {
            id: 'c3',
            kind: 'if',
            left: { kind: 'var', name: 'score' },
            op: '>=',
            right: { kind: 'literal', value: 50 },
            thenBody: [
              { id: 'c3a', kind: 'set', varName: 'grade', expr: { kind: 'literal', value: 'C (Pass)' } },
              { id: 'c3b', kind: 'print', template: 'Score {score}% → {grade}. Solid progress!' },
            ],
            elseBody: [
              { id: 'c4a', kind: 'set', varName: 'grade', expr: { kind: 'literal', value: 'Needs Review' } },
              { id: 'c4b', kind: 'print', template: 'Score {score}% → {grade}. Let us practise again.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'savings-goal',
    title: 'Savings Goal Loop Simulator',
    shortTitle: 'Loops & Accumulator',
    lessonId: 'prog-4-loops',
    description:
      'Watch a `for` loop accumulate weekly deposits and trigger a milestone check when your target is reached.',
    params: [
      { key: 'weeklyDeposit', label: 'Weekly Deposit', min: 500, max: 5000, step: 500, defaultValue: 1500, unit: '₦' },
      { key: 'weeks', label: 'Number of Weeks', min: 2, max: 8, step: 1, defaultValue: 5, unit: 'wks' },
      { key: 'goal', label: 'Savings Goal', min: 2000, max: 20000, step: 1000, defaultValue: 6000, unit: '₦' },
    ],
    buildInstructions: (p) => [
      { id: 'l1', kind: 'set', varName: 'saved', expr: { kind: 'literal', value: 0 } },
      { id: 'l2', kind: 'set', varName: 'weeklyDeposit', expr: { kind: 'literal', value: p.weeklyDeposit ?? 1500 } },
      { id: 'l3', kind: 'set', varName: 'goal', expr: { kind: 'literal', value: p.goal ?? 6000 } },
      {
        id: 'l4',
        kind: 'repeat',
        counterVar: 'week',
        from: 1,
        to: p.weeks ?? 5,
        body: [
          {
            id: 'l4a',
            kind: 'set',
            varName: 'saved',
            expr: {
              kind: 'binary',
              op: '+',
              left: { kind: 'var', name: 'saved' },
              right: { kind: 'var', name: 'weeklyDeposit' },
            },
          },
          { id: 'l4b', kind: 'print', template: 'Week {week}: Total saved = ₦{saved}' },
        ],
      },
      {
        id: 'l5',
        kind: 'if',
        left: { kind: 'var', name: 'saved' },
        op: '>=',
        right: { kind: 'var', name: 'goal' },
        thenBody: [
          { id: 'l5a', kind: 'print', template: 'Goal reached! ₦{saved} meets target ₦{goal}.' },
        ],
        elseBody: [
          { id: 'l5b', kind: 'print', template: 'Keep going! Saved ₦{saved} of ₦{goal} target.' },
        ],
      },
    ],
  },
  {
    id: 'discount-function',
    title: 'Reusable Discount Function',
    shortTitle: 'Functions & Reuse',
    lessonId: 'prog-5-functions',
    description:
      'Call the same `applyDiscount(price, percent)` function on two different items and inspect return values.',
    params: [
      { key: 'discount', label: 'Discount %', min: 5, max: 50, step: 5, defaultValue: 20, unit: '%' },
    ],
    buildInstructions: (p) => [
      { id: 'f1', kind: 'set', varName: 'discount', expr: { kind: 'literal', value: p.discount ?? 20 } },
      {
        id: 'f2',
        kind: 'call',
        fnName: 'applyDiscount',
        args: [{ kind: 'literal', value: 2500 }, { kind: 'var', name: 'discount' }],
        resultVar: 'notebookFinal',
      },
      { id: 'f3', kind: 'print', template: 'Notebook (₦2500) after {discount}% off → ₦{notebookFinal}' },
      {
        id: 'f4',
        kind: 'call',
        fnName: 'applyDiscount',
        args: [{ kind: 'literal', value: 12000 }, { kind: 'var', name: 'discount' }],
        resultVar: 'backpackFinal',
      },
      { id: 'f5', kind: 'print', template: 'Backpack (₦12000) after {discount}% off → ₦{backpackFinal}' },
    ],
  },
  {
    id: 'fizzbuzz-mini',
    title: 'Even / Odd Pattern Classifier',
    shortTitle: 'Problem Solving',
    lessonId: 'prog-6-problem-solving',
    description:
      'Combine loops, modulo arithmetic (`%`), and conditionals to classify numbers automatically.',
    params: [
      { key: 'limit', label: 'Count Up To', min: 3, max: 10, step: 1, defaultValue: 6, unit: '' },
    ],
    buildInstructions: (p) => [
      { id: 'p1', kind: 'set', varName: 'evenCount', expr: { kind: 'literal', value: 0 } },
      {
        id: 'p2',
        kind: 'repeat',
        counterVar: 'n',
        from: 1,
        to: p.limit ?? 6,
        body: [
          {
            id: 'p2a',
            kind: 'set',
            varName: 'remainder',
            expr: {
              kind: 'binary',
              op: '%',
              left: { kind: 'var', name: 'n' },
              right: { kind: 'literal', value: 2 },
            },
          },
          {
            id: 'p2b',
            kind: 'if',
            left: { kind: 'var', name: 'remainder' },
            op: '===',
            right: { kind: 'literal', value: 0 },
            thenBody: [
              {
                id: 'p2c',
                kind: 'set',
                varName: 'evenCount',
                expr: {
                  kind: 'binary',
                  op: '+',
                  left: { kind: 'var', name: 'evenCount' },
                  right: { kind: 'literal', value: 1 },
                },
              },
              { id: 'p2d', kind: 'print', template: '{n} is EVEN' },
            ],
            elseBody: [{ id: 'p2e', kind: 'print', template: '{n} is ODD' }],
          },
        ],
      },
      { id: 'p3', kind: 'print', template: 'Total even numbers found: {evenCount}' },
    ],
  },
]

export function getPresetById(id: string): ProgramPreset {
  return PROGRAM_PRESETS.find((p) => p.id === id) ?? PROGRAM_PRESETS[0]!
}

export function getPresetForLesson(lessonId: string): ProgramPreset {
  return PROGRAM_PRESETS.find((p) => p.lessonId === lessonId) ?? PROGRAM_PRESETS[0]!
}
