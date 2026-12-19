import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight, V as Check } from "../_libs/lucide-react.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.stageplot-ai-ClQhLhcM.js
var import_jsx_runtime = require_jsx_runtime();
var features = [
	"Smart mic defaults — Beta 52 on kick, SM57 on snare, the choices you'd make anyway",
	"Override anything — type “gtr1 e609” and it respects your judgment",
	"Top-down SVG stage plot with wedges, DIs, and mic positions",
	"Numbered channel sheet with monitor mix assignments",
	"Gig header — band, venue, date, FOH contact — prints on the PDF",
	"Stage notes, editable cells, saved plots, print to PDF"
];
var nextItems = [
	"Drag-and-drop stage canvas editor",
	"Venue profile presets",
	"Share an editable plot with bandmates",
	"Combined stage plot + input list production PDF",
	"Input list templates by ensemble type"
];
function StagePlotPage() {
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
			{ label: "StagePlot AI" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — StagePlot AI",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Input list in. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stage plot out." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Paste a band's input list, get a professional stage plot + channel sheet in seconds. No more PowerPoint rectangles at 1am." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://stageplot.stevepeeleii.com/",
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						children: ["Try StagePlot AI ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
							n: "01",
							children: "Why I built it"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "shead",
							children: "The 1am stage plot problem."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							style: { marginTop: 16 },
							children: "It's 1am. Load-in's at 8. The input list finally arrives — 19 channels and three \"???s\" — and you're in PowerPoint drawing rectangles. The mic choices are 90% automatic anyway. The layout follows conventions everyone knows. The channel sheet is formatting. None of it's hard. It's just tedious. So I automated the tedious part."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ledger c2 rev",
							style: { marginTop: 40 },
							children: features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cell",
								style: {
									display: "flex",
									gap: 10,
									alignItems: "flex-start"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									size: 15,
									color: "#FF4D00",
									style: {
										flexShrink: 0,
										marginTop: 2
									},
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "body dim",
									children: f
								})]
							}, f))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { marginTop: 56 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingLabel, {
									n: "02",
									children: "What's next"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "shead",
									children: "On the build queue"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ledger rev",
									children: nextItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "cell",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "body",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													color: "var(--kin)",
													marginRight: 9
												},
												children: "—"
											}), item]
										})
									}, item))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { marginTop: 44 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "btnrow",
									style: { marginTop: 0 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "https://stageplot.stevepeeleii.com/",
										target: "_blank",
										rel: "noreferrer",
										className: "btn",
										children: ["Open StagePlot AI ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mono",
									style: {
										marginTop: 18,
										color: "var(--muted)"
									},
									children: "Built by SPIIX."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: { marginTop: 16 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/hacking/$appSlug/changelog",
										params: { appSlug: "stageplot-ai" },
										className: "go",
										style: {
											color: "var(--kin)",
											fontFamily: "'JetBrains Mono',monospace",
											fontSize: 10,
											textTransform: "uppercase",
											letterSpacing: ".08em",
											textDecoration: "none"
										},
										children: "Ship history →"
									})
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { StagePlotPage as component };
