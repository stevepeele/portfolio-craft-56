import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { C as useRouter, J as redirect, _ as Outlet, b as createRootRouteWithContext, d as Scripts, f as HeadContent, h as createRouter, p as useLocation, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { K as ArrowRight, N as Compass, t as X } from "../_libs/lucide-react.mjs";
import { t as Sc } from "../_libs/posthog-js.mjs";
import { a as spiixDistinctId, c as spiixTrack, i as spiixDecorate, l as track, n as initSpiix, o as spiixIdentify, s as spiixPageview } from "./segment-DegiKAyI.mjs";
import { t as Route } from "./blog._slug-S7XaU6VC.mjs";
import { t as Route$97 } from "./blog.category._slug-CT3FxeS_.mjs";
import { t as Route$98 } from "./blog.index-B10B2p8R.mjs";
import { t as Route$99 } from "./experience.case-studies._slug-Cn3M0DXr.mjs";
import { t as getSpiixEngagement } from "./spiix-Ur6x7zlM.mjs";
import { o as pathways, t as OPEN_GUIDE_EVENT } from "./navigation-ItF4gZWy.mjs";
import { s as scaffoldingHead } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { t as project } from "./music.coldharbour-g-HU8-P4.mjs";
import { t as project$1 } from "./music.gravefriends-LtZ1m2rL.mjs";
import { t as project$2 } from "./music.utdw-CnrqEV4J.mjs";
import { t as project$3 } from "./music.vacillantes-Bo23YEFy.mjs";
import { t as project$4 } from "./music.wasted-away-BklNozcH.mjs";
import { t as Route$100 } from "./preview._slug-CYo30SoF.mjs";
import { t as Route$101 } from "./hacking._appSlug.changelog-CpeLYWPb.mjs";
import { t as Route$102 } from "./scaffolding.projects._slug-BACCK1cG.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Ckhy7XIf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SpiiGuide() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const panelRef = (0, import_react.useRef)(null);
	const triggerRef = (0, import_react.useRef)(null);
	const returnFocus = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onOpen = () => {
			returnFocus.current = document.activeElement;
			setOpen(true);
		};
		window.addEventListener(OPEN_GUIDE_EVENT, onOpen);
		return () => window.removeEventListener(OPEN_GUIDE_EVENT, onOpen);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const panel = panelRef.current;
		panel?.querySelector("a,button")?.focus();
		const onKey = (e) => {
			if (e.key === "Escape") close();
			if (e.key === "Tab" && panel) {
				const items = Array.from(panel.querySelectorAll("a,button"));
				const first = items[0];
				const last = items[items.length - 1];
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last?.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first?.focus();
				}
			}
		};
		const onDown = (e) => {
			const t = e.target;
			if (!panel?.contains(t) && !triggerRef.current?.contains(t)) close();
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onDown);
		const previousOverflow = document.body.style.overflow;
		if (window.matchMedia("(max-width: 639px)").matches) document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [open]);
	function close(restore = true) {
		setOpen(false);
		if (restore) (returnFocus.current ?? triggerRef.current)?.focus?.();
	}
	if (pathname.startsWith("/spiix") || pathname.startsWith("/growth-ladders")) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] flex flex-col items-end sm:inset-x-auto sm:right-6 sm:bottom-6",
		children: [open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: panelRef,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "spii-guide-title",
			className: "spii-guide-panel pointer-events-auto mb-3 max-h-[min(70vh,560px)] w-full overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-4 shadow-2xl sm:w-[380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 px-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Find your way"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "spii-guide-title",
					className: "mt-1 font-display text-lg font-bold",
					children: "Which SPII do you need?"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => close(),
					"aria-label": "Close guide",
					className: "rounded-md p-1.5 text-muted-foreground hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-1.5",
				children: pathways.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: p.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: p.href,
					onClick: () => close(false),
					className: "group block rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-surface-raised focus-visible:border-primary focus-visible:outline-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center justify-between gap-2 text-sm font-semibold text-foreground",
							children: [p.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs text-muted-foreground",
							children: p.need
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-[11px] font-semibold tracking-widest text-primary uppercase",
							children: p.destination
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: p.to,
					...p.hash ? { hash: p.hash } : {},
					onClick: () => close(false),
					className: "group block rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-surface-raised focus-visible:border-primary focus-visible:outline-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center justify-between gap-2 text-sm font-semibold text-foreground",
							children: [p.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs text-muted-foreground",
							children: p.need
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-[11px] font-semibold tracking-widest text-primary uppercase",
							children: p.destination
						})
					]
				}) }, p.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			ref: triggerRef,
			type: "button",
			"aria-expanded": open,
			onClick: () => open ? close() : setOpen(true),
			className: "pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised px-4 py-2.5 text-sm font-semibold text-foreground shadow-lg transition-colors hover:border-primary/60",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, {
				className: "size-4 text-primary",
				"aria-hidden": "true"
			}), open ? "Close guide" : "Which SPII do you need?"]
		})]
	});
}
var styles_default = "/assets/styles-Cu3tfEK1.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
/**
* Sitewide behavioral analytics (PostHog, SPIIX-1227).
* Scroll depth, outbound link clicks, engaged time. Resets per page view.
* Passive listeners only; everything is guarded and cleaned up on route change.
*/
var SCROLL_DEPTHS = [
	25,
	50,
	75,
	90
];
var ENGAGED_AT = [30, 120];
var ENGAGED_VISITOR_PAGES = 2;
var ENGAGED_VISITOR_SECONDS = 45;
function isIdentified() {
	try {
		return sessionStorage.getItem("spiix_identified") === "1";
	} catch {
		return false;
	}
}
function checkEngagedVisitor(pages, seconds, path) {
	try {
		if (sessionStorage.getItem("seg_engaged_visitor")) return;
		if (pages > ENGAGED_VISITOR_PAGES || seconds > ENGAGED_VISITOR_SECONDS) {
			sessionStorage.setItem("seg_engaged_visitor", "1");
			track("Engaged Visitor", {
				pages,
				seconds,
				path,
				identified: isIdentified(),
				visitor_type: isIdentified() ? "known" : "anonymous"
			});
		}
	} catch {}
}
function useSiteAnalytics(path) {
	const fired = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		fired.current = /* @__PURE__ */ new Set();
		const seen = fired.current;
		let pages = 1;
		try {
			pages = parseInt(sessionStorage.getItem("seg_pages") || "0", 10) + 1;
			sessionStorage.setItem("seg_pages", String(pages));
		} catch {}
		checkEngagedVisitor(pages, 0, path);
		let ticking = false;
		const onScroll = () => {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(() => {
				ticking = false;
				const el = document.documentElement;
				const max = el.scrollHeight - el.clientHeight;
				if (max <= 0) return;
				const pct = Math.min(100, Math.round(window.scrollY / max * 100));
				for (const d of SCROLL_DEPTHS) {
					const key = `scroll-${d}`;
					if (pct >= d && !seen.has(key)) {
						seen.add(key);
						track("Scroll Depth Reached", {
							depth: d,
							path
						});
					}
				}
			});
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		const onClick = (e) => {
			const a = e.target.closest?.("a");
			if (!a?.href) return;
			if (a.href.startsWith("mailto:") || a.href.startsWith("tel:")) return;
			let url;
			try {
				url = new URL(a.href, location.href);
			} catch {
				return;
			}
			if (url.hostname === location.hostname) return;
			track("Outbound Link Clicked", {
				url: url.href,
				text: (a.textContent || "").trim().slice(0, 80),
				location: path
			});
		};
		document.addEventListener("click", onClick);
		let active = 0;
		const id = window.setInterval(() => {
			if (document.hidden) return;
			active += 1;
			for (const s of ENGAGED_AT) {
				const key = `engaged-${s}`;
				if (active >= s && !seen.has(key)) {
					seen.add(key);
					track("Page Engaged", {
						seconds: s,
						path
					});
				}
			}
			try {
				checkEngagedVisitor(parseInt(sessionStorage.getItem("seg_pages") || "1", 10), active, path);
			} catch {}
		}, 1e3);
		return () => {
			window.removeEventListener("scroll", onScroll);
			document.removeEventListener("click", onClick);
			window.clearInterval(id);
		};
	}, [path]);
}
var POSTHOG_KEY = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SANITY_DATASET": "production",
	"VITE_SANITY_PROJECT_ID": "k74pcbpp",
	"VITE_SUPABASE_PROJECT_ID": "oqnaszhvjkqdjbsybsmk",
	"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NBaGye7xXqF5wtYAZ12O6g_7XBIy9F6",
	"VITE_SUPABASE_URL": "https://oqnaszhvjkqdjbsybsmk.supabase.co"
}["VITE_POSTHOG_KEY"] ?? "phc_tN5yyT4HZcxr9XWPnMrEtPrD7gH2rnDiV59BKJsVwirX";
var POSTHOG_HOST = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SANITY_DATASET": "production",
	"VITE_SANITY_PROJECT_ID": "k74pcbpp",
	"VITE_SUPABASE_PROJECT_ID": "oqnaszhvjkqdjbsybsmk",
	"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NBaGye7xXqF5wtYAZ12O6g_7XBIy9F6",
	"VITE_SUPABASE_URL": "https://oqnaszhvjkqdjbsybsmk.supabase.co"
}["VITE_POSTHOG_HOST"];
function initAnalytics() {
	if (typeof window === "undefined") return;
	const isHi = window.location.hostname === "hi.stevepeeleii.com";
	initSpiix({
		key: POSTHOG_KEY,
		...POSTHOG_HOST ? { api_host: POSTHOG_HOST } : {},
		property_id: isHi ? "stevepeeleii.hi" : "stevepeeleii.main",
		brand: "stevepeeleii",
		surface: "web",
		person_profiles: "identified_only",
		autocapture: true
	});
	const w = window;
	w.posthog = Sc;
	w.spiix = {
		track: spiixTrack,
		identify: spiixIdentify,
		pageview: spiixPageview,
		decorate: spiixDecorate,
		distinctId: spiixDistinctId
	};
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$96 = createRootRouteWithContext()({
	head: ({ matches }) => {
		const pathname = matches[matches.length - 1]?.pathname ?? "/";
		return {
			meta: [
				{ charSet: "utf-8" },
				{
					name: "viewport",
					content: "width=device-width, initial-scale=1"
				},
				{ title: "Steve Peele II | Growth Marketing Leader, Operator & Musician" },
				{
					name: "description",
					content: "Steve Peele II is a growth marketing leader, operator, musician, and connector with 14+ years building scalable growth systems. $350M+ pipeline driven. Creator of SPIIX and Growth Ladders."
				},
				{
					name: "author",
					content: "Steve Peele II"
				},
				{
					name: "keywords",
					content: "growth marketing leader, marketing operations, demand generation, revenue growth, SaaS growth, fractional growth leader, fractional CMO, go-to-market strategy, marketing technology, lifecycle marketing, growth strategy, pipeline generation, ABM, account-based marketing, SPIIX, Growth Ladders, Steve Peele II, Cincinnati, remote growth consultant"
				},
				{
					name: "robots",
					content: "index, follow"
				},
				{
					property: "og:type",
					content: "website"
				},
				{
					property: "og:site_name",
					content: "Steve Peele II"
				},
				{
					property: "og:title",
					content: "Steve Peele II | Growth Marketing Leader, Operator & Musician"
				},
				{
					property: "og:description",
					content: "14+ years building scalable growth systems. $350M+ pipeline driven. Creator of SPIIX and Growth Ladders."
				},
				{
					property: "og:url",
					content: `https://stevepeeleii.com${pathname === "/" ? "" : pathname.replace(/\/$/, "")}`
				},
				{
					property: "og:image",
					content: "https://stevepeeleii.com/og-image.jpg"
				},
				{
					property: "og:image:width",
					content: "1200"
				},
				{
					property: "og:image:height",
					content: "630"
				},
				{
					property: "og:image:alt",
					content: "Steve Peele II — Growth Marketing Leader"
				},
				{
					name: "twitter:card",
					content: "summary_large_image"
				},
				{
					name: "twitter:site",
					content: "@stevepeeleii"
				},
				{
					name: "twitter:creator",
					content: "@stevepeeleii"
				},
				{
					name: "twitter:title",
					content: "Steve Peele II | Growth Marketing Leader, Operator & Musician"
				},
				{
					name: "twitter:description",
					content: "14+ years building scalable growth systems. $350M+ pipeline driven. Creator of SPIIX and Growth Ladders."
				},
				{
					name: "twitter:image",
					content: "https://stevepeeleii.com/og-image.jpg"
				},
				{
					name: "theme-color",
					content: "#faf8f4"
				}
			],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Person",
					name: "Steve Peele II",
					url: "https://stevepeeleii.com/",
					jobTitle: "Growth Marketing Leader",
					description: "Growth marketing leader, operator, musician, and connector with 14+ years building scalable growth systems. $350M+ pipeline driven. Creator of SPIIX and Growth Ladders.",
					sameAs: [
						"https://linkedin.com/in/spii",
						"https://x.com/stevepeeleii",
						"https://instagram.com/stevepeeleii"
					]
				})
			}],
			links: [
				{
					rel: "stylesheet",
					href: styles_default
				},
				{
					rel: "preconnect",
					href: "https://fonts.googleapis.com"
				},
				{
					rel: "preconnect",
					href: "https://fonts.gstatic.com",
					crossOrigin: "anonymous"
				},
				{
					rel: "stylesheet",
					href: "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap"
				},
				{
					rel: "icon",
					href: "/favicon.ico",
					type: "image/x-icon"
				},
				{
					rel: "shortcut icon",
					href: "/favicon.ico",
					type: "image/x-icon"
				},
				{
					rel: "icon",
					href: "/favicon-32x32.png",
					type: "image/png",
					sizes: "32x32"
				},
				{
					rel: "apple-touch-icon",
					href: "/apple-touch-icon.png",
					sizes: "180x180"
				}
			]
		};
	},
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "text/javascript",
				id: "hs-script-loader",
				async: true,
				defer: true,
				src: "//js.hs-scripts.com/22009185.js"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				async: true,
				src: "https://www.googletagmanager.com/gtag/js?id=G-Z4B1402EEQ"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-Z4B1402EEQ');" } })
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$96.useRouteContext();
	useSiteAnalytics(useLocation({ select: (s) => s.pathname }));
	(0, import_react.useEffect)(() => {
		if (document.getElementById("hs-script-loader")) return;
		const script = document.createElement("script");
		script.id = "hs-script-loader";
		script.src = "https://js.hs-scripts.com/22009185.js";
		script.async = true;
		script.defer = true;
		document.body.appendChild(script);
	}, []);
	(0, import_react.useEffect)(() => {
		initAnalytics();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiiGuide, {})]
	});
}
var $$splitComponentImporter$82 = () => import("./routes-Du4krXEy.mjs");
var Route$95 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "Steve Peele II | Growth Operator, Builder, and Musician" },
			{
				name: "description",
				content: "Steve Peele II is a growth operator and builder. Fourteen years connecting strategy, data, and execution for SaaS and tech companies, plus the tools he ships."
			},
			{
				property: "og:title",
				content: "Steve Peele II | Growth Operator, Builder, and Musician"
			},
			{
				property: "og:description",
				content: "Growth operator and builder. Fourteen years of strategy, data, and execution, plus the tools the work needed."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com"
		}, CORE_FONT_LINK],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": "Person",
						name: "Steve Peele II",
						url: "https://stevepeeleii.com",
						sameAs: ["https://linkedin.com/in/spii"],
						jobTitle: "Growth Marketing Leader and Operator",
						knowsAbout: [
							"Growth Marketing",
							"Marketing Operations",
							"Demand Generation",
							"Go-to-Market Strategy",
							"Revenue Operations"
						]
					},
					{
						"@type": "WebSite",
						name: "Steve Peele II",
						url: "https://stevepeeleii.com"
					},
					{
						"@type": "ProfessionalService",
						name: "Steve Peele II",
						url: "https://stevepeeleii.com",
						areaServed: "United States"
					}
				]
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$82, "component")
});
var Route$94 = createFileRoute("/about")({ beforeLoad: () => {
	throw redirect({
		to: "/",
		hash: "about",
		statusCode: 301
	});
} });
var Route$93 = createFileRoute("/advisory")({ beforeLoad: () => {
	throw redirect({
		href: "https://www.signalsbyspii.com/",
		statusCode: 301
	});
} });
var $$splitComponentImporter$81 = () => import("./ai-DE0uj7WY.mjs");
var URL_$1 = "https://stevepeeleii.com/ai";
var TITLE$1 = "AI — How I Work With It | Steve Peele II";
var DESC$1 = "Not AI for its own sake. How Steve Peele II uses AI to operationalize 14 years of growth judgment: marketing operations, segmentation, lifecycle, and pipeline, at machine speed. Some people build with AI. I grow next to it.";
var Route$92 = createFileRoute("/ai")({
	head: () => ({
		meta: [
			{ title: TITLE$1 },
			{
				name: "description",
				content: DESC$1
			},
			{
				property: "og:title",
				content: TITLE$1
			},
			{
				property: "og:description",
				content: DESC$1
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: URL_$1
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-ai.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				property: "og:image:alt",
				content: "Steve Peele II — AI: How I Work With It"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE$1
			},
			{
				name: "twitter:description",
				content: DESC$1
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-ai.jpg"
			}
		],
		links: [{
			rel: "canonical",
			href: URL_$1
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: "https://stevepeeleii.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "AI",
					item: URL_$1
				}]
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$81, "component")
});
var $$splitComponentImporter$80 = () => import("./audit-BLrkbSuZ.mjs");
var Route$91 = createFileRoute("/audit")({
	head: () => ({
		meta: [
			{ title: "The $99 Weekend Website Audit — Steve Peele II" },
			{
				name: "description",
				content: "A $99 weekend website audit. I tear your site down over the weekend, then we spend an hour Monday or Tuesday on the fix list. You decide what happens next."
			},
			{
				property: "og:title",
				content: "The $99 Weekend Website Audit"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-audit.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-audit.jpg"
			},
			{
				property: "og:description",
				content: "I spend the weekend inside your website. Monday or Tuesday, one hour, the full readout. $99. You decide what happens next."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/audit"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$80, "component")
});
var $$splitComponentImporter$79 = () => import("./contact-D8ai12vY.mjs");
var Route$90 = createFileRoute("/contact")({
	head: () => ({
		meta: [
			{ title: "Contact Steve Peele II — Growth Marketing Leader" },
			{
				name: "description",
				content: "Contact Steve Peele II about growth leadership, marketing operations, advisory work, creative projects, or the next hard problem."
			},
			{
				property: "og:title",
				content: "Contact Steve Peele II — Growth Marketing Leader"
			},
			{
				property: "og:description",
				content: "Let's talk about growth leadership, marketing operations, advisory work, or creative projects."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/contact"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$79, "component")
});
var Route$89 = createFileRoute("/cv")({ beforeLoad: () => {
	throw redirect({
		href: "https://cv.stevepeeleii.com/",
		statusCode: 301
	});
} });
var $$splitComponentImporter$78 = () => import("./demand-curve-analysis-D_t7fCgr.mjs");
var pageUrl = "https://stevepeeleii.com/demand-curve-analysis";
var Route$88 = createFileRoute("/demand-curve-analysis")({
	head: () => ({
		meta: [
			{ title: "Demand Curve — Growth & Conversion Analysis | Steve Peele II" },
			{
				name: "description",
				content: "Steve Peele II's independent growth and conversion analysis of Demand Curve's landing-page offer, proof architecture, acquisition paths, and measurement model."
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: "Demand Curve — Growth & Conversion Analysis"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-demand-curve.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-demand-curve.jpg"
			},
			{
				property: "og:description",
				content: "An operator's assessment of the path from paid click to qualified pipeline, revenue, and learning."
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				property: "og:url",
				content: pageUrl
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: pageUrl
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Article",
				headline: "Demand Curve — Growth & Conversion Analysis",
				description: "An independent analysis of Demand Curve's landing-page offer and paid-click-to-revenue conversion system.",
				author: {
					"@type": "Person",
					name: "Steve Peele II",
					url: "https://stevepeeleii.com"
				},
				mainEntityOfPage: pageUrl
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$78, "component")
});
var $$splitComponentImporter$77 = () => import("./faith-DCh8jzR0.mjs");
var Route$87 = createFileRoute("/faith")({
	head: () => ({
		meta: [
			{ title: "48-Hour Church Website Sprint — SPIIX" },
			{
				name: "description",
				content: "A complete rebuilt church website — sermons, ministries, giving, events — migrated and live within 48 hours. $2,000 one-time. By Steve Peele II, SPIIX."
			},
			{
				property: "og:title",
				content: "48-Hour Church Website Sprint — SPIIX"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-faith.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-faith.jpg"
			},
			{
				property: "og:description",
				content: "Your church's complete rebuilt site, migrated and live in 48 hours. $2,000 · One-time."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/faith"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$77, "component")
});
var $$splitComponentImporter$76 = () => import("./fractional-growth-advisory-xF6dfOeF.mjs");
var Route$86 = createFileRoute("/fractional-growth-advisory")({
	head: () => ({
		meta: [
			{ title: "Fractional Growth Advisor & Marketing Leader | Steve Peele II" },
			{
				name: "description",
				content: "Fractional growth advisory for SaaS and technology teams. Steve Peele II connects growth strategy, marketing operations, demand generation, lifecycle, and execution."
			},
			{
				property: "og:title",
				content: "Fractional Growth Advisor & Marketing Leader | Steve Peele II"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-fractional-growth-advisory.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-fractional-growth-advisory.jpg"
			},
			{
				property: "og:description",
				content: "Senior growth leadership for teams that need clearer decisions, stronger systems, and execution tied to revenue."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/fractional-growth-advisory"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@graph": [{
					"@type": "ProfessionalService",
					name: "SPIIX",
					description: "Fractional growth advisory connecting strategy, demand generation, lifecycle, marketing operations, measurement, and execution for SaaS and technology teams.",
					url: "https://stevepeeleii.com/fractional-growth-advisory",
					founder: {
						"@type": "Person",
						name: "Steve Peele II"
					},
					areaServed: "United States",
					serviceType: [
						"Fractional growth marketing leadership",
						"GTM and funnel audit",
						"Growth marketing advisory",
						"Marketing operations consulting",
						"Demand generation consulting",
						"SaaS marketing consulting"
					]
				}, {
					"@type": "BreadcrumbList",
					itemListElement: [{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: "https://stevepeeleii.com"
					}, {
						"@type": "ListItem",
						position: 2,
						name: "SPIIX — Fractional Growth Advisory",
						item: "https://stevepeeleii.com/fractional-growth-advisory"
					}]
				}]
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$76, "component")
});
var $$splitComponentImporter$75 = () => import("./growth-ladders-CNGr8EaE.mjs");
var URL_ = "https://stevepeeleii.com/growth-ladders";
var TITLE = "Growth Ladders — Operators Edition | Steve Peele II";
var DESC = "A free field manual for operators: climb Signal, Strategy, Systems, and Scale in order so every step matters. Take the diagnostic, find your weakest rung.";
var Route$85 = createFileRoute("/growth-ladders")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{
				name: "description",
				content: DESC
			},
			{
				property: "og:title",
				content: TITLE
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-growth-ladders.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-growth-ladders.jpg"
			},
			{
				property: "og:description",
				content: DESC
			},
			{
				property: "og:type",
				content: "book"
			},
			{
				property: "og:url",
				content: URL_
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: TITLE
			},
			{
				name: "twitter:description",
				content: DESC
			}
		],
		links: [{
			rel: "canonical",
			href: URL_
		}, {
			rel: "stylesheet",
			href: "https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@500;600&family=Fraunces:ital,wght@0,400;1,400&family=IBM+Plex+Mono:wght@400;500;700&display=swap"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Book",
				name: "Growth Ladders — Operators Edition",
				alternativeHeadline: "What to climb so that every step matters",
				author: {
					"@type": "Person",
					name: "Steve Peele II",
					url: "https://stevepeeleii.com"
				},
				publisher: {
					"@type": "Organization",
					name: "SPIIX / Pan Labs LLC"
				},
				datePublished: "2026-10",
				bookFormat: "https://schema.org/EBook",
				url: URL_
			})
		}, {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: "https://stevepeeleii.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Growth Ladders",
					item: URL_
				}]
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$75, "component")
});
var $$splitComponentImporter$74 = () => import("./music-BUkfim2A.mjs");
var Route$84 = createFileRoute("/music")({ component: lazyRouteComponent($$splitComponentImporter$74, "component") });
var $$splitComponentImporter$73 = () => import("./obviously-CYJnzQu3.mjs");
var Route$83 = createFileRoute("/obviously")({
	head: () => ({
		meta: [
			{ title: "OBVIOUSLY — A book by Steve Peele II" },
			{
				name: "description",
				content: "OBVIOUSLY: a book about the things everyone knows and nobody says. Still being written — one email the day it lands."
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: "OBVIOUSLY — Steve Peele II"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-obviously.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-obviously.jpg"
			},
			{
				property: "og:description",
				content: "A book about the things everyone knows and nobody says."
			},
			{
				property: "og:type",
				content: "book"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/obviously"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$73, "component")
});
var Route$82 = createFileRoute("/portfolio")({ beforeLoad: () => {
	throw redirect({
		to: "/work",
		hash: "projects",
		statusCode: 301
	});
} });
var $$splitComponentImporter$72 = () => import("./quotes-EqDKnpqr.mjs");
var title$47 = "Quotes: What Leaders & Teammates Say | Steve Peele II";
var description$47 = "Recommendations about Steve Peele II from leaders, clients, and teammates, in their own words.";
var Route$81 = createFileRoute("/quotes")({
	head: () => ({
		meta: [
			{ title: title$47 },
			{
				name: "description",
				content: description$47
			},
			{
				property: "og:title",
				content: title$47
			},
			{
				property: "og:description",
				content: description$47
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/quotes"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$72, "component")
});
var Route$80 = createFileRoute("/recommendations")({ beforeLoad: () => {
	throw redirect({
		to: "/quotes",
		statusCode: 301
	});
} });
var $$splitComponentImporter$71 = () => import("./scaffolding-F4GK0sL6.mjs");
var title$46 = "Scaffolding — Steve's Technical Reference | Steve Peele II";
var description$46 = "Private documentation hub: command center, stack, playbooks, architecture, projects, infrastructure, diagrams, tech considerations, runbook, monitoring, deploys, changelog. Unlisted.";
var Route$79 = createFileRoute("/scaffolding")({
	head: () => scaffoldingHead("/scaffolding", title$46, description$46),
	component: lazyRouteComponent($$splitComponentImporter$71, "component")
});
var $$splitComponentImporter$70 = () => import("./services-CF39xF4H.mjs");
var Route$78 = createFileRoute("/services")({
	component: lazyRouteComponent($$splitComponentImporter$70, "component"),
	head: () => ({ meta: [
		{ title: "Services — Steve Peele II" },
		{
			name: "description",
			content: "Growth advisory, GTM audits, and fractional leadership services from Steve Peele II."
		},
		{
			property: "og:title",
			content: "Services — Steve Peele II"
		},
		{
			property: "og:description",
			content: "Growth advisory, GTM audits, and fractional leadership services."
		},
		{
			property: "og:type",
			content: "website"
		}
	] })
});
var $$splitComponentImporter$69 = () => import("./software-ByP3svEq.mjs");
var Route$77 = createFileRoute("/software")({
	head: () => ({
		meta: [
			{ title: "Software — The Software Arm of SPII | Steve Peele II" },
			{
				name: "description",
				content: "The software arm of SPII. AI-supported software for operational workflows — focused tools built from inside real operations. Dardo, Stampd, FlipList, QuoteQuick. Engagements from $2,000."
			},
			{
				property: "og:title",
				content: "Software — The Software Arm of SPII"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-software.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-software.jpg"
			},
			{
				property: "og:description",
				content: "Focused AI software for operational workflows, built from inside the work. Real products, live today."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/software"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$69, "component")
});
var $$splitComponentImporter$68 = () => import("./spiix-Co8XyYKJ.mjs");
var Route$76 = createFileRoute("/spiix")({
	component: lazyRouteComponent($$splitComponentImporter$68, "component"),
	head: () => ({ meta: [
		{ title: "SPIIX — The Strategic Operating System for Growth" },
		{
			name: "description",
			content: "SPIIX is Steve Peele II's strategic operating system for B2B growth — diagnostics, blueprints, and engagement models for operators."
		},
		{
			property: "og:title",
			content: "SPIIX — The Strategic Operating System for Growth"
		},
		{
			property: "og:description",
			content: "Diagnostics, blueprints, and engagement models for B2B growth operators."
		},
		{
			property: "og:type",
			content: "website"
		}
	] })
});
var $$splitComponentImporter$67 = () => import("./sprint-C4CdyHL9.mjs");
var Route$75 = createFileRoute("/sprint")({
	head: () => ({
		meta: [
			{ title: "48-Hour Website Sprint — SPIIX" },
			{
				name: "description",
				content: "A complete rebuilt website experience — migrated and live within 48 hours. $2,000 one-time. By Steve Peele II, SPIIX."
			},
			{
				property: "og:title",
				content: "48-Hour Website Sprint — SPIIX"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-sprint.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-sprint.jpg"
			},
			{
				property: "og:description",
				content: "Your complete rebuilt site, migrated and live in 48 hours. $2,000 · One-time."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/sprint"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$67, "component")
});
var $$splitComponentImporter$66 = () => import("./studio-DbUAqCEM.mjs");
var Route$74 = createFileRoute("/studio")({
	head: () => ({ meta: [{
		name: "robots",
		content: "noindex, nofollow"
	}, { title: "Content Studio" }] }),
	component: lazyRouteComponent($$splitComponentImporter$66, "component")
});
var $$splitComponentImporter$65 = () => import("./three-chairs-QGD0CFgt.mjs");
var title$45 = "Three Chairs, One Description | Steve Peele II";
var description$45 = "Fifteen people watched Steve Peele II's work from three chairs: peers alongside him, clients across the table, and teammates inside his teams. The details differ by seat. The description does not.";
var Route$73 = createFileRoute("/three-chairs")({
	head: () => ({
		meta: [
			{ title: title$45 },
			{
				name: "description",
				content: description$45
			},
			{
				property: "og:title",
				content: title$45
			},
			{
				property: "og:description",
				content: description$45
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/three-chairs"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$65, "component")
});
var $$splitComponentImporter$64 = () => import("./work-BYqgRcyG.mjs");
var title$44 = "Work — Results, Experience & Recommendations | Steve Peele II";
var description$44 = "Steve Peele II's growth marketing record in one place: selected results, career experience, projects, and recommendations from leaders and teammates.";
var Route$72 = createFileRoute("/work")({
	head: () => ({
		meta: [
			{ title: title$44 },
			{
				name: "description",
				content: description$44
			},
			{
				property: "og:title",
				content: title$44
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-work.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-work.jpg"
			},
			{
				property: "og:description",
				content: description$44
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/work"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$64, "component")
});
var $$splitComponentImporter$63 = () => import("./work-together-D1ZFSC5T.mjs");
var title$43 = "Work Together: Engagement Options | Steve Peele II";
var description$43 = "Three ways to work with Steve Peele II: a full-time leadership seat, fractional marketing leadership, or advisory and audit engagements. Each starts with a direct conversation.";
var Route$71 = createFileRoute("/work-together")({
	head: () => ({
		meta: [
			{ title: title$43 },
			{
				name: "description",
				content: description$43
			},
			{
				property: "og:title",
				content: title$43
			},
			{
				property: "og:description",
				content: description$43
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/work-together"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$63, "component")
});
var $$splitComponentImporter$62 = () => import("./experience.index-DNWLijeX.mjs");
var title$42 = "Experience: Career History | Steve Peele II";
var description$42 = "Steve Peele II's full career history: growth marketing and marketing operations roles from Dotloop's startup stage through Launch by NTT DATA, with the results from each seat.";
var Route$70 = createFileRoute("/experience/")({
	head: () => ({
		meta: [
			{ title: title$42 },
			{
				name: "description",
				content: description$42
			},
			{
				property: "og:title",
				content: title$42
			},
			{
				property: "og:description",
				content: description$42
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/experience"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$62, "component")
});
var $$splitComponentImporter$61 = () => import("./hacking.index-3TRRWg6r.mjs");
var title$41 = "Building — Why I Build Little Apps | Steve Peele II";
var description$41 = "Steve Peele II's playground: small apps and experiments built fast to see what's possible. Binsly, Profolio, StagePlot AI, and what's next.";
var Route$69 = createFileRoute("/hacking/")({
	head: () => ({
		meta: [
			{ title: title$41 },
			{
				name: "description",
				content: description$41
			},
			{
				property: "og:title",
				content: title$41
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-building.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-building.jpg"
			},
			{
				property: "og:description",
				content: description$41
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$61, "component")
});
var $$splitComponentImporter$60 = () => import("./hacking.binsly-DWWUAbFD.mjs");
var title$40 = "Binsly — Save Anything. Read It Later. | Steve Peele II";
var description$40 = "Binsly: Steve Peele II's read-it-later inbox. Save anything, read it later. Why he built it, how it works, and what's next.";
var Route$68 = createFileRoute("/hacking/binsly")({
	head: () => ({
		meta: [
			{ title: title$40 },
			{
				name: "description",
				content: description$40
			},
			{
				property: "og:title",
				content: title$40
			},
			{
				property: "og:description",
				content: description$40
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/binsly"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$60, "component")
});
var $$splitComponentImporter$59 = () => import("./hacking.dardo-BKr4toS0.mjs");
var title$39 = "Dardo — AI Sidekick for Real Estate Agents | Steve Peele II";
var description$39 = "Dardo: an AI sidekick for real estate agents. One-tap capture, passive mileage and routing, and an AI evening brief with drafted follow-ups. $4.99/mo. Why he built it, how it works, and what's next.";
var Route$67 = createFileRoute("/hacking/dardo")({
	head: () => ({
		meta: [
			{ title: title$39 },
			{
				name: "description",
				content: description$39
			},
			{
				property: "og:title",
				content: title$39
			},
			{
				property: "og:description",
				content: description$39
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/dardo"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$59, "component")
});
var $$splitComponentImporter$58 = () => import("./hacking.gigsplit-kXUgBJda.mjs");
var title$38 = "GigSplit — Band Pay Splitting Without a Spreadsheet | Steve Peele II";
var description$38 = "GigSplit: enter the gig pay, add members and expenses, see who gets what and who's been paid. $9 one-time. Why he built it, how it works, and what's next.";
var Route$66 = createFileRoute("/hacking/gigsplit")({
	head: () => ({
		meta: [
			{ title: title$38 },
			{
				name: "description",
				content: description$38
			},
			{
				property: "og:title",
				content: title$38
			},
			{
				property: "og:description",
				content: description$38
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/gigsplit"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$58, "component")
});
var $$splitComponentImporter$57 = () => import("./hacking.monitor-mix-cheat-Cfh-Y4oG.mjs");
var title$37 = "Monitor Mix Cheat — Live Sound Monitor Cheat Sheets | Steve Peele II";
var description$37 = "Monitor Mix Cheat: instant monitor mix cheat sheets for live sound engineers. Dial in wedge and IEM mixes faster, stop guessing, keep the stage happy. Why he built it and how it works.";
var Route$65 = createFileRoute("/hacking/monitor-mix-cheat")({
	head: () => ({
		meta: [
			{ title: title$37 },
			{
				name: "description",
				content: description$37
			},
			{
				property: "og:title",
				content: title$37
			},
			{
				property: "og:description",
				content: description$37
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/monitor-mix-cheat"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$57, "component")
});
var $$splitComponentImporter$56 = () => import("./hacking.muse-vault-CpMYxWbV.mjs");
var title$36 = "Muse Vault — Stop Prompting From Scratch | Steve Peele II";
var description$36 = "Muse Vault: a free gallery of 98 battle-tested Muse templates — system prompts, skills, crons, and workflows across Work, Money, Career, Create, Home & Life, and Health & Family.";
var Route$64 = createFileRoute("/hacking/muse-vault")({
	head: () => ({
		meta: [
			{ title: title$36 },
			{
				name: "description",
				content: description$36
			},
			{
				property: "og:title",
				content: title$36
			},
			{
				property: "og:description",
				content: description$36
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/muse-vault"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$56, "component")
});
var $$splitComponentImporter$55 = () => import("./hacking.nexus-f-kJvzzf.mjs");
var title$35 = "Nexus | Steve Peele II";
var description$35 = "Nexus is on the workbench. There is no public build yet.";
var Route$63 = createFileRoute("/hacking/nexus")({
	head: () => ({
		meta: [
			{ title: title$35 },
			{
				name: "description",
				content: description$35
			},
			{
				property: "og:title",
				content: title$35
			},
			{
				property: "og:description",
				content: description$35
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/nexus"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$55, "component")
});
var $$splitComponentImporter$54 = () => import("./hacking.profolio-B0thIyb0.mjs");
var title$34 = "Profolio — One Baseline, Many Stories | Steve Peele II";
var description$34 = "Profolio: a professional portfolio builder. One private baseline of projects, skills, and credentials — then tailored views for whoever you're talking to.";
var Route$62 = createFileRoute("/hacking/profolio")({
	head: () => ({
		meta: [
			{ title: title$34 },
			{
				name: "description",
				content: description$34
			},
			{
				property: "og:title",
				content: title$34
			},
			{
				property: "og:description",
				content: description$34
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/profolio"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$54, "component")
});
var $$splitComponentImporter$53 = () => import("./hacking.progress-YhQv5m1t.mjs");
var title$33 = "Progress — Live Build Board | Steve Peele II";
var description$33 = "Live build board for Steve Peele II's building projects: what's live, what's building, what's queued.";
var Route$61 = createFileRoute("/hacking/progress")({
	head: () => ({
		meta: [
			{ title: title$33 },
			{
				name: "description",
				content: description$33
			},
			{
				property: "og:title",
				content: title$33
			},
			{
				property: "og:description",
				content: description$33
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/progress"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$53, "component")
});
var $$splitComponentImporter$52 = () => import("./hacking.quotequick-CWw9oQ8R.mjs");
var title$32 = "QuoteQuick — Contractor Quotes in Minutes | Steve Peele II";
var description$32 = "QuoteQuick: line items plus a job-site photo turn into a branded PDF quote, ready to send. $19 one-time. Why he built it, how it works, and what's next.";
var Route$60 = createFileRoute("/hacking/quotequick")({
	head: () => ({
		meta: [
			{ title: title$32 },
			{
				name: "description",
				content: description$32
			},
			{
				property: "og:title",
				content: title$32
			},
			{
				property: "og:description",
				content: description$32
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/quotequick"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$52, "component")
});
var $$splitComponentImporter$51 = () => import("./hacking.repurpose-engine-BtfYE8lf.mjs");
var title$31 = "Repurpose Engine — One Post, Ten Platforms | Steve Peele II";
var description$31 = "Repurpose Engine: write one post, get ten platform-native versions back. Each one shaped for where it lives — not the same text pasted everywhere. Why he's building it, how it works, and what's next.";
var Route$59 = createFileRoute("/hacking/repurpose-engine")({
	head: () => ({
		meta: [
			{ title: title$31 },
			{
				name: "description",
				content: description$31
			},
			{
				property: "og:title",
				content: title$31
			},
			{
				property: "og:description",
				content: description$31
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/repurpose-engine"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$51, "component")
});
var $$splitComponentImporter$50 = () => import("./hacking.smart-access-DK776UKy.mjs");
var title$30 = "Smart Access | Steve Peele II";
var description$30 = "Smart Access is on the workbench. There is no public build yet.";
var Route$58 = createFileRoute("/hacking/smart-access")({
	head: () => ({
		meta: [
			{ title: title$30 },
			{
				name: "description",
				content: description$30
			},
			{
				property: "og:title",
				content: title$30
			},
			{
				property: "og:description",
				content: description$30
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/smart-access"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$50, "component")
});
var $$splitComponentImporter$49 = () => import("./hacking.stageplot-ai-ClQhLhcM.mjs");
var title$29 = "StagePlot AI — Input List to Stage Plot | Steve Peele II";
var description$29 = "StagePlot AI: paste a band's input list, get a professional stage plot + channel sheet in seconds. Built for live sound engineers.";
var Route$57 = createFileRoute("/hacking/stageplot-ai")({
	head: () => ({
		meta: [
			{ title: title$29 },
			{
				name: "description",
				content: description$29
			},
			{
				property: "og:title",
				content: title$29
			},
			{
				property: "og:description",
				content: description$29
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/stageplot-ai"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$49, "component")
});
var $$splitComponentImporter$48 = () => import("./hacking.stampd-2X-v0t6d.mjs");
var title$28 = "Stampd — Shift & Pay Tracker for Contractors | Steve Peele II";
var description$28 = "Stampd: a no-training shift and pay tracker for contractors and day laborers. Tap to clock in and out, and the pay math handles itself. $29 one-time. Why he built it, how it works, and what's next.";
var Route$56 = createFileRoute("/hacking/stampd")({
	head: () => ({
		meta: [
			{ title: title$28 },
			{
				name: "description",
				content: description$28
			},
			{
				property: "og:title",
				content: title$28
			},
			{
				property: "og:description",
				content: description$28
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/stampd"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$48, "component")
});
var $$splitComponentImporter$47 = () => import("./hacking.status-C-UJvAKm.mjs");
var title$27 = "Status — Build Log | Steve Peele II";
var description$27 = "What Steve Peele II has been building: a running log of launches, experiments, and what's shipping from the workbench.";
var Route$55 = createFileRoute("/hacking/status")({
	head: () => ({
		meta: [
			{ title: title$27 },
			{
				name: "description",
				content: description$27
			},
			{
				property: "og:title",
				content: title$27
			},
			{
				property: "og:description",
				content: description$27
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/status"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$47, "component")
});
var $$splitComponentImporter$46 = () => import("./hacking.wax-and-ash-BA8uZlpi.mjs");
var title$26 = "Wax & Ash — A Love Note That Burns | Steve Peele II";
var description$26 = "Wax & Ash: a digital dead-drop for two people. One shared board, one note at a time, no accounts — read it, and it burns forever. Why he built it, how the ritual works, and what's next.";
var Route$54 = createFileRoute("/hacking/wax-and-ash")({
	head: () => ({
		meta: [
			{ title: title$26 },
			{
				name: "description",
				content: description$26
			},
			{
				property: "og:title",
				content: title$26
			},
			{
				property: "og:description",
				content: description$26
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/wax-and-ash"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$46, "component")
});
var $$splitComponentImporter$45 = () => import("./hacking.whats-next-DB1pAtE3.mjs");
var title$25 = "What's Next — The Build Queue | Steve Peele II";
var description$25 = "Steve Peele II's build queue: what shipped, what's next, and what's in line. A living list of small apps and experiments.";
var Route$53 = createFileRoute("/hacking/whats-next")({
	head: () => ({
		meta: [
			{ title: title$25 },
			{
				name: "description",
				content: description$25
			},
			{
				property: "og:title",
				content: title$25
			},
			{
				property: "og:description",
				content: description$25
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/hacking/whats-next"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$45, "component")
});
var $$splitComponentImporter$44 = () => import("./music.index-CXz4Pp4y.mjs");
var Route$52 = createFileRoute("/music/")({
	head: () => ({
		meta: [
			{ title: "Music — Steve Peele II" },
			{
				name: "description",
				content: "Steve Peele II's music projects: Vacillantes (solo dark-synth), Until the Dead Walk, ColdHarbour, Wasted Away, and Grave Friends. Guitar, songwriting, production."
			},
			{
				property: "og:title",
				content: "Music — Steve Peele II"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-music.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-music.jpg"
			},
			{
				property: "og:description",
				content: "Five projects, one thread. Guitar, songwriting, production."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$44, "component")
});
var $$splitComponentImporter$43 = () => import("./music.coldharbour-BBDizO9E.mjs");
var Route$51 = createFileRoute("/music/coldharbour")({
	head: () => ({
		meta: [
			{ title: `ColdHarbour — ${project.tagline} | Steve Peele II` },
			{
				name: "description",
				content: project.bio
			},
			{
				property: "og:title",
				content: `ColdHarbour — Steve Peele II`
			},
			{
				property: "og:description",
				content: project.bio
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music/coldharbour"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$43, "component")
});
var $$splitComponentImporter$42 = () => import("./music.gravefriends-DduQHegk.mjs");
var Route$50 = createFileRoute("/music/gravefriends")({
	head: () => ({
		meta: [
			{ title: `Grave Friends — ${project$1.tagline} | Steve Peele II` },
			{
				name: "description",
				content: project$1.bio
			},
			{
				property: "og:title",
				content: `Grave Friends — Steve Peele II`
			},
			{
				property: "og:description",
				content: project$1.bio
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music/gravefriends"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$42, "component")
});
var $$splitComponentImporter$41 = () => import("./music.utdw-BlhE_1m8.mjs");
var Route$49 = createFileRoute("/music/utdw")({
	head: () => ({
		meta: [
			{ title: `Until the Dead Walk — ${project$2.tagline} | Steve Peele II` },
			{
				name: "description",
				content: project$2.bio
			},
			{
				property: "og:title",
				content: `Until the Dead Walk — Steve Peele II`
			},
			{
				property: "og:description",
				content: project$2.bio
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music/utdw"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$41, "component")
});
var $$splitComponentImporter$40 = () => import("./music.vacillantes-y5cX54ff.mjs");
var Route$48 = createFileRoute("/music/vacillantes")({
	head: () => ({
		meta: [
			{ title: `Vacillantes — ${project$3.tagline} | Steve Peele II` },
			{
				name: "description",
				content: project$3.bio
			},
			{
				property: "og:title",
				content: `Vacillantes — Steve Peele II`
			},
			{
				property: "og:description",
				content: project$3.bio
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music/vacillantes"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$40, "component")
});
var $$splitComponentImporter$39 = () => import("./music.wasted-away-BmgmEUuu.mjs");
var Route$47 = createFileRoute("/music/wasted-away")({
	head: () => ({
		meta: [
			{ title: `Wasted Away — ${project$4.tagline} | Steve Peele II` },
			{
				name: "description",
				content: project$4.bio
			},
			{
				property: "og:title",
				content: `Wasted Away — Steve Peele II`
			},
			{
				property: "og:description",
				content: project$4.bio
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/music/wasted-away"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$39, "component")
});
var $$splitComponentImporter$38 = () => import("./scaffolding.architecture-DXjqBiOi.mjs");
var title$24 = "Scaffolding — Architecture | Steve Peele II";
var description$24 = "Private reference: portfolio architecture diagrams, data map, per-app properties, live app directory, and the runbook. Unlisted.";
var Route$46 = createFileRoute("/scaffolding/architecture")({
	head: () => ({
		meta: [
			{ title: title$24 },
			{
				name: "description",
				content: description$24
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: title$24
			},
			{
				property: "og:description",
				content: description$24
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/scaffolding/architecture"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$38, "component")
});
var $$splitComponentImporter$37 = () => import("./scaffolding.changelog-BskC-srO.mjs");
var title$23 = "Scaffolding — Changelog | Steve Peele II";
var description$23 = "Private reference: everything that changed across the portfolio — auto-updated daily from GitHub, Linear, and Vercel. Unlisted.";
var Route$45 = createFileRoute("/scaffolding/changelog")({
	head: () => scaffoldingHead("/scaffolding/changelog", title$23, description$23),
	component: lazyRouteComponent($$splitComponentImporter$37, "component")
});
var $$splitComponentImporter$36 = () => import("./scaffolding.command-B3SqW8pB.mjs");
var title$22 = "Scaffolding — Command Center | Steve Peele II";
var description$22 = "Steve's personal AI command center: every system he runs, the daily rhythm, quick links, and current focus. Unlisted, shareable by link.";
var Route$44 = createFileRoute("/scaffolding/command")({
	head: () => scaffoldingHead("/scaffolding/command", title$22, description$22),
	component: lazyRouteComponent($$splitComponentImporter$36, "component")
});
var $$splitComponentImporter$35 = () => import("./scaffolding.deploys-DJdLvz_j.mjs");
var title$21 = "Scaffolding — Deploys | Steve Peele II";
var description$21 = "Private reference: deploy pipeline and the recent deploy log across the portfolio, refreshed daily. Unlisted.";
var Route$43 = createFileRoute("/scaffolding/deploys")({
	head: () => scaffoldingHead("/scaffolding/deploys", title$21, description$21),
	component: lazyRouteComponent($$splitComponentImporter$35, "component")
});
var $$splitComponentImporter$34 = () => import("./scaffolding.diagrams-DTR4T0_x.mjs");
var title$20 = "Scaffolding — Diagrams | Steve Peele II";
var description$20 = "Private reference: system topology, Supabase data map, deploy pipeline, and lead/analytics flows across the portfolio. Unlisted.";
var Route$42 = createFileRoute("/scaffolding/diagrams")({
	head: () => scaffoldingHead("/scaffolding/diagrams", title$20, description$20),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./scaffolding.enlistment-map-zuk-yGzk.mjs");
var title$19 = "Scaffolding — Enlistment Map | Steve Peele II";
var description$19 = "Private reference: the full military enlistment process map — medical gate, 10-step pipeline, bonuses, pay. Unlisted.";
var Route$41 = createFileRoute("/scaffolding/enlistment-map")({
	head: () => scaffoldingHead("/scaffolding/enlistment-map", title$19, description$19),
	component: lazyRouteComponent($$splitComponentImporter$33, "component")
});
var $$splitComponentImporter$32 = () => import("./scaffolding.infrastructure-BD35PRHf.mjs");
var title$18 = "Scaffolding — Infrastructure | Steve Peele II";
var description$18 = "Private reference: Vercel, GitHub, Supabase, Sanity, Segment, HubSpot — accounts, projects, regions, and where secrets live (names only). Unlisted.";
var Route$40 = createFileRoute("/scaffolding/infrastructure")({
	head: () => scaffoldingHead("/scaffolding/infrastructure", title$18, description$18),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./scaffolding.livelog-Bx72zFra.mjs");
var title$17 = "Scaffolding — Live Ops Log | Steve Peele II";
var description$17 = "Private reference: news-first stream of AI operations — headlines, expandable logs, and AI decision trees. Unlisted.";
var Route$39 = createFileRoute("/scaffolding/livelog")({
	head: () => scaffoldingHead("/scaffolding/livelog", title$17, description$17),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./scaffolding.monitoring-CXYrWBYr.mjs");
var title$16 = "Scaffolding — Monitoring | Steve Peele II";
var description$16 = "Private reference: live status tiles, deep links, deploy watchers, and the cron inventory that keeps the portfolio watched. Unlisted.";
var Route$38 = createFileRoute("/scaffolding/monitoring")({
	head: () => scaffoldingHead("/scaffolding/monitoring", title$16, description$16),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./scaffolding.ops-C5ZCty9-.mjs");
var title$15 = "Scaffolding — Muse × Oscar Ops | Steve Peele II";
var description$15 = "The operating model: how Steve's two AI teams divide the work — Muse builds, Oscar hunts. Lanes, hard rules, handoffs, decisions. Unlisted.";
var Route$37 = createFileRoute("/scaffolding/ops")({
	head: () => scaffoldingHead("/scaffolding/ops", title$15, description$15),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./scaffolding.organization-DKoACEXR.mjs");
var title$14 = "Scaffolding — Organization & Hierarchy | Steve Peele II";
var description$14 = "The orchestration stack: L0 Principal → L1 Command (Lauren, COO) → L2 execution arms → L3 the 8 lanes → L4 platforms. Full triage runbook, platform carrots, handoff contracts, kill switches. Unlisted.";
var Route$36 = createFileRoute("/scaffolding/organization")({
	head: () => scaffoldingHead("/scaffolding/organization", title$14, description$14),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
/** L2 — Lauren's three direct-report arms. */
/** L3 — the 8 standing lanes. Sourced from PLX-481–488 (seven-field task orders). */
/** L4 — platforms. The "carrot" is what each platform provides that earns its place in the stack. */
/** What Lauren keeps — triage areas she handles on her own discretion. */
/** Lauren's direct capabilities — the 8 branches she wields herself. */
var $$splitComponentImporter$27 = () => import("./scaffolding.playbooks-DZFLfY4p.mjs");
var title$13 = "Scaffolding — Playbooks | Steve Peele II";
var description$13 = "How Steve ships and how he works: the dev workflow, build standards, and working agreements. For collaborators. Unlisted.";
var Route$35 = createFileRoute("/scaffolding/playbooks")({
	head: () => scaffoldingHead("/scaffolding/playbooks", title$13, description$13),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./scaffolding.projects-BJNw1fHN.mjs");
var title$12 = "Scaffolding — Projects | Steve Peele II";
var description$12 = "Private reference: every app, site, and service — repo, hosting, stack, status, Linear project. Unlisted.";
var Route$34 = createFileRoute("/scaffolding/projects")({
	head: () => scaffoldingHead("/scaffolding/projects", title$12, description$12),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./scaffolding.runbook-D9vbBjFa.mjs");
var title$11 = "Scaffolding — Runbook | Steve Peele II";
var description$11 = "Private reference: deploy, rollback, DNS, secrets, and incident playbooks for the portfolio. Unlisted.";
var Route$33 = createFileRoute("/scaffolding/runbook")({
	head: () => scaffoldingHead("/scaffolding/runbook", title$11, description$11),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./scaffolding.snapshot-Dd1H1Kbu.mjs");
var title$10 = "Scaffolding — Snapshot · October 2026 | Steve Peele II";
var description$10 = "Private reference: frozen memorial snapshot of the portfolio as of 2026-10-14 — projects, decisions, infrastructure. Unlisted.";
var Route$32 = createFileRoute("/scaffolding/snapshot")({
	head: () => scaffoldingHead("/scaffolding/snapshot", title$10, description$10),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./scaffolding.stack-Dy5Ru9nZ.mjs");
var title$9 = "Scaffolding — The Stack | Steve Peele II";
var description$9 = "Every tool and service Steve runs, and what each one is for. A reference he can share with collaborators. Unlisted.";
var Route$31 = createFileRoute("/scaffolding/stack")({
	head: () => scaffoldingHead("/scaffolding/stack", title$9, description$9),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./scaffolding.systems-OxX_0Xgf.mjs");
var title$8 = "Scaffolding — Systems | Steve Peele II";
var description$8 = "Private reference: live mission-control view of the operation — data pipeline, connections, schemas, deploys. Unlisted.";
var Route$30 = createFileRoute("/scaffolding/systems")({
	head: () => scaffoldingHead("/scaffolding/systems", title$8, description$8),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./scaffolding.tech-DkIw440Q.mjs");
var title$7 = "Scaffolding — Tech Considerations | Steve Peele II";
var description$7 = "Private reference: standing build standards, architecture decisions, environment gotchas, and security posture. Unlisted.";
var Route$29 = createFileRoute("/scaffolding/tech")({
	head: () => scaffoldingHead("/scaffolding/tech", title$7, description$7),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var Route$28 = createFileRoute("/services/")({ beforeLoad: () => {
	throw redirect({
		href: "https://www.signalsbyspii.com/",
		statusCode: 301
	});
} });
var Route$27 = createFileRoute("/services/gtm-audit")({ beforeLoad: () => {
	throw redirect({
		href: "https://www.signalsbyspii.com/",
		statusCode: 301
	});
} });
var Route$26 = createFileRoute("/services/logistics")({ beforeLoad: () => {
	throw redirect({
		href: "https://www.signalsbyspii.com/",
		statusCode: 301
	});
} });
var Route$25 = createFileRoute("/services/website-build")({ beforeLoad: () => {
	throw redirect({
		href: "https://www.signalsbyspii.com/",
		statusCode: 301
	});
} });
var $$splitComponentImporter$20 = () => import("./spiix.index-TvjKrtt3.mjs");
var Route$24 = createFileRoute("/spiix/")({
	head: () => ({
		meta: [
			{ title: "SPIIX — Strategic Operating System" },
			{
				name: "description",
				content: "SPIIX is Steve Peele II’s strategic operating system for founders and operators. Signal, strategy, execution, and scale."
			},
			{
				property: "og:title",
				content: "SPIIX — Strategic Operating System"
			},
			{
				property: "og:image",
				content: "https://stevepeeleii.com/og-spiix.jpg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:image",
				content: "https://stevepeeleii.com/og-spiix.jpg"
			},
			{
				property: "og:description",
				content: "Strategy is potential. Execution is kinetic. Signal turns the first into the second."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "ProfessionalService",
				name: "SPIIX",
				url: "https://stevepeeleii.com/spiix",
				founder: {
					"@type": "Person",
					name: "Steve Peele II"
				}
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./spiix.compare-Dto2-sTc.mjs");
var Route$23 = createFileRoute("/spiix/compare")({
	head: () => ({
		meta: [
			{ title: "Compare SPIIX Engagements" },
			{
				name: "description",
				content: "Compare the SPIIX GTM Audit, Fractional Advisory, and Elite Mentorship engagements."
			},
			{
				property: "og:title",
				content: "Compare SPIIX Engagements"
			},
			{
				property: "og:description",
				content: "Choose the right access point into the SPIIX operating system."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/compare"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./spiix.connect-ww7IXtFi.mjs");
var Route$22 = createFileRoute("/spiix/connect")({
	head: () => ({
		meta: [
			{ title: "Start the Conversation — SPIIX" },
			{
				name: "description",
				content: "Start a SPIIX advisory, audit, or mentorship conversation with Steve Peele II."
			},
			{
				property: "og:title",
				content: "Start the Conversation — SPIIX"
			},
			{
				property: "og:description",
				content: "Bring the hard problem. Start with the context and the number."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/connect"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./spiix.diagnostics-Bx5cqTnV.mjs");
var Route$21 = createFileRoute("/spiix/diagnostics")({
	head: () => ({
		meta: [
			{ title: "TX.08 — The Diagnostic Layer | SPIIX" },
			{
				name: "description",
				content: "An unlisted SPIIX diagnostic framework for locating growth constraints."
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: "TX.08 — The Diagnostic Layer"
			},
			{
				property: "og:description",
				content: "The questions that locate the active growth constraint."
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/diagnostics"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var Route$20 = createFileRoute("/spiix/get-the-signal")({
	beforeLoad: () => {
		throw redirect({
			to: "/spiix/signal",
			statusCode: 301
		});
	},
	head: () => ({ meta: [
		{ title: "Signal access has moved — SPIIX" },
		{
			name: "description",
			content: "The SPIIX Signal front door is now at /spiix/signal."
		},
		{
			property: "og:title",
			content: "Signal access — SPIIX"
		},
		{
			property: "og:description",
			content: "Open the SPIIX operating manual at its new home."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] })
});
var $$splitComponentImporter$16 = () => import("./spiix.impact-m4V4mXjz.mjs");
var Route$19 = createFileRoute("/spiix/impact")({
	head: () => ({
		meta: [
			{ title: "Impact, Proven — SPIIX" },
			{
				name: "description",
				content: "SPIIX field evidence: the companies, operating systems, and commercial outcomes behind the practice."
			},
			{
				property: "og:title",
				content: "Impact, Proven — SPIIX"
			},
			{
				property: "og:description",
				content: "Proof over promises. The SPIIX operating system in practice."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/impact"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var Route$18 = createFileRoute("/spiix/monolith")({
	beforeLoad: () => {
		throw redirect({
			to: "/growth-ladders",
			statusCode: 301
		});
	},
	head: () => ({ meta: [
		{ title: "Monolith has moved — Growth Ladders | Steve Peele II" },
		{
			name: "description",
			content: "The Monolith is now Growth Ladders, the SPIIX book."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] })
});
var $$splitComponentImporter$15 = () => import("./spiix.os-CRpOZbht.mjs");
var Route$17 = createFileRoute("/spiix/os")({
	head: () => ({
		meta: [
			{ title: "The SPIIX OS — Get the Signal in Operation" },
			{
				name: "description",
				content: "The SPIIX OS puts the Get the Signal framework into operation through owners, workflows, decision rights, and a repeatable review cadence."
			},
			{
				property: "og:title",
				content: "The SPIIX Operating System"
			},
			{
				property: "og:description",
				content: "The mechanism behind Get the Signal: Audit, Strategy, Build, and Scale turn decisions into repeatable work."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/os"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./spiix.signal-yhCDDs8V.mjs");
var Route$16 = createFileRoute("/spiix/signal")({
	head: () => ({
		meta: [
			{ title: "Get the Signal — The Growth Decision Framework | SPIIX" },
			{
				name: "description",
				content: "Get the Signal is the growth decision framework. Signal is the measure; the SPIIX OS puts the framework to work; Growth Ladders holds the complete body of work."
			},
			{
				property: "og:title",
				content: "Get the Signal — SPIIX"
			},
			{
				property: "og:description",
				content: "Signal is the measure. Get the Signal is the framework. The OS puts it to work. Growth Ladders holds the whole."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/signal"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./spiix.signal-report-DvwdBZ-I.mjs");
var Route$15 = createFileRoute("/spiix/signal-report")({
	head: () => ({
		meta: [
			{ title: "TX.07 — Signal Report | SPIIX" },
			{
				name: "description",
				content: "An unlisted illustrated anatomy of the SPIIX operating loop."
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: "TX.07 — Signal Report"
			},
			{
				property: "og:description",
				content: "An illustrated anatomy of the SPIIX operating loop."
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/signal-report"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var Route$14 = createFileRoute("/spiix/signals")({
	beforeLoad: () => {
		throw redirect({
			to: "/spiix/signal",
			statusCode: 301
		});
	},
	head: () => ({ meta: [
		{ title: "Signal has moved — SPIIX | Steve Peele II" },
		{
			name: "description",
			content: "The Signal concept page now lives at /spiix/signal."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] })
});
var $$splitComponentImporter$12 = () => import("./spiix.who-i-help-DHjNK7Xk.mjs");
var Route$13 = createFileRoute("/spiix/who-i-help")({
	head: () => ({
		meta: [
			{ title: "Who SPIIX Helps — Field Evidence" },
			{
				name: "description",
				content: "Verified operating evidence from Steve Peele II's work across SaaS, technology, pipeline, and growth systems."
			},
			{
				property: "og:title",
				content: "Who SPIIX Helps — Field Evidence"
			},
			{
				property: "og:description",
				content: "Proof over promises: the operating record behind SPIIX."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/who-i-help"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./studio._-Ds6W3uza.mjs");
var Route$12 = createFileRoute("/studio/$")({
	head: () => ({ meta: [{
		name: "robots",
		content: "noindex, nofollow"
	}, { title: "Content Studio" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./experience.case-studies.index-C7fvgBns.mjs");
var title$6 = "Case Studies | Steve Peele II";
var description$6 = "Full case studies from Steve Peele II's career: Launch by NTT DATA, Dotloop's run to the Zillow Group acquisition, EBTH, Tixxy, and the growth seats — what each seat required, what was built, and the results.";
var Route$11 = createFileRoute("/experience/case-studies/")({
	head: () => ({
		meta: [
			{ title: title$6 },
			{
				name: "description",
				content: description$6
			},
			{
				property: "og:title",
				content: title$6
			},
			{
				property: "og:description",
				content: description$6
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/experience/case-studies"
		}, CORE_FONT_LINK]
	}),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./scaffolding.architecture.index-D0kMdn0l.mjs");
var Route$10 = createFileRoute("/scaffolding/architecture/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./scaffolding.architecture.analytics-DLudljK3.mjs");
var title$5 = "Scaffolding — Analytics Wiring | Steve Peele II";
var description$5 = "Private reference: analytics wiring on stevepeeleii.com — Segment, HubSpot, PostHog. Unlisted.";
var Route$9 = createFileRoute("/scaffolding/architecture/analytics")({
	head: () => ({
		meta: [
			{ title: title$5 },
			{
				name: "description",
				content: description$5
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: title$5
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/scaffolding/architecture/analytics"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./scaffolding.architecture.data-flows-Cqyuemrf.mjs");
var title$4 = "Scaffolding — Data Flows | Steve Peele II";
var description$4 = "Private reference: data flows on stevepeeleii.com — leads, blog, analytics, chat. Unlisted.";
var Route$8 = createFileRoute("/scaffolding/architecture/data-flows")({
	head: () => ({
		meta: [
			{ title: title$4 },
			{
				name: "description",
				content: description$4
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: title$4
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/scaffolding/architecture/data-flows"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./scaffolding.organization.c3peeleo-CpU4m7xs.mjs");
var title$3 = "Scaffolding — @c3peeleo | Steve Peele II";
var description$3 = "Private reference: @c3peeleo — the broken-robot X account. Shelved 2026-10-15; not Oscar, not the chatbot. Unlisted.";
var Route$7 = createFileRoute("/scaffolding/organization/c3peeleo")({
	head: () => scaffoldingHead("/scaffolding/organization/c3peeleo", title$3, description$3),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./scaffolding.organization.grokbot-Cv75B_gU.mjs");
var title$2 = "Scaffolding — Grokbot (GB) | Steve Peele II";
var description$2 = "Private reference: Grokbot (GB) — Lauren's internal name for the worker agents inside the Oscar arm. Not a separate entity. Delegation rules, visibility. Unlisted.";
var Route$6 = createFileRoute("/scaffolding/organization/grokbot")({
	head: () => scaffoldingHead("/scaffolding/organization/grokbot", title$2, description$2),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./scaffolding.organization.lauren-DHu-b1Nw.mjs");
var title$1 = "Scaffolding — Lauren | Steve Peele II";
var description$1 = "Private reference: Lauren — COO, L1 Command, the singular interface. Role, voice, gates, how Steve works with her. Unlisted.";
var Route$5 = createFileRoute("/scaffolding/organization/lauren")({
	head: () => scaffoldingHead("/scaffolding/organization/lauren", title$1, description$1),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./scaffolding.organization.oscar-DL6eQEsm.mjs");
var title = "Scaffolding — Oscar | Steve Peele II";
var description = "Private reference: Oscar — the ops arm. Direction chain, two faces (work engine + chatbot), orchestration persona. Unlisted.";
var Route$4 = createFileRoute("/scaffolding/organization/oscar")({
	head: () => scaffoldingHead("/scaffolding/organization/oscar", title, description),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./spiix.engage.elite-mentorship-Y1ONbHxV.mjs");
var engagement$2 = getSpiixEngagement("elite-mentorship");
var Route$3 = createFileRoute("/spiix/engage/elite-mentorship")({
	head: () => ({
		meta: [
			{ title: `${engagement$2.label} — SPIIX` },
			{
				name: "description",
				content: engagement$2.summary
			},
			{
				property: "og:title",
				content: `${engagement$2.label} — SPIIX`
			},
			{
				property: "og:description",
				content: engagement$2.summary
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/engage/elite-mentorship"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./spiix.engage.fractional-advisory-Cbw8ntEk.mjs");
var engagement$1 = getSpiixEngagement("fractional-advisory");
var Route$2 = createFileRoute("/spiix/engage/fractional-advisory")({
	head: () => ({
		meta: [
			{ title: `${engagement$1.label} — SPIIX` },
			{
				name: "description",
				content: engagement$1.summary
			},
			{
				property: "og:title",
				content: `${engagement$1.label} — SPIIX`
			},
			{
				property: "og:description",
				content: engagement$1.summary
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/engage/fractional-advisory"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./spiix.engage.gtm-audit-toa3AhVv.mjs");
var engagement = getSpiixEngagement("gtm-audit");
var Route$1 = createFileRoute("/spiix/engage/gtm-audit")({
	head: () => ({
		meta: [
			{ title: `${engagement.label} — SPIIX` },
			{
				name: "description",
				content: engagement.summary
			},
			{
				property: "og:title",
				content: `${engagement.label} — SPIIX`
			},
			{
				property: "og:description",
				content: engagement.summary
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://stevepeeleii.com/spiix/engage/gtm-audit"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$95.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$96
});
var AboutRoute = Route$94.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$96
});
var AdvisoryRoute = Route$93.update({
	id: "/advisory",
	path: "/advisory",
	getParentRoute: () => Route$96
});
var AiRoute = Route$92.update({
	id: "/ai",
	path: "/ai",
	getParentRoute: () => Route$96
});
var AuditRoute = Route$91.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => Route$96
});
var ContactRoute = Route$90.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$96
});
var CvRoute = Route$89.update({
	id: "/cv",
	path: "/cv",
	getParentRoute: () => Route$96
});
var DemandCurveAnalysisRoute = Route$88.update({
	id: "/demand-curve-analysis",
	path: "/demand-curve-analysis",
	getParentRoute: () => Route$96
});
var FaithRoute = Route$87.update({
	id: "/faith",
	path: "/faith",
	getParentRoute: () => Route$96
});
var FractionalGrowthAdvisoryRoute = Route$86.update({
	id: "/fractional-growth-advisory",
	path: "/fractional-growth-advisory",
	getParentRoute: () => Route$96
});
var GrowthLaddersRoute = Route$85.update({
	id: "/growth-ladders",
	path: "/growth-ladders",
	getParentRoute: () => Route$96
});
var MusicRoute = Route$84.update({
	id: "/music",
	path: "/music",
	getParentRoute: () => Route$96
});
var ObviouslyRoute = Route$83.update({
	id: "/obviously",
	path: "/obviously",
	getParentRoute: () => Route$96
});
var PortfolioRoute = Route$82.update({
	id: "/portfolio",
	path: "/portfolio",
	getParentRoute: () => Route$96
});
var QuotesRoute = Route$81.update({
	id: "/quotes",
	path: "/quotes",
	getParentRoute: () => Route$96
});
var RecommendationsRoute = Route$80.update({
	id: "/recommendations",
	path: "/recommendations",
	getParentRoute: () => Route$96
});
var ScaffoldingRoute = Route$79.update({
	id: "/scaffolding",
	path: "/scaffolding",
	getParentRoute: () => Route$96
});
var ServicesRoute = Route$78.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => Route$96
});
var SoftwareRoute = Route$77.update({
	id: "/software",
	path: "/software",
	getParentRoute: () => Route$96
});
var SpiixRoute = Route$76.update({
	id: "/spiix",
	path: "/spiix",
	getParentRoute: () => Route$96
});
var SprintRoute = Route$75.update({
	id: "/sprint",
	path: "/sprint",
	getParentRoute: () => Route$96
});
var StudioRoute = Route$74.update({
	id: "/studio",
	path: "/studio",
	getParentRoute: () => Route$96
});
var ThreeChairsRoute = Route$73.update({
	id: "/three-chairs",
	path: "/three-chairs",
	getParentRoute: () => Route$96
});
var WorkRoute = Route$72.update({
	id: "/work",
	path: "/work",
	getParentRoute: () => Route$96
});
var WorkTogetherRoute = Route$71.update({
	id: "/work-together",
	path: "/work-together",
	getParentRoute: () => Route$96
});
var BlogIndexRoute = Route$98.update({
	id: "/blog/",
	path: "/blog/",
	getParentRoute: () => Route$96
});
var BlogSlugRoute = Route.update({
	id: "/blog/$slug",
	path: "/blog/$slug",
	getParentRoute: () => Route$96
});
var ExperienceIndexRoute = Route$70.update({
	id: "/experience/",
	path: "/experience/",
	getParentRoute: () => Route$96
});
var HackingIndexRoute = Route$69.update({
	id: "/hacking/",
	path: "/hacking/",
	getParentRoute: () => Route$96
});
var HackingBinslyRoute = Route$68.update({
	id: "/hacking/binsly",
	path: "/hacking/binsly",
	getParentRoute: () => Route$96
});
var HackingDardoRoute = Route$67.update({
	id: "/hacking/dardo",
	path: "/hacking/dardo",
	getParentRoute: () => Route$96
});
var HackingGigsplitRoute = Route$66.update({
	id: "/hacking/gigsplit",
	path: "/hacking/gigsplit",
	getParentRoute: () => Route$96
});
var HackingMonitorMixCheatRoute = Route$65.update({
	id: "/hacking/monitor-mix-cheat",
	path: "/hacking/monitor-mix-cheat",
	getParentRoute: () => Route$96
});
var HackingMuseVaultRoute = Route$64.update({
	id: "/hacking/muse-vault",
	path: "/hacking/muse-vault",
	getParentRoute: () => Route$96
});
var HackingNexusRoute = Route$63.update({
	id: "/hacking/nexus",
	path: "/hacking/nexus",
	getParentRoute: () => Route$96
});
var HackingProfolioRoute = Route$62.update({
	id: "/hacking/profolio",
	path: "/hacking/profolio",
	getParentRoute: () => Route$96
});
var HackingProgressRoute = Route$61.update({
	id: "/hacking/progress",
	path: "/hacking/progress",
	getParentRoute: () => Route$96
});
var HackingQuotequickRoute = Route$60.update({
	id: "/hacking/quotequick",
	path: "/hacking/quotequick",
	getParentRoute: () => Route$96
});
var HackingRepurposeEngineRoute = Route$59.update({
	id: "/hacking/repurpose-engine",
	path: "/hacking/repurpose-engine",
	getParentRoute: () => Route$96
});
var HackingSmartAccessRoute = Route$58.update({
	id: "/hacking/smart-access",
	path: "/hacking/smart-access",
	getParentRoute: () => Route$96
});
var HackingStageplotAiRoute = Route$57.update({
	id: "/hacking/stageplot-ai",
	path: "/hacking/stageplot-ai",
	getParentRoute: () => Route$96
});
var HackingStampdRoute = Route$56.update({
	id: "/hacking/stampd",
	path: "/hacking/stampd",
	getParentRoute: () => Route$96
});
var HackingStatusRoute = Route$55.update({
	id: "/hacking/status",
	path: "/hacking/status",
	getParentRoute: () => Route$96
});
var HackingWaxAndAshRoute = Route$54.update({
	id: "/hacking/wax-and-ash",
	path: "/hacking/wax-and-ash",
	getParentRoute: () => Route$96
});
var HackingWhatsNextRoute = Route$53.update({
	id: "/hacking/whats-next",
	path: "/hacking/whats-next",
	getParentRoute: () => Route$96
});
var MusicIndexRoute = Route$52.update({
	id: "/",
	path: "/",
	getParentRoute: () => MusicRoute
});
var MusicColdharbourRoute = Route$51.update({
	id: "/coldharbour",
	path: "/coldharbour",
	getParentRoute: () => MusicRoute
});
var MusicGravefriendsRoute = Route$50.update({
	id: "/gravefriends",
	path: "/gravefriends",
	getParentRoute: () => MusicRoute
});
var MusicUtdwRoute = Route$49.update({
	id: "/utdw",
	path: "/utdw",
	getParentRoute: () => MusicRoute
});
var MusicVacillantesRoute = Route$48.update({
	id: "/vacillantes",
	path: "/vacillantes",
	getParentRoute: () => MusicRoute
});
var MusicWastedAwayRoute = Route$47.update({
	id: "/wasted-away",
	path: "/wasted-away",
	getParentRoute: () => MusicRoute
});
var PreviewSlugRoute = Route$100.update({
	id: "/preview/$slug",
	path: "/preview/$slug",
	getParentRoute: () => Route$96
});
var ScaffoldingArchitectureRoute = Route$46.update({
	id: "/architecture",
	path: "/architecture",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingChangelogRoute = Route$45.update({
	id: "/changelog",
	path: "/changelog",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingCommandRoute = Route$44.update({
	id: "/command",
	path: "/command",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingDeploysRoute = Route$43.update({
	id: "/deploys",
	path: "/deploys",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingDiagramsRoute = Route$42.update({
	id: "/diagrams",
	path: "/diagrams",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingEnlistmentMapRoute = Route$41.update({
	id: "/enlistment-map",
	path: "/enlistment-map",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingInfrastructureRoute = Route$40.update({
	id: "/infrastructure",
	path: "/infrastructure",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingLivelogRoute = Route$39.update({
	id: "/livelog",
	path: "/livelog",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingMonitoringRoute = Route$38.update({
	id: "/monitoring",
	path: "/monitoring",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingOpsRoute = Route$37.update({
	id: "/ops",
	path: "/ops",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingOrganizationRoute = Route$36.update({
	id: "/organization",
	path: "/organization",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingPlaybooksRoute = Route$35.update({
	id: "/playbooks",
	path: "/playbooks",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingProjectsRoute = Route$34.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingRunbookRoute = Route$33.update({
	id: "/runbook",
	path: "/runbook",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingSnapshotRoute = Route$32.update({
	id: "/snapshot",
	path: "/snapshot",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingStackRoute = Route$31.update({
	id: "/stack",
	path: "/stack",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingSystemsRoute = Route$30.update({
	id: "/systems",
	path: "/systems",
	getParentRoute: () => ScaffoldingRoute
});
var ScaffoldingTechRoute = Route$29.update({
	id: "/tech",
	path: "/tech",
	getParentRoute: () => ScaffoldingRoute
});
var ServicesIndexRoute = Route$28.update({
	id: "/",
	path: "/",
	getParentRoute: () => ServicesRoute
});
var ServicesGtmAuditRoute = Route$27.update({
	id: "/gtm-audit",
	path: "/gtm-audit",
	getParentRoute: () => ServicesRoute
});
var ServicesLogisticsRoute = Route$26.update({
	id: "/logistics",
	path: "/logistics",
	getParentRoute: () => ServicesRoute
});
var ServicesWebsiteBuildRoute = Route$25.update({
	id: "/website-build",
	path: "/website-build",
	getParentRoute: () => ServicesRoute
});
var SpiixIndexRoute = Route$24.update({
	id: "/",
	path: "/",
	getParentRoute: () => SpiixRoute
});
var SpiixCompareRoute = Route$23.update({
	id: "/compare",
	path: "/compare",
	getParentRoute: () => SpiixRoute
});
var SpiixConnectRoute = Route$22.update({
	id: "/connect",
	path: "/connect",
	getParentRoute: () => SpiixRoute
});
var SpiixDiagnosticsRoute = Route$21.update({
	id: "/diagnostics",
	path: "/diagnostics",
	getParentRoute: () => SpiixRoute
});
var SpiixGetTheSignalRoute = Route$20.update({
	id: "/get-the-signal",
	path: "/get-the-signal",
	getParentRoute: () => SpiixRoute
});
var SpiixImpactRoute = Route$19.update({
	id: "/impact",
	path: "/impact",
	getParentRoute: () => SpiixRoute
});
var SpiixMonolithRoute = Route$18.update({
	id: "/monolith",
	path: "/monolith",
	getParentRoute: () => SpiixRoute
});
var SpiixOsRoute = Route$17.update({
	id: "/os",
	path: "/os",
	getParentRoute: () => SpiixRoute
});
var SpiixSignalRoute = Route$16.update({
	id: "/signal",
	path: "/signal",
	getParentRoute: () => SpiixRoute
});
var SpiixSignalReportRoute = Route$15.update({
	id: "/signal-report",
	path: "/signal-report",
	getParentRoute: () => SpiixRoute
});
var SpiixSignalsRoute = Route$14.update({
	id: "/signals",
	path: "/signals",
	getParentRoute: () => SpiixRoute
});
var SpiixWhoIHelpRoute = Route$13.update({
	id: "/who-i-help",
	path: "/who-i-help",
	getParentRoute: () => SpiixRoute
});
var StudioSplatRoute = Route$12.update({
	id: "/$",
	path: "/$",
	getParentRoute: () => StudioRoute
});
var BlogCategorySlugRoute = Route$97.update({
	id: "/blog/category/$slug",
	path: "/blog/category/$slug",
	getParentRoute: () => Route$96
});
var ExperienceCaseStudiesIndexRoute = Route$11.update({
	id: "/experience/case-studies/",
	path: "/experience/case-studies/",
	getParentRoute: () => Route$96
});
var ExperienceCaseStudiesSlugRoute = Route$99.update({
	id: "/experience/case-studies/$slug",
	path: "/experience/case-studies/$slug",
	getParentRoute: () => Route$96
});
var HackingAppSlugChangelogRoute = Route$101.update({
	id: "/hacking/$appSlug/changelog",
	path: "/hacking/$appSlug/changelog",
	getParentRoute: () => Route$96
});
var ScaffoldingArchitectureIndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => ScaffoldingArchitectureRoute
});
var ScaffoldingArchitectureAnalyticsRoute = Route$9.update({
	id: "/analytics",
	path: "/analytics",
	getParentRoute: () => ScaffoldingArchitectureRoute
});
var ScaffoldingArchitectureDataFlowsRoute = Route$8.update({
	id: "/data-flows",
	path: "/data-flows",
	getParentRoute: () => ScaffoldingArchitectureRoute
});
var ScaffoldingOrganizationC3peeleoRoute = Route$7.update({
	id: "/c3peeleo",
	path: "/c3peeleo",
	getParentRoute: () => ScaffoldingOrganizationRoute
});
var ScaffoldingOrganizationGrokbotRoute = Route$6.update({
	id: "/grokbot",
	path: "/grokbot",
	getParentRoute: () => ScaffoldingOrganizationRoute
});
var ScaffoldingOrganizationLaurenRoute = Route$5.update({
	id: "/lauren",
	path: "/lauren",
	getParentRoute: () => ScaffoldingOrganizationRoute
});
var ScaffoldingOrganizationOscarRoute = Route$4.update({
	id: "/oscar",
	path: "/oscar",
	getParentRoute: () => ScaffoldingOrganizationRoute
});
var ScaffoldingProjectsSlugRoute = Route$102.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => ScaffoldingProjectsRoute
});
var SpiixEngageEliteMentorshipRoute = Route$3.update({
	id: "/engage/elite-mentorship",
	path: "/engage/elite-mentorship",
	getParentRoute: () => SpiixRoute
});
var SpiixEngageFractionalAdvisoryRoute = Route$2.update({
	id: "/engage/fractional-advisory",
	path: "/engage/fractional-advisory",
	getParentRoute: () => SpiixRoute
});
var SpiixEngageGtmAuditRoute = Route$1.update({
	id: "/engage/gtm-audit",
	path: "/engage/gtm-audit",
	getParentRoute: () => SpiixRoute
});
var MusicRouteChildren = {
	MusicColdharbourRoute,
	MusicGravefriendsRoute,
	MusicUtdwRoute,
	MusicVacillantesRoute,
	MusicWastedAwayRoute,
	MusicIndexRoute
};
var MusicRouteWithChildren = MusicRoute._addFileChildren(MusicRouteChildren);
var ScaffoldingArchitectureRouteChildren = {
	ScaffoldingArchitectureAnalyticsRoute,
	ScaffoldingArchitectureDataFlowsRoute,
	ScaffoldingArchitectureIndexRoute
};
var ScaffoldingArchitectureRouteWithChildren = ScaffoldingArchitectureRoute._addFileChildren(ScaffoldingArchitectureRouteChildren);
var ScaffoldingOrganizationRouteChildren = {
	ScaffoldingOrganizationC3peeleoRoute,
	ScaffoldingOrganizationGrokbotRoute,
	ScaffoldingOrganizationLaurenRoute,
	ScaffoldingOrganizationOscarRoute
};
var ScaffoldingOrganizationRouteWithChildren = ScaffoldingOrganizationRoute._addFileChildren(ScaffoldingOrganizationRouteChildren);
var ScaffoldingProjectsRouteChildren = { ScaffoldingProjectsSlugRoute };
var ScaffoldingRouteChildren = {
	ScaffoldingArchitectureRoute: ScaffoldingArchitectureRouteWithChildren,
	ScaffoldingChangelogRoute,
	ScaffoldingCommandRoute,
	ScaffoldingDeploysRoute,
	ScaffoldingDiagramsRoute,
	ScaffoldingEnlistmentMapRoute,
	ScaffoldingInfrastructureRoute,
	ScaffoldingLivelogRoute,
	ScaffoldingMonitoringRoute,
	ScaffoldingOpsRoute,
	ScaffoldingOrganizationRoute: ScaffoldingOrganizationRouteWithChildren,
	ScaffoldingPlaybooksRoute,
	ScaffoldingProjectsRoute: ScaffoldingProjectsRoute._addFileChildren(ScaffoldingProjectsRouteChildren),
	ScaffoldingRunbookRoute,
	ScaffoldingSnapshotRoute,
	ScaffoldingStackRoute,
	ScaffoldingSystemsRoute,
	ScaffoldingTechRoute
};
var ScaffoldingRouteWithChildren = ScaffoldingRoute._addFileChildren(ScaffoldingRouteChildren);
var ServicesRouteChildren = {
	ServicesGtmAuditRoute,
	ServicesLogisticsRoute,
	ServicesWebsiteBuildRoute,
	ServicesIndexRoute
};
var ServicesRouteWithChildren = ServicesRoute._addFileChildren(ServicesRouteChildren);
var SpiixRouteChildren = {
	SpiixCompareRoute,
	SpiixConnectRoute,
	SpiixDiagnosticsRoute,
	SpiixGetTheSignalRoute,
	SpiixImpactRoute,
	SpiixMonolithRoute,
	SpiixOsRoute,
	SpiixSignalRoute,
	SpiixSignalReportRoute,
	SpiixSignalsRoute,
	SpiixWhoIHelpRoute,
	SpiixIndexRoute,
	SpiixEngageEliteMentorshipRoute,
	SpiixEngageFractionalAdvisoryRoute,
	SpiixEngageGtmAuditRoute
};
var SpiixRouteWithChildren = SpiixRoute._addFileChildren(SpiixRouteChildren);
var StudioRouteChildren = { StudioSplatRoute };
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AdvisoryRoute,
	AiRoute,
	AuditRoute,
	ContactRoute,
	CvRoute,
	DemandCurveAnalysisRoute,
	FaithRoute,
	FractionalGrowthAdvisoryRoute,
	GrowthLaddersRoute,
	MusicRoute: MusicRouteWithChildren,
	ObviouslyRoute,
	PortfolioRoute,
	QuotesRoute,
	RecommendationsRoute,
	ScaffoldingRoute: ScaffoldingRouteWithChildren,
	ServicesRoute: ServicesRouteWithChildren,
	SoftwareRoute,
	SpiixRoute: SpiixRouteWithChildren,
	SprintRoute,
	StudioRoute: StudioRoute._addFileChildren(StudioRouteChildren),
	ThreeChairsRoute,
	WorkRoute,
	WorkTogetherRoute,
	BlogSlugRoute,
	HackingBinslyRoute,
	HackingDardoRoute,
	HackingGigsplitRoute,
	HackingMonitorMixCheatRoute,
	HackingMuseVaultRoute,
	HackingNexusRoute,
	HackingProfolioRoute,
	HackingProgressRoute,
	HackingQuotequickRoute,
	HackingRepurposeEngineRoute,
	HackingSmartAccessRoute,
	HackingStageplotAiRoute,
	HackingStampdRoute,
	HackingStatusRoute,
	HackingWaxAndAshRoute,
	HackingWhatsNextRoute,
	PreviewSlugRoute,
	BlogIndexRoute,
	ExperienceIndexRoute,
	HackingIndexRoute,
	BlogCategorySlugRoute,
	ExperienceCaseStudiesSlugRoute,
	HackingAppSlugChangelogRoute,
	ExperienceCaseStudiesIndexRoute
};
var routeTree = Route$96._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
