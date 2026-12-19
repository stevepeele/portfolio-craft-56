import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as spiixPhases } from "./spiix-Ur6x7zlM.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.signal-report-DvwdBZ-I.js
var import_jsx_runtime = require_jsx_runtime();
function SignalReport() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
		code: "TX.07 / UNLISTED TRANSMISSION · DO NOT INDEX",
		title: "Anatomy of the operating loop.",
		copy: "Five plates tracing how evidence moves through a growth system—from the first signal to the next compounding decision."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spiix-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "spiix-number-list",
				children: [{
					code: "00",
					name: "Signal",
					detail: "Observe what buyers, systems, and economics are already saying."
				}, ...spiixPhases.map((p) => ({
					code: p.code,
					name: p.name,
					detail: p.detail
				}))].map((plate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: plate.code }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "spiix-kicker",
						children: ["PLATE ", plate.code]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: plate.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: plate.detail })
				] })] }, plate.code))
			})
		})
	})] });
}
//#endregion
export { SignalReport as component };
