import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-footer-B9Rdfw-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.architecture.analytics-DLudljK3.js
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
var SEGMENT_LIFECYCLE = `  __root.tsx mounts
        │
        ▼
  initSegment()            ← injects Segment snippet once (src/lib/segment.ts)
  segmentPage()            ← fires page() on initial load
  useSiteAnalytics(path)   ← behavioral hooks (src/lib/site-analytics.ts)
        │
  router.history.subscribe (client nav)
        │
        ▼
  segmentPage()            ← fires page() on every route change
  trackPageview()          ← PostHog pageview (no-ops unless key set)
        │
  components call track("CTA Clicked", { cta, location })
        │                    ← src/lib/segment.ts track()
        ▼
  window.analytics.track → Segment → workspace destinations`;
var EVENT_TABLE = [
	{
		event: "page",
		where: "__root.tsx — segmentPage() on mount + every client-side navigation (router.history.subscribe)",
		destination: "Segment → workspace destinations"
	},
	{
		event: "CTA Clicked",
		where: "Components via track() from src/lib/segment.ts (props: cta, location)",
		destination: "Segment → workspace destinations"
	},
	{
		event: "Engaged Visitor",
		where: "useSiteAnalytics — once per session when a visitor passes 2+ pages or 45+ active seconds (props: pages, seconds, path, visitor_type)",
		destination: "Segment → feeds the Slack lead-alert pipeline"
	},
	{
		event: "Scroll Depth Reached",
		where: "useSiteAnalytics — rAF-throttled scroll listener, thresholds 25 / 50 / 75 / 90% (props: depth, path)",
		destination: "Segment → workspace destinations"
	},
	{
		event: "Outbound Link Clicked",
		where: "useSiteAnalytics — delegated click listener; skips internal links, mailto:, tel: (props: url, text, location)",
		destination: "Segment → workspace destinations"
	},
	{
		event: "Page Engaged",
		where: "useSiteAnalytics — active-tab seconds counter, fires at 30 / 120s (props: seconds, path)",
		destination: "Segment → workspace destinations"
	},
	{
		event: "$pageview",
		where: "__root.tsx — trackPageview() on initial load + every client navigation",
		destination: "PostHog (deferred — skipped entirely unless VITE_POSTHOG_KEY is set)"
	},
	{
		event: "Lead submitted",
		where: "src/lib/spiix-leads.ts — /spiix/signal 'Get the signal' form, validated server-side",
		destination: "formsubmit.co → steve@stevepeeleii.com (direct email, no HubSpot) + Supabase (dardo) service-only record (one retry)"
	},
	{
		event: "Growth Ladders signup",
		where: "src/lib/growth-ladders-leads.ts + src/lib/growth-ladders.functions.ts — /growth-ladders signup/download form",
		destination: "Supabase (dardo) lead tables + FormSubmit backup email to steve@stevepeeleii.com"
	},
	{
		event: "Chat conversation",
		where: "HubSpot live chat widget on every page",
		destination: "HubSpot Conversations — portal 22009185 (Pan Labs)"
	}
];
function AnalyticsPage() {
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
								children: "Scaffolding / Architecture / Analytics"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-5 text-4xl font-bold sm:text-5xl",
								children: ["Analytics ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "wiring."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-lg text-muted-foreground",
								children: "How Segment, HubSpot, and PostHog are wired into stevepeeleii.com. Unlisted and noindex."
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
							children: ["Segment ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "lifecycle."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { children: SEGMENT_LIFECYCLE }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Init:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/lib/segment.ts" }),
									" exports ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "initSegment()" }),
									" (injects the Segment snippet once), ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "segmentPage()" }),
									" (fires ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "page()" }),
									"), and ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "track()" }),
									" (wraps ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "window.analytics.track" }),
									"). Write key is hardcoded in the file — client-safe by design, not a secret."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Wiring:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "__root.tsx" }),
									" calls ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "initSegment()" }),
									" + ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "segmentPage()" }),
									" on mount and re-fires ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "segmentPage()" }),
									" on every client-side navigation via ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "router.history.subscribe" }),
									". Behavioral hooks come from ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "useSiteAnalytics(pathname)" }),
									" in ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/lib/site-analytics.ts" }),
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Rule:"
								}), " analytics must never break the site — every call is wrapped in try/catch and all listeners are passive/guarded."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Build standard:"
								}), " Segment is installed on every build, no exceptions."] })
							]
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
							children: ["Event ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "taxonomy."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-3xl text-sm text-muted-foreground",
							children: "Every tracked event: where it fires and where the data lands. Segment is the primary pipeline; formsubmit.co and Supabase carry lead delivery; PostHog is dormant until its key is set."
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
											children: "Event"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Fired from"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Destination"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: EVENT_TABLE.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border/60 align-top last:border-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold",
											children: r.event
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-muted-foreground",
											children: r.where
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-muted-foreground",
											children: r.destination
										})
									]
								}, r.event)) })]
							})
						})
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
							children: ["Integration ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "notes."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "HubSpot:"
								}),
								" portal ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "22009185" }),
								" (Pan Labs). Script ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://js.hs-scripts.com/22009185.js" }),
								" is injected in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "__root.tsx" }),
								" (id ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "hs-script-loader" }),
								", async + defer, appended to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "document.body" }),
								")."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Flows:"
								}),
								" live chat only — no scripted branches, no AI agents, zero personalization tokens (standing order). Conversations land in the HubSpot inbox; the ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "hubspot-chat-watch" }),
								" cron replies as Steve's assistant using on-site facts, and tricky threads escalate to him."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "formsubmit.co:"
								}),
								" the SPIIX 'Get the signal' form at ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/spiix/signal" }),
								" is validated server-side in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/lib/spiix-leads.ts" }),
								", then delivered via formsubmit.co JSON straight to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "steve@stevepeeleii.com" }),
								" — direct email, no HubSpot routing — plus a service-only submission record in Supabase (dardo) with one retry."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Growth Ladders:"
								}),
								" signups in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/lib/growth-ladders-leads.ts" }),
								" go to Supabase (dardo) lead tables first, with a FormSubmit backup email. Lead delivery must never delay reading access — the Monolith and downloads stay available even if delivery fails."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Sanity CDN:"
								}),
								" blog and content images are served from Sanity's CDN (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cdn.sanity.io" }),
								") via the Sanity client's image-URL builder — project ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "k74pcbpp" }),
								", dataset ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "production" }),
								". No image bytes live in the repo."
							] })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-4xl px-5 pb-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "04"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-3xl font-bold",
							children: ["PostHog ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "(deferred)."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel space-y-3 p-6 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Instrumented in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "__root.tsx" }),
								" via ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "posthog-js" }),
								" but ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-400",
									children: "inactive"
								}),
								": ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "capture_pageview" }),
								" and ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "autocapture" }),
								" are off, and the module no-ops unless ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VITE_POSTHOG_KEY" }),
								" is set in the Vercel project env. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "trackPageview()" }),
								" is called on initial load and every client-side navigation, so activation needs no code change."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"To activate: set ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VITE_POSTHOG_KEY" }),
								" (+ optional ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VITE_POSTHOG_HOST" }),
								", defaults to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://us.i.posthog.com" }),
								") in the Vercel project env and redeploy."
							] })]
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { AnalyticsPage as component };
