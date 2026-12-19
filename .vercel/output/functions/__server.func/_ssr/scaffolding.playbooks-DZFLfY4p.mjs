import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.playbooks-DZFLfY4p.js
var import_jsx_runtime = require_jsx_runtime();
var WORKFLOW = [
	["Linear first", "The issue exists before work starts, in the right project. Status moves with the work — never after the fact."],
	["Build", "Custom code, self-hosted. No page builders, no exceptions."],
	["Supplemental updates", "Status pages, changelogs, and nav stay current as the build ships — not later."],
	["Docs", "Plan docs and READMEs get updated when scope or decisions change."],
	["Commit + push", "Small, deliberate commits. Every push is verified on the remote."],
	["Linear sync", "Close the loop — issue done, backlog seeded, descriptions current."],
	["Deploy check", "Confirm the deploy went out. If it didn't, trigger it and find out why."]
];
var STANDARDS = [
	["Splash on every build", "Landing page, working sign up and login, user settings. No exceptions."],
	["Analytics always", "Segment on every build — structured and implemented, never an afterthought."],
	["No banners, no vendor chat widgets", "No promo banners, no third-party chat widgets on builds. Conversational surfaces are Oscar's domain — Oscar handles all chatflows and responses, directed by Muse (direction chain: Steve → Muse → Oscar; Oscar's charter hard gates stand)."],
	["Meet SPII corner card", "Small dismissible card on every build, linking home."],
	["Per-project branding", "Each project is its own brand — never a template wearing a logo."],
	["Subdomains, always", "New projects ship on subdomains of stevepeeleii.com — never on platform URLs."],
	["Deploy alerts", "Every deploy posts to #deploys. New apps get wired into the watchers."]
];
var AGREEMENTS = [
	["Async and text-first", "Short written messages beat meetings. Say it once, in writing, and move on."],
	["Decisions, not questions", "Bring 2–3 concrete options plus a recommendation — never an open-ended 'what should we do?'"],
	["Verify before claiming", "Check the source. Test the thing. Run the command. A wrong confident answer costs more than an honest 'not sure yet.'"],
	["Gates hold", "Money, sends, filings, and commitments move only on his explicit word. 'Do whatever' never unlocks them."],
	["Hard stops are final", "'Stop' kills the path instantly — no re-litigation, no soft landing. It stays dead unless he reopens it."],
	["Match the brevity", "Terse in, terse out. Depth when the problem needs it, never for show."]
];
function PlaybooksPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/playbooks",
		eyebrow: "Scaffolding / Playbooks",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "playbooks."
		})] }),
		intro: "How Steve ships, and how he works. Written for collaborators — so nobody has to guess.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "Every build follows this flow, no exceptions. Skipping a step is the failure mode.",
					children: ["How he ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "ships."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel divide-y divide-border/60",
					children: WORKFLOW.map(([step, note], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-4 px-5 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-40 shrink-0 font-semibold",
								children: step
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: note
							})
						]
					}, step))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "The non-negotiables on everything that ships.",
					children: ["Build ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "standards."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: STANDARDS.map(([name, note]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: note
						})]
					}, name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "03",
					sub: "How to work with him without friction.",
					children: ["Working ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "agreements."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel divide-y divide-border/60",
					children: AGREEMENTS.map(([name, note], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-4 px-5 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-40 shrink-0 font-semibold",
								children: name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: note
							})
						]
					}, name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "04",
					sub: "For anyone picking up work alongside him.",
					children: ["What to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "expect."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Fast and terse."
						}), " He delegates in one-liners and expects the same register back — execute fast or hide the machinery, report \"done\" instead of progress narration."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Everything is tracked."
						}), " If it isn't in Linear, it didn't happen. Status moves with the work, and every session ends with the board current."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Direct, always."
						}), " If he's wrong, say so in the first sentence. If you're wrong, say so without hedging, fix it, and note what changes. Clarity is respect."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Momentum beats perfection."
						}), " Ship the thing, then refine — but never ship something unverified and call it done."] })
					]
				})]
			})
		]
	});
}
//#endregion
export { PlaybooksPage as component };
