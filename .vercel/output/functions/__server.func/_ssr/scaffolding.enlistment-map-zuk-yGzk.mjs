import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { B as ChevronDown, O as Flag, P as ClipboardList, W as BadgeDollarSign, c as ShieldAlert, d as Route, r as Wallet } from "../_libs/lucide-react.mjs";
import { i as ScaffoldingShell } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.enlistment-map-zuk-yGzk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		n: "0",
		name: "The Medical Gate",
		headline: "Current epilepsy is on the 2026 no-waiver list. This is where the journey most likely ends.",
		detail: [
			"As of May 2026, USMEPCOM's “Conditions Unlikely to be Waived” pre-screen lists current epilepsy as ineligible for a medical waiver — a front-door stop before you ever sit with a doctor at MEPS.",
			"The only existing waiver path for epilepsy history requires all of: 5+ years seizure-free, off all seizure medication, a normal EEG, and a current neurology consult.",
			"MHS Genesis pulls your civilian medical records electronically at pre-screen. Your history will surface. Hiding it is fraudulent enlistment — a federal offense under the UCMJ.",
			"Autism spectrum (Asperger's) is separately disqualifying under DoDI 6130.03; waivers are rare. ADHD is waiverable in many cases."
		],
		tone: "gate"
	},
	{
		n: "1",
		name: "Decide",
		headline: "Commit to pursuing enlistment.",
		detail: ["This is the personal decision step — weighing service against the alternatives already in motion (job sprint, gear sale, unclaimed funds)."],
		tone: "normal"
	},
	{
		n: "2",
		name: "Research branches",
		headline: "Army is the best fit: max age 42, lowest ASVAB floor (AFQT 31), biggest recruiting mission.",
		detail: [
			"Army raised its max enlistment age from 35 to 42 in April 2026 (AR 601-210). Air Force 42, Space Force 42, Navy 41, Coast Guard 42, Marines 28.",
			"ASVAB floors 2026: Army 31, Marines 32, Navy 35, Air Force 36, Coast Guard 36.",
			"The Army processes the broadest range of applicants — the widest door, if the medical gate opened."
		],
		tone: "normal"
	},
	{
		n: "3",
		name: "Contact a recruiter",
		headline: "Army recruiter in the Cincinnati area. Be upfront about the epilepsy from minute one.",
		detail: ["The recruiter screens you informally, then starts official pre-screen paperwork: medical history forms and the SF-86 background check.", "Leading with the epilepsy saves everyone time — it surfaces at pre-screen regardless."],
		tone: "normal"
	},
	{
		n: "4",
		name: "PiCAT pre-test",
		headline: "Untimed aptitude pre-test, taken at home or the recruiting station.",
		detail: ["If your PiCAT score holds on verification questions, it can substitute for the full ASVAB at MEPS."],
		tone: "normal"
	},
	{
		n: "5",
		name: "Full ASVAB at MEPS",
		headline: "The aptitude battery that determines which jobs (MOS) you qualify for.",
		detail: ["Need AFQT 31+ for Army. Higher line scores unlock better MOS options.", "Aim for AFQT 50+ to keep real options open across the board."],
		tone: "normal"
	},
	{
		n: "6",
		name: "MEPS medical exam",
		headline: "The two-day gauntlet: pre-screen, physical, job counseling, oath.",
		detail: [
			"Day 1: check in, ID processing, ASVAB (if not done), briefing. Usually a hotel stay the night before.",
			"Day 2: full physical — vision, hearing, blood draw, urinalysis, medical history review with a military physician.",
			"MHS Genesis has already pulled your civilian records. The epilepsy history is in front of the doctor before you walk in."
		],
		tone: "normal"
	},
	{
		n: "7",
		name: "MOS / job selection",
		headline: "Pick your specialty with a service counselor — scores, medical qualification, availability.",
		detail: ["Marketing/tech background points toward signal, cyber, or public affairs MOS tracks — if you cleared the medical gate.", "High-demand MOS on the critical skills list also drive bonus eligibility."],
		tone: "normal"
	},
	{
		n: "8",
		name: "Sign DD Form 4",
		headline: "The enlistment contract. Service length, MOS, bonuses — in writing.",
		detail: ["Read every line. Verbal promises from a recruiter mean nothing unless they're in the contract."],
		tone: "normal"
	},
	{
		n: "9",
		name: "Delayed Entry Program",
		headline: "Wait for your ship date — days to up to a year. You can still walk away, no penalty.",
		detail: ["DEP is the holding pattern between signing and shipping. You haven't shipped, so there's no commitment cost to exiting."],
		tone: "normal"
	},
	{
		n: "10",
		name: "Ship to basic training",
		headline: "Army Basic Combat Training: 10 weeks, then AIT for your MOS.",
		detail: [
			"Basic at Fort Moore (Benning), Fort Jackson, Fort Leonard Wood, or Fort Sill.",
			"Then AIT — job training for your specific MOS.",
			"Typical timeline from first recruiter call to ship date: 3–9 months."
		],
		tone: "normal"
	}
];
var BONUSES = [
	{
		name: "Job signing bonus",
		amount: "$3k–$15k",
		note: "High-demand MOS on the critical skills list only. The list shifts — the recruiter has current numbers."
	},
	{
		name: "Quick Ship bonus",
		amount: "up to $10k",
		note: "Ship to basic within 30 days of signing. 60+ MOS eligible. Stacks on top of everything else."
	},
	{
		name: "College Credit bonus",
		amount: "up to $8k",
		note: "Requires a critical MOS that already carries a job signing bonus."
	},
	{
		name: "Civilian Acquired Skills",
		amount: "up to $45k",
		note: "Skills in high demand — foreign language, medical, technical. His marketing/tech background could qualify.",
		flag: true
	}
];
function StepCard({ s }) {
	const [open, setOpen] = (0, import_react.useState)(s.n === "0");
	const gate = s.tone === "gate";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `panel overflow-hidden ${gate ? "border-red-400/40 bg-red-950/20" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setOpen((v) => !v),
			className: "block w-full text-left p-4 sm:p-5",
			"aria-expanded": open,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `flex size-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${gate ? "border-red-400/50 bg-red-400/15 text-red-200" : "border-white/20 bg-white/5 text-zinc-200"}`,
						children: s.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] font-bold uppercase tracking-widest ${gate ? "text-red-300/80" : "text-zinc-500"}`,
							children: [
								"Step ",
								s.n,
								" — ",
								gate ? "Medical gate" : "Pipeline"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[15px] font-semibold text-zinc-100",
							children: s.name
						})]
					}),
					gate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-5 shrink-0 text-red-300" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 shrink-0 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}` })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-2 text-sm leading-relaxed ${gate ? "text-red-100/90" : "text-zinc-300"}`,
				children: s.headline
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2 border-t border-white/10 px-4 py-4 sm:px-5",
			children: s.detail.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-2 text-sm leading-relaxed text-zinc-400",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1.5 size-1.5 shrink-0 rounded-full ${gate ? "bg-red-400" : "bg-zinc-600"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d })]
			}, i))
		})]
	});
}
function EnlistmentMapPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/enlistment-map",
		eyebrow: "Scaffolding / Enlistment Map",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The enlistment map, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "starting at the gate."
		})] }),
		intro: "What military enlistment would actually look like — mapped straight, medical gate first. Private reference, mapped 2026-10-15.",
		updated: "2026-10-15",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-center gap-2 text-xs text-zinc-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "11 stops · newest research 2026-10-15 · Army-weighted" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepCard, { s }, s.n))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-8 p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 text-lg font-semibold text-zinc-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeDollarSign, { className: "size-5 text-amber-300" }), " Bonuses — Army 2026"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-zinc-400",
						children: [
							"Up to ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-amber-200",
								children: "$50,000 combined"
							}),
							" — but only for specific jobs, contract lengths, and circumstances. Components stack to the ceiling. Paid in installments after training. Taxed."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2",
						children: BONUSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-lg border p-3.5 ${b.flag ? "border-amber-400/40 bg-amber-400/[0.06]" : "border-white/10 bg-white/[0.03]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-zinc-100",
										children: b.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "shrink-0 text-sm font-bold text-amber-200",
										children: b.amount
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[13px] leading-relaxed text-zinc-400",
									children: b.note
								}),
								b.flag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[11px] font-bold uppercase tracking-widest text-amber-300/80",
									children: "← flag for him"
								})
							]
						}, b.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-left text-[11px] uppercase tracking-widest text-zinc-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2 pr-4 font-semibold",
									children: "Contract length"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2 font-semibold",
									children: "Bonus cap"
								})]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "text-zinc-300",
								children: [
									["3 years", "$25,000"],
									["4 years", "$40,000"],
									["5 years", "$45,000"],
									["6 years", "$50,000"]
								].map(([c, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-4",
										children: c
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-semibold text-amber-200",
										children: v
									})]
								}, c))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-zinc-500",
						children: "Other branches: Navy up to $140k (nuclear, 6-yr) · Space Force $25k pilot (8-yr commitment) · Marines FY26 skill-based."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-4 p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-semibold text-zinc-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-5 text-emerald-300" }), " Pay & benefits"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-white/10 bg-white/[0.03] p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-widest text-zinc-500",
									children: "E-1 base pay"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xl font-bold text-zinc-100",
									children: ["$2,407", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-normal text-zinc-400",
										children: "/mo"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-zinc-500",
									children: "$2,226/mo for the first 4 months. Excludes BAH/BAS."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-white/10 bg-white/[0.03] p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-widest text-zinc-500",
									children: "Health"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xl font-bold text-zinc-100",
									children: "Tricare"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-zinc-500",
									children: "Full coverage, essentially zero premium."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-white/10 bg-white/[0.03] p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-widest text-zinc-500",
									children: "After service"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xl font-bold text-zinc-100",
									children: "GI Bill + VA loan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-zinc-500",
									children: "Education benefits and zero-down mortgage eligibility."
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-4 p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-semibold text-zinc-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-5 text-sky-300" }), " What to do first"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 space-y-2.5",
					children: [
						"Talk to an Army recruiter in Cincinnati. Be upfront about the epilepsy from minute one — it surfaces at pre-screen regardless, and leading with it saves everyone time.",
						"Bring full medical documentation — neurology records, EEG history, medication history, seizure history with dates.",
						"Ask the recruiter directly: “Given current epilepsy on the no-waiver list, is there any path here?” A straight recruiter will tell you the truth."
					].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 text-sm leading-relaxed text-zinc-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-6 shrink-0 items-center justify-center rounded-full border border-sky-400/40 bg-sky-400/10 text-xs font-bold text-sky-200",
							children: i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
					}, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-4 border-amber-400/30 bg-amber-950/20 p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-semibold text-amber-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "size-5 text-amber-300" }), " The bottom line"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-amber-100/80",
					children: "The map is complete and honest. Step 0 is the whole story: current epilepsy is on the 2026 no-waiver list, and MHS Genesis surfaces your history at pre-screen. The process ends at the medical gate — not after a fight, but at the front door. If the driver is money and stability, the levers that move are the ones already in motion: the job sprint, the gear sale, the unclaimed funds claim."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-zinc-500",
				children: "Unlisted · noindex · internal reference. Sources: USMEPCOM 2026 policy, AR 601-210, DFAS 2026 pay tables."
			})
		]
	});
}
//#endregion
export { EnlistmentMapPage as component };
