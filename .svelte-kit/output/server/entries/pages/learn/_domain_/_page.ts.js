import { error } from "@sveltejs/kit";
import { o as getLessonUrl, r as getDomainMetaBySlug } from "../../../../chunks/routing.js";
import { o as getDomainLessons, u as GUIDED_MODULES, v as getDomainById } from "../../../../chunks/curriculum.js";
// src/lib/domains/track-intros.ts
var TRACK_INTRO_CONTENT = {
	programming: {
		domainId: "programming",
		heroBadge: "Track 01 • Energetic Blue & Cyan",
		heroGradient: "from-slate-950 via-sky-950 to-cyan-900",
		accentBorder: "border-sky-200",
		accentPill: "bg-sky-100 text-sky-900",
		heroStatement: "Turn your ideas into step-by-step instructions computers can bring to life.",
		simpleExplanation: "Programming is how humans tell computers what to do - from moving a game character to calculating savings goals and automating everyday tasks.",
		whatIsField: {
			headline: "Giving clear, logical instructions to a super-fast machine.",
			visualAnalogy: "Think of programming like directing a super-literal robot chef: you store ingredients in labelled boxes (variables), check conditions (if/else), repeat steps automatically (loops), and save your favourite recipes (functions).",
			plainSummary: "You do not start by memorising scary punctuation. First you trace how logic flows step by step, then you see the exact real JavaScript code behind every step."
		},
		whyLearnIt: [
			{
				title: "Apps & Websites",
				detail: "Power interactive tools used by millions every day."
			},
			{
				title: "Games & Simulations",
				detail: "Control characters, scores, physics, and challenges."
			},
			{
				title: "Smart Automation",
				detail: "Let loops handle repetitive calculations in milliseconds."
			},
			{
				title: "Problem Solving",
				detail: "Break intimidating challenges into clear, testable steps."
			}
		],
		priorExperience: {
			suitability: "100% Beginner-Friendly (Ages 13+ & Older Beginners)",
			prerequisites: "No prior coding experience required.",
			reassurance: "Every concept starts visually before introducing real JavaScript syntax side by side."
		},
		howYouLearn: [
			{
				title: "Visual Stories",
				detail: "Pip introduces every idea with everyday analogies and SVG diagrams."
			},
			{
				title: "Step-by-Step Tracer",
				detail: "Watch memory boxes and console output update line by line."
			},
			{
				title: "Instant Quick Checks",
				detail: "Get specific, encouraging explanations - never harsh grading."
			},
			{
				title: "Real Mini-Projects",
				detail: "Build a Savings Goal Tracker and Exam Grade Evaluator."
			}
		]
	},
	"ai-ml": {
		domainId: "ai-ml",
		heroBadge: "Track 02 • Violet & Indigo",
		heroGradient: "from-indigo-950 via-purple-950 to-violet-900",
		accentBorder: "border-purple-200",
		accentPill: "bg-purple-100 text-purple-900",
		heroStatement: "Peek inside real neural networks and watch machines learn patterns from data.",
		simpleExplanation: "Artificial Intelligence and Machine Learning teach computers to spot patterns from examples rather than following hand-written rules.",
		whatIsField: {
			headline: "Teaching computers by showing examples and adjusting weights from mistakes.",
			visualAnalogy: "Instead of writing 50 strict rules to sort shapes, you show a neural network labelled dots, measure how wrong its guesses are (loss), and nudge its internal dials (weights) downhill until it draws the right boundary.",
			plainSummary: "Every model in this track runs real forward propagation, backpropagation, and gradient descent right inside your browser - no mock animations."
		},
		whyLearnIt: [
			{
				title: "Smart Recommendations",
				detail: "How music, video, and learning platforms spot preferences."
			},
			{
				title: "Pattern & Image Recognition",
				detail: "Detecting medical scans, handwriting, and road signs."
			},
			{
				title: "Voice & Language Tools",
				detail: "Understanding speech, translation, and modern AI assistants."
			},
			{
				title: "Critical AI Literacy",
				detail: "Know what AI can genuinely do - and where it makes mistakes."
			}
		],
		priorExperience: {
			suitability: "Accessible Visual Entry Point - No Coding Needed!",
			prerequisites: "Programming is NOT required to start AI Foundations.",
			reassurance: "You will inspect neurons with sliders, train live models, and assemble Blockly ML pipelines visually."
		},
		howYouLearn: [
			{
				title: "Visual Infographics",
				detail: "Clear diagrams for datasets, neurons, hidden layers, and training."
			},
			{
				title: "Live Neural Labs",
				detail: "Drag weights, run gradient descent, and watch decision boundaries bend."
			},
			{
				title: "Blockly AI Builder",
				detail: "Snap real ML pipelines together with instant validation."
			},
			{
				title: "Scientific Projects",
				detail: "Solve the classic non-linear XOR puzzle and compare learning rates."
			}
		]
	},
	"data-science": {
		domainId: "data-science",
		heroBadge: "Track 03 • Teal & Emerald",
		heroGradient: "from-emerald-950 via-teal-950 to-cyan-950",
		accentBorder: "border-teal-200",
		accentPill: "bg-teal-100 text-teal-900",
		heroStatement: "Turn raw tables into visual discoveries and ask databases questions with SQL.",
		simpleExplanation: "Data Science helps you organise messy records, spot trends with charts, calculate statistics, and query databases to answer real-world questions.",
		whatIsField: {
			headline: "Finding clear, honest answers hidden inside rows and columns.",
			visualAnalogy: "A raw spreadsheet is like a pile of receipts. Data Science sorts the pile into clean tables, stacks coins into bar charts so outliers jump out, and uses SQL to ask exact questions in one sentence.",
			plainSummary: "Explore relatable African Cities and Student Study datasets using interactive sortable tables, live SVG bar charts, and a safe browser SQL runner."
		},
		whyLearnIt: [
			{
				title: "Climate & Urban Planning",
				detail: "Track rainfall, solar energy, and city growth."
			},
			{
				title: "Sports & Performance",
				detail: "Compare player statistics and uncover winning patterns."
			},
			{
				title: "Business & Product Decisions",
				detail: "Measure what users actually need instead of guessing."
			},
			{
				title: "Foundation for AI",
				detail: "Every great machine learning model starts with clean data."
			}
		],
		priorExperience: {
			suitability: "Beginner-Friendly - Basic Comfort with Numbers & Tables",
			prerequisites: "No prior database or coding experience needed.",
			reassurance: "Starter SQL query chips let you run working queries in one click before editing them yourself."
		},
		howYouLearn: [
			{
				title: "Interactive Tables",
				detail: "Sort, filter, and watch Mean, Min, and Max recalculate live."
			},
			{
				title: "Dynamic Charts",
				detail: "Switch numeric metrics and see zero-baseline bars compare values."
			},
			{
				title: "Safe SQL Sandbox",
				detail: "Execute real SELECT, WHERE, ORDER BY, and LIMIT queries."
			},
			{
				title: "Data Explorer Project",
				detail: "Investigate real questions across regional city metrics."
			}
		]
	},
	cybersecurity: {
		domainId: "cybersecurity",
		heroBadge: "Track 04 • Deep Navy & Electric Amber",
		heroGradient: "from-slate-950 via-slate-900 to-amber-950",
		accentBorder: "border-amber-200",
		accentPill: "bg-amber-100 text-amber-950",
		heroStatement: "Defend accounts, unmask phishing traps, and see how encryption locks secrets.",
		simpleExplanation: "Cybersecurity teaches you how digital attacks trick people and systems - and how to protect yourself, your family, and the apps you build.",
		whatIsField: {
			headline: "Protecting people, accounts, and messages across the connected world.",
			visualAnalogy: "Cybersecurity is digital self-defence: strong passphrases are tough locks, phishing awareness spots strangers in fake uniforms, and encryption puts postcards inside locked metal boxes.",
			plainSummary: "Every exercise is 100% defensive and safe in your browser - using sample passwords, mock messages, and educational ciphers."
		},
		whyLearnIt: [
			{
				title: "Protecting Accounts",
				detail: "Prevent stolen email, social media, and school logins."
			},
			{
				title: "Stopping Scams & Phishing",
				detail: "Spot fake bank SMS links and urgent social engineering."
			},
			{
				title: "Securing Websites & Apps",
				detail: "Understand how HTTPS encryption protects private traffic."
			},
			{
				title: "High-Impact Tech Career",
				detail: "Security engineers defend hospitals, banks, and schools."
			}
		],
		priorExperience: {
			suitability: "Essential for Everyone - Zero Technical Prerequisites",
			prerequisites: "No coding or networking background required.",
			reassurance: "All labs run safely on mock inputs - never enter real passwords or personal details."
		},
		howYouLearn: [
			{
				title: "Entropy Analyser",
				detail: "See mathematically why 4-word passphrases crush short passwords."
			},
			{
				title: "Phishing Detective",
				detail: "Inspect mock SMS and email clues in a safe inbox."
			},
			{
				title: "Caesar Cipher Lab",
				detail: "Encrypt and decrypt messages with an interactive shift key."
			},
			{
				title: "Digital Safety Audit",
				detail: "Complete a practical 3-step personal defence checklist."
			}
		]
	}
};
function getTrackIntroContent(domainId) {
	return TRACK_INTRO_CONTENT[domainId];
}
// src/routes/learn/[domain]/+page.ts
var load = ({ params }) => {
	const meta = getDomainMetaBySlug(params.domain);
	if (!meta) error(404, `Learning domain "${params.domain}" was not found.`);
	return {
		meta,
		domain: getDomainById(meta.domainId),
		intro: getTrackIntroContent(meta.domainId),
		lessons: meta.domainId === "ai-ml" ? GUIDED_MODULES.map((m) => ({
			id: m.id,
			number: m.number,
			title: m.title,
			summary: m.summary,
			estimatedMinutes: m.estimatedMinutes,
			url: getLessonUrl("ai-ml", m.id)
		})) : getDomainLessons(meta.domainId).map((l) => ({
			id: l.id,
			number: l.number,
			title: l.title,
			summary: l.summary,
			estimatedMinutes: l.estimatedMinutes,
			url: getLessonUrl(meta.domainId, l.id)
		}))
	};
};
export { load };

//# sourceMappingURL=_page.ts.js.map