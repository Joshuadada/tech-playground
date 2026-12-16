/**
 * Pure mathematical activation functions and descriptors.
 */

export type ActivationFunctionName = 'relu' | 'sigmoid' | 'linear'

export interface ActivationFunctionMetadata {
  name: ActivationFunctionName
  label: string
  formulaLatex: string
  formulaPlain: string
  description: string
  range: string
  compute: (z: number) => number
  derivative?: (z: number) => number
}

/**
 * Rectified Linear Unit (ReLU)
 * f(z) = max(0, z)
 */
export function relu(z: number): number {
  if (Number.isNaN(z)) return 0
  return Math.max(0, z)
}

/**
 * Derivative of ReLU:
 * f'(z) = 1 if z > 0, else 0
 */
export function reluDerivative(z: number): number {
  if (Number.isNaN(z)) return 0
  return z > 0 ? 1 : 0
}

/**
 * Numerically stable Sigmoid
 * f(z) = 1 / (1 + e^(-z))
 * Clamped to avoid floating point overflow at extreme values.
 */
export function sigmoid(z: number): number {
  if (Number.isNaN(z)) return 0.5
  // Prevent overflow in Math.exp(-z)
  if (z < -45) return 0
  if (z > 45) return 1
  return 1 / (1 + Math.exp(-z))
}

/**
 * Derivative of Sigmoid:
 * f'(z) = sigmoid(z) * (1 - sigmoid(z))
 * Can optionally accept already-computed activation `a` to save computation.
 */
export function sigmoidDerivative(z: number, a?: number): number {
  const s = a !== undefined && Number.isFinite(a) ? a : sigmoid(z)
  return s * (1 - s)
}

/**
 * Linear / Identity
 * f(z) = z
 */
export function linear(z: number): number {
  if (Number.isNaN(z)) return 0
  if (!Number.isFinite(z)) {
    return z > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER
  }
  return z
}

/**
 * Derivative of Linear:
 * f'(z) = 1
 */
export function linearDerivative(_z: number): number {
  return 1
}

export const ACTIVATION_FUNCTIONS: Record<ActivationFunctionName, ActivationFunctionMetadata> = {
  relu: {
    name: 'relu',
    label: 'ReLU (Rectified Linear Unit)',
    formulaLatex: 'f(z) = \\max(0, z)',
    formulaPlain: 'f(z) = max(0, z)',
    description:
      'Outputs z if positive; otherwise outputs 0. The most popular hidden layer activation in modern AI.',
    range: '[0, +∞)',
    compute: relu,
    derivative: reluDerivative,
  },
  sigmoid: {
    name: 'sigmoid',
    label: 'Sigmoid',
    formulaLatex: 'f(z) = \\frac{1}{1 + e^{-z}}',
    formulaPlain: 'f(z) = 1 / (1 + e^(-z))',
    description:
      'Squashes any real number into a smooth range between 0 and 1. Great for binary probabilities.',
    range: '(0, 1)',
    compute: sigmoid,
    derivative: sigmoidDerivative,
  },
  linear: {
    name: 'linear',
    label: 'Linear (Identity)',
    formulaLatex: 'f(z) = z',
    formulaPlain: 'f(z) = z',
    description:
      'Passes the weighted sum directly through without change. Commonly used for continuous regression outputs.',
    range: '(-∞, +∞)',
    compute: linear,
    derivative: linearDerivative,
  },
}

export function computeActivation(name: ActivationFunctionName, z: number): number {
  const fn = ACTIVATION_FUNCTIONS[name]
  return fn ? fn.compute(z) : z
}

export function computeActivationDerivative(
  name: ActivationFunctionName,
  z: number,
  a?: number
): number {
  if (name === 'relu') {
    return reluDerivative(z)
  }
  if (name === 'sigmoid') {
    return sigmoidDerivative(z, a)
  }
  if (name === 'linear') {
    return linearDerivative(z)
  }
  return 1
}
