import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { G as ArrowUpRight, l as Search } from "../_libs/lucide-react.mjs";
import { C as sanityImageUrl, d as formatExternalDate, f as formatSanityDate } from "./external-writing-my2pY_qi.mjs";
import { i as PostRow, n as CategoryChips, r as FollowStrip, t as ArchivePager } from "./blog-ui-zGTa5jO3.mjs";
import { i as sliceArchive, n as clampArchivePage, t as archivePageCount } from "./blog-archive-CQR1vWe-.mjs";
import { t as Route } from "./blog.index-B10B2p8R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog2.index-B6pH4VgS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CrossPostedBadge({ crossPosts }) {
	if (crossPosts.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title: "This piece is also published on another platform",
		className: "core-badge",
		children: ["Also on ", crossPosts.map((c) => c.source).join(" + ")]
	});
}
function isNewPost(publishedAt) {
	if (!publishedAt) return false;
	const published = new Date(publishedAt);
	return ((/* @__PURE__ */ new Date()).getTime() - published.getTime()) / 864e5 <= 7;
}
function RowBadges({ post, crossPosts }) {
	const found = crossPosts[post._id] ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		isNewPost(post.publishedAt) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["  ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "New" })] }),
		post.featured === true && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["  ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Hot" })] }),
		found.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["  ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrossPostedBadge, { crossPosts: found })] })
	] });
}
/** External-only piece: a first-class archive row that reads off-site. */
function ExternalRow({ item }) {
	const date = formatExternalDate(item.pubDate);
	const alsoOn = item.alsoOn ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: item.link,
		target: "_blank",
		rel: "noopener noreferrer",
		className: item.image ? "blog-card has-media" : "blog-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "blog-card-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "core-writing-meta",
					children: [
						item.source,
						alsoOn.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" + ", alsoOn.join(" + ")] }),
						date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", date] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: item.title }),
				item.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.excerpt }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "blog-ext-read",
					children: [
						"Read on ",
						item.source,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							size: 13,
							style: { verticalAlign: "-1px" }
						})
					]
				})
			]
		}), item.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: item.image,
			alt: "",
			loading: "lazy",
			className: "blog-card-media"
		})]
	});
}
function BlogIndexPage() {
	const { lead, leadIsFeatured, posts, categories, collections, crossPosts, externalOnly } = Route.useLoaderData();
	const search = Route.useSearch();
	const navigate = useNavigate();
	const [query, setQuery] = (0, import_react.useState)("");
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("all");
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	const goToFirstPage = () => {
		if ((search.page ?? 1) === 1) return;
		navigate({
			to: "/blog",
			search: {},
			replace: true
		});
	};
	const filtering = query.trim() !== "" || activeCategory !== "all";
	const pool = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return posts.filter((p) => {
			if (!filtering && lead && p._id === lead._id) return false;
			if (activeCategory !== "all") {
				if (!(p.categories ?? []).some((c) => c.slug === activeCategory)) return false;
			}
			if (q) {
				if (!`${p.title} ${p.displayExcerpt}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		posts,
		lead,
		filtering,
		query,
		activeCategory
	]);
	const pageCount = archivePageCount(pool.length);
	const page = clampArchivePage(search.page ?? 1, pageCount);
	const visible = sliceArchive(pool, page);
	(0, import_react.useEffect)(() => {
		if ((search.page ?? 1) === page) return;
		navigate({
			to: "/blog",
			search: page > 1 ? { page } : {},
			replace: true
		});
	}, [
		navigate,
		page,
		search.page
	]);
	const leadMeta = [];
	if (lead?.publishedAt) leadMeta.push(formatSanityDate(lead.publishedAt));
	if (lead?.categories?.length) leadMeta.push(lead.categories.map((c) => c.name).join(" · "));
	if (lead?.minutes) leadMeta.push(`${lead.minutes} min read`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root blog-surface",
		ref: rootRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "blog" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "core-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-view-head core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Writing" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Essays and working notes on growth marketing, operations, and the craft of building companies." })]
				}),
				posts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "core-empty core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Nothing published yet." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Check back soon." })]
				}),
				lead && !filtering && page === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "blog-lead core-reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "core-section-label",
						children: leadIsFeatured ? "Featured" : "The latest"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/blog/$slug",
						params: { slug: lead.slug },
						className: "blog-lead-link",
						children: [
							lead.mainImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: sanityImageUrl(lead.mainImage).width(1600).height(900).fit("crop").url(),
								alt: lead.mainImage.alt && lead.mainImage.alt !== lead.title ? lead.mainImage.alt : "",
								width: 1600,
								height: 900,
								className: "blog-lead-img"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "core-writing-meta",
								children: [
									leadMeta.join("  ·  "),
									"  ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrossPostedBadge, { crossPosts: crossPosts[lead._id] ?? [] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: lead.title }),
							lead.displayExcerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lead.displayExcerpt }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "core-textlink",
								children: ["Read the article ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									size: 14,
									style: { verticalAlign: "-2px" }
								})]
							})
						]
					})]
				}),
				posts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "blog-toolbar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "blog-search",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								size: 15,
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: query,
								onChange: (e) => {
									setQuery(e.target.value);
									goToFirstPage();
								},
								placeholder: "Search articles",
								"aria-label": "Search articles by title or excerpt"
							})]
						}), categories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryChips, {
							categories,
							active: activeCategory,
							onSelect: (slug) => {
								setActiveCategory(slug);
								goToFirstPage();
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "blog-archive-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: filtering ? "Results" : "All articles"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "blog-count",
							"aria-live": "polite",
							children: [filtering ? `${pool.length} of ${posts.length} articles` : `${posts.length} ${posts.length === 1 ? "article" : "articles"}`, pageCount > 1 ? ` · Page ${page} of ${pageCount}` : ""]
						})]
					}),
					visible.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "blog-list",
						children: visible.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostRow, {
							post,
							minutes: post.minutes,
							excerptText: post.displayExcerpt,
							metaExtra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowBadges, {
								post,
								crossPosts
							})
						}, post._id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchivePager, {
						page,
						pageCount
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "core-empty",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No articles match." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Try a different search, or browse the full archive." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "blog-chip",
								style: { marginTop: 18 },
								onClick: () => {
									setQuery("");
									setActiveCategory("all");
								},
								children: "Clear search and filters"
							})
						]
					})
				] }),
				collections.length > 0 && !filtering && page === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "blog-collections core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: "Collections"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-writing-note",
							children: "Series that read as one long document, in order."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "blog-list",
							children: collections.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/blog/$slug",
								params: { slug: c.firstSlug },
								className: "blog-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "blog-card-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "core-writing-meta",
											children: [c.count, " pieces"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: c.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: c.description })
									]
								})
							}, c.slug))
						})
					]
				}),
				!filtering && page === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowStrip, {}),
				externalOnly.length > 0 && !filtering && page === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "blog-elsewhere core-reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-section-label",
							children: "Only on Substack & Medium"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "core-writing-note",
							children: "Pieces that have not been collected into this archive yet. Everything else from both platforms is already in the archive above, badged where it also ran."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "blog-list",
							children: externalOnly.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalRow, { item }, item.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
			]
		})]
	});
}
//#endregion
export { BlogIndexPage as component };
