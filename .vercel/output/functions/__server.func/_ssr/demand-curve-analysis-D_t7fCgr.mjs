import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { A as Eye, D as FlaskConical, E as Gauge, H as ChartColumn, J as ArrowDown, K as ArrowRight, L as CircleDot, V as Check, a as Target, d as Route, u as Scale, w as Lightbulb } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demand-curve-analysis-D_t7fCgr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var framework = [
	{
		label: "Observe",
		icon: Eye
	},
	{
		label: "Identify friction",
		icon: CircleDot
	},
	{
		label: "Prioritize leverage",
		icon: Target
	},
	{
		label: "Form a hypothesis",
		icon: Lightbulb
	},
	{
		label: "Test",
		icon: FlaskConical
	},
	{
		label: "Measure impact",
		icon: ChartColumn
	}
];
var proof = [
	{
		company: "WorkOS",
		result: "9x",
		detail: "qualified leads from Google"
	},
	{
		company: "Snitcher",
		result: "~4x",
		detail: "paid revenue in 12 months"
	},
	{
		company: "FirmPilot",
		result: "8x+",
		detail: "ROAS"
	}
];
var sections = [
	{
		id: "read",
		label: "My read"
	},
	{
		id: "immediate",
		label: "Immediate"
	},
	{
		id: "longer-term",
		label: "Longer term"
	},
	{
		id: "theses",
		label: "Strategic theses"
	},
	{
		id: "priorities",
		label: "Prioritization"
	}
];
var segmentRows = [
	[
		"B2B / SaaS",
		"Paid acquisition",
		"Qualified pipeline",
		"Sales acceptance"
	],
	[
		"PLG",
		"Paid acquisition",
		"Signup + activation",
		"Retained user"
	],
	[
		"Ecommerce",
		"Paid acquisition",
		"Product experience",
		"Purchase + LTV"
	],
	[
		"Enterprise",
		"Demand generation",
		"Qualification",
		"Pipeline + revenue"
	]
];
function useActiveSection() {
	const [activeSection, setActiveSection] = (0, import_react.useState)(sections[0].id);
	(0, import_react.useEffect)(() => {
		const elements = sections.map((section) => document.getElementById(section.id)).filter((element) => element !== null);
		if (!("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible?.target.id) setActiveSection(visible.target.id);
		}, {
			rootMargin: "-18% 0px -62%",
			threshold: [
				0,
				.2,
				.5
			]
		});
		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, []);
	return activeSection;
}
function ReadingProgress() {
	const [progress, setProgress] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const update = () => {
			const available = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(available > 0 ? Math.min(100, window.scrollY / available * 100) : 0);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 top-0 z-[60] h-0.5 bg-border/40",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full bg-primary transition-[width] duration-150 motion-reduce:transition-none",
			style: { width: `${progress}%` }
		})
	});
}
function AnalysisHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "font-display text-sm font-bold",
					children: ["Steve Peele ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "II"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:block",
					children: "Independent analysis"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						children: "Let's Talk"
					})
				})
			]
		})
	});
}
function SectionLabel({ number, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-sm font-bold text-primary",
			children: number
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "eyebrow",
			children
		})]
	});
}
function DetailBlock({ title, children, accent = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `min-w-0 ${accent ? "border-l-2 border-primary pl-5" : "border-l border-border pl-5"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 text-[0.98rem] leading-7 text-foreground/85",
			children
		})]
	});
}
function Measures({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid gap-x-6 gap-y-2 sm:grid-cols-2",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
				className: "size-4 shrink-0 text-primary",
				"aria-hidden": "true"
			}), item]
		}, item))
	});
}
function Opportunity({ number, title, observation, hypothesis, experiment, measures, closing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "min-w-0 border-t border-border py-14 first:border-t-0 first:pt-0 sm:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
				number,
				children: "Opportunity"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 max-w-4xl text-3xl font-bold sm:text-4xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailBlock, {
						title: "Observation",
						children: observation
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailBlock, {
						title: "Hypothesis",
						accent: true,
						children: hypothesis
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailBlock, {
						title: "Experiment",
						children: experiment
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailBlock, {
						title: "Primary measures",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Measures, { items: measures })
					})
				]
			}),
			closing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-10 border-y border-border py-6 font-display text-xl font-semibold leading-relaxed sm:text-2xl",
				children: closing
			}) : null
		]
	});
}
function DemandCurveAnalysis() {
	const activeSection = useActiveSection();
	const loopRef = (0, import_react.useRef)(null);
	const [loopActive, setLoopActive] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const element = loopRef.current;
		if (!element || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			setLoopActive(true);
			observer.disconnect();
		}, { threshold: .25 });
		observer.observe(element);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen overflow-x-clip bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingProgress, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalysisHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "hero-surface border-b border-border/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:py-32",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid items-end gap-12 lg:grid-cols-[1fr_20rem]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "Growth & conversion analysis · September 2026"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-6 max-w-5xl text-5xl leading-[1.02] font-bold sm:text-6xl lg:text-7xl",
									children: ["Demand Curve", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 block text-gradient",
										children: "The page isn't the product."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-7 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl",
									children: "An operator's assessment of the system between a paid click and economically valuable growth — where the offer is strong, where friction remains, and where the moat could get interesting."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#read",
									className: "btn-primary mt-10",
									children: ["Read the analysis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-4" })]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "divide-y divide-border border-y border-border text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-5 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Author"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-semibold",
											children: "Steve Peele II"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-5 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Lens"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right font-semibold",
											children: "Growth systems"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-5 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Focus"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right font-semibold",
											children: "Click → revenue"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-5 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Read time"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-semibold",
											children: "12 minutes"
										})]
									})
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "sticky top-16 z-40 overflow-x-auto border-b border-border/60 bg-background/90 px-5 backdrop-blur-xl lg:hidden",
					"aria-label": "Analysis sections",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mx-auto flex w-max min-w-full gap-6 py-4 text-xs font-semibold whitespace-nowrap",
						children: sections.map((section, index) => {
							const active = activeSection === section.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `#${section.id}`,
								"aria-current": active ? "location" : void 0,
								className: active ? "text-primary" : "text-muted-foreground transition-colors hover:text-foreground",
								children: [
									"0",
									index + 1,
									" ",
									section.label
								]
							}) }, section.id);
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-7xl px-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: "hidden lg:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "sticky top-24 py-16",
								"aria-label": "Analysis sections",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase",
									children: "In this analysis"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-6 space-y-4 border-l border-border pl-4",
									children: sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `#${section.id}`,
										"aria-current": activeSection === section.id ? "location" : void 0,
										className: `flex gap-3 text-sm transition-colors hover:text-foreground ${activeSection === section.id ? "text-foreground" : "text-muted-foreground"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-display text-xs text-primary",
											children: ["0", index + 1]
										}), section.label]
									}) }, section.id))
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									id: "read",
									className: "scroll-mt-24 py-20 sm:py-28",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
											number: "00",
											children: "My read"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-3xl font-bold sm:text-4xl",
												children: "A strong offer with an opportunity to demonstrate more of the rigor it sells."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-7 space-y-5 text-lg leading-8 text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Demand Curve understands something many landing-page shops miss: the page is not the product. The conversion system is the product." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Its paid-acquisition positioning and audit → redesign → test model are directionally sound. The bigger question is whether the page itself demonstrates the level of growth rigor the company is selling." })]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
												className: "panel flex items-center p-7 font-display text-2xl font-semibold leading-relaxed sm:p-9",
												children: "“The opportunity isn't a prettier page. It's a tighter loop between acquisition, qualification, revenue and learning.”"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-16 border-y border-border py-8",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "eyebrow",
												children: "The operating loop"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
												ref: loopRef,
												className: "mt-7 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 xl:grid-cols-6",
												children: framework.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													tabIndex: 0,
													"data-active": loopActive,
													className: "analysis-loop-node relative bg-background p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
													style: { "--loop-delay": `${index * 70}ms` },
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
															className: "size-5 text-primary",
															"aria-hidden": "true"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "mt-5 block text-xs text-muted-foreground",
															children: ["0", index + 1]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 block text-sm font-semibold",
															children: item.label
														})
													]
												}, item.label))
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									id: "immediate",
									className: "scroll-mt-24 border-t border-border py-20 sm:py-28",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Immediate opportunities"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 max-w-3xl text-4xl font-bold sm:text-5xl",
											children: "Improve the first decision window."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-16",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opportunity, {
												number: "01",
												title: "Make the value proposition qualify the buyer faster.",
												observation: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "“Great ads get the click. We design the pages that convert.” is clean and understandable. But it establishes a category more than it establishes relevance." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A performance marketer still has to determine whether the offer fits their company, acquisition model and commercial outcome — and why Demand Curve is the better choice." })]
												}),
												hypothesis: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Make the ICP, problem and commercial outcome explicit above the fold. Qualified visitors can self-identify faster; everyone else can self-select out." }),
												experiment: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-display text-xl font-semibold text-foreground",
														children: "Turn more paid clicks into qualified pipeline."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2",
														children: "Landing-page audits, redesigns and experimentation for high-growth SaaS and B2B teams."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-5 flex flex-wrap gap-2",
														children: [
															"Hundreds of pages optimized",
															"Built in weeks",
															"Tested against your control"
														].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-full border border-input px-3 py-1 text-xs",
															children: item
														}, item))
													})
												] }),
												measures: [
													"Hero CTA click-through",
													"Qualified conversion rate",
													"Bounce rate",
													"Visitor → meeting rate",
													"Meeting → opportunity rate"
												],
												closing: "If someone has to scroll to understand who this is for and why it matters, we've already spent some of the conversion budget."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opportunity, {
												number: "02",
												title: "Move proof closer to the moment of skepticism.",
												observation: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The problem isn't a lack of performance evidence. It's proof architecture. Quantified outcomes exist, but evidence is most useful while the buyer is deciding whether to keep going." }),
												hypothesis: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Move the strongest quantified customer outcomes into the first decision window and give each enough context to read like an experiment result, not a logo wall." }),
												experiment: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid gap-3",
													children: [proof.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-baseline justify-between gap-4 border-b border-border pb-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-foreground",
															children: item.company
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-right text-sm text-muted-foreground",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "mr-2 font-display text-xl text-foreground",
																children: item.result
															}), item.detail]
														})]
													}, item.company)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-sm",
														children: "For each: Baseline → Intervention → Outcome."
													})]
												}),
												measures: [
													"Scroll depth to CTA",
													"CTA conversion",
													"Case-study engagement",
													"Meeting conversion",
													"Sales-cycle progression"
												],
												closing: "Don't make me believe you. Show me the experiment."
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									id: "longer-term",
									className: "scroll-mt-24 border-t border-border py-20 sm:py-28",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Longer-term opportunities"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 max-w-3xl text-4xl font-bold sm:text-5xl",
											children: "Turn the page into an acquisition system."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-16",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opportunity, {
												number: "03",
												title: "Stop making one page do the work of five acquisition experiences.",
												observation: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A SaaS founder, B2B demand-gen leader, PLG team, ecommerce marketer and enterprise organization can arrive at the same URL with entirely different jobs to be done." }),
												hypothesis: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Conversion should improve when each visitor experiences continuity across intent, message, proof, experience and CTA instead of making that connection themselves." }),
												experiment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "max-w-full overflow-x-auto overscroll-x-contain",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
														className: "w-full min-w-[34rem] text-left text-sm",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
															className: "border-b border-border text-xs text-muted-foreground uppercase",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																	className: "pb-3 font-semibold",
																	children: "Segment"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																	className: "pb-3 font-semibold",
																	children: "Source"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																	className: "pb-3 font-semibold",
																	children: "Experience"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																	className: "pb-3 font-semibold",
																	children: "Outcome"
																})
															]
														}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: segmentRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
															className: "border-b border-border/60",
															children: row.map((cell, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: `py-3 pr-4 ${index === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`,
																children: cell
															}, cell))
														}, row[0])) })]
													})
												}),
												measures: [
													"Message-match rate",
													"Conversion by source",
													"Qualified conversion rate",
													"Cost per qualified opportunity",
													"Pipeline per visitor"
												],
												closing: "Treat the landing page less like a webpage and more like a routing layer for intent."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opportunity, {
												number: "04",
												title: "Turn Signal from a claim into an acquisition product.",
												observation: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Proprietary data and AI are difficult to evaluate when presented primarily as a capability. The buyer cannot experience the advantage before buying." }),
												hypothesis: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "An interactive Signal benchmark can turn the differentiator from brand claim into proof mechanism and, eventually, a demand-generation engine." }),
												experiment: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-semibold text-foreground",
														children: "Signal Conversion Benchmark"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2",
														children: "A prospect submits a page and receives a visual benchmark across message clarity, intent alignment, proof, CTA architecture, friction, mobile experience, hierarchy and conversion path."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-5 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm text-foreground",
														children: "“Your primary value proposition appears after the visitor has already encountered three competing messages.”"
													})
												] }),
												measures: [
													"Benchmark requests",
													"Benchmark → meeting rate",
													"Meeting → opportunity rate",
													"Sales-cycle velocity",
													"Win rate"
												],
												closing: "Useful specificity creates demand."
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									id: "theses",
									className: "scroll-mt-24 border-t border-border py-20 sm:py-28",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Longer-term strategic theses"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 max-w-3xl text-4xl font-bold sm:text-5xl",
											children: "The moat isn't the page. It's what the system learns."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-14 divide-y divide-border border-y border-border",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
													className: "grid gap-6 py-12 lg:grid-cols-[10rem_1fr]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
														number: "05",
														children: "Thesis"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-3xl font-bold",
															children: "The real product is paid-click-to-revenue conversion."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-5 max-w-3xl leading-7 text-muted-foreground",
															children: "Landing pages are one layer. The more interesting system connects traffic, intent, message match, experience, conversion, qualification, sales and revenue. Demand Curve's work already reaches CRM, measurement, lead scoring, campaign architecture, creative testing and LTV. The page can remain the entry point; the broader operating system is the value."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-7 flex flex-wrap items-center gap-2 text-sm font-semibold",
															children: [
																"Traffic",
																"Intent",
																"Message",
																"Experience",
																"Qualification",
																"Revenue"
															].map((item, index, values) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "rounded-full border border-input px-3 py-1.5",
																	children: item
																}), index < values.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3 text-muted-foreground" }) : null]
															}, item))
														})
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
													className: "grid gap-6 py-12 lg:grid-cols-[10rem_1fr]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
														number: "06",
														children: "Thesis"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-3xl font-bold",
															children: "Make every engagement compound into proprietary intelligence."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-5 max-w-3xl leading-7 text-muted-foreground",
															children: "Structure, anonymize and aggregate what every engagement produces: audience, source, intent, offer, economics, architecture, objections, hypothesis, result, lead quality and revenue outcome. Each new engagement should benefit from the last one."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "panel mt-7 p-6 sm:p-8",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "grid items-center gap-4 text-center text-sm font-semibold sm:grid-cols-[1fr_auto_1fr_auto_1fr]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "More experiments" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mx-auto size-4 text-primary max-sm:rotate-90" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Better benchmarks" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mx-auto size-4 text-primary max-sm:rotate-90" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Better outcomes" })
																]
															})
														})
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
													className: "grid gap-6 py-12 lg:grid-cols-[10rem_1fr]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
														number: "07",
														children: "Thesis"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-3xl font-bold",
															children: "Graduate from conversion rate optimization to conversion economics."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-5 max-w-3xl leading-7 text-muted-foreground",
															children: "A form submission, signup or opportunity is not automatically a win. The useful question is whether the experiment created economically valuable growth."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-6",
															children: [
																"Visitor",
																"Lead",
																"Qualified",
																"Opportunity",
																"Closed won",
																"LTV"
															].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "border-t-2 border-primary pt-3 text-sm font-semibold",
																children: item
															}, item))
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-7 text-sm text-muted-foreground",
															children: "Guardrails: CAC · lead quality · sales acceptance · opportunity conversion · pipeline velocity"
														})
													] })]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									id: "priorities",
									className: "scroll-mt-24 border-t border-border py-20 sm:py-28",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "Prioritization"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 max-w-3xl text-4xl font-bold sm:text-5xl",
											children: "Don't rebuild everything. Sequence the leverage."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3",
											children: [
												{
													phase: "Now",
													description: "Low complexity. Clean testing surface.",
													items: ["Clarify buyer + outcome above the fold", "Move quantified proof into the first decision window"]
												},
												{
													phase: "Next",
													description: "Build the scalable acquisition engine.",
													items: ["Create segmented acquisition experiences", "Productize Signal into a diagnostic"]
												},
												{
													phase: "Then",
													description: "Turn learning into the moat.",
													items: [
														"Expand from pages to conversion systems",
														"Build the proprietary learning loop",
														"Tie experiments to revenue economics"
													]
												}
											].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
												className: "interactive-lift bg-surface p-7 sm:p-8",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-display text-4xl font-bold text-gradient",
														children: ["0", index + 1]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "mt-5 text-2xl font-bold",
														children: item.phase
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-sm text-muted-foreground",
														children: item.description
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "mt-7 space-y-4",
														children: item.items.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: "flex gap-3 text-sm leading-6",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-1 size-4 shrink-0 text-primary" }), line]
														}, line))
													})
												]
											}, item.phase))
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-border bg-surface/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5 py-20 text-center sm:py-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
								className: "mx-auto size-7 text-primary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mt-6",
								children: "The bigger observation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mx-auto mt-5 max-w-4xl text-4xl leading-tight font-bold sm:text-5xl",
								children: "Make the website behave more like the growth system being sold."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-7 max-w-3xl text-lg leading-8 text-muted-foreground",
								children: "Tighten the loop from acquisition to message match, UX, proof, conversion, qualification, revenue and learning — then feed that learning into the next experiment."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mt-10 max-w-3xl border-y border-border py-7 font-display text-xl font-semibold leading-relaxed sm:text-2xl",
								children: "Find the constraint. Form the hypothesis. Run the experiment. Measure the business outcome. Repeat."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "hero-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-4xl px-5 py-20 text-center sm:py-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, {
								className: "mx-auto size-7 text-primary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-6 text-4xl font-bold sm:text-5xl",
								children: "Want this kind of read on your growth system?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-5 max-w-2xl text-lg text-muted-foreground",
								children: "I work across strategy, acquisition, marketing operations and revenue — with the business outcome as the measure."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 flex flex-wrap justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/contact",
										children: ["Let's Talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/work",
										hash: "experience",
										children: ["View experience ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, {})]
									})
								})]
							})
						]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Independent analysis by Steve Peele II." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Not affiliated with or endorsed by Demand Curve." })]
				})
			})
		]
	});
}
//#endregion
export { DemandCurveAnalysis as component };
