import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { B as ChevronDown } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { o as spiixPhases } from "./spiix-Ur6x7zlM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-blueprint-Ct9YkE8f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var spiix_systems_default = "/assets/spiix-systems-Ch81w_om.jpg";
function SpiixSectionLabel({ number, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "sx-section-label",
		children: [number && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})] }), children]
	});
}
function SpiixBlueprint() {
	const [active, setActive] = (0, import_react.useState)(0), [cycle, setCycle] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timer = window.setInterval(() => setActive((index) => (index + 1) % spiixPhases.length), 7e3);
		return () => window.clearInterval(timer);
	}, [cycle]);
	const phase = spiixPhases[active];
	if (!phase) return null;
	const cadences = spiixPhases.map((item) => item.cadence);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "blueprint",
		className: "spiix-section sx-reveal",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spiix-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
					number: "01",
					children: "HOW I BUILD / THE BLUEPRINT GRID"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sx-section-narrative",
					children: "Four phases that stack in order — audit the constraint, position the strategy, wire the systems, then align the team around one revenue number. Each one is only as strong as the layer beneath it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "sx-heading",
					children: "Growth, demystified into a repeatable process."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sx-blueprint-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-phase-list",
						children: spiixPhases.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `sx-phase ${active === i ? "is-active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								className: "sx-phase-toggle",
								"aria-expanded": active === i,
								"aria-controls": `phase-${item.code}`,
								onClick: () => {
									setActive(i);
									setCycle((n) => n + 1);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sx-phase-number",
										children: item.code
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: cadences[i] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sx-phase-state",
										children: active === i ? "OPEN" : "VIEW"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: `phase-${item.code}`,
								className: "sx-phase-expand",
								inert: active !== i,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.line }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: item.modules.map((module) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "▸" }), module] }, module)) })] })
							})]
						}, item.code))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-blueprint-panel sx-clip",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-blueprint-image",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: spiix_systems_default,
								alt: "Interlocking precision clockwork",
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["BLUEPRINT / LAYER ", String(active + 1).padStart(2, "0")] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sx-live",
								children: "● ACTIVE"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-blueprint-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "spiix-kicker",
									children: phase.cadence
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: phase.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: phase.line }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "sx-blueprint-specs",
									children: [
										["Method", "Audit → Strategy → Build → Scale"],
										["Cadence", "Weekly · Monthly · On-call"],
										["Stack", "CRM · Automation · AI modeling — fitted to the business"],
										["Proof", "$350M+ pipeline · 4 exits"]
									].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: value })] }, label))
								})
							]
						}, phase.code)]
					})]
				})
			]
		})
	});
}
//#endregion
export { SpiixSectionLabel as n, SpiixBlueprint as t };
