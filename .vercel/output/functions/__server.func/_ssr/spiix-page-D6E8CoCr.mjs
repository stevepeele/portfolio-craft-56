import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { K as ArrowRight, V as Check } from "../_libs/lucide-react.mjs";
import { n as spiixEngagements, t as getSpiixEngagement } from "./spiix-Ur6x7zlM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-page-D6E8CoCr.js
var import_jsx_runtime = require_jsx_runtime();
function SpiixPageHead({ code, title, copy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-page-head",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spiix-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "spiix-kicker sx-rise-1",
					children: code.startsWith("/") ? code : `/ ${code}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "sx-mark-reveal",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sx-rise-2",
					children: copy
				})
			]
		})
	});
}
function SpiixEngagementPage({ slug }) {
	const engagement = getSpiixEngagement(slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-engage-hero",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/spiix/compare",
						className: "spiix-back",
						children: "← Compare engagements"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "spiix-kicker",
						children: [
							"/ ",
							engagement.code,
							" · ",
							engagement.label
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "sx-mark-reveal",
						children: engagement.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-lede sx-rise-2",
						children: engagement.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3 sx-rise-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/spiix/signal",
							className: "spiix-button",
							children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/spiix/os",
							className: "spiix-button spiix-button-outline",
							children: "READ THE OS"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-stat-strip",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "spiix-wrap",
				children: engagement.kpis.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })] }, item.label))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-section-intro",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "01 / WHAT YOU GET"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The work leaves a system behind." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: engagement.best })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-number-list",
					children: engagement.gets.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.body })] })] }, item.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section spiix-section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-section-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "02 / HOW IT RUNS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: engagement.shape })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-grid-3",
					children: engagement.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "spiix-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "spiix-card-code",
								children: ["0", index + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: step.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: step.body })
						]
					}, step.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-section-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "03 / ACCESS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Choose the operating depth." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-grid-3",
					children: engagement.tiers.map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `spiix-card spiix-tier ${tier.featured ? "is-featured" : ""}`,
						children: [
							tier.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "spiix-tag",
								children: "Core engagement"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: tier.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: tier.price }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: tier.best }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: tier.features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), feature] }, feature)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix/signal",
								className: "spiix-text-link",
								children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					}, tier.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section spiix-section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "/ KEEP LOOKING"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Other ways into the system." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spiix-grid-3 mt-10",
						children: spiixEngagements.filter((item) => item.slug !== slug).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "spiix-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "spiix-card-code",
									children: item.code
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.label }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.summary }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: `/spiix/engage/${item.slug}`,
									className: "spiix-text-link",
									children: ["Access key ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							]
						}, item.slug))
					})
				]
			})
		})
	] });
}
//#endregion
export { SpiixPageHead as n, SpiixEngagementPage as t };
