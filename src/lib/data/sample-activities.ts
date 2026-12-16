import type { ActivityRecord } from '../types/learning'

/**
 * Demonstration activity feed items shown to introduce learners to the activity stream.
 * These are clearly marked as example activities.
 */
export const DEMO_SAMPLE_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'demo-act-1',
    title: 'Explored Single Neuron Weights & Bias',
    theme: 'Neural Networks',
    timestamp: 'Example Activity',
    durationText: '8 mins',
    status: 'completed',
  },
  {
    id: 'demo-act-2',
    title: 'Visualized Two-Layer Feature Extraction',
    theme: 'Network Layers',
    timestamp: 'Example Activity',
    durationText: '12 mins',
    status: 'completed',
  },
  {
    id: 'demo-act-3',
    title: 'Configured Dataset Train/Test Split (80/20)',
    theme: 'Data & Datasets',
    timestamp: 'Example Activity',
    durationText: '5 mins',
    status: 'in-progress',
  },
]
