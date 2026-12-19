import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill, t as CodeBlock } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { t as scaffolding_deploys_default } from "./scaffolding-deploys-cKkWrV5K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.deploys-DJdLvz_j.js
var import_jsx_runtime = require_jsx_runtime();
var PIPELINE = `  MAIN SITE
  stevepeele/portfolio-craft-56 (GitHub, main)
      │ push  (connector push_files API — plain git push has no creds on VM)
      ▼
  Vercel "stevepeeleii" — GitHub integration (connected 2026-10-14)
      │ build: bun run build → .vercel/output
      ▼
  Production: stevepeeleii.com · www · hi

  APPS
  per-app GitHub repo (main) → Vercel project → auto-deploy on push
  (where connected; some apps deploy via Vercel dashboard)

  ROLLBACK
  Vercel dashboard → Deployments → promote a previous READY deployment.
  DNS rollback: GoDaddy A records back to 185.158.133.1 (old Lovable IPs).`;
function DeploysPage() {
	const data = scaffolding_deploys_default;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/deploys",
		eyebrow: "Scaffolding / Deploys",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["What shipped, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "where."
		})] }),
		intro: "The deploy pipeline plus the recent deploy log across the portfolio. Refreshed daily by the changelog updater — entries merge Vercel deployment state with the GitHub commits that triggered them.",
		updated: data.generated_at.slice(0, 10),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "GitHub → Vercel. Auto-deploy connected 2026-10-14.",
					children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "pipeline."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: PIPELINE }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Main site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: data.pipeline.main_site
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Apps"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: data.pipeline.apps
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: data.note,
					children: ["Recent ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "deploys."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"Date",
						"Project",
						"Env",
						"Status",
						"Note"
					],
					rows: data.deploys.map((d) => [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs",
							children: d.date
						}),
						d.project,
						d.env,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: d.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [d.note, d.ref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "ml-2 font-mono text-xs text-muted-foreground",
							children: d.ref
						}) : null] })
					])
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Generated ",
						data.generated_at,
						". Statuses: READY = live in production · BLOCKED = deploy attempted but held (see note) · FAILED = build or deploy error."
					]
				})
			]
		})]
	});
}
//#endregion
export { DeploysPage as component };
