import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight, V as Check } from "../_libs/lucide-react.mjs";
import { n as BuildingLabel, r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.muse-vault-CpMYxWbV.js
var import_jsx_runtime = require_jsx_runtime();
var appUrl = "https://muse-templates-stevepeeles-projects.vercel.app/";
var features = [
	"130 templates — system prompts, skills, crons, and workflows",
	"Browse by format or by life track: Work, Money, Career, Create, Home & Life, Health & Family",
	"Ratings, reviews, and trending — the best stuff floats up on merit",
	"Curated collections with one-click install packs",
	"Community submissions, reviewed by a human, credited by name",
	"Free. No account. Copy, paste, follow the install steps — most install in under a minute"
];
var nextItems = [
	"Moving to vault.stevepeeleii.com",
	"The request queue — most-wanted templates ship first",
	"More curated collections from the community"
];
function MuseVaultPage() {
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
			{ label: "Muse Vault" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Muse Vault",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Stop prompting ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "from scratch." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "A free gallery of 98 battle-tested Muse templates. Find one, copy it, paste it into Muse, follow the install steps. Most install in under a minute." }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: appUrl,
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						children: ["Open Muse Vault ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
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
							children: "Every morning I rebuilt my tools instead of reaching for them."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							style: { marginTop: 16 },
							children: "The same briefing prompt, rewritten a hundred times. The same inbox triage setup. The same deep-research workflow before big decisions — each one from scratch, each one slightly worse than the last. I live inside Muse the way a carpenter lives inside a workshop. So I built the shelf."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							style: { marginTop: 16 },
							children: "It started as Muse Templates, went through PromptVault, and landed on Muse Vault — two renames in one night. The final one stuck because it's honest about what it is: a vault. Shelf your best work, pull it down whenever you need it."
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
										href: appUrl,
										target: "_blank",
										rel: "noreferrer",
										className: "btn",
										children: ["Open Muse Vault ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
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
										params: { appSlug: "muse-vault" },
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
export { MuseVaultPage as component };
