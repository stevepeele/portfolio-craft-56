import { _ as Outlet, g as useMatchRoute, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, r as SCAFFOLDING_NAV } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding-F4GK0sL6.js
var import_jsx_runtime = require_jsx_runtime();
var CARDS = [
	{
		to: "/scaffolding/command",
		name: "Command Center",
		blurb: "Steve's personal AI command center — systems, rhythm, quick links, current focus."
	},
	{
		to: "/scaffolding/stack",
		name: "The Stack",
		blurb: "Every tool and service in the operation, and what each one is for."
	},
	{
		to: "/scaffolding/playbooks",
		name: "Playbooks",
		blurb: "How he ships and how he works — for collaborators."
	},
	{
		to: "/scaffolding/snapshot",
		name: "Snapshot · Oct 2026",
		blurb: "Frozen memorial of the portfolio as it stood the day the hub launched."
	},
	{
		to: "/scaffolding/architecture",
		name: "Architecture",
		blurb: "Main-site stack, scripts, data flows, env vars, DNS, redirects."
	},
	{
		to: "/scaffolding/organization",
		name: "Organization",
		blurb: "Who does what — Lauren's triage, the Muse × Oscar split, both skill hierarchies, handoff contracts."
	},
	{
		to: "/scaffolding/projects",
		name: "Projects",
		blurb: "Every app, site, and service — repo, hosting, stack, status, Linear project."
	},
	{
		to: "/scaffolding/infrastructure",
		name: "Infrastructure",
		blurb: "Vercel, GitHub, Supabase, Sanity, Segment, HubSpot — accounts, projects, regions."
	},
	{
		to: "/scaffolding/diagrams",
		name: "Diagrams",
		blurb: "System topology, Supabase data map, deploy pipeline, lead flows."
	},
	{
		to: "/scaffolding/tech",
		name: "Tech considerations",
		blurb: "Standing standards, architecture decisions, gotchas, security posture."
	},
	{
		to: "/scaffolding/runbook",
		name: "Runbook",
		blurb: "Deploy, rollback, DNS, secrets, and incident playbooks."
	},
	{
		to: "/scaffolding/monitoring",
		name: "Monitoring",
		blurb: "Live status tiles, deep links, deploy watchers, cron inventory."
	},
	{
		to: "/scaffolding/deploys",
		name: "Deploys",
		blurb: "Pipeline plus the recent deploy log across the portfolio."
	},
	{
		to: "/scaffolding/changelog",
		name: "Changelog",
		blurb: "Everything that changed — auto-updated daily from GitHub, Linear, and Vercel."
	}
];
function ScaffoldingIndexPage() {
	if (!useMatchRoute()({
		to: "/scaffolding",
		fuzzy: false
	})) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding",
		eyebrow: "Scaffolding / Overview",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The technical reference ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "for everything."
		})] }),
		intro: "One private hub for how all of Steve's stuff is built, wired, deployed, and maintained — architecture, per-project docs, infrastructure, diagrams, decisions, runbook, monitoring, deploys, and a living changelog. Unlisted, noindex, never in site navigation.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "Pick a section. Every page is unlisted and noindex — this index is the only way in.",
					children: ["Start ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "here."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: CARDS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: c.to,
						className: "panel group p-5 transition-colors hover:border-foreground/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-between font-semibold",
							children: [c.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: c.blurb
						})]
					}, c.to))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "What this hub covers, and the rules it follows.",
					children: ["How this ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "works."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Single source of truth"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "If a doc here disagrees with reality, the doc is wrong — fix the doc. Stale docs are worse than no docs. Each page carries a last-updated stamp."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "No secrets, ever"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Env var names only — never values. Secrets live in Vercel project env and the Secure Vault. This rule has no exceptions."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Kept current automatically"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "A daily job pulls GitHub commits, Linear completions, and Vercel deploys into the changelog and deploy log. Manual entries are marked as such."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Tracked in Linear"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "This hub lives in P-PLX-8 (Main Site). The build issue is PLX-398; it extends PLX-276, PLX-335, and PLX-364. The Command group (Command Center, Stack, Playbooks) is PLX-429."
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "03",
					sub: "The full page list, for reference.",
					children: ["Page ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "index."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel divide-y divide-border/60",
					children: SCAFFOLDING_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: "flex items-center justify-between px-5 py-3 text-sm transition-colors hover:bg-foreground/5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs uppercase tracking-widest text-muted-foreground",
							children: item.group
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-3 font-medium text-foreground",
							children: item.label
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs text-muted-foreground",
							children: item.to
						})]
					}, item.to))
				})]
			})
		]
	});
}
//#endregion
export { ScaffoldingIndexPage as component };
