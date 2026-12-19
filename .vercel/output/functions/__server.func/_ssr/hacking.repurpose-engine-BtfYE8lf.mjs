import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as trackCta } from "./segment-DegiKAyI.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.repurpose-engine-BtfYE8lf.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		kicker: "The problem",
		heading: "You write it once, then rewrite it nine more times.",
		body: "Every platform wants its own shape — the thread, the caption, the short script, the newsletter blurb. Pasting the same text everywhere looks lazy and performs worse, but rewriting it by hand for each platform is a second job nobody asked for."
	},
	{
		kicker: "What it is",
		heading: "One post in. Ten platform-native versions out.",
		body: "Repurpose Engine takes a single post and returns versions shaped for where they live — tone, length, and format adjusted per platform. Not the same paragraph with different line breaks. Actual native versions, each one written like it belongs there."
	},
	{
		kicker: "How it works",
		heading: "Write once. Ship everywhere.",
		body: "Drop in your post and pick your platforms. The engine produces each version with the conventions that platform rewards — hooks for short video, structure for threads, brevity for captions. You review, tweak anything that doesn't sound like you, and ship. The thinking stays yours; the reformatting doesn't eat your afternoon."
	},
	{
		kicker: "What's next",
		heading: "In the queue, by design.",
		body: "Repurpose Engine is queued behind the current builds — the idea is scoped and waiting its turn. When it hits the bench, the first version will be deliberately small: text in, platform versions out, no accounts, no noise. The best version of this tool is the one that disappears into your workflow."
	}
];
function RepurposeEnginePage() {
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
			{ label: "Repurpose Engine" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Repurpose Engine",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Write once. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ship everywhere." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Repurpose Engine turns one post into ten platform-native versions — each one shaped for where it lives, not the same text pasted everywhere." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://repurpose.stevepeeleii.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						onClick: () => trackCta("Try App", "hacking page", "https://repurpose.stevepeeleii.com"),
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
									href: "https://repurpose.stevepeeleii.com",
									target: "_blank",
									rel: "noreferrer",
									className: "btn",
									onClick: () => trackCta("Try App", "hacking page", "https://repurpose.stevepeeleii.com"),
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
									params: { appSlug: "repurpose-engine" },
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
export { RepurposeEnginePage as component };
