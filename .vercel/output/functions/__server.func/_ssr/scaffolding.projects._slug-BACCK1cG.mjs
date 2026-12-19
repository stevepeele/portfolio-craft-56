import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as scaffoldingHead } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { n as getProject } from "./scaffolding-projects-C19_-u35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.projects._slug-BACCK1cG.js
var $$splitComponentImporter = () => import("./scaffolding.projects._slug-DjJbbeNv.mjs");
var title = "Scaffolding — Project | Steve Peele II";
var description = "Private reference: per-project documentation — repo, hosting, stack, status, Linear project. Unlisted.";
var Route = createFileRoute("/scaffolding/projects/$slug")({
	head: ({ params }) => {
		const p = getProject(params.slug);
		return scaffoldingHead(`/scaffolding/projects/${params.slug}`, p ? `Scaffolding — ${p.name} | Steve Peele II` : title, p ? `Private reference: ${p.name} — ${p.tagline}. Unlisted.` : description);
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
