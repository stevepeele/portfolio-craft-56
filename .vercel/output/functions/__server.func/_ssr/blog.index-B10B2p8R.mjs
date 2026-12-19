import { J as redirect, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { E as wordCountFromText, T as tidyExcerpt, c as externalOnlyItems, m as getBlogCards, o as collectionSummaries, s as crossPostsFor, u as fallbackExcerpt, x as readingMinutes } from "./external-writing-my2pY_qi.mjs";
import { n as clampArchivePage, r as parseArchivePage, t as archivePageCount } from "./blog-archive-CQR1vWe-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog.index-B10B2p8R.js
var $$splitComponentImporter = () => import("./blog2.index-B6pH4VgS.mjs");
var title = "Blog — Notes on Growth, Systems & Building | Steve Peele II";
var description = "Essays and working notes on growth marketing, operations, and building, from Steve Peele II.";
var Route = createFileRoute("/blog/")({
	validateSearch: (search) => {
		const page = parseArchivePage(search["page"]);
		return page > 1 ? { page } : {};
	},
	loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
	loader: async ({ deps }) => {
		const posts = (await getBlogCards()).map((c) => {
			const words = c.wordCount ?? wordCountFromText(c.bodyText ?? "");
			const { bodyText: _bodyText, wordCount: _wordCount, ...card } = c;
			return {
				...card,
				minutes: readingMinutes(words),
				displayExcerpt: tidyExcerpt(c.excerpt ?? fallbackExcerpt(c.bodyText ?? ""))
			};
		});
		const featured = posts.find((p) => p.featured === true) ?? null;
		const lead = featured ?? posts[0] ?? null;
		const categories = [];
		for (const p of posts) for (const c of p.categories ?? []) if (!categories.some((x) => x.slug === c.slug)) categories.push({
			name: c.name,
			slug: c.slug
		});
		categories.sort((a, b) => a.name.localeCompare(b.name));
		const collections = collectionSummaries(posts);
		const crossPosts = {};
		for (const p of posts) {
			const found = crossPostsFor(p.title);
			if (found.length > 0) crossPosts[p._id] = found;
		}
		const externalOnly = externalOnlyItems(posts.map((p) => p.title));
		const archiveCount = posts.filter((post) => !lead || post._id !== lead._id).length;
		const pageCount = archivePageCount(archiveCount);
		const page = clampArchivePage(deps.page, pageCount);
		if (deps.page !== page) throw redirect({
			to: "/blog",
			search: page > 1 ? { page } : {}
		});
		return {
			lead,
			leadIsFeatured: Boolean(featured),
			posts,
			categories,
			collections,
			crossPosts,
			externalOnly
		};
	},
	head: ({ match }) => {
		const page = match.search.page ?? 1;
		const pageTitle = page > 1 ? `${title} (page ${page})` : title;
		const canonical = page > 1 ? `https://stevepeeleii.com/blog?page=${page}` : "https://stevepeeleii.com/blog";
		return {
			meta: [
				{ title: pageTitle },
				{
					name: "description",
					content: description
				},
				{
					property: "og:title",
					content: pageTitle
				},
				{
					property: "og:image",
					content: "https://stevepeeleii.com/og-blog.jpg"
				},
				{
					property: "og:image:width",
					content: "1200"
				},
				{
					property: "og:image:height",
					content: "630"
				},
				{
					name: "twitter:image",
					content: "https://stevepeeleii.com/og-blog.jpg"
				},
				{
					property: "og:description",
					content: description
				},
				{
					property: "og:type",
					content: "website"
				},
				{
					name: "twitter:card",
					content: "summary_large_image"
				}
			],
			links: [{
				rel: "canonical",
				href: canonical
			}, CORE_FONT_LINK]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
