import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as profile, r as featuredRecommendations } from "./resume-DID_2fwW.mjs";
import { C as LoaderCircle, K as ArrowRight, s as Sparkles } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as spiixOriginal, t as getSpiixEngagement } from "./spiix-Ur6x7zlM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BxWLtPn2.mjs";
import { i as VelocityModeler, r as PipelineChart } from "./spiix-impact-tools-BDWycht7.mjs";
import { t as challengeSchema } from "./recommendation-schema-BTCxOCA-.mjs";
import { n as SpiixSectionLabel, t as SpiixBlueprint } from "./spiix-blueprint-Ct9YkE8f.mjs";
import { n as useServerFn, t as spiix_hero_default } from "./spiix-hero-B5QUgCSg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.index-TvjKrtt3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var spiix_girders_default = "/assets/spiix-girders-B4gQ9UQf.jpg";
var getSpiixGuidance = createServerFn({ method: "POST" }).inputValidator((input) => challengeSchema.parse(input)).handler(createSsrRpc("9fe1f0de33b098b867bddacc51fe03324687881be2457a1c99e9d80bac9879f9"));
function SpiixGuidance() {
	const recommend = useServerFn(getSpiixGuidance);
	const [challenge, setChallenge] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	async function submit(event) {
		event.preventDefault();
		if (busy) return;
		const input = challengeSchema.safeParse({ challenge });
		if (!input.success) {
			setError(input.error.issues[0]?.message ?? "Describe your challenge.");
			return;
		}
		setError(null);
		setResult(null);
		setBusy(true);
		try {
			const response = await recommend({ data: input.data });
			setError(response.error);
			setResult(response.recommendation);
		} catch {
			setError("The connection was interrupted. You can contact Steve directly below.");
		} finally {
			setBusy(false);
		}
	}
	const engagement = result ? getSpiixEngagement(result.pathway) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-section spiix-guidance",
		"aria-labelledby": "guidance-heading",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spiix-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-section-intro",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "spiix-kicker",
					children: "/ FIND YOUR ACCESS POINT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "guidance-heading",
					children: "What's getting in the way?"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Describe the growth problem, the decision, or the pressure on your team. Start there, not with an engagement name." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-guidance-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "spiix-guidance-form",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spiix-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "growth-challenge",
								children: "Your growth challenge"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "growth-challenge",
								rows: 6,
								maxLength: 4e3,
								minLength: 30,
								required: true,
								value: challenge,
								disabled: busy,
								onChange: (e) => {
									setChallenge(e.target.value);
									setError(null);
									setResult(null);
								},
								placeholder: "We're getting leads, but sales isn't accepting them. Our tools don't agree on the numbers, and I need to know what to fix first.",
								"aria-describedby": "guidance-privacy"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "guidance-privacy",
							className: "spiix-guidance-note",
							children: "AI-generated starting point, not a formal assessment. Your description is sent to the AI provider; don't include confidential information."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							className: "spiix-button",
							disabled: busy,
							children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), busy ? "Reading the context…" : "Find my pathway"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-guidance-result",
					"aria-live": "polite",
					"aria-busy": busy,
					children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker",
								children: "/ GUIDANCE UNAVAILABLE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-lede",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix/compare",
								className: "spiix-text-link",
								children: ["Compare engagements ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					}) : result && engagement ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "spiix-kicker",
							children: ["/ RECOMMENDED · ", engagement.code]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: engagement.label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-guidance-headline",
							children: result.headline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: result.rationale }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: result.nextSteps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), step] }, index)) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-guidance-question",
							children: result.question
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "spiix-button",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/spiix/engage/${engagement.slug}`,
								children: [
									"Explore ",
									engagement.label,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							})
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ SIGNAL ROUTING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: busy ? "Finding the useful next move." : "A constraint. A pathway. A next move." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: busy ? "Connecting your context to the right operating shape." : "Diagnosis, ongoing operating support, or a sounding board for the decisions on your desk." })
					] })
				})]
			})]
		})
	});
}
var clients = spiixOriginal.fm.map((item) => ({
	category: item.tag,
	name: item.name,
	stat: item.metric,
	role: item.role
}));
var bars = [
	{
		name: "Inman",
		value: 70
	},
	{
		name: "Astronomer",
		value: 60
	},
	{
		name: "API Nation",
		value: 50
	},
	{
		name: "Percy",
		value: 50
	},
	{
		name: "EBTH",
		value: 50
	}
];
function SpiixHome() {
	const [live, setLive] = (0, import_react.useState)(331);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timer = window.setInterval(() => setLive((v) => v + .037), 1100);
		return () => window.clearInterval(timer);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "top",
			className: "spiix-hero",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: spiix_hero_default,
					alt: "Brutalist tower against a dark sky",
					width: 1920,
					height: 1088
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sx-hero-grid" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sx-grain" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spiix-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spiix-hero-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker sx-rise-1",
								children: "/ STRATEGIC OPERATING SYSTEM · CINCINNATI · OH · AVAILABLE · EST. PAN LABS CONSULTING"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sx-hero-main",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sx-mark-stage",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "sx-mark-reveal",
											children: "SPIIX"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "sx-rise-1",
										children: ["Strategy is potential. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Execution is kinetic. Signal turns the first into the second." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "spiix-lede sx-rise-2",
										children: "14+ years across SaaS, startups, and global marketing operations. $350M+ in annual pipeline exposure. Senior judgment for the growth system you need to build."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sx-actions sx-rise-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												className: "spiix-button",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
													to: "/spiix/signal",
													children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												variant: "ghost",
												className: "spiix-button spiix-button-outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
													to: "/spiix/os",
													children: ["READ THE OS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												variant: "ghost",
												className: "spiix-button spiix-button-outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
													to: "/growth-ladders",
													children: ["THE BOOK ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
												})
											})
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sx-live-panel sx-clip sx-rise-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "spiix-kicker",
											children: "/ LIVE — SIGNAL PULSE"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: live.toFixed(3) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Illustrative activity counter · not a result" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sx-hero-stats sx-rise-5",
								children: [
									["14+", "Years scaling SaaS & tech"],
									["$350M+", "Pipeline revenue driven"],
									["10M+", "Clients, sign-ups & users served"],
									["55%", "Pipeline velocity increase"],
									["4", "Startup exits contributed to"]
								].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] }, value))
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap sx-practice",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "/ THE PRACTICE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Pan Labs is where I do the work.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SPIIX is where I teach it." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pan Labs delivers the work. SPIIX transfers the judgment: how to read the constraint, choose the next move, and build the system behind it. For founders, marketing leaders, and operators who need decisions—not another course." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-audience",
						children: spiixOriginal.vm.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "▸" }), item] }, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/fractional-growth-advisory",
						className: "spiix-text-link",
						children: ["READ ABOUT FRACTIONAL GROWTH ADVISORY ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixBlueprint, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section sx-ledger",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "02",
						children: "THE VELOCITY LEDGER / PIPELINE & ADOPTION VELOCITY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "sx-heading",
						children: [
							"Velocity, measured.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Not claimed."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-ledger-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-chart-panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sx-chart-label",
								children: "FIG.01 / CUMULATIVE PIPELINE · 2012—2025"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineChart, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-chart-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sx-chart-label",
									children: "FIG.02 / VELOCITY BY ENGAGEMENT"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sx-bars",
									children: bars.map((bar) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sx-bar",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bar.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"+",
											bar.value,
											"%"
										] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "sx-bar-track",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${bar.value}%` } })
										})]
									}, bar.name))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sx-dotloop",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DOTLOOP / USER GROWTH" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "400%+" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-mini-stats",
						children: [
							["+30%", "Conversion rate lift"],
							["−20%", "Cost per acquisition"],
							["−25%", "Churn, cut before exit"],
							["+45%", "Program ROI"]
						].map(([n, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: n }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] }, n))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VelocityModeler, {})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, { children: "WHO I HELP / THE WALL OF TROPHIES" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "sx-heading",
						children: [
							"Real pipeline. Real revenue.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Real exits."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-client-grid",
						children: clients.map((client) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sx-client-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: client.category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: client.name }),
								client.stat && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: client.stat }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: client.role })
							]
						}, client.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sx-logo-label",
						children: "LOGOS / COMPANIES I'VE SERVED — GREYSCALE, HOVER FOR KINETIC"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-letter-grid",
						children: clients.map((client) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							title: client.name,
							className: "sx-letter-tile",
							children: client.name.split(/[ /]/).map((word) => word[0]).join("").slice(0, 3)
						}, client.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-marquee",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "WORKED ALONGSIDE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-marquee-track",
							children: [0, 1].map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sx-marquee-group",
								"aria-hidden": copy > 0 ? true : void 0,
								children: [
									"Twilio",
									"Intercom",
									"HubSpot",
									"Minute Suites",
									"Hoist Hydration"
								].map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }, name))
							}, copy))
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "spiix-section sx-testimonial-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "sx-testimonial-bg",
				src: spiix_girders_default,
				width: 1536,
				height: 1024,
				alt: "",
				loading: "lazy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "03",
						children: "WHAT LEADERS SAY / LINKEDIN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-testimonial-grid",
						children: featuredRecommendations.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sx-quote-mark",
								children: "“"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: item.quote }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.title })
						] }, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-intake-strip",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ GROWTH LADDERS — THE BOOK"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "The book behind the operating system." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "spiix-button",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix/signal",
								children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, {
						number: "04",
						children: "ENGAGE / THE GTM TERMINAL"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "sx-heading",
						children: [
							"Three ways in.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"One filter for qualified work."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-engage-grid",
						children: spiixOriginal.gm.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `sx-engage-card sx-clip ${i === 1 ? "is-featured" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "spiix-kicker",
									children: [
										item.code,
										" / ",
										item.name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: [
									"The Lens",
									"The Engine",
									"The Catalyst"
								][i] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.summary }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "AVAILABILITY" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.availability })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "PRIMARY KPI" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.kpi })] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									className: `spiix-button ${i === 1 ? "" : "spiix-button-outline"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/spiix/signal",
										children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								})
							]
						}, item.slug))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sx-qualifier",
						children: [
							"Not sure which fits? ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/growth-ladders",
								children: "READ GROWTH LADDERS"
							}),
							" for the framework. Start a conversation when you need it installed."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixGuidance, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "spiix-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spiix-wrap sx-direct-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixSectionLabel, { children: "DIRECT LINE" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Bring the hard problem." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-contact-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${profile.email}`,
								children: profile.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `tel:${profile.phone.replace(/\./g, "")}`,
								children: profile.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CINCINNATI · OH" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sx-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "spiix-button",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix/signal",
								children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "spiix-button spiix-button-outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/spiix/signals",
								children: ["READ THE SIGNAL FRAMEWORK ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						})]
					})
				]
			})
		})
	] });
}
//#endregion
export { SpiixHome as component };
