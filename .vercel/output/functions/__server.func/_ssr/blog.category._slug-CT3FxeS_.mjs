import { J as redirect, Z as notFound, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { E as wordCountFromText, T as tidyExcerpt, h as getCategoryBySlug, m as getBlogCards, p as getAllCategories, u as fallbackExcerpt, x as readingMinutes } from "./external-writing-my2pY_qi.mjs";
import { n as clampArchivePage, r as parseArchivePage, t as archivePageCount } from "./blog-archive-CQR1vWe-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog.category._slug-CT3FxeS_.js
var $$splitNotFoundComponentImporter = () => import("./blog.category._slug-KYBPvgwL.mjs");
var $$splitComponentImporter = () => import("./blog.category._slug-DDcwnuLz.mjs");
var Route = createFileRoute("/blog/category/$slug")({
	validateSearch: (search) => {
		const page = parseArchivePage(search["page"]);
		return page > 1 ? { page } : {};
	},
	loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
	loader: async ({ params, deps }) => {
		const [category, cards, allCategories] = await Promise.all([
			getCategoryBySlug(params.slug),
			getBlogCards(),
			getAllCategories()
		]);
		if (!category) throw notFound();
		const stats = new Map(cards.map((c) => [c._id, {
			minutes: readingMinutes(c.wordCount ?? wordCountFromText(c.bodyText ?? "")),
			displayExcerpt: tidyExcerpt(c.excerpt ?? fallbackExcerpt(c.bodyText ?? ""))
		}]));
		const posts = category.posts.map((p) => ({
			...p,
			minutes: stats.get(p._id)?.minutes ?? 0,
			displayExcerpt: stats.get(p._id)?.displayExcerpt ?? p.excerpt ?? ""
		}));
		const pageCount = archivePageCount(posts.length);
		const page = clampArchivePage(deps.page, pageCount);
		if (deps.page !== page) throw redirect({
			to: "/blog/category/$slug",
			params: { slug: params.slug },
			search: page > 1 ? { page } : {}
		});
		return {
			category: {
				...category,
				posts
			},
			allCategories
		};
	},
	head: ({ loaderData, params, match }) => {
		const category = loaderData?.category;
		const page = match.search.page ?? 1;
		const title = category ? `${category.name} — Blog | Steve Peele II` : "Category — Blog | Steve Peele II";
		return {
			meta: [
				{ title },
				{
					name: "description",
					content: category?.description || `Articles in ${category?.name || "this category"}.`
				},
				{
					property: "og:title",
					content: title
				},
				{
					property: "og:type",
					content: "website"
				}
			],
			links: [{
				rel: "canonical",
				href: page > 1 ? `https://stevepeeleii.com/blog/category/${params.slug}?page=${page}` : `https://stevepeeleii.com/blog/category/${params.slug}`
			}, CORE_FONT_LINK]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
