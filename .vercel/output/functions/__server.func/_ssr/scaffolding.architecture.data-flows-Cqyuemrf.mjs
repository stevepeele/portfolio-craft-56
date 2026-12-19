import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-footer-B9Rdfw-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.architecture.data-flows-Cqyuemrf.js
var import_jsx_runtime = require_jsx_runtime();
function CodeBlock({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel overflow-x-auto p-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre",
			children
		})
	});
}
var SPIIX_LEAD = `  /spiix/signal — "Get the signal" form
        │  (name, email, company, message)
        ▼
  src/lib/spiix-leads.ts
        │  validated server-side
        ├──► formsubmit.co → steve@stevepeeleii.com   (direct email, no HubSpot)
        └──► Supabase (dardo) → service-only submission record (one retry)`;
var GL_LEAD = `  /growth-ladders — signup / download form
        │
        ▼
  src/lib/growth-ladders-leads.ts + src/lib/growth-ladders.functions.ts
        │
        ├──► Supabase (dardo) → lead tables
        └──► FormSubmit JSON → steve@stevepeeleii.com (backup delivery)`;
var BLOG_READ = `  Visitor → /blog or /blog/:slug  (SSR)
        │
        ▼
  TanStack Start server function
        │  GROQ query via Sanity client
        ▼
  Sanity API — k74pcbpp / production
        │  (images via cdn.sanity.io)
        ▼
  Rendered HTML → visitor`;
var BLOG_WRITE = `  Steve → stevepeeleii.com/studio  (embedded Sanity Studio, /studio/$ wildcard)
        │  login: Google / GitHub / email
        │  CORS: stevepeeleii.com + www.stevepeeleii.com (credentials allowed)
        ▼
  Sanity API — mutations to k74pcbpp / production
        │
        ▼
  Published → live on next page request (no rebuild needed)`;
var CHAT_FLOW = `  Visitor → HubSpot live chat widget (portal 22009185)
        │
        ▼
  HubSpot Conversations inbox
        │
        ▼
  cron hubspot-chat-watch (every 15 min)
        │  replies as Steve's assistant (on-site facts only)
        └──► tricky threads → escalated to Steve with thread link`;
function DataFlowsPage() {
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
								to: "/scaffolding/architecture",
								className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Architecture"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mt-8",
								children: "Scaffolding / Architecture / Data flows"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-5 text-4xl font-bold sm:text-5xl",
								children: ["Data ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "flows."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-lg text-muted-foreground",
								children: "Every path data takes through stevepeeleii.com — leads, content, analytics, chat. Unlisted and noindex."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "01"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["SPIIX signal ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "leads."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: SPIIX_LEAD }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Lead delivery must never delay reading access — the Monolith stays available even if delivery fails."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "02"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["Growth Ladders ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "signups."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: GL_LEAD })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "03"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["Blog ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "read path."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: BLOG_READ })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl space-y-6 px-5 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "04"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["Blog ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "write path."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: BLOG_WRITE })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-4xl px-5 pb-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "05"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["HubSpot ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "chat."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: CHAT_FLOW })
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { DataFlowsPage as component };
