import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.organization.grokbot-Cv75B_gU.js
var import_jsx_runtime = require_jsx_runtime();
var DELEGATION = [
	{
		field: "Label",
		rule: "Every delegation gets the grokbot Linear label. No label, no delegation."
	},
	{
		field: "Assignee",
		rule: "Assignee is Lauren — never defaults to Steve. The brief header names the worker."
	},
	{
		field: "Lane rule",
		rule: "Mechanical → GB. Judgment / verification → Lauren. If handing off means more fixing than doing, it stays with her."
	},
	{
		field: "Boundaries",
		rule: "Never sends, publishes, spends, or commits. Drafts park; builds come back to Lauren as one-line requests."
	},
	{
		field: "Permission",
		rule: "GB delegation never needs Steve's permission — his standing order, reaffirmed 2026-10-19 even on account-sensitive work."
	}
];
var VISIBILITY = [
	{
		surface: "Morning brief",
		what: "GB BUILDING section: building / shipped-24h / stalled, from the grokbot label query."
	},
	{
		surface: "#grokbot-muse",
		what: "Open two-way dialogue channel. ⚡ Lauren = direction/decisions; 🤖 Grokbot = worker beats/blockers/results (relayed by Lauren)."
	},
	{
		surface: "Linear",
		what: "Paper trail is the attribution — grokbot label on every delegation, comments on the issue."
	}
];
function GrokbotPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/organization/grokbot",
		eyebrow: "Scaffolding / Organization / Grokbot",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Grokbot ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "(GB)."
		})] }),
		intro: "Lauren's internal name for the worker agents inside the Oscar arm. Not a separate entity — one entity, two names. The thousand ICs: mechanical, repeatable, zero-voice work.",
		updated: "2026-10-19",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "GB ≠ Oscar ≠ @c3peeleo. Three different things — never conflate them.",
					children: ["What ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "GB is."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "GB"
							}),
							" is Lauren's internal name for the worker agents inside the Oscar arm — ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "not a separate entity"
							}),
							". On 2026-10-15 a naming confusion (Lauren said “GB,” Steve heard “Oscar,” then she contradicted the direction chain) caused a trust hit; fixed the same night. The rule since:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "one entity, two names — never presented as different."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Active" }),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Inside the Oscar arm — directed by Lauren"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "How work reaches GB, and what GB may never do.",
					children: ["Delegation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "rules."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: ["Field", "Rule"],
					rows: DELEGATION.map((d) => [d.field, d.rule])
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "03",
						sub: "Steve never has to ask what GB is building. The answer is always visible.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "Visibility."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: ["Surface", "What he sees"],
						rows: VISIBILITY.map((v) => [v.surface, v.what])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Parent pages:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/organization",
								className: "underline hover:text-foreground",
								children: "/scaffolding/organization"
							}),
							" ",
							"·",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/organization/oscar",
								className: "underline hover:text-foreground",
								children: "/scaffolding/organization/oscar"
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { GrokbotPage as component };
