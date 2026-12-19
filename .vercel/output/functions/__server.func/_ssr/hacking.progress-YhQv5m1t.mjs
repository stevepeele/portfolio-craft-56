import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat, t as ValidationAutoOpen } from "./validation-modal-B-byfHQS.mjs";
import { t as LinearDashboard } from "./linear-dashboard-Dn24cweS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.progress-YhQv5m1t.js
var import_jsx_runtime = require_jsx_runtime();
function ProgressPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingShell, {
		crumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Building",
				to: "/hacking"
			},
			{ label: "Live board" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Live board",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "build board." })] }),
				lede: "Every project, one glance. Synced straight from Linear."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "legacy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinearDashboard, {})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationAutoOpen, {})
		] })
	});
}
//#endregion
export { ProgressPage as component };
