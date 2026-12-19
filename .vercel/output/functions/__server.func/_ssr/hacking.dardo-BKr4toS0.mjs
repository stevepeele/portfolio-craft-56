import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as trackCta } from "./segment-DegiKAyI.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.dardo-BKr4toS0.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "Agents lose the day in the gaps.",
		body: "Between showings there's a pile of small stuff that eats the whole day: a photo you meant to file, mileage you forgot to log, a follow-up you were going to write tonight. It all lands after hours, when you're already done. The admin work is the job nobody pays you for."
	},
	{
		kicker: "What it is",
		heading: "A sidekick, not another CRM.",
		body: "Dardo is an AI sidekick for real estate agents. One tap captures the moment — a photo, a voice note, a quick thought. Mileage and routing get tracked passively while you drive. Then the evening brief lands with everything summarized and your follow-ups already drafted. What it is not: transaction management, document storage, another dashboard you have to feed."
	},
	{
		kicker: "How it works",
		heading: "Capture in the moment. Review at night.",
		body: "During the day you just tap — photo, voice, note, done. Dardo logs the miles and the route without you thinking about it. In the evening you get one brief: what happened, what's next, and follow-up messages already written in your voice. You approve them, you send them. The day closes itself."
	},
	{
		kicker: "What's next",
		heading: "From prototype to product.",
		body: "The prototype is live and the shape is proven. What's next is the real build: Stripe live for $4.99 a month billing, the evening brief running on a schedule instead of on demand, and a 10-agent pilot to shake out what actually matters in the field. Small, focused, and built for the way agents really work."
	}
];
function DardoPage() {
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
			{ label: "Dardo" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Dardo",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Your AI sidekick ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "for the field." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Dardo is an AI sidekick for real estate agents — one-tap capture, passive mileage and routing, and an evening brief with your follow-ups already drafted. $4.99 a month." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://dardo.stevepeeleii.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						onClick: () => trackCta("Try App", "hacking page", "https://dardo.stevepeeleii.com"),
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
									href: "https://dardo.stevepeeleii.com",
									target: "_blank",
									rel: "noreferrer",
									className: "btn",
									onClick: () => trackCta("Try App", "hacking page", "https://dardo.stevepeeleii.com"),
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
									params: { appSlug: "dardo" },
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
export { DardoPage as component };
