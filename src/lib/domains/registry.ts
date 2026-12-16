import type {
  ActiveDomainId,
  GuidedProjectDefinition,
  LearningDomainDefinition,
  PlaygroundLabDefinition,
} from '../types/domain'

export const LEARNING_DOMAINS: LearningDomainDefinition[] = [
  {
    id: 'programming',
    name: 'Programming & Software Development',
    shortName: 'Programming',
    tagline: 'Think in algorithms, trace variables, master loops, and build real programs.',
    description:
      'Start from zero and learn how computers follow instructions. Manipulate live variables, step through conditionals and loops visually, and transition smoothly into real JavaScript code.',
    status: 'active',
    accent: 'teal',
    difficultyRange: 'Beginner → Intermediate',
    prerequisites: 'None - designed for first-time learners',
    estimatedHours: 2,
    lessonCount: 6,
    labCount: 1,
    projectCount: 2,
    outcomes: [
      'Break everyday problems into clear, step-by-step algorithms',
      'Store and transform values using variables and data types',
      'Control program flow with conditions, loops, and reusable functions',
    ],
    featuredLabSection: 'programming-lab',
    firstLessonId: 'prog-1-algorithms',
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence & Machine Learning',
    shortName: 'AI & ML',
    tagline: 'Inspect real neurons, train models with gradient descent, and build visual AI pipelines.',
    description:
      'Discover how machines learn patterns from examples instead of fixed rules. Experiment with live 2D datasets, forward and backward propagation, decision boundaries, and Blockly ML workflows.',
    status: 'active',
    accent: 'purple',
    difficultyRange: 'Beginner → Intermediate',
    prerequisites: 'None - accessible visual entry point (no coding required)',
    estimatedHours: 2,
    lessonCount: 6,
    labCount: 3,
    projectCount: 2,
    outcomes: [
      'Explain how datasets, features, labels, and train/test splits work',
      'Trace weights, biases, and activations inside neural networks',
      'Assemble, train, and evaluate end-to-end neural network pipelines',
    ],
    featuredLabSection: 'builder',
    firstLessonId: 'module-0-intro-ai',
  },
  {
    id: 'data-science',
    name: 'Data & Data Science',
    shortName: 'Data Science',
    tagline: 'Clean tables, discover patterns with live charts, and query databases with SQL.',
    description:
      'Learn how raw records become meaningful insight. Filter, sort, visualise, and query relatable real-world datasets - from Lagos weather logs to student study habits - right in your browser.',
    status: 'active',
    accent: 'sky',
    difficultyRange: 'Beginner → Intermediate',
    prerequisites: 'None - basic comfort with numbers and tables',
    estimatedHours: 1.5,
    lessonCount: 3,
    labCount: 1,
    projectCount: 1,
    outcomes: [
      'Inspect structured tables, data types, and summary statistics',
      'Compare distributions and trends using interactive visual charts',
      'Write and execute introductory SQL SELECT, WHERE, and ORDER BY queries',
    ],
    featuredLabSection: 'data-lab',
    firstLessonId: 'data-1-tables',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Digital Safety',
    shortName: 'Cybersecurity',
    tagline: 'Defend accounts, spot phishing traps, and see how encryption protects messages.',
    description:
      'Build practical digital defence habits through safe, hands-on simulations. Test password entropy with sample strings, inspect suspicious messages for red flags, and experiment with classical encryption.',
    status: 'active',
    accent: 'amber',
    difficultyRange: 'Beginner',
    prerequisites: 'None - essential for every digital citizen',
    estimatedHours: 1,
    lessonCount: 3,
    labCount: 1,
    projectCount: 1,
    outcomes: [
      'Measure password strength, length, and entropy safely',
      'Spot social engineering and phishing indicators before clicking',
      'Demonstrate how encryption keys scramble and restore readable text',
    ],
    featuredLabSection: 'cyber-lab',
    firstLessonId: 'cyber-1-passwords',
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    shortName: 'Web Dev',
    tagline: 'Build responsive webpages with HTML, CSS, and interactive components.',
    description:
      'Planned domain covering semantic HTML structure, modern CSS layout, responsive design, and interactive browser APIs.',
    status: 'coming-soon',
    accent: 'slate',
    difficultyRange: 'Beginner → Intermediate',
    prerequisites: 'Programming Foundations recommended',
    estimatedHours: 3,
    lessonCount: 0,
    labCount: 0,
    projectCount: 0,
    outcomes: [
      'Structure accessible pages with semantic HTML',
      'Design responsive layouts with Flexbox and CSS Grid',
    ],
  },
  {
    id: 'cloud-networking',
    name: 'Networking & Cloud Fundamentals',
    shortName: 'Cloud & Networks',
    tagline: 'Trace how packets travel across the internet and how cloud servers scale.',
    description:
      'Planned domain exploring IP addresses, DNS, HTTP request/response cycles, and cloud deployment concepts.',
    status: 'coming-soon',
    accent: 'slate',
    difficultyRange: 'Intermediate',
    prerequisites: 'Programming or Cybersecurity Foundations',
    estimatedHours: 2,
    lessonCount: 0,
    labCount: 0,
    projectCount: 0,
    outcomes: [
      'Visualise how browsers, DNS, and servers exchange requests',
      'Understand cloud hosting, APIs, and reliability basics',
    ],
  },
  {
    id: 'robotics-iot',
    name: 'Robotics & Internet of Things',
    shortName: 'Robotics & IoT',
    tagline: 'Connect sensors, actuators, and feedback loops to the physical world.',
    description:
      'Planned domain introducing microcontrollers, sensor inputs, and automated control logic.',
    status: 'coming-soon',
    accent: 'slate',
    difficultyRange: 'Intermediate',
    prerequisites: 'Programming Foundations',
    estimatedHours: 2.5,
    lessonCount: 0,
    labCount: 0,
    projectCount: 0,
    outcomes: [
      'Model sensor-to-actuator control loops',
      'Combine programming logic with physical world inputs',
    ],
  },
]

export const ACTIVE_DOMAINS = LEARNING_DOMAINS.filter((d) => d.status === 'active')
export const PLANNED_DOMAINS = LEARNING_DOMAINS.filter((d) => d.status === 'coming-soon')

export const PLAYGROUND_LABS: PlaygroundLabDefinition[] = [
  {
    id: 'lab-programming',
    domainId: 'programming',
    title: 'Programming Playground',
    shortTitle: 'Programming Lab',
    description:
      'Assemble visual instructions or edit real code, step through each line, and watch variables, conditions, and loops execute in real time.',
    difficulty: 'beginner',
    targetSection: 'programming-lab',
    highlights: ['Step-by-step execution trace', 'Live memory & variable inspector', 'Visual blocks + JavaScript view'],
    accent: 'teal',
  },
  {
    id: 'lab-visual-ai',
    domainId: 'ai-ml',
    title: 'Visual AI Builder',
    shortTitle: 'Visual AI Builder',
    description:
      'Snap Blockly blocks for datasets, neural layers, and training settings to train a real multi-layer perceptron in your browser.',
    difficulty: 'beginner',
    targetSection: 'builder',
    highlights: ['Blockly visual ML pipelines', 'Real backpropagation engine', 'Live decision boundary canvas'],
    accent: 'purple',
  },
  {
    id: 'lab-neural-explorer',
    domainId: 'ai-ml',
    title: 'Neural Network Explorer',
    shortTitle: 'Neuron Explorer',
    description:
      'Inspect individual artificial neurons, tweak weights and biases, and step through forward propagation math.',
    difficulty: 'beginner',
    targetSection: 'neural-network',
    highlights: ['Interactive SVG network graph', 'Weight & bias sliders', 'Forward pass step player'],
    accent: 'purple',
  },
  {
    id: 'lab-training-lab',
    domainId: 'ai-ml',
    title: 'Data & Training Lab',
    shortTitle: 'ML Training Lab',
    description:
      'Explore synthetic 2D classification datasets (Linear, XOR, Circle, Spiral) and watch gradient descent optimise loss curves live.',
    difficulty: 'intermediate',
    targetSection: 'training-lab',
    highlights: ['4 synthetic 2D datasets', 'Train / Val / Test split inspector', 'Epoch-by-epoch loss & accuracy'],
    accent: 'purple',
  },
  {
    id: 'lab-data-sql',
    domainId: 'data-science',
    title: 'Data & SQL Playground',
    shortTitle: 'Data & SQL Lab',
    description:
      'Filter, sort, chart, and run real SQL queries against interactive datasets - no database setup required.',
    difficulty: 'beginner',
    targetSection: 'data-lab',
    highlights: ['Interactive sortable tables', 'Dynamic SVG bar charts', 'Safe browser SQL query runner'],
    accent: 'sky',
  },
  {
    id: 'lab-cybersecurity',
    domainId: 'cybersecurity',
    title: 'Cybersecurity & Safety Lab',
    shortTitle: 'Cyber Safety Lab',
    description:
      'Test sample password entropy, inspect phishing clues in realistic mock messages, and encrypt/decrypt text with interactive ciphers.',
    difficulty: 'beginner',
    targetSection: 'cyber-lab',
    highlights: ['Password entropy calculator', 'Phishing red-flag inspector', 'Interactive Caesar cipher lab'],
    accent: 'amber',
  },
]

