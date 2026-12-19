import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as trackCta } from "./segment-DegiKAyI.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.gigsplit-kXUgBJda.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "The gig ends. The math argument begins.",
		body: "Somebody has to figure out who gets what — the door guy's cut, the sound guy's cut, gas money, the sub who filled in. It happens in a parking lot, on a phone calculator, with everybody tired. Somebody always feels shorted, and nobody can prove otherwise."
	},
	{
		kicker: "What it is",
		heading: "One clean screen. Everybody can see the math.",
		body: "GigSplit is a pay splitter for bands and working musicians. Enter the gross, deduct expenses, add members with their splits — and the readout shows exactly who gets what. Mark people paid as the cash moves. No spreadsheet, no argument, no mystery."
	},
	{
		kicker: "How it works",
		heading: "Pay in, splits out, done.",
		body: "Type the total. Add expenses — PA rental, gas, the door split. Add each member with an equal or custom share. GigSplit does the penny-exact math and shows every payout. Tap a name when they've been paid. The whole settlement lives on one screen and saves to the device."
	},
	{
		kicker: "What's next",
		heading: "From parking lot to product.",
		body: "The v1 is deliberately local-first: no accounts, no backend, just the settlement. What's next is saved lineups so the regular band loads in one tap, a shareable payout summary for the group chat, and cloud sync if bands ask for it. $9 once, and the parking lot math is over."
	}
];
function GigSplitPage() {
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
			{ label: "GigSplit" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — GigSplit",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Split the gig. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Skip the argument." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "GigSplit turns a messy band payout into one clean screen. Gross pay in, expenses out, splits handled, everybody marked paid. $9 once — cheaper than one parking lot debate." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://gigsplit.stevepeeleii.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						onClick: () => trackCta("Try App", "hacking page", "https://gigsplit.stevepeeleii.com"),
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
									href: "https://gigsplit.stevepeeleii.com",
									target: "_blank",
									rel: "noreferrer",
									className: "btn",
									onClick: () => trackCta("Try App", "hacking page", "https://gigsplit.stevepeeleii.com"),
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
									params: { appSlug: "gigsplit" },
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
export { GigSplitPage as component };
