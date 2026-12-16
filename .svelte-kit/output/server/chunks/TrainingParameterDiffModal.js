import { i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, t as attr_class, u as stringify, y as escape_html } from "./server.js";
import { t as Icon } from "./Icon.js";
import { t as Circle_check } from "./circle-check.js";
import { t as Circle_x } from "./circle-x.js";
import { i as computeActivationDerivative, o as Gauge, s as Dices, t as computeForwardPass } from "./forward-pass.js";
import { t as Layers } from "./layers.js";
import { t as Pause } from "./pause.js";
import { t as Play } from "./play.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
import { t as Sparkles } from "./sparkles.js";
import { t as Step_forward } from "./step-forward.js";
import { t as X } from "./x.js";
import { t as Badge } from "./Badge.js";
// node_modules/@lucide/svelte/dist/icons/activity.svelte
var __iconData$13 = {
	"name": "activity",
	"size": 24,
	"node": [["path", { "d": "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]]
};
__iconData$13.node;
function Activity($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$13 }]));
}
// node_modules/@lucide/svelte/dist/icons/chart-line.svelte
var __iconData$12 = {
	"name": "chart-line",
	"size": 24,
	"node": [["path", { "d": "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { "d": "m19 9-5 5-4-4-3 3" }]],
	"aliases": ["line-chart"]
};
__iconData$12.node;
function Chart_line($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$12 }]));
}
// node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
var __iconData$11 = {
	"name": "chevron-left",
	"size": 24,
	"node": [["path", { "d": "m15 18-6-6 6-6" }]]
};
__iconData$11.node;
function Chevron_left($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$11 }]));
}
// node_modules/@lucide/svelte/dist/icons/chevron-right.svelte
var __iconData$10 = {
	"name": "chevron-right",
	"size": 24,
	"node": [["path", { "d": "m9 18 6-6-6-6" }]]
};
__iconData$10.node;
function Chevron_right($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$10 }]));
}
// node_modules/@lucide/svelte/dist/icons/circle-question-mark.svelte
var __iconData$9 = {
	"name": "circle-question-mark",
	"size": 24,
	"node": [
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}],
		["path", { "d": "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5" }],
		["path", { "d": "M12 17h.01" }]
	],
	"aliases": ["help-circle", "circle-help"]
};
__iconData$9.node;
function Circle_question_mark($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$9 }]));
}
// node_modules/@lucide/svelte/dist/icons/crosshair.svelte
var __iconData$8 = {
	"name": "crosshair",
	"size": 24,
	"node": [
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}],
		["line", {
			"x1": "22",
			"x2": "18",
			"y1": "12",
			"y2": "12"
		}],
		["line", {
			"x1": "6",
			"x2": "2",
			"y1": "12",
			"y2": "12"
		}],
		["line", {
			"x1": "12",
			"x2": "12",
			"y1": "6",
			"y2": "2"
		}],
		["line", {
			"x1": "12",
			"x2": "12",
			"y1": "22",
			"y2": "18"
		}]
	]
};
__iconData$8.node;
function Crosshair($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$8 }]));
}
// node_modules/@lucide/svelte/dist/icons/disc.svelte
var __iconData$7 = {
	"name": "disc",
	"size": 24,
	"node": [["circle", {
		"cx": "12",
		"cy": "12",
		"r": "10"
	}], ["circle", {
		"cx": "12",
		"cy": "12",
		"r": "2"
	}]]
};
__iconData$7.node;
function Disc($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$7 }]));
}
// node_modules/@lucide/svelte/dist/icons/mouse-pointer-click.svelte
var __iconData$6 = {
	"name": "mouse-pointer-click",
	"size": 24,
	"node": [
		["path", { "d": "M14 4.1 12 6" }],
		["path", { "d": "m5.1 8-2.9-.8" }],
		["path", { "d": "m6 12-1.9 2" }],
		["path", { "d": "M7.2 2.2 8 5.1" }],
		["path", { "d": "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }]
	]
};
__iconData$6.node;
function Mouse_pointer_click($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$6 }]));
}
// node_modules/@lucide/svelte/dist/icons/shuffle.svelte
var __iconData$5 = {
	"name": "shuffle",
	"size": 24,
	"node": [
		["path", { "d": "m18 14 4 4-4 4" }],
		["path", { "d": "m18 2 4 4-4 4" }],
		["path", { "d": "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" }],
		["path", { "d": "M2 6h1.972a4 4 0 0 1 3.6 2.2" }],
		["path", { "d": "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" }]
	]
};
__iconData$5.node;
function Shuffle($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$5 }]));
}
// node_modules/@lucide/svelte/dist/icons/sliders-vertical.svelte
var __iconData$4 = {
	"name": "sliders-vertical",
	"size": 24,
	"node": [
		["path", { "d": "M10 8h4" }],
		["path", { "d": "M12 21v-9" }],
		["path", { "d": "M12 8V3" }],
		["path", { "d": "M17 16h4" }],
		["path", { "d": "M19 12V3" }],
		["path", { "d": "M19 21v-5" }],
		["path", { "d": "M3 14h4" }],
		["path", { "d": "M5 10V3" }],
		["path", { "d": "M5 21v-7" }]
	],
	"aliases": ["sliders"]
};
__iconData$4.node;
function Sliders_vertical($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$4 }]));
}
// node_modules/@lucide/svelte/dist/icons/split.svelte
var __iconData$3 = {
	"name": "split",
	"size": 24,
	"node": [
		["path", { "d": "M16 3h5v5" }],
		["path", { "d": "M8 3H3v5" }],
		["path", { "d": "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }],
		["path", { "d": "m15 9 6-6" }]
	]
};
__iconData$3.node;
function Split($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/square-function.svelte
var __iconData$2 = {
	"name": "square-function",
	"size": 24,
	"node": [
		["rect", {
			"width": "18",
			"height": "18",
			"x": "3",
			"y": "3",
			"rx": "2",
			"ry": "2"
		}],
		["path", { "d": "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" }],
		["path", { "d": "M9 11.2h5.7" }]
	],
	"aliases": ["function-square"]
};
__iconData$2.node;
function Square_function($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/zoom-in.svelte
var __iconData$1 = {
	"name": "zoom-in",
	"size": 24,
	"node": [
		["circle", {
			"cx": "11",
			"cy": "11",
			"r": "8"
		}],
		["line", {
			"x1": "21",
			"x2": "16.65",
			"y1": "21",
			"y2": "16.65"
		}],
		["line", {
			"x1": "11",
			"x2": "11",
			"y1": "8",
			"y2": "14"
		}],
		["line", {
			"x1": "8",
			"x2": "14",
			"y1": "11",
			"y2": "11"
		}]
	]
};
__iconData$1.node;
function Zoom_in($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/zoom-out.svelte
var __iconData = {
	"name": "zoom-out",
	"size": 24,
	"node": [
		["circle", {
			"cx": "11",
			"cy": "11",
			"r": "8"
		}],
		["line", {
			"x1": "21",
			"x2": "16.65",
			"y1": "21",
			"y2": "16.65"
		}],
		["line", {
			"x1": "8",
			"x2": "14",
			"y1": "11",
			"y2": "11"
		}]
	]
};
__iconData.node;
function Zoom_out($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/engines/training/prng.ts
/**
* Seeded Pseudo-Random Number Generator (PRNG) for deterministic dataset generation.
*
* Uses the Mulberry32 32-bit PRNG algorithm:
* - Deterministic: Same seed produces identical sequence across all platforms.
* - Uniform distribution between [0, 1).
* - Period of ~2^32.
*/
var SeededRandom = class {
	state;
	constructor(seed) {
		this.state = Math.floor(Math.abs(seed)) || 1;
	}
	/**
	* Generates a floating-point number in the half-open interval [0, 1).
	*/
	next() {
		let t = this.state += 0x6d2b79f5;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	/**
	* Generates a float in the range [min, max).
	*/
	nextInRange(min, max) {
		return min + this.next() * (max - min);
	}
	/**
	* Generates a standard normally distributed number (Gaussian)
	* with mean 0 and standard deviation 1 using the Box-Muller transform.
	*/
	nextGaussian(mean = 0, stdDev = 1) {
		let u1 = this.next();
		const u2 = this.next();
		while (u1 <= 1e-15) u1 = this.next();
		return mean + Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * stdDev;
	}
};
// src/lib/engines/training/dataset-generators.ts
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
/**
* Educational metadata registry for each synthetic dataset pattern.
*/
var DATASET_METADATA_REGISTRY = {
	"linearly-separable": {
		id: "linearly-separable",
		name: "Linearly Separable",
		shortDescription: "Two distinct clusters that can be separated by a single straight line.",
		longDescription: "The simplest classification benchmark. Points belong to one of two separated groups. A single artificial neuron or linear model can achieve 100% classification accuracy.",
		difficulty: "Beginner",
		featureNames: ["Feature 1 (Horizontal)", "Feature 2 (Vertical)"],
		featureSymbols: ["x₁", "x₂"],
		classLabels: {
			0: "Class A (Blue)",
			1: "Class B (Amber)"
		},
		targetConcept: "Linear Decision Boundary (Hyperplane)",
		mathematicalRule: "Class 0 centered at (-2, -2); Class 1 centered at (+2, +2). Separation: x₂ + x₁ > 0."
	},
	xor: {
		id: "xor",
		name: "XOR (Exclusive OR)",
		shortDescription: "Diagonal pairs of clusters that cannot be divided by any single straight line.",
		longDescription: "The classic AI benchmark made famous by Minsky & Papert in 1969. To solve XOR, a machine learning model must combine multiple linear boundaries using hidden layers.",
		difficulty: "Intermediate",
		featureNames: ["Feature 1 (X-axis)", "Feature 2 (Y-axis)"],
		featureSymbols: ["x₁", "x₂"],
		classLabels: {
			0: "Class A (Diagonal 1)",
			1: "Class B (Diagonal 2)"
		},
		targetConcept: "Non-Linear Separation & Hidden Layers",
		mathematicalRule: "Class 1 if (x₁ > 0) XOR (x₂ > 0) is false (same sign); Class 0 if signs differ."
	},
	circle: {
		id: "circle",
		name: "Concentric Circles",
		shortDescription: "An inner circular cluster surrounded completely by an outer ring.",
		longDescription: "Points are classified based on their Euclidean distance from the center. A linear model fails because the boundary is circular, demonstrating the power of non-linear activation functions.",
		difficulty: "Intermediate",
		featureNames: ["Coordinate X", "Coordinate Y"],
		featureSymbols: ["x₁", "x₂"],
		classLabels: {
			0: "Inner Core",
			1: "Outer Ring"
		},
		targetConcept: "Radial Distance & Non-Linear Mapping",
		mathematicalRule: "r = √(x₁² + x₂²). Class 0 if r < 2.2; Class 1 if 2.6 < r < 4.2."
	},
	spiral: {
		id: "spiral",
		name: "Two Spirals",
		shortDescription: "Two intertwined spirals curling around each other.",
		longDescription: "A notoriously challenging non-linear benchmark. The boundary winds repeatedly through space, requiring deep networks or sophisticated feature transformations to disentangle.",
		difficulty: "Advanced",
		featureNames: ["Spatial X", "Spatial Y"],
		featureSymbols: ["x₁", "x₂"],
		classLabels: {
			0: "Spiral Arm 1",
			1: "Spiral Arm 2"
		},
		targetConcept: "Complex Non-Linear Geometry & Deep Representation",
		mathematicalRule: "Archimedean curves: r = a · θ. Arm 1 at angle θ, Arm 2 at θ + π."
	}
};
/**
* Validates generator configuration parameters.
*/
function validateGeneratorOptions(options) {
	if (!Number.isInteger(options.sampleCount) || options.sampleCount < 10) throw new Error(`Sample count must be an integer >= 10. Received: ${options.sampleCount}`);
	if (options.sampleCount > 2e3) throw new Error(`Sample count cannot exceed 2000. Received: ${options.sampleCount}`);
	if (!Number.isFinite(options.seed)) throw new Error(`Seed must be a finite number. Received: ${options.seed}`);
	if (options.noise !== void 0 && (!Number.isFinite(options.noise) || options.noise < 0)) throw new Error(`Noise must be a non-negative finite number. Received: ${options.noise}`);
}
/**
* Rounds a floating point coordinate to 4 decimal places for clean storage and display.
*/
function round4$1(val) {
	return Math.round(val * 1e4) / 1e4;
}
/**
* 1. Linearly Separable Dataset Generator
*
* Generates two distinct clusters:
* - Class 0 centered around (-2.0, -2.0)
* - Class 1 centered around (+2.0, (+2.0)
* Jittered with Gaussian noise.
*/
function generateLinearlySeparable(options) {
	validateGeneratorOptions(options);
	const rng = new SeededRandom(options.seed);
	const noise = options.noise ?? .6;
	const points = [];
	const half = Math.floor(options.sampleCount / 2);
	const class0Count = half;
	const class1Count = options.sampleCount - half;
	for (let i = 0; i < class0Count; i++) {
		const x1 = round4$1(-2 + rng.nextGaussian(0, noise));
		const x2 = round4$1(-2 + rng.nextGaussian(0, noise));
		points.push({
			id: `ls-${i}`,
			features: [x1, x2],
			label: 0
		});
	}
	for (let i = 0; i < class1Count; i++) {
		const x1 = round4$1(2 + rng.nextGaussian(0, noise));
		const x2 = round4$1(2 + rng.nextGaussian(0, noise));
		points.push({
			id: `ls-${class0Count + i}`,
			features: [x1, x2],
			label: 1
		});
	}
	return points;
}
/**
* 2. XOR Dataset Generator
*
* Generates 4 clusters in Cartesian quadrants:
* - Quadrants 1 (+, +) and 3 (-, -) -> Class 1
* - Quadrants 2 (-, +) and 4 (+, -) -> Class 0
*/
function generateXOR(options) {
	validateGeneratorOptions(options);
	const rng = new SeededRandom(options.seed);
	const noise = options.noise ?? .55;
	const points = [];
	const centers = [
		{
			x1: 2.2,
			x2: 2.2,
			label: 1
		},
		{
			x1: -2.2,
			x2: 2.2,
			label: 0
		},
		{
			x1: -2.2,
			x2: -2.2,
			label: 1
		},
		{
			x1: 2.2,
			x2: -2.2,
			label: 0
		}
	];
	const countPerCluster = Math.floor(options.sampleCount / 4);
	const remainder = options.sampleCount % 4;
	let idCounter = 0;
	for (let c = 0; c < 4; c++) {
		const numPoints = countPerCluster + (c < remainder ? 1 : 0);
		const center = centers[c];
		for (let i = 0; i < numPoints; i++) {
			const x1 = round4$1(center.x1 + rng.nextGaussian(0, noise));
			const x2 = round4$1(center.x2 + rng.nextGaussian(0, noise));
			points.push({
				id: `xor-${idCounter++}`,
				features: [x1, x2],
				label: center.label
			});
		}
	}
	return points;
}
/**
* 3. Concentric Circles Dataset Generator
*
* Generates an inner disk and an outer concentric ring:
* - Inner disk: radius r in [0.2, 1.6], label 0
* - Outer ring: radius r in [2.7, 4.2], label 1
*/
function generateCircle(options) {
	validateGeneratorOptions(options);
	const rng = new SeededRandom(options.seed);
	const noise = options.noise ?? .18;
	const points = [];
	const half = Math.floor(options.sampleCount / 2);
	const class0Count = half;
	const class1Count = options.sampleCount - half;
	for (let i = 0; i < class0Count; i++) {
		const theta = rng.nextInRange(0, 2 * Math.PI);
		const r = Math.sqrt(rng.next()) * 1.6 + .1 + rng.nextGaussian(0, noise);
		const x1 = round4$1(r * Math.cos(theta));
		const x2 = round4$1(r * Math.sin(theta));
		points.push({
			id: `circ-${i}`,
			features: [x1, x2],
			label: 0
		});
	}
	for (let i = 0; i < class1Count; i++) {
		const theta = rng.nextInRange(0, 2 * Math.PI);
		const r = rng.nextInRange(2.8, 4.2) + rng.nextGaussian(0, noise);
		const x1 = round4$1(r * Math.cos(theta));
		const x2 = round4$1(r * Math.sin(theta));
		points.push({
			id: `circ-${class0Count + i}`,
			features: [x1, x2],
			label: 1
		});
	}
	return points;
}
/**
* 4. Two Spirals Dataset Generator
*
* Generates two intertwined Archimedean spiral arms:
* - Arm 0: theta in [0, 3pi], label 0
* - Arm 1: theta + pi, label 1
*/
function generateSpiral(options) {
	validateGeneratorOptions(options);
	const rng = new SeededRandom(options.seed);
	const noise = options.noise ?? .15;
	const points = [];
	const half = Math.floor(options.sampleCount / 2);
	const class0Count = half;
	const class1Count = options.sampleCount - half;
	for (let i = 0; i < class0Count; i++) {
		const t = i / class0Count * 3.2 * Math.PI;
		const r = i / class0Count * 4 + .4;
		const x1 = round4$1(r * Math.sin(t) + rng.nextGaussian(0, noise));
		const x2 = round4$1(r * Math.cos(t) + rng.nextGaussian(0, noise));
		points.push({
			id: `spi-0-${i}`,
			features: [x1, x2],
			label: 0
		});
	}
	for (let i = 0; i < class1Count; i++) {
		const t = i / class1Count * 3.2 * Math.PI;
		const r = i / class1Count * 4 + .4;
		const x1 = round4$1(-r * Math.sin(t) + rng.nextGaussian(0, noise));
		const x2 = round4$1(-r * Math.cos(t) + rng.nextGaussian(0, noise));
		points.push({
			id: `spi-1-${i}`,
			features: [x1, x2],
			label: 1
		});
	}
	return points;
}
/**
* Dispatcher function for generating a synthetic dataset by identifier.
*/
function generateDataset(id, options) {
	switch (id) {
		case "linearly-separable": return generateLinearlySeparable(options);
		case "xor": return generateXOR(options);
		case "circle": return generateCircle(options);
		case "spiral": return generateSpiral(options);
		default: throw new Error(`Unsupported dataset id: ${id}`);
	}
}
// src/lib/engines/training/dataset-statistics.ts
/**
* Computes descriptive statistics for a dataset.
*
* @param data Array of DataPoints
* @param metadata Dataset metadata providing feature names and symbols
* @returns Fully populated DatasetStatistics object
*/
function computeDatasetStatistics(data, metadata) {
	const totalSamples = data.length;
	if (totalSamples === 0) return {
		totalSamples: 0,
		featureCount: 2,
		classCount: 0,
		classDistribution: {},
		featureStats: [{
			featureIndex: 0,
			name: metadata.featureNames[0],
			symbol: metadata.featureSymbols[0],
			min: 0,
			max: 0,
			mean: 0,
			range: 0
		}, {
			featureIndex: 1,
			name: metadata.featureNames[1],
			symbol: metadata.featureSymbols[1],
			min: 0,
			max: 0,
			mean: 0,
			range: 0
		}]
	};
	const classCounts = {};
	for (const pt of data) classCounts[pt.label] = (classCounts[pt.label] || 0) + 1;
	const classLabels = Object.keys(classCounts).map(Number);
	const classCount = classLabels.length;
	const classDistribution = {};
	for (const label of classLabels) {
		const count = classCounts[label] ?? 0;
		const percentage = Math.round(count / totalSamples * 1e3) / 10;
		classDistribution[label] = {
			labelName: metadata.classLabels[label] || `Class ${label}`,
			count,
			percentage
		};
	}
	return {
		totalSamples,
		featureCount: 2,
		classCount,
		classDistribution,
		featureStats: [0, 1].map((fIdx) => {
			let min = 1e400;
			let max = -1e400;
			let sum = 0;
			for (const pt of data) {
				const val = pt.features[fIdx];
				if (val < min) min = val;
				if (val > max) max = val;
				sum += val;
			}
			const mean = Math.round(sum / totalSamples * 1e4) / 1e4;
			const range = Math.round((max - min) * 1e4) / 1e4;
			return {
				featureIndex: fIdx,
				name: metadata.featureNames[fIdx],
				symbol: metadata.featureSymbols[fIdx],
				min: Math.round(min * 1e4) / 1e4,
				max: Math.round(max * 1e4) / 1e4,
				mean,
				range
			};
		})
	};
}
// src/lib/engines/training/dataset-splitting.ts
/**
* Pure Mathematical Dataset Splitting and Partitioning Engine.
*
* Implements deterministic train/validation/test partitioning:
* - Fisher-Yates shuffle driven by seeded PRNG for reproducible randomisation
* - Strict ratio validation
* - Guarantees zero duplicate points across subsets and zero missing samples
* - Disjoint partition guarantees: Train ∩ Val = ∅, Val ∩ Test = ∅, Train ∪ Val ∪ Test = Dataset
*/
/**
* Validates partition ratios and dataset integrity.
*/
function validateSplitRatios(ratios) {
	const { train, validation, test } = ratios;
	if (!Number.isFinite(train) || !Number.isFinite(validation) || !Number.isFinite(test)) throw new Error("Split ratios must all be finite numbers.");
	if (train < 0 || validation < 0 || test < 0) throw new Error("Split ratios cannot be negative.");
	if (train === 0 && validation === 0 && test === 0) throw new Error("At least one split ratio must be greater than zero.");
	const sum = train + validation + test;
	if (Math.abs(sum - 1) > .001) throw new Error(`Split ratios must sum to 1.0 (100%). Received sum: ${sum.toFixed(4)}`);
}
/**
* Deterministically shuffles a shallow copy of an array using the seeded Fisher-Yates algorithm.
*/
function seededShuffle(array, seed) {
	const result = [...array];
	const rng = new SeededRandom(seed);
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(rng.next() * (i + 1));
		const itemI = result[i];
		const itemJ = result[j];
		result[i] = itemJ;
		result[j] = itemI;
	}
	return result;
}
/**
* Partitions a dataset into Training, Validation, and Test subsets.
*
* @param data Source array of DataPoints
* @param ratios Ratios for train, validation, test (must sum to 1.0)
* @param seed Random seed for shuffle
* @returns Partitioned DatasetSplit structure
*/
function splitDataset(data, ratios, seed) {
	validateSplitRatios(ratios);
	const total = data.length;
	if (total === 0) return {
		train: [],
		validation: [],
		test: [],
		ratios: { ...ratios },
		counts: {
			train: 0,
			validation: 0,
			test: 0,
			total: 0
		}
	};
	const shuffled = seededShuffle(data, seed);
	const trainCount = Math.floor(total * ratios.train);
	const validationCount = Math.floor(total * ratios.validation);
	const train = shuffled.slice(0, trainCount);
	const validation = shuffled.slice(trainCount, trainCount + validationCount);
	const test = shuffled.slice(trainCount + validationCount);
	return {
		train,
		validation,
		test,
		ratios: { ...ratios },
		counts: {
			train: train.length,
			validation: validation.length,
			test: test.length,
			total
		}
	};
}
/**
* Educational explanations of split subset purposes for secondary school learners.
*/
var SPLIT_EDUCATIONAL_DESCRIPTIONS = {
	train: {
		title: "Training Set (The Study Guide)",
		role: "The primary material the machine learning model reads and learns from.",
		analogy: "Like textbook chapters and practice questions that students study before an exam.",
		typicalPercentage: "60% – 80%"
	},
	validation: {
		title: "Validation Set (The Practice Quiz)",
		role: "Used during development to test whether the model is learning patterns or just memorising.",
		analogy: "Like an un-graded practice quiz taken midway through the semester to gauge understanding.",
		typicalPercentage: "10% – 20%"
	},
	test: {
		title: "Test Set (The Final Exam)",
		role: "Kept completely secret until development is finished, to measure genuine real-world accuracy.",
		analogy: "Like the final exam with unseen questions that proves true mastery.",
		typicalPercentage: "10% – 20%"
	}
};
// src/lib/engines/training/parameter-init.ts
/**
* Neural Network Parameter Initialisation Engine.
*
* Implements mathematically grounded, deterministic parameter initialisation:
* - Xavier/Glorot initialisation: W ~ N(0, sqrt(2 / (n_in + n_out)))
* - He/Kaiming initialisation: W ~ N(0, sqrt(2 / n_in)) for ReLU activations
* - Seeded reproducibility via Mulberry32 PRNG
*/
/**
* Rounds a floating point parameter to 4 decimal places for clean inspection.
*/
function round4(val) {
	return Math.round(val * 1e4) / 1e4;
}
/**
* Deterministically initialises weights and biases for a given network architecture.
*
* @param layers Array of LayerArchitectures (input, hidden..., output)
* @param seed Random seed for PRNG
* @param strategy Initialisation strategy ('xavier' | 'he' | 'uniform' | auto)
*/
function initializeNetworkParameters(layers, seed, strategy) {
	if (!layers || layers.length < 2) throw new Error("Architecture must contain at least an input and an output layer.");
	const rng = new SeededRandom(seed);
	const weights = [];
	const biases = [];
	for (let l = 0; l < layers.length - 1; l++) {
		const srcLayer = layers[l];
		const targetLayer = layers[l + 1];
		const nIn = srcLayer.neuronCount;
		const nOut = targetLayer.neuronCount;
		const layerStrategy = strategy ?? (targetLayer.activation === "relu" ? "he" : "xavier");
		let stdDev;
		if (layerStrategy === "he") stdDev = Math.sqrt(2 / Math.max(1, nIn));
		else if (layerStrategy === "xavier") stdDev = Math.sqrt(2 / Math.max(1, nIn + nOut));
		else stdDev = .5;
		const layerWeights = [];
		const layerBiases = [];
		for (let j = 0; j < nOut; j++) {
			const neuronWeights = [];
			for (let i = 0; i < nIn; i++) {
				const w = round4(rng.nextGaussian(0, stdDev));
				neuronWeights.push(w);
			}
			layerWeights.push(neuronWeights);
			const b = targetLayer.activation === "relu" ? .01 : 0;
			layerBiases.push(b);
		}
		weights.push(layerWeights);
		biases.push(layerBiases);
	}
	return {
		weights,
		biases
	};
}
// src/lib/engines/training/loss-functions.ts
/**
* Pure Mathematical Loss Functions and Evaluation Engine.
*
* Implements:
* 1. Binary Cross-Entropy (BCE) Loss with numerical epsilon stabilization
* 2. Mean Squared Error (MSE) Loss
* 3. Batch loss and accuracy evaluation across dataset partitions
*/
var EPSILON = 1e-15;
/**
* Calculates Binary Cross-Entropy loss for a single binary classification target.
*
* L = - [y * ln(p) + (1 - y) * ln(1 - p)]
*
* @param actual Ground truth label (0 or 1)
* @param predicted Model probability output in (0, 1)
*/
function binaryCrossEntropy(actual, predicted) {
	if (Number.isNaN(predicted) || Number.isNaN(actual)) return 0;
	const p = Math.max(EPSILON, Math.min(.999999999999999, predicted));
	const y = actual === 1 ? 1 : 0;
	const loss = -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
	return Number.isFinite(loss) ? loss : 0;
}
/**
* Calculates Mean Squared Error loss for a single sample.
*
* L = 0.5 * (p - y)^2
*
* @param actual Ground truth label
* @param predicted Model prediction output
*/
function meanSquaredError(actual, predicted) {
	if (Number.isNaN(predicted) || Number.isNaN(actual)) return 0;
	const diff = predicted - actual;
	return .5 * diff * diff;
}
/**
* Computes single sample loss according to selected loss function.
*/
function computeSampleLoss(actual, predicted, lossFn) {
	if (lossFn === "binary-cross-entropy") return binaryCrossEntropy(actual, predicted);
	return meanSquaredError(actual, predicted);
}
/**
* Evaluates full dataset partition through the current neural network state.
* Returns aggregate loss, classification accuracy, and detailed sample predictions.
*/
function evaluateDataset(state, data, lossFn = "binary-cross-entropy") {
	const total = data.length;
	if (total === 0) return {
		loss: 0,
		accuracy: 0,
		predictions: []
	};
	let totalLoss = 0;
	let correctCount = 0;
	const predictions = [];
	for (let i = 0; i < total; i++) {
		const pt = data[i];
		const predProb = computeForwardPass({
			...state,
			inputs: [pt.features[0], pt.features[1]]
		}).finalPrediction[0] ?? .5;
		const predClass = predProb >= .5 ? 1 : 0;
		const isCorrect = predClass === pt.label;
		if (isCorrect) correctCount++;
		const loss = computeSampleLoss(pt.label, predProb, lossFn);
		totalLoss += loss;
		predictions.push({
			id: pt.id,
			features: [pt.features[0], pt.features[1]],
			actualLabel: pt.label,
			predictedProbability: Math.round(predProb * 1e4) / 1e4,
			predictedClass: predClass,
			isCorrect,
			loss: Math.round(loss * 1e4) / 1e4
		});
	}
	return {
		loss: Math.round(totalLoss / total * 1e4) / 1e4,
		accuracy: Math.round(correctCount / total * 1e4) / 1e4,
		predictions
	};
}
// src/lib/engines/training/backpropagation.ts
/**
* Pure Mathematical Backpropagation Engine.
*
* Implements analytical gradient calculation via the chain rule:
* - Output layer error: dL / dz^[L] = p - y (for Sigmoid + BCE) or (p - y) * f'(z) (for MSE)
* - Hidden layer error: delta^[l] = (W^[l]^T * delta^[l+1]) ⊙ f'^[l](z^[l])
* - Weight gradients: dL / dW^[l] = delta^[l+1] * (a^[l])^T
* - Bias gradients: dL / db^[l] = delta^[l+1]
*
* Also provides a finite-difference numerical gradient evaluator for test validation.
*/
/**
* Creates an empty zero-initialized gradient structure matching the network architecture.
*/
function createZeroGradients(state) {
	const weightGradients = [];
	const biasGradients = [];
	for (let l = 0; l < state.weights.length; l++) {
		const layerW = state.weights[l];
		const layerB = state.biases[l];
		const wGrad = [];
		for (let j = 0; j < layerW.length; j++) {
			const neuronW = layerW[j];
			wGrad.push(new Array(neuronW.length).fill(0));
		}
		weightGradients.push(wGrad);
		biasGradients.push(new Array(layerB.length).fill(0));
	}
	return {
		weightGradients,
		biasGradients
	};
}
/**
* Computes analytical gradients for a single training sample.
*
* @param state Current weights, biases, and layer architectures
* @param sample Single 2D data point
* @param lossFn 'binary-cross-entropy' or 'mean-squared-error'
*/
function computeSampleGradients(state, sample, lossFn = "binary-cross-entropy") {
	const { layers, weights } = state;
	const L = layers.length - 1;
	const { layerOutputs, layerWeightedSums } = computeForwardPass({
		...state,
		inputs: [sample.features[0], sample.features[1]]
	});
	const deltas = new Array(layers.length);
	const outputLayer = layers[L];
	const outputActivations = layerOutputs[L];
	const outputSums = layerWeightedSums[L];
	const outputDelta = [];
	for (let j = 0; j < outputLayer.neuronCount; j++) {
		const a = outputActivations[j] ?? .5;
		const z = outputSums[j] ?? 0;
		const y = sample.label;
		if (lossFn === "binary-cross-entropy" && outputLayer.activation === "sigmoid") outputDelta.push(a - y);
		else {
			const dAct = computeActivationDerivative(outputLayer.activation, z, a);
			outputDelta.push((a - y) * dAct);
		}
	}
	deltas[L] = outputDelta;
	for (let l = L - 1; l >= 1; l--) {
		const currentLayer = layers[l];
		const nextDelta = deltas[l + 1];
		const weightsToNext = weights[l];
		const currentSums = layerWeightedSums[l];
		const currentActivations = layerOutputs[l];
		const currentDelta = [];
		for (let i = 0; i < currentLayer.neuronCount; i++) {
			let sumErr = 0;
			for (let j = 0; j < nextDelta.length; j++) {
				const w = weightsToNext[j]?.[i] ?? 0;
				const d = nextDelta[j] ?? 0;
				sumErr += w * d;
			}
			const z = currentSums[i] ?? 0;
			const a = currentActivations[i] ?? 0;
			const dAct = computeActivationDerivative(currentLayer.activation, z, a);
			currentDelta.push(sumErr * dAct);
		}
		deltas[l] = currentDelta;
	}
	const gradients = createZeroGradients(state);
	for (let l = 0; l < L; l++) {
		const nextDelta = deltas[l + 1];
		const srcActivations = layerOutputs[l];
		const layerWGrad = gradients.weightGradients[l];
		const layerBGrad = gradients.biasGradients[l];
		for (let j = 0; j < nextDelta.length; j++) {
			const d = nextDelta[j] ?? 0;
			layerBGrad[j] = d;
			const neuronWGrad = layerWGrad[j];
			for (let i = 0; i < srcActivations.length; i++) {
				const a = srcActivations[i] ?? 0;
				neuronWGrad[i] = d * a;
			}
		}
	}
	return gradients;
}
/**
* Computes average gradients across an entire batch of training samples (Batch Gradient Descent).
*/
function computeBatchGradients(state, batch, lossFn = "binary-cross-entropy") {
	const batchSize = batch.length;
	if (batchSize === 0) return createZeroGradients(state);
	const accumulated = createZeroGradients(state);
	for (let s = 0; s < batchSize; s++) {
		const sampleGrad = computeSampleGradients(state, batch[s], lossFn);
		for (let l = 0; l < accumulated.weightGradients.length; l++) {
			const layerW = accumulated.weightGradients[l];
			const sampleW = sampleGrad.weightGradients[l];
			const layerB = accumulated.biasGradients[l];
			const sampleB = sampleGrad.biasGradients[l];
			for (let j = 0; j < layerW.length; j++) {
				const neuronW = layerW[j];
				const sNeuronW = sampleW[j];
				for (let i = 0; i < neuronW.length; i++) neuronW[i] = (neuronW[i] ?? 0) + (sNeuronW[i] ?? 0);
				layerB[j] = (layerB[j] ?? 0) + (sampleB[j] ?? 0);
			}
		}
	}
	for (let l = 0; l < accumulated.weightGradients.length; l++) {
		const layerW = accumulated.weightGradients[l];
		const layerB = accumulated.biasGradients[l];
		for (let j = 0; j < layerW.length; j++) {
			const neuronW = layerW[j];
			for (let i = 0; i < neuronW.length; i++) neuronW[i] = (neuronW[i] ?? 0) / batchSize;
			layerB[j] = (layerB[j] ?? 0) / batchSize;
		}
	}
	return accumulated;
}
// src/lib/engines/training/gradient-descent.ts
var MAX_GRADIENT_CLIP = 15;
/**
* Applies a gradient descent step to neural network weights and biases.
*
* @param state Current network parameters
* @param gradients Calculated batch gradients
* @param learningRate Step size (eta > 0)
* @returns New updated NeuralNetworkState (pure immutable update)
*/
function applyGradientDescent(state, gradients, learningRate) {
	if (!Number.isFinite(learningRate) || learningRate <= 0) throw new Error(`Learning rate must be a positive finite number. Received: ${learningRate}`);
	const newWeights = [];
	const newBiases = [];
	for (let l = 0; l < state.weights.length; l++) {
		const layerW = state.weights[l];
		const gradLayerW = gradients.weightGradients[l];
		const layerB = state.biases[l];
		const gradLayerB = gradients.biasGradients[l];
		const newLayerW = [];
		for (let j = 0; j < layerW.length; j++) {
			const neuronW = layerW[j];
			const gradNeuronW = gradLayerW[j];
			const newNeuronW = [];
			for (let i = 0; i < neuronW.length; i++) {
				let grad = gradNeuronW[i] ?? 0;
				if (!Number.isFinite(grad)) grad = 0;
				if (grad > MAX_GRADIENT_CLIP) grad = MAX_GRADIENT_CLIP;
				if (grad < -15) grad = -15;
				const oldW = neuronW[i] ?? 0;
				const updatedW = oldW - learningRate * grad;
				newNeuronW.push(Number.isFinite(updatedW) ? updatedW : oldW);
			}
			newLayerW.push(newNeuronW);
		}
		newWeights.push(newLayerW);
		const newLayerB = [];
		for (let j = 0; j < layerB.length; j++) {
			let grad = gradLayerB[j] ?? 0;
			if (!Number.isFinite(grad)) grad = 0;
			if (grad > MAX_GRADIENT_CLIP) grad = MAX_GRADIENT_CLIP;
			if (grad < -15) grad = -15;
			const oldB = layerB[j] ?? 0;
			const updatedB = oldB - learningRate * grad;
			newLayerB.push(Number.isFinite(updatedB) ? updatedB : oldB);
		}
		newBiases.push(newLayerB);
	}
	return {
		...state,
		weights: newWeights,
		biases: newBiases
	};
}
// src/lib/engines/training/training-engine.ts
/**
* Pure Neural Network Training and Evaluation Engine.
*
* Coordinates:
* 1. Single epoch step: gradient calculation on train data, parameter update, and evaluation
* 2. Multi-epoch training loop with metric recording
* 3. 2D Decision boundary grid calculation for visualization
*/
/**
* Executes a single complete training epoch:
* - Computes gradients on the training partition only
* - Updates network weights and biases via gradient descent
* - Computes train loss/accuracy and validation loss/accuracy
*/
function stepEpoch(state, trainData, valData, config, epochNumber) {
	const gradients = computeBatchGradients(state, trainData, config.lossFunction);
	const nextState = applyGradientDescent(state, gradients, config.learningRate);
	const trainEval = evaluateDataset(nextState, trainData, config.lossFunction);
	const valEval = evaluateDataset(nextState, valData, config.lossFunction);
	return {
		nextState,
		metrics: {
			epoch: epochNumber,
			trainLoss: trainEval.loss,
			valLoss: valEval.loss,
			trainAccuracy: trainEval.accuracy,
			valAccuracy: valEval.accuracy,
			learningRate: config.learningRate
		},
		gradients
	};
}
/**
* Evaluates the 2D spatial prediction field across a regular Cartesian grid.
*
* @param state Trained neural network parameter state
* @param resolution Number of grid subdivisions along each axis (e.g. 25-35)
* @param bounds Spatial range bounds
*/
function computeDecisionBoundaryGrid(state, resolution = 28, bounds = {
	xMin: -5.5,
	xMax: 5.5,
	yMin: -5.5,
	yMax: 5.5
}) {
	const points = [];
	const xStep = (bounds.xMax - bounds.xMin) / (resolution - 1);
	const yStep = (bounds.yMax - bounds.yMin) / (resolution - 1);
	for (let yi = 0; yi < resolution; yi++) {
		const y = bounds.yMax - yi * yStep;
		for (let xi = 0; xi < resolution; xi++) {
			const x = bounds.xMin + xi * xStep;
			const prob = computeForwardPass({
				...state,
				inputs: [x, y]
			}).finalPrediction[0] ?? .5;
			const predClass = prob >= .5 ? 1 : 0;
			points.push({
				x: Math.round(x * 1e3) / 1e3,
				y: Math.round(y * 1e3) / 1e3,
				probability: Math.round(prob * 1e3) / 1e3,
				predictedClass: predClass
			});
		}
	}
	return {
		resolution,
		bounds,
		points
	};
}
globalThis.Date;
globalThis.Set;
var SvelteMap = globalThis.Map;
globalThis.URL;
globalThis.URLSearchParams;
// src/lib/features/training-lab/dataset-explorer-state.svelte.ts
var DatasetExplorerStore = class {
	selectedDatasetId = "xor";
	sampleCount = 200;
	seed = 42;
	noise = .35;
	splitRatios = {
		train: .7,
		validation: .15,
		test: .15
	};
	activeSubset = "all";
	activeTab = "explorer";
	selectedPoint = null;
	hoveredPoint = null;
	datasetChangeListeners = [];
	onDatasetChange(listener) {
		this.datasetChangeListeners.push(listener);
		return () => {
			this.datasetChangeListeners = this.datasetChangeListeners.filter((fn) => fn !== listener);
		};
	}
	notifyDatasetChange() {
		for (const listener of this.datasetChangeListeners) listener();
	}
	#metadata = derived(() => DATASET_METADATA_REGISTRY[this.selectedDatasetId]);
	get metadata() {
		return this.#metadata();
	}
	set metadata($$value) {
		return this.#metadata($$value);
	}
	#rawPoints = derived(() => {
		return generateDataset(this.selectedDatasetId, {
			sampleCount: this.sampleCount,
			seed: this.seed,
			noise: this.noise
		});
	});
	get rawPoints() {
		return this.#rawPoints();
	}
	set rawPoints($$value) {
		return this.#rawPoints($$value);
	}
	#statistics = derived(() => {
		return computeDatasetStatistics(this.rawPoints, this.metadata);
	});
	get statistics() {
		return this.#statistics();
	}
	set statistics($$value) {
		return this.#statistics($$value);
	}
	#split = derived(() => {
		return splitDataset(this.rawPoints, this.splitRatios, this.seed);
	});
	get split() {
		return this.#split();
	}
	set split($$value) {
		return this.#split($$value);
	}
	#splitMap = derived(() => {
		const map = new SvelteMap();
		for (const p of this.split.train) map.set(p.id, "train");
		for (const p of this.split.validation) map.set(p.id, "validation");
		for (const p of this.split.test) map.set(p.id, "test");
		return map;
	});
	get splitMap() {
		return this.#splitMap();
	}
	set splitMap($$value) {
		return this.#splitMap($$value);
	}
	#visiblePoints = derived(() => {
		if (this.activeSubset === "train") return this.split.train;
		if (this.activeSubset === "validation") return this.split.validation;
		if (this.activeSubset === "test") return this.split.test;
		return this.rawPoints;
	});
	get visiblePoints() {
		return this.#visiblePoints();
	}
	set visiblePoints($$value) {
		return this.#visiblePoints($$value);
	}
	selectDataset(id) {
		this.selectedDatasetId = id;
		this.selectedPoint = null;
		this.hoveredPoint = null;
		this.notifyDatasetChange();
	}
	setSampleCount(count) {
		const clamped = Math.max(20, Math.min(600, Math.round(count)));
		this.sampleCount = clamped;
		this.selectedPoint = null;
		this.notifyDatasetChange();
	}
	regenerateSeed() {
		this.seed = Math.floor(Math.random() * 99e3) + 1e3;
		this.selectedPoint = null;
		this.notifyDatasetChange();
	}
	setSeed(newSeed) {
		if (Number.isFinite(newSeed)) {
			this.seed = Math.floor(Math.abs(newSeed)) || 1;
			this.selectedPoint = null;
			this.notifyDatasetChange();
		}
	}
	setSplitRatios(train, validation, test) {
		this.splitRatios = {
			train,
			validation,
			test
		};
		this.notifyDatasetChange();
	}
	setActiveSubset(subset) {
		this.activeSubset = subset;
	}
	selectPoint(point) {
		this.selectedPoint = point;
	}
	setHoveredPoint(point) {
		this.hoveredPoint = point;
	}
	resetToDefaults() {
		this.selectedDatasetId = "xor";
		this.sampleCount = 200;
		this.seed = 42;
		this.noise = .35;
		this.splitRatios = {
			train: .7,
			validation: .15,
			test: .15
		};
		this.activeSubset = "all";
		this.selectedPoint = null;
		this.hoveredPoint = null;
		this.notifyDatasetChange();
	}
};
var datasetExplorerStore = new DatasetExplorerStore();
// src/lib/features/training-lab/DatasetSelector.svelte
function DatasetSelector($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const datasets = Object.values(DATASET_METADATA_REGISTRY);
		const selectedId = derived(() => datasetExplorerStore.selectedDatasetId);
		function getDifficultyVariant(difficulty) {
			if (difficulty === "Beginner") return "info";
			if (difficulty === "Intermediate") return "warning";
			return "neutral";
		}
		$$renderer.push(`<div class="space-y-3"><div class="flex items-center justify-between"><h3 class="text-sm font-semibold tracking-tight text-slate-800">Select Benchmark Dataset</h3> <span class="text-xs font-medium text-slate-500">4 2D Synthetic Benchmark Patterns</span></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
		const each_array = ensure_array_like(datasets);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let ds = each_array[$$index];
			const isSelected = selectedId() === ds.id;
			$$renderer.push(`<button type="button"${attr_class(`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${isSelected ? "border-blue-500 bg-blue-50/40 shadow-xs ring-2 ring-blue-500/20" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 hover:shadow-2xs"}`)}${attr("aria-pressed", isSelected)}><div><div class="flex items-start justify-between gap-2"><div${attr_class(`flex h-8 w-8 items-center justify-center rounded-xl ${isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"}`)}>`);
			if (ds.id === "linearly-separable") {
				$$renderer.push("<!--[0-->");
				Sparkles($$renderer, { class: "h-4 w-4" });
			} else if (ds.id === "xor") {
				$$renderer.push("<!--[1-->");
				Shuffle($$renderer, { class: "h-4 w-4" });
			} else if (ds.id === "circle") {
				$$renderer.push("<!--[2-->");
				Disc($$renderer, { class: "h-4 w-4" });
			} else {
				$$renderer.push("<!--[-1-->");
				Activity($$renderer, { class: "h-4 w-4" });
			}
			$$renderer.push(`<!--]--></div> `);
			Badge($$renderer, {
				variant: getDifficultyVariant(ds.difficulty),
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(ds.difficulty)}`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <div class="mt-3"><h4${attr_class(`text-sm font-semibold ${isSelected ? "text-blue-900" : "text-slate-800 group-hover:text-slate-900"}`)}>${escape_html(ds.name)}</h4> <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">${escape_html(ds.shortDescription)}</p></div></div> <div class="mt-4 border-t border-slate-100/80 pt-2.5"><span class="block truncate text-[11px] font-medium text-slate-400">Concept: <span class="font-semibold text-slate-600">${escape_html(ds.targetConcept)}</span></span></div></button>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetControls.svelte
function DatasetControls($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const sampleCount = derived(() => datasetExplorerStore.sampleCount);
		const seed = derived(() => datasetExplorerStore.seed);
		const activeSubset = derived(() => datasetExplorerStore.activeSubset);
		const split = derived(() => datasetExplorerStore.split);
		const subsets = derived(() => [
			{
				id: "all",
				label: "All Samples",
				count: split().counts.total,
				color: "text-slate-700"
			},
			{
				id: "train",
				label: "Train Set",
				count: split().counts.train,
				color: "text-blue-600"
			},
			{
				id: "validation",
				label: "Validation Set",
				count: split().counts.validation,
				color: "text-amber-600"
			},
			{
				id: "test",
				label: "Test Set",
				count: split().counts.test,
				color: "text-emerald-600"
			}
		]);
		$$renderer.push(`<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"><div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div class="flex flex-wrap items-center gap-1.5"><div class="flex items-center gap-1.5 pr-2 text-xs font-semibold text-slate-500">`);
		Layers($$renderer, { class: "h-3.5 w-3.5 text-slate-400" });
		$$renderer.push(`<!----> <span>View Subset:</span></div> <div class="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"><!--[-->`);
		const each_array = ensure_array_like(subsets());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let sub = each_array[$$index];
			const isActive = activeSubset() === sub.id;
			$$renderer.push(`<button type="button"${attr_class(`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${isActive ? "bg-white font-semibold text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`)}><span>${escape_html(sub.label)}</span> <span${attr_class(`py-0.2 rounded-md px-1.5 text-[10px] font-semibold ${isActive ? "bg-slate-100 " + sub.color : "text-slate-400"}`)}>${escape_html(sub.count)}</span></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="flex flex-wrap items-center gap-4 text-xs"><div class="flex items-center gap-2"><label for="sample-count-slider" class="font-medium text-slate-600">Samples: <span class="font-semibold text-slate-800">${escape_html(sampleCount())}</span></label> <input id="sample-count-slider" type="range" min="20" max="500" step="20"${attr("value", sampleCount())} class="h-1.5 w-24 cursor-pointer accent-blue-600 sm:w-32" aria-label="Sample count slider"/></div> <div class="flex items-center gap-1.5"><span class="font-medium text-slate-600">Seed:</span> <input type="number" min="1" max="999999"${attr("value", seed())} class="w-16 rounded-lg border border-slate-200 px-2 py-1 text-center font-mono font-semibold text-slate-700 focus:border-blue-500 focus:outline-none" aria-label="Dataset seed"/> <button type="button" class="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95" title="Regenerate with a new random seed">`);
		Dices($$renderer, { class: "h-3.5 w-3.5 text-blue-600" });
		$$renderer.push(`<!----> <span>Shuffle</span></button></div> <button type="button" class="flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800" title="Reset configuration to defaults">`);
		Rotate_ccw($$renderer, { class: "h-3 w-3" });
		$$renderer.push(`<!----> <span>Reset</span></button></div></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetScatterPlot.svelte
function DatasetScatterPlot($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const metadata = derived(() => datasetExplorerStore.metadata);
		const visiblePoints = derived(() => datasetExplorerStore.visiblePoints);
		const selectedPoint = derived(() => datasetExplorerStore.selectedPoint);
		const hoveredPoint = derived(() => datasetExplorerStore.hoveredPoint);
		const splitMap = derived(() => datasetExplorerStore.splitMap);
		const activeSubset = derived(() => datasetExplorerStore.activeSubset);
		let zoomLevel = 1;
		const baseRange = 5.5;
		const currentRange = derived(() => baseRange / zoomLevel);
		const margin = 45;
		const plotWidth = 410;
		const plotHeight = 410;
		function toSvgX(x) {
			return margin + (x + currentRange()) / (currentRange() * 2) * plotWidth;
		}
		function toSvgY(y) {
			return 455 - (y + currentRange()) / (currentRange() * 2) * plotHeight;
		}
		const ticks = derived(() => {
			const step = currentRange() > 6 ? 3 : currentRange() > 3 ? 2 : 1;
			const list = [];
			for (let t = -Math.floor(currentRange()); t <= Math.floor(currentRange()); t += step) if (t !== 0) list.push(t);
			return list;
		});
		$$renderer.push(`<div class="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"><div class="flex w-full items-center justify-between pb-3"><div class="flex items-center gap-2"><h3 class="text-sm font-semibold text-slate-800">2D Scatter Plot (${escape_html(metadata().featureSymbols[0])} vs ${escape_html(metadata().featureSymbols[1])})</h3> <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">${escape_html(visiblePoints().length)} Points Displayed</span></div> <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"><button type="button"${attr("disabled", false, true)} class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40" title="Zoom In" aria-label="Zoom In">`);
		Zoom_in($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button> <button type="button"${attr("disabled", false, true)} class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40" title="Zoom Out" aria-label="Zoom Out">`);
		Zoom_out($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button> <button type="button" class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900" title="Reset Zoom" aria-label="Reset Zoom">`);
		Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button></div></div> <div class="relative w-full max-w-[500px]"><svg viewBox="0 0 500 500" class="h-auto w-full touch-none overflow-visible rounded-xl border border-slate-100 bg-slate-50/70 select-none" role="img" aria-label="Interactive 2D Dataset Scatter Plot"><g class="stroke-slate-200/60" stroke-width="1" stroke-dasharray="3 3"><!--[-->`);
		const each_array = ensure_array_like(ticks());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let t = each_array[$$index];
			$$renderer.push(`<line${attr("x1", toSvgX(t))}${attr("y1", margin)}${attr("x2", toSvgX(t))}${attr("y2", 455)}></line><line${attr("x1", margin)}${attr("y1", toSvgY(t))}${attr("x2", 455)}${attr("y2", toSvgY(t))}></line>`);
		}
		$$renderer.push(`<!--]--></g><g class="stroke-slate-400" stroke-width="1.5"><line${attr("x1", margin)}${attr("y1", toSvgY(0))}${attr("x2", 455)}${attr("y2", toSvgY(0))}></line><line${attr("x1", toSvgX(0))}${attr("y1", margin)}${attr("x2", toSvgX(0))}${attr("y2", 455)}></line></g><g class="fill-slate-400 font-mono text-[10px] select-none" text-anchor="middle"><!--[-->`);
		const each_array_1 = ensure_array_like(ticks());
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let t = each_array_1[$$index_1];
			$$renderer.push(`<text${attr("x", toSvgX(t))}${attr("y", toSvgY(0) + 14)}>${escape_html(t)}</text><text${attr("x", toSvgX(0) - 10)}${attr("y", toSvgY(t) + 3)} text-anchor="end">${escape_html(t)}</text>`);
		}
		$$renderer.push(`<!--]--></g><text${attr("x", 455)}${attr("y", toSvgY(0) - 8)} text-anchor="end" class="fill-slate-700 text-xs font-semibold">${escape_html(metadata().featureSymbols[0])} (${escape_html(metadata().featureNames[0])})</text><text${attr("x", toSvgX(0) + 8)}${attr("y", 57)} text-anchor="start" class="fill-slate-700 text-xs font-semibold">${escape_html(metadata().featureSymbols[1])} (${escape_html(metadata().featureNames[1])})</text><g class="data-points"><!--[-->`);
		const each_array_2 = ensure_array_like(visiblePoints());
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let pt = each_array_2[$$index_2];
			const cx = toSvgX(pt.features[0]);
			const cy = toSvgY(pt.features[1]);
			const isClass0 = pt.label === 0;
			const isSelected = selectedPoint()?.id === pt.id;
			const isHovered = hoveredPoint()?.id === pt.id;
			const splitSub = splitMap().get(pt.id) || "train";
			if (isSelected || isHovered) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)}${attr("r", isSelected ? 11 : 8)}${attr_class(`${isSelected ? "animate-pulse fill-blue-500/20 stroke-blue-600" : "fill-slate-400/20 stroke-slate-500"} stroke-2`)}></circle>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
			if (isClass0) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)}${attr("r", isSelected ? 6 : 4.5)}${attr_class(`cursor-pointer transition-all duration-150 ${isSelected ? "fill-blue-600 stroke-white stroke-2 drop-shadow-sm" : "fill-blue-500 stroke-blue-700 stroke-[1.2] hover:scale-125 hover:fill-blue-600"}`)} role="button" tabindex="0"${attr("aria-label", `Sample ${stringify(pt.id)}: Class 0, x1=${stringify(pt.features[0])}, x2=${stringify(pt.features[1])}, split=${stringify(splitSub)}`)}></circle>`);
			else {
				$$renderer.push("<!--[-1-->");
				const dSize = isSelected ? 7 : 5.5;
				$$renderer.push(`<polygon${attr("points", `${stringify(cx)},${stringify(cy - dSize)} ${stringify(cx + dSize)},${stringify(cy)} ${stringify(cx)},${stringify(cy + dSize)} ${stringify(cx - dSize)},${stringify(cy)}`)}${attr_class(`cursor-pointer transition-all duration-150 ${isSelected ? "fill-amber-500 stroke-white stroke-2 drop-shadow-sm" : "fill-amber-400 stroke-amber-600 stroke-[1.2] hover:scale-125 hover:fill-amber-500"}`)} role="button" tabindex="0"${attr("aria-label", `Sample ${stringify(pt.id)}: Class 1, x1=${stringify(pt.features[0])}, x2=${stringify(pt.features[1])}, split=${stringify(splitSub)}`)}></polygon>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></g></svg> `);
		if (hoveredPoint() || selectedPoint()) {
			$$renderer.push("<!--[0-->");
			const activePt = hoveredPoint() || selectedPoint();
			const splitName = splitMap().get(activePt.id) || "train";
			$$renderer.push(`<div class="pointer-events-none absolute bottom-2 left-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-xs shadow-md backdrop-blur-xs"><span${attr_class(`inline-block h-2.5 w-2.5 rounded-full ${activePt.label === 0 ? "bg-blue-500 ring-2 ring-blue-300" : "bg-amber-400 ring-2 ring-amber-300"}`)}></span> <span class="font-mono font-semibold text-slate-800">${escape_html(activePt.id)}</span> <span class="text-slate-400">•</span> <span class="text-slate-600">[${escape_html(metadata().featureSymbols[0])}: <b>${escape_html(activePt.features[0])}</b>, ${escape_html(metadata().featureSymbols[1])}: <b>${escape_html(activePt.features[1])}</b>]</span> <span class="text-slate-400">•</span> <span${attr_class(`font-semibold ${activePt.label === 0 ? "text-blue-700" : "text-amber-700"}`)}>${escape_html(metadata().classLabels[activePt.label])}</span> <span class="py-0.2 rounded bg-slate-100 px-1 text-[10px] font-medium text-slate-500 uppercase">${escape_html(splitName)}</span></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="mt-3 flex w-full flex-wrap items-center justify-between border-t border-slate-100 pt-3 text-xs"><div class="flex items-center gap-4"><div class="flex items-center gap-1.5"><span class="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-white"></span> <span class="font-medium text-slate-700">● ${escape_html(metadata().classLabels[0])}</span></div> <div class="flex items-center gap-1.5"><span class="flex h-3 w-3 rotate-45 items-center justify-center bg-amber-400"></span> <span class="font-medium text-slate-700">◆ ${escape_html(metadata().classLabels[1])}</span></div></div> <div class="text-[11px] text-slate-400">Filtered: <span class="font-semibold text-slate-600 capitalize">${escape_html(activeSubset())}</span> set</div></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetInspector.svelte
function DatasetInspector($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const metadata = derived(() => datasetExplorerStore.metadata);
		const selectedPoint = derived(() => datasetExplorerStore.selectedPoint);
		const hoveredPoint = derived(() => datasetExplorerStore.hoveredPoint);
		const splitMap = derived(() => datasetExplorerStore.splitMap);
		const activePoint = derived(() => selectedPoint() || hoveredPoint());
		const splitSub = derived(() => activePoint() ? splitMap().get(activePoint().id) || "train" : null);
		$$renderer.push(`<div class="space-y-4"><div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
		Crosshair($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Sample Inspector</h3></div> `);
		if (selectedPoint()) {
			$$renderer.push(`<!--[0--><button type="button" class="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600" title="Clear point selection">`);
			X($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Deselect</span></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (activePoint()) $$renderer.push(`<!--[0--><div class="mt-4 space-y-3"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><span${attr_class(`flex h-4 w-4 items-center justify-center rounded-full ${activePoint().label === 0 ? "bg-blue-500" : "bg-amber-400"}`)}></span> <span class="font-mono text-sm font-semibold text-slate-900">${escape_html(activePoint().id)}</span></div> <span${attr_class(`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${splitSub() === "train" ? "border border-blue-200 bg-blue-50 text-blue-700" : splitSub() === "validation" ? "border border-amber-200 bg-amber-50 text-amber-700" : "border border-emerald-200 bg-emerald-50 text-emerald-700"}`)}>${escape_html(splitSub())} Set</span></div> <div class="grid grid-cols-2 gap-2"><div class="rounded-xl border border-slate-100 bg-slate-50 p-2.5"><div class="text-[11px] font-medium text-slate-500">${escape_html(metadata().featureSymbols[0])} (${escape_html(metadata().featureNames[0])})</div> <div class="mt-1 font-mono text-base font-semibold text-slate-800">${escape_html(activePoint().features[0].toFixed(4))}</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-2.5"><div class="text-[11px] font-medium text-slate-500">${escape_html(metadata().featureSymbols[1])} (${escape_html(metadata().featureNames[1])})</div> <div class="mt-1 font-mono text-base font-semibold text-slate-800">${escape_html(activePoint().features[1].toFixed(4))}</div></div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3"><div class="text-[11px] font-medium text-slate-500">Target Classification Label (y)</div> <div class="mt-1 flex items-center justify-between"><span${attr_class(`text-sm font-semibold ${activePoint().label === 0 ? "text-blue-700" : "text-amber-700"}`)}>${escape_html(metadata().classLabels[activePoint().label])}</span> <span class="font-mono text-xs font-semibold text-slate-400">Label Value: ${escape_html(activePoint().label)}</span></div></div></div>`);
		else {
			$$renderer.push(`<!--[-1--><div class="py-6 text-center">`);
			Circle_question_mark($$renderer, { class: "mx-auto h-7 w-7 text-slate-300" });
			$$renderer.push(`<!----> <h4 class="mt-2 text-xs font-semibold text-slate-700">No Point Selected</h4> <p class="mx-auto mt-1 max-w-xs text-[11px] text-slate-400">Hover over or click any circle or diamond on the scatter plot to inspect its coordinates
          and label.</p></div>`);
		}
		$$renderer.push(`<!--]--></div> <div class="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-2xs"><div class="flex items-center gap-2 border-b border-slate-100 pb-3">`);
		Square_function($$renderer, { class: "h-4 w-4 text-indigo-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Ground Truth Rule</h3></div> <div class="mt-3 space-y-2"><p class="rounded-xl border border-indigo-100 bg-indigo-50/70 p-2.5 font-mono text-xs font-semibold text-indigo-900">${escape_html(metadata().mathematicalRule)}</p> <p class="text-xs leading-relaxed text-slate-600">${escape_html(metadata().longDescription)}</p></div></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetSplitPanel.svelte
function DatasetSplitPanel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const split = derived(() => datasetExplorerStore.split);
		const ratios = derived(() => datasetExplorerStore.splitRatios);
		const presetSplits = [
			{
				label: "Standard (70 / 15 / 15)",
				train: .7,
				val: .15,
				test: .15
			},
			{
				label: "Heavy Train (80 / 10 / 10)",
				train: .8,
				val: .1,
				test: .1
			},
			{
				label: "Balanced (60 / 20 / 20)",
				train: .6,
				val: .2,
				test: .2
			}
		];
		const trainPercent = derived(() => Math.round(ratios().train * 100));
		const valPercent = derived(() => Math.round(ratios().validation * 100));
		const testPercent = derived(() => Math.round(ratios().test * 100));
		$$renderer.push(`<div class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-2">`);
		Split($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Dataset Partitioning (Train / Val / Test)</h3></div> <div class="flex flex-wrap items-center gap-1.5"><!--[-->`);
		const each_array = ensure_array_like(presetSplits);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let preset = each_array[$$index];
			const isActive = Math.abs(ratios().train - preset.train) < .01 && Math.abs(ratios().validation - preset.val) < .01;
			$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${isActive ? "bg-blue-600 text-white shadow-2xs" : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>${escape_html(preset.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="space-y-2"><div class="flex justify-between text-xs font-semibold"><span class="text-blue-700">Train (${escape_html(trainPercent())}%)</span> <span class="text-amber-700">Validation (${escape_html(valPercent())}%)</span> <span class="text-emerald-700">Test (${escape_html(testPercent())}%)</span></div> <div class="flex h-5 w-full overflow-hidden rounded-xl bg-slate-100 p-0.5 ring-1 ring-slate-200"><div class="flex items-center justify-center rounded-l-lg bg-blue-600 text-[10px] font-semibold text-white transition-all duration-300"${attr_style(`width: ${stringify(trainPercent())}%`)}>${escape_html(split().counts.train)}</div> <div class="flex items-center justify-center bg-amber-500 text-[10px] font-semibold text-white transition-all duration-300"${attr_style(`width: ${stringify(valPercent())}%`)}>${escape_html(split().counts.validation)}</div> <div class="flex items-center justify-center rounded-r-lg bg-emerald-600 text-[10px] font-semibold text-white transition-all duration-300"${attr_style(`width: ${stringify(testPercent())}%`)}>${escape_html(split().counts.test)}</div></div> <div class="flex justify-between font-mono text-[11px] text-slate-400"><span>${escape_html(split().counts.train)} samples</span> <span>${escape_html(split().counts.validation)} samples</span> <span>${escape_html(split().counts.test)} samples</span></div></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-3"><div class="rounded-xl border border-blue-100 bg-blue-50/40 p-3.5"><div class="flex items-center gap-1.5 text-xs font-semibold text-blue-950"><span class="flex h-2 w-2 rounded-full bg-blue-600"></span> ${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.train.title)}</div> <p class="mt-2 text-xs leading-relaxed text-blue-900">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.train.role)}</p> <div class="mt-2 text-[11px] font-medium text-blue-700/80 italic">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.train.analogy)}</div></div> <div class="rounded-xl border border-amber-100 bg-amber-50/40 p-3.5"><div class="flex items-center gap-1.5 text-xs font-semibold text-amber-950"><span class="flex h-2 w-2 rounded-full bg-amber-500"></span> ${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.title)}</div> <p class="mt-2 text-xs leading-relaxed text-amber-900">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.role)}</p> <div class="mt-2 text-[11px] font-medium text-amber-700/80 italic">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.analogy)}</div></div> <div class="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3.5"><div class="flex items-center gap-1.5 text-xs font-semibold text-emerald-950"><span class="flex h-2 w-2 rounded-full bg-emerald-600"></span> ${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.test.title)}</div> <p class="mt-2 text-xs leading-relaxed text-emerald-900">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.test.role)}</p> <div class="mt-2 text-[11px] font-medium text-emerald-700/80 italic">${escape_html(SPLIT_EDUCATIONAL_DESCRIPTIONS.test.analogy)}</div></div></div></div>`);
	});
}
// src/lib/features/training-lab/training-lab-state.svelte.ts
var TRAINING_ARCHITECTURE_PRESETS = [
	{
		id: "xor-mlp-sigmoid",
		name: "XOR Benchmark Solver (2-4-1 Sigmoid)",
		description: "1 hidden layer with 4 sigmoid neurons. Proven to reliably solve XOR non-linear separation.",
		defaultLearningRate: .8,
		defaultEpochs: 250,
		layers: [
			{
				id: "l0",
				type: "input",
				neuronCount: 2,
				activation: "linear",
				label: "Inputs"
			},
			{
				id: "l1",
				type: "hidden",
				neuronCount: 4,
				activation: "sigmoid",
				label: "Hidden Layer"
			},
			{
				id: "l2",
				type: "output",
				neuronCount: 1,
				activation: "sigmoid",
				label: "Output"
			}
		]
	},
	{
		id: "xor-mlp-relu",
		name: "Fast ReLU Learner (2-4-1 ReLU)",
		description: "Uses ReLU activations in the hidden layer with He initialisation for faster gradient flow.",
		defaultLearningRate: .2,
		defaultEpochs: 200,
		layers: [
			{
				id: "l0",
				type: "input",
				neuronCount: 2,
				activation: "linear",
				label: "Inputs"
			},
			{
				id: "l1",
				type: "hidden",
				neuronCount: 4,
				activation: "relu",
				label: "Hidden Layer"
			},
			{
				id: "l2",
				type: "output",
				neuronCount: 1,
				activation: "sigmoid",
				label: "Output"
			}
		]
	},
	{
		id: "deep-mlp",
		name: "Deep Two-Layer Network (2-4-3-1)",
		description: "Two dense hidden layers for highly complex non-linear geometry like concentric circles and spirals.",
		defaultLearningRate: .5,
		defaultEpochs: 300,
		layers: [
			{
				id: "l0",
				type: "input",
				neuronCount: 2,
				activation: "linear",
				label: "Inputs"
			},
			{
				id: "l1",
				type: "hidden",
				neuronCount: 4,
				activation: "sigmoid",
				label: "Hidden 1"
			},
			{
				id: "l2",
				type: "hidden",
				neuronCount: 3,
				activation: "sigmoid",
				label: "Hidden 2"
			},
			{
				id: "l3",
				type: "output",
				neuronCount: 1,
				activation: "sigmoid",
				label: "Output"
			}
		]
	},
	{
		id: "linear-perceptron",
		name: "Single Linear Neuron (2-1 Perceptron)",
		description: "No hidden layers. Demonstrates linear decision boundaries. Solves linearly separable data but cannot solve XOR.",
		defaultLearningRate: .3,
		defaultEpochs: 100,
		layers: [{
			id: "l0",
			type: "input",
			neuronCount: 2,
			activation: "linear",
			label: "Inputs"
		}, {
			id: "l1",
			type: "output",
			neuronCount: 1,
			activation: "sigmoid",
			label: "Output"
		}]
	}
];
var TrainingLabStore = class {
	selectedPresetId = "xor-mlp-sigmoid";
	layers = TRAINING_ARCHITECTURE_PRESETS[0].layers;
	learningRate = .8;
	totalEpochs = 250;
	lossFunction = "binary-cross-entropy";
	seed = 101;
	speed = "normal";
	currentEpoch = 0;
	status = "idle";
	history = [];
	selectedPredictionId = null;
	initialState = {
		layers: TRAINING_ARCHITECTURE_PRESETS[0].layers,
		weights: [],
		biases: [],
		inputs: [0, 0]
	};
	currentState = {
		layers: TRAINING_ARCHITECTURE_PRESETS[0].layers,
		weights: [],
		biases: [],
		inputs: [0, 0]
	};
	decisionGrid = null;
	animationTimer = null;
	constructor() {
		this.resetParameters();
		datasetExplorerStore.onDatasetChange(() => {
			this.resetParameters();
		});
	}
	#trainData = derived(() => datasetExplorerStore.split.train);
	get trainData() {
		return this.#trainData();
	}
	set trainData($$value) {
		return this.#trainData($$value);
	}
	#valData = derived(() => datasetExplorerStore.split.validation);
	get valData() {
		return this.#valData();
	}
	set valData($$value) {
		return this.#valData($$value);
	}
	#testData = derived(() => datasetExplorerStore.split.test);
	get testData() {
		return this.#testData();
	}
	set testData($$value) {
		return this.#testData($$value);
	}
	#latestMetrics = derived(() => {
		if (this.history.length === 0) return {
			epoch: 0,
			trainLoss: 0,
			valLoss: 0,
			trainAccuracy: 0,
			valAccuracy: 0,
			learningRate: this.learningRate
		};
		return this.history[this.history.length - 1];
	});
	get latestMetrics() {
		return this.#latestMetrics();
	}
	set latestMetrics($$value) {
		return this.#latestMetrics($$value);
	}
	#predictions = derived(() => {
		if (this.currentState.weights.length === 0 || this.trainData.length === 0) return [];
		return evaluateDataset(this.currentState, this.trainData, this.lossFunction).predictions;
	});
	get predictions() {
		return this.#predictions();
	}
	set predictions($$value) {
		return this.#predictions($$value);
	}
	#valPredictions = derived(() => {
		if (this.currentState.weights.length === 0 || this.valData.length === 0) return [];
		return evaluateDataset(this.currentState, this.valData, this.lossFunction).predictions;
	});
	get valPredictions() {
		return this.#valPredictions();
	}
	set valPredictions($$value) {
		return this.#valPredictions($$value);
	}
	#allPredictions = derived(() => [...this.predictions, ...this.valPredictions]);
	get allPredictions() {
		return this.#allPredictions();
	}
	set allPredictions($$value) {
		return this.#allPredictions($$value);
	}
	#selectedPrediction = derived(() => {
		if (!this.selectedPredictionId) return null;
		return this.allPredictions.find((p) => p.id === this.selectedPredictionId) ?? null;
	});
	get selectedPrediction() {
		return this.#selectedPrediction();
	}
	set selectedPrediction($$value) {
		return this.#selectedPrediction($$value);
	}
	resetParameters() {
		this.stopAnimation();
		const { weights, biases } = initializeNetworkParameters(this.layers, this.seed);
		const baseState = {
			layers: this.layers,
			weights,
			biases,
			inputs: [0, 0]
		};
		this.initialState = JSON.parse(JSON.stringify(baseState));
		this.currentState = JSON.parse(JSON.stringify(baseState));
		this.currentEpoch = 0;
		this.status = "idle";
		this.history = [];
		this.selectedPredictionId = null;
		if (this.trainData.length > 0) {
			const trainEval = evaluateDataset(this.currentState, this.trainData, this.lossFunction);
			const valEval = evaluateDataset(this.currentState, this.valData, this.lossFunction);
			this.history = [{
				epoch: 0,
				trainLoss: trainEval.loss,
				valLoss: valEval.loss,
				trainAccuracy: trainEval.accuracy,
				valAccuracy: valEval.accuracy,
				learningRate: this.learningRate
			}];
			this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 26);
		}
	}
	loadPreset(presetId) {
		const preset = TRAINING_ARCHITECTURE_PRESETS.find((p) => p.id === presetId);
		if (!preset) return;
		this.selectedPresetId = preset.id;
		this.layers = JSON.parse(JSON.stringify(preset.layers));
		this.learningRate = preset.defaultLearningRate;
		this.totalEpochs = preset.defaultEpochs;
		this.resetParameters();
	}
	setLearningRate(lr) {
		if (Number.isFinite(lr) && lr > 0) this.learningRate = Math.round(lr * 100) / 100;
	}
	setTotalEpochs(epochs) {
		if (Number.isInteger(epochs)) this.totalEpochs = Math.min(1e3, Math.max(10, epochs));
	}
	setSeed(newSeed) {
		if (Number.isFinite(newSeed)) {
			this.seed = Math.floor(Math.abs(newSeed)) || 1;
			this.resetParameters();
		}
	}
	shuffleSeed() {
		this.seed = Math.floor(Math.random() * 9e4) + 100;
		this.resetParameters();
	}
	/**
	* Performs exactly one epoch step of gradient descent.
	*/
	stepOnce() {
		if (this.currentEpoch >= this.totalEpochs) {
			this.status = "completed";
			return;
		}
		if (this.trainData.length === 0) return;
		const nextEpoch = this.currentEpoch + 1;
		const config = {
			learningRate: this.learningRate,
			epochs: 1,
			lossFunction: this.lossFunction,
			seed: this.seed
		};
		const stepResult = stepEpoch(this.currentState, this.trainData, this.valData, config, nextEpoch);
		this.currentState = stepResult.nextState;
		this.currentEpoch = nextEpoch;
		this.history = [...this.history, stepResult.metrics];
		this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 26);
		if (this.currentEpoch >= this.totalEpochs) {
			this.status = "completed";
			this.stopAnimation();
		}
	}
	/**
	* Starts or resumes training loop.
	*/
	startTraining() {
		if (this.currentEpoch >= this.totalEpochs) this.resetParameters();
		this.status = "running";
		this.runAnimationLoop();
	}
	pauseTraining() {
		this.status = "paused";
		this.stopAnimation();
		this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 28);
	}
	stopAnimation() {
		if (this.animationTimer !== null) {
			clearInterval(this.animationTimer);
			this.animationTimer = null;
		}
	}
	runAnimationLoop() {
		this.stopAnimation();
		let intervalMs = 20;
		let stepsPerTick = 1;
		if (this.speed === "slow") {
			intervalMs = 120;
			stepsPerTick = 1;
		} else if (this.speed === "normal") {
			intervalMs = 30;
			stepsPerTick = 2;
		} else if (this.speed === "fast") {
			intervalMs = 16;
			stepsPerTick = 5;
		}
		this.animationTimer = window.setInterval(() => {
			if (this.status !== "running") {
				this.stopAnimation();
				return;
			}
			for (let s = 0; s < stepsPerTick; s++) {
				if (this.currentEpoch >= this.totalEpochs) {
					this.status = "completed";
					this.stopAnimation();
					this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 28);
					return;
				}
				const nextEpoch = this.currentEpoch + 1;
				const config = {
					learningRate: this.learningRate,
					epochs: 1,
					lossFunction: this.lossFunction,
					seed: this.seed
				};
				const stepResult = stepEpoch(this.currentState, this.trainData, this.valData, config, nextEpoch);
				this.currentState = stepResult.nextState;
				this.currentEpoch = nextEpoch;
				this.history = [...this.history, stepResult.metrics];
			}
			if (this.currentEpoch % 6 === 0 || this.currentEpoch >= this.totalEpochs) this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 24);
		}, intervalMs);
	}
	selectPrediction(prediction) {
		this.selectedPredictionId = prediction?.id ?? null;
	}
};
var trainingLabStore = new TrainingLabStore();
// src/lib/features/training-lab/TrainingHyperparametersConfig.svelte
function TrainingHyperparametersConfig($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const selectedPresetId = derived(() => trainingLabStore.selectedPresetId);
		const learningRate = derived(() => trainingLabStore.learningRate);
		const totalEpochs = derived(() => trainingLabStore.totalEpochs);
		const lossFunction = derived(() => trainingLabStore.lossFunction);
		const status = derived(() => trainingLabStore.status);
		const layers = derived(() => trainingLabStore.layers);
		const isTraining = derived(() => status() === "running");
		$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
		Sliders_vertical($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Network &amp; Training Configuration</h3></div> <span class="text-xs font-medium text-slate-400">Architecture: ${escape_html(layers().map((l) => l.neuronCount).join(" → "))}</span></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"><div class="space-y-1.5"><label for="arch-preset-select" class="block text-xs font-semibold text-slate-700">Architecture Preset</label> `);
		$$renderer.select({
			id: "arch-preset-select",
			disabled: isTraining(),
			value: selectedPresetId(),
			onchange: (e) => trainingLabStore.loadPreset(e.currentTarget.value),
			class: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none disabled:opacity-50"
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(TRAINING_ARCHITECTURE_PRESETS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let preset = each_array[$$index];
				$$renderer.option({ value: preset.id }, ($$renderer) => {
					$$renderer.push(`${escape_html(preset.name)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
		});
		$$renderer.push(`</div> <div class="space-y-1.5"><div class="flex items-center justify-between text-xs"><label for="lr-slider" class="font-semibold text-slate-700">Learning Rate (η): <b class="font-mono text-blue-700">${escape_html(learningRate())}</b></label></div> <input id="lr-slider" type="range" min="0.05" max="1.5" step="0.05"${attr("disabled", isTraining(), true)}${attr("value", learningRate())} class="h-1.5 w-full cursor-pointer accent-blue-600 disabled:opacity-50"/> <div class="flex justify-between font-mono text-[10px] text-slate-400"><span>0.05 (Slow)</span> <span>1.5 (Aggressive)</span></div></div> <div class="space-y-1.5"><div class="flex items-center justify-between text-xs"><label for="epochs-slider" class="font-semibold text-slate-700">Total Epochs: <b class="font-mono text-blue-700">${escape_html(totalEpochs())}</b></label></div> <input id="epochs-slider" type="range" min="20" max="500" step="20"${attr("disabled", isTraining(), true)}${attr("value", totalEpochs())} class="h-1.5 w-full cursor-pointer accent-blue-600 disabled:opacity-50"/> <div class="flex justify-between font-mono text-[10px] text-slate-400"><span>20</span> <span>500 epochs</span></div></div> <div class="space-y-1.5"><label for="loss-fn-select" class="block text-xs font-semibold text-slate-700">Loss Function</label> `);
		$$renderer.select({
			id: "loss-fn-select",
			disabled: isTraining(),
			value: lossFunction(),
			onchange: (e) => {
				trainingLabStore.lossFunction = e.currentTarget.value;
				trainingLabStore.resetParameters();
			},
			class: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none disabled:opacity-50"
		}, ($$renderer) => {
			$$renderer.option({ value: "binary-cross-entropy" }, ($$renderer) => {
				$$renderer.push(`Binary Cross-Entropy (Recommended)`);
			});
			$$renderer.option({ value: "mean-squared-error" }, ($$renderer) => {
				$$renderer.push(`Mean Squared Error (MSE)`);
			});
		});
		$$renderer.push(`</div></div> <div class="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/40 p-3 text-xs text-blue-900">`);
		Circle_question_mark($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-blue-600" });
		$$renderer.push(`<!----> <p class="text-[11px] leading-relaxed"><b>Recommended for XOR:</b> Use <b>${escape_html(TRAINING_ARCHITECTURE_PRESETS[0].name)}</b> with <b>η = 0.8</b> and <b>250 epochs</b>. A single linear perceptron cannot separate XOR diagonal clusters, but 4
      hidden neurons bend the decision boundary smoothly around the quadrant points.</p></div></div>`);
	});
}
// src/lib/features/training-lab/TrainingControlsPanel.svelte
function TrainingControlsPanel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { oninspectparams } = $$props;
		const currentEpoch = derived(() => trainingLabStore.currentEpoch);
		const totalEpochs = derived(() => trainingLabStore.totalEpochs);
		const status = derived(() => trainingLabStore.status);
		const metrics = derived(() => trainingLabStore.latestMetrics);
		const speed = derived(() => trainingLabStore.speed);
		const lossShortLabel = derived(() => trainingLabStore.lossFunction === "binary-cross-entropy" ? "BCE" : "MSE");
		const progressPercent = derived(() => totalEpochs() > 0 ? Math.round(currentEpoch() / totalEpochs() * 100) : 0);
		const speeds = [
			{
				id: "slow",
				label: "Slow (Step)"
			},
			{
				id: "normal",
				label: "Normal"
			},
			{
				id: "fast",
				label: "Fast (Turbo)"
			}
		];
		$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div class="flex flex-wrap items-center gap-2">`);
		if (status() === "running") {
			$$renderer.push(`<!--[0--><button type="button" class="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-600 active:scale-95">`);
			Pause($$renderer, { class: "h-4 w-4 fill-white" });
			$$renderer.push(`<!----> <span>Pause Training</span></button>`);
		} else {
			$$renderer.push(`<!--[-1--><button type="button" class="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-95">`);
			Play($$renderer, { class: "h-4 w-4 fill-white" });
			$$renderer.push(`<!----> <span>${escape_html(currentEpoch() > 0 && status() === "paused" ? "Resume Training" : "Start Training")}</span></button>`);
		}
		$$renderer.push(`<!--]--> <button type="button"${attr("disabled", status() === "running" || currentEpoch() >= totalEpochs(), true)} class="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40" title="Advance training by exactly 1 epoch">`);
		Step_forward($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Step 1 Epoch</span></button> <button type="button" class="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" title="Reset parameters to initial weights">`);
		Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Reset</span></button> <button type="button" class="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50" title="Randomize initial parameter weights">`);
		Dices($$renderer, { class: "h-3.5 w-3.5 text-blue-600" });
		$$renderer.push(`<!----> <span>Shuffle Seed</span></button> `);
		if (oninspectparams) {
			$$renderer.push(`<!--[0--><button type="button" class="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50" title="Inspect weight and bias parameter values">`);
			Sliders_vertical($$renderer, { class: "h-3.5 w-3.5 text-indigo-600" });
			$$renderer.push(`<!----> <span>Inspect Parameters</span></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="flex items-center gap-2"><div class="flex items-center gap-1 text-xs font-semibold text-slate-500">`);
		Gauge($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Speed:</span></div> <div class="flex rounded-xl bg-slate-100 p-0.5 text-xs font-medium"><!--[-->`);
		const each_array = ensure_array_like(speeds);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let s = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-2.5 py-1 transition ${speed() === s.id ? "bg-white font-semibold text-slate-900 shadow-2xs" : "text-slate-500 hover:text-slate-800"}`)}>${escape_html(s.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div></div> <div class="space-y-1.5"><div class="flex items-center justify-between text-xs"><div class="flex items-center gap-2"><span class="font-semibold text-slate-800">Epoch ${escape_html(currentEpoch())} <span class="font-normal text-slate-400">/ ${escape_html(totalEpochs())}</span></span> <span${attr_class(`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${status() === "running" ? "animate-pulse bg-blue-100 text-blue-800" : status() === "completed" ? "bg-emerald-100 text-emerald-800" : status() === "paused" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`)}>${escape_html(status())}</span></div> <span class="font-mono font-semibold text-slate-500">${escape_html(progressPercent())}%</span></div> <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200/70"><div class="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-150"${attr_style(`width: ${stringify(progressPercent())}%`)}></div></div></div> <div class="grid grid-cols-2 gap-3 sm:grid-cols-4"><div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3"><div class="text-[11px] font-medium text-slate-500">Training Loss (${escape_html(lossShortLabel())})</div> <div class="mt-1 font-mono text-base font-semibold text-blue-700">${escape_html(metrics().trainLoss.toFixed(4))}</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3"><div class="text-[11px] font-medium text-slate-500">Validation Loss (${escape_html(lossShortLabel())})</div> <div class="mt-1 font-mono text-base font-semibold text-amber-700">${escape_html(metrics().valLoss.toFixed(4))}</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3"><div class="text-[11px] font-medium text-slate-500">Training Accuracy</div> <div class="mt-1 font-mono text-base font-semibold text-blue-900">${escape_html((metrics().trainAccuracy * 100).toFixed(1))}%</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3"><div class="text-[11px] font-medium text-slate-500">Validation Accuracy</div> <div class="mt-1 font-mono text-base font-semibold text-emerald-700">${escape_html((metrics().valAccuracy * 100).toFixed(1))}%</div></div></div></div>`);
	});
}
// src/lib/features/training-lab/TrainingMetricsCharts.svelte
function TrainingMetricsCharts($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const history = derived(() => trainingLabStore.history);
		const totalEpochs = derived(() => trainingLabStore.totalEpochs);
		const padLeft = 40;
		const padTop = 15;
		const plotW = 385;
		const plotH = 135;
		const maxEpoch = derived(() => Math.max(totalEpochs(), history().length - 1, 1));
		const maxLoss = derived(() => {
			let m = .5;
			for (const h of history()) {
				if (h.trainLoss > m) m = h.trainLoss;
				if (h.valLoss > m) m = h.valLoss;
			}
			return Math.ceil(m * 1.2 * 10) / 10;
		});
		const lossTrainPoints = derived(() => {
			if (history().length === 0) return "";
			return history().map((h) => {
				const x = padLeft + h.epoch / maxEpoch() * plotW;
				const y = 150 - Math.min(h.trainLoss, maxLoss()) / maxLoss() * plotH;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		});
		const lossValPoints = derived(() => {
			if (history().length === 0) return "";
			return history().map((h) => {
				const x = padLeft + h.epoch / maxEpoch() * plotW;
				const y = 150 - Math.min(h.valLoss, maxLoss()) / maxLoss() * plotH;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		});
		const accTrainPoints = derived(() => {
			if (history().length === 0) return "";
			return history().map((h) => {
				const x = padLeft + h.epoch / maxEpoch() * plotW;
				const y = 150 - h.trainAccuracy * plotH;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		});
		const accValPoints = derived(() => {
			if (history().length === 0) return "";
			return history().map((h) => {
				const x = padLeft + h.epoch / maxEpoch() * plotW;
				const y = 150 - h.valAccuracy * plotH;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		});
		$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
		Chart_line($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Live Training Performance Metrics</h3></div> <span class="text-xs text-slate-400">Recorded over <b class="font-mono text-slate-700">${escape_html(history().length)}</b> checkpoints</span></div> <div class="grid grid-cols-1 gap-6 lg:grid-cols-2"><div class="space-y-2"><div class="flex items-center justify-between text-xs"><span class="font-semibold text-slate-700">Loss Curve (Prediction Error)</span> <div class="flex items-center gap-3"><span class="flex items-center gap-1 text-[11px] font-semibold text-blue-600"><span class="h-2 w-2 rounded-full bg-blue-600"></span> Train Loss</span> <span class="flex items-center gap-1 text-[11px] font-semibold text-amber-600"><span class="h-2 w-2 rounded-full bg-amber-500"></span> Val Loss</span></div></div> <div class="relative rounded-xl border border-slate-100 bg-slate-50/60 p-2"><svg viewBox="0 0 440 180" class="h-auto w-full overflow-visible select-none" role="img" aria-label="Training and validation loss curve over epochs"><!--[-->`);
		const each_array = ensure_array_like([
			0,
			.25,
			.5,
			.75,
			1
		]);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let frac = each_array[$$index];
			const y = 150 - frac * plotH;
			$$renderer.push(`<line${attr("x1", padLeft)}${attr("y1", y)}${attr("x2", 425)}${attr("y2", y)} class="stroke-slate-200" stroke-width="1" stroke-dasharray="2 2"></line><text${attr("x", 34)}${attr("y", y)} dy="4" text-anchor="end" class="fill-slate-400 font-mono text-[9px]">${escape_html((frac * maxLoss()).toFixed(2))}</text>`);
		}
		$$renderer.push(`<!--]--><line${attr("x1", padLeft)}${attr("y1", padTop)}${attr("x2", padLeft)}${attr("y2", 150)} class="stroke-slate-300" stroke-width="1.5"></line><line${attr("x1", padLeft)}${attr("y1", 150)}${attr("x2", 425)}${attr("y2", 150)} class="stroke-slate-300" stroke-width="1.5"></line><text${attr("x", 425)}${attr("y", 170)} text-anchor="end" class="fill-slate-400 font-mono text-[10px]">Epoch ${escape_html(totalEpochs())}</text>`);
		if (lossTrainPoints()) $$renderer.push(`<!--[0--><polyline${attr("points", lossTrainPoints())} fill="none" class="stroke-blue-600" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></polyline>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		if (lossValPoints()) $$renderer.push(`<!--[0--><polyline${attr("points", lossValPoints())} fill="none" class="stroke-amber-500" stroke-width="2" stroke-dasharray="4 2" stroke-linecap="round" stroke-linejoin="round"></polyline>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></svg></div> <p class="text-[11px] text-slate-500">Loss measures error: <b>Lower is better</b>. Watch training and validation loss decline
        together.</p></div> <div class="space-y-2"><div class="flex items-center justify-between text-xs"><span class="font-semibold text-slate-700">Classification Accuracy Curve</span> <div class="flex items-center gap-3"><span class="flex items-center gap-1 text-[11px] font-semibold text-blue-900"><span class="h-2 w-2 rounded-full bg-blue-800"></span> Train Acc</span> <span class="flex items-center gap-1 text-[11px] font-semibold text-emerald-600"><span class="h-2 w-2 rounded-full bg-emerald-600"></span> Val Acc</span></div></div> <div class="relative rounded-xl border border-slate-100 bg-slate-50/60 p-2"><svg viewBox="0 0 440 180" class="h-auto w-full overflow-visible select-none" role="img" aria-label="Training and validation accuracy curve over epochs"><!--[-->`);
		const each_array_1 = ensure_array_like([
			0,
			.25,
			.5,
			.75,
			1
		]);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let frac = each_array_1[$$index_1];
			const y = 150 - frac * plotH;
			$$renderer.push(`<line${attr("x1", padLeft)}${attr("y1", y)}${attr("x2", 425)}${attr("y2", y)} class="stroke-slate-200" stroke-width="1" stroke-dasharray="2 2"></line><text${attr("x", 34)}${attr("y", y)} dy="4" text-anchor="end" class="fill-slate-400 font-mono text-[9px]">${escape_html(Math.round(frac * 100))}%</text>`);
		}
		$$renderer.push(`<!--]--><line${attr("x1", padLeft)}${attr("y1", padTop)}${attr("x2", padLeft)}${attr("y2", 150)} class="stroke-slate-300" stroke-width="1.5"></line><line${attr("x1", padLeft)}${attr("y1", 150)}${attr("x2", 425)}${attr("y2", 150)} class="stroke-slate-300" stroke-width="1.5"></line><text${attr("x", 425)}${attr("y", 170)} text-anchor="end" class="fill-slate-400 font-mono text-[10px]">Epoch ${escape_html(totalEpochs())}</text>`);
		if (accTrainPoints()) $$renderer.push(`<!--[0--><polyline${attr("points", accTrainPoints())} fill="none" class="stroke-blue-800" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></polyline>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		if (accValPoints()) $$renderer.push(`<!--[0--><polyline${attr("points", accValPoints())} fill="none" class="stroke-emerald-600" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></svg></div> <p class="text-[11px] text-slate-500">Accuracy measures percentage of correct decisions: <b>Higher is better</b> (target is ≥ 95%).</p></div></div></div>`);
	});
}
// src/lib/features/training-lab/DecisionBoundaryCanvas.svelte
function DecisionBoundaryCanvas($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const decisionGrid = derived(() => trainingLabStore.decisionGrid);
		const trainData = derived(() => datasetExplorerStore.split.train);
		const valData = derived(() => datasetExplorerStore.split.validation);
		const selectedPrediction = derived(() => trainingLabStore.selectedPrediction);
		const metadata = derived(() => datasetExplorerStore.metadata);
		let zoomLevel = 1;
		const baseRange = 5.5;
		const currentRange = derived(() => baseRange / zoomLevel);
		const margin = 40;
		const plotW = 380;
		const plotH = 380;
		function toSvgX(x) {
			return margin + (x + currentRange()) / (currentRange() * 2) * plotW;
		}
		function toSvgY(y) {
			return 420 - (y + currentRange()) / (currentRange() * 2) * plotH;
		}
		const cellSize = derived(() => {
			if (!decisionGrid() || decisionGrid().resolution <= 1) return 15;
			return plotW / (decisionGrid().resolution - 1) * zoomLevel * 1.08;
		});
		$$renderer.push(`<div class="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"><div class="flex w-full items-center justify-between pb-3"><div class="flex items-center gap-2"><h3 class="text-sm font-semibold text-slate-800">Model Decision Boundary (${escape_html(metadata().featureSymbols[0])} vs ${escape_html(metadata().featureSymbols[1])})</h3></div> <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"><button type="button"${attr("disabled", false, true)} class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white disabled:opacity-40" title="Zoom In" aria-label="Zoom In">`);
		Zoom_in($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button> <button type="button"${attr("disabled", false, true)} class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white disabled:opacity-40" title="Zoom Out" aria-label="Zoom Out">`);
		Zoom_out($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button> <button type="button" class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white" title="Reset Zoom" aria-label="Reset Zoom">`);
		Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button></div></div> <div class="relative w-full max-w-[460px]"><svg viewBox="0 0 460 460" class="h-auto w-full touch-none overflow-hidden rounded-xl border border-slate-100 bg-slate-50 select-none" role="img" aria-label="Trained Neural Network Decision Boundary Canvas"><g class="decision-field">`);
		if (decisionGrid()) {
			$$renderer.push(`<!--[0--><!--[-->`);
			const each_array = ensure_array_like(decisionGrid().points);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let cell = each_array[$$index];
				const cx = toSvgX(cell.x);
				const cy = toSvgY(cell.y);
				const isClass1 = cell.probability >= .5;
				const confidence = Math.abs(cell.probability - .5) * 2;
				const fill = isClass1 ? `rgba(245, 158, 11, ${.08 + confidence * .28})` : `rgba(59, 130, 246, ${.08 + confidence * .28})`;
				$$renderer.push(`<rect${attr("x", cx - cellSize() / 2)}${attr("y", cy - cellSize() / 2)}${attr("width", cellSize())}${attr("height", cellSize())}${attr("fill", fill)}></rect>`);
			}
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></g><g class="stroke-slate-300" stroke-width="1.2"><line${attr("x1", margin)}${attr("y1", toSvgY(0))}${attr("x2", 420)}${attr("y2", toSvgY(0))}></line><line${attr("x1", toSvgX(0))}${attr("y1", margin)}${attr("x2", toSvgX(0))}${attr("y2", 420)}></line></g><g class="val-points opacity-80"><!--[-->`);
		const each_array_1 = ensure_array_like(valData());
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let pt = each_array_1[$$index_1];
			const cx = toSvgX(pt.features[0]);
			const cy = toSvgY(pt.features[1]);
			const isClass0 = pt.label === 0;
			const isSelected = selectedPrediction()?.id === pt.id;
			if (isSelected) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)} r="10" class="animate-pulse fill-blue-500/20 stroke-blue-600 stroke-2"></circle>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
			if (isClass0) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)}${attr("r", isSelected ? 6 : 4)} class="cursor-pointer fill-blue-300 stroke-blue-700 stroke-1" role="button" tabindex="0"${attr("aria-label", `Validation Sample ${stringify(pt.id)}: Class 0`)}></circle>`);
			else {
				$$renderer.push("<!--[-1-->");
				const d = isSelected ? 6.5 : 4.5;
				$$renderer.push(`<polygon${attr("points", `${stringify(cx)},${stringify(cy - d)} ${stringify(cx + d)},${stringify(cy)} ${stringify(cx)},${stringify(cy + d)} ${stringify(cx - d)},${stringify(cy)}`)} class="cursor-pointer fill-amber-200 stroke-amber-700 stroke-1" role="button" tabindex="0"${attr("aria-label", `Validation Sample ${stringify(pt.id)}: Class 1`)}></polygon>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></g><g class="train-points"><!--[-->`);
		const each_array_2 = ensure_array_like(trainData());
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let pt = each_array_2[$$index_2];
			const cx = toSvgX(pt.features[0]);
			const cy = toSvgY(pt.features[1]);
			const isClass0 = pt.label === 0;
			const isSelected = selectedPrediction()?.id === pt.id;
			if (isSelected) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)} r="10" class="animate-pulse fill-blue-500/20 stroke-blue-600 stroke-2"></circle>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
			if (isClass0) $$renderer.push(`<!--[0--><circle${attr("cx", cx)}${attr("cy", cy)}${attr("r", isSelected ? 6 : 4.5)}${attr_class(`cursor-pointer transition-transform hover:scale-125 ${isSelected ? "fill-blue-600 stroke-white stroke-2 drop-shadow-md" : "fill-blue-500 stroke-blue-800 stroke-[1.2]"}`)} role="button" tabindex="0"${attr("aria-label", `Training Sample ${stringify(pt.id)}: Class 0`)}></circle>`);
			else {
				$$renderer.push("<!--[-1-->");
				const d = isSelected ? 7 : 5.5;
				$$renderer.push(`<polygon${attr("points", `${stringify(cx)},${stringify(cy - d)} ${stringify(cx + d)},${stringify(cy)} ${stringify(cx)},${stringify(cy + d)} ${stringify(cx - d)},${stringify(cy)}`)}${attr_class(`cursor-pointer transition-transform hover:scale-125 ${isSelected ? "fill-amber-500 stroke-white stroke-2 drop-shadow-md" : "fill-amber-400 stroke-amber-800 stroke-[1.2]"}`)} role="button" tabindex="0"${attr("aria-label", `Training Sample ${stringify(pt.id)}: Class 1`)}></polygon>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></g></svg></div> <div class="mt-3 flex w-full flex-wrap items-center justify-between border-t border-slate-100 pt-3 text-xs"><div class="flex flex-wrap items-center gap-4"><div class="flex items-center gap-1.5"><span class="h-3 w-3 rounded border border-blue-400 bg-blue-100"></span> <span class="text-slate-600">Model Predicts Class 0</span></div> <div class="flex items-center gap-1.5"><span class="h-3 w-3 rounded border border-amber-400 bg-amber-100"></span> <span class="text-slate-600">Model Predicts Class 1</span></div> <div class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-blue-500"></span> <span class="h-2 w-2 rotate-45 bg-amber-400"></span> <span class="text-[11px] font-medium text-slate-500">Dataset Samples</span></div></div> <span class="text-[11px] text-slate-400">Grid: ${escape_html(decisionGrid()?.resolution ?? 26)}×${escape_html(decisionGrid()?.resolution ?? 26)} evaluations</span></div></div>`);
	});
}
// src/lib/features/training-lab/PredictionInspectionCard.svelte
function PredictionInspectionCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const selectedPrediction = derived(() => trainingLabStore.selectedPrediction);
		const metadata = derived(() => datasetExplorerStore.metadata);
		$$renderer.push(`<div class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs" data-testid="prediction-inspection-card"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div><h3 class="text-sm font-semibold text-slate-800">Sample Prediction Inspector</h3> <p class="text-xs text-slate-500">Inspect live mathematical outputs for individual data samples</p></div> `);
		if (selectedPrediction()) {
			$$renderer.push(`<!--[0--><button type="button" aria-label="Clear selection" class="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700">`);
			X($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (selectedPrediction()) {
			$$renderer.push("<!--[0-->");
			const pred = selectedPrediction();
			const isCorrect = pred.isCorrect;
			const probPct = Math.round(pred.predictedProbability * 1e3) / 10;
			$$renderer.push(`<div class="mt-4 space-y-4"><div${attr_class(`flex items-center justify-between rounded-xl p-3 ${isCorrect ? "border border-emerald-200 bg-emerald-50 text-emerald-900" : "border border-rose-200 bg-rose-50 text-rose-900"}`)}><div class="flex items-center gap-2">`);
			if (isCorrect) {
				$$renderer.push("<!--[0-->");
				Circle_check($$renderer, { class: "h-5 w-5 text-emerald-600" });
				$$renderer.push(`<!----> <div><div class="text-xs font-semibold">Accurate Classification</div> <div class="text-[11px] text-emerald-700">Model prediction matches actual label</div></div>`);
			} else {
				$$renderer.push("<!--[-1-->");
				Circle_x($$renderer, { class: "h-5 w-5 text-rose-600" });
				$$renderer.push(`<!----> <div><div class="text-xs font-semibold">Misclassified Sample</div> <div class="text-[11px] text-rose-700">Model prediction contradicts true ground label</div></div>`);
			}
			$$renderer.push(`<!--]--></div> <span${attr_class(`rounded-lg px-2.5 py-1 text-xs font-semibold ${isCorrect ? "bg-emerald-200/80 text-emerald-950" : "bg-rose-200/80 text-rose-950"}`)}>${escape_html(isCorrect ? "Correct" : "Error")}</span></div> <div class="grid grid-cols-2 gap-3"><div class="rounded-xl border border-slate-100 bg-slate-50/80 p-3"><span class="text-[11px] font-medium text-slate-500">${escape_html(metadata().featureNames[0])} (${escape_html(metadata().featureSymbols[0])})</span> <div class="mt-1 font-mono text-base font-semibold text-slate-800">${escape_html(pred.features[0].toFixed(4))}</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/80 p-3"><span class="text-[11px] font-medium text-slate-500">${escape_html(metadata().featureNames[1])} (${escape_html(metadata().featureSymbols[1])})</span> <div class="mt-1 font-mono text-base font-semibold text-slate-800">${escape_html(pred.features[1].toFixed(4))}</div></div></div> <div class="space-y-3 rounded-xl border border-slate-200 bg-white p-3"><div class="flex items-center justify-between text-xs"><span class="font-medium text-slate-600">True Ground Label (y):</span> <span${attr_class(`rounded-md px-2 py-0.5 font-mono font-semibold ${pred.actualLabel === 1 ? "bg-amber-100 text-amber-900" : "bg-blue-100 text-blue-900"}`)}>Class ${escape_html(pred.actualLabel)} (${escape_html(metadata().classLabels[pred.actualLabel] ?? `Class ${pred.actualLabel}`)})</span></div> <div class="flex items-center justify-between text-xs"><span class="font-medium text-slate-600">Predicted Class (ŷ):</span> <span${attr_class(`rounded-md px-2 py-0.5 font-mono font-semibold ${pred.predictedClass === 1 ? "bg-amber-100 text-amber-900" : "bg-blue-100 text-blue-900"}`)}>Class ${escape_html(pred.predictedClass)} (${escape_html(metadata().classLabels[pred.predictedClass] ?? `Class ${pred.predictedClass}`)})</span></div> <div class="space-y-1"><div class="flex items-center justify-between text-xs"><span class="font-medium text-slate-600">Output Probability P(y=1):</span> <span class="font-mono font-semibold text-slate-900">${escape_html(probPct)}% (${escape_html(pred.predictedProbability.toFixed(4))})</span></div> <div class="h-2 w-full overflow-hidden rounded-full bg-blue-100"><div class="h-full bg-amber-500 transition-all duration-300"${attr_style(`width: ${stringify(Math.max(0, Math.min(100, probPct)))}%`)}></div></div></div> <div class="flex items-center justify-between border-t border-slate-100 pt-2 text-xs"><span class="font-medium text-slate-600">Sample Loss L(y, ŷ):</span> <span class="font-mono font-semibold text-slate-900">${escape_html(pred.loss.toFixed(5))}</span></div></div></div>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="flex flex-col items-center justify-center py-8 text-center"><div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">`);
			Mouse_pointer_click($$renderer, { class: "h-6 w-6" });
			$$renderer.push(`<!----></div> <h4 class="mt-3 text-xs font-semibold text-slate-800">No Sample Selected</h4> <p class="mt-1 max-w-[240px] text-[11px] text-slate-500">Click any data circle on the 2D decision boundary plot to inspect its exact mathematical
        outputs and classification status.</p></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/features/training-lab/TrainingParameterDiffModal.svelte
function TrainingParameterDiffModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, onclose } = $$props;
		const initialState = derived(() => trainingLabStore.initialState);
		const currentState = derived(() => trainingLabStore.currentState);
		const currentEpoch = derived(() => trainingLabStore.currentEpoch);
		if (open) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="param-diff-title"><button type="button" aria-label="Close dialog backdrop" class="fixed inset-0 h-full w-full cursor-default"></button> <div class="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col rounded-3xl border border-slate-200 bg-white shadow-2xl"><div class="flex items-center justify-between border-b border-slate-100 p-5"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">`);
			Sliders_vertical($$renderer, { class: "h-5 w-5" });
			$$renderer.push(`<!----></div> <div><h3 id="param-diff-title" class="text-base font-semibold text-slate-800">Parameter Evolution &amp; Gradient Updates</h3> <p class="text-xs text-slate-500">Inspect how weights and biases shifted from Epoch 0 to Epoch ${escape_html(currentEpoch())}</p></div></div> <button type="button" aria-label="Close dialog" class="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800">`);
			X($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></button></div> <div class="flex-1 space-y-6 overflow-y-auto p-6"><div class="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs text-blue-950"><p class="leading-relaxed font-medium">During backpropagation, the gradient of the loss with respect to each weight
            (∂L/∂w) dictates the step taken by gradient descent: <span class="font-mono font-semibold">w ← w - η · (∂L/∂w)</span>. Below is the full mathematical record of how each parameter shifted.</p></div> <!--[-->`);
			const each_array = ensure_array_like(currentState().weights);
			for (let l = 0, $$length = each_array.length; l < $$length; l++) {
				let layerWeights = each_array[l];
				const layerBiases = currentState().biases[l] ?? [];
				const initLayerWeights = initialState().weights[l] ?? [];
				const initLayerBiases = initialState().biases[l] ?? [];
				const sourceLayer = currentState().layers[l];
				const targetLayer = currentState().layers[l + 1];
				$$renderer.push(`<div class="space-y-3 rounded-2xl border border-slate-200 p-4"><div class="flex items-center justify-between border-b border-slate-100 pb-2"><span class="text-xs font-semibold text-slate-800">Layer ${escape_html(l + 1)}: ${escape_html(sourceLayer?.label ?? `Layer ${l}`)} → ${escape_html(targetLayer?.label ?? `Layer ${l + 1}`)}</span> <span class="font-mono text-[11px] text-slate-500">${escape_html(layerWeights.length)} target neurons × ${escape_html(layerWeights[0]?.length ?? 0)} inputs</span></div> <div class="overflow-x-auto"><table class="w-full text-left text-xs"><thead><tr class="border-b border-slate-100 text-slate-400"><th class="py-2 font-medium">Parameter</th><th class="py-2 font-medium">Initial (Epoch 0)</th><th class="py-2 font-medium">Current (Epoch ${escape_html(currentEpoch())})</th><th class="py-2 font-medium">Δ Shift</th></tr></thead><tbody class="divide-y divide-slate-100 font-mono text-[11px]"><!--[-->`);
				const each_array_1 = ensure_array_like(layerWeights);
				for (let j = 0, $$length = each_array_1.length; j < $$length; j++) {
					let row = each_array_1[j];
					const bInit = initLayerBiases[j] ?? 0;
					const bCurr = layerBiases[j] ?? 0;
					const bDiff = bCurr - bInit;
					$$renderer.push(`<tr class="bg-slate-50/50"><td class="py-1.5 font-sans font-semibold text-slate-700">Bias b<sub>${escape_html(j + 1)}</sub></td><td class="py-1.5 text-slate-600">${escape_html(bInit.toFixed(4))}</td><td class="py-1.5 font-semibold text-slate-900">${escape_html(bCurr.toFixed(4))}</td><td${attr_class(`py-1.5 font-semibold ${bDiff >= 0 ? "text-emerald-600" : "text-rose-600"}`)}>${escape_html(bDiff >= 0 ? "+" : "")}${escape_html(bDiff.toFixed(4))}</td></tr> <!--[-->`);
					const each_array_2 = ensure_array_like(row);
					for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
						let wCurr = each_array_2[i];
						const wInit = initLayerWeights[j]?.[i] ?? 0;
						const wDiff = wCurr - wInit;
						$$renderer.push(`<tr><td class="py-1.5 pl-4 text-slate-600">Weight w<sub>${escape_html(j + 1)},${escape_html(i + 1)}</sub></td><td class="py-1.5 text-slate-500">${escape_html(wInit.toFixed(4))}</td><td class="py-1.5 text-slate-800">${escape_html(wCurr.toFixed(4))}</td><td${attr_class(`py-1.5 font-semibold ${wDiff >= 0 ? "text-emerald-600" : "text-rose-600"}`)}>${escape_html(wDiff >= 0 ? "+" : "")}${escape_html(wDiff.toFixed(4))}</td></tr>`);
					}
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--></tbody></table></div></div>`);
			}
			$$renderer.push(`<!--]--></div> <div class="flex items-center justify-end border-t border-slate-100 p-4"><button type="button" class="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800">Close Inspector</button></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { Chevron_left as _, TrainingControlsPanel as a, DatasetSplitPanel as c, DatasetControls as d, DatasetSelector as f, Chevron_right as g, Circle_question_mark as h, TrainingMetricsCharts as i, DatasetInspector as l, Sliders_vertical as m, PredictionInspectionCard as n, TrainingHyperparametersConfig as o, datasetExplorerStore as p, DecisionBoundaryCanvas as r, trainingLabStore as s, TrainingParameterDiffModal as t, DatasetScatterPlot as u, Chart_line as v, Activity as y };

//# sourceMappingURL=TrainingParameterDiffModal.js.map