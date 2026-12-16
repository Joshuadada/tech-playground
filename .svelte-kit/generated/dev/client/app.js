export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21')
];

export const server_loads = [];

export const dictionary = {
		"/": [2],
		"/about": [3],
		"/dashboard/passport": [4],
		"/dashboard/progress": [5],
		"/explore": [6],
		"/home": [7],
		"/learn": [8],
		"/learn/[domain]": [9],
		"/learn/[domain]/[course]/[lesson]": [10],
		"/playground": [11],
		"/playground/ai/neural-network-explorer": [12],
		"/playground/ai/training-lab": [13],
		"/playground/ai/visual-ai-builder": [14],
		"/playground/cybersecurity": [15],
		"/playground/data": [16],
		"/playground/programming": [17],
		"/privacy": [18],
		"/projects": [19],
		"/projects/[projectSlug]": [20],
		"/terms": [21]
	};

export const hooks = {
	handleError: (({ kind, error }) => { if (kind === 'unknown') { console.error(error); } }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export const get_error_template = () => import('../shared/error-template.js').then(m => m.default);