import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/lock.svelte
var __iconData = {
	"name": "lock",
	"size": 24,
	"node": [["rect", {
		"width": "18",
		"height": "11",
		"x": "3",
		"y": "11",
		"rx": "2",
		"ry": "2"
	}], ["path", { "d": "M7 11V7a5 5 0 0 1 10 0v4" }]]
};
__iconData.node;
function Lock($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Lock as t };

//# sourceMappingURL=lock.js.map