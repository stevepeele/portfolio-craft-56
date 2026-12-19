import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
import { n as SpiixSectionLabel } from "./spiix-blueprint-Ct9YkE8f.mjs";
import { i as OsDeepDive, n as FrameworkTable, r as OperatorPrinciples, t as BlueprintDeepDive } from "./spiix-frameworks-Doko4sgG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.os-CRpOZbht.js
var import_jsx_runtime = require_jsx_runtime();
var operatingCases = [{
	title: "The lead target was hiding the routing failure.",
	context: "Illustrative B2B SaaS scenario. Two equivalent 30-day cohorts of 400 inbound leads, with equal channel mix and enough time to reach sales acceptance. These are invented teaching numbers—not an anonymized client result.",
	reading: "Lead volume held steady. Most rejection reasons were missing. A routing audit found duplicate records and no accountable owner for high-fit handoffs. More acquisition would have enlarged the leak.",
	intervention: "Signal: reconcile rejection reasons. Strategy: prioritize handoff quality over volume. Systems: assign one owner, deduplicate records, and route high-fit inquiries into a visible queue. Scale: hold spend until acceptance and response-time guardrails stabilize.",
	rows: [
		[
			"Inbound leads",
			"400",
			"400"
		],
		[
			"Sales-accepted opportunities",
			"60",
			"90"
		],
		[
			"Acceptance rate",
			"15%",
			"22.5%"
		],
		[
			"Median first response",
			"18 hours",
			"4 hours"
		],
		[
			"Acquisition spend",
			"$12,000",
			"$12,000"
		],
		[
			"Cost per accepted opportunity",
			"$200",
			"$133.33"
		]
	],
	outcome: "The scenario produces 30 additional accepted opportunities and a 33.3% lower acquisition cost per accepted opportunity. It does not establish won revenue. Review stage progression, win rate, and sales capacity before increasing spend.",
	limitation: "A before/after comparison cannot isolate causality. Keep a holdout queue where practical; log concurrent sales staffing and pricing changes."
}, {
	title: "A conversion win that was commercially worse.",
	context: "Illustrative acquisition experiment. Equal spend and 2,000 visitors per variant. Buyers are assigned consistently and evaluated over the same sales-maturity window. This is a worked scenario, not engagement evidence.",
	reading: "Variant B made it easier to submit, increasing leads by 50%. But sales accepted fewer of them. The landing-page dashboard declared a win while the commercial chain lost value.",
	intervention: "Read acceptance by cohort rather than aggregate lead rate. Preserve the original variant. Rewrite the buyer/problem statement and restore one qualification question. Keep the primary measure at accepted opportunities per visitor, with response time and cost as guardrails.",
	rows: [
		[
			"Visitors",
			"2,000",
			"2,000"
		],
		[
			"Leads",
			"100",
			"150"
		],
		[
			"Visitor-to-lead rate",
			"5%",
			"7.5%"
		],
		[
			"Accepted opportunities",
			"30",
			"24"
		],
		[
			"Lead acceptance",
			"30%",
			"16%"
		],
		[
			"Spend",
			"$6,000",
			"$6,000"
		],
		[
			"Cost per accepted opportunity",
			"$200",
			"$250"
		]
	],
	outcome: "Variant B creates 50 more leads but six fewer accepted opportunities. Cost per accepted opportunity rises 25%. Stop expansion, inspect rejection reasons, and test message fit—not a still-shorter form.",
	limitation: "Small counts are directional, not proof of a durable effect. Set an adequate test horizon and uncertainty threshold before launch. Do not backfill a success criterion after seeing the result."
}];
function Flow({ caption, steps }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "sx-operator-flow",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: caption }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", i + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step })] }, step)) })]
	});
}
function OperatingCases({ index }) {
	const item = operatingCases[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "sx-document-depth",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "spiix-kicker",
				children: "WORKED SCENARIO / NOT A CLIENT RESULT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "sx-heading",
				children: item.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.context }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sx-worked-example",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What the signal said." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.reading }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What changed in the system." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.intervention })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
				caption: index === 0 ? "FIG.05 / BEFORE → AFTER · ILLUSTRATIVE COHORTS" : "FIG.05 / CONTROL A → VARIANT B · ILLUSTRATIVE COHORTS",
				headings: [
					"Reading",
					index === 0 ? "Before" : "Control A",
					index === 0 ? "After" : "Variant B"
				],
				rows: item.rows
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "sx-document-subhead",
				children: "Read the outcome. Keep the boundary."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.outcome }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.limitation })
		]
	});
}
function OperatingDepth({ kind }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sx-document-depth",
		children: kind === "os" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "sx-heading",
				children: "Dependencies are operating contracts."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The architecture fails when its outputs are optional. Each layer owes the next layer a usable artifact, a named owner, and a readiness decision. A strategy deck is not a system. A live automation is not evidence that the strategy was right." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
				caption: "FIG.03 / DEPENDENCY CONTRACTS · THE OUTPUT BECOMES THE NEXT INPUT",
				steps: [
					"Signal / cohort + constraint",
					"Strategy / choice + stop rule",
					"Systems / owner + workflow",
					"Scale / economics + capacity"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
				caption: "RETURN PATH / REPAIR THE LOWEST BROKEN DEPENDENCY",
				headings: [
					"Observed break",
					"Return to",
					"Repair before proceeding"
				],
				rows: [
					[
						"Reports disagree about qualified pipeline",
						"Signal",
						"Reconcile stage definitions, sources, and cohort maturity."
					],
					[
						"Teams launch conflicting experiments",
						"Strategy",
						"Rank the constraint and publish the decision not to pursue the alternatives."
					],
					[
						"Correct message, missed handoffs",
						"Systems",
						"Fix ownership, routing, and response-time alerts before buying more demand."
					],
					[
						"More pipeline, slower progression",
						"Scale",
						"Read sales capacity and cohort economics; reduce volume if service quality breaks."
					]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "sx-document-subhead",
				children: "A cadence is a decision schedule."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Daily checks protect the workflow. Weekly reviews remove execution blockers. Monthly reviews judge matured cohorts. Quarterly reviews revisit segment economics and the constraint itself. Do not ask a weekly meeting to prove a six-month sales-cycle hypothesis." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
				caption: "DECISION RIGHTS / WHO CAN CHANGE WHAT",
				headings: [
					"Window",
					"Accountable owner",
					"Required artifact",
					"Decision"
				],
				rows: [
					[
						"Daily exceptions",
						"Workflow owner",
						"Failed handoffs + age of queue",
						"Repair or escalate."
					],
					[
						"Weekly delivery",
						"Growth operator",
						"Experiment register + blockers",
						"Keep, resequence, or unblock work."
					],
					[
						"Monthly commercial",
						"Revenue owner with sales + marketing",
						"Mature cohort + cost + capacity",
						"Expand, revise, or stop allocation."
					],
					[
						"Quarterly system",
						"Executive sponsor",
						"Constraint map + unit economics",
						"Change priorities and resource boundaries."
					]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every review ends with an owner, an action, a date, and a reading that could overturn the decision. If nothing can change the decision, the meeting is reporting—not operating." })
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "sx-heading",
				children: "A signal needs a denominator and a clock."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "“Pipeline is up” leaves four questions unanswered: compared with what, from which buyers, over which window, and at what cost? Read counts and rates together. Segment the cohort before interpreting the average. Preserve unknowns instead of hiding them in a total." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
				caption: "FIG.03 / EVIDENCE CHAIN · NO SINGLE STAGE PROVES THE WHOLE",
				steps: [
					"Source / buyer + intent",
					"Lead / response + fit",
					"Opportunity / acceptance + value",
					"Won / margin + payback",
					"Retention / realized value"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
				caption: "FAILURE MAP / WHEN THE READING MISLEADS",
				headings: [
					"Pattern",
					"False conclusion",
					"Better reading"
				],
				rows: [
					[
						"Lead rate rises, acceptance falls",
						"The page converts better.",
						"Accepted opportunities per visitor and per dollar, by segment."
					],
					[
						"Recent cohort has fewer wins",
						"The new campaign failed.",
						"Compare equivalent ages and track stage progression while wins mature."
					],
					[
						"Pipeline value jumps after a definition change",
						"Demand improved.",
						"Restate the baseline under the same definition."
					],
					[
						"Low response coverage",
						"The buyer is unqualified.",
						"Audit routing and contact attempts before labeling intent."
					],
					[
						"Revenue rises, margin falls",
						"Scale worked.",
						"Contribution margin, payback, retention, and delivery capacity."
					]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "sx-document-subhead",
				children: "Choose the action before you decorate the chart."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Leading indicators are useful for diagnosis. Lagging indicators establish realized value. Neither works alone: an early signal without a downstream check invites local optimization; waiting for revenue alone makes the operating loop too slow." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
				caption: "DECISION CADENCE / MATCH THE CLAIM TO THE MATURITY",
				headings: [
					"Readout",
					"Evidence",
					"Permitted action"
				],
				rows: [
					[
						"Daily instrument check",
						"Coverage, routing, data freshness",
						"Repair collection. No performance verdict."
					],
					[
						"Weekly diagnostic",
						"Message response, rejection reasons, response time",
						"Revise a hypothesis or remove workflow friction."
					],
					[
						"Mature cohort review",
						"Acceptance, progression, cost, comparable segments",
						"Allocate within pre-agreed limits."
					],
					[
						"Economic review",
						"Won margin, payback, retention",
						"Earn or withdraw the right to scale."
					]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use a written decision brief: observation, alternative explanations, intervention, primary reading, guardrails, owner, review date, and stop rule. A failed experiment with a clear readout is useful. An apparently successful experiment with no decision boundary is expensive noise." })
		] })
	});
}
function OsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
			code: "SYSTEM FILE 00 / STRATEGIC OPERATING SYSTEM",
			title: "Build in the right order.",
			copy: "Get the Signal is the framework. The OS puts it to work: defined measures, bounded choices, named owners, reliable workflows, and a review cadence. Signal is what you measure; the OS is how the work runs."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "01",
						children: "ARCHITECTURE / FOUR DEPENDENT LAYERS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "sx-heading",
						children: "Nothing scales above a broken foundation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sx-section-narrative",
						children: "The OS is a sequence of dependencies, not a collection of tactics. Read the commercial constraint first. Choose the intervention second. Install the workflow third. Increase volume only when the result and its economics hold."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OsDeepDive, {})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "02",
						children: "EXECUTION / THE FOUR-PHASE BLUEPRINT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "sx-heading",
						children: [
							"The layers are the architecture.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"The phases are the work."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sx-section-narrative",
						children: "Audit, Strategy, Build, and Scale move through the same dependencies. Each phase leaves an artifact and an explicit exit condition. A meeting is not an exit condition. A working, readable result is."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueprintDeepDive, {})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
					number: "03",
					children: "DEPENDENCIES / DECISION RIGHTS"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatingDepth, { kind: "os" })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
					number: "04",
					children: "WORKED SCENARIO / READ THE CHANGE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatingCases, { index: 0 })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "05",
						children: "OPERATING CADENCE / KEEP THE LOOP CLOSED"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "sx-heading",
						children: "Every result becomes new signal."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
						caption: "DECISION CADENCE / ADAPT THE WINDOW TO THE SALES MOTION",
						headings: [
							"Review",
							"Readings",
							"Decision"
						],
						rows: [
							[
								"Weekly execution",
								"Launches, routing failures, response time, data gaps",
								"Unblock the workflow. Do not mistake an early reading for a mature result."
							],
							[
								"Monthly commercial",
								"Cohorts, accepted pipeline, stage progression, cost, capacity",
								"Expand, revise, or stop the intervention."
							],
							[
								"Quarterly system",
								"Segment economics, retention, dependencies, changing constraints",
								"Re-audit the system and reset priorities."
							]
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sx-section-narrative",
						children: "One owner records the evidence, decision, and next action. Sales and marketing use the same stage definitions. Reviews produce choices—not another dashboard. If a result stops repeating, return to the layer where the assumption broke."
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "06",
						children: "OPERATOR PRINCIPLES"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "sx-heading",
						children: "Rules that survive the tooling."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatorPrinciples, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/spiix/signal",
									children: "GET THE SIGNAL"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								className: "spiix-button spiix-button-outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/spiix/signal",
									children: "READ THE SIGNAL FRAMEWORK"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								className: "spiix-button spiix-button-outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/growth-ladders",
									children: "READ GROWTH LADDERS"
								})
							})
						]
					})
				]
			})
		})
	] });
}
//#endregion
export { OsPage as component };
