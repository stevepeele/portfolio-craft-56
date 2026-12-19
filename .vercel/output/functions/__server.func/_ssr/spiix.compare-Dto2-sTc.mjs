import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { K as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as spiixOriginal, n as spiixEngagements } from "./spiix-Ur6x7zlM.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.compare-Dto2-sTc.js
var import_jsx_runtime = require_jsx_runtime();
function ComparePage() {
	const rows = [
		{
			label: "Core Signal deliverable",
			values: [
				"Clean signal, fast — every funnel drop-off, channel leak, and CAC/LTV lever found, mapped, and ranked by impact vs. effort.",
				"Signal kept, noise cut — plans, dashboards, budgets, and GTM decisions pressure-tested before they ship.",
				"Judgment transmitted 1:1 — the real calls behind $350M+ in pipeline, applied to your situation in real time."
			]
		},
		{
			label: "Built for",
			values: [
				"Solo founders and seed–Series A teams who need the map before they move.",
				"New VP/CMO leaders and founders building a growth engine that holds up under pressure.",
				"Founders and new marketing leaders figuring out the job in real time."
			]
		},
		{
			label: "What you get",
			values: spiixOriginal.gm.map((item) => item.deliverables.join(" "))
		},
		{
			label: "Shape & cadence",
			values: [
				"Fixed scope · 5 business days",
				"Ongoing · weekly, monthly, or on-call",
				"1:1 only · no cohorts"
			]
		},
		{
			label: "Entry point",
			values: [
				"Snapshot · $2,000 — the Standard Audit at $3,000 adds the walkthrough call and full impact ranking.",
				"Working Session · Inquire for pricing — a 90-minute deep dive on one constraint. Monthly Advisory for the ongoing cadence.",
				"Single Session · Inquire for pricing — one 90-minute deep dive. Monthly Mentorship for the ongoing cadence."
			]
		},
		{
			label: "Availability",
			values: spiixOriginal.gm.map((item) => item.availability)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
		code: "ENGAGEMENT COMPARISON / SIDE BY SIDE",
		title: "Three ways in. One OS behind them.",
		copy: "Choose the need: a diagnostic, ongoing operating judgment, or 1:1 leadership development. Compare scope, cadence, and deliverables."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spiix-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-table-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "spiix-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "ENG.01 — 03" }), spiixOriginal.gm.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "spiix-kicker",
								children: item.code
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							item.name,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.tagline })
						] }, item.slug))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.label }), row.values.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: value }, index))] }, row.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "Access" }), spiixEngagements.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: `/spiix/engage/${item.slug}`,
							className: "spiix-text-link",
							children: ["Full spec ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/spiix/signal",
							className: "spiix-text-link",
							children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})] }, item.slug))] })] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/growth-ladders",
					className: "spiix-text-link",
					children: ["READ GROWTH LADDERS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sx-section-narrative",
					children: "The framework stays consistent. Scope and cadence change. Use the audit to name the constraint, advisory to keep decisions aligned, and mentorship to build your judgment."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/spiix/signal",
					className: "spiix-button",
					children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			]
		})
	})] });
}
//#endregion
export { ComparePage as component };
