import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { S as Lock, q as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding-shell-Cy4KMnxx.js
var import_jsx_runtime = require_jsx_runtime();
/** Head tags shared by every /scaffolding page: unlisted, noindex, canonical. */
function scaffoldingHead(path, title, description) {
	const url = `https://stevepeeleii.com${path}`;
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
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
			href: url
		}]
	};
}
var SCAFFOLDING_NAV = [
	{
		to: "/scaffolding",
		label: "Overview",
		group: "Docs"
	},
	{
		to: "/scaffolding/snapshot",
		label: "Snapshot · Oct 2026",
		group: "Docs"
	},
	{
		to: "/scaffolding/architecture",
		label: "Architecture",
		group: "Docs"
	},
	{
		to: "/scaffolding/architecture/analytics",
		label: "Analytics wiring",
		group: "Docs"
	},
	{
		to: "/scaffolding/architecture/data-flows",
		label: "Data flows",
		group: "Docs"
	},
	{
		to: "/scaffolding/organization",
		label: "Organization",
		group: "Docs"
	},
	{
		to: "/scaffolding/command",
		label: "Command Center",
		group: "Command"
	},
	{
		to: "/scaffolding/stack",
		label: "The Stack",
		group: "Command"
	},
	{
		to: "/scaffolding/playbooks",
		label: "Playbooks",
		group: "Command"
	},
	{
		to: "/scaffolding/ops",
		label: "Muse × Oscar Ops",
		group: "Command"
	},
	{
		to: "/scaffolding/projects",
		label: "Projects",
		group: "Portfolio"
	},
	{
		to: "/scaffolding/infrastructure",
		label: "Infrastructure",
		group: "Portfolio"
	},
	{
		to: "/scaffolding/diagrams",
		label: "Diagrams",
		group: "Portfolio"
	},
	{
		to: "/scaffolding/tech",
		label: "Tech considerations",
		group: "Reference"
	},
	{
		to: "/scaffolding/runbook",
		label: "Runbook",
		group: "Reference"
	},
	{
		to: "/scaffolding/monitoring",
		label: "Monitoring",
		group: "Operations"
	},
	{
		to: "/scaffolding/deploys",
		label: "Deploys",
		group: "Operations"
	},
	{
		to: "/scaffolding/changelog",
		label: "Changelog",
		group: "Operations"
	}
];
function SectionHead({ n, children, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "eyebrow",
			children: ["Scaffolding / ", n]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-4 text-3xl font-bold sm:text-4xl",
			children
		}),
		sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-3xl text-muted-foreground",
			children: sub
		}) : null
	] });
}
function CodeBlock({ children, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel overflow-x-auto",
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b border-border/60 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground",
			children: title
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "whitespace-pre p-5 font-mono text-xs leading-relaxed text-foreground/90",
			children
		})]
	});
}
function DocTable({ head, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-left text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground",
				children: head.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "px-4 py-3",
					children: h
				}, h))
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border/60 align-top last:border-0",
				children: r.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "px-4 py-3 text-muted-foreground first:font-semibold first:text-foreground",
					children: c
				}, j))
			}, i)) })]
		})
	});
}
function StatusPill({ status }) {
	const live = /live|healthy|active|done|complete/i.test(status);
	const warn = /blocked|deferred|beta|wip|progress/i.test(status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: live ? "text-emerald-400" : warn ? "text-amber-400" : "text-muted-foreground",
		children: status
	});
}
function SidebarNav({ current }) {
	let lastGroup = "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Scaffolding docs",
		children: SCAFFOLDING_NAV.map((item) => {
			const header = item.group !== lastGroup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground first:pt-0",
				children: item.group
			}, `g-${item.group}`) : null;
			lastGroup = item.group;
			const active = current === item.to || item.to !== "/scaffolding" && current.startsWith(item.to + "/");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [header, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: item.to,
				className: `block rounded-md px-3 py-1.5 text-sm transition-colors ${active ? "bg-foreground/10 font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`,
				children: item.label
			})] }, item.to);
		})
	});
}
function ScaffoldingShell({ path, eyebrow, title, intro, updated, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen overflow-x-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-border/60 bg-foreground/[0.03]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-semibold text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3" }), " Unlisted · noindex · internal reference"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Nothing under /scaffolding is linked from site navigation."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "ml-auto inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " stevepeeleii.com"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hero-surface border-b border-border/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-5 py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 max-w-3xl text-4xl font-bold sm:text-5xl",
							children: title
						}),
						intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-lg text-muted-foreground",
							children: intro
						}) : null,
						updated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: ["Last updated ", updated]
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-5 py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "mb-8 lg:mb-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:sticky lg:top-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1 overflow-x-auto pb-2 lg:hidden",
								children: SCAFFOLDING_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: item.to,
									className: `whitespace-nowrap rounded-full border border-border/60 px-3 py-1.5 text-xs ${path === item.to ? "bg-foreground/10 font-semibold text-foreground" : "text-muted-foreground"}`,
									children: item.label
								}, item.to))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden lg:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarNav, { current: path })
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 space-y-14",
						children
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-6 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3" }), " Scaffolding — Steve's private technical reference"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-auto",
						children: "Linear P-PLX-8 · PLX-398 · unlisted, noindex, no nav links"
					})]
				})
			})
		]
	});
}
//#endregion
export { SectionHead as a, ScaffoldingShell as i, DocTable as n, StatusPill as o, SCAFFOLDING_NAV as r, scaffoldingHead as s, CodeBlock as t };
