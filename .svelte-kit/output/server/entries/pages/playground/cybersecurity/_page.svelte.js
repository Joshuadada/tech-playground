import { s as head } from "../../../../chunks/server.js";
import { t as Shield_check } from "../../../../chunks/shield-check.js";
import { t as Book_open } from "../../../../chunks/book-open.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { t as navigationStore } from "../../../../chunks/navigation.svelte.js";
import { t as PageHeader } from "../../../../chunks/PageHeader.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as Button } from "../../../../chunks/Button.js";
import { t as CyberLabWidget } from "../../../../chunks/CyberLabWidget.js";
// src/lib/features/cybersecurity/CyberPlaygroundView.svelte
function CyberPlaygroundView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "warning",
					children: ($$renderer) => {
						Shield_check($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Defensive Safety Lab`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => navigationStore.navigateToDomainLesson("cybersecurity", "cyber-1-passwords"),
					children: ($$renderer) => {
						Book_open($$renderer, { class: "h-3.5 w-3.5 text-amber-700" });
						$$renderer.push(`<!----> <span>Cybersecurity Lessons</span> `);
						Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Cybersecurity & Digital Safety Lab",
				description: "Practise defensive security safely in your browser: measure sample password entropy, unmask phishing clues, and test symmetric encryption keys.",
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> `);
		CyberLabWidget($$renderer, { initialTool: "password" });
		$$renderer.push(`<!----></div>`);
	});
}
// src/routes/playground/cybersecurity/+page.svelte
function _page($$renderer) {
	head("1edcf8m", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Cybersecurity &amp; Digital Safety Lab | Tech Playground</title>`);
		});
	});
	CyberPlaygroundView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map