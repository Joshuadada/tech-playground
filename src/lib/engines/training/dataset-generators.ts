/**
 * Deterministic Synthetic Dataset Generators.
 *
 * Implements pure mathematical generators for 2D classification benchmarks:
 * 1. Linearly Separable (Single straight decision hyperplane)
 * 2. XOR (Exclusive OR non-linear quadrant classification)
 * 3. Circle (Concentric radial disks)
 * 4. Spiral (Intertwined Archimedean spiral arms)
 *
 * All generators use a seeded PRNG for strict determinism and reproducibility.
 */

import { SeededRandom } from './prng'
import type {
  DataPoint,
  DatasetGeneratorOptions,
  DatasetId,
  DatasetMetadata,
} from './dataset-types'

/**
 * Educational metadata registry for each synthetic dataset pattern.
 */
export const DATASET_METADATA_REGISTRY: Record<DatasetId, DatasetMetadata> = {
  'linearly-separable': {
    id: 'linearly-separable',
    name: 'Linearly Separable',
    shortDescription: 'Two distinct clusters that can be separated by a single straight line.',
    longDescription:
      'The simplest classification benchmark. Points belong to one of two separated groups. A single artificial neuron or linear model can achieve 100% classification accuracy.',
    difficulty: 'Beginner',
    featureNames: ['Feature 1 (Horizontal)', 'Feature 2 (Vertical)'],
    featureSymbols: ['x₁', 'x₂'],
    classLabels: { 0: 'Class A (Blue)', 1: 'Class B (Amber)' },
    targetConcept: 'Linear Decision Boundary (Hyperplane)',
    mathematicalRule:
      'Class 0 centered at (-2, -2); Class 1 centered at (+2, +2). Separation: x₂ + x₁ > 0.',
  },
  xor: {
    id: 'xor',
    name: 'XOR (Exclusive OR)',
    shortDescription:
      'Diagonal pairs of clusters that cannot be divided by any single straight line.',
    longDescription:
      'The classic AI benchmark made famous by Minsky & Papert in 1969. To solve XOR, a machine learning model must combine multiple linear boundaries using hidden layers.',
    difficulty: 'Intermediate',
    featureNames: ['Feature 1 (X-axis)', 'Feature 2 (Y-axis)'],
    featureSymbols: ['x₁', 'x₂'],
    classLabels: { 0: 'Class A (Diagonal 1)', 1: 'Class B (Diagonal 2)' },
    targetConcept: 'Non-Linear Separation & Hidden Layers',
    mathematicalRule:
      'Class 1 if (x₁ > 0) XOR (x₂ > 0) is false (same sign); Class 0 if signs differ.',
  },
  circle: {
    id: 'circle',
    name: 'Concentric Circles',
    shortDescription: 'An inner circular cluster surrounded completely by an outer ring.',
    longDescription:
      'Points are classified based on their Euclidean distance from the center. A linear model fails because the boundary is circular, demonstrating the power of non-linear activation functions.',
    difficulty: 'Intermediate',
    featureNames: ['Coordinate X', 'Coordinate Y'],
    featureSymbols: ['x₁', 'x₂'],
    classLabels: { 0: 'Inner Core', 1: 'Outer Ring' },
    targetConcept: 'Radial Distance & Non-Linear Mapping',
    mathematicalRule: 'r = √(x₁² + x₂²). Class 0 if r < 2.2; Class 1 if 2.6 < r < 4.2.',
  },
  spiral: {
    id: 'spiral',
    name: 'Two Spirals',
    shortDescription: 'Two intertwined spirals curling around each other.',
    longDescription:
      'A notoriously challenging non-linear benchmark. The boundary winds repeatedly through space, requiring deep networks or sophisticated feature transformations to disentangle.',
    difficulty: 'Advanced',
    featureNames: ['Spatial X', 'Spatial Y'],
    featureSymbols: ['x₁', 'x₂'],
    classLabels: { 0: 'Spiral Arm 1', 1: 'Spiral Arm 2' },
    targetConcept: 'Complex Non-Linear Geometry & Deep Representation',
    mathematicalRule: 'Archimedean curves: r = a · θ. Arm 1 at angle θ, Arm 2 at θ + π.',
  },
}

/**
 * Validates generator configuration parameters.
 */
export function validateGeneratorOptions(options: DatasetGeneratorOptions): void {
  if (!Number.isInteger(options.sampleCount) || options.sampleCount < 10) {
    throw new Error(`Sample count must be an integer >= 10. Received: ${options.sampleCount}`)
  }
  if (options.sampleCount > 2000) {
    throw new Error(`Sample count cannot exceed 2000. Received: ${options.sampleCount}`)
  }
  if (!Number.isFinite(options.seed)) {
    throw new Error(`Seed must be a finite number. Received: ${options.seed}`)
  }
  if (options.noise !== undefined && (!Number.isFinite(options.noise) || options.noise < 0)) {
    throw new Error(`Noise must be a non-negative finite number. Received: ${options.noise}`)
  }
}

/**
 * Rounds a floating point coordinate to 4 decimal places for clean storage and display.
 */
function round4(val: number): number {
  return Math.round(val * 10000) / 10000
}

/**
 * 1. Linearly Separable Dataset Generator
 *
 * Generates two distinct clusters:
 * - Class 0 centered around (-2.0, -2.0)
 * - Class 1 centered around (+2.0, (+2.0)
 * Jittered with Gaussian noise.
 */
export function generateLinearlySeparable(options: DatasetGeneratorOptions): DataPoint[] {
  validateGeneratorOptions(options)
  const rng = new SeededRandom(options.seed)
  const noise = options.noise ?? 0.6
  const points: DataPoint[] = []

  const half = Math.floor(options.sampleCount / 2)
  const class0Count = half
  const class1Count = options.sampleCount - half

  // Class 0: Center at (-2.0, -2.0)
  for (let i = 0; i < class0Count; i++) {
    const x1 = round4(-2.0 + rng.nextGaussian(0, noise))
    const x2 = round4(-2.0 + rng.nextGaussian(0, noise))
    points.push({
      id: `ls-${i}`,
      features: [x1, x2],
      label: 0,
    })
  }

  // Class 1: Center at (+2.0, +2.0)
  for (let i = 0; i < class1Count; i++) {
    const x1 = round4(2.0 + rng.nextGaussian(0, noise))
    const x2 = round4(2.0 + rng.nextGaussian(0, noise))
    points.push({
      id: `ls-${class0Count + i}`,
      features: [x1, x2],
      label: 1,
    })
  }

  return points
}

/**
 * 2. XOR Dataset Generator
 *
 * Generates 4 clusters in Cartesian quadrants:
 * - Quadrants 1 (+, +) and 3 (-, -) -> Class 1
 * - Quadrants 2 (-, +) and 4 (+, -) -> Class 0
 */
export function generateXOR(options: DatasetGeneratorOptions): DataPoint[] {
  validateGeneratorOptions(options)
  const rng = new SeededRandom(options.seed)
  const noise = options.noise ?? 0.55
  const points: DataPoint[] = []

  const centers: Array<{ x1: number; x2: number; label: number }> = [
    { x1: 2.2, x2: 2.2, label: 1 }, // Quadrant 1: (+, +) -> 1
    { x1: -2.2, x2: 2.2, label: 0 }, // Quadrant 2: (-, +) -> 0
    { x1: -2.2, x2: -2.2, label: 1 }, // Quadrant 3: (-, -) -> 1
    { x1: 2.2, x2: -2.2, label: 0 }, // Quadrant 4: (+, -) -> 0
  ]

  const countPerCluster = Math.floor(options.sampleCount / 4)
  const remainder = options.sampleCount % 4

  let idCounter = 0
  for (let c = 0; c < 4; c++) {
    const numPoints = countPerCluster + (c < remainder ? 1 : 0)
    const center = centers[c]!
    for (let i = 0; i < numPoints; i++) {
      const x1 = round4(center.x1 + rng.nextGaussian(0, noise))
      const x2 = round4(center.x2 + rng.nextGaussian(0, noise))
      points.push({
        id: `xor-${idCounter++}`,
        features: [x1, x2],
        label: center.label,
      })
    }
  }

  return points
}

