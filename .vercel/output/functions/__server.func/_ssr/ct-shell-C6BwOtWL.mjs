import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { p as useLocation, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SIGNALS_URL, n as CORE_NAV_ITEMS, t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { o as profile } from "./resume-DID_2fwW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ct-shell-C6BwOtWL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE_NAV = CORE_NAV_ITEMS;
function navActive(to, pathname) {
	if (to === "/work") return pathname === "/work" || pathname.startsWith("/experience") || pathname.startsWith("/portfolio");
	if (to === "/hacking") return pathname === "/hacking" || pathname.startsWith("/hacking/");
	if (to === "/spiix") return pathname === "/spiix" || pathname.startsWith("/spiix/") || pathname.startsWith("/advisory") || pathname.startsWith("/services");
	return pathname === to || pathname.startsWith(`${to}/`);
}
function CtShell({ children, crumbs, directLine = true }) {
	const rootRef = (0, import_react.useRef)(null);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const pathname = useLocation({ select: (l) => l.pathname });
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return;
		root.classList.add("js");
		const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const docEl = document.documentElement;
		const prevScrollBehavior = docEl.style.scrollBehavior;
		if (!REDUCED) docEl.style.scrollBehavior = "smooth";
		const prog = root.querySelector(".prog");
		const onScroll = () => {
			if (!prog) return;
			const h = document.documentElement;
			const max = h.scrollHeight - h.clientHeight;
			prog.style.width = max > 0 ? `${h.scrollTop / max * 100}%` : "0%";
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		let io = null;
		if (!REDUCED && "IntersectionObserver" in window) {
			io = new IntersectionObserver((entries) => {
				for (const e of entries) if (e.isIntersecting) {
					e.target.classList.add("vis");
					io?.unobserve(e.target);
				}
			}, { threshold: .12 });
			root.querySelectorAll(".rev").forEach((el) => io?.observe(el));
		} else root.querySelectorAll(".rev").forEach((el) => el.classList.add("vis"));
		const t = window.setTimeout(() => root.querySelectorAll(".rev:not(.vis)").forEach((el) => el.classList.add("vis")), 2500);
		return () => {
			window.removeEventListener("scroll", onScroll);
			io?.disconnect();
			window.clearTimeout(t);
			docEl.style.scrollBehavior = prevScrollBehavior;
		};
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		setMenuOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ctw",
		ref: rootRef,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "stylesheet",
				href: CORE_FONT_LINK.href
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "prog",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "site",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap hbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "logo",
							children: ["Steve Peele ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "II" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "main",
							"aria-label": "Primary",
							children: SITE_NAV.map((l) => {
								if (l.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: l.href,
									children: l.label
								}, l.to);
								const active = navActive(l.to, pathname);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: l.to,
									"aria-current": active ? "page" : void 0,
									className: active ? "on" : void 0,
									children: l.label
								}, l.to);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: 8,
								alignItems: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/work-together",
								className: "btn talk",
								children: "Work together"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "menubtn",
								"aria-expanded": menuOpen,
								"aria-controls": "ctw-mnav",
								onClick: () => setMenuOpen((v) => !v),
								children: "Menu"
							})]
						})
					]
				}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mnav",
					id: "ctw-mnav",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Mobile",
						children: [SITE_NAV.map((l) => {
							if (l.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: l.href,
								children: l.label
							}, l.to);
							const active = navActive(l.to, pathname);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								className: active ? "on" : void 0,
								children: l.label
							}, l.to);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/work-together",
							children: "Work together"
						})]
					})
				})]
			}),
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
			directLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "direct",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "slabel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "07" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" Direct Line"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Bring the hard ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "problem." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "crow",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${profile.email}`,
									children: profile.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `tel:${profile.phone.replace(/\./g, "")}`,
									children: profile.phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.location })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "btn",
							href: profile.booking,
							target: "_blank",
							rel: "noreferrer",
							children: "Book a call"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "site",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fgrid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flogo",
									children: ["Steve Peele ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "II" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									profile.title,
									" · ",
									profile.location
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${profile.email}`,
										children: profile.email
									}),
									"  ·  ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `tel:${profile.phone.replace(/\./g, "")}`,
										children: profile.phone
									})
								] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { children: "Pages" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Footer pages",
								children: [SITE_NAV.map((l) => l.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: l.href,
									children: l.label
								}, l.to) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: l.to,
									children: l.label
								}, l.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									children: "Let's Talk"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { children: "Elsewhere" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Footer elsewhere",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: profile.linkedin,
										target: "_blank",
										rel: "noreferrer",
										children: "LinkedIn"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: profile.cv,
										target: "_blank",
										rel: "noreferrer",
										children: "CV"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: SIGNALS_URL,
										children: "SPIIX"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/blog",
										children: "Blog"
									})
								]
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fbot",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mono",
							children: "Steve Peele II — Growth marketing leader, operator & musician"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mono",
							children: "© 2026 Steve Peele II"
						})]
					})]
				})
			})
		]
	});
}
function CtHero({ file, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "phero",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap phero-in",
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
		})]
	});
}
function CtLabel({ n, children }) {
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
export { CtLabel as n, CtShell as r, CtHero as t };
