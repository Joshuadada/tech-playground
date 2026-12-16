import { h as clsx, m as attr, o as ensure_array_like, t as attr_class, y as escape_html } from "./server.js";
import { t as cn } from "./cn.js";
import { t as Arrow_right } from "./arrow-right.js";
import { t as Layers } from "./layers.js";
import { t as Menu } from "./menu.js";
// src/lib/features/public-site/PublicNavigation.svelte
function PublicNavigation($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let isMobileOpen = false;
		const navLinks = [
			{
				label: "Home",
				href: "/#top"
			},
			{
				label: "Explore Worlds",
				href: "/#worlds"
			},
			{
				label: "How It Works",
				href: "/#how-it-works"
			},
			{
				label: "About",
				href: "/about"
			}
		];
		$$renderer.push(`<header${attr_class(clsx(cn("fixed inset-x-0 top-0 z-40 transition-all duration-200 motion-reduce:transition-none", "bg-gradient-to-b from-slate-950/80 to-transparent")))}><div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"><a href="/" class="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"><span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/25 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none">`);
		Layers($$renderer, { class: "h-5 w-5 stroke-[2.25]" });
		$$renderer.push(`<!----></span> <span class="text-sm font-extrabold tracking-wider text-white uppercase sm:text-base">Tech Playground</span></a> <nav aria-label="Public website" class="hidden items-center gap-7 md:flex"><!--[-->`);
		const each_array = ensure_array_like(navLinks);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let link = each_array[$$index];
			$$renderer.push(`<a${attr("href", link.href)} class="text-sm font-semibold text-slate-300 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:text-cyan-300">${escape_html(link.label)}</a>`);
		}
		$$renderer.push(`<!--]--></nav> <div class="hidden items-center gap-3 md:flex"><a href="/explore" class="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">Explore</a> <a href="/home" class="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-md shadow-cyan-400/20 transition-all hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"><span>Enter Playground</span> `);
		Arrow_right($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----></a></div> <button type="button"${attr("aria-expanded", isMobileOpen)}${attr("aria-label", "Open navigation menu")} class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white md:hidden">`);
		$$renderer.push("<!--[-1-->");
		Menu($$renderer, { class: "h-5 w-5" });
		$$renderer.push(`<!--]--></button></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></header>`);
	});
}
// src/lib/features/public-site/PublicFooter.svelte
function PublicFooter($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<footer class="border-t border-slate-800/90 bg-slate-950 text-slate-400"><div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><div class="grid grid-cols-1 gap-8 md:grid-cols-12"><div class="space-y-3 md:col-span-5"><a href="/" class="inline-flex items-center gap-2.5 text-white"><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950">`);
		Layers($$renderer, { class: "h-4.5 w-4.5 stroke-[2.25]" });
		$$renderer.push(`<!----></span> <span class="text-sm font-extrabold tracking-wider uppercase">Tech Playground</span></a> <p class="max-w-sm text-xs leading-relaxed text-slate-400">An interactive, character-guided technology learning ecosystem built for young explorers,
          students, and curious beginners everywhere.</p> <p class="text-xs font-bold tracking-wider text-cyan-300 uppercase">Explore. Experiment. Create.</p></div> <div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7"><div class="space-y-2.5"><p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">Platform</p> <ul class="space-y-1.5 text-xs"><li><a href="/home" class="transition-colors hover:text-cyan-300">Enter Playground</a></li> <li><a href="/explore" class="transition-colors hover:text-cyan-300">Explore Worlds</a></li> <li><a href="/playground" class="transition-colors hover:text-cyan-300">Laboratories</a></li> <li><a href="/projects" class="transition-colors hover:text-cyan-300">Guided Projects</a></li></ul></div> <div class="space-y-2.5"><p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">Worlds</p> <ul class="space-y-1.5 text-xs"><li><a href="/learn/programming" class="transition-colors hover:text-cyan-300">Programming</a></li> <li><a href="/learn/artificial-intelligence" class="transition-colors hover:text-cyan-300">AI &amp; Machine Learning</a></li> <li><a href="/learn/data-science" class="transition-colors hover:text-cyan-300">Data Science</a></li> <li><a href="/learn/cybersecurity" class="transition-colors hover:text-cyan-300">Cybersecurity</a></li></ul></div> <div class="space-y-2.5"><p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">Information</p> <ul class="space-y-1.5 text-xs"><li><a href="/about" class="transition-colors hover:text-cyan-300">About</a></li> <li><a href="/privacy" class="transition-colors hover:text-cyan-300">Privacy</a></li> <li><a href="/terms" class="transition-colors hover:text-cyan-300">Terms</a></li></ul></div></div></div> <div class="mt-10 border-t border-slate-800/80 pt-6 text-xs text-slate-500">© ${escape_html((/* @__PURE__ */ new Date()).getFullYear())} Tech Playground. Free, interactive technology education.</div></div></footer>`);
	});
}
export { PublicNavigation as n, PublicFooter as t };

//# sourceMappingURL=PublicFooter.js.map