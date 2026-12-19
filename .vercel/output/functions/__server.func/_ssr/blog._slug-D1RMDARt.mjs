import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-D1RMDARt.js
var import_jsx_runtime = require_jsx_runtime();
/** Per-post share images that live in /public (used when Sanity has no socialImage). */
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "core-root blog-surface",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "blog" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "core-wrap",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-empty blog-missing",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Article not found." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This piece may have been unpublished or moved." }),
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
