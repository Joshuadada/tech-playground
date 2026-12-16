import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/network.svelte
var __iconData = {
	"name": "network",
	"size": 24,
	"node": [
		["rect", {
			"x": "16",
			"y": "16",
			"width": "6",
			"height": "6",
			"rx": "1"
		}],
		["rect", {
			"x": "2",
			"y": "16",
			"width": "6",
			"height": "6",
			"rx": "1"
		}],
		["rect", {
			"x": "9",
			"y": "2",
			"width": "6",
			"height": "6",
			"rx": "1"
		}],
		["path", { "d": "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" }],
		["path", { "d": "M12 12V8" }]
	]
};
__iconData.node;
function Network($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Network as t };

//# sourceMappingURL=network.js.map