import { a as createClient } from "../_libs/@sanity/client+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sanity-preview.functions-CLiSzKoW.js
var projectId = process.env["VITE_SANITY_PROJECT_ID"];
var dataset = process.env["VITE_SANITY_DATASET"];
var apiVersion = process.env["VITE_SANITY_API_VERSION"] ?? "2026-10-01";
var token = process.env["SANITY_PREVIEW_TOKEN"];
var fetchDraftPost_createServerFn_handler = createServerRpc({
	id: "cffa70cd75c301e0c3349505b4761eb5b50c1429f1cd8bfa7a7f4c7ac2804d7f",
	name: "fetchDraftPost",
	filename: "src/lib/sanity-preview.functions.ts"
}, (opts) => fetchDraftPost.__executeServer(opts));
var fetchDraftPost = createServerFn({ method: "GET" }).inputValidator((slug) => slug).handler(fetchDraftPost_createServerFn_handler, async ({ data: slug }) => {
	if (!token) throw new Error("Draft previews are not configured (missing SANITY_PREVIEW_TOKEN).");
	return await createClient({
		projectId,
		dataset,
		apiVersion,
		token,
		useCdn: false,
		perspective: "previewDrafts"
	}).fetch(`*[_type == "post" && slug.current == $slug] [0] {
        _id, title, "slug": slug.current, excerpt, publishedAt,
        mainImage { asset-> { url }, alt },
        author-> { name },
        categories[]-> { name, "slug": slug.current },
        body, tags
      }`, { slug }) ?? null;
});
//#endregion
export { fetchDraftPost_createServerFn_handler };
