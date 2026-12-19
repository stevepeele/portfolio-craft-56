import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { t as identifyByEmail } from "./segment-DegiKAyI.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as hasMonolithAccess } from "./spiix-access-ByHwTHNp.mjs";
import { i as weakestRung, n as diagnosticItems, r as growthLadderSignupSchema, t as deliverGrowthLadderSignup } from "./growth-ladders-leads-BGIUflfm.mjs";
import "./router-Ckhy7XIf.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BxWLtPn2.mjs";
import { t as useSpamGuard } from "./spam-guard-C3ZswXWu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/growth-ladders-CNGr8EaE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var recordGrowthLadderSignup = createServerFn({ method: "POST" }).inputValidator((input) => growthLadderSignupSchema.parse(input)).handler(createSsrRpc("a683ac100c7beeba1a837e627088f8b4b271a25b2dd2a96a01de43b3e19d9885"));
var PDF = "/growth-ladders-operators-edition.pdf";
var RUNGS = [
	{
		id: "signal",
		n: "01",
		name: "Signal",
		q: "What do we know, and what decision does it change?",
		work: "Audit: define the measure, unit, cohort, and window. Read the system. Opinion becomes a ranked constraint with named evidence.",
		artifact: "Signal Register + ranked audit",
		exit: "Owners agree; gaps are named as the first tests.",
		line: "A 2 you can't show is a 1.",
		chapters: "Chapter 06 and the Signal Playbook"
	},
	{
		id: "strategy",
		n: "02",
		name: "Strategy",
		q: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"What ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "channel list" }),
			" bounded intervention do we choose?"
		] }),
		work: "Choose: bound the bet. The constraint becomes one hypothesis on one cohort.",
		artifact: "Decision Brief",
		exit: "A second team could execute the brief as written.",
		line: "Choose small.",
		chapters: "Chapter 07 and the Strategy Playbook"
	},
	{
		id: "systems",
		n: "03",
		name: "Systems",
		q: "How does it run without heroics?",
		work: "Build: install the workflow. The hypothesis becomes fields, routing, exceptions, ownership.",
		artifact: "Runbook",
		exit: "A second operator runs it from the runbook alone.",
		line: "Nothing is automated that didn't first work by hand.",
		chapters: "Chapters 08–09 and the Systems Playbook"
	},
	{
		id: "scale",
		n: "04",
		name: "Scale",
		q: "What can it bear, and at what economics?",
		work: "Allocate: commit in steps. Proven workflows expand in bounded, reversible steps.",
		artifact: "Decision Ledger",
		exit: "The ledger records what changed and what would reverse it.",
		line: "Scale what earns it.",
		chapters: "Chapter 10 and the Scale Playbook"
	}
];
var MAX_ALT = 4e3;
function GrowthLadders() {
	const [alt, setAlt] = (0, import_react.useState)(0);
	const [warn, setWarn] = (0, import_react.useState)(false);
	const [diagOpen, setDiagOpen] = (0, import_react.useState)(false);
	const [scores, setScores] = (0, import_react.useState)(() => diagnosticItems.map(() => null));
	const [result, setResult] = (0, import_react.useState)(null);
	const [done, setDone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (hasMonolithAccess()) setDone(true);
	}, []);
	const [error, setError] = (0, import_react.useState)(null);
	const rootRef = (0, import_react.useRef)(null);
	const { isSpam, HoneypotField, getGuardFields } = useSpamGuard("growth-ladders");
	const reduced = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const max = () => document.documentElement.scrollHeight - window.innerHeight;
		window.scrollTo({
			top: max(),
			behavior: "instant"
		});
		let last = window.scrollY, raf = 0, settle = 0, warnT = 0;
		const tick = () => {
			raf = 0;
			const y = window.scrollY, m = Math.max(1, max());
			setAlt(Math.round((1 - y / m) * MAX_ALT));
			const v = last - y;
			last = y;
			if (!reduced.current && rootRef.current) {
				const skew = Math.max(-4, Math.min(4, v / 40));
				rootRef.current.style.setProperty("--gl-skew", `${skew}deg`);
				clearTimeout(settle);
				settle = window.setTimeout(() => rootRef.current?.style.setProperty("--gl-skew", "0deg"), 120);
			}
			if (v > window.innerHeight * 1.6) {
				setWarn(true);
				clearTimeout(warnT);
				warnT = window.setTimeout(() => setWarn(false), 1800);
			}
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(tick);
		};
		tick();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			cancelAnimationFrame(raf);
		};
	}, []);
	const go = (id) => document.getElementById(id)?.scrollIntoView({
		behavior: reduced.current ? "auto" : "smooth",
		block: "start"
	});
	const finishDiagnostic = () => {
		const r = weakestRung(scores.map((s) => s ?? 0));
		setResult(r);
		setDiagOpen(false);
		requestAnimationFrame(() => go(`gl-${r}`));
		window.setTimeout(() => go("gl-summit"), reduced.current ? 0 : 2600);
	};
	const onSubmit = async (e) => {
		e.preventDefault();
		if (isSpam()) return;
		const f = new FormData(e.currentTarget);
		const parsed = growthLadderSignupSchema.safeParse({
			id: crypto.randomUUID(),
			name: f.get("name"),
			email: f.get("email"),
			company: f.get("company"),
			role: f.get("role"),
			weakestRung: result,
			scores: result ? scores.map((s) => s ?? 0) : null
		});
		if (!parsed.success) {
			setError("Check each field — name, a real email, company, and role.");
			return;
		}
		setError(null);
		setDone(true);
		identifyByEmail(parsed.data.email, {
			form: "growth-ladders",
			name: parsed.data.name,
			company: parsed.data.company,
			role: parsed.data.role
		});
		recordGrowthLadderSignup({ data: {
			...parsed.data,
			...getGuardFields()
		} }).catch(() => void 0);
		deliverGrowthLadderSignup(parsed.data);
	};
	const ladder = RUNGS.find((r) => r.id === result);
	const answered = scores.every((s) => s !== null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "gl-root",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "gl-top",
				children: "← Steve Peele II"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gl-hud",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "gl-alt",
					children: [
						"ALT ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: String(alt).padStart(4, "0") }),
						" m"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gl-rail",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "gl-rail-fill",
						style: { height: `${alt / MAX_ALT * 100}%` }
					}), [
						0,
						25,
						50,
						75,
						100
					].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "gl-tick",
						style: { bottom: `${p}%` }
					}, p))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				"aria-live": "polite",
				children: `Altitude ${alt} metres`
			}),
			warn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gl-warn",
				role: "status",
				children: "⚠ You skipped a rung. That's how it gets expensive."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "gl-summit",
				className: "gl-screen gl-summit",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gl-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "gl-kicker",
						children: "ALT 4000 m · Summit"
					}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "gl-title",
							children: [
								"You made",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"the climb."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: "1.15rem",
								maxWidth: "40rem",
								margin: "1.5rem 0 2rem"
							},
							children: ladder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Start at ",
								ladder.name,
								". Read ",
								ladder.chapters,
								" first, then come back down and climb in order."
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Start with the Diagnostic on page 19. Then climb in order." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "gl-btn",
							href: PDF,
							download: true,
							children: "Download the Operators Edition (PDF)"
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "gl-title",
							children: [
								"Take the",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"ladder home."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: "1.15rem",
								maxWidth: "42rem",
								margin: "1.5rem 0 2rem"
							},
							children: ladder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Your weakest rung is ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									ladder.n,
									" · ",
									ladder.name
								] }),
								". ",
								ladder.chapters,
								" start there. Get the full Operators Edition, free."
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "The Operators Edition within Growth Ladders Monolith: playbooks, role tracks, the math, twelve field cases, and a facilitator guide. Free." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit,
							noValidate: true,
							style: {
								display: "grid",
								gap: "1rem",
								maxWidth: "40rem"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneypotField, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "grid",
										gap: "1rem",
										gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))"
									},
									children: [
										[
											"name",
											"Name",
											"name"
										],
										[
											"email",
											"Work email",
											"email"
										],
										[
											"company",
											"Company",
											"organization"
										],
										[
											"role",
											"Role",
											"organization-title"
										]
									].map(([n, l, ac]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "gl-field",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: `gl-${n}`,
											children: l
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `gl-${n}`,
											name: n,
											type: n === "email" ? "email" : "text",
											autoComplete: ac,
											required: true
										})]
									}, n))
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									style: { color: "var(--gl-strategy)" },
									children: error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										gap: "1rem",
										flexWrap: "wrap",
										alignItems: "center"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "gl-btn",
										type: "submit",
										children: "Send me the book"
									}), !result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "gl-btn gl-btn-ghost",
										onClick: () => setDiagOpen(true),
										children: "Find my weakest rung first"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: ".75rem",
										opacity: .7
									},
									children: "Every scenario in the book is hypothetical. No forecasts, no client cases. Your details go to Steve, nowhere else."
								})
							]
						})
					] })]
				})
			}),
			[...RUNGS].reverse().map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gl-bar",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: `gl-${r.id}`,
				"aria-label": `Rung ${r.n}: ${r.name}`,
				className: `gl-screen gl-${r.id} ${result === r.id ? "gl-hot" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "gl-num",
					"aria-hidden": "true",
					children: r.n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gl-inner gl-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "gl-kicker",
							children: [
								"ALT ",
								Number(r.n) * 1e3 - 1e3,
								"–",
								Number(r.n) * 1e3,
								" m · Rung ",
								r.n,
								" · ",
								r.name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "gl-q",
							children: r.q
						}),
						r.id === "systems" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "gl-flow",
							"aria-label": "Handoff",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Owner" }),
								"→",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Acceptance criteria" }),
								"→",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Receiver" }),
								"→",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clock" }),
								"→",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Runbook" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "gl-meta",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "The work" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: r.work })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Artifact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: r.artifact })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Exit test" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: r.exit })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							style: {
								marginTop: "2.5rem",
								fontSize: "1.3rem"
							},
							children: [
								"“",
								r.line,
								"”"
							]
						})
					]
				})]
			})] }, r.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gl-bar",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "gl-ground",
				className: "gl-screen gl-ground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gl-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "gl-kicker",
							children: "ALT 0000 m · Ground · Growth Ladders Monolith · Operators Edition · Steve Peele II"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "gl-title",
							style: { margin: "1.5rem 0" },
							children: ["Growth", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ladders" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: "1.15rem",
								maxWidth: "38rem",
								lineHeight: 1.5
							},
							children: "Growth Ladders is the SPIIX book — the complete body of work, built on the SPIIX strategic operating system. Get the Signal is the framework; the OS puts it to work; Signal is the defined measure. Read first. Choose small. Build what holds. Scale what earns it. The order isn't a preference — it's the cheapest sequence in which to be wrong."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: "1rem",
								flexWrap: "wrap",
								marginTop: "2rem"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "gl-btn",
								onClick: () => setDiagOpen(true),
								children: "Find my weakest rung"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "gl-btn gl-btn-ghost",
								onClick: () => go("gl-signal"),
								children: "Just climb ↑"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							style: {
								marginTop: "1.5rem",
								fontSize: ".85rem",
								opacity: .7
							},
							children: [
								"Built on ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://www.signalsbyspii.com/",
									style: { textDecoration: "underline" },
									children: "SPIIX"
								}),
								" — the strategic operating system for repeatable growth."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "gl-kicker",
							style: {
								marginTop: "3rem",
								opacity: .6
							},
							children: "Scroll up. The ladder goes up."
						})
					]
				})
			}),
			diagOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gl-dialog",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "gl-diag-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gl-dialog-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "gl-kicker",
							children: "The Growth Ladder Diagnostic · short form"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "gl-diag-title",
							className: "gl-title",
							style: {
								fontSize: "clamp(2.5rem,7vw,4.5rem)",
								margin: "1rem 0"
							},
							children: "Be strict."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								marginBottom: "1.5rem",
								opacity: .8
							},
							children: "0 = not true · 1 = partly true or not evidenced · 2 = true, and you can show it. A 2 you can't show is a 1."
						}),
						diagnosticItems.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "gl-item",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									style: { opacity: .5 },
									children: [
										String(i + 1).padStart(2, "0"),
										" · ",
										item.rung.toUpperCase()
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								item.text
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "gl-chips",
								role: "group",
								"aria-label": `Score statement ${i + 1}`,
								children: [
									0,
									1,
									2
								].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "gl-chip",
									"aria-pressed": scores[i] === v,
									onClick: () => setScores((s) => s.map((x, j) => j === i ? v : x)),
									children: v
								}, v))
							})]
						}, i)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: "1rem",
								flexWrap: "wrap",
								marginTop: "2rem"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "gl-btn",
								style: {
									background: "var(--gl-scale)",
									color: "var(--gl-void)",
									borderColor: "var(--gl-scale)"
								},
								disabled: !answered,
								onClick: finishDiagnostic,
								children: answered ? "Show my weakest rung" : `${scores.filter((s) => s !== null).length}/8 scored`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "gl-btn gl-btn-ghost",
								onClick: () => setDiagOpen(false),
								children: "Close"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { GrowthLadders as component };
