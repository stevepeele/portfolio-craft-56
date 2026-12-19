import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.monitoring-CXYrWBYr.js
var import_jsx_runtime = require_jsx_runtime();
var TILES = [
	{
		name: "Vercel dashboard",
		url: "https://vercel.com/stevepeeles-projects",
		what: "Deployments, build logs, env vars, domains — all projects",
		status: "Live"
	},
	{
		name: "GitHub",
		url: "https://github.com/stevepeele/portfolio-craft-56",
		what: "Main-site repo; commits, pushes, history",
		status: "Live"
	},
	{
		name: "Supabase",
		url: "https://supabase.com/dashboard",
		what: "Project dardo — auth, tables, logs, pausing",
		status: "Live"
	},
	{
		name: "Sanity manage",
		url: "https://sanity.io/manage",
		what: "Project k74pcbpp — API tokens, CORS origins, dataset",
		status: "Live"
	},
	{
		name: "Linear",
		url: "https://linear.app/plxio",
		what: "Issues, projects, Pivot Queue (P-PLX-28), Main Site (P-PLX-8)",
		status: "Live"
	},
	{
		name: "Stripe dashboard",
		url: "https://dashboard.stripe.com",
		what: "Payments — unconnected on all apps (standing); new secret key unconfirmed",
		status: "Watch"
	},
	{
		name: "PostHog",
		url: "https://us.i.posthog.com",
		what: "Product analytics — dormant until VITE_POSTHOG_KEY is set",
		status: "Deferred"
	},
	{
		name: "Segment",
		url: "https://app.segment.com",
		what: "Sitewide analytics — write key hardcoded in src/lib/segment.ts",
		status: "Live"
	},
	{
		name: "HubSpot",
		url: "https://app.hubspot.com",
		what: "Portal 22009185 — chat flows + CRM; chat management cron active",
		status: "Live"
	},
	{
		name: "OpenAI",
		url: "https://platform.openai.com",
		what: "API usage — Repurpose Engine /api/generate goes live when he pastes the key",
		status: "Watch"
	}
];
var CRON_ROWS = [
	[
		"deploy-watch",
		"Every 3 min",
		"Vercel → Slack #deploys — every deploy posts here"
	],
	[
		"binsly-deploy-watch",
		"Every 30 min",
		"Binsly deploys → #deploys"
	],
	[
		"linear-issue-watch",
		"Every 5 min",
		"Linear activity watch"
	],
	[
		"hubspot-chat-watch",
		"Every 15 min",
		"HubSpot chat inbox — replies as his assistant"
	],
	[
		"hubspot-tracking-ensure",
		"Daily 09:22",
		"Keeps HubSpot tracking installed across Vercel projects"
	],
	[
		"scaffolding-changelog-updater",
		"Daily 06:22",
		"Changelog + deploy log updater — keeps this hub current"
	],
	[
		"mission-control-deploy-retry",
		"Once Thu 06:00",
		"Ships the Mission Control GitHub-feed fix (402-blocked)"
	],
	[
		"prepwise-deploy-retry",
		"Once Thu 08:30",
		"Prepwise deploy retry"
	],
	[
		"sozo-watch-deploy-retry",
		"Once today 20:30",
		"Sozo deploy retry (quota reset)"
	],
	[
		"vault-desktop-track-deploy-retry",
		"Once today 12:22",
		"Vault Desktop track deploy retry"
	],
	[
		"court-docket-watch-peele",
		"Daily 08:22",
		"Hamilton County court docket digest"
	],
	[
		"utdw-friday-practice-checkin",
		"Fri 09:22",
		"UTDW practice check-in"
	]
];
function MonitoringPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/monitoring",
		eyebrow: "Scaffolding / Monitoring",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Eyes on ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "everything."
		})] }),
		intro: "Live status entry points, deploy watchers, and the scheduled jobs that keep the portfolio watched. Deep links open the dashboards directly — sign in where prompted.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "One click to the live state of every service.",
					children: ["Status ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "tiles."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: TILES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: t.url,
						target: "_blank",
						rel: "noreferrer",
						className: "panel group p-5 transition-colors hover:border-foreground/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center justify-between font-semibold",
								children: [t.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: t.what
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: t.status })
							})
						]
					}, t.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "Automated watchers that report without being asked.",
					children: ["Deploy ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "watchers."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Slack #deploys:"
						}), " every deploy posts here — verify new apps are covered by the deploy watchers (build standard)."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Deploy-watch scripts:"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "~/workspace/deploy-watch/" }),
							" and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "~/workspace/deploys-watch/" }),
							" hold the watcher tooling."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Vercel notifications:"
						}), " deployment failures surface in the Vercel dashboard; the changelog cron records READY vs BLOCKED daily."] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "03",
						sub: "Scheduled jobs that keep the portfolio (and the job hunt) moving.",
						children: ["Cron ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "inventory."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Job",
							"Schedule",
							"What it does"
						],
						rows: CRON_ROWS.map((r) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs",
								children: r[0]
							}),
							r[1],
							r[2]
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Full job list: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cron.list" }),
							" (verified 2026-10-14). Also running: the job-hunt engine (job-alert-scan, job-sweep-evening, remote-job-board-sweep, recruiter-sweep, linkedin-network-outreach), comms triage (morning brief, lead digests, MyChart updates), Granola → Evernote sync, and system jobs. The scaffolding changelog updater is what keeps",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/changelog"
							}),
							" and",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/deploys"
							}),
							" current — see the changelog page for its merge rules."
						]
					})
				]
			})
		]
	});
}
//#endregion
export { MonitoringPage as component };
