<script lang="ts">
  import {
    GraduationCap,
    TrendingDown,
    Activity,
    Layers,
    HelpCircle,
    CheckCircle2,
    XCircle,
  } from '@lucide/svelte'

  interface QuizQuestion {
    id: string
    question: string
    options: string[]
    correctIndex: number
    explanation: string
  }

  const quizQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      question: 'What is the role of backpropagation in training a neural network?',
      options: [
        'It computes the final class prediction from the input values',
        'It calculates the gradient of the loss with respect to each weight using the chain rule',
        'It randomly shuffles the training dataset after each epoch',
        'It increases the learning rate when loss is low',
      ],
      correctIndex: 1,
      explanation:
        'Backpropagation uses calculus (the chain rule) to work backward through layers, calculating how much each individual weight contributed to the overall prediction error.',
    },
    {
      id: 'q2',
      question: 'Why can a single-layer perceptron (no hidden layers) NOT solve the XOR problem?',
      options: [
        'Because XOR requires division operations',
        'Because XOR points cannot be separated by a single straight line',
        'Because perceptrons cannot have negative weights',
        'Because binary cross-entropy does not work with perceptrons',
      ],
      correctIndex: 1,
      explanation:
        'XOR is non-linearly separable: opposite corners share the same label. A single straight line can never isolate both corners without also capturing the others. Hidden layers are required to bend and warp the feature space.',
    },
    {
      id: 'q3',
      question: 'What happens if the learning rate (eta) is set too high?',
      options: [
        'The model learns in one single epoch perfectly',
        'The model weights bounce wildly and the loss may diverge or oscillate',
        'The gradients automatically shrink to zero',
        'The activation function turns off permanently',
      ],
      correctIndex: 1,
      explanation:
        'A learning rate that is too high causes gradient descent to overshoot the minimum of the loss valley, leading to unstable oscillations or catastrophic divergence.',
    },
    {
      id: 'q4',
      question: 'Why is it crucial to evaluate model accuracy on an isolated validation partition?',
      options: [
        'To test whether the network can generalise to unseen data rather than just memorising the training set',
        'To speed up gradient descent calculations',
        'Because training loss cannot be calculated mathematically',
        'To reset the network weights to random numbers',
      ],
      correctIndex: 0,
      explanation:
        'A model could memorise training points (overfitting). Testing on an independent validation set proves whether the network discovered true underlying patterns that apply to new data.',
    },
  ]

  let userAnswers = $state<Record<string, number>>({})
  let revealedAnswers = $state<Record<string, boolean>>({})

  function selectOption(qId: string, optIndex: number): void {
    userAnswers[qId] = optIndex
  }

  function checkAnswer(qId: string): void {
    revealedAnswers[qId] = true
  }
</script>

