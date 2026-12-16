import { i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, y as escape_html } from "./server.js";
import { n as narrationService } from "./narration.svelte.js";
import "./audio-manager.svelte.js";
import { t as Icon } from "./Icon.js";
import { t as Pause } from "./pause.js";
import { t as Play } from "./play.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
import { n as Volume_2, t as Volume_x } from "./volume-x.js";
// node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var __iconData$1 = {
	"name": "chevron-down",
	"size": 24,
	"node": [["path", { "d": "m6 9 6 6 6-6" }]]
};
__iconData$1.node;
function Chevron_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/fast-forward.svelte
var __iconData = {
	"name": "fast-forward",
	"size": 24,
	"node": [["path", { "d": "M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" }], ["path", { "d": "M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" }]]
};
__iconData.node;
function Fast_forward($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/voice/ProgressiveDialogue.svelte
function ProgressiveDialogue($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { segments, characterId = "pip", speakerName = "Pip", autoSpeak = false, dark = true, onSpeakingChange } = $$props;
		let revealedCount = 1;
		const fullText = derived(() => segments.join(" "));
		const isAllRevealed = derived(() => revealedCount >= segments.length);
		const isThisSpeaking = derived(() => narrationService.status === "speaking" && narrationService.activeText === fullText());
		const isThisPaused = derived(() => narrationService.status === "paused" && narrationService.activeText === fullText());
		$$renderer.push(`<div class="space-y-3"><div aria-live="polite"${attr_class(`space-y-2 rounded-2xl border p-4 text-sm leading-relaxed ${dark ? "border-slate-700/80 bg-slate-900/90 text-slate-100" : "border-slate-200 bg-slate-50 text-slate-800"}`)}><!--[-->`);
		const each_array = ensure_array_like(segments.slice(0, revealedCount));
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let line = each_array[idx];
			$$renderer.push(`<p${attr_class(`transition-opacity duration-300 motion-reduce:transition-none ${idx === 0 ? "font-semibold" : ""}`)}>`);
			if (idx === 0) $$renderer.push(`<!--[0--><span${attr_class(`mr-1 font-extrabold ${dark ? "text-cyan-300" : "text-blue-600"}`)}>${escape_html(speakerName)}:</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> ${escape_html(line)}</p>`);
		}
		$$renderer.push(`<!--]--></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="flex flex-wrap items-center gap-2"><button type="button"${attr("aria-label", isThisSpeaking() ? `Pause ${speakerName}` : isThisPaused() ? `Resume ${speakerName}` : `Play ${speakerName} narration`)}${attr_class(`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${dark ? "bg-white/10 text-cyan-200 hover:bg-white/20" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`)}>`);
		if (isThisSpeaking()) {
			$$renderer.push("<!--[0-->");
			Pause($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Pause</span>`);
		} else if (isThisPaused()) {
			$$renderer.push("<!--[1-->");
			Play($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Resume</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Hear ${escape_html(speakerName)}</span>`);
		}
		$$renderer.push(`<!--]--></button> <button type="button"${attr("aria-label", `Replay ${speakerName} dialogue`)}${attr_class(`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		Rotate_ccw($$renderer, { class: "h-3 w-3" });
		$$renderer.push(`<!----> <span>Replay</span></button> <button type="button"${attr("aria-label", narrationService.prefs.muted ? "Unmute narration" : "Mute narration")}${attr_class(`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		if (narrationService.prefs.muted) {
			$$renderer.push("<!--[0-->");
			Volume_x($$renderer, { class: "h-3.5 w-3.5 text-amber-400" });
			$$renderer.push(`<!----> <span>Muted</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Volume_2($$renderer, { class: "h-3.5 w-3.5 text-cyan-400" });
			$$renderer.push(`<!----> <span>Voice On</span>`);
		}
		$$renderer.push(`<!--]--></button> `);
		if (!isAllRevealed()) {
			$$renderer.push(`<!--[0--><button type="button"${attr_class(`ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-400 hover:bg-white/10 hover:text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}`)}>`);
			Fast_forward($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Show all</span></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div>`);
	});
}
export { Chevron_down as n, ProgressiveDialogue as t };

//# sourceMappingURL=ProgressiveDialogue.js.map