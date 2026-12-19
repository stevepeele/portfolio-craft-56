import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as trackCta } from "./segment-DegiKAyI.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.wax-and-ash-BA8uZlpi.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "Love letters got flattened into chat bubbles.",
		body: "Every message app treats a love note the same as a grocery list — same thread, same notification badge, same infinite scroll. There's no ceremony left in writing to someone you love. The anticipation, the sealing, the waiting — all of it got optimized away."
	},
	{
		kicker: "What it is",
		heading: "A digital dead-drop for two people.",
		body: "Wax & Ash is a shared board between exactly two people. One note at a time. No accounts — the link is the identity. No notifications, no badges, no read receipts screaming for attention. A writes, seals, and leaves the note. B checks the link whenever they want, reads it, and the note burns forever — for both of them. Then the turn passes, and B writes back."
	},
	{
		kicker: "How it works",
		heading: "Write. Seal. Leave. Burn.",
		body: "Share the board link with one person and that's the whole setup. When it's your turn, you compose your note and seal it. They open the link on their own time — no ping pulls them in — read what you wrote, and watch it burn. The ritual is the point: the novelty isn't ephemerality, it's the anticipation. Knowing a sealed note is waiting for you, and nobody else in the world can see it."
	},
	{
		kicker: "What's next",
		heading: "The board is getting the ritual-object treatment.",
		body: "Wax & Ash is live at waxandash.stevepeeleii.com — the full A-to-B-to-A loop works end to end. The current pass is a board design and polish round: making the composer, the sealed state, the reading moment, and the burn feel like a ritual object, not a form. Free to use; no accounts, ever."
	}
];
function WaxAndAshPage() {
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
			{ label: "Wax & Ash" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Wax & Ash",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["A love note ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "that burns." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Wax & Ash is a digital dead-drop for two people — one shared board, one note at a time, no accounts. Read it, and it burns forever." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://waxandash.stevepeeleii.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						onClick: () => trackCta("Try App", "hacking page", "https://waxandash.stevepeeleii.com"),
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "btnrow",
							style: { marginTop: 0 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://waxandash.stevepeeleii.com",
								target: "_blank",
								rel: "noreferrer",
								className: "btn",
								onClick: () => trackCta("Try App", "hacking page", "https://waxandash.stevepeeleii.com"),
								children: ["Open the app ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono",
							style: {
								marginTop: 18,
								color: "var(--muted)"
							},
							children: "Built by SPIIX."
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { WaxAndAshPage as component };
