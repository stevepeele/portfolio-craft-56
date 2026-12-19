import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog.category._slug-KYBPvgwL.js
var import_jsx_runtime = require_jsx_runtime();
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "core-root blog-surface",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "blog" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "core-wrap",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-empty blog-missing",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Category not found." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That category does not exist, or has no published articles." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/blog",
					className: "core-textlink",
					children: "Back to the blog"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})]
	})]
});
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
