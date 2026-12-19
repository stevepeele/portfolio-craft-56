import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, t as CodeBlock } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.diagrams-DTR4T0_x.js
var import_jsx_runtime = require_jsx_runtime();
var PORTFOLIO_TOPOLOGY = `                          ┌─────────────────────────────┐
                          │      stevepeeleii.com       │
                          │   TanStack Start · Vercel   │
                          │  portfolio-craft-56 (main)  │
                          └──────┬──────────────┬───────┘
                                 │              │
              ┌──────────────────┘              └──────────────────┐
              │                                                   │
   ┌──────────▼──────────┐                           ┌───────────▼───────────┐
   │   Sanity CMS        │                           │   Supabase (dardo)    │
   │   k74pcbpp / prod   │                           │   sddcdfpgbgawoywup   │
   │   blog + content    │                           │   auth + lead tables  │
   └─────────────────────┘                           └───────────┬───────────┘
                                                                │
              ┌──────────────────┬──────────────┬────────────────┼───────────────┐
              │                  │              │                │               │
   ┌──────────▼───────┐ ┌────────▼────────┐ ┌───▼──────────┐ ┌──▼───────────┐ ┌─▼──────────────┐
   │ Mission Control  │ │ Local Growth Fix│ │  9 v2 apps   │ │    Vault     │ │ Sozo Loveland  │
   │ missioncontrol.  │ │  ops app        │ │ StagePlot AI │ │ vault.       │ │ sozo-loveland  │
   │ stevepeeleii.com │ │ (Vercel)        │ │ Profolio …   │ │ stevepeeleii │ │ (Vercel)       │
   └──────────────────┘ └─────────────────┘ │ GigSplit …   │ │ .com         │ └────────────────┘
                                           └──────────────┘ └────────────────┘
   Shared services (all properties): Segment analytics · Slack #deploys alerts
   · Linear (P-PLX-8 + per-app projects) · GitHub stevepeele`;
var SUPABASE_MAP = `  Supabase project "dardo" (sddcdfpgbgawoywupmvz, us-east-1)
  Free tier → 2-project limit → MULTIPLE APPS SHARE THIS PROJECT

  ┌──────────────────────────────────────────────────────────┐
  │ auth.users                                               │
  │  └─ Mission Control: steve@stevepeeleii.com only          │
  │  └─ per-app sign up/login (each v2 app ships auth)        │
  ├──────────────────────────────────────────────────────────┤
  │ lead tables                                              │
  │  ├─ growth-ladders signups (main site /growth-ladders)    │
  │  ├─ SPIIX signal submissions (service-only records)       │
  │  └─ per-app data (each app's own tables, same project)   │
  ├──────────────────────────────────────────────────────────┤
  │ service-only tables                                      │
  │  └─ AI access-denial state (SPIIX pathway recommender)    │
  │     — persists across restarts, no visitor data stored    │
  └──────────────────────────────────────────────────────────┘

  Client wiring: src/integrations/supabase/ (main site)
  Server keys: SUPABASE_SERVICE_ROLE_KEY — Vercel env, server-only, never in bundle`;
var DEPLOY_PIPELINE = `  MAIN SITE
  ─────────
  stevepeele/portfolio-craft-56 (GitHub, main)
      │ push  (via connector push_files API — plain git push has no creds on VM)
      ▼
  Vercel — GitHub integration (connected 2026-10-14)
      │ build: bun run build → .vercel/output
      ▼
  Production: stevepeeleii.com · www · hi

  APPS
  ────
  per-app GitHub repo (main) → Vercel project → auto-deploy on push
  (where connected; some apps deploy via Vercel dashboard)

  CAPS & GOTCHAS
  ──────────────
  • 402 api-deployments-free-per-day: 100 deploys/day cap — retry next day
  • Redeploy rebuilds the SAME commit — push to ship new code
  • Binary assets (og-image.jpg) can't push via connector API — use GitHub web UI
  • package-lock.json excluded from connector pushes (size limit)`;
var LEAD_FLOWS = `  /contact, /spiix/signal, /growth-ladders (visitor fills form)
                        │
            ┌───────────┴────────────┐
            ▼                        ▼
      formsubmit.co            Supabase (dardo)
      → steve@stevepeeleii.com  → lead tables
      (SPIIX "Get the signal")  (growth-ladders signups)

  NOTE: the HubSpot form/workflow path was killed by his "stop." (2026-10-09).
  Lead delivery is direct email + Supabase — no HubSpot routing.`;
var ANALYTICS_FANOUT = `  Page view / CTA click / form interaction
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
     Segment     HubSpot     PostHog
  (hardcoded   (portal     (deferred —
   write key,   22009185,   active only if
   __root.tsx)  chat+CRM)   VITE_POSTHOG_KEY set)

  Segment: initSegment + segmentPage on every client-side navigation
           track() on CTA events — see /scaffolding/architecture/analytics`;
var BLOG_FLOW = `  Steve edits at stevepeeleii.com/studio (Sanity Studio, /studio/$ wildcard)
      │  CORS: stevepeeleii.com + www.stevepeeleii.com, credentials allowed
      ▼
  Sanity API — project k74pcbpp, dataset production (GROQ, CDN images)
      │
      ▼
  Site fetches at request time (SSR) → /blog, /blog/:slug

  Every post: hero image + supporting visuals (his standing order).
  Posts end with "A note from the author" card + Related reading.`;
function DiagramsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/diagrams",
		eyebrow: "Scaffolding / Diagrams",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["How it all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "fits together."
		})] }),
		intro: "Topology, data maps, pipelines, and flows across the portfolio. ASCII on purpose — readable in any terminal, version-controlled like code.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "01",
					sub: "Main site, apps, shared backend, and shared services in one view.",
					children: ["Portfolio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "topology."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: PORTFOLIO_TOPOLOGY })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "One Supabase project backs many apps — the free-tier 2-project limit made sharing the architecture.",
					children: ["Supabase ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "data map."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: SUPABASE_MAP })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "03",
					sub: "GitHub → Vercel for the main site and every app.",
					children: ["Deploy ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "pipeline."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: DEPLOY_PIPELINE })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "04",
					sub: "Where visitor data goes when someone reaches out.",
					children: ["Lead capture ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "flows."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: LEAD_FLOWS })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "05",
					sub: "Every tracked event fans out to three destinations.",
					children: ["Analytics ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "fan-out."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: ANALYTICS_FANOUT })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "06",
					sub: "Sanity Studio → API → SSR pages.",
					children: ["Blog ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "publishing flow."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: BLOG_FLOW })]
			})
		]
	});
}
//#endregion
export { DiagramsPage as component };
