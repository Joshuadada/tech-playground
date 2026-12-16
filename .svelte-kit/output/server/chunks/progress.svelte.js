import { p as snapshot } from "./server.js";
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
		unlockReason: "Starter gear — available immediately",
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
// src/lib/utils/storage.ts
var SafeStorageService = class {
	memoryFallback = /* @__PURE__ */ new Map();
	/**
	* Verify if browser localStorage is actually accessible and working.
	*/
	isStorageAvailable() {
		if (typeof window === "undefined" || typeof window.localStorage === "undefined") return false;
		try {
			const probeKey = "__storage_test_probe__";
			window.localStorage.setItem(probeKey, "1");
			window.localStorage.removeItem(probeKey);
			return true;
		} catch {
			return false;
		}
	}
	/**
	* Read raw string from available storage or in-memory fallback.
	*/
	getRaw(key) {
		if (this.isStorageAvailable()) try {
			return window.localStorage.getItem(key);
		} catch (err) {
			console.warn(`[SafeStorage] Failed reading item "${key}" from localStorage:`, err);
		}
		return this.memoryFallback.get(key) ?? null;
	}
	/**
	* Write raw string to available storage or in-memory fallback.
	*/
	setRaw(key, value) {
		let success = false;
		if (this.isStorageAvailable()) try {
			window.localStorage.setItem(key, value);
			success = true;
		} catch (err) {
			console.warn(`[SafeStorage] Failed writing item "${key}" to localStorage:`, err);
		}
		this.memoryFallback.set(key, value);
		return success || this.memoryFallback.has(key);
	}
	/**
	* Retrieve a typed, versioned object from storage.
	*/
	get(options) {
		const raw = this.getRaw(options.key);
		if (raw === null) return options.fallback;
		try {
			const parsed = JSON.parse(raw);
			if (!parsed || typeof parsed !== "object") return options.fallback;
			const storedVersion = typeof parsed.version === "number" ? parsed.version : 0;
			if (storedVersion === options.version && "data" in parsed) return parsed.data;
			if (options.migrate && "data" in parsed) try {
				const migrated = options.migrate(parsed.data, storedVersion);
				this.set(options.key, migrated, options.version);
				return migrated;
			} catch (migErr) {
				console.warn(`[SafeStorage] Migration failed for key "${options.key}":`, migErr);
				return options.fallback;
			}
			return options.fallback;
		} catch (parseErr) {
			console.warn(`[SafeStorage] Invalid JSON for key "${options.key}":`, parseErr);
			return options.fallback;
		}
	}
	/**
	* Persist typed, versioned data to storage.
	*/
	set(key, data, version) {
		try {
			const payload = JSON.stringify({
				version,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				data
			});
			return this.setRaw(key, payload);
		} catch (err) {
			console.warn(`[SafeStorage] Failed to serialize data for key "${key}":`, err);
			return false;
		}
	}
	/**
	* Remove item from storage.
	*/
	remove(key) {
		if (this.isStorageAvailable()) try {
			window.localStorage.removeItem(key);
		} catch (err) {
			console.warn(`[SafeStorage] Failed to remove item "${key}":`, err);
		}
		this.memoryFallback.delete(key);
	}
	/**
	* Clear all items in memory fallback.
	*/
	clearMemoryFallback() {
		this.memoryFallback.clear();
	}
};
var safeStorage = new SafeStorageService();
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
	applyXpEvent(event) {
		const res = processLearningEvent(this.data.xpLedger, event);
		if (!res.wasDuplicate) {
			this.data.xpLedger = res.nextLedger;
			return true;
		}
		return false;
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
		})) changed = true;
		const mappedAchievement = MODULE_ACHIEVEMENT_MAP[moduleId];
		if (mappedAchievement && !this.data.earnedAchievementIds.includes(mappedAchievement)) {
			this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, mappedAchievement];
			this.applyXpEvent({
				type: "achievement_earned",
				targetId: mappedAchievement
			});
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
		})) changed = true;
		if (!this.data.earnedAchievementIds.includes("project-maker")) {
			this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, "project-maker"];
			this.applyXpEvent({
				type: "achievement_earned",
				targetId: "project-maker"
			});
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
		})) changed = true;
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
		})) changed = true;
		if (changed) {
			this.data.lastActiveDate = (/* @__PURE__ */ new Date()).toISOString();
			this.persist();
		}
	}
	markDomainVisited(domainId) {
		let changed = false;
		if (!this.data.visitedDomainIds.includes(domainId)) {
			this.data.visitedDomainIds = [...this.data.visitedDomainIds, domainId];
			changed = true;
		}
		if (this.applyXpEvent({
			type: "domain_explored",
			targetId: domainId
		})) changed = true;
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
export { COSMETIC_REWARDS as a, evaluateSkillTree as c, BOSS_CHALLENGES as i, safeStorage as n, DAILY_DISCOVERIES as o, ACHIEVEMENT_DEFINITIONS as r, computeLevelProgress as s, progressStore as t };

//# sourceMappingURL=progress.svelte.js.map