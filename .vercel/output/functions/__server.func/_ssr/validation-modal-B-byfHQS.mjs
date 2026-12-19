import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { o as Stamp } from "../_libs/lucide-react.mjs";
import { i as statusLog, n as hackingApps, r as hackingProgress, t as buildQueue } from "./hacking-BRQbUKMw.mjs";
import { a as DialogHeader, i as DialogDescription, n as DialogClose, o as DialogTitle, r as DialogContent, t as Dialog } from "./dialog-B6MduWju.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/validation-modal-B-byfHQS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEEN_KEY = "validation-modal-seen";
function getCounts() {
	return {
		live: hackingApps.filter((a) => a.status === "live").length,
		shipped: buildQueue.filter((q) => q.status === "shipped").length,
		logEntries: statusLog.length,
		milestones: hackingProgress.length
	};
}
function ValidationModal({ open, onOpenChange }) {
	const counts = getCounts();
	const stats = [
		{
			value: counts.live,
			label: "live on the bench"
		},
		{
			value: counts.shipped,
			label: "shipped from the queue"
		},
		{
			value: counts.logEntries,
			label: "entries in the build log"
		},
		{
			value: counts.milestones,
			label: "progress milestones"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Building / The receipt"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
							className: "mt-3 font-display text-3xl font-bold",
							children: ["It's real. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "All of it."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "text-base",
							children: "You read the log. Here's the tally."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-3 py-2",
					children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-surface px-4 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl font-bold text-foreground",
							children: s.value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: s.label
						})]
					}, s.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 border-t border-border/60 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"content ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/60",
								children: "→"
							}),
							" fabric",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/60",
								children: "→"
							}),
							" scaffolding",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/60",
								children: "→"
							}),
							" built",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/60",
								children: "→"
							}),
							" community."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"The weird part? None of this was supposed to line up.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: "It did."
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end pt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: "btn-primary inline-flex items-center gap-2",
						children: "Back to the bench"
					})
				})
			]
		})
	});
}
function ValidationBeat() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl px-5 py-20 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Building / The receipt"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 text-3xl font-bold sm:text-4xl",
					children: ["Still here? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "Run the validation."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-4 max-w-xl text-muted-foreground",
					children: "The apps are live, the log is the proof, and the whole stack adds up. One tap — I'll show you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpen(true),
					className: "btn-primary mt-8 inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stamp, {
						className: "size-4",
						"aria-hidden": "true"
					}), "Validate the work"]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationModal, {
		open,
		onOpenChange: setOpen
	})] });
}
/**
* Drop at the bottom of /hacking/progress. Opens the validation modal once
* per session when the visitor reaches the end of the build board —
* the milestone moment: you read the whole thing, here's what it means.
*/
function ValidationAutoOpen() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const sentinelRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (window.sessionStorage.getItem(SEEN_KEY)) return;
		const el = sentinelRef.current;
		if (!el) return;
		const observer = new IntersectionObserver((entries) => {
			if (entries[0]?.isIntersecting) {
				window.sessionStorage.setItem(SEEN_KEY, "1");
				setOpen(true);
				observer.disconnect();
			}
		}, { threshold: .5 });
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: sentinelRef,
		"aria-hidden": "true",
		className: "h-px"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationModal, {
		open,
		onOpenChange: setOpen
	})] });
}
//#endregion
export { ValidationBeat as n, ValidationAutoOpen as t };
