import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight, q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-footer-B9Rdfw-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.architecture.index-D0kMdn0l.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHead({ n, children, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "eyebrow",
			children: ["Scaffolding / ", n]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-4 text-3xl font-bold sm:text-4xl",
			children
		}),
		sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-3xl text-muted-foreground",
			children: sub
		}) : null
	] });
}
function CodeBlock({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel overflow-x-auto p-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre",
			children
		})
	});
}
var STACK_DIAGRAM = `┌─────────────────────────────────────────────────────────────────┐
│                        stevepeeleii.com                            │
│                    (TanStack Start · SSR)                          │
└──────────────┬──────────────────────────────┬─────────────────────┘
               │                              │
     ┌─────────▼──────────┐        ┌──────────▼──────────┐
     │   Sanity CMS       │        │   Supabase          │
     │   k74pcbpp         │        │   dardo             │
     │   dataset: prod    │        │   sddcdfpgbgawoywup │
     │   /studio (embed)  │        │   auth + lead data  │
     └────────────────────┘        └─────────────────────┘
               │                              │
     ┌─────────▼──────────────────────────────▼──────────┐
     │              Vercel (stevepeeles-projects)         │
     │   project: stevepeeleii · prj_FJURyGFI1tDorfFPbG  │
     │   GitHub stevepeele/portfolio-craft-56 → auto     │
     └──────────────────────────────────────────────────┘`;
var DEPLOY_DIAGRAM = `  stevepeele/portfolio-craft-56 (GitHub, main)
                    │  push
                    ▼
  ┌──────────────────────────────────────┐
  │  Vercel — GitHub integration          │  (connected 2026-10-14)
  │  auto-deploy on every push to main    │
  └──────────────┬───────────────────────┘
                 │  build: bun run build
                 │  output: .vercel/output
                 ▼
  ┌──────────────────────────────────────┐
  │  Production deployment                │
  │  stevepeeleii.com · www · hi          │
  └──────────────────────────────────────┘

  Manual path: Vercel dashboard → Deployments → "…" → Redeploy
  (Redeploy rebuilds the SAME commit — it does not pull latest.
   Push a commit to deploy new code.)`;
var LEAD_FLOW = `  Visitor fills form (/contact, /spiix/signal, /growth-ladders)
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
  formsubmit.co            Supabase (dardo)
  → steve@stevepeeleii.com  → lead tables
  (SPIIX signal)            (growth-ladders signups)`;
var BLOG_FLOW = `  Steve edits at /studio (Sanity Studio embedded, /studio/$ wildcard)
                    │  (CORS: stevepeeleii.com + www, credentials allowed)
                    ▼
  Sanity API — project k74pcbpp, dataset production
                    │  (GROQ queries, CDN images)
                    ▼
  Site fetches at request time (SSR) → /blog, /blog/:slug`;
var ANALYTICS_FLOW = `  Page view / CTA click / form interaction
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
     Segment     HubSpot     PostHog
  (hardcoded   (portal     (deferred —
   write key,   22009185,   active only if
   __root.tsx)  chat+CRM)   VITE_POSTHOG_KEY set)`;
