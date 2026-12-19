import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { i as PostRow, r as FollowStrip, t as ArchivePager } from "./blog-ui-zGTa5jO3.mjs";
import { i as sliceArchive, n as clampArchivePage, t as archivePageCount } from "./blog-archive-CQR1vWe-.mjs";
import { t as Route } from "./blog.category._slug-CT3FxeS_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog.category._slug-DDcwnuLz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const { category, allCategories } = Route.useLoaderData();
	const { slug } = Route.useParams();
	const search = Route.useSearch();
	const navigate = useNavigate();
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	const others = (allCategories ?? []).filter((c) => c.name !== category.name);
	const pageCount = archivePageCount(category.posts.length);
	const page = clampArchivePage(search.page ?? 1, pageCount);
	const visible = sliceArchive(category.posts, page);
	(0, import_react.useEffect)(() => {
		if ((search.page ?? 1) === page) return;
		navigate({
			to: "/blog/category/$slug",
			params: { slug },
			search: page > 1 ? { page } : {},
			replace: true
		});
	}, [
		navigate,
		page,
		search.page,
		slug
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root blog-surface",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "blog" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/blog",
							className: "blog-backlink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 14 }), " All articles"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "blog-category-title",
							children: category.name
						}),
						category.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: category.description }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "core-subnav",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/blog",
								children: "All writing"
							}), others.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/blog/category/$slug",
								params: { slug: c.slug },
								children: c.name
							}, c.slug))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "blog-archive-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: "Articles"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "blog-count",
						children: [
							category.posts.length,
							" ",
							category.posts.length === 1 ? "article" : "articles",
							pageCount > 1 ? ` · Page ${page} of ${pageCount}` : ""
						]
					})]
				}),
				category.posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-empty",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No articles here yet." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nothing has been published in this category." })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "blog-list",
					children: visible.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostRow, {
						post,
						minutes: post.minutes,
						excerptText: post.displayExcerpt
					}, post._id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchivePager, {
					page,
					pageCount,
					categorySlug: slug
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowStrip, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { CategoryPage as component };
