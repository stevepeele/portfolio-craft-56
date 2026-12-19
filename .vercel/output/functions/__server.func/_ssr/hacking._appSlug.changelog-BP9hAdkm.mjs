import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as Route } from "./hacking._appSlug.changelog-CpeLYWPb.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking._appSlug.changelog-BP9hAdkm.js
var import_jsx_runtime = require_jsx_runtime();
var typeMeta = {
	launch: {
		label: "Launch",
		color: "#34d399"
	},
	ship: {
		label: "Shipped",
		color: "#38bdf8"
	},
	update: {
		label: "Update",
		color: "#fbbf24"
	},
	fix: {
		label: "Fix",
		color: "#fb7185"
	}
};
function ChangelogPage() {
	const { app, entries } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingShell, {
		crumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Building",
				to: "/hacking"
			},
			{
				label: app.label,
				to: `/hacking/${app.slug}`
			},
			{ label: "Changelog" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
			file: `05 / Building — ${app.label} / Changelog`,
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				app.label,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "changelog." })
			] }),
			lede: "Everything shipped, in order. No roadmap theater — just the record."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "blk first",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
					n: "01",
					children: "Ship history"
				}), entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ecard rev",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No changelog entries yet — check back after the next ship." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "btnrow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/hacking/$appSlug",
							params: { appSlug: app.slug },
							className: "btn o",
							children: [
								"Back to ",
								app.label,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })
							]
						})
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tl rev",
					children: entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "when",
							children: [
								entry.date,
								"  ·  ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { color: typeMeta[entry.type].color },
									children: typeMeta[entry.type].label
								}),
								entry.issueId ? `  ·  ${entry.issueId}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: entry.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: entry.detail })
					] }, `${entry.date}-${entry.title}`))
				})]
			})
		})] })
	});
}
//#endregion
export { ChangelogPage as component };
