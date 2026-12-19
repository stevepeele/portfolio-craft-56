//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding-projects-C19_-u35.js
/**
* Portfolio inventory for /scaffolding/projects.
* Reconciled 2026-10-14 against the research inventory at
* ~/workspace/scaffolding-build/portfolio-inventory.json (23 projects,
* Linear projects P-PLX-8–P-PLX-27, live URLs verified where marked confirmed).
* No secret values — names only.
*/
var SCAFFOLDING_PROJECTS = [
	{
		slug: "main-site",
		name: "stevepeeleii.com",
		tagline: "Portfolio, SPIIX, blog, building log",
		status: "Live",
		linearProject: "P-PLX-8 Main Site",
		linearIssue: "PLX-398",
		repo: "stevepeele/portfolio-craft-56",
		vercelProject: "stevepeeleii (prj_FJURyGFI1tDorfFPbGab4PVTRUwO)",
		liveUrl: "https://stevepeeleii.com",
		stack: "TanStack Start (React SSR) · Vercel · Sanity k74pcbpp/production · Supabase dardo · Segment + PostHog · Drizzle · Bun",
		description: "The main site — portfolio, SPIIX advisory, blog (Sanity CMS), /building log with live Linear board, music, contact. Migrated off Lovable to Vercel 2026-10-14; auto-deploys on push to main. This docs hub lives here under /scaffolding (unlisted, noindex, no nav links).",
		notes: ["Segment sitewide (hardcoded write key, src/lib/segment.ts); HubSpot portal 22009185; PostHog dormant until VITE_POSTHOG_KEY set", "Blog standard: every post has hero image + visuals; ends with author card + Related reading"],
		confidence: "confirmed"
	},
	{
		slug: "profolio",
		name: "Profolio",
		tagline: "One baseline, many stories",
		status: "Live (v2)",
		linearProject: "P-PLX-9",
		repo: "~/workspace/profolio",
		vercelProject: "profolio",
		liveUrl: "https://profolio.stevepeeleii.com",
		stack: "Vanilla JS static (no build step) · Supabase Auth (email/password + magic link) · Stripe · PostHog",
		description: "Portfolio storytelling app. v2 live 2026-10-12 with splash landing, auth, and user settings. The only app with its OWN Supabase project (not shared).",
		notes: ["api/ serverless: Stripe checkout / webhook / portal — live $29/yr product", "Has a /hacking/profolio page on the main site (hack nav upkeep)"],
		confidence: "confirmed"
	},
	{
		slug: "stageplot-ai",
		name: "StagePlot AI",
		tagline: "Input list → stage plot",
		status: "Live (v2)",
		linearProject: "P-PLX-10",
		repo: "~/workspace/stageplot-ai",
		vercelProject: "stageplot-ai",
		liveUrl: "https://stageplot.stevepeeleii.com",
		stack: "Vanilla JS static (no build step) · Supabase Auth (shared dardo project)",
		description: "Generates stage plots from input lists. v2 live 2026-10-12. localStorage-first — no dedicated Supabase tables (auth only).",
		notes: ["Has a /hacking/stageplot-ai page on the main site"],
		confidence: "confirmed"
	},
	{
		slug: "monitor-mix-cheat",
		name: "Monitor Mix Cheat",
		tagline: "Monitor mix cheat sheets",
		status: "Live (v2)",
		linearProject: "P-PLX-12",
		repo: "~/workspace/monitor-mix-cheat",
		vercelProject: "monitor-mix-cheat",
		liveUrl: "https://monitormix.stevepeeleii.com",
		stack: "Vanilla JS static (no build step) · Supabase Auth (shared dardo project) · PostHog",
		description: "Cheat sheets for monitor mixes. v2 live 2026-10-12.",
		notes: [
			"Supabase table: mmc_cheat_sheet_shares",
			"Publish/launch decision pending per project record",
			"Old URL monitor-mix-cheat.vercel.app still works"
		],
		confidence: "confirmed"
	},
	{
		slug: "binsly",
		name: "Binsly",
		tagline: "Own your link layer",
		status: "Live · Base44 exception",
		linearProject: "P-PLX-11",
		repo: "Base44 (external builder — no self-hosted repo)",
		liveUrl: "https://linklib.base44.app",
		stack: "Base44",
		description: "Link-layer app. The standing exception to the custom-code rule — stays on Base44 per his order. v2 live 2026-10-12.",
		notes: [
			"Contact: contact@heybinsly.lol",
			"Has a /hacking/binsly page on the main site",
			"Instagram → X autopost watcher runs every 30 min"
		],
		confidence: "confirmed"
	},
	{
		slug: "dardo",
		name: "Dardo",
		tagline: "AI sidekick for agents",
		status: "Live (v2)",
		linearProject: "P-PLX-13",
		repo: "~/workspace/dardo",
		vercelProject: "dardo",
		liveUrl: "https://dardo.stevepeeleii.com",
		stack: "Vite + React · Supabase Auth + data (own project) · PostHog",
		description: "AI sidekick for agents. v2 live 2026-10-12. Its Supabase project (sddcdfpgbgawoywupmvz) is the shared backend for the portfolio — 7 of 9 v2 apps share it.",
		notes: ["Tables: captures, mileage_entries, expense_entries, follow_up_drafts", "Has a /hacking/dardo page on the main site"],
		confidence: "confirmed"
	},
	{
		slug: "stampd",
		name: "Stampd",
		tagline: "Shift & pay tracker",
		status: "Live (v3)",
		linearProject: "P-PLX-14",
		repo: "~/workspace/stampd",
		vercelProject: "stampd",
		liveUrl: "https://stampd.stevepeeleii.com",
		stack: "Vite + React · Supabase (shared dardo project) · PostHog",
		description: "Shift and pay tracker. v3 live 2026-10-12.",
		notes: ["Tables: stampd_shifts, stampd_work_types, stampd_locations, stampd_pay_settings, stampd_crews, stampd_crew_memberships, stampd_share_links", "Has a /hacking/stampd page on the main site"],
		confidence: "confirmed"
	},
	{
		slug: "repurpose-engine",
		name: "Repurpose Engine",
		tagline: "One post, ten platforms",
		status: "Live (v2) · AI key pending",
		linearProject: "P-PLX-15",
		repo: "~/workspace/repurpose-engine",
		vercelProject: "repurpose-engine",
		liveUrl: "https://repurpose.stevepeeleii.com",
		stack: "Vite + React · /api/generate.ts (OpenAI) · Supabase (shared dardo project) · PostHog",
		description: "Repurposes one post across ten platforms. /api/generate is wired to OpenAI — goes live when he pastes the key. v2 live 2026-10-12.",
		notes: [
			"Env names: OPENAI_API_KEY, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_POSTHOG_KEY",
			"History/favorites likely localStorage (no dedicated tables)",
			"Has a /hacking/repurpose-engine page on the main site"
		],
		confidence: "confirmed"
	},
	{
		slug: "gigsplit",
		name: "GigSplit",
		tagline: "Band pay splitter",
		status: "Live (v2)",
		linearProject: "P-PLX-16",
		repo: "~/workspace/gigsplit",
		vercelProject: "gigsplit",
		liveUrl: "https://gigsplit.stevepeeleii.com",
		stack: "Vite + React · Supabase Auth (shared dardo project) · PostHog",
		description: "Splits band pay. v2 live 2026-10-12. localStorage-first — no dedicated Supabase tables.",
		notes: ["Has a /hacking/gigsplit page on the main site"],
		confidence: "confirmed"
	},
	{
		slug: "quotequick",
		name: "QuoteQuick",
		tagline: "Contractor quotes in minutes",
		status: "Live (v2)",
		linearProject: "P-PLX-17",
		repo: "~/workspace/quotequick",
		vercelProject: "quotequick",
		liveUrl: "https://quotequick.stevepeeleii.com",
		stack: "Vite + React · Supabase (shared dardo project) · jsPDF · PostHog",
		description: "Contractor quotes in minutes. v2 live 2026-10-12.",
		notes: ["Tables: qq_customers, qq_quotes, qq_catalog_items", "Has a /hacking/quotequick page on the main site"],
		confidence: "confirmed"
	},
	{
		slug: "mission-control",
		name: "Mission Control",
		tagline: "Ops dashboard — Linear, PostHog, revenue, activity",
		status: "Live · deploy pending",
		linearProject: "P-PLX-18",
		repo: "~/workspace/mission-control",
		vercelProject: "mission-control (team stevepeeles-projects)",
		liveUrl: "https://missioncontrol.stevepeeleii.com",
		stack: "Vite + React · /api serverless (Linear, PostHog, Stripe proxies) · Supabase Auth (steve@stevepeeleii.com only) · PostHog",
		description: "His private ops dashboard: Linear (70 open issues), PostHog visitors, revenue/MRR, activity feed, ship status. All 10 /api/* endpoints pulling fresh as of 2026-10-14.",
		notes: ["GitHub commits feed fixed in code 2026-10-14 (unauthenticated fallback) — deploy blocked by Vercel 402 daily cap; retry cron Thu 2026-10-15 06:00 ET", "Vercel deployments feed needs VERCEL_TOKEN (he mints at vercel.com/account/tokens) — tracked as goal_13f2fa34714b"],
		confidence: "confirmed"
	},
	{
		slug: "local-growth-engine",
		name: "Local Growth Engine",
		tagline: "Ops app — prospect teardowns + outreach sequencing",
		status: "Live · operator-only",
		linearProject: "P-PLX-19",
		linearIssue: "PLX-316",
		repo: "stevepeele/local-growth-engine-app",
		vercelProject: "local-growth-engine",
		liveUrl: "https://local-growth-engine.vercel.app",
		stack: "Next.js 16 App Router · Supabase (SSR) · OpenAI (teardowns) · Segment server-side tracking",
		description: "Internal ops app for the local-growth business: prospect pages with completed teardowns, first-touch draft composer in his template voice, draft → Approve → 'Mark sent' flow. Operator-only — not public, no Pub label.",
		notes: [
			"No send mechanism in the codebase (verified by grep) — nothing goes out without his word",
			"OpenAI key is pasted in Settings → AI & analytics keys (his action); public intake needs it as a Vercel env var too",
			"Deployed to Vercel production READY 2026-10-14 (commit 9d590e2)"
		],
		confidence: "confirmed"
	},
	{
		slug: "fliplist",
		name: "FlipList",
		tagline: "Marketplace listing manager",
		status: "Live",
		linearProject: "P-PLX-23",
		repo: "~/workspace/fliplist",
		vercelProject: "fliplist",
		liveUrl: "https://fliplist.stevepeeleii.com",
		stack: "Next.js 14 App Router + Tailwind · Supabase (shared dardo project, fliplist schema) · magic-link + password auth",
		description: "Marketplace listing manager. Pub-labeled. v1 scope: item CRUD + photo multi-upload (Supabase Storage), per-platform formatter, guided publish flow with deep links, status tracker.",
		notes: [],
		confidence: "confirmed"
	},
	{
		slug: "ai-ops-command-center",
		name: "AI Ops Command Center",
		tagline: "Monitoring-only ops console",
		status: "Live",
		linearProject: "P-PLX-21",
		repo: "~/workspace/ai-ops-command-center",
		vercelProject: "ai-ops-command-center",
		liveUrl: "https://aiops.stevepeeleii.com",
		stack: "Next.js 14 App Router · Supabase (SSR) · Tailwind · Vercel",
		description: "Ops console with a strict monitoring-only rule: never sends prompts, invokes models, or changes infra (README + BUILD_SPEC.md). Custom code — corrected 2026-10-14, not Base44. Pub-labeled.",
		notes: [],
		confidence: "confirmed"
	},
	{
		slug: "muse-templates",
		name: "Muse Templates (Vault)",
		tagline: "98 prompt templates, skills, crons, workflows + 5 scaffolding kits",
		status: "Live",
		linearProject: "P-PLX-24",
		linearIssue: "PLX-418",
		repo: "~/workspace/muse-templates",
		vercelProject: "muse-templates",
		liveUrl: "https://vault.stevepeeleii.com",
		stack: "Vanilla JS static (no build step) · client-rendered gallery (templates-a–e.js + kits.js)",
		description: "The Muse Vault — 98 templates: 32 system prompts, 25 skills, 15 crons & automations, 26 workflows; 3 curated packs (Founder, Creator, Job Hunt). Rebranded promptvault → Muse Templates. Launched on Product Hunt 2026-10-14 09:00 ET (channels: PH + Medium + website only). Scaffolding Kits (PLX-418, built 2026-10-14): 5 pre-wired frameworks (Morning OS, Content Flywheel, Job Hunt Engine, Money Autopilot, Desktop Operator) with interactive SVG skill-map diagrams showing interconnections + orchestration order, a cross-kit interconnect map, and copyable kit prompts.",
		notes: [
			"Site is client-rendered — text fetches show it empty; verify in the live browser",
			"Launch post at /blog/promptvault-launch (PLX-330)",
			"Kits deploy rides the vault-deploy-retry cron Thu 2026-10-15 13:00 ET (Vercel 100/day cap blocked the 10-14 push); deploy.py FILES now includes kits.js"
		],
		confidence: "confirmed"
	},
	{
		slug: "interview-prep-ai",
		name: "Prepwise (Interview Prep AI)",
		tagline: "Interview preparation app",
		status: "In build",
		linearProject: "P-PLX-25 / P-PLX-26",
		linearIssue: "PLX-339",
		repo: "~/workspace/interview-prep-app",
		vercelProject: "prepwise",
		liveUrl: "https://prepwise.stevepeeleii.com",
		stack: "Next.js 16 App Router · Supabase (shared dardo project, interview_prep_ai schema) · OpenAI gpt-4o-mini (key pasted in Settings) · Segment server-side",
		description: "Interview preparation app, currently in build (PLX-339 In Progress).",
		notes: [
			"statusLog 2026-10-14 reports the live splash at prepwise.stevepeeleii.com — treat the subdomain as canonical",
			"TWO duplicate Linear projects exist (P-PLX-25 and P-PLX-26, created seconds apart 2026-10-14) — consolidation pending",
			"Supersedes the earlier PrepEdge v1 (~/workspace/interview-prep-ai-app)"
		],
		confidence: "inferred"
	},
	{
		slug: "snout",
		name: "Snout",
		tagline: "Absorbed into Forge — retired as standalone",
		status: "Absorbed",
		linearProject: "P-PLX-22",
		repo: "~/workspace/snout",
		stack: "Next.js 16 App Router + React 19 + TypeScript + Tailwind v4 (local build, never deployed)",
		description: "Retired as a standalone product 2026-10-14 (Steve's call). The tier engine (signal detection: auth, realtime, AI, payments, storage, CMS, mobile, scale) and 30-platform database across 10 layers are absorbed into Forge's Stack stage (P-PLX-31).",
		notes: ["Built and verified locally 2026-10-12 but never deployed — no Vercel project, no live URL", "P-PLX-22 closed as absorbed; launch checklist PLX-240 retired"],
		confidence: "confirmed"
	},
	{
		slug: "forge",
		name: "Forge (working title)",
		tagline: "Idea in, product out — sequential guided engineering",
		status: "Concept",
		linearProject: "P-PLX-31",
		linearIssue: "PLX-452",
		stack: "TBD — Next.js + Supabase + Vercel per build standards",
		description: "Startup/product starter engine for online builders: a raw concept runs Clarify → Stack → Scope → Build → Ship/iterate, in Guided, Assisted, or Intelligent modes. Discovery-first positioning against Lovable/v0/Bolt. Absorbed Snout (P-PLX-22) as the Stack stage. PRD v1 written 2026-10-14; no build authorized.",
		notes: ["Name is Lauren's placeholder — his call", "PRD: ~/workspace/your_files/forge-prd.md"],
		confidence: "confirmed"
	},
	{
		slug: "sozo-loveland",
		name: "Sozo Loveland",
		tagline: "Church site rebuild — staging only",
		status: "Staging preview",
		linearProject: "P-PLX-27",
		repo: "~/workspace/sozo-loveland",
		vercelProject: "sozo-loveland (+ sozo-loveland-staging)",
		stack: "Static HTML/CSS/JS · Vercel",
		description: "Sozo Loveland church site rebuild (his father co-pastors). STAGING PREVIEW ONLY — no DNS changes, no go-live, gated on his explicit word (PLX-382).",
		notes: ["Also the pickup point for his Marketplace sales", "Vercel Authentication (SSO) disabled 2026-10-14 on the existing sozo-loveland project"],
		confidence: "confirmed"
	},
	{
		slug: "spiix-standalone",
		name: "SPIIX standalone",
		tagline: "Standalone SPIIX microsite (signalsbyspii.com)",
		status: "In dev · no deploy yet",
		linearProject: "P-PLX-8 Main Site",
		repo: "~/workspace/spiix-standalone",
		liveUrl: "https://signalsbyspii.com",
		stack: "TanStack Start (React) · Radix UI · AI SDK · Drizzle",
		description: "Standalone SPIIX microsite. No deploy record found yet — verify before linking. Extraction notes in the workspace.",
		notes: ["signalsbyspii.com currently 302-redirects to stevepeeleii.com/spiix (IONOS forwarding)"],
		confidence: "inferred"
	},
	{
		slug: "foster",
		name: "Foster",
		tagline: "Emergency home services (insurance-paid mitigation)",
		status: "Live (Lovable)",
		linearProject: "—",
		repo: "Lovable-hosted (no self-hosted repo)",
		liveUrl: "https://foster-group.lovable.app",
		stack: "Lovable (predates the no-Lovable rule for this property)",
		description: "Emergency home services — insurance-paid water/fire mitigation, DBA Foster. Line (513) 549-6103. Launch doc, contract packet, and brand assets in Drive folder 'Foster'.",
		notes: ["Naming breakthrough 2026-10-02: urgency to rally around those we care for", "Deductible-only, rest direct with carrier; connectors first, never pitch/sell"],
		confidence: "confirmed"
	},
	{
		slug: "indie-page",
		name: "Indie Page",
		tagline: "indiepa.ge/steve — bio + links",
		status: "Built · not live",
		linearProject: "—",
		repo: "Indie Page (external hosted)",
		liveUrl: "https://indiepa.ge/steve",
		stack: "Indie Page (hosted)",
		description: "Bio + 10 links, dark monochrome theme. Username 'steve' kept. NOT LIVE — deploy is paywalled ($55/year or $45 lifetime); his call.",
		notes: ["He signs in himself on his own device; the ?username= admin param is ignored under the signed-in username"],
		confidence: "confirmed"
	},
	{
		slug: "fox-scott-preview",
		name: "Fox Scott (client preview)",
		tagline: "Client preview site",
		status: "Live (preview)",
		linearProject: "P-PLX-19",
		repo: "~/workspace/fox-scott-build/site",
		vercelProject: "fox-scott-preview",
		liveUrl: "https://fox-scott-preview.vercel.app",
		stack: "Static HTML + HubSpot chat snippet · Vercel",
		description: "Client preview site under the Local Growth Engine umbrella. Deploy script at ~/workspace/fox-scott-build/deploy.py.",
		notes: ["Linear attribution inferred (client preview under Local Growth Engine)"],
		confidence: "inferred"
	},
	{
		slug: "landing-page-roast",
		name: "Landing Page Roast",
		tagline: "Planned — not built",
		status: "Planned",
		linearProject: "P-PLX-7 Sprint",
		repo: "— (no code yet)",
		stack: "Planned (not built)",
		description: "Roast v1 ordered 2026-10-12. No code exists yet.",
		notes: ["Sibling sprint-planned but unbuilt: SubjectLine Lab, Proposal Pilot, UTM Builder Pro"],
		confidence: "confirmed"
	},
	{
		slug: "spiix",
		name: "SPIIX (on main site)",
		tagline: "Strategic OS — advisory section",
		status: "Live (section)",
		linearProject: "P-PLX-8 Main Site",
		liveUrl: "https://stevepeeleii.com/spiix",
		repo: "stevepeele/portfolio-craft-56 (section)",
		stack: "Part of main site (TanStack Start) — own scoped industrial visual system + shared shell",
		description: "The SPIIX Strategic OS lives under /spiix on the main site with its own scoped visual system. The Monolith (Document 01, 8 chapters) was retired 2026-10-11 → /growth-ladders. GET THE SIGNAL form at /spiix/signal emails him directly via formsubmit.co.",
		notes: ["Full text captured 2026-10-09 at ~/workspace/your_files/spiix-monolith-full-text.md (+ Dropbox Muse Library)"],
		confidence: "confirmed"
	}
];
function getProject(slug) {
	return SCAFFOLDING_PROJECTS.find((p) => p.slug === slug);
}
//#endregion
export { getProject as n, SCAFFOLDING_PROJECTS as t };
