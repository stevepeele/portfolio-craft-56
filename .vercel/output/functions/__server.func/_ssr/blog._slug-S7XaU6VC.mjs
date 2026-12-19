import { Z as notFound, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as CORE_FONT_LINK } from "./core-chrome-OVflT_3W.mjs";
import { C as sanityImageUrl, _ as getPostBySlug, a as chronologicalNeighbors, g as getLatestPosts, s as crossPostsFor, w as seriesNavFor, y as pickRelated } from "./external-writing-my2pY_qi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-S7XaU6VC.js
var $$splitNotFoundComponentImporter = () => import("./blog._slug-D1RMDARt.mjs");
var $$splitComponentImporter = () => import("./blog._slug-DHfBM1Hq.mjs");
var siteUrl = "https://stevepeeleii.com";
/** Per-post share images that live in /public (used when Sanity has no socialImage). */
var POST_SHARE_IMAGES = { "why-i-built-mastery-engine": "/og-blog-why-i-built-mastery-engine.jpg" };
var Route = createFileRoute("/blog/$slug")({
	loader: async ({ params }) => {
		const post = await getPostBySlug(params.slug);
		if (!post) throw notFound();
		const all = await getLatestPosts();
		const manual = post.relatedPosts ?? [];
		const manualIds = new Set(manual.map((p) => p._id));
		const auto = pickRelated(post, all.filter((p) => !manualIds.has(p._id)), Math.max(0, 3 - manual.length));
		const related = [...manual, ...auto].slice(0, 3);
		const { newer, older } = chronologicalNeighbors(all, post.slug);
		return {
			post,
			related,
			newer,
			older,
			seriesNav: seriesNavFor(params.slug, all),
			crossPosts: post.sourceUrl ? [] : crossPostsFor(post.title)
		};
	},
	head: ({ loaderData }) => {
		const post = loaderData?.post;
		if (!post) return { meta: [{ title: "Not found" }] };
		const pageTitle = post.seoTitle || `${post.title} | Steve Peele II`;
		const metaDesc = post.seoDescription || post.excerpt || "";
		const canonical = `${siteUrl}/blog/${post.slug}`;
		const ogImage = post.socialImage ? sanityImageUrl(post.socialImage).width(1200).height(630).url() : post.mainImage ? sanityImageUrl(post.mainImage).width(1200).height(630).url() : POST_SHARE_IMAGES[post.slug] ? `${siteUrl}${POST_SHARE_IMAGES[post.slug]}` : `${siteUrl}/og-blog.jpg`;
		return {
			meta: [
				{ title: pageTitle },
				{
					name: "description",
					content: metaDesc
				},
				{
					property: "og:title",
					content: pageTitle
				},
				{
					property: "og:description",
					content: metaDesc
				},
				{
					property: "og:type",
					content: "article"
				},
				{
					property: "og:url",
					content: canonical
				},
				...ogImage ? [{
					property: "og:image",
					content: ogImage
				}] : [],
				{
					name: "twitter:card",
					content: "summary_large_image"
				},
				{
					name: "twitter:title",
					content: pageTitle
				},
				{
					name: "twitter:description",
					content: metaDesc
				},
				...ogImage ? [{
					name: "twitter:image",
					content: ogImage
				}] : [],
				...post.publishedAt ? [{
					property: "article:published_time",
					content: post.publishedAt
				}] : []
			],
			links: [{
				rel: "canonical",
				href: canonical
			}, CORE_FONT_LINK],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "BlogPosting",
					headline: post.title,
					description: metaDesc,
					datePublished: post.publishedAt,
					author: post.author ? {
						"@type": "Person",
						name: post.author.name
					} : {
						"@type": "Person",
						name: "Steve Peele II"
					},
					mainEntityOfPage: canonical
				})
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
