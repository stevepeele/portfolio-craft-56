import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { D as FlaskConical } from "../_libs/lucide-react.mjs";
import { r as BuildingShell, t as BuildingHero } from "./building-shell-DMOsNG54.mjs";
import { n as ValidationBeat } from "./validation-modal-B-byfHQS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hacking.smart-access-DK776UKy.js
var import_jsx_runtime = require_jsx_runtime();
function SmartAccessPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingShell, {
		crumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Building",
				to: "/hacking"
			},
			{ label: "Smart Access" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingHero, {
				file: "05 / Building — Smart Access",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Smart ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Access." })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk first",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ecard rev",
						style: { textAlign: "center" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
								size: 36,
								color: "#FF4D00",
								"aria-hidden": "true",
								style: { margin: "0 auto" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Still on the workbench." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								style: {
									maxWidth: 560,
									margin: "10px auto 0"
								},
								children: [
									"Nothing public to try yet. The",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/hacking/whats-next",
										style: {
											color: "var(--text)",
											textDecoration: "underline",
											textUnderlineOffset: 4
										},
										children: "build queue"
									}),
									" ",
									"shows where it sits."
								]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidationBeat, {})
		] })
	});
}
//#endregion
export { SmartAccessPage as component };
