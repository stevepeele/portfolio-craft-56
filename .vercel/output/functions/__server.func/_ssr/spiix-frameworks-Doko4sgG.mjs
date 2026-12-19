import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-frameworks-Doko4sgG.js
var import_jsx_runtime = require_jsx_runtime();
var osLayers = [
	{
		number: "01",
		name: "Signal",
		question: "What is actually happening?",
		output: "A trusted baseline and a named constraint",
		body: "Read the buyer journey before changing it. Reconcile CRM stages, acquisition sources, sales acceptance, retention, and unit economics. Segment the evidence: an average can hide the only customers worth acquiring.",
		skip: "You optimize a reporting artifact. More leads arrive, but sales rejects them and acquisition cost rises.",
		test: "Marketing and sales can reproduce the same cohort numbers and agree on the bottleneck.",
		owner: "Revenue leadership + operations"
	},
	{
		number: "02",
		name: "Strategy",
		question: "Which constraint deserves the next dollar?",
		output: "A choice, a hypothesis, and a stop rule",
		body: "Choose the buyer, problem, commercial outcome, and constraint. Rank interventions by downstream value, confidence, effort, and time to learn. Commit to a narrow test before committing to a large build.",
		skip: "The team ships disconnected work. Every channel gets attention; no commercial constraint gets resolved.",
		test: "One intervention has an owner, a primary metric, a guardrail, and a dated decision.",
		owner: "Growth leader + commercial owner"
	},
	{
		number: "03",
		name: "Systems",
		question: "Can the decision run without heroics?",
		output: "A measurable, repeatable workflow",
		body: "Install the workflow behind the choice: CRM definitions, routing, campaign logic, measurement, and handoff agreements. Build the smallest reliable system that closes the gap. Automation follows a working process, not the other way around.",
		skip: "A good idea stays dependent on a person. Leads stall at handoffs, data drifts, and every launch becomes a rescue.",
		test: "A second person can run the workflow, trace a record, and diagnose a failure.",
		owner: "Marketing operations + functional owners"
	},
	{
		number: "04",
		name: "Scale",
		question: "Does the result survive more volume?",
		output: "An allocation decision and the next baseline",
		body: "Expand only after the signal improves and the guardrails hold. Watch customer quality, cost, sales capacity, and retention alongside conversion. Revisit the constraint as volume changes; yesterday’s bottleneck may be solved.",
		skip: "You amplify the leak. Higher spend produces more activity while payback, quality, or delivery deteriorates.",
		test: "The result repeats across cohorts without breaking economics or operating capacity.",
		owner: "Executive sponsor + revenue team"
	}
];
var blueprintDepth = [
	{
		name: "Audit",
		time: "5 business days",
		input: "CRM, channel data, buyer journey, operating context",
		work: "Trace the funnel backward from revenue. Reconcile definitions, inspect handoffs, separate segment behavior, and rank the active constraints.",
		artifact: "Baseline, constraint map, prioritized diagnostic",
		exit: "The team agrees on what is broken and which evidence supports it."
	},
	{
		name: "Strategy",
		time: "2–3 weeks",
		input: "The diagnostic and commercial priorities",
		work: "Select the leverage point. Define the target buyer, message, intervention, experiment, dependencies, and decision criteria.",
		artifact: "Decision brief, test plan, sequencing, ownership",
		exit: "One test can be executed and judged without reinterpreting the strategy."
	},
	{
		name: "Build",
		time: "4–8 weeks",
		input: "Approved decisions and a bounded test",
		work: "Implement the workflows, routing, campaigns, instrumentation, and operating agreements. Validate real records through the complete path.",
		artifact: "Working system, measurement, runbook, handoff",
		exit: "The workflow operates end to end and its output can be read back."
	},
	{
		name: "Scale",
		time: "Ongoing monthly",
		input: "Observed results and operating capacity",
		work: "Review cohorts, allocate resources, remove the next constraint, and retire work that fails its stop rule. Feed the learning into the next audit.",
		artifact: "Allocation decisions, experiment ledger, next baseline",
		exit: "Economics and execution remain sound as volume increases."
	}
];
var principles = [
	["Growth is a system, not a campaign.", "A campaign can win attention. The system must convert that attention into accepted demand, revenue, and retained value."],
	["Context comes before prescription.", "Stage, margin, sales motion, capacity, and customer behavior change the right answer. Borrow the reasoning, not someone else’s tactic."],
	["Ownership is infrastructure.", "Every stage needs a definition, a responsible person, and a handoff agreement. A tool cannot resolve disputed accountability."],
	["Automation follows a working process.", "Make the workflow correct, then make it faster. Automating a leak makes it more expensive."],
	["A metric earns its place by changing a decision.", "Keep the readings that guide allocation. Label incomplete evidence and remove dashboard theater."],
	["Scale is earned.", "A local conversion win is not permission to increase spend. Quality, payback, retention, and capacity must hold."]
];
function FrameworkTable({ headings, rows, caption }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sx-framework-table",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: caption }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: headings.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				scope: "col",
				children: h
			}, h)) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: row.map((cell, i) => i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				scope: "row",
				children: cell
			}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: cell }, i)) }, index)) })
		] })
	});
}
function LayerArchitecture() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "sx-architecture sx-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "FIG.01 / LAYER DEPENDENCIES · READ FROM THE FOUNDATION UP" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sx-architecture-stack",
				children: [...osLayers].reverse().map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["L", layer.number] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: layer.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: layer.output })
				] }, layer.number))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sx-architecture-feedback",
				children: "↻ RESULTS → NEW SIGNAL → NEXT DECISION"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sx-footnote",
				children: "Evidence supports the choice. The choice defines the workflow. The workflow earns the right to scale."
			})
		]
	});
}
function OsDeepDive() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sx-os-stack",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerArchitecture, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: osLayers.map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "sx-os-layer",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "spiix-kicker",
					children: [
						"L",
						layer.number,
						" / ",
						layer.owner
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: layer.name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sx-question",
					children: layer.question
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: layer.body }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "sx-layer-check",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "OUTPUT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: layer.output })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "EXIT TEST" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: layer.test })] })]
				})
			]
		}, layer.name)) })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
		caption: "FAILURE MAP / WHAT BREAKS WHEN A LAYER IS SKIPPED",
		headings: [
			"Layer skipped",
			"Failure mode",
			"Readiness test"
		],
		rows: osLayers.map((l) => [
			l.name,
			l.skip,
			l.test
		])
	})] });
}
function BlueprintDeepDive() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sx-blueprint-deep",
		children: blueprintDepth.map((phase, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: phase.name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: phase.time })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: phase.work }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "INPUT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: phase.input })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "ARTIFACT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: phase.artifact })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "EXIT CONDITION" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: phase.exit })] })
			] })
		] }, phase.name))
	});
}
function OperatorPrinciples() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sx-principles",
		children: principles.map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })] })] }, title))
	});
}
//#endregion
export { OsDeepDive as i, FrameworkTable as n, OperatorPrinciples as r, BlueprintDeepDive as t };
