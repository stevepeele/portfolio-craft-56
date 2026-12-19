import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-D8ai12vY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-view-head core-reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Contact" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-contact-body core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-contact-lead",
						children: "For fractional, advisory, or full-time leadership conversations."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "core-contact-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-contact-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "core-contact-label",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:steve@stevepeeleii.com",
									children: "steve@stevepeeleii.com"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-contact-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "core-contact-label",
									children: "LinkedIn"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://linkedin.com/in/spii",
									target: "_blank",
									rel: "noreferrer",
									children: "Connect on LinkedIn"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-contact-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "core-contact-label",
									children: "Phone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+15135050624",
									children: "513.505.0624"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "core-contact-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "core-contact-label",
									children: "Based in"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "core-contact-value",
									children: "Cincinnati, Ohio"
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { ContactPage as component };
