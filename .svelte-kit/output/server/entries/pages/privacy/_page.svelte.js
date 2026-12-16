import { s as head } from "../../../chunks/server.js";
import { n as PublicNavigation, t as PublicFooter } from "../../../chunks/PublicFooter.js";
// src/routes/privacy/+page.svelte
function _page($$renderer) {
	head("7ke6fz", $$renderer, ($$renderer) => {
		$$renderer.push(`<meta name="description" content="Tech Playground privacy information: local-first browser progress storage with no account required."/>`);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Privacy - Tech Playground</title>`);
		});
	});
	$$renderer.push(`<div class="min-h-screen bg-slate-950 text-white antialiased">`);
	PublicNavigation($$renderer, {});
	$$renderer.push(`<!----> <main class="mx-auto max-w-3xl space-y-6 px-4 pt-28 pb-20 sm:px-6 lg:px-8"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Privacy</p> <h1 class="text-3xl font-black tracking-tight uppercase sm:text-4xl">Private, Local-First Learning</h1> <div class="space-y-4 text-sm leading-relaxed text-slate-300"><p>Tech Playground is designed so you can explore, experiment, and save your learning progress
        without creating an account or sharing personal information.</p> <p>Your completed missions, XP, achievements, avatar customisations, and audio preferences are
        stored locally in your browser via <code>localStorage</code>. You can reset your local data
        at any time using the Reset Progress control inside the application.</p> <p>Interactive laboratories (code execution, neural network training, SQL queries, and
        cybersecurity demonstrations) execute directly inside your browser.</p></div></main> `);
	PublicFooter($$renderer, {});
	$$renderer.push(`<!----></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map