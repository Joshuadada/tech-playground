import { i as derived, l as spread_props, m as attr, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../chunks/server.js";
import { n as PublicNavigation, t as PublicFooter } from "../../chunks/PublicFooter.js";
import { t as Arrow_right } from "../../chunks/arrow-right.js";
import { t as Compass } from "../../chunks/compass.js";
import { t as Icon } from "../../chunks/Icon.js";
import { t as Sparkles } from "../../chunks/sparkles.js";
import "../../chunks/audio-manager.svelte.js";
import { t as MascotPip } from "../../chunks/MascotPip.js";
import { t as Play } from "../../chunks/play.js";
import { t as Square } from "../../chunks/square.js";
import { n as narrationService } from "../../chunks/narration.svelte.js";
import { t as Globe } from "../../chunks/globe.js";
import { t as Cpu } from "../../chunks/cpu.js";
import { c as getProjectUrl, t as getActiveDomainSummaries } from "../../chunks/routing.js";
import { n as getGuideByDomain } from "../../chunks/character-registry.js";
import { t as TrackHeroIllustration } from "../../chunks/TrackHeroIllustration.js";
import { t as RobotGridMiniActivity } from "../../chunks/RobotGridMiniActivity.js";
import { t as Flask_conical } from "../../chunks/flask-conical.js";
import { t as Folder_kanban } from "../../chunks/folder-kanban.js";
import { t as Circle_check } from "../../chunks/circle-check.js";
import { h as GUIDED_PROJECTS } from "../../chunks/curriculum.js";
// node_modules/@lucide/svelte/dist/icons/eighth-notes.svelte
var __iconData$1 = {
	"name": "eighth-notes",
	"size": 24,
	"node": [
		["path", { "d": "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" }],
		["circle", {
			"cx": "18",
			"cy": "16",
			"r": "3"
		}],
		["circle", {
			"cx": "6",
			"cy": "19",
			"r": "3"
		}]
	],
	"aliases": ["music"]
};
__iconData$1.node;
function Eighth_notes($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/trending-up.svelte
var __iconData = {
	"name": "trending-up",
	"size": 24,
	"node": [["path", { "d": "M16 7h6v6" }], ["path", { "d": "m22 7-8.5 8.5-5-5L2 17" }]]
};
__iconData.node;
function Trending_up($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/public-site/HeroSection.svelte
function HeroSection($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let isPreviewingTheme = false;
		$$renderer.push(`<section id="top" aria-label="Welcome to Tech Playground" class="relative flex min-h-[88vh] items-center overflow-hidden bg-slate-950 pt-24 pb-16 text-white sm:pt-28 sm:pb-24"><img src="/images/nexus-hero-city.jpg" alt="The Nexus - a futuristic anime technology city with floating islands and glowing cyan bridges" class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"/> <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/35"></div> <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50"></div> <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div> <div aria-hidden="true" class="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"></div> <div aria-hidden="true" class="pointer-events-none absolute right-1/6 bottom-12 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div> <div class="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"><div class="space-y-6 lg:col-span-7"><div class="flex flex-wrap items-center gap-2.5"><span class="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-cyan-200 uppercase backdrop-blur-xs">`);
		Sparkles($$renderer, { class: "h-3.5 w-3.5 text-cyan-300" });
		$$renderer.push(`<!----> Interactive Technology Universe</span> <button type="button"${attr("aria-pressed", isPreviewingTheme)} class="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/75 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-xs transition-colors hover:border-cyan-400/40 hover:text-cyan-200">`);
		$$renderer.push("<!--[-1-->");
		Eighth_notes($$renderer, { class: "h-3 w-3 text-cyan-300" });
		$$renderer.push(`<!----> <span>Preview Nexus Theme</span>`);
		$$renderer.push(`<!--]--></button></div> <h1 class="text-4xl font-black tracking-tight text-white uppercase sm:text-5xl lg:text-6xl lg:leading-[1.08]">Your World.<br/> <span class="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">Your Ideas.</span><br/> Your Future.</h1> <p class="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">Explore technology, experiment with ideas, build real skills and discover what you can
          create.</p> <div class="flex flex-wrap items-center gap-3.5 pt-2"><a href="/home" class="inline-flex items-center gap-2.5 rounded-2xl bg-cyan-400 px-6 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-lg shadow-cyan-400/25 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"><span>Enter the Playground</span> `);
		Arrow_right($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----></a> <a href="#worlds" class="inline-flex items-center gap-2 rounded-2xl border border-slate-600/80 bg-slate-900/70 px-6 py-3.5 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-xs transition-colors hover:border-cyan-400/50 hover:bg-slate-800/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">`);
		Compass($$renderer, { class: "h-4 w-4 text-cyan-300" });
		$$renderer.push(`<!----> <span>Explore the Worlds</span></a></div> <p class="text-xs font-medium text-slate-400">Free to explore • No account required • Works right in your browser</p></div> <div class="flex justify-center lg:col-span-5 lg:justify-end"><div class="relative w-full max-w-sm rounded-3xl border border-cyan-400/30 bg-slate-950/75 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-md"><div class="flex flex-col items-center text-center"><div class="animate-gentle-float motion-reduce:animate-none">`);
		MascotPip($$renderer, {
			mood: "welcoming",
			size: "lg",
			label: "Pip welcoming you to The Nexus"
		});
		$$renderer.push(`<!----></div> <span class="mt-3 rounded-full bg-cyan-400/15 px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-cyan-300 uppercase">The Nexus • Welcome Hub</span> <p class="mt-2.5 text-sm leading-relaxed text-slate-200">“Welcome to The Nexus! Four live technology worlds and six interactive labs are ready
              for you to explore.”</p> <div class="mt-4 grid w-full grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center"><div><p class="text-base font-extrabold text-cyan-300">4</p> <p class="text-[11px] text-slate-400">Live Worlds</p></div> <div><p class="text-base font-extrabold text-violet-300">6</p> <p class="text-[11px] text-slate-400">Real Labs</p></div> <div><p class="text-base font-extrabold text-emerald-300">18</p> <p class="text-[11px] text-slate-400">Missions</p></div></div></div></div></div></div></div></section>`);
	});
}
// src/lib/features/public-site/PipIntroduction.svelte
function PipIntroduction($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const pipLine = "Hey! I'm Pip. There's a whole universe of technology waiting to be explored. Ready to discover what you can build?";
		const isSpeaking = derived(() => narrationService.status === "speaking" && narrationService.activeText === pipLine);
		$$renderer.push(`<section aria-labelledby="meet-pip-heading" class="relative border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"><div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-indigo-950/60 p-6 shadow-xl sm:p-10 lg:grid-cols-12"><div class="flex flex-col items-center lg:col-span-4"><div class="relative"><div class="animate-gentle-float motion-reduce:animate-none">`);
		MascotPip($$renderer, {
			mood: isSpeaking() ? "explaining" : "welcoming",
			size: "lg",
			label: "Pip your guide to the Techverse"
		});
		$$renderer.push(`<!----></div> `);
		if (isSpeaking()) $$renderer.push(`<!--[0--><div class="absolute right-0 bottom-1 flex h-6 items-end gap-0.5 rounded-full bg-cyan-400 px-2 py-1 text-slate-950" aria-label="Pip speaking"><span class="animate-voice-bar-1 h-3 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-2 h-3.5 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-3 h-2.5 w-0.5 rounded-full bg-slate-950"></span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <span class="mt-3 text-xs font-bold tracking-wider text-cyan-300 uppercase">Pip • Companion Robot</span></div> <div class="space-y-4 text-center lg:col-span-8 lg:text-left"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Meet Your Companion</p> <h2 id="meet-pip-heading" class="text-2xl font-black tracking-tight text-white uppercase sm:text-3xl">Your Guide to the Techverse.</h2> <p class="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">Meet Pip, your companion on a journey through programming, artificial intelligence, data,
          cybersecurity and beyond. Inside the playground, Pip stays with you to offer hints,
          explanations, and encouragement whenever you want help.</p> <blockquote class="rounded-2xl border border-cyan-400/25 bg-slate-950/80 p-4 text-left text-sm leading-relaxed text-slate-100"><span class="font-extrabold text-cyan-300">Pip:</span> “Hey! I'm Pip. There's a whole universe of technology waiting to be explored. Ready to discover what you can build?”</blockquote> <div class="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start"><button type="button"${attr("aria-label", isSpeaking() ? "Stop Pip voice preview" : "Hear Pip introduce themself")} class="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-200 transition-colors hover:bg-cyan-500/25">`);
		if (isSpeaking()) {
			$$renderer.push("<!--[0-->");
			Square($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Stop Voice Preview</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Hear Pip (Optional)</span>`);
		}
		$$renderer.push(`<!--]--></button> <a href="/home" class="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"><span>Start Exploring with Pip</span> `);
		Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></a></div></div></div></div></section>`);
	});
}
// src/lib/features/public-site/TechnologyWorldsSection.svelte
function TechnologyWorldsSection($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeWorlds = getActiveDomainSummaries();
		const worldMeta = {
			programming: {
				copy: "Learn to think logically, write code, solve problems and build software.",
				accentBorder: "hover:border-cyan-400/60",
				accentText: "text-cyan-300"
			},
			"ai-ml": {
				copy: "Explore how machines learn, recognise patterns and make predictions.",
				accentBorder: "hover:border-violet-400/60",
				accentText: "text-violet-300"
			},
			"data-science": {
				copy: "Discover patterns, work with datasets and turn information into meaningful insights.",
				accentBorder: "hover:border-teal-400/60",
				accentText: "text-teal-300"
			},
			cybersecurity: {
				copy: "Understand digital security, investigate threats and learn how to protect systems.",
				accentBorder: "hover:border-amber-400/60",
				accentText: "text-amber-300"
			}
		};
		const upcomingWorlds = [{
			title: "Web & Mobile Development",
			guide: "NOVA",
			description: "Design and build websites, applications and interactive digital experiences.",
			icon: Globe
		}, {
			title: "Robotics & Electronics",
			guide: "SPARK",
			description: "Discover how software interacts with hardware, sensors and intelligent machines.",
			icon: Cpu
		}];
		$$renderer.push(`<section id="worlds" aria-labelledby="worlds-heading" class="scroll-mt-20 border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl space-y-3 text-center"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Technology Territories</p> <h2 id="worlds-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">One Playground. A Universe of Possibilities.</h2> <p class="text-sm leading-relaxed text-slate-300 sm:text-base">Discover different areas of technology, experiment with real tools and find the things that
        excite you.</p></div> <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"><!--[-->`);
		const each_array = ensure_array_like(activeWorlds);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let world = each_array[$$index];
			const domId = world.id;
			const guide = getGuideByDomain(domId);
			const meta = worldMeta[domId];
			$$renderer.push(`<a${attr("href", world.domainUrl)}${attr_class(`group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/75 p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-slate-900 hover:shadow-2xl motion-reduce:transition-none ${stringify(meta.accentBorder)}`)}><div class="space-y-4"><div class="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">`);
			TrackHeroIllustration($$renderer, {
				domainId: domId,
				size: "card"
			});
			$$renderer.push(`<!----> `);
			if (guide.portraitPath) $$renderer.push(`<!--[0--><div class="absolute right-3 bottom-3 flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/90 p-1.5 pr-3 shadow-lg backdrop-blur-xs"><img${attr("src", guide.portraitPath)}${attr("alt", `${guide.codename} - ${guide.role}`)} loading="lazy" class="h-10 w-10 rounded-lg object-cover"/> <div><p${attr_class(`text-[10px] font-extrabold tracking-wider uppercase ${stringify(meta.accentText)}`)}>Guide • ${escape_html(guide.codename)}</p> <p class="text-[11px] font-semibold text-white">${escape_html(guide.worldName)}</p></div></div>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <div class="space-y-1.5 px-1"><div class="flex items-center justify-between gap-2"><h3 class="text-lg font-extrabold text-white group-hover:text-cyan-200">${escape_html(world.name)}</h3> <span class="shrink-0 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">Live • ${escape_html(world.lessonCount)} Missions</span></div> <p class="text-sm leading-relaxed text-slate-300">${escape_html(meta.copy)}</p></div></div> <div${attr_class(`mt-5 flex items-center justify-between border-t border-slate-800/80 px-1 pt-4 text-xs font-bold ${stringify(meta.accentText)}`)}><span>Enter ${escape_html(guide.worldName)}</span> `);
			Arrow_right($$renderer, { class: "h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" });
			$$renderer.push(`<!----></div></a>`);
		}
		$$renderer.push(`<!--]--></div> <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"><!--[-->`);
		const each_array_1 = ensure_array_like(upcomingWorlds);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let planned = each_array_1[$$index_1];
			const Icon = planned.icon;
			$$renderer.push(`<div class="flex items-start justify-between gap-4 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-5"><div class="flex items-start gap-3.5"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400">`);
			Icon($$renderer, { class: "h-5 w-5" });
			$$renderer.push(`<!----></span> <div><p class="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">Planned Guide • ${escape_html(planned.guide)}</p> <h3 class="text-sm font-bold text-slate-200">${escape_html(planned.title)}</h3> <p class="mt-1 text-xs leading-relaxed text-slate-400">${escape_html(planned.description)}</p></div></div> <span class="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[10px] font-bold text-slate-400">Coming Later</span></div>`);
		}
		$$renderer.push(`<!--]--></div></div></section>`);
	});
}
// src/lib/features/public-site/InteractiveDiscovery.svelte
function InteractiveDiscovery($$renderer) {
	$$renderer.push(`<section id="try-it" aria-labelledby="try-it-heading" class="border-t border-slate-800/80 bg-slate-900 py-16 sm:py-24"><div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><div class="mx-auto mb-10 max-w-2xl space-y-3 text-center"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Live Hands-On Taste</p> <h2 id="try-it-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Don’t Just Read About Technology. Play With It.</h2> <p class="text-sm leading-relaxed text-slate-300 sm:text-base">Try a real computational thinking challenge right now - no sign-up required.</p></div> <div class="rounded-3xl bg-white p-1 shadow-2xl">`);
	RobotGridMiniActivity($$renderer, {});
	$$renderer.push(`<!----></div> <div class="mt-8 flex justify-center"><a href="/home" class="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-lg shadow-cyan-400/20 transition-all hover:bg-cyan-300"><span>Continue Learning Inside the Playground</span> `);
	Arrow_right($$renderer, { class: "h-4 w-4" });
	$$renderer.push(`<!----></a></div></div></section>`);
}
// src/lib/features/public-site/LearningJourney.svelte
function LearningJourney($$renderer) {
	const steps = [
		{
			num: "01",
			title: "Discover",
			description: "Meet anime guides, explore technology worlds and understand new concepts through visual explanations.",
			icon: Compass,
			accent: "from-cyan-400 to-blue-500"
		},
		{
			num: "02",
			title: "Experiment",
			description: "Interact with simulations, live laboratories, visual tools and guided activities in your browser.",
			icon: Flask_conical,
			accent: "from-violet-400 to-purple-600"
		},
		{
			num: "03",
			title: "Build",
			description: "Apply what you learn to create real projects and solve practical problems step by step.",
			icon: Folder_kanban,
			accent: "from-teal-400 to-emerald-500"
		},
		{
			num: "04",
			title: "Grow",
			description: "Develop skills, complete challenges, track your real progress and unlock new pathways.",
			icon: Trending_up,
			accent: "from-amber-400 to-orange-500"
		}
	];
	$$renderer.push(`<section id="how-it-works" aria-labelledby="how-it-works-heading" class="scroll-mt-20 border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl space-y-3 text-center"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">How Learning Works</p> <h2 id="how-it-works-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">From Curious Beginner to Confident Creator.</h2></div> <div class="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
	const each_array = ensure_array_like(steps);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let step = each_array[$$index];
		const Icon = step.icon;
		$$renderer.push(`<div class="relative flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-slate-700"><div class="space-y-4"><div class="flex items-center justify-between"><span${attr_class(`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${stringify(step.accent)} text-slate-950 shadow-md`)}>`);
		Icon($$renderer, { class: "h-5 w-5" });
		$$renderer.push(`<!----></span> <span class="text-2xl font-black tracking-tight text-slate-700">${escape_html(step.num)}</span></div> <div class="space-y-1.5"><h3 class="text-base font-extrabold tracking-wide text-white uppercase">${escape_html(step.title)}</h3> <p class="text-sm leading-relaxed text-slate-300">${escape_html(step.description)}</p></div></div></div>`);
	}
	$$renderer.push(`<!--]--></div></div></section>`);
}
// src/lib/features/public-site/TechverseShowcase.svelte
function TechverseShowcase($$renderer) {
	const stages = [
		{
			step: "Stage 01",
			title: "Emerging Workshop",
			detail: "Start with visual algorithms, variables, and your first interactive experiments.",
			barWidth: "w-1/4"
		},
		{
			step: "Stage 02",
			title: "Growing Tech City",
			detail: "Unlock new districts as you explore AI neural networks, data tables, and SQL.",
			barWidth: "w-2/4"
		},
		{
			step: "Stage 03",
			title: "Connected Districts",
			detail: "Link skills across disciplines to build practical projects and defend digital systems.",
			barWidth: "w-3/4"
		},
		{
			step: "Stage 04",
			title: "Thriving Techverse",
			detail: "Grow from curious beginner into a confident creator ready for deeper engineering.",
			barWidth: "w-full"
		}
	];
	$$renderer.push(`<section aria-labelledby="techverse-heading" class="border-t border-slate-800/80 bg-gradient-to-b from-slate-950 via-indigo-950/35 to-slate-950 py-16 text-white sm:py-24"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"><div class="space-y-4 lg:col-span-5"><p class="text-xs font-extrabold tracking-widest text-violet-400 uppercase">The Techverse Vision</p> <h2 id="techverse-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Learning That Changes Your World.</h2> <p class="text-sm leading-relaxed text-slate-300 sm:text-base">Every skill you develop opens new possibilities. Explore territories, earn real Passport
          stamps, connect ideas across disciplines and build your own technology journey.</p> <p class="text-xs leading-relaxed text-slate-400">Today you can explore 4 live worlds, earn XP and achievements, and customise your avatar.
          Additional worlds and deeper city-building milestones are part of our active roadmap.</p></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"><!--[-->`);
	const each_array = ensure_array_like(stages);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let stage = each_array[$$index];
		$$renderer.push(`<div class="rounded-2xl border border-slate-800 bg-slate-900/75 p-5"><span class="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">${escape_html(stage.step)}</span> <h3 class="mt-1 text-base font-bold text-white">${escape_html(stage.title)}</h3> <p class="mt-1.5 text-xs leading-relaxed text-slate-300">${escape_html(stage.detail)}</p> <div class="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"><div${attr_class(`h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 ${stringify(stage.barWidth)}`)}></div></div></div>`);
	}
	$$renderer.push(`<!--]--></div></div></div></section>`);
}
// src/lib/features/public-site/CreatorStudioShowcase.svelte
function CreatorStudioShowcase($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const differentiators = [
			"Visual and interactive learning instead of passive walls of text",
			"Real in-browser laboratories for code, neural networks, SQL and cyber safety",
			"Character-guided experiences led by Pip, BYTE, AIDA, PIXEL and SHIELD",
			"Progressive challenges and practical guided projects",
			"Learn completely at your own pace with private local progress",
			"Multiple technology disciplines connected in one ecosystem"
		];
		$$renderer.push(`<section aria-labelledby="creator-studio-heading" class="border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"><div class="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8"><div><div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"><div class="max-w-2xl space-y-2.5"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Creator’s Studio</p> <h2 id="creator-studio-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl">Your Ideas Deserve to Become Real.</h2> <p class="text-sm leading-relaxed text-slate-300 sm:text-base">Work toward practical creations inside the playground - from logic simulators and
            neural network puzzles to data dashboards and digital safety audits.</p></div> <a href="/playground" class="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-extrabold tracking-wide text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25"><span>Explore the Playground</span> `);
		Arrow_right($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----></a></div> <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
		const each_array = ensure_array_like(GUIDED_PROJECTS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let proj = each_array[$$index];
			$$renderer.push(`<a${attr("href", getProjectUrl(proj.id))} class="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition-all hover:border-cyan-400/50 hover:bg-slate-900"><div class="space-y-2.5"><div class="flex items-center justify-between gap-2"><span class="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">`);
			Folder_kanban($$renderer, { class: "h-4.5 w-4.5" });
			$$renderer.push(`<!----></span> <span class="text-[11px] font-semibold text-slate-400">~${escape_html(proj.estimatedMinutes)} min</span></div> <h3 class="text-base font-bold text-white group-hover:text-cyan-200">${escape_html(proj.title)}</h3> <p class="text-xs leading-relaxed text-slate-300">${escape_html(proj.tagline)}</p></div> <span class="mt-4 inline-flex items-center gap-1 text-xs font-bold text-cyan-300"><span>Open project brief</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----></span></a>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-10" aria-labelledby="why-tp-heading"><div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"><div class="space-y-3 lg:col-span-5"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Why Tech Playground?</p> <h2 id="why-tp-heading" class="text-2xl font-black tracking-tight text-white uppercase sm:text-3xl">More Than Lessons. A Place to Explore.</h2> <p class="text-sm leading-relaxed text-slate-300">Designed so teenagers, university students, and adult beginners can see how technology
            actually works before writing a single line of complex syntax.</p></div> <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7"><!--[-->`);
		const each_array_1 = ensure_array_like(differentiators);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			$$renderer.push(`<li class="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/70 p-3.5 text-xs leading-relaxed text-slate-200">`);
			Circle_check($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-cyan-400" });
			$$renderer.push(`<!----> <span>${escape_html(item)}</span></li>`);
		}
		$$renderer.push(`<!--]--></ul></div></div></div></section>`);
	});
}
// src/lib/features/public-site/FinalCallToAction.svelte
function FinalCallToAction($$renderer) {
	$$renderer.push(`<section aria-labelledby="final-cta-heading" class="relative overflow-hidden border-t border-slate-800/80 bg-slate-950 py-20 text-white sm:py-28"><img src="/images/nexus-hero-city.jpg" alt="" aria-hidden="true" loading="lazy" class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"/> <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/70"></div> <div class="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6"><div class="animate-gentle-float mb-5 motion-reduce:animate-none">`);
	MascotPip($$renderer, {
		mood: "celebrating",
		size: "md",
		label: "Pip inviting you into the playground"
	});
	$$renderer.push(`<!----></div> <h2 id="final-cta-heading" class="text-3xl font-black tracking-tight text-white uppercase sm:text-5xl">The Techverse Is Waiting.</h2> <p class="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">Your next discovery could become your next great creation.</p> <div class="mt-8"><a href="/home" class="inline-flex items-center gap-2.5 rounded-2xl bg-cyan-400 px-8 py-4 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-xl shadow-cyan-400/25 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"><span>Enter the Playground</span> `);
	Arrow_right($$renderer, { class: "h-4.5 w-4.5" });
	$$renderer.push(`<!----></a></div> <p class="mt-4 text-xs font-medium text-slate-400">Start exploring. Learn at your own pace.</p></div></section>`);
}
// src/routes/+page.svelte
function _page($$renderer) {
	head("1uha8ag", $$renderer, ($$renderer) => {
		$$renderer.push(`<meta name="description" content="An interactive, anime-inspired technology learning universe. Explore Programming, AI &amp; Machine Learning, Data Science, and Cybersecurity through live browser labs and guided missions."/> <meta property="og:title" content="Tech Playground - Your World. Your Ideas. Your Future."/> <meta property="og:description" content="Explore technology, experiment with real in-browser labs, build practical skills and discover what you can create."/> <meta property="og:type" content="website"/> <meta property="og:image" content="/images/nexus-hero-city.jpg"/> <meta name="twitter:card" content="summary_large_image"/>`);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Tech Playground - Explore Technology, Experiment &amp; Build Real Skills</title>`);
		});
	});
	$$renderer.push(`<div class="min-h-screen bg-slate-950 font-sans text-white antialiased selection:bg-cyan-400/30 selection:text-cyan-100"><a href="#landing-main" class="skip-link">Skip to main content</a> `);
	PublicNavigation($$renderer, {});
	$$renderer.push(`<!----> <main id="landing-main" tabindex="-1">`);
	HeroSection($$renderer, {});
	$$renderer.push(`<!----> `);
	PipIntroduction($$renderer, {});
	$$renderer.push(`<!----> `);
	TechnologyWorldsSection($$renderer, {});
	$$renderer.push(`<!----> `);
	InteractiveDiscovery($$renderer, {});
	$$renderer.push(`<!----> `);
	LearningJourney($$renderer, {});
	$$renderer.push(`<!----> `);
	TechverseShowcase($$renderer, {});
	$$renderer.push(`<!----> `);
	CreatorStudioShowcase($$renderer, {});
	$$renderer.push(`<!----> `);
	FinalCallToAction($$renderer, {});
	$$renderer.push(`<!----></main> `);
	PublicFooter($$renderer, {});
	$$renderer.push(`<!----></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map