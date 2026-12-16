import { i as derived, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../chunks/server.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Award } from "../../../chunks/award.js";
import { t as Compass } from "../../../chunks/compass.js";
import { t as Folder_kanban } from "../../../chunks/folder-kanban.js";
import { a as getDomainLessonById, h as GUIDED_PROJECTS, i as getAllDomainLessonIds, l as getTotalCurriculumLessonCount, r as PROGRAMMING_LESSONS, u as GUIDED_MODULES } from "../../../chunks/curriculum.js";
import { c as getProjectUrl, o as getLessonUrl, t as getActiveDomainSummaries } from "../../../chunks/routing.js";
import { a as DAILY_DISCOVERIES, n as ACHIEVEMENT_DEFINITIONS, o as computeLevelProgress, t as progressStore } from "../../../chunks/progress.svelte.js";
import { t as navigationStore } from "../../../chunks/navigation.svelte.js";
import { t as Button } from "../../../chunks/Button.js";
import { t as Play } from "../../../chunks/play.js";
import { t as Square } from "../../../chunks/square.js";
import { t as Sparkles } from "../../../chunks/sparkles.js";
import { n as Volume_2, t as Volume_x } from "../../../chunks/volume-x.js";
import { n as narrationService } from "../../../chunks/narration.svelte.js";
import { t as MascotPip } from "../../../chunks/MascotPip.js";
import { t as LearnerAvatarSvg } from "../../../chunks/LearnerAvatarSvg.js";
import { n as getGuideByDomain } from "../../../chunks/character-registry.js";
import { t as Badge } from "../../../chunks/Badge.js";
import { t as Globe } from "../../../chunks/globe.js";
import { t as Cpu } from "../../../chunks/cpu.js";
import { t as TrackHeroIllustration } from "../../../chunks/TrackHeroIllustration.js";
import { t as RobotGridMiniActivity } from "../../../chunks/RobotGridMiniActivity.js";
import { t as Circle_check } from "../../../chunks/circle-check.js";
import { t as Lightbulb } from "../../../chunks/lightbulb.js";
import { t as Zap } from "../../../chunks/zap.js";
// src/lib/features/dashboard/HomepageHero.svelte
function HomepageHero($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const avatar = derived(() => progressStore.data.avatar);
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const levelInfo = derived(() => computeLevelProgress(progressStore.data.xpLedger.totalXp));
		const isReturning = derived(() => completedIds().length > 0 || levelInfo().currentXp > 0);
		const nextProgLesson = derived(() => PROGRAMMING_LESSONS.find((l) => !completedIds().includes(l.id)) ?? PROGRAMMING_LESSONS[0]);
		const pipGreeting = derived(() => isReturning() ? `Welcome back, ${avatar().displayName}! You are Level ${levelInfo().level} with ${levelInfo().currentXp} XP. Ready for your next discovery?` : "Hey, explorer! Ready to see how code, AI, data, and cybersecurity really work? Let’s start your adventure!");
		const isPipSpeaking = derived(() => narrationService.status === "speaking" && narrationService.activeText === pipGreeting());
		$$renderer.push(`<section aria-label="Welcome to Tech Playground" class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-xl"><img src="/images/hero-academy-bg.jpg" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"/> <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-indigo-950/75"></div> <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-45"></div> <div class="relative grid grid-cols-1 items-center gap-7 p-6 sm:p-8 lg:grid-cols-12 lg:p-10"><div class="space-y-5 lg:col-span-7"><div class="flex flex-wrap items-center gap-2.5 text-xs font-semibold"><a href="/dashboard/passport" class="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-1.5 text-white ring-1 ring-white/20 backdrop-blur-xs transition-colors hover:bg-white/20">`);
		LearnerAvatarSvg($$renderer, {
			avatar: avatar(),
			size: "sm",
			class: "h-6 w-6 rounded-full"
		});
		$$renderer.push(`<!----> <span>${escape_html(avatar().displayName)}</span> <span class="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-extrabold text-cyan-200">Lvl ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().currentXp)} XP</span></a> <span class="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-sky-200 ring-1 ring-sky-400/30">`);
		Sparkles($$renderer, { class: "h-3.5 w-3.5 text-cyan-300" });
		$$renderer.push(`<!----> ${escape_html(isReturning() ? levelInfo().title : "Welcome to Tech Playground!")}</span></div> <div class="space-y-2.5"><h1 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Your next discovery starts here.</h1> <p class="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">Explore technology. Experiment with ideas. Build things that matter - across Programming,
          AI, Data Science, and Cybersecurity.</p></div> <div class="flex flex-wrap items-center gap-3 pt-1">`);
		Button($$renderer, {
			variant: "primary",
			size: "lg",
			onclick: () => navigationStore.navigateToDomainLesson("programming", nextProgLesson().id),
			class: "bg-cyan-400 font-bold text-slate-950 shadow-md hover:bg-cyan-300",
			children: ($$renderer) => {
				$$renderer.push(`<span>${escape_html(isReturning() ? "Continue Your Adventure" : "Start Your Adventure")}</span> `);
				Arrow_right($$renderer, { class: "h-4 w-4 shrink-0" });
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "outline",
			size: "lg",
			onclick: () => navigationStore.navigate("explore"),
			class: "border-slate-500/80 bg-slate-900/70 text-white hover:bg-slate-800",
			children: ($$renderer) => {
				Compass($$renderer, { class: "h-4 w-4 text-cyan-300" });
				$$renderer.push(`<!----> <span>Explore Technology Worlds</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div></div> <div class="lg:col-span-5"><div class="rounded-2xl border border-cyan-400/30 bg-slate-900/80 p-5 shadow-lg backdrop-blur-md"><div class="flex flex-col items-center gap-4 sm:flex-row"><div class="animate-gentle-float relative shrink-0">`);
		MascotPip($$renderer, {
			mood: isPipSpeaking() ? "explaining" : isReturning() ? "celebrating" : "welcoming",
			size: "lg",
			label: "Pip your Tech Playground robot companion"
		});
		$$renderer.push(`<!----> `);
		if (isPipSpeaking()) $$renderer.push(`<!--[0--><div class="absolute right-0 bottom-1 flex h-6 items-end gap-0.5 rounded-full bg-cyan-400 px-2 py-1 text-slate-950" aria-label="Pip speaking"><span class="animate-voice-bar-1 h-3 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-2 h-3.5 w-0.5 rounded-full bg-slate-950"></span> <span class="animate-voice-bar-3 h-2.5 w-0.5 rounded-full bg-slate-950"></span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="flex-1 space-y-3 text-center sm:text-left"><div class="rounded-2xl border border-slate-700 bg-slate-800/90 px-4 py-3 text-xs leading-relaxed text-slate-100"><span class="font-bold text-cyan-300">Pip:</span> “${escape_html(pipGreeting())}”</div> <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start"><button type="button"${attr("aria-label", isPipSpeaking() ? "Stop Pip greeting" : "Hear Pip greeting")} class="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30 transition-colors hover:bg-white/20">`);
		if (isPipSpeaking()) {
			$$renderer.push("<!--[0-->");
			Square($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Stop Voice</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Hear Pip</span>`);
		}
		$$renderer.push(`<!--]--></button> <button type="button"${attr("aria-pressed", narrationService.prefs.muted)}${attr("aria-label", narrationService.prefs.muted ? "Unmute voice narration" : "Mute voice narration")} class="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white">`);
		if (narrationService.prefs.muted) {
			$$renderer.push("<!--[0-->");
			Volume_x($$renderer, { class: "h-3.5 w-3.5 text-amber-300" });
			$$renderer.push(`<!----> <span>Muted</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Volume_2($$renderer, { class: "h-3.5 w-3.5 text-cyan-300" });
			$$renderer.push(`<!----> <span class="sr-only">Sound on</span>`);
		}
		$$renderer.push(`<!--]--></button> <a href="/dashboard/passport" class="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white">Customise Avatar →</a></div> `);
		if (narrationService.notice && narrationService.activeCharacterId === "pip") $$renderer.push(`<!--[0--><p role="status" aria-live="polite" class="text-[11px] font-medium text-amber-200">${escape_html(narrationService.notice)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div></div></div></div></section>`);
	});
}
// src/lib/features/dashboard/CurrentAdventureBanner.svelte
function CurrentAdventureBanner($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const inProgressId = derived(() => progressStore.data.inProgressModuleId);
		const currentAdventure = derived(() => {
			if (inProgressId()) {
				const domainLesson = getDomainLessonById(inProgressId());
				if (domainLesson) return {
					isNew: false,
					domainId: domainLesson.domainId,
					title: domainLesson.title,
					subtitle: `Mission ${domainLesson.number} • ${domainLesson.summary}`,
					url: getLessonUrl(domainLesson.domainId, domainLesson.id),
					cta: `Resume Mission ${domainLesson.number}`
				};
				const aiMod = GUIDED_MODULES.find((m) => m.id === inProgressId());
				if (aiMod) return {
					isNew: false,
					domainId: "ai-ml",
					title: aiMod.title,
					subtitle: `AI Lesson ${aiMod.number} • ${aiMod.summary}`,
					url: getLessonUrl("ai-ml", aiMod.id),
					cta: `Resume Lesson ${aiMod.number}`
				};
			}
			const first = PROGRAMMING_LESSONS[0];
			return {
				isNew: completedIds().length === 0,
				domainId: "programming",
				title: "Your First Technology Adventure: Algorithms & Steps",
				subtitle: "Enter BYTE’s Programming Workshop to trace your first live algorithm and see the real JavaScript behind it.",
				url: getLessonUrl("programming", first.id),
				cta: "Enter Mission 1"
			};
		});
		const guide = derived(() => getGuideByDomain(currentAdventure().domainId));
		$$renderer.push(`<section aria-labelledby="current-adventure-heading" class="rounded-2xl border border-blue-200/90 bg-gradient-to-r from-white via-blue-50/40 to-cyan-50/40 p-5 shadow-2xs sm:p-6"><div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center"><div class="flex items-start gap-4">`);
		if (guide().portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide().portraitPath)}${attr("alt", `Guide ${guide().codename}`)}${attr_class(`h-16 w-16 shrink-0 rounded-2xl border-2 object-cover shadow-xs ${stringify(guide().accentBorderClass)}`)}/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="space-y-1"><div class="flex flex-wrap items-center gap-2">`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> ${escape_html(currentAdventure().isNew ? "Recommended First Mission" : "Your Current Adventure")}`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <span${attr_class(`text-xs font-bold ${stringify(guide().accentTextClass)}`)}>${escape_html(guide().worldName)} • Guide ${escape_html(guide().codename)}</span></div> <h2 id="current-adventure-heading" class="text-base font-extrabold text-slate-900 sm:text-lg">${escape_html(currentAdventure().title)}</h2> <p class="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(currentAdventure().subtitle)}</p></div></div> <a${attr("href", currentAdventure().url)} class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-blue-700"><span>${escape_html(currentAdventure().cta)}</span> `);
		Arrow_right($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----></a></div></section>`);
	});
}
// src/lib/features/dashboard/TechnologyWorldExplorer.svelte
function TechnologyWorldExplorer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const worlds = derived(() => getActiveDomainSummaries().map((domain) => {
			const lessonIds = getAllDomainLessonIds(domain.id);
			const done = lessonIds.filter((id) => completedIds().includes(id)).length;
			const pct = lessonIds.length > 0 ? Math.round(done / lessonIds.length * 100) : 0;
			const guide = getGuideByDomain(domain.id);
			return {
				domain,
				done,
				total: lessonIds.length,
				pct,
				guide
			};
		}));
		const upcomingWorlds = [{
			name: "Web Development World",
			guide: "NOVA",
			tagline: "Build responsive webpages, interactive components, and modern CSS layouts.",
			icon: Globe
		}, {
			name: "Robotics World",
			guide: "SPARK",
			tagline: "Connect sensors, actuators, and automated control loops to hardware.",
			icon: Cpu
		}];
		$$renderer.push(`<section aria-labelledby="domains-heading" class="space-y-4"><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 id="domains-heading" class="text-xl font-extrabold tracking-tight text-slate-900">Explore Technology Worlds</h2> <p class="mt-0.5 text-sm text-slate-600">Every world has its own anime guide, interactive first activity, visual roadmap, and live
        laboratory.</p></div> `);
		Button($$renderer, {
			variant: "ghost",
			size: "sm",
			onclick: () => navigationStore.navigate("explore"),
			children: ($$renderer) => {
				$$renderer.push(`<span>All worlds &amp; roadmap</span> `);
				Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-5 sm:grid-cols-2"><!--[-->`);
		const each_array = ensure_array_like(worlds());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let { domain, done, total, pct, guide } = each_array[$$index];
			$$renderer.push(`<a${attr("href", domain.domainUrl)} class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"><div class="relative p-3 pb-0">`);
			TrackHeroIllustration($$renderer, {
				domainId: domain.id,
				size: "card"
			});
			$$renderer.push(`<!----> `);
			if (guide.portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide.portraitPath)}${attr("alt", `Guide ${guide.codename}`)} class="absolute right-6 bottom-2 h-13 w-13 rounded-2xl border-2 border-white object-cover shadow-md transition-transform duration-200 group-hover:scale-105"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <div class="flex flex-1 flex-col justify-between p-5"><div><div class="flex items-center justify-between gap-2"><h3 class="text-base font-extrabold text-slate-900 group-hover:text-blue-700">${escape_html(guide.worldName)}</h3> <span class="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">${escape_html(done)}/${escape_html(total)} done</span></div> <p${attr_class(`mt-0.5 text-[11px] font-bold ${stringify(guide.accentTextClass)}`)}>${escape_html(domain.shortName)} • Led by ${escape_html(guide.codename)}</p> <p class="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(domain.tagline)}</p></div> <div class="mt-4 space-y-2.5 border-t border-slate-100 pt-3"><div class="h-1.5 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-blue-600 transition-all duration-300"${attr_style(`width: ${stringify(pct)}%`)}></div></div> <div class="flex items-center justify-between text-xs font-semibold text-blue-600"><span class="text-slate-500">${escape_html(domain.difficultyRange)}</span> <span class="inline-flex items-center gap-1"><span>Enter World</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" });
			$$renderer.push(`<!----></span></div></div></div></a>`);
		}
		$$renderer.push(`<!--]--></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><!--[-->`);
		const each_array_1 = ensure_array_like(upcomingWorlds);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let w = each_array_1[$$index_1];
			const Icon = w.icon;
			$$renderer.push(`<div class="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-5 py-4"><div class="flex items-center gap-3.5"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-2xs">`);
			if (Icon) {
				$$renderer.push("<!--[-->");
				Icon($$renderer, { class: "h-5 w-5" });
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(`</div> <div><p class="text-sm font-bold text-slate-800">${escape_html(w.name)}</p> <p class="text-xs text-slate-500">${escape_html(w.tagline)}</p></div></div> `);
			Badge($$renderer, {
				variant: "neutral",
				class: "shrink-0",
				children: ($$renderer) => {
					$$renderer.push(`<!---->Coming Later`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]--></div></section>`);
	});
}
// src/lib/features/gamification/DailyDiscoveryCard.svelte
function DailyDiscoveryCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let puzzleIdx = 0;
		let selectedOption = null;
		const puzzle = derived(() => DAILY_DISCOVERIES[puzzleIdx] ?? DAILY_DISCOVERIES[0]);
		const guide = derived(() => getGuideByDomain(puzzle().domainId));
		const isAlreadySolved = derived(() => progressStore.data.completedDailyIds.includes(puzzle().id));
		derived(() => selectedOption === puzzle().correctIndex);
		$$renderer.push(`<section aria-labelledby="daily-discovery-heading" class="rounded-2xl border border-indigo-200/90 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2">`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> Optional Daily Discovery • ~${escape_html(puzzle().estimatedMinutes)} min`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <span class="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">`);
		Zap($$renderer, { class: "h-3 w-3" });
		$$renderer.push(`<!----> +${escape_html(puzzle().xpReward)} XP</span> `);
		if (isAlreadySolved()) {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: "success",
				children: ($$renderer) => {
					Circle_check($$renderer, { class: "h-3 w-3" });
					$$renderer.push(`<!----> Solved`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="flex items-center gap-1"><!--[-->`);
		const each_array = ensure_array_like(DAILY_DISCOVERIES);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let d = each_array[i];
			const done = progressStore.data.completedDailyIds.includes(d.id);
			$$renderer.push(`<button type="button"${attr("aria-label", `Select discovery puzzle ${i + 1}: ${d.title}`)}${attr_class(`h-7 w-7 rounded-full text-xs font-bold transition-colors ${i === puzzleIdx ? "bg-slate-900 text-white" : done ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>${escape_html(i + 1)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">`);
		if (guide().portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide().portraitPath)}${attr("alt", `${guide().codename} - ${guide().role}`)}${attr_class(`h-16 w-16 shrink-0 rounded-2xl border-2 object-cover shadow-xs ${stringify(guide().accentBorderClass)}`)}/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="flex-1 space-y-3"><div><p${attr_class(`text-[11px] font-bold uppercase ${stringify(guide().accentTextClass)}`)}>${escape_html(guide().codename)} asks:</p> <h3 id="daily-discovery-heading" class="text-base font-bold text-slate-900">${escape_html(puzzle().title)}</h3> <p class="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">${escape_html(puzzle().prompt)}</p></div> <div class="grid grid-cols-1 gap-2 sm:grid-cols-3"><!--[-->`);
		const each_array_1 = ensure_array_like(puzzle().options);
		for (let idx = 0, $$length = each_array_1.length; idx < $$length; idx++) {
			let opt = each_array_1[idx];
			$$renderer.push(`<button type="button"${attr_class(`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${selectedOption === idx ? idx === puzzle().correctIndex ? "border-emerald-500 bg-emerald-50 text-emerald-950" : "border-amber-500 bg-amber-50 text-amber-950" : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40"}`)}>${escape_html(opt)}</button>`);
		}
		$$renderer.push(`<!--]--></div> <div class="flex flex-wrap items-center justify-between gap-2"><button type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline">`);
		Lightbulb($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>${escape_html("Need a hint?")}</span></button> <span class="text-[11px] text-slate-400">Optional curiosity challenge - skipping never erases your progress.</span></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div></section>`);
	});
}
// src/lib/features/dashboard/DashboardView.svelte
function DashboardView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const completedProjectIds = derived(() => progressStore.data.completedProjectIds);
		const earnedAchievementIds = derived(() => progressStore.data.earnedAchievementIds);
		const hasCompletedOnboarding = derived(() => progressStore.data.hasCompletedOnboarding);
		const totalLessons = getTotalCurriculumLessonCount();
		const completedCount = derived(() => completedIds().length);
		const progressPercent = derived(() => totalLessons > 0 ? Math.min(100, Math.round(completedCount() / totalLessons * 100)) : 0);
		const levelInfo = derived(() => computeLevelProgress(progressStore.data.xpLedger.totalXp));
		const featuredProjects = GUIDED_PROJECTS.slice(0, 3);
		const adventureStages = [
			{
				step: "01",
				label: "See It",
				detail: "Visual stories & anime guides",
				accent: "bg-cyan-100 text-cyan-800"
			},
			{
				step: "02",
				label: "Try It",
				detail: "Live code, neurons, SQL & ciphers",
				accent: "bg-purple-100 text-purple-800"
			},
			{
				step: "03",
				label: "Build It",
				detail: "Practical guided mini-projects",
				accent: "bg-teal-100 text-teal-800"
			},
			{
				step: "04",
				label: "Master It",
				detail: "Earn XP, stamps & milestones",
				accent: "bg-amber-100 text-amber-900"
			}
		];
		$$renderer.push(`<div class="space-y-8">`);
		if (!hasCompletedOnboarding()) {
			$$renderer.push(`<!--[0--><div class="flex flex-col items-start justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 px-5 py-3.5 sm:flex-row sm:items-center"><div class="flex items-center gap-3"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">`);
			Compass($$renderer, { class: "h-4.5 w-4.5" });
			$$renderer.push(`<!----></span> <p class="text-xs leading-relaxed text-slate-700 sm:text-sm"><strong class="font-semibold text-slate-900">New to Tech Playground?</strong> Take a
          1-minute interactive tour across Programming, AI, Data Science, and Cybersecurity.</p></div> <div class="flex shrink-0 items-center gap-2">`);
			Button($$renderer, {
				variant: "primary",
				size: "sm",
				onclick: () => progressStore.openOnboarding(),
				children: ($$renderer) => {
					$$renderer.push(`<span>Take Quick Tour</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> <button type="button" class="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-blue-100/70 hover:text-slate-800">Skip</button></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		HomepageHero($$renderer, {});
		$$renderer.push(`<!----> `);
		CurrentAdventureBanner($$renderer, {});
		$$renderer.push(`<!----> `);
		TechnologyWorldExplorer($$renderer, {});
		$$renderer.push(`<!----> <section aria-label="Interactive discovery and quick missions" class="space-y-5">`);
		RobotGridMiniActivity($$renderer, {});
		$$renderer.push(`<!----> `);
		DailyDiscoveryCard($$renderer, {});
		$$renderer.push(`<!----></section> <section aria-labelledby="build-showcase-heading" class="space-y-4"><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 id="build-showcase-heading" class="text-xl font-extrabold tracking-tight text-slate-900">Creator’s Laboratory - Build Something Real</h2> <p class="mt-0.5 text-sm text-slate-600">Apply your skills to create working simulations, neural classifiers, dashboards, and
          security audits.</p></div> `);
		Button($$renderer, {
			variant: "ghost",
			size: "sm",
			onclick: () => navigationStore.navigate("projects"),
			children: ($$renderer) => {
				$$renderer.push(`<span>View all ${escape_html(GUIDED_PROJECTS.length)} projects</span> `);
				Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-4 md:grid-cols-3"><!--[-->`);
		const each_array = ensure_array_like(featuredProjects);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let project = each_array[$$index];
			$$renderer.push(`<a${attr("href", getProjectUrl(project.id))} class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"><div><div class="flex items-center justify-between gap-2"><span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">`);
			Folder_kanban($$renderer, { class: "h-4.5 w-4.5" });
			$$renderer.push(`<!----></span> <span class="text-[11px] font-semibold text-slate-500">~${escape_html(project.estimatedMinutes)} min</span></div> <h3 class="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-700">${escape_html(project.title)}</h3> <p class="mt-1 text-xs leading-relaxed text-slate-600">${escape_html(project.tagline)}</p></div> <div class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600"><span>Open project brief</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" });
			$$renderer.push(`<!----></div></a>`);
		}
		$$renderer.push(`<!--]--></div></section> <div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><section aria-labelledby="journey-heading" class="bg-adventure-grid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-7"><h2 id="journey-heading" class="text-base font-bold text-slate-900">How Your Adventure Works</h2> <p class="mt-1 text-xs text-slate-600 sm:text-sm">See it, hear it, try it, get immediate feedback, and build real things at your own pace.</p> <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"><!--[-->`);
		const each_array_1 = ensure_array_like(adventureStages);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let stage = each_array_1[$$index_1];
			$$renderer.push(`<div class="rounded-xl border border-slate-200/80 bg-white/95 p-3 shadow-2xs"><span${attr_class(`inline-flex rounded-full px-2 py-0.5 text-[11px] font-extrabold ${stringify(stage.accent)}`)}>${escape_html(stage.step)}</span> <p class="mt-2 text-xs font-bold text-slate-900">${escape_html(stage.label)}</p> <p class="mt-0.5 text-[11px] leading-snug text-slate-500">${escape_html(stage.detail)}</p></div>`);
		}
		$$renderer.push(`<!--]--></div></section> <section aria-labelledby="progress-summary-heading" class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-5"><div><div class="flex items-center justify-between gap-2"><div><h2 id="progress-summary-heading" class="text-base font-bold text-slate-900">Your Real Progress</h2> <p class="text-xs font-semibold text-blue-700">Level ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().title)} (${escape_html(levelInfo().currentXp)} XP)</p></div> `);
		Award($$renderer, { class: "h-5 w-5 text-emerald-600" });
		$$renderer.push(`<!----></div> <div class="mt-3 flex items-center gap-3"><div class="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-500"${attr_style(`width: ${stringify(progressPercent())}%`)}></div></div> <span class="text-xs font-bold text-slate-700">${escape_html(progressPercent())}%</span></div> <div class="mt-4 grid grid-cols-3 gap-2.5"><div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5"><p class="text-[10px] font-semibold text-slate-500 uppercase">Missions</p> <p class="mt-0.5 text-lg font-extrabold text-slate-900">${escape_html(completedCount())}<span class="text-xs font-medium text-slate-400">/${escape_html(totalLessons)}</span></p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5"><p class="text-[10px] font-semibold text-slate-500 uppercase">Projects</p> <p class="mt-0.5 text-lg font-extrabold text-blue-700">${escape_html(completedProjectIds().length)}<span class="text-xs font-medium text-slate-400">/${escape_html(GUIDED_PROJECTS.length)}</span></p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5"><p class="text-[10px] font-semibold text-slate-500 uppercase">Badges</p> <p class="mt-0.5 text-lg font-extrabold text-emerald-700">${escape_html(earnedAchievementIds().length)}<span class="text-xs font-medium text-slate-400">/${escape_html(ACHIEVEMENT_DEFINITIONS.length)}</span></p></div></div></div> <div class="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1"><a href="/dashboard/passport" class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"><span>Open Passport &amp; Avatar</span> `);
		Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----></a> <a href="/dashboard/progress" class="text-xs font-semibold text-slate-500 hover:text-slate-800">All badges →</a></div></section></div></div>`);
	});
}
// src/routes/home/+page.svelte
function _page($$renderer) {
	head("1j6ictg", $$renderer, ($$renderer) => {
		$$renderer.push(`<meta name="description" content="Your Tech Playground adventure hub - explore technology worlds, interactive laboratories, guided missions, and practical projects."/>`);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Home - Tech Playground Learning Adventure</title>`);
		});
	});
	DashboardView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map