import { Z as notFound, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { r as getCaseStudy, t as caseNeighbors } from "./case-studies-B7r9FEUZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experience.case-studies._slug-Cn3M0DXr.js
var $$splitNotFoundComponentImporter = () => import("./experience.case-studies._slug-C3yYy45o.mjs");
var $$splitComponentImporter = () => import("./experience.case-studies._slug-C5XbYVuA.mjs");
var Route = createFileRoute("/experience/case-studies/$slug")({
	loader: ({ params }) => {
		const study = getCaseStudy(params.slug);
		if (!study) throw notFound();
		return {
			study,
			...caseNeighbors(params.slug)
		};
	},
	head: ({ loaderData }) => {
		const study = loaderData?.study;
		const title = study ? `Case Study: ${study.company} | Steve Peele II` : "Case Study | Steve Peele II";
		const description = study ? `${study.company} — ${study.role}, ${study.period}. ${study.headline}. ${study.lede}` : "Case study from Steve Peele II's career in growth marketing and marketing operations.";
		return {
			meta: [
				{ title },
				{
					name: "description",
					content: description
				},
				{
					property: "og:title",
					content: title
				},
				{
					property: "og:description",
					content: description
				},
				{
					property: "og:type",
					content: "article"
				},
				{
					name: "twitter:card",
					content: "summary_large_image"
				}
			],
			links: [{
				rel: "canonical",
				href: `https://stevepeeleii.com/experience/case-studies/${study?.slug ?? ""}`
			}, CORE_FONT_LINK]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
