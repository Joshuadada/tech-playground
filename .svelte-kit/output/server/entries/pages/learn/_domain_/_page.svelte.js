import { i as derived, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../../chunks/server.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { t as Circle_check } from "../../../../chunks/circle-check.js";
import { n as Chevron_down, t as ProgressiveDialogue } from "../../../../chunks/ProgressiveDialogue.js";
import { t as Clock } from "../../../../chunks/clock.js";
import { t as Compass } from "../../../../chunks/compass.js";
import { t as Flask_conical } from "../../../../chunks/flask-conical.js";
import { t as Folder_kanban } from "../../../../chunks/folder-kanban.js";
import { t as Shield_check } from "../../../../chunks/shield-check.js";
import { t as Sparkles } from "../../../../chunks/sparkles.js";
import { h as GUIDED_PROJECTS } from "../../../../chunks/curriculum.js";
import { c as getProjectUrl } from "../../../../chunks/routing.js";
import { t as navigationStore } from "../../../../chunks/navigation.svelte.js";
import { t as progressStore } from "../../../../chunks/progress.svelte.js";
import { n as getGuideByDomain } from "../../../../chunks/character-registry.js";
import { t as getVoiceProfileForDomain } from "../../../../chunks/narration.svelte.js";
import { t as Button } from "../../../../chunks/Button.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as TrackHeroIllustration } from "../../../../chunks/TrackHeroIllustration.js";
import { t as RobotGridMiniActivity } from "../../../../chunks/RobotGridMiniActivity.js";
import { t as MascotPip } from "../../../../chunks/MascotPip.js";
// src/lib/components/discovery/TrackFirstActivity.svelte
function TrackFirstActivity($$renderer, $$props) {
	const { domainId } = $$props;
	let dataChoice = null;
	const miniCities = [
		{
			name: "Lagos",
			hours: 1920,
			pct: 56
		},
		{
			name: "Nairobi",
			hours: 2490,
			pct: 72
		},
		{
			name: "Cairo",
			hours: 3450,
			pct: 100
		},
		{
			name: "Accra",
			hours: 2380,
			pct: 69
		}
	];
	if (domainId === "programming") {
		$$renderer.push("<!--[0-->");
		RobotGridMiniActivity($$renderer, {});
	} else if (domainId === "ai-ml") {
		$$renderer.push(`<!--[1--><div class="rounded-2xl border border-purple-200/90 bg-white p-5 shadow-2xs sm:p-6">`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> First Discovery Activity`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <h3 class="mt-2 text-base font-bold text-slate-900">Can you spot the pattern like a neural network?</h3> <p class="mt-1 text-xs text-slate-600">Blue dots sit inside the inner ring; orange dots sit outside. Where does the mystery star dot
      at the centre belong?</p> <div class="mt-4 grid grid-cols-1 items-center gap-5 sm:grid-cols-12"><div class="sm:col-span-5"><svg viewBox="0 0 200 150" class="h-36 w-full rounded-xl border border-slate-200 bg-slate-950" role="img" aria-label="Concentric pattern diagram with blue dots inside a circle, orange dots outside, and a mystery yellow dot in the center"><circle cx="100" cy="75" r="42" fill="#7c3aed" opacity="0.2" stroke="#a78bfa" stroke-dasharray="4 4"></circle><circle cx="82" cy="64" r="5" fill="#38bdf8"></circle><circle cx="118" cy="84" r="5" fill="#38bdf8"></circle><circle cx="94" cy="94" r="5" fill="#38bdf8"></circle><circle cx="42" cy="36" r="5" fill="#fb923c"></circle><circle cx="162" cy="40" r="5" fill="#fb923c"></circle><circle cx="158" cy="118" r="5" fill="#fb923c"></circle><circle cx="44" cy="116" r="5" fill="#fb923c"></circle><circle cx="100" cy="75" r="7" fill="#fbbf24" stroke="#ffffff" stroke-width="2"></circle></svg></div> <div class="space-y-3 sm:col-span-7"><div class="flex flex-wrap gap-2"><button type="button"${attr_class(`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors border-slate-200 bg-slate-50 text-slate-800 hover:bg-purple-50`)}>Blue Group (Inner Ring)</button> <button type="button"${attr_class(`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors border-slate-200 bg-slate-50 text-slate-800 hover:bg-purple-50`)}>Orange Group (Outer Ring)</button></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div></div>`);
	} else if (domainId === "data-science") {
		$$renderer.push(`<!--[2--><div class="rounded-2xl border border-teal-200/90 bg-white p-5 shadow-2xs sm:p-6">`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> First Discovery Activity`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <h3 class="mt-2 text-base font-bold text-slate-900">What is this dataset telling you?</h3> <p class="mt-1 text-xs text-slate-600">Click the bar for the city with the highest annual sunlight hours - notice how visual charts
      make insights instant.</p> <div class="mt-4 space-y-2.5"><!--[-->`);
		const each_array = ensure_array_like(miniCities);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let c = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`grid w-full grid-cols-12 items-center gap-2 rounded-xl border p-2 text-left text-xs transition-colors ${dataChoice === c.name ? "border-teal-500 bg-teal-50/70" : "border-slate-100 hover:bg-slate-50"}`)}><span class="col-span-3 font-bold text-slate-800 sm:col-span-2">${escape_html(c.name)}</span> <div class="col-span-7 h-5 overflow-hidden rounded-lg bg-slate-100 sm:col-span-8"><div class="h-full rounded-lg bg-teal-600"${attr_style(`width: ${stringify(c.pct)}%`)}></div></div> <span class="col-span-2 text-right font-mono font-bold text-slate-700">${escape_html(c.hours)}h</span></button>`);
		}
		$$renderer.push(`<!--]--></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	} else {
		$$renderer.push(`<!--[-1--><div class="rounded-2xl border border-amber-200/90 bg-white p-5 shadow-2xs sm:p-6">`);
		Badge($$renderer, {
			variant: "warning",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> First Discovery Activity`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <h3 class="mt-2 text-base font-bold text-slate-900">Which message is a phishing trap?</h3> <p class="mt-1 text-xs text-slate-600">Inspect the sender and request in both mock messages and click the suspicious one.</p> <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"><button type="button"${attr_class(`rounded-xl border p-4 text-left text-xs transition-all border-slate-200 bg-slate-50 hover:border-amber-300`)}><p class="font-mono text-[11px] font-bold text-slate-500">Message A • ALERT-BANK-99</p> <p class="mt-1 font-bold text-slate-900">"URGENT! Enter your 4-digit PIN in 5 minutes!"</p> <p class="mt-1 font-mono text-[11px] text-red-700">http://bank-verify.fast-pin.xyz</p></button> <button type="button"${attr_class(`rounded-xl border p-4 text-left text-xs transition-all border-slate-200 bg-slate-50 hover:border-amber-300`)}><p class="font-mono text-[11px] font-bold text-slate-500">Message B • library@school.edu.ng</p> <p class="mt-1 font-bold text-slate-900">"Reminder: Your book is due on Friday."</p> <p class="mt-1 text-[11px] text-slate-600">Renew at the library desk or official portal.</p></button></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	}
	$$renderer.push(`<!--]-->`);
}
// src/lib/components/tracks/TrackIntroTemplate.svelte
function TrackIntroTemplate($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { domain, intro, lessons } = $$props;
		const guide = derived(() => getGuideByDomain(domain.id));
		const voiceProfile = derived(() => getVoiceProfileForDomain(domain.id));
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const completedCount = derived(() => lessons.filter((l) => completedIds().includes(l.id)).length);
		const firstLesson = derived(() => lessons[0]);
		const nextUnfinished = derived(() => lessons.find((l) => !completedIds().includes(l.id)) ?? firstLesson());
		const trackProjects = derived(() => GUIDED_PROJECTS.filter((p) => p.domainId === domain.id));
		let isGuideSpeaking = false;
		$$renderer.push(`<div class="space-y-7"><section${attr("aria-label", `${domain.name} Introduction`)}${attr_class(`relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 bg-gradient-to-br ${stringify(intro.heroGradient)} p-6 text-white shadow-lg sm:p-8`)}><div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-55"></div> <div class="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12"><div class="space-y-4 lg:col-span-7"><div class="flex flex-wrap items-center gap-2 text-xs font-semibold"><span class="rounded-full bg-white/15 px-3 py-1 text-white ring-1 ring-white/25">${escape_html(intro.heroBadge)}</span> <span class="rounded-full bg-white/10 px-3 py-1 text-slate-200">${escape_html(completedCount())} / ${escape_html(lessons.length)} Missions Complete</span> <span class="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-200">${escape_html(intro.priorExperience.suitability)}</span></div> <h1 class="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">${escape_html(domain.name)}</h1> <p class="max-w-xl text-sm font-medium leading-relaxed text-sky-100 sm:text-base">${escape_html(intro.heroStatement)}</p> <div class="flex flex-col gap-3.5 rounded-2xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-md sm:flex-row sm:items-start">`);
		if (guide().portraitPath) {
			$$renderer.push(`<!--[0--><div class="relative shrink-0 self-center sm:self-start"><img${attr("src", guide().portraitPath)}${attr("alt", `${guide().codename} (${guide().fullName}) - ${guide().role}`)}${attr_class(`h-20 w-20 rounded-2xl border-2 object-cover shadow-md transition-all ${isGuideSpeaking ? "border-cyan-400 ring-2 ring-cyan-400/40" : "border-white/25"}`)}/> `);
			if (isGuideSpeaking) $$renderer.push(`<!--[0--><div class="absolute -right-1 -bottom-1 flex h-5 items-end gap-0.5 rounded-full bg-cyan-400 px-1.5 py-1 text-slate-950 shadow-sm"${attr("aria-label", `${guide().codename} speaking`)}><span class="animate-voice-bar-1 h-2.5 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-2 h-3 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-3 h-2 w-0.5 rounded-full bg-slate-950"></span></div>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="min-w-0 flex-1 space-y-2"><div class="flex flex-wrap items-center gap-2"><span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-cyan-200 uppercase">Meet ${escape_html(guide().codename)}</span> <span class="text-xs font-semibold text-white">${escape_html(guide().fullName)}</span> <span class="text-[11px] font-medium text-slate-300">• ${escape_html(guide().role)}</span></div> `);
		ProgressiveDialogue($$renderer, {
			segments: guide().trackIntroDialogue,
			characterId: voiceProfile().characterId,
			speakerName: guide().codename,
			autoSpeak: true,
			dark: true,
			onSpeakingChange: (speaking) => isGuideSpeaking = speaking
		});
		$$renderer.push(`<!----></div></div> <div class="flex flex-wrap items-center gap-3 pt-1">`);
		if (nextUnfinished()) {
			$$renderer.push(`<!--[0--><a${attr("href", nextUnfinished().url)} class="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-sky-50"><span>${escape_html(completedCount() > 0 ? `Continue Mission ${nextUnfinished().number}` : "Start Mission 1")}</span> `);
			Arrow_right($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></a>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (domain.featuredLabSection) {
			$$renderer.push("<!--[0-->");
			Button($$renderer, {
				variant: "outline",
				size: "md",
				onclick: () => navigationStore.navigate(domain.featuredLabSection),
				class: "border-white/30 bg-white/10 text-white hover:bg-white/20",
				children: ($$renderer) => {
					Flask_conical($$renderer, { class: "h-4 w-4" });
					$$renderer.push(`<!----> <span>Open Track Playground</span>`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div> <div class="lg:col-span-5">`);
		TrackHeroIllustration($$renderer, {
			domainId: domain.id,
			size: "hero"
		});
		$$renderer.push(`<!----></div></div></section> <section aria-labelledby="what-is-field-heading"${attr_class(`rounded-2xl border ${stringify(intro.accentBorder)} bg-white p-5 shadow-2xs sm:p-6`)}><div class="flex items-start gap-4"><div class="hidden shrink-0 sm:block">`);
		MascotPip($$renderer, {
			mood: "explaining",
			size: "sm",
			label: "Pip explaining this field"
		});
		$$renderer.push(`<!----></div> <div class="space-y-1.5"><span${attr_class(`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${stringify(intro.accentPill)}`)}>The Big Idea</span> <h2 id="what-is-field-heading" class="text-lg font-bold text-slate-900">${escape_html(intro.whatIsField.headline)}</h2> <p class="text-sm leading-relaxed text-slate-700">${escape_html(intro.whatIsField.visualAnalogy)}</p></div></div></section> <section aria-label="Try your first interactive activity">`);
		TrackFirstActivity($$renderer, { domainId: domain.id });
		$$renderer.push(`<!----></section> <section aria-labelledby="roadmap-heading" class="space-y-4"><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 id="roadmap-heading" class="text-lg font-extrabold text-slate-900">Your Visual Mission Roadmap</h2> <p class="text-xs text-slate-600 sm:text-sm">Follow the missions in order or jump straight to any concept you want to explore.</p></div> `);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Compass($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> ${escape_html(lessons.length)} Missions • ~${escape_html(domain.estimatedHours)}h total`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <ol class="relative space-y-3 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-0.5 before:bg-slate-200"><!--[-->`);
		const each_array = ensure_array_like(lessons);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let lesson = each_array[$$index];
			const isDone = completedIds().includes(lesson.id);
			$$renderer.push(`<li class="relative pl-12"><span${attr_class(`absolute top-5 left-1.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ring-4 ring-slate-50 ${isDone ? "bg-emerald-600 text-white" : "bg-blue-600 text-white"}`)}>`);
			if (isDone) {
				$$renderer.push("<!--[0-->");
				Circle_check($$renderer, { class: "h-4 w-4" });
			} else $$renderer.push(`<!--[-1-->${escape_html(lesson.number)}`);
			$$renderer.push(`<!--]--></span> <a${attr("href", lesson.url)} class="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm sm:flex-row sm:items-center sm:p-5"><div class="space-y-1"><div class="flex flex-wrap items-center gap-2"><span class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">Mission ${escape_html(lesson.number)}</span> `);
			if (isDone) {
				$$renderer.push("<!--[0-->");
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						$$renderer.push(`<!---->Completed`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <h3 class="text-base font-bold text-slate-900 group-hover:text-blue-700">${escape_html(lesson.title)}</h3> <p class="text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(lesson.summary)}</p></div> <div class="flex shrink-0 items-center gap-3 text-xs font-semibold text-blue-600"><span class="inline-flex items-center gap-1 text-slate-500">`);
			Clock($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> ~${escape_html(lesson.estimatedMinutes)}m</span> <span class="inline-flex items-center gap-1"><span>${escape_html(isDone ? "Replay" : "Launch")}</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" });
			$$renderer.push(`<!----></span></div></a></li>`);
		}
		$$renderer.push(`<!--]--></ol></section> <section aria-label="Additional track details" class="space-y-3"><details class="group rounded-2xl border border-slate-200 bg-white shadow-2xs" open=""><summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50/80"><span>Why Learn ${escape_html(domain.shortName)}? &amp; What You Will Build</span> `);
		Chevron_down($$renderer, { class: "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" });
		$$renderer.push(`<!----></summary> <div class="space-y-5 border-t border-slate-100 px-5 py-4"><div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
		const each_array_1 = ensure_array_like(intro.whyLearnIt);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			$$renderer.push(`<div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"><p class="text-xs font-bold text-slate-900">${escape_html(item.title)}</p> <p class="mt-1 text-xs leading-relaxed text-slate-600">${escape_html(item.detail)}</p></div>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (trackProjects().length > 0) {
			$$renderer.push(`<!--[0--><div class="space-y-2.5"><h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Practical Projects in This World</h3> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><!--[-->`);
			const each_array_2 = ensure_array_like(trackProjects());
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let proj = each_array_2[$$index_2];
				$$renderer.push(`<a${attr("href", getProjectUrl(proj.id))} class="group/proj flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-all hover:border-blue-300 hover:shadow-2xs"><span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">`);
				Folder_kanban($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----></span> <div class="min-w-0 flex-1"><p class="text-sm font-bold text-slate-900 group-hover/proj:text-blue-700">${escape_html(proj.title)}</p> <p class="mt-0.5 text-xs leading-relaxed text-slate-600">${escape_html(proj.tagline)}</p></div></a>`);
			}
			$$renderer.push(`<!--]--></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></details> <details class="group rounded-2xl border border-slate-200 bg-white shadow-2xs"><summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50/80"><span class="flex items-center gap-2">`);
		Shield_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
		$$renderer.push(`<!----> <span>Prerequisites, Plain Summary &amp; How You Will Learn</span></span> `);
		Chevron_down($$renderer, { class: "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" });
		$$renderer.push(`<!----></summary> <div class="grid grid-cols-1 gap-4 border-t border-slate-100 px-5 py-4 lg:grid-cols-2"><div class="space-y-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4"><p class="text-xs font-bold tracking-wide text-emerald-800 uppercase">Prior Experience</p> <p class="text-sm font-bold text-slate-900">${escape_html(intro.priorExperience.suitability)}</p> <p class="text-xs leading-relaxed text-slate-700">${escape_html(intro.priorExperience.prerequisites)}</p> <p class="text-xs leading-relaxed text-slate-600">${escape_html(intro.priorExperience.reassurance)}</p> <p class="border-t border-emerald-200/70 pt-2 text-xs leading-relaxed text-slate-600">${escape_html(intro.whatIsField.plainSummary)}</p></div> <div class="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4"><p class="text-xs font-bold tracking-wide text-slate-600 uppercase">How You Will Learn</p> <!--[-->`);
		const each_array_3 = ensure_array_like(intro.howYouLearn);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let pillar = each_array_3[$$index_3];
			$$renderer.push(`<div class="flex items-start gap-2">`);
			Sparkles($$renderer, { class: "mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" });
			$$renderer.push(`<!----> <div><p class="text-xs font-bold text-slate-900">${escape_html(pillar.title)}</p> <p class="text-xs leading-relaxed text-slate-600">${escape_html(pillar.detail)}</p></div></div>`);
		}
		$$renderer.push(`<!--]--></div></div></details></section> `);
		if (nextUnfinished()) {
			$$renderer.push(`<!--[0--><section aria-label="Start learning journey" class="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:flex-row"><div><h2 class="text-base font-extrabold text-slate-900">Ready to begin ${escape_html(domain.shortName)}?</h2> <p class="text-xs text-slate-600 sm:text-sm">Jump into Mission ${escape_html(nextUnfinished().number)}: ${escape_html(nextUnfinished().title)} - interactive, visual,
          and self-paced.</p></div> <a${attr("href", nextUnfinished().url)} class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700"><span>${escape_html(completedCount() > 0 ? "Continue Learning" : "Begin Mission 1")}</span> `);
			Arrow_right($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></a></section>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/learn/[domain]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { data } = $$props;
		head("11ci3pc", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(data.domain.name)} - Track Introduction | Tech Playground</title>`);
			});
		});
		TrackIntroTemplate($$renderer, {
			domain: data.domain,
			intro: data.intro,
			lessons: data.lessons
		});
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map