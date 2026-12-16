import { i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, y as escape_html } from "./server.js";
import { t as Play } from "./play.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
import { t as Arrow_right } from "./arrow-right.js";
import { t as Icon } from "./Icon.js";
import { t as Arrow_left } from "./arrow-left.js";
import { t as Sparkles } from "./sparkles.js";
import { t as Circle_check } from "./circle-check.js";
import { t as Button } from "./Button.js";
import { t as Badge } from "./Badge.js";
// node_modules/@lucide/svelte/dist/icons/arrow-down.svelte
var __iconData$1 = {
	"name": "arrow-down",
	"size": 24,
	"node": [["path", { "d": "M12 5v14" }], ["path", { "d": "m19 12-7 7-7-7" }]]
};
__iconData$1.node;
function Arrow_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/arrow-up.svelte
var __iconData = {
	"name": "arrow-up",
	"size": 24,
	"node": [["path", { "d": "m5 12 7-7 7 7" }], ["path", { "d": "M12 19V5" }]]
};
__iconData.node;
function Arrow_up($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/discovery/RobotGridMiniActivity.svelte
function RobotGridMiniActivity($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const COLS = 4;
		const ROWS = 3;
		const LEVELS = [
			{
				id: 1,
				label: "Level 1: First Steps",
				start: {
					x: 0,
					y: 0
				},
				goal: {
					x: 3,
					y: 2
				},
				obstacles: [{
					x: 1,
					y: 0
				}, {
					x: 2,
					y: 2
				}],
				starterCommands: [
					"down",
					"right",
					"right"
				],
				introHint: "Add 2 more instructions so Pip reaches the golden star - watch out for the dark wall blocks!"
			},
			{
				id: 2,
				label: "Level 2: Zig-Zag Maze",
				start: {
					x: 0,
					y: 2
				},
				goal: {
					x: 3,
					y: 0
				},
				obstacles: [
					{
						x: 1,
						y: 2
					},
					{
						x: 1,
						y: 1
					},
					{
						x: 2,
						y: 0
					}
				],
				starterCommands: ["up", "up"],
				introHint: "Navigate up and over the maze wall to reach the top-right star!"
			},
			{
				id: 3,
				label: "Level 3: Canyon Run",
				start: {
					x: 0,
					y: 0
				},
				goal: {
					x: 0,
					y: 2
				},
				obstacles: [
					{
						x: 0,
						y: 1
					},
					{
						x: 1,
						y: 1
					},
					{
						x: 2,
						y: 1
					}
				],
				starterCommands: [
					"right",
					"right",
					"right"
				],
				introHint: "The direct path down is blocked - detour around the canyon wall!"
			}
		];
		let levelIndex = 0;
		const level = derived(() => LEVELS[levelIndex] ?? LEVELS[0]);
		let commands = [...LEVELS[0].starterCommands];
		let botPos = { ...LEVELS[0].start };
		let activeStep = -1;
		let status = "idle";
		let feedback = LEVELS[0].introHint;
		let solvedLevels = [];
		const cmdMeta = {
			right: {
				label: "Right",
				dx: 1,
				dy: 0
			},
			down: {
				label: "Down",
				dx: 0,
				dy: 1
			},
			up: {
				label: "Up",
				dx: 0,
				dy: -1
			},
			left: {
				label: "Left",
				dx: -1,
				dy: 0
			}
		};
		function isObstacle(x, y) {
			return level().obstacles.some((o) => o.x === x && o.y === y);
		}
		function selectLevel(idx) {
			if (status === "running") return;
			levelIndex = idx;
			const target = LEVELS[idx] ?? LEVELS[0];
			commands = [...target.starterCommands];
			botPos = { ...target.start };
			activeStep = -1;
			status = "idle";
			feedback = target.introHint;
		}
		function handleReset() {
			commands = [...level().starterCommands];
			botPos = { ...level().start };
			activeStep = -1;
			status = "idle";
			feedback = level().introHint;
		}
		async function handleRun() {
			if (status === "running" || commands.length === 0) return;
			botPos = { ...level().start };
			activeStep = -1;
			status = "running";
			feedback = "Running your instructions step by step...";
			let cx = level().start.x;
			let cy = level().start.y;
			for (let i = 0; i < commands.length; i++) {
				activeStep = i;
				const move = cmdMeta[commands[i]];
				const nx = cx + move.dx;
				const ny = cy + move.dy;
				await new Promise((r) => setTimeout(r, 240));
				if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS || isObstacle(nx, ny)) {
					status = "bumped";
					feedback = `Good try! On step ${i + 1} (${move.label}), Pip bumped into a wall. Try turning a different direction!`;
					return;
				}
				cx = nx;
				cy = ny;
				botPos = {
					x: cx,
					y: cy
				};
				if (cx === level().goal.x && cy === level().goal.y) {
					status = "won";
					if (!solvedLevels.includes(level().id)) solvedLevels = [...solvedLevels, level().id];
					feedback = `Awesome! You guided Pip to the star in ${i + 1} clear steps - that is an algorithm in action!`;
					return;
				}
			}
			status = "short";
			feedback = `You are close! Pip stopped at column ${cx + 1}, row ${cy + 1}. Add one or two more steps to reach the star!`;
		}
		$$renderer.push(`<div class="rounded-2xl border border-cyan-200/90 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-start justify-between gap-3"><div><div class="flex flex-wrap items-center gap-2">`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> Interactive Discovery`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		if (status === "won") {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: "success",
				children: ($$renderer) => {
					Circle_check($$renderer, { class: "h-3 w-3" });
					$$renderer.push(`<!----> Solved!`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <h3 class="mt-2 text-base font-extrabold text-slate-900 sm:text-lg">Can you guide Pip to the star?</h3> <p class="text-xs text-slate-600">Build a sequence of instructions, press Run, and watch Pip execute each step in order.</p></div> <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"><!--[-->`);
		const each_array = ensure_array_like(LEVELS);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let lv = each_array[idx];
			const done = solvedLevels.includes(lv.id);
			$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${idx === levelIndex ? "bg-slate-900 text-white" : done ? "bg-emerald-100 text-emerald-800" : "text-slate-600 hover:bg-white"}`)}>Lvl ${escape_html(lv.id)}${escape_html(done ? " ★" : "")}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="mt-4 grid grid-cols-1 items-start gap-5 md:grid-cols-12"><div class="grid grid-cols-4 gap-2 rounded-2xl border border-slate-800 bg-slate-950 p-3 shadow-inner md:col-span-6" role="img"${attr("aria-label", `Robot navigation grid (${level().label}): Pip is at column ${botPos.x + 1}, row ${botPos.y + 1}.`)}><!--[-->`);
		const each_array_1 = ensure_array_like(Array(ROWS));
		for (let y = 0, $$length = each_array_1.length; y < $$length; y++) {
			each_array_1[y];
			$$renderer.push(`<!--[-->`);
			const each_array_2 = ensure_array_like(Array(COLS));
			for (let x = 0, $$length = each_array_2.length; x < $$length; x++) {
				each_array_2[x];
				const isBot = botPos.x === x && botPos.y === y;
				const isGoal = level().goal.x === x && level().goal.y === y;
				const wall = isObstacle(x, y);
				$$renderer.push(`<div${attr_class(`flex h-14 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-200 ${wall ? "border-slate-700 bg-slate-800 text-slate-500" : isBot ? "scale-[1.03] border-cyan-400 bg-cyan-500/25 text-white ring-2 ring-cyan-400" : isGoal ? "border-amber-400/80 bg-amber-400/20 text-amber-300" : "border-slate-800 bg-slate-900/70 text-slate-600"}`)}>`);
				if (isBot) $$renderer.push(`<!--[0--><span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 font-extrabold text-slate-950 shadow-xs">Pip</span>`);
				else if (isGoal) $$renderer.push(`<!--[1--><span class="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">★ Goal</span>`);
				else if (wall) $$renderer.push(`<!--[2--><span class="text-[10px] uppercase">Wall</span>`);
				else $$renderer.push(`<!--[-1--><span class="h-1.5 w-1.5 rounded-full bg-slate-700"></span>`);
				$$renderer.push(`<!--]--></div>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div> <div class="space-y-3.5 md:col-span-6"><div><p class="text-xs font-semibold text-slate-700">1. Add Instructions (max 9):</p> <div class="mt-2 flex flex-wrap gap-2"><button type="button"${attr("disabled", status === "running" || commands.length >= 9, true)} class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40">`);
		Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Right</span></button> <button type="button"${attr("disabled", status === "running" || commands.length >= 9, true)} class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40">`);
		Arrow_down($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Down</span></button> <button type="button"${attr("disabled", status === "running" || commands.length >= 9, true)} class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40">`);
		Arrow_up($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Up</span></button> <button type="button"${attr("disabled", status === "running" || commands.length >= 9, true)} class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40">`);
		Arrow_left($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Left</span></button></div></div> <div class="rounded-xl border border-slate-200 bg-slate-50 p-3"><div class="flex items-center justify-between text-[11px] font-semibold text-slate-500"><span>Your Algorithm (${escape_html(commands.length)} steps)</span> `);
		if (commands.length > 0) $$renderer.push(`<!--[0--><button type="button"${attr("disabled", status === "running", true)} class="text-blue-600 hover:underline disabled:opacity-40">Undo last</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="mt-2 flex flex-wrap gap-1.5"><!--[-->`);
		const each_array_3 = ensure_array_like(commands);
		for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
			let cmd = each_array_3[idx];
			$$renderer.push(`<span${attr_class(`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition-colors ${activeStep === idx ? "bg-cyan-600 text-white shadow-2xs" : "bg-white text-slate-800 ring-1 ring-slate-200"}`)}>${escape_html(idx + 1)}. ${escape_html(cmdMeta[cmd].label)}</span>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="flex flex-wrap items-center gap-2">`);
		Button($$renderer, {
			variant: "primary",
			size: "sm",
			onclick: handleRun,
			disabled: status === "running",
			children: ($$renderer) => {
				Play($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!----> <span>Run Program</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: handleReset,
			disabled: status === "running",
			children: ($$renderer) => {
				Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!----> <span>Reset</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		if (status === "won" && levelIndex < LEVELS.length - 1) {
			$$renderer.push("<!--[0-->");
			Button($$renderer, {
				variant: "secondary",
				size: "sm",
				onclick: () => selectLevel(levelIndex + 1),
				children: ($$renderer) => {
					$$renderer.push(`<span>Try Level ${escape_html(levelIndex + 2)}</span> `);
					Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <p role="status" aria-live="polite"${attr_class(`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${status === "won" ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-900" : status === "bumped" || status === "short" ? "border-amber-200 bg-amber-50 text-amber-950" : "border-slate-200 bg-slate-50 text-slate-700"}`)}>${escape_html(feedback)}</p></div></div></div>`);
	});
}
export { RobotGridMiniActivity as t };

//# sourceMappingURL=RobotGridMiniActivity.js.map