import { r as __exportAll } from "../_runtime.mjs";
import { Qt as require_jsx_runtime, Yt as require_compiler_runtime } from "./@portabletext/editor+[...].mjs";
import { r as hasLanguage, t as Refractor } from "./@sanity/ui+[...].mjs";
//#region node_modules/ui5/dist/LazyRefractor-CQ22IeXB.js
var LazyRefractor_CQ22IeXB_exports = /* @__PURE__ */ __exportAll({ default: () => LazyRefractor });
var import_compiler_runtime = require_compiler_runtime();
var import_jsx_runtime = require_jsx_runtime();
function LazyRefractor(t0) {
	let $ = (0, import_compiler_runtime.c)(5), { language, value } = t0;
	if (!hasLanguage(language)) {
		let t1;
		return $[0] === value ? t1 = $[1] : (t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: value }), $[0] = value, $[1] = t1), t1;
	}
	let t1;
	return $[2] !== language || $[3] !== value ? (t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Refractor, {
		inline: !0,
		language,
		value
	}), $[2] = language, $[3] = value, $[4] = t1) : t1 = $[4], t1;
}
//#endregion
export { LazyRefractor_CQ22IeXB_exports as t };
