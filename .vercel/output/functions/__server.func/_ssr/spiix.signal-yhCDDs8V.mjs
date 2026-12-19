import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { r as featuredRecommendations } from "./resume-DID_2fwW.mjs";
import { G as ArrowUpRight, K as ArrowRight, k as FileText } from "../_libs/lucide-react.mjs";
import { d as trackEmailCapture, m as trackSignalStart, t as identifyByEmail } from "./segment-DegiKAyI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as signalRequestSchema, r as unlockMonolith } from "./spiix-access-ByHwTHNp.mjs";
import { r as signalSubmissionSchema, t as deliverSignalToFormsubmit } from "./spiix-leads-B56Dv5M_.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BxWLtPn2.mjs";
import { t as useSpamGuard } from "./spam-guard-C3ZswXWu.mjs";
import { n as useServerFn, t as spiix_hero_default } from "./spiix-hero-B5QUgCSg.mjs";
import { n as FrameworkTable } from "./spiix-frameworks-Doko4sgG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.signal-yhCDDs8V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var recordSignalSubmission = createServerFn({ method: "POST" }).inputValidator((input) => signalSubmissionSchema.parse(input)).handler(createSsrRpc("9b9e82f89af2167e59409007284abc757f66362bc15c2d49c1cce52d7aa45503"));
var monolithChapters = [
	"Get the Signal — the framework",
	"The OS — the framework in operation",
	"The blueprint",
	"Velocity — the math of pipeline",
	"Signal — defining and reading the measure",
	"The engagement models",
	"Operator principles",
	"Glossary"
];
var monolithPreviews = [
	"Define the measure, read the constraint, choose an intervention, and check the result.",
	"Put the framework to work through owners, workflows, decision rights, and review cadence.",
	"Move from diagnostic to durable execution with explicit exit tests.",
	"Read pipeline in dollars per day. Model the trade-offs.",
	"Specify the unit, cohort, and time window before interpreting the reading.",
	"Choose diagnosis, ongoing operating judgment, or leadership development.",
	"Use decision rules that survive changing channels and tools.",
	"Agree on the denominator before debating the number."
];
function SignalPage() {
	const navigate = useNavigate();
	const record = useServerFn(recordSignalSubmission);
	const [data, setData] = (0, import_react.useState)({
		name: "",
		email: "",
		company: "",
		role: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [storageError, setStorageError] = (0, import_react.useState)("");
	const { isSpam, HoneypotField, getGuardFields } = useSpamGuard("spiix-signal");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "sx-signal-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "sx-signal-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: spiix_hero_default,
						alt: "Monolithic concrete tower"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sx-hero-grid" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spiix-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker sx-rise-1",
								children: "SPIIX / GET THE SIGNAL / THE FRAMEWORK"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sx-signal-mark sx-mark-stage",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sx-mark-reveal",
									children: "SPIIX"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "spiix-kicker",
									children: [
										"STRATEGIC",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"OPERATING SYSTEM"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "sx-mark-reveal",
								children: [
									"Get the",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Signal." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "sx-signal-promise sx-rise-2",
								children: [
									"Signal is the measure.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Get the Signal is how you read it and decide."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sx-section-narrative sx-rise-3",
								children: "A framework for founders and growth leaders: define the measure, read the constraint, choose the intervention, and check the result. The SPIIX OS gives those choices owners, workflows, and a review cadence. Growth Ladders brings the whole body of work together."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sx-actions sx-rise-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									className: "spiix-button",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#signal-access",
										children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#inside",
									className: "spiix-text-link",
									children: ["The framework & the whole ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sx-signal-spec sx-rise-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "08 CHAPTERS" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WORKED EXAMPLES" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ILLUSTRATED FRAMEWORKS" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF INCLUDED" })
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section sx-signal-proof",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "spiix-kicker",
						children: "BUILT FROM OPERATING EXPERIENCE / NOT BORROWED CERTAINTY"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-mini-stats",
						children: [
							["14+", "Years across SaaS, startups & technology"],
							["$350M+", "Annual pipeline exposure at NTT DATA/Nexient"],
							["5+", "Regions across global marketing integration"],
							["4", "Acquisition-related outcomes"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] }, value))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "inside",
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "sx-section-label",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								"THE FRAMEWORK / THE MECHANISM / THE WHOLE"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-heading",
							children: "Different names. Different jobs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-section-narrative",
							children: "Get the Signal is not another name for the book. It is the framework within it. The OS is how that framework becomes repeatable work."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkTable, {
							caption: "THE WORK / FOUR CLEAR DEFINITIONS",
							headings: ["Name", "Meaning"],
							rows: [
								["Signal", "A defined measure: what is counted, for which cohort, in what unit and window, and which decision it informs."],
								["Get the Signal", "The framework: define, observe, locate, decide, act, and read back."],
								["The OS", "The mechanism: owners, decision rights, workflows, tools, and review cadence that put the framework to work."],
								["Growth Ladders", "The entirety: the framework, operating system, ladders, playbooks, instruments, and principles — the SPIIX book."]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "sx-document-subhead",
							children: "Inside the SPIIX operating guide."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-section-narrative",
							children: "Growth Ladders is the SPIIX book — the framework, the operating system, and the ladders in one volume. The Operators Edition adds playbooks, role tracks, and the diagnostic."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-actions",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/growth-ladders",
								className: "spiix-text-link",
								children: ["Explore Growth Ladders ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-chapter-preview",
							children: monolithChapters.map((chapter, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", i + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: chapter }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: monolithPreviews[i] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
							] }, chapter))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sx-section-label",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: " " }),
							"THE OPERATOR / WHAT LEADERS SAY"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sx-testimonial-grid",
						children: featuredRecommendations.slice(0, 3).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sx-quote-mark",
								children: "“"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: item.quote }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.title })
						] }, item.name))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "signal-access",
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-gate-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "sx-section-label",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								"GET THE SIGNAL / INSTANT ACCESS"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "sx-heading",
							children: [
								"Use the framework.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Read Growth Ladders."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-section-narrative",
							children: "Start with Get the Signal, see how the OS puts it to work, and read Growth Ladders — the SPIIX book. Use the live instruments and download that guide. Growth Ladders has its own book and reading path."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-document-stamp",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"GROWTH LADDERS / THE SPIIX BOOK",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"STEVE PEELE II / SPIIX"
							] })]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "sx-intake-panel sx-clip",
						noValidate: true,
						onSubmit: (event) => {
							event.preventDefault();
							if (isSpam()) return;
							const parsed = signalRequestSchema.safeParse(data);
							if (!parsed.success) {
								setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
								return;
							}
							setErrors({});
							trackEmailCapture("get-the-signal", "spiix/signal");
							trackSignalStart("spiix/signal");
							identifyByEmail(parsed.data.email, {
								form: "get-the-signal",
								name: parsed.data.name,
								company: parsed.data.company,
								role: parsed.data.role
							});
							const submission = {
								...parsed.data,
								id: crypto.randomUUID(),
								pageUrl: window.location.href,
								pageName: document.title,
								...getGuardFields()
							};
							deliverSignalToFormsubmit(submission);
							record({ data: submission }).then((result) => {
								if (!result.stored) record({ data: submission }).catch(() => {});
							}).catch(() => {
								record({ data: submission }).catch(() => {});
							});
							if (!unlockMonolith()) {
								setStorageError("Allow browser storage to save your access, then try again.");
								return;
							}
							navigate({ to: "/growth-ladders" });
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "spiix-kicker",
								children: "YOUR CONTEXT / FOUR DETAILS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneypotField, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sx-intake-fields",
								children: [
									"name",
									"email",
									"company",
									"role"
								].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "spiix-field",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: `signal-${key}`,
											children: key
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `signal-${key}`,
											value: data[key],
											type: key === "email" ? "email" : "text",
											autoComplete: key === "email" ? "email" : key === "name" ? "name" : key === "company" ? "organization" : "organization-title",
											required: true,
											maxLength: key === "email" ? 254 : key === "company" ? 120 : 100,
											"aria-invalid": Boolean(errors[key]),
											"aria-describedby": errors[key] ? `signal-error-${key}` : void 0,
											onChange: (e) => setData({
												...data,
												[key]: e.target.value
											})
										}),
										errors[key] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											id: `signal-error-${key}`,
											className: "sx-intake-error",
											children: errors[key]
										})
									]
								}, key))
							}),
							Object.keys(errors).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "sx-intake-error",
								children: "Complete the four details to open the guide."
							}),
							storageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "sx-intake-error",
								children: storageError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								className: "spiix-button",
								children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sx-footnote",
								children: "Access is saved on this browser only. Your details are sent through FormSubmit for email delivery to Steve and recorded for follow-up. This is a local access step, not a private document vault."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix/connect",
								className: "spiix-text-link",
								children: "Start a conversation instead →"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-signal-faq",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sx-section-label",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "04" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
							"BEFORE YOU OPEN IT"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "sx-heading",
						children: "Clear expectations."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
						["Who is this for?", "Founders, growth leaders, and operators who need commercial decisions to connect to execution. The frameworks apply across motions; the right intervention depends on your context."],
						["Is this a course or a sales deck?", "Neither. Get the Signal is a decision framework. The OS puts it into operation. Growth Ladders contains the full body of work. Engagement models are covered, with no obligation to engage."],
						["Do the models predict my results?", "No. Every worked example is hypothetical. Instruments label the baseline, units, and assumptions. Use them to pressure-test a decision, then validate it with your own cohorts and economics."],
						["What happens to my details?", "Your name, email, company, and role are sent through FormSubmit for email delivery to Steve and recorded for follow-up. Reading access is instant, even if delivery is delayed. Only the access flag is saved in your browser."],
						["Can I keep a copy?", "Yes. Once inside, download the Growth Ladders PDF with the current instrument readings. A print-ready version is also available. Access on another browser requires this short step again."]
					].map(([question, answer]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [question, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: answer })] }, question)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "spiix-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spiix-wrap sx-direct-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "THE NEXT DECISION / START HERE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Activity is easy.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Useful output isn’t."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "spiix-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#signal-access",
									children: ["GET THE SIGNAL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/spiix",
								className: "spiix-text-link",
								children: "← Back to SPIIX"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { SignalPage as component };
