import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/folder-kanban.svelte
var __iconData = {
	"name": "folder-kanban",
	"size": 24,
	"node": [
		["path", { "d": "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }],
		["path", { "d": "M8 10v4" }],
		["path", { "d": "M12 10v2" }],
		["path", { "d": "M16 10v6" }]
	]
};
__iconData.node;
function Folder_kanban($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Folder_kanban as t };

//# sourceMappingURL=folder-kanban.js.map