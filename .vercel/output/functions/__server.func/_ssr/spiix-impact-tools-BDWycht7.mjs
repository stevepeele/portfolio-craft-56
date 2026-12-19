import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { K as ArrowRight, U as Calculator } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { i as DialogDescription, o as DialogTitle, r as DialogContent, s as DialogTrigger, t as Dialog } from "./dialog-B6MduWju.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-impact-tools-BDWycht7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function velocityScenario(velocity, adoption) {
	const baselineMonthly = 2e6;
	const months = Array.from({ length: 13 }, (_, month) => month);
	const adoptionValues = months.map((month) => adoption * month / 12);
	let running = 0;
	const cumulative = months.map((month) => {
		if (month > 0) running += baselineMonthly * (1 + velocity / 100 * (adoptionValues[month] ?? 0) / 100);
		return running;
	});
	return {
		baselineMonthly,
		baseline: baselineMonthly * 12,
		cumulative,
		adoptionValues,
		total: running,
		uplift: running - baselineMonthly * 12
	};
}
function impactScenario(revenue, lift, rampMonths) {
	const monthly = Array.from({ length: 25 }, (_, month) => revenue * (1 + lift / 100 * Math.min(month / rampMonths, 1)));
	return {
		monthly,
		incremental: monthly.slice(1).reduce((total, amount) => total + amount - revenue, 0),
		final: monthly[24] ?? revenue,
		baseline: revenue * 24
	};
}
var formatMoney = (n) => new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0
}).format(n);
function SpiixSlider({ label, value, onChange, min = 0, max = 100, step = 1, display, unit = "%" }) {
	const id = (0, import_react.useId)();
	const pending = (0, import_react.useRef)(null), frame = (0, import_react.useRef)(0), change = (0, import_react.useRef)(onChange);
	change.current = onChange;
	(0, import_react.useEffect)(() => () => cancelAnimationFrame(frame.current), []);
	const schedule = (n) => {
		pending.current = n;
		if (!frame.current) frame.current = requestAnimationFrame(() => {
			frame.current = 0;
			const next = pending.current;
			if (next !== null) change.current(next);
		});
	};
	const scale = (n) => unit === "%" ? `${n}%` : `${formatMoney(n)}/mo`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sx-slider",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("output", {
				htmlFor: id,
				children: display ?? `${value}%`
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				"aria-label": label,
				"aria-valuetext": display ?? `${value}%`,
				type: "range",
				min,
				max,
				step,
				value,
				style: { "--slider-fill": `${(value - min) / (max - min) * 100}%` },
				onChange: (e) => {
					const n = Number(e.target.value);
					if (Number.isFinite(n)) schedule(Math.min(max, Math.max(min, n)));
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-slider-scale",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scale(min) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scale(max) })]
			})
		]
	});
}
function PipelineChart({ multiplier = 1, projection = false, values: customValues, labels: customLabels, maxValue: customMax, axis = "money" }) {
	const id = (0, import_react.useId)().replace(/:/g, "");
	const chart = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const node = chart.current;
		if (!node) return;
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				node.classList.add("sx-chart-visible");
				observer.disconnect();
			}
		}, { threshold: .15 });
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	const values = customValues ?? [
		0,
		14,
		38,
		71,
		112,
		158,
		205,
		244,
		279,
		307,
		326,
		341,
		348,
		352
	];
	const max = customMax ?? 360;
	const labels = customLabels ?? (projection ? [
		"M1",
		"M6",
		"M12",
		"M18",
		"M24"
	] : [
		"2012",
		"2015",
		"2018",
		"2021",
		"2025"
	]);
	const points = values.map((value, index) => `${60 + index / (values.length - 1) * 660},${260 - value * multiplier / max * 220}`).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		ref: chart,
		className: "sx-pipeline-chart",
		viewBox: "0 0 760 310",
		role: "img",
		"aria-label": projection ? "Modeled scenario over time" : "Cumulative pipeline from 2012 to 2025",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id,
				x1: "0",
				x2: "0",
				y1: "0",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "var(--sx-kinetic)",
					stopOpacity: ".24"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "var(--sx-kinetic)",
					stopOpacity: "0"
				})]
			}) }),
			[
				0,
				1,
				2,
				3,
				4
			].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "60",
				y1: 260 - index * 55,
				x2: "720",
				y2: 260 - index * 55,
				className: "sx-chart-grid"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "52",
				y: 264 - index * 55,
				textAnchor: "end",
				children: axis === "percent" ? `${index * max / 4}%` : max < 1 ? `$${Math.round(index * max / 4 * 1e3)}K` : `$${Number((index * max / 4).toFixed(1))}M`
			})] }, index)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				className: "sx-chart-area",
				points: `60,260 ${points} 720,260`,
				fill: `url(#${id})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				className: "sx-chart-line",
				points,
				pathLength: "1"
			}),
			labels.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: 60 + index / (labels.length - 1) * 660,
				y: "292",
				textAnchor: "middle",
				children: label
			}, label))
		]
	});
}
function VelocityModeler() {
	const [velocity, setVelocity] = (0, import_react.useState)(20), [adoption, setAdoption] = (0, import_react.useState)(80);
	const model = velocityScenario(velocity, adoption);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sx-modeler sx-instrument sx-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-modeler-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "spiix-kicker",
					children: "FIG.03 / VELOCITY MODELER"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sx-live",
					children: "● LIVE / 12 MONTHS"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Measure the adoption effect." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sx-instrument-caption",
				children: "Read the 12-month pipeline total against a $24M baseline; adoption determines how much of the target lift is realized."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-modeler-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSlider, {
						label: "Target pipeline velocity lift",
						value: velocity,
						onChange: setVelocity,
						max: 100
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSlider, {
						label: "Adoption target at month 12",
						value: adoption,
						onChange: setAdoption
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "sx-instrument-assumptions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "BASE PIPELINE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "$2,000,000 / month" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "ADOPTION RAMP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
								"Linear · 0% → ",
								adoption,
								"% · 12 months"
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "MONTHLY MODEL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Base × (1 + lift × adoption)" })] })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sx-model-charts",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-chart-label",
							children: "CUMULATIVE PIPELINE / USD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatMoney(model.total) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineChart, {
							projection: true,
							values: model.cumulative.map((n) => n / 1e6),
							maxValue: 50,
							labels: [
								"M0",
								"M3",
								"M6",
								"M9",
								"M12"
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-chart-label",
							children: "ADOPTION / % OF WORKFLOW"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [adoption, "% at M12"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineChart, {
							projection: true,
							values: model.adoptionValues,
							maxValue: 100,
							axis: "percent",
							labels: [
								"M0",
								"M3",
								"M6",
								"M9",
								"M12"
							]
						})
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-model-totals",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12-MONTH INCREMENTAL PIPELINE / USD" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatMoney(model.uplift) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "REALIZED LIFT AT MONTH 12 / RELATIVE %" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [(velocity * adoption / 100).toFixed(1), "%"] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sx-footnote",
				children: "Scenario, not a forecast. Pipeline is opportunity value, not booked revenue. Base volume and opportunity quality are held constant."
			})
		]
	});
}
function ImpactEngine() {
	const [revenue, setRevenue] = (0, import_react.useState)(1e5), [lift, setLift] = (0, import_react.useState)(20), [horizon, setHorizon] = (0, import_react.useState)(12);
	const model = impactScenario(revenue, lift, horizon);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sx-impact-engine sx-instrument",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sx-instrument-caption",
				children: "Read the monthly revenue curve above a constant baseline; the total sums incremental revenue over months 1–24."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSlider, {
				label: "Baseline monthly revenue / USD",
				value: revenue,
				onChange: setRevenue,
				min: 1e4,
				max: 5e5,
				step: 1e4,
				unit: "USD/month",
				display: `${formatMoney(revenue)} / mo`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-segment-field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CONVERSION LIFT / RELATIVE %" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Conversion lift",
					children: [
						5,
						10,
						20,
						30
					].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						className: "sx-segment",
						"aria-pressed": lift === n,
						onClick: () => setLift(n),
						children: [
							"+",
							n,
							"%"
						]
					}, n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-segment-field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "TIME TO FULL LIFT / MONTHS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Time to full lift",
					children: [
						{
							n: 3,
							label: "3 MO"
						},
						{
							n: 6,
							label: "6 MO"
						},
						{
							n: 12,
							label: "12 MO"
						}
					].map(({ n, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "sx-segment",
						"aria-pressed": horizon === n,
						onClick: () => setHorizon(n),
						children: label
					}, n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sx-chart-label",
				children: "MONTHLY REVENUE / USD · 24-MONTH WINDOW"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineChart, {
				projection: true,
				values: model.monthly.map((n) => n / 1e6),
				maxValue: Math.ceil(model.final / 1e5) * .1,
				labels: [
					"M0",
					"M6",
					"M12",
					"M18",
					"M24"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-model-totals",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "24-MONTH INCREMENTAL REVENUE / USD" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatMoney(model.incremental) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "REVENUE AT MONTH 24 / USD PER MONTH" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [formatMoney(model.final), " / mo"] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "sx-footnote",
				children: [
					"Monthly revenue = baseline × (1 + relative lift × ramp). Linear ramp reaches full lift at month ",
					horizon,
					", then holds. Traffic, customer value, retention, and costs remain constant. Scenario, not a revenue guarantee."
				]
			})
		]
	});
}
function FloatingImpactCalc() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "sx-floating-calc spiix-button spiix-button-outline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, {}), " OS IMPACT CALC"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "spiix sx-impact-dialog",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "spiix-kicker",
				children: "/ OS IMPACT CALCULATOR"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Conversion economics." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Set the baseline, relative lift, and ramp. Read the 24-month effect in USD." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImpactEngine, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "spiix-button spiix-button-outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/spiix/impact",
						children: ["Full engine ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "spiix-button",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/spiix/signal",
						children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				})]
			})
		]
	})] });
}
//#endregion
export { VelocityModeler as i, ImpactEngine as n, PipelineChart as r, FloatingImpactCalc as t };
