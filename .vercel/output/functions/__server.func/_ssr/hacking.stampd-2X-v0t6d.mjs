import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as trackCta } from "./segment-DegiKAyI.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.stampd-2X-v0t6d.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "Getting paid shouldn't require a spreadsheet.",
		body: "Day laborers and contractors track hours on paper scraps, in text threads, in memory. Hours go missing. Pay disputes turn into arguments nobody can settle. The people doing the hardest work end up with the worst records — through no fault of their own."
	},
	{
		kicker: "What it is",
		heading: "Tap in. Tap out. The math handles itself.",
		body: "Stampd is a shift and pay tracker with zero training required. Set your rate once, then tap to clock in when the shift starts and tap out when it ends. Hours, overtime, total pay — calculated automatically, with a clean record you can show anyone. If you can tap a button, you can use Stampd."
	},
	{
		kicker: "How it works",
		heading: "One button. That's the whole manual.",
		body: "There's no onboarding flow and no settings maze. Your rate lives in one place. Each shift is a tap in and a tap out, and the running total is always visible. When it's time to get paid, export the record — dates, hours, pay, all of it — and hand it over. Simple enough to use with gloves on."
	},
	{
		kicker: "What's next",
		heading: "v1 is on the bench.",
		body: "Stampd is in build right now — the core clock in/out flow and the pay math, kept deliberately small. $29 one-time, no subscription, because the people this is for shouldn't be renting their own time records. No public link yet — it's still taking shape on the workbench."
	}
];
function StampdPage() {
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
			{ label: "Stampd" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Stampd",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Clock in. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Get paid right." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Stampd is a no-training shift and pay tracker for contractors and day laborers — tap to clock in and out, and the pay math handles itself. $29 one-time." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://stampd.stevepeeleii.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						onClick: () => trackCta("Try App", "hacking page", "https://stampd.stevepeeleii.com"),
						children: ["Try it live ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cards rev",
						children: sections.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "ck",
									children: [
										String(i + 1).padStart(2, "0"),
										" / ",
										s.kicker
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.heading }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.body })
							]
						}, s.kicker))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: { marginTop: 44 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "btnrow",
								style: { marginTop: 0 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://stampd.stevepeeleii.com",
									target: "_blank",
									rel: "noreferrer",
									className: "btn",
									onClick: () => trackCta("Try App", "hacking page", "https://stampd.stevepeeleii.com"),
									children: ["Open the app ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mono",
								style: {
									marginTop: 18,
									color: "var(--muted)"
								},
								children: "Built by SPIIX."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								style: { marginTop: 16 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/hacking/$appSlug/changelog",
									params: { appSlug: "stampd" },
									className: "go",
									style: {
										color: "var(--kin)",
										fontFamily: "'JetBrains Mono',monospace",
										fontSize: 10,
										textTransform: "uppercase",
										letterSpacing: ".08em",
										textDecoration: "none"
									},
									children: "Ship history →"
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { StampdPage as component };