/**
 * 3. Concentric Circles Dataset Generator
 *
 * Generates an inner disk and an outer concentric ring:
 * - Inner disk: radius r in [0.2, 1.6], label 0
 * - Outer ring: radius r in [2.7, 4.2], label 1
 */
export function generateCircle(options: DatasetGeneratorOptions): DataPoint[] {
  validateGeneratorOptions(options)
  const rng = new SeededRandom(options.seed)
  const noise = options.noise ?? 0.18
  const points: DataPoint[] = []

  const half = Math.floor(options.sampleCount / 2)
  const class0Count = half
  const class1Count = options.sampleCount - half

  // Inner circle (Class 0)
  for (let i = 0; i < class0Count; i++) {
    const theta = rng.nextInRange(0, 2 * Math.PI)
    // Uniform area sampling: r = sqrt(uniform) * maxR
    const r = Math.sqrt(rng.next()) * 1.6 + 0.1 + rng.nextGaussian(0, noise)
    const x1 = round4(r * Math.cos(theta))
    const x2 = round4(r * Math.sin(theta))
    points.push({
      id: `circ-${i}`,
      features: [x1, x2],
      label: 0,
    })
  }

  // Outer ring (Class 1)
  for (let i = 0; i < class1Count; i++) {
    const theta = rng.nextInRange(0, 2 * Math.PI)
    const r = rng.nextInRange(2.8, 4.2) + rng.nextGaussian(0, noise)
    const x1 = round4(r * Math.cos(theta))
    const x2 = round4(r * Math.sin(theta))
    points.push({
      id: `circ-${class0Count + i}`,
      features: [x1, x2],
      label: 1,
    })
  }

  return points
}

/**
 * 4. Two Spirals Dataset Generator
 *
 * Generates two intertwined Archimedean spiral arms:
 * - Arm 0: theta in [0, 3pi], label 0
 * - Arm 1: theta + pi, label 1
 */
export function generateSpiral(options: DatasetGeneratorOptions): DataPoint[] {
  validateGeneratorOptions(options)
  const rng = new SeededRandom(options.seed)
  const noise = options.noise ?? 0.15
  const points: DataPoint[] = []

  const half = Math.floor(options.sampleCount / 2)
  const class0Count = half
  const class1Count = options.sampleCount - half

  // Arm 0 (Class 0)
  for (let i = 0; i < class0Count; i++) {
    const t = (i / class0Count) * 3.2 * Math.PI
    const r = (i / class0Count) * 4.0 + 0.4
    const x1 = round4(r * Math.sin(t) + rng.nextGaussian(0, noise))
    const x2 = round4(r * Math.cos(t) + rng.nextGaussian(0, noise))
    points.push({
      id: `spi-0-${i}`,
      features: [x1, x2],
      label: 0,
    })
  }

  // Arm 1 (Class 1, rotated by 180 deg / pi radians)
  for (let i = 0; i < class1Count; i++) {
    const t = (i / class1Count) * 3.2 * Math.PI
    const r = (i / class1Count) * 4.0 + 0.4
    const x1 = round4(-r * Math.sin(t) + rng.nextGaussian(0, noise))
    const x2 = round4(-r * Math.cos(t) + rng.nextGaussian(0, noise))
    points.push({
      id: `spi-1-${i}`,
      features: [x1, x2],
      label: 1,
    })
  }

  return points
}

/**
 * Dispatcher function for generating a synthetic dataset by identifier.
 */
export function generateDataset(id: DatasetId, options: DatasetGeneratorOptions): DataPoint[] {
  switch (id) {
    case 'linearly-separable':
      return generateLinearlySeparable(options)
    case 'xor':
      return generateXOR(options)
    case 'circle':
      return generateCircle(options)
    case 'spiral':
      return generateSpiral(options)
    default: {
      const _exhaustiveCheck: never = id
      throw new Error(`Unsupported dataset id: ${_exhaustiveCheck}`)
    }
  }
}
