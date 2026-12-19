import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preview._slug-CYo30SoF.js
var $$splitComponentImporter = () => import("./preview._slug-C1lEGHfK.mjs");
var Route = createFileRoute("/preview/$slug")({
	head: () => ({ meta: [{
		name: "robots",
		content: "noindex, nofollow"
	}, { title: "Draft Preview" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
