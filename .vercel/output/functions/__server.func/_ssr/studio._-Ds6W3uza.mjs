import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio._-Ds6W3uza.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SanityStudio = (0, import_react.lazy)(() => import("./sanity-studio-D9N923tO.mjs"));
function StudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-h-screen items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Loading studio…"
				})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SanityStudio, {})
		})
	});
}
//#endregion
export { StudioPage as component };
