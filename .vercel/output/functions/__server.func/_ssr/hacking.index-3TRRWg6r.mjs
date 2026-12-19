import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { D as FlaskConical, G as ArrowUpRight, K as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as hackingNavGroups, r as hackingNav } from "./navigation-ItF4gZWy.mjs";
import { n as hackingApps } from "./hacking-BRQbUKMw.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.index-3TRRWg6r.js
var import_jsx_runtime = require_jsx_runtime();
var subPages = hackingNav.filter((n) => n.to !== "/hacking");
var pageSlugs = new Set(hackingNav.filter((n) => n.group === "apps").map((n) => n.to.split("/").pop() ?? ""));
var appStatusMeta = {
	live: {
		label: "Live",
		dot: "live"
	},
	building: {
		label: "Building",
		dot: "building"
	},
	queued: {
		label: "Queued",
		dot: "soon"
	},
	soon: {
		label: "Workbench",
		dot: "soon"
	}
};
function HackingPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingShell, {
		crumbs: [{
			label: "Home",
			to: "/"
		}, { label: "Building" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["I build little apps to see ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "what I can make." })] }),
				lede: "No pitch decks. No roadmaps that outlive the quarter. Just tooling around with new technology, shipping small things fast, and keeping the ones that work. This is the workbench — everything below is something I actually built.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "btnrow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/hacking/whats-next",
						className: "btn",
						children: ["What's next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/hacking/progress",
						className: "btn o",
						children: "Build progress"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
							n: "01",
							children: "The apps"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "shead",
							children: "On the bench right now."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cards c3 rev stag",
							children: hackingApps.map((app) => {
								const meta = appStatusMeta[app.status];
								const card = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											alignItems: "center",
											justifyContent: "space-between"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
											size: 16,
											color: "#808080",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flabel",
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: 7
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `dot ${meta.dot}`,
												"aria-hidden": "true"
											}), meta.label]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: app.label }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										style: {
											color: "var(--text)",
											fontWeight: 600
										},
										children: app.blurb
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: app.description }),
									pageSlugs.has(app.slug) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "go",
										children: ["Open the page ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 12 })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "go",
										style: { color: "var(--muted)" },
										children: "No page yet"
									})
								] });
								return pageSlugs.has(app.slug) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: `/hacking/${app.slug}`,
									className: "card",
									children: card
								}, app.slug) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "card",
									children: card
								}, app.slug);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
							n: "02",
							children: "Everything else"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "shead",
							children: "The full index."
						}),
						hackingNavGroups.filter((g) => g.key !== "start").map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { marginTop: 36 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "flabel",
								style: { marginBottom: 14 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: g.label })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rows rev",
								children: subPages.filter((p) => p.group === g.key).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: p.to,
									className: "row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rk",
											children: g.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.blurb })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rgo",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
												size: 14,
												"aria-hidden": "true"
											})
										})
									]
								}, p.to))
							})]
						}, g.key))
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { HackingPage as component };
