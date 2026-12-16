import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/code-xml.svelte
var __iconData = {
	"name": "code-xml",
	"size": 24,
	"node": [
		["path", { "d": "m18 16 4-4-4-4" }],
		["path", { "d": "m6 8-4 4 4 4" }],
		["path", { "d": "m14.5 4-5 16" }]
	],
	"aliases": ["code-2"]
};
__iconData.node;
function Code_xml($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Code_xml as t };

//# sourceMappingURL=code-xml.js.map