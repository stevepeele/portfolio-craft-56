import { _ as Outlet, g as useMatchRoute, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { t as SCAFFOLDING_PROJECTS } from "./scaffolding-projects-C19_-u35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.projects-BJNw1fHN.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectsPage() {
	if (!useMatchRoute()({
		to: "/scaffolding/projects",
		fuzzy: false
	})) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/projects",
		eyebrow: "Scaffolding / Projects",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Everything he's ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "built."
		})] }),
		intro: "Every app, site, and service across the portfolio — repo, hosting, stack, status, and the Linear project that tracks it. Open a card for the full doc page.",
		updated: "2026-10-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
				n: "01",
				sub: `${SCAFFOLDING_PROJECTS.length} properties tracked. Statuses are point-in-time — the changelog records movement.`,
				children: ["Portfolio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient",
					children: "index."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: SCAFFOLDING_PROJECTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scaffolding/projects/$slug",
					params: { slug: p.slug },
					className: "panel group p-5 transition-colors hover:border-foreground/30",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-between font-semibold",
							children: [p.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: p.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: p.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-muted-foreground",
								children: p.linearProject
							})]
						})
					]
				}, p.slug))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
				n: "02",
				sub: "How this index stays honest.",
				children: ["Maintenance ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient",
					children: "notes."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel space-y-3 p-5 text-sm text-muted-foreground sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "New project ships →"
						}),
						" add it here (data file: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/data/scaffolding-projects.ts" }),
						"), add its Linear project, add a changelog entry."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: "Status changes →"
						}),
						" recorded in ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs",
							children: "/scaffolding/changelog"
						}),
						"; this page reflects the latest known state."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-foreground",
						children: "Per-app deep docs →"
					}), " each card links to its full page: repo, Vercel project, live URL, stack, notes."] })
				]
			})]
		})]
	});
}
//#endregion
export { ProjectsPage as component };
