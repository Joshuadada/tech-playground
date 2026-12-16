import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/square.svelte
var __iconData = {
	"name": "square",
	"size": 24,
	"node": [["rect", {
		"width": "18",
		"height": "18",
		"x": "3",
		"y": "3",
		"rx": "2"
	}]]
};
__iconData.node;
function Square($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Square as t };

//# sourceMappingURL=square.js.map