import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as profile } from "./resume-DID_2fwW.mjs";
import { K as ArrowRight, q as ArrowLeft, x as Mail } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as signalRequestSchema } from "./spiix-access-ByHwTHNp.mjs";
import { t as useSpamGuard } from "./spam-guard-C3ZswXWu.mjs";
import { n as SpiixPageHead } from "./spiix-page-D6E8CoCr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix.connect-ww7IXtFi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var steps = [
	"Identify",
	"Situation",
	"Constraint",
	"Stage",
	"Connect"
];
function ConnectPage() {
	const [step, setStep] = (0, import_react.useState)(1), [data, setData] = (0, import_react.useState)({
		name: "",
		company: "",
		role: "",
		email: "",
		need: "",
		context: "",
		cadence: ""
	}), [done, setDone] = (0, import_react.useState)(false), [error, setError] = (0, import_react.useState)("");
	const { isSpam, HoneypotField } = useSpamGuard("spiix-connect");
	const set = (key, value) => setData((previous) => ({
		...previous,
		[key]: value
	}));
	const brief = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\nRole: ${data.role}\nSituation: ${data.need}\nConstraint: ${data.context}\nStage: ${data.cadence}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpiixPageHead, {
		code: "/ SIGNAL REQUEST / FIVE STEPS",
		title: "Start the conversation.",
		copy: "Start with the commercial goal and the constraint. Five short steps prepare the context for a direct conversation."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "spiix-section sx-intake-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spiix-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sx-contact-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${profile.email}`,
							children: ["DIRECT LINE / ", profile.email]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${profile.phone.replace(/\./g, "")}`,
							children: ["PHONE / ", profile.phone]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: profile.booking,
							target: "_blank",
							rel: "noreferrer",
							children: "BOOK DIRECTLY / meet.stevepeeleii.com →"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "sx-intake-panel sx-clip",
					onSubmit: (event) => {
						event.preventDefault();
						if (isSpam()) return;
						const parsed = signalRequestSchema.safeParse(data);
						if (!parsed.success) {
							setError(parsed.error.issues[0]?.message ?? "Check your details.");
							return;
						}
						setError("");
						if (step < 5) setStep(step + 1);
						else setDone(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneypotField, {}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-kicker",
							children: "/ READY TO CONNECT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The context is ready." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "spiix-lede",
							children: "Nothing has been sent or stored. Send your prepared brief to Steve or request a conversation directly."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "spiix-button",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `mailto:${profile.email}?subject=${encodeURIComponent(`SPIIX inquiry — ${data.company || data.name}`)}&body=${encodeURIComponent(brief)}`,
								children: ["Send the brief ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {})]
							})
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-modeler-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "spiix-kicker",
								children: [
									"STEP ",
									step,
									" / 5 — ",
									steps[step - 1]
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "spiix-kicker",
								children: [step * 20, "% COMPLETE"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "spiix-progress",
							role: "progressbar",
							"aria-label": "Intake progress",
							"aria-valuenow": step * 20,
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${step * 20}%` } })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-intake-indicators",
							children: steps.map((name, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: index + 1 === step ? "is-active" : index + 1 < step ? "is-done" : "",
								"aria-current": index + 1 === step ? "step" : void 0,
								children: [
									"0",
									index + 1,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: name })
								]
							}, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "sx-intake-title",
							children: steps[step - 1]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sx-intake-fields",
							children: [
								"name",
								"company",
								"role",
								"email"
							].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "spiix-field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: `intake-${key}`,
									children: key
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: `intake-${key}`,
									type: key === "email" ? "email" : "text",
									autoComplete: key === "name" ? "name" : key === "email" ? "email" : key === "company" ? "organization" : "organization-title",
									required: true,
									maxLength: key === "email" ? 254 : key === "company" ? 120 : 100,
									value: data[key],
									onChange: (event) => set(key, event.target.value)
								})]
							}, key))
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spiix-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "intake-need",
								children: "What are you building toward?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "intake-need",
								rows: 5,
								maxLength: 1e3,
								value: data.need,
								onChange: (event) => set("need", event.target.value)
							})]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spiix-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "intake-context",
								children: "What is getting in the way?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "intake-context",
								rows: 5,
								maxLength: 1e3,
								value: data.context,
								onChange: (event) => set("context", event.target.value)
							})]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spiix-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "intake-stage",
								children: "Where are you in the process?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "intake-stage",
								maxLength: 200,
								value: data.cadence,
								onChange: (event) => set("cadence", event.target.value)
							})]
						}),
						step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "sx-intake-review",
							children: brief
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sx-intake-error",
							role: "alert",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sx-intake-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "ghost",
								className: "spiix-button spiix-button-outline",
								disabled: step === 1,
								onClick: () => setStep(step - 1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								className: "spiix-button",
								children: [step === 5 ? "Prepare request" : "Continue", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})]
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "sx-intake-skip",
					children: [
						"Prefer to skip the form? ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: profile.booking,
							target: "_blank",
							rel: "noreferrer",
							children: "Request a conversation directly"
						}),
						" or ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/spiix/compare",
							children: "browse the engagements."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "sx-intake-skip",
					children: ["Still deciding? A decoded copy of transmission TX.07 — the unlisted anatomy of an engagement — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/spiix/signal-report",
						children: "lives here."
					})]
				})
			]
		})
	})] });
}
//#endregion
export { ConnectPage as component };
