import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/database.svelte
var __iconData = {
	"name": "database",
	"size": 24,
	"node": [
		["ellipse", {
			"cx": "12",
			"cy": "5",
			"rx": "9",
			"ry": "3"
		}],
		["path", { "d": "M3 5V19A9 3 0 0 0 21 19V5" }],
		["path", { "d": "M3 12A9 3 0 0 0 21 12" }]
	]
};
__iconData.node;
function Database($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Database as t };

//# sourceMappingURL=database.js.map