import { s as head } from "../../../../chunks/server.js";
import { t as Database } from "../../../../chunks/database.js";
import { t as Book_open } from "../../../../chunks/book-open.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { t as navigationStore } from "../../../../chunks/navigation.svelte.js";
import { t as PageHeader } from "../../../../chunks/PageHeader.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as Button } from "../../../../chunks/Button.js";
import { t as DataLabWidget } from "../../../../chunks/DataLabWidget.js";
// src/lib/features/data-science/DataPlaygroundView.svelte
function DataPlaygroundView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Database($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Interactive Data Lab`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => navigationStore.navigateToDomainLesson("data-science", "data-1-tables"),
					children: ($$renderer) => {
						Book_open($$renderer, { class: "h-3.5 w-3.5 text-sky-600" });
						$$renderer.push(`<!----> <span>Data Lessons</span> `);
						Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Data & SQL Playground",
				description: "Filter and sort structured tables, explore live summary statistics and bar charts, and execute real browser-based SQL queries.",
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> `);
		DataLabWidget($$renderer, { initialMode: "sql" });
		$$renderer.push(`<!----></div>`);
	});
}
// src/routes/playground/data/+page.svelte
function _page($$renderer) {
	head("3admct", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Data &amp; SQL Playground | Tech Playground</title>`);
		});
	});
	DataPlaygroundView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map