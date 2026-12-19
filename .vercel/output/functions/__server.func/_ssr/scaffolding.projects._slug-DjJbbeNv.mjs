import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { j as ExternalLink, q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { n as getProject, t as SCAFFOLDING_PROJECTS } from "./scaffolding-projects-C19_-u35.mjs";
import { t as Route } from "./scaffolding.projects._slug-BACCK1cG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.projects._slug-DjJbbeNv.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectDetailPage() {
	const { slug } = Route.useParams();
	const p = getProject(slug);
	if (!p) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScaffoldingShell, {
		path: "/scaffolding/projects",
		eyebrow: "Scaffolding / Projects",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "not found."
		})] }),
		intro: `No project with slug "${slug}" is tracked. It may not be inventoried yet — check the portfolio index.`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/scaffolding/projects",
			className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to the portfolio index"]
		})
	});
	const rows = [
		["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: p.status })],
		["Linear project", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "font-mono text-xs",
			children: p.linearProject
		})],
		...p.linearIssue ? [["Tracking issue", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "font-mono text-xs",
			children: p.linearIssue
		})]] : [],
		["Repo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "font-mono text-xs",
			children: p.repo
		})],
		...p.vercelProject ? [["Vercel", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "font-mono text-xs",
			children: p.vercelProject
		})]] : [],
		...p.liveUrl ? [["Live URL", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: p.liveUrl,
			target: "_blank",
			rel: "noreferrer",
			className: "inline-flex items-center gap-1 font-mono text-xs text-foreground hover:underline",
			children: [
				p.liveUrl,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3" })
			]
		})]] : [],
		["Stack", p.stack],
		["Confidence", p.confidence === "confirmed" ? "Confirmed in Linear / repo / dashboard" : "Inferred — pending verification"]
	];
	const idx = SCAFFOLDING_PROJECTS.findIndex((x) => x.slug === slug);
	const prev = SCAFFOLDING_PROJECTS[idx - 1];
	const next = SCAFFOLDING_PROJECTS[idx + 1];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/projects",
		eyebrow: `Scaffolding / Projects / ${p.name}`,
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			p.name,
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gradient",
				children: "docs."
			})
		] }),
		intro: p.tagline,
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/scaffolding/projects",
						className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All projects"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "01",
						sub: p.description,
						children: ["Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "record."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: ["Field", "Value"],
						rows: rows.map(([k, v]) => [k, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: v
						})])
					})
				]
			}),
			p.notes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "Operational notes, dependencies, and things that need his action.",
					children: ["Notes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "list-disc space-y-2 pl-5 text-sm text-muted-foreground",
					children: p.notes.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: n }, i))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex items-center justify-between border-t border-border/60 pt-6 text-sm",
				children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scaffolding/projects/$slug",
					params: { slug: prev.slug },
					className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }),
						" ",
						prev.name
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scaffolding/projects/$slug",
					params: { slug: next.slug },
					className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground",
					children: [
						next.name,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4 rotate-180" })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})]
			})
		]
	});
}
//#endregion
export { ProjectDetailPage as component };
