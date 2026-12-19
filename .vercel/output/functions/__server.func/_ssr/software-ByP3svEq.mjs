import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight, K as ArrowRight, V as Check, h as Phone, x as Mail } from "../_libs/lucide-react.mjs";
import { l as track, u as trackCta } from "./segment-DegiKAyI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/software-ByP3svEq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var products = [
	{
		name: "Dardo",
		tagline: "The AI sidekick for real estate agents",
		url: "https://dardo.stevepeeleii.com",
		description: "Agents live in their cars, not at desks. Dardo captures everything on the move — one tap for a photo, a voice note, a lead — tracks mileage and routing passively, then delivers an AI evening brief with drafted follow-ups ready to send.",
		benefits: [
			"One-tap capture: photo, voice, or note from the field",
			"Passive mileage and route tracking — no manual logs",
			"AI evening brief with drafted follow-ups",
			"Never lose a lead detail between showings again"
		],
		builtFor: "Real estate agents and field sales professionals"
	},
	{
		name: "Stampd",
		tagline: "Shift and pay tracking with zero training",
		url: "https://stampd.stevepeeleii.com",
		description: "Contractors and day laborers shouldn't need a tutorial to know what they're owed. Stampd is clock in, clock out, done — shift tracking and pay math so simple there's nothing to learn.",
		benefits: [
			"Clock in and out in seconds",
			"See exactly what you're owed, any time",
			"Custom pay codes for different rates and jobs",
			"No spreadsheets, no training, no friction"
		],
		builtFor: "Contractors, day laborers, and crew leads"
	},
	{
		name: "FlipList",
		tagline: "List it once, sell it everywhere",
		url: "https://fliplist.stevepeeleii.com",
		description: "Resellers were writing the same listing three times — once for Facebook Marketplace, once for Craigslist, once for Nextdoor. FlipList creates the item once and generates per-platform listing copy, then tracks status across all three.",
		benefits: [
			"One listing, three platforms",
			"Platform-native copy for each marketplace",
			"Status tracking per platform",
			"No retyping, no copy-paste drift"
		],
		builtFor: "Resellers, marketplace sellers, and flippers"
	},
	{
		name: "QuoteQuick",
		tagline: "Contractor quotes in minutes, from the job site",
		url: "https://quotequick.stevepeeleii.com",
		description: "A contractor standing in someone's driveway shouldn't need design software to send a professional quote. QuoteQuick builds clean, itemized quotes in minutes — right from the job site.",
		benefits: [
			"Professional quotes in minutes, not hours",
			"Itemized line items with your rates",
			"Send from the job site on your phone",
			"No design skills required"
		],
		builtFor: "Contractors, tradespeople, and day laborers"
	}
];
var principles = [
	{
		t: "Identify operational friction",
		d: "We find the bottleneck by doing the work — not by surveying it from a distance."
	},
	{
		t: "Eliminate repetitive work",
		d: "If a human does it twice, software should do it forever."
	},
	{
		t: "Ship software that fits how work actually happens",
		d: "Built for the field, the truck, the job site — not the boardroom."
	}
];
function SoftwarePage() {
	const engageRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = engageRef.current;
		if (!el || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((e) => e.isIntersecting)) {
				track("Pricing Viewed", {
					page: "software",
					price: "$2,000 minimum"
				});
				observer.disconnect();
			}
		}, { threshold: .3 });
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "spiix",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "spiix-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sx-hero-grid" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sx-grain" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spiix-wrap",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spiix-hero-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "spiix-kicker sx-rise-1",
									children: "/ THE SOFTWARE ARM OF SPII"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "sx-mark-reveal",
									style: { fontSize: "clamp(56px, 11vw, 170px)" },
									children: "SOFTWARE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "sx-rise-1",
									style: { fontSize: "clamp(28px, 5vw, 42px)" },
									children: [
										"AI software for operational workflows.",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Built from inside the work." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "spiix-lede sx-rise-2",
									children: "Most software is designed in a boardroom. Ours is built in the field — inside real operations, against real friction, until the painful part disappears. Focused tools. One problem each. Solved extremely well."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sx-actions sx-rise-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										className: "spiix-button",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/contact",
											onClick: () => trackCta("Tell Us Your Friction", "software hero", "/contact"),
											children: ["TELL US YOUR FRICTION ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
										})
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ WHY WE EXIST"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "Built from inside the workflow."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 680,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 20
							},
							children: "Software ideas don't come from brainstorming sessions. They come from doing the work — running the operation, feeling the bottleneck, living with the spreadsheet that shouldn't exist. Steve works inside real businesses and real workflows every day. When he finds friction that software should eliminate, he builds the tool."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 680,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 16
							},
							children: "Not a platform. Not a suite. A focused piece of software that solves one painful operational problem extremely well — for the people and teams that existing tools forgot."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: { marginTop: 36 },
							children: principles.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									border: "1px solid var(--sx-line)",
									borderTop: i === 0 ? "1px solid var(--sx-line)" : 0,
									padding: "24px 20px",
									display: "grid",
									gridTemplateColumns: "48px 1fr",
									gap: 16
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										fontFamily: "\"JetBrains Mono\",monospace",
										fontSize: 12,
										color: "var(--sx-kinetic)"
									},
									children: String(i + 1).padStart(2, "0")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										fontSize: 22,
										marginBottom: 8
									},
									children: p.t
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 13,
										color: "var(--sx-muted)",
										lineHeight: 1.75,
										maxWidth: 600
									},
									children: p.d
								})] })]
							}, p.t))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ PRODUCTS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "Focused software for overlooked workflows."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 640,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 20,
								marginBottom: 40
							},
							children: "Every product below is live, working, and used in the real world. No vaporware. No \"coming soon.\" Click through and try them."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								display: "grid",
								gap: 32
							},
							children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								style: {
									border: "1px solid var(--sx-line)",
									padding: "32px 28px",
									background: "var(--sx-bg)"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											justifyContent: "space-between",
											alignItems: "baseline",
											flexWrap: "wrap",
											gap: 12,
											marginBottom: 8
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											style: { fontSize: "clamp(28px, 4vw, 40px)" },
											children: p.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: p.url,
											target: "_blank",
											rel: "noreferrer",
											onClick: () => trackCta(`Visit ${p.name}`, "software products", p.url),
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: 6,
												fontFamily: "\"JetBrains Mono\",monospace",
												fontSize: 12,
												color: "var(--sx-kinetic)"
											},
											children: ["TRY IT LIVE ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										style: {
											fontFamily: "\"JetBrains Mono\",monospace",
											fontSize: 12,
											color: "var(--sx-kinetic)",
											marginBottom: 16
										},
										children: p.tagline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										style: {
											fontSize: 14,
											color: "var(--sx-muted)",
											lineHeight: 1.85,
											maxWidth: 700,
											marginBottom: 24
										},
										children: p.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										style: {
											fontFamily: "\"JetBrains Mono\",monospace",
											fontSize: 11,
											color: "var(--sx-text)",
											marginBottom: 12,
											letterSpacing: "0.08em"
										},
										children: "KEY BENEFITS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										style: { marginBottom: 24 },
										children: p.benefits.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											style: {
												display: "flex",
												gap: 10,
												fontSize: 13,
												color: "var(--sx-muted)",
												lineHeight: 1.7,
												marginBottom: 8
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 14,
												style: {
													color: "var(--sx-kinetic)",
													flexShrink: 0,
													marginTop: 4
												}
											}), b]
										}, b))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										style: {
											fontSize: 12,
											color: "var(--sx-muted)",
											fontFamily: "\"JetBrains Mono\",monospace",
											borderTop: "1px solid var(--sx-line)",
											paddingTop: 16
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: "var(--sx-text)" },
											children: "BUILT FOR — "
										}), p.builtFor]
									})
								]
							}, p.name))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ OUR APPROACH"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "We don't build software in a vacuum."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 680,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 20
							},
							children: "We work directly with operators — the people doing the work every day. Steve sees the friction from inside the operation. Lauren runs the build around him: every product is scoped against a real workflow, tested against real pain, and shipped only when it actually eliminates the problem."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
								gap: 1,
								background: "var(--sx-line)",
								border: "1px solid var(--sx-line)",
								marginTop: 36
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "var(--sx-bg)",
									padding: "28px 24px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontFamily: "\"JetBrains Mono\",monospace",
										fontSize: 11,
										color: "var(--sx-kinetic)",
										marginBottom: 12,
										letterSpacing: "0.08em"
									},
									children: "STEVE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 14,
										lineHeight: 1.8,
										color: "var(--sx-muted)"
									},
									children: "Works inside real operations across field sales, trades, contracting, and resale — finding the friction that software should have eliminated years ago."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "var(--sx-bg)",
									padding: "28px 24px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontFamily: "\"JetBrains Mono\",monospace",
										fontSize: 11,
										color: "var(--sx-kinetic)",
										marginBottom: 12,
										letterSpacing: "0.08em"
									},
									children: "LAUREN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 14,
										lineHeight: 1.8,
										color: "var(--sx-muted)"
									},
									children: "Runs the operation. Turns field friction into scoped builds, ships fast, verifies everything works — and kills what doesn't earn its place."
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				ref: engageRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-practice",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ LET'S TALK"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Operational friction ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "we should be solving?" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tell us about your workflow, your operational challenge, or your idea. Every inquiry goes directly to Steve — no forms into the void, no SDR sequence." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								marginTop: 16,
								fontFamily: "\"JetBrains Mono\",monospace",
								fontSize: 13,
								color: "var(--sx-text)"
							},
							children: "Engagements start at $2,000. If the problem is real, the software pays for itself."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-actions",
							style: {
								justifyContent: "center",
								marginTop: 32
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/contact",
									onClick: () => trackCta("Start the Conversation", "software cta", "/contact"),
									children: ["START THE CONVERSATION ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								flexWrap: "wrap",
								gap: 20,
								justifyContent: "center",
								marginTop: 28,
								fontFamily: "\"JetBrains Mono\",monospace",
								fontSize: 12
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+15135050624",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: 8,
									color: "var(--sx-text)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									size: 14,
									style: { color: "var(--sx-kinetic)" }
								}), "(513) 505-0624"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "mailto:steve@stevepeeleii.com",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: 8,
									color: "var(--sx-text)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									size: 14,
									style: { color: "var(--sx-kinetic)" }
								}), "steve@stevepeeleii.com"]
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { SoftwarePage as component };
