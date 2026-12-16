import { i as derived, s as head } from "../../../../chunks/server.js";
import { t as Code_xml } from "../../../../chunks/code-xml.js";
import { t as Book_open } from "../../../../chunks/book-open.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { t as navigationStore } from "../../../../chunks/navigation.svelte.js";
import { t as PageHeader } from "../../../../chunks/PageHeader.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as Button } from "../../../../chunks/Button.js";
import { t as ProgrammingLabWidget } from "../../../../chunks/ProgrammingLabWidget.js";
// src/lib/features/programming/ProgrammingPlaygroundView.svelte
function ProgrammingPlaygroundView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const starterPresetId = derived(() => {
			const prompt = navigationStore.labStarterPrompt;
			if (prompt && prompt.startsWith("preset:")) return prompt.replace("preset:", "");
			return "savings-goal";
		});
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						Code_xml($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Interactive Code Lab`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => navigationStore.navigateToDomainLesson("programming", "prog-1-algorithms"),
					children: ($$renderer) => {
						Book_open($$renderer, { class: "h-3.5 w-3.5 text-teal-600" });
						$$renderer.push(`<!----> <span>Programming Lessons</span> `);
						Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Programming Playground",
				description: "Experiment with real programming logic. Adjust inputs, step through instructions one line at a time, watch live memory update, and inspect equivalent JavaScript code.",
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> `);
		ProgrammingLabWidget($$renderer, {
			initialPresetId: starterPresetId(),
			showPresetSelector: true
		});
		$$renderer.push(`<!----></div>`);
	});
}
// src/routes/playground/programming/+page.svelte
function _page($$renderer) {
	head("twng18", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Programming Playground | Tech Playground</title>`);
		});
	});
	ProgrammingPlaygroundView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map