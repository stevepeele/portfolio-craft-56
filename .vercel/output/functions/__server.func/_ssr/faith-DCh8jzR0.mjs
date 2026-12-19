import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { K as ArrowRight, h as Phone, x as Mail } from "../_libs/lucide-react.mjs";
import { f as trackFaithCta, p as trackPricingViewed } from "./segment-DegiKAyI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faith-DCh8jzR0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var included = [
	"Full church website review & first-impression diagnosis",
	"Messaging restructure built for the first-time visitor",
	"Complete homepage rebuild",
	"Sermon archive rebuilt — watch, listen, series, searchable",
	"Ministries pages rebuilt and easy to find",
	"Events calendar people actually read",
	"Online giving path — clear, trusted, two clicks",
	"Volunteer & serve-team signup paths",
	"Plan-your-visit flow for new families",
	"Mobile-responsive throughout",
	"Migration to your hosting — live, not a mockup"
];
var notIncluded = [
	"Not a full custom software project.",
	"Not unlimited revisions.",
	"Not a massive multisite network build.",
	"Not a substitute for legal, accessibility, or SEO review."
];
var faqs = [
	{
		q: "Do you migrate our sermons?",
		a: "Yes. Your full sermon archive — series, individual messages, YouTube or Vimeo embeds — comes over organized, searchable, and playable. Nothing gets lost."
	},
	{
		q: "What about online giving?",
		a: "I rebuild the giving path around whatever you already use — PushPay, Tithe.ly, Subsplash, or a simple form. No platform switch required. The goal is fewer clicks between a generous heart and a completed gift."
	},
	{
		q: "Do we keep our domain and hosting?",
		a: "Yes. Everything is migrated to your hosting and your domain. You own all of it, 100%, from day one."
	},
	{
		q: "What if we need changes after the 48 hours?",
		a: "The sprint scope is fixed and complete at handoff. Follow-up work — new pages, ongoing updates — is quoted separately, but the site you get is finished, not a starter kit."
	},
	{
		q: "Who owns the site when it's done?",
		a: "You do. Full ownership of the site, the content, and the hosting. No lock-in, no monthly fee to me, no strings."
	}
];
function FaithPage() {
	const priceRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = priceRef.current;
		if (!el || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((e) => e.isIntersecting)) {
				trackPricingViewed("faith", "$2,000");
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
									children: "/ 48-HOUR CHURCH WEBSITE SPRINT · FIXED SCOPE · $2,000"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "sx-mark-reveal",
									style: { fontSize: "clamp(72px, 14vw, 220px)" },
									children: "FAITH"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "sx-rise-1",
									style: { fontSize: "clamp(28px, 5vw, 42px)" },
									children: ["Your church's complete rebuilt website. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Migrated and live in 48 hours." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "spiix-lede sx-rise-2",
									children: "Saturday night, someone in your town is deciding where to go Sunday morning — and they're deciding on your website. I take your existing church site and rebuild the full experience around the first-time visitor: sermons, ministries, giving, events. Migrated and live — the whole thing, done within 48 hours of payment."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sx-actions sx-rise-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										className: "spiix-button",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "https://cal.com/peele/sprint-call",
											target: "_blank",
											rel: "noreferrer",
											onClick: () => trackFaithCta("Book Your Sprint", "hero", "https://cal.com/peele/sprint-call"),
											children: ["BOOK YOUR SPRINT ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sx-rise-4",
									style: {
										display: "flex",
										flexWrap: "wrap",
										gap: 20,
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ START FREE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "Not sure yet? Get the teardown first."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 640,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 20
							},
							children: "Free church website audit — I run your site through a full diagnostic as a first-time visitor would experience it: messaging, sermon findability, giving path, events, mobile. You get the teardown report whether or not we ever work together."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-actions",
							style: { marginTop: 32 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://local-growth-engine-stevepeeles-projects.vercel.app/intake",
									target: "_blank",
									rel: "noreferrer",
									onClick: () => trackFaithCta("Free Audit", "audit wedge", "https://local-growth-engine-stevepeeles-projects.vercel.app/intake"),
									children: ["GET MY FREE AUDIT ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								marginTop: 16,
								fontSize: 12,
								color: "var(--sx-muted)",
								fontFamily: "\"JetBrains Mono\",monospace"
							},
							children: "Takes 2 minutes. Report in your inbox within 48 hours."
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
							children: "/ THE DELIVERABLE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "sx-heading",
							children: [
								"A complete rebuilt church site.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Live in 48 hours."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 640,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginBottom: 36
							},
							children: "This isn't a preview link that expires. You get your church's website — fully rebuilt, sermons, ministries, giving, events — migrated to your hosting and live within 48 hours. What took agencies six weeks happens in two days because there's no discovery phase, no committee, no scope creep."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
								gap: 1,
								background: "var(--sx-line)",
								border: "1px solid var(--sx-line)"
							},
							children: included.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "var(--sx-bg)",
									padding: "20px 22px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontFamily: "\"JetBrains Mono\",monospace",
										fontSize: 10,
										color: "var(--sx-kinetic)",
										marginBottom: 8
									},
									children: String(i + 1).padStart(2, "0")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 13,
										lineHeight: 1.6
									},
									children: item
								})]
							}, item))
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
							children: "/ HOW IT WORKS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							children: "Four steps. 48 hours."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: { marginTop: 36 },
							children: [
								{
									n: "01",
									t: "You book",
									d: "Grab a time or just call / email. You pay $2,000 upfront. That's the whole sales process."
								},
								{
									n: "02",
									t: "I diagnose",
									d: "I go through your current site as a first-time visitor — messaging, sermon archive, giving path, events — and find what's costing you visitors."
								},
								{
									n: "03",
									t: "I rebuild",
									d: "Every core page gets rebuilt around the visitor's journey: watch a sermon, find a ministry, give, plan a visit. Mobile-first."
								},
								{
									n: "04",
									t: "It goes live",
									d: "Within 48 hours of payment, your rebuilt site is migrated and live on your hosting. Done."
								}
							].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
									children: s.n
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										fontSize: 26,
										marginBottom: 8
									},
									children: s.t
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 13,
										color: "var(--sx-muted)",
										lineHeight: 1.75,
										maxWidth: 600
									},
									children: s.d
								})] })]
							}, s.n))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				ref: priceRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-practice",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ ONE PRICE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["$2,000. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "That's it." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "One-time. Paid upfront. Complete rebuilt church site, migrated and live within 48 hours. The list above is the entire engagement — no upsells, no phases, no retainer. Payment link is sent after booking." }),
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
									href: "https://cal.com/peele/sprint-call",
									target: "_blank",
									rel: "noreferrer",
									onClick: () => trackFaithCta("Book Sprint $2,000", "price section", "https://cal.com/peele/sprint-call"),
									children: ["BOOK YOUR SPRINT — $2,000 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-actions",
							style: {
								justifyContent: "center",
								marginTop: 16
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://cal.com/peele/sprint-call",
									target: "_blank",
									rel: "noreferrer",
									children: "OR BOOK A CALL FIRST"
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								marginTop: 16,
								fontSize: 11,
								color: "var(--sx-muted)",
								fontFamily: "\"JetBrains Mono\",monospace"
							},
							children: "Prefer to just call or email? That works too."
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
							children: "/ QUESTIONS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "Asked by every church."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginTop: 28,
								maxWidth: 720
							},
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									padding: "20px 0",
									borderTop: "1px solid var(--sx-line)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										fontSize: 18,
										marginBottom: 10
									},
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 13,
										color: "var(--sx-muted)",
										lineHeight: 1.8,
										maxWidth: 620
									},
									children: f.a
								})]
							}, f.q))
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
							children: "/ NOT FOR EVERYONE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "A sprint is not everything."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginTop: 28,
								maxWidth: 680
							},
							children: notIncluded.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								style: {
									padding: "14px 0",
									borderTop: "1px solid var(--sx-line)",
									fontSize: 14,
									color: "var(--sx-muted)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										color: "var(--sx-kinetic)",
										marginRight: 10
									},
									children: "—"
								}), e]
							}, e))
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
							children: "/ WHY ME"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							style: { fontSize: "clamp(36px, 7vw, 60px)" },
							children: "Churches don't have a design problem."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								maxWidth: 640,
								color: "var(--sx-muted)",
								fontSize: 14,
								lineHeight: 1.85,
								marginTop: 20
							},
							children: "14+ years in growth marketing and marketing operations. $350M+ in pipeline driven. $25M+ closed via ABM. And I've rebuilt a church website from the inside — I know the difference between a site that informs members and a site that welcomes visitors."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							style: {
								marginTop: 32,
								padding: 24,
								border: "1px solid var(--sx-line)",
								borderLeft: "3px solid var(--sx-kinetic)",
								fontSize: "clamp(16px, 3vw, 20px)",
								lineHeight: 1.6,
								maxWidth: 680
							},
							children: [
								"The question isn't \"does this look good?\"",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"It's \"does a first-time visitor know where to go Sunday morning?\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { marginTop: 36 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://cal.com/peele/sprint-call",
									target: "_blank",
									rel: "noreferrer",
									onClick: () => trackFaithCta("Start Your Sprint", "why me", "https://cal.com/peele/sprint-call"),
									children: ["START YOUR SPRINT ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									flexWrap: "wrap",
									gap: 20,
									marginTop: 24,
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
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { FaithPage as component };
