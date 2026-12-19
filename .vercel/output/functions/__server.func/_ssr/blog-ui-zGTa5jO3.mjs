import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { G as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { C as sanityImageUrl, f as formatSanityDate, i as SUBSTACK_NAME, n as MEDIUM_NAME, r as SUBSTACK_HOME, t as MEDIUM_HOME } from "./external-writing-my2pY_qi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog-ui-zGTa5jO3.js
var import_jsx_runtime = require_jsx_runtime();
/** Subscribe / follow strip for the two external homes of the writing. */
function FollowStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "blog-follow core-reveal",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: SUBSTACK_HOME,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "blog-follow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "core-writing-meta",
					children: ["Substack · ", SUBSTACK_NAME]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "blog-follow-title",
					children: "Get new essays by email"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "blog-follow-cta",
					children: ["Subscribe free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						size: 14,
						style: { verticalAlign: "-2px" }
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: MEDIUM_HOME,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "blog-follow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "core-writing-meta",
					children: ["Medium · ", MEDIUM_NAME]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "blog-follow-title",
					children: "Follow the personal essays"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "blog-follow-cta",
					children: ["Follow on Medium ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						size: 14,
						style: { verticalAlign: "-2px" }
					})]
				})
			]
		})]
	});
}
function postMetaParts(post, minutes) {
	const parts = [];
	if (post.publishedAt) parts.push(formatSanityDate(post.publishedAt));
	if (post.categories?.length) parts.push(post.categories.map((c) => c.name).join(" · "));
	if (minutes) parts.push(`${minutes} min read`);
	return parts;
}
function PostRow({ post, minutes, excerptText, metaExtra }) {
	const meta = postMetaParts(post, minutes);
	const image = post.mainImage;
	const alt = image?.alt && image.alt !== post.title ? image.alt : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/blog/$slug",
		params: { slug: post.slug },
		className: image ? "blog-card has-media" : "blog-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "blog-card-copy",
			children: [
				meta.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "core-writing-meta",
					children: [meta.join("  ·  "), metaExtra]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: post.title }),
				excerptText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: excerptText })
			]
		}), image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: sanityImageUrl(image).width(640).height(480).fit("crop").url(),
			alt,
			width: 640,
			height: 480,
			loading: "lazy",
			className: "blog-card-media"
		})]
	});
}
function CategoryChips({ categories, active, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "blog-chips",
		role: "group",
		"aria-label": "Filter by category",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: `blog-chip${active === "all" ? " blog-chip-active" : ""}`,
			onClick: () => onSelect("all"),
			"aria-pressed": active === "all",
			children: "All"
		}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: `blog-chip${active === c.slug ? " blog-chip-active" : ""}`,
			onClick: () => onSelect(c.slug),
			"aria-pressed": active === c.slug,
			children: c.name
		}, c.slug))]
	});
}
function ArchivePageLink({ n, page, categorySlug, className, children }) {
	const current = n === page;
	const numbered = className === void 0;
	const shared = {
		className: numbered ? current ? "is-current" : void 0 : className,
		...numbered && current ? { "aria-current": "page" } : {}
	};
	if (categorySlug) return n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/blog/category/$slug",
		params: { slug: categorySlug },
		search: { page: n },
		...shared,
		children
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/blog/category/$slug",
		params: { slug: categorySlug },
		...shared,
		children
	});
	return n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/blog",
		search: { page: n },
		...shared,
		children
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/blog",
		...shared,
		children
	});
}
function ArchivePager({ page, pageCount, categorySlug }) {
	if (pageCount <= 1) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "blog-pager",
		"aria-label": `Archive pages, page ${page} of ${pageCount}`,
		children: [
			page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchivePageLink, {
				n: page - 1,
				page,
				categorySlug,
				className: "blog-pager-step",
				children: "Previous"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "blog-pager-step is-disabled",
				children: "Previous"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchivePageLink, {
				n,
				page,
				categorySlug,
				children: n
			}) }, n)) }),
			page < pageCount ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchivePageLink, {
				n: page + 1,
				page,
				categorySlug,
				className: "blog-pager-step",
				children: "Next"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "blog-pager-step is-disabled",
				children: "Next"
			})
		]
	});
}
//#endregion
export { PostRow as i, CategoryChips as n, FollowStrip as r, ArchivePager as t };
