import { t as Sc } from "../_libs/posthog-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/segment-DegiKAyI.js
/**
* SPIIX standard PostHog module for bundled apps (SPIIX-1227, 2026-11-09).
* Same contract as spiix-posthog.js, for apps that already depend on posthog-js
* (Vite / Next). PostHog project 613918 is the single pipe. No Segment, no GA tags.
*
* Usage:
*   import { initSpiix, spiixTrack, spiixIdentify } from "./spiix-posthog";
*   initSpiix({ key: import.meta.env.VITE_POSTHOG_KEY ?? "<public project key>",
*               property_id: "product.stampd", brand: "product", surface: "web",
*               person_profiles: "always", autocapture: false });
*
* The key is a public client key. It may be inlined as a fallback so a missing
* env var can never ship a placeholder or silently kill analytics again
* (the panlabs.io %VITE_POSTHOG_KEY% failure mode, 2026-10-24 to 2026-11-09).
*/
var TAXONOMY_VERSION = "1.1.0";
var UTM_KEYS = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_term",
	"utm_content"
];
var CLICK_IDS = [
	"gclid",
	"fbclid",
	"msclkid",
	"ttclid",
	"li_fat_id"
];
var ESTATE_HOSTS = /(stevepeeleii\.com|panlabs\.io|heybinsly\.lol)$/;
var attrFirst = {};
var attrLast = {};
var cfgRef = null;
var initialized = false;
function detectEnv(cfg) {
	if (cfg.env) return cfg.env;
	if (typeof window === "undefined") return "server";
	const host = window.location.hostname;
	if (host === "localhost" || host === "127.0.0.1" || host === "::1") return "development";
	if (/\.vercel\.app$/.test(host)) return "preview";
	if (/preview|staging/.test(host)) return "preview";
	return "production";
}
function cookieDomain() {
	const host = window.location.hostname;
	if (/stevepeeleii\.com$/.test(host)) return ".stevepeeleii.com";
	if (/panlabs\.io$/.test(host)) return ".panlabs.io";
	return null;
}
function setCookie(name, value, days) {
	const d = /* @__PURE__ */ new Date();
	d.setTime(d.getTime() + days * 864e5);
	let s = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`;
	const dom = cookieDomain();
	if (dom) s += `;domain=${dom}`;
	if (window.location.protocol === "https:") s += ";Secure";
	document.cookie = s;
}
function getCookie(name) {
	const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
	return m ? decodeURIComponent(m[1]) : null;
}
function touchType(t) {
	if (t.utm_medium === "cpc" || t.gclid || t.fbclid || t.msclkid) return "paid";
	if (t.utm_medium === "email") return "email";
	if (t.utm_medium === "social" || /facebook|instagram|linkedin|twitter|x\.com|tiktok/.test(t.referring_domain || "")) return "social";
	if (t.utm_medium === "organic" || /google|bing|duckduckgo/.test(t.referring_domain || "")) return "organic";
	if (t.referring_domain && !window.location.hostname.includes(t.referring_domain)) return "referral";
	return "direct";
}
function currentTouch() {
	const q = new URLSearchParams(window.location.search);
	const t = {};
	UTM_KEYS.forEach((k) => {
		const v = q.get(k);
		if (v) t[k] = v.toLowerCase();
	});
	CLICK_IDS.forEach((k) => {
		const v = q.get(k);
		if (v) t[k] = v;
	});
	let refDomain = "";
	try {
		refDomain = document.referrer ? new URL(document.referrer).hostname : "";
	} catch {}
	t.referrer = document.referrer || "";
	t.referring_domain = refDomain;
	t.landing_page = window.location.origin + window.location.pathname;
	t.landing_path = window.location.pathname;
	t.touch_timestamp = (/* @__PURE__ */ new Date()).toISOString();
	t.touch_type = touchType(t);
	return t;
}
function loadAttribution() {
	let stored = {};
	try {
		const raw = getCookie("spiix_attr") || window.localStorage.getItem("spiix_attr");
		if (raw) stored = JSON.parse(raw);
	} catch {}
	const touch = currentTouch();
	const isNewSession = !window.sessionStorage.getItem("spiix_session");
	try {
		window.sessionStorage.setItem("spiix_session", "1");
	} catch {}
	if (!stored.first) stored.first = touch;
	if (isNewSession || touch.utm_source || touch.gclid || touch.fbclid) stored.last = touch;
	if (!stored.last) stored.last = touch;
	attrFirst = stored.first;
	attrLast = stored.last;
	const raw = JSON.stringify(stored);
	try {
		setCookie("spiix_attr", raw, 365);
	} catch {}
	try {
		window.localStorage.setItem("spiix_attr", raw);
	} catch {}
}
function flatten(prefix, obj) {
	const out = {};
	Object.keys(obj || {}).forEach((k) => {
		out[prefix + k] = obj[k];
	});
	return out;
}
function initSpiix(cfg) {
	if (initialized || typeof window === "undefined") return initialized;
	cfgRef = cfg;
	const env = detectEnv(cfg);
	if (env !== "production" || !cfg.key || cfg.key.startsWith("%")) return false;
	loadAttribution();
	const appId = cfg.property_id.split(".").pop() || "";
	Sc.init(cfg.key, {
		api_host: cfg.api_host || "https://us.i.posthog.com",
		capture_pageview: false,
		capture_pageleave: true,
		autocapture: !!cfg.autocapture,
		person_profiles: cfg.person_profiles || "identified_only",
		persistence: "localStorage+cookie"
	});
	Sc.register({
		org: "spiix",
		brand: cfg.brand,
		property_id: cfg.property_id,
		surface: cfg.surface || "web",
		env,
		taxonomy_version: TAXONOMY_VERSION,
		app_id: appId,
		attribution_first: attrFirst,
		attribution_last: attrLast,
		...flatten("attr_first_", attrFirst),
		...flatten("attr_last_", attrLast)
	});
	try {
		const inbound = new URLSearchParams(window.location.search).get("ph_did");
		const cur = Sc.get_distinct_id();
		if (inbound && cur && cur !== inbound) Sc.identify(inbound, {}, {});
	} catch {}
	let lastUrl = window.location.href;
	const pv = () => spiixPageview();
	const routeChanged = () => {
		if (window.location.href !== lastUrl) {
			lastUrl = window.location.href;
			pv();
		}
	};
	["pushState", "replaceState"].forEach((m) => {
		const orig = history[m];
		history[m] = function(...args) {
			const r = orig.apply(this, args);
			setTimeout(routeChanged, 0);
			return r;
		};
	});
	window.addEventListener("popstate", routeChanged);
	window.addEventListener("hashchange", routeChanged);
	document.addEventListener("click", (ev) => {
		const a = ev.target?.closest?.("a[href]");
		if (!a) return;
		const next = spiixDecorate(a.getAttribute("href") || "");
		if (next && next !== a.getAttribute("href")) a.setAttribute("href", next);
	}, true);
	initialized = true;
	pv();
	return true;
}
function spiixPageview(extra) {
	if (!initialized) return;
	Sc.capture("$pageview", {
		$current_url: window.location.href,
		title: document.title,
		attribution_first: attrFirst,
		attribution_last: attrLast,
		...extra || {}
	});
}
function spiixTrack(name, props) {
	if (!initialized) return;
	Sc.capture(name, {
		attribution_first: attrFirst,
		attribution_last: attrLast,
		...props || {}
	});
}
function spiixIdentify(userId, traits) {
	if (!initialized || !userId) return;
	try {
		const anon = Sc.get_distinct_id();
		if (anon && anon !== userId) try {
			Sc.alias(userId, anon);
		} catch {}
		Sc.identify(userId, traits || {}, {
			initial_utm_source: attrFirst.utm_source || null,
			initial_utm_campaign: attrFirst.utm_campaign || null,
			initial_utm_medium: attrFirst.utm_medium || null,
			initial_referring_domain: attrFirst.referring_domain || null,
			initial_landing_page: attrFirst.landing_page || null,
			first_seen_at: attrFirst.touch_timestamp || (/* @__PURE__ */ new Date()).toISOString(),
			first_property_id: cfgRef?.property_id || ""
		});
	} catch {}
}
function spiixDecorate(url) {
	try {
		const u = new URL(url, window.location.href);
		if (u.hostname === window.location.hostname) return url;
		if (!ESTATE_HOSTS.test(u.hostname)) return url;
		const did = Sc.get_distinct_id();
		if (did && !u.searchParams.get("ph_did")) u.searchParams.set("ph_did", did);
		return u.toString();
	} catch {
		return url;
	}
}
function spiixDistinctId() {
	try {
		return Sc.get_distinct_id();
	} catch {
		return null;
	}
}
/**
* Analytics event API for the main site (SPIIX-1227, 2026-11-09).
*
* This module used to be the Segment wrapper (core-ajs). Segment is out of
* the critical path by Steve's decision: PostHog project 613918 is the single
* pipe, initialized once at the app root via the standard module
* (src/lib/spiix-posthog.ts, initSpiix). No Segment client code loads or
* initializes on this property anymore; the vendored core-ajs bundle is
* unreferenced and ships nothing.
*
* The exported signatures are preserved so existing call sites keep working;
* every helper now routes to PostHog through the standard module, which
* attaches org / brand / property_id / surface / env / taxonomy_version and
* the first and last touch attribution snapshots to every event.
*
* Usage:
*   import { track } from "@/lib/segment";
*   track("CTA Clicked", { cta: "Try Stampd", location: "hacking/stampd hero" });
*/
/** SHA-256 hex of the lowercase email. The only form an email may take as a userId. */
async function hashEmail(email) {
	const data = new TextEncoder().encode(email.trim().toLowerCase());
	const digest = await crypto.subtle.digest("SHA-256", data);
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function markIdentified() {
	try {
		sessionStorage.setItem("spiix_identified", "1");
	} catch {}
}
/** Named page view helper. Plain route pageviews are captured by the standard module. */
function segmentPage(name, props) {
	if (name) spiixTrack("Page Viewed", {
		name,
		...props || {}
	});
}
/** Track a custom event (taxonomy: past tense, Title Case). */
function track(event, props) {
	spiixTrack(event, props);
}
/**
* Identify from an email capture or signup form: userId is the SHA-256 hash
* of the lowercase email, never the raw email.
*/
async function identifyByEmail(email, traits) {
	const cleaned = email.trim().toLowerCase();
	if (!cleaned.includes("@")) return;
	spiixIdentify(await hashEmail(cleaned), {
		email: cleaned,
		...traits || {}
	});
	markIdentified();
}
/** Fire when a "try it" / primary CTA is clicked. */
function trackCta(cta, location, destination) {
	track("CTA Clicked", {
		cta,
		location,
		destination
	});
}
/** Fire on email captures (newsletter, waitlists, lead forms). */
function trackEmailCapture(form, location) {
	track("Email Captured", {
		form,
		location
	});
}
/** Fire when someone starts the SPIIX signal flow. */
function trackSignalStart(location) {
	track("Signal Flow Started", { location });
}
/** Fire on /sprint booking CTA clicks. */
function trackSprintCta(cta, section, destination) {
	track("Sprint CTA Clicked", {
		cta,
		section,
		destination
	});
}
/** Fire on /faith booking CTA clicks. */
function trackFaithCta(cta, section, destination) {
	track("Faith CTA Clicked", {
		cta,
		section,
		destination
	});
}
/** Fire once when a money page's price section scrolls into view (funnel: view → pricing → CTA). */
function trackPricingViewed(page, price) {
	track("Pricing Viewed", {
		page,
		price
	});
}
//#endregion
export { spiixDistinctId as a, spiixTrack as c, trackEmailCapture as d, trackFaithCta as f, trackSprintCta as h, spiixDecorate as i, track as l, trackSignalStart as m, initSpiix as n, spiixIdentify as o, trackPricingViewed as p, segmentPage as r, spiixPageview as s, identifyByEmail as t, trackCta as u };
