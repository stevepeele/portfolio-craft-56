import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { i as moreRecommendations, r as featuredRecommendations } from "./resume-DID_2fwW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quotes-EqDKnpqr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var clean = (s) => s.replaceAll(" — ", ", ");
function QuotesPage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "quotes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Quotes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "What leaders, clients, and teammates say about the work, in their words. These are the recommendations behind the record." }),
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
									to: "/work-together",
									children: "Work together"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-quote-stack",
					children: featuredRecommendations.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "core-testimonial core-reveal",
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
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "More recommendations"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "core-quote-grid",
						children: moreRecommendations.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-quote-cell",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"“",
								clean(r.quote),
								"”"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("cite", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.name }),
								r.title,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								r.relationship
							] })] })
						}, r.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: "Three chairs, one description"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-prose",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The voices above watched the work from three chairs: peers who ran teams alongside Steve, clients he served, and teammates on his own teams. The details change from seat to seat. The description does not: command of the full marketing engine, sharp questions before big moves, and plans that turn into shipped results." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"The outcomes behind the words are itemized in the",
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
								". For the thinking behind the work, there is the",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/blog",
									className: "core-inline-link",
									children: "writing"
								}),
								"."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/three-chairs",
							className: "core-textlink",
							children: "The full page: three chairs, one description →"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-work-close core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The record is the proof; these are the references. If the work sounds like the problem in front of you, the next step is a conversation." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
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
export { QuotesPage as component };
