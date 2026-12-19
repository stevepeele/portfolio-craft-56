import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { K as ArrowRight } from "../_libs/lucide-react.mjs";
import { r as spiixEvidence } from "./spiix-Ur6x7zlM.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.who-i-help-DHjNK7Xk.js
var import_jsx_runtime = require_jsx_runtime();
function WhoPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
			code: "LEDGER-01 / FIELD EVIDENCE",
			title: "Proof over promises.",
			copy: "SPIIX is built from the work: growth systems operated across SaaS, technology, startups, and global teams—where pipeline, execution speed, and commercial accountability all mattered."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "spiix-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-grid-4",
					children: spiixEvidence.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "spiix-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "spiix-card-code",
								children: item.layers
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.company }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "mt-8 block font-display text-6xl text-[var(--sx-kinetic)]",
								children: item.metric
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.note })
						]
					}, item.company))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section spiix-section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spiix-section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "02 / WHO IT FITS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Pressure, complexity, and a number that matters." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Founders with traction but no operating rhythm. New marketing leaders inheriting fragmented systems. Growth teams producing activity without reliable pipeline. Operators who need senior context without building a larger layer." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spiix-grid-3",
						children: [
							"You cannot name the one constraint holding growth back.",
							"Sales, marketing, data, and systems are operating from different truths.",
							"The team needs senior judgment and practical execution at the same time."
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "spiix-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "spiix-card-code",
								children: ["FIT.0", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item })]
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/spiix/signal",
						className: "spiix-button mt-10",
						children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				]
			})
		})
	] });
}
//#endregion
export { WhoPage as component };
