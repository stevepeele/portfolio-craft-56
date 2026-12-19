import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as statusLog } from "./hacking-BRQbUKMw.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
import { t as LinearDashboard } from "./linear-dashboard-Dn24cweS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.status-C-UJvAKm.js
var import_jsx_runtime = require_jsx_runtime();
function StatusPage() {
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
			{ label: "Build log" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Build log",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "build log." })] }),
				lede: "What's shipped, in order. No roadmap theater — just the record."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
							n: "01",
							children: "Live board"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Linear board." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							children: "Every website and dev project, straight from the tracker. Click any issue to open it in Linear."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "legacy",
							style: { marginTop: 36 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinearDashboard, {})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
						n: "02",
						children: "Build log"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rows rev",
						children: statusLog.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rk",
									children: entry.date
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: entry.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: entry.detail })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rgo" })
							]
						}, `${entry.date}-${entry.title}`))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { StatusPage as component };
