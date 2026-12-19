import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { i as CoreHeader, o as useCoreReveal, r as CoreFooter } from "./core-chrome-OVflT_3W.mjs";
import { G as ArrowUpRight, K as ArrowRight, i as Volume2, q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { C as sanityImageUrl, E as wordCountFromText, S as sanityConfig, b as plainTextFromBody, f as formatSanityDate, l as extractHeadings, v as normalizeBody, x as readingMinutes } from "./external-writing-my2pY_qi.mjs";
import { t as Route } from "./blog._slug-S7XaU6VC.mjs";
import { i as PostRow, r as FollowStrip } from "./blog-ui-zGTa5jO3.mjs";
import { t as PortableText } from "../_libs/portabletext__react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-DHfBM1Hq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Per-post share images that live in /public (used when Sanity has no socialImage). */
function sanityFileUrl(ref) {
	const [, id, ext] = ref.split("-");
	return `https://cdn.sanity.io/files/${sanityConfig.projectId}/${sanityConfig.dataset}/${id}.${ext}`;
}
function ReadingProgress() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let raf = 0;
		const update = () => {
			const doc = document.documentElement;
			const total = doc.scrollHeight - doc.clientHeight;
			const p = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
			if (ref.current) ref.current.style.transform = `scaleX(${p})`;
		};
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			cancelAnimationFrame(raf);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "blog-progress",
		ref,
		"aria-hidden": true
	});
}
function makePortableComponents(headingIds) {
	return {
		types: {
			ctaButton: ({ value }) => {
				const primary = (value?.variant ?? "primary") === "primary";
				const external = value?.url?.startsWith("http");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: value?.url,
					target: external ? "_blank" : void 0,
					rel: external ? "noreferrer" : void 0,
					className: primary ? "blog-cta" : "blog-cta blog-cta-o",
					children: [value?.text, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						size: 14,
						style: {
							verticalAlign: "-2px",
							marginLeft: 6
						}
					})]
				});
			},
			videoBlock: ({ value }) => {
				const ref = value?.video?.asset?._ref;
				if (!ref) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					src: sanityFileUrl(ref),
					controls: !value?.autoplay,
					autoPlay: value?.autoplay,
					muted: value?.autoplay,
					loop: value?.autoplay,
					playsInline: true,
					preload: "metadata"
				}), value?.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: value.caption })] });
			},
			image: ({ value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: sanityImageUrl(value).width(1200).url(),
				alt: value.alt || "",
				loading: "lazy"
			}), value.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: value.caption })] })
		},
		block: {
			normal: ({ children, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: value?._split ? "blog-pre" : void 0,
				children
			}),
			h2: ({ children, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: value?._key ? headingIds.get(value._key) : void 0,
				children
			}),
			h3: ({ children, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				id: value?._key ? headingIds.get(value._key) : void 0,
				children
			}),
			h4: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children }),
			blockquote: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children })
		},
		list: {
			bullet: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children }),
			number: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children })
		},
		marks: { link: ({ children, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: value?.href,
			target: value?.href?.startsWith("http") ? "_blank" : void 0,
			rel: value?.href?.startsWith("http") ? "noreferrer" : void 0,
			children
		}) }
	};
}
function AuthorNote({ authorName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "blog-authornote",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "blog-note-label",
				children: "A note from the author"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Thanks for reading. If this sparked something, a question, a disagreement, a project idea, I want to hear it." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"The fastest way to reach me is",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "mailto:steve@stevepeeleii.com",
					children: "steve@stevepeeleii.com"
				}),
				", or say hello through the",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					children: "contact page"
				}),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: authorName || "Steve Peele II" })
		]
	});
}
function BlogPostPage() {
	const { post, related, newer, older, seriesNav, crossPosts } = Route.useLoaderData();
	const rootRef = (0, import_react.useRef)(null);
	useCoreReveal(rootRef);
	const body = (0, import_react.useMemo)(() => normalizeBody(post.body), [post.body]);
	const headings = (0, import_react.useMemo)(() => extractHeadings(body), [body]);
	const headingIds = (0, import_react.useMemo)(() => new Map(headings.map((h) => [h.blockKey, h.id])), [headings]);
	const components = (0, import_react.useMemo)(() => makePortableComponents(headingIds), [headingIds]);
	const minutes = readingMinutes(wordCountFromText(plainTextFromBody(post.body)));
	const showToc = headings.length >= 3;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-root blog-surface",
		ref: rootRef,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingProgress, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreHeader, { active: "blog" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "core-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "blog-article-head",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/blog",
									className: "blog-backlink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 14 }), " All articles"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: post.title }),
								post.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "blog-standfirst",
									children: post.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "blog-meta-row",
									children: [
										post.publishedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSanityDate(post.publishedAt) }),
										minutes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [minutes, " min read"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["by ", post.author?.name || "Steve Peele II"] }),
										(post.categories ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/blog/category/$slug",
											params: { slug: c.slug },
											className: "blog-cat-chip",
											children: c.name
										}, c.slug))
									]
								}),
								post.sourceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "blog-source",
									children: [
										"Originally published on",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: post.sourceUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											children: post.sourceName ?? "another platform"
										}),
										". Collected here as part of the full archive."
									]
								}),
								crossPosts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "blog-source",
									children: [
										"Also published on",
										" ",
										crossPosts.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [i > 0 && " and ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: c.link,
											target: "_blank",
											rel: "noopener noreferrer",
											children: c.source
										})] }, c.source)),
										"."
									]
								})
							]
						}),
						post.mainImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
							className: "blog-hero",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: sanityImageUrl(post.mainImage).width(1600).height(900).fit("crop").url(),
								alt: post.mainImage.alt || post.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "blog-article",
							children: [
								post.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "blog-audio",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "blog-audio-label",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 15 }), " Listen to this article"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
										controls: true,
										preload: "metadata",
										src: post.audioUrl
									})]
								}),
								showToc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "blog-toc",
									"aria-label": "Contents",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "blog-toc-title",
										children: "Contents"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: headings.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: h.level === 3 ? "blog-toc-sub" : void 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `#${h.id}`,
											children: h.text
										})
									}, h.id)) })]
								}),
								post.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "blog-prose",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortableText, {
										value: body,
										components
									})
								}),
								post.tags && post.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "blog-tags",
									children: post.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "blog-tag",
										children: tag
									}, tag))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthorNote, { authorName: post.author?.name })
							]
						}),
						seriesNav && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "blog-series",
							"aria-label": `Part of ${seriesNav.series.name}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "core-section-label",
									children: [
										"Part ",
										seriesNav.index + 1,
										" of ",
										seriesNav.total,
										" in a collection"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "blog-series-name",
									children: seriesNav.series.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "blog-series-desc",
									children: seriesNav.series.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "blog-series-links",
									children: [seriesNav.prev && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/blog/$slug",
										params: { slug: seriesNav.prev.slug },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous in the collection" }), seriesNav.prev.title]
									}), seriesNav.next && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/blog/$slug",
										params: { slug: seriesNav.next.slug },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next in the collection" }), seriesNav.next.title]
									})]
								})
							]
						}),
						(older || newer) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "blog-prevnext",
							"aria-label": "More articles",
							children: [older ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/blog/$slug",
								params: { slug: older.slug },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "blog-pn-label",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 13 }), " Older article"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "blog-pn-title",
									children: older.title
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "blog-pn-empty",
								"aria-hidden": true
							}), newer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/blog/$slug",
								params: { slug: newer.slug },
								className: "blog-pn-next",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "blog-pn-label",
									children: ["Newer article ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "blog-pn-title",
									children: newer.title
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "blog-pn-empty",
								"aria-hidden": true
							})]
						}),
						related && related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "blog-related",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "core-section-label",
								children: "Related reading"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "blog-list",
								children: related.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostRow, {
									post: rel,
									excerptText: rel.excerpt
								}, rel._id))
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowStrip, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreFooter, {})
				]
			})
		]
	});
}
//#endregion
export { BlogPostPage as component };
