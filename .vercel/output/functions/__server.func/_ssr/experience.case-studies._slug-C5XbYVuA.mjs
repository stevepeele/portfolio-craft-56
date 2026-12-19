import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { t as Route } from "./experience.case-studies._slug-Cn3M0DXr.mjs";
import { r as CaseStudyView } from "./case-study-CxDhtmVu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experience.case-studies._slug-C5XbYVuA.js
var import_jsx_runtime = require_jsx_runtime();
function CaseStudyRoute() {
	const { study, prev, next } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseStudyView, {
		study,
		prev,
		next
	});
}
//#endregion
export { CaseStudyRoute as component };
