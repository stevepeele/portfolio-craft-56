import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { p as useLocation, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as profile } from "./resume-DID_2fwW.mjs";
import { N as Compass, b as Menu, t as X, z as ChevronRight } from "../_libs/lucide-react.mjs";
import { a as openGuide, n as SIGNALS_URL, r as hackingNav, s as primaryNav } from "./navigation-ItF4gZWy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-footer-B9Rdfw-j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEY$1 = "gl-banner-dismissed-v1";
function EbookBanner() {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setShow(localStorage.getItem(KEY$1) !== "1");
	}, []);
	return null;
}
var KEY = "muse-banner-dismissed-v1";
function MuseReferralBanner() {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setShow(localStorage.getItem(KEY) !== "1");
	}, []);
	return null;
}
var offerNames = {
	"gtm-audit": "GTM & Funnel Audit",
	"website-build": "Website Builds",
	logistics: "Logistics Digital Management"
};
function crumbsFor(path) {
	const p = path.replace(/\/$/, "") || "/";
	if (p === "/") return [];
	if (p === "/work") return [{
		label: "Home",
		to: "/"
	}, { label: "Work" }];
	if (p === "/experience") return [{
		label: "Home",
		to: "/"
	}, { label: "Experience" }];
	if (p === "/music") return [{
		label: "Home",
		to: "/"
	}, { label: "Music" }];
	if (p === "/spiix") return [{
		label: "Home",
		to: "/"
	}, { label: "SPIIX" }];
	if (p === "/ai") return [{
		label: "Home",
		to: "/"
	}, { label: "AI" }];
	if (p === "/services") return [
		{
			label: "Home",
			to: "/"
		},
		{
			label: "SPIIX",
			to: SIGNALS_URL
		},
		{ label: "Offers" }
	];
	if (p.startsWith("/services/")) return [
		{
			label: "Home",
			to: "/"
		},
		{
			label: "SPIIX",
			to: SIGNALS_URL
		},
		{
			label: "Offers",
			to: SIGNALS_URL
		},
		{ label: offerNames[p.split("/")[2] ?? ""] ?? "Offer" }
	];
	if (p === "/blog") return [{
		label: "Home",
		to: "/"
	}, { label: "Writing" }];
	if (p.startsWith("/blog/")) return [
		{
			label: "Home",
			to: "/"
		},
		{
			label: "Writing",
			to: "/blog"
		},
		{ label: "Article" }
	];
	if (p === "/hacking") return [{
		label: "Home",
		to: "/"
	}, { label: "Building" }];
	if (p.startsWith("/hacking/")) return [
		{
			label: "Home",
			to: "/"
		},
		{
			label: "Building",
			to: "/hacking"
		},
		{ label: hackingNav.find((h) => h.to === p)?.label ?? "Page" }
	];
	if (p === "/contact") return [{
		label: "Home",
		to: "/"
	}, { label: "Let's Talk" }];
	return [];
}
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const pathname = useLocation({ select: (l) => l.pathname });
	const isActive = (match, exact) => match.some((m) => exact ? pathname === m : pathname === m || pathname.startsWith(m + "/"));
	const crumbs = crumbsFor(pathname);
	const navClass = (active) => `relative text-sm font-medium transition-colors ${active ? "text-foreground nav-active" : "text-muted-foreground hover:text-foreground"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MuseReferralBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "font-display text-base font-bold tracking-tight",
						children: ["Steve Peele ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "II"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Primary",
						className: "hidden items-center gap-7 md:flex",
						children: primaryNav.map((l) => {
							const active = isActive(l.match, l.exact);
							if (l.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: l.href,
								className: navClass(active),
								children: l.label
							}, l.to);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								"aria-current": active ? "page" : void 0,
								className: navClass(active),
								children: l.label
							}, l.to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "btn-primary hidden !px-5 !py-2.5 md:inline-flex",
							children: "Let's Talk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Toggle menu",
							"aria-expanded": open,
							className: "rounded-md p-2 text-foreground md:hidden",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})]
					})
				]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Primary mobile",
				className: "border-t border-border/60 bg-background px-5 py-4 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-1",
					children: [...primaryNav, {
						to: "/contact",
						label: "Let's Talk",
						exact: false,
						match: ["/contact"]
					}].map((l) => {
						const active = isActive(l.match, l.exact);
						const className = `rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium ${active ? "border-primary bg-surface text-foreground" : "border-transparent text-muted-foreground"}`;
						if ("href" in l && l.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: l.href,
							onClick: () => setOpen(false),
							className,
							children: l.label
						}, l.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: l.to,
							onClick: () => setOpen(false),
							"aria-current": active ? "page" : void 0,
							className,
							children: l.label
						}, l.to);
					})
				})
			})
		]
	}), crumbs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-b border-border/40 bg-background/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Breadcrumb",
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "flex flex-wrap items-center gap-1 text-xs text-muted-foreground",
					children: crumbs.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1",
						children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							className: "size-3 opacity-60",
							"aria-hidden": "true"
						}), c.to ? c.to.startsWith("http") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: c.to,
							className: "hover:text-foreground",
							children: c.label
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: c.to,
							className: "hover:text-foreground",
							children: c.label
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-current": "page",
							className: "font-semibold text-foreground",
							children: c.label
						})]
					}, c.label))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: openGuide,
				className: "inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, {
						className: "size-3.5",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Choose another path"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sm:hidden",
						children: "Other paths"
					})
				]
			})]
		})
	})] });
}
var footerNav = [
	{
		to: "/experience",
		label: "Experience"
	},
	{
		to: "/work",
		label: "Work"
	},
	{
		to: "/blog",
		label: "Writing"
	},
	{
		to: "/music",
		label: "Music"
	},
	{
		to: "/spiix",
		href: "https://www.signalsbyspii.com/",
		label: "SPIIX"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border/60 bg-background pb-20 sm:pb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 pt-12 pb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "font-display text-base font-bold tracking-tight",
					children: ["Steve Peele ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "II"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Footer",
					className: "flex flex-wrap gap-x-6 gap-y-2",
					children: footerNav.map((l) => l.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						className: "text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: l.label
					}, l.to) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: "text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: l.label
					}, l.to))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					profile.name,
					". All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "hover:text-foreground",
					onClick: () => window.scrollTo({
						top: 0,
						behavior: "smooth"
					}),
					children: "Back to top ↑"
				})]
			})]
		})
	});
}
//#endregion
export { SiteHeader as n, SiteFooter as t };
