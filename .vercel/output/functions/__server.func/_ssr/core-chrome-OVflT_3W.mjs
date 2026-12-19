import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/core-chrome-OVflT_3W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CORE_FONT_LINK = {
	rel: "stylesheet",
	href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap"
};
/** SPIIX moved to its own site, Signals by SPII; SPIIX entries link there. */
var SIGNALS_URL = "https://www.signalsbyspii.com/";
/** Primary destinations, in reading order. Work Together is the CTA. */
var CORE_NAV_ITEMS = [
	{
		to: "/work",
		label: "Work",
		key: "work"
	},
	{
		to: "/blog",
		label: "Writing",
		key: "blog"
	},
	{
		to: "/music",
		label: "Music",
		key: "music"
	},
	{
		to: "/spiix",
		href: SIGNALS_URL,
		label: "SPIIX",
		key: "spiix"
	},
	{
		to: "/contact",
		label: "Contact",
		key: "contact"
	}
];
var CORE_NAV_CTA = {
	to: "/work-together",
	label: "Work Together",
	key: "work-together"
};
/** Everything reachable from the mobile menu, including footer-only pages. */
var MOBILE_NAV_ITEMS = [
	CORE_NAV_ITEMS[0],
	{
		to: "/experience",
		label: "Experience",
		key: "experience"
	},
	{
		to: "/quotes",
		label: "Quotes",
		key: "quotes"
	},
	...CORE_NAV_ITEMS.slice(1),
	CORE_NAV_CTA
];
function CoreHeader({ active = null }) {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "core-topbar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-frame core-topbar-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "core-wordmark",
					onClick: () => setMenuOpen(false),
					children: ["Steve Peele II", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "core-mainnav",
					"aria-label": "Main",
					children: [CORE_NAV_ITEMS.map((item) => item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "core-navlink",
						children: item.label
					}, item.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: `core-navlink${active === item.key ? " core-active" : ""}`,
						"aria-current": active === item.key ? "page" : void 0,
						children: item.label
					}, item.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: CORE_NAV_CTA.to,
						className: `core-navcta${active === CORE_NAV_CTA.key ? " core-active" : ""}`,
						"aria-current": active === CORE_NAV_CTA.key ? "page" : void 0,
						children: CORE_NAV_CTA.label
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "core-menubtn",
					"aria-expanded": menuOpen,
					"aria-controls": "core-mobile-menu",
					onClick: () => setMenuOpen((v) => !v),
					children: menuOpen ? "Close" : "Menu"
				})
			]
		}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			id: "core-mobile-menu",
			className: "core-mobilemenu",
			"aria-label": "Menu",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "core-wrap core-mobilemenu-inner",
				children: [MOBILE_NAV_ITEMS.map((item) => item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.href,
					className: "core-mobilelink",
					onClick: () => setMenuOpen(false),
					children: item.label
				}, item.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					className: `core-mobilelink${active === item.key ? " core-active" : ""}`,
					"aria-current": active === item.key ? "page" : void 0,
					onClick: () => setMenuOpen(false),
					children: item.label
				}, item.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "core-mobilemenu-foot",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:steve@stevepeeleii.com",
							children: "steve@stevepeeleii.com"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							children: " · "
						}),
						"Cincinnati, Ohio"
					]
				})]
			})
		})]
	});
}
var FOOTER_NAV = [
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
		href: SIGNALS_URL,
		label: "SPIIX"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function CoreFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "core-foot",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-foot-main",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "core-wordmark",
				children: ["Steve Peele II", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "core-foot-nav",
				"aria-label": "Footer",
				children: FOOTER_NAV.map((l) => l.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: l.href,
					className: "core-foot-navlink",
					children: l.label
				}, l.to) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: l.to,
					className: "core-foot-navlink",
					children: l.label
				}, l.to))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-foot-bar",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Steve Peele II. All rights reserved."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "core-foot-top",
				onClick: () => window.scrollTo({
					top: 0,
					behavior: "smooth"
				}),
				children: "Back to top ↑"
			})]
		})]
	});
}
/** Fade-and-rise on section entry, once only. Honors reduced motion via CSS. */
function useCoreReveal(rootRef) {
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return;
		const els = Array.from(root.querySelectorAll(".core-reveal"));
		if (!("IntersectionObserver" in window)) {
			els.forEach((el) => el.classList.add("core-in"));
			return;
		}
		const io = new IntersectionObserver((entries) => {
			entries.forEach((en) => {
				if (en.isIntersecting) {
					en.target.classList.add("core-in");
					io.unobserve(en.target);
				}
			});
		}, {
			threshold: .08,
			rootMargin: "0px 0px -40px 0px"
		});
		els.forEach((el) => {
			if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("core-in");
			else io.observe(el);
		});
		return () => io.disconnect();
	}, [rootRef]);
}
//#endregion
export { SIGNALS_URL as a, CoreHeader as i, CORE_NAV_ITEMS as n, useCoreReveal as o, CoreFooter as r, CORE_FONT_LINK as t };
