import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { n as CtLabel, r as CtShell, t as CtHero } from "./ct-shell-C6BwOtWL.mjs";
import { G as ArrowUpRight, K as ArrowRight, y as Music2 } from "../_libs/lucide-react.mjs";
import { n as musicProjects, t as getMusicProject } from "./music-projects-DpZErw9z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/music.index-CXz4Pp4y.js
var import_jsx_runtime = require_jsx_runtime();
var PRACTICE_ITEMS = [
	{
		title: "Listen before you move.",
		body: "In a band or in a room full of operators, you need to hear what's actually happening."
	},
	{
		title: "Make something together.",
		body: "Taste matters. So does showing up, working through the rough parts, and trusting the people beside you."
	},
	{
		title: "Let the work speak.",
		body: "You can explain the intention all day. Eventually, someone has to hear it."
	}
];
function MusicPage() {
	const featured = getMusicProject("vacillantes");
	const rest = musicProjects.filter((p) => p.slug !== "vacillantes");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtShell, {
		crumbs: [{
			label: "Home",
			to: "/"
		}, { label: "Music" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CtHero, {
				file: "06 / Music",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Music", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })] }),
				lede: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Five projects.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"One thread.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Guitarist, songwriter, producer. The work speaks. Pick a project and listen."
				] }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mono",
					style: {
						marginTop: 18,
						color: "var(--muted)"
					},
					children: "STEVE PEELE II / GUITAR · SONGWRITING · PRODUCTION"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "btnrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#projects",
						className: "btn",
						children: ["The projects ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "projects",
				className: "blk first",
				style: { scrollMarginTop: 70 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "01",
							children: "The Projects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["Five projects. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01-05" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ecard feat rev",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: featured.image,
									alt: `${featured.name} editorial artwork`,
									width: 1200,
									height: 800,
									loading: "lazy",
									style: {
										width: "100%",
										height: "auto",
										display: "block",
										border: "1px solid var(--line)"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "kicker",
									style: { marginTop: 24 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: ["01 · Featured / ", featured.role] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: featured.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										color: "var(--text)",
										fontSize: 14
									},
									children: featured.tagline
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: featured.bio }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "btnrow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: `/music/${featured.slug}`,
										className: "btn",
										children: ["Explore the project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cards c4 rev stag",
							style: { marginTop: 40 },
							children: rest.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/music/${project.slug}`,
								className: "card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: project.image,
										alt: `${project.name} editorial artwork`,
										width: 1024,
										height: 1024,
										loading: "lazy",
										style: {
											width: "100%",
											height: "auto",
											display: "block",
											border: "1px solid var(--line)"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "ck",
										style: { marginTop: 16 },
										children: [
											"0",
											index + 2,
											" · ",
											project.status === "Current" ? "ACTIVE" : "CREATIVE HISTORY"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										style: { fontSize: 24 },
										children: project.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.tagline }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.role }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "go",
										children: ["Open ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											size: 12,
											style: { verticalAlign: "-2px" }
										})]
									})
								]
							}, project.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono",
							style: {
								marginTop: 22,
								color: "var(--muted)"
							},
							children: "Project images are generated editorial artwork, not band photographs or official release covers."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
							n: "02",
							children: "A Parallel Practice"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "shead",
							children: ["Not the other life. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Part of the same one." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede dim",
							children: "Music is not an aside to the professional story. It's another place where listening, judgment, experimentation, and collaboration have to become something real."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cards c3 rev stag",
							style: { marginTop: 36 },
							children: PRACTICE_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "ck",
										style: {
											display: "flex",
											alignItems: "center",
											gap: 8
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, {
											size: 14,
											color: "#FF4D00"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										style: { fontSize: 24 },
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.body })
								]
							}, item.title))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "blk",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtLabel, {
						n: "03",
						children: "Keep the Conversation Going"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ecard feat rev",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Music, work, or whatever connects them." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "btnrow",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									className: "btn",
									children: ["Contact Steve ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/work",
									className: "btn o",
									children: ["Explore the portfolio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://www.signalsbyspii.com/",
									className: "btn o",
									children: ["SPIIX ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
								})
							]
						})]
					})]
				})
			})
		] })
	});
}
//#endregion
export { MusicPage as component };
