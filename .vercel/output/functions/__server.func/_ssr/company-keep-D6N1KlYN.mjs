import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { s as workedWith } from "./resume-DID_2fwW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company-keep-D6N1KlYN.js
var import_jsx_runtime = require_jsx_runtime();
var COMPANIES = workedWith.filter((name) => name !== "Zillow");
function CompanyKeep() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "core-keep",
		"aria-label": "Companies Steve Peele II has worked with",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "core-keep-label",
			children: "Companies"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "core-keep-viewport",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "core-keep-track",
				children: [COMPANIES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "core-keep-name",
					children: name
				}, name)), COMPANIES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "core-keep-name core-keep-dup",
					"aria-hidden": "true",
					children: name
				}, `dup-${name}`))]
			})
		})]
	});
}
//#endregion
export { CompanyKeep as t };
