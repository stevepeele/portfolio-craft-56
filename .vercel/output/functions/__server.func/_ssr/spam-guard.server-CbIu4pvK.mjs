import { n as getRequestIP$1 } from "./request-response-BhtOCnD0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spam-guard.server-CbIu4pvK.js
/**
* Server-side spam validation for public lead forms (PLX-76).
*
* Mirrors the client-side useSpamGuard checks independently of the browser:
* a bot POSTing directly to the server fn bypasses all client guards, so the
* backend re-verifies the honeypot, the time-to-submit, and a per-IP rate
* limit before anything is stored.
*
* Rejections are silent (return { stored: false }, never throw) so automated
* submitters can't distinguish a block from a success. No CAPTCHA — zero
* friction for humans stays the rule.
*/
/** Minimum ms between form mount and submit. Below this = bot. */
var MIN_FILL_MS = 3e3;
/** Submissions claiming an older mount than this are stale/replayed. */
var MAX_AGE_MS = 864e5;
/** Sliding window for the per-IP rate limit. */
var WINDOW_MS = 6e5;
/** Max submissions per IP per form within the window. */
var MAX_PER_WINDOW = 5;
var buckets = /* @__PURE__ */ new Map();
/** Returns true when the submission looks like spam and must be dropped. */
function serverSpamCheck(input, formId) {
	if ((input.honeypot ?? "").trim() !== "") return true;
	const started = input.formStartedAt;
	const now = Date.now();
	if (typeof started !== "number" || !Number.isFinite(started) || started > now || now - started < MIN_FILL_MS || now - started > MAX_AGE_MS) return true;
	const key = `${formId}:${getRequestIP$1({ xForwardedFor: true }) ?? "unknown"}`;
	const times = (buckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
	if (times.length >= MAX_PER_WINDOW) return true;
	times.push(now);
	buckets.set(key, times);
	return false;
}
//#endregion
export { serverSpamCheck as t };
