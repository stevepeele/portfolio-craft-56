import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { p as useLocation, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/building-shell-DMOsNG54.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FONT_HREF = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap";
function BuildingShell({ children, crumbs, directLine = true }) {
	const rootRef = (0, import_react.useRef)(null);
	const pathname = useLocation({ select: (l) => l.pathname });
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return;
		root.classList.add("js");
		const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let io = null;
		if (!REDUCED && "IntersectionObserver" in window) {
			io = new IntersectionObserver((entries) => {
				for (const e of entries) if (e.isIntersecting) {
					e.target.classList.add("vis");
					io?.unobserve(e.target);
				}
			}, { threshold: .1 });
			root.querySelectorAll(".rev").forEach((el) => io?.observe(el));
		} else root.querySelectorAll(".rev").forEach((el) => el.classList.add("vis"));
		const t = window.setTimeout(() => root.querySelectorAll(".rev:not(.vis)").forEach((el) => el.classList.add("vis")), 2500);
		return () => {
			io?.disconnect();
			window.clearTimeout(t);
		};
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root bld-root",
		ref: rootRef,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "stylesheet",
				href: FONT_HREF
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "hacking" }),
			crumbs && crumbs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "crumbs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "wrap",
					children: crumbs.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: {
							display: "inline-flex",
							gap: 8,
							alignItems: "center"
						},
						children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sep",
							"aria-hidden": "true",
							children: "/"
						}), c.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: c.to,
							children: c.label
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "cur",
							children: c.label
						})]
					}, c.label))
				})
			}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "core-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "bld-footnav",
					"aria-label": "Building",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bld-footnav-label",
							children: "Building"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/hacking",
							children: "Why I build"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/hacking/status",
							children: "Build log"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/hacking/progress",
							children: "Live board"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/hacking/whats-next",
							children: "Up next"
						})
					]
				}), directLine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {}) : null]
			})
		]
	});
}
function BuildingHero({ file, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "phero",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: file })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "ptitle",
					children: title
				}),
				lede && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "plede",
					children: lede
				}),
				children
			]
		})
	});
}
function BuildingLabel({ n, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "slabel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			" ",
			children
		]
	});
}
//#endregion
export { BuildingLabel as n, BuildingShell as r, BuildingHero as t };
