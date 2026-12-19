import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { Mt as defineField, Nt as defineType } from "../_libs/@portabletext/sanity-bridge+[...].mjs";
import { ct as Studio, i as defineConfig, t as visionTool } from "../_libs/@sanity/vision+[...].mjs";
import { P as structureTool } from "../_libs/sanity+scrollmirror.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sanity-studio-D9N923tO.js
var import_jsx_runtime = require_jsx_runtime();
var schemaTypes = [
	defineType({
		name: "post",
		title: "Article",
		type: "document",
		fields: [
			defineField({
				name: "title",
				title: "Title",
				type: "string",
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "slug",
				title: "Slug",
				type: "slug",
				options: {
					source: "title",
					maxLength: 96
				},
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "excerpt",
				title: "Excerpt",
				type: "text",
				rows: 3
			}),
			defineField({
				name: "mainImage",
				title: "Main image",
				type: "image",
				options: { hotspot: true },
				fields: [defineField({
					name: "alt",
					title: "Alt text",
					type: "string"
				})]
			}),
			defineField({
				name: "author",
				title: "Author",
				type: "reference",
				to: [{ type: "author" }]
			}),
			defineField({
				name: "categories",
				title: "Categories",
				type: "array",
				of: [{
					type: "reference",
					to: [{ type: "category" }]
				}]
			}),
			defineField({
				name: "tags",
				title: "Tags",
				type: "array",
				of: [{ type: "string" }]
			}),
			defineField({
				name: "body",
				title: "Body",
				type: "array",
				of: [
					{ type: "block" },
					{ type: "ctaButton" },
					{ type: "videoBlock" },
					{
						type: "image",
						options: { hotspot: true },
						fields: [defineField({
							name: "alt",
							title: "Alt text",
							type: "string"
						}), defineField({
							name: "caption",
							title: "Caption",
							type: "string"
						})]
					}
				]
			}),
			defineField({
				name: "audio",
				title: "Audio readout",
				type: "file",
				options: { accept: "audio/*" },
				description: "Audio readout of this article (MP3). When set, an embedded player appears at the top of the article page. Blog completeness rule: every post ships with a readout, a hero image, and supporting visuals."
			}),
			defineField({
				name: "publishedAt",
				title: "Publication date",
				type: "datetime"
			}),
			defineField({
				name: "featured",
				title: "Featured",
				type: "boolean",
				initialValue: false
			}),
			defineField({
				name: "stagedForReview",
				title: "Staged for review",
				type: "boolean",
				description: "Ready for review — staged, NOT published. Only check this when the draft is ready for review.",
				initialValue: false
			}),
			defineField({
				name: "seoTitle",
				title: "SEO title",
				type: "string"
			}),
			defineField({
				name: "seoDescription",
				title: "SEO description",
				type: "text",
				rows: 2
			}),
			defineField({
				name: "socialImage",
				title: "Social image",
				type: "image",
				options: { hotspot: true }
			}),
			defineField({
				name: "relatedPosts",
				title: "Related articles",
				type: "array",
				of: [{
					type: "reference",
					to: [{ type: "post" }]
				}]
			})
		],
		preview: {
			select: {
				title: "title",
				author: "author.name",
				media: "mainImage"
			},
			prepare({ title, author, media }) {
				return {
					title: title ?? "Untitled",
					subtitle: author ? `by ${author}` : " ",
					media
				};
			}
		}
	}),
	defineType({
		name: "author",
		title: "Author",
		type: "document",
		fields: [
			defineField({
				name: "name",
				title: "Name",
				type: "string",
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "slug",
				title: "Slug",
				type: "slug",
				options: {
					source: "name",
					maxLength: 96
				}
			}),
			defineField({
				name: "image",
				title: "Profile image",
				type: "image",
				options: { hotspot: true }
			}),
			defineField({
				name: "bio",
				title: "Biography",
				type: "text",
				rows: 4
			}),
			defineField({
				name: "title",
				title: "Professional title",
				type: "string"
			}),
			defineField({
				name: "socialLinks",
				title: "Social links",
				type: "array",
				of: [{
					type: "object",
					fields: [defineField({
						name: "label",
						title: "Label",
						type: "string"
					}), defineField({
						name: "url",
						title: "URL",
						type: "url"
					})]
				}]
			})
		],
		preview: { select: {
			title: "name",
			subtitle: "title",
			media: "image"
		} }
	}),
	defineType({
		name: "category",
		title: "Category",
		type: "document",
		fields: [
			defineField({
				name: "name",
				title: "Name",
				type: "string",
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "slug",
				title: "Slug",
				type: "slug",
				options: {
					source: "name",
					maxLength: 96
				},
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "description",
				title: "Description",
				type: "text",
				rows: 3
			}),
			defineField({
				name: "image",
				title: "Image",
				type: "image",
				options: { hotspot: true }
			})
		]
	}),
	defineType({
		name: "ctaButton",
		title: "CTA Button",
		type: "object",
		fields: [
			defineField({
				name: "label",
				title: "Button label",
				type: "string",
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "url",
				title: "Link URL",
				description: "Relative path (e.g. /hacking/muse-vault) or full URL",
				type: "url",
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "variant",
				title: "Style",
				type: "string",
				options: {
					list: [{
						title: "Primary",
						value: "primary"
					}, {
						title: "Secondary",
						value: "secondary"
					}],
					layout: "radio"
				},
				initialValue: "primary"
			})
		],
		preview: {
			select: {
				title: "label",
				subtitle: "url"
			},
			prepare({ title, subtitle }) {
				return {
					title: `CTA: ${title ?? "Untitled"}`,
					subtitle: subtitle ?? ""
				};
			}
		}
	}),
	defineType({
		name: "videoBlock",
		title: "Video",
		type: "object",
		description: "An embedded video file (MP4/WebM) with optional caption.",
		fields: [
			defineField({
				name: "video",
				title: "Video file",
				type: "file",
				options: { accept: "video/*" },
				validation: (rule) => rule.required()
			}),
			defineField({
				name: "caption",
				title: "Caption",
				type: "string"
			}),
			defineField({
				name: "autoplay",
				title: "Autoplay muted loop",
				type: "boolean",
				description: "Play automatically, muted and looping (good for short demos).",
				initialValue: false
			})
		],
		preview: {
			select: { title: "caption" },
			prepare({ title }) {
				return { title: `🎬 ${title ?? "Video"}` };
			}
		}
	})
];
var structure = (S) => S.list().title("Content").items([
	S.listItem().title("Staged for review").child(S.documentList().title("Staged for review").filter("_type == \"post\" && _id in path(\"drafts.**\") && stagedForReview == true").defaultOrdering([{
		field: "_updatedAt",
		direction: "desc"
	}])),
	S.divider(),
	S.listItem().title("Articles").schemaType("post").child(S.documentTypeList("post").title("Articles")),
	S.listItem().title("Authors").schemaType("author").child(S.documentTypeList("author").title("Authors")),
	S.listItem().title("Categories").schemaType("category").child(S.documentTypeList("category").title("Categories"))
]);
/** Badge hook shown on post drafts flagged as staged for review. */
function stagedForReviewBadge(props) {
	if (!props.draft?.stagedForReview) return null;
	return {
		label: "Staged for review",
		title: "Staged — waiting on review. Not published.",
		color: "warning"
	};
}
var projectId = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SANITY_DATASET": "production",
	"VITE_SANITY_PROJECT_ID": "k74pcbpp",
	"VITE_SUPABASE_PROJECT_ID": "oqnaszhvjkqdjbsybsmk",
	"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NBaGye7xXqF5wtYAZ12O6g_7XBIy9F6",
	"VITE_SUPABASE_URL": "https://oqnaszhvjkqdjbsybsmk.supabase.co"
}["VITE_SANITY_PROJECT_ID"];
var dataset = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SANITY_DATASET": "production",
	"VITE_SANITY_PROJECT_ID": "k74pcbpp",
	"VITE_SUPABASE_PROJECT_ID": "oqnaszhvjkqdjbsybsmk",
	"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NBaGye7xXqF5wtYAZ12O6g_7XBIy9F6",
	"VITE_SUPABASE_URL": "https://oqnaszhvjkqdjbsybsmk.supabase.co"
}["VITE_SANITY_DATASET"];
var sanityStudioConfig = defineConfig({
	name: "default",
	title: "Steve Peele II — Content Studio",
	projectId,
	dataset,
	basePath: "/studio",
	plugins: [structureTool({ structure }), visionTool()],
	schema: { types: schemaTypes },
	document: { badges: (prev, context) => context.schemaType === "post" ? [...prev, stagedForReviewBadge] : prev }
});
function SanityStudio() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, { config: sanityStudioConfig });
}
//#endregion
export { SanityStudio as default };
