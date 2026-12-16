import type { GuidedModuleId } from '../types/navigation'
import type { FoundationalTheme, LessonDifficulty } from '../types/learning'

export interface ModuleKeyTerm {
  term: string
  plainMeaning: string
}

export interface ModuleQuickCheckQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface GuidedModuleDefinition {
  id: GuidedModuleId
  number: 1 | 2 | 3 | 4 | 5 | 6
  shortTitle: string
  title: string
  theme: FoundationalTheme
  themeLabel: string
  difficulty: LessonDifficulty
  estimatedMinutes: number
  summary: string
  technicalDeepDive?: string
  whatYouWillLearn: {
    headline: string
    analogy: string
    whyItMatters: string
    keyTerms: ModuleKeyTerm[]
  }
  beforeYouRun: {
    intro: string
    steps: string[]
  }
  quickCheck: ModuleQuickCheckQuestion[]
}

export const GUIDED_MODULES: GuidedModuleDefinition[] = [
  {
    id: 'module-0-intro-ai',
    number: 1,
    shortTitle: 'Intro to AI & ML',
    title: 'Introduction to AI & Machine Learning',
    theme: 'data-datasets',
    themeLabel: 'Lesson 1 • Foundations',
    difficulty: 'introductory',
    estimatedMinutes: 8,
    summary:
      'Discover what artificial intelligence and machine learning are, how computers learn from examples, and the difference between training and predicting.',
    technicalDeepDive:
      'Supervised machine learning fits a mathematical function f(x; θ) by minimizing a loss function over labelled training pairs (xᵢ, yᵢ). Unlike rule-based programs where humans hard-code every if/else branch, the parameters θ are learned directly from data and evaluated on unseen test examples.',
    whatYouWillLearn: {
      headline:
        'Machine learning teaches computers to spot patterns from examples, instead of following hand-written rules.',
      analogy:
        'Imagine teaching a friend to sort apples from oranges. Instead of writing 50 strict rules about colour and size, you show them 100 labelled examples until they spot the pattern themselves. (In AI Playground, our live models practice this same idea on 2D coordinate patterns rather than photos!)',
      whyItMatters:
        'Understanding the difference between training (studying examples) and prediction (answering on new, unseen examples) prevents the biggest misconceptions about how modern AI actually works.',
      keyTerms: [
        {
          term: 'Artificial Intelligence (AI)',
          plainMeaning:
            'Software designed to perform tasks that usually require pattern recognition or decision-making, not a literal human brain.',
        },
        {
          term: 'Machine Learning (ML)',
          plainMeaning:
            'A branch of AI where a computer improves its predictions by adjusting internal numbers using labelled examples.',
        },
        {
          term: 'Training vs. Predicting',
          plainMeaning:
            'Training is the practice phase where the model adjusts its settings from errors. Predicting is using those learned settings on new examples.',
        },
        {
          term: 'Generalisation',
          plainMeaning:
            'A model’s ability to make accurate predictions on brand-new examples it never saw during training.',
        },
      ],
    },
    beforeYouRun: {
      intro:
        'Explore the visual comparison below and try the interactive "Spot the Pattern" challenge before moving to the Quick Check:',
      steps: [
        'Compare how Traditional Programming (fixed human rules) differs from Machine Learning (learning from examples).',
        'Try classifying the 3 mystery dots in the interactive pattern challenge to experience how a classifier separates groups.',
        'Notice that AI Playground’s live neural networks work on real 2D numerical datasets. You will explore those next!',
      ],
    },
    quickCheck: [
      {
        id: 'm0-q1',
        question:
          'What is the main difference between traditional programming and supervised machine learning?',
        options: [
          'Traditional programming writes explicit rules; machine learning learns patterns from labelled examples.',
          'Machine learning does not need any data or examples to work.',
          'Machine learning literally thinks and feels like a human brain.',
        ],
        correctIndex: 0,
        explanation:
          'Supervised machine learning adjusts internal numerical parameters from labelled examples instead of relying on hand-written if/else rules, and it is mathematical pattern matching rather than human thought.',
      },
      {
        id: 'm0-q2',
        question:
          'Why is "training" a model different from "testing" (making predictions on unseen data)?',
        options: [
          'They are identical: if a model gets 100% on training examples, it is guaranteed to be right forever.',
          'Training adjusts parameters using practice examples; testing checks whether the model generalises to brand-new examples.',
          'Testing changes the model’s weights twice as fast as training.',
        ],
        correctIndex: 1,
        explanation:
          'A model can memorise its training examples and still fail on new ones. Testing on unseen examples checks true generalisation without modifying weights.',
      },
    ],
  },
  {
    id: 'module-2-data',
    number: 2,
    shortTitle: 'Data & Splitting',
    title: 'Data, Patterns & Splitting',
    theme: 'data-datasets',
    themeLabel: 'Lesson 2 • Datasets',
    difficulty: 'introductory',
    estimatedMinutes: 10,
    summary:
      'Explore features, labels, linear vs. non-linear patterns, and why we split data into train, validation, and test sets.',
    technicalDeepDive:
      'Datasets are partitioned via a deterministic seeded Fisher-Yates shuffle into strictly disjoint subsets (Train ∩ Val = ∅, Val ∩ Test = ∅) so that gradient updates never see validation or test points, preventing data leakage.',
    whatYouWillLearn: {
      headline: 'An AI model can only learn patterns that exist inside its data.',
      analogy:
        'Preparing a dataset is like studying for an exam. Each flashcard has clues on the front (features) and the right answer on the back (label). You study from practice questions (Training Set), check your progress with mock quizzes (Validation Set), and save unseen questions for the final exam (Test Set).',
      whyItMatters:
        'Some patterns can be separated with a single straight ruler line (Linear), while others twist and cross (XOR, Circle, Spiral). Splitting data fairly is how we prove a model truly learned rather than just memorized.',
      keyTerms: [
        {
          term: 'Features (x₁, x₂)',
          plainMeaning: 'The input coordinates or properties describing each example dot.',
        },
        {
          term: 'Label (Class 0 or 1)',
          plainMeaning: 'The correct category we want the model to learn to predict.',
        },
        {
          term: 'Linear vs. Non-Linear',
          plainMeaning:
            'Linear patterns split cleanly with one straight line; non-linear patterns like XOR, Circles, and Spirals require curved boundaries.',
        },
        {
          term: 'Train / Validation / Test',
          plainMeaning:
            'Three separate groups of data: practice (train), tuning check (validation), and untouched final score (test).',
        },
      ],
    },
    beforeYouRun: {
      intro: 'Explore the 4 real synthetic datasets and see how splitting works:',
      steps: [
        'Click through Linearly Separable, XOR, Concentric Circles, and Two Spirals to compare simple vs. curved patterns.',
        'Click any dot on the scatter plot to inspect its exact feature values (x₁, x₂) and class label.',
        'Try the Train / Validation / Test split buttons below the chart to see how examples are divided without overlap.',
      ],
    },
    quickCheck: [
      {
        id: 'm2-q1',
        question: 'Why do we keep the Test Set completely separate until after training finishes?',
        options: [
          'Because computers cannot read more than 70% of a dataset at once.',
          'To honestly measure how well the model performs on brand-new examples it has never seen.',
          'To make the scatter plot show fewer dots.',
        ],
        correctIndex: 1,
        explanation:
          'If a model studies the test set during training, a high score might just mean memorization. Unseen test data proves genuine learning.',
      },
      {
        id: 'm2-q2',
        question:
          'Which of these four datasets can be separated cleanly by a single straight line?',
        options: ['XOR (Exclusive OR)', 'Concentric Circles', 'Linearly Separable'],
        correctIndex: 2,
        explanation:
          'Linearly Separable groups its two classes on opposite sides of a straight boundary, whereas XOR, Circles, and Spirals require curves.',
      },
    ],
  },
  {
    id: 'module-1-neurons',
    number: 3,
    shortTitle: 'How Neurons Think',
    title: 'How Artificial Neurons Think',
    theme: 'neural-networks',
    themeLabel: 'Lesson 3 • Single Neuron',
    difficulty: 'introductory',
    estimatedMinutes: 10,
    summary:
      'Discover how a single artificial neuron weighs clues, adds a bias, and makes a yes/no decision.',
    technicalDeepDive:
      'A single dense neuron computes the affine transformation z = Σ(wᵢ · xᵢ) + b, then applies a non-linear activation function a = g(z) such as Sigmoid σ(z) = 1 / (1 + e⁻ᶻ) to map any real score into a probability in (0, 1).',
    whatYouWillLearn: {
      headline: 'Every AI starts with one simple decision-maker: an artificial neuron.',
      analogy:
        'Imagine deciding whether to bike to school using two clues: how sunny it is (x₁) and how much time you have (x₂). You care more about some clues than others (weights), you have a personal habit or default preference (bias), and you turn your overall score into a clear 0–100% confidence (activation function).',
      whyItMatters:
        'Understanding this single formula-multiply clues by weights, add bias, apply activation-unlocks how every layer inside modern neural networks operates.',
      keyTerms: [
        {
          term: 'Inputs (x₁, x₂)',
          plainMeaning: 'The numerical clues or measurements you feed into the neuron.',
        },
        {
          term: 'Weights (w)',
          plainMeaning:
            'How strongly each clue counts. Positive weights encourage "yes"; negative weights push toward "no".',
        },
        {
          term: 'Bias (b)',
          plainMeaning:
            'A built-in offset that makes the neuron easier or harder to turn on, even if inputs are zero.',
        },
        {
          term: 'Activation Function',
          plainMeaning:
            'A simple rule (like Sigmoid) that turns the raw score into a neat probability between 0 and 1.',
        },
      ],
    },
    beforeYouRun: {
      intro: 'Use the single-neuron simulator below to watch one calculation happen step by step:',
      steps: [
        'Click "Step" or "Run Simulation" to trace how x₁ and x₂ are multiplied by weights and combined with bias.',
        'Click either connection line on the diagram and drag its weight from positive (+) to negative (−) to see the prediction flip.',
        'Click the output neuron y1 and slide its Bias (b) left and right to shift how eager it is to fire.',
      ],
    },
    quickCheck: [
      {
        id: 'm1-q1',
        question: 'What happens when a connection has a negative weight (for example, w = −0.8)?',
        options: [
          'It pushes the neuron’s weighted sum down, inhibiting it when that input is positive.',
          'It deletes the input completely so the neuron ignores it.',
          'It forces the final output to become a negative probability.',
        ],
        correctIndex: 0,
        explanation:
          'A negative weight multiplies a positive input into a negative contribution, pulling the neuron’s score down (inhibiting activation).',
      },
      {
        id: 'm1-q2',
        question: 'Why does an artificial neuron add a bias (b) before applying activation?',
        options: [
          'To slow down the calculation so the screen can animate.',
          'To shift the neuron’s activation threshold, making it easier or harder to fire.',
          'To make sure all inputs are equal to 1.',
        ],
        correctIndex: 1,
        explanation:
          'Bias acts like a default starting score-shifting how much positive evidence is needed before the neuron outputs a high value.',
      },
    ],
  },
  {
    id: 'module-4-layers',
    number: 4,
    shortTitle: 'Multi-Layer Networks',
    title: 'Inside Multi-Layer Networks',
    theme: 'neural-network-layers',
    themeLabel: 'Lesson 4 • Hidden Layers',
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    summary:
      'See why hidden layers and non-linear activation functions (ReLU, Sigmoid) let networks bend decision boundaries.',
    technicalDeepDive:
      'Without non-linear activations, stacked linear layers collapse into a single matrix product W₂(W₁x) = Wx. Adding hidden layers with ReLU or Sigmoid enables piecewise-linear or smooth non-linear decision surfaces capable of solving XOR and concentric circles.',
    whatYouWillLearn: {
      headline: 'Hidden layers let a network combine simple lines into curved shapes.',
      analogy:
        'A single neuron can only draw one straight fence across a yard-great for simple splits, impossible for diagonal XOR corners. Adding a hidden layer is like giving a team of helpers each their own fence, then having the final neuron combine their regions to wrap around curves!',
      whyItMatters:
        'Hidden layers only gain this superpower when paired with non-linear activation functions (ReLU or Sigmoid). Stacking Linear layers alone still collapses into a single straight line.',
      keyTerms: [
        {
          term: 'Hidden Layer',
          plainMeaning:
            'An intermediate team of neurons between inputs and output that detects helpful sub-patterns.',
        },
        {
          term: 'Linear Activation',
          plainMeaning:
            'Passes the weighted sum straight through-cannot bend boundaries even across multiple layers.',
        },
        {
          term: 'ReLU Activation',
          plainMeaning:
            'Turns negative values to 0 and keeps positive values-creates crisp bends and trains quickly.',
        },
        {
          term: 'Sigmoid Activation',
          plainMeaning:
            'Squashes any number smoothly between 0 and 1-ideal for smooth curves and final probabilities.',
        },
      ],
    },
    beforeYouRun: {
      intro:
        'Compare a 0-hidden-layer network against a multi-layer network, then inspect layer signals:',
      steps: [
        'In Part 1 below, select "Single Linear Neuron (No Hidden Layer)" and click Start Training on XOR-watch it get stuck with a straight boundary around 50%!',
        'Now switch to "Multi-Layer Network (4 Hidden Neurons)" and click Start Training-watch the shaded decision boundary bend to solve XOR.',
        'In Part 2, switch hidden layer activations between Linear, ReLU, and Sigmoid or click "Add Hidden Layer" to see how signals flow through deeper layers.',
      ],
    },
    quickCheck: [
      {
        id: 'm4-q1',
        question: 'Why does a single neuron with NO hidden layer fail to solve the XOR pattern?',
        options: [
          'Because XOR has too many data points for one neuron to count.',
          'Because a single neuron can only draw one straight line, and XOR requires a non-linear boundary.',
          'Because Sigmoid outputs cannot predict Class 0.',
        ],
        correctIndex: 1,
        explanation:
          'XOR places matching classes on opposite diagonal corners-no single straight cut can separate them, so at least one hidden layer is needed.',
      },
      {
        id: 'm4-q2',
        question: 'Why do hidden layers use ReLU or Sigmoid instead of keeping every layer Linear?',
        options: [
          'Non-linear activations allow the network to bend and curve its decision boundary.',
          'Linear activations cannot be calculated by a computer.',
          'ReLU and Sigmoid reduce the number of training epochs to 1.',
        ],
        correctIndex: 0,
        explanation:
          'Mathematically, combining linear layers only produces another linear line. Non-linear activations like ReLU and Sigmoid introduce bends that solve complex shapes.',
      },
    ],
  },
  {
    id: 'module-3-training',
    number: 5,
    shortTitle: 'How Networks Learn',
    title: 'How a Network Learns (Loss & Gradient Descent)',
    theme: 'optimisation-training',
    themeLabel: 'Lesson 5 • Training',
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    summary:
      'Watch random guesses turn into accurate predictions using error measurement (Loss), Epochs, and Learning Rate.',
    technicalDeepDive:
      'During backpropagation, analytical partial derivatives ∂L/∂W and ∂L/∂b are computed via the chain rule across all training examples. Batch gradient descent updates every parameter via θ ← θ - η · ∇L(θ) with component-wise clipping (±15) for numerical stability.',
    whatYouWillLearn: {
      headline: 'Training is a repeating loop: guess, measure error, and nudge weights downhill.',
      analogy:
        'Imagine walking downhill in thick fog to reach the lowest valley (lowest error). You feel which way the ground slopes beneath your feet (the gradient) and take a step downhill. Your step size is the Learning Rate-tiny steps take forever, while giant leaps can jump right over the valley!',
      whyItMatters:
        'Neural networks are not hand-programmed with rules. Instead, backpropagation and gradient descent automatically adjust every weight and bias over many passes (epochs) until errors shrink.',
      keyTerms: [
        {
          term: 'Initial Guesses (Epoch 0)',
          plainMeaning:
            'Before training starts, weights are random-so accuracy starts near a coin flip (~50%).',
        },
        {
          term: 'Loss (Error Score)',
          plainMeaning:
            'A number measuring how wrong the model’s predictions are. Lower loss means better predictions.',
        },
        {
          term: 'Epoch',
          plainMeaning:
            'One complete pass through all training examples, followed by updating the network’s weights.',
        },
        {
          term: 'Learning Rate (η)',
          plainMeaning: 'Controls how big each weight adjustment step is during gradient descent.',
        },
      ],
    },
    beforeYouRun: {
      intro: 'Run a real gradient-descent training loop on the XOR dataset below:',
      steps: [
        'Check Epoch 0 first: notice the high Loss and near-50% accuracy from random starting weights.',
        'Click "Step 1 Epoch" a few times to watch a single round of error calculation and weight updates.',
        'Click "Start Training" and watch the Loss curve fall while Accuracy climbs. Try lowering or raising Learning Rate, then click Reset to compare!',
      ],
    },
    quickCheck: [
      {
        id: 'm3-q1',
        question: 'When training is going well, what should you expect to see on the Loss chart?',
        options: [
          'Loss steadily decreases as the network makes smaller mistakes.',
          'Loss climbs higher every epoch until it reaches 100%.',
          'Loss stays completely flat at the exact same number.',
        ],
        correctIndex: 0,
        explanation:
          'Loss measures prediction error-so as gradient descent improves the weights, loss drops toward zero while accuracy rises.',
      },
      {
        id: 'm3-q2',
        question: 'What happens if the Learning Rate (η) is set much too high?',
        options: [
          'The network automatically adds more hidden layers.',
          'Weight updates take huge steps that can overshoot the best solution and make training unstable.',
          'The dataset stops splitting into training and validation sets.',
        ],
        correctIndex: 1,
        explanation:
          'A learning rate that is too large causes updates to bounce past the minimum error rather than settling smoothly into it.',
      },
    ],
  },
  {
    id: 'module-5-pipelines',
    number: 6,
    shortTitle: 'Full AI Pipelines',
    title: 'Building & Testing Full AI Pipelines',
    theme: 'scheduling',
    themeLabel: 'Lesson 6 • End-to-End Workflows',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    summary:
      'Put everything together: assemble data, layers, and training settings into a complete pipeline and run controlled experiments.',
    technicalDeepDive:
      'In the Visual AI Builder, Blockly blocks compile into a strongly typed WorkflowConfig AST (never eval()), pass semantic dimensionality validation, train deterministically via Mulberry32 seeding, and evaluate the untouched Test split once training completes.',
    whatYouWillLearn: {
      headline:
        'Real AI work is scientific experimentation: build, measure, change one thing, repeat.',
      analogy:
        'Building an AI pipeline is like designing a kitchen recipe. You pick your ingredients (Dataset), set up your cooking stations (Network Layers), choose temperature and cooking time (Learning Rate & Epochs), and taste the final dish (Test Evaluation). If you change five things at once, you won’t know what improved the flavor!',
      whyItMatters:
        'You now know every core building block of a neural network workflow. Next, you’ll step into Track 2-the Visual AI Builder-to snap those blocks together and run real experiments yourself.',
      keyTerms: [
        {
          term: 'ML Pipeline',
          plainMeaning:
            'A connected recipe linking Dataset → Neural Network Architecture → Training Settings → Evaluation.',
        },
        {
          term: 'Hypothesis Testing',
          plainMeaning:
            'Predicting what will happen before changing ONE setting (like hidden neurons or activation) and checking the results.',
        },
        {
          term: 'Model Generalisation',
          plainMeaning:
            'Checking Test Accuracy-not just Training Accuracy-to confirm your pipeline handles unseen examples.',
        },
      ],
    },
    beforeYouRun: {
      intro:
        'Review the 4-stage pipeline blueprint below, then launch your first starter experiment in Track 2:',
      steps: [
        'Check how each block in the 4-step blueprint maps to what you practiced in Modules 1–4.',
        'Complete the quick reflection below, then click "Try This in Visual AI Builder".',
        'In the Visual AI Builder, run the starter XOR pipeline first-then try changing Hidden Layer neurons from 4 to 1 (or switching the dataset to Circles) and re-run!',
      ],
    },
    quickCheck: [
      {
        id: 'm5-q1',
        question:
          'When testing ideas in an AI pipeline, why should you change only ONE setting at a time?',
        options: [
          'Because Blockly only lets you edit one block per session.',
          'So you can tell clearly which specific change caused accuracy or loss to improve or worsen.',
          'Because changing two settings deletes the dataset.',
        ],
        correctIndex: 1,
        explanation:
          'Changing one variable at a time-just like a controlled science experiment-reveals cause and effect clearly.',
      },
      {
        id: 'm5-q2',
        question:
          'Our 2D datasets have two coordinates (x₁, x₂). How many neurons must the Input Layer have?',
        options: ['1 neuron', '2 neurons', '4 neurons'],
        correctIndex: 1,
        explanation:
          'The Input Layer must match the exact number of input features in the dataset: 2 coordinates require 2 input neurons.',
      },
    ],
  },
]

export function getGuidedModuleById(id: GuidedModuleId): GuidedModuleDefinition {
  return GUIDED_MODULES.find((m) => m.id === id) ?? GUIDED_MODULES[0]!
}

export function getNextGuidedModule(id: GuidedModuleId): GuidedModuleDefinition | null {
  const idx = GUIDED_MODULES.findIndex((m) => m.id === id)
  if (idx < 0 || idx >= GUIDED_MODULES.length - 1) return null
  return GUIDED_MODULES[idx + 1] ?? null
}

export function getPreviousGuidedModule(id: GuidedModuleId): GuidedModuleDefinition | null {
  const idx = GUIDED_MODULES.findIndex((m) => m.id === id)
  if (idx <= 0) return null
  return GUIDED_MODULES[idx - 1] ?? null
}
