import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work-together-D1ZFSC5T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPTIONS = [
	{
		kicker: "Option 01",
		title: "Full-time leadership",
		body: "Steve is open to FTE roles leading marketing operations, growth, or demand generation, remote-first or hybrid from Cincinnati. The record behind the hire: fourteen years across SaaS, marketplaces, and enterprise tech, currently Head of Marketing Operations at Launch by NTT DATA, running global demand programs on $8M+ budgets with $350M+ in pipeline generated, and a founder run at Tixxy that reached $1M+ ARR in its first year before it.",
		fit: "Fits companies hiring a senior marketing leader to own the growth engine full-time: the positioning, the demand, and the operating system that makes both measurable.",
		cta: "Start the conversation",
		to: "/contact"
	},
	{
		kicker: "Option 02",
		title: "Fractional marketing leadership",
		body: "A senior marketing leader embedded with your team part-time: positioning, demand, and the operating system behind both, owned end to end. This is the seat held at Amify, where a company-wide repositioning produced $6M in incremental revenue.",
		fit: "Fits growth-stage companies that need senior marketing leadership before a full-time hire makes sense.",
		cta: "Start the conversation",
		to: "/contact"
	},
	{
		kicker: "Option 03",
		title: "Advisory and audits",
		body: "A defined engagement against one hard problem: a pipeline that is not converting, a go-to-market motion that needs diagnosis, or a funnel that needs an outside operator's read. Advisory work with early to mid stage ventures is ongoing, and the SPIIX GTM audit is the productized version.",
		fit: "Fits founders and marketing leaders who need a diagnosis and a plan before committing to a larger engagement.",
		cta: "Start the conversation",
		to: "/contact"
	}
];
var PROOF = [
	{
		company: "Launch by NTT DATA",
		role: "Head of Marketing Operations",
		result: "$350M+ pipeline · 4:1 ROI across digital demand"
	},
	{
		company: "Amify",
		role: "Fractional VP of Marketing",
		result: "$6M incremental revenue from a company-wide repositioning"
	},
	{
		company: "Dotloop",
		role: "Marketing Operations, startup stage",
		result: "400%+ user growth through the acquisition by Zillow Group"
	},
	{
		company: "Tixxy",
		role: "Founder & Head of Growth",
		result: "$1M+ ARR in year one, positioned for acquisition"
	}
];
function WorkTogetherPage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "work-together" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Work together" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Three ways in, depending on the problem. Every one of them starts the same way: a direct conversation, no form and no funnel." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-subnav",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work",
									children: "The work record"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/experience",
									children: "Career history"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quotes",
									children: "Quotes"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-options core-reveal",
					children: OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "core-option",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "core-option-kicker",
								children: o.kicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: o.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: o.body }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: o.fit }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: o.to,
								className: "core-textlink",
								children: [o.cta, " →"]
							})
						]
					}, o.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: "The record behind the offer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-record",
							children: PROOF.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-record-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-company",
									children: r.company
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-role",
									children: r.role
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-record-result",
									children: r.result
								})]
							}, r.company))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/work",
							className: "core-textlink",
							children: "Full work record →"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "How it starts"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "core-prose",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "It starts with a direct conversation: the problem in plain terms and the constraints on the table. Then a straight read on fit, including when the fit is not there. Then a defined scope, so the work, the timeline, and the measure of success are agreed before anything begins." })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-work-close core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Not sure which shape fits? Say what the problem is in plain terms and you will get a straight answer about whether it is a fit, including when it is not." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "core-textlink",
						children: "Go to contact →"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { WorkTogetherPage as component };
