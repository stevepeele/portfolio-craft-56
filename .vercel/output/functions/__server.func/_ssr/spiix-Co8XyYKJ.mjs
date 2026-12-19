import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { _ as Outlet, p as useLocation, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as profile } from "./resume-DID_2fwW.mjs";
import { G as ArrowUpRight, b as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { i as spiixNav } from "./spiix-Ur6x7zlM.mjs";
import { t as FloatingImpactCalc } from "./spiix-impact-tools-BDWycht7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-Co8XyYKJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SpiixShell() {
	const [open, setOpen] = (0, import_react.useState)(false), [scrolled, setScrolled] = (0, import_react.useState)(false);
	const shell = (0, import_react.useRef)(null), progress = (0, import_react.useRef)(null);
	const pathname = useLocation({ select: (location) => location.pathname });
	(0, import_react.useEffect)(() => setOpen(false), [pathname]);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const renderProgress = () => {
			frame = 0;
			setScrolled(window.scrollY > 30);
			const height = document.documentElement.scrollHeight - window.innerHeight;
			if (progress.current) progress.current.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
		};
		const update = () => {
			if (!frame) frame = requestAnimationFrame(renderProgress);
		};
		const escape = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("keydown", escape);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("keydown", escape);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const root = shell.current;
		if (!root) return;
		root.classList.add("sx-motion-ready");
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			}
		}), {
			threshold: 0,
			rootMargin: "0px 0px -35px 0px"
		});
		const observe = () => {
			root.querySelectorAll("main :is(.spiix-section,.sx-document-chapter)> .spiix-wrap,main .sx-document-chapter,main .spiix-stat-strip,main .sx-leaf-narrative,main .sx-leaf-specs,main .spiix-guidance-result").forEach((element) => {
				if (element.classList.contains("sx-reveal")) return;
				if (element.closest(".sx-reveal")) return;
				element.classList.add("sx-reveal");
				observer.observe(element);
			});
			root.querySelectorAll(".sx-reveal").forEach((element) => {
				if (!element.classList.contains("is-visible")) observer.observe(element);
			});
			root.querySelectorAll(".sx-reveal :is(.sx-client-grid,.sx-testimonial-grid,.sx-engage-grid,.sx-blueprint-deep,.sx-decision-loop,.spiix-grid-3,.spiix-grid-4,.sx-chapter-preview,.sx-os-stack>div)").forEach((group) => Array.from(group.children).forEach((child, i) => {
				if (child instanceof HTMLElement) {
					child.classList.add("sx-stagger-item");
					child.style.setProperty("--sx-stagger", `${Math.min(i, 4) * 65}ms`);
				}
			}));
		};
		observe();
		const mutations = new MutationObserver(observe);
		mutations.observe(root, {
			childList: true,
			subtree: true
		});
		return () => {
			observer.disconnect();
			mutations.disconnect();
		};
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		const root = shell.current;
		if (!root) return;
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		let frame = 0, targetX = 0, targetY = 0, x = 0, y = 0, mark = null;
		const animate = () => {
			frame = 0;
			if (!mark || media.matches) return;
			x += (targetX - x) * .14;
			y += (targetY - y) * .14;
			mark.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
			if (Math.abs(targetX - x) + Math.abs(targetY - y) > .01) frame = requestAnimationFrame(animate);
		};
		const pointer = (event) => {
			if (media.matches || event.pointerType !== "mouse") return;
			const stage = event.target instanceof Element ? event.target.closest(".sx-mark-stage") : null;
			const next = stage?.querySelector(".sx-mark-reveal");
			if (!stage || !next) {
				targetX = 0;
				targetY = 0;
			} else {
				if (mark && mark !== next) mark.style.transform = "";
				mark = next;
				const box = stage.getBoundingClientRect();
				targetX = -(event.clientY - box.top - box.height / 2) / box.height * 6;
				targetY = (event.clientX - box.left - box.width / 2) / box.width * 8;
			}
			if (!frame) frame = requestAnimationFrame(animate);
		};
		const leave = () => {
			targetX = 0;
			targetY = 0;
			if (!frame) frame = requestAnimationFrame(animate);
		};
		const anchor = (event) => {
			const link = event.target instanceof Element ? event.target.closest("a[href^=\"#\"]") : null;
			if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
			const id = link.getAttribute("href")?.slice(1);
			if (!id) return;
			const target = document.getElementById(id);
			if (!target) return;
			event.preventDefault();
			target.scrollIntoView({
				behavior: media.matches ? "instant" : "smooth",
				block: "start"
			});
			history.replaceState(null, "", `#${id}`);
			target.setAttribute("tabindex", "-1");
			target.focus({ preventScroll: true });
		};
		root.addEventListener("pointermove", pointer, { passive: true });
		root.addEventListener("pointerleave", leave);
		root.addEventListener("click", anchor);
		return () => {
			cancelAnimationFrame(frame);
			if (mark) mark.style.transform = "";
			root.removeEventListener("pointermove", pointer);
			root.removeEventListener("pointerleave", leave);
			root.removeEventListener("click", anchor);
		};
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: shell,
		className: "spiix min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: progress,
				className: "sx-scroll-progress"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: `spiix-header ${scrolled ? "is-scrolled" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-nav-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/spiix",
							className: "spiix-logo",
							"aria-label": "SPIIX home",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SPIIX" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/ STRATEGIC OS" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "SPIIX",
							className: "sx-nav-links",
							children: [spiixNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								activeProps: { className: "is-active" },
								children: item.label
							}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "spiix-main-link",
								children: ["Main site ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-nav-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/spiix/signal",
									children: "GET THE SIGNAL"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "sx-menu-toggle",
								onClick: () => setOpen((v) => !v),
								"aria-label": open ? "Close SPIIX menu" : "Open SPIIX menu",
								"aria-expanded": open,
								"aria-controls": "sx-mobile-menu",
								children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "sx-mobile-menu",
					className: `sx-mobile-menu ${open ? "is-open" : ""}`,
					inert: !open,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "SPIIX mobile",
						onClick: (event) => {
							if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
						},
						children: [
							spiixNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								activeProps: { className: "is-active" },
								children: item.label
							}, item.to)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Main site ↗"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/spiix/signal",
									children: "GET THE SIGNAL ↗"
								})
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "spiix-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap spiix-footer-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix",
								className: "spiix-logo",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SPIIX" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/ STRATEGIC OS" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sx-footer-tagline",
								children: "Define the signal. Use the framework. Put the OS to work."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/spiix/signal",
									children: "GET THE SIGNAL"
								})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker",
								children: "/ CONTACT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${profile.email}`,
								children: profile.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `tel:${profile.phone.replace(/\./g, "")}`,
								children: profile.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sx-footer-tagline",
								children: "Cincinnati · OH"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: profile.booking,
								target: "_blank",
								rel: "noreferrer",
								children: "Request a conversation ↗"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker",
								children: "/ ENGAGE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/impact",
								children: "Impact calculator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/signals",
								children: "Signal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/engage/gtm-audit",
								children: "GTM audit"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/engage/fractional-advisory",
								children: "Fractional advisory"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/engage/elite-mentorship",
								children: "Elite mentorship"
							})
						] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap spiix-footer-bottom",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							children: ["SPIIX — A branch of stevepeeleii.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/spiix/signal-report",
							children: "TX.07"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/spiix/diagnostics",
							children: "TX.08 — The diagnostic layer"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "©2026 Steve Peele II" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingImpactCalc, {})
		]
	});
}
var SplitComponent = SpiixShell;
//#endregion
export { SplitComponent as component };
