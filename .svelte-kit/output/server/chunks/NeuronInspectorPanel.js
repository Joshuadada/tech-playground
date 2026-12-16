import { h as clsx, i as derived, l as spread_props, m as attr, o as ensure_array_like, p as snapshot, t as attr_class, y as escape_html } from "./server.js";
import { t as cn } from "./cn.js";
import { t as Icon } from "./Icon.js";
import { t as Arrow_right } from "./arrow-right.js";
import { t as Circle_check } from "./circle-check.js";
import { n as createDefaultWeightsAndBiases, o as Pause, s as Gauge, t as computeForwardPass } from "./forward-pass.js";
import { t as X } from "./x.js";
import { t as Play } from "./play.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
import { t as Sparkles } from "./sparkles.js";
import { t as Button } from "./Button.js";
import { t as Badge } from "./Badge.js";
// node_modules/@lucide/svelte/dist/icons/calculator.svelte
var __iconData$6 = {
	"name": "calculator",
	"size": 24,
	"node": [
		["rect", {
			"width": "16",
			"height": "20",
			"x": "4",
			"y": "2",
			"rx": "2"
		}],
		["line", {
			"x1": "8",
			"x2": "16",
			"y1": "6",
			"y2": "6"
		}],
		["line", {
			"x1": "16",
			"x2": "16",
			"y1": "14",
			"y2": "18"
		}],
		["path", { "d": "M16 10h.01" }],
		["path", { "d": "M12 10h.01" }],
		["path", { "d": "M8 10h.01" }],
		["path", { "d": "M12 14h.01" }],
		["path", { "d": "M8 14h.01" }],
		["path", { "d": "M12 18h.01" }],
		["path", { "d": "M8 18h.01" }]
	]
};
__iconData$6.node;
function Calculator($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$6 }]));
}
// node_modules/@lucide/svelte/dist/icons/circle-dot.svelte
var __iconData$5 = {
	"name": "circle-dot",
	"size": 24,
	"node": [["circle", {
		"cx": "12",
		"cy": "12",
		"r": "1"
	}], ["circle", {
		"cx": "12",
		"cy": "12",
		"r": "10"
	}]]
};
__iconData$5.node;
function Circle_dot($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$5 }]));
}
// node_modules/@lucide/svelte/dist/icons/info.svelte
var __iconData$4 = {
	"name": "info",
	"size": 24,
	"node": [
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}],
		["path", { "d": "M12 16v-4" }],
		["path", { "d": "M12 8h.01" }]
	]
};
__iconData$4.node;
function Info($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$4 }]));
}
// node_modules/@lucide/svelte/dist/icons/link-2.svelte
var __iconData$3 = {
	"name": "link-2",
	"size": 24,
	"node": [
		["path", { "d": "M9 17H7A5 5 0 0 1 7 7h2" }],
		["path", { "d": "M15 7h2a5 5 0 1 1 0 10h-2" }],
		["line", {
			"x1": "8",
			"x2": "16",
			"y1": "12",
			"y2": "12"
		}]
	]
};
__iconData$3.node;
function Link_2($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/plus.svelte
var __iconData$2 = {
	"name": "plus",
	"size": 24,
	"node": [["path", { "d": "M5 12h14" }], ["path", { "d": "M12 5v14" }]]
};
__iconData$2.node;
function Plus($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/skip-forward.svelte
var __iconData$1 = {
	"name": "skip-forward",
	"size": 24,
	"node": [["path", { "d": "M21 4v16" }], ["path", { "d": "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" }]]
};
__iconData$1.node;
function Skip_forward($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/trash.svelte
var __iconData = {
	"name": "trash",
	"size": 24,
	"node": [
		["path", { "d": "M10 11v6" }],
		["path", { "d": "M14 11v6" }],
		["path", { "d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
		["path", { "d": "M3 6h18" }],
		["path", { "d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
	],
	"aliases": ["trash-2"]
};
__iconData.node;
function Trash($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/engines/neural-network/presets.ts
var PRESET_NETWORKS = [
	{
		id: "single-neuron",
		name: "Single Artificial Neuron",
		description: "Learn the core equation: z = (w₁ · x₁) + (w₂ · x₂) + b, then apply Sigmoid.",
		layers: [{
			id: "layer-input",
			type: "input",
			neuronCount: 2,
			activation: "linear",
			label: "Input Layer"
		}, {
			id: "layer-output",
			type: "output",
			neuronCount: 1,
			activation: "sigmoid",
			label: "Output Layer"
		}],
		inputs: [1, .5],
		weights: [[[.8, -.6]]],
		biases: [[.2]]
	},
	{
		id: "feature-extractor",
		name: "Standard 2-3-1 Network (Default)",
		description: "Two inputs, three hidden ReLU feature detectors, and one output decision node.",
		layers: [
			{
				id: "layer-input",
				type: "input",
				neuronCount: 2,
				activation: "linear",
				label: "Input Layer"
			},
			{
				id: "layer-hidden-1",
				type: "hidden",
				neuronCount: 3,
				activation: "relu",
				label: "Hidden Layer 1"
			},
			{
				id: "layer-output",
				type: "output",
				neuronCount: 1,
				activation: "sigmoid",
				label: "Output Layer"
			}
		],
		inputs: [.75, -.4],
		weights: [[
			[.6, -.5],
			[-.8, .7],
			[.4, .9]
		], [[
			.9,
			-1.2,
			.5
		]]],
		biases: [[
			.1,
			-.2,
			0
		], [.15]]
	},
	{
		id: "deep-classifier",
		name: "Deep Two-Hidden Layer Network",
		description: "Hierarchical feature learning with two consecutive hidden layers.",
		layers: [
			{
				id: "layer-input",
				type: "input",
				neuronCount: 3,
				activation: "linear",
				label: "Input Layer"
			},
			{
				id: "layer-hidden-1",
				type: "hidden",
				neuronCount: 3,
				activation: "relu",
				label: "Hidden Layer 1"
			},
			{
				id: "layer-hidden-2",
				type: "hidden",
				neuronCount: 2,
				activation: "relu",
				label: "Hidden Layer 2"
			},
			{
				id: "layer-output",
				type: "output",
				neuronCount: 2,
				activation: "sigmoid",
				label: "Output Layer"
			}
		],
		inputs: [
			1.2,
			-.5,
			.8
		],
		weights: [
			[
				[
					.5,
					-.3,
					.4
				],
				[
					-.6,
					.8,
					-.2
				],
				[
					.7,
					.1,
					-.5
				]
			],
			[[
				.8,
				-.7,
				.5
			], [
				-.4,
				.9,
				-.6
			]],
			[[1.1, -.8], [-.5, .9]]
		],
		biases: [
			[
				.1,
				-.1,
				.2
			],
			[-.1, .15],
			[.05, -.1]
		]
	}
];
// src/lib/features/neural-network/network-explorer-state.svelte.ts
var SPEED_INTERVALS = {
	slow: 1400,
	normal: 700,
	fast: 300
};
var NetworkExplorerStore = class {
	layers = JSON.parse(JSON.stringify(PRESET_NETWORKS[1].layers));
	inputs = [...PRESET_NETWORKS[1].inputs];
	weights = JSON.parse(JSON.stringify(PRESET_NETWORKS[1].weights));
	biases = JSON.parse(JSON.stringify(PRESET_NETWORKS[1].biases));
	selectedPresetId = "feature-extractor";
	selectedNeuron = null;
	selectedConnection = null;
	activeStepIndex = -1;
	isPlaying = false;
	playbackSpeed = "normal";
	playbackTimer = null;
	activeTab = "visual";
	#forwardPass = derived(() => {
		const state = {
			layers: snapshot(this.layers),
			weights: snapshot(this.weights),
			biases: snapshot(this.biases),
			inputs: snapshot(this.inputs)
		};
		return computeForwardPass(state);
	});
	get forwardPass() {
		return this.#forwardPass();
	}
	set forwardPass($$value) {
		return this.#forwardPass($$value);
	}
	#currentStep = derived(() => {
		if (this.activeStepIndex < 0 || !this.forwardPass.steps.length) return null;
		return this.forwardPass.steps[this.activeStepIndex] ?? null;
	});
	get currentStep() {
		return this.#currentStep();
	}
	set currentStep($$value) {
		return this.#currentStep($$value);
	}
	loadPreset(presetId) {
		const preset = PRESET_NETWORKS.find((p) => p.id === presetId);
		if (!preset) return;
		this.stopPlayback();
		this.layers = JSON.parse(JSON.stringify(preset.layers));
		this.inputs = [...preset.inputs];
		this.weights = JSON.parse(JSON.stringify(preset.weights));
		this.biases = JSON.parse(JSON.stringify(preset.biases));
		this.selectedPresetId = preset.id;
		this.selectedNeuron = null;
		this.selectedConnection = null;
		this.activeStepIndex = -1;
	}
	/**
	* Add a hidden layer (maximum 3 hidden layers for educational clarity).
	*/
	addHiddenLayer() {
		const hiddenCount = this.layers.filter((l) => l.type === "hidden").length;
		if (hiddenCount >= 3) return;
		this.stopPlayback();
		const newLayer = {
			id: `layer-hidden-${Date.now()}`,
			type: "hidden",
			neuronCount: 3,
			activation: "relu",
			label: `Hidden Layer ${hiddenCount + 1}`
		};
		const outputIdx = this.layers.length - 1;
		const newLayers = [...this.layers];
		newLayers.splice(outputIdx, 0, newLayer);
		let hIdx = 1;
		for (const layer of newLayers) if (layer.type === "hidden") layer.label = `Hidden Layer ${hIdx++}`;
		this.layers = newLayers;
		const defaultParams = createDefaultWeightsAndBiases(newLayers);
		this.weights = defaultParams.weights;
		this.biases = defaultParams.biases;
		this.selectedPresetId = "custom";
	}
	/**
	* Remove a hidden layer.
	*/
	removeHiddenLayer(layerIndex) {
		const targetLayer = this.layers[layerIndex];
		if (!targetLayer || targetLayer.type !== "hidden") return;
		this.stopPlayback();
		const newLayers = this.layers.filter((_, idx) => idx !== layerIndex);
		let hIdx = 1;
		for (const layer of newLayers) if (layer.type === "hidden") layer.label = `Hidden Layer ${hIdx++}`;
		this.layers = newLayers;
		const defaultParams = createDefaultWeightsAndBiases(newLayers);
		this.weights = defaultParams.weights;
		this.biases = defaultParams.biases;
		this.selectedPresetId = "custom";
		this.clearSelection();
	}
	/**
	* Increase or decrease neuron count in a specific layer.
	*/
	updateNeuronCount(layerIndex, delta) {
		const layer = this.layers[layerIndex];
		if (!layer) return;
		const minNeurons = 1;
		const maxNeurons = layer.type === "input" ? 4 : layer.type === "hidden" ? 5 : 3;
		const newCount = Math.max(minNeurons, Math.min(maxNeurons, layer.neuronCount + delta));
		if (newCount === layer.neuronCount) return;
		this.stopPlayback();
		layer.neuronCount = newCount;
		if (layer.type === "input") {
			if (newCount > this.inputs.length) this.inputs = [...this.inputs, .5];
			else this.inputs = this.inputs.slice(0, newCount);
		}
		const defaultParams = createDefaultWeightsAndBiases(this.layers);
		this.weights = defaultParams.weights;
		this.biases = defaultParams.biases;
		this.selectedPresetId = "custom";
		this.clearSelection();
	}
	/**
	* Change layer activation function.
	*/
	updateLayerActivation(layerIndex, activation) {
		const layer = this.layers[layerIndex];
		if (!layer) return;
		layer.activation = activation;
		this.selectedPresetId = "custom";
	}
	/**
	* Update an input value.
	*/
	updateInput(index, value) {
		if (index >= 0 && index < this.inputs.length) this.inputs[index] = Number(value.toFixed(2));
	}
	/**
	* Update a specific connection weight: weights[layerIndex][targetNeuronIndex][sourceNeuronIndex].
	*/
	updateWeight(layerIndex, targetIdx, sourceIdx, value) {
		const layerWeights = this.weights[layerIndex];
		if (!layerWeights) return;
		const neuronWeights = layerWeights[targetIdx];
		if (!neuronWeights || sourceIdx >= neuronWeights.length) return;
		neuronWeights[sourceIdx] = Number(value.toFixed(2));
		this.selectedPresetId = "custom";
	}
	/**
	* Update a specific neuron bias: biases[layerIndex - 1][neuronIdx].
	*/
	updateBias(layerIndex, neuronIdx, value) {
		const biasIdx = layerIndex - 1;
		const layerBiases = this.biases[biasIdx];
		if (!layerBiases || neuronIdx >= layerBiases.length) return;
		layerBiases[neuronIdx] = Number(value.toFixed(2));
		this.selectedPresetId = "custom";
	}
	/**
	* Randomize all weights and biases.
	*/
	randomizeWeightsAndBiases() {
		this.stopPlayback();
		for (let l = 0; l < this.weights.length; l++) {
			const layerW = this.weights[l];
			for (let j = 0; j < layerW.length; j++) {
				const neuronW = layerW[j];
				for (let i = 0; i < neuronW.length; i++) neuronW[i] = Number((Math.random() * 2 - 1).toFixed(2));
			}
		}
		for (let l = 0; l < this.biases.length; l++) {
			const layerB = this.biases[l];
			for (let j = 0; j < layerB.length; j++) layerB[j] = Number((Math.random() * .8 - .4).toFixed(2));
		}
		this.selectedPresetId = "custom";
	}
	/**
	* Selection helpers.
	*/
	selectNeuron(layerIndex, neuronIndex) {
		this.selectedNeuron = {
			layerIndex,
			neuronIndex
		};
		this.selectedConnection = null;
	}
	selectConnection(layerIndex, targetNeuronIndex, sourceNeuronIndex) {
		this.selectedConnection = {
			layerIndex,
			targetNeuronIndex,
			sourceNeuronIndex
		};
		this.selectedNeuron = null;
	}
	clearSelection() {
		this.selectedNeuron = null;
		this.selectedConnection = null;
	}
	/**
	* Simulation Playback controls.
	*/
	play() {
		if (this.isPlaying) return;
		const totalSteps = this.forwardPass.steps.length;
		if (totalSteps === 0) return;
		if (this.activeStepIndex >= totalSteps - 1 || this.activeStepIndex < 0) this.activeStepIndex = 0;
		this.isPlaying = true;
		this.startTimer();
	}
	pause() {
		this.stopPlayback();
	}
	stopPlayback() {
		this.isPlaying = false;
		if (this.playbackTimer) {
			clearInterval(this.playbackTimer);
			this.playbackTimer = null;
		}
	}
	stepForward() {
		this.stopPlayback();
		const totalSteps = this.forwardPass.steps.length;
		if (this.activeStepIndex < totalSteps - 1) this.activeStepIndex++;
		else this.activeStepIndex = -1;
	}
	stepBackward() {
		this.stopPlayback();
		if (this.activeStepIndex > 0) this.activeStepIndex--;
		else if (this.activeStepIndex === -1) this.activeStepIndex = this.forwardPass.steps.length - 1;
	}
	resetPlayback() {
		this.stopPlayback();
		this.activeStepIndex = -1;
	}
	setPlaybackSpeed(speed) {
		this.playbackSpeed = speed;
		if (this.isPlaying) {
			this.stopPlayback();
			this.isPlaying = true;
			this.startTimer();
		}
	}
	startTimer() {
		const interval = SPEED_INTERVALS[this.playbackSpeed];
		this.playbackTimer = setInterval(() => {
			const totalSteps = this.forwardPass.steps.length;
			if (this.activeStepIndex < totalSteps - 1) this.activeStepIndex++;
			else {
				this.activeStepIndex = -1;
				this.stopPlayback();
			}
		}, interval);
	}
};
var networkExplorerStore = new NetworkExplorerStore();
// src/lib/components/ui/Card.svelte
function Card($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { interactive = false, padding = "md", class: className = "", onclick, children } = $$props;
		$$renderer.push(`<div${attr("role", interactive ? "button" : void 0)}${attr("tabindex", interactive ? 0 : void 0)}${attr_class(clsx(cn("rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200", {
			none: "p-0",
			sm: "p-3 sm:p-4",
			md: "p-5 sm:p-6",
			lg: "p-6 sm:p-8"
		}[padding], interactive && "cursor-pointer hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2", className)))}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
// src/lib/features/neural-network/PropagationPlayer.svelte
function PropagationPlayer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const isPlaying = derived(() => networkExplorerStore.isPlaying);
		const currentStep = derived(() => networkExplorerStore.currentStep);
		const totalSteps = derived(() => networkExplorerStore.forwardPass.steps.length);
		const activeStepIndex = derived(() => networkExplorerStore.activeStepIndex);
		const finalPrediction = derived(() => networkExplorerStore.forwardPass.finalPrediction);
		const playbackSpeed = derived(() => networkExplorerStore.playbackSpeed);
		Card($$renderer, {
			padding: "md",
			class: "border-indigo-100 bg-gradient-to-r from-slate-50 via-white to-indigo-50/30",
			children: ($$renderer) => {
				$$renderer.push(`<div class="flex flex-col gap-4"><div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3"><div class="flex items-center gap-2.5"><div class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">`);
				Calculator($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----></div> <div><div class="flex items-center gap-2"><span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Forward Propagation Tracer</span> `);
				if (isPlaying()) {
					$$renderer.push("<!--[0-->");
					Badge($$renderer, {
						variant: "info",
						class: "animate-pulse",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Simulating...`);
						},
						$$slots: { default: true }
					});
				} else if (activeStepIndex() >= 0) {
					$$renderer.push("<!--[1-->");
					Badge($$renderer, {
						variant: "warning",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Step-by-Step Paused`);
						},
						$$slots: { default: true }
					});
				} else {
					$$renderer.push("<!--[-1-->");
					Badge($$renderer, {
						variant: "success",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Complete Output`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]--></div> <p class="text-xs font-medium text-slate-600">`);
				if (activeStepIndex() >= 0) $$renderer.push(`<!--[0-->Computing calculation ${escape_html(activeStepIndex() + 1)} of ${escape_html(totalSteps())}`);
				else $$renderer.push(`<!--[-1-->All layer activations calculated in real time.`);
				$$renderer.push(`<!--]--></p></div></div> <div class="flex flex-wrap items-center gap-2">`);
				if (isPlaying()) {
					$$renderer.push("<!--[0-->");
					Button($$renderer, {
						variant: "secondary",
						size: "sm",
						onclick: () => networkExplorerStore.pause(),
						ariaLabel: "Pause simulation",
						children: ($$renderer) => {
							Pause($$renderer, { class: "h-4 w-4" });
							$$renderer.push(`<!----> <span>Pause</span>`);
						},
						$$slots: { default: true }
					});
				} else {
					$$renderer.push("<!--[-1-->");
					Button($$renderer, {
						variant: "primary",
						size: "sm",
						onclick: () => networkExplorerStore.play(),
						ariaLabel: activeStepIndex() >= 0 ? "Resume simulation" : "Run simulation",
						children: ($$renderer) => {
							Play($$renderer, { class: "h-4 w-4" });
							$$renderer.push(`<!----> <span>${escape_html(activeStepIndex() >= 0 ? "Resume" : "Run Simulation")}</span>`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]--> `);
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => networkExplorerStore.stepForward(),
					ariaLabel: "Step forward one neuron calculation",
					children: ($$renderer) => {
						Skip_forward($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Step</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Button($$renderer, {
					variant: "ghost",
					size: "sm",
					onclick: () => networkExplorerStore.resetPlayback(),
					ariaLabel: "Reset simulation view",
					children: ($$renderer) => {
						Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Reset</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 text-xs font-medium">`);
				Gauge($$renderer, { class: "ml-1.5 h-3.5 w-3.5 text-slate-400" });
				$$renderer.push(`<!----> <!--[-->`);
				const each_array = ensure_array_like([
					"slow",
					"normal",
					"fast"
				]);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let speed = each_array[$$index];
					$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-2 py-0.5 capitalize transition-colors ${playbackSpeed() === speed ? "bg-indigo-100 font-semibold text-indigo-700" : "text-slate-500 hover:text-slate-900"}`)}>${escape_html(speed)}</button>`);
				}
				$$renderer.push(`<!--]--></div></div></div> `);
				if (currentStep()) {
					$$renderer.push(`<!--[0--><div class="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 transition-all"><div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-2">`);
					Badge($$renderer, {
						variant: "info",
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(currentStep().layerLabel)} • Neuron ${escape_html(currentStep().neuronLabel)}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> <span class="text-xs font-semibold text-indigo-900">Activation: ${escape_html(currentStep().activationFunction.toUpperCase())}</span></div> <span class="font-mono text-xs font-semibold text-indigo-950">Step ${escape_html(currentStep().stepIndex + 1)} / ${escape_html(totalSteps())}</span></div> <div class="mt-3 space-y-2 text-xs"><div class="rounded-xl bg-white/90 p-3 font-mono text-slate-800 shadow-2xs"><span class="mb-1 block font-sans text-[11px] font-semibold text-slate-400 uppercase">1. Weighted Sum: z = Σ(w · x) + b</span> <div class="flex flex-wrap items-center gap-1.5 leading-relaxed"><span>z =</span> <!--[-->`);
					const each_array_1 = ensure_array_like(currentStep().productTerms);
					for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
						let term = each_array_1[i];
						$$renderer.push(`<span class="rounded bg-slate-100 px-1 py-0.5">(${escape_html(term.input.toFixed(2))} × ${escape_html(term.weight.toFixed(2))})</span> `);
						if (i < currentStep().productTerms.length - 1) $$renderer.push(`<!--[0--><span class="text-slate-400">+</span>`);
						else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]-->`);
					}
					$$renderer.push(`<!--]--> <span class="text-slate-400">+</span> <span class="rounded bg-amber-50 px-1 py-0.5 font-semibold text-amber-900">bias(${escape_html(currentStep().bias.toFixed(2))})</span> <span class="font-semibold text-indigo-700">= ${escape_html(currentStep().weightedSum.toFixed(4))}</span></div></div> <div class="rounded-xl bg-white/90 p-3 font-mono text-slate-800 shadow-2xs"><span class="mb-1 block font-sans text-[11px] font-semibold text-slate-400 uppercase">2. Activation Function: a = ${escape_html(currentStep().activationFunction.toUpperCase())}(z)</span> <div class="flex items-center gap-2"><span>a = ${escape_html(currentStep().activationFunction)}(${escape_html(currentStep().weightedSum.toFixed(4))}) =</span> <span class="rounded-md bg-emerald-50 px-2 py-0.5 text-sm font-semibold text-emerald-700">${escape_html(currentStep().activationOutput.toFixed(4))}</span></div></div></div></div>`);
				} else {
					$$renderer.push(`<!--[-1--><div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5"><div class="flex items-center gap-2 text-xs font-medium text-slate-600">`);
					Circle_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
					$$renderer.push(`<!----> <span>Final Network Prediction:</span> <div class="flex items-center gap-1.5"><!--[-->`);
					const each_array_2 = ensure_array_like(finalPrediction());
					for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
						let val = each_array_2[idx];
						$$renderer.push(`<span class="rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 font-mono text-xs font-semibold text-emerald-800">y${escape_html(idx + 1)} = ${escape_html(val.toFixed(4))}</span>`);
					}
					$$renderer.push(`<!--]--></div></div> <div class="flex items-center gap-1.5 text-xs text-slate-400">`);
					Sparkles($$renderer, { class: "h-3.5 w-3.5 text-indigo-500" });
					$$renderer.push(`<!----> <span>Hit "Run Simulation" or "Step" to see signal propagation</span></div></div>`);
				}
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
	});
}
// src/lib/features/neural-network/NetworkSvgGraph.svelte
function NetworkSvgGraph($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { class: className = "" } = $$props;
		const SVG_WIDTH = 840;
		const SVG_HEIGHT = 460;
		const PADDING_X = 90;
		const PADDING_Y = 70;
		const NEURON_RADIUS = 26;
		const layers = derived(() => networkExplorerStore.layers);
		const weights = derived(() => networkExplorerStore.weights);
		const biases = derived(() => networkExplorerStore.biases);
		const forwardPass = derived(() => networkExplorerStore.forwardPass);
		const currentStep = derived(() => networkExplorerStore.currentStep);
		const selectedNeuron = derived(() => networkExplorerStore.selectedNeuron);
		const selectedConnection = derived(() => networkExplorerStore.selectedConnection);
		/**
		* Calculate (x, y) coordinates for all neurons in all layers.
		*/
		const neuronCoordinates = derived(() => {
			const numLayers = layers().length;
			if (numLayers === 0) return [];
			const xSpacing = numLayers > 1 ? 660 / (numLayers - 1) : SVG_WIDTH / 2;
			return layers().map((layer, lIdx) => {
				const x = PADDING_X + lIdx * xSpacing;
				const count = layer.neuronCount;
				const ySpacing = 320 / (count + 1);
				return Array.from({ length: count }, (_, nIdx) => {
					const y = PADDING_Y + (nIdx + 1) * ySpacing;
					const label = layer.type === "input" ? `x${nIdx + 1}` : layer.type === "output" ? `y${nIdx + 1}` : `h${lIdx},${nIdx + 1}`;
					const activation = forwardPass().layerOutputs[lIdx]?.[nIdx] ?? 0;
					const weightedSum = lIdx > 0 ? forwardPass().layerWeightedSums[lIdx]?.[nIdx] ?? null : null;
					const bias = lIdx > 0 ? biases()[lIdx - 1]?.[nIdx] ?? 0 : null;
					return {
						layerIndex: lIdx,
						neuronIndex: nIdx,
						x,
						y,
						label,
						activation,
						weightedSum,
						bias
					};
				});
			});
		});
		/**
		* Helper to determine if a connection is currently active in the forward pass step.
		*/
		function isConnectionActive(lIdx, targetIdx, _sourceIdx) {
			if (!currentStep()) return false;
			return currentStep().layerIndex === lIdx + 1 && currentStep().neuronIndex === targetIdx;
		}
		/**
		* Helper to check if a connection is selected by the user.
		*/
		function isConnectionSelected(lIdx, targetIdx, sourceIdx) {
			if (!selectedConnection()) return false;
			return selectedConnection().layerIndex === lIdx && selectedConnection().targetNeuronIndex === targetIdx && selectedConnection().sourceNeuronIndex === sourceIdx;
		}
		/**
		* Helper to check if a neuron is currently active in the animation step.
		*/
		function isNeuronActive(lIdx, nIdx) {
			if (!currentStep()) return false;
			return currentStep().layerIndex === lIdx && currentStep().neuronIndex === nIdx;
		}
		/**
		* Helper to check if a neuron is selected by the user.
		*/
		function isNeuronSelected(lIdx, nIdx) {
			if (!selectedNeuron()) return false;
			return selectedNeuron().layerIndex === lIdx && selectedNeuron().neuronIndex === nIdx;
		}
		$$renderer.push(`<div${attr_class(clsx(cn("relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 shadow-xs", className)))}><div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-6 py-3 text-xs text-slate-600 backdrop-blur-xs"><div class="flex items-center gap-2"><span class="font-semibold text-slate-800">Visual Graph Legend:</span> <span class="text-slate-400">Click any neuron or line to inspect/tune</span></div> <div class="flex flex-wrap items-center gap-4 text-[11px] font-medium"><div class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded-full bg-blue-600"></span> <span class="font-semibold text-blue-900">Positive Weight (+)</span></div> <div class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded-full border-t-2 border-dashed border-rose-500"></span> <span class="font-semibold text-rose-900">Negative Weight (-)</span></div> <div class="flex items-center gap-1 text-slate-500"><span class="text-[10px]">Thicker line = Larger magnitude |w|</span></div></div></div> <div class="relative flex w-full justify-center overflow-x-auto p-4 sm:p-6"><svg${attr("viewBox", `0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`)} class="h-auto max-h-[520px] w-full min-w-[650px] select-none" role="img" aria-label="Interactive Neural Network forward-propagation diagram"><defs><filter id="active-glow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#4f46e5" flood-opacity="0.6"></feDropShadow></filter><filter id="selection-glow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#f59e0b" flood-opacity="0.8"></feDropShadow></filter></defs><g class="connections" role="presentation"><!--[-->`);
		const each_array = ensure_array_like(weights());
		for (let lIdx = 0, $$length = each_array.length; lIdx < $$length; lIdx++) {
			let layerWeights = each_array[lIdx];
			const sourceNeurons = neuronCoordinates()[lIdx] ?? [];
			const targetNeurons = neuronCoordinates()[lIdx + 1] ?? [];
			$$renderer.push(`<!--[-->`);
			const each_array_1 = ensure_array_like(layerWeights);
			for (let targetIdx = 0, $$length = each_array_1.length; targetIdx < $$length; targetIdx++) {
				let neuronWeights = each_array_1[targetIdx];
				const targetPos = targetNeurons[targetIdx];
				if (targetPos) {
					$$renderer.push(`<!--[0--><!--[-->`);
					const each_array_2 = ensure_array_like(neuronWeights);
					for (let sourceIdx = 0, $$length = each_array_2.length; sourceIdx < $$length; sourceIdx++) {
						let weight = each_array_2[sourceIdx];
						const sourcePos = sourceNeurons[sourceIdx];
						if (sourcePos) {
							$$renderer.push("<!--[0-->");
							const isPos = weight >= 0;
							const strokeWidth = Math.min(6, Math.max(1.5, Math.abs(weight) * 2.6));
							const active = isConnectionActive(lIdx, targetIdx, sourceIdx);
							const selected = isConnectionSelected(lIdx, targetIdx, sourceIdx);
							$$renderer.push(`<line${attr("x1", sourcePos.x)}${attr("y1", sourcePos.y)}${attr("x2", targetPos.x)}${attr("y2", targetPos.y)} stroke="transparent" stroke-width="16" role="button" tabindex="0"${attr("aria-label", `Connection from ${sourcePos.label} to ${targetPos.label}, weight: ${weight}`)} class="cursor-pointer focus:outline-none"></line><line${attr("x1", sourcePos.x)}${attr("y1", sourcePos.y)}${attr("x2", targetPos.x)}${attr("y2", targetPos.y)}${attr("stroke", selected ? "#f59e0b" : active ? "#6366f1" : isPos ? "#3b82f6" : "#e11d48")}${attr("stroke-width", selected || active ? strokeWidth + 2 : strokeWidth)}${attr("stroke-dasharray", !isPos ? "4,3" : void 0)} stroke-linecap="round"${attr("opacity", selected || active ? 1 : .65)} class="pointer-events-none transition-all duration-200"></line>`);
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]-->`);
					}
					$$renderer.push(`<!--]-->`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></g><g class="layer-labels" role="presentation"><!--[-->`);
		const each_array_3 = ensure_array_like(layers());
		for (let lIdx = 0, $$length = each_array_3.length; lIdx < $$length; lIdx++) {
			let layer = each_array_3[lIdx];
			const x = (neuronCoordinates()[lIdx] ?? [])[0]?.x ?? PADDING_X;
			$$renderer.push(`<text${attr("x", x)}${attr("y", 24)} text-anchor="middle" class="fill-slate-700 text-xs font-semibold tracking-wide">${escape_html(layer.label)}</text><text${attr("x", x)}${attr("y", 40)} text-anchor="middle" class="fill-slate-400 text-[10px] font-semibold tracking-wider uppercase">${escape_html(layer.type === "input" ? "Inputs" : `${layer.activation} act.`)}</text>`);
		}
		$$renderer.push(`<!--]--></g><g class="neurons" role="presentation"><!--[-->`);
		const each_array_4 = ensure_array_like(neuronCoordinates());
		for (let lIdx = 0, $$length = each_array_4.length; lIdx < $$length; lIdx++) {
			let layerNeurons = each_array_4[lIdx];
			const layer = layers()[lIdx];
			$$renderer.push(`<!--[-->`);
			const each_array_5 = ensure_array_like(layerNeurons);
			for (let nIdx = 0, $$length = each_array_5.length; nIdx < $$length; nIdx++) {
				let neuron = each_array_5[nIdx];
				const isInput = layer?.type === "input";
				const isOutput = layer?.type === "output";
				const active = isNeuronActive(lIdx, nIdx);
				const selected = isNeuronSelected(lIdx, nIdx);
				$$renderer.push(`<g${attr("transform", `translate(${neuron.x}, ${neuron.y})`)} class="cursor-pointer focus:outline-none" tabindex="0" role="button"${attr("aria-label", `Neuron ${neuron.label}, activation output: ${neuron.activation.toFixed(3)}${neuron.bias !== null ? `, bias: ${neuron.bias}` : ""}`)}>`);
				if (selected) $$renderer.push(`<!--[0--><circle${attr("r", 33)} fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4,2" filter="url(#selection-glow)" class="animate-pulse"></circle>`);
				else if (active) $$renderer.push(`<!--[1--><circle${attr("r", 32)} fill="none" stroke="#6366f1" stroke-width="3" filter="url(#active-glow)" class="animate-pulse"></circle>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--><circle${attr("r", NEURON_RADIUS)}${attr("fill", isInput ? "#eff6ff" : isOutput ? "#ecfdf5" : "#ffffff")}${attr("stroke", selected ? "#f59e0b" : active ? "#4f46e5" : isInput ? "#3b82f6" : isOutput ? "#059669" : "#6366f1")}${attr("stroke-width", active || selected ? "3.5" : "2.5")} class="transition-all duration-150 hover:stroke-indigo-500"></circle><text x="0" y="3" text-anchor="middle"${attr_class(clsx(cn("pointer-events-none font-mono text-xs font-semibold select-none", isInput ? "fill-blue-900" : isOutput ? "fill-emerald-900" : "fill-slate-900")))}>${escape_html(neuron.activation.toFixed(2))}</text><text x="0"${attr("y", 42)} text-anchor="middle" class="pointer-events-none fill-slate-600 text-[11px] font-semibold select-none">${escape_html(neuron.label)}</text>`);
				if (neuron.bias !== null) $$renderer.push(`<!--[0--><g transform="translate(0, -32)"><rect x="-20" y="-8" width="40" height="16" rx="8"${attr("fill", neuron.bias >= 0 ? "#f0fdf4" : "#fff1f2")}${attr("stroke", neuron.bias >= 0 ? "#86efac" : "#fecdd3")} stroke-width="1"></rect><text x="0" y="3" text-anchor="middle"${attr_class(clsx(cn("pointer-events-none font-mono text-[9px] font-semibold select-none", neuron.bias >= 0 ? "fill-emerald-800" : "fill-rose-800")))}>b=${escape_html(neuron.bias >= 0 ? `+${neuron.bias}` : neuron.bias)}</text></g>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></g>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></g></svg></div></div>`);
	});
}
// src/lib/features/neural-network/NeuronInspectorPanel.svelte
function NeuronInspectorPanel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const layers = derived(() => networkExplorerStore.layers);
		const weights = derived(() => networkExplorerStore.weights);
		const biases = derived(() => networkExplorerStore.biases);
		const forwardPass = derived(() => networkExplorerStore.forwardPass);
		const selectedNeuron = derived(() => networkExplorerStore.selectedNeuron);
		const selectedConnection = derived(() => networkExplorerStore.selectedConnection);
		const neuronDetails = derived(() => {
			if (!selectedNeuron()) return null;
			const { layerIndex, neuronIndex } = selectedNeuron();
			const layer = layers()[layerIndex];
			if (!layer) return null;
			const label = layer.type === "input" ? `x${neuronIndex + 1}` : layer.type === "output" ? `y${neuronIndex + 1}` : `h${layerIndex},${neuronIndex + 1}`;
			const activation = forwardPass().layerOutputs[layerIndex]?.[neuronIndex] ?? 0;
			const weightedSum = layerIndex > 0 ? forwardPass().layerWeightedSums[layerIndex]?.[neuronIndex] ?? null : null;
			const bias = layerIndex > 0 ? biases()[layerIndex - 1]?.[neuronIndex] ?? 0 : null;
			const incomingWeights = layerIndex > 0 ? weights()[layerIndex - 1]?.[neuronIndex] ?? [] : [];
			const prevLayerOutputs = layerIndex > 0 ? forwardPass().layerOutputs[layerIndex - 1] ?? [] : [];
			const incomingTerms = incomingWeights.map((w, sIdx) => {
				const inp = prevLayerOutputs[sIdx] ?? 0;
				return {
					sourceIdx: sIdx,
					sourceLabel: layers()[layerIndex - 1]?.type === "input" ? `x${sIdx + 1}` : `h${layerIndex - 1},${sIdx + 1}`,
					weight: w,
					input: inp,
					product: inp * w
				};
			});
			return {
				layerIndex,
				neuronIndex,
				label,
				layerLabel: layer.label,
				layerType: layer.type,
				activationFunction: layer.activation,
				activation,
				weightedSum,
				bias,
				incomingTerms
			};
		});
		const connectionDetails = derived(() => {
			if (!selectedConnection()) return null;
			const { layerIndex, targetNeuronIndex, sourceNeuronIndex } = selectedConnection();
			const sourceLayer = layers()[layerIndex];
			const targetLayer = layers()[layerIndex + 1];
			if (!sourceLayer || !targetLayer) return null;
			const weight = weights()[layerIndex]?.[targetNeuronIndex]?.[sourceNeuronIndex] ?? 0;
			const sourceVal = forwardPass().layerOutputs[layerIndex]?.[sourceNeuronIndex] ?? 0;
			return {
				layerIndex,
				targetNeuronIndex,
				sourceNeuronIndex,
				sourceLabel: sourceLayer.type === "input" ? `x${sourceNeuronIndex + 1}` : `h${layerIndex},${sourceNeuronIndex + 1}`,
				targetLabel: targetLayer.type === "output" ? `y${targetNeuronIndex + 1}` : `h${layerIndex + 1},${targetNeuronIndex + 1}`,
				weight,
				sourceVal,
				product: sourceVal * weight
			};
		});
		Card($$renderer, {
			padding: "md",
			class: "border-slate-200",
			children: ($$renderer) => {
				if (neuronDetails()) {
					$$renderer.push(`<!--[0--><div class="space-y-4"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
					Circle_dot($$renderer, { class: "h-5 w-5 text-indigo-600" });
					$$renderer.push(`<!----> <h4 class="text-sm font-semibold text-slate-900">Inspecting Neuron ${escape_html(neuronDetails().label)}</h4> `);
					Badge($$renderer, {
						variant: "info",
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(neuronDetails().layerLabel)}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> `);
					Button($$renderer, {
						variant: "ghost",
						size: "sm",
						onclick: () => networkExplorerStore.clearSelection(),
						ariaLabel: "Close inspection panel",
						class: "h-7 w-7 p-0",
						children: ($$renderer) => {
							X($$renderer, { class: "h-4 w-4" });
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2"><div class="rounded-xl border border-slate-200/80 bg-slate-50 p-3"><span class="mb-1 block font-semibold text-slate-500">Activation Output (a):</span> <span class="font-mono text-xl font-bold text-emerald-700">${escape_html(neuronDetails().activation.toFixed(4))}</span> `);
					if (neuronDetails().layerType !== "input") $$renderer.push(`<!--[0--><p class="mt-1 text-[11px] text-slate-500">Computed as <code class="font-semibold">${escape_html(neuronDetails().activationFunction)}(z)</code></p>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div> `);
					if (neuronDetails().weightedSum !== null) $$renderer.push(`<!--[0--><div class="rounded-xl border border-slate-200/80 bg-slate-50 p-3"><span class="mb-1 block font-semibold text-slate-500">Weighted Sum (z):</span> <span class="font-mono text-xl font-bold text-indigo-700">${escape_html(neuronDetails().weightedSum.toFixed(4))}</span> <p class="mt-1 text-[11px] text-slate-500">Sum of incoming signals + bias</p></div>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div> `);
					if (neuronDetails().layerType === "input") $$renderer.push(`<!--[0--><div class="space-y-2 rounded-xl border border-blue-200/80 bg-blue-50/40 p-3.5"><div class="flex items-center justify-between"><label${attr("for", `input-val-${neuronDetails().label}`)} class="flex items-center gap-1.5 text-xs font-semibold text-blue-950"><span>Input Signal (${escape_html(neuronDetails().label)}):</span> <span class="font-mono font-bold text-blue-800">${escape_html(neuronDetails().activation.toFixed(2))}</span></label> <span class="text-[11px] text-blue-800/80">Feeds directly into the next layer</span></div> <div class="flex items-center gap-3"><input${attr("id", `input-val-${neuronDetails().label}`)} type="range" min="-2.0" max="2.0" step="0.05"${attr("value", neuronDetails().activation)} class="h-2 w-full accent-blue-600"/> <input type="number" step="0.1"${attr("value", neuronDetails().activation)} class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"/></div></div>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> `);
					if (neuronDetails().bias !== null) $$renderer.push(`<!--[0--><div class="space-y-2 rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5"><div class="flex items-center justify-between"><label${attr("for", `bias-input-${neuronDetails().label}`)} class="flex items-center gap-1.5 text-xs font-semibold text-amber-950"><span>Neuron Bias (b):</span> <span class="font-mono font-bold text-amber-800">${escape_html(neuronDetails().bias >= 0 ? `+${neuronDetails().bias}` : neuronDetails().bias)}</span></label> <span class="text-[11px] text-amber-800/80">Shifts activation threshold</span></div> <div class="flex items-center gap-3"><input${attr("id", `bias-input-${neuronDetails().label}`)} type="range" min="-2.0" max="2.0" step="0.05"${attr("value", neuronDetails().bias)} class="h-2 w-full accent-amber-600"/> <input type="number" step="0.1"${attr("value", neuronDetails().bias)} class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"/></div></div>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> `);
					if (neuronDetails().incomingTerms.length > 0) {
						$$renderer.push(`<!--[0--><div class="space-y-2"><span class="block text-xs font-semibold text-slate-700">Incoming Weights (w):</span> <div class="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white text-xs"><!--[-->`);
						const each_array = ensure_array_like(neuronDetails().incomingTerms);
						for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
							let term = each_array[$$index];
							$$renderer.push(`<div class="flex items-center justify-between p-2.5 transition-colors hover:bg-slate-50"><div class="flex items-center gap-2"><span class="font-mono font-semibold text-blue-700">${escape_html(term.sourceLabel)}</span> <span class="text-slate-400">(${escape_html(term.input.toFixed(2))})</span> `);
							Arrow_right($$renderer, { class: "h-3.5 w-3.5 text-slate-300" });
							$$renderer.push(`<!----> <span class="font-mono font-semibold text-indigo-700">${escape_html(neuronDetails().label)}</span></div> <div class="flex items-center gap-2"><span class="font-mono text-[11px] text-slate-400">prod = ${escape_html(term.product.toFixed(2))}</span> <input type="range" min="-2.5" max="2.5" step="0.05"${attr("value", term.weight)} class="h-1.5 w-20 accent-indigo-600 sm:w-28"/> <input type="number" step="0.1"${attr("value", term.weight)} class="w-14 rounded-md border border-slate-300 px-1 py-0.5 text-center font-mono text-xs font-semibold text-slate-800"/></div></div>`);
						}
						$$renderer.push(`<!--]--></div></div>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				} else if (connectionDetails()) {
					$$renderer.push(`<!--[1--><div class="space-y-4"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
					Link_2($$renderer, { class: "h-5 w-5 text-blue-600" });
					$$renderer.push(`<!----> <h4 class="text-sm font-semibold text-slate-900">Connection: ${escape_html(connectionDetails().sourceLabel)} → ${escape_html(connectionDetails().targetLabel)}</h4></div> `);
					Button($$renderer, {
						variant: "ghost",
						size: "sm",
						onclick: () => networkExplorerStore.clearSelection(),
						ariaLabel: "Close inspection panel",
						class: "h-7 w-7 p-0",
						children: ($$renderer) => {
							X($$renderer, { class: "h-4 w-4" });
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2"><div class="rounded-xl border border-slate-200 bg-slate-50 p-3"><span class="mb-1 block font-semibold text-slate-500">Source Activation:</span> <span class="font-mono text-lg font-semibold text-blue-700">${escape_html(connectionDetails().sourceVal.toFixed(3))}</span></div> <div class="rounded-xl border border-slate-200 bg-slate-50 p-3"><span class="mb-1 block font-semibold text-slate-500">Signal Contribution (w · x):</span> <span class="font-mono text-lg font-semibold text-indigo-700">${escape_html(connectionDetails().product.toFixed(3))}</span></div></div> <div class="space-y-2 rounded-xl border border-blue-200 bg-blue-50/40 p-4"><div class="flex items-center justify-between"><label for="connection-weight-input" class="flex items-center gap-1.5 text-xs font-semibold text-blue-950"><span>Connection Weight (w):</span> <span class="font-mono font-bold text-blue-800">${escape_html(connectionDetails().weight >= 0 ? `+${connectionDetails().weight}` : connectionDetails().weight)}</span></label> `);
					Badge($$renderer, {
						variant: connectionDetails().weight >= 0 ? "default" : "warning",
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(connectionDetails().weight >= 0 ? "Excites Neuron (+)" : "Inhibits Neuron (-)")}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> <div class="flex items-center gap-3"><input id="connection-weight-input" type="range" min="-3.0" max="3.0" step="0.05"${attr("value", connectionDetails().weight)} class="h-2 w-full accent-blue-600"/> <input type="number" step="0.1"${attr("value", connectionDetails().weight)} class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"/></div></div></div>`);
				} else {
					$$renderer.push(`<!--[-1--><div class="flex items-center justify-between p-2 text-xs text-slate-500"><div class="flex items-center gap-2">`);
					Info($$renderer, { class: "h-4 w-4 shrink-0 text-blue-600" });
					$$renderer.push(`<!----> <span>Click any neuron node or connection line above to inspect equations and slide weights.</span></div> `);
					Badge($$renderer, {
						variant: "neutral",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Interactive Tuning`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
	});
}
export { networkExplorerStore as a, Plus as c, Card as i, NetworkSvgGraph as n, PRESET_NETWORKS as o, PropagationPlayer as r, Trash as s, NeuronInspectorPanel as t };

//# sourceMappingURL=NeuronInspectorPanel.js.map