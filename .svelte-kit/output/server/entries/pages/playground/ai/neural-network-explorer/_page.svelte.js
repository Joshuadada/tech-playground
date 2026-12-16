import { i as derived, l as spread_props, m as attr, o as ensure_array_like, s as head, t as attr_class, y as escape_html } from "../../../../../chunks/server.js";
import { a as networkExplorerStore, c as Plus, i as Card, n as NetworkSvgGraph, o as PRESET_NETWORKS, r as PropagationPlayer, s as Trash, t as NeuronInspectorPanel } from "../../../../../chunks/NeuronInspectorPanel.js";
import { t as PageHeader } from "../../../../../chunks/PageHeader.js";
import { a as MascotSpeechScene, r as ACTIVATION_FUNCTIONS, s as Dices } from "../../../../../chunks/forward-pass.js";
import { t as Layers } from "../../../../../chunks/layers.js";
import { t as Icon } from "../../../../../chunks/Icon.js";
import { t as Book_open } from "../../../../../chunks/book-open.js";
import { t as Trophy } from "../../../../../chunks/trophy.js";
import { t as Network } from "../../../../../chunks/network.js";
import { t as Button } from "../../../../../chunks/Button.js";
import { t as Badge } from "../../../../../chunks/Badge.js";
import { t as Brain_circuit } from "../../../../../chunks/brain-circuit.js";
import { t as Circle_check } from "../../../../../chunks/circle-check.js";
import { t as Arrow_right } from "../../../../../chunks/arrow-right.js";
import { t as Rotate_ccw } from "../../../../../chunks/rotate-ccw.js";
// node_modules/@lucide/svelte/dist/icons/list-tree.svelte
var __iconData = {
	"name": "list-tree",
	"size": 24,
	"node": [
		["path", { "d": "M8 5h13" }],
		["path", { "d": "M13 12h8" }],
		["path", { "d": "M13 19h8" }],
		["path", { "d": "M3 10a2 2 0 0 0 2 2h3" }],
		["path", { "d": "M3 5v12a2 2 0 0 0 2 2h3" }]
	]
};
__iconData.node;
function List_tree($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/neural-network/NetworkControls.svelte
function NetworkControls($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const layers = derived(() => networkExplorerStore.layers);
		const inputs = derived(() => networkExplorerStore.inputs);
		const selectedPresetId = derived(() => networkExplorerStore.selectedPresetId);
		const activeTab = derived(() => networkExplorerStore.activeTab);
		$$renderer.push(`<div class="space-y-4"><div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs"><div class="flex flex-wrap items-center gap-1"><button type="button"${attr_class(`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${activeTab() === "visual" ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		Network($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>Interactive Canvas</span></button> <button type="button"${attr_class(`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${activeTab() === "table" ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		List_tree($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>Numerical Matrix View</span></button> <button type="button"${attr_class(`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${activeTab() === "guide" ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		Book_open($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>Worked Example &amp; Theory</span></button> <button type="button"${attr_class(`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${activeTab() === "challenge" ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		Trophy($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>Interactive Challenge</span></button></div> <div class="flex items-center gap-2 px-2"><span class="text-xs font-medium text-slate-500">Preset:</span> `);
		$$renderer.select({
			value: selectedPresetId(),
			onchange: (e) => networkExplorerStore.loadPreset(e.currentTarget.value),
			class: "rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(PRESET_NETWORKS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let preset = each_array[$$index];
				$$renderer.option({ value: preset.id }, ($$renderer) => {
					$$renderer.push(`${escape_html(preset.name)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
			if (selectedPresetId() === "custom") {
				$$renderer.push("<!--[0-->");
				$$renderer.option({
					value: "custom",
					disabled: true
				}, ($$renderer) => {
					$$renderer.push(`Custom Tuned Architecture`);
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		});
		$$renderer.push(`</div></div> `);
		Card($$renderer, {
			padding: "md",
			class: "border-slate-200",
			children: ($$renderer) => {
				$$renderer.push(`<div class="flex flex-col gap-4"><div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
				Layers($$renderer, { class: "h-4 w-4 text-blue-600" });
				$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-900">Network Architecture &amp; Inputs</h3></div> <div class="flex items-center gap-2">`);
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => networkExplorerStore.randomizeWeightsAndBiases(),
					ariaLabel: "Randomize all weights and biases",
					children: ($$renderer) => {
						Dices($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Randomize Parameters</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Button($$renderer, {
					variant: "secondary",
					size: "sm",
					onclick: () => networkExplorerStore.addHiddenLayer(),
					disabled: layers().filter((l) => l.type === "hidden").length >= 3,
					ariaLabel: "Add hidden layer",
					children: ($$renderer) => {
						Plus($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Add Hidden Layer</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
				const each_array_1 = ensure_array_like(layers());
				for (let lIdx = 0, $$length = each_array_1.length; lIdx < $$length; lIdx++) {
					let layer = each_array_1[lIdx];
					$$renderer.push(`<div class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5"><div><div class="flex items-center justify-between"><span class="text-xs font-semibold text-slate-800">${escape_html(layer.label)}</span> `);
					if (layer.type === "hidden") {
						$$renderer.push(`<!--[0--><button type="button" class="rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"${attr("aria-label", `Remove ${layer.label}`)}>`);
						Trash($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----></button>`);
					} else {
						$$renderer.push("<!--[-1-->");
						Badge($$renderer, {
							variant: layer.type === "input" ? "default" : "success",
							children: ($$renderer) => {
								$$renderer.push(`<!---->${escape_html(layer.type)}`);
							},
							$$slots: { default: true }
						});
					}
					$$renderer.push(`<!--]--></div> <div class="mt-3 flex items-center justify-between text-xs text-slate-600"><span class="font-medium">Neurons:</span> <div class="flex items-center gap-1.5"><button type="button" class="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"${attr("disabled", layer.neuronCount <= 1, true)}${attr("aria-label", `Decrease neuron count in ${layer.label}`)}>-</button> <span class="w-5 text-center font-semibold text-slate-900">${escape_html(layer.neuronCount)}</span> <button type="button" class="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"${attr("disabled", layer.type === "input" ? layer.neuronCount >= 4 : layer.type === "hidden" ? layer.neuronCount >= 5 : layer.neuronCount >= 3, true)}${attr("aria-label", `Increase neuron count in ${layer.label}`)}>+</button></div></div> `);
					if (layer.type !== "input") {
						$$renderer.push(`<!--[0--><div class="mt-3"><label${attr("for", `activation-select-${layer.id}`)} class="mb-1 block text-[11px] font-semibold text-slate-500">Activation Function:</label> `);
						$$renderer.select({
							id: `activation-select-${layer.id}`,
							value: layer.activation,
							onchange: (e) => networkExplorerStore.updateLayerActivation(lIdx, e.currentTarget.value),
							class: "w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
						}, ($$renderer) => {
							$$renderer.push(`<!--[-->`);
							const each_array_2 = ensure_array_like(Object.values(ACTIVATION_FUNCTIONS));
							for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
								let act = each_array_2[$$index_1];
								$$renderer.option({ value: act.name }, ($$renderer) => {
									$$renderer.push(`${escape_html(act.name.toUpperCase())} (${escape_html(act.range)})`);
								});
							}
							$$renderer.push(`<!--]-->`);
						});
						$$renderer.push(`</div>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div> `);
					if (layer.type === "input") {
						$$renderer.push(`<!--[0--><div class="mt-3 space-y-2 border-t border-slate-200/80 pt-2.5"><span class="block text-[11px] font-semibold tracking-wider text-slate-600 uppercase">Test Inputs (x):</span> <!--[-->`);
						const each_array_3 = ensure_array_like(inputs());
						for (let inpIdx = 0, $$length = each_array_3.length; inpIdx < $$length; inpIdx++) {
							let inputVal = each_array_3[inpIdx];
							$$renderer.push(`<div class="flex items-center justify-between gap-2 text-xs"><span class="font-mono font-semibold text-blue-700">x${escape_html(inpIdx + 1)}:</span> <input type="range" min="-2.0" max="2.0" step="0.05"${attr("value", inputVal)} class="h-1.5 w-24 accent-blue-600"/> <input type="number" step="0.1"${attr("value", inputVal)} class="w-14 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800"/></div>`);
						}
						$$renderer.push(`<!--]--></div>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				}
				$$renderer.push(`<!--]--></div></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div>`);
	});
}
// src/lib/features/neural-network/NumericalTableView.svelte
function NumericalTableView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const layers = derived(() => networkExplorerStore.layers);
		const weights = derived(() => networkExplorerStore.weights);
		const biases = derived(() => networkExplorerStore.biases);
		const forwardPass = derived(() => networkExplorerStore.forwardPass);
		$$renderer.push(`<div class="space-y-6">`);
		Card($$renderer, {
			padding: "md",
			class: "border-slate-200",
			children: ($$renderer) => {
				$$renderer.push(`<div class="mb-4 border-b border-slate-100 pb-3"><h3 class="text-sm font-semibold text-slate-900">Numerical Layer Matrix Breakdown</h3> <p class="text-xs text-slate-500">Complete mathematical table of all weights, biases, weighted sums (z), and activation
        outputs (a).</p></div> <div class="space-y-6"><div class="space-y-2"><h4 class="text-xs font-semibold tracking-wider text-blue-900 uppercase">Layer 0: Input Values (x)</h4> <div class="overflow-x-auto rounded-xl border border-slate-200"><table class="w-full text-left font-mono text-xs"><thead class="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500"><tr><th class="p-2.5">Neuron</th><th class="p-2.5">Variable</th><th class="p-2.5">Raw Value</th><th class="p-2.5">Activation Output (a)</th></tr></thead><tbody class="divide-y divide-slate-100"><!--[-->`);
				const each_array = ensure_array_like(forwardPass().inputs);
				for (let i = 0, $$length = each_array.length; i < $$length; i++) {
					let inputVal = each_array[i];
					$$renderer.push(`<tr class="hover:bg-slate-50"><td class="p-2.5 font-sans font-medium text-slate-600">Input ${escape_html(i + 1)}</td><td class="p-2.5 font-semibold text-blue-700">x${escape_html(i + 1)}</td><td class="p-2.5">${escape_html(inputVal.toFixed(3))}</td><td class="p-2.5 font-semibold text-emerald-700">${escape_html(inputVal.toFixed(3))}</td></tr>`);
				}
				$$renderer.push(`<!--]--></tbody></table></div></div> <!--[-->`);
				const each_array_1 = ensure_array_like(layers().slice(1));
				for (let lOffset = 0, $$length = each_array_1.length; lOffset < $$length; lOffset++) {
					let layer = each_array_1[lOffset];
					const lIdx = lOffset + 1;
					const layerOutputs = forwardPass().layerOutputs[lIdx] ?? [];
					const layerSums = forwardPass().layerWeightedSums[lIdx] ?? [];
					const layerWeights = weights()[lIdx - 1] ?? [];
					const layerBiases = biases()[lIdx - 1] ?? [];
					$$renderer.push(`<div class="space-y-2"><div class="flex items-center justify-between"><h4 class="text-xs font-semibold tracking-wider text-indigo-900 uppercase">Layer ${escape_html(lIdx)}: ${escape_html(layer.label)} (${escape_html(layer.activation.toUpperCase())} Activation)</h4> `);
					Badge($$renderer, {
						variant: layer.type === "output" ? "success" : "info",
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(layer.type)}`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> <div class="overflow-x-auto rounded-xl border border-slate-200"><table class="w-full text-left font-mono text-xs"><thead class="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500"><tr><th class="p-2.5">Neuron</th><th class="p-2.5">Incoming Weights (w)</th><th class="p-2.5">Bias (b)</th><th class="p-2.5">Weighted Sum (z = Σw·x + b)</th><th class="p-2.5">Activation (a = f(z))</th></tr></thead><tbody class="divide-y divide-slate-100"><!--[-->`);
					const each_array_2 = ensure_array_like(Array.from({ length: layer.neuronCount }));
					for (let j = 0, $$length = each_array_2.length; j < $$length; j++) {
						each_array_2[j];
						const neuronWeights = layerWeights[j] ?? [];
						const biasVal = layerBiases[j] ?? 0;
						const sumVal = layerSums[j] ?? 0;
						const outVal = layerOutputs[j] ?? 0;
						const label = layer.type === "output" ? `y${j + 1}` : `h${lIdx},${j + 1}`;
						$$renderer.push(`<tr class="hover:bg-slate-50"><td class="p-2.5 font-sans font-semibold text-slate-800">${escape_html(label)}</td><td class="p-2.5"><div class="flex flex-wrap gap-1"><!--[-->`);
						const each_array_3 = ensure_array_like(neuronWeights);
						for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
							let w = each_array_3[i];
							$$renderer.push(`<span${attr_class(`rounded px-1.5 py-0.5 text-[11px] ${w >= 0 ? "border border-blue-200 bg-blue-50 text-blue-800" : "border border-rose-200 bg-rose-50 text-rose-800"}`)}>w${escape_html(i + 1)}=${escape_html(w >= 0 ? `+${w.toFixed(2)}` : w.toFixed(2))}</span>`);
						}
						$$renderer.push(`<!--]--></div></td><td${attr_class(`p-2.5 font-semibold ${biasVal >= 0 ? "text-emerald-700" : "text-rose-700"}`)}>${escape_html(biasVal >= 0 ? `+${biasVal.toFixed(2)}` : biasVal.toFixed(2))}</td><td class="p-2.5 font-semibold text-indigo-700">${escape_html(sumVal.toFixed(4))}</td><td class="p-2.5 text-sm font-semibold text-emerald-700">${escape_html(outVal.toFixed(4))}</td></tr>`);
					}
					$$renderer.push(`<!--]--></tbody></table></div></div>`);
				}
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div>`);
	});
}
// src/lib/features/neural-network/EducationalGuide.svelte
function EducationalGuide($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { mode = "guide" } = $$props;
		let challengeInput1 = 1;
		let challengeInput2 = .5;
		let challengeWeight1 = .4;
		let challengeWeight2 = .2;
		let challengeBias = -.1;
		const challengeZ = derived(() => challengeInput1 * challengeWeight1 + challengeInput2 * challengeWeight2 + challengeBias);
		const challengeA = derived(() => 1 / (1 + Math.exp(-challengeZ())));
		const isChallengeSolved = derived(() => challengeA() >= .85);
		function loadWorkedExampleIntoCanvas() {
			networkExplorerStore.loadPreset("single-neuron");
			networkExplorerStore.activeTab = "visual";
		}
		$$renderer.push(`<div class="space-y-6">`);
		if (mode === "guide") {
			$$renderer.push("<!--[0-->");
			Card($$renderer, {
				padding: "md",
				class: "border-indigo-100 bg-gradient-to-br from-white via-indigo-50/20 to-blue-50/30",
				children: ($$renderer) => {
					$$renderer.push(`<div class="flex items-start gap-4"><div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">`);
					Brain_circuit($$renderer, { class: "h-6 w-6" });
					$$renderer.push(`<!----></div> <div class="space-y-2"><div class="flex items-center gap-2">`);
					Badge($$renderer, {
						variant: "info",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Concept Guide`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> <span class="text-xs font-semibold text-slate-500">Beginner-Friendly Walkthrough</span></div> <h3 class="text-lg font-semibold text-slate-900">How Artificial Neural Networks Actually Think</h3> <p class="max-w-3xl text-sm leading-relaxed text-slate-600">An artificial neural network is a mathematical model inspired by biological brain
            neurons. Instead of writing fixed rules for every problem, a neural network processes
            incoming numbers through layers of connected nodes, weighting important signals and
            ignoring irrelevant noise.</p></div></div>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">`);
			Card($$renderer, {
				padding: "sm",
				class: "border-blue-100",
				children: ($$renderer) => {
					$$renderer.push(`<span class="text-xs font-semibold tracking-wider text-blue-700 uppercase">1. Inputs (x)</span> <h4 class="mt-1 text-sm font-semibold text-slate-900">Raw Data Features</h4> <p class="mt-1 text-xs leading-relaxed text-slate-500">Measurements feeding into the network (e.g. house square footage, exam hours, image pixel
          values).</p>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			Card($$renderer, {
				padding: "sm",
				class: "border-indigo-100",
				children: ($$renderer) => {
					$$renderer.push(`<span class="text-xs font-semibold tracking-wider text-indigo-700 uppercase">2. Weights (w)</span> <h4 class="mt-1 text-sm font-semibold text-slate-900">Connection Strength</h4> <p class="mt-1 text-xs leading-relaxed text-slate-500">Positive weights strengthen signals; negative weights inhibit them. They act as volume
          knobs on incoming information.</p>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			Card($$renderer, {
				padding: "sm",
				class: "border-amber-100",
				children: ($$renderer) => {
					$$renderer.push(`<span class="text-xs font-semibold tracking-wider text-amber-700 uppercase">3. Bias (b)</span> <h4 class="mt-1 text-sm font-semibold text-slate-900">Activation Threshold</h4> <p class="mt-1 text-xs leading-relaxed text-slate-500">A baseline preference added to the sum, controlling how easily the neuron fires even when
          inputs are zero.</p>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			Card($$renderer, {
				padding: "sm",
				class: "border-emerald-100",
				children: ($$renderer) => {
					$$renderer.push(`<span class="text-xs font-semibold tracking-wider text-emerald-700 uppercase">4. Activation (a)</span> <h4 class="mt-1 text-sm font-semibold text-slate-900">Non-Linearity</h4> <p class="mt-1 text-xs leading-relaxed text-slate-500">Functions like ReLU or Sigmoid that transform raw sums into meaningful decisions or
          bounded probabilities.</p>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> `);
			Card($$renderer, {
				padding: "lg",
				class: "border-slate-200",
				children: ($$renderer) => {
					$$renderer.push(`<div class="mb-4 flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between"><div><div class="flex items-center gap-2">`);
					Badge($$renderer, {
						variant: "default",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Worked Example`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> <span class="text-xs font-semibold text-slate-700">The Anatomy of a Single Calculation</span></div> <p class="mt-1 text-xs text-slate-500">Walk through the exact math executed behind the scenes.</p></div> `);
					Button($$renderer, {
						variant: "secondary",
						size: "sm",
						onclick: loadWorkedExampleIntoCanvas,
						children: ($$renderer) => {
							$$renderer.push(`<span>Load into Explorer Canvas</span> `);
							Arrow_right($$renderer, { class: "h-4 w-4" });
							$$renderer.push(`<!---->`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div> <div class="space-y-4 text-xs"><div class="flex items-start gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800">1</span> <div><strong class="text-slate-900">Given Inputs and Parameters:</strong> <div class="mt-1.5 flex flex-wrap gap-2 font-mono text-[11px]"><span class="rounded bg-slate-100 px-2 py-0.5">Input x₁ = 1.0</span> <span class="rounded bg-slate-100 px-2 py-0.5">Input x₂ = 0.5</span> <span class="rounded bg-blue-50 px-2 py-0.5 text-blue-800">Weight w₁ = 0.8</span> <span class="rounded bg-rose-50 px-2 py-0.5 text-rose-800">Weight w₂ = -0.6</span> <span class="rounded bg-amber-50 px-2 py-0.5 text-amber-900">Bias b = 0.2</span></div></div></div> <div class="flex items-start gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800">2</span> <div><strong class="text-slate-900">Calculate the Weighted Sum (z):</strong> <p class="mt-0.5 text-slate-600">Multiply each input by its weight, then add the bias:</p> <div class="mt-1.5 rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 font-mono text-slate-800">z = (x₁ · w₁) + (x₂ · w₂) + b<br/> z = (1.0 · 0.8) + (0.5 · -0.6) + 0.2<br/> z = 0.80 - 0.30 + 0.20 = <strong class="text-indigo-700">0.70</strong></div></div></div> <div class="flex items-start gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800">3</span> <div><strong class="text-slate-900">Apply Activation Function (Sigmoid):</strong> <p class="mt-0.5 text-slate-600">Squash z into the range [0, 1] using the logistic function:</p> <div class="mt-1.5 rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 font-mono text-slate-800">a = 1 / (1 + e^(-z))<br/> a = 1 / (1 + e^(-0.70))<br/> a = 1 / (1 + 0.4966) = <strong class="text-emerald-700">0.6682</strong></div></div></div></div>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!---->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		Card($$renderer, {
			padding: "lg",
			class: "border-emerald-200 bg-gradient-to-br from-emerald-50/40 via-white to-teal-50/30",
			children: ($$renderer) => {
				$$renderer.push(`<div class="flex items-start justify-between gap-4"><div><div class="flex items-center gap-2">`);
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						Trophy($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Interactive Mini-Challenge`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> <h4 class="text-base font-semibold text-slate-900">The Target Output Gatekeeper</h4></div> <p class="mt-1 max-w-xl text-xs leading-relaxed text-slate-600"><strong>Mission:</strong> Tune the weights and bias so the neuron fires with an activation
          output of <strong>at least 0.85</strong> (85% certainty) using the Sigmoid activation!</p></div> `);
				if (isChallengeSolved()) {
					$$renderer.push("<!--[0-->");
					Badge($$renderer, {
						variant: "success",
						size: "md",
						class: "animate-bounce bg-emerald-100 px-3 py-1 text-xs text-emerald-800",
						children: ($$renderer) => {
							Circle_check($$renderer, { class: "h-4 w-4" });
							$$renderer.push(`<!----> Challenge Solved!`);
						},
						$$slots: { default: true }
					});
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div> <div class="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-2xs sm:grid-cols-3"><div><label for="ch-weight-1" class="mb-1 block text-xs font-semibold text-slate-600">Weight 1 (w₁):</label> <div class="flex items-center gap-2"><input id="ch-weight-1" type="range" min="-2.0" max="3.0" step="0.1"${attr("value", challengeWeight1)} class="h-1.5 w-full accent-indigo-600"/> <span class="w-10 font-mono text-xs font-semibold text-slate-800">${escape_html(challengeWeight1.toFixed(1))}</span></div></div> <div><label for="ch-weight-2" class="mb-1 block text-xs font-semibold text-slate-600">Weight 2 (w₂):</label> <div class="flex items-center gap-2"><input id="ch-weight-2" type="range" min="-2.0" max="3.0" step="0.1"${attr("value", challengeWeight2)} class="h-1.5 w-full accent-indigo-600"/> <span class="w-10 font-mono text-xs font-semibold text-slate-800">${escape_html(challengeWeight2.toFixed(1))}</span></div></div> <div><label for="ch-bias" class="mb-1 block text-xs font-semibold text-slate-600">Bias (b):</label> <div class="flex items-center gap-2"><input id="ch-bias" type="range" min="-2.0" max="2.0" step="0.1"${attr("value", challengeBias)} class="h-1.5 w-full accent-amber-600"/> <span class="w-10 font-mono text-xs font-semibold text-slate-800">${escape_html(challengeBias.toFixed(1))}</span></div></div></div> <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2"><div class="flex items-center gap-3 text-xs"><span class="font-mono font-semibold text-slate-600">z = ${escape_html(challengeZ().toFixed(3))}</span> <span class="text-slate-300">→</span> <span class="font-semibold text-slate-700">Activation Output:</span> <span${attr_class(`font-mono text-base font-bold ${isChallengeSolved() ? "text-emerald-600" : "text-slate-800"}`)}>${escape_html(challengeA().toFixed(4))}</span> <span class="font-sans text-slate-400">(Target: ≥ 0.8500)</span></div> `);
				Button($$renderer, {
					variant: "ghost",
					size: "sm",
					onclick: () => {
						challengeWeight1 = .4;
						challengeWeight2 = .2;
						challengeBias = -.1;
					},
					class: "text-xs text-slate-500",
					children: ($$renderer) => {
						Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Reset Challenge</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div>`);
	});
}
// src/lib/features/neural-network/NeuralNetworkExplorerView.svelte
function NeuralNetworkExplorerView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeTab = derived(() => networkExplorerStore.activeTab);
		$$renderer.push(`<div class="space-y-6">`);
		PageHeader($$renderer, {
			title: "Neural Network Explorer",
			description: "Experiment with layers, weights, biases, and activation functions to see how signals move through a neural network."
		});
		$$renderer.push(`<!----> `);
		MascotSpeechScene($$renderer, {
			mood: "explaining",
			accent: "purple",
			speakerTag: "Visual Guide",
			headline: "Click any neuron or wire to inspect the live math!",
			dialogue: "Blue nodes hold input clues, purple hidden nodes combine weighted signals plus bias, and green output nodes produce a 0%–100% prediction."
		});
		$$renderer.push(`<!----> `);
		NetworkControls($$renderer, {});
		$$renderer.push(`<!----> `);
		if (activeTab() === "visual") {
			$$renderer.push(`<!--[0--><div class="space-y-6">`);
			PropagationPlayer($$renderer, {});
			$$renderer.push(`<!----> `);
			NetworkSvgGraph($$renderer, {});
			$$renderer.push(`<!----> `);
			NeuronInspectorPanel($$renderer, {});
			$$renderer.push(`<!----></div>`);
		} else if (activeTab() === "table") {
			$$renderer.push("<!--[1-->");
			NumericalTableView($$renderer, {});
		} else if (activeTab() === "guide") {
			$$renderer.push("<!--[2-->");
			EducationalGuide($$renderer, { mode: "guide" });
		} else if (activeTab() === "challenge") {
			$$renderer.push("<!--[3-->");
			EducationalGuide($$renderer, { mode: "challenge" });
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/playground/ai/neural-network-explorer/+page.svelte
function _page($$renderer) {
	head("1j2vnwo", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Neural Network Explorer | Tech Playground</title>`);
		});
	});
	NeuralNetworkExplorerView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map