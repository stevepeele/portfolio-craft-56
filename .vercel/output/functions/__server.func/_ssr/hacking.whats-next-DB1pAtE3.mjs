import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { F as Circle, G as ArrowUpRight, L as CircleDot, R as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as buildQueue } from "./hacking-BRQbUKMw.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
import { t as LinearDashboard } from "./linear-dashboard-Dn24cweS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.whats-next-DB1pAtE3.js
var import_jsx_runtime = require_jsx_runtime();
var statusMeta = {
	shipped: {
		icon: CircleCheck,
		color: "#34d399",
		label: "Shipped"
	},
	next: {
		icon: CircleDot,
		color: "#fbbf24",
		label: "Up next"
	},
	queued: {
		icon: Circle,
		color: "#808080",
		label: "Queued"
	}
};
function WhatsNextPage() {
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
			{ label: "Up next" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — What's next",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "build queue." })] }),
				lede: "A living list, in order. Shipped things stay on the record; the rest is the plan until the plan changes."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
							n: "01",
							children: "The queue"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rows rev",
							children: buildQueue.map((item, i) => {
								const meta = statusMeta[item.status];
								const Icon = meta.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rk",
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: 7,
												color: meta.color
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												size: 13,
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												style: { color: "var(--muted)" },
												children: [
													String(i + 1).padStart(2, "0"),
													" · ",
													meta.label,
													item.shippedDate ? ` · ${item.shippedDate}` : ""
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.description })] }),
										item.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: item.url,
											target: "_blank",
											rel: "noreferrer",
											"aria-label": `Open ${item.name}`,
											className: "rgo",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
												size: 15,
												"aria-hidden": "true"
											})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rgo" })
									]
								}, item.name);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono",
							style: {
								marginTop: 36,
								textAlign: "center",
								color: "var(--muted)"
							},
							children: "Build tiny, ship fast, quit faster. — the operating principle"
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
							children: "Live board"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Linear board." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							children: "The full tracker behind the queue — every project, every open issue."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "legacy",
							style: { marginTop: 36 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinearDashboard, {})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { WhatsNextPage as component };
