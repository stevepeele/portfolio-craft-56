import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill, t as CodeBlock } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { t as SCAFFOLDING_PROJECTS } from "./scaffolding-projects-C19_-u35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.snapshot-Dd1H1Kbu.js
var import_jsx_runtime = require_jsx_runtime();
var DECISIONS = [
	"Lovable is OUT of the workflow entirely — production deploys via Vercel, auto-deploy on push to main. Trigger: the 00:30 EDT outage (corrupted hacking.ts → HTTP 500) plus unreviewed Lovable-side AI edits landing via two-way sync.",
	"The /scaffolding docs hub is the permanent technical record of the portfolio — unlisted, noindex, never in nav. Kept current by a daily changelog cron; milestones get frozen snapshot pages (this is the first).",
	"GitHub connector push_files is the push route from the VM (plain git push has no credentials). API-pushed commits do not fire Vercel's build webhook — ship via the manual-deploy hook.",
	"All new projects deploy on stevepeeleii.com subdomains, never vercel.app URLs. DNS records go to Steve to add.",
	"Banners OFF on builds (reverses the 2026-10-10 standard). Segment on every build, no exceptions. No HubSpot Chatflows on builds. Every build ships splash + auth + settings, a 'Meet SPII' corner card, and Slack #deploys coverage.",
	"Supabase free-tier 2-project limit shapes the backend: 7 of 9 v2 apps share Dardo's project. Profolio is the exception with its own project (live Stripe $29/yr product).",
	"Hard gates hold on money, messages, filings, payments, sends, and commitments — explicit word only, never inferred."
];
var INFRA_STATE = `Vercel team ............ stevepeeles-projects
Main site .............. stevepeeleii (auto-deploy on push to main — via hook, see above)
GitHub ................. stevepeele/portfolio-craft-56 (+ local-growth-engine-app)
Supabase ............... dardo (sddcdfpgbgawoywupmvz, us-east-1) — shared backend
Sanity ................. k74pcbpp / production — token "Muse-v3" (Editor) minted today
Segment ................ sitewide, hardcoded write key
HubSpot ................ portal 22009185 (Pan Labs) — chat + CRM
PostHog ................ instrumented, dormant until VITE_POSTHOG_KEY set
Deploy cap ............. 100/day free tier — hit 2026-10-14 AM (mission-control), resets nightly`;
function SnapshotPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/snapshot",
		eyebrow: "Scaffolding / Snapshot",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["October 2026 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "— the portfolio, memorialized."
		})] }),
		intro: "A frozen record of everything as it stood on 2026-10-14: the day the scaffolding docs hub launched. This page never updates — for the living record, see the changelog.",
		updated: "2026-10-14 · frozen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "What this snapshot is, and the rules it follows.",
					children: ["About this ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "snapshot."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Taken:"
						}), " 2026-10-14, the day PLX-398 shipped the complete /scaffolding docs hub (13 pages)."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Frozen:"
						}), " this page is a memorial — it does not update. Milestones get new snapshot pages; this one stays as-is."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Living record:"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/changelog"
							}),
							" (auto-updated daily) and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/projects"
							}),
							" (current state)."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Scope:"
							}),
							" ",
							SCAFFOLDING_PROJECTS.length,
							" properties tracked across Linear projects P-PLX-8 through P-PLX-27."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "Every property and its status on the day of the snapshot.",
					children: ["Portfolio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "state."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"Project",
						"Status",
						"Live URL",
						"Linear"
					],
					rows: SCAFFOLDING_PROJECTS.map((p) => [
						p.name,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: p.status }),
						p.liveUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs",
							children: p.liveUrl.replace("https://", "")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs",
							children: p.linearProject
						})
					])
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "03",
					sub: "The calls that shaped the portfolio, recorded as of this date.",
					children: ["Decisions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "enshrined."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "list-disc space-y-2 pl-5 text-sm text-muted-foreground",
					children: DECISIONS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: d }, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "04",
					sub: "Where everything lived on the day of the snapshot.",
					children: ["Infrastructure ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "state."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
					title: "2026-10-14",
					children: INFRA_STATE
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "05",
					sub: "Why this page exists.",
					children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "memorial."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "On 2026-10-14 Steve ordered a complete documentation microsite for the scaffolding — every detail, diagram, and technical consideration across everything he had built — and it shipped the same day as PLX-398: 13 unlisted pages, 24 per-project records, a daily-updated changelog, and this frozen snapshot." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The hub exists so nothing about how his work is built, wired, deployed, or decided is ever lost to a chat transcript again. This page is the cornerstone: the portfolio as it was the day its record began." })]
				})]
			})
		]
	});
}
//#endregion
export { SnapshotPage as component };