<div class="space-y-8" data-testid="training-educational-guide">
  <!-- Header Banner -->
  <div
    class="flex items-center gap-4 rounded-3xl border border-indigo-100 bg-linear-to-r from-indigo-50 to-blue-50 p-6 shadow-2xs"
  >
    <div
      class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xs"
    >
      <GraduationCap class="h-7 w-7" />
    </div>
    <div>
      <h2 class="text-lg font-semibold text-slate-900">
        How Neural Networks Learn: The Mathematics of Training
      </h2>
      <p class="text-xs text-slate-600">
        Discover how artificial neural networks adjust their internal weights using loss functions,
        calculus-based backpropagation, and gradient descent.
      </p>
    </div>
  </div>

  <!-- Section 1: The 4-Step Training Cycle -->
  <div class="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
    <div class="flex items-center gap-3">
      <div class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
        <Activity class="h-4 w-4" />
      </div>
      <h3 class="text-sm font-semibold text-slate-800">The 4-Step Learning Cycle</h3>
    </div>

    <p class="text-xs leading-relaxed text-slate-600">
      Every machine learning model improves through an iterative feedback loop called an <strong>
        epoch
      </strong>. In each epoch, the network performs four distinct mathematical stages:
    </p>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-4">
      <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
        <div class="flex items-center justify-between">
          <span
            class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white"
          >
            1
          </span>
          <span class="text-[10px] font-semibold tracking-wider text-blue-700 uppercase">
            Inference
          </span>
        </div>
        <h4 class="text-xs font-semibold text-slate-800">Forward Pass</h4>
        <p class="text-[11px] text-slate-500">
          Input features propagate forward layer-by-layer: <code class="font-mono text-[10px]">
            z = W·a + b
          </code>, transformed by activation functions to produce probability
          <code class="font-mono text-[10px]">y&#770;</code>.
        </p>
      </div>

      <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
        <div class="flex items-center justify-between">
          <span
            class="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-semibold text-white"
          >
            2
          </span>
          <span class="text-[10px] font-semibold tracking-wider text-amber-700 uppercase">
            Objective
          </span>
        </div>
        <h4 class="text-xs font-semibold text-slate-800">Loss Metric</h4>
        <p class="text-[11px] text-slate-500">
          The loss function measures how far predictions deviate from ground truth: <code
            class="font-mono text-[10px]"
          >
            L = -[y·ln(y&#770;) + (1-y)·ln(1-y&#770;)]
          </code>.
        </p>
      </div>

      <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
        <div class="flex items-center justify-between">
          <span
            class="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-xs font-semibold text-white"
          >
            3
          </span>
          <span class="text-[10px] font-semibold tracking-wider text-purple-700 uppercase">
            Calculus
          </span>
        </div>
        <h4 class="text-xs font-semibold text-slate-800">Backpropagation</h4>
        <p class="text-[11px] text-slate-500">
          The chain rule works backwards to compute partial derivatives: <code
            class="font-mono text-[10px]"
          >
            &part;L/&part;W
          </code>
          and <code class="font-mono text-[10px]">&part;L/&part;b</code> for every parameter.
        </p>
      </div>

      <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
        <div class="flex items-center justify-between">
          <span
            class="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-semibold text-white"
          >
            4
          </span>
          <span class="text-[10px] font-semibold tracking-wider text-emerald-700 uppercase">
            Optimization
          </span>
        </div>
        <h4 class="text-xs font-semibold text-slate-800">Gradient Descent</h4>
        <p class="text-[11px] text-slate-500">
          Parameters are nudged downhill against the gradient: <code class="font-mono text-[10px]">
            W &larr; W - &eta;·(&part;L/&part;W)
          </code> to minimize the overall loss.
        </p>
      </div>
    </div>
  </div>

  <!-- Section 2: The XOR Breakthrough -->
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <div class="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div class="flex items-center gap-2">
        <Layers class="h-5 w-5 text-indigo-600" />
        <h3 class="text-sm font-semibold text-slate-800">The Historic XOR Challenge</h3>
      </div>
      <p class="text-xs leading-relaxed text-slate-600">
        In 1969, Marvin Minsky and Seymour Papert published a mathematical proof showing that a
        single layer perceptron cannot compute the <strong>Exclusive-OR (XOR)</strong> function. Because
        positive instances (top-left and bottom-right) are crossed diagonally, no single straight boundary
        line can isolate them without misclassifying the other class.
      </p>
      <p class="text-xs leading-relaxed text-slate-600">
        This led to the first "AI Winter" until researchers proved that adding even a single <strong>
          hidden layer
        </strong> transforms the input coordinates into a higher-dimensional representation where the
        classes become linearly separable!
      </p>
    </div>

    <div class="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div class="flex items-center gap-2">
        <TrendingDown class="h-5 w-5 text-amber-600" />
        <h3 class="text-sm font-semibold text-slate-800">The Learning Rate (&eta;) Balance</h3>
      </div>
      <p class="text-xs leading-relaxed text-slate-600">
        The learning rate controls the step size taken down the loss surface during each parameter
        update:
      </p>
      <ul class="space-y-1.5 text-xs text-slate-600">
        <li class="flex items-start gap-2">
          <span class="font-semibold text-rose-600">&bull;</span>
          <span>
            <strong>Too High (&gt; 2.0):</strong> The steps overshoot the minimum. The loss diverges to
            infinity or oscillates chaotically.
          </span>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-semibold text-amber-600">&bull;</span>
          <span>
            <strong>Too Low (&lt; 0.01):</strong> Progress is imperceptibly slow. The model may get trapped
            in flat plateaus.
          </span>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-semibold text-emerald-600">&bull;</span>
          <span>
            <strong>Ideal (0.2 &ndash; 0.8):</strong> The network smoothly glides down the gradient valley,
            converging reliably.
          </span>
        </li>
      </ul>
    </div>
  </div>

  <!-- Section 3: Interactive Knowledge Check Quiz -->
  <div class="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
    <div class="flex items-center gap-3">
      <div
        class="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 text-purple-700"
      >
        <HelpCircle class="h-4 w-4" />
      </div>
      <div>
        <h3 class="text-sm font-semibold text-slate-800">Check Your Understanding</h3>
        <p class="text-xs text-slate-500">
          Reinforce your knowledge with these quick conceptual questions.
        </p>
      </div>
    </div>

    <div class="space-y-6">
      {#each quizQuestions as q, idx (q.id)}
        {@const selectedOpt = userAnswers[q.id]}
        {@const isRevealed = revealedAnswers[q.id]}
        {@const isCorrect = selectedOpt === q.correctIndex}

        <div class="space-y-3 rounded-2xl border border-slate-200 p-4">
          <div class="text-xs font-semibold text-slate-800">
            {idx + 1}. {q.question}
          </div>

          <!-- Options -->
          <div class="space-y-2">
            {#each q.options as opt, optIdx (optIdx)}
              {@const isSelected = selectedOpt === optIdx}
              <button
                type="button"
                disabled={isRevealed}
                onclick={() => selectOption(q.id, optIdx)}
                class="flex w-full items-start gap-3 rounded-xl border p-2.5 text-left text-xs transition-all {isSelected
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-950'
                  : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'}"
              >
                <span
                  class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] {isSelected
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-400 text-slate-600'}"
                >
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span>{opt}</span>
              </button>
            {/each}
          </div>

          <!-- Action & Feedback -->
          {#if !isRevealed}
            <button
              type="button"
              disabled={selectedOpt === undefined}
              onclick={() => checkAnswer(q.id)}
              class="rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-opacity disabled:opacity-40"
            >
              Check Answer
            </button>
          {:else}
            <div
              class="flex items-start gap-2.5 rounded-xl p-3 text-xs {isCorrect
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border border-rose-200 bg-rose-50 text-rose-950'}"
            >
              {#if isCorrect}
                <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
              {:else}
                <XCircle class="h-4 w-4 shrink-0 text-rose-600" />
              {/if}
              <div>
                <span class="font-semibold">{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
                <p class="mt-0.5 text-[11px] leading-relaxed opacity-90">{q.explanation}</p>
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</div>