export const GUIDED_PROJECTS: GuidedProjectDefinition[] = [
  {
    id: 'proj-smart-allowance',
    domainId: 'programming',
    title: 'Smart Savings & Goal Tracker',
    tagline: 'Use variables, conditionals, and a loop to simulate weekly savings toward a laptop goal.',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    whatYouBuild:
      'An interactive savings simulator that tracks weekly deposits, adds bonus milestones, and tells you how many weeks it takes to reach your target.',
    whyItMatters:
      'Every budgeting app, game inventory, and banking system combines variables (state), loops (repeating weeks), and conditionals (checking if a goal is reached).',
    conceptsInvolved: ['Variables', 'Arithmetic Operators', 'Loops', 'Conditionals'],
    steps: [
      'Open the Programming Playground and load the "Savings Goal Simulator" preset.',
      'Step through the first 3 iterations to watch the `saved` variable increase each week.',
      'Change the weekly saving amount or target goal and re-run to compare how many weeks it takes.',
      'Add a conditional bonus check when savings cross halfway.',
    ],
    expectedOutcome:
      'A working step-by-step program that outputs each week’s balance and prints a celebration message the exact week the target is reached.',
    experimentBeyond: [
      'What happens if weekly savings is 0? Guard against an infinite loop!',
      'Simulate a 10% emergency expense every 4th week using a condition.',
    ],
    launchSection: 'programming-lab',
    launchPrompt: 'preset:savings-goal',
    accent: 'teal',
  },
  {
    id: 'proj-grade-calculator',
    domainId: 'programming',
    title: 'Exam Score & Grade Evaluator',
    tagline: 'Build a reusable function that converts numeric test scores into clear grade bands.',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    whatYouBuild:
      'A score evaluator that checks multiple thresholds using if/else logic and prints personalised feedback for each subject.',
    whyItMatters:
      'Decision trees and threshold checks power school portals, weather alerts, and automated quality checks across software engineering.',
    conceptsInvolved: ['Variables', 'Conditionals (if/else)', 'Comparison Operators', 'Functions'],
    steps: [
      'Open the Programming Playground and load the "Exam Grade Evaluator" preset.',
      'Test scores of 85, 68, 52, and 38 and watch which branch lights up.',
      'Observe how changing the order of `if` checks can cause subtle bugs.',
      'Extend the preset to evaluate an average of three subjects.',
    ],
    expectedOutcome:
      'Accurate grade classification across all score ranges with clear execution trace logs.',
    experimentBeyond: [
      'Add a Distinction band for scores 90 and above.',
      'Track how many subjects passed using a counter variable inside a loop.',
    ],
    launchSection: 'programming-lab',
    launchPrompt: 'preset:grade-evaluator',
    accent: 'teal',
  },
  {
    id: 'proj-xor-classifier',
    domainId: 'ai-ml',
    title: 'Solve the Non-Linear XOR Puzzle',
    tagline: 'Design and train a multi-layer neural network to separate diagonal XOR clusters.',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    whatYouBuild:
      'A complete visual machine learning pipeline in Blockly that classifies a non-linear XOR dataset with >90% test accuracy.',
    whyItMatters:
      'XOR proved historically why single-layer perceptrons were not enough - and why hidden layers with non-linear activations unlocked modern deep learning.',
    conceptsInvolved: ['Datasets & Splits', 'Hidden Layers', 'ReLU Activation', 'Backpropagation'],
    steps: [
      'Launch the Visual AI Builder with the Starter XOR workflow.',
      'Run the pipeline first with 4 hidden neurons (ReLU) and record the Test Accuracy.',
      'Change the Hidden Layer to 1 neuron (or switch activation to Linear) and re-run.',
      'Compare both decision boundaries and loss curves.',
    ],
    expectedOutcome:
      'A curved decision boundary that cleanly separates opposite diagonal XOR clusters and achieves high unseen test accuracy.',
    experimentBeyond: [
      'Switch the dataset block to Concentric Circles - how many hidden neurons do you need now?',
      'Try raising Learning Rate to 2.5 and observe what happens to the loss curve.',
    ],
    launchSection: 'builder',
    launchPrompt:
      'Project Mission: Run the XOR pipeline with 4 hidden neurons, record Test Accuracy, then reduce hidden neurons to 1 and compare the decision boundary!',
    accent: 'purple',
  },
  {
    id: 'proj-hyperparameter-lab',
    domainId: 'ai-ml',
    title: 'Compare Learning Rates & Generalisation',
    tagline: 'Run controlled training experiments to discover the sweet spot between slow learning and instability.',
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    whatYouBuild:
      'A scientific comparison of three learning rates (0.05, 0.5, and 2.5) on the same seeded dataset in the Data & Training Lab.',
    whyItMatters:
      'Machine learning engineers spend significant effort tuning hyperparameters systematically rather than guessing.',
    conceptsInvolved: ['Learning Rate', 'Loss Curves', 'Overfitting vs. Generalisation', 'Controlled Experiments'],
    steps: [
      'Open the Data & Training Lab and pick the Concentric Circles or XOR dataset.',
      'Train for 80 epochs with Learning Rate = 0.05 and note the final loss.',
      'Reset and repeat with Learning Rate = 0.5, then with a very high rate.',
      'Inspect individual test predictions to see where mistakes occur.',
    ],
    expectedOutcome:
      'Clear understanding of why moderate learning rates converge smoothly while extreme values stall or oscillate.',
    experimentBeyond: [
      'Increase dataset noise and watch how training accuracy vs. test accuracy diverge.',
    ],
    launchSection: 'training-lab',
    accent: 'purple',
  },
  {
    id: 'proj-city-climate-dashboard',
    domainId: 'data-science',
    title: 'African Cities Tech & Climate Explorer',
    tagline: 'Filter, chart, and query a multi-city dataset using interactive tables and SQL.',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    whatYouBuild:
      'A data analysis report answering three real questions about regional cities using filters, bar charts, and SQL queries.',
    whyItMatters:
      'Data scientists and analysts turn raw spreadsheets into clear answers for urban planning, agriculture, and software products.',
    conceptsInvolved: ['Structured Tables', 'Summary Statistics', 'Data Visualisation', 'SQL Queries'],
    steps: [
      'Open the Data & SQL Playground and select the "African Cities Snapshot" dataset.',
      'Inspect the summary statistics (mean, min, max) for rainfall and solar hours.',
      'Switch the chart metric to compare tech hub scores across cities.',
      'Run a SQL query using `WHERE` and `ORDER BY` to find the top 3 sunniest cities.',
    ],
    expectedOutcome:
      'Verified SQL query results and visual comparisons backed by real table data.',
    experimentBeyond: [
      'Switch to the Student Study Habits dataset and investigate whether study hours correlate with quiz scores.',
    ],
    launchSection: 'data-lab',
    accent: 'sky',
  },
  {
    id: 'proj-digital-defence-audit',
    domainId: 'cybersecurity',
    title: 'Personal Digital Safety Audit',
    tagline: 'Design a strong passphrase, unmask phishing traps, and test Caesar encryption.',
    difficulty: 'beginner',
    estimatedMinutes: 12,
    whatYouBuild:
      'A three-part defensive security checklist completed inside the interactive Cybersecurity Lab.',
    whyItMatters:
      'Most real-world account compromises happen through weak passwords or deceptive phishing links - skills anyone can master early.',
    conceptsInvolved: ['Password Entropy', 'Phishing Indicators', 'Symmetric Ciphers', 'Digital Hygiene'],
    steps: [
      'Open the Cybersecurity Lab and test 3 sample passwords (never use your real password) to see how length beats complexity alone.',
      'Complete the Phishing Detective challenge by inspecting sender domains, urgency traps, and links.',
      'Use the Caesar Cipher tool to encrypt a short message and verify that the receiver needs the exact shift key to decrypt it.',
    ],
    expectedOutcome:
      'A high-entropy passphrase strategy, 100% accuracy spotting phishing clues, and working knowledge of encryption keys.',
    experimentBeyond: [
      'Why is a simple Caesar cipher easy to break by brute force? Count how many possible keys exist (only 25!).',
    ],
    launchSection: 'cyber-lab',
    accent: 'amber',
  },
]

export function getDomainById(id: ActiveDomainId): LearningDomainDefinition {
  return ACTIVE_DOMAINS.find((d) => d.id === id) ?? ACTIVE_DOMAINS[0]!
}
