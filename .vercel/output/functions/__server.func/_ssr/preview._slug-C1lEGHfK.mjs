import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as PortableText } from "../_libs/portabletext__react.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as Route } from "./preview._slug-CYo30SoF.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BxWLtPn2.mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-footer-B9Rdfw-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preview._slug-C1lEGHfK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fetchDraftPost = createServerFn({ method: "GET" }).inputValidator((slug) => slug).handler(createSsrRpc("cffa70cd75c301e0c3349505b4761eb5b50c1429f1cd8bfa7a7f4c7ac2804d7f"));
function PreviewPage() {
	const { slug } = Route.useParams();
	const [post, setPost] = (0, import_react.useState)(null);
	const [state, setState] = (0, import_react.useState)("loading");
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		fetchDraftPost({ data: slug }).then((p) => {
			if (cancelled) return;
			setPost(p);
			setState("done");
		}).catch(() => {
			if (!cancelled) setState("error");
		});
		return () => {
			cancelled = true;
		};
	}, [slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-amber-500/40 bg-amber-500/10 px-5 py-2 text-center text-xs font-semibold tracking-widest uppercase",
				children: "Draft preview — not public"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-5 py-14",
				children: [
					state === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Loading draft…"
					}),
					state === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Couldn't load this draft. Previews need a configured preview token."
					}),
					state === "done" && !post && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "No draft found for this slug."
					}),
					state === "done" && post && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/blog",
							className: "inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to the blog"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-6 font-serif text-4xl font-medium tracking-tight text-balance sm:text-5xl",
							children: post.title
						}),
						post.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 font-serif text-xl italic text-muted-foreground",
							children: post.excerpt
						}),
						post.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "prose-blog mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortableText, { value: post.body })
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { PreviewPage as component };
