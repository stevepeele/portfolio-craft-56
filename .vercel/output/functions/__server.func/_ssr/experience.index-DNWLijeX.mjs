import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { n as education, t as certifications } from "./resume-DID_2fwW.mjs";
import { n as CaseStudySection } from "./case-study-CxDhtmVu.mjs";
import { t as CompanyKeep } from "./company-keep-D6N1KlYN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experience.index-DNWLijeX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HISTORY = [
	{
		date: "2020 – Present",
		company: "Launch by NTT DATA",
		role: "Head of Marketing Operations & Global Integration Lead",
		points: [
			"Runs global marketing operations on an $8M+ budget, driving 4:1 ROI across digital demand programs.",
			"Owns the marketing technology stack and data integrations across HubSpot, Salesforce, and Segment, keeping lifecycle data clean from first touch to closed-won.",
			"Automated reporting and execution workflows: velocity up 25%, and $350M+ in pipeline generated.",
			"Built ABM programs with sales leadership that lifted lead-to-deal conversion 40% and closed $25M+ in new revenue."
		]
	},
	{
		date: "2020 – 2023",
		company: "Tixxy",
		role: "Founder & Head of Growth",
		points: [
			"Built the full-funnel go-to-market engine from scratch: $1M+ ARR in year one and 300% user growth.",
			"Cut churn 25% through lifecycle engagement, lifting lifetime value $200 per user.",
			"Positioned the company for its acquisition."
		]
	},
	{
		date: "2021 – 2022",
		company: "Amify",
		role: "Fractional VP of Marketing",
		points: ["Led the company-wide brand repositioning and go-to-market strategy: brand recognition up 35%, $6M in incremental revenue.", "Cut acquisition costs 15% and grew retention 10% through data-driven paid marketing."]
	},
	{
		date: "2020",
		company: "Buyside",
		role: "Director of Platform Growth",
		points: ["Drove user onboarding and product growth initiatives: platform adoption up 50%.", "Built Tableau and Google Analytics tracking frameworks that improved marketing efficiency 30%."]
	},
	{
		date: "2020",
		company: "Everything But The House",
		role: "Digital Growth Manager",
		points: ["Scaled SEO, PPC, and email acquisition: new-user growth of 50%.", "Lifted conversion 30% while cutting spend 20%."]
	},
	{
		date: "2019",
		company: "API Nation",
		role: "Head of Growth Marketing",
		points: ["Scaled demand generation in HubSpot across Meta and email: inbound demand up 50%.", "Improved campaign ROI 45% through multi-touch attribution and iterative testing."]
	},
	{
		date: "2017 – 2019",
		company: "Astronomer",
		role: "Director of Growth Experimentation",
		points: ["Ran rapid pricing, segmentation, and funnel experiments.", "Result: 60% more qualified leads and 30% higher funnel conversion."]
	},
	{
		date: "2016 – 2017",
		company: "Inman News",
		role: "Director of Demand Generation",
		points: ["Drove 70% organic traffic growth through full-funnel content and technical SEO.", "Boosted mid-funnel conversions 30%."]
	},
	{
		date: "2009 – 2016",
		company: "Dotloop",
		role: "Marketing Operations Manager",
		points: [
			"Joined at the startup stage and built the marketing infrastructure through hypergrowth and the acquisition by Zillow Group.",
			"User growth of 400%+ across the run.",
			"Cut customer acquisition cost 35% with automated lead scoring and nurture workflows."
		]
	},
	{
		date: "Ongoing",
		company: "Advisory & Venture Launch Consulting",
		role: "Growth Strategy Advisor",
		points: ["Partners with early to mid stage tech ventures on go-to-market strategy, funnel optimization, and product and demand alignment."]
	}
];
function ExperiencePage() {
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Experience" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fourteen years of growth marketing and marketing operations, seat by seat. The short record is on the Work page; this is the full history behind it." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-subnav",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work",
									children: "The work record"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/experience/case-studies",
									children: "Case studies"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quotes",
									children: "Quotes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/work-together",
									children: "Work together"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-work-list core-reveal",
					children: HISTORY.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "core-work-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "core-work-date",
							children: r.date
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-work-main",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: r.company }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "core-work-role",
									children: r.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "core-exp-points",
									children: r.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: p }, p))
								})
							]
						})]
					}, `${r.company}-${r.role}`))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseStudySection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyKeep, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "By the numbers"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "core-proof-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-num",
								children: "$350M+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-label",
								children: "pipeline generated at Launch by NTT DATA"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-num",
								children: "$8M+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-label",
								children: "global budget owned at Launch"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-num",
								children: "400%+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-label",
								children: "user growth across the Dotloop run"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-num",
								children: "$1M+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "core-proof-label",
								children: "ARR in Tixxy's first year"
							})] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "Education"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "core-prose",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							education.degree,
							", ",
							education.school,
							", ",
							education.location,
							"."
						] })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "core-section core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "Certifications"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "core-plain-list",
						children: certifications.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: c }, c))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-work-close core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every seat ran the same play in a different market: clarify the positioning, build the demand, make the operations repeatable, and measure what to do next." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work-together",
						className: "core-textlink",
						children: "Work together →"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { ExperiencePage as component };
