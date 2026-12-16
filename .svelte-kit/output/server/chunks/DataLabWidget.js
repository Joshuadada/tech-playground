import { i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, t as attr_class, u as stringify, y as escape_html } from "./server.js";
import { t as Database } from "./database.js";
import { t as Icon } from "./Icon.js";
import { t as Chart_column } from "./chart-column.js";
import { t as Play } from "./play.js";
import { t as Circle_check } from "./circle-check.js";
import { t as progressStore } from "./progress.svelte.js";
import { t as Button } from "./Button.js";
import { t as Badge } from "./Badge.js";
// node_modules/@lucide/svelte/dist/icons/arrow-up-down.svelte
var __iconData$2 = {
	"name": "arrow-up-down",
	"size": 24,
	"node": [
		["path", { "d": "m21 16-4 4-4-4" }],
		["path", { "d": "M17 20V4" }],
		["path", { "d": "m3 8 4-4 4 4" }],
		["path", { "d": "M7 4v16" }]
	]
};
__iconData$2.node;
function Arrow_up_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/circle-exclamation-point.svelte
var __iconData$1 = {
	"name": "circle-exclamation-point",
	"size": 24,
	"node": [
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}],
		["line", {
			"x1": "12",
			"x2": "12",
			"y1": "8",
			"y2": "12"
		}],
		["line", {
			"x1": "12",
			"x2": "12.01",
			"y1": "16",
			"y2": "16"
		}]
	],
	"aliases": ["alert-circle", "circle-alert"]
};
__iconData$1.node;
function Circle_exclamation_point($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/search.svelte
var __iconData = {
	"name": "search",
	"size": 24,
	"node": [["path", { "d": "m21 21-4.34-4.34" }], ["circle", {
		"cx": "11",
		"cy": "11",
		"r": "8"
	}]]
};
__iconData.node;
function Search($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/engines/data/sql-engine.ts
var SAMPLE_DATASETS = [{
	id: "african_cities",
	tableName: "cities",
	title: "African Cities Tech & Climate Snapshot",
	description: "Educational sample table comparing regional cities across sunlight hours, average temperature, and tech ecosystem index.",
	columns: [
		{
			key: "city",
			label: "City",
			type: "string"
		},
		{
			key: "country",
			label: "Country",
			type: "string"
		},
		{
			key: "region",
			label: "Region",
			type: "string"
		},
		{
			key: "solar_hours",
			label: "Solar Hours/Yr",
			type: "number",
			unit: "hrs"
		},
		{
			key: "avg_temp_c",
			label: "Avg Temp",
			type: "number",
			unit: "°C"
		},
		{
			key: "tech_hub_score",
			label: "Tech Hub Score",
			type: "number",
			unit: "/100"
		}
	],
	rows: [
		{
			city: "Lagos",
			country: "Nigeria",
			region: "West",
			solar_hours: 1920,
			avg_temp_c: 27,
			tech_hub_score: 91
		},
		{
			city: "Nairobi",
			country: "Kenya",
			region: "East",
			solar_hours: 2490,
			avg_temp_c: 19,
			tech_hub_score: 88
		},
		{
			city: "Kigali",
			country: "Rwanda",
			region: "East",
			solar_hours: 2150,
			avg_temp_c: 21,
			tech_hub_score: 82
		},
		{
			city: "Accra",
			country: "Ghana",
			region: "West",
			solar_hours: 2380,
			avg_temp_c: 27,
			tech_hub_score: 79
		},
		{
			city: "Cape Town",
			country: "South Africa",
			region: "South",
			solar_hours: 3090,
			avg_temp_c: 17,
			tech_hub_score: 90
		},
		{
			city: "Cairo",
			country: "Egypt",
			region: "North",
			solar_hours: 3450,
			avg_temp_c: 22,
			tech_hub_score: 86
		},
		{
			city: "Abuja",
			country: "Nigeria",
			region: "West",
			solar_hours: 2620,
			avg_temp_c: 26,
			tech_hub_score: 76
		},
		{
			city: "Dakar",
			country: "Senegal",
			region: "West",
			solar_hours: 2980,
			avg_temp_c: 25,
			tech_hub_score: 75
		}
	],
	starterQueries: [
		{
			label: "All Cities",
			sql: "SELECT * FROM cities"
		},
		{
			label: "West African Cities",
			sql: "SELECT city, country, tech_hub_score FROM cities WHERE region = 'West' ORDER BY tech_hub_score DESC"
		},
		{
			label: "Top 3 Sunniest",
			sql: "SELECT city, country, solar_hours FROM cities ORDER BY solar_hours DESC LIMIT 3"
		},
		{
			label: "Tech Score > 85",
			sql: "SELECT city, tech_hub_score FROM cities WHERE tech_hub_score > 85 ORDER BY tech_hub_score DESC"
		}
	]
}, {
	id: "student_study",
	tableName: "study_logs",
	title: "Student Study Habits (Sample Dataset)",
	description: "Synthetic educational records exploring weekly study hours, sleep hours, and quiz scores across subjects.",
	columns: [
		{
			key: "student",
			label: "Student",
			type: "string"
		},
		{
			key: "subject",
			label: "Subject",
			type: "string"
		},
		{
			key: "study_hours",
			label: "Study Hours",
			type: "number",
			unit: "hrs"
		},
		{
			key: "sleep_hours",
			label: "Sleep Hours",
			type: "number",
			unit: "hrs"
		},
		{
			key: "quiz_score",
			label: "Quiz Score",
			type: "number",
			unit: "%"
		}
	],
	rows: [
		{
			student: "Chidi",
			subject: "Math",
			study_hours: 6,
			sleep_hours: 8,
			quiz_score: 88
		},
		{
			student: "Zainab",
			subject: "Computing",
			study_hours: 7,
			sleep_hours: 8,
			quiz_score: 94
		},
		{
			student: "Tunde",
			subject: "Physics",
			study_hours: 3,
			sleep_hours: 6,
			quiz_score: 64
		},
		{
			student: "Amina",
			subject: "Computing",
			study_hours: 5,
			sleep_hours: 7,
			quiz_score: 85
		},
		{
			student: "Kofi",
			subject: "Math",
			study_hours: 4,
			sleep_hours: 8,
			quiz_score: 76
		},
		{
			student: "Ngozi",
			subject: "Physics",
			study_hours: 6,
			sleep_hours: 7,
			quiz_score: 82
		},
		{
			student: "Bola",
			subject: "Computing",
			study_hours: 2,
			sleep_hours: 5,
			quiz_score: 58
		},
		{
			student: "Lina",
			subject: "Math",
			study_hours: 8,
			sleep_hours: 8,
			quiz_score: 96
		}
	],
	starterQueries: [
		{
			label: "All Logs",
			sql: "SELECT * FROM study_logs"
		},
		{
			label: "Top 3 Quiz Scores",
			sql: "SELECT student, subject, quiz_score FROM study_logs ORDER BY quiz_score DESC LIMIT 3"
		},
		{
			label: "Computing Students",
			sql: "SELECT student, study_hours, quiz_score FROM study_logs WHERE subject = 'Computing'"
		},
		{
			label: "Score >= 85",
			sql: "SELECT student, study_hours, quiz_score FROM study_logs WHERE quiz_score >= 85 ORDER BY quiz_score DESC"
		}
	]
}];
function getDatasetById(id) {
	return SAMPLE_DATASETS.find((d) => d.id === id) ?? SAMPLE_DATASETS[0];
}
function computeColumnStats(rows, columnKey) {
	const nums = rows.map((r) => r[columnKey]).filter((v) => typeof v === "number" && !Number.isNaN(v));
	if (nums.length === 0) return {
		count: 0,
		mean: 0,
		min: 0,
		max: 0
	};
	const sum = nums.reduce((acc, n) => acc + n, 0);
	return {
		count: nums.length,
		mean: Math.round(sum / nums.length * 10) / 10,
		min: Math.min(...nums),
		max: Math.max(...nums)
	};
}
function executeSqlQuery(sqlInput, dataset) {
	const cleaned = sqlInput.trim().replace(/;+$/, "").replace(/\s+/g, " ");
	if (!cleaned) return {
		ok: false,
		error: "Please enter a SQL query, such as: SELECT * FROM " + dataset.tableName
	};
	const match = cleaned.match(/^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+WHERE\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(=|!=|>=|<=|>|<)\s*(.+?))?(?:\s+ORDER\s+BY\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
	if (!match) return {
		ok: false,
		error: `Could not parse SQL. Use: SELECT <columns or *> FROM ${dataset.tableName} [WHERE col op value] [ORDER BY col ASC|DESC] [LIMIT n]`
	};
	const [, rawCols, tableName, whereCol, whereOp, rawWhereVal, orderCol, orderDir, rawLimit] = match;
	if (tableName.toLowerCase() !== dataset.tableName.toLowerCase()) return {
		ok: false,
		error: `Unknown table "${tableName}". The active table is "${dataset.tableName}".`
	};
	const validColKeys = dataset.columns.map((c) => c.key);
	let selectedCols;
	if (rawCols.trim() === "*") selectedCols = [...validColKeys];
	else {
		selectedCols = rawCols.split(",").map((s) => s.trim()).filter(Boolean);
		const invalid = selectedCols.find((c) => !validColKeys.includes(c));
		if (invalid) return {
			ok: false,
			error: `Unknown column "${invalid}". Available columns: ${validColKeys.join(", ")}.`
		};
	}
	let workingRows = [...dataset.rows];
	if (whereCol && whereOp && rawWhereVal !== void 0) {
		if (!validColKeys.includes(whereCol)) return {
			ok: false,
			error: `Unknown WHERE column "${whereCol}". Available columns: ${validColKeys.join(", ")}.`
		};
		const trimmedVal = rawWhereVal.trim();
		const parsedVal = trimmedVal.startsWith("'") && trimmedVal.endsWith("'") || trimmedVal.startsWith("\"") && trimmedVal.endsWith("\"") ? trimmedVal.slice(1, -1) : !Number.isNaN(Number(trimmedVal)) ? Number(trimmedVal) : trimmedVal;
		workingRows = workingRows.filter((row) => {
			const cell = row[whereCol];
			if (cell === void 0) return false;
			if (typeof parsedVal === "string" && typeof cell === "string") {
				const a = cell.toLowerCase();
				const b = parsedVal.toLowerCase();
				if (whereOp === "=") return a === b;
				if (whereOp === "!=") return a !== b;
				return false;
			}
			const cn = Number(cell);
			const pn = Number(parsedVal);
			switch (whereOp) {
				case "=": return cn === pn;
				case "!=": return cn !== pn;
				case ">": return cn > pn;
				case ">=": return cn >= pn;
				case "<": return cn < pn;
				case "<=": return cn <= pn;
				default: return false;
			}
		});
	}
	if (orderCol) {
		if (!validColKeys.includes(orderCol)) return {
			ok: false,
			error: `Unknown ORDER BY column "${orderCol}". Available columns: ${validColKeys.join(", ")}.`
		};
		const dir = orderDir?.toUpperCase() === "DESC" ? -1 : 1;
		workingRows.sort((a, b) => {
			const av = a[orderCol];
			const bv = b[orderCol];
			if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
			return String(av).localeCompare(String(bv)) * dir;
		});
	}
	if (rawLimit) {
		const limitNum = Math.max(0, parseInt(rawLimit, 10));
		workingRows = workingRows.slice(0, limitNum);
	}
	const projectedRows = workingRows.map((row) => {
		const projected = {};
		for (const col of selectedCols) projected[col] = row[col];
		return projected;
	});
	return {
		ok: true,
		columns: selectedCols,
		rows: projectedRows,
		rowCount: projectedRows.length,
		summary: `Returned ${projectedRows.length} ${projectedRows.length === 1 ? "row" : "rows"} from "${dataset.tableName}".`
	};
}
// src/lib/features/data-science/DataLabWidget.svelte
function DataLabWidget($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { initialMode = "table" } = $$props;
		let selectedDatasetId = "african_cities";
		let searchFilter = "";
		let sortCol = null;
		let selectedMetricKey = "tech_hub_score";
		let sqlText = "";
		let sqlResponse = null;
		const dataset = derived(() => getDatasetById(selectedDatasetId));
		const numericCols = derived(() => dataset().columns.filter((c) => c.type === "number"));
		const labelColKey = derived(() => dataset().columns[0].key);
		const filteredAndSortedRows = derived(() => {
			const q = searchFilter.trim().toLowerCase();
			return dataset().rows.filter((row) => {
				if (!q) return true;
				return Object.values(row).some((val) => String(val).toLowerCase().includes(q));
			});
		});
		const metricStats = derived(() => computeColumnStats(filteredAndSortedRows(), selectedMetricKey));
		const metricCol = derived(() => dataset().columns.find((c) => c.key === selectedMetricKey) ?? numericCols()[0]);
		const maxBarValue = derived(() => Math.max(1, metricStats().max));
		function handleRunSql() {
			const result = executeSqlQuery(sqlText, dataset());
			sqlResponse = result;
			if (result.ok) progressStore.earnAchievement("sql-navigator");
		}
		$$renderer.push(`<div class="space-y-6"><div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5"><div class="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
		const each_array = ensure_array_like(SAMPLE_DATASETS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let ds = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${selectedDatasetId === ds.id ? "border-sky-600 bg-sky-600 text-white shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50"}`)}>`);
			Database($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>${escape_html(ds.title)}</span></button>`);
		}
		$$renderer.push(`<!--]--></div> <div class="relative w-full md:w-64">`);
		Search($$renderer, { class: "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" });
		$$renderer.push(`<!----> <label for="data-table-search" class="sr-only">Filter table rows</label> <input id="data-table-search" type="search"${attr("value", searchFilter)} placeholder="Filter rows (e.g. Nigeria)..." class="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-9 text-xs text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"/></div></div> <p class="mt-2.5 text-xs text-slate-600">${escape_html(dataset().description)}</p></div> <div class="grid grid-cols-1 gap-5 lg:grid-cols-12"><div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4"><div class="flex items-center justify-between gap-2"><h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Summary Statistics</h3> `);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				$$renderer.push(`<!---->${escape_html(filteredAndSortedRows().length)} rows`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <div><label for="metric-select" class="block text-xs font-semibold text-slate-700">Numeric Metric</label> `);
		$$renderer.select({
			id: "metric-select",
			value: selectedMetricKey,
			onchange: () => progressStore.earnAchievement("data-detective"),
			class: "mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array_1 = ensure_array_like(numericCols());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let col = each_array_1[$$index_1];
				$$renderer.option({ value: col.key }, ($$renderer) => {
					$$renderer.push(`${escape_html(col.label)} (${escape_html(col.unit ?? "value")})`);
				});
			}
			$$renderer.push(`<!--]-->`);
		});
		$$renderer.push(`</div> <div class="grid grid-cols-2 gap-2.5 pt-1"><div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Mean (Avg)</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-sky-700">${escape_html(metricStats().mean)}</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Count</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">${escape_html(metricStats().count)}</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Minimum</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-800">${escape_html(metricStats().min)}</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Maximum</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-emerald-700">${escape_html(metricStats().max)}</p></div></div></div> <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-8"><div class="mb-3 flex items-center justify-between gap-2"><div class="flex items-center gap-2">`);
		Chart_column($$renderer, { class: "h-4 w-4 text-sky-600" });
		$$renderer.push(`<!----> <h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Live Chart: ${escape_html(metricCol()?.label ?? selectedMetricKey)}</h3></div> <span class="text-[11px] text-slate-500">Zero-baseline comparison</span></div> `);
		if (filteredAndSortedRows().length > 0) {
			$$renderer.push(`<!--[0--><div class="space-y-2.5" role="img"${attr("aria-label", `Bar chart of ${metricCol()?.label ?? selectedMetricKey}`)}><!--[-->`);
			const each_array_2 = ensure_array_like(filteredAndSortedRows());
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let row = each_array_2[$$index_2];
				const val = Number(row[selectedMetricKey] ?? 0);
				const pct = Math.max(4, Math.round(val / maxBarValue() * 100));
				$$renderer.push(`<div class="grid grid-cols-12 items-center gap-2 text-xs"><span class="col-span-3 truncate font-semibold text-slate-700 sm:col-span-2">${escape_html(row[labelColKey()])}</span> <div class="col-span-7 h-6 overflow-hidden rounded-lg bg-slate-100 sm:col-span-8"><div class="flex h-full items-center rounded-lg bg-sky-600 px-2 text-[11px] font-bold text-white transition-all duration-300"${attr_style(`width: ${stringify(pct)}%`)}>`);
				if (pct > 22) $$renderer.push(`<!--[0--><span>${escape_html(val)}</span>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div></div> <span class="col-span-2 text-right font-mono font-bold text-slate-800">${escape_html(val)}${escape_html(metricCol()?.unit ? ` ${metricCol().unit}` : "")}</span></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push(`<!--[-1--><p class="py-8 text-center text-xs text-slate-500">No rows match your current filter.</p>`);
		$$renderer.push(`<!--]--></div></div> <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"><div class="overflow-x-auto"><table class="w-full border-collapse text-left text-xs"><caption class="border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-left font-bold text-slate-800">Table: <code class="font-mono text-sky-700">${escape_html(dataset().tableName)}</code> (click column headers to sort)</caption><thead><tr class="border-b border-slate-200 bg-slate-50 text-slate-600"><!--[-->`);
		const each_array_3 = ensure_array_like(dataset().columns);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let col = each_array_3[$$index_3];
			$$renderer.push(`<th scope="col"${attr("aria-sort", sortCol === col.key ? "descending" : "none")} class="px-4 py-3 font-semibold"><button type="button" class="inline-flex items-center gap-1.5 text-left hover:text-sky-700 focus-visible:underline focus-visible:outline-none"><span>${escape_html(col.label)}</span> `);
			Arrow_up_down($$renderer, { class: "h-3 w-3 text-slate-400" });
			$$renderer.push(`<!----></button></th>`);
		}
		$$renderer.push(`<!--]--></tr></thead><tbody class="divide-y divide-slate-100"><!--[-->`);
		const each_array_4 = ensure_array_like(filteredAndSortedRows());
		for (let idx = 0, $$length = each_array_4.length; idx < $$length; idx++) {
			let row = each_array_4[idx];
			$$renderer.push(`<tr class="hover:bg-sky-50/40"><!--[-->`);
			const each_array_5 = ensure_array_like(dataset().columns);
			for (let $$index_4 = 0, $$length = each_array_5.length; $$index_4 < $$length; $$index_4++) {
				let col = each_array_5[$$index_4];
				$$renderer.push(`<td${attr_class(`px-4 py-2.5 text-slate-700 ${col.type === "number" ? "font-mono font-semibold text-slate-900" : ""}`)}>${escape_html(row[col.key])}</td>`);
			}
			$$renderer.push(`<!--]--></tr>`);
		}
		$$renderer.push(`<!--]--></tbody></table></div></div> <section aria-labelledby="sql-sandbox-heading"${attr_class(`rounded-2xl border ${initialMode === "sql" ? "border-sky-300 ring-1 ring-sky-200" : "border-slate-200"} bg-white p-5 shadow-2xs space-y-4`)}><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 id="sql-sandbox-heading" class="text-sm font-bold text-slate-900">Interactive SQL Query Runner</h3> <p class="text-xs text-slate-600">Query table <code class="font-mono font-semibold text-sky-700">${escape_html(dataset().tableName)}</code> using <code class="font-mono">SELECT</code>, <code class="font-mono">WHERE</code>, <code class="font-mono">ORDER BY</code>, and <code class="font-mono">LIMIT</code>.</p></div> `);
		Button($$renderer, {
			variant: "primary",
			size: "sm",
			onclick: handleRunSql,
			ariaLabel: "Run SQL Query",
			children: ($$renderer) => {
				Play($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!----> <span>Run SQL Query</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] font-semibold text-slate-500">Try starter queries:</span> <!--[-->`);
		const each_array_6 = ensure_array_like(dataset().starterQueries);
		for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
			let starter = each_array_6[$$index_6];
			$$renderer.push(`<button type="button" class="rounded-full border border-sky-200 bg-sky-50/70 px-3 py-1 text-[11px] font-semibold text-sky-800 transition-colors hover:bg-sky-100">${escape_html(starter.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div> <div><label for="sql-editor-input" class="sr-only">SQL query input</label> <textarea id="sql-editor-input" rows="2" class="w-full rounded-xl border border-slate-300 bg-slate-950 p-3 font-mono text-xs text-sky-200 focus:border-sky-500 focus:outline-none">`);
		const $$body = escape_html(sqlText);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea></div> `);
		if (sqlResponse) {
			$$renderer.push("<!--[0-->");
			if (sqlResponse.ok) {
				$$renderer.push(`<!--[0--><div class="space-y-3" role="status" aria-live="polite"><div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">`);
				Circle_check($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----> <span>${escape_html(sqlResponse.summary)}</span></div> `);
				if (sqlResponse.rows.length > 0) {
					$$renderer.push(`<!--[0--><div class="overflow-x-auto rounded-xl border border-emerald-200"><table class="w-full border-collapse text-left text-xs"><thead class="bg-emerald-50 text-emerald-900"><tr><!--[-->`);
					const each_array_7 = ensure_array_like(sqlResponse.columns);
					for (let $$index_7 = 0, $$length = each_array_7.length; $$index_7 < $$length; $$index_7++) {
						let col = each_array_7[$$index_7];
						$$renderer.push(`<th scope="col" class="px-3.5 py-2 font-mono font-bold">${escape_html(col)}</th>`);
					}
					$$renderer.push(`<!--]--></tr></thead><tbody class="divide-y divide-slate-100 bg-white"><!--[-->`);
					const each_array_8 = ensure_array_like(sqlResponse.rows);
					for (let i = 0, $$length = each_array_8.length; i < $$length; i++) {
						let r = each_array_8[i];
						$$renderer.push(`<tr><!--[-->`);
						const each_array_9 = ensure_array_like(sqlResponse.columns);
						for (let $$index_8 = 0, $$length = each_array_9.length; $$index_8 < $$length; $$index_8++) {
							let col = each_array_9[$$index_8];
							$$renderer.push(`<td class="px-3.5 py-2 font-mono text-slate-800">${escape_html(r[col])}</td>`);
						}
						$$renderer.push(`<!--]--></tr>`);
					}
					$$renderer.push(`<!--]--></tbody></table></div>`);
				} else $$renderer.push(`<!--[-1--><p class="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">Query succeeded, but 0 rows matched your WHERE condition. Try adjusting your threshold!</p>`);
				$$renderer.push(`<!--]--></div>`);
			} else {
				$$renderer.push(`<!--[-1--><div role="alert" class="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">`);
				Circle_exclamation_point($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-red-600" });
				$$renderer.push(`<!----> <span>${escape_html(sqlResponse.error)}</span></div>`);
			}
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></section></div>`);
	});
}
export { DataLabWidget as t };

//# sourceMappingURL=DataLabWidget.js.map