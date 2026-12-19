import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { V as Check } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.diagnostics-Bx5cqTnV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Diagnostics() {
	const [email, setEmail] = (0, import_react.useState)(""), [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
		code: "RESTRICTED DOCUMENT / TX.08",
		title: "The diagnostic layer.",
		copy: "The questions that separate a visible symptom from the constraint actually suppressing growth."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spiix-wrap max-w-3xl",
			children: !open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "/ REQUEST CLEARANCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-5 !text-6xl",
						children: "Unlock the document."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-lede",
						children: "Enter a work email to reveal the diagnostic in this session. Nothing is stored and no drip sequence follows."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spiix-field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Work email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							value: email,
							onChange: (e) => setEmail(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "spiix-button rounded-none",
						disabled: !email.includes("@"),
						onClick: () => setOpen(true),
						children: "Unlock the document"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "spiix-kicker",
					children: "◉ CLEARANCE GRANTED / TX.08"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-5 !text-6xl",
					children: "Start with the number. Trace the system backward."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-1",
					children: [
						"What commercial number is under pressure—and who agrees on its definition?",
						"Where does the buyer journey lose qualified intent?",
						"Which segment converts fastest, retains longest, and pays most?",
						"Which handoff depends on heroics instead of a system?",
						"What evidence would change the next allocation decision?"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spiix-card flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "shrink-0 text-[var(--sx-kinetic)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "!mt-0 !text-[var(--sx-text)]",
							children: item
						})]
					}, item))
				})
			] })
		})
	})] });
}
//#endregion
export { Diagnostics as component };
