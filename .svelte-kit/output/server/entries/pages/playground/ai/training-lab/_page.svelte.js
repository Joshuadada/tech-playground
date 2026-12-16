import { i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../../../chunks/server.js";
import { t as Icon } from "../../../../../chunks/Icon.js";
import { t as Cpu } from "../../../../../chunks/cpu.js";
import { t as PageHeader } from "../../../../../chunks/PageHeader.js";
import { _ as Chevron_left, a as TrainingControlsPanel, c as DatasetSplitPanel, d as DatasetControls, f as DatasetSelector, g as Chevron_right, h as Circle_question_mark, i as TrainingMetricsCharts, l as DatasetInspector, n as PredictionInspectionCard, o as TrainingHyperparametersConfig, p as datasetExplorerStore, r as DecisionBoundaryCanvas, t as TrainingParameterDiffModal, u as DatasetScatterPlot, y as Activity } from "../../../../../chunks/TrainingParameterDiffModal.js";
import { t as Chart_column } from "../../../../../chunks/chart-column.js";
import { t as Book_open } from "../../../../../chunks/book-open.js";
import { t as Sparkles } from "../../../../../chunks/sparkles.js";
import { t as Trophy } from "../../../../../chunks/trophy.js";
import { t as Lightbulb } from "../../../../../chunks/lightbulb.js";
import { t as Layers } from "../../../../../chunks/layers.js";
import { t as Circle_check } from "../../../../../chunks/circle-check.js";
import { t as Circle_x } from "../../../../../chunks/circle-x.js";
import { a as MascotSpeechScene } from "../../../../../chunks/forward-pass.js";
// node_modules/@lucide/svelte/dist/icons/chart-scatter.svelte
var __iconData$3 = {
	"name": "chart-scatter",
	"size": 24,
	"node": [
		["circle", {
			"cx": "7.5",
			"cy": "7.5",
			"r": ".5",
			"fill": "currentColor"
		}],
		["circle", {
			"cx": "18.5",
			"cy": "5.5",
			"r": ".5",
			"fill": "currentColor"
		}],
		["circle", {
			"cx": "11.5",
			"cy": "11.5",
			"r": ".5",
			"fill": "currentColor"
		}],
		["circle", {
			"cx": "7.5",
			"cy": "16.5",
			"r": ".5",
			"fill": "currentColor"
		}],
		["circle", {
			"cx": "17.5",
			"cy": "14.5",
			"r": ".5",
			"fill": "currentColor"
		}],
		["path", { "d": "M3 3v16a2 2 0 0 0 2 2h16" }]
	],
	"aliases": ["scatter-chart"]
};
__iconData$3.node;
function Chart_scatter($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/graduation-cap.svelte
var __iconData$2 = {
	"name": "graduation-cap",
	"size": 24,
	"node": [
		["path", { "d": "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" }],
		["path", { "d": "M22 10v6" }],
		["path", { "d": "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }]
	]
};
__iconData$2.node;
function Graduation_cap($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/table.svelte
var __iconData$1 = {
	"name": "table",
	"size": 24,
	"node": [
		["path", { "d": "M12 3v18" }],
		["rect", {
			"width": "18",
			"height": "18",
			"x": "3",
			"y": "3",
			"rx": "2"
		}],
		["path", { "d": "M3 9h18" }],
		["path", { "d": "M3 15h18" }]
	]
};
__iconData$1.node;
function Table($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/trending-down.svelte
var __iconData = {
	"name": "trending-down",
	"size": 24,
	"node": [["path", { "d": "M16 17h6v-6" }], ["path", { "d": "m22 17-8.5-8.5-5 5L2 7" }]]
};
__iconData.node;
function Trending_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/training-lab/DatasetStatisticsPanel.svelte
function DatasetStatisticsPanel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const statistics = derived(() => datasetExplorerStore.statistics);
		const metadata = derived(() => datasetExplorerStore.metadata);
		const class0 = derived(() => statistics().classDistribution[0]);
		const class1 = derived(() => statistics().classDistribution[1]);
		$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center justify-between border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
		Chart_column($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Dataset Statistics &amp; Profile</h3></div> <span class="text-xs text-slate-400">Live Descriptive Stats</span></div> <div class="grid grid-cols-3 gap-3"><div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center"><div class="text-[11px] font-medium text-slate-500">Total Samples (N)</div> <div class="mt-1 text-lg font-semibold text-slate-800">${escape_html(statistics().totalSamples)}</div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center"><div class="text-[11px] font-medium text-slate-500">Features (D)</div> <div class="mt-1 text-lg font-semibold text-blue-600">2 <span class="text-xs font-normal text-slate-400">(${escape_html(metadata().featureSymbols[0])}, ${escape_html(metadata().featureSymbols[1])})</span></div></div> <div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center"><div class="text-[11px] font-medium text-slate-500">Target Classes (K)</div> <div class="mt-1 text-lg font-semibold text-emerald-600">${escape_html(statistics().classCount)}</div></div></div> <div class="space-y-2"><div class="flex items-center justify-between text-xs"><span class="font-semibold text-slate-700">Class Balance Distribution</span> <span class="text-slate-400">${escape_html(class0()?.count ?? 0)} Class A vs ${escape_html(class1()?.count ?? 0)} Class B</span></div> <div class="flex h-3 w-full overflow-hidden rounded-full bg-slate-100"><div class="bg-blue-500 transition-all duration-300"${attr_style(`width: ${stringify(class0()?.percentage ?? 50)}%`)}${attr("title", `Class A: ${stringify(class0()?.percentage ?? 50)}%`)}></div> <div class="bg-amber-400 transition-all duration-300"${attr_style(`width: ${stringify(class1()?.percentage ?? 50)}%`)}${attr("title", `Class B: ${stringify(class1()?.percentage ?? 50)}%`)}></div></div> <div class="flex justify-between text-[11px] font-medium text-slate-500"><span class="font-semibold text-blue-700">● ${escape_html(metadata().classLabels[0])}: ${escape_html(class0()?.percentage ?? 50)}%</span> <span class="font-semibold text-amber-700">◆ ${escape_html(metadata().classLabels[1])}: ${escape_html(class1()?.percentage ?? 50)}%</span></div></div> <div class="space-y-2 pt-1"><div class="text-xs font-semibold text-slate-700">Feature Distributions</div> <div class="overflow-x-auto"><table class="w-full text-left text-xs"><thead><tr class="border-b border-slate-100 text-[11px] font-semibold text-slate-400"><th class="pb-1.5 font-medium">Feature</th><th class="pb-1.5 text-right font-medium">Min</th><th class="pb-1.5 text-right font-medium">Max</th><th class="pb-1.5 text-right font-medium">Mean (μ)</th><th class="pb-1.5 text-right font-medium">Range (Δ)</th></tr></thead><tbody class="divide-y divide-slate-100/70 font-mono text-slate-700"><!--[-->`);
		const each_array = ensure_array_like(statistics().featureStats);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let f = each_array[$$index];
			$$renderer.push(`<tr><td class="py-1.5 font-sans font-medium text-slate-800"><span class="font-semibold text-blue-600">${escape_html(f.symbol)}</span>: ${escape_html(f.name)}</td><td class="py-1.5 text-right text-slate-600">${escape_html(f.min.toFixed(2))}</td><td class="py-1.5 text-right text-slate-600">${escape_html(f.max.toFixed(2))}</td><td class="py-1.5 text-right font-semibold text-slate-800">${escape_html(f.mean.toFixed(2))}</td><td class="py-1.5 text-right text-slate-500">${escape_html(f.range.toFixed(2))}</td></tr>`);
		}
		$$renderer.push(`<!--]--></tbody></table></div></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetInspectionTable.svelte
function DatasetInspectionTable($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const metadata = derived(() => datasetExplorerStore.metadata);
		const visiblePoints = derived(() => datasetExplorerStore.visiblePoints);
		const selectedPoint = derived(() => datasetExplorerStore.selectedPoint);
		const splitMap = derived(() => datasetExplorerStore.splitMap);
		const activeSubset = derived(() => datasetExplorerStore.activeSubset);
		let currentPage = 1;
		const pageSize = 12;
		const totalPages = derived(() => Math.max(1, Math.ceil(visiblePoints().length / pageSize)));
		const pagedPoints = derived(() => {
			return visiblePoints().slice(0, 12);
		});
		$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-2">`);
		Table($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">Numerical Data Records Table</h3></div> <div class="flex items-center gap-2 text-xs text-slate-500"><span>Subset: <b class="text-slate-700 capitalize">${escape_html(activeSubset())}</b></span> <span>•</span> <span>Total: <b class="text-slate-700">${escape_html(visiblePoints().length)}</b> rows</span></div></div> <div class="overflow-x-auto rounded-xl border border-slate-100"><table class="w-full text-left text-xs"><thead class="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold text-slate-500"><tr><th class="px-3 py-2.5">Sample ID</th><th class="px-3 py-2.5">${escape_html(metadata().featureSymbols[0])} (${escape_html(metadata().featureNames[0])})</th><th class="px-3 py-2.5">${escape_html(metadata().featureSymbols[1])} (${escape_html(metadata().featureNames[1])})</th><th class="px-3 py-2.5">Target Label (y)</th><th class="px-3 py-2.5">Split Assignment</th><th class="px-3 py-2.5 text-right">Action</th></tr></thead><tbody class="divide-y divide-slate-100 font-mono"><!--[-->`);
		const each_array = ensure_array_like(pagedPoints());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let pt = each_array[$$index];
			const isSelected = selectedPoint()?.id === pt.id;
			const isClass0 = pt.label === 0;
			const splitSub = splitMap().get(pt.id) || "train";
			$$renderer.push(`<tr${attr_class(`cursor-pointer transition-colors ${isSelected ? "bg-blue-50/70 font-semibold text-blue-900" : "text-slate-700 hover:bg-slate-50/80"}`)}><td class="px-3 py-2 font-semibold">${escape_html(pt.id)}</td><td class="px-3 py-2">${escape_html(pt.features[0].toFixed(4))}</td><td class="px-3 py-2">${escape_html(pt.features[1].toFixed(4))}</td><td class="px-3 py-2 font-sans"><span${attr_class(`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${isClass0 ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`)}><span${attr_class(`h-1.5 w-1.5 rounded-full ${isClass0 ? "bg-blue-500" : "bg-amber-500"}`)}></span> ${escape_html(metadata().classLabels[pt.label])} (${escape_html(pt.label)})</span></td><td class="px-3 py-2 font-sans"><span${attr_class(`rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${splitSub === "train" ? "bg-blue-100 text-blue-800" : splitSub === "validation" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`)}>${escape_html(splitSub)}</span></td><td class="px-3 py-2 text-right font-sans"><button type="button"${attr_class(`rounded px-2 py-0.5 text-[11px] font-medium ${isSelected ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-200"}`)}>${escape_html(isSelected ? "Selected" : "Inspect")}</button></td></tr>`);
		}
		$$renderer.push(`<!--]--></tbody></table></div> <div class="flex items-center justify-between pt-2"><span class="text-xs text-slate-400">Page <b class="text-slate-700">${escape_html(currentPage)}</b> of <b class="text-slate-700">${escape_html(totalPages())}</b></span> <div class="flex items-center gap-1"><button type="button"${attr("disabled", true, true)} class="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40">`);
		Chevron_left($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Prev</span></button> <button type="button"${attr("disabled", currentPage >= totalPages(), true)} class="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"><span>Next</span> `);
		Chevron_right($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></button></div></div></div>`);
	});
}
// src/lib/features/training-lab/DatasetEducationalGuide.svelte
function DatasetEducationalGuide($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const quizQuestions = [
			{
				id: 1,
				question: "What do 'features' represent in a machine learning dataset?",
				options: [
					"The final predictions generated by the AI model.",
					"The input measurements or properties used by the model to make predictions.",
					"The total memory required to store the dataset in RAM.",
					"The error rate calculated after 100 training epochs."
				],
				correctIndex: 1,
				explanation: "Features are the measurable input properties (like x₁ and x₂ coordinates, or height and weight) fed into an algorithm to help it recognise patterns."
			},
			{
				id: 2,
				question: "Why must we evaluate a machine learning model on an unseen 'Test Set'?",
				options: [
					"Because training datasets are destroyed once training finishes.",
					"To verify whether the model learned general concepts or merely memorised the examples.",
					"Because computers cannot calculate accuracy on large datasets.",
					"To adjust the synaptic connection weights during the final pass."
				],
				correctIndex: 1,
				explanation: "Just like a teacher gives students new questions on an exam rather than the exact homework questions, the Test Set proves whether an AI has truly generalised or just 'cheated' by memorising."
			},
			{
				id: 3,
				question: "Which of the following dataset patterns CANNOT be divided with a single straight line?",
				options: [
					"Linearly Separable clusters.",
					"XOR (Exclusive OR) diagonal distribution.",
					"Two clusters separated by a wide vertical gap.",
					"Two distinct horizontal strips."
				],
				correctIndex: 1,
				explanation: "XOR has diagonal matching classes. Any single straight line will misclassify at least 25% of the data, which is why multi-layer neural networks were invented."
			},
			{
				id: 4,
				question: "In supervised learning, what does the 'label' represent?",
				options: [
					"The target category or correct answer the model is trying to predict.",
					"The number of neurons in a hidden layer.",
					"The filename of the CSV document.",
					"The random seed number used to shuffle the data."
				],
				correctIndex: 0,
				explanation: "The label (y) is the ground-truth answer. In our 2D explorer, it tells us whether each point belongs to Class 0 or Class 1."
			}
		];
		let userAnswers = {};
		let submitted = false;
		const answeredCount = derived(() => Object.keys(userAnswers).length);
		derived(() => {
			let s = 0;
			for (const q of quizQuestions) if (userAnswers[q.id] === q.correctIndex) s++;
			return s;
		});
		$$renderer.push(`<div class="space-y-6"><div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div class="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center gap-2 text-sm font-semibold text-blue-700">`);
		Sparkles($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <h4>1. What is Data &amp; Datasets?</h4></div> <p class="text-xs leading-relaxed text-slate-600"><b>Data</b> consists of recorded observations, measurements, or facts collected from the
        world. A <b>dataset</b> is an organised collection of these observations arranged so that both
        humans and algorithms can analyse them.</p> <p class="text-xs leading-relaxed text-slate-500">In our explorer, each observation is a single 2D point plotted on a Cartesian coordinate
        plane.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center gap-2 text-sm font-semibold text-indigo-700">`);
		Lightbulb($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <h4>2. Features ($X$) vs Labels ($Y$)</h4></div> <p class="text-xs leading-relaxed text-slate-600"><b>Features</b> are the input characteristics used by the model (here, coordinate <b>x₁</b> and coordinate <b>x₂</b>).</p> <p class="text-xs leading-relaxed text-slate-600"><b>Labels</b> are the ground truth target answers (here, <b>Class 0</b> or <b>Class 1</b>)
        that the machine learning algorithm learns to predict from those features.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center gap-2 text-sm font-semibold text-amber-700">`);
		Book_open($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <h4>3. Why Data Geometry Matters</h4></div> <p class="text-xs leading-relaxed text-slate-600">A simple single neuron can only draw a <b>straight line</b> (a linear decision boundary). It
        easily separates the <i>Linearly Separable</i> dataset, but completely fails on <i>XOR</i>, <i>Circles</i>, and <i>Spirals</i>.</p> <p class="text-xs leading-relaxed text-slate-500">Complex geometric shapes require <b>multi-layer networks</b> with non-linear activation functions
        (like ReLU or Sigmoid) to carve out curved boundaries.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-center gap-2 text-sm font-semibold text-emerald-700">`);
		Trophy($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <h4>4. The Golden Rule of Splitting</h4></div> <p class="text-xs leading-relaxed text-slate-600">Never test a model on the data it trained on! If you do, a model might just <b>memorise</b> every sample rather than understanding the underlying pattern (known as <b>overfitting</b>).</p> <p class="text-xs leading-relaxed text-slate-500">We reserve 70% for <b>Training</b>, 15% for <b>Validation</b> (tuning), and 15% for <b>Testing</b> (final evaluation).</p></div></div> <div class="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-2">`);
		Circle_question_mark($$renderer, { class: "h-5 w-5 text-blue-600" });
		$$renderer.push(`<!----> <div><h3 class="text-sm font-semibold text-slate-900">Interactive Knowledge Check</h3> <p class="text-xs text-slate-500">Test your understanding of datasets, features, and partitioning.</p></div></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="space-y-6"><!--[-->`);
		const each_array = ensure_array_like(quizQuestions);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let q = each_array[idx];
			const selectedOpt = userAnswers[q.id];
			q.correctIndex;
			$$renderer.push(`<div class="space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/50 p-4"><div class="flex items-start justify-between gap-2"><h5 class="text-xs font-semibold text-slate-800"><span class="text-blue-600">Q${escape_html(idx + 1)}.</span> ${escape_html(q.question)}</h5> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <div class="space-y-1.5 pt-1"><!--[-->`);
			const each_array_1 = ensure_array_like(q.options);
			for (let optIdx = 0, $$length = each_array_1.length; optIdx < $$length; optIdx++) {
				let opt = each_array_1[optIdx];
				const isThisSelected = selectedOpt === optIdx;
				q.correctIndex;
				$$renderer.push(`<button type="button"${attr("disabled", submitted, true)}${attr_class(`w-full rounded-lg p-2.5 text-left text-xs transition-all ${isThisSelected ? "border border-blue-500 bg-blue-50 font-semibold text-blue-900 shadow-2xs" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`)}><div class="flex items-center gap-2"><span${attr_class(`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${isThisSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`)}>${escape_html(String.fromCharCode(65 + optIdx))}</span> <span>${escape_html(opt)}</span></div></button>`);
			}
			$$renderer.push(`<!--]--></div> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]--></div> `);
		$$renderer.push(`<!--[0--><div class="flex items-center justify-between pt-2"><span class="text-xs text-slate-400">${escape_html(answeredCount())} of ${escape_html(quizQuestions.length)} answered</span> <button type="button"${attr("disabled", answeredCount() < quizQuestions.length, true)} class="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-40">Check My Answers</button></div>`);
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/lib/features/training-lab/TrainingEducationalGuide.svelte
function TrainingEducationalGuide($$renderer) {
	const quizQuestions = [
		{
			id: "q1",
			question: "What is the role of backpropagation in training a neural network?",
			options: [
				"It computes the final class prediction from the input values",
				"It calculates the gradient of the loss with respect to each weight using the chain rule",
				"It randomly shuffles the training dataset after each epoch",
				"It increases the learning rate when loss is low"
			],
			correctIndex: 1,
			explanation: "Backpropagation uses calculus (the chain rule) to work backward through layers, calculating how much each individual weight contributed to the overall prediction error."
		},
		{
			id: "q2",
			question: "Why can a single-layer perceptron (no hidden layers) NOT solve the XOR problem?",
			options: [
				"Because XOR requires division operations",
				"Because XOR points cannot be separated by a single straight line",
				"Because perceptrons cannot have negative weights",
				"Because binary cross-entropy does not work with perceptrons"
			],
			correctIndex: 1,
			explanation: "XOR is non-linearly separable: opposite corners share the same label. A single straight line can never isolate both corners without also capturing the others. Hidden layers are required to bend and warp the feature space."
		},
		{
			id: "q3",
			question: "What happens if the learning rate (eta) is set too high?",
			options: [
				"The model learns in one single epoch perfectly",
				"The model weights bounce wildly and the loss may diverge or oscillate",
				"The gradients automatically shrink to zero",
				"The activation function turns off permanently"
			],
			correctIndex: 1,
			explanation: "A learning rate that is too high causes gradient descent to overshoot the minimum of the loss valley, leading to unstable oscillations or catastrophic divergence."
		},
		{
			id: "q4",
			question: "Why is it crucial to evaluate model accuracy on an isolated validation partition?",
			options: [
				"To test whether the network can generalise to unseen data rather than just memorising the training set",
				"To speed up gradient descent calculations",
				"Because training loss cannot be calculated mathematically",
				"To reset the network weights to random numbers"
			],
			correctIndex: 0,
			explanation: "A model could memorise training points (overfitting). Testing on an independent validation set proves whether the network discovered true underlying patterns that apply to new data."
		}
	];
	let userAnswers = {};
	let revealedAnswers = {};
	$$renderer.push(`<div class="space-y-8" data-testid="training-educational-guide"><div class="flex items-center gap-4 rounded-3xl border border-indigo-100 bg-linear-to-r from-indigo-50 to-blue-50 p-6 shadow-2xs"><div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xs">`);
	Graduation_cap($$renderer, { class: "h-7 w-7" });
	$$renderer.push(`<!----></div> <div><h2 class="text-lg font-semibold text-slate-900">How Neural Networks Learn: The Mathematics of Training</h2> <p class="text-xs text-slate-600">Discover how artificial neural networks adjust their internal weights using loss functions,
        calculus-based backpropagation, and gradient descent.</p></div></div> <div class="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="flex items-center gap-3"><div class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-blue-700">`);
	Activity($$renderer, { class: "h-4 w-4" });
	$$renderer.push(`<!----></div> <h3 class="text-sm font-semibold text-slate-800">The 4-Step Learning Cycle</h3></div> <p class="text-xs leading-relaxed text-slate-600">Every machine learning model improves through an iterative feedback loop called an <strong>epoch</strong>. In each epoch, the network performs four distinct mathematical stages:</p> <div class="grid grid-cols-1 gap-4 md:grid-cols-4"><div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"><div class="flex items-center justify-between"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">1</span> <span class="text-[10px] font-semibold tracking-wider text-blue-700 uppercase">Inference</span></div> <h4 class="text-xs font-semibold text-slate-800">Forward Pass</h4> <p class="text-[11px] text-slate-500">Input features propagate forward layer-by-layer: <code class="font-mono text-[10px]">z = W·a + b</code>, transformed by activation functions to produce probability <code class="font-mono text-[10px]">ŷ</code>.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"><div class="flex items-center justify-between"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-semibold text-white">2</span> <span class="text-[10px] font-semibold tracking-wider text-amber-700 uppercase">Objective</span></div> <h4 class="text-xs font-semibold text-slate-800">Loss Metric</h4> <p class="text-[11px] text-slate-500">The loss function measures how far predictions deviate from ground truth: <code class="font-mono text-[10px]">L = -[y·ln(ŷ) + (1-y)·ln(1-ŷ)]</code>.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"><div class="flex items-center justify-between"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-xs font-semibold text-white">3</span> <span class="text-[10px] font-semibold tracking-wider text-purple-700 uppercase">Calculus</span></div> <h4 class="text-xs font-semibold text-slate-800">Backpropagation</h4> <p class="text-[11px] text-slate-500">The chain rule works backwards to compute partial derivatives: <code class="font-mono text-[10px]">∂L/∂W</code> and <code class="font-mono text-[10px]">∂L/∂b</code> for every parameter.</p></div> <div class="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"><div class="flex items-center justify-between"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-semibold text-white">4</span> <span class="text-[10px] font-semibold tracking-wider text-emerald-700 uppercase">Optimization</span></div> <h4 class="text-xs font-semibold text-slate-800">Gradient Descent</h4> <p class="text-[11px] text-slate-500">Parameters are nudged downhill against the gradient: <code class="font-mono text-[10px]">W ← W - η·(∂L/∂W)</code> to minimize the overall loss.</p></div></div></div> <div class="grid grid-cols-1 gap-6 md:grid-cols-2"><div class="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="flex items-center gap-2">`);
	Layers($$renderer, { class: "h-5 w-5 text-indigo-600" });
	$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">The Historic XOR Challenge</h3></div> <p class="text-xs leading-relaxed text-slate-600">In 1969, Marvin Minsky and Seymour Papert published a mathematical proof showing that a
        single layer perceptron cannot compute the <strong>Exclusive-OR (XOR)</strong> function. Because
        positive instances (top-left and bottom-right) are crossed diagonally, no single straight boundary
        line can isolate them without misclassifying the other class.</p> <p class="text-xs leading-relaxed text-slate-600">This led to the first "AI Winter" until researchers proved that adding even a single <strong>hidden layer</strong> transforms the input coordinates into a higher-dimensional representation where the
        classes become linearly separable!</p></div> <div class="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="flex items-center gap-2">`);
	Trending_down($$renderer, { class: "h-5 w-5 text-amber-600" });
	$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-800">The Learning Rate (η) Balance</h3></div> <p class="text-xs leading-relaxed text-slate-600">The learning rate controls the step size taken down the loss surface during each parameter
        update:</p> <ul class="space-y-1.5 text-xs text-slate-600"><li class="flex items-start gap-2"><span class="font-semibold text-rose-600">•</span> <span><strong>Too High (> 2.0):</strong> The steps overshoot the minimum. The loss diverges to
            infinity or oscillates chaotically.</span></li> <li class="flex items-start gap-2"><span class="font-semibold text-amber-600">•</span> <span><strong>Too Low (&lt; 0.01):</strong> Progress is imperceptibly slow. The model may get trapped
            in flat plateaus.</span></li> <li class="flex items-start gap-2"><span class="font-semibold text-emerald-600">•</span> <span><strong>Ideal (0.2 – 0.8):</strong> The network smoothly glides down the gradient valley,
            converging reliably.</span></li></ul></div></div> <div class="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="flex items-center gap-3"><div class="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 text-purple-700">`);
	Circle_question_mark($$renderer, { class: "h-4 w-4" });
	$$renderer.push(`<!----></div> <div><h3 class="text-sm font-semibold text-slate-800">Check Your Understanding</h3> <p class="text-xs text-slate-500">Reinforce your knowledge with these quick conceptual questions.</p></div></div> <div class="space-y-6"><!--[-->`);
	const each_array = ensure_array_like(quizQuestions);
	for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
		let q = each_array[idx];
		const selectedOpt = userAnswers[q.id];
		const isRevealed = revealedAnswers[q.id];
		const isCorrect = selectedOpt === q.correctIndex;
		$$renderer.push(`<div class="space-y-3 rounded-2xl border border-slate-200 p-4"><div class="text-xs font-semibold text-slate-800">${escape_html(idx + 1)}. ${escape_html(q.question)}</div> <div class="space-y-2"><!--[-->`);
		const each_array_1 = ensure_array_like(q.options);
		for (let optIdx = 0, $$length = each_array_1.length; optIdx < $$length; optIdx++) {
			let opt = each_array_1[optIdx];
			const isSelected = selectedOpt === optIdx;
			$$renderer.push(`<button type="button"${attr("disabled", isRevealed, true)}${attr_class(`flex w-full items-start gap-3 rounded-xl border p-2.5 text-left text-xs transition-all ${isSelected ? "border-blue-600 bg-blue-50 font-semibold text-blue-950" : "border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100"}`)}><span${attr_class(`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] ${isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-400 text-slate-600"}`)}>${escape_html(String.fromCharCode(65 + optIdx))}</span> <span>${escape_html(opt)}</span></button>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (!isRevealed) $$renderer.push(`<!--[0--><button type="button"${attr("disabled", selectedOpt === void 0, true)} class="rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-opacity disabled:opacity-40">Check Answer</button>`);
		else {
			$$renderer.push(`<!--[-1--><div${attr_class(`flex items-start gap-2.5 rounded-xl p-3 text-xs ${isCorrect ? "border border-emerald-200 bg-emerald-50 text-emerald-950" : "border border-rose-200 bg-rose-50 text-rose-950"}`)}>`);
			if (isCorrect) {
				$$renderer.push("<!--[0-->");
				Circle_check($$renderer, { class: "h-4 w-4 shrink-0 text-emerald-600" });
			} else {
				$$renderer.push("<!--[-1-->");
				Circle_x($$renderer, { class: "h-4 w-4 shrink-0 text-rose-600" });
			}
			$$renderer.push(`<!--]--> <div><span class="font-semibold">${escape_html(isCorrect ? "Correct!" : "Incorrect.")}</span> <p class="mt-0.5 text-[11px] leading-relaxed opacity-90">${escape_html(q.explanation)}</p></div></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	}
	$$renderer.push(`<!--]--></div></div></div>`);
}
// src/lib/features/training-lab/TrainingLabView.svelte
function TrainingLabView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeTab = derived(() => datasetExplorerStore.activeTab);
		let showParamModal = false;
		const tabs = [
			{
				id: "explorer",
				label: "Interactive Scatter Plot & Lab",
				icon: Chart_scatter
			},
			{
				id: "training",
				label: "Neural Network Training",
				icon: Cpu
			},
			{
				id: "table",
				label: "Numerical Records Table",
				icon: Table
			},
			{
				id: "theory",
				label: "Educational Guide & Quiz",
				icon: Graduation_cap
			}
		];
		$$renderer.push(`<div class="space-y-6">`);
		PageHeader($$renderer, {
			title: "Data & Training Lab",
			description: "Explore synthetic 2D datasets, train multi-layer neural networks with backpropagation, and observe live decision boundaries."
		});
		$$renderer.push(`<!----> <div class="flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs"><!--[-->`);
		const each_array = ensure_array_like(tabs);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let tab = each_array[$$index];
			const isActive = activeTab() === tab.id;
			const Icon = tab.icon;
			$$renderer.push(`<button type="button"${attr_class(`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${isActive ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
			if (Icon) {
				$$renderer.push("<!--[-->");
				Icon($$renderer, { class: "h-4 w-4" });
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(` <span>${escape_html(tab.label)}</span></button>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (activeTab() === "training") {
			$$renderer.push(`<!--[0--><div class="space-y-6">`);
			MascotSpeechScene($$renderer, {
				mood: "thinking",
				accent: "orange",
				speakerTag: "Live Training Cycle",
				headline: "Watch error shrink and the decision boundary bend in real time!",
				dialogue: "Each epoch runs forward pass → loss calculation → backpropagation → weight update on the Training Set only, while monitoring the Validation Set."
			});
			$$renderer.push(`<!----> `);
			DatasetSelector($$renderer, {});
			$$renderer.push(`<!----> `);
			TrainingHyperparametersConfig($$renderer, {});
			$$renderer.push(`<!----> `);
			TrainingControlsPanel($$renderer, { oninspectparams: () => showParamModal = true });
			$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7">`);
			DecisionBoundaryCanvas($$renderer, {});
			$$renderer.push(`<!----></div> <div class="space-y-6 lg:col-span-5">`);
			TrainingMetricsCharts($$renderer, {});
			$$renderer.push(`<!----> `);
			PredictionInspectionCard($$renderer, {});
			$$renderer.push(`<!----></div></div></div> `);
			TrainingParameterDiffModal($$renderer, {
				open: showParamModal,
				onclose: () => showParamModal = false
			});
			$$renderer.push(`<!---->`);
		} else if (activeTab() === "explorer") {
			$$renderer.push(`<!--[1--><div class="space-y-6">`);
			MascotSpeechScene($$renderer, {
				mood: "curious",
				accent: "blue",
				speakerTag: "Dataset Guide",
				headline: "Every dot on this scatter plot is one labelled training example!",
				dialogue: "Horizontal and vertical positions are the two input features (x₁, x₂), and the colour shows its true class label. Tap any dot to inspect its exact numbers."
			});
			$$renderer.push(`<!----> `);
			DatasetSelector($$renderer, {});
			$$renderer.push(`<!----> `);
			DatasetControls($$renderer, {});
			$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7">`);
			DatasetScatterPlot($$renderer, {});
			$$renderer.push(`<!----></div> <div class="space-y-6 lg:col-span-5">`);
			DatasetInspector($$renderer, {});
			$$renderer.push(`<!----> `);
			DatasetStatisticsPanel($$renderer, {});
			$$renderer.push(`<!----></div></div> `);
			DatasetSplitPanel($$renderer, {});
			$$renderer.push(`<!----></div>`);
		} else if (activeTab() === "table") {
			$$renderer.push(`<!--[2--><div class="space-y-6">`);
			DatasetSelector($$renderer, {});
			$$renderer.push(`<!----> `);
			DatasetControls($$renderer, {});
			$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-8">`);
			DatasetInspectionTable($$renderer, {});
			$$renderer.push(`<!----></div> <div class="lg:col-span-4">`);
			DatasetInspector($$renderer, {});
			$$renderer.push(`<!----></div></div></div>`);
		} else if (activeTab() === "theory") {
			$$renderer.push(`<!--[3--><div class="space-y-12"><section>`);
			TrainingEducationalGuide($$renderer, {});
			$$renderer.push(`<!----></section> <section>`);
			DatasetEducationalGuide($$renderer, {});
			$$renderer.push(`<!----></section></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/playground/ai/training-lab/+page.svelte
function _page($$renderer) {
	head("nc31ti", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Data &amp; Training Lab | Tech Playground</title>`);
		});
	});
	TrainingLabView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map