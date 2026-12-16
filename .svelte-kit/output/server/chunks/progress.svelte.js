import { p as snapshot } from "./server.js";
import { t as safeStorage } from "./storage.js";
// src/lib/features/experience/event-bus.ts
var ExperienceEventBus = class {
	listeners = /* @__PURE__ */ new Set();
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	emit(event) {
		for (const listener of this.listeners) try {
			listener(event);
		} catch (err) {
			console.warn("[ExperienceEventBus] Listener error:", err);
		}
	}
};
var experienceBus = new ExperienceEventBus();
// src/lib/features/gamification/gamification-engine.ts
var DEFAULT_LEARNER_AVATAR = {
	displayName: "Tech Explorer",
	hairStyle: "short",
	hairColor: "#1e293b",
	skinTone: "#8d5524",
	outfit: "navy-hoodie",
	accessory: "none",
	background: "navy-grid"
};
var XP_RULES = {
	lesson_completed: 100,
	project_completed: 150,
	daily_discovery_completed: 50,
	boss_challenge_completed: 200,
	achievement_earned: 50,
	domain_explored: 25
};
var LEVEL_DEFINITIONS = [
	{
		level: 1,
		title: "Tech Explorer",
		minXp: 0
	},
	{
		level: 2,
		title: "Code Apprentice",
		minXp: 200
	},
	{
		level: 3,
		title: "Pattern Seeker",
		minXp: 500
	},
	{
		level: 4,
		title: "System Builder",
		minXp: 900
	},
	{
		level: 5,
		title: "Innovation Architect",
		minXp: 1400
	},
	{
		level: 6,
		title: "Tech Master",
		minXp: 2e3
	}
];
function makeEventKey(event) {
	return `${event.type}:${event.targetId}`;
}
/**
* Strictly idempotent XP event processor: a given learning event key can only award XP once.
*/
function processLearningEvent(ledger, event) {
	const key = makeEventKey(event);
	if (ledger.awardedEventKeys.includes(key)) return {
		nextLedger: ledger,
		awardedXp: 0,
		wasDuplicate: true
	};
	const delta = XP_RULES[event.type] ?? 0;
	return {
		nextLedger: {
			totalXp: ledger.totalXp + delta,
			awardedEventKeys: [...ledger.awardedEventKeys, key]
		},
		awardedXp: delta,
		wasDuplicate: false
	};
}
function computeLevelProgress(totalXp) {
	const safeXp = Math.max(0, totalXp);
	let current = LEVEL_DEFINITIONS[0];
	let next = null;
	for (let i = 0; i < LEVEL_DEFINITIONS.length; i++) {
		const def = LEVEL_DEFINITIONS[i];
		if (safeXp >= def.minXp) {
			current = def;
			next = LEVEL_DEFINITIONS[i + 1] ?? null;
		}
	}
	if (!next) return {
		level: current.level,
		title: current.title,
		currentXp: safeXp,
		nextLevelXp: null,
		progressPercent: 100,
		xpToNext: 0
	};
	const span = next.minXp - current.minXp;
	const earnedInLevel = safeXp - current.minXp;
	return {
		level: current.level,
		title: current.title,
		currentXp: safeXp,
		nextLevelXp: next.minXp,
		progressPercent: Math.min(100, Math.round(earnedInLevel / span * 100)),
		xpToNext: Math.max(0, next.minXp - safeXp)
	};
}
var COSMETIC_REWARDS = [
	{
		id: "outfit-navy-hoodie",
		slot: "outfit",
		value: "navy-hoodie",
		label: "Explorer Navy Hoodie",
		unlockReason: "Starter gear - available immediately",
		isUnlocked: () => true
	},
	{
		id: "outfit-cyan-coder",
		slot: "outfit",
		value: "cyan-coder",
		label: "Byte’s Cyan Circuit Jacket",
		unlockReason: "Complete any 1 lesson (100+ XP)",
		isUnlocked: ({ completedLessons, totalXp }) => completedLessons >= 1 || totalXp >= 100
	},
	{
		id: "outfit-violet-ai",
		slot: "outfit",
		value: "violet-ai",
		label: "Aida’s Neural Violet Coat",
		unlockReason: "Reach Level 2 (200+ XP)",
		isUnlocked: ({ totalXp }) => totalXp >= 200
	},
	{
		id: "outfit-amber-defender",
		slot: "outfit",
		value: "amber-defender",
		label: "Shield’s Cyber Defence Gear",
		unlockReason: "Complete any Guided Project",
		isUnlocked: ({ completedProjects }) => completedProjects >= 1
	},
	{
		id: "acc-none",
		slot: "accessory",
		value: "none",
		label: "None",
		unlockReason: "Starter option",
		isUnlocked: () => true
	},
	{
		id: "acc-cyber-visor",
		slot: "accessory",
		value: "cyber-visor",
		label: "Holo Smart Glasses",
		unlockReason: "Starter Explorer Gear",
		isUnlocked: () => true
	},
	{
		id: "acc-neural-headphones",
		slot: "accessory",
		value: "neural-headphones",
		label: "Studio Tech Headphones",
		unlockReason: "Complete 2+ lessons",
		isUnlocked: ({ completedLessons }) => completedLessons >= 2
	},
	{
		id: "acc-star-pin",
		slot: "accessory",
		value: "star-pin",
		label: "Golden Innovator Pin",
		unlockReason: "Reach Level 3 (500+ XP)",
		isUnlocked: ({ totalXp }) => totalXp >= 500
	}
];
var SKILL_TREES = [
	{
		id: "skill-algorithms",
		domainId: "programming",
		title: "Algorithmic Thinking",
		whyItMatters: "Break real problems into ordered, testable instructions.",
		requiredLessonIds: ["prog-1-algorithms"],
		prerequisiteSkillIds: []
	},
	{
		id: "skill-variables",
		domainId: "programming",
		title: "Variables & Data Types",
		whyItMatters: "Store and transform numbers, text, and booleans in memory.",
		requiredLessonIds: ["prog-2-variables"],
		prerequisiteSkillIds: ["skill-algorithms"]
	},
	{
		id: "skill-control-flow",
		domainId: "programming",
		title: "Decisions & Loops",
		whyItMatters: "Branch program paths and automate repeated work safely.",
		requiredLessonIds: ["prog-3-conditions", "prog-4-loops"],
		prerequisiteSkillIds: ["skill-variables"]
	},
	{
		id: "skill-functions",
		domainId: "programming",
		title: "Functions & Real JS",
		whyItMatters: "Package reusable logic and read real JavaScript fluently.",
		requiredLessonIds: ["prog-5-functions", "prog-6-problem-solving"],
		prerequisiteSkillIds: ["skill-control-flow"]
	},
	{
		id: "skill-ai-foundations",
		domainId: "ai-ml",
		title: "AI & Dataset Splitting",
		whyItMatters: "Understand supervised learning and unbiased test evaluation.",
		requiredLessonIds: ["module-0-intro-ai", "module-2-data"],
		prerequisiteSkillIds: []
	},
	{
		id: "skill-neurons",
		domainId: "ai-ml",
		title: "Neurons & Hidden Layers",
		whyItMatters: "Combine weights, biases, and activations to bend boundaries.",
		requiredLessonIds: ["module-1-neurons", "module-4-layers"],
		prerequisiteSkillIds: ["skill-ai-foundations"]
	},
	{
		id: "skill-training",
		domainId: "ai-ml",
		title: "Gradient Descent & Pipelines",
		whyItMatters: "Train and evaluate complete neural network pipelines.",
		requiredLessonIds: ["module-3-training", "module-5-pipelines"],
		prerequisiteSkillIds: ["skill-neurons"]
	},
	{
		id: "skill-tables-charts",
		domainId: "data-science",
		title: "Tables, Stats & Charts",
		whyItMatters: "Clean records and reveal trends visually with zero-baseline bars.",
		requiredLessonIds: ["data-1-tables", "data-2-charts"],
		prerequisiteSkillIds: []
	},
	{
		id: "skill-sql",
		domainId: "data-science",
		title: "Relational SQL Queries",
		whyItMatters: "Extract exact answers using SELECT, WHERE, ORDER BY, and LIMIT.",
		requiredLessonIds: ["data-3-sql"],
		prerequisiteSkillIds: ["skill-tables-charts"]
	},
	{
		id: "skill-defence",
		domainId: "cybersecurity",
		title: "Passphrases & Phishing Defence",
		whyItMatters: "Protect accounts with high-entropy passphrases and domain checks.",
		requiredLessonIds: ["cyber-1-passwords", "cyber-2-phishing"],
		prerequisiteSkillIds: []
	},
	{
		id: "skill-encryption",
		domainId: "cybersecurity",
		title: "Encryption & Keys",
		whyItMatters: "Understand how keys scramble plaintext into protected ciphertext.",
		requiredLessonIds: ["cyber-3-encryption"],
		prerequisiteSkillIds: ["skill-defence"]
	}
];
function evaluateSkillTree(completedLessonIds, domainId) {
	const nodes = domainId ? SKILL_TREES.filter((s) => s.domainId === domainId) : SKILL_TREES;
	const masteredSet = /* @__PURE__ */ new Set();
	for (const node of SKILL_TREES) if (node.requiredLessonIds.every((id) => completedLessonIds.includes(id))) masteredSet.add(node.id);
	return nodes.map((node) => {
		if (masteredSet.has(node.id)) return {
			...node,
			status: "mastered"
		};
		const prereqsMet = node.prerequisiteSkillIds.every((pre) => masteredSet.has(pre));
		return {
			...node,
			status: prereqsMet ? "available" : "upcoming"
		};
	});
}
var DAILY_DISCOVERIES = [
	{
		id: "daily-loop-trace",
		domainId: "programming",
		title: "Byte’s 3-Minute Loop Mystery",
		estimatedMinutes: 3,
		prompt: "Suppose `total = 10`. A loop runs 3 times and adds `5` to `total` on each step. What value sits inside `total` when the loop finishes?",
		options: [
			"15",
			"25",
			"30"
		],
		correctIndex: 1,
		hint: "Start at 10, then count +5 three times: 15 → 20 → ?",
		explanation: "Spot on! 10 + 5 + 5 + 5 = 25. Loops accumulate changes cleanly on every pass.",
		xpReward: 50
	},
	{
		id: "daily-ai-split",
		domainId: "ai-ml",
		title: "Aida’s Fair Exam Puzzle",
		estimatedMinutes: 3,
		prompt: "An AI model scores 99% on its Training Set but only 52% on the untouched Test Set. What most likely happened?",
		options: [
			"The model memorised training examples instead of generalising (overfitting).",
			"The computer ran out of pixels.",
			"The Test Set is always impossible to solve."
		],
		correctIndex: 0,
		hint: "Think about memorising exam answers word-for-word without understanding the rules.",
		explanation: "Great reasoning! Memorising training data without learning the underlying pattern is called overfitting.",
		xpReward: 50
	},
	{
		id: "daily-sql-filter",
		domainId: "data-science",
		title: "Pixel’s Quick SQL Challenge",
		estimatedMinutes: 3,
		prompt: "Which SQL query finds ONLY the top 2 highest-scoring students from `study_logs`?",
		options: [
			"SELECT * FROM study_logs ORDER BY quiz_score DESC LIMIT 2",
			"SELECT * FROM study_logs ORDER BY quiz_score ASC LIMIT 2",
			"SELECT * FROM study_logs WHERE quiz_score = 2"
		],
		correctIndex: 0,
		hint: "DESC puts the largest numbers first; LIMIT 2 keeps the top two rows.",
		explanation: "Sharp eye! `ORDER BY ... DESC LIMIT 2` sorts highest-first and caps at 2 rows.",
		xpReward: 50
	},
	{
		id: "daily-cyber-domain",
		domainId: "cybersecurity",
		title: "Shield’s Link Inspector",
		estimatedMinutes: 3,
		prompt: "You see a link: `https://mybank-login.verify-account-now.net/reset`. Which actual website owns this link?",
		options: [
			"mybank-login.com",
			"verify-account-now.net",
			"reset.net"
		],
		correctIndex: 1,
		hint: "Read the domain immediately before the first single `/` slash.",
		explanation: "Exact catch! Attackers put trusted brand names in subdomains before the real domain (`verify-account-now.net`).",
		xpReward: 50
	}
];
var BOSS_CHALLENGES = [{
	id: "boss-programming-stage1",
	domainId: "programming",
	title: "Stage Boss: The Broken Savings Bot",
	narrative: "Byte’s automated savings robot is stuck! It checks `if (saved > goal)` instead of `>=`, and resets `saved = 0` INSIDE the weekly loop.",
	objective: "Identify the two bugs stopping the savings bot from ever reaching its ₦6000 target.",
	question: "If `saved = 0` is placed INSIDE the `for` loop body that runs 4 times adding ₦1500, what happens at the end?",
	options: [
		"It resets to 0 every week, so `saved` ends at ₦1500 instead of accumulating ₦6000.",
		"It multiplies savings by 4 automatically to reach ₦24000.",
		"JavaScript ignores `saved = 0` inside loops."
	],
	correctIndex: 0,
	hint: "Trace Week 1, then Week 2: what does the very first line inside the loop do to `saved`?",
	successFeedback: "Boss defeated! Initializing an accumulator (`saved = 0`) MUST happen BEFORE the loop starts, and `>=` ensures exact goal hits count.",
	retryFeedback: "That attempt revealed something useful! Trace what happens at the start of Week 2 if `saved = 0` runs again inside the loop.",
	xpReward: 200
}, {
	id: "boss-ai-stage1",
	domainId: "ai-ml",
	title: "Stage Boss: The Stuck XOR Classifier",
	narrative: "Aida’s training run on the diagonal XOR dataset is frozen at 50% accuracy even after 200 epochs!",
	objective: "Diagnose why the neural network cannot separate opposite diagonal XOR corners.",
	question: "Which architecture change unlocks a curved decision boundary capable of solving XOR?",
	options: [
		"Add a Hidden Layer (e.g., 4 neurons) with a non-linear activation like ReLU or Sigmoid.",
		"Remove all hidden layers and set Learning Rate to 0.0001.",
		"Keep every layer Linear so the boundary stays perfectly straight."
	],
	correctIndex: 0,
	hint: "Can one straight ruler line ever separate opposite diagonal corners of a square?",
	successFeedback: "Boss defeated! Combining a Hidden Layer with a non-linear activation lets the network bend its decision boundary cleanly around XOR.",
	retryFeedback: "Not quite! Remember from Lesson 4: stacking linear layers still collapses into one straight line. What introduces bends?",
	xpReward: 200
}];
// src/lib/types/progress.ts
var ACHIEVEMENT_DEFINITIONS = [
	{
		id: "logic-architect",
		domainId: "programming",
		title: "Logic Architect",
		description: "Mastered algorithms, variables, and step-by-step instruction execution in Programming Foundations.",
		unlockHint: "Complete Programming Lesson 1 or 2 (Algorithms & Variables)",
		semanticColor: "teal"
	},
	{
		id: "loop-master",
		domainId: "programming",
		title: "Flow & Loop Explorer",
		description: "Used conditionals, loops, and functions to control how programs make decisions and repeat work.",
		unlockHint: "Complete Programming Lesson 4 (Loops) or Lesson 5 (Functions)",
		semanticColor: "teal"
	},
	{
		id: "code-builder",
		domainId: "programming",
		title: "Program Runner",
		description: "Built and stepped through a live program in the Interactive Programming Playground.",
		unlockHint: "Run a program in the Programming Playground",
		semanticColor: "green"
	},
	{
		id: "data-explorer",
		domainId: "ai-ml",
		title: "AI Explorer",
		description: "Learned what AI and machine learning are and how computers learn from examples.",
		unlockHint: "Complete AI Lesson 1: Intro to AI & Machine Learning",
		semanticColor: "blue"
	},
	{
		id: "pattern-finder",
		domainId: "ai-ml",
		title: "Pattern Finder",
		description: "Explored classification datasets, features, labels, and train/validation/test splits.",
		unlockHint: "Complete AI Lesson 2: Data, Patterns & Splitting",
		semanticColor: "blue"
	},
	{
		id: "network-explorer",
		domainId: "ai-ml",
		title: "Neural Network Explorer",
		description: "Stepped through how artificial neurons combine inputs, weights, bias, and activations.",
		unlockHint: "Complete AI Lesson 3: How Artificial Neurons Think",
		semanticColor: "purple"
	},
	{
		id: "ai-trainer",
		domainId: "ai-ml",
		title: "AI Trainer",
		description: "Trained a real neural network using backpropagation and gradient descent.",
		unlockHint: "Complete AI Lesson 5 (How Networks Learn) or run a training pipeline",
		semanticColor: "orange"
	},
	{
		id: "model-builder",
		domainId: "ai-ml",
		title: "Model Builder",
		description: "Constructed and executed a complete visual AI pipeline using Blockly blocks.",
		unlockHint: "Run a valid pipeline in the Visual AI Builder",
		semanticColor: "indigo"
	},
	{
		id: "prediction-detective",
		domainId: "ai-ml",
		title: "Prediction Detective",
		description: "Inspected real model predictions, errors, and decision boundaries on unseen test data.",
		unlockHint: "Inspect predictions in the Visual Builder or complete AI Lesson 6",
		semanticColor: "green"
	},
	{
		id: "data-detective",
		domainId: "data-science",
		title: "Data Detective",
		description: "Explored structured tables, summary statistics, and interactive data visualisations.",
		unlockHint: "Complete a Data Foundations lesson or explore charts in the Data Playground",
		semanticColor: "blue"
	},
	{
		id: "sql-navigator",
		domainId: "data-science",
		title: "Query Navigator",
		description: "Filtered, sorted, and queried records using interactive SQL in the Data Playground.",
		unlockHint: "Execute a SQL query in the Data Playground",
		semanticColor: "indigo"
	},
	{
		id: "cyber-guardian",
		domainId: "cybersecurity",
		title: "Digital Safety Guardian",
		description: "Practised defensive cybersecurity skills: password entropy, phishing detection, and encryption.",
		unlockHint: "Complete a Cybersecurity lesson or exercise in the Cybersecurity Lab",
		semanticColor: "amber"
	},
	{
		id: "project-maker",
		domainId: "ecosystem",
		title: "Hands-On Builder",
		description: "Completed a guided practical project and applied concepts beyond the lesson.",
		unlockHint: "Mark any guided project as completed in the Projects hub",
		semanticColor: "green"
	}
];
var INITIAL_USER_PROGRESS = {
	version: 4,
	userId: "local-learner",
	streakDays: 0,
	completedModuleIds: [],
	completedChallengeIds: [],
	completedProjectIds: [],
	completedDailyIds: [],
	completedBossIds: [],
	visitedDomainIds: [],
	earnedAchievementIds: [],
	xpLedger: {
		totalXp: 0,
		awardedEventKeys: []
	},
	avatar: { ...DEFAULT_LEARNER_AVATAR },
	hasCompletedOnboarding: false,
	inProgressModuleId: null,
	lastActiveDate: (/* @__PURE__ */ new Date()).toISOString(),
	preferences: {
		soundEffectsEnabled: false,
		reducedMotion: false,
		theme: "light"
	}
};
var ACTIVE_DOMAIN_GUIDES = [
	{
		id: "guide-byte",
		codename: "BYTE",
		fullName: "Kofi \"Byte\" Mensah",
		domainId: "programming",
		worldName: "Programming Workshop",
		role: "Programming & Software Guide",
		archetype: "Analytical Problem-Solver",
		personality: "Playful, methodical, and loves breaking scary-looking code into clean visual steps.",
		accentHex: "#0ea5e9",
		accentBgClass: "bg-sky-500/15",
		accentTextClass: "text-sky-700",
		accentBorderClass: "border-sky-300",
		portraitPath: "/images/characters/character-byte-portrait.jpg",
		status: "active",
		welcomeLine: "Welcome to the Programming Workshop! Every giant app starts as a few clear instructions - let’s trace them together.",
		trackIntroDialogue: [
			"Hey! I'm Kofi, but everyone here calls me BYTE - your guide to the Programming Workshop.",
			"Programming is all about turning ideas into clear, step-by-step instructions that a computer can follow at lightning speed.",
			"In this track, you'll trace live variables, test if-else decisions, master loops and functions, and build real working JavaScript programs - no prior coding experience needed!"
		],
		hintLine: "Trace one variable at a time! Watch what changes in memory on each single line.",
		celebrationLine: "Clean logic! Your algorithm executed without a single bug - ready for the next mission?"
	},
	{
		id: "guide-aida",
		codename: "AIDA",
		fullName: "Zainab \"Aida\" Bello",
		domainId: "ai-ml",
		worldName: "AI Experimentation Lab",
		role: "AI & Machine Learning Guide",
		archetype: "Curious Inventor",
		personality: "Imaginative and deeply scientific - demystifies neural networks by letting learners test real weights and boundaries.",
		accentHex: "#7c3aed",
		accentBgClass: "bg-purple-500/15",
		accentTextClass: "text-purple-700",
		accentBorderClass: "border-purple-300",
		portraitPath: "/images/characters/character-aida-portrait.jpg",
		status: "active",
		welcomeLine: "Step into the AI Lab! Here we don’t treat AI like magic - we open the hood and watch real neurons learn.",
		trackIntroDialogue: [
			"Welcome to the AI Experimentation Lab! I'm Zainab, also known as AIDA - your AI and Machine Learning guide.",
			"This track demystifies artificial intelligence: instead of treating AI like magic, we open the hood to see how data, weights, and neural networks actually learn patterns.",
			"You'll explore real datasets, inspect artificial neurons, watch gradient descent train models live, and build your own visual AI pipelines!"
		],
		hintLine: "If a straight boundary gets stuck, try adding a hidden layer with a non-linear activation like ReLU.",
		celebrationLine: "Brilliant experiment! Your network bent the decision boundary right around the pattern."
	},
	{
		id: "guide-pixel",
		codename: "PIXEL",
		fullName: "Amara \"Pixel\" Okafor",
		domainId: "data-science",
		worldName: "Data Discovery Observatory",
		role: "Data Science & SQL Guide",
		archetype: "Visual Pattern Detective",
		personality: "Sharp-eyed and energetic - spots hidden stories in tables, bar charts, and SQL queries.",
		accentHex: "#0d9488",
		accentBgClass: "bg-teal-500/15",
		accentTextClass: "text-teal-700",
		accentBorderClass: "border-teal-300",
		portraitPath: "/images/characters/character-pixel-portrait.jpg",
		status: "active",
		welcomeLine: "Welcome to the Data Observatory! Every row holds a clue - let’s chart the numbers and query the truth with SQL.",
		trackIntroDialogue: [
			"Hi explorer! I'm Amara, better known as PIXEL - your guide here in the Data Discovery Observatory.",
			"Data Science is about turning raw rows and numbers into clear visual stories and evidence-backed answers.",
			"In this track, you'll explore interactive tables, build live charts, spot hidden trends, and write real SQL queries right in your browser!"
		],
		hintLine: "Check your WHERE clause and column spelling - SQL reads exactly what you write!",
		celebrationLine: "Sharp discovery! You turned raw table rows into a clear, evidence-backed insight."
	},
	{
		id: "guide-shield",
		codename: "SHIELD",
		fullName: "Tobi \"Shield\" Adeyemi",
		domainId: "cybersecurity",
		worldName: "Cyber Defence Command",
		role: "Cybersecurity & Digital Safety Guide",
		archetype: "Strategic Defender",
		personality: "Calm, protective, and observant - teaches practical digital defence without fear or hype.",
		accentHex: "#f59e0b",
		accentBgClass: "bg-amber-500/15",
		accentTextClass: "text-amber-800",
		accentBorderClass: "border-amber-300",
		portraitPath: "/images/characters/character-shield-portrait.jpg",
		status: "active",
		welcomeLine: "Welcome to Cyber Defence Command. Slowing down to inspect domains, passphrases, and keys is a superpower.",
		trackIntroDialogue: [
			"Welcome to Cyber Defence Command. I'm Tobi, codename SHIELD - your Cybersecurity and Digital Safety guide.",
			"Cybersecurity is all about understanding how online threats work so you can protect accounts, devices, and communities safely and responsibly.",
			"In this track, you'll test password strength, catch phishing traps, experiment with encryption ciphers, and run a practical digital safety audit."
		],
		hintLine: "Always check the real domain name before the first slash - and watch for artificial panic!",
		celebrationLine: "Solid defence! You spotted the trap and protected the system like a pro."
	},
	{
		id: "guide-nova",
		codename: "NOVA",
		fullName: "Lina \"Nova\" Diallo",
		domainId: "web-dev",
		worldName: "Web Creation Studio",
		role: "Web Development Guide",
		archetype: "Creative Designer",
		personality: "Planned guide for semantic HTML, responsive CSS Grid/Flexbox, and interactive web apps.",
		accentHex: "#f97316",
		accentBgClass: "bg-slate-100",
		accentTextClass: "text-slate-600",
		accentBorderClass: "border-slate-200",
		portraitPath: null,
		status: "coming-soon",
		welcomeLine: "Web Creation Studio is coming in a future release.",
		trackIntroDialogue: ["Hi, I'm Lina, codename NOVA! Web Creation Studio is coming soon so you can design and code live websites."],
		hintLine: "",
		celebrationLine: ""
	},
	{
		id: "guide-spark",
		codename: "SPARK",
		fullName: "Chinedu \"Spark\" Eze",
		domainId: "robotics-iot",
		worldName: "Robotics & Hardware Bay",
		role: "Robotics & Electronics Guide",
		archetype: "Hands-On Maker",
		personality: "Planned guide for sensors, circuits, and physical computing loops.",
		accentHex: "#ea580c",
		accentBgClass: "bg-slate-100",
		accentTextClass: "text-slate-600",
		accentBorderClass: "border-slate-200",
		portraitPath: null,
		status: "coming-soon",
		welcomeLine: "Robotics & Hardware Bay is coming in a future release.",
		trackIntroDialogue: ["Hey maker! I'm Chinedu, codename SPARK. Robotics & Hardware Bay is coming soon for circuits, sensors, and control loops."],
		hintLine: "",
		celebrationLine: ""
	}
].filter((g) => g.status === "active");
function getGuideByDomain(domainId) {
	return ACTIVE_DOMAIN_GUIDES.find((g) => g.domainId === domainId) ?? ACTIVE_DOMAIN_GUIDES[0];
}
// src/lib/stores/progress.svelte.ts
var STORAGE_KEY = "ai_playground_user_progress_v1";
var SCHEMA_VERSION = 4;
var MODULE_ACHIEVEMENT_MAP = {
	"prog-1-algorithms": "logic-architect",
	"prog-2-variables": "logic-architect",
	"prog-4-loops": "loop-master",
	"prog-5-functions": "loop-master",
	"module-0-intro-ai": "data-explorer",
	"module-2-data": "pattern-finder",
	"module-1-neurons": "network-explorer",
	"module-3-training": "ai-trainer",
	"module-5-pipelines": "prediction-detective",
	"data-1-tables": "data-detective",
	"data-2-charts": "data-detective",
	"data-3-sql": "sql-navigator",
	"cyber-1-passwords": "cyber-guardian",
	"cyber-2-phishing": "cyber-guardian",
	"cyber-3-encryption": "cyber-guardian"
};
var ProgressStore = class {
	data = this.loadInitial();
	showDemoActivities = true;
	resetCounter = 0;
	isOnboardingOpen = false;
	loadInitial() {
		if (typeof window === "undefined") return {
			...INITIAL_USER_PROGRESS,
			xpLedger: {
				totalXp: 0,
				awardedEventKeys: []
			},
			avatar: { ...DEFAULT_LEARNER_AVATAR }
		};
		return safeStorage.get({
			key: STORAGE_KEY,
			version: SCHEMA_VERSION,
			fallback: {
				...INITIAL_USER_PROGRESS,
				xpLedger: {
					totalXp: 0,
					awardedEventKeys: []
				},
				avatar: { ...DEFAULT_LEARNER_AVATAR }
			},
			migrate: (oldData, oldVersion) => {
				if (oldVersion < 1 || !oldData || typeof oldData !== "object") return {
					...INITIAL_USER_PROGRESS,
					xpLedger: {
						totalXp: 0,
						awardedEventKeys: []
					},
					avatar: { ...DEFAULT_LEARNER_AVATAR }
				};
				const partial = oldData;
				const completedModuleIds = Array.isArray(partial.completedModuleIds) ? partial.completedModuleIds : [];
				const completedProjectIds = Array.isArray(partial.completedProjectIds) ? partial.completedProjectIds : [];
				const earnedAchievementIds = Array.isArray(partial.earnedAchievementIds) ? partial.earnedAchievementIds : [];
				let xpLedger = partial.xpLedger ?? {
					totalXp: 0,
					awardedEventKeys: []
				};
				if (!partial.xpLedger) {
					for (const id of completedModuleIds) xpLedger = processLearningEvent(xpLedger, {
						type: "lesson_completed",
						targetId: id
					}).nextLedger;
					for (const id of completedProjectIds) xpLedger = processLearningEvent(xpLedger, {
						type: "project_completed",
						targetId: id
					}).nextLedger;
					for (const id of earnedAchievementIds) xpLedger = processLearningEvent(xpLedger, {
						type: "achievement_earned",
						targetId: id
					}).nextLedger;
				}
				return {
					...INITIAL_USER_PROGRESS,
					...partial,
					completedModuleIds,
					completedProjectIds,
					completedDailyIds: Array.isArray(partial.completedDailyIds) ? partial.completedDailyIds : [],
					completedBossIds: Array.isArray(partial.completedBossIds) ? partial.completedBossIds : [],
					visitedDomainIds: Array.isArray(partial.visitedDomainIds) ? partial.visitedDomainIds : [],
					earnedAchievementIds,
					xpLedger,
					avatar: {
						...DEFAULT_LEARNER_AVATAR,
						...partial.avatar ?? {}
					},
					hasCompletedOnboarding: Boolean(partial.hasCompletedOnboarding),
					version: SCHEMA_VERSION
				};
			}
		});
	}
	hydrate() {
		if (typeof window === "undefined") return;
		this.data = this.loadInitial();
	}
	persist() {
		safeStorage.set(STORAGE_KEY, snapshot(this.data), SCHEMA_VERSION);
	}
	applyXpEvent(event, reason) {
		const prevLevel = computeLevelProgress(this.data.xpLedger.totalXp).level;
		const res = processLearningEvent(this.data.xpLedger, event);
		if (!res.wasDuplicate) {
			this.data.xpLedger = res.nextLedger;
			if (typeof window !== "undefined" && reason && res.awardedXp > 0) {
				const nextLevelInfo = computeLevelProgress(res.nextLedger.totalXp);
				experienceBus.emit({
					type: "xp_earned",
					amount: res.awardedXp,
					reason,
					newTotalXp: res.nextLedger.totalXp,
					leveledUp: nextLevelInfo.level > prevLevel,
					newLevel: nextLevelInfo.level,
					levelTitle: nextLevelInfo.title,
					dedupeKey: `${event.type}:${event.targetId}`
				});
			}
			return true;
		}
		return false;
	}
	emitAchievementUnlocked(achievementId) {
		if (typeof window === "undefined") return;
		const def = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === achievementId);
		if (!def) return;
		experienceBus.emit({
			type: "achievement_unlocked",
			achievementId,
			title: def.title,
			description: def.description,
			xpBonus: XP_RULES.achievement_earned
		});
	}
	completeModule(moduleId) {
		let changed = false;
		if (!this.data.completedModuleIds.includes(moduleId)) {
			this.data.completedModuleIds = [...this.data.completedModuleIds, moduleId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "lesson_completed",
			targetId: moduleId
		}, "Mission completed!")) changed = true;
		const mappedAchievement = MODULE_ACHIEVEMENT_MAP[moduleId];
		if (mappedAchievement && !this.data.earnedAchievementIds.includes(mappedAchievement)) {
			this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, mappedAchievement];
			this.applyXpEvent({
				type: "achievement_earned",
				targetId: mappedAchievement
			});
			this.emitAchievementUnlocked(mappedAchievement);
			changed = true;
		}
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	completeProject(projectId) {
		let changed = false;
		if (!this.data.completedProjectIds.includes(projectId)) {
			this.data.completedProjectIds = [...this.data.completedProjectIds, projectId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "project_completed",
			targetId: projectId
		}, "Guided project completed!")) changed = true;
		if (!this.data.earnedAchievementIds.includes("project-maker")) {
			this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, "project-maker"];
			this.applyXpEvent({
				type: "achievement_earned",
				targetId: "project-maker"
			});
			this.emitAchievementUnlocked("project-maker");
			changed = true;
		}
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	completeDailyDiscovery(dailyId) {
		let changed = false;
		if (!this.data.completedDailyIds.includes(dailyId)) {
			this.data.completedDailyIds = [...this.data.completedDailyIds, dailyId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "daily_discovery_completed",
			targetId: dailyId
		}, "Daily discovery solved!")) changed = true;
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	completeBossChallenge(bossId) {
		let changed = false;
		if (!this.data.completedBossIds.includes(bossId)) {
			this.data.completedBossIds = [...this.data.completedBossIds, bossId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "boss_challenge_completed",
			targetId: bossId
		}, "Boss challenge conquered!")) changed = true;
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	markDomainVisited(domainId) {
		let changed = false;
		const isFirstVisit = !this.data.visitedDomainIds.includes(domainId);
		if (isFirstVisit) {
			this.data.visitedDomainIds = [...this.data.visitedDomainIds, domainId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "domain_explored",
			targetId: domainId
		})) changed = true;
		if (isFirstVisit && typeof window !== "undefined") {
			const guide = getGuideByDomain(domainId);
			experienceBus.emit({
				type: "domain_visited",
				domainId,
				worldName: guide.worldName
			});
		}
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	updateAvatar(partial) {
		this.data.avatar = {
			...this.data.avatar,
			...partial
		};
		this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
		this.persist();
	}
	setInProgressModule(moduleId) {
		if (this.data.inProgressModuleId !== moduleId) {
			this.data.inProgressModuleId = moduleId;
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	earnAchievement(achievementId) {
		if (!this.data.earnedAchievementIds.includes(achievementId)) {
			this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, achievementId];
			this.applyXpEvent({
				type: "achievement_earned",
				targetId: achievementId
			});
			this.emitAchievementUnlocked(achievementId);
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	openOnboarding() {
		this.isOnboardingOpen = true;
	}
	completeOnboarding() {
		this.isOnboardingOpen = false;
		if (!this.data.hasCompletedOnboarding) {
			this.data.hasCompletedOnboarding = true;
			this.persist();
		}
	}
	resetProgress() {
		this.data = {
			...INITIAL_USER_PROGRESS,
			xpLedger: {
				totalXp: 0,
				awardedEventKeys: []
			},
			avatar: { ...DEFAULT_LEARNER_AVATAR },
			lastActiveDate: (/* @__PURE__ */ new Date()).toISOString()
		};
		this.resetCounter += 1;
		this.persist();
	}
	toggleDemoActivities() {
		this.showDemoActivities = !this.showDemoActivities;
	}
};
var progressStore = new ProgressStore();
export { BOSS_CHALLENGES as a, computeLevelProgress as c, ACHIEVEMENT_DEFINITIONS as i, evaluateSkillTree as l, ACTIVE_DOMAIN_GUIDES as n, COSMETIC_REWARDS as o, getGuideByDomain as r, DAILY_DISCOVERIES as s, progressStore as t, experienceBus as u };

//# sourceMappingURL=progress.svelte.js.map