export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["favicon.svg","icons.svg","images/characters/character-aida-portrait.jpg","images/characters/character-byte-portrait.jpg","images/characters/character-pixel-portrait.jpg","images/characters/character-shield-portrait.jpg","images/hero-academy-bg.jpg","images/nexus-hero-city.jpg"]),
	mime_types: {".svg":"image/svg+xml",".jpg":"image/jpeg"},
	client: {start:"_app/immutable/entry/start.DVZL4gjd.js",app:"_app/immutable/entry/app.BIv2E8ql.js",imports:["_app/immutable/entry/start.DVZL4gjd.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/BSZzscSB.js","_app/immutable/chunks/NIfJjPg1.js","_app/immutable/chunks/SuGREHb1.js","_app/immutable/chunks/Bbkvzshl.js","_app/immutable/chunks/CP050kd3.js","_app/immutable/chunks/DZuz26Vu.js","_app/immutable/entry/app.BIv2E8ql.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js')),
		__memo(() => import('./nodes/9.js')),
		__memo(() => import('./nodes/10.js')),
		__memo(() => import('./nodes/11.js')),
		__memo(() => import('./nodes/12.js')),
		__memo(() => import('./nodes/13.js')),
		__memo(() => import('./nodes/14.js')),
		__memo(() => import('./nodes/15.js')),
		__memo(() => import('./nodes/16.js')),
		__memo(() => import('./nodes/17.js')),
		__memo(() => import('./nodes/18.js')),
		__memo(() => import('./nodes/19.js')),
		__memo(() => import('./nodes/20.js')),
		__memo(() => import('./nodes/21.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/about",
			pattern: /^\/about\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/api/health",
			pattern: /^\/api\/health\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/api/health/_server.ts.js'))
		},
		{
			id: "/dashboard/passport",
			pattern: /^\/dashboard\/passport\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/dashboard/progress",
			pattern: /^\/dashboard\/progress\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/explore",
			pattern: /^\/explore\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/home",
			pattern: /^\/home\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/learn",
			pattern: /^\/learn\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/learn/[domain]",
			pattern: /^\/learn\/([^/]+?)\/?$/,
			params: [{"name":"domain","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/learn/[domain]/[course]/[lesson]",
			pattern: /^\/learn\/([^/]+?)\/([^/]+?)\/([^/]+?)\/?$/,
			params: [{"name":"domain","optional":false,"rest":false,"chained":false},{"name":"course","optional":false,"rest":false,"chained":false},{"name":"lesson","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 10 },
			endpoint: null
		},
		{
			id: "/playground",
			pattern: /^\/playground\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 11 },
			endpoint: null
		},
		{
			id: "/playground/ai/neural-network-explorer",
			pattern: /^\/playground\/ai\/neural-network-explorer\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 12 },
			endpoint: null
		},
		{
			id: "/playground/ai/training-lab",
			pattern: /^\/playground\/ai\/training-lab\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 13 },
			endpoint: null
		},
		{
			id: "/playground/ai/visual-ai-builder",
			pattern: /^\/playground\/ai\/visual-ai-builder\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 14 },
			endpoint: null
		},
		{
			id: "/playground/cybersecurity",
			pattern: /^\/playground\/cybersecurity\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 15 },
			endpoint: null
		},
		{
			id: "/playground/data",
			pattern: /^\/playground\/data\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 16 },
			endpoint: null
		},
		{
			id: "/playground/programming",
			pattern: /^\/playground\/programming\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 17 },
			endpoint: null
		},
		{
			id: "/privacy",
			pattern: /^\/privacy\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 18 },
			endpoint: null
		},
		{
			id: "/projects",
			pattern: /^\/projects\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 19 },
			endpoint: null
		},
		{
			id: "/projects/[projectSlug]",
			pattern: /^\/projects\/([^/]+?)\/?$/,
			params: [{"name":"projectSlug","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 20 },
			endpoint: null
		},
		{
			id: "/terms",
			pattern: /^\/terms\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 21 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
