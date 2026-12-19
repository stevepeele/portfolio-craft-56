import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { i as moreRecommendations, r as featuredRecommendations } from "./resume-DID_2fwW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/three-chairs-QGD0CFgt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var clean = (s) => s.replaceAll(" — ", ", ");
var all = [...featuredRecommendations, ...moreRecommendations];
var byNames = (names) => names.map((n) => all.find((r) => r.name === n)).filter((r) => Boolean(r));
var CHAIRS = [
	{
		label: "The first chair: peers",
		intro: "The first chair sits alongside. These are the people who ran their own work next to Steve's, on the same teams, on partner teams, and at other companies, close enough to see the method and far enough to grade it honestly.",
		members: byNames([
			"Jacob Bonta",
			"Dan Pesta",
			"Laurel Brunk",
			"Nando Zegarra",
			"Aubrey Wade",
			"Tom Shively",
			"Kyle Rentschler",
			"Harmony House",
			"Collin Browning"
		])
	},
	{
		label: "The second chair: clients",
		intro: "The second chair sits across the table. The agency leaders here took Steve on as a client, which is its own vantage point: they saw how he briefs, how he decides, and how he works a partnership when the work gets hard.",
		members: byNames(["Morgan McLintic", "Robin Foster Bectel"])
	},
	{
		label: "The third chair: teammates",
		intro: "The third chair sits inside the team: the leaders who managed Steve directly and the people who reported to him. Nobody sees the daily version of an operator more clearly than the people directly above and below him.",
		members: byNames([
			"David Pearce",
			"Michael Davidovich",
			"Ry Walker",
			"Kelsey Huffner"
		])
	}
];
function ThreeChairsPage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: null }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Three chairs, one description" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Recommendations usually get filed by company. These are filed by chair. Everyone quoted on this page watched the same work from a different seat: beside it, across the table from it, or inside the team doing it. The details change from seat to seat. The description does not." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-subnav",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quotes",
									children: "All the quotes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work",
									children: "The work record"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/experience",
									children: "Career history"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work-together",
									children: "Work together"
								})
							]
						})
					]
				}),
				CHAIRS.map((chair) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: chair.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-prose",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: chair.intro })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-quote-stack",
							children: chair.members.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
								className: "core-testimonial",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"“",
									clean(r.quote),
									"”"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("cite", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.name }),
									" \xA0·\xA0 ",
									r.title,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									r.relationship
								] })] })
							}, r.name))
						})
					]
				}, chair.label)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "The one description"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "core-prose",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Read across the three chairs and the surface details move around: a launch in one seat, a pipeline number in another, a hard quarter in a third. What every seat describes is the same operator: command of the full marketing engine, sharp questions before big moves, and plans that turn into shipped results." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"That convergence is the point of the page. Peers, clients, and teammates do not owe each other a consistent story, and nobody coordinated these. The outcomes behind the words are itemized in the",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/work",
								className: "core-inline-link",
								children: "work record"
							}),
							" ",
							"and the full",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/experience",
								className: "core-inline-link",
								children: "career history"
							}),
							"."
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-work-close core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Three chairs, one description. If that is the operator your team is missing, the next step is a conversation." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work-together",
						className: "core-textlink",
						children: "Work together →"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { ThreeChairsPage as component };
