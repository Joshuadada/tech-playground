import { l as spread_props, t as attr_class, u as stringify, y as escape_html } from "./server.js";
import { t as Icon } from "./Icon.js";
import { t as MascotPip } from "./MascotPip.js";
// node_modules/@lucide/svelte/dist/icons/dices.svelte
var __iconData$2 = {
	"name": "dices",
	"size": 24,
	"node": [
		["rect", {
			"width": "12",
			"height": "12",
			"x": "2",
			"y": "10",
			"rx": "2",
			"ry": "2"
		}],
		["path", { "d": "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" }],
		["path", { "d": "M6 18h.01" }],
		["path", { "d": "M10 14h.01" }],
		["path", { "d": "M15 6h.01" }],
		["path", { "d": "M18 9h.01" }]
	]
};
__iconData$2.node;
function Dices($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/gauge.svelte
var __iconData$1 = {
	"name": "gauge",
	"size": 24,
	"node": [["path", { "d": "m12 14 4-4" }], ["path", { "d": "M3.34 19a10 10 0 1 1 17.32 0" }]]
};
__iconData$1.node;
function Gauge($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/pause.svelte
var __iconData = {
	"name": "pause",
	"size": 24,
	"node": [["rect", {
		"x": "14",
		"y": "3",
		"width": "5",
		"height": "18",
		"rx": "1"
	}], ["rect", {
		"x": "5",
		"y": "3",
		"width": "5",
		"height": "18",
		"rx": "1"
	}]]
};
__iconData.node;
function Pause($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/illustrations/MascotSpeechScene.svelte
function MascotSpeechScene($$renderer, $$props) {
	const { mood = "explaining", speakerTag = "Pip says", headline, dialogue, accent = "blue" } = $$props;
	const accentStyles = {
		blue: "border-blue-200 bg-blue-50/60",
		purple: "border-purple-200 bg-purple-50/60",
		orange: "border-orange-200 bg-orange-50/60",
		green: "border-emerald-200 bg-emerald-50/60"
	};
	const tagStyles = {
		blue: "bg-blue-100 text-blue-800",
		purple: "bg-purple-100 text-purple-800",
		orange: "bg-orange-100 text-orange-800",
		green: "bg-emerald-100 text-emerald-800"
	};
	$$renderer.push(`<div${attr_class(`flex flex-col items-center gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5 ${stringify(accentStyles[accent])}`)}><div class="shrink-0">`);
	MascotPip($$renderer, {
		mood,
		size: "md"
	});
	$$renderer.push(`<!----></div> <div class="relative flex-1 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs"><span${attr_class(`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${stringify(tagStyles[accent])}`)}>${escape_html(speakerTag)}</span> <p class="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">${escape_html(headline)}</p> <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(dialogue)}</p></div></div>`);
}
// src/lib/engines/neural-network/activations.ts
/**
* Rectified Linear Unit (ReLU)
* f(z) = max(0, z)
*/
function relu(z) {
	if (Number.isNaN(z)) return 0;
	return Math.max(0, z);
}
/**
* Derivative of ReLU:
* f'(z) = 1 if z > 0, else 0
*/
function reluDerivative(z) {
	if (Number.isNaN(z)) return 0;
	return z > 0 ? 1 : 0;
}
/**
* Numerically stable Sigmoid
* f(z) = 1 / (1 + e^(-z))
* Clamped to avoid floating point overflow at extreme values.
*/
function sigmoid(z) {
	if (Number.isNaN(z)) return .5;
	if (z < -45) return 0;
	if (z > 45) return 1;
	return 1 / (1 + Math.exp(-z));
}
/**
* Derivative of Sigmoid:
* f'(z) = sigmoid(z) * (1 - sigmoid(z))
* Can optionally accept already-computed activation `a` to save computation.
*/
function sigmoidDerivative(z, a) {
	const s = a !== void 0 && Number.isFinite(a) ? a : sigmoid(z);
	return s * (1 - s);
}
/**
* Linear / Identity
* f(z) = z
*/
function linear(z) {
	if (Number.isNaN(z)) return 0;
	if (!Number.isFinite(z)) return z > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER;
	return z;
}
/**
* Derivative of Linear:
* f'(z) = 1
*/
function linearDerivative(_z) {
	return 1;
}
var ACTIVATION_FUNCTIONS = {
	relu: {
		name: "relu",
		label: "ReLU (Rectified Linear Unit)",
		formulaLatex: "f(z) = \\max(0, z)",
		formulaPlain: "f(z) = max(0, z)",
		description: "Outputs z if positive; otherwise outputs 0. The most popular hidden layer activation in modern AI.",
		range: "[0, +∞)",
		compute: relu,
		derivative: reluDerivative
	},
	sigmoid: {
		name: "sigmoid",
		label: "Sigmoid",
		formulaLatex: "f(z) = \\frac{1}{1 + e^{-z}}",
		formulaPlain: "f(z) = 1 / (1 + e^(-z))",
		description: "Squashes any real number into a smooth range between 0 and 1. Great for binary probabilities.",
		range: "(0, 1)",
		compute: sigmoid,
		derivative: sigmoidDerivative
	},
	linear: {
		name: "linear",
		label: "Linear (Identity)",
		formulaLatex: "f(z) = z",
		formulaPlain: "f(z) = z",
		description: "Passes the weighted sum directly through without change. Commonly used for continuous regression outputs.",
		range: "(-∞, +∞)",
		compute: linear,
		derivative: linearDerivative
	}
};
function computeActivation(name, z) {
	const fn = ACTIVATION_FUNCTIONS[name];
	return fn ? fn.compute(z) : z;
}
function computeActivationDerivative(name, z, a) {
	if (name === "relu") return reluDerivative(z);
	if (name === "sigmoid") return sigmoidDerivative(z, a);
	if (name === "linear") return linearDerivative(z);
	return 1;
}
// src/lib/engines/neural-network/forward-pass.ts
/**
* Validates input vector for finite numbers and dimension match.
*/
function validateInputs(inputs, expectedCount) {
	if (!Array.isArray(inputs)) return {
		isValid: false,
		error: "Inputs must be an array of numbers."
	};
	if (inputs.length !== expectedCount) return {
		isValid: false,
		error: `Input dimension mismatch: expected ${expectedCount} values, received ${inputs.length}.`
	};
	for (let i = 0; i < inputs.length; i++) {
		const val = inputs[i];
		if (typeof val !== "number" || !Number.isFinite(val)) return {
			isValid: false,
			error: `Input at index ${i} is not a finite number (${String(val)}).`
		};
	}
	return { isValid: true };
}
/**
* Pure forward propagation through an arbitrary dense feedforward neural network.
*/
function computeForwardPass(state) {
	const { layers, weights, biases, inputs } = state;
	if (!layers || layers.length < 2) return {
		inputs: inputs ?? [],
		layerOutputs: [],
		layerWeightedSums: [],
		steps: [],
		finalPrediction: [],
		isValid: false,
		error: "Network must contain at least an input layer and an output layer."
	};
	const inputLayer = layers[0];
	if (!inputLayer) return {
		inputs: inputs ?? [],
		layerOutputs: [],
		layerWeightedSums: [],
		steps: [],
		finalPrediction: [],
		isValid: false,
		error: "Input layer is missing."
	};
	const inputValidation = validateInputs(inputs, inputLayer.neuronCount);
	if (!inputValidation.isValid) return {
		inputs: inputs ?? [],
		layerOutputs: [],
		layerWeightedSums: [],
		steps: [],
		finalPrediction: [],
		isValid: false,
		error: inputValidation.error
	};
	const layerOutputs = [inputs.map((val) => Number.isFinite(val) ? val : 0)];
	const layerWeightedSums = [null];
	const steps = [];
	let globalStepCounter = 0;
	for (let l = 1; l < layers.length; l++) {
		const currentLayer = layers[l];
		if (!currentLayer) continue;
		const prevLayerOutputs = layerOutputs[l - 1] ?? [];
		const layerWeights = weights[l - 1];
		const layerBiases = biases[l - 1];
		if (!layerWeights || !layerBiases) return {
			inputs,
			layerOutputs,
			layerWeightedSums,
			steps,
			finalPrediction: [],
			isValid: false,
			error: `Weight or bias configuration missing for layer ${l}.`
		};
		const currentLayerOutputs = [];
		const currentLayerWeightedSums = [];
		for (let j = 0; j < currentLayer.neuronCount; j++) {
			const neuronWeights = layerWeights[j];
			const neuronBias = layerBiases[j] ?? 0;
			if (!neuronWeights || neuronWeights.length !== prevLayerOutputs.length) return {
				inputs,
				layerOutputs,
				layerWeightedSums,
				steps,
				finalPrediction: [],
				isValid: false,
				error: `Weight dimension mismatch at layer ${l}, neuron ${j}.`
			};
			const productTerms = [];
			let zSum = Number.isFinite(neuronBias) ? neuronBias : 0;
			for (let i = 0; i < prevLayerOutputs.length; i++) {
				const inp = prevLayerOutputs[i] ?? 0;
				const wt = neuronWeights[i] ?? 0;
				const prod = inp * wt;
				if (Number.isFinite(prod)) zSum += prod;
				const sourceLabel = layers[l - 1]?.type === "input" ? `x${i + 1}` : `h${l - 1},${i + 1}`;
				productTerms.push({
					input: inp,
					weight: wt,
					product: Number.isFinite(prod) ? prod : 0,
					sourceNeuronLabel: sourceLabel
				});
			}
			const z = Number.isFinite(zSum) ? zSum : 0;
			const a = computeActivation(currentLayer.activation, z);
			currentLayerWeightedSums.push(z);
			currentLayerOutputs.push(a);
			const neuronLabel = currentLayer.type === "output" ? `y${j + 1}` : `h${l},${j + 1}`;
			const neuronId = `layer-${l}-neuron-${j}`;
			steps.push({
				stepIndex: globalStepCounter++,
				layerIndex: l,
				neuronIndex: j,
				neuronId,
				neuronLabel,
				layerLabel: currentLayer.label,
				inputs: [...prevLayerOutputs],
				weights: [...neuronWeights],
				bias: neuronBias,
				productTerms,
				weightedSum: z,
				activationFunction: currentLayer.activation,
				activationOutput: a
			});
		}
		layerOutputs.push(currentLayerOutputs);
		layerWeightedSums.push(currentLayerWeightedSums);
	}
	return {
		inputs,
		layerOutputs,
		layerWeightedSums,
		steps,
		finalPrediction: layerOutputs[layers.length - 1] ?? [],
		isValid: true
	};
}
/**
* Generate sensible default initial weights and biases for a given architecture.
* Uses normalized weights (e.g. between -1.0 and 1.0) with clean rounding.
*/
function createDefaultWeightsAndBiases(layers) {
	const weights = [];
	const biases = [];
	for (let l = 1; l < layers.length; l++) {
		const prevCount = layers[l - 1]?.neuronCount ?? 1;
		const currentCount = layers[l]?.neuronCount ?? 1;
		const layerWeights = [];
		const layerBiases = [];
		for (let j = 0; j < currentCount; j++) {
			const neuronWeights = [];
			for (let i = 0; i < prevCount; i++) {
				const val = ((i + 1) * .4 - (j + 1) * .3) % 1.2;
				neuronWeights.push(Number(val.toFixed(2)));
			}
			layerWeights.push(neuronWeights);
			layerBiases.push(Number((j * .1 - .1).toFixed(2)));
		}
		weights.push(layerWeights);
		biases.push(layerBiases);
	}
	return {
		weights,
		biases
	};
}
export { MascotSpeechScene as a, Dices as c, computeActivationDerivative as i, createDefaultWeightsAndBiases as n, Pause as o, ACTIVATION_FUNCTIONS as r, Gauge as s, computeForwardPass as t };

//# sourceMappingURL=forward-pass.js.map