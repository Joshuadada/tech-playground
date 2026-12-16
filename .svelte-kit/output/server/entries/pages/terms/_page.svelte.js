import { s as head } from "../../../chunks/server.js";
import { n as PublicNavigation, t as PublicFooter } from "../../../chunks/PublicFooter.js";
// src/routes/terms/+page.svelte
function _page($$renderer) {
	head("1e0rsuc", $$renderer, ($$renderer) => {
		$$renderer.push(`<meta name="description" content="Terms of use for Tech Playground's free interactive technology learning platform."/>`);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Terms of Use - Tech Playground</title>`);
		});
	});
	$$renderer.push(`<div class="min-h-screen bg-slate-950 text-white antialiased">`);
	PublicNavigation($$renderer, {});
	$$renderer.push(`<!----> <main class="mx-auto max-w-3xl space-y-6 px-4 pt-28 pb-20 sm:px-6 lg:px-8"><p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Terms of Use</p> <h1 class="text-3xl font-black tracking-tight uppercase sm:text-4xl">Educational &amp; Responsible Use</h1> <div class="space-y-4 text-sm leading-relaxed text-slate-300"><p>Tech Playground is provided for free educational exploration, experimentation, and skill
        development across Programming, Artificial Intelligence, Data Science, and Cybersecurity.</p> <p>All cybersecurity exercises on Tech Playground are strictly defensive and educational. They
        are intended solely to help learners protect accounts, recognise threats, and understand
        foundational security principles responsibly.</p> <p>Platform content, visual laboratories, and features continue to evolve as new technology
        worlds are added.</p></div></main> `);
	PublicFooter($$renderer, {});
	$$renderer.push(`<!----></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map