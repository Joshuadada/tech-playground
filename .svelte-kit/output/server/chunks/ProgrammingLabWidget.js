import { i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, y as escape_html } from "./server.js";
import { t as Play } from "./play.js";
import { t as Step_forward } from "./step-forward.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
import { t as Code_xml } from "./code-xml.js";
import { t as Icon } from "./Icon.js";
import { t as Cpu } from "./cpu.js";
import { t as Circle_check } from "./circle-check.js";
import { t as progressStore } from "./progress.svelte.js";
import { t as Button } from "./Button.js";
import { t as Badge } from "./Badge.js";
// node_modules/@lucide/svelte/dist/icons/sliders-horizontal.svelte
var __iconData$1 = {
	"name": "sliders-horizontal",
	"size": 24,
	"node": [
		["path", { "d": "M10 5H3" }],
		["path", { "d": "M12 19H3" }],
		["path", { "d": "M14 3v4" }],
		["path", { "d": "M16 17v4" }],
		["path", { "d": "M21 12h-9" }],
		["path", { "d": "M21 19h-5" }],
		["path", { "d": "M21 5h-7" }],
		["path", { "d": "M8 10v4" }],
		["path", { "d": "M8 12H3" }]
	]
};
__iconData$1.node;
function Sliders_horizontal($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/terminal.svelte
var __iconData = {
	"name": "terminal",
	"size": 24,
	"node": [["path", { "d": "M12 19h8" }], ["path", { "d": "m4 17 6-6-6-6" }]]
};
__iconData.node;
function Terminal($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/engines/programming/interpreter.ts
var MAX_EXECUTION_STEPS = 250;
function formatLiteral(val) {
	if (typeof val === "string") return `"${val}"`;
	return String(val);
}
function exprToJs(expr) {
	switch (expr.kind) {
		case "literal": return formatLiteral(expr.value);
		case "var": return expr.name;
		case "binary": return `${exprToJs(expr.left)} ${expr.op} ${exprToJs(expr.right)}`;
	}
}
function evalExpr(expr, env) {
	switch (expr.kind) {
		case "literal": return expr.value;
		case "var": {
			const val = env.get(expr.name);
			return val !== void 0 ? val : 0;
		}
		case "binary": {
			const l = evalExpr(expr.left, env);
			const r = evalExpr(expr.right, env);
			if (expr.op === "+" && (typeof l === "string" || typeof r === "string")) return `${l}${r}`;
			const ln = Number(l);
			const rn = Number(r);
			switch (expr.op) {
				case "+": return Math.round((ln + rn) * 1e3) / 1e3;
				case "-": return Math.round((ln - rn) * 1e3) / 1e3;
				case "*": return Math.round(ln * rn * 1e3) / 1e3;
				case "/": return rn === 0 ? 0 : Math.round(ln / rn * 100) / 100;
				case "%": return rn === 0 ? 0 : ln % rn;
			}
		}
	}
}
function evalComparison(left, op, right) {
	switch (op) {
		case ">": return Number(left) > Number(right);
		case ">=": return Number(left) >= Number(right);
		case "<": return Number(left) < Number(right);
		case "<=": return Number(left) <= Number(right);
		case "===": return left === right;
		case "!==": return left !== right;
	}
}
function interpolateTemplate(template, env) {
	return template.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, (_, key) => {
		const val = env.get(key);
		return val !== void 0 ? String(val) : `{${key}}`;
	});
}
function snapshotMemory(env) {
	return Array.from(env.entries()).map(([name, value]) => ({
		name,
		value,
		valueType: typeof value
	}));
}
function callBuiltinFunction(fnName, args) {
	if (fnName === "applyDiscount") {
		const price = Number(args[0] ?? 0);
		const pct = Number(args[1] ?? 0);
		return Math.round(price * (1 - pct / 100));
	}
	const score = Number(args[0] ?? 0);
	if (score >= 70) return "A (Excellent)";
	if (score >= 60) return "B (Very Good)";
	if (score >= 50) return "C (Credit)";
	if (score >= 40) return "D (Pass)";
	return "F (Needs Practice)";
}
function executeProgram(instructions) {
	const env = /* @__PURE__ */ new Map();
	const output = [];
	const frames = [];
	function pushFrame(instructionId, kind, codeLine, explanation, changedVar = null, branchTaken) {
		if (frames.length >= MAX_EXECUTION_STEPS) return;
		frames.push({
			stepIndex: frames.length,
			instructionId,
			kind,
			codeLine,
			explanation,
			memory: snapshotMemory(env),
			output: [...output],
			changedVar,
			branchTaken
		});
	}
	function runBlock(block) {
		for (const instr of block) {
			if (frames.length >= MAX_EXECUTION_STEPS) return;
			if (instr.kind === "set") {
				const isUpdate = env.has(instr.varName);
				const val = evalExpr(instr.expr, env);
				env.set(instr.varName, val);
				const js = `${isUpdate ? "" : "let "}${instr.varName} = ${exprToJs(instr.expr)};`;
				pushFrame(instr.id, "set", js, `${isUpdate ? "Updated" : "Created"} variable "${instr.varName}" → ${formatLiteral(val)} (${typeof val}).`, instr.varName);
			} else if (instr.kind === "print") {
				const rendered = interpolateTemplate(instr.template, env);
				output.push(rendered);
				pushFrame(instr.id, "print", `console.log("${rendered}");`, `Printed to console: "${rendered}".`, null);
			} else if (instr.kind === "if") {
				const leftVal = evalExpr(instr.left, env);
				const rightVal = evalExpr(instr.right, env);
				const result = evalComparison(leftVal, instr.op, rightVal);
				const js = `if (${exprToJs(instr.left)} ${instr.op} ${exprToJs(instr.right)})`;
				pushFrame(instr.id, "condition-check", js, `Checked ${formatLiteral(leftVal)} ${instr.op} ${formatLiteral(rightVal)} → ${result ? "TRUE (enter if branch)" : "FALSE (skip to else branch)"}.`, null, result ? "then" : "else");
				if (result) runBlock(instr.thenBody);
				else if (instr.elseBody && instr.elseBody.length > 0) runBlock(instr.elseBody);
			} else if (instr.kind === "repeat") {
				const safeFrom = Math.floor(instr.from);
				const safeTo = Math.min(Math.floor(instr.to), safeFrom + 24);
				for (let i = safeFrom; i <= safeTo; i++) {
					if (frames.length >= MAX_EXECUTION_STEPS) break;
					env.set(instr.counterVar, i);
					pushFrame(instr.id, "loop-check", `for (let ${instr.counterVar} = ${safeFrom}; ${instr.counterVar} <= ${safeTo}; ${instr.counterVar}++)`, `Loop iteration ${i - safeFrom + 1}: set ${instr.counterVar} = ${i} (condition ${i} <= ${safeTo} is true).`, instr.counterVar);
					runBlock(instr.body);
				}
			} else if (instr.kind === "call") {
				const evaluatedArgs = instr.args.map((a) => evalExpr(a, env));
				const result = callBuiltinFunction(instr.fnName, evaluatedArgs);
				const isUpdate = env.has(instr.resultVar);
				env.set(instr.resultVar, result);
				const argCode = instr.args.map(exprToJs).join(", ");
				pushFrame(instr.id, "call", `${isUpdate ? "" : "let "}${instr.resultVar} = ${instr.fnName}(${argCode});`, `Called function ${instr.fnName}(${evaluatedArgs.map(formatLiteral).join(", ")}) → returned ${formatLiteral(result)} into "${instr.resultVar}".`, instr.resultVar);
			}
		}
	}
	runBlock(instructions);
	return frames;
}
function generateJavaScriptCode(instructions, indent = "") {
	const seenVars = /* @__PURE__ */ new Set();
	function render(block, pad) {
		const lines = [];
		for (const instr of block) if (instr.kind === "set") {
			const keyword = seenVars.has(instr.varName) ? "" : "let ";
			seenVars.add(instr.varName);
			lines.push(`${pad}${keyword}${instr.varName} = ${exprToJs(instr.expr)};`);
		} else if (instr.kind === "print") {
			const jsTemplate = instr.template.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, "${$1}");
			lines.push(`${pad}console.log(\`${jsTemplate}\`);`);
		} else if (instr.kind === "if") {
			lines.push(`${pad}if (${exprToJs(instr.left)} ${instr.op} ${exprToJs(instr.right)}) {`);
			lines.push(...render(instr.thenBody, pad + "  "));
			if (instr.elseBody && instr.elseBody.length > 0) {
				lines.push(`${pad}} else {`);
				lines.push(...render(instr.elseBody, pad + "  "));
			}
			lines.push(`${pad}}`);
		} else if (instr.kind === "repeat") {
			lines.push(`${pad}for (let ${instr.counterVar} = ${instr.from}; ${instr.counterVar} <= ${instr.to}; ${instr.counterVar}++) {`);
			lines.push(...render(instr.body, pad + "  "));
			lines.push(`${pad}}`);
		} else if (instr.kind === "call") {
			const keyword = seenVars.has(instr.resultVar) ? "" : "let ";
			seenVars.add(instr.resultVar);
			const argCode = instr.args.map(exprToJs).join(", ");
			lines.push(`${pad}${keyword}${instr.resultVar} = ${instr.fnName}(${argCode});`);
		}
		return lines;
	}
	return render(instructions, indent).join("\n");
}
var PROGRAM_PRESETS = [
	{
		id: "jollof-algorithm",
		title: "Step-by-Step Recipe Algorithm",
		shortTitle: "Algorithm Sequence",
		lessonId: "prog-1-algorithms",
		description: "Watch how a computer executes ordered steps top-to-bottom to calculate cooking time and print status.",
		params: [{
			key: "cupsOfRice",
			label: "Cups of Rice",
			min: 1,
			max: 6,
			step: 1,
			defaultValue: 3,
			unit: "cups"
		}],
		buildInstructions: (p) => [
			{
				id: "a1",
				kind: "set",
				varName: "cupsOfRice",
				expr: {
					kind: "literal",
					value: p.cupsOfRice ?? 3
				}
			},
			{
				id: "a2",
				kind: "set",
				varName: "waterCups",
				expr: {
					kind: "binary",
					op: "*",
					left: {
						kind: "var",
						name: "cupsOfRice"
					},
					right: {
						kind: "literal",
						value: 2
					}
				}
			},
			{
				id: "a3",
				kind: "print",
				template: "Step 1: Rinse {cupsOfRice} cups of rice."
			},
			{
				id: "a4",
				kind: "print",
				template: "Step 2: Simmer with {waterCups} cups of broth."
			},
			{
				id: "a5",
				kind: "print",
				template: "Step 3: Serve hot jollof rice!"
			}
		]
	},
	{
		id: "allowance-budget",
		title: "Weekly Allowance & Variables",
		shortTitle: "Variables & Memory",
		lessonId: "prog-2-variables",
		description: "Explore Numbers, Strings, and Booleans as variables update in live memory.",
		params: [{
			key: "allowance",
			label: "Weekly Allowance",
			min: 500,
			max: 5e3,
			step: 250,
			defaultValue: 1500,
			unit: "₦"
		}, {
			key: "snackCost",
			label: "Snack & Bus Cost",
			min: 200,
			max: 3e3,
			step: 100,
			defaultValue: 900,
			unit: "₦"
		}],
		buildInstructions: (p) => [
			{
				id: "v1",
				kind: "set",
				varName: "student",
				expr: {
					kind: "literal",
					value: "Amara"
				}
			},
			{
				id: "v2",
				kind: "set",
				varName: "allowance",
				expr: {
					kind: "literal",
					value: p.allowance ?? 1500
				}
			},
			{
				id: "v3",
				kind: "set",
				varName: "snackCost",
				expr: {
					kind: "literal",
					value: p.snackCost ?? 900
				}
			},
			{
				id: "v4",
				kind: "set",
				varName: "remaining",
				expr: {
					kind: "binary",
					op: "-",
					left: {
						kind: "var",
						name: "allowance"
					},
					right: {
						kind: "var",
						name: "snackCost"
					}
				}
			},
			{
				id: "v5",
				kind: "set",
				varName: "hasSavings",
				expr: {
					kind: "literal",
					value: (p.allowance ?? 1500) > (p.snackCost ?? 900)
				}
			},
			{
				id: "v6",
				kind: "print",
				template: "{student} has ₦{remaining} left (saved? {hasSavings})."
			}
		]
	},
	{
		id: "grade-evaluator",
		title: "Exam Score & Grade Evaluator",
		shortTitle: "If / Else Conditions",
		lessonId: "prog-3-conditions",
		description: "Adjust the exam score and trace which conditional branch runs at boundary values (70, 50, 40).",
		params: [{
			key: "score",
			label: "Exam Score",
			min: 0,
			max: 100,
			step: 2,
			defaultValue: 78,
			unit: "%"
		}],
		buildInstructions: (p) => [{
			id: "c1",
			kind: "set",
			varName: "score",
			expr: {
				kind: "literal",
				value: p.score ?? 78
			}
		}, {
			id: "c2",
			kind: "if",
			left: {
				kind: "var",
				name: "score"
			},
			op: ">=",
			right: {
				kind: "literal",
				value: 70
			},
			thenBody: [{
				id: "c2a",
				kind: "set",
				varName: "grade",
				expr: {
					kind: "literal",
					value: "A (Distinction)"
				}
			}, {
				id: "c2b",
				kind: "print",
				template: "Score {score}% → {grade}. Fantastic work!"
			}],
			elseBody: [{
				id: "c3",
				kind: "if",
				left: {
					kind: "var",
					name: "score"
				},
				op: ">=",
				right: {
					kind: "literal",
					value: 50
				},
				thenBody: [{
					id: "c3a",
					kind: "set",
					varName: "grade",
					expr: {
						kind: "literal",
						value: "C (Pass)"
					}
				}, {
					id: "c3b",
					kind: "print",
					template: "Score {score}% → {grade}. Solid progress!"
				}],
				elseBody: [{
					id: "c4a",
					kind: "set",
					varName: "grade",
					expr: {
						kind: "literal",
						value: "Needs Review"
					}
				}, {
					id: "c4b",
					kind: "print",
					template: "Score {score}% → {grade}. Let us practise again."
				}]
			}]
		}]
	},
	{
		id: "savings-goal",
		title: "Savings Goal Loop Simulator",
		shortTitle: "Loops & Accumulator",
		lessonId: "prog-4-loops",
		description: "Watch a `for` loop accumulate weekly deposits and trigger a milestone check when your target is reached.",
		params: [
			{
				key: "weeklyDeposit",
				label: "Weekly Deposit",
				min: 500,
				max: 5e3,
				step: 500,
				defaultValue: 1500,
				unit: "₦"
			},
			{
				key: "weeks",
				label: "Number of Weeks",
				min: 2,
				max: 8,
				step: 1,
				defaultValue: 5,
				unit: "wks"
			},
			{
				key: "goal",
				label: "Savings Goal",
				min: 2e3,
				max: 2e4,
				step: 1e3,
				defaultValue: 6e3,
				unit: "₦"
			}
		],
		buildInstructions: (p) => [
			{
				id: "l1",
				kind: "set",
				varName: "saved",
				expr: {
					kind: "literal",
					value: 0
				}
			},
			{
				id: "l2",
				kind: "set",
				varName: "weeklyDeposit",
				expr: {
					kind: "literal",
					value: p.weeklyDeposit ?? 1500
				}
			},
			{
				id: "l3",
				kind: "set",
				varName: "goal",
				expr: {
					kind: "literal",
					value: p.goal ?? 6e3
				}
			},
			{
				id: "l4",
				kind: "repeat",
				counterVar: "week",
				from: 1,
				to: p.weeks ?? 5,
				body: [{
					id: "l4a",
					kind: "set",
					varName: "saved",
					expr: {
						kind: "binary",
						op: "+",
						left: {
							kind: "var",
							name: "saved"
						},
						right: {
							kind: "var",
							name: "weeklyDeposit"
						}
					}
				}, {
					id: "l4b",
					kind: "print",
					template: "Week {week}: Total saved = ₦{saved}"
				}]
			},
			{
				id: "l5",
				kind: "if",
				left: {
					kind: "var",
					name: "saved"
				},
				op: ">=",
				right: {
					kind: "var",
					name: "goal"
				},
				thenBody: [{
					id: "l5a",
					kind: "print",
					template: "Goal reached! ₦{saved} meets target ₦{goal}."
				}],
				elseBody: [{
					id: "l5b",
					kind: "print",
					template: "Keep going! Saved ₦{saved} of ₦{goal} target."
				}]
			}
		]
	},
	{
		id: "discount-function",
		title: "Reusable Discount Function",
		shortTitle: "Functions & Reuse",
		lessonId: "prog-5-functions",
		description: "Call the same `applyDiscount(price, percent)` function on two different items and inspect return values.",
		params: [{
			key: "discount",
			label: "Discount %",
			min: 5,
			max: 50,
			step: 5,
			defaultValue: 20,
			unit: "%"
		}],
		buildInstructions: (p) => [
			{
				id: "f1",
				kind: "set",
				varName: "discount",
				expr: {
					kind: "literal",
					value: p.discount ?? 20
				}
			},
			{
				id: "f2",
				kind: "call",
				fnName: "applyDiscount",
				args: [{
					kind: "literal",
					value: 2500
				}, {
					kind: "var",
					name: "discount"
				}],
				resultVar: "notebookFinal"
			},
			{
				id: "f3",
				kind: "print",
				template: "Notebook (₦2500) after {discount}% off → ₦{notebookFinal}"
			},
			{
				id: "f4",
				kind: "call",
				fnName: "applyDiscount",
				args: [{
					kind: "literal",
					value: 12e3
				}, {
					kind: "var",
					name: "discount"
				}],
				resultVar: "backpackFinal"
			},
			{
				id: "f5",
				kind: "print",
				template: "Backpack (₦12000) after {discount}% off → ₦{backpackFinal}"
			}
		]
	},
	{
		id: "fizzbuzz-mini",
		title: "Even / Odd Pattern Classifier",
		shortTitle: "Problem Solving",
		lessonId: "prog-6-problem-solving",
		description: "Combine loops, modulo arithmetic (`%`), and conditionals to classify numbers automatically.",
		params: [{
			key: "limit",
			label: "Count Up To",
			min: 3,
			max: 10,
			step: 1,
			defaultValue: 6,
			unit: ""
		}],
		buildInstructions: (p) => [
			{
				id: "p1",
				kind: "set",
				varName: "evenCount",
				expr: {
					kind: "literal",
					value: 0
				}
			},
			{
				id: "p2",
				kind: "repeat",
				counterVar: "n",
				from: 1,
				to: p.limit ?? 6,
				body: [{
					id: "p2a",
					kind: "set",
					varName: "remainder",
					expr: {
						kind: "binary",
						op: "%",
						left: {
							kind: "var",
							name: "n"
						},
						right: {
							kind: "literal",
							value: 2
						}
					}
				}, {
					id: "p2b",
					kind: "if",
					left: {
						kind: "var",
						name: "remainder"
					},
					op: "===",
					right: {
						kind: "literal",
						value: 0
					},
					thenBody: [{
						id: "p2c",
						kind: "set",
						varName: "evenCount",
						expr: {
							kind: "binary",
							op: "+",
							left: {
								kind: "var",
								name: "evenCount"
							},
							right: {
								kind: "literal",
								value: 1
							}
						}
					}, {
						id: "p2d",
						kind: "print",
						template: "{n} is EVEN"
					}],
					elseBody: [{
						id: "p2e",
						kind: "print",
						template: "{n} is ODD"
					}]
				}]
			},
			{
				id: "p3",
				kind: "print",
				template: "Total even numbers found: {evenCount}"
			}
		]
	}
];
function getPresetById(id) {
	return PROGRAM_PRESETS.find((p) => p.id === id) ?? PROGRAM_PRESETS[0];
}
function getPresetForLesson(lessonId) {
	return PROGRAM_PRESETS.find((p) => p.lessonId === lessonId) ?? PROGRAM_PRESETS[0];
}
// src/lib/features/programming/ProgrammingLabWidget.svelte
function ProgrammingLabWidget($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { initialPresetId = "jollof-algorithm", showPresetSelector = true } = $$props;
		let selectedPresetId = derived(() => initialPresetId);
		let paramValues = {};
		let currentStepIdx = -1;
		const activePreset = derived(() => getPresetById(selectedPresetId()));
		const instructions = derived(() => activePreset().buildInstructions(paramValues));
		const frames = derived(() => executeProgram(instructions()));
		const jsSource = derived(() => generateJavaScriptCode(instructions()));
		const activeFrame = derived(() => currentStepIdx >= 0 && currentStepIdx < frames().length ? frames()[currentStepIdx] : null);
		const isFinished = derived(() => frames().length > 0 && currentStepIdx >= frames().length - 1);
		function handleStep() {
			if (frames().length === 0) return;
			if (currentStepIdx < frames().length - 1) {
				currentStepIdx += 1;
				if (currentStepIdx === frames().length - 1) progressStore.earnAchievement("code-builder");
			}
		}
		function handleRunAll() {
			if (frames().length === 0) return;
			currentStepIdx = frames().length - 1;
			progressStore.earnAchievement("code-builder");
		}
		function handleReset() {
			currentStepIdx = -1;
		}
		$$renderer.push(`<div class="space-y-5">`);
		if (showPresetSelector) {
			$$renderer.push(`<!--[0--><div class="flex flex-wrap items-center gap-2"><!--[-->`);
			const each_array = ensure_array_like(PROGRAM_PRESETS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let preset = each_array[$$index];
				$$renderer.push(`<button type="button"${attr_class(`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${selectedPresetId() === preset.id ? "border-teal-600 bg-teal-600 text-white shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/50"}`)}>${escape_html(preset.shortTitle)}</button>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center"><div><div class="flex items-center gap-2"><h3 class="text-base font-bold text-slate-900">${escape_html(activePreset().title)}</h3> `);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				$$renderer.push(`<!---->${escape_html(frames().length)} steps`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <p class="mt-0.5 text-xs text-slate-600">${escape_html(activePreset().description)}</p></div> <div class="flex flex-wrap items-center gap-2">`);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: handleStep,
			disabled: isFinished(),
			ariaLabel: "Step 1 Line",
			children: ($$renderer) => {
				Step_forward($$renderer, { class: "h-4 w-4 text-teal-600" });
				$$renderer.push(`<!----> <span>Step 1 Line</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "primary",
			size: "sm",
			onclick: handleRunAll,
			ariaLabel: "Run All Steps",
			children: ($$renderer) => {
				Play($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----> <span>Run All</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "ghost",
			size: "sm",
			onclick: handleReset,
			ariaLabel: "Reset Execution",
			children: ($$renderer) => {
				Rotate_ccw($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----> <span>Reset</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <button type="button"${attr_class(`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors border-slate-900 bg-slate-900 text-white`)}>`);
		Code_xml($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>${escape_html("Hide JS Code")}</span></button></div></div> `);
		if (activePreset().params.length > 0) {
			$$renderer.push(`<!--[0--><div class="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			const each_array_1 = ensure_array_like(activePreset().params);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let param = each_array_1[$$index_1];
				const currentVal = paramValues[param.key] ?? param.defaultValue;
				$$renderer.push(`<div class="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"><div class="flex items-center justify-between text-xs"><label${attr("for", `prog-param-${param.key}`)} class="flex items-center gap-1.5 font-semibold text-slate-700">`);
				Sliders_horizontal($$renderer, { class: "h-3.5 w-3.5 text-teal-600" });
				$$renderer.push(`<!----> ${escape_html(param.label)}</label> <span class="font-mono font-bold text-teal-700">${escape_html(param.unit === "₦" ? `₦${currentVal}` : `${currentVal}${param.unit ? ` ${param.unit}` : ""}`)}</span></div> <input${attr("id", `prog-param-${param.key}`)} type="range"${attr("min", param.min)}${attr("max", param.max)}${attr("step", param.step)}${attr("value", currentVal)} class="mt-2 w-full accent-teal-600"/></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div role="status" aria-live="polite"${attr_class(`rounded-2xl border px-4 py-3 text-xs sm:text-sm ${activeFrame() ? "border-teal-200 bg-teal-50/60 text-teal-950" : "border-slate-200 bg-slate-50 text-slate-600"}`)}>`);
		if (activeFrame()) {
			$$renderer.push(`<!--[0--><div class="flex flex-wrap items-center justify-between gap-2"><p><strong class="font-bold text-teal-800">Step ${escape_html(currentStepIdx + 1)} of ${escape_html(frames().length)}:</strong> ${escape_html(activeFrame().explanation)}</p> `);
			if (isFinished()) {
				$$renderer.push("<!--[0-->");
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Program Finished`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push(`<!--[-1--><p>Click <strong>Step 1 Line</strong> to trace each instruction one at a time, or click <strong>Run All</strong> to execute the complete program.</p>`);
		$$renderer.push(`<!--]--></div> <div class="grid grid-cols-1 gap-5 lg:grid-cols-12"><div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs lg:col-span-5"><div class="mb-3 flex items-center justify-between"><h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Visual Execution Trace</h4> <span class="text-[11px] font-medium text-slate-400">${escape_html(currentStepIdx + 1)} / ${escape_html(frames().length)} executed</span></div> <ol class="max-h-80 space-y-1.5 overflow-y-auto pr-1"><!--[-->`);
		const each_array_2 = ensure_array_like(frames());
		for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
			let frame = each_array_2[idx];
			const isActive = idx === currentStepIdx;
			const isPast = idx < currentStepIdx;
			$$renderer.push(`<li${attr_class(`rounded-xl border px-3 py-2 font-mono text-xs transition-all ${isActive ? "border-teal-500 bg-teal-50 font-semibold text-teal-950 ring-1 ring-teal-300" : isPast ? "border-slate-100 bg-slate-50/70 text-slate-500" : "border-slate-100 bg-white text-slate-700"}`)}><div class="flex items-center justify-between gap-2"><span class="truncate">${escape_html(frame.codeLine)}</span> <span${attr_class(`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-sans font-semibold ${isActive ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-500"}`)}>#${escape_html(idx + 1)}</span></div></li>`);
		}
		$$renderer.push(`<!--]--></ol></div> <div class="space-y-4 lg:col-span-4"><div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"><div class="mb-3 flex items-center gap-2">`);
		Cpu($$renderer, { class: "h-4 w-4 text-teal-600" });
		$$renderer.push(`<!----> <h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Live Memory (Variables)</h4></div> `);
		if (activeFrame() && activeFrame().memory.length > 0) {
			$$renderer.push(`<!--[0--><div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"><!--[-->`);
			const each_array_3 = ensure_array_like(activeFrame().memory);
			for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
				let entry = each_array_3[$$index_3];
				const isChanged = activeFrame().changedVar === entry.name;
				$$renderer.push(`<div${attr_class(`flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-all ${isChanged ? "border-teal-400 bg-teal-50 shadow-2xs" : "border-slate-100 bg-slate-50/70"}`)}><div class="min-w-0"><span class="font-mono font-bold text-slate-900">${escape_html(entry.name)}</span> <span class="ml-1.5 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 uppercase">${escape_html(entry.valueType)}</span></div> <span class="font-mono font-extrabold text-teal-700">${escape_html(typeof entry.value === "string" ? `"${entry.value}"` : String(entry.value))}</span></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push(`<!--[-1--><p class="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500">No variables in memory yet. Press <strong>Step 1 Line</strong> to begin.</p>`);
		$$renderer.push(`<!--]--></div> <div class="rounded-2xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-2xs"><div class="mb-2.5 flex items-center gap-2 text-xs font-semibold text-slate-400">`);
		Terminal($$renderer, { class: "h-3.5 w-3.5 text-emerald-400" });
		$$renderer.push(`<!----> <span>Output Console</span></div> `);
		if (activeFrame() && activeFrame().output.length > 0) {
			$$renderer.push(`<!--[0--><ul class="space-y-1 font-mono text-xs text-emerald-300"><!--[-->`);
			const each_array_4 = ensure_array_like(activeFrame().output);
			for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
				let line = each_array_4[i];
				$$renderer.push(`<li class="flex items-start gap-2"><span class="select-none text-slate-500">></span> <span>${escape_html(line)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		} else $$renderer.push(`<!--[-1--><p class="font-mono text-xs text-slate-500">// Output will appear here as your program runs</p>`);
		$$renderer.push(`<!--]--></div></div> `);
		$$renderer.push(`<!--[0--><div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs lg:col-span-3"><div class="mb-3 flex items-center gap-2">`);
		Code_xml($$renderer, { class: "h-4 w-4 text-blue-600" });
		$$renderer.push(`<!----> <h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Real JavaScript Code</h4></div> <p class="mb-2.5 text-[11px] leading-relaxed text-slate-500">Every visual step translates directly into standard JavaScript:</p> <pre class="max-h-72 overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-sky-200"><code>${escape_html(jsSource())}</code></pre></div>`);
		$$renderer.push(`<!--]--></div></div>`);
	});
}
export { getPresetForLesson as n, Sliders_horizontal as r, ProgrammingLabWidget as t };

//# sourceMappingURL=ProgrammingLabWidget.js.map