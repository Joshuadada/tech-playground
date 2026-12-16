import { h as clsx, i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../../../../chunks/server.js";
import { t as navigationStore } from "../../../../../../chunks/navigation.svelte.js";
import { a as getDomainLessonById, c as getPreviousDomainLesson, d as getGuidedModuleById, f as getNextGuidedModule, m as ACTIVE_DOMAINS, n as DATA_LESSONS, o as getDomainLessons, p as getPreviousGuidedModule, r as PROGRAMMING_LESSONS, s as getNextDomainLesson, t as CYBER_LESSONS, u as GUIDED_MODULES, v as getDomainById } from "../../../../../../chunks/curriculum.js";
import { n as getPresetForLesson, r as Sliders_horizontal, t as ProgrammingLabWidget } from "../../../../../../chunks/ProgrammingLabWidget.js";
import { n as onDestroy } from "../../../../../../chunks/cn.js";
import { t as Clock } from "../../../../../../chunks/clock.js";
import { t as Circle_check } from "../../../../../../chunks/circle-check.js";
import { t as Arrow_left } from "../../../../../../chunks/arrow-left.js";
import { t as Arrow_right } from "../../../../../../chunks/arrow-right.js";
import { t as Sparkles } from "../../../../../../chunks/sparkles.js";
import { t as Flask_conical } from "../../../../../../chunks/flask-conical.js";
import { t as Icon } from "../../../../../../chunks/Icon.js";
import { t as progressStore } from "../../../../../../chunks/progress.svelte.js";
import { t as safeStorage } from "../../../../../../chunks/storage.js";
import { n as narrationService, r as Square, t as getVoiceProfileForDomain } from "../../../../../../chunks/narration.svelte.js";
import { n as getGuideByDomain } from "../../../../../../chunks/character-registry.js";
import { t as Play } from "../../../../../../chunks/play.js";
import { a as MascotSpeechScene, o as Pause, r as ACTIVATION_FUNCTIONS } from "../../../../../../chunks/forward-pass.js";
import { t as Rotate_ccw } from "../../../../../../chunks/rotate-ccw.js";
import { t as Badge } from "../../../../../../chunks/Badge.js";
import { t as Button } from "../../../../../../chunks/Button.js";
import { t as Circle_x } from "../../../../../../chunks/circle-x.js";
import { _ as Chevron_left, a as TrainingControlsPanel, c as DatasetSplitPanel, d as DatasetControls, f as DatasetSelector, g as Chevron_right, h as Circle_question_mark, i as TrainingMetricsCharts, l as DatasetInspector, m as Sliders_vertical, n as PredictionInspectionCard, o as TrainingHyperparametersConfig, r as DecisionBoundaryCanvas, s as trainingLabStore, t as TrainingParameterDiffModal, u as DatasetScatterPlot, v as Chart_line } from "../../../../../../chunks/TrainingParameterDiffModal.js";
import { t as MascotPip } from "../../../../../../chunks/MascotPip.js";
import { t as DataLabWidget } from "../../../../../../chunks/DataLabWidget.js";
import { t as CyberLabWidget } from "../../../../../../chunks/CyberLabWidget.js";
import { t as Blocks } from "../../../../../../chunks/blocks.js";
import { a as networkExplorerStore, c as Plus, n as NetworkSvgGraph, r as PropagationPlayer, s as Trash, t as NeuronInspectorPanel } from "../../../../../../chunks/NeuronInspectorPanel.js";
import { n as Layers } from "../../../../../../chunks/x.js";
import { t as Database } from "../../../../../../chunks/database.js";
// node_modules/@lucide/svelte/dist/icons/captions.svelte
var __iconData$4 = {
	"name": "captions",
	"size": 24,
	"node": [["rect", {
		"width": "18",
		"height": "14",
		"x": "3",
		"y": "5",
		"rx": "2",
		"ry": "2"
	}], ["path", { "d": "M7 15h4M15 15h2M7 11h2M13 11h4" }]],
	"aliases": ["subtitles"]
};
__iconData$4.node;
function Captions($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$4 }]));
}
// node_modules/@lucide/svelte/dist/icons/file-text.svelte
var __iconData$3 = {
	"name": "file-text",
	"size": 24,
	"node": [
		["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
		["path", { "d": "M14 2v5a1 1 0 0 0 1 1h5" }],
		["path", { "d": "M10 9H8" }],
		["path", { "d": "M16 13H8" }],
		["path", { "d": "M16 17H8" }]
	]
};
__iconData$3.node;
function File_text($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/message-square-text.svelte
var __iconData$2 = {
	"name": "message-square-text",
	"size": 24,
	"node": [
		["path", { "d": "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
		["path", { "d": "M7 11h10" }],
		["path", { "d": "M7 15h6" }],
		["path", { "d": "M7 7h8" }]
	]
};
__iconData$2.node;
function Message_square_text($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/volume-2.svelte
var __iconData$1 = {
	"name": "volume-2",
	"size": 24,
	"node": [
		["path", { "d": "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
		["path", { "d": "M16 9a5 5 0 0 1 0 6" }],
		["path", { "d": "M19.364 18.364a9 9 0 0 0 0-12.728" }]
	]
};
__iconData$1.node;
function Volume_2($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/volume-x.svelte
var __iconData = {
	"name": "volume-x",
	"size": 24,
	"node": [
		["path", { "d": "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" }],
		["path", { "d": "m16.5 14.5 5-5" }],
		["path", { "d": "m16.5 9.5 5 5" }]
	]
};
__iconData.node;
function Volume_x($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/scenes/scene-engine.ts
var SCENE_RESUME_KEY = "tech_playground_scene_positions_v1";
/**
* Converts a typed DomainLessonDefinition into 5 focused, visual-first learning scenes:
* ONE SCREEN. ONE PRIMARY IDEA. ONE PRIMARY ACTION.
*/
function buildLessonScenes(lesson) {
	return [
		{
			id: `${lesson.id}:hook`,
			index: 0,
			type: "hook",
			label: "1. Hook",
			objective: lesson.objectives[0] ?? lesson.summary,
			headline: lesson.whatYouWillLearn.headline,
			narrationScript: lesson.mascotDialogue,
			characterState: lesson.number === 1 ? "encouraging" : "explaining",
			primaryActionLabel: "See How It Works",
			awardsXpOnComplete: false
		},
		{
			id: `${lesson.id}:discover`,
			index: 1,
			type: "discover",
			label: "2. Visual Discovery",
			objective: "Understand the concept visually through diagrams and an everyday analogy.",
			headline: `Visualising ${lesson.shortTitle}`,
			narrationScript: `${lesson.whatYouWillLearn.analogy} ${lesson.whatYouWillLearn.whyItMatters}`,
			characterState: "pointing",
			primaryActionLabel: "Continue to Experiment",
			awardsXpOnComplete: false
		},
		{
			id: `${lesson.id}:experiment`,
			index: 2,
			type: "experiment",
			label: "3. Experiment Live",
			objective: "Manipulate the interactive simulation and observe cause and effect.",
			headline: `Hands-On Lab: ${lesson.shortTitle}`,
			narrationScript: `${lesson.experimentGuide.intro} ${lesson.experimentGuide.steps[0] ?? ""}`,
			characterState: "pointing",
			primaryActionLabel: "Continue to Quick Check",
			awardsXpOnComplete: false
		},
		{
			id: `${lesson.id}:check`,
			index: 3,
			type: "check",
			label: "4. Quick Check",
			objective: "Verify your understanding with immediate, encouraging feedback.",
			headline: "Check Your Understanding",
			narrationScript: "Ready to test what you just discovered? Answer the quick check below—every answer gives you clear feedback!",
			characterState: "thinking",
			primaryActionLabel: "Finish & Reflect",
			awardsXpOnComplete: true
		},
		{
			id: `${lesson.id}:summary`,
			index: 4,
			type: "summary",
			label: "5. Summary",
			objective: "Reflect on what you learned and choose your next mission.",
			headline: `Mission ${lesson.number} Wrap-Up`,
			narrationScript: `Awesome work exploring ${lesson.shortTitle}! Take a moment to reflect in your own words, then jump into the next mission.`,
			characterState: "celebrating",
			primaryActionLabel: "Next Mission",
			awardsXpOnComplete: false
		}
	];
}
function clampSceneIndex(index, totalScenes) {
	if (totalScenes <= 0) return 0;
	return Math.max(0, Math.min(totalScenes - 1, Math.floor(index)));
}
function getSceneProgressPercent(currentIndex, totalScenes) {
	if (totalScenes <= 0) return 0;
	return Math.round((clampSceneIndex(currentIndex, totalScenes) + 1) / totalScenes * 100);
}
function saveSceneIndex(lessonId, sceneIndex) {
	const map = safeStorage.get({
		key: SCENE_RESUME_KEY,
		version: 1,
		fallback: {}
	});
	safeStorage.set(SCENE_RESUME_KEY, {
		...map,
		[lessonId]: sceneIndex
	}, 1);
}
// src/lib/features/voice/NarrationControls.svelte
function NarrationControls($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { script, characterId, speakerName } = $$props;
		let showTranscript = false;
		const isThisSpeaking = derived(() => narrationService.status === "speaking" && narrationService.activeText === script);
		const isThisPaused = derived(() => narrationService.status === "paused" && narrationService.activeText === script);
		const isMuted = derived(() => narrationService.prefs.muted);
		const rate = derived(() => narrationService.prefs.rate);
		const showCaptions = derived(() => narrationService.prefs.showCaptions);
		const speeds = [
			.85,
			1,
			1.2
		];
		$$renderer.push(`<div class="space-y-2.5"><div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 text-xs" aria-label="Character voice narration controls"><div class="flex flex-wrap items-center gap-1.5"><button type="button"${attr("disabled", isMuted(), true)}${attr("aria-label", isThisSpeaking() ? `Pause ${speakerName} narration` : isThisPaused() ? `Resume ${speakerName} narration` : `Listen to ${speakerName}`)} class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-40">`);
		if (isThisSpeaking()) {
			$$renderer.push("<!--[0-->");
			Pause($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Pause</span>`);
		} else if (isThisPaused()) {
			$$renderer.push("<!--[1-->");
			Play($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Resume</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Listen (${escape_html(speakerName)})</span>`);
		}
		$$renderer.push(`<!--]--></button> `);
		if (isThisSpeaking() || isThisPaused()) {
			$$renderer.push(`<!--[0--><button type="button" aria-label="Stop narration" class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100">`);
			Square($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Stop</span></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <button type="button"${attr("disabled", isMuted(), true)} aria-label="Replay narration" class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40">`);
		Rotate_ccw($$renderer, { class: "h-3 w-3" });
		$$renderer.push(`<!----> <span class="hidden sm:inline">Replay</span></button></div> <div class="flex flex-wrap items-center gap-1.5"><div class="flex items-center rounded-lg border border-slate-200 bg-white p-0.5" role="group" aria-label="Speech speed"><!--[-->`);
		const each_array = ensure_array_like(speeds);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let s = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${rate() === s ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`)}>${escape_html(s)}×</button>`);
		}
		$$renderer.push(`<!--]--></div> <button type="button"${attr("aria-pressed", showCaptions())} aria-label="Toggle live captions"${attr_class(`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${showCaptions() ? "border-blue-300 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`)}>`);
		Captions($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span class="hidden sm:inline">Captions</span></button> <button type="button"${attr("aria-expanded", showTranscript)} class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100">`);
		File_text($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span class="hidden sm:inline">Transcript</span></button> <button type="button"${attr("aria-pressed", isMuted())}${attr("aria-label", isMuted() ? "Unmute audio" : "Mute audio")} class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100">`);
		if (isMuted()) {
			$$renderer.push("<!--[0-->");
			Volume_x($$renderer, { class: "h-4 w-4 text-red-600" });
		} else {
			$$renderer.push("<!--[-1-->");
			Volume_2($$renderer, { class: "h-4 w-4 text-blue-600" });
		}
		$$renderer.push(`<!--]--></button></div></div> `);
		if (showCaptions()) $$renderer.push(`<!--[0--><p class="rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-700" aria-live="polite"><span class="font-bold text-slate-900">${escape_html(speakerName)}:</span> “${escape_html(script)}”</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/features/characters/AnimatedCharacterStage.svelte
function AnimatedCharacterStage($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { domainId, animationState = "explaining", headline, script, sceneBadge = "Scene Guide" } = $$props;
		const guide = derived(() => getGuideByDomain(domainId));
		const voiceProfile = derived(() => getVoiceProfileForDomain(domainId));
		const isSpeakingNow = derived(() => narrationService.status === "speaking" && narrationService.activeText === script);
		const effectiveState = derived(() => isSpeakingNow() ? "speaking" : animationState);
		const stateLabels = {
			idle: "Ready",
			speaking: "Speaking",
			listening: "Listening",
			thinking: "Thinking",
			explaining: "Explaining",
			pointing: "Look closely",
			encouraging: "Cheering you on",
			surprised: "Discovery!",
			celebrating: "Celebration!",
			cautioning: "Heads up"
		};
		const frameClass = derived(() => {
			if (effectiveState() === "celebrating") return "animate-char-celebrate ring-emerald-400";
			if (effectiveState() === "speaking") return "ring-blue-500 shadow-md";
			if (effectiveState() === "cautioning") return "ring-amber-400";
			if (effectiveState() === "encouraging") return "ring-teal-400";
			return "ring-slate-200";
		});
		$$renderer.push(`<div class="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5"${attr("data-character-state", effectiveState())}><div class="flex flex-col gap-4 sm:flex-row sm:items-start"><div class="flex shrink-0 flex-col items-center gap-1.5"><div class="relative">`);
		if (guide().portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide().portraitPath)}${attr("alt", `${guide().codename} (${guide().fullName}) — ${stateLabels[effectiveState()]}`)}${attr_class(`h-20 w-20 rounded-2xl object-cover ring-3 transition-all duration-300 sm:h-24 sm:w-24 ${stringify(frameClass())}`)}/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (isSpeakingNow()) $$renderer.push(`<!--[0--><div class="absolute -right-1.5 -bottom-1.5 flex h-6 items-end gap-0.5 rounded-full bg-blue-600 px-2 py-1 shadow-sm" aria-label="Audio playing"><span class="animate-voice-bar-1 h-3 w-0.5 origin-bottom rounded-full bg-white"></span> <span class="animate-voice-bar-2 h-3.5 w-0.5 origin-bottom rounded-full bg-white"></span> <span class="animate-voice-bar-3 h-2.5 w-0.5 origin-bottom rounded-full bg-white"></span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <span${attr_class(`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${stringify(guide().accentBgClass)} ${stringify(guide().accentTextClass)}`)}>${escape_html(guide().codename)} • ${escape_html(stateLabels[effectiveState()])}</span></div> <div class="min-w-0 flex-1 space-y-3"><div><span class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">${escape_html(sceneBadge)}</span> <h2 class="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">${escape_html(headline)}</h2></div> `);
		NarrationControls($$renderer, {
			script,
			characterId: voiceProfile().characterId,
			speakerName: guide().codename
		});
		$$renderer.push(`<!----></div></div></div>`);
	});
}
// src/lib/features/learning/ModuleQuickCheck.svelte
function ModuleQuickCheck($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { moduleId, questions } = $$props;
		let selectedAnswers = {};
		let isSubmitted = false;
		const answeredCount = derived(() => questions.filter((q) => selectedAnswers[q.id] !== void 0).length);
		const allAnswered = derived(() => answeredCount() === questions.length);
		const correctCount = derived(() => questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length);
		const isModuleCompleted = derived(() => progressStore.data.completedModuleIds.includes(moduleId));
		function handleSubmit() {
			if (!allAnswered()) return;
			isSubmitted = true;
			if (correctCount() === questions.length) progressStore.completeModule(moduleId);
		}
		function handleRetry() {
			selectedAnswers = {};
			isSubmitted = false;
		}
		$$renderer.push(`<section aria-labelledby="quick-check-heading" class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div class="flex items-center gap-2.5"><div class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">`);
		Circle_question_mark($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----></div> <div><h2 id="quick-check-heading" class="text-base font-semibold text-slate-900">Quick Check</h2> <p class="text-xs text-slate-500">Test your intuition with ${escape_html(questions.length)} short reflection
          ${escape_html(questions.length === 1 ? "question" : "questions")}.</p></div></div> `);
		if (isModuleCompleted()) {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: "success",
				children: ($$renderer) => {
					Circle_check($$renderer, { class: "h-3 w-3" });
					$$renderer.push(`<!----> Module Completed`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="space-y-5"><!--[-->`);
		const each_array = ensure_array_like(questions);
		for (let qIdx = 0, $$length = each_array.length; qIdx < $$length; qIdx++) {
			let q = each_array[qIdx];
			const chosen = selectedAnswers[q.id];
			const isCorrect = isSubmitted && chosen === q.correctIndex;
			$$renderer.push(`<fieldset class="space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4"><legend class="px-1 text-sm font-semibold text-slate-800">${escape_html(qIdx + 1)}. ${escape_html(q.question)}</legend> <div class="space-y-2 pt-1"><!--[-->`);
			const each_array_1 = ensure_array_like(q.options);
			for (let optIdx = 0, $$length = each_array_1.length; optIdx < $$length; optIdx++) {
				let option = each_array_1[optIdx];
				const isSelected = chosen === optIdx;
				const isRightOption = optIdx === q.correctIndex;
				$$renderer.push(`<label${attr_class(`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-xs leading-relaxed transition-colors ${isSubmitted ? isRightOption ? "border-emerald-300 bg-emerald-50/80 text-emerald-950" : isSelected ? "border-rose-300 bg-rose-50/80 text-rose-950" : "border-slate-200 bg-white text-slate-500" : isSelected ? "border-blue-500 bg-blue-50/60 font-medium text-blue-950 ring-1 ring-blue-500/30" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`)}><input type="radio"${attr("name", `quick-check-${q.id}`)}${attr("value", optIdx)}${attr("checked", isSelected, true)}${attr("disabled", isSubmitted, true)} class="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"/> <span>${escape_html(option)}</span></label>`);
			}
			$$renderer.push(`<!--]--></div> `);
			if (isSubmitted) {
				$$renderer.push(`<!--[0--><div${attr_class(`mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-950"}`)} role="status">`);
				if (isCorrect) {
					$$renderer.push("<!--[0-->");
					Circle_check($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600" });
				} else {
					$$renderer.push("<!--[-1-->");
					Circle_x($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-amber-600" });
				}
				$$renderer.push(`<!--]--> <div><span class="font-semibold">${escape_html(isCorrect ? "Spot on!" : "Not quite - here is why:")}</span> <span>${escape_html(q.explanation)}</span></div></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></fieldset>`);
		}
		$$renderer.push(`<!--]--></div> <div class="flex flex-wrap items-center justify-between gap-3 pt-1">`);
		if (!isSubmitted) {
			$$renderer.push(`<!--[0--><span class="text-xs text-slate-500">${escape_html(answeredCount())} of ${escape_html(questions.length)} answered</span> `);
			Button($$renderer, {
				variant: "primary",
				size: "md",
				onclick: handleSubmit,
				disabled: !allAnswered(),
				ariaLabel: "Check Quick Check answers",
				children: ($$renderer) => {
					$$renderer.push(`<span>Check Answers</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!---->`);
		} else {
			$$renderer.push(`<!--[-1--><div class="flex items-center gap-3 text-xs font-semibold">`);
			MascotPip($$renderer, {
				mood: correctCount() === questions.length ? "celebrating" : "encouraging",
				size: "sm",
				label: correctCount() === questions.length ? "Pip celebrating" : "Pip encouraging you"
			});
			$$renderer.push(`<!----> `);
			if (correctCount() === questions.length) $$renderer.push(`<!--[0--><span class="text-emerald-700">Score: ${escape_html(correctCount())} / ${escape_html(questions.length)} - Great work! Module marked complete.</span>`);
			else $$renderer.push(`<!--[-1--><span class="text-amber-700">Score: ${escape_html(correctCount())} / ${escape_html(questions.length)} - Review the explanations above and try again if
            you like.</span>`);
			$$renderer.push(`<!--]--></div> <div class="flex items-center gap-2">`);
			Button($$renderer, {
				variant: "outline",
				size: "sm",
				onclick: handleRetry,
				children: ($$renderer) => {
					Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Try Again</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			if (!isModuleCompleted()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "secondary",
					size: "sm",
					onclick: () => progressStore.completeModule(moduleId),
					children: ($$renderer) => {
						$$renderer.push(`<span>Mark Module Complete</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]--></div></section>`);
	});
}
// src/lib/components/learning/UnifiedLessonShell.svelte
function UnifiedLessonShell($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { lesson, infographic, interactiveLab, onLaunchPlayground, playgroundButtonLabel = "Open Full Interactive Playground" } = $$props;
		const scenes = derived(() => buildLessonScenes(lesson));
		let sceneIndex = 0;
		let reflectionNote = "";
		onDestroy(() => {
			narrationService.stop();
		});
		const currentScene = derived(() => scenes()[sceneIndex] ?? scenes()[0]);
		const scenePercent = derived(() => getSceneProgressPercent(sceneIndex, scenes().length));
		const domain = derived(() => getDomainById(lesson.domainId));
		const domainLessons = derived(() => getDomainLessons(lesson.domainId));
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const isCompleted = derived(() => completedIds().includes(lesson.id));
		const prevLesson = derived(() => getPreviousDomainLesson(lesson.domainId, lesson.id));
		const nextLesson = derived(() => getNextDomainLesson(lesson.domainId, lesson.id));
		function goToScene(nextIdx) {
			narrationService.stop();
			const clamped = clampSceneIndex(nextIdx, scenes().length);
			sceneIndex = clamped;
			if (typeof window !== "undefined") {
				saveSceneIndex(lesson.id, clamped);
				window.scrollTo({
					top: 0,
					behavior: "smooth"
				});
			}
		}
		$$renderer.push(`<div class="space-y-5"><div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-center gap-2 text-xs"><span class="font-bold tracking-wide text-blue-600 uppercase">${escape_html(domain().shortName)} • Mission ${escape_html(lesson.number)} of ${escape_html(domainLessons().length)}</span> <span class="text-slate-300">•</span> <span class="inline-flex items-center gap-1 text-slate-500">`);
		Clock($$renderer, { class: "h-3.5 w-3.5 text-slate-400" });
		$$renderer.push(`<!----> ~${escape_html(lesson.estimatedMinutes)} mins</span> `);
		if (isCompleted()) {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: "success",
				children: ($$renderer) => {
					Circle_check($$renderer, { class: "h-3 w-3" });
					$$renderer.push(`<!----> Completed`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <span class="text-xs font-bold text-slate-700">Scene ${escape_html(sceneIndex + 1)} of ${escape_html(scenes().length)} • ${escape_html(scenePercent())}%</span></div> <h1 class="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Lesson ${escape_html(lesson.number)}: ${escape_html(lesson.title)}</h1> <div class="h-2 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"${attr_style(`width: ${stringify(scenePercent())}%`)}></div></div> <nav aria-label="Lesson scenes" class="flex flex-wrap items-center gap-1.5 pt-1"><!--[-->`);
		const each_array = ensure_array_like(scenes());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let sc = each_array[$$index];
			const isActive = sc.index === sceneIndex;
			const isPast = sc.index < sceneIndex;
			$$renderer.push(`<button type="button"${attr("aria-current", isActive ? "step" : void 0)}${attr_class(`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${isActive ? "bg-slate-900 text-white shadow-2xs" : isPast ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>${escape_html(sc.label)}</button>`);
		}
		$$renderer.push(`<!--]--></nav></div> `);
		if (currentScene().type === "hook") {
			$$renderer.push(`<!--[0--><div class="animate-node-appear space-y-5">`);
			AnimatedCharacterStage($$renderer, {
				domainId: lesson.domainId,
				animationState: currentScene().characterState,
				sceneBadge: "Scene 1 • Curiosity Hook",
				headline: currentScene().headline,
				script: currentScene().narrationScript
			});
			$$renderer.push(`<!----> <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><h2 class="text-xs font-bold tracking-wide text-slate-500 uppercase">What You Will Master in This Mission</h2> <ul class="mt-3 grid grid-cols-1 gap-2.5 text-xs text-slate-700 sm:grid-cols-3 sm:text-sm"><!--[-->`);
			const each_array_1 = ensure_array_like(lesson.objectives);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let obj = each_array_1[$$index_1];
				$$renderer.push(`<li class="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3">`);
				Sparkles($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-blue-600" });
				$$renderer.push(`<!----> <span>${escape_html(obj)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul></section></div>`);
		} else if (currentScene().type === "discover") {
			$$renderer.push(`<!--[1--><div class="animate-node-appear space-y-5">`);
			AnimatedCharacterStage($$renderer, {
				domainId: lesson.domainId,
				animationState: currentScene().characterState,
				sceneBadge: "Scene 2 • Visual Discovery",
				headline: currentScene().headline,
				script: currentScene().narrationScript
			});
			$$renderer.push(`<!----> `);
			if (infographic) {
				$$renderer.push("<!--[0-->");
				infographic($$renderer);
				$$renderer.push(`<!---->`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="grid grid-cols-1 gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 sm:text-sm"><div class="rounded-xl bg-indigo-50/50 p-4"><span class="text-[11px] font-bold tracking-wide text-indigo-700 uppercase">Everyday Analogy</span> <p class="mt-1 text-slate-700">${escape_html(lesson.whatYouWillLearn.analogy)}</p></div> <div class="rounded-xl bg-slate-50 p-4"><span class="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Why It Matters</span> <p class="mt-1 text-slate-700">${escape_html(lesson.whatYouWillLearn.whyItMatters)}</p></div></div> <details class="rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 text-xs"><summary class="cursor-pointer font-semibold text-purple-800">Want to go deeper? (Optional Technical Explanation &amp; Key Vocabulary)</summary> <p class="mt-2 leading-relaxed text-slate-700">${escape_html(lesson.technicalDeepDive)}</p> <dl class="mt-3 grid grid-cols-1 gap-3 border-t border-purple-100 pt-3 sm:grid-cols-2"><!--[-->`);
			const each_array_2 = ensure_array_like(lesson.whatYouWillLearn.keyTerms);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let item = each_array_2[$$index_2];
				$$renderer.push(`<div><dt class="font-bold text-slate-900">${escape_html(item.term)}</dt> <dd class="text-slate-600">${escape_html(item.plainMeaning)}</dd></div>`);
			}
			$$renderer.push(`<!--]--></dl></details></section></div>`);
		} else if (currentScene().type === "experiment") {
			$$renderer.push(`<!--[2--><div class="animate-node-appear space-y-5">`);
			AnimatedCharacterStage($$renderer, {
				domainId: lesson.domainId,
				animationState: currentScene().characterState,
				sceneBadge: "Scene 3 • Interactive Experiment",
				headline: currentScene().headline,
				script: currentScene().narrationScript
			});
			$$renderer.push(`<!----> <section class="rounded-r-2xl border border-l-4 border-slate-200 border-l-blue-600 bg-blue-50/40 px-5 py-3.5"><ol class="space-y-1 text-xs text-slate-800"><!--[-->`);
			const each_array_3 = ensure_array_like(lesson.experimentGuide.steps);
			for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
				let step = each_array_3[idx];
				$$renderer.push(`<li class="flex items-start gap-2"><span class="font-bold text-blue-700">${escape_html(idx + 1)}.</span> <span>${escape_html(step)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ol></section> `);
			if (interactiveLab) {
				$$renderer.push("<!--[0-->");
				interactiveLab($$renderer);
				$$renderer.push(`<!---->`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else if (currentScene().type === "check") {
			$$renderer.push(`<!--[3--><div class="animate-node-appear space-y-5">`);
			AnimatedCharacterStage($$renderer, {
				domainId: lesson.domainId,
				animationState: isCompleted() ? "celebrating" : currentScene().characterState,
				sceneBadge: "Scene 4 • Knowledge Check",
				headline: isCompleted() ? "Mission Complete! (+100 XP)" : currentScene().headline,
				script: currentScene().narrationScript
			});
			$$renderer.push(`<!----> `);
			ModuleQuickCheck($$renderer, {
				moduleId: lesson.id,
				questions: lesson.quickCheck
			});
			$$renderer.push(`<!----></div>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="animate-node-appear space-y-5">`);
			AnimatedCharacterStage($$renderer, {
				domainId: lesson.domainId,
				animationState: "celebrating",
				sceneBadge: "Scene 5 • Summary & Reflection",
				headline: currentScene().headline,
				script: currentScene().narrationScript
			});
			$$renderer.push(`<!----> <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex items-start gap-3"><div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">`);
			Message_square_text($$renderer, { class: "h-4.5 w-4.5" });
			$$renderer.push(`<!----></div> <div class="flex-1 space-y-2"><h2 class="text-sm font-bold text-slate-900">Pause &amp; Reflect (Optional)</h2> <p class="text-xs leading-relaxed text-slate-600">${escape_html(lesson.reflectPrompt)}</p> <label${attr("for", `reflection-input-${lesson.id}`)} class="sr-only">Your reflection note</label> <textarea${attr("id", `reflection-input-${lesson.id}`)} rows="2" placeholder="Write your takeaway in 1–2 sentences (stays private on this device)..." class="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none">`);
			const $$body = escape_html(reflectionNote);
			if ($$body) $$renderer.push(`${$$body}`);
			$$renderer.push(`</textarea></div></div></section></div>`);
		}
		$$renderer.push(`<!--]--> <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4"><div>`);
		if (sceneIndex > 0) {
			$$renderer.push("<!--[0-->");
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => goToScene(sceneIndex - 1),
				children: ($$renderer) => {
					Arrow_left($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Previous Scene</span>`);
				},
				$$slots: { default: true }
			});
		} else if (prevLesson()) {
			$$renderer.push("<!--[1-->");
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => navigationStore.navigateToDomainLesson(lesson.domainId, prevLesson().id),
				children: ($$renderer) => {
					Arrow_left($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Lesson ${escape_html(prevLesson().number)}: ${escape_html(prevLesson().shortTitle)}</span>`);
				},
				$$slots: { default: true }
			});
		} else {
			$$renderer.push("<!--[-1-->");
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => navigationStore.navigate("explore"),
				children: ($$renderer) => {
					Arrow_left($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Explore Domains</span>`);
				},
				$$slots: { default: true }
			});
		}
		$$renderer.push(`<!--]--></div> <div class="flex flex-wrap items-center gap-2.5">`);
		if (sceneIndex < scenes().length - 1) {
			$$renderer.push("<!--[0-->");
			Button($$renderer, {
				variant: "primary",
				size: "md",
				onclick: () => goToScene(sceneIndex + 1),
				children: ($$renderer) => {
					$$renderer.push(`<span>${escape_html(currentScene().primaryActionLabel)}</span> `);
					Arrow_right($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		} else {
			$$renderer.push("<!--[-1-->");
			if (!isCompleted()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "md",
					onclick: () => progressStore.completeModule(lesson.id),
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
						$$renderer.push(`<!----> <span>Mark Completed</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (nextLesson()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "primary",
					size: "md",
					onclick: () => navigationStore.navigateToDomainLesson(lesson.domainId, nextLesson().id),
					children: ($$renderer) => {
						$$renderer.push(`<span>Next Mission: ${escape_html(nextLesson().shortTitle)}</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			} else if (onLaunchPlayground) {
				$$renderer.push("<!--[1-->");
				Button($$renderer, {
					variant: "primary",
					size: "md",
					onclick: () => {
						progressStore.completeModule(lesson.id);
						onLaunchPlayground();
					},
					children: ($$renderer) => {
						Flask_conical($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>${escape_html(playgroundButtonLabel)}</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
// src/lib/components/illustrations/infographics/ProgrammingInfographic.svelte
function ProgrammingInfographic($$renderer, $$props) {
	const { topic } = $$props;
	$$renderer.push(`<figure class="overflow-hidden rounded-2xl border border-teal-200/80 bg-white p-5 shadow-2xs">`);
	if (topic === "prog-1-algorithms") $$renderer.push(`<!--[0--><svg viewBox="0 0 720 190" class="h-auto w-full" role="img" aria-label="Diagram showing how a computer executes an algorithm step by step from Input to Step 1, Step 2, Step 3, and Output"><rect width="720" height="190" rx="14" fill="#f8fafc"></rect><text x="24" y="30" fill="#0f172a" font-size="14" font-weight="700">How a Computer Executes an Algorithm (Top-to-Bottom Sequence)</text><rect x="24" y="60" width="120" height="84" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"></rect><text x="84" y="92" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">INPUT</text><text x="84" y="114" text-anchor="middle" fill="#334155" font-size="11">cupsOfRice = 3</text><path d="M148 102 L182 102" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round"></path><polygon points="182,97 192,102 182,107" fill="#0d9488"></polygon><rect x="196" y="60" width="140" height="84" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"></rect><text x="266" y="90" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">STEP 1</text><text x="266" y="112" text-anchor="middle" fill="#1e293b" font-size="11">Calculate water</text><text x="266" y="128" text-anchor="middle" fill="#475569" font-size="10">water = cups × 2</text><path d="M340 102 L374 102" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round"></path><polygon points="374,97 384,102 374,107" fill="#0d9488"></polygon><rect x="388" y="60" width="140" height="84" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"></rect><text x="458" y="90" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">STEP 2</text><text x="458" y="112" text-anchor="middle" fill="#1e293b" font-size="11">Simmer rice</text><text x="458" y="128" text-anchor="middle" fill="#475569" font-size="10">uses water = 6</text><path d="M532 102 L566 102" stroke="#059669" stroke-width="2.5" stroke-linecap="round"></path><polygon points="566,97 576,102 566,107" fill="#059669"></polygon><rect x="580" y="60" width="116" height="84" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="638" y="92" text-anchor="middle" fill="#047857" font-size="12" font-weight="700">OUTPUT</text><text x="638" y="114" text-anchor="middle" fill="#1e293b" font-size="11">Serve result!</text></svg>`);
	else if (topic === "prog-2-variables") $$renderer.push(`<!--[1--><svg viewBox="0 0 720 190" class="h-auto w-full" role="img" aria-label="Diagram of three variable memory boxes storing a String, a Number, and a Boolean"><rect width="720" height="190" rx="14" fill="#f8fafc"></rect><text x="24" y="30" fill="#0f172a" font-size="14" font-weight="700">Variables in Memory: Labelled Boxes with Data Types</text><rect x="30" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"></rect><rect x="30" y="54" width="200" height="30" rx="12" fill="#e0f2fe"></rect><text x="46" y="74" fill="#0369a1" font-size="12" font-weight="700">student</text><text x="214" y="74" text-anchor="end" fill="#0369a1" font-size="10" font-weight="600">STRING</text><text x="130" y="128" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="800">"Amara"</text><rect x="260" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2"></rect><rect x="260" y="54" width="200" height="30" rx="12" fill="#ccfbf1"></rect><text x="276" y="74" fill="#0f766e" font-size="12" font-weight="700">allowance</text><text x="444" y="74" text-anchor="end" fill="#0f766e" font-size="10" font-weight="600">NUMBER</text><text x="360" y="128" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="800">1500</text><rect x="490" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2"></rect><rect x="490" y="54" width="200" height="30" rx="12" fill="#ede9fe"></rect><text x="506" y="74" fill="#6d28d9" font-size="12" font-weight="700">hasSavings</text><text x="674" y="74" text-anchor="end" fill="#6d28d9" font-size="10" font-weight="600">BOOLEAN</text><text x="590" y="128" text-anchor="middle" fill="#059669" font-size="20" font-weight="800">true</text></svg>`);
	else if (topic === "prog-3-conditions") $$renderer.push(`<!--[2--><svg viewBox="0 0 720 200" class="h-auto w-full" role="img" aria-label="Decision diamond flowchart showing if score is at least 70 then Distinction else check next branch"><rect width="720" height="200" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Conditional Branching: One Question, Two Mutually Exclusive Paths</text><polygon points="220,52 330,104 220,156 110,104" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"></polygon><text x="220" y="100" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">score >= 70?</text><text x="220" y="116" text-anchor="middle" fill="#b45309" font-size="10">Boolean Test</text><path d="M330 104 L440 72" stroke="#059669" stroke-width="2.5"></path><text x="376" y="76" fill="#047857" font-size="11" font-weight="700">TRUE</text><rect x="444" y="46" width="235" height="52" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="561" y="70" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">IF Branch Runs</text><text x="561" y="86" text-anchor="middle" fill="#047857" font-size="11">grade = "A (Distinction)"</text><path d="M330 104 L440 144" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4"></path><text x="376" y="144" fill="#475569" font-size="11" font-weight="700">FALSE</text><rect x="444" y="118" width="235" height="52" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"></rect><text x="561" y="142" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">ELSE Branch Runs</text><text x="561" y="158" text-anchor="middle" fill="#475569" font-size="11">Check next range / fallback</text></svg>`);
	else if (topic === "prog-4-loops") $$renderer.push(`<!--[3--><svg viewBox="0 0 720 200" class="h-auto w-full" role="img" aria-label="Loop cycle diagram showing Start counter, Check condition, Run body, Update counter, and Exit when false"><rect width="720" height="200" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Anatomy of a Loop: Counter, Condition &amp; Accumulator</text><rect x="28" y="68" width="128" height="62" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"></rect><text x="92" y="95" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">1. Start</text><text x="92" y="112" text-anchor="middle" fill="#1e293b" font-size="11">week = 1</text><path d="M158 99 L196 99" stroke="#0d9488" stroke-width="2.5"></path><rect x="200" y="62" width="144" height="74" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"></rect><text x="272" y="92" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">2. Keep Going?</text><text x="272" y="112" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">week &lt;= 5</text><path d="M346 99 L386 99" stroke="#059669" stroke-width="2.5"></path><text x="366" y="91" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">YES</text><rect x="390" y="62" width="160" height="74" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"></rect><text x="470" y="90" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">3. Loop Body</text><text x="470" y="108" text-anchor="middle" fill="#1e293b" font-size="10">saved = saved + deposit</text><text x="470" y="124" text-anchor="middle" fill="#475569" font-size="10">week = week + 1</text><path d="M470 136 L470 172 L272 172 L272 138" fill="none" stroke="#0d9488" stroke-width="2.5"></path><text x="371" y="166" text-anchor="middle" fill="#0f766e" font-size="10" font-weight="700">Repeat until condition is false</text><path d="M554 99 L594 99" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"></path><rect x="598" y="68" width="98" height="62" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="647" y="96" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">4. Exit</text><text x="647" y="112" text-anchor="middle" fill="#1e293b" font-size="10">Done!</text></svg>`);
	else $$renderer.push(`<!--[-1--><svg viewBox="0 0 720 190" class="h-auto w-full" role="img" aria-label="Diagram of a reusable function taking parameters price and percent, computing inside, and returning a final value"><rect width="720" height="190" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Reusable Functions: Parameters In → Logic Inside → Return Value Out</text><rect x="34" y="64" width="150" height="74" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"></rect><text x="109" y="92" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">PARAMETERS (Inputs)</text><text x="109" y="114" text-anchor="middle" fill="#1e293b" font-size="12">price = 2500, pct = 20</text><path d="M188 101 L238 101" stroke="#0d9488" stroke-width="2.5"></path><rect x="242" y="54" width="236" height="94" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"></rect><text x="360" y="84" text-anchor="middle" fill="#6d28d9" font-size="13" font-weight="800">applyDiscount(price, pct)</text><text x="360" y="108" text-anchor="middle" fill="#334155" font-size="11">price × (1 − pct / 100)</text><text x="360" y="128" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="600">Reusable for any item!</text><path d="M482 101 L532 101" stroke="#059669" stroke-width="2.5"></path><rect x="536" y="64" width="150" height="74" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="611" y="92" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">RETURN VALUE</text><text x="611" y="116" text-anchor="middle" fill="#065f46" font-size="16" font-weight="800">2000</text></svg>`);
	$$renderer.push(`<!--]--></figure>`);
}
// src/lib/components/illustrations/infographics/DataScienceInfographic.svelte
function DataScienceInfographic($$renderer, $$props) {
	const { topic } = $$props;
	$$renderer.push(`<figure class="overflow-hidden rounded-2xl border border-sky-200/80 bg-white p-5 shadow-2xs">`);
	if (topic === "data-1-tables") $$renderer.push(`<!--[0--><svg viewBox="0 0 720 190" class="h-auto w-full" role="img" aria-label="Diagram illustrating how a structured data table organizes facts into Columns (fields) and Rows (records)"><rect width="720" height="190" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Anatomy of a Structured Data Table</text><rect x="30" y="48" width="440" height="120" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"></rect><rect x="30" y="48" width="440" height="32" rx="8" fill="#e0f2fe"></rect><text x="64" y="69" fill="#0369a1" font-size="11" font-weight="700">city</text><text x="190" y="69" fill="#0369a1" font-size="11" font-weight="700">country</text><text x="330" y="69" fill="#0369a1" font-size="11" font-weight="700">tech_hub_score</text><rect x="34" y="84" width="432" height="28" rx="6" fill="#fef3c7"></rect><text x="64" y="102" fill="#0f172a" font-size="11" font-weight="600">Lagos</text><text x="190" y="102" fill="#0f172a" font-size="11">Nigeria</text><text x="330" y="102" fill="#0f172a" font-size="11" font-weight="700">91</text><text x="64" y="132" fill="#475569" font-size="11">Nairobi</text><text x="190" y="132" fill="#475569" font-size="11">Kenya</text><text x="330" y="132" fill="#475569" font-size="11">88</text><text x="64" y="156" fill="#475569" font-size="11">Kigali</text><text x="190" y="156" fill="#475569" font-size="11">Rwanda</text><text x="330" y="156" fill="#475569" font-size="11">82</text><rect x="496" y="48" width="198" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"></rect><text x="510" y="70" fill="#0369a1" font-size="11" font-weight="700">COLUMNS (Attributes)</text><text x="510" y="88" fill="#334155" font-size="10">Consistent type per column</text><rect x="496" y="114" width="198" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"></rect><text x="510" y="136" fill="#92400e" font-size="11" font-weight="700">ROW (One Record)</text><text x="510" y="154" fill="#78350f" font-size="10">All facts about one city</text></svg>`);
	else if (topic === "data-2-charts") $$renderer.push(`<!--[1--><svg viewBox="0 0 720 190" class="h-auto w-full" role="img" aria-label="Diagram comparing bar chart heights on a zero baseline so values are easy to compare"><rect width="720" height="190" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Visual Encoding: Bar Height from Zero Makes Comparisons Instant</text><line x1="60" y1="150" x2="660" y2="150" stroke="#94a3b8" stroke-width="2"></line><text x="48" y="154" text-anchor="end" fill="#64748b" font-size="11" font-weight="700">0</text><rect x="100" y="54" width="90" height="96" rx="8" fill="#0284c7"></rect><text x="145" y="46" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">91</text><text x="145" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Lagos</text><rect x="240" y="58" width="90" height="92" rx="8" fill="#0ea5e9"></rect><text x="285" y="50" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">88</text><text x="285" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Nairobi</text><rect x="380" y="64" width="90" height="86" rx="8" fill="#38bdf8"></rect><text x="425" y="56" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">82</text><text x="425" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Kigali</text><rect x="520" y="72" width="90" height="78" rx="8" fill="#7dd3fc"></rect><text x="565" y="64" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">75</text><text x="565" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Dakar</text></svg>`);
	else $$renderer.push(`<!--[-1--><svg viewBox="0 0 720 185" class="h-auto w-full" role="img" aria-label="SQL pipeline diagram showing FROM table, WHERE filter, SELECT columns, ORDER BY sort, and LIMIT top rows"><rect width="720" height="185" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">How a Database Processes a SQL Query</text><rect x="24" y="62" width="122" height="84" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"></rect><text x="85" y="92" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">FROM</text><text x="85" y="114" text-anchor="middle" fill="#334155" font-size="11">Pick table</text><path d="M150 104 L172 104" stroke="#0284c7" stroke-width="2.5"></path><rect x="176" y="62" width="126" height="84" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"></rect><text x="239" y="92" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">WHERE</text><text x="239" y="114" text-anchor="middle" fill="#334155" font-size="11">Filter rows</text><path d="M306 104 L328 104" stroke="#0284c7" stroke-width="2.5"></path><rect x="332" y="62" width="126" height="84" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"></rect><text x="395" y="92" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="800">SELECT</text><text x="395" y="114" text-anchor="middle" fill="#334155" font-size="11">Keep columns</text><path d="M462 104 L484 104" stroke="#0284c7" stroke-width="2.5"></path><rect x="488" y="62" width="206" height="84" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="591" y="92" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">ORDER BY + LIMIT</text><text x="591" y="114" text-anchor="middle" fill="#334155" font-size="11">Sort &amp; take top N</text></svg>`);
	$$renderer.push(`<!--]--></figure>`);
}
// src/lib/components/illustrations/infographics/CybersecurityInfographic.svelte
function CybersecurityInfographic($$renderer, $$props) {
	const { topic } = $$props;
	$$renderer.push(`<figure class="overflow-hidden rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">`);
	if (topic === "cyber-1-passwords") $$renderer.push(`<!--[0--><svg viewBox="0 0 720 185" class="h-auto w-full" role="img" aria-label="Comparison showing why a long 4-word passphrase has far higher entropy than a short password"><rect width="720" height="185" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Why Length Multiplies Password Security (Entropy)</text><rect x="28" y="52" width="310" height="106" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"></rect><text x="48" y="80" fill="#991b1b" font-size="12" font-weight="800">Short Predictable Password</text><text x="48" y="106" fill="#0f172a" font-size="15" font-weight="700" font-family="monospace">P@ss123!</text><text x="48" y="130" fill="#7f1d1d" font-size="11">8 chars • Common word + pattern</text><text x="48" y="146" fill="#991b1b" font-size="11" font-weight="700">Easy for automated guessers</text><rect x="382" y="52" width="310" height="106" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="402" y="80" fill="#065f46" font-size="12" font-weight="800">Long 4-Word Passphrase</text><text x="402" y="106" fill="#0f172a" font-size="14" font-weight="700" font-family="monospace">river-mango-orbit-74</text><text x="402" y="130" fill="#047857" font-size="11">20 chars • Huge search space</text><text x="402" y="146" fill="#065f46" font-size="11" font-weight="700">Memorable for humans, tough for bots</text></svg>`);
	else if (topic === "cyber-2-phishing") $$renderer.push(`<!--[1--><svg viewBox="0 0 720 185" class="h-auto w-full" role="img" aria-label="Three-step phishing check: Check Sender Domain, Spot Urgency Traps, Verify via Official App"><rect width="720" height="185" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">3-Step Phishing Defence Checklist</text><rect x="28" y="54" width="204" height="102" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"></rect><text x="44" y="82" fill="#92400e" font-size="12" font-weight="800">1. Check the Domain</text><text x="44" y="106" fill="#334155" font-size="11">Look at the real domain</text><text x="44" y="124" fill="#334155" font-size="11">before the first \`/\` slash.</text><rect x="258" y="54" width="204" height="102" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"></rect><text x="274" y="82" fill="#991b1b" font-size="12" font-weight="800">2. Resist Urgency</text><text x="274" y="106" fill="#334155" font-size="11">"Act in 10 mins!" is a</text><text x="274" y="124" fill="#334155" font-size="11">classic social engineering trap.</text><rect x="488" y="54" width="204" height="102" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="504" y="82" fill="#065f46" font-size="12" font-weight="800">3. Verify Directly</text><text x="504" y="106" fill="#334155" font-size="11">Close the message and open</text><text x="504" y="124" fill="#334155" font-size="11">the official app yourself.</text></svg>`);
	else $$renderer.push(`<!--[-1--><svg viewBox="0 0 720 185" class="h-auto w-full" role="img" aria-label="Encryption diagram showing Plaintext locked with a Key into Ciphertext, then unlocked back to Plaintext"><rect width="720" height="185" rx="14" fill="#f8fafc"></rect><text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">Symmetric Encryption: Plaintext + Key → Ciphertext → Original Message</text><rect x="24" y="64" width="136" height="74" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"></rect><text x="92" y="92" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="800">PLAINTEXT</text><text x="92" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-family="monospace">"HELLO"</text><path d="M164 101 L198 101" stroke="#d97706" stroke-width="2.5"></path><rect x="202" y="56" width="130" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"></rect><text x="267" y="88" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">ENCRYPT</text><text x="267" y="110" text-anchor="middle" fill="#78350f" font-size="11">Key: Shift +3</text><path d="M336 101 L370 101" stroke="#7c3aed" stroke-width="2.5"></path><rect x="374" y="64" width="144" height="74" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"></rect><text x="446" y="92" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="800">CIPHERTEXT</text><text x="446" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-family="monospace">"KHOOR"</text><path d="M522 101 L556 101" stroke="#059669" stroke-width="2.5"></path><rect x="560" y="64" width="136" height="74" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"></rect><text x="628" y="92" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">DECRYPT (-3)</text><text x="628" y="114" text-anchor="middle" fill="#065f46" font-size="13" font-family="monospace">"HELLO"</text></svg>`);
	$$renderer.push(`<!--]--></figure>`);
}
// src/lib/components/illustrations/infographics/IntroAiInfographic.svelte
function IntroAiInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">Educational Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">How Does a Computer Learn From Examples?</h3></div> <span class="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">Conceptual Illustration</span></div> <svg viewBox="0 0 800 220" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Four-stage illustrated infographic: 1. Human gives labelled examples, 2. Computer spots patterns, 3. Model adjusts internal dials, 4. Model predicts on a new example" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"><line x1="186" y1="106" x2="212" y2="106"></line><path d="M206 100L214 106L206 112"></path><line x1="386" y1="106" x2="412" y2="106"></line><path d="M406 100L414 106L406 112"></path><line x1="586" y1="106" x2="612" y2="106"></line><path d="M606 100L614 106L606 112"></path></g><rect x="14" y="18" width="170" height="184" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"></rect><rect x="26" y="28" width="24" height="24" rx="12" fill="#2563eb"></rect><text x="38" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">1</text><text x="58" y="44" fill="#1e3a8a" font-size="12" font-weight="800">Give Examples</text><rect x="34" y="64" width="56" height="66" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><circle cx="62" cy="88" r="12" fill="#3b82f6"></circle><rect x="44" y="108" width="36" height="12" rx="6" fill="#dbeafe"></rect><text x="62" y="117" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="700">Group A</text><rect x="104" y="72" width="56" height="66" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><rect x="120" y="84" width="24" height="24" rx="6" fill="#f97316"></rect><rect x="114" y="116" width="36" height="12" rx="6" fill="#ffedd5"></rect><text x="132" y="125" text-anchor="middle" fill="#c2410c" font-size="8" font-weight="700">Group B</text><text x="99" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">Human shows labelled</text><text x="99" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">examples (clues + answer)</text><rect x="214" y="18" width="170" height="184" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"></rect><rect x="226" y="28" width="24" height="24" rx="12" fill="#7c3aed"></rect><text x="238" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">2</text><text x="258" y="44" fill="#4c1d95" font-size="12" font-weight="800">Spot Patterns</text><rect x="238" y="64" width="122" height="72" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><circle cx="264" cy="92" r="6" fill="#3b82f6"></circle><circle cx="278" cy="112" r="6" fill="#3b82f6"></circle><circle cx="256" cy="116" r="6" fill="#3b82f6"></circle><rect x="318" y="80" width="11" height="11" rx="3" fill="#f97316"></rect><rect x="334" y="96" width="11" height="11" rx="3" fill="#f97316"></rect><rect x="322" y="112" width="11" height="11" rx="3" fill="#f97316"></rect><line x1="298" y1="68" x2="298" y2="132" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="4 4"></line><text x="299" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">Computer looks for</text><text x="299" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">boundaries between groups</text><rect x="414" y="18" width="170" height="184" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"></rect><rect x="426" y="28" width="24" height="24" rx="12" fill="#ea580c"></rect><text x="438" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">3</text><text x="458" y="44" fill="#7c2d12" font-size="12" font-weight="800">Tune Weights</text><rect x="438" y="64" width="122" height="72" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><line x1="454" y1="86" x2="544" y2="86" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"></line><circle cx="518" cy="86" r="7" fill="#ea580c" stroke="#1e293b" stroke-width="2"></circle><line x1="454" y1="112" x2="544" y2="112" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"></line><circle cx="480" cy="112" r="7" fill="#7c3aed" stroke="#1e293b" stroke-width="2"></circle><text x="499" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">Adjusts internal numbers</text><text x="499" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">to shrink prediction error</text><rect x="614" y="18" width="172" height="184" rx="16" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"></rect><rect x="626" y="28" width="24" height="24" rx="12" fill="#059669"></rect><text x="638" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">4</text><text x="658" y="44" fill="#065f46" font-size="12" font-weight="800">Predict New!</text><rect x="636" y="66" width="54" height="68" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><text x="663" y="96" text-anchor="middle" fill="#7c3aed" font-size="22" font-weight="900">?</text><text x="663" y="120" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">New Dot</text><path d="M698 100H714" stroke="#059669" stroke-width="2.5" stroke-linecap="round"></path><circle cx="742" cy="100" r="22" fill="#10b981" stroke="#1e293b" stroke-width="2.2"></circle><path d="M733 100L740 107L753 93" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path><text x="700" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">Makes smart predictions</text><text x="700" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">on unseen examples</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/MachineLearningInfographic.svelte
function MachineLearningInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-purple-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-purple-600 uppercase">Visual Comparison Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">Traditional Rules vs. Machine Learning (Examples → Learning → Model → Prediction)</h3></div></div> <svg viewBox="0 0 800 250" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Infographic comparing Traditional Programming where humans write fixed rules against Machine Learning where examples and labels train a model to make predictions" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="768" height="98" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"></rect><text x="34" y="40" fill="#475569" font-size="11.5" font-weight="800">TRADITIONAL PROGRAMMING (Human writes every rule by hand)</text><rect x="34" y="52" width="136" height="46" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"></rect><text x="102" y="72" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">Input Data</text><text x="102" y="88" text-anchor="middle" fill="#475569" font-size="9.5">Numbers / Clues</text><text x="190" y="80" text-anchor="middle" fill="#64748b" font-size="18" font-weight="800">+</text><rect x="210" y="52" width="170" height="46" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"></rect><text x="295" y="72" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="800">Fixed Human Rules</text><text x="295" y="88" text-anchor="middle" fill="#475569" font-size="9.5">if (x > 5) then A else B</text><path d="M394 75H438" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"></path><path d="M432 69L440 75L432 81" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"></path><rect x="452" y="52" width="136" height="46" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"></rect><text x="520" y="79" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Computer Runs</text><path d="M600 75H634" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"></path><path d="M628 69L636 75L628 81" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"></path><rect x="646" y="52" width="120" height="46" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"></rect><text x="706" y="79" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">Answers</text><rect x="16" y="130" width="768" height="104" rx="14" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2.2"></rect><text x="34" y="154" fill="#5b21b6" font-size="11.5" font-weight="800">MACHINE LEARNING (Computer discovers the pattern from examples)</text><rect x="34" y="168" width="144" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"></rect><text x="106" y="189" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">1. Examples</text><text x="106" y="205" text-anchor="middle" fill="#1e40af" font-size="9.5">Features + Labels</text><path d="M188 192H214" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"></path><path d="M208 186L216 192L208 198" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"></path><rect x="224" y="168" width="150" height="48" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"></rect><text x="299" y="189" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="800">2. Learning</text><text x="299" y="205" text-anchor="middle" fill="#c2410c" font-size="9.5">Adjust weights from error</text><path d="M384 192H410" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"></path><path d="M404 186L412 192L404 198" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"></path><rect x="420" y="168" width="156" height="48" rx="10" fill="#7c3aed" stroke="#1e293b" stroke-width="2"></rect><text x="498" y="189" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">3. Trained Model</text><text x="498" y="205" text-anchor="middle" fill="#ede9fe" font-size="9.5">Learned boundary rules</text><path d="M586 192H614" stroke="#059669" stroke-width="2.5" stroke-linecap="round"></path><path d="M608 186L616 192L608 198" stroke="#059669" stroke-width="2.5" stroke-linecap="round"></path><rect x="624" y="168" width="142" height="48" rx="10" fill="#10b981" stroke="#1e293b" stroke-width="2"></rect><text x="695" y="189" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">4. Prediction</text><text x="695" y="205" text-anchor="middle" fill="#ecfdf5" font-size="9.5">Classify new dots</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/DatasetsInfographic.svelte
function DatasetsInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">Dataset Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">Anatomy of a Dataset: Features, Labels &amp; The 4 Patterns You Will Explore</h3></div></div> <svg viewBox="0 0 800 230" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Infographic explaining a single data point with features x1 and x2 plus a class label, alongside the four benchmark patterns: Linear, XOR, Circle, and Spiral" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="16" width="248" height="198" rx="16" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"></rect><text x="30" y="40" fill="#1e3a8a" font-size="12" font-weight="800">One Data Point = Clues + Label</text><rect x="30" y="54" width="216" height="96" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><line x1="50" y1="132" x2="226" y2="132" stroke="#94a3b8" stroke-width="1.8"></line><line x1="68" y1="68" x2="68" y2="142" stroke="#94a3b8" stroke-width="1.8"></line><text x="218" y="126" fill="#2563eb" font-size="9.5" font-weight="800">x₁</text><text x="74" y="76" fill="#2563eb" font-size="9.5" font-weight="800">x₂</text><circle cx="152" cy="94" r="9" fill="#f97316" stroke="#1e293b" stroke-width="2"></circle><line x1="152" y1="103" x2="152" y2="132" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 3"></line><line x1="68" y1="94" x2="143" y2="94" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 3"></line><rect x="166" y="76" width="70" height="24" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"></rect><text x="201" y="92" text-anchor="middle" fill="#9a3412" font-size="9" font-weight="800">Label: Class 1</text><text x="30" y="172" fill="#1e40af" font-size="10" font-weight="700">• Features (x₁, x₂): Where the dot sits</text><text x="30" y="190" fill="#9a3412" font-size="10" font-weight="700">• Label (0 or 1): Which group it belongs to</text><text x="282" y="36" fill="#0f172a" font-size="12" font-weight="800">The 4 Patterns Inside AI Playground</text><rect x="282" y="48" width="116" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"></rect><text x="340" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Linear</text><circle cx="308" cy="134" r="5" fill="#2563eb"></circle><circle cx="322" cy="144" r="5" fill="#2563eb"></circle><circle cx="306" cy="150" r="5" fill="#2563eb"></circle><circle cx="362" cy="96" r="5" fill="#f97316"></circle><circle cx="374" cy="108" r="5" fill="#f97316"></circle><circle cx="354" cy="108" r="5" fill="#f97316"></circle><line x1="296" y1="90" x2="384" y2="156" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 3"></line><text x="340" y="182" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">1 straight line</text><text x="340" y="196" text-anchor="middle" fill="#64748b" font-size="9">Beginner</text><rect x="410" y="48" width="116" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"></rect><text x="468" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">XOR</text><circle cx="436" cy="100" r="5" fill="#2563eb"></circle><circle cx="446" cy="108" r="5" fill="#2563eb"></circle><circle cx="494" cy="144" r="5" fill="#2563eb"></circle><circle cx="502" cy="136" r="5" fill="#2563eb"></circle><circle cx="496" cy="100" r="5" fill="#f97316"></circle><circle cx="488" cy="108" r="5" fill="#f97316"></circle><circle cx="438" cy="144" r="5" fill="#f97316"></circle><circle cx="448" cy="136" r="5" fill="#f97316"></circle><text x="468" y="182" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">Opposite corners!</text><text x="468" y="196" text-anchor="middle" fill="#64748b" font-size="9">Needs hidden layer</text><rect x="538" y="48" width="116" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"></rect><text x="596" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Circle</text><circle cx="596" cy="122" r="28" stroke="#f97316" stroke-width="3" stroke-dasharray="5 5"></circle><circle cx="596" cy="122" r="10" fill="#2563eb" opacity="0.85"></circle><circle cx="596" cy="122" r="19" stroke="#10b981" stroke-width="2" stroke-dasharray="3 3"></circle><text x="596" y="182" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">Ring around core</text><text x="596" y="196" text-anchor="middle" fill="#64748b" font-size="9">Closed curve</text><rect x="666" y="48" width="118" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"></rect><text x="725" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Two Spirals</text><path d="M725 122 C733 114 745 122 738 134 C730 148 708 144 704 126 C700 104 724 90 746 102" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"></path><path d="M725 122 C717 130 705 122 712 110 C720 96 742 100 746 118 C750 140 726 154 704 142" stroke="#f97316" stroke-width="3.2" stroke-linecap="round"></path><text x="725" y="182" text-anchor="middle" fill="#ea580c" font-size="9.5" font-weight="700">Twisting arms</text><text x="725" y="196" text-anchor="middle" fill="#64748b" font-size="9">Deep challenge</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/NeuralNetworkInfographic.svelte
function NeuralNetworkInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-purple-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-purple-600 uppercase">Neural Network Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">Inside a Neural Network: Inputs, Weights, Bias, Hidden Layers &amp; Output</h3></div></div> <svg viewBox="0 0 800 300" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Colourful annotated neural network infographic showing blue input neurons, weighted connection pipes, purple hidden neurons with bias knobs, and a green output neuron producing a prediction" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="42" width="160" height="200" rx="18" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"></rect><text x="106" y="30" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="800">1. INPUT LAYER</text><rect x="306" y="42" width="188" height="200" rx="18" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"></rect><text x="400" y="30" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="800">2. HIDDEN LAYER</text><rect x="614" y="42" width="160" height="200" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"></rect><text x="694" y="30" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">3. OUTPUT LAYER</text><g stroke-linecap="round"><line x1="134" y1="104" x2="372" y2="88" stroke="#2563eb" stroke-width="4" class="animate-signal-flow"></line><line x1="134" y1="104" x2="372" y2="144" stroke="#94a3b8" stroke-width="2"></line><line x1="134" y1="104" x2="372" y2="200" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"></line><line x1="134" y1="184" x2="372" y2="88" stroke="#94a3b8" stroke-width="2"></line><line x1="134" y1="184" x2="372" y2="144" stroke="#7c3aed" stroke-width="4" class="animate-signal-flow"></line><line x1="134" y1="184" x2="372" y2="200" stroke="#2563eb" stroke-width="3"></line><line x1="428" y1="88" x2="662" y2="142" stroke="#10b981" stroke-width="4" class="animate-signal-flow"></line><line x1="428" y1="144" x2="662" y2="142" stroke="#7c3aed" stroke-width="3"></line><line x1="428" y1="200" x2="662" y2="142" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5 4"></line></g><rect x="198" y="132" width="96" height="36" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"></rect><text x="246" y="147" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Weights (w)</text><text x="246" y="160" text-anchor="middle" fill="#475569" font-size="8.5">Connection strength</text><circle cx="106" cy="104" r="28" fill="#ffffff" stroke="#2563eb" stroke-width="3"></circle><text x="106" y="102" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">x₁</text><text x="106" y="116" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">Clue 1</text><circle cx="106" cy="184" r="28" fill="#ffffff" stroke="#2563eb" stroke-width="3"></circle><text x="106" y="182" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">x₂</text><text x="106" y="196" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">Clue 2</text><!--[-->`);
	const each_array = ensure_array_like([
		88,
		144,
		200
	]);
	for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
		let cy = each_array[idx];
		$$renderer.push(`<circle cx="400"${attr("cy", cy)} r="24" fill="#ffffff" stroke="#7c3aed" stroke-width="3"></circle><circle cx="393"${attr("cy", cy - 4)} r="2.5" fill="#4c1d95"></circle><circle cx="407"${attr("cy", cy - 4)} r="2.5" fill="#4c1d95"></circle><path${attr("d", `M394 ${stringify(cy + 6)}C397 ${stringify(cy + 10)} 403 ${stringify(cy + 10)} 406 ${stringify(cy + 6)}`)} stroke="#7c3aed" stroke-width="2" stroke-linecap="round"></path><rect x="424"${attr("y", cy - 10)} width="32" height="18" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"></rect><text x="440"${attr("y", cy + 2)} text-anchor="middle" fill="#9a3412" font-size="8.5" font-weight="800">+b${escape_html(idx + 1)}</text>`);
	}
	$$renderer.push(`<!--]--><circle cx="694" cy="142" r="34" fill="#10b981" stroke="#1e293b" stroke-width="3"></circle><text x="694" y="138" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900">ŷ</text><text x="694" y="155" text-anchor="middle" fill="#ecfdf5" font-size="9" font-weight="700">0% – 100%</text><rect x="26" y="256" width="748" height="32" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"></rect><text x="400" y="276" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">Inputs bring clues • Weights scale each clue • Bias (+b) shifts the threshold • Activation
      bends the curve • Output predicts!</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/ModelTrainingInfographic.svelte
function ModelTrainingInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-orange-600 uppercase">Training Cycle Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">The 6-Step Learning Loop (Repeated Every Epoch)</h3></div></div> <svg viewBox="0 0 800 280" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Circular 6-step training loop: 1. Receive Example, 2. Make Prediction, 3. Compare with Answer, 4. Calculate Error, 5. Adjust Weights, 6. Try Again" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="400" cy="140" rx="200" ry="86" stroke="#fdba74" stroke-width="3.5" stroke-dasharray="8 6" class="animate-signal-flow"></ellipse><circle cx="400" cy="140" r="52" fill="#fff7ed" stroke="#ea580c" stroke-width="3"></circle><text x="400" y="135" text-anchor="middle" fill="#9a3412" font-size="13" font-weight="900">1 EPOCH</text><text x="400" y="152" text-anchor="middle" fill="#c2410c" font-size="9.5" font-weight="700">Repeat to learn!</text><rect x="66" y="22" width="194" height="62" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"></rect><circle cx="90" cy="53" r="14" fill="#2563eb"></circle><text x="90" y="57" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">1</text><text x="112" y="48" fill="#1e3a8a" font-size="11" font-weight="800">Receive Example</text><text x="112" y="64" fill="#475569" font-size="9.5">Feed coordinates (x₁, x₂)</text><rect x="540" y="22" width="194" height="62" rx="14" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2"></rect><circle cx="564" cy="53" r="14" fill="#7c3aed"></circle><text x="564" y="57" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">2</text><text x="586" y="48" fill="#4c1d95" font-size="11" font-weight="800">Make Prediction</text><text x="586" y="64" fill="#475569" font-size="9.5">Forward pass outputs ŷ</text><rect x="590" y="109" width="194" height="62" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"></rect><circle cx="614" cy="140" r="14" fill="#059669"></circle><text x="614" y="144" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">3</text><text x="636" y="135" fill="#065f46" font-size="11" font-weight="800">Compare Answer</text><text x="636" y="151" fill="#475569" font-size="9.5">Check ŷ vs true label y</text><rect x="540" y="196" width="194" height="62" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="2"></rect><circle cx="564" cy="227" r="14" fill="#dc2626"></circle><text x="564" y="231" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">4</text><text x="586" y="222" fill="#991b1b" font-size="11" font-weight="800">Calculate Error</text><text x="586" y="238" fill="#475569" font-size="9.5">Score mistake with Loss</text><rect x="66" y="196" width="194" height="62" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"></rect><circle cx="90" cy="227" r="14" fill="#ea580c"></circle><text x="90" y="231" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">5</text><text x="112" y="222" fill="#9a3412" font-size="11" font-weight="800">Adjust Weights</text><text x="112" y="238" fill="#475569" font-size="9.5">Backprop + Gradient Descent</text><rect x="16" y="109" width="194" height="62" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"></rect><circle cx="40" cy="140" r="14" fill="#0284c7"></circle><text x="40" y="144" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">6</text><text x="62" y="135" fill="#075985" font-size="11" font-weight="800">Try Again!</text><text x="62" y="151" fill="#475569" font-size="9.5">Each pass lowers Loss</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/TrainVsTestInfographic.svelte
function TrainVsTestInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">Data Splitting Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">Training vs. Validation vs. Test Data (The Fair Exam Rule)</h3></div></div> <svg viewBox="0 0 800 220" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Side-by-side infographic comparing Training data as a 70 percent study guide, Validation data as a 15 percent practice quiz, and Test data as a locked 15 percent unseen final exam" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="18" width="246" height="184" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.2"></rect><rect x="30" y="30" width="84" height="22" rx="11" fill="#2563eb"></rect><text x="72" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">~70% TRAIN</text><text x="30" y="74" fill="#1e3a8a" font-size="13" font-weight="800">The Study Guide</text><rect x="86" y="88" width="44" height="40" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><rect x="130" y="88" width="44" height="40" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><line x1="94" y1="100" x2="122" y2="100" stroke="#93c5fd" stroke-width="2.5"></line><line x1="94" y1="110" x2="120" y2="110" stroke="#93c5fd" stroke-width="2.5"></line><line x1="138" y1="100" x2="166" y2="100" stroke="#93c5fd" stroke-width="2.5"></line><line x1="138" y1="110" x2="162" y2="110" stroke="#93c5fd" stroke-width="2.5"></line><text x="139" y="156" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Updates weights &amp; biases</text><text x="139" y="174" text-anchor="middle" fill="#475569" font-size="9.5">Model studies these examples every epoch</text><rect x="277" y="18" width="246" height="184" rx="16" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2.2"></rect><rect x="291" y="30" width="106" height="22" rx="11" fill="#7c3aed"></rect><text x="344" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">~15% VALIDATION</text><text x="291" y="74" fill="#4c1d95" font-size="13" font-weight="800">The Practice Quiz</text><rect x="374" y="86" width="52" height="46" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2"></rect><rect x="388" y="80" width="24" height="10" rx="4" fill="#8b5cf6" stroke="#1e293b" stroke-width="1.8"></rect><path d="M385 104L391 110L401 98" stroke="#10b981" stroke-width="2.5" stroke-linecap="round"></path><line x1="406" y1="106" x2="418" y2="106" stroke="#cbd5e1" stroke-width="2.5"></line><line x1="385" y1="120" x2="416" y2="120" stroke="#cbd5e1" stroke-width="2.5"></line><text x="400" y="156" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700">Checks for overfitting (read-only)</text><text x="400" y="174" text-anchor="middle" fill="#475569" font-size="9.5">Never changes weights during training</text><rect x="538" y="18" width="246" height="184" rx="16" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"></rect><rect x="552" y="30" width="82" height="22" rx="11" fill="#059669"></rect><text x="593" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">~15% TEST</text><text x="552" y="74" fill="#065f46" font-size="13" font-weight="800">The Unseen Final Exam</text><path d="M648 102V94C648 86 674 86 674 94V102" stroke="#1e293b" stroke-width="3"></path><rect x="640" y="100" width="42" height="32" rx="8" fill="#10b981" stroke="#1e293b" stroke-width="2.2"></rect><circle cx="661" cy="114" r="4" fill="#ffffff"></circle><line x1="661" y1="118" x2="661" y2="124" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"></line><text x="661" y="156" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">Locked away until training ends!</text><text x="661" y="174" text-anchor="middle" fill="#475569" font-size="9.5">Proves real generalisation on new data</text></svg></figure>`);
}
// src/lib/components/illustrations/infographics/DecisionBoundaryInfographic.svelte
function DecisionBoundaryInfographic($$renderer) {
	$$renderer.push(`<figure class="rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="mb-3 flex flex-wrap items-center justify-between gap-2"><div><span class="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">Decision Boundary Infographic</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">How Training &amp; Hidden Layers Bend the Decision Boundary</h3></div></div> <svg viewBox="0 0 800 230" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img" aria-label="Three-panel infographic showing an untrained random boundary with errors, a single straight line failing on XOR, and a trained hidden-layer curved boundary separating all four XOR quadrants" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="238" height="198" rx="16" fill="#ffffff" stroke="#fca5a5" stroke-width="2"></rect><text x="135" y="38" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">1. Epoch 0 (Random Guess)</text><rect x="40" y="50" width="190" height="114" rx="10" fill="#eff6ff" stroke="#cbd5e1" stroke-width="1.5"></rect><polygon points="40,50 155,50 105,164 40,164" fill="#ffedd5" opacity="0.7"></polygon><line x1="155" y1="50" x2="105" y2="164" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4"></line><circle cx="72" cy="76" r="6" fill="#2563eb"></circle><circle cx="192" cy="138" r="6" fill="#2563eb"></circle><circle cx="192" cy="76" r="6" fill="#f97316"></circle><circle cx="72" cy="138" r="6" fill="#f97316"></circle><text x="135" y="186" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">Wrong line → High Loss (~50%)</text><text x="135" y="201" text-anchor="middle" fill="#64748b" font-size="9">Random initial weights guess blindly</text><path d="M262 115H276" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"></path><rect x="281" y="16" width="238" height="198" rx="16" fill="#ffffff" stroke="#fdba74" stroke-width="2"></rect><text x="400" y="38" text-anchor="middle" fill="#c2410c" font-size="11.5" font-weight="800">2. No Hidden Layer (Straight Only)</text><rect x="305" y="50" width="190" height="114" rx="10" fill="#eff6ff" stroke="#cbd5e1" stroke-width="1.5"></rect><polygon points="305,50 495,50 495,107 305,107" fill="#ffedd5" opacity="0.7"></polygon><line x1="305" y1="107" x2="495" y2="107" stroke="#ea580c" stroke-width="2.5"></line><circle cx="337" cy="76" r="6" fill="#2563eb"></circle><circle cx="457" cy="138" r="6" fill="#2563eb"></circle><circle cx="457" cy="76" r="6" fill="#f97316"></circle><circle cx="337" cy="138" r="6" fill="#f97316"></circle><text x="400" y="186" text-anchor="middle" fill="#c2410c" font-size="10" font-weight="700">Stuck! 1 straight cut cannot solve XOR</text><text x="400" y="201" text-anchor="middle" fill="#64748b" font-size="9">Opposite corners stay mixed</text><path d="M527 115H541" stroke="#10b981" stroke-width="2.5" stroke-linecap="round"></path><rect x="546" y="16" width="238" height="198" rx="16" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"></rect><text x="665" y="38" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="800">3. Trained Hidden Layer (Curved!)</text><rect x="570" y="50" width="190" height="114" rx="10" fill="#ffedd5" stroke="#10b981" stroke-width="1.8"></rect><polygon points="570,50 645,50 760,164 685,164" fill="#dbeafe"></polygon><line x1="645" y1="50" x2="760" y2="164" stroke="#059669" stroke-width="2.5"></line><line x1="570" y1="50" x2="685" y2="164" stroke="#059669" stroke-width="2.5"></line><circle cx="602" cy="76" r="6" fill="#2563eb"></circle><circle cx="722" cy="138" r="6" fill="#2563eb"></circle><circle cx="722" cy="76" r="6" fill="#f97316"></circle><circle cx="602" cy="138" r="6" fill="#f97316"></circle><text x="665" y="186" text-anchor="middle" fill="#047857" font-size="10" font-weight="800">Solved! Low Loss (>95% Accuracy)</text><text x="665" y="201" text-anchor="middle" fill="#065f46" font-size="9">Hidden neurons combine multiple lines</text></svg></figure>`);
}
// src/lib/components/illustrations/sequences/ForwardPropSequence.svelte
function ForwardPropSequence($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let frame = 0;
		let isPlaying = false;
		let timer = null;
		const frames = [
			{
				title: "Frame 1: Clues Enter the Network",
				caption: "A data point arrives with two numerical clues: x₁ = 1.0 and x₂ = 0.5. Nothing has been calculated yet.",
				badge: "Inputs Ready"
			},
			{
				title: "Frame 2: Input Neurons Light Up",
				caption: "The blue Input Layer holds x₁ and x₂ and sends them forward along the weighted connection pipes.",
				badge: "Input Layer Active"
			},
			{
				title: "Frame 3: Hidden Neurons Combine Signals",
				caption: "Each purple hidden neuron multiplies every clue by its weight, adds its bias (+b), and applies ReLU or Sigmoid.",
				badge: "Hidden Layer Computing"
			},
			{
				title: "Frame 4: Output Neuron Produces a Probability",
				caption: "The green output neuron combines the hidden signals and squashes the final score into a probability between 0% and 100%.",
				badge: "Output Layer Deciding"
			},
			{
				title: "Frame 5: Prediction Revealed!",
				caption: "The network predicts ŷ = 0.78 (78% confidence → Class 1). Try stepping through real live numbers in Tab 2!",
				badge: "Prediction Complete"
			}
		];
		const current = derived(() => frames[frame] ?? frames[0]);
		function togglePlay() {
			if (isPlaying) stopPlay();
			else {
				isPlaying = true;
				timer = setInterval(() => {
					frame = (frame + 1) % frames.length;
				}, 2200);
			}
		}
		function stopPlay() {
			isPlaying = false;
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		}
		onDestroy(stopPlay);
		$$renderer.push(`<div class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div><span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">Interactive Visual Sequence • Conceptual Walkthrough</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">${escape_html(current().title)}</h3></div> <div class="flex items-center gap-1.5">`);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: () => {
				stopPlay();
				frame = (frame - 1 + frames.length) % frames.length;
			},
			ariaLabel: "Previous frame",
			children: ($$renderer) => {
				Chevron_left($$renderer, { class: "h-4 w-4" });
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "primary",
			size: "sm",
			onclick: togglePlay,
			children: ($$renderer) => {
				if (isPlaying) {
					$$renderer.push("<!--[0-->");
					Pause($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Pause</span>`);
				} else {
					$$renderer.push("<!--[-1-->");
					Play($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Play Story</span>`);
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: () => {
				stopPlay();
				frame = (frame + 1) % frames.length;
			},
			ariaLabel: "Next frame",
			children: ($$renderer) => {
				Chevron_right($$renderer, { class: "h-4 w-4" });
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div></div> <div class="mt-4"><svg viewBox="0 0 760 190" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img"${attr("aria-label", current().title)} fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="66" width="102" height="58" rx="12"${attr("fill", frame === 0 ? "#dbeafe" : "#ffffff")}${attr("stroke", frame === 0 ? "#2563eb" : "#cbd5e1")}${attr("stroke-width", frame === 0 ? "3" : "2")}></rect><text x="69" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">x₁ = 1.0</text><text x="69" y="108" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">x₂ = 0.5</text><g${attr("stroke", frame >= 2 ? "#3b82f6" : "#cbd5e1")}${attr("stroke-width", frame === 2 ? "3.5" : "2")}><line x1="214" y1="62" x2="366" y2="48"${attr_class(clsx(frame === 2 ? "animate-signal-flow" : ""))}></line><line x1="214" y1="62" x2="366" y2="96"${attr_class(clsx(frame === 2 ? "animate-signal-flow" : ""))}></line><line x1="214" y1="62" x2="366" y2="144"></line><line x1="214" y1="128" x2="366" y2="48"></line><line x1="214" y1="128" x2="366" y2="96"${attr_class(clsx(frame === 2 ? "animate-signal-flow" : ""))}></line><line x1="214" y1="128" x2="366" y2="144"${attr_class(clsx(frame === 2 ? "animate-signal-flow" : ""))}></line></g><g${attr("stroke", frame >= 3 ? "#7c3aed" : "#cbd5e1")}${attr("stroke-width", frame === 3 ? "3.5" : "2")}><line x1="414" y1="48" x2="546" y2="95"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line><line x1="414" y1="96" x2="546" y2="95"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line><line x1="414" y1="144" x2="546" y2="95"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line></g><circle cx="190" cy="62" r="24"${attr("fill", frame >= 1 ? "#3b82f6" : "#ffffff")} stroke="#1e293b" stroke-width="2.5"></circle><text x="190" y="66" text-anchor="middle"${attr("fill", frame >= 1 ? "#ffffff" : "#1e3a8a")} font-size="11" font-weight="800">x₁</text><circle cx="190" cy="128" r="24"${attr("fill", frame >= 1 ? "#3b82f6" : "#ffffff")} stroke="#1e293b" stroke-width="2.5"></circle><text x="190" y="132" text-anchor="middle"${attr("fill", frame >= 1 ? "#ffffff" : "#1e3a8a")} font-size="11" font-weight="800">x₂</text><!--[-->`);
		const each_array = ensure_array_like([
			48,
			96,
			144
		]);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let cy = each_array[idx];
			$$renderer.push(`<circle cx="390"${attr("cy", cy)} r="21"${attr("fill", frame >= 2 ? "#7c3aed" : "#ffffff")} stroke="#1e293b" stroke-width="2.5"></circle><text x="390"${attr("y", cy + 4)} text-anchor="middle"${attr("fill", frame >= 2 ? "#ffffff" : "#4c1d95")} font-size="10.5" font-weight="800">h${escape_html(idx + 1)}</text>`);
		}
		$$renderer.push(`<!--]--><circle cx="574" cy="95" r="28"${attr("fill", frame >= 3 ? "#10b981" : "#ffffff")} stroke="#1e293b" stroke-width="2.8"></circle><text x="574" y="99" text-anchor="middle"${attr("fill", frame >= 3 ? "#ffffff" : "#065f46")} font-size="13" font-weight="900">ŷ</text><rect x="632" y="64" width="110" height="62" rx="14"${attr("fill", frame === 4 ? "#ecfdf5" : "#f8fafc")}${attr("stroke", frame === 4 ? "#10b981" : "#cbd5e1")}${attr("stroke-width", frame === 4 ? "2.8" : "1.5")}></rect><text x="687" y="91" text-anchor="middle"${attr("fill", frame === 4 ? "#047857" : "#94a3b8")} font-size="13" font-weight="900">${escape_html(frame === 4 ? "78% Yes!" : "Waiting...")}</text><text x="687" y="110" text-anchor="middle"${attr("fill", frame === 4 ? "#065f46" : "#94a3b8")} font-size="9.5" font-weight="700">${escape_html(frame === 4 ? "Class 1" : "Step forward")}</text></svg></div> <div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p class="text-xs leading-relaxed text-slate-700 sm:text-sm">${escape_html(current().caption)}</p> <div class="flex shrink-0 items-center gap-1.5"><!--[-->`);
		const each_array_1 = ensure_array_like(frames);
		for (let idx = 0, $$length = each_array_1.length; idx < $$length; idx++) {
			each_array_1[idx];
			$$renderer.push(`<button type="button"${attr("aria-label", `Forward propagation frame ${idx + 1}`)}${attr_class(`h-2 rounded-full transition-all ${idx === frame ? "w-7 bg-blue-600" : "w-2 bg-slate-200 hover:bg-slate-300"}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
// src/lib/components/illustrations/sequences/BackpropSequence.svelte
function BackpropSequence($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let frame = 0;
		let isPlaying = false;
		let timer = null;
		const frames = [
			{
				title: "Frame 1: The Model Makes an Initial Guess",
				caption: "With random starting weights, the network predicts ŷ = 0.28 for an example whose real label is y = 1."
			},
			{
				title: "Frame 2: Compare Guess Against the True Answer",
				caption: "The prediction (0.28) is far from the true answer (1.00). The model needs to know how big this mistake is."
			},
			{
				title: "Frame 3: Calculate Error (Loss = 1.27)",
				caption: "The Binary Cross-Entropy loss function scores the mistake: a big miss produces a high loss."
			},
			{
				title: "Frame 4: Backpropagation Nudges Weights Backward",
				caption: "Error signals flow backward from output to hidden layers, telling each weight which way to move (w ← w - η · gradient)."
			},
			{
				title: "Frame 5: Next Pass Predicts Much Closer (ŷ = 0.74!)",
				caption: "After updating weights, the next forward pass produces a much better prediction and lower loss. Try live training in Tab 2!"
			}
		];
		const current = derived(() => frames[frame] ?? frames[0]);
		function togglePlay() {
			if (isPlaying) stopPlay();
			else {
				isPlaying = true;
				timer = setInterval(() => {
					frame = (frame + 1) % frames.length;
				}, 2400);
			}
		}
		function stopPlay() {
			isPlaying = false;
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		}
		onDestroy(stopPlay);
		$$renderer.push(`<div class="rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div><span class="text-[11px] font-bold tracking-wider text-orange-600 uppercase">Interactive Visual Sequence • How Backpropagation Learns</span> <h3 class="text-sm font-bold text-slate-900 sm:text-base">${escape_html(current().title)}</h3></div> <div class="flex items-center gap-1.5">`);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: () => {
				stopPlay();
				frame = (frame - 1 + frames.length) % frames.length;
			},
			ariaLabel: "Previous backpropagation frame",
			children: ($$renderer) => {
				Chevron_left($$renderer, { class: "h-4 w-4" });
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "primary",
			size: "sm",
			onclick: togglePlay,
			children: ($$renderer) => {
				if (isPlaying) {
					$$renderer.push("<!--[0-->");
					Pause($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Pause</span>`);
				} else {
					$$renderer.push("<!--[-1-->");
					Play($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Play Story</span>`);
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "outline",
			size: "sm",
			onclick: () => {
				stopPlay();
				frame = (frame + 1) % frames.length;
			},
			ariaLabel: "Next backpropagation frame",
			children: ($$renderer) => {
				Chevron_right($$renderer, { class: "h-4 w-4" });
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div></div> <div class="mt-4"><svg viewBox="0 0 760 190" class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70" role="img"${attr("aria-label", current().title)} fill="none" xmlns="http://www.w3.org/2000/svg"><g${attr("stroke", frame === 3 ? "#ea580c" : frame === 4 ? "#10b981" : "#94a3b8")}${attr("stroke-width", frame === 3 ? "3.5" : "2.2")}><line x1="120" y1="62" x2="290" y2="62"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line><line x1="120" y1="128" x2="290" y2="128"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line><line x1="120" y1="62" x2="290" y2="128"></line><line x1="120" y1="128" x2="290" y2="62"></line><line x1="330" y1="62" x2="470" y2="95"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line><line x1="330" y1="128" x2="470" y2="95"${attr_class(clsx(frame === 3 ? "animate-signal-flow" : ""))}></line></g>`);
		if (frame === 3) $$renderer.push(`<!--[0--><path d="M450 28H150" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"></path><path d="M162 20L148 28L162 36" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"></path><rect x="242" y="14" width="144" height="24" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"></rect><text x="314" y="30" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="800">← Updating Weights!</text>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--><circle cx="96" cy="62" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"></circle><text x="96" y="66" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">x₁</text><circle cx="96" cy="128" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"></circle><text x="96" y="132" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">x₂</text><circle cx="310" cy="62" r="22"${attr("fill", frame === 3 ? "#fff7ed" : "#f5f3ff")}${attr("stroke", frame === 3 ? "#ea580c" : "#7c3aed")} stroke-width="2.8"></circle><text x="310" y="66" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="800">h₁</text><circle cx="310" cy="128" r="22"${attr("fill", frame === 3 ? "#fff7ed" : "#f5f3ff")}${attr("stroke", frame === 3 ? "#ea580c" : "#7c3aed")} stroke-width="2.8"></circle><text x="310" y="132" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="800">h₂</text><circle cx="496" cy="95" r="28"${attr("fill", frame === 4 ? "#10b981" : "#ffffff")}${attr("stroke", frame === 4 ? "#047857" : "#1e293b")} stroke-width="2.8"></circle><text x="496" y="99" text-anchor="middle"${attr("fill", frame === 4 ? "#ffffff" : "#0f172a")} font-size="12" font-weight="900">${escape_html(frame === 4 ? "0.74" : "0.28")}</text><rect x="558" y="46" width="180" height="98" rx="14"${attr("fill", frame === 2 ? "#fef2f2" : frame === 4 ? "#ecfdf5" : "#ffffff")}${attr("stroke", frame === 2 ? "#dc2626" : frame === 4 ? "#10b981" : "#cbd5e1")} stroke-width="2.2"></rect><text x="648" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="800">${escape_html(frame === 4 ? "Improved Prediction!" : "Target Label: y = 1.00")}</text><text x="648" y="98" text-anchor="middle"${attr("fill", frame === 2 ? "#dc2626" : frame === 4 ? "#047857" : "#ea580c")} font-size="14" font-weight="900">${escape_html(frame === 0 ? "Guess: 0.28" : frame === 1 ? "Gap: -0.72" : frame === 2 ? "Loss = 1.27" : frame === 3 ? "Sending Gradients" : "Loss = 0.30 ↓")}</text><text x="648" y="122" text-anchor="middle" fill="#64748b" font-size="9.5" font-weight="600">${escape_html(frame === 4 ? "Much closer to 1.00!" : "Lower loss = better fit")}</text></svg></div> <div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p class="text-xs leading-relaxed text-slate-700 sm:text-sm">${escape_html(current().caption)}</p> <div class="flex shrink-0 items-center gap-1.5"><!--[-->`);
		const each_array = ensure_array_like(frames);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			each_array[idx];
			$$renderer.push(`<button type="button"${attr("aria-label", `Backpropagation frame ${idx + 1}`)}${attr_class(`h-2 rounded-full transition-all ${idx === frame ? "w-7 bg-orange-600" : "w-2 bg-slate-200 hover:bg-slate-300"}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
// src/lib/features/learning/GuidedModuleShell.svelte
function GuidedModuleShell($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { module, simulation, onLaunchBuilder } = $$props;
		let activeTab = "learn";
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const isCompleted = derived(() => completedIds().includes(module.id));
		const prevModule = derived(() => getPreviousGuidedModule(module.id));
		const nextModule = derived(() => getNextGuidedModule(module.id));
		const storyScenes = {
			"module-0-intro-ai": {
				mood: "welcoming",
				accent: "blue",
				dialogue: "I have a pile of mystery dots! Instead of writing 50 strict rules, let’s see how showing me labelled examples helps me spot the pattern myself."
			},
			"module-1-neurons": {
				mood: "explaining",
				accent: "purple",
				dialogue: "Ever wonder what happens inside a single neuron? Follow the colourful signals below, then step through the real math with sliders in Tab 2!"
			},
			"module-2-data": {
				mood: "curious",
				accent: "blue",
				dialogue: "Some patterns can be divided with one straight ruler, while others twist into XOR corners, rings, and spirals! And remember: we always lock away a Test Set."
			},
			"module-3-training": {
				mood: "thinking",
				accent: "orange",
				dialogue: "At Epoch 0 my weights are random, so I make lots of mistakes. Watch the 6-step learning loop below to see how error flows backward to fix my weights!"
			},
			"module-4-layers": {
				mood: "explaining",
				accent: "purple",
				dialogue: "A single straight line gets stuck on XOR! Let’s see how stacking hidden layers bends the decision boundary right around opposite diagonal corners."
			},
			"module-5-pipelines": {
				mood: "celebrating",
				accent: "green",
				dialogue: "You now know data, neurons, training, and hidden layers! Let’s review how they snap together, then launch the Visual AI Builder to run your own experiment."
			}
		};
		const currentStory = derived(() => storyScenes[module.id] ?? storyScenes["module-0-intro-ai"]);
		function selectTab(tab) {
			activeTab = tab;
			if (typeof window !== "undefined") window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
		function handleContinueToBuilder() {
			progressStore.completeModule(module.id);
			if (onLaunchBuilder) {
				onLaunchBuilder();
				return;
			}
			navigationStore.launchBuilderWithPrompt("Starter Experiment: Click \"Run Pipeline\" to train the pre-loaded XOR network, inspect the Decision Boundary and Learning Curves, then change Hidden Layer neurons from 4 to 1 and re-run to compare!");
		}
		$$renderer.push(`<div class="space-y-6"><div class="space-y-4"><div class="space-y-2"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2.5 text-xs"><span class="font-semibold tracking-wide text-blue-600 uppercase">Track 1 • Module ${escape_html(module.number)} of ${escape_html(GUIDED_MODULES.length)}</span> <span class="text-slate-300">•</span> <span class="inline-flex items-center gap-1 text-slate-500">`);
		Clock($$renderer, { class: "h-3.5 w-3.5 text-slate-400" });
		$$renderer.push(`<!----> ~${escape_html(module.estimatedMinutes)} mins</span> `);
		if (isCompleted()) {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: "success",
				children: ($$renderer) => {
					Circle_check($$renderer, { class: "h-3 w-3" });
					$$renderer.push(`<!----> Completed`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="flex items-center gap-1.5" aria-label="Module selector"><!--[-->`);
		const each_array = ensure_array_like(GUIDED_MODULES);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let stepMod = each_array[$$index];
			const stepDone = completedIds().includes(stepMod.id);
			const stepActive = stepMod.id === module.id;
			$$renderer.push(`<button type="button"${attr("aria-label", `Go to Module ${stepMod.number}: ${stepMod.shortTitle}`)}${attr("aria-current", stepActive ? "step" : void 0)}${attr_class(`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-all ${stepActive ? "bg-slate-900 text-white" : stepDone ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-slate-200/70 text-slate-600 hover:bg-slate-200"}`)}>${escape_html(stepMod.number)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Module ${escape_html(module.number)}: ${escape_html(module.title)}</h1> <p class="max-w-3xl text-sm leading-relaxed text-slate-600">${escape_html(module.summary)}</p></div> <div role="tablist" aria-label="Module sections" class="flex items-center gap-6 border-b border-slate-200"><button type="button" role="tab"${attr("id", `tab-learn-${module.id}`)}${attr("aria-selected", activeTab === "learn")}${attr("aria-controls", `panel-learn-${module.id}`)}${attr("tabindex", activeTab === "learn" ? 0 : -1)}${attr_class(`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${activeTab === "learn" ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"}`)}>1. Learn</button> <button type="button" role="tab"${attr("id", `tab-practice-${module.id}`)}${attr("aria-selected", activeTab === "practice")}${attr("aria-controls", `panel-practice-${module.id}`)}${attr("tabindex", activeTab === "practice" ? 0 : -1)}${attr_class(`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${activeTab === "practice" ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"}`)}>2. Try It</button> <button type="button" role="tab"${attr("id", `tab-check-${module.id}`)}${attr("aria-selected", activeTab === "check")}${attr("aria-controls", `panel-check-${module.id}`)}${attr("tabindex", activeTab === "check" ? 0 : -1)}${attr_class(`-mb-px inline-flex items-center gap-1.5 border-b-2 pb-3 text-sm font-semibold transition-colors ${activeTab === "check" ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"}`)}><span>3. Quick Check</span> `);
		if (isCompleted()) {
			$$renderer.push("<!--[0-->");
			Circle_check($$renderer, { class: "h-3.5 w-3.5 text-emerald-600" });
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></button></div></div> <div role="tabpanel"${attr("id", `panel-learn-${module.id}`)}${attr("aria-labelledby", `tab-learn-${module.id}`)}${attr("hidden", activeTab !== "learn")} class="space-y-5">`);
		AnimatedCharacterStage($$renderer, {
			domainId: "ai-ml",
			animationState: isCompleted() ? "celebrating" : "explaining",
			sceneBadge: `AI & ML • Lesson ${module.number} Voice Guide`,
			headline: module.whatYouWillLearn.headline,
			script: currentStory().dialogue
		});
		$$renderer.push(`<!----> `);
		MascotSpeechScene($$renderer, {
			mood: currentStory().mood,
			accent: currentStory().accent,
			speakerTag: `Lesson ${module.number} • Pip’s Story`,
			headline: module.whatYouWillLearn.headline,
			dialogue: currentStory().dialogue
		});
		$$renderer.push(`<!----> `);
		if (module.id === "module-0-intro-ai") {
			$$renderer.push("<!--[0-->");
			IntroAiInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			MachineLearningInfographic($$renderer, {});
			$$renderer.push(`<!---->`);
		} else if (module.id === "module-1-neurons") {
			$$renderer.push("<!--[1-->");
			NeuralNetworkInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			ForwardPropSequence($$renderer, {});
			$$renderer.push(`<!---->`);
		} else if (module.id === "module-2-data") {
			$$renderer.push("<!--[2-->");
			DatasetsInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			TrainVsTestInfographic($$renderer, {});
			$$renderer.push(`<!---->`);
		} else if (module.id === "module-3-training") {
			$$renderer.push("<!--[3-->");
			ModelTrainingInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			BackpropSequence($$renderer, {});
			$$renderer.push(`<!---->`);
		} else if (module.id === "module-4-layers") {
			$$renderer.push("<!--[4-->");
			DecisionBoundaryInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			NeuralNetworkInfographic($$renderer, {});
			$$renderer.push(`<!---->`);
		} else if (module.id === "module-5-pipelines") {
			$$renderer.push("<!--[5-->");
			TrainVsTestInfographic($$renderer, {});
			$$renderer.push(`<!----> `);
			DecisionBoundaryInfographic($$renderer, {});
			$$renderer.push(`<!---->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <section aria-labelledby="what-you-learn-heading" class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><div class="space-y-1"><h2 id="what-you-learn-heading" class="text-xs font-semibold tracking-wide text-slate-500 uppercase">What You'll Learn &amp; Why It Matters</h2> <p class="text-base font-semibold text-slate-900">${escape_html(module.whatYouWillLearn.headline)}</p></div> <div class="grid grid-cols-1 gap-5 text-sm leading-relaxed text-slate-600 md:grid-cols-2"><div><span class="text-xs font-semibold tracking-wide text-indigo-600 uppercase">Everyday Analogy</span> <p class="mt-1">${escape_html(module.whatYouWillLearn.analogy)}</p></div> <div><span class="text-xs font-semibold tracking-wide text-slate-500 uppercase">Why It Matters</span> <p class="mt-1">${escape_html(module.whatYouWillLearn.whyItMatters)}</p></div></div> `);
		if (module.technicalDeepDive) $$renderer.push(`<!--[0--><details class="rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 text-xs"><summary class="cursor-pointer font-semibold text-purple-800">Want to go deeper? (Optional Technical Explanation)</summary> <p class="mt-2 leading-relaxed text-slate-700">${escape_html(module.technicalDeepDive)}</p></details>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <dl class="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
		const each_array_1 = ensure_array_like(module.whatYouWillLearn.keyTerms);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			$$renderer.push(`<div><dt class="text-xs font-semibold text-slate-900">${escape_html(item.term)}</dt> <dd class="mt-0.5 text-xs leading-relaxed text-slate-600">${escape_html(item.plainMeaning)}</dd></div>`);
		}
		$$renderer.push(`<!--]--></dl></section></div> <div role="tabpanel"${attr("id", `panel-practice-${module.id}`)}${attr("aria-labelledby", `tab-practice-${module.id}`)}${attr("hidden", activeTab !== "practice")} class="space-y-6"><section aria-labelledby="try-this-heading" class="rounded-r-2xl border border-l-4 border-slate-200 border-l-blue-600 bg-blue-50/40 px-5 py-4"><h2 id="try-this-heading" class="text-sm font-semibold text-slate-900">Before You Run - Try This</h2> <p class="mt-1 text-xs text-slate-600">${escape_html(module.beforeYouRun.intro)}</p> <ol class="mt-2.5 space-y-1.5 text-xs text-slate-800"><!--[-->`);
		const each_array_2 = ensure_array_like(module.beforeYouRun.steps);
		for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
			let step = each_array_2[idx];
			$$renderer.push(`<li class="flex items-start gap-2"><span class="font-semibold text-blue-700">${escape_html(idx + 1)}.</span> <span class="leading-relaxed">${escape_html(step)}</span></li>`);
		}
		$$renderer.push(`<!--]--></ol></section> `);
		if (simulation) {
			$$renderer.push(`<!--[0--><div class="space-y-6">`);
			simulation($$renderer);
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div role="tabpanel"${attr("id", `panel-check-${module.id}`)}${attr("aria-labelledby", `tab-check-${module.id}`)}${attr("hidden", activeTab !== "check")}>`);
		ModuleQuickCheck($$renderer, {
			moduleId: module.id,
			questions: module.quickCheck
		});
		$$renderer.push(`<!----></div> <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5"><div>`);
		if (activeTab === "learn") {
			$$renderer.push("<!--[0-->");
			if (prevModule()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "ghost",
					size: "sm",
					onclick: () => navigationStore.navigateToModule(prevModule().id),
					children: ($$renderer) => {
						Arrow_left($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Module ${escape_html(prevModule().number)}: ${escape_html(prevModule().shortTitle)}</span>`);
					},
					$$slots: { default: true }
				});
			} else {
				$$renderer.push("<!--[-1-->");
				Button($$renderer, {
					variant: "ghost",
					size: "sm",
					onclick: () => navigationStore.navigate("dashboard"),
					children: ($$renderer) => {
						Arrow_left($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Dashboard</span>`);
					},
					$$slots: { default: true }
				});
			}
			$$renderer.push(`<!--]-->`);
		} else if (activeTab === "practice") {
			$$renderer.push("<!--[1-->");
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => selectTab("learn"),
				children: ($$renderer) => {
					Arrow_left($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Back to Learn</span>`);
				},
				$$slots: { default: true }
			});
		} else {
			$$renderer.push("<!--[-1-->");
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => selectTab("practice"),
				children: ($$renderer) => {
					Arrow_left($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Back to Try It</span>`);
				},
				$$slots: { default: true }
			});
		}
		$$renderer.push(`<!--]--></div> <div class="flex flex-wrap items-center gap-2.5">`);
		if (activeTab === "learn") {
			$$renderer.push("<!--[0-->");
			Button($$renderer, {
				variant: "primary",
				size: "md",
				onclick: () => selectTab("practice"),
				children: ($$renderer) => {
					$$renderer.push(`<span>Continue to Try It</span> `);
					Arrow_right($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		} else if (activeTab === "practice") {
			$$renderer.push("<!--[1-->");
			Button($$renderer, {
				variant: "primary",
				size: "md",
				onclick: () => selectTab("check"),
				children: ($$renderer) => {
					$$renderer.push(`<span>Continue to Quick Check</span> `);
					Arrow_right($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		} else {
			$$renderer.push("<!--[-1-->");
			if (!isCompleted()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "md",
					onclick: () => progressStore.completeModule(module.id),
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
						$$renderer.push(`<!----> <span>Mark Completed</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (nextModule()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "primary",
					size: "md",
					onclick: () => navigationStore.navigateToModule(nextModule().id),
					children: ($$renderer) => {
						$$renderer.push(`<span>Next Module: ${escape_html(nextModule().shortTitle)}</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			} else {
				$$renderer.push("<!--[-1-->");
				Button($$renderer, {
					variant: "primary",
					size: "md",
					onclick: handleContinueToBuilder,
					children: ($$renderer) => {
						Blocks($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Continue to Visual Builder</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
// src/lib/features/learning/modules/Module0IntroAI.svelte
function Module0IntroAI($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-0-intro-ai");
		const mysteryPoints = [
			{
				id: "m1",
				label: "Mystery Dot 1 (-1.8, -1.6)",
				x: 78,
				y: 162,
				trueClass: "A",
				explanation: "Dot 1 sits firmly in the bottom-left Blue cluster (negative x₁ and x₂), so a classifier predicts Group A (Blue)."
			},
			{
				id: "m2",
				label: "Mystery Dot 2 (+2.1, +1.9)",
				x: 242,
				y: 44,
				trueClass: "B",
				explanation: "Dot 2 sits in the top-right Orange cluster (positive x₁ and x₂), so a classifier predicts Group B (Orange)."
			},
			{
				id: "m3",
				label: "Mystery Dot 3 (-1.4, -0.9)",
				x: 100,
				y: 138,
				trueClass: "A",
				explanation: "Even though Dot 3 is closer to the middle, it is still on the Blue side of the boundary, showing how models generalise to new locations!"
			}
		];
		let guesses = {};
		const answeredCount = derived(() => Object.keys(guesses).length);
		function resetChallenge() {
			guesses = {};
		}
		{
			function simulation($$renderer) {
				$$renderer.push(`<div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div><span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">Visual Comparison</span> <h3 class="mt-0.5 text-base font-bold text-slate-900">Traditional Programming vs. Machine Learning</h3></div> <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">Conceptual Diagram</span></div> <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2"><div class="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"><p class="text-xs font-bold tracking-wide text-slate-500 uppercase">1. Traditional Programming</p> <p class="mt-1 text-xs text-slate-600">A human writes exact step-by-step rules (e.g., <em>"if weight > 150g and round → apple"</em>).</p> <div class="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold"><span class="rounded-lg bg-blue-100 px-2.5 py-1.5 text-blue-800">Data</span> <span class="text-slate-400">+</span> <span class="rounded-lg bg-slate-200 px-2.5 py-1.5 text-slate-800">Human Rules</span> `);
				Arrow_right($$renderer, { class: "h-3.5 w-3.5 text-slate-400" });
				$$renderer.push(`<!----> <span class="rounded-lg bg-emerald-100 px-2.5 py-1.5 text-emerald-800">Answers</span></div></div> <div class="rounded-2xl border border-purple-200 bg-purple-50/50 p-4"><p class="text-xs font-bold tracking-wide text-purple-700 uppercase">2. Supervised Machine Learning</p> <p class="mt-1 text-xs text-slate-700">We show labelled examples (data + answers), and the computer adjusts internal weights to
            discover the pattern!</p> <div class="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold"><span class="rounded-lg bg-blue-100 px-2.5 py-1.5 text-blue-800">Examples</span> <span class="text-slate-400">+</span> <span class="rounded-lg bg-orange-100 px-2.5 py-1.5 text-orange-800">Labels</span> `);
				Arrow_right($$renderer, { class: "h-3.5 w-3.5 text-purple-500" });
				$$renderer.push(`<!----> <span class="rounded-lg bg-purple-600 px-2.5 py-1.5 text-white">Learned Model</span></div></div></div> <p class="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs text-blue-900"><strong>Note on what AI Playground runs:</strong> Everyday examples like sorting fruits or
        recognising cats and dogs help explain the concept. In our interactive labs, you will train
        real neural networks on <strong>2D numerical datasets</strong> so you can actually see every weight,
        gradient, and boundary!</p></div> <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
				Sparkles($$renderer, { class: "h-4 w-4 text-orange-600" });
				$$renderer.push(`<!----> <div><h3 class="text-base font-bold text-slate-900">Mini-Challenge: Can You Spot the Pattern?</h3> <p class="text-xs text-slate-500">Predict which group each mystery dot belongs to based on the labelled examples.</p></div></div> `);
				if (answeredCount() > 0) {
					$$renderer.push("<!--[0-->");
					Button($$renderer, {
						variant: "ghost",
						size: "sm",
						onclick: resetChallenge,
						children: ($$renderer) => {
							Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
							$$renderer.push(`<!----> <span>Try Again</span>`);
						},
						$$slots: { default: true }
					});
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div> <div class="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12"><div class="lg:col-span-6"><svg viewBox="0 0 320 220" class="w-full rounded-xl border border-slate-200 bg-slate-50" role="img" aria-label="Scatter plot showing Group A blue dots in bottom-left, Group B orange dots in top-right, and three mystery dots"><line x1="40" y1="20" x2="280" y2="200" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 5"></line><text x="200" y="168" font-size="10" fill="#64748b" font-weight="600">Decision Boundary</text><g fill="#2563eb" opacity="0.85"><circle cx="62" cy="145" r="5"></circle><circle cx="88" cy="180" r="5"></circle><circle cx="115" cy="166" r="5"></circle><circle cx="54" cy="176" r="5"></circle><circle cx="128" cy="188" r="5"></circle><circle cx="72" cy="128" r="5"></circle></g><g fill="#ea580c" opacity="0.85"><circle cx="212" cy="54" r="5"></circle><circle cx="258" cy="68" r="5"></circle><circle cx="232" cy="30" r="5"></circle><circle cx="272" cy="48" r="5"></circle><circle cx="196" cy="36" r="5"></circle><circle cx="244" cy="84" r="5"></circle></g><!--[-->`);
				const each_array = ensure_array_like(mysteryPoints);
				for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
					let pt = each_array[idx];
					const guess = guesses[pt.id];
					const isCorrect = guess === pt.trueClass;
					$$renderer.push(`<g><circle${attr("cx", pt.x)}${attr("cy", pt.y)} r="11"${attr("fill", guess ? isCorrect ? "#dcfce7" : "#fee2e2" : "#ffffff")}${attr("stroke", guess ? isCorrect ? "#059669" : "#dc2626" : "#7c3aed")} stroke-width="2.2"></circle><text${attr("x", pt.x)}${attr("y", pt.y + 4)} text-anchor="middle" font-size="10" font-weight="800"${attr("fill", guess ? isCorrect ? "#047857" : "#b91c1c" : "#6d28d9")}>${escape_html(idx + 1)}</text></g>`);
				}
				$$renderer.push(`<!--]--></svg></div> <div class="space-y-3 lg:col-span-6"><!--[-->`);
				const each_array_1 = ensure_array_like(mysteryPoints);
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let pt = each_array_1[$$index_1];
					const guess = guesses[pt.id];
					const isCorrect = guess === pt.trueClass;
					$$renderer.push(`<div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"><div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-bold text-slate-900">${escape_html(pt.label)}</span> <div class="flex items-center gap-1.5"><button type="button"${attr_class(`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${guess === "A" ? "border-blue-600 bg-blue-600 text-white" : "border-blue-200 bg-white text-blue-700 hover:bg-blue-50"}`)}>Group A (Blue)</button> <button type="button"${attr_class(`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${guess === "B" ? "border-orange-600 bg-orange-600 text-white" : "border-orange-200 bg-white text-orange-700 hover:bg-orange-50"}`)}>Group B (Orange)</button></div></div> `);
					if (guess) {
						$$renderer.push(`<!--[0--><div${attr_class(`mt-2.5 flex items-start gap-2 rounded-lg p-2.5 text-xs ${isCorrect ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`)}>`);
						if (isCorrect) {
							$$renderer.push("<!--[0-->");
							Circle_check($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600" });
						} else {
							$$renderer.push("<!--[-1-->");
							Circle_question_mark($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-amber-600" });
						}
						$$renderer.push(`<!--]--> <p><strong>${escape_html(isCorrect ? "Nice observation!" : "Good try, look closer:")}</strong> ${escape_html(pt.explanation)}</p></div>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				}
				$$renderer.push(`<!--]--></div></div></div>`);
			}
			GuidedModuleShell($$renderer, {
				module,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/modules/Module1Neurons.svelte
function Module1Neurons($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-1-neurons");
		const inputs = derived(() => networkExplorerStore.inputs);
		onDestroy(() => {
			networkExplorerStore.stopPlayback();
		});
		{
			function simulation($$renderer) {
				$$renderer.push(`<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3"><div class="flex items-center gap-2">`);
				Sliders_horizontal($$renderer, { class: "h-4 w-4 text-blue-600" });
				$$renderer.push(`<!----> <h3 class="text-sm font-semibold text-slate-900">Adjust the Two Input Clues (x₁, x₂)</h3></div> `);
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => networkExplorerStore.loadPreset("single-neuron"),
					children: ($$renderer) => {
						Rotate_ccw($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Reset Single Neuron</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div> <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"><!--[-->`);
				const each_array = ensure_array_like(inputs());
				for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
					let inputVal = each_array[idx];
					$$renderer.push(`<div class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"><div class="flex items-center justify-between text-xs"><label${attr("for", `m1-input-${idx}`)} class="font-semibold text-slate-800">Input x${escape_html(idx + 1)} <span class="font-normal text-slate-500">(${escape_html(idx === 0 ? "e.g., Sunny Weather" : "e.g., Spare Time")})</span></label> <span class="font-mono font-semibold text-blue-700">${escape_html(inputVal.toFixed(2))}</span></div> <input${attr("id", `m1-input-${idx}`)} type="range" min="-2.0" max="2.0" step="0.05"${attr("value", inputVal)} class="mt-2 h-2 w-full cursor-pointer accent-blue-600"/></div>`);
				}
				$$renderer.push(`<!--]--></div></div> `);
				PropagationPlayer($$renderer, {});
				$$renderer.push(`<!----> `);
				NetworkSvgGraph($$renderer, {});
				$$renderer.push(`<!----> `);
				NeuronInspectorPanel($$renderer, {});
				$$renderer.push(`<!---->`);
			}
			GuidedModuleShell($$renderer, {
				module,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/modules/Module2DataPatterns.svelte
function Module2DataPatterns($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-2-data");
		{
			function simulation($$renderer) {
				DatasetSelector($$renderer, {});
				$$renderer.push(`<!----> `);
				DatasetControls($$renderer, {});
				$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7">`);
				DatasetScatterPlot($$renderer, {});
				$$renderer.push(`<!----></div> <div class="lg:col-span-5">`);
				DatasetInspector($$renderer, {});
				$$renderer.push(`<!----></div></div> `);
				DatasetSplitPanel($$renderer, {});
				$$renderer.push(`<!---->`);
			}
			GuidedModuleShell($$renderer, {
				module,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/modules/Module3TrainingLoop.svelte
function Module3TrainingLoop($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-3-training");
		let showParamModal = false;
		onDestroy(() => {
			trainingLabStore.pauseTraining();
		});
		{
			function simulation($$renderer) {
				TrainingHyperparametersConfig($$renderer, {});
				$$renderer.push(`<!----> `);
				TrainingControlsPanel($$renderer, { oninspectparams: () => showParamModal = true });
				$$renderer.push(`<!----> `);
				TrainingMetricsCharts($$renderer, {});
				$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7">`);
				DecisionBoundaryCanvas($$renderer, {});
				$$renderer.push(`<!----></div> <div class="lg:col-span-5">`);
				PredictionInspectionCard($$renderer, {});
				$$renderer.push(`<!----></div></div> `);
				TrainingParameterDiffModal($$renderer, {
					open: showParamModal,
					onclose: () => showParamModal = false
				});
				$$renderer.push(`<!---->`);
			}
			GuidedModuleShell($$renderer, {
				module,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/modules/Module4MultiLayer.svelte
function Module4MultiLayer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-4-layers");
		const selectedTrainingPreset = derived(() => trainingLabStore.selectedPresetId);
		const explorerLayers = derived(() => networkExplorerStore.layers);
		const boundaryCompareOptions = [
			{
				id: "linear-perceptron",
				label: "0 Hidden Layers (2 → 1 Straight Line)",
				note: "Can only draw one straight cut - gets stuck near 50% on XOR."
			},
			{
				id: "xor-mlp-sigmoid",
				label: "1 Hidden Layer (2 → 4 → 1 Sigmoid)",
				note: "Bends smoothly around opposite XOR corners."
			},
			{
				id: "xor-mlp-relu",
				label: "1 Hidden Layer (2 → 4 → 1 ReLU)",
				note: "Creates crisp hinged boundaries using ReLU activations."
			}
		];
		onDestroy(() => {
			trainingLabStore.pauseTraining();
			networkExplorerStore.stopPlayback();
		});
		{
			function simulation($$renderer) {
				$$renderer.push(`<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="border-b border-slate-100 pb-3"><span class="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">Part 1 • Compare Decision Boundaries on XOR</span> <h3 class="mt-0.5 text-base font-semibold text-slate-900">Straight Line vs. Curved Multi-Layer Boundary</h3> <p class="mt-1 text-xs text-slate-600">Pick an architecture below and press <strong>Start Training</strong> to watch whether the shaded
          region can separate the blue and amber XOR clusters.</p></div> <div class="grid grid-cols-1 gap-2.5 md:grid-cols-3"><!--[-->`);
				const each_array = ensure_array_like(boundaryCompareOptions);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let option = each_array[$$index];
					const isSelected = selectedTrainingPreset() === option.id;
					$$renderer.push(`<button type="button"${attr("disabled", trainingLabStore.status === "running", true)}${attr_class(`rounded-xl border p-3.5 text-left transition-all disabled:opacity-50 ${isSelected ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20" : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"}`)}><div${attr_class(`text-xs font-semibold ${isSelected ? "text-blue-900" : "text-slate-800"}`)}>${escape_html(option.label)}</div> <p class="mt-1 text-[11px] leading-relaxed text-slate-600">${escape_html(option.note)}</p></button>`);
				}
				$$renderer.push(`<!--]--></div> `);
				TrainingControlsPanel($$renderer, {});
				$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7">`);
				DecisionBoundaryCanvas($$renderer, {});
				$$renderer.push(`<!----></div> <div class="lg:col-span-5">`);
				PredictionInspectionCard($$renderer, {});
				$$renderer.push(`<!----></div></div></div> <div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3"><div><span class="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">Part 2 • Inspect Hidden Layers &amp; Activations</span> <h3 class="mt-0.5 text-base font-semibold text-slate-900">Experiment with Hidden Layers &amp; Activation Functions</h3></div> `);
				Button($$renderer, {
					variant: "secondary",
					size: "sm",
					onclick: () => networkExplorerStore.addHiddenLayer(),
					disabled: explorerLayers().filter((l) => l.type === "hidden").length >= 3,
					children: ($$renderer) => {
						Plus($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Add Hidden Layer</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				const each_array_1 = ensure_array_like(explorerLayers());
				for (let lIdx = 0, $$length = each_array_1.length; lIdx < $$length; lIdx++) {
					let layer = each_array_1[lIdx];
					if (layer.type === "hidden") {
						$$renderer.push(`<!--[0--><div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"><div class="flex items-center justify-between"><div class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">`);
						Layers($$renderer, { class: "h-3.5 w-3.5 text-indigo-600" });
						$$renderer.push(`<!----> <span>${escape_html(layer.label)} (${escape_html(layer.neuronCount)} neurons)</span></div> <button type="button" class="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"${attr("aria-label", `Remove ${layer.label}`)}>`);
						Trash($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----></button></div> <div class="mt-2.5"><label${attr("for", `m4-act-${layer.id}`)} class="mb-1 block text-[11px] font-semibold text-slate-500">Activation Function</label> `);
						$$renderer.select({
							id: `m4-act-${layer.id}`,
							value: layer.activation,
							onchange: (e) => networkExplorerStore.updateLayerActivation(lIdx, e.currentTarget.value),
							class: "w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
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
						$$renderer.push(`</div></div>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--></div> `);
				PropagationPlayer($$renderer, {});
				$$renderer.push(`<!----> `);
				NetworkSvgGraph($$renderer, {});
				$$renderer.push(`<!----> `);
				NeuronInspectorPanel($$renderer, {});
				$$renderer.push(`<!----></div>`);
			}
			GuidedModuleShell($$renderer, {
				module,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/modules/Module5Pipelines.svelte
function Module5Pipelines($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const module = getGuidedModuleById("module-5-pipelines");
		const pipelineStages = [
			{
				step: "1",
				title: "Dataset Block",
				icon: Database,
				color: "bg-sky-100 text-sky-700",
				summary: "Generates 2D points (x₁, x₂) and splits them cleanly into Train, Validation, and Test.",
				example: "XOR Dataset • 200 samples"
			},
			{
				step: "2",
				title: "Network Layers",
				icon: Layers,
				color: "bg-violet-100 text-violet-700",
				summary: "Stacks Input (2), Hidden Layer(s) with non-linear activations, and Output (1 Sigmoid).",
				example: "2 → 4 (ReLU) → 1 (Sigmoid)"
			},
			{
				step: "3",
				title: "Training Block",
				icon: Sliders_vertical,
				color: "bg-teal-100 text-teal-700",
				summary: "Sets Learning Rate (step size) and Epochs (training passes) for gradient descent.",
				example: "Learning Rate: 0.5 • 100 Epochs"
			},
			{
				step: "4",
				title: "Run & Inspect",
				icon: Chart_line,
				color: "bg-emerald-100 text-emerald-700",
				summary: "Trains the real model and plots Learning Curves, Decision Boundary, and Test Accuracy.",
				example: "Verify on unseen Test points"
			}
		];
		function handleLaunchVisualBuilder() {
			progressStore.completeModule(module.id);
			navigationStore.launchBuilderWithPrompt("Module 5 Starter Challenge: Click \"Run Pipeline\" to train the pre-loaded XOR model and check its Decision Boundary. Next, change ONE setting (for example, set Hidden Layer neurons from 4 to 1 or switch to Concentric Circles) and re-run to test your hypothesis!");
		}
		{
			function simulation($$renderer) {
				$$renderer.push(`<div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="border-b border-slate-100 pb-3"><span class="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">How Every Visual AI Pipeline Fits Together</span> <h3 class="mt-0.5 text-base font-semibold text-slate-900">From Modules 1–4 to a Complete Visual Workflow</h3></div> <div class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
				const each_array = ensure_array_like(pipelineStages);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let stage = each_array[$$index];
					const Icon = stage.icon;
					$$renderer.push(`<div class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"><div><div class="flex items-center justify-between"><div${attr_class(`flex h-9 w-9 items-center justify-center rounded-xl ${stringify(stage.color)}`)}>`);
					Icon($$renderer, { class: "h-4.5 w-4.5" });
					$$renderer.push(`<!----></div> <span class="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">Step ${escape_html(stage.step)}</span></div> <h4 class="mt-3 text-sm font-semibold text-slate-900">${escape_html(stage.title)}</h4> <p class="mt-1 text-xs leading-relaxed text-slate-600">${escape_html(stage.summary)}</p></div> <div class="mt-3 rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/70">${escape_html(stage.example)}</div></div>`);
				}
				$$renderer.push(`<!--]--></div></div> <div class="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/70 p-6 shadow-sm"><div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"><div class="max-w-2xl space-y-2"><div class="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">`);
				Sparkles($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!----> Ready for Track 2 • Starter Pipeline Pre-Loaded</div> <h3 class="text-xl font-bold text-slate-900">Put Your Knowledge Into Action</h3> <p class="text-sm leading-relaxed text-slate-600">Launch the <strong>Visual AI Builder</strong> with a working XOR starter pipeline ready to
            run. Observe the learning curve and curved decision boundary, then change one block at a time
            to test your own hypotheses!</p></div> <div class="shrink-0">`);
				Button($$renderer, {
					variant: "primary",
					size: "lg",
					onclick: handleLaunchVisualBuilder,
					children: ($$renderer) => {
						Blocks($$renderer, { class: "h-5 w-5" });
						$$renderer.push(`<!----> <span>Try This in Visual AI Builder</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div></div></div>`);
			}
			GuidedModuleShell($$renderer, {
				module,
				onLaunchBuilder: handleLaunchVisualBuilder,
				simulation,
				$$slots: { simulation: true }
			});
		}
	});
}
// src/lib/features/learning/LearningHubView.svelte
function LearningHubView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeDomainId = derived(() => navigationStore.activeDomainId);
		const activeModuleId = derived(() => navigationStore.activeModuleId);
		const activeLessonId = derived(() => navigationStore.activeLessonId);
		const currentDomainLesson = derived(() => {
			const found = getDomainLessonById(activeLessonId());
			if (found && found.domainId === activeDomainId()) return found;
			if (activeDomainId() === "programming") return PROGRAMMING_LESSONS[0];
			if (activeDomainId() === "data-science") return DATA_LESSONS[0];
			if (activeDomainId() === "cybersecurity") return CYBER_LESSONS[0];
			return null;
		});
		const programmingPresetId = derived(() => currentDomainLesson()?.domainId === "programming" ? getPresetForLesson(currentDomainLesson().id).id : "jollof-algorithm");
		const cyberToolForLesson = derived(() => {
			if (currentDomainLesson()?.id === "cyber-2-phishing") return "phishing";
			if (currentDomainLesson()?.id === "cyber-3-encryption") return "cipher";
			return "password";
		});
		const dataModeForLesson = derived(() => {
			if (currentDomainLesson()?.id === "data-3-sql") return "sql";
			if (currentDomainLesson()?.id === "data-2-charts") return "chart";
			return "table";
		});
		$$renderer.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs" aria-label="Learning domain switcher"><span class="text-xs font-semibold text-slate-500">Learning Pathway:</span> <div class="flex flex-wrap items-center gap-1.5"><!--[-->`);
		const each_array = ensure_array_like(ACTIVE_DOMAINS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let dom = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${activeDomainId() === dom.id ? "bg-slate-900 text-white shadow-2xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`)}>${escape_html(dom.shortName)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> `);
		if (activeDomainId() === "ai-ml") {
			$$renderer.push("<!--[0-->");
			if (activeModuleId() === "module-0-intro-ai") {
				$$renderer.push("<!--[0-->");
				Module0IntroAI($$renderer, {});
			} else if (activeModuleId() === "module-1-neurons") {
				$$renderer.push("<!--[1-->");
				Module1Neurons($$renderer, {});
			} else if (activeModuleId() === "module-2-data") {
				$$renderer.push("<!--[2-->");
				Module2DataPatterns($$renderer, {});
			} else if (activeModuleId() === "module-3-training") {
				$$renderer.push("<!--[3-->");
				Module3TrainingLoop($$renderer, {});
			} else if (activeModuleId() === "module-4-layers") {
				$$renderer.push("<!--[4-->");
				Module4MultiLayer($$renderer, {});
			} else if (activeModuleId() === "module-5-pipelines") {
				$$renderer.push("<!--[5-->");
				Module5Pipelines($$renderer, {});
			} else {
				$$renderer.push("<!--[-1-->");
				Module0IntroAI($$renderer, {});
			}
			$$renderer.push(`<!--]-->`);
		} else if (activeDomainId() === "programming" && currentDomainLesson()) {
			$$renderer.push("<!--[1-->");
			{
				function infographic($$renderer) {
					ProgrammingInfographic($$renderer, { topic: currentDomainLesson().id });
				}
				function interactiveLab($$renderer) {
					ProgrammingLabWidget($$renderer, {
						initialPresetId: programmingPresetId(),
						showPresetSelector: false
					});
				}
				UnifiedLessonShell($$renderer, {
					lesson: currentDomainLesson(),
					playgroundButtonLabel: "Open Programming Playground",
					onLaunchPlayground: () => navigationStore.navigate("programming-lab"),
					infographic,
					interactiveLab,
					$$slots: {
						infographic: true,
						interactiveLab: true
					}
				});
			}
		} else if (activeDomainId() === "data-science" && currentDomainLesson()) {
			$$renderer.push("<!--[2-->");
			{
				function infographic($$renderer) {
					DataScienceInfographic($$renderer, { topic: currentDomainLesson().id });
				}
				function interactiveLab($$renderer) {
					DataLabWidget($$renderer, { initialMode: dataModeForLesson() });
				}
				UnifiedLessonShell($$renderer, {
					lesson: currentDomainLesson(),
					playgroundButtonLabel: "Open Data & SQL Playground",
					onLaunchPlayground: () => navigationStore.navigate("data-lab"),
					infographic,
					interactiveLab,
					$$slots: {
						infographic: true,
						interactiveLab: true
					}
				});
			}
		} else if (activeDomainId() === "cybersecurity" && currentDomainLesson()) {
			$$renderer.push("<!--[3-->");
			{
				function infographic($$renderer) {
					CybersecurityInfographic($$renderer, { topic: currentDomainLesson().id });
				}
				function interactiveLab($$renderer) {
					CyberLabWidget($$renderer, { initialTool: cyberToolForLesson() });
				}
				UnifiedLessonShell($$renderer, {
					lesson: currentDomainLesson(),
					playgroundButtonLabel: "Open Cybersecurity Lab",
					onLaunchPlayground: () => navigationStore.navigate("cyber-lab"),
					infographic,
					interactiveLab,
					$$slots: {
						infographic: true,
						interactiveLab: true
					}
				});
			}
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/learn/[domain]/[course]/[lesson]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { data } = $$props;
		head("6ejp9x", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(data.lessonTitle)} — ${escape_html(data.courseTitle)} | Tech Playground</title>`);
			});
		});
		LearningHubView($$renderer, {});
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map