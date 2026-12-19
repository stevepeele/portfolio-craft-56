import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spam-guard-C3ZswXWu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Spam hardening for public forms — honeypot + time-based checks.
* Zero friction for humans, no CAPTCHA. Bots fill the honeypot or
* submit impossibly fast; both get silently rejected.
*/
/** Minimum seconds a human takes to fill a form. Below this = bot. */
var MIN_FILL_SECONDS = 3;
/** Maximum submissions per form per session before rate-limiting kicks in. */
var MAX_SUBMISSIONS = 5;
function useSpamGuard(formId) {
	const mountedAt = (0, import_react.useRef)(Date.now());
	const [honeypot, setHoneypot] = (0, import_react.useState)("");
	/**
	* Returns true if the submission looks like spam.
	* Call at the top of your onSubmit, before any validation or sending.
	*/
	function isSpam() {
		if (honeypot.trim() !== "") return true;
		if ((Date.now() - mountedAt.current) / 1e3 < MIN_FILL_SECONDS) return true;
		try {
			const key = `sg_count_${formId}`;
			const count = parseInt(sessionStorage.getItem(key) || "0", 10);
			if (count >= MAX_SUBMISSIONS) return true;
			sessionStorage.setItem(key, String(count + 1));
		} catch {}
		return false;
	}
	/**
	* Guard payload for the server-side check. Spread into the server fn data
	* so the backend can enforce the honeypot + time checks independently
	* of the client (PLX-76).
	*/
	function getGuardFields() {
		return {
			honeypot: honeypot.trim(),
			formStartedAt: mountedAt.current
		};
	}
	/** Render this inside your <form>. Invisible to humans, irresistible to bots. */
	function HoneypotField() {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			style: {
				position: "absolute",
				left: "-9999px",
				top: "auto",
				width: "1px",
				height: "1px",
				overflow: "hidden"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: `${formId}-website`,
				children: ["Website", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: `${formId}-website`,
					name: "website",
					type: "text",
					tabIndex: -1,
					autoComplete: "off",
					value: honeypot,
					onChange: (e) => setHoneypot(e.target.value)
				})]
			})
		});
	}
	return {
		isSpam,
		HoneypotField,
		getGuardFields
	};
}
//#endregion
export { useSpamGuard as t };
