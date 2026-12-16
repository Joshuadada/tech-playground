// src/lib/domains/registry.ts
var LEARNING_DOMAINS = [
	{
		id: "programming",
		name: "Programming & Software Development",
		shortName: "Programming",
		tagline: "Think in algorithms, trace variables, master loops, and build real programs.",
		description: "Start from zero and learn how computers follow instructions. Manipulate live variables, step through conditionals and loops visually, and transition smoothly into real JavaScript code.",
		status: "active",
		accent: "teal",
		difficultyRange: "Beginner → Intermediate",
		prerequisites: "None - designed for first-time learners",
		estimatedHours: 2,
		lessonCount: 6,
		labCount: 1,
		projectCount: 2,
		outcomes: [
			"Break everyday problems into clear, step-by-step algorithms",
			"Store and transform values using variables and data types",
			"Control program flow with conditions, loops, and reusable functions"
		],
		featuredLabSection: "programming-lab",
		firstLessonId: "prog-1-algorithms"
	},
	{
		id: "ai-ml",
		name: "Artificial Intelligence & Machine Learning",
		shortName: "AI & ML",
		tagline: "Inspect real neurons, train models with gradient descent, and build visual AI pipelines.",
		description: "Discover how machines learn patterns from examples instead of fixed rules. Experiment with live 2D datasets, forward and backward propagation, decision boundaries, and Blockly ML workflows.",
		status: "active",
		accent: "purple",
		difficultyRange: "Beginner → Intermediate",
		prerequisites: "None - accessible visual entry point (no coding required)",
		estimatedHours: 2,
		lessonCount: 6,
		labCount: 3,
		projectCount: 2,
		outcomes: [
			"Explain how datasets, features, labels, and train/test splits work",
			"Trace weights, biases, and activations inside neural networks",
			"Assemble, train, and evaluate end-to-end neural network pipelines"
		],
		featuredLabSection: "builder",
		firstLessonId: "module-0-intro-ai"
	},
	{
		id: "data-science",
		name: "Data & Data Science",
		shortName: "Data Science",
		tagline: "Clean tables, discover patterns with live charts, and query databases with SQL.",
		description: "Learn how raw records become meaningful insight. Filter, sort, visualise, and query relatable real-world datasets - from Lagos weather logs to student study habits - right in your browser.",
		status: "active",
		accent: "sky",
		difficultyRange: "Beginner → Intermediate",
		prerequisites: "None - basic comfort with numbers and tables",
		estimatedHours: 1.5,
		lessonCount: 3,
		labCount: 1,
		projectCount: 1,
		outcomes: [
			"Inspect structured tables, data types, and summary statistics",
			"Compare distributions and trends using interactive visual charts",
			"Write and execute introductory SQL SELECT, WHERE, and ORDER BY queries"
		],
		featuredLabSection: "data-lab",
		firstLessonId: "data-1-tables"
	},
	{
		id: "cybersecurity",
		name: "Cybersecurity & Digital Safety",
		shortName: "Cybersecurity",
		tagline: "Defend accounts, spot phishing traps, and see how encryption protects messages.",
		description: "Build practical digital defence habits through safe, hands-on simulations. Test password entropy with sample strings, inspect suspicious messages for red flags, and experiment with classical encryption.",
		status: "active",
		accent: "amber",
		difficultyRange: "Beginner",
		prerequisites: "None - essential for every digital citizen",
		estimatedHours: 1,
		lessonCount: 3,
		labCount: 1,
		projectCount: 1,
		outcomes: [
			"Measure password strength, length, and entropy safely",
			"Spot social engineering and phishing indicators before clicking",
			"Demonstrate how encryption keys scramble and restore readable text"
		],
		featuredLabSection: "cyber-lab",
		firstLessonId: "cyber-1-passwords"
	},
	{
		id: "web-dev",
		name: "Web Development",
		shortName: "Web Dev",
		tagline: "Build responsive webpages with HTML, CSS, and interactive components.",
		description: "Planned domain covering semantic HTML structure, modern CSS layout, responsive design, and interactive browser APIs.",
		status: "coming-soon",
		accent: "slate",
		difficultyRange: "Beginner → Intermediate",
		prerequisites: "Programming Foundations recommended",
		estimatedHours: 3,
		lessonCount: 0,
		labCount: 0,
		projectCount: 0,
		outcomes: ["Structure accessible pages with semantic HTML", "Design responsive layouts with Flexbox and CSS Grid"]
	},
	{
		id: "cloud-networking",
		name: "Networking & Cloud Fundamentals",
		shortName: "Cloud & Networks",
		tagline: "Trace how packets travel across the internet and how cloud servers scale.",
		description: "Planned domain exploring IP addresses, DNS, HTTP request/response cycles, and cloud deployment concepts.",
		status: "coming-soon",
		accent: "slate",
		difficultyRange: "Intermediate",
		prerequisites: "Programming or Cybersecurity Foundations",
		estimatedHours: 2,
		lessonCount: 0,
		labCount: 0,
		projectCount: 0,
		outcomes: ["Visualise how browsers, DNS, and servers exchange requests", "Understand cloud hosting, APIs, and reliability basics"]
	},
	{
		id: "robotics-iot",
		name: "Robotics & Internet of Things",
		shortName: "Robotics & IoT",
		tagline: "Connect sensors, actuators, and feedback loops to the physical world.",
		description: "Planned domain introducing microcontrollers, sensor inputs, and automated control logic.",
		status: "coming-soon",
		accent: "slate",
		difficultyRange: "Intermediate",
		prerequisites: "Programming Foundations",
		estimatedHours: 2.5,
		lessonCount: 0,
		labCount: 0,
		projectCount: 0,
		outcomes: ["Model sensor-to-actuator control loops", "Combine programming logic with physical world inputs"]
	}
];
var ACTIVE_DOMAINS = LEARNING_DOMAINS.filter((d) => d.status === "active");
var PLANNED_DOMAINS = LEARNING_DOMAINS.filter((d) => d.status === "coming-soon");
var PLAYGROUND_LABS = [
	{
		id: "lab-programming",
		domainId: "programming",
		title: "Programming Playground",
		shortTitle: "Programming Lab",
		description: "Assemble visual instructions or edit real code, step through each line, and watch variables, conditions, and loops execute in real time.",
		difficulty: "beginner",
		targetSection: "programming-lab",
		highlights: [
			"Step-by-step execution trace",
			"Live memory & variable inspector",
			"Visual blocks + JavaScript view"
		],
		accent: "teal"
	},
	{
		id: "lab-visual-ai",
		domainId: "ai-ml",
		title: "Visual AI Builder",
		shortTitle: "Visual AI Builder",
		description: "Snap Blockly blocks for datasets, neural layers, and training settings to train a real multi-layer perceptron in your browser.",
		difficulty: "beginner",
		targetSection: "builder",
		highlights: [
			"Blockly visual ML pipelines",
			"Real backpropagation engine",
			"Live decision boundary canvas"
		],
		accent: "purple"
	},
	{
		id: "lab-neural-explorer",
		domainId: "ai-ml",
		title: "Neural Network Explorer",
		shortTitle: "Neuron Explorer",
		description: "Inspect individual artificial neurons, tweak weights and biases, and step through forward propagation math.",
		difficulty: "beginner",
		targetSection: "neural-network",
		highlights: [
			"Interactive SVG network graph",
			"Weight & bias sliders",
			"Forward pass step player"
		],
		accent: "purple"
	},
	{
		id: "lab-training-lab",
		domainId: "ai-ml",
		title: "Data & Training Lab",
		shortTitle: "ML Training Lab",
		description: "Explore synthetic 2D classification datasets (Linear, XOR, Circle, Spiral) and watch gradient descent optimise loss curves live.",
		difficulty: "intermediate",
		targetSection: "training-lab",
		highlights: [
			"4 synthetic 2D datasets",
			"Train / Val / Test split inspector",
			"Epoch-by-epoch loss & accuracy"
		],
		accent: "purple"
	},
	{
		id: "lab-data-sql",
		domainId: "data-science",
		title: "Data & SQL Playground",
		shortTitle: "Data & SQL Lab",
		description: "Filter, sort, chart, and run real SQL queries against interactive datasets - no database setup required.",
		difficulty: "beginner",
		targetSection: "data-lab",
		highlights: [
			"Interactive sortable tables",
			"Dynamic SVG bar charts",
			"Safe browser SQL query runner"
		],
		accent: "sky"
	},
	{
		id: "lab-cybersecurity",
		domainId: "cybersecurity",
		title: "Cybersecurity & Safety Lab",
		shortTitle: "Cyber Safety Lab",
		description: "Test sample password entropy, inspect phishing clues in realistic mock messages, and encrypt/decrypt text with interactive ciphers.",
		difficulty: "beginner",
		targetSection: "cyber-lab",
		highlights: [
			"Password entropy calculator",
			"Phishing red-flag inspector",
			"Interactive Caesar cipher lab"
		],
		accent: "amber"
	}
];
var GUIDED_PROJECTS = [
	{
		id: "proj-smart-allowance",
		domainId: "programming",
		title: "Smart Savings & Goal Tracker",
		tagline: "Use variables, conditionals, and a loop to simulate weekly savings toward a laptop goal.",
		difficulty: "beginner",
		estimatedMinutes: 15,
		whatYouBuild: "An interactive savings simulator that tracks weekly deposits, adds bonus milestones, and tells you how many weeks it takes to reach your target.",
		whyItMatters: "Every budgeting app, game inventory, and banking system combines variables (state), loops (repeating weeks), and conditionals (checking if a goal is reached).",
		conceptsInvolved: [
			"Variables",
			"Arithmetic Operators",
			"Loops",
			"Conditionals"
		],
		steps: [
			"Open the Programming Playground and load the \"Savings Goal Simulator\" preset.",
			"Step through the first 3 iterations to watch the `saved` variable increase each week.",
			"Change the weekly saving amount or target goal and re-run to compare how many weeks it takes.",
			"Add a conditional bonus check when savings cross halfway."
		],
		expectedOutcome: "A working step-by-step program that outputs each week’s balance and prints a celebration message the exact week the target is reached.",
		experimentBeyond: ["What happens if weekly savings is 0? Guard against an infinite loop!", "Simulate a 10% emergency expense every 4th week using a condition."],
		launchSection: "programming-lab",
		launchPrompt: "preset:savings-goal",
		accent: "teal"
	},
	{
		id: "proj-grade-calculator",
		domainId: "programming",
		title: "Exam Score & Grade Evaluator",
		tagline: "Build a reusable function that converts numeric test scores into clear grade bands.",
		difficulty: "beginner",
		estimatedMinutes: 15,
		whatYouBuild: "A score evaluator that checks multiple thresholds using if/else logic and prints personalised feedback for each subject.",
		whyItMatters: "Decision trees and threshold checks power school portals, weather alerts, and automated quality checks across software engineering.",
		conceptsInvolved: [
			"Variables",
			"Conditionals (if/else)",
			"Comparison Operators",
			"Functions"
		],
		steps: [
			"Open the Programming Playground and load the \"Exam Grade Evaluator\" preset.",
			"Test scores of 85, 68, 52, and 38 and watch which branch lights up.",
			"Observe how changing the order of `if` checks can cause subtle bugs.",
			"Extend the preset to evaluate an average of three subjects."
		],
		expectedOutcome: "Accurate grade classification across all score ranges with clear execution trace logs.",
		experimentBeyond: ["Add a Distinction band for scores 90 and above.", "Track how many subjects passed using a counter variable inside a loop."],
		launchSection: "programming-lab",
		launchPrompt: "preset:grade-evaluator",
		accent: "teal"
	},
	{
		id: "proj-xor-classifier",
		domainId: "ai-ml",
		title: "Solve the Non-Linear XOR Puzzle",
		tagline: "Design and train a multi-layer neural network to separate diagonal XOR clusters.",
		difficulty: "beginner",
		estimatedMinutes: 15,
		whatYouBuild: "A complete visual machine learning pipeline in Blockly that classifies a non-linear XOR dataset with >90% test accuracy.",
		whyItMatters: "XOR proved historically why single-layer perceptrons were not enough - and why hidden layers with non-linear activations unlocked modern deep learning.",
		conceptsInvolved: [
			"Datasets & Splits",
			"Hidden Layers",
			"ReLU Activation",
			"Backpropagation"
		],
		steps: [
			"Launch the Visual AI Builder with the Starter XOR workflow.",
			"Run the pipeline first with 4 hidden neurons (ReLU) and record the Test Accuracy.",
			"Change the Hidden Layer to 1 neuron (or switch activation to Linear) and re-run.",
			"Compare both decision boundaries and loss curves."
		],
		expectedOutcome: "A curved decision boundary that cleanly separates opposite diagonal XOR clusters and achieves high unseen test accuracy.",
		experimentBeyond: ["Switch the dataset block to Concentric Circles - how many hidden neurons do you need now?", "Try raising Learning Rate to 2.5 and observe what happens to the loss curve."],
		launchSection: "builder",
		launchPrompt: "Project Mission: Run the XOR pipeline with 4 hidden neurons, record Test Accuracy, then reduce hidden neurons to 1 and compare the decision boundary!",
		accent: "purple"
	},
	{
		id: "proj-hyperparameter-lab",
		domainId: "ai-ml",
		title: "Compare Learning Rates & Generalisation",
		tagline: "Run controlled training experiments to discover the sweet spot between slow learning and instability.",
		difficulty: "intermediate",
		estimatedMinutes: 15,
		whatYouBuild: "A scientific comparison of three learning rates (0.05, 0.5, and 2.5) on the same seeded dataset in the Data & Training Lab.",
		whyItMatters: "Machine learning engineers spend significant effort tuning hyperparameters systematically rather than guessing.",
		conceptsInvolved: [
			"Learning Rate",
			"Loss Curves",
			"Overfitting vs. Generalisation",
			"Controlled Experiments"
		],
		steps: [
			"Open the Data & Training Lab and pick the Concentric Circles or XOR dataset.",
			"Train for 80 epochs with Learning Rate = 0.05 and note the final loss.",
			"Reset and repeat with Learning Rate = 0.5, then with a very high rate.",
			"Inspect individual test predictions to see where mistakes occur."
		],
		expectedOutcome: "Clear understanding of why moderate learning rates converge smoothly while extreme values stall or oscillate.",
		experimentBeyond: ["Increase dataset noise and watch how training accuracy vs. test accuracy diverge."],
		launchSection: "training-lab",
		accent: "purple"
	},
	{
		id: "proj-city-climate-dashboard",
		domainId: "data-science",
		title: "African Cities Tech & Climate Explorer",
		tagline: "Filter, chart, and query a multi-city dataset using interactive tables and SQL.",
		difficulty: "beginner",
		estimatedMinutes: 15,
		whatYouBuild: "A data analysis report answering three real questions about regional cities using filters, bar charts, and SQL queries.",
		whyItMatters: "Data scientists and analysts turn raw spreadsheets into clear answers for urban planning, agriculture, and software products.",
		conceptsInvolved: [
			"Structured Tables",
			"Summary Statistics",
			"Data Visualisation",
			"SQL Queries"
		],
		steps: [
			"Open the Data & SQL Playground and select the \"African Cities Snapshot\" dataset.",
			"Inspect the summary statistics (mean, min, max) for rainfall and solar hours.",
			"Switch the chart metric to compare tech hub scores across cities.",
			"Run a SQL query using `WHERE` and `ORDER BY` to find the top 3 sunniest cities."
		],
		expectedOutcome: "Verified SQL query results and visual comparisons backed by real table data.",
		experimentBeyond: ["Switch to the Student Study Habits dataset and investigate whether study hours correlate with quiz scores."],
		launchSection: "data-lab",
		accent: "sky"
	},
	{
		id: "proj-digital-defence-audit",
		domainId: "cybersecurity",
		title: "Personal Digital Safety Audit",
		tagline: "Design a strong passphrase, unmask phishing traps, and test Caesar encryption.",
		difficulty: "beginner",
		estimatedMinutes: 12,
		whatYouBuild: "A three-part defensive security checklist completed inside the interactive Cybersecurity Lab.",
		whyItMatters: "Most real-world account compromises happen through weak passwords or deceptive phishing links - skills anyone can master early.",
		conceptsInvolved: [
			"Password Entropy",
			"Phishing Indicators",
			"Symmetric Ciphers",
			"Digital Hygiene"
		],
		steps: [
			"Open the Cybersecurity Lab and test 3 sample passwords (never use your real password) to see how length beats complexity alone.",
			"Complete the Phishing Detective challenge by inspecting sender domains, urgency traps, and links.",
			"Use the Caesar Cipher tool to encrypt a short message and verify that the receiver needs the exact shift key to decrypt it."
		],
		expectedOutcome: "A high-entropy passphrase strategy, 100% accuracy spotting phishing clues, and working knowledge of encryption keys.",
		experimentBeyond: ["Why is a simple Caesar cipher easy to break by brute force? Count how many possible keys exist (only 25!)."],
		launchSection: "cyber-lab",
		accent: "amber"
	}
];
function getDomainById(id) {
	return ACTIVE_DOMAINS.find((d) => d.id === id) ?? ACTIVE_DOMAINS[0];
}
// src/lib/data/guided-curriculum.ts
var GUIDED_MODULES = [
	{
		id: "module-0-intro-ai",
		number: 1,
		shortTitle: "Intro to AI & ML",
		title: "Introduction to AI & Machine Learning",
		theme: "data-datasets",
		themeLabel: "Lesson 1 • Foundations",
		difficulty: "introductory",
		estimatedMinutes: 8,
		summary: "Discover what artificial intelligence and machine learning are, how computers learn from examples, and the difference between training and predicting.",
		technicalDeepDive: "Supervised machine learning fits a mathematical function f(x; θ) by minimizing a loss function over labelled training pairs (xᵢ, yᵢ). Unlike rule-based programs where humans hard-code every if/else branch, the parameters θ are learned directly from data and evaluated on unseen test examples.",
		whatYouWillLearn: {
			headline: "Machine learning teaches computers to spot patterns from examples, instead of following hand-written rules.",
			analogy: "Imagine teaching a friend to sort apples from oranges. Instead of writing 50 strict rules about colour and size, you show them 100 labelled examples until they spot the pattern themselves. (In AI Playground, our live models practice this same idea on 2D coordinate patterns rather than photos!)",
			whyItMatters: "Understanding the difference between training (studying examples) and prediction (answering on new, unseen examples) prevents the biggest misconceptions about how modern AI actually works.",
			keyTerms: [
				{
					term: "Artificial Intelligence (AI)",
					plainMeaning: "Software designed to perform tasks that usually require pattern recognition or decision-making, not a literal human brain."
				},
				{
					term: "Machine Learning (ML)",
					plainMeaning: "A branch of AI where a computer improves its predictions by adjusting internal numbers using labelled examples."
				},
				{
					term: "Training vs. Predicting",
					plainMeaning: "Training is the practice phase where the model adjusts its settings from errors. Predicting is using those learned settings on new examples."
				},
				{
					term: "Generalisation",
					plainMeaning: "A model’s ability to make accurate predictions on brand-new examples it never saw during training."
				}
			]
		},
		beforeYouRun: {
			intro: "Explore the visual comparison below and try the interactive \"Spot the Pattern\" challenge before moving to the Quick Check:",
			steps: [
				"Compare how Traditional Programming (fixed human rules) differs from Machine Learning (learning from examples).",
				"Try classifying the 3 mystery dots in the interactive pattern challenge to experience how a classifier separates groups.",
				"Notice that AI Playground’s live neural networks work on real 2D numerical datasets. You will explore those next!"
			]
		},
		quickCheck: [{
			id: "m0-q1",
			question: "What is the main difference between traditional programming and supervised machine learning?",
			options: [
				"Traditional programming writes explicit rules; machine learning learns patterns from labelled examples.",
				"Machine learning does not need any data or examples to work.",
				"Machine learning literally thinks and feels like a human brain."
			],
			correctIndex: 0,
			explanation: "Supervised machine learning adjusts internal numerical parameters from labelled examples instead of relying on hand-written if/else rules, and it is mathematical pattern matching rather than human thought."
		}, {
			id: "m0-q2",
			question: "Why is \"training\" a model different from \"testing\" (making predictions on unseen data)?",
			options: [
				"They are identical: if a model gets 100% on training examples, it is guaranteed to be right forever.",
				"Training adjusts parameters using practice examples; testing checks whether the model generalises to brand-new examples.",
				"Testing changes the model’s weights twice as fast as training."
			],
			correctIndex: 1,
			explanation: "A model can memorise its training examples and still fail on new ones. Testing on unseen examples checks true generalisation without modifying weights."
		}]
	},
	{
		id: "module-2-data",
		number: 2,
		shortTitle: "Data & Splitting",
		title: "Data, Patterns & Splitting",
		theme: "data-datasets",
		themeLabel: "Lesson 2 • Datasets",
		difficulty: "introductory",
		estimatedMinutes: 10,
		summary: "Explore features, labels, linear vs. non-linear patterns, and why we split data into train, validation, and test sets.",
		technicalDeepDive: "Datasets are partitioned via a deterministic seeded Fisher-Yates shuffle into strictly disjoint subsets (Train ∩ Val = ∅, Val ∩ Test = ∅) so that gradient updates never see validation or test points, preventing data leakage.",
		whatYouWillLearn: {
			headline: "An AI model can only learn patterns that exist inside its data.",
			analogy: "Preparing a dataset is like studying for an exam. Each flashcard has clues on the front (features) and the right answer on the back (label). You study from practice questions (Training Set), check your progress with mock quizzes (Validation Set), and save unseen questions for the final exam (Test Set).",
			whyItMatters: "Some patterns can be separated with a single straight ruler line (Linear), while others twist and cross (XOR, Circle, Spiral). Splitting data fairly is how we prove a model truly learned rather than just memorized.",
			keyTerms: [
				{
					term: "Features (x₁, x₂)",
					plainMeaning: "The input coordinates or properties describing each example dot."
				},
				{
					term: "Label (Class 0 or 1)",
					plainMeaning: "The correct category we want the model to learn to predict."
				},
				{
					term: "Linear vs. Non-Linear",
					plainMeaning: "Linear patterns split cleanly with one straight line; non-linear patterns like XOR, Circles, and Spirals require curved boundaries."
				},
				{
					term: "Train / Validation / Test",
					plainMeaning: "Three separate groups of data: practice (train), tuning check (validation), and untouched final score (test)."
				}
			]
		},
		beforeYouRun: {
			intro: "Explore the 4 real synthetic datasets and see how splitting works:",
			steps: [
				"Click through Linearly Separable, XOR, Concentric Circles, and Two Spirals to compare simple vs. curved patterns.",
				"Click any dot on the scatter plot to inspect its exact feature values (x₁, x₂) and class label.",
				"Try the Train / Validation / Test split buttons below the chart to see how examples are divided without overlap."
			]
		},
		quickCheck: [{
			id: "m2-q1",
			question: "Why do we keep the Test Set completely separate until after training finishes?",
			options: [
				"Because computers cannot read more than 70% of a dataset at once.",
				"To honestly measure how well the model performs on brand-new examples it has never seen.",
				"To make the scatter plot show fewer dots."
			],
			correctIndex: 1,
			explanation: "If a model studies the test set during training, a high score might just mean memorization. Unseen test data proves genuine learning."
		}, {
			id: "m2-q2",
			question: "Which of these four datasets can be separated cleanly by a single straight line?",
			options: [
				"XOR (Exclusive OR)",
				"Concentric Circles",
				"Linearly Separable"
			],
			correctIndex: 2,
			explanation: "Linearly Separable groups its two classes on opposite sides of a straight boundary, whereas XOR, Circles, and Spirals require curves."
		}]
	},
	{
		id: "module-1-neurons",
		number: 3,
		shortTitle: "How Neurons Think",
		title: "How Artificial Neurons Think",
		theme: "neural-networks",
		themeLabel: "Lesson 3 • Single Neuron",
		difficulty: "introductory",
		estimatedMinutes: 10,
		summary: "Discover how a single artificial neuron weighs clues, adds a bias, and makes a yes/no decision.",
		technicalDeepDive: "A single dense neuron computes the affine transformation z = Σ(wᵢ · xᵢ) + b, then applies a non-linear activation function a = g(z) such as Sigmoid σ(z) = 1 / (1 + e⁻ᶻ) to map any real score into a probability in (0, 1).",
		whatYouWillLearn: {
			headline: "Every AI starts with one simple decision-maker: an artificial neuron.",
			analogy: "Imagine deciding whether to bike to school using two clues: how sunny it is (x₁) and how much time you have (x₂). You care more about some clues than others (weights), you have a personal habit or default preference (bias), and you turn your overall score into a clear 0–100% confidence (activation function).",
			whyItMatters: "Understanding this single formula-multiply clues by weights, add bias, apply activation-unlocks how every layer inside modern neural networks operates.",
			keyTerms: [
				{
					term: "Inputs (x₁, x₂)",
					plainMeaning: "The numerical clues or measurements you feed into the neuron."
				},
				{
					term: "Weights (w)",
					plainMeaning: "How strongly each clue counts. Positive weights encourage \"yes\"; negative weights push toward \"no\"."
				},
				{
					term: "Bias (b)",
					plainMeaning: "A built-in offset that makes the neuron easier or harder to turn on, even if inputs are zero."
				},
				{
					term: "Activation Function",
					plainMeaning: "A simple rule (like Sigmoid) that turns the raw score into a neat probability between 0 and 1."
				}
			]
		},
		beforeYouRun: {
			intro: "Use the single-neuron simulator below to watch one calculation happen step by step:",
			steps: [
				"Click \"Step\" or \"Run Simulation\" to trace how x₁ and x₂ are multiplied by weights and combined with bias.",
				"Click either connection line on the diagram and drag its weight from positive (+) to negative (−) to see the prediction flip.",
				"Click the output neuron y1 and slide its Bias (b) left and right to shift how eager it is to fire."
			]
		},
		quickCheck: [{
			id: "m1-q1",
			question: "What happens when a connection has a negative weight (for example, w = −0.8)?",
			options: [
				"It pushes the neuron’s weighted sum down, inhibiting it when that input is positive.",
				"It deletes the input completely so the neuron ignores it.",
				"It forces the final output to become a negative probability."
			],
			correctIndex: 0,
			explanation: "A negative weight multiplies a positive input into a negative contribution, pulling the neuron’s score down (inhibiting activation)."
		}, {
			id: "m1-q2",
			question: "Why does an artificial neuron add a bias (b) before applying activation?",
			options: [
				"To slow down the calculation so the screen can animate.",
				"To shift the neuron’s activation threshold, making it easier or harder to fire.",
				"To make sure all inputs are equal to 1."
			],
			correctIndex: 1,
			explanation: "Bias acts like a default starting score-shifting how much positive evidence is needed before the neuron outputs a high value."
		}]
	},
	{
		id: "module-4-layers",
		number: 4,
		shortTitle: "Multi-Layer Networks",
		title: "Inside Multi-Layer Networks",
		theme: "neural-network-layers",
		themeLabel: "Lesson 4 • Hidden Layers",
		difficulty: "intermediate",
		estimatedMinutes: 12,
		summary: "See why hidden layers and non-linear activation functions (ReLU, Sigmoid) let networks bend decision boundaries.",
		technicalDeepDive: "Without non-linear activations, stacked linear layers collapse into a single matrix product W₂(W₁x) = Wx. Adding hidden layers with ReLU or Sigmoid enables piecewise-linear or smooth non-linear decision surfaces capable of solving XOR and concentric circles.",
		whatYouWillLearn: {
			headline: "Hidden layers let a network combine simple lines into curved shapes.",
			analogy: "A single neuron can only draw one straight fence across a yard-great for simple splits, impossible for diagonal XOR corners. Adding a hidden layer is like giving a team of helpers each their own fence, then having the final neuron combine their regions to wrap around curves!",
			whyItMatters: "Hidden layers only gain this superpower when paired with non-linear activation functions (ReLU or Sigmoid). Stacking Linear layers alone still collapses into a single straight line.",
			keyTerms: [
				{
					term: "Hidden Layer",
					plainMeaning: "An intermediate team of neurons between inputs and output that detects helpful sub-patterns."
				},
				{
					term: "Linear Activation",
					plainMeaning: "Passes the weighted sum straight through-cannot bend boundaries even across multiple layers."
				},
				{
					term: "ReLU Activation",
					plainMeaning: "Turns negative values to 0 and keeps positive values-creates crisp bends and trains quickly."
				},
				{
					term: "Sigmoid Activation",
					plainMeaning: "Squashes any number smoothly between 0 and 1-ideal for smooth curves and final probabilities."
				}
			]
		},
		beforeYouRun: {
			intro: "Compare a 0-hidden-layer network against a multi-layer network, then inspect layer signals:",
			steps: [
				"In Part 1 below, select \"Single Linear Neuron (No Hidden Layer)\" and click Start Training on XOR-watch it get stuck with a straight boundary around 50%!",
				"Now switch to \"Multi-Layer Network (4 Hidden Neurons)\" and click Start Training-watch the shaded decision boundary bend to solve XOR.",
				"In Part 2, switch hidden layer activations between Linear, ReLU, and Sigmoid or click \"Add Hidden Layer\" to see how signals flow through deeper layers."
			]
		},
		quickCheck: [{
			id: "m4-q1",
			question: "Why does a single neuron with NO hidden layer fail to solve the XOR pattern?",
			options: [
				"Because XOR has too many data points for one neuron to count.",
				"Because a single neuron can only draw one straight line, and XOR requires a non-linear boundary.",
				"Because Sigmoid outputs cannot predict Class 0."
			],
			correctIndex: 1,
			explanation: "XOR places matching classes on opposite diagonal corners-no single straight cut can separate them, so at least one hidden layer is needed."
		}, {
			id: "m4-q2",
			question: "Why do hidden layers use ReLU or Sigmoid instead of keeping every layer Linear?",
			options: [
				"Non-linear activations allow the network to bend and curve its decision boundary.",
				"Linear activations cannot be calculated by a computer.",
				"ReLU and Sigmoid reduce the number of training epochs to 1."
			],
			correctIndex: 0,
			explanation: "Mathematically, combining linear layers only produces another linear line. Non-linear activations like ReLU and Sigmoid introduce bends that solve complex shapes."
		}]
	},
	{
		id: "module-3-training",
		number: 5,
		shortTitle: "How Networks Learn",
		title: "How a Network Learns (Loss & Gradient Descent)",
		theme: "optimisation-training",
		themeLabel: "Lesson 5 • Training",
		difficulty: "intermediate",
		estimatedMinutes: 12,
		summary: "Watch random guesses turn into accurate predictions using error measurement (Loss), Epochs, and Learning Rate.",
		technicalDeepDive: "During backpropagation, analytical partial derivatives ∂L/∂W and ∂L/∂b are computed via the chain rule across all training examples. Batch gradient descent updates every parameter via θ ← θ - η · ∇L(θ) with component-wise clipping (±15) for numerical stability.",
		whatYouWillLearn: {
			headline: "Training is a repeating loop: guess, measure error, and nudge weights downhill.",
			analogy: "Imagine walking downhill in thick fog to reach the lowest valley (lowest error). You feel which way the ground slopes beneath your feet (the gradient) and take a step downhill. Your step size is the Learning Rate-tiny steps take forever, while giant leaps can jump right over the valley!",
			whyItMatters: "Neural networks are not hand-programmed with rules. Instead, backpropagation and gradient descent automatically adjust every weight and bias over many passes (epochs) until errors shrink.",
			keyTerms: [
				{
					term: "Initial Guesses (Epoch 0)",
					plainMeaning: "Before training starts, weights are random-so accuracy starts near a coin flip (~50%)."
				},
				{
					term: "Loss (Error Score)",
					plainMeaning: "A number measuring how wrong the model’s predictions are. Lower loss means better predictions."
				},
				{
					term: "Epoch",
					plainMeaning: "One complete pass through all training examples, followed by updating the network’s weights."
				},
				{
					term: "Learning Rate (η)",
					plainMeaning: "Controls how big each weight adjustment step is during gradient descent."
				}
			]
		},
		beforeYouRun: {
			intro: "Run a real gradient-descent training loop on the XOR dataset below:",
			steps: [
				"Check Epoch 0 first: notice the high Loss and near-50% accuracy from random starting weights.",
				"Click \"Step 1 Epoch\" a few times to watch a single round of error calculation and weight updates.",
				"Click \"Start Training\" and watch the Loss curve fall while Accuracy climbs. Try lowering or raising Learning Rate, then click Reset to compare!"
			]
		},
		quickCheck: [{
			id: "m3-q1",
			question: "When training is going well, what should you expect to see on the Loss chart?",
			options: [
				"Loss steadily decreases as the network makes smaller mistakes.",
				"Loss climbs higher every epoch until it reaches 100%.",
				"Loss stays completely flat at the exact same number."
			],
			correctIndex: 0,
			explanation: "Loss measures prediction error-so as gradient descent improves the weights, loss drops toward zero while accuracy rises."
		}, {
			id: "m3-q2",
			question: "What happens if the Learning Rate (η) is set much too high?",
			options: [
				"The network automatically adds more hidden layers.",
				"Weight updates take huge steps that can overshoot the best solution and make training unstable.",
				"The dataset stops splitting into training and validation sets."
			],
			correctIndex: 1,
			explanation: "A learning rate that is too large causes updates to bounce past the minimum error rather than settling smoothly into it."
		}]
	},
	{
		id: "module-5-pipelines",
		number: 6,
		shortTitle: "Full AI Pipelines",
		title: "Building & Testing Full AI Pipelines",
		theme: "scheduling",
		themeLabel: "Lesson 6 • End-to-End Workflows",
		difficulty: "intermediate",
		estimatedMinutes: 10,
		summary: "Put everything together: assemble data, layers, and training settings into a complete pipeline and run controlled experiments.",
		technicalDeepDive: "In the Visual AI Builder, Blockly blocks compile into a strongly typed WorkflowConfig AST (never eval()), pass semantic dimensionality validation, train deterministically via Mulberry32 seeding, and evaluate the untouched Test split once training completes.",
		whatYouWillLearn: {
			headline: "Real AI work is scientific experimentation: build, measure, change one thing, repeat.",
			analogy: "Building an AI pipeline is like designing a kitchen recipe. You pick your ingredients (Dataset), set up your cooking stations (Network Layers), choose temperature and cooking time (Learning Rate & Epochs), and taste the final dish (Test Evaluation). If you change five things at once, you won’t know what improved the flavor!",
			whyItMatters: "You now know every core building block of a neural network workflow. Next, you’ll step into Track 2-the Visual AI Builder-to snap those blocks together and run real experiments yourself.",
			keyTerms: [
				{
					term: "ML Pipeline",
					plainMeaning: "A connected recipe linking Dataset → Neural Network Architecture → Training Settings → Evaluation."
				},
				{
					term: "Hypothesis Testing",
					plainMeaning: "Predicting what will happen before changing ONE setting (like hidden neurons or activation) and checking the results."
				},
				{
					term: "Model Generalisation",
					plainMeaning: "Checking Test Accuracy-not just Training Accuracy-to confirm your pipeline handles unseen examples."
				}
			]
		},
		beforeYouRun: {
			intro: "Review the 4-stage pipeline blueprint below, then launch your first starter experiment in Track 2:",
			steps: [
				"Check how each block in the 4-step blueprint maps to what you practiced in Modules 1–4.",
				"Complete the quick reflection below, then click \"Try This in Visual AI Builder\".",
				"In the Visual AI Builder, run the starter XOR pipeline first-then try changing Hidden Layer neurons from 4 to 1 (or switching the dataset to Circles) and re-run!"
			]
		},
		quickCheck: [{
			id: "m5-q1",
			question: "When testing ideas in an AI pipeline, why should you change only ONE setting at a time?",
			options: [
				"Because Blockly only lets you edit one block per session.",
				"So you can tell clearly which specific change caused accuracy or loss to improve or worsen.",
				"Because changing two settings deletes the dataset."
			],
			correctIndex: 1,
			explanation: "Changing one variable at a time-just like a controlled science experiment-reveals cause and effect clearly."
		}, {
			id: "m5-q2",
			question: "Our 2D datasets have two coordinates (x₁, x₂). How many neurons must the Input Layer have?",
			options: [
				"1 neuron",
				"2 neurons",
				"4 neurons"
			],
			correctIndex: 1,
			explanation: "The Input Layer must match the exact number of input features in the dataset: 2 coordinates require 2 input neurons."
		}]
	}
];
function getGuidedModuleById(id) {
	return GUIDED_MODULES.find((m) => m.id === id) ?? GUIDED_MODULES[0];
}
function getNextGuidedModule(id) {
	const idx = GUIDED_MODULES.findIndex((m) => m.id === id);
	if (idx < 0 || idx >= GUIDED_MODULES.length - 1) return null;
	return GUIDED_MODULES[idx + 1] ?? null;
}
function getPreviousGuidedModule(id) {
	const idx = GUIDED_MODULES.findIndex((m) => m.id === id);
	if (idx <= 0) return null;
	return GUIDED_MODULES[idx - 1] ?? null;
}
// src/lib/domains/curriculum.ts
var PROGRAMMING_LESSONS = [
	{
		id: "prog-1-algorithms",
		domainId: "programming",
		number: 1,
		shortTitle: "Algorithms & Steps",
		title: "What Is Programming? Algorithms & Step-by-Step Thinking",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Discover how computers follow exact step-by-step instructions (algorithms) and why order matters.",
		objectives: [
			"Define an algorithm in plain language",
			"Trace how a computer executes instructions strictly one line at a time",
			"Debug an out-of-order sequence of steps"
		],
		prerequisites: ["None - start right here!"],
		technicalDeepDive: "A computer processor (CPU) executes a fetch–decode–execute cycle using an instruction pointer (program counter). Programs are deterministic state machines: given the same starting state and ordered instructions, the CPU produces the exact same result every time.",
		mascotDialogue: "Computers are super fast, but they cannot guess what you mean! Let’s see how giving clear, ordered steps turns a big problem into a working algorithm.",
		whatYouWillLearn: {
			headline: "Programming is writing clear, ordered instructions that a computer can execute.",
			analogy: "Writing a program is like writing a jollof rice recipe for a literal robot chef. If you write \"serve rice\" before \"cook rice\", the robot will serve raw grains! Every step must be unambiguous and in the right order.",
			whyItMatters: "Before learning any programming language syntax, algorithmic thinking teaches you how to break real-world tasks into logical steps.",
			keyTerms: [
				{
					term: "Algorithm",
					plainMeaning: "A clear, finite sequence of steps designed to solve a specific problem."
				},
				{
					term: "Sequence",
					plainMeaning: "Running instructions in strict top-to-bottom order, one after another."
				},
				{
					term: "Execution Trace",
					plainMeaning: "Watching each step run one by one and observing how outputs change."
				},
				{
					term: "Bug",
					plainMeaning: "A mistake in logic or order that causes a program to behave unexpectedly."
				}
			]
		},
		experimentGuide: {
			intro: "Step through a real sequence of instructions in the live Programming Simulator below:",
			steps: [
				"Click \"Step 1 Line\" repeatedly to watch the highlighted instruction pointer move top to bottom.",
				"Watch the Output Console update only when an output instruction runs.",
				"Try reordering or changing a value, then click \"Run All\" to verify the new output."
			]
		},
		quickCheck: [{
			id: "prog1-q1",
			question: "Why does instruction order matter so much in an algorithm?",
			options: [
				"Computers execute instructions in sequence, so running a step too early uses the wrong or missing state.",
				"Computers always read instructions from bottom to top.",
				"Order only matters when writing AI models, not normal programs."
			],
			correctIndex: 0,
			explanation: "Computers follow instructions literally in sequence. If a value is printed before it is calculated, the program outputs the wrong result."
		}, {
			id: "prog1-q2",
			question: "Which of the following is the best description of an algorithm?",
			options: [
				"A type of computer screen.",
				"A clear, step-by-step set of instructions to solve a problem.",
				"A random guess made by a computer."
			],
			correctIndex: 1,
			explanation: "An algorithm is an unambiguous, finite sequence of steps that transforms inputs into a desired output."
		}],
		reflectPrompt: "Think of an everyday routine (like charging a phone or making tea). What step would break the routine if you swapped its order?"
	},
	{
		id: "prog-2-variables",
		domainId: "programming",
		number: 2,
		shortTitle: "Variables & Types",
		title: "Variables, Data Types & Live Memory",
		difficulty: "beginner",
		estimatedMinutes: 10,
		summary: "See how programs store, update, and combine numbers, text strings, and true/false booleans in labelled memory boxes.",
		objectives: [
			"Create and update named variables in memory",
			"Distinguish between Numbers, Strings (text), and Booleans (true/false)",
			"Trace how reassigning a variable replaces its previous value"
		],
		prerequisites: ["Algorithms & Steps"],
		technicalDeepDive: "In JavaScript and Python, variables bind human-readable identifiers to values in memory. Dynamic typing attaches the type (number, string, boolean) to the runtime value, while operators behave differently depending on type (e.g., numeric addition vs. string concatenation).",
		mascotDialogue: "Imagine a shelf of labelled storage boxes! Each variable has a name on the outside and a value inside - and you can swap what is inside at any moment.",
		whatYouWillLearn: {
			headline: "Variables are labelled containers that hold data your program can read and change.",
			analogy: "A variable is like a scoreboard at a football match. The label says `homeScore`. At kickoff it holds `0`, after a goal it updates to `1`, and the label stays the same while the value changes.",
			whyItMatters: "Without variables, a program could never remember a user’s name, a shopping cart total, a game score, or a sensor reading.",
			keyTerms: [
				{
					term: "Variable",
					plainMeaning: "A named container in memory that stores a value."
				},
				{
					term: "Number",
					plainMeaning: "A numeric value used for math, counts, prices, or scores (e.g., 42, 3.5)."
				},
				{
					term: "String",
					plainMeaning: "Text wrapped in quotes, such as \"Lagos\" or \"Hello!\"."
				},
				{
					term: "Boolean",
					plainMeaning: "A logical yes/no value that is strictly `true` or `false`."
				}
			]
		},
		experimentGuide: {
			intro: "Change variable values and watch the Live Memory Inspector update as each line runs:",
			steps: [
				"Inspect the initial values of `allowance`, `snackCost`, and `remaining` in the simulator.",
				"Change `allowance` from 1500 to 2500 and step line-by-line to watch memory update.",
				"Notice how `remaining = allowance - snackCost` computes a fresh value from existing variables."
			]
		},
		quickCheck: [{
			id: "prog2-q1",
			question: "If `score = 10` and the next line runs `score = score + 5`, what is `score` now?",
			options: [
				"10",
				"15",
				"5"
			],
			correctIndex: 1,
			explanation: "The computer evaluates the right side first (10 + 5 = 15) and stores 15 back into the `score` variable."
		}, {
			id: "prog2-q2",
			question: "Which data type best stores whether a student has completed a quiz (`true` or `false`)?",
			options: [
				"Boolean",
				"Number",
				"String"
			],
			correctIndex: 0,
			explanation: "Booleans represent binary truth values (`true` or `false`), making them ideal for yes/no states and conditions."
		}],
		reflectPrompt: "What 3 variables would you create to track a player in a simple mobile quiz game, and what data type would each use?"
	},
	{
		id: "prog-3-conditions",
		domainId: "programming",
		number: 3,
		shortTitle: "Conditions (If / Else)",
		title: "Making Decisions with Conditionals",
		difficulty: "beginner",
		estimatedMinutes: 10,
		summary: "Teach programs to choose different paths using comparisons (`>`, `<`, `===`) and `if / else` branches.",
		objectives: [
			"Evaluate comparison expressions that produce `true` or `false`",
			"Trace which branch of an `if / else` block executes for a given input",
			"Handle boundary cases cleanly (e.g., `>=` vs `>`)"
		],
		prerequisites: ["Variables & Types"],
		technicalDeepDive: "Conditional branching evaluates a boolean predicate expression and jumps the instruction pointer to either the consequent branch or the alternate branch - skipping the other path completely.",
		mascotDialogue: "Life is full of forks in the road! If it is raining, take an umbrella; else, wear sunglasses. Conditionals give programs that exact decision power.",
		whatYouWillLearn: {
			headline: "Conditionals let a program test a question and run different instructions depending on the answer.",
			analogy: "An `if / else` statement works like an automated ticket gate: IF your card balance is at least ₦500, open the gate; ELSE display \"Top up required\".",
			whyItMatters: "Conditionals power login checks, exam grading, traffic lights, spam filters, and every interactive decision in software.",
			keyTerms: [
				{
					term: "Condition",
					plainMeaning: "A test expression (like `score >= 70`) that evaluates to `true` or `false`."
				},
				{
					term: "Branch",
					plainMeaning: "A block of instructions that only runs when its condition matches."
				},
				{
					term: "Comparison Operator",
					plainMeaning: "Symbols like `>`, `<`, `>=`, and `===` that compare two values."
				},
				{
					term: "Edge Case",
					plainMeaning: "A boundary input (like scoring exactly 70) that tests whether `>` or `>=` is right."
				}
			]
		},
		experimentGuide: {
			intro: "Adjust the `score` slider in the Conditionals Simulator and watch the active path light up:",
			steps: [
				"Start with `score = 78` and step through to see which grade branch executes.",
				"Test the exact boundary `score = 70` and `score = 50` to verify `>=` behaviour.",
				"Drop `score` below 50 to watch the `else` fallback branch run."
			]
		},
		quickCheck: [{
			id: "prog3-q1",
			question: "If a check says `if (temp > 30)` and `temp` is `30`, does the `if` branch run?",
			options: [
				"Yes, because 30 is equal to 30.",
				"No, because `>` means strictly greater than 30 (use `>=` to include 30).",
				"It runs both the `if` and `else` branches."
			],
			correctIndex: 1,
			explanation: "Strictly greater (`>`) evaluates `30 > 30` as `false`. To include 30, you must use greater-than-or-equal (`>=`)."
		}, {
			id: "prog3-q2",
			question: "In an `if / else` block, how many branches execute for one check?",
			options: [
				"Exactly one branch",
				"Both branches always",
				"Zero branches"
			],
			correctIndex: 0,
			explanation: "An `if / else` guarantees mutually exclusive execution: either the `if` path runs or the `else` path runs, never both."
		}],
		reflectPrompt: "Think of a real app you use daily. Describe one `if / else` decision that happens when you tap a button."
	},
	{
		id: "prog-4-loops",
		domainId: "programming",
		number: 4,
		shortTitle: "Loops & Repetition",
		title: "Repeating Work Efficiently with Loops",
		difficulty: "beginner",
		estimatedMinutes: 10,
		summary: "Watch a counter variable step through a loop, accumulate totals, and stop cleanly when the end condition is reached.",
		objectives: [
			"Understand why loops eliminate repetitive copy-paste instructions",
			"Trace a loop counter (`i`) and accumulator (`total`) across iterations",
			"Prevent infinite loops by ensuring the stop condition is eventually reached"
		],
		prerequisites: ["Conditions (If / Else)"],
		technicalDeepDive: "Counted (`for`) and condition-controlled (`while`) loops evaluate a loop invariant and termination guard on every iteration. Accumulator patterns fold a sequence of values into a single summary state.",
		mascotDialogue: "Need to send 500 invitations or add up 30 days of rainfall? Never write the same line 500 times - let a loop repeat it cleanly!",
		whatYouWillLearn: {
			headline: "Loops repeat a block of instructions automatically until a stopping rule is met.",
			analogy: "A loop is like running laps around a school track: start at `lap = 1`, keep running while `lap <= 4`, and add 1 to `lap` each time you cross the line.",
			whyItMatters: "Loops are how software processes lists of students, animates video frames, scans datasets, and trains machine learning epochs.",
			keyTerms: [
				{
					term: "Iteration",
					plainMeaning: "One single pass through the instructions inside a loop."
				},
				{
					term: "Loop Counter",
					plainMeaning: "A variable (often `i` or `week`) that tracks which repetition you are on."
				},
				{
					term: "Accumulator",
					plainMeaning: "A variable (like `total`) that builds up a running sum across iterations."
				},
				{
					term: "Stopping Condition",
					plainMeaning: "The rule that tells the loop when to finish so it does not run forever."
				}
			]
		},
		experimentGuide: {
			intro: "Step through a savings loop iteration by iteration:",
			steps: [
				"Click \"Step 1 Line\" to watch `week` increment from 1 up to 5.",
				"Observe how `saved` accumulates `weeklyDeposit` on every pass.",
				"Change `weeks` to 8 and click \"Run All\" to see the loop scale effortlessly."
			]
		},
		quickCheck: [{
			id: "prog4-q1",
			question: "If a loop starts at `total = 0` and adds `200` on each of 5 iterations, what is `total` at the end?",
			options: [
				"200",
				"1000",
				"5"
			],
			correctIndex: 1,
			explanation: "Adding 200 five times accumulates 200 × 5 = 1000."
		}, {
			id: "prog4-q2",
			question: "What causes an infinite loop?",
			options: [
				"Using a variable name longer than 5 letters.",
				"Writing a stopping condition that can never become false.",
				"Printing a message inside the loop."
			],
			correctIndex: 1,
			explanation: "If the loop variable never progresses toward the stopping condition, the loop repeats endlessly."
		}],
		reflectPrompt: "How is a `for` loop in programming similar to running training epochs in machine learning?"
	},
	{
		id: "prog-5-functions",
		domainId: "programming",
		number: 5,
		shortTitle: "Functions & Reuse",
		title: "Building Reusable Tools with Functions",
		difficulty: "intermediate",
		estimatedMinutes: 10,
		summary: "Package logic into named functions with inputs (parameters) and outputs (return values) so you can reuse code cleanly.",
		objectives: [
			"Understand parameters (inputs) and return values (outputs)",
			"Call the same function multiple times with different arguments",
			"See how functions make large programs easier to read, test, and fix"
		],
		prerequisites: ["Loops & Repetition"],
		technicalDeepDive: "Functions encapsulate reusable subroutines with local lexical scope. Calling a function pushes a stack frame with bound argument values and pops it upon `return`, passing the computed value back to the caller.",
		mascotDialogue: "Once you invent a great recipe, give it a name! A function lets you call that mini-machine anytime with brand-new inputs.",
		whatYouWillLearn: {
			headline: "A function is a named, reusable mini-program that takes inputs and returns a result.",
			analogy: "A blender is a function: you pass in ingredients (parameters like `mango` and `milk`), it runs its internal steps, and it returns a smoothie (return value) without you rebuilding the motor each time.",
			whyItMatters: "Real software has thousands of features. Functions let teams build, test, and reuse small reliable pieces instead of tangling everything together.",
			keyTerms: [
				{
					term: "Function",
					plainMeaning: "A named block of reusable instructions."
				},
				{
					term: "Parameter",
					plainMeaning: "An input slot a function expects when you call it."
				},
				{
					term: "Return Value",
					plainMeaning: "The final answer a function hands back to the line that called it."
				},
				{
					term: "Calling a Function",
					plainMeaning: "Triggering the function to run with specific input values (arguments)."
				}
			]
		},
		experimentGuide: {
			intro: "Trace a reusable `applyDiscount(price, percent)` function called with two different items:",
			steps: [
				"Watch how calling `applyDiscount` jumps into the function body with the current inputs.",
				"Notice that the exact same function logic works for both a notebook and a backpack.",
				"Modify the discount percentage and observe both results update automatically."
			]
		},
		quickCheck: [{
			id: "prog5-q1",
			question: "Why do programmers group repeated logic into a function?",
			options: [
				"So you write and test the logic once, then reuse it cleanly with different inputs.",
				"Because variables do not work outside functions.",
				"To make the program run slower."
			],
			correctIndex: 0,
			explanation: "Functions prevent duplication: if you need to fix a formula, you fix it in one place and every caller benefits."
		}, {
			id: "prog5-q2",
			question: "What does a `return` statement do inside a function?",
			options: [
				"Deletes the function forever.",
				"Sends a computed output value back to whoever called the function.",
				"Restarts the entire browser."
			],
			correctIndex: 1,
			explanation: "`return` finishes the function call and hands its result back to the caller."
		}],
		reflectPrompt: "If you were building a school timetable app, what are two helpful functions you would name and what inputs would they take?"
	},
	{
		id: "prog-6-problem-solving",
		domainId: "programming",
		number: 6,
		shortTitle: "Problem Solving & Code",
		title: "From Visual Logic to Real JavaScript Code",
		difficulty: "intermediate",
		estimatedMinutes: 12,
		summary: "Combine variables, conditionals, loops, and functions to solve real problems - and inspect the live JavaScript behind every visual step.",
		objectives: [
			"Translate a plain-English problem into structured steps",
			"Read equivalent JavaScript code side-by-side with visual instruction steps",
			"Debug logic using trace logs and test cases"
		],
		prerequisites: ["Functions & Reuse"],
		technicalDeepDive: "Computational decomposition breaks a complex specification into input parsing, state transitions, edge-case guards, and verifiable test assertions - the exact foundation of software engineering.",
		mascotDialogue: "You have all four programming superpowers now: sequence, variables, conditions, and loops! Let’s combine them and peek at the real JavaScript code.",
		whatYouWillLearn: {
			headline: "Every programming language expresses the same core building blocks with slightly different syntax.",
			analogy: "Whether you give directions in English, Yoruba, Hausa, Igbo, or French, the route to the market is identical. Visual blocks, Python, and JavaScript all express the same underlying logic.",
			whyItMatters: "Once you master concepts visually, switching to Python, JavaScript, or TypeScript becomes much faster and far less intimidating.",
			keyTerms: [
				{
					term: "Decomposition",
					plainMeaning: "Splitting a big challenge into small, testable sub-problems."
				},
				{
					term: "Syntax",
					plainMeaning: "The exact punctuation and keywords a programming language expects."
				},
				{
					term: "Debugging",
					plainMeaning: "Tracing state step by step to find and fix why a program gave the wrong output."
				},
				{
					term: "Test Case",
					plainMeaning: "A known input and expected output used to prove your program works."
				}
			]
		},
		experimentGuide: {
			intro: "Toggle the \"Real JavaScript View\" in the Programming Playground to see how every visual instruction maps directly to real code:",
			steps: [
				"Load the \"FizzBuzz / Pattern Detector\" or \"Savings Goal\" preset.",
				"Switch on the side-by-side JavaScript code view and click \"Step 1 Line\".",
				"Launch the full Programming Playground to build and test your own custom mini-project."
			]
		},
		quickCheck: [{
			id: "prog6-q1",
			question: "What is the best first step when faced with a new programming problem?",
			options: [
				"Type random code as fast as possible.",
				"Break the problem into inputs, clear steps, and expected outputs before coding.",
				"Avoid testing until the whole program is finished."
			],
			correctIndex: 1,
			explanation: "Decomposing the problem into inputs, steps, and test cases makes implementation clearer and prevents logical bugs."
		}, {
			id: "prog6-q2",
			question: "How do visual programming steps relate to real languages like JavaScript or Python?",
			options: [
				"They are completely unrelated worlds.",
				"They express the exact same concepts (variables, conditions, loops, functions) using visual structure instead of punctuation.",
				"Real languages do not use variables or loops."
			],
			correctIndex: 1,
			explanation: "Visual blocks and text code share the exact same computational building blocks - learning the logic transfers across every language."
		}],
		reflectPrompt: "Which programming concept clicked most clearly for you, and what small tool or game would you love to build next?"
	}
];
var DATA_LESSONS = [
	{
		id: "data-1-tables",
		domainId: "data-science",
		number: 1,
		shortTitle: "Tables & Statistics",
		title: "Understanding Structured Data, Tables & Statistics",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Explore how real-world observations are organised into rows, columns, data types, and summary statistics (mean, min, max).",
		objectives: [
			"Identify rows (records), columns (fields), and data types in a table",
			"Spot missing or messy values during data cleaning",
			"Interpret mean, minimum, maximum, and count"
		],
		prerequisites: ["None - open to all beginners"],
		technicalDeepDive: "Tabular datasets represent relations R ⊆ D₁ × D₂ × … × Dₖ where each row is a tuple (observation) and each column has a consistent domain type (categorical, numeric, temporal). Summary statistics compress distributions into central tendency and spread.",
		mascotDialogue: "Every app, weather station, and sports league collects data! Let’s see how organising facts into rows and columns unlocks fast insights.",
		whatYouWillLearn: {
			headline: "Structured tables turn messy real-world facts into organised rows and columns computers can analyse.",
			analogy: "A data table is like a class attendance register: every row is one student (a record), and every column is one fact about them (Name, Attendance %, Quiz Score).",
			whyItMatters: "Clean, well-structured data is the starting point for business dashboards, scientific research, and every machine learning model.",
			keyTerms: [
				{
					term: "Row (Record)",
					plainMeaning: "One complete item or observation in a table (e.g., one city or one student)."
				},
				{
					term: "Column (Field)",
					plainMeaning: "One specific attribute measured for every row (e.g., Temperature or Score)."
				},
				{
					term: "Mean (Average)",
					plainMeaning: "The sum of all values in a numeric column divided by how many values there are."
				},
				{
					term: "Data Cleaning",
					plainMeaning: "Fixing typos, duplicates, or missing values before drawing conclusions."
				}
			]
		},
		experimentGuide: {
			intro: "Explore the live interactive dataset table below:",
			steps: [
				"Click any column header to sort rows from lowest to highest and back.",
				"Type a search filter (like \"Nigeria\" or \"Kenya\") and watch summary statistics recalculate instantly.",
				"Compare the Mean, Min, and Max cards as the filtered rows change."
			]
		},
		quickCheck: [{
			id: "data1-q1",
			question: "In a table of African cities with columns City, Country, and SolarHours, what does ONE row represent?",
			options: [
				"All solar hours combined across the world.",
				"One single city and all of its recorded attributes.",
				"Only the column titles."
			],
			correctIndex: 1,
			explanation: "Each row is a single record (one city) containing one value for each column."
		}, {
			id: "data1-q2",
			question: "Why is data cleaning important before analysing a dataset?",
			options: [
				"Messy or missing values can skew averages and lead to misleading conclusions.",
				"Cleaning deletes all rows so the table is empty.",
				"Computers refuse to display tables unless every number is 0."
			],
			correctIndex: 0,
			explanation: "Even a single typo (like 999°C instead of 29°C) dramatically distorts the mean and charts."
		}],
		reflectPrompt: "If you recorded data about your favourite music playlist, what 4 columns would you include?"
	},
	{
		id: "data-2-charts",
		domainId: "data-science",
		number: 2,
		shortTitle: "Data Visualisation",
		title: "Seeing Patterns with Interactive Charts",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Turn raw numbers into clear bar charts, compare categories visually, and learn how to spot outliers and trends.",
		objectives: [
			"Choose appropriate visual encodings (bar height, labels, sorting)",
			"Compare distributions across categories quickly",
			"Avoid misleading charts by checking axis scales and labels"
		],
		prerequisites: ["Tables & Statistics"],
		technicalDeepDive: "Effective data visualisation maps quantitative variables onto perceptual channels (position along a common scale and bar length have the highest human decoding accuracy, per Cleveland & McGill).",
		mascotDialogue: "Staring at 50 numbers in a table takes effort, but a good chart lets your eyes spot the highest, lowest, and surprising outliers in one second!",
		whatYouWillLearn: {
			headline: "Charts translate tables of numbers into visual shapes so patterns and outliers stand out immediately.",
			analogy: "A bar chart is like lining up stacks of coins side by side: you can tell which stack is tallest instantly without counting every single coin.",
			whyItMatters: "Good charts help scientists, engineers, and leaders communicate evidence clearly - and help you spot misleading graphs in the news.",
			keyTerms: [
				{
					term: "Axis",
					plainMeaning: "The labelled horizontal (x) or vertical (y) reference scale on a chart."
				},
				{
					term: "Outlier",
					plainMeaning: "A value that stands far above or below the rest of the dataset."
				},
				{
					term: "Distribution",
					plainMeaning: "How values are spread out across the range from lowest to highest."
				}
			]
		},
		experimentGuide: {
			intro: "Switch datasets and metrics in the live chart explorer below:",
			steps: [
				"Change the selected numeric metric (e.g., Avg Temp vs. Tech Hub Index) and watch bars rescale smoothly.",
				"Sort the table by that metric to make comparisons even clearer.",
				"Spot the highest and lowest bars and verify them against the exact numbers in the table."
			]
		},
		quickCheck: [{
			id: "data2-q1",
			question: "Why should bar charts normally start their numeric value axis at zero?",
			options: [
				"So bar lengths stay proportional to the actual values and do not exaggerate tiny differences.",
				"Because computers cannot draw bars above zero.",
				"To hide the labels on the chart."
			],
			correctIndex: 0,
			explanation: "Starting a bar chart axis above zero visually stretches small differences and can mislead readers."
		}],
		reflectPrompt: "Look at the live chart in Try It: what surprising pattern or outlier did you notice when switching metrics?"
	},
	{
		id: "data-3-sql",
		domainId: "data-science",
		number: 3,
		shortTitle: "Intro to SQL Queries",
		title: "Asking Databases Questions with SQL",
		difficulty: "intermediate",
		estimatedMinutes: 10,
		summary: "Write real, safe browser-based SQL queries (`SELECT`, `WHERE`, `ORDER BY`, `LIMIT`) to extract exact answers from tables.",
		objectives: [
			"Select specific columns with `SELECT`",
			"Filter records using `WHERE` conditions",
			"Sort and cap results with `ORDER BY` and `LIMIT`"
		],
		prerequisites: ["Tables & Statistics"],
		technicalDeepDive: "SQL (Structured Query Language) is a declarative relational algebra language: you specify WHAT rows and columns you want, and the query engine plans how to filter, project, and sort the relation.",
		mascotDialogue: "Imagine asking a giant database a super-specific question in one clean sentence. That is what SQL does!",
		whatYouWillLearn: {
			headline: "SQL lets you ask precise questions of a database table using readable keywords.",
			analogy: "A SQL query is like ordering at a library desk: \"SELECT the title and author, FROM books, WHERE topic = Science, ORDER BY rating DESC, LIMIT 3.\"",
			whyItMatters: "SQL is one of the most widely used skills in software engineering, data science, finance, and backend web development worldwide.",
			keyTerms: [
				{
					term: "SELECT",
					plainMeaning: "Chooses which columns to display (or `*` for all columns)."
				},
				{
					term: "WHERE",
					plainMeaning: "Filters the table to keep only rows that match your condition."
				},
				{
					term: "ORDER BY",
					plainMeaning: "Sorts matching rows ascending (`ASC`) or descending (`DESC`)."
				},
				{
					term: "LIMIT",
					plainMeaning: "Caps how many rows are returned (e.g., top 3 results)."
				}
			]
		},
		experimentGuide: {
			intro: "Run real SQL queries against the active table in the Data & SQL Playground below:",
			steps: [
				"Click one of the starter SQL query chips to see valid syntax in action.",
				"Edit the `WHERE` threshold (e.g., change `> 75` to `> 85`) and click \"Run SQL Query\".",
				"Try sorting with `ORDER BY ... DESC LIMIT 3` to find the top 3 records."
			]
		},
		quickCheck: [{
			id: "data3-q1",
			question: "Which SQL clause filters which rows are included in the result?",
			options: [
				"SELECT",
				"WHERE",
				"LIMIT"
			],
			correctIndex: 1,
			explanation: "`WHERE` tests a condition on each row and keeps only rows where the condition is true."
		}, {
			id: "data3-q2",
			question: "What does `ORDER BY score DESC LIMIT 3` return?",
			options: [
				"The 3 lowest scores.",
				"The 3 highest scores, sorted from highest to lowest.",
				"Every row in random order."
			],
			correctIndex: 1,
			explanation: "`DESC` sorts descending (largest first), and `LIMIT 3` keeps the top 3 rows."
		}],
		reflectPrompt: "Write a plain-English question you could answer with a single SQL `SELECT ... WHERE ... ORDER BY` query."
	}
];
var CYBER_LESSONS = [
	{
		id: "cyber-1-passwords",
		domainId: "cybersecurity",
		number: 1,
		shortTitle: "Passwords & Auth",
		title: "Password Security, Entropy & Authentication",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Learn why length beats tricky symbols alone, how entropy measures guessing difficulty, and how two-factor authentication protects accounts.",
		objectives: [
			"Measure password strength using character pool size and length (entropy)",
			"Understand why reused or dictionary passwords fail quickly",
			"Explain how Multi-Factor Authentication (MFA) adds a second lock"
		],
		prerequisites: ["None - essential digital safety foundation"],
		technicalDeepDive: "Information entropy H = L · log₂(N) bits estimates brute-force search space size 2ᴴ, where L is password length and N is the character alphabet size. Modern systems store salted cryptographic hashes (e.g., Argon2id) rather than plaintext passwords.",
		mascotDialogue: "Think of your password like the lock on your front door. Let’s test safe sample passphrases to see what actually makes a lock hard to guess!",
		whatYouWillLearn: {
			headline: "Long, unique passphrases paired with Multi-Factor Authentication are your strongest everyday defence.",
			analogy: "A short password like `P@ss1!` is like a 4-digit padlock - fast to try every combination. A 4-word passphrase like `mango-river-planet-kite` is like a vault with trillions of combinations, yet still easy for humans to remember.",
			whyItMatters: "Weak or reused passwords are one of the leading causes of compromised email, social media, and banking accounts.",
			keyTerms: [
				{
					term: "Entropy (Bits)",
					plainMeaning: "A mathematical measure of how unpredictable a password is to an automated guesser."
				},
				{
					term: "Passphrase",
					plainMeaning: "A long password built from 3–4 unrelated random words."
				},
				{
					term: "Multi-Factor Auth (MFA)",
					plainMeaning: "Requiring a second proof (like a one-time code) in addition to your password."
				},
				{
					term: "Password Reuse",
					plainMeaning: "Using the same password on multiple sites - if one leaks, all are at risk."
				}
			]
		},
		experimentGuide: {
			intro: "Test ONLY sample/fake passwords (never your real password) in the Password Entropy Analyser below:",
			steps: [
				"Try typing a short password like `lagos123` and inspect its entropy score and warnings.",
				"Now try a 4-word sample passphrase like `river-mango-orbit-chalk` and compare the estimated search space.",
				"Notice how adding length multiplies security far faster than changing `a` to `@`."
			]
		},
		quickCheck: [{
			id: "cyber1-q1",
			question: "Which sample password is generally stronger against automated guessing?",
			options: [
				"P@ss123!",
				"copper-baobab-lantern-74",
				"qwerty2026"
			],
			correctIndex: 1,
			explanation: "Long, unpredictable passphrases have far higher entropy than short passwords with predictable substitutions or keyboard patterns."
		}, {
			id: "cyber1-q2",
			question: "Why does Multi-Factor Authentication (MFA) significantly improve account safety?",
			options: [
				"Even if someone steals your password, they still lack your second verification factor.",
				"It lets you use \"1234\" as your password safely.",
				"It makes your internet connection faster."
			],
			correctIndex: 0,
			explanation: "MFA requires two independent proofs of identity, blocking most stolen-password attacks."
		}],
		reflectPrompt: "How would you explain to a younger sibling why reusing the same password across apps is risky?"
	},
	{
		id: "cyber-2-phishing",
		domainId: "cybersecurity",
		number: 2,
		shortTitle: "Phishing & Scams",
		title: "Spotting Phishing & Social Engineering",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Practise inspecting suspicious messages, fake sender domains, urgency traps, and deceptive links in a safe sandbox.",
		objectives: [
			"Inspect sender domains carefully for look-alike spoofing",
			"Recognise artificial urgency and fear tactics",
			"Know the safe verification steps before clicking any link"
		],
		prerequisites: ["None"],
		technicalDeepDive: "Phishing exploits human cognitive shortcuts (authority bias, scarcity/urgency, look-alike homoglyph or subdomain tricks such as `bank-verify.example-login.net` where the registrable domain is `example-login.net`).",
		mascotDialogue: "Attackers often try to trick people instead of hacking computers. Let’s put on our detective glasses and inspect mock messages safely!",
		whatYouWillLearn: {
			headline: "Phishing messages disguise themselves as trusted organisations to rush you into clicking or sharing secrets.",
			analogy: "A phishing message is like a stranger wearing a fake delivery badge who demands your house key \"in the next 2 minutes\". Slowing down and checking official channels stops the trick immediately.",
			whyItMatters: "Knowing how to verify domains and resist urgency protects students, families, and organisations from fraud.",
			keyTerms: [
				{
					term: "Phishing",
					plainMeaning: "A deceptive email, SMS, or DM designed to steal passwords, codes, or money."
				},
				{
					term: "Look-Alike Domain",
					plainMeaning: "A fake web address that mimics a real brand (e.g., `paypa1-support.net`)."
				},
				{
					term: "Urgency Trap",
					plainMeaning: "Threats like \"Act in 10 minutes or lose your account!\" meant to stop you from thinking."
				},
				{
					term: "Out-of-Band Check",
					plainMeaning: "Closing the message and visiting the official app or website directly yourself."
				}
			]
		},
		experimentGuide: {
			intro: "Play the interactive Phishing Detective simulation below:",
			steps: [
				"Inspect each mock message’s sender address, link destination, and tone.",
				"Decide whether the message is Legitimate or Phishing and read the detailed red-flag breakdown.",
				"Try all scenarios to aim for 100% detection accuracy."
			]
		},
		quickCheck: [{
			id: "cyber2-q1",
			question: "You receive an urgent SMS saying your bank account will close in 15 minutes unless you tap a link and enter your PIN. What should you do?",
			options: [
				"Tap the link quickly so your account stays open.",
				"Do not tap the link; open your official bank app or call the official number on the back of your card.",
				"Reply to the SMS with your PIN to verify."
			],
			correctIndex: 1,
			explanation: "Legitimate banks never ask for your PIN via SMS links. Always verify independently through official channels."
		}],
		reflectPrompt: "What are the top 2 clues you now check first whenever an unexpected message asks you to log in?"
	},
	{
		id: "cyber-3-encryption",
		domainId: "cybersecurity",
		number: 3,
		shortTitle: "Encryption Basics",
		title: "How Encryption Protects Information",
		difficulty: "beginner",
		estimatedMinutes: 8,
		summary: "Transform readable plaintext into scrambled ciphertext using an interactive cipher key - and understand why modern HTTPS uses strong math.",
		objectives: [
			"Distinguish plaintext, ciphertext, and encryption keys",
			"Encrypt and decrypt messages using an interactive shift cipher",
			"Explain why tiny keyspaces (like 25 Caesar shifts) are educational only and why modern encryption uses huge keys"
		],
		prerequisites: ["Passwords & Auth"],
		technicalDeepDive: "Symmetric encryption E_k(m) = c and decryption D_k(c) = m require a shared secret key k. While a Caesar cipher shifts letters mod 26 (easily broken by frequency analysis or trying all 25 keys), modern AES-256 uses a 2²⁵⁶ keyspace and TLS/HTTPS uses public-key exchange to agree on session keys safely.",
		mascotDialogue: "Whenever you send a message across Wi-Fi or the internet, encryption scrambles it so eavesdroppers only see gibberish - while your friend with the key reads it clearly!",
		whatYouWillLearn: {
			headline: "Encryption uses a mathematical rule and a secret key to turn readable messages into unreadable ciphertext.",
			analogy: "Encryption is like putting a postcard inside a locked metal box before mailing it. Anyone carrying the mail can see the box move, but only the person with the matching key can read the note inside.",
			whyItMatters: "Encryption secures HTTPS websites, private messages, mobile banking, and software updates across the global internet.",
			keyTerms: [
				{
					term: "Plaintext",
					plainMeaning: "The original, human-readable message before encryption."
				},
				{
					term: "Ciphertext",
					plainMeaning: "The scrambled, unreadable output produced by encryption."
				},
				{
					term: "Encryption Key",
					plainMeaning: "The secret value (like a shift number or 256-bit key) needed to lock and unlock the message."
				},
				{
					term: "HTTPS / TLS",
					plainMeaning: "The modern encrypted protocol that protects data travelling between your browser and a website."
				}
			]
		},
		experimentGuide: {
			intro: "Experiment with the interactive Caesar Cipher tool below:",
			steps: [
				"Type a short message like \"HELLO TECH\" and slide the Shift Key from 0 to 13.",
				"Watch each letter shift forward around the A–Z alphabet wheel.",
				"Switch to Decrypt mode with the same key to verify the original message is restored - then try the wrong key!"
			]
		},
		quickCheck: [{
			id: "cyber3-q1",
			question: "Why is a simple Caesar shift cipher NOT safe for real banking or private chats?",
			options: [
				"Because there are only 25 possible shift keys, so a computer can test every single one in a millisecond.",
				"Because Caesar ciphers cannot encrypt capital letters.",
				"Because encryption does not use keys."
			],
			correctIndex: 0,
			explanation: "Caesar ciphers are great for learning the idea of keys and ciphertext, but real security requires huge keyspaces like AES-256."
		}],
		reflectPrompt: "What happens when two people try to decrypt a message using different keys?"
	}
];
function getDomainLessons(domainId) {
	if (domainId === "programming") return PROGRAMMING_LESSONS;
	if (domainId === "data-science") return DATA_LESSONS;
	if (domainId === "cybersecurity") return CYBER_LESSONS;
	return [];
}
function getDomainLessonById(lessonId) {
	return PROGRAMMING_LESSONS.find((l) => l.id === lessonId) ?? DATA_LESSONS.find((l) => l.id === lessonId) ?? CYBER_LESSONS.find((l) => l.id === lessonId) ?? null;
}
function getNextDomainLesson(domainId, currentLessonId) {
	const list = getDomainLessons(domainId);
	const idx = list.findIndex((l) => l.id === currentLessonId);
	if (idx < 0 || idx >= list.length - 1) return null;
	return list[idx + 1] ?? null;
}
function getPreviousDomainLesson(domainId, currentLessonId) {
	const list = getDomainLessons(domainId);
	const idx = list.findIndex((l) => l.id === currentLessonId);
	if (idx <= 0) return null;
	return list[idx - 1] ?? null;
}
function getTotalCurriculumLessonCount() {
	return PROGRAMMING_LESSONS.length + GUIDED_MODULES.length + DATA_LESSONS.length + CYBER_LESSONS.length;
}
function getAllDomainLessonIds(domainId) {
	if (domainId === "ai-ml") return GUIDED_MODULES.map((m) => m.id);
	return getDomainLessons(domainId).map((l) => l.id);
}
export { PLAYGROUND_LABS as _, getDomainLessonById as a, getPreviousDomainLesson as c, getGuidedModuleById as d, getNextGuidedModule as f, PLANNED_DOMAINS as g, GUIDED_PROJECTS as h, getAllDomainLessonIds as i, getTotalCurriculumLessonCount as l, ACTIVE_DOMAINS as m, DATA_LESSONS as n, getDomainLessons as o, getPreviousGuidedModule as p, PROGRAMMING_LESSONS as r, getNextDomainLesson as s, CYBER_LESSONS as t, GUIDED_MODULES as u, getDomainById as v };

//# sourceMappingURL=curriculum.js.map