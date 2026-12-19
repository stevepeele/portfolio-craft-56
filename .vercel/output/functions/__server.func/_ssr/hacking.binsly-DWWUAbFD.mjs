import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.binsly-DWWUAbFD.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "Your reading list is scattered everywhere.",
		body: "Articles in one tab graveyard, videos in another, threads you'll never find again. The stuff you actually want to read gets buried under the stuff screaming for your attention right now. I needed one place where everything I save goes to wait for me — calm, organized, mine."
	},
	{
		kicker: "What it is",
		heading: "A read-it-later inbox. Save anything, read it later.",
		body: "Binsly is a personal reading inbox. Drop in a link — an article, a video, a thread — and it waits for you in a clean, distraction-free space. No feed, no algorithm, no infinite scroll. Just the things you chose to save, presented the way they deserve to be read."
	},
	{
		kicker: "How it works",
		heading: "Save it. Come back when you're ready.",
		body: "Send links to your Binsly inbox from anywhere. They land in a warm, readable library — rich post rendering, organized the way you think, searchable when you need something back. It's built for the way people actually consume: in bursts, on your own time, without the noise."
	},
	{
		kicker: "What's next",
		heading: "Making the inbox smarter.",
		body: "The roadmap is about turning a great reading list into a great reading habit: better organization, smarter surfacing of what you saved but forgot, and sharing that doesn't feel like shouting into the void. The inbox is the foundation — everything else builds on making it the calmest place on your internet."
	}
];
function BinslyPage() {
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
			{ label: "Binsly" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Binsly",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Save anything. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read it later." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Binsly is a read-it-later inbox — one calm place for everything you want to read, watch, or come back to. No feed. No algorithm. Just your stuff, waiting for you." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://linklib.base44.app",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						children: ["Try Binsly ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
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
									href: "https://linklib.base44.app",
									target: "_blank",
									rel: "noreferrer",
									className: "btn",
									children: ["Open Binsly ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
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
									params: { appSlug: "binsly" },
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
export { BinslyPage as component };
