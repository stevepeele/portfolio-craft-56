import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.command-B3SqW8pB.js
var import_jsx_runtime = require_jsx_runtime();
var SYSTEMS = [
	{
		name: "Mission Control",
		what: "Live ops dashboard — Linear, analytics, revenue, activity, ship status across the portfolio.",
		status: "Live",
		url: "https://missioncontrol.stevepeeleii.com"
	},
	{
		name: "The Vault",
		what: "98 AI templates — prompts, skills, automations, workflows. Free library, email-gated.",
		status: "Live",
		url: "https://vault.stevepeeleii.com"
	},
	{
		name: "Muse Frontends",
		what: "Self-deployable single-purpose front ends for Vault templates — runs on your own Anthropic key.",
		status: "Building"
	},
	{
		name: "Job Hunt Engine",
		what: "Autonomous hiring engine — five daily scans, scores and applies to in-lane roles. Sprint: signed offer by Oct 26.",
		status: "Active"
	},
	{
		name: "Spencer",
		what: "Growth and presence engine — X and Threads engagement with qualified builders, founders, and creators.",
		status: "Live"
	},
	{
		name: "Atelier",
		what: "Design sidekick — product concepts, hi-fi mockups, brand systems, and a living design knowledge bank.",
		status: "Active"
	},
	{
		name: "Oscar",
		what: "Conversational operator (Grok bot) — handles all chatflows and responses across surfaces, directed by Muse. Direction chain: Steve → Muse → Oscar. Charter hard gates: nothing sent/published/spent/contacted without Steve's word.",
		status: "Active"
	},
	{
		name: "Marketplace flips",
		what: "Four-hour hunt for underpriced items plus active gear sales. Income lane, no prestige filter.",
		status: "Active"
	},
	{
		name: "Automations",
		what: "Deploy watchers, changelog updater, docket digest, chat triage — the jobs that run without being asked.",
		status: "Live",
		url: "/scaffolding/monitoring"
	}
];
var RHYTHM = [
	["Wake", "Up at a consistent time. No phone spiral."],
	["Read", "Something real before the noise — a chapter, a paper, a long post."],
	["Plan", "The day's three moves, in writing. Everything else is backlog."],
	["Deep work", "The one thing that moves the needle — build, ship, apply, create."],
	["Personal check", "Money, messages, and the people who matter. Nothing festers."],
	["Close", "Shut the day at a reasonable hour. Log what shipped."],
	["Quiet", "Built-in quiet time. Non-negotiable."],
	["Plan tomorrow", "Tomorrow's three moves, so the morning starts loaded."],
	["Bed", "Decent hour. Consistency, not perfection."]
];
var LINKS = [
	{
		name: "Linear board",
		url: "https://linear.app/plxio",
		what: "System of record — every build lives in an issue."
	},
	{
		name: "Vercel dashboard",
		url: "https://vercel.com/stevepeeles-projects",
		what: "Deploys, build logs, env, domains."
	},
	{
		name: "GitHub",
		url: "https://github.com/stevepeele/portfolio-craft-56",
		what: "Main-site repo."
	},
	{
		name: "Sanity manage",
		url: "https://sanity.io/manage",
		what: "Blog CMS — project k74pcbpp."
	},
	{
		name: "Mission Control",
		url: "https://missioncontrol.stevepeeleii.com",
		what: "The live dashboard."
	},
	{
		name: "The Vault",
		url: "https://vault.stevepeeleii.com",
		what: "The template library."
	}
];
function CommandPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/command",
		eyebrow: "Scaffolding / Command Center",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The command ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "center."
		})] }),
		intro: "Steve's personal AI command center — every system he runs, the daily rhythm that holds it together, and the fastest links in. Unlisted and noindex, shareable by link.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "Everything running, in one view.",
					children: ["Systems at a ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "glance."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: SYSTEMS.map((s) => {
						const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center justify-between font-semibold",
								children: [s.name, s.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" }) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: s.what
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: s.status })
							})
						] });
						const cls = "panel group p-5 transition-colors hover:border-foreground/30";
						return s.url ? s.url.startsWith("http") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: s.url,
							target: "_blank",
							rel: "noreferrer",
							className: cls,
							children: inner
						}, s.name) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: s.url,
							className: cls,
							children: inner
						}, s.name) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cls,
							children: inner
						}, s.name);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "The repeatable day. Consistency, not perfection.",
					children: ["Daily ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "rhythm."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel divide-y divide-border/60",
					children: RHYTHM.map(([step, note], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-4 px-5 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-32 shrink-0 font-semibold",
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
					n: "03",
					sub: "The fastest way into the live state of things.",
					children: ["Quick ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "links."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: l.url,
						target: "_blank",
						rel: "noreferrer",
						className: "panel group p-5 transition-colors hover:border-foreground/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-between font-semibold",
							children: [l.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: l.what
						})]
					}, l.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "04",
					sub: "What the whole machine is pointed at right now.",
					children: ["Current ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "focus."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Sprint: signed offer by October 26."
						}), " Three lanes — the professional core (marketing ops / growth leadership, remote-first), adjacent roles his background transfers to, and a bridge lane of hourly work tracked separately."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "The engine:"
						}), " five daily scans score every role on match, probability, and speed before effort goes in. Recruiter relationships and regional/national firms tracked. Substantive replies, first-touch outbound, comp talks, and offers stay his tap."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Alongside:"
						}), " shipping the Vault, Muse Frontends, and the app portfolio — and keeping the daily rhythm intact through all of it."] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "05",
					sub: "For anyone holding this link.",
					children: ["Reach ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "Steve."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "mailto:steve@stevepeeleii.com",
						className: "panel group p-5 transition-colors hover:border-foreground/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-between font-semibold",
							children: ["steve@stevepeeleii.com", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Direct email. Short async messages get the fastest reply."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/contact",
						className: "panel group p-5 transition-colors hover:border-foreground/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-between font-semibold",
							children: ["Contact page", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "The public front door — same inbox, nicer hallway."
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { CommandPage as component };
