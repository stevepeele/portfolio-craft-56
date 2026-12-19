import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { r as CtShell } from "./ct-shell-C6BwOtWL.mjs";
import { G as ArrowUpRight, K as ArrowRight, q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as musicProjects } from "./music-projects-DpZErw9z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/music-project-page-DK54XWyO.js
var import_jsx_runtime = require_jsx_runtime();
var EMBED_LABELS = [
	{
		key: "spotify",
		label: "Spotify"
	},
	{
		key: "apple",
		label: "Apple Music"
	},
	{
		key: "youtube",
		label: "YouTube"
	},
	{
		key: "bandcamp",
		label: "Bandcamp"
	}
];
function MusicEmbedRow({ project }) {
	const available = EMBED_LABELS.filter(({ key }) => project.embeds[key]);
	if (available.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "music-embed-row",
		"data-reveal": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "music-kicker",
			children: "STREAMING LINKS COMING SOON"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "music-embed-row",
		"data-reveal": true,
		children: available.map(({ key, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "music-embed",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				src: project.embeds[key] ?? "",
				title: `${project.name} on ${label}`,
				width: "100%",
				height: key === "spotify" ? 352 : 200,
				frameBorder: "0",
				allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
				loading: "lazy"
			})
		}, key))
	});
}
function releaseLabel(release) {
	const parts = [release.type.toUpperCase()];
	if (release.year) parts.push(String(release.year));
	if (release.note) parts.push(release.note);
	return parts.join(" · ");
}
function MusicTracklist({ project }) {
	if (project.releases.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "music-tracklist",
		"data-reveal": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "music-kicker",
			children: "RELEASES COMING SOON"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "music-tracklist",
		"data-reveal": true,
		children: project.releases.map((release) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "music-track",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: release.spotify ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: release.spotify,
				target: "_blank",
				rel: "noreferrer",
				children: release.title
			}) : release.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: releaseLabel(release) })]
		}, release.title))
	});
}
function MusicProjectPage({ project }) {
	const others = musicProjects.filter((p) => p.slug !== project.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtShell, {
		crumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Music",
				to: "/music"
			},
			{ label: project.name }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "music-page",
			style: { "--mu-accent": project.accent },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap music-proj-hero",
					"data-reveal": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/music",
						className: "music-back",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), " All projects"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "music-proj-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: project.image,
							alt: `${project.name} editorial artwork`,
							width: 400,
							height: 400
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "music-kicker",
								children: [
									project.status === "Current" ? "ACTIVE" : "CREATIVE HISTORY",
									" / ",
									project.role.toUpperCase()
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: project.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "music-proj-tagline",
								children: project.tagline
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.bio })
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap",
					"data-reveal": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "music-kicker",
						children: "LINEUP"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "music-lineup",
						children: project.lineup.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: member.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: member.role })] }, member.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap",
					"data-reveal": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "music-kicker",
						children: "LISTEN"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicEmbedRow, { project })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap",
					"data-reveal": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "music-kicker",
						children: "RELEASES"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicTracklist, { project })]
				}),
				(project.storeLinks.length > 0 || project.socials.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap",
					"data-reveal": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "music-kicker",
						children: "GET IT / FOLLOW"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "music-links",
						children: [project.storeLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: link.href,
							target: "_blank",
							rel: "noreferrer",
							className: "music-btn",
							children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						}, link.href)), project.socials.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: link.href,
							target: "_blank",
							rel: "noreferrer",
							className: "music-btn",
							children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						}, link.href))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap",
					"data-reveal": true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "music-kicker",
							children: "OTHER PROJECTS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "music-band-grid",
							children: others.map((other) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/music/${other.slug}`,
								className: "music-band-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "music-card-image",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: other.image,
										alt: `${other.name} editorial artwork`,
										width: 512,
										height: 512,
										loading: "lazy"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "music-card-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: other.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: other.tagline })]
								})]
							}, other.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "music-art-note",
							children: "Project images are generated editorial artwork, not band photographs or official release covers."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "music-wrap music-contact",
					"data-reveal": true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "music-kicker",
							children: "KEEP THE CONVERSATION GOING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Music, work,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"or whatever connects them."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "music-action",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								children: ["Contact Steve ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}) })
					]
				})
			] })
		})
	});
}
//#endregion
export { MusicProjectPage as t };
