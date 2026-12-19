import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.stack-Dy5Ru9nZ.js
var import_jsx_runtime = require_jsx_runtime();
var GROUPS = [
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Build & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "ship."
		})] }),
		head: ["Tool", "What it's for"],
		rows: [
			["Vercel", "Hosting and deploys for every project. Auto-deploys on push to main."],
			["GitHub", "Source of truth — main-site repo plus every app repo."],
			["Supabase", "Auth and Postgres. Several apps share one project; the free-tier limit is real."],
			["Sanity", "Blog CMS — content, related reading, CTA blocks."],
			["Segment", "Sitewide analytics — installed on every build, no exceptions."],
			["Linear", "System of record. Every piece of build work lives in an issue, tracked as it happens."]
		]
	},
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "Money."
		}) }),
		head: ["Tool", "What it's for"],
		rows: [["Stripe", "Payments — currently unconnected on the apps, by standing order."], ["Plaid", "Linked accounts — balances, transactions, and spending visibility."]]
	},
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Comms & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "CRM."
		})] }),
		head: ["Tool", "What it's for"],
		rows: [
			["Gmail + Google Calendar", "Email and scheduling. The calendar is the source of truth for time."],
			["HubSpot", "CRM and site chat — an automated assistant triages the chat inbox."],
			["Slack", "Deploy alerts — every deploy posts to #deploys."]
		]
	},
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "Create."
		}) }),
		head: ["Tool", "What it's for"],
		rows: [
			["Suno", "Music generation — the engine behind the Vacillantes project."],
			["Granola", "Meeting notes and transcripts, synced into the second brain."],
			["Evernote", "The second brain — 2013 to present, fully imported and searchable."]
		]
	},
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "Social."
		}) }),
		head: ["Tool", "What it's for"],
		rows: [
			["X", "@stevepeeleii — building in public, engaging with builders and founders."],
			["Threads", "@stevepeeleii — cross-posted with X, same voice."],
			["Instagram", "Visual work and music. Monitored for mentions."],
			["Facebook", "Marketplace flips, community, and the long tail of real life."]
		]
	},
	{
		group: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "AI."
		}) }),
		head: ["Tool", "What it's for"],
		rows: [
			["Muse", "The AI second-in-command — coding, automation, research, operations."],
			["OpenAI API", "Powers the Repurpose Engine's generation endpoint."],
			["Anthropic API", "What Muse Frontends run on — the deployer brings their own key."]
		]
	}
];
function StackPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/stack",
		eyebrow: "Scaffolding / The Stack",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "stack."
		})] }),
		intro: "Every tool and service in the operation, and what each one is actually for. A reference for Steve — and for anyone he works with.",
		updated: "2026-10-14",
		children: [GROUPS.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				n: String(i + 1).padStart(2, "0"),
				sub: i === 0 ? "What the whole thing is built on." : void 0,
				children: g.group
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
				head: g.head,
				rows: g.rows
			})]
		}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
				n: "07",
				sub: "The rule that keeps the list short.",
				children: ["Why this ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient",
					children: "list."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: "Every tool earns its place."
				}), " If something on this page stops pulling its weight, it gets cut — the stack stays small enough that one person can hold all of it in their head."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: "No tool sprawl, no zombie subscriptions."
				}), " New tools get a trial with a defined job; if the job isn't real, the tool doesn't stay."] })]
			})]
		})]
	});
}
//#endregion
export { StackPage as component };