var SCRIPT_ROWS = [
	{
		name: "Segment",
		where: "src/lib/segment.ts → __root.tsx (initSegment + segmentPage on nav)",
		what: "Sitewide analytics. Hardcoded write key. Page tracking on every client-side navigation; track() for CTA events.",
		status: "Live"
	},
	{
		name: "HubSpot",
		where: "__root.tsx line ~224 — js.hs-scripts.com/22009185.js",
		what: "Portal 22009185 (Pan Labs). Live Chat flows + CRM. Chat management cron replies as Steve's assistant.",
		status: "Live"
	},
	{
		name: "PostHog",
		where: "__root.tsx — posthog-js, gated on VITE_POSTHOG_KEY",
		what: "Product analytics. capture_pageview + autocapture OFF; manual trackPageview only. Skipped entirely until key is set.",
		status: "Deferred"
	},
	{
		name: "formsubmit.co",
		where: "src/lib/spiix-leads.ts, src/lib/growth-ladders-leads.ts, /spiix/signal route",
		what: "Lead delivery. SPIIX 'Get the signal' form emails steve@stevepeeleii.com directly. Growth-ladders signups → Supabase + FormSubmit.",
		status: "Live"
	},
	{
		name: "Sanity CDN",
		where: "Sanity client image URLs",
		what: "Blog/content images served from Sanity's CDN (cdn.sanity.io).",
		status: "Live"
	}
];
var ENV_ROWS = [
	{
		name: "VITE_SUPABASE_URL",
		scope: "client",
		where: "Vercel project env (production/preview/dev)"
	},
	{
		name: "VITE_SUPABASE_PUBLISHABLE_KEY",
		scope: "client",
		where: "Vercel project env"
	},
	{
		name: "SUPABASE_SERVICE_ROLE_KEY",
		scope: "server-only",
		where: "Vercel project env — never in client bundle"
	},
	{
		name: "VITE_SANITY_PROJECT_ID",
		scope: "client",
		where: "Vercel project env (k74pcbpp)"
	},
	{
		name: "VITE_SANITY_DATASET",
		scope: "client",
		where: "Vercel project env (production)"
	},
	{
		name: "VITE_SANITY_API_VERSION",
		scope: "client",
		where: "Vercel project env"
	},
	{
		name: "VITE_POSTHOG_KEY",
		scope: "client",
		where: "Vercel project env — unset = PostHog skipped"
	},
	{
		name: "VITE_POSTHOG_HOST",
		scope: "client",
		where: "Vercel project env (defaults to us.i.posthog.com)"
	}
];
var DNS_ROWS = [
	{
		host: "@",
		type: "A",
		value: "76.76.21.21",
		registrar: "GoDaddy (stevepeeleii.com zone)"
	},
	{
		host: "www",
		type: "CNAME",
		value: "cname.vercel-dns.com",
		registrar: "GoDaddy"
	},
	{
		host: "hi",
		type: "CNAME",
		value: "cname.vercel-dns.com",
		registrar: "GoDaddy"
	},
	{
		host: "signalsbyspii.com @",
		type: "302 redirect",
		value: "→ https://stevepeeleii.com/spiix",
		registrar: "IONOS (forwarding rule)"
	}
];
var REDIRECT_ROWS = [
	{
		source: "/writing, /writing/*",
		dest: "/blog, /blog/*",
		why: "Fold /Writing into /Blog (PLX-332)"
	},
	{
		source: "/spiix/monolith",
		dest: "/growth-ladders",
		why: "Monolith retired 2026-10-11"
	},
	{
		source: "*.vercel.app (old URLs)",
		dest: "stevepeeleii.com (path preserved)",
		why: "Post-migration canonicalization (PLX-329)"
	},
	{
		source: "/services",
		dest: "/spiix/compare",
		why: "Services consolidated"
	},
	{
		source: "/experience, /about, /cv, /recommendations",
		dest: "canonical equivalents",
		why: "Legacy URL cleanup"
	}
];
function ArchitecturePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen overflow-x-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "hero-surface border-b border-border/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-4xl px-5 py-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Home"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mt-8",
								children: "Scaffolding / Architecture"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-5 text-4xl font-bold sm:text-5xl",
								children: ["Main site ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "infrastructure."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-lg text-muted-foreground",
								children: "The single source of truth for how stevepeeleii.com works — stack, scripts, data flows, deploys, env vars, DNS. Unlisted and noindex; nothing links here."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs text-muted-foreground",
								children: "Rebuilt 2026-10-14 after the Lovable → Vercel migration (PLX-335) · prior version generated 2026-10-12"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
							n: "01",
							sub: "TanStack Start SSR on Vercel. Migrated off Lovable 2026-10-14 after the 00:30 EDT outage (corrupted hacking.ts → HTTP 500).",
							children: ["Stack ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "overview."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: STACK_DIAGRAM }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Framework"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"TanStack Start — SSR via Nitro with the Vercel preset. File-based routes in ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/routes/" }),
											"."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Hosting"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"Vercel project ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "stevepeeleii" }),
											" (",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "prj_FJURyGFI1tDorfFPbGab4PVTRUwO" }),
											"), team ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "stevepeeles-projects" }),
											"."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Source"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"GitHub ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "stevepeele/portfolio-craft-56" }),
											", branch ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
											". Auto-deploy connected 2026-10-14."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "CMS"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"Sanity project ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "k74pcbpp" }),
											", dataset ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "production" }),
											". Studio embedded at ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/studio" }),
											" (wildcard ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/studio/$" }),
											")."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Database"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"Supabase project ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "dardo" }),
											" (",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "sddcdfpgbgawoywupmvz" }),
											", us-east-1). Client in ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/integrations/supabase/" }),
											"."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Package manager"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: [
											"Bun. Build: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "bun run build" }),
											" → ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: ".vercel/output" }),
											"."
										]
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
							n: "02",
							sub: "Every third-party script on the site: where it's initialized, what it does, and whether it's live. Detail: /scaffolding/architecture/analytics.",
							children: ["Script ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "connections."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Script"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Initialized"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "What it does"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Status"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: SCRIPT_ROWS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border/60 align-top last:border-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-4 py-3 font-semibold",
											children: r.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "text-xs",
												children: r.where
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-muted-foreground",
											children: r.what
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: r.status === "Live" ? "text-emerald-400" : "text-amber-400",
												children: r.status
											})
										})
									]
								}, r.name)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/scaffolding/architecture/analytics",
							className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
							children: ["Deep dive: analytics wiring ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
							n: "03",
							sub: "How data moves through the site. Detail: /scaffolding/architecture/data-flows.",
							children: ["Data ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "flows."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 font-semibold",
									children: "Lead capture"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: LEAD_FLOW })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 font-semibold",
									children: "Blog / content"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: BLOG_FLOW })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 font-semibold",
									children: "Analytics fan-out"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: ANALYTICS_FLOW })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/scaffolding/architecture/data-flows",
							className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
							children: ["Deep dive: data flows ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
							n: "04",
							sub: "GitHub → Vercel. Auto-deploy connected 2026-10-14; before that, deploys were manual via dashboard.",
							children: ["Deployment ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "pipeline."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: DEPLOY_DIAGRAM }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Normal flow:"
									}),
									" push to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
									" → Vercel builds → production. No approval needed (standing)."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Rollback:"
								}), " Vercel dashboard → Deployments → promote a previous deployment."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "DNS rollback:"
									}),
									" GoDaddy A records back to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "185.158.133.1" }),
									" (old Lovable IPs). MX untouched."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Redirects live in:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "vercel.json" }),
									" (see section 07). Changes require a deploy."
								] })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "05",
						sub: "Names only — values live in Vercel project env (production / preview / dev). Never in the repo, never in chat.",
						children: ["Environment ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "variables."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Scope"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Where it's set"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ENV_ROWS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 align-top last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold",
										children: r.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted-foreground",
										children: r.scope
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted-foreground",
										children: r.where
									})
								]
							}, r.name)) })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "06",
						sub: "Four domains. DNS flipped 2026-10-14 ~02:03 EDT as part of the migration.",
						children: ["Domains & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "DNS."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Host"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Type"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Value"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Registrar"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: DNS_ROWS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 align-top last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold",
										children: r.host
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted-foreground",
										children: r.type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 font-mono text-xs text-muted-foreground",
										children: r.value
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted-foreground",
										children: r.registrar
									})
								]
							}, r.host)) })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "07",
						sub: "Canonicalization rules in vercel.json. All 301 unless noted.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "Redirects."
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Source"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Destination"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Why"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: REDIRECT_ROWS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 align-top last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-4 py-3 font-mono text-xs",
										children: r.source
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-4 py-3 font-mono text-xs text-muted-foreground",
										children: r.dest
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted-foreground",
										children: r.why
									})
								]
							}, r.source)) })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "08",
						sub: "The commands and locations that keep this page truthful.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "Runbook."
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-6 p-6 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Deploy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									"Push to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
									" — Vercel auto-deploys (connected 2026-10-14). Manual: Vercel dashboard → Deployments → \"…\" → Redeploy (rebuilds the same commit; push to ship new code)."
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Push code"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									"Plain ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "git push" }),
									" does not work from the VM (no credentials). Push via the GitHub connector ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "push_files" }),
									" API instead. Verify with ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "git fetch" }),
									" +",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "git show origin/main:<path>" }),
									"."
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Publish a blog post"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									"Edit at ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "stevepeeleii.com/studio" }),
									" (Sanity Studio). CORS origins",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://stevepeeleii.com" }),
									" and ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://www.stevepeeleii.com" }),
									" must allow credentials (set in sanity.io/manage → k74pcbpp → API → CORS Origins)."
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Secrets"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Vercel project env only. Supabase PAT in Secure Vault. Never in the repo, never in chat, never in this page."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Key references"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Linear: P-PLX-8 (Main Site) · PLX-325 (migration) · PLX-335 (this rebuild)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Sanity: project ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "k74pcbpp" }),
										", dataset ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "production" })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Supabase: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "sddcdfpgbgawoywupmvz" }),
										" (dardo, us-east-1)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"HubSpot: portal ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "22009185" }),
										" (Pan Labs)"
									] })
								]
							})] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-4xl px-5 pb-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "09",
						sub: "Assumptions and limits baked into the diagrams above.",
						children: ["Notes & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "caveats."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-6 list-disc space-y-2 pl-5 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lovable is dead for this site — no Lovable API, no Lovable deploys, no Lovable sync. Any doc still referencing it is stale." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"PostHog is instrumented but dormant until ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VITE_POSTHOG_KEY" }),
								" is set in Vercel env."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The AI quiz / SPIIX pathway recommender (ai.gateway.lovable.dev) was retired with the migration — quiz degrades gracefully." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Binary assets (og-image.jpg) can't push via the GitHub connector API — upload via GitHub web UI or Vercel dashboard." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "package-lock.json" }), " is excluded from connector pushes (size limit) — npm resolves from package.json."] })
						]
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { ArchitecturePage as component };
