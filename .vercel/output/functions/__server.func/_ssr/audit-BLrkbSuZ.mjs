import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { n as CtLabel, r as CtShell, t as CtHero } from "./ct-shell-C6BwOtWL.mjs";
import { C as LoaderCircle, K as ArrowRight, V as Check, g as PhoneCall, k as FileText, l as Search, t as X } from "../_libs/lucide-react.mjs";
import { t as identifyByEmail, u as trackCta } from "./segment-DegiKAyI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-BLrkbSuZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STRIPE_URL = "https://buy.stripe.com/4gMbJ0aaK259cbGd0zaMU02";
var CAL_URL = "https://cal.com/peele/audit-readout";
var LEAD_ENDPOINT = "https://formsubmit.co/ajax/steve@stevepeeleii.com";
var deliverables = [
	{
		icon: Search,
		title: "The teardown",
		body: "Every conversion leak on your site, named and shown — content, structure, calls to action, trust signals, mobile. Nothing vague, everything specific to your pages."
	},
	{
		icon: FileText,
		title: "The fix list",
		body: "Prioritized, in order. What to fix first, what moves the needle most, what can wait. You'll know exactly where the money is."
	},
	{
		icon: Check,
		title: "The reimagined concept",
		body: "A visual concept of what your key pages could look like — so you're not buying a report, you're seeing the future version of your site."
	},
	{
		icon: PhoneCall,
		title: "The readout call",
		body: "One hour, Monday or Tuesday. Plain English, your questions answered, no pitch. The audit stands on its own."
	}
];
var steps = [
	{
		n: "01",
		title: "Claim your audit",
		body: "Your name, email, and website. Thirty seconds."
	},
	{
		n: "02",
		title: "Pay the $99",
		body: "Card, two minutes. That locks your slot for this weekend's batch."
	},
	{
		n: "03",
		title: "Book your hour",
		body: "Right after payment you'll pick your readout time — Monday or Tuesday."
	},
	{
		n: "04",
		title: "We talk",
		body: "One hour. I walk you through the teardown, the fix list, and the concept. You decide what happens next."
	}
];
var faqs = [
	{
		q: "Do I need to prepare anything?",
		a: "No. Just your website URL. I'll find the rest."
	},
	{
		q: "What if my site is terrible?",
		a: "Good — that's where the biggest wins live. The worse the starting point, the more valuable the audit."
	},
	{
		q: "Does the $99 go toward a build?",
		a: "No, the audit stands alone. If we build something afterward, that's a separate conversation with separate pricing."
	},
	{
		q: "Why only this weekend?",
		a: "I'm taking on a few clients before year-end, then I'm buried in reorg work. Audits stop when that starts — this batch is it."
	}
];
function AuditModal({ open, onClose }) {
	const [step, setStep] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		website: "",
		notes: ""
	});
	const [sending, setSending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	if (!open) return null;
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const valid = form.name.trim().length > 1 && /.+@.+\..+/.test(form.email.trim()) && form.website.trim().length > 3;
	async function submitForm(e) {
		e.preventDefault();
		if (!valid || sending) return;
		setSending(true);
		setError(null);
		try {
			const res = await fetch(LEAD_ENDPOINT, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify({
					name: form.name.trim(),
					email: form.email.trim(),
					website: form.website.trim(),
					notes: form.notes.trim(),
					_subject: `New $99 audit signup — ${form.name.trim()}`,
					_template: "table"
				})
			});
			if (!res.ok) throw new Error(`lead capture failed (${res.status})`);
			trackCta("Audit details submitted", "audit modal", STRIPE_URL);
			identifyByEmail(form.email.trim(), {
				form: "audit",
				name: form.name.trim(),
				website: form.website.trim()
			});
			fetch("/api/funnel-notify?source=client", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					event: "audit_form",
					name: form.name.trim(),
					email: form.email.trim(),
					website: form.website.trim()
				})
			}).catch(() => {});
			setStep(2);
		} catch (err) {
			setError("Couldn't save your details — check your connection and try again.");
		} finally {
			setSending(false);
		}
	}
	const payUrl = `${STRIPE_URL}?prefilled_email=${encodeURIComponent(form.email.trim())}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			position: "fixed",
			inset: 0,
			zIndex: 120,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			background: "rgba(0,0,0,.7)",
			padding: 16
		},
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Claim your audit",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				width: "100%",
				maxWidth: 448,
				border: "1px solid var(--line)",
				background: "var(--panel)",
				padding: 28,
				maxHeight: "calc(100vh - 32px)",
				overflowY: "auto"
			},
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "flex-start",
					justifyContent: "space-between",
					gap: 16
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Weekend website audit — $99" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: {
						fontFamily: "'Big Shoulders Display',Inter,sans-serif",
						textTransform: "uppercase",
						fontWeight: 900,
						fontSize: 30,
						lineHeight: 1,
						marginTop: 10
					},
					children: step === 1 ? "Your details" : "Pay $99"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					"aria-label": "Close",
					style: {
						background: "none",
						border: "1px solid var(--line)",
						color: "var(--muted)",
						padding: 6,
						cursor: "pointer",
						display: "grid",
						placeItems: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				})]
			}), step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submitForm,
				className: "form",
				style: { marginTop: 24 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "audit-name",
						children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "audit-name",
							type: "text",
							autoComplete: "name",
							value: form.name,
							onChange: set("name"),
							placeholder: "Jane Smith"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "audit-email",
						children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "audit-email",
							type: "email",
							autoComplete: "email",
							value: form.email,
							onChange: set("email"),
							placeholder: "jane@company.com"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "audit-website",
						children: ["Website", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "audit-website",
							type: "text",
							autoComplete: "url",
							value: form.website,
							onChange: set("website"),
							placeholder: "company.com"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "audit-notes",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Anything bugging you about it? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: {
								textTransform: "none",
								letterSpacing: 0
							},
							children: "(optional)"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "audit-notes",
							rows: 3,
							value: form.notes,
							onChange: set("notes"),
							placeholder: "e.g. nobody fills out the contact form"
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "err",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: !valid || sending,
						className: "btn",
						style: {
							width: "100%",
							justifyContent: "center",
							opacity: !valid || sending ? .55 : 1
						},
						children: sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16 }), " Saving…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Continue to payment ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							textAlign: "center",
							fontSize: 12,
							color: "var(--muted)"
						},
						children: "No spam, ever. Your details are only used for the audit."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "form",
				style: { marginTop: 24 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "body dim",
						children: [
							"Thanks, ",
							form.name.trim().split(" ")[0],
							" — your details are saved. One last step: the $99 payment locks your slot for this weekend's batch."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: payUrl,
						target: "_blank",
						rel: "noreferrer",
						className: "btn",
						style: {
							width: "100%",
							justifyContent: "center"
						},
						onClick: () => trackCta("Pay $99 — audit", "audit modal", payUrl),
						children: ["Pay $99 — secure checkout ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							textAlign: "center",
							fontSize: 13,
							color: "var(--muted)",
							lineHeight: 1.7
						},
						children: "Right after payment you'll land on the booking page to pick your readout hour — Monday or Tuesday."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						style: {
							textAlign: "center",
							fontSize: 12,
							color: "var(--muted)",
							lineHeight: 1.7
						},
						children: [
							"Already paid and lost the booking page?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: CAL_URL,
								target: "_blank",
								rel: "noreferrer",
								style: { textDecoration: "underline" },
								children: "Book your hour here"
							}),
							"."
						]
					})
				]
			})]
		})
	});
}
function AuditPage() {
	const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
	const openModal = () => {
		trackCta("Claim your audit — $99", "audit page", "modal");
		setModalOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CtShell, {
		crumbs: [{
			label: "Home",
			to: "/"
		}, { label: "Audit" }],
		directLine: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CtHero, {
				file: "Weekend Website Audit",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["I'll tear your site down ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "and hand you the fix list." })] }),
				lede: "$99. I spend the weekend inside your website — every page, every click path — and Monday or Tuesday we spend an hour on exactly what I'd fix and why. Then you decide what happens next.",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn",
						onClick: openModal,
						children: ["Claim your audit — $99 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lede dim",
					style: { marginTop: 18 },
					children: "Details, payment, then pick your readout hour. That's the whole process."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "01",
							children: "What you walk away with"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["Not a report. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A plan." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cards c2 rev stag",
							children: deliverables.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "ck",
										style: {
											display: "flex",
											alignItems: "center",
											gap: 8
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(d.icon, {
											size: 16,
											color: "#FF4D00"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										style: { fontSize: 24 },
										children: d.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: d.body })
								]
							}, d.title))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "02",
							children: "How it works"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "shead",
							children: "Four steps. One weekend."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "tl rev",
							children: steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "when",
									children: s.n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.body })
							] }, s.n))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "03",
							children: "This batch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: [
								"I'm only running ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "a handful" }),
								" of these."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							children: "I'm taking on a few clients before the end of the year, then I'm heads-down in reorg work and audits stop. This batch is it."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "btnrow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								onClick: openModal,
								children: ["Claim your audit — $99 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
						n: "04",
						children: "Who"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "split rev",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Who it's for" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "body dim",
							children: "Local businesses, churches, logistics companies — anyone whose website isn't pulling its weight and wants to know exactly why."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Who I am" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "body dim",
							children: "Steve Peele II — growth marketing operator. I build websites that move numbers, not just look good."
						})] })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "05",
							children: "Fair questions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["Fair ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "questions." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cards c2 rev stag",
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: { fontSize: 24 },
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: f.a })]
							}, f.q))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "btnrow",
							style: { marginTop: 36 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								onClick: openModal,
								children: ["Claim your audit — $99 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
							})
						})
					]
				})
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditModal, {
			open: modalOpen,
			onClose: () => setModalOpen(false)
		})]
	});
}
//#endregion
export { AuditPage as component };
