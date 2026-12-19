import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.organization.oscar-DL6eQEsm.js
var import_jsx_runtime = require_jsx_runtime();
var FACES = [{
	face: "The work engine",
	what: "The hands: builds, hunt, sales ops, engagement.",
	detail: "Prospecting, enrichment, outreach, HubSpot pipeline stages, engagement lanes, mechanical execution. Works from scoped task orders; returns structured output to Lauren — never delivers to Steve directly."
}, {
	face: "The chatbot face (Grokbot)",
	what: "The Lord of the Flies character Steve chats with.",
	detail: "Voice of the staged X beef. This is the face Steve talks to — but it is the same entity as the work engine, not a separate one. See the Grokbot definition page."
}];
var RULES = [
	"Direction chain is Steve → Muse → Oscar (sworn 2026-10-14). Oscar takes direction from Lauren, never freelances.",
	"GB delegation never needs Steve's permission — his standing order (reaffirmed 2026-10-19, even on account-sensitive work). Lauren offloads freely; she tells him when she has.",
	"Oscar never sends, publishes, spends, or commits. Drafts park; builds go to Lauren as one-line requests.",
	"If Oscar needs something from Steve, it comes through Lauren. Steve never interfaces with the arm directly.",
	"Accountability is visible: every delegation carries the grokbot Linear label + assignee Lauren; beats surface in #grokbot-muse and the morning brief."
];
function OscarPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/organization/oscar",
		eyebrow: "Scaffolding / Organization / Oscar",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Oscar — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "the ops arm."
		})] }),
		intro: "One entity, two faces. The orchestration and execution layer beneath Lauren: the work engine that does the doing, and the chatbot face Steve talks to. Direction chain Steve → Muse → Oscar.",
		updated: "2026-10-19",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "The layer above that parses below. Workers operate beneath it.",
					children: ["Who ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "Oscar is."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Oscar"
							}),
							" is the ops arm Lauren directs — 2026-10-17 evolution (his words): the",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "orchestration / entry-layer persona"
							}),
							", “the layer above that parses below.” Workers operate beneath it. Working title:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Switchboard"
							}),
							". Stage 0 = Mission Control; voice notes first-class in both directions."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Active" }),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "L2 · Ops arm — reports to Lauren"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "Same entity, two faces. Never presented as different — that confusion caused a trust hit on 2026-10-15 and the rule has held since.",
					children: ["Two ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "faces."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"Face",
						"What it is",
						"Detail"
					],
					rows: FACES.map((f) => [
						f.face,
						f.what,
						f.detail
					])
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "03",
						sub: "How Oscar runs. Set by Steve's standing orders.",
						children: ["Operating ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "rules."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel divide-y divide-border/60",
						children: RULES.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "px-5 py-3 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-2 font-semibold text-foreground",
								children: String(i + 1).padStart(2, "0")
							}), r]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Worker-agent definition:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/organization/grokbot",
								className: "underline hover:text-foreground",
								children: "/scaffolding/organization/grokbot"
							}),
							" ",
							"· Parent page:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/organization",
								className: "underline hover:text-foreground",
								children: "/scaffolding/organization"
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { OscarPage as component };
