import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { a as portfolioProjects, r as featuredRecommendations } from "./resume-DID_2fwW.mjs";
import { t as CompanyKeep } from "./company-keep-D6N1KlYN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work-BYqgRcyG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RECORD = [
	{
		date: "2020 – Present",
		company: "Launch by NTT DATA",
		role: "Head of Marketing Operations & Global Integration Lead",
		result: "$350M+ pipeline across 5+ regions, execution velocity +25%, $25M+ in new revenue from ABM programs."
	},
	{
		date: "2020 – 2023",
		company: "Tixxy",
		role: "Founder & Head of Growth",
		result: "$1M+ ARR in year one, churn cut 25% before acquisition."
	},
	{
		date: "2021 – 2022",
		company: "Amify",
		role: "Fractional VP of Marketing",
		result: "$6M incremental revenue from a company-wide repositioning."
	},
	{
		date: "2020",
		company: "Buyside",
		role: "Director of Platform Growth",
		result: "Platform adoption up 50%, marketing efficiency up 30% on a rebuilt analytics layer."
	},
	{
		date: "2020",
		company: "Everything But The House",
		role: "Digital Growth Manager",
		result: "New-user growth of 50%, conversion up 30% on 20% less spend."
	},
	{
		date: "2019",
		company: "API Nation",
		role: "Head of Growth Marketing",
		result: "Inbound demand up 50%, campaign ROI up 45% through multi-touch attribution."
	},
	{
		date: "2017 – 2019",
		company: "Astronomer",
		role: "Director of Growth Experimentation",
		result: "60% more qualified leads, 30% higher funnel conversion."
	},
	{
		date: "2016 – 2017",
		company: "Inman News",
		role: "Director of Demand Generation",
		result: "Organic traffic up 70% through full-funnel content and technical SEO."
	},
	{
		date: "2009 – 2016",
		company: "Dotloop",
		role: "Marketing Operations Manager",
		result: "Built marketing infrastructure from the startup stage through hypergrowth to the Zillow acquisition."
	}
];
var PROJECTS = portfolioProjects.map((p) => ({
	company: p.company,
	title: p.title,
	metrics: p.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(" · ")
}));
var FEATURED_QUOTE = featuredRecommendations[0];
function WorkPage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "work" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Work" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A chronological record. Roles, scope, and the result that mattered." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-subnav",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/experience",
									children: "Full career history"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quotes",
									children: "Quotes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work-together",
									children: "Work together"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-work-list core-reveal",
					id: "experience",
					children: RECORD.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "core-work-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-work-date",
							children: r.date
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-work-main",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: r.company }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-work-role",
									children: r.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "core-work-result",
									children: r.result
								})
							]
						})]
					}, r.company))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyKeep, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					id: "projects",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: "Selected projects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-record",
							children: PROJECTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-record-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-company",
									children: p.company
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-role",
									children: p.title
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-result",
									children: p.metrics
								})]
							}, `${p.company}-${p.title}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/experience",
							className: "core-textlink",
							children: "Full career history →"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-testimonial core-reveal",
					id: "recommendations",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"“",
						FEATURED_QUOTE.quote.replaceAll(" — ", ", "),
						"”"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("cite", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: FEATURED_QUOTE.name }),
						" \xA0·\xA0 ",
						FEATURED_QUOTE.title
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/quotes",
						className: "core-textlink",
						children: "All quotes →"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-work-close core-reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The work moves through four levers in order: positioning that clarifies why you win, demand that creates real pipeline, operations that make execution repeatable, and measurement that shows what to do next. No lever works alone, and none is skipped." })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { WorkPage as component };
