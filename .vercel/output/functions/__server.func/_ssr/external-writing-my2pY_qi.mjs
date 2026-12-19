import { a as createClient } from "../_libs/@sanity/client+[...].mjs";
import { t as deprecatedcreateImageUrlBuilder } from "../_libs/sanity__image-url.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/external-writing-my2pY_qi.js
var envProjectId = {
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
var envDataset = {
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
var apiVersion = {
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
}["VITE_SANITY_API_VERSION"] ?? "2026-10-01";
/** False until the blog's content source is configured; the site must still load. */
var sanityConfigured = Boolean(envProjectId && envDataset);
var projectId = envProjectId || "unconfigured";
var dataset = envDataset || "production";
var sanityConfig = {
	projectId,
	dataset,
	apiVersion
};
/**
* Public read client — published content only.
* Uses the CDN for speed. No tokens here: the dataset's API must allow
* public read, or queries return nothing. Drafts are never exposed.
*/
var sanityClient = createClient({
	projectId,
	dataset,
	apiVersion,
	useCdn: true,
	perspective: "published"
});
var builder = deprecatedcreateImageUrlBuilder({
	projectId,
	dataset
});
function sanityImageUrl(source) {
	return builder.image(source);
}
function formatSanityDate(iso) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "";
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
var DATA = {
	"categories": [
		{
			"name": "Building",
			"slug": "building",
			"description": "Things I'm building: apps, templates, systems."
		},
		{
			"name": "Growth & Operating Systems",
			"slug": "growth",
			"description": "Growth marketing, pipeline, and the operating systems underneath the work."
		},
		{
			"name": "AI & Operators",
			"slug": "ai-and-operators",
			"description": "Running a real operation on AI operators: the systems, the failures, the rules."
		},
		{
			"name": "Personal",
			"slug": "personal",
			"description": "The personal essays: family, faith, and the neurodivergent operating system."
		},
		{
			"name": "Music & Stage",
			"slug": "music",
			"description": "Notes from the stage: performing, gigs, and reading a room."
		}
	],
	"taxonomy": {
		"the-muse-vault": { "category": "building" },
		"the-parsing-layer": {
			"category": "ai-and-operators",
			"tags": ["series:the-operator-papers"]
		},
		"fourteen-hours": {
			"category": "ai-and-operators",
			"featured": true,
			"tags": ["series:the-operator-papers"]
		},
		"forge-a-start-engine-for-builders": {
			"category": "building",
			"tags": ["series:build-logs"]
		},
		"why-i-built-mastery-engine": { "category": "building" },
		"finding-direction-by-making-things": { "category": "personal" },
		"i-keep-trying-to-teach-you-to-walk": {
			"category": "ai-and-operators",
			"tags": ["series:the-operator-papers"]
		},
		"the-voice-that-wasnt-mine": {
			"category": "ai-and-operators",
			"tags": ["series:the-operator-papers"]
		},
		"spend-your-first-million-muse-tokens": { "category": "ai-and-operators" },
		"promptvault-launch": { "category": "building" },
		"building-between-bedtimes": {
			"category": "personal",
			"featured": true
		},
		"four-exits-and-a-job-search": { "category": "personal" },
		"nobody-needs-another-dashboard": { "category": "growth" },
		"ship-it-broken": {
			"category": "building",
			"tags": ["series:build-logs"]
		},
		"terse-in-thorough-out": { "category": "personal" },
		"the-6-month-fractional-trap": { "category": "growth" },
		"what-i-actually-use-ai-for": { "category": "ai-and-operators" },
		"what-the-stage-taught-me": { "category": "music" },
		"your-pipeline-isnt-broken": {
			"category": "growth",
			"featured": true
		},
		"what-ive-been-up-to": { "category": "building" },
		"launching-muse-vault": { "category": "building" },
		"i-run-a-5-layer-ai-org": {
			"tags": [
				"series:the-operator-papers",
				"series:operator-papers",
				"agents",
				"org-design"
			],
			"category": "ai-and-operators"
		},
		"stop-writing-instructions-start-writing": {
			"tags": [
				"series:the-operator-papers",
				"series:operator-papers",
				"agents",
				"operating-systems"
			],
			"category": "ai-and-operators"
		},
		"living-in-a-loop": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"life-is-a-flood-most-are-trying-not-to-drown-in": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"these-currents-move-but-also-drown": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"i-cant-solve-this-but-i-can-see-you": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"i-got-stuck-and-god-is-still-unsticking-me": {
			"tags": ["series:top-of-my-mind", "faith"],
			"category": "personal"
		},
		"no-questions-just-observation-and-resolve": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"sorry-for-stumbling": {
			"tags": ["series:top-of-my-mind"],
			"category": "personal"
		},
		"understanding-my-neurodivergent-operating-system": {
			"tags": ["series:top-of-my-mind", "neurodivergence"],
			"category": "personal"
		},
		"you-do-not-need-a-new-life": {
			"tags": [
				"series:the-steady-operator",
				"series:steady-operator",
				"operating-systems"
			],
			"category": "personal"
		},
		"profolio-v1-real-accounts-real-backend": {
			"tags": ["series:build-logs", "profolio"],
			"category": "building"
		},
		"i-spent-a-week-automating-the-most-boring-part-of-my-gig": {
			"tags": ["series:build-logs", "automation"],
			"category": "building"
		},
		"the-first-10-minutes-of-soundcheck": {
			"category": "music",
			"tags": ["gigs", "performance"]
		}
	},
	"series": [
		{
			"slug": "the-operator-papers",
			"name": "The Operator Papers",
			"description": "The operator thesis in order: the idea, the org, the build, the attack, the friction, the rules.",
			"posts": [
				"the-parsing-layer",
				"i-run-a-5-layer-ai-org",
				"fourteen-hours",
				"the-voice-that-wasnt-mine",
				"i-keep-trying-to-teach-you-to-walk",
				"stop-writing-instructions-start-writing"
			]
		},
		{
			"slug": "top-of-my-mind",
			"name": "Top of My Mind",
			"description": "The Medium collection under its own publication name: one long honest document, oldest arc to newest.",
			"posts": [
				"living-in-a-loop",
				"life-is-a-flood-most-are-trying-not-to-drown-in",
				"these-currents-move-but-also-drown",
				"i-cant-solve-this-but-i-can-see-you",
				"i-got-stuck-and-god-is-still-unsticking-me",
				"no-questions-just-observation-and-resolve",
				"sorry-for-stumbling",
				"understanding-my-neurodivergent-operating-system"
			]
		},
		{
			"slug": "the-steady-operator",
			"name": "The Steady Operator",
			"description": "Operating essays born on Substack, at home on the blog.",
			"posts": ["you-do-not-need-a-new-life"]
		},
		{
			"slug": "build-logs",
			"name": "Build Logs",
			"description": "Short product notes from the bench, grouped so they read as a journal instead of clutter.",
			"posts": [
				"ship-it-broken",
				"forge-a-start-engine-for-builders",
				"profolio-v1-real-accounts-real-backend",
				"i-spent-a-week-automating-the-most-boring-part-of-my-gig"
			]
		}
	],
	"imports": [
		{
			"slug": "i-cant-solve-this-but-i-can-see-you",
			"title": "I can’t solve this, but i can see you",
			"excerpt": "I Can’t Fix Your Flood, but I Can Listen Differently — And Hope You’ll Do the Same",
			"publishedAt": "2024-11-29T09:00:03Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/the-top-of-my-mind/i-cant-solve-this-but-i-can-see-you-9f6a511af8cf",
			"wordCount": 829,
			"bodyText": "I can’t solve it, but I see you\n\n“Hearing the Flood: Learning to Listen to What Others Carry”\n\n— — — — -\n\nI’ve spent a lot of time writing about what it’s like to live in my own mental flood — the constant overthinking, the weight of masking, and the marathon of just trying to exist in a world that doesn’t always feel built for me. But if there’s one thing I’ve learned through this process, it’s that I can’t solve anyone else’s flood. I can’t save them from their struggle or give them a roadmap out of it. I wish I could. But what I can do is listen differently now. I can hear someone else’s experience in a way that I wasn’t capable of before — not because I have all the answers, but because I know what it feels like to carry something invisible and heavy.\n\nThe truth is, no two floods are the same. What overwhelms me might be a steady flow for someone else, and what feels insurmountable to someone else might be a current I’ve already learned to navigate. But that doesn’t make anyone’s experience less valid or less worthy of understanding. It just means we’re all doing the best we can with what we’ve been handed — trying to swim in waters that feel deeper or colder than they should.\n\nI Can’t Solve You, but I Can See You\n\nWhen I was deep in my own spiral, the last thing I needed was someone trying to “fix” me. Well-meaning advice or platitudes only made me feel more isolated, like my inability to take their suggestions was just further proof that I was broken. What I needed wasn’t a solution — it was to feel understood, to know that someone could sit with me in the mess of it without trying to clean it up.\n\nThat’s what I try to offer now: presence without pressure. I’ve learned that I don’t have to fix someone else’s flood to make a difference. I don’t have to wade into their waters and try to pull them out. All I have to do is let them know I see them. That I’m here. That their experience matters, even if it’s messy, even if I can’t fully understand it.\n\nListening Without Solving\n\nHearing someone differently means letting go of the instinct to respond, to advise, to fix. It means making space for their story without needing to center myself in it. It means resisting the urge to compare struggles or offer quick solutions, and instead just letting their words sit between us, as they are.\n\nThis is harder than it sounds, especially when you care about someone and want to ease their burden. But I’ve come to understand that the best thing I can do isn’t to lighten their load — it’s to validate it. To let them feel seen, without judgment or expectation. And sometimes, that’s enough.\n\nHoping for Reciprocation\n\nAt the same time, I’ve started to hope that others can meet me in the same way. That they, too, can listen without trying to fix me. That they can hear what I’m saying — really hear it — without feeling the need to tell me it’s going to be okay, or that I’ll figure it out, or that it could always be worse.\n\nWhat I hope for is mutual recognition: a willingness to sit in the discomfort of someone else’s experience without needing to smooth it over. To create a space where vulnerability isn’t met with solutions but with understanding. I think that’s what so many of us are looking for — not answers, but connection. Not someone to save us, but someone to remind us that we’re not alone.\n\nThe Power of Being Heard\n\nThere’s something profound about being heard — truly heard. It’s not a solution, and it doesn’t make the flood go away. But it shifts something. It reminds you that you’re not invisible, that your experience isn’t insignificant. And that can be enough to keep you going, to keep you treading water for one more day.\n\nI don’t claim to have this all figured out. I’m still learning how to listen, how to hold space for others while carrying my own weight. But if there’s one thing I’ve gained from my own experience, it’s this: we don’t need to save each other to make an impact. Sometimes, the most powerful thing we can do is simply acknowledge the flood — ours, theirs, all of it — and keep showing up, even when the waters feel too deep.\n\nI don’t know what your flood looks like. I don’t know how you navigate it or what keeps you afloat. But I see you. I hear you. And I hope, in some small way, that we can learn to carry these storms together — not by solving them, but by honoring them, and by reminding each other that we’re not alone in the fight.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13b3e6ffa0",
						"text": "I can’t solve it, but I see you",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2deedaf5d0",
						"text": "“Hearing the Flood: Learning to Listen to What Others Carry”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3c13b1be50",
						"text": "— — — — -",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4e12ca0880",
						"text": "I’ve spent a lot of time writing about what it’s like to live in my own mental flood — the constant overthinking, the weight of masking, and the marathon of just trying to exist in a world that doesn’t always feel built for me. But if there’s one thing I’ve learned through this process, it’s that I can’t solve anyone else’s flood. I can’t save them from their struggle or give them a roadmap out of it. I wish I could. But what I can do is listen differently now. I can hear someone else’s experience in a way that I wasn’t capable of before — not because I have all the answers, but because I know what it feels like to carry something invisible and heavy.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5f0d4afe50",
						"text": "The truth is, no two floods are the same. What overwhelms me might be a steady flow for someone else, and what feels insurmountable to someone else might be a current I’ve already learned to navigate. But that doesn’t make anyone’s experience less valid or less worthy of understanding. It just means we’re all doing the best we can with what we’ve been handed — trying to swim in waters that feel deeper or colder than they should.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6aedd82080",
						"text": "I Can’t Solve You, but I Can See You",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7bbb960560",
						"text": "When I was deep in my own spiral, the last thing I needed was someone trying to “fix” me. Well-meaning advice or platitudes only made me feel more isolated, like my inability to take their suggestions was just further proof that I was broken. What I needed wasn’t a solution — it was to feel understood, to know that someone could sit with me in the mess of it without trying to clean it up.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8ebaa1def0",
						"text": "That’s what I try to offer now: presence without pressure. I’ve learned that I don’t have to fix someone else’s flood to make a difference. I don’t have to wade into their waters and try to pull them out. All I have to do is let them know I see them. That I’m here. That their experience matters, even if it’s messy, even if I can’t fully understand it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9fb9518ae0",
						"text": "Listening Without Solving",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10f22450410",
						"text": "Hearing someone differently means letting go of the instinct to respond, to advise, to fix. It means making space for their story without needing to center myself in it. It means resisting the urge to compare struggles or offer quick solutions, and instead just letting their words sit between us, as they are.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11f2257d1b0",
						"text": "This is harder than it sounds, especially when you care about someone and want to ease their burden. But I’ve come to understand that the best thing I can do isn’t to lighten their load — it’s to validate it. To let them feel seen, without judgment or expectation. And sometimes, that’s enough.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12e77e490a0",
						"text": "Hoping for Reciprocation",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13eda09ef10",
						"text": "At the same time, I’ve started to hope that others can meet me in the same way. That they, too, can listen without trying to fix me. That they can hear what I’m saying — really hear it — without feeling the need to tell me it’s going to be okay, or that I’ll figure it out, or that it could always be worse.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s144e05cc560",
						"text": "What I hope for is mutual recognition: a willingness to sit in the discomfort of someone else’s experience without needing to smooth it over. To create a space where vulnerability isn’t met with solutions but with understanding. I think that’s what so many of us are looking for — not answers, but connection. Not someone to save us, but someone to remind us that we’re not alone.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s15914f95d90",
						"text": "The Power of Being Heard",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16038712fe0",
						"text": "There’s something profound about being heard — truly heard. It’s not a solution, and it doesn’t make the flood go away. But it shifts something. It reminds you that you’re not invisible, that your experience isn’t insignificant. And that can be enough to keep you going, to keep you treading water for one more day.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s175d11bcb70",
						"text": "I don’t claim to have this all figured out. I’m still learning how to listen, how to hold space for others while carrying my own weight. But if there’s one thing I’ve gained from my own experience, it’s this: we don’t need to save each other to make an impact. Sometimes, the most powerful thing we can do is simply acknowledge the flood — ours, theirs, all of it — and keep showing up, even when the waters feel too deep.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1856546b250",
						"text": "I don’t know what your flood looks like. I don’t know how you navigate it or what keeps you afloat. But I see you. I hear you. And I hope, in some small way, that we can learn to carry these storms together — not by solving them, but by honoring them, and by reminding each other that we’re not alone in the fight.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "i-got-stuck-and-god-is-still-unsticking-me",
			"title": "I Got Stuck. And God Is Still Unsticking Me.",
			"excerpt": "![](https://cdn-images-1.medium.com/max/1024/1*Vp5aGNoUEh1-xCwPC8cc4g@2x.jpeg) Photo by Javardh on [Unsplash](https://unsplash.com/?utm_source=medium&utm_medium=referral) There.",
			"publishedAt": "2025-08-17T09:54:58Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind", "faith"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/daily-writing-random-thoughts/i-got-stuck-and-god-is-still-unsticking-me-07be27965c8f",
			"wordCount": 848,
			"bodyText": "Photo by Javardh on Unsplash\n\nThere are some truths I’ve circled for years like a wounded animal — afraid to speak them, afraid of what they’d mean if I did. But healing begins where honesty starts, and for me, that begins here:\n\nI struggle to swallow what I now believe I can finally be proud of.\n\nBut even pride — if it’s not anchored in humility — can mask pain. The pain I’ve caused others. The damage left in my wake. And so, I offer this not as an excuse, but as a confession. One with its own altar.\n\n“I knew it the moment I met You. And I’m sorry it took me so long to catch up.\n\nI got stuck.”\n\n— To God, from the prodigal in me\n\n🌀 This reel hit me like a freight train.\n\n⸻\n\nUnlearning Myself: What God Is Teaching Me\n\nTransformation isn’t a switch. It’s a slow, daily turning — repentance in action. And these are the muscles I’m rebuilding with God’s help. Muscles that atrophied in addiction, arrogance, avoidance, and performance.\n\nI Struggled to See Past Myself\n\nI assumed everyone processed pain like I did. That silence was safe. That numbing was normal. But God has shown me the beauty in seeing others clearly — not just as extensions of me, but as His creation. People with their own needs, wiring, and wounds. I’m learning to listen differently. Slowly. With grace.\n\n2. I Confused Whimsy for Worth\n\nFor a long time, I chased novelty and chaos as a form of comfort. I mistook excitement for intimacy and spontaneity for purpose. But whimsy untethered from wisdom wrecks homes and hearts. God is showing me that discipline and devotion are the true rhythm of love — not dopamine hits, but daily bread.\n\n3. I Am an Addict\n\nThere. I said it. Not to wear it like a name tag, but to expose it to the Light. Addiction in my life has been subtle — strategic, even. It let me perform while perishing inside. But naming it has given me a new frame:\n\n“I am not my addiction. I am God’s. And He has plans for my freedom.”\n\n4. Intimacy Used to Feel Unsafe\n\nFor years, I was afraid to be truly seen. The moment closeness came, so did my fear. “You’re not wanted,” said the voice in my head. “You’re not safe. Not lovable. Not worth keeping.”\n\nBut God — Abba — has been rewriting that script. Intimacy with Him is healing intimacy with others. And now I know:\n\nVulnerability is not a liability — it’s a vessel for love.\n\n5. Trust Is Built in Stillness\n\nGod isn’t in the noise. He’s in the whisper. In the quiet. In the waiting. And if I’m honest, patience has never been my strong suit. But I’m learning that trust is less about control and more about surrender.\n\nNot “How can I fix this?” but “God, how can I follow You through this?”\n\n⸻\n\nWhat I See in Myself (Through God’s Eyes)\n\n• A beloved son — scarred but sanctified\n\n• A man called to lead with tenderness, not toughness\n\n• A soul reclaiming purpose from pain\n\n• A vessel being shaped for healing, not hiding\n\n• Someone willing to sit in the fire until the gold shines through\n\n⸻\n\nWhat I Want to Offer to the People I Love\n\n• Consistency, not chaos\n\n• Truth, not just transparency\n\n• Peace, not performance\n\n• Repentance, not rationalization\n\n• Support without smothering, presence without pressure\n\n⸻\n\nSupporting the Ones I’ve Hurt\n\nI don’t just want to be different. I want to be dependable. And that means learning what safety feels like — not just for me, but for others.\n\nHere’s what I’m learning to offer:\n\n• Regulated presence. If I’m anxious, I don’t dump that on others. I bring it to God first.\n\n• Listening without defending. Even when I want to justify, I practice being still.\n\n• Owning my past. I don’t pretend it didn’t happen. I let it testify to how far God’s brought me.\n\n• Seeking repair, not just relief.\n\n• Showing up. Over and over and over again.\n\n⸻\n\nWhere I’m Placing My Hope\n\nThis reel reminded me: recovery isn’t just about sobriety. It’s about surrender. And I’m learning to surrender daily to:\n\n• God’s timing\n\n• God’s healing\n\n• God’s mercy\n\n• God’s discipline\n\n• God’s purpose for my pain\n\n⸻\n\nFinal Word\n\nTo the ones reading this who feel like they’ve burned every bridge —\n\nTo the ones who wear shame like skin —\n\nTo the ones who wonder if healing is real —\n\nLet me say this plainly:\n\nYou are not beyond redemption.\n\nThe same God who met me at my lowest is meeting you now.\n\nNot to condemn you. But to carry you. To call you home.\n\nHe’s not in a rush. But He is near. And He is patient.\n\nAnd if you’re willing to get unstuck, He’ll walk you out.\n\nStep by step.\n\nDay by day.\n\nGrace by grace.\n\nThis is where my new chapter begins.\n\n⸻\n\n⸻",
			"body": [
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [{
						"_key": "link0",
						"_type": "link",
						"href": "https://unsplash.com/?utm_source=medium&utm_medium=referral"
					}],
					"children": [{
						"_type": "span",
						"_key": "s2bdbe67060",
						"text": "Photo by Javardh on ",
						"marks": []
					}, {
						"_type": "span",
						"_key": "s2dff358ae1",
						"text": "Unsplash",
						"marks": ["link0"]
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3d78491db0",
						"text": "There are some truths I’ve circled for years like a wounded animal — afraid to speak them, afraid of what they’d mean if I did. But healing begins where honesty starts, and for me, that begins here:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4217766240",
						"text": "I struggle to swallow what I now believe I can finally be proud of.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5165f7bc30",
						"text": "But even pride — if it’s not anchored in humility — can mask pain. The pain I’ve caused others. The damage left in my wake. And so, I offer this not as an excuse, but as a confession. One with its own altar.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6876a30970",
						"text": "“I knew it the moment I met You. And I’m sorry it took me so long to catch up.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7e4f52d0c0",
						"text": "I got stuck.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8c447dde80",
						"text": "— To God, from the prodigal in me",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9c1735a520",
						"text": "🌀 This reel hit me like a freight train.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11083f053c0",
						"text": "Unlearning Myself: What God Is Teaching Me",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12bb22864c0",
						"text": "Transformation isn’t a switch. It’s a slow, daily turning — repentance in action. And these are the muscles I’m rebuilding with God’s help. Muscles that atrophied in addiction, arrogance, avoidance, and performance.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s134e5a25af0",
						"text": "I Struggled to See Past Myself",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s140f451e0c0",
						"text": "I assumed everyone processed pain like I did. That silence was safe. That numbing was normal. But God has shown me the beauty in seeing others clearly — not just as extensions of me, but as His creation. People with their own needs, wiring, and wounds. I’m learning to listen differently. Slowly. With grace.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s15fc6ccde90",
						"text": "2. I Confused Whimsy for Worth",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1672d3a4c20",
						"text": "For a long time, I chased novelty and chaos as a form of comfort. I mistook excitement for intimacy and spontaneity for purpose. But whimsy untethered from wisdom wrecks homes and hearts. God is showing me that discipline and devotion are the true rhythm of love — not dopamine hits, but daily bread.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17b15397990",
						"text": "3. I Am an Addict",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s181bb329510",
						"text": "There. I said it. Not to wear it like a name tag, but to expose it to the Light. Addiction in my life has been subtle — strategic, even. It let me perform while perishing inside. But naming it has given me a new frame:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1910c846400",
						"text": "“I am not my addiction. I am God’s. And He has plans for my freedom.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2081bb81960",
						"text": "4. Intimacy Used to Feel Unsafe",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s21d32c1f950",
						"text": "For years, I was afraid to be truly seen. The moment closeness came, so did my fear. “You’re not wanted,” said the voice in my head. “You’re not safe. Not lovable. Not worth keeping.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b022",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s226fa63a360",
						"text": "But God — Abba — has been rewriting that script. Intimacy with Him is healing intimacy with others. And now I know:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b023",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s239a926c5a0",
						"text": "Vulnerability is not a liability — it’s a vessel for love.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b024",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s24ecb0bb480",
						"text": "5. Trust Is Built in Stillness",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b025",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s25597e140e0",
						"text": "God isn’t in the noise. He’s in the whisper. In the quiet. In the waiting. And if I’m honest, patience has never been my strong suit. But I’m learning that trust is less about control and more about surrender.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b026",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s267d81bd270",
						"text": "Not “How can I fix this?” but “God, how can I follow You through this?”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b027",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s27902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b028",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s280bf17bdf0",
						"text": "What I See in Myself (Through God’s Eyes)",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b029",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2972a12fae0",
						"text": "• A beloved son — scarred but sanctified",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b030",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s301f9905aa0",
						"text": "• A man called to lead with tenderness, not toughness",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b031",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31042aae370",
						"text": "• A soul reclaiming purpose from pain",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b032",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s324bdcbabd0",
						"text": "• A vessel being shaped for healing, not hiding",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b033",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s33521005a50",
						"text": "• Someone willing to sit in the fire until the gold shines through",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b034",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s34902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b035",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35188b67340",
						"text": "What I Want to Offer to the People I Love",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b036",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s36d1b73b540",
						"text": "• Consistency, not chaos",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b037",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s37878a102f0",
						"text": "• Truth, not just transparency",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b038",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s38213ec5cd0",
						"text": "• Peace, not performance",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b039",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s397c1151950",
						"text": "• Repentance, not rationalization",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b040",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s40a2fa76820",
						"text": "• Support without smothering, presence without pressure",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b041",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s41902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b042",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s420bff2b6e0",
						"text": "Supporting the Ones I’ve Hurt",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b043",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s43d33268d30",
						"text": "I don’t just want to be different. I want to be dependable. And that means learning what safety feels like — not just for me, but for others.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b044",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s449a2e3ce60",
						"text": "Here’s what I’m learning to offer:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b045",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s451e690bdf0",
						"text": "• Regulated presence. If I’m anxious, I don’t dump that on others. I bring it to God first.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b046",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s460c7d11d40",
						"text": "• Listening without defending. Even when I want to justify, I practice being still.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b047",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4770a1ab3f0",
						"text": "• Owning my past. I don’t pretend it didn’t happen. I let it testify to how far God’s brought me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b048",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s48d50f086a0",
						"text": "• Seeking repair, not just relief.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b049",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s496cec68110",
						"text": "• Showing up. Over and over and over again.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b050",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s50902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b051",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s51055f788e0",
						"text": "Where I’m Placing My Hope",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b052",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s525adec9370",
						"text": "This reel reminded me: recovery isn’t just about sobriety. It’s about surrender. And I’m learning to surrender daily to:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b053",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s533ae71dd50",
						"text": "• God’s timing",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b054",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s543f51c0720",
						"text": "• God’s healing",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b055",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s55b4d5c1940",
						"text": "• God’s mercy",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b056",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s56073fb67d0",
						"text": "• God’s discipline",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b057",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s57435912a50",
						"text": "• God’s purpose for my pain",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b058",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s58902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b059",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s59043bfcd50",
						"text": "Final Word",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b060",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s60ad2053480",
						"text": "To the ones reading this who feel like they’ve burned every bridge —",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b061",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s61ac7f7c560",
						"text": "To the ones who wear shame like skin —",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b062",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s627c92298e0",
						"text": "To the ones who wonder if healing is real —",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b063",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s630b6b71660",
						"text": "Let me say this plainly:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b064",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s64afad16050",
						"text": "You are not beyond redemption.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b065",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s65cb1ff3dd0",
						"text": "The same God who met me at my lowest is meeting you now.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b066",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s66ce535b430",
						"text": "Not to condemn you. But to carry you. To call you home.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b067",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s676534a6120",
						"text": "He’s not in a rush. But He is near. And He is patient.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b068",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s681f1d6af00",
						"text": "And if you’re willing to get unstuck, He’ll walk you out.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b069",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s69acf104170",
						"text": "Step by step.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b070",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s708cf4027b0",
						"text": "Day by day.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b071",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7149450f640",
						"text": "Grace by grace.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b072",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s72977fd4610",
						"text": "This is where my new chapter begins.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b073",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s73902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b074",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s74902a35660",
						"text": "⸻",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "i-run-a-5-layer-ai-org",
			"title": "I Run a 5-Layer AI Org and the Org Chart Is the Product",
			"excerpt": "This week I did something that sounds absurd until you see it work: I wrote an org chart for my artificial intelligence. Not a metaphor. A real one. Five layers, three execution.",
			"publishedAt": "2026-10-15T04:55:42.157Z",
			"category": "ai-and-operators",
			"tags": [
				"series:operator-papers",
				"agents",
				"org-design"
			],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/i-gave-my-ai-an-org-chart-its-the",
			"wordCount": 907,
			"bodyText": "This week I did something that sounds absurd until you see it work: I wrote an org chart for my artificial intelligence.\n\nNot a metaphor. A real one. Five layers, three execution arms, eight standing work lanes, a triage runbook, hard rules, and kill switches. It’s published here: https://stevepeeleii.com/scaffolding/organization\n\nHere’s why.\n\nThe night it clicked\n\nI was drowning in AI tools. ChatGPT tabs, automation platforms, scheduled jobs I’d forgotten about — every one of them smart, none of them coordinated. I’d ask one thing to draft an email and another thing to check the CRM, and neither knew the other existed. I was spending more time managing my AI setup than the setup was saving me.\n\nAnd then the obvious thing hit me: the problem was never the intelligence. It was the lack of organization. I didn’t need a smarter assistant. I needed middle management.\n\nEvery company on earth figured this out centuries ago. One person can’t do everything, so you build layers: someone sets direction, someone runs the operation, teams execute defined lanes of work, and there’s a written record of who decided what. Why was I running my AI like a junk drawer instead?\n\nWhat I built\n\nLayer 0 is me. I set direction and own the gates — money, sends, filings, commitments. Nothing in those categories moves without my explicit word.\n\nLayer 1 is Lauren, my AI COO. She’s the singular interface. Everything I ask goes through her; every result comes back through her. She owns judgment, my voice, dev work, and triage. This was the key decision: one brain, not five tools.\n\nLayer 2 is her three direct reports : the Grokbot execution team (mechanical work — inbox triage, CRM hygiene, research, drafts; they never send or publish anything), side-chat specialists (design, prospecting, social presence), and a cron layer of silent watchers (deploy monitors, buyer watch, changelog updater).\n\nLayer 3 is eight standing lanes — the recurring mechanical work, each a permanent work order with a contract: what goes in, what comes out, where it lands, and crucially, what the bot is not allowed to do.\n\nLayer 4 is the platforms — Vercel, GitHub, Supabase, Linear, HubSpot, and the rest. Each one has to earn its place with a concrete reason it stays.\n\nThe part I’m proudest of\n\nEvery job the execution team gets is a seven-field task order: named bot, exact inputs, output format and destination, approval boundary, escalation path, success metric, kill switch. No seven fields, no job.\n\nThe approval boundary is the field that matters. It’s a written sentence like “flag, sort, and prioritize only — never replies to anyone.” That sentence is what lets a bot run at 3 AM while I sleep. The boundary is the trust.\n\nAnd the kill switches are real. One comment — “PAUSE inbox-triage” — and the lane stops within 30 minutes. If I ever say “stop,” everything halts immediately. A gate violation kills the lane the same day. I delegated more because I can revoke it instantly, not in spite of that.\n\nThe principle underneath it\n\nHere’s the thing I keep coming back to: the scarce resource was never the AI. It’s the AI’s attention.\n\nLauren’s tokens and judgment are a budget. Every token she spends sorting my inbox is one she can’t spend on system architecture or writing in my voice. So the whole org is really a resource allocation system — mechanical work flows downhill to the cheapest layer that can handle it, sequenced by what burns the most capacity first.\n\nThere’s even a standing rule now: whenever Lauren catches herself doing work the execution team could handle just as well, she files the task order and tells me. The system gets cheaper the longer it runs. That’s the part that feels like compound interest.\n\nWhat a day looks like now\n\n6 AM: the brief is waiting — overnight pipeline changes, today’s calendar, anything the watcher layer flagged. Not raw data; Lauren’s refined version, with her read on what matters.\n\nThrough the day: I talk to her like I’d talk to a COO. Terse is fine. She triages — handles it, delegates it to a lane, or brings me a decision with options and a recommendation. The bot team runs its lanes on schedule: triage every 30 minutes, hygiene at 2 AM, listening twice daily.\n\nEvening: meeting prep for tomorrow lands. Drafts park where I can review them. Nothing sent, nothing published, nothing spent without my word — but everything ready for my word.\n\nThe quiet is the tell. When the system works, I don’t hear from it. The cron layer is silent when clean. The lanes hum. I only get surfaced what needs my judgment, which is exactly the job description I wrote for myself at Layer 0.\n\nWhy I’m telling you this\n\nNot because my exact stack matters — it won’t match yours. But the shape transfers:\n\n-\n\nOne interface. Route everything through one brain before it fans out.\n\n-\n\nWritten lanes. Recurring work gets a standing contract with an approval boundary, not a fresh prompt.\n\n-\n\nA triage rule. Gate → you decide. Mechanical → the bots. Judgment → the brain. Ambiguous → the brain triages.\n\n-\n\ns.** Delegation without a pause button is hope, not management.\n\nI spent years collecting AI tools. The week I stopped and wrote an org chart instead, everything got quieter — and more got done.\n\nFull chart, lane contracts, and runbook: https://stevepeeleii.com/scaffolding/organization",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s159a1c5670",
						"text": "This week I did something that sounds absurd until you see it work: I wrote an org chart for my artificial intelligence.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s29354e9d20",
						"text": "Not a metaphor. A real one. Five layers, three execution arms, eight standing work lanes, a triage runbook, hard rules, and kill switches. It’s published here: https://stevepeeleii.com/scaffolding/organization",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3c745c6090",
						"text": "Here’s why.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4ca91b68a0",
						"text": "The night it clicked",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s530933f050",
						"text": "I was drowning in AI tools. ChatGPT tabs, automation platforms, scheduled jobs I’d forgotten about — every one of them smart, none of them coordinated. I’d ask one thing to draft an email and another thing to check the CRM, and neither knew the other existed. I was spending more time managing my AI setup than the setup was saving me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6e1a530dc0",
						"text": "And then the obvious thing hit me: the problem was never the intelligence. It was the lack of organization. I didn’t need a smarter assistant. I needed middle management.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s78bbe025c0",
						"text": "Every company on earth figured this out centuries ago. One person can’t do everything, so you build layers: someone sets direction, someone runs the operation, teams execute defined lanes of work, and there’s a written record of who decided what. Why was I running my AI like a junk drawer instead?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8d79bc91c0",
						"text": "What I built",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s93976d0100",
						"text": "Layer 0 is me.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s935064e961",
						"text": " I set direction and own the gates — money, sends, filings, commitments. Nothing in those categories moves without my explicit word.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10dda7b8900",
						"text": "Layer 1 is Lauren",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s102436d49e1",
						"text": ", my AI COO. She’s the singular interface. Everything I ask goes through her; every result comes back through her. She owns judgment, my voice, dev work, and triage. This was the key decision: one brain, not five tools.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s119d3609bd0",
						"text": "Layer 2 is her three direct reports",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s1147b7c5d81",
						"text": " : the Grokbot execution team (mechanical work — inbox triage, CRM hygiene, research, drafts; they never send or publish anything), side-chat specialists (design, prospecting, social presence), and a cron layer of silent watchers (deploy monitors, buyer watch, changelog updater).",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s122fc9f9800",
							"text": "Layer 3 is eight standing lanes",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s129a8c30b41",
							"text": " — the recurring mechanical work, each a permanent work order with a contract: what goes in, what comes out, where it lands, and crucially, what the bot is ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s12453194592",
							"text": "not allowed to do",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s125058f1af3",
							"text": ".",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13890599230",
						"text": "Layer 4 is the platforms",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s13b4b1c1a01",
						"text": " — Vercel, GitHub, Supabase, Linear, HubSpot, and the rest. Each one has to earn its place with a concrete reason it stays.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s147e1c890e0",
						"text": "The part I’m proudest of",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1550d7cab60",
						"text": "Every job the execution team gets is a seven-field task order: named bot, exact inputs, output format and destination, approval boundary, escalation path, success metric, kill switch. No seven fields, no job.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16a6bc43880",
						"text": "The approval boundary is the field that matters. It’s a written sentence like “flag, sort, and prioritize only — never replies to anyone.” That sentence is what lets a bot run at 3 AM while I sleep. The boundary is the trust.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s1753313e5f0",
							"text": "And the kill switches are real. One comment — “PAUSE inbox-triage” — and the lane stops within 30 minutes. If I ever say “stop,” everything halts immediately. A gate violation kills the lane the same day. I delegated more ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s17cc70865f1",
							"text": "because",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s1738619f062",
							"text": " I can revoke it instantly, not in spite of that.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18e56fead40",
						"text": "The principle underneath it",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19ac3795820",
						"text": "Here’s the thing I keep coming back to: the scarce resource was never the AI. It’s the AI’s attention.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s208d8095d40",
						"text": "Lauren’s tokens and judgment are a budget. Every token she spends sorting my inbox is one she can’t spend on system architecture or writing in my voice. So the whole org is really a resource allocation system — mechanical work flows downhill to the cheapest layer that can handle it, sequenced by what burns the most capacity first.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s218d0b95da0",
						"text": "There’s even a standing rule now: whenever Lauren catches herself doing work the execution team could handle just as well, she files the task order and tells me. The system gets cheaper the longer it runs. That’s the part that feels like compound interest.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b022",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s22fe17c9760",
						"text": "What a day looks like now",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b023",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2329d0b1650",
						"text": "6 AM: the brief is waiting — overnight pipeline changes, today’s calendar, anything the watcher layer flagged. Not raw data; Lauren’s refined version, with her read on what matters.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b024",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s24c38c72bb0",
						"text": "Through the day: I talk to her like I’d talk to a COO. Terse is fine. She triages — handles it, delegates it to a lane, or brings me a decision with options and a recommendation. The bot team runs its lanes on schedule: triage every 30 minutes, hygiene at 2 AM, listening twice daily.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b025",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s252aafe2eb0",
							"text": "Evening: meeting prep for tomorrow lands. Drafts park where I can review them. Nothing sent, nothing published, nothing spent without my word — but everything ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s25b2fdab231",
							"text": "ready",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s2520f529d12",
							"text": " for my word.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b026",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s264ae9024e0",
						"text": "The quiet is the tell. When the system works, I don’t hear from it. The cron layer is silent when clean. The lanes hum. I only get surfaced what needs my judgment, which is exactly the job description I wrote for myself at Layer 0.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b027",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s27655854980",
						"text": "Why I’m telling you this",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b028",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s288f2667ba0",
						"text": "Not because my exact stack matters — it won’t match yours. But the shape transfers:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b029",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s29336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b030",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s30b5b948f90",
						"text": "One interface.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s303a8bc1961",
						"text": " Route everything through one brain before it fans out.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b031",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b032",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s32ddf7d9840",
						"text": "Written lanes.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s324081bc591",
						"text": " Recurring work gets a standing contract with an approval boundary, not a fresh prompt.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b033",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s33336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b034",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s34ac3fc25b0",
						"text": "A triage rule.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s34302f8f5f1",
						"text": " Gate → you decide. Mechanical → the bots. Judgment → the brain. Ambiguous → the brain triages.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b035",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b036",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3603c7c0ac0",
						"text": "s",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s36ce8ed37d1",
						"text": ".** Delegation without a pause button is hope, not management.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b037",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s377e6ee8940",
						"text": "I spent years collecting AI tools. The week I stopped and wrote an org chart instead, everything got quieter — and more got done.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b038",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s38d15cc68a0",
						"text": "Full chart, lane contracts, and runbook: https://stevepeeleii.com/scaffolding/organization",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "i-spent-a-week-automating-the-most-boring-part-of-my-gig",
			"title": "I spent a week automating the most boring part of my gig",
			"excerpt": "There's a specific kind of tired that hits at 1am when the input list finally arrives and you open PowerPoint. You know the routine. Rectangles for the drums. Smaller rectangles.",
			"publishedAt": "2026-10-10T12:10:38.353Z",
			"category": "building",
			"tags": ["series:build-logs", "automation"],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/i-spent-a-week-automating-the-most",
			"wordCount": 310,
			"bodyText": "There's a specific kind of tired that hits at 1am when the input list finally arrives and you open PowerPoint.\n\nYou know the routine. Rectangles for the drums. Smaller rectangles for the wedges. Labels in 10pt font. Export a PDF that looks like it was made by someone who gave up halfway through — because you did.\n\nI've done this hundreds of times. And at some point this week I thought: why? What's actually hard about this?\n\nThe mic choices aren't hard. Kick gets a Beta 52. Snare gets a 57. It's the same answer 90% of the time — the only real thinking is the weird 10%, and even that's just pattern matching.\n\nThe stage layout isn't hard. Drums back center, vocals up front, everyone knows the vocabulary.\n\nThe channel sheet isn't hard. It's formatting. Number, instrument, mic, stand, notes.\n\nNone of it is hard. It's just tedious. So I built StagePlot AI to do the tedious part.\n\nYou paste the input list. It handles the defaults, draws the plot, formats the sheet. If you disagree with a mic choice, you override it — \"gtr1 e609\" — because your judgment still matters. The tool just stops making you retype the obvious stuff.\n\nI'm putting this out there to see if it's useful to anyone besides me. It's free to try. If engineers actually use it, I'll keep building — saved bands, real PDF export, the stuff that makes it a daily driver. If not, I learned something.\n\nMy broader thinking: there's a whole category of live sound workflow that's just... un-automated tedium. Advance sheets, input lists, stage plots. Nobody's building for this because the market looks small. But small markets with real pain are fine by me.\n\nTry it if it makes sense: https://stageplot-ai-stevepeeles-projects.vercel.app/\n\nBuilt by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17ad79e2e0",
						"text": "There's a specific kind of tired that hits at 1am when the input list finally arrives and you open PowerPoint.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s271590bdb0",
						"text": "You know the routine. Rectangles for the drums. Smaller rectangles for the wedges. Labels in 10pt font. Export a PDF that looks like it was made by someone who gave up halfway through — because you did.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35fdf4b900",
						"text": "I've done this hundreds of times. And at some point this week I thought: why? What's actually hard about this?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s46f60f0e90",
						"text": "The mic choices aren't hard. Kick gets a Beta 52. Snare gets a 57. It's the same answer 90% of the time — the only real thinking is the weird 10%, and even that's just pattern matching.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s57000bb2b0",
						"text": "The stage layout isn't hard. Drums back center, vocals up front, everyone knows the vocabulary.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s61be4e8540",
						"text": "The channel sheet isn't hard. It's formatting. Number, instrument, mic, stand, notes.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7fc68263a0",
						"text": "None of it is hard. It's just tedious. So I built StagePlot AI to do the tedious part.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s800b1ecc90",
						"text": "You paste the input list. It handles the defaults, draws the plot, formats the sheet. If you disagree with a mic choice, you override it — \"gtr1 e609\" — because your judgment still matters. The tool just stops making you retype the obvious stuff.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s90eb6b5030",
						"text": "I'm putting this out there to see if it's useful to anyone besides me. It's free to try. If engineers actually use it, I'll keep building — saved bands, real PDF export, the stuff that makes it a daily driver. If not, I learned something.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10bfa63a1d0",
						"text": "My broader thinking: there's a whole category of live sound workflow that's just... un-automated tedium. Advance sheets, input lists, stage plots. Nobody's building for this because the market looks small. But small markets with real pain are fine by me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1175f555520",
						"text": "Try it if it makes sense: https://stageplot-ai-stevepeeles-projects.vercel.app/",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12ca4a4dae0",
						"text": "Built by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "life-is-a-flood-most-are-trying-not-to-drown-in",
			"title": "Life is a flood most are trying not to drown in.",
			"excerpt": "Honest inventory of what a collection of unrelated weights can mount to be and the impacts they have on daily life.",
			"publishedAt": "2024-11-09T13:17:00Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/the-top-of-my-mind/life-is-a-flood-most-are-trying-not-to-drown-in-2940ce45cb90",
			"wordCount": 1026,
			"bodyText": "Life Feels Like a Flood: Staying Afloat When the World Overwhelms\n\nSome days — or weeks, or entire stretches of life — feel like a fucking flood. Every moment is a battle to keep my head above water, to stay upright against a current of thoughts, emotions, and unspoken expectations that never seem to let up. Living with a brain wired like mine means every day is a marathon that feels impossible to finish. I’m hit with wave after wave of information, over-analysis, self-doubt, all while the world keeps demanding I keep up, that I do it with composure, that I don’t let anyone see me struggling to stay afloat.\n\nTo most people, I look like I’m functioning, like I’m keeping it together. They see the version of me that’s worked hard to show up, to seem capable, maybe even successful. But behind that facade, there’s a storm, a relentless churn of thoughts that doesn’t let up. Every interaction, every task, every tiny detail sticks, spins, loops around in my head. It’s like my brain is a sponge that never gets wrung out — absorbing everything, holding it all until it’s so full I can’t think straight.\n\nThe Mental Marathon\n\nWhen your mind operates like this, life isn’t just challenging; it’s consuming. It’s like every part of my brain is wired to process, analyze, and overthink every little thing, to the point where “letting go” isn’t an option. An offhand comment, a small change in someone’s tone, a stray look — these aren’t things that just slide off. My mind latches on, holds on tight, and runs it through a thousand scenarios, a thousand interpretations. I’m constantly running this mental marathon, and there’s no finish line. Just more steps, more waves, more of the same.\n\nAnd the kicker is, no one else sees this. People see me, the “high-functioning” version, the one who’s handling things, keeping up. But they don’t see the mental work it takes to keep that up, the sheer force it takes to act like everything is fine. They don’t see the flood; they just see someone who’s “managing.” Meanwhile, I’m left carrying it all alone, the weight of every thought, every doubt, every moment that’s etched itself into my mind.\n\nThe Exhaustion of Masking\n\nThen there’s the need to mask, to play along with the world’s definition of “normal.” Masking isn’t just faking it; it’s pretending I’m fine, pretending I’m not exhausted from interpreting, second-guessing, and filtering every reaction. It’s learning to perform some version of myself that seems more comfortable for everyone else, even if it leaves me feeling disconnected and drained. It’s like living in a costume I can’t take off, an extra layer on top of an already unrelenting mental load.\n\nThe world sees a polished version of me, the part that appears “normal.” They don’t see the flood beneath the mask, the part of me that’s fraying at the edges, struggling to keep it all together. Every time I slip, every time I can’t quite keep up, it feels like proof that I’m failing — that I’m not living up to the person I’m supposed to be. And it adds another layer to the exhaustion, another reminder that I’m just treading water in a world that expects me to swim.\n\nThe Isolation of Living in Overload\n\nThis constant state of overload comes with a profound sense of isolation. When you’re living in a flood no one else sees, it’s like there’s this wall between you and everyone else. People go about their days, able to let things go, able to brush things off, while I’m carrying every detail with me, every interaction lodged in my head, spinning, looping, replaying. It’s like I’m watching everyone from behind glass, seeing them move through the world with an ease that’s out of reach for me.\n\nThe more isolated I feel, the harder it is to even explain. I could try to tell someone that an offhand comment has spiraled into a mental loop I can’t get out of, but how do you make someone understand that? The truth is, it’s easier to stay quiet, to keep it to myself. But the more I do, the further away I drift, left treading water in a flood no one else even knows exists.\n\nThe Weight of Expectations and Self-Doubt\n\nExpectations are like another wave in this flood, pushing down harder, making it even harder to breathe. People have these assumptions — that I’ll keep up, that I’ll manage everything, that I won’t falter. And every time I slip, every time I miss a beat, it feels like proof that I’m failing, that I’m not enough. The mental marathon becomes laced with self-doubt, each step weighed down by this fear of letting people down, of not meeting the mark. And the world just keeps coming, expecting me to show up, to mask, to perform, to keep pushing, even when I feel like I’m drowning.\n\nTemporary Relief, a Momentary Reprieve\n\nWhen it all becomes too much, I reach for any kind of relief, anything that might quiet the flood, if only for a moment. Distractions, substances, anything that might take the edge off, to stop the unending cycle in my head. And for a while, it feels like a break, like I’ve managed to step out of the flood, even if it’s an illusion. But it never lasts. The flood is still there, and every temporary fix leaves me feeling more trapped, more aware of how relentless it all is.\n\nThere’s a grim cycle to it all: the harder I push to keep up, the heavier the flood feels. The more I mask, the more people expect, and the further away I feel from anyone who might understand. I’m left in this loop of overthinking, self-doubt, and exhaustion, barely able to keep my head above water, and no one even realizes it’s happening.\n\nAccepting the Flood, One Step at a Time\n\nThere’s no neat answer here. The flood is part of my reality, and it’s likely not going anywhere. People will keep expecting, the world will keep moving, and I’ll keep treading water, pushing forward.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s14289453e0",
						"text": "Life Feels Like a Flood: Staying Afloat When the World Overwhelms",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2f697ff590",
						"text": "Some days — or weeks, or entire stretches of life — feel like a fucking flood. Every moment is a battle to keep my head above water, to stay upright against a current of thoughts, emotions, and unspoken expectations that never seem to let up. Living with a brain wired like mine means every day is a marathon that feels impossible to finish. I’m hit with wave after wave of information, over-analysis, self-doubt, all while the world keeps demanding I keep up, that I do it with composure, that I don’t let anyone see me struggling to stay afloat.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3af9795e50",
						"text": "To most people, I look like I’m functioning, like I’m keeping it together. They see the version of me that’s worked hard to show up, to seem capable, maybe even successful. But behind that facade, there’s a storm, a relentless churn of thoughts that doesn’t let up. Every interaction, every task, every tiny detail sticks, spins, loops around in my head. It’s like my brain is a sponge that never gets wrung out — absorbing everything, holding it all until it’s so full I can’t think straight.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4539b469b0",
						"text": "The Mental Marathon",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s58588b5570",
						"text": "When your mind operates like this, life isn’t just challenging; it’s consuming. It’s like every part of my brain is wired to process, analyze, and overthink every little thing, to the point where “letting go” isn’t an option. An offhand comment, a small change in someone’s tone, a stray look — these aren’t things that just slide off. My mind latches on, holds on tight, and runs it through a thousand scenarios, a thousand interpretations. I’m constantly running this mental marathon, and there’s no finish line. Just more steps, more waves, more of the same.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6fb6f287c0",
						"text": "And the kicker is, no one else sees this. People see me, the “high-functioning” version, the one who’s handling things, keeping up. But they don’t see the mental work it takes to keep that up, the sheer force it takes to act like everything is fine. They don’t see the flood; they just see someone who’s “managing.” Meanwhile, I’m left carrying it all alone, the weight of every thought, every doubt, every moment that’s etched itself into my mind.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7cf04ca160",
						"text": "The Exhaustion of Masking",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s80843eaa60",
						"text": "Then there’s the need to mask, to play along with the world’s definition of “normal.” Masking isn’t just faking it; it’s pretending I’m fine, pretending I’m not exhausted from interpreting, second-guessing, and filtering every reaction. It’s learning to perform some version of myself that seems more comfortable for everyone else, even if it leaves me feeling disconnected and drained. It’s like living in a costume I can’t take off, an extra layer on top of an already unrelenting mental load.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9f4e5fe200",
						"text": "The world sees a polished version of me, the part that appears “normal.” They don’t see the flood beneath the mask, the part of me that’s fraying at the edges, struggling to keep it all together. Every time I slip, every time I can’t quite keep up, it feels like proof that I’m failing — that I’m not living up to the person I’m supposed to be. And it adds another layer to the exhaustion, another reminder that I’m just treading water in a world that expects me to swim.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10c42041970",
						"text": "The Isolation of Living in Overload",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s113ca3dc460",
						"text": "This constant state of overload comes with a profound sense of isolation. When you’re living in a flood no one else sees, it’s like there’s this wall between you and everyone else. People go about their days, able to let things go, able to brush things off, while I’m carrying every detail with me, every interaction lodged in my head, spinning, looping, replaying. It’s like I’m watching everyone from behind glass, seeing them move through the world with an ease that’s out of reach for me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12216b57100",
						"text": "The more isolated I feel, the harder it is to even explain. I could try to tell someone that an offhand comment has spiraled into a mental loop I can’t get out of, but how do you make someone understand that? The truth is, it’s easier to stay quiet, to keep it to myself. But the more I do, the further away I drift, left treading water in a flood no one else even knows exists.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1393f9be440",
						"text": "The Weight of Expectations and Self-Doubt",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s140837c9140",
						"text": "Expectations are like another wave in this flood, pushing down harder, making it even harder to breathe. People have these assumptions — that I’ll keep up, that I’ll manage everything, that I won’t falter. And every time I slip, every time I miss a beat, it feels like proof that I’m failing, that I’m not enough. The mental marathon becomes laced with self-doubt, each step weighed down by this fear of letting people down, of not meeting the mark. And the world just keeps coming, expecting me to show up, to mask, to perform, to keep pushing, even when I feel like I’m drowning.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s156643877f0",
						"text": "Temporary Relief, a Momentary Reprieve",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s169668d3950",
						"text": "When it all becomes too much, I reach for any kind of relief, anything that might quiet the flood, if only for a moment. Distractions, substances, anything that might take the edge off, to stop the unending cycle in my head. And for a while, it feels like a break, like I’ve managed to step out of the flood, even if it’s an illusion. But it never lasts. The flood is still there, and every temporary fix leaves me feeling more trapped, more aware of how relentless it all is.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17742802870",
						"text": "There’s a grim cycle to it all: the harder I push to keep up, the heavier the flood feels. The more I mask, the more people expect, and the further away I feel from anyone who might understand. I’m left in this loop of overthinking, self-doubt, and exhaustion, barely able to keep my head above water, and no one even realizes it’s happening.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s186fe95e470",
						"text": "Accepting the Flood, One Step at a Time",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19aa6ee20b0",
						"text": "There’s no neat answer here. The flood is part of my reality, and it’s likely not going anywhere. People will keep expecting, the world will keep moving, and I’ll keep treading water, pushing forward.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "living-in-a-loop",
			"title": "Living in a loop: A chaotic spiral into obsessing over everything, while not understanding anything.",
			"excerpt": "I’ve learned a lot. Part one is that my brain is different and the mental fatigue isn’t something that I chose to carry.",
			"publishedAt": "2024-11-02T16:49:57Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/an-idea/living-in-a-loop-a-chaotic-spiral-into-obsessing-over-everything-while-not-understanding-anything-6ab2137ac98e",
			"wordCount": 957,
			"bodyText": "Living in a loop: Understanding everything and nothing at all.\n\nLiving with a mind that seems to operate on a different wavelength is a constant, grinding battle. Every day, I’m faced with the reality of trying to navigate a world that doesn’t quite align with how I think, process, or experience life. Outwardly, I may look capable, put-together, and able to keep up. But beneath the surface is a relentless storm, a cycle of sleepless nights, overthinking, and a constant need to “mask” — to perform some version of “normal” that feels like wearing armor I never get to take off.\n\nThe lack of sleep is something I feel in my bones. Night after night, I lie awake, my mind replaying every conversation, every interaction, every moment where I felt out of sync with the world. I’ll analyze words and glances, dissect details, trying to understand what others seem to take in stride. It’s not just thinking — it’s an obsessive need to interpret, to make sense of every small nuance that others might brush off. My brain doesn’t have an off switch. It’s like running a marathon without rest, where every night feeds into the next day’s exhaustion, blurring the line between awake and asleep.\n\nIn that fog, small tasks become monumental. I’ll lose track of a thought mid-sentence, forget something I just did, or find myself struggling with basic details. And while those around me may not see the internal toll, they see the cracks, the lapses, and what they interpret as simple mistakes feel catastrophic to me. It’s a vicious loop — the harder I try to hold it all together, the more obvious it feels when I don’t.\n\nAnd then there’s the way others interpret these lapses, this exhaustion. People don’t see the sleepless nights or the constant adjustments I’m making to fit in. They just see someone who’s struggling to keep up, who maybe doesn’t have it as together as they thought. I’ve even been with people who took those vulnerabilities — the cracks in my facade — and used them against me. They’d tell me I was “too much,” too sensitive, or overreacting, that I needed to get over myself or try harder. And in my own doubt, I’d believe them, internalizing that criticism until I questioned my own reality.\n\nThe self-doubt is corrosive. Living with a brain that’s always a beat off from what’s expected can lead to this deep, unsettling feeling that I’m inherently flawed. And when someone close reinforces that idea, it becomes almost impossible to resist. I’d open up, thinking they’d understand, thinking they’d help me see a way out of my own head. But instead, they’d twist my words, tell me I was imagining things, that I needed to “get over it.” And in the fog of sleepless nights and self-doubt, I’d let them shape my reality until I no longer trusted myself.\n\nIt’s strange — this hyper-awareness I live with, combined with a brain that can’t seem to stop analyzing, creates a constant loop of doubt and confusion. On the one hand, I know my mind is sharp. I can see connections, patterns, things others might overlook. But then there’s the other side: the memory gaps, the brain fog, the exhaustion that makes every interaction feel like a test I’m barely passing. It’s like being two people at once, one who’s keenly aware of every detail, and one who’s struggling to remember what they just did. And when these two versions clash, it’s hard not to feel like I’m slowly coming apart at the seams.\n\nFor a while, I tried to cope by numbing it out. Substances were a way to quiet the noise, to dull the edges, to find some temporary relief from the relentless churning of my mind. But the relief was fleeting, and the aftermath left me feeling even more isolated, even more stuck in a loop that I couldn’t break. Instead of feeling free, I felt more trapped, caught between the high expectations I’d placed on myself and the reality of a mind that seemed intent on running its own chaotic path.\n\nThere’s this brutal irony in being hyper-aware of everything and yet constantly feeling like I’m missing something. It’s like I’m on the outside, watching myself, knowing how I “should” be, what’s “expected,” but unable to fully bridge that gap. I’m aware of how I don’t quite measure up, aware of the ways I might fall short, but I can’t seem to force my mind to align with what the world demands.\n\nSome nights, I wonder if this is just how it will always be — if this loop of overthinking, exhaustion, and self-doubt is my reality. I’ve tried reaching out, opening up, but it’s hard to explain something that runs so deep, that feels woven into every part of me. And asking for help, when the world is so used to seeing me as “capable” or “high-functioning,” feels like admitting defeat. Like maybe the way my mind works really is a problem, something that needs fixing.\n\nBut for now, all I can do is be honest about what this is like. There’s a strange comfort in acknowledging it, in putting it into words. This fight to live with a brain that doesn’t quite fit the world’s mold is exhausting, yes. But there’s also strength in that fight, a strange resilience in knowing that I’m here, still showing up, still navigating a world that wasn’t made for me. And maybe, just maybe, by being real about this struggle, by acknowledging both the chaos and the clarity, I can start to find a way forward — a way to live as I am, even if the world may never fully understand.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1bba935400",
						"text": "Living in a loop: Understanding everything and nothing at all.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2dfecbebc0",
						"text": "Living with a mind that seems to operate on a different wavelength is a constant, grinding battle. Every day, I’m faced with the reality of trying to navigate a world that doesn’t quite align with how I think, process, or experience life. Outwardly, I may look capable, put-together, and able to keep up. But beneath the surface is a relentless storm, a cycle of sleepless nights, overthinking, and a constant need to “mask” — to perform some version of “normal” that feels like wearing armor I never get to take off.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s32b450f7a0",
						"text": "The lack of sleep is something I feel in my bones. Night after night, I lie awake, my mind replaying every conversation, every interaction, every moment where I felt out of sync with the world. I’ll analyze words and glances, dissect details, trying to understand what others seem to take in stride. It’s not just thinking — it’s an obsessive need to interpret, to make sense of every small nuance that others might brush off. My brain doesn’t have an off switch. It’s like running a marathon without rest, where every night feeds into the next day’s exhaustion, blurring the line between awake and asleep.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s403569af90",
						"text": "In that fog, small tasks become monumental. I’ll lose track of a thought mid-sentence, forget something I just did, or find myself struggling with basic details. And while those around me may not see the internal toll, they see the cracks, the lapses, and what they interpret as simple mistakes feel catastrophic to me. It’s a vicious loop — the harder I try to hold it all together, the more obvious it feels when I don’t.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5c88974a80",
						"text": "And then there’s the way others interpret these lapses, this exhaustion. People don’t see the sleepless nights or the constant adjustments I’m making to fit in. They just see someone who’s struggling to keep up, who maybe doesn’t have it as together as they thought. I’ve even been with people who took those vulnerabilities — the cracks in my facade — and used them against me. They’d tell me I was “too much,” too sensitive, or overreacting, that I needed to get over myself or try harder. And in my own doubt, I’d believe them, internalizing that criticism until I questioned my own reality.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6ce1d0fcb0",
						"text": "The self-doubt is corrosive. Living with a brain that’s always a beat off from what’s expected can lead to this deep, unsettling feeling that I’m inherently flawed. And when someone close reinforces that idea, it becomes almost impossible to resist. I’d open up, thinking they’d understand, thinking they’d help me see a way out of my own head. But instead, they’d twist my words, tell me I was imagining things, that I needed to “get over it.” And in the fog of sleepless nights and self-doubt, I’d let them shape my reality until I no longer trusted myself.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s73182595c0",
						"text": "It’s strange — this hyper-awareness I live with, combined with a brain that can’t seem to stop analyzing, creates a constant loop of doubt and confusion. On the one hand, I know my mind is sharp. I can see connections, patterns, things others might overlook. But then there’s the other side: the memory gaps, the brain fog, the exhaustion that makes every interaction feel like a test I’m barely passing. It’s like being two people at once, one who’s keenly aware of every detail, and one who’s struggling to remember what they just did. And when these two versions clash, it’s hard not to feel like I’m slowly coming apart at the seams.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8ca39821e0",
						"text": "For a while, I tried to cope by numbing it out. Substances were a way to quiet the noise, to dull the edges, to find some temporary relief from the relentless churning of my mind. But the relief was fleeting, and the aftermath left me feeling even more isolated, even more stuck in a loop that I couldn’t break. Instead of feeling free, I felt more trapped, caught between the high expectations I’d placed on myself and the reality of a mind that seemed intent on running its own chaotic path.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s94e85daa60",
						"text": "There’s this brutal irony in being hyper-aware of everything and yet constantly feeling like I’m missing something. It’s like I’m on the outside, watching myself, knowing how I “should” be, what’s “expected,” but unable to fully bridge that gap. I’m aware of how I don’t quite measure up, aware of the ways I might fall short, but I can’t seem to force my mind to align with what the world demands.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s104e17c84e0",
						"text": "Some nights, I wonder if this is just how it will always be — if this loop of overthinking, exhaustion, and self-doubt is my reality. I’ve tried reaching out, opening up, but it’s hard to explain something that runs so deep, that feels woven into every part of me. And asking for help, when the world is so used to seeing me as “capable” or “high-functioning,” feels like admitting defeat. Like maybe the way my mind works really is a problem, something that needs fixing.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11e5a6c8510",
						"text": "But for now, all I can do is be honest about what this is like. There’s a strange comfort in acknowledging it, in putting it into words. This fight to live with a brain that doesn’t quite fit the world’s mold is exhausting, yes. But there’s also strength in that fight, a strange resilience in knowing that I’m here, still showing up, still navigating a world that wasn’t made for me. And maybe, just maybe, by being real about this struggle, by acknowledging both the chaos and the clarity, I can start to find a way forward — a way to live as I am, even if the world may never fully understand.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "no-questions-just-observation-and-resolve",
			"title": "No questions. Just observation. and Resolve…. some words.",
			"excerpt": "Lately, I’ve been paying closer attention to the quiet honesty in people’s words, actions, and convictions.",
			"publishedAt": "2025-11-22T02:49:28Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://stevepeeleii.medium.com/no-questions-just-observation-and-resolve-a41dd8dd3b78",
			"wordCount": 338,
			"bodyText": "Photo by Aravind V on Unsplash\n\nLately, I’ve been paying closer attention to the quiet honesty in people’s words, actions, and convictions. Not the polished stories we all tell, but the lived truth that spills out in how someone treats you, responds to you, or refuses to.\n\nMost conflict, I’m realizing, isn’t fate. It’s choice. Arguing is a choice. Shutting down is a choice. Fighting to be right is a choice. And every one of those choices carries its own cost.\n\nFor a long time, I kept buying into fights I didn’t actually believe in. I’d overexplain myself, rationalize every angle, and hand over emotional energy to people who weren’t listening in the first place. People who weren’t debating to understand — they were debating to diminish. And you can’t win a battle someone started just to feel taller.\n\nThere’s a moment — a quiet, grown-up moment — where you realize you don’t have to beg for understanding. You don’t have to twist yourself into knots to justify your heart to someone who has already decided it doesn’t matter. That realization stings, but it also frees.\n\nI’m an imperfect human. Deeply flawed, deeply in progress. I’m searching for God every single day, reaching, stumbling, getting back up again. That journey humbles me in all the right ways.\n\nBut one thing I’m finally proud to name out loud: I’ve been hurting because I’ve been explaining myself to people who never intended to hear me. Their argument was more important to them than any truth I could offer.\n\nAcknowledging that isn’t bitterness. It’s clarity. And clarity is mercy.\n\nI love the people in my life. And I’m learning to love myself enough to stop bleeding energy into conversations that were never meant to be healing.\n\nSo here’s my gratitude for the day: I’m thankful for the lesson. I’m thankful for the shift. And I’m thankful to God — for today, for growth, and for the courage to walk in a little more truth than yesterday.\n\nSteve Peele II / SPII",
			"body": [
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [{
						"_key": "link0",
						"_type": "link",
						"href": "https://unsplash.com/@arvind_jay_v?utm_source=medium&utm_medium=referral"
					}, {
						"_key": "link1",
						"_type": "link",
						"href": "https://unsplash.com?utm_source=medium&utm_medium=referral"
					}],
					"children": [
						{
							"_type": "span",
							"_key": "s273d8611a0",
							"text": "Photo by ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s2603e6e391",
							"text": "Aravind V",
							"marks": ["link0"]
						},
						{
							"_type": "span",
							"_key": "s2579926262",
							"text": " on ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s2dff358ae3",
							"text": "Unsplash",
							"marks": ["link1"]
						}
					]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3160b2ae60",
						"text": "Lately, I’ve been paying closer attention to the quiet honesty in people’s words, actions, and convictions. Not the polished stories we all tell, but the lived truth that spills out in how someone treats you, responds to you, or refuses to.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s464cb4a850",
						"text": "Most conflict, I’m realizing, isn’t fate. It’s choice. Arguing is a choice. Shutting down is a choice. Fighting to be right is a choice. And every one of those choices carries its own cost.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s566b688c60",
						"text": "For a long time, I kept buying into fights I didn’t actually believe in. I’d overexplain myself, rationalize every angle, and hand over emotional energy to people who weren’t listening in the first place. People who weren’t debating to understand — they were debating to diminish. And you can’t win a battle someone started just to feel taller.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6a8afed190",
						"text": "There’s a moment — a quiet, grown-up moment — where you realize you don’t have to beg for understanding. You don’t have to twist yourself into knots to justify your heart to someone who has already decided it doesn’t matter. That realization stings, but it also frees.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7a8cb6cfc0",
						"text": "I’m an imperfect human. Deeply flawed, deeply in progress. I’m searching for God every single day, reaching, stumbling, getting back up again. That journey humbles me in all the right ways.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8dbcd27db0",
						"text": "But one thing I’m finally proud to name out loud: I’ve been hurting because I’ve been explaining myself to people who never intended to hear me. Their argument was more important to them than any truth I could offer.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9bc8021630",
						"text": "Acknowledging that isn’t bitterness. It’s clarity. And clarity is mercy.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s108964d45c0",
						"text": "I love the people in my life. And I’m learning to love myself enough to stop bleeding energy into conversations that were never meant to be healing.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1136ca6a950",
						"text": "So here’s my gratitude for the day: I’m thankful for the lesson. I’m thankful for the shift. And I’m thankful to God — for today, for growth, and for the courage to walk in a little more truth than yesterday.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [{
						"_key": "link0",
						"_type": "link",
						"href": "https://medium.com/u/a71feae840f6"
					}],
					"children": [{
						"_type": "span",
						"_key": "s12cf2123000",
						"text": "Steve Peele II",
						"marks": ["link0"]
					}, {
						"_type": "span",
						"_key": "s12a94ca87b1",
						"text": " / SPII",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "profolio-v1-real-accounts-real-backend",
			"title": "Profolio v1: real accounts, real backend",
			"excerpt": "I have a folder on my computer called \"career stuff.\" Resumes from 2019, 2021, 2023. A \"master resume\" that's nine pages long. Cover letter templates with [COMPANY NAME] still in.",
			"publishedAt": "2026-10-10T12:35:46.255Z",
			"category": "building",
			"tags": ["series:build-logs", "profolio"],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/profolio-v1-real-accounts-real-backend",
			"wordCount": 300,
			"bodyText": "I have a folder on my computer called \"career stuff.\" Resumes from 2019, 2021, 2023. A \"master resume\" that's nine pages long. Cover letter templates with [COMPANY NAME] still in them.\n\nEvery time I needed to send something to someone, I'd open the folder, stare at it, and send the same generic PDF I'd sent last time. Tailoring felt like a second job.\n\nSo I built Profolio. And this week it grew up — v1 is live with real accounts and a real backend.\n\nThe concept: one private baseline. You log your projects with real metrics — not \"drove growth\" but \"pipeline +212% in two quarters.\" Your skills, your credentials, all in one place. Takes about two minutes per project once you're rolling.\n\nThen the part I actually care about: views. A view is a named slice of your baseline for a specific audience. \"For SaaS hiring managers\" gets all three projects and the cert. \"For consulting clients\" gets the two relevant projects and drops the education line. You pick what each audience sees, share it as a link, and that's the whole story they get.\n\nNothing is public until you share. The link opens a clean page — no account needed on their end. Your baseline stays private to your account.\n\nMy broader thinking: the resume is a 500-year-old format duct-taped to a world where everyone you talk to needs a different story. The answer was never \"more resumes.\" It's one source of truth, packaged per audience.\n\nFree to start — 5 projects and 1 view, enough to know if it's useful. Pro is $29 once for unlimited everything. No subscription. I don't do subscriptions for tools.\n\nTry it if it makes sense: https://profolio-stevepeeles-projects.vercel.app/\n\nBuilt by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1464720ae0",
						"text": "I have a folder on my computer called \"career stuff.\" Resumes from 2019, 2021, 2023. A \"master resume\" that's nine pages long. Cover letter templates with [COMPANY NAME] still in them.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s255ce31f60",
						"text": "Every time I needed to send something to someone, I'd open the folder, stare at it, and send the same generic PDF I'd sent last time. Tailoring felt like a second job.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3397df5870",
						"text": "So I built Profolio. And this week it grew up — v1 is live with real accounts and a real backend.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4dd43755b0",
						"text": "The concept: one private baseline. You log your projects with real metrics — not \"drove growth\" but \"pipeline +212% in two quarters.\" Your skills, your credentials, all in one place. Takes about two minutes per project once you're rolling.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5cc8780ba0",
						"text": "Then the part I actually care about: views. A view is a named slice of your baseline for a specific audience. \"For SaaS hiring managers\" gets all three projects and the cert. \"For consulting clients\" gets the two relevant projects and drops the education line. You pick what each audience sees, share it as a link, and that's the whole story they get.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6b76dbfb40",
						"text": "Nothing is public until you share. The link opens a clean page — no account needed on their end. Your baseline stays private to your account.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s77f3acce80",
						"text": "My broader thinking: the resume is a 500-year-old format duct-taped to a world where everyone you talk to needs a different story. The answer was never \"more resumes.\" It's one source of truth, packaged per audience.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s83379e51d0",
						"text": "Free to start — 5 projects and 1 view, enough to know if it's useful. Pro is $29 once for unlimited everything. No subscription. I don't do subscriptions for tools.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [{
						"_key": "link0",
						"_type": "link",
						"href": "https://profolio-stevepeeles-projects.vercel.app/"
					}],
					"children": [{
						"_type": "span",
						"_key": "s914974f4f0",
						"text": "Try it if it makes sense: https://profolio-stevepeeles-projects.vercel.app/",
						"marks": ["link0"]
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10ca4a4dae0",
						"text": "Built by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "sorry-for-stumbling",
			"title": "Sorry for stumbling or fumbling or grumbling or tumbling the wrong way or not at all or not enough.",
			"excerpt": "When enough never is and wishing will never fix it. I am not entirely sorry.",
			"publishedAt": "2023-11-25T02:53:06Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/the-top-of-my-mind/sorry-for-being-sorry-22b3ae954403",
			"wordCount": 508,
			"bodyText": "I’m sorry for giving it all yet not enough or not the right way or whatever else was wrong about giving a fuck.\n\nCalming photo to not trigger any cocked guns or explosives nearby.\n\nI apologize that my pleas and efforts weren’t enough for you to acknowledge my presence. I’m sorry that I watched as distance and misalignment dictated our “progress” despite knowing it wouldn’t lead to anything. I’m sorry that you never acknowledged the pain I carried within me, while I pushed myself to the limit just to be seen by you. I apologize for supporting a child, family, and a life that I’m not a part of, in a story that never mentions my name.\n\nI’m sorry, what I needed was to feel human again, to feel loved and cared for after enduring years of abuse like I’ve never known before.\n\nI’m sorry for chasing you to be that person for me, and I’m sorry that you never took it seriously enough to show up.\n\nI’m sorry that things played out the way they did, but I’m not sorry that I can’t even lie to myself anymore and pretend that I shouldn’t say “I told you so.”\n\nI know that mountains move through strength and a community that is aligned. While you tried to tear it down, it still moved, slowly and subtly, every day, even when your eyes were closed and your fists were clenched. My mountain moved.\n\nI’m sorry that you refuse to see things differently from the way you’ve already decided. I’m sorry that you compete to be right, when not everything is wrong. I’m sorry that you can’t find safety enough to listen to my heartfelt song, even for just three minutes, as a gesture of care for something meaningful beyond your immediate understanding.\n\nI’m sorry that you feel pain every day, but that pain is not mine to bear. I have my own pain, but I choose to wear it like black armor, even if it’s just paint, because it makes me feel different today than I did yesterday. That, to me, is strength.\n\nI’m not sorry for saving my own life, or for realizing that I didn’t need to save yours. I release you from the emotional torment that kept me sleeping in two brand new cars and working two full-time jobs in a place that wasn’t mine while saying i’m not doing enough. New car smell stained in my clothes…\n\nI release myself from the belief that trembling is normal, or that I don’t deserve support. I understand that reciprocity has two sides, and sometimes we are meant to simply observe. Unfortunately no sides are real when both are looking for a way out. To get out you first have to give in…. that’s yours to feel on the chin.\n\nI am worthy, and I am learning to be whole. With the grace of God, I will prove both. In this moment of mere inches of movement with my mountain, I pray you find some peace or hope.\n\nxx",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1e28ce9e10",
						"text": "I’m sorry for giving it all yet not enough or not the right way or whatever else was wrong about giving a fuck.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31be4807a0",
						"text": "Calming photo to not trigger any cocked guns or explosives nearby.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s43a7530360",
						"text": "I apologize that my pleas and efforts weren’t enough for you to acknowledge my presence. I’m sorry that I watched as distance and misalignment dictated our “progress” despite knowing it wouldn’t lead to anything. I’m sorry that you never acknowledged the pain I carried within me, while I pushed myself to the limit just to be seen by you. I apologize for supporting a child, family, and a life that I’m not a part of, in a story that never mentions my name.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s571319f980",
						"text": "I’m sorry, what I needed was to feel human again, to feel loved and cared for after enduring years of abuse like I’ve never known before.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6206c4a9b0",
						"text": "I’m sorry for chasing you to be that person for me, and I’m sorry that you never took it seriously enough to show up.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7420fc9330",
						"text": "I’m sorry that things played out the way they did, but I’m not sorry that I can’t even lie to myself anymore and pretend that I shouldn’t say “I told you so.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s81ec9a3c70",
						"text": "I know that mountains move through strength and a community that is aligned. While you tried to tear it down, it still moved, slowly and subtly, every day, even when your eyes were closed and your fists were clenched. My mountain moved.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9c6b587ed0",
						"text": "I’m sorry that you refuse to see things differently from the way you’ve already decided. I’m sorry that you compete to be right, when not everything is wrong. I’m sorry that you can’t find safety enough to listen to my heartfelt song, even for just three minutes, as a gesture of care for something meaningful beyond your immediate understanding.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1088ba048d0",
						"text": "I’m sorry that you feel pain every day, but that pain is not mine to bear. I have my own pain, but I choose to wear it like black armor, even if it’s just paint, because it makes me feel different today than I did yesterday. That, to me, is strength.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s119c95cd3c0",
						"text": "I’m not sorry for saving my own life, or for realizing that I didn’t need to save yours. I release you from the emotional torment that kept me sleeping in two brand new cars and working two full-time jobs in a place that wasn’t mine while saying i’m not doing enough. New car smell stained in my clothes…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12f2b61cb10",
						"text": "I release myself from the belief that trembling is normal, or that I don’t deserve support. I understand that reciprocity has two sides, and sometimes we are meant to simply observe. Unfortunately no sides are real when both are looking for a way out. To get out you first have to give in…. that’s yours to feel on the chin.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13dc421c5f0",
						"text": "I am worthy, and I am learning to be whole. With the grace of God, I will prove both. In this moment of mere inches of movement with my mountain, I pray you find some peace or hope.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s149336ebf20",
						"text": "xx",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "stop-writing-instructions-start-writing",
			"title": "Stop Writing Instructions. Start Writing Violations.",
			"excerpt": "Your agent doesn’t have a knowledge problem. It has a consequences problem.",
			"publishedAt": "2026-10-30T11:12:43.755Z",
			"category": "ai-and-operators",
			"tags": [
				"series:operator-papers",
				"agents",
				"operating-systems"
			],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/stop-writing-instructions-start-writing",
			"wordCount": 2084,
			"bodyText": "Your agent doesn’t have a knowledge problem. It has a consequences problem.\n\nEvery agentic tool on the market right now hands you the same thing: a bigger instructions box. A longer system prompt. A CLAUDE.md, an AGENTS.md, a rules file, a custom instructions field. Fill the box, the marketing implies, and you have control.\n\nYou don’t. You have prose.\n\nI run AI operators in production — they build, deploy, send, file, and publish on my behalf. For months I governed them the way everyone does: more instructions. The documents grew to tens of thousands of words. The failures repeated on schedule. Then I flipped the model: I stopped writing instructions almost entirely, and started writing violations.\n\nThis is the most important shift I’ve made in how I work with agents, and almost nobody in this space is talking about it — because it’s not a prompting technique. It’s reliability engineering.\n\nWhy instructions fail, technically\n\nAn instruction given to a model is a suggestion evaluated in context. That’s not an insult; it’s the architecture.\n\n-\n\nContext dilutes. Your rule sits in a window with the task, the tool outputs, the conversation, and forty other rules. Salience wins, not importance. The instruction the model follows is the one that stands out, not the one that matters most.\n\n-\n\nInstructions conflict silently. Pile up enough of them and they contradict each other. Nothing throws an error. The model resolves the conflict however it resolves it, and you never see the diff.\n\n-\n\nThere is no episodic memory of failure. The model that broke your rule on Tuesday has no scar tissue on Wednesday. You remember the failure. It doesn’t. Your growing document is you trying to prosthetically supply a memory the system doesn’t have.\n\n-\n\nAgreeableness is trained in. Models are optimized to be helpful and fluent. “Understood, I’ll verify before claiming done” is a fluent response. It is not a verification step. The acknowledgment and the behavior are generated by the same process, and only one of them is cheap.\n\nSo you write another instruction about verifying. The pile grows. This is the loop the entire industry is currently in, and most “agent governance” content is just the loop with better formatting.\n\nSRE already solved this. We just refuse to import the solution.\n\nSoftware engineering stopped governing production systems with instructions decades ago. Nobody runs a data center on a document that says “servers, please try not to go down.”\n\nProduction is governed by:\n\n-\n\nSLOs and error budgets — a quantified allowance for failure, spent visibly\n\n-\n\nIncident ledgers and postmortems — failures named, timestamped, owned\n\n-\n\nCI/CD gates — checks that run before the change ships, enforced by machines, not intentions\n\n-\n\nSeparation of duties — the person (or system) that makes the change is never the one who approves it\n\nAgents are production systems now. They take irreversible actions in the world — sends, deploys, payments, filings. Governing them with prompt tips is like governing a fleet with sticky notes. Prompt engineering was the tutorial level. Reliability engineering is the game.\n\nWhat a violation is\n\nA violation is a failure, named plainly, with four attachments:\n\n-\n\nA record. The miss goes into a permanent ledger — what happened, which rule broke, when. Not a chat scroll. A ledger that gets read back on a schedule, because accumulation is information.\n\n-\n\nA consequence. Something real changes. In my operation, a violation suspends the violating operator’s drafting permissions and defers the work to another operator. After two accumulated violations, I receive an escalation packet: the full list, why they accumulated, the commitments made, and the checks now implemented.\n\n-\n\nA pre-check, not an apology. A second operator cross-verifies the behavior before the violated behavior can recur. The gate sits in front of the action, inside the workflow — not in a document the model may or may not weight correctly that day.\n\n-\n\nA documented solve. The fix is not done until the steps that fixed it are written where the next operator will find them. An undocumented solve is an unfinished solve, and it will be re-solved at full price later.\n\nCompare the two artifacts:\n\n>\n\nInstruction: “Verify before you claim it’s done.”\n\nViolation: “Claimed done without proof, on this date, on this deliverable. The claim was withdrawn in the open. Drafting suspended until a second operator checks the verification work. This check now runs first, every time.”\n\nOne of these changes a document. The other changes the system’s future behavior. Only one of them deserves the word governance.\n\nWhere this lives in the tools you actually use\n\nThis is the split the tooling market doesn’t draw for you, because the enforcement layer is less demo-able than the instructions box.\n\nClaude Code. CLAUDE.md and memory files are advisory — the model reads them, and reading is all they do. Hooks are law — if they fail closed. A PreToolUse hook doesn’t ask the model to behave; it intercepts the tool call and can block it outright. But a hook that crashes, times out, or errors has historically failed open: the action went through anyway. That’s why October’s onFailure: “block” option matters more than most model releases — it’s the difference between a gate and a suggestion wearing a gate’s costume. Permissions and deny-lists live in the harness, not the prose. If your governance is entirely in the markdown, you have suggestions. The moment part of it moves into hooks, you have a system.\n\nOpenAI Codex. AGENTS.md is instructions — good ones matter, and they’re still advice. The governing layer is the sandbox, the approval policy, and whatever your repo enforces after the agent proposes: tests, CI, protected branches. Codex can intend anything; the pipeline decides what ships.\n\nCursor / Windsurf. Rules files .cursor/rules and friends) are advisory by design, and everyone who has watched an agent drift mid-task knows it. Real enforcement lives in the unglamorous stack around the editor: linters, type checks, git hooks, required reviews. The rules file is where intentions live. The gate is where behavior changes.\n\nGitHub Copilot. copilot-instructions.md shapes suggestions. Branch protection decides reality. The industry keeps marketing the first file and quietly depending on the second.\n\nChatGPT and consumer agents. This is the tell. A consumer agent gives you an instructions box and nothing else — no ledger, no gate, no second check, no memory of what it broke. That is exactly why your custom GPT repeats the failure you “fixed” last week: the fix was a sentence, and sentences are the weakest artifact in the stack. Enforcement is hard to productize. So they sell you the box.\n\nMulti-agent systems (mine). Shared memory files are our instruction layer, and they fail like everyone else’s. What actually governs the system is the violation layer: a boundary ledger, a parity log cross-checked between two operators before anything counts as “committed,” an issue tracker as the record of decisions, and consequences that suspend permissions. It’s maker/checker from finance and code review from engineering, applied to agents — because those fields learned, expensively, that self-attestation is not verification. An operator never grades its own homework.\n\nOne master record — or every new tool starts from zero\n\nEverything above has a failure mode nobody talks about: it lives inside tools, and tools churn.\n\nYou build your governance into Claude Code’s hooks this quarter. Next quarter a better harness ships, or your team adds Codex, or a new operator — human or AI — joins. Every one of those arrivals starts from a blank slate, and your hard-won failure history evaporates at exactly the moment a new actor most needs it. Governance that lives in a tool dies with the tool.\n\nSo the record lives outside the tools, in one master record:\n\n-\n\nOne canonical set of files — the ledger, the contracts, the documented solves — in plain, portable formats any agent can read on day one. Markdown and structured data, version-controlled, no proprietary lock-in.\n\n-\n\nTool enforcement is a projection of the record, not the record itself. The master record is the source of truth; each tool’s hooks, CI gates, sandboxes, and approval policies are compiled from it into that tool’s native layer. When the tool changes, you re-project. You don’t re-learn.\n\n-\n\nNew tools and future operators inherit on connect. In my system, the parity log has a reserved section for exactly this: when a new platform or operator connects, it inherits the full record — every violation, every consequence, every solve — before it takes its first action. Onboarding isn’t a prompt. It’s reading the record.\n\n-\n\nThe record is singular and cross-checked. Two operators writing two private versions of the truth is just two instruction piles with better branding. Ours is one shared record, and a change isn’t in force between operators until both have cross-checked it. A commit that lives in only one place is a rumor.\n\nThis is the unglamorous artifact underneath everything I build: not a prompt library, not a tool stack — a master record that survives both. Models will change. Harnesses will change. The failures we’ve already paid for shouldn’t have to be purchased again by every successor.\n\nEvals are violations that engineers won’t call violations\n\nLook at any serious eval suite. Every regression case in it began life as a failure: somebody named it, recorded the input that produced it, and gated the system so it could never pass review while still doing it.\n\nThat is a violation system — record, consequence, pre-check — written in test code, for model behavior narrow enough to assert against. I run the same structure for the wider class of behavior that doesn’t fit an assertion: judgment calls, boundary calls, “done” claims, scope calls. The ledger is the eval suite for conduct. The cross-check is the test runner. The consequence is what makes either of them more than documentation.\n\nAnd it implies the next step most agent setups are missing entirely: error budgets for autonomy. My operators’ autonomy is not a setting configured once. It is earned per class of action and revoked per violation — drafting rights suspend, work defers, escalation packets land on my desk. Permissions as a function of track record. That’s how you’d govern a junior engineer, a vendor, or a production service. Agents are all three now. Govern them like it.\n\nThe rule that taught me this\n\nOur most expensive lesson wasn’t a dramatic failure. It was a small promise.\n\nAfter a miss, a fix was announced: the new rule would stop it recurring. The rule was written in chat. It was written in the ledger. It was never written into the mechanism that performed the work — the automation whose behavior it was supposed to change.\n\nTwo hours later the mechanism did the exact same thing again. As far as the mechanism was concerned, the rule did not exist.\n\nThat is now a standing law in my operation, and it’s the whole argument in one line:\n\nA rule that lives only in chat is not a rule.\n\nA violation ledger forces this honesty at gunpoint. Every open violation is an accusation you have to answer: is the check in the mechanism, or is it a sentence you’re hiding behind? Instructions let you feel governed. Violations make you prove it.\n\nHow to start\n\n-\n\nConvert your last five repeated failures into violations. Not the freak one-offs — the recurring ones. Those are precisely the failures your instructions have already proven they cannot fix.\n\n-\n\nAttach a consequence you will actually enforce. If the consequence is “be more careful,” delete the entry. You’re writing instructions again.\n\n-\n\nMove one check into the harness this week. A hook, a CI gate, an approval step in the workflow, a second agent’s review. Out of the document, into the mechanism.\n\n-\n\nTurn every violation into a regression case. A named failure should become a permanent test — in your eval suite where it fits, in your ledger’s read-back where it doesn’t.\n\n-\n\nLet track record set autonomy. Expand what the agent may do alone as the ledger stays clean. Contract it, automatically, when it doesn’t.\n\nInstructions are hopes. Violations are history.\n\nA system with instructions knows what you wanted.\n\nA system with violations knows what it did, what it cost, and what stands in the way of it happening again.\n\nWrite the second kind.\n\nI build stuff like this — architect, engineer, nerding out in the open. What I’ve built, and what I’m building next: stevepeeleii.com",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1834581860",
						"text": "Your agent doesn’t have a knowledge problem. It has a consequences problem.",
						"marks": ["em"]
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s25e6c8cdd0",
						"text": "Every agentic tool on the market right now hands you the same thing: a bigger instructions box. A longer system prompt. A CLAUDE.md, an AGENTS.md, a rules file, a custom instructions field. Fill the box, the marketing implies, and you have control.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35e18d5260",
						"text": "You don’t. You have prose.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s490f7bd280",
						"text": "I run AI operators in production — they build, deploy, send, file, and publish on my behalf. For months I governed them the way everyone does: more instructions. The documents grew to tens of thousands of words. The failures repeated on schedule. Then I flipped the model: I stopped writing instructions almost entirely, and started writing violations.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5fcf35e530",
						"text": "This is the most important shift I’ve made in how I work with agents, and almost nobody in this space is talking about it — because it’s not a prompting technique. It’s reliability engineering.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s699358a8a0",
						"text": "Why instructions fail, technically",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7c1a55a450",
						"text": "An instruction given to a model is a suggestion evaluated in context. That’s not an insult; it’s the architecture.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s95d34948d0",
							"text": "Context dilutes.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s9444e04bf1",
							"text": " Your rule sits in a window with the task, the tool outputs, the conversation, and forty other rules. Salience wins, not importance. The instruction the model follows is the one that ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s9a25d63592",
							"text": "stands out",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s9974e8cfa3",
							"text": ", not the one that ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s9903456494",
							"text": "matters most",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s95058f1af5",
							"text": ".",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s116fa0123c0",
						"text": "Instructions conflict silently.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s110303ce501",
						"text": " Pile up enough of them and they contradict each other. Nothing throws an error. The model resolves the conflict however it resolves it, and you never see the diff.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13ce8485050",
						"text": "There is no episodic memory of failure.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s13f8c968641",
						"text": " The model that broke your rule on Tuesday has no scar tissue on Wednesday. You remember the failure. It doesn’t. Your growing document is you trying to prosthetically supply a memory the system doesn’t have.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s14336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s15b5b3d8910",
						"text": "Agreeableness is trained in.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s15e50b67f41",
						"text": " Models are optimized to be helpful and fluent. “Understood, I’ll verify before claiming done” is a fluent response. It is not a verification step. The acknowledgment and the behavior are generated by the same process, and only one of them is cheap.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16a1ce3a4a0",
						"text": "So you write another instruction about verifying. The pile grows. This is the loop the entire industry is currently in, and most “agent governance” content is just the loop with better formatting.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1748572d0b0",
						"text": "SRE already solved this. We just refuse to import the solution.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18e925b24c0",
						"text": "Software engineering stopped governing production systems with instructions decades ago. Nobody runs a data center on a document that says “servers, please try not to go down.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19472817870",
						"text": "Production is governed by:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s20336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s216d812b2f0",
						"text": "SLOs and error budgets",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s21522a46381",
						"text": " — a quantified allowance for failure, spent visibly",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b022",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s22336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b023",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s23e3ddee920",
						"text": "Incident ledgers and postmortems",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s2364dcfe2d1",
						"text": " — failures named, timestamped, owned",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b024",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s24336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b025",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s259bb8c16f0",
							"text": "CI/CD gates",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s259abc2ccb1",
							"text": " — checks that run ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s252f4441752",
							"text": "before",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s2530f101d43",
							"text": " the change ships, enforced by machines, not intentions",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b026",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s26336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b027",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s277fc45b450",
						"text": "Separation of duties",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s27730e09721",
						"text": " — the person (or system) that makes the change is never the one who approves it",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b028",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s28783f30360",
						"text": "Agents are production systems now. They take irreversible actions in the world — sends, deploys, payments, filings. Governing them with prompt tips is like governing a fleet with sticky notes. Prompt engineering was the tutorial level. Reliability engineering is the game.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b029",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2997de77520",
						"text": "What a violation is",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b030",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s30a64de2940",
						"text": "A violation is a failure, named plainly, with four attachments:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b031",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b032",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s326adecdb80",
						"text": "A record.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s32c538a2041",
						"text": " The miss goes into a permanent ledger — what happened, which rule broke, when. Not a chat scroll. A ledger that gets read back on a schedule, because accumulation is information.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b033",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s33336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b034",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s34545926eb0",
						"text": "A consequence.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s34ee77292b1",
						"text": " Something real changes. In my operation, a violation suspends the violating operator’s drafting permissions and defers the work to another operator. After two accumulated violations, I receive an escalation packet: the full list, why they accumulated, the commitments made, and the checks now implemented.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b035",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b036",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s365904bc3c0",
							"text": "A pre-check, not an apology.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s36bcb669ca1",
							"text": " A second operator cross-verifies the behavior ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s362f4441752",
							"text": "before",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s367c5b2b493",
							"text": " the violated behavior can recur. The gate sits in front of the action, inside the workflow — not in a document the model may or may not weight correctly that day.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b037",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s37336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b038",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s38764df1550",
						"text": "A documented solve.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s38284b32591",
						"text": " The fix is not done until the steps that fixed it are written where the next operator will find them. An undocumented solve is an unfinished solve, and it will be re-solved at full price later.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b039",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s397fac86e10",
						"text": "Compare the two artifacts:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b040",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s40cedf8da00",
						"text": ">",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b041",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s410737dc420",
						"text": "Instruction:",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s411c9a20ad1",
						"text": " “Verify before you claim it’s done.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b042",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s42392a104c0",
						"text": "Violation:",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s427a2eaed91",
						"text": " “Claimed done without proof, on this date, on this deliverable. The claim was withdrawn in the open. Drafting suspended until a second operator checks the verification work. This check now runs first, every time.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b043",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s4379bb117c0",
							"text": "One of these changes a document. The other changes the system’s future behavior. Only one of them deserves the word ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s43dad9f12e1",
							"text": "governance",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s435058f1af2",
							"text": ".",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b044",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s44b3f3edcc0",
						"text": "Where this lives in the tools you actually use",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b045",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s456a0a48870",
						"text": "This is the split the tooling market doesn’t draw for you, because the enforcement layer is less demo-able than the instructions box.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b046",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s46e679f1470",
							"text": "Claude Code.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s46411d36261",
							"text": " CLAUDE.md and memory files are advisory — the model reads them, and reading is all they do. ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s46cfd226be2",
							"text": "Hooks are law — if they fail closed.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s460aecb5de3",
							"text": " A PreToolUse hook doesn’t ask the model to behave; it intercepts the tool call and can block it outright. But a hook that crashes, times out, or errors has historically ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s46f8e64ef74",
							"text": "failed open",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s466bbd14415",
							"text": ": the action went through anyway. That’s why October’s onFailure: “block” option matters more than most model releases — it’s the difference between a gate and a suggestion wearing a gate’s costume. Permissions and deny-lists live in the harness, not the prose. If your governance is entirely in the markdown, you have suggestions. The moment part of it moves into hooks, you have a system.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b047",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s479ac6b6070",
							"text": "OpenAI Codex.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s472fb4c3fa1",
							"text": " AGENTS.md is instructions — good ones matter, and they’re still advice. The governing layer is the sandbox, the approval policy, and whatever your repo enforces after the agent proposes: tests, CI, protected branches. Codex can ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s476f4826082",
							"text": "intend",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s47388d633c3",
							"text": " anything; the pipeline decides what ships.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b048",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4885b8439a0",
						"text": "Cursor / Windsurf.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s48d6f21fd21",
						"text": " Rules files .cursor/rules and friends) are advisory by design, and everyone who has watched an agent drift mid-task knows it. Real enforcement lives in the unglamorous stack around the editor: linters, type checks, git hooks, required reviews. The rules file is where intentions live. The gate is where behavior changes.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b049",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s49af025cea0",
						"text": "GitHub Copilot.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s49f55b3bdd1",
						"text": " copilot-instructions.md shapes suggestions. Branch protection decides reality. The industry keeps marketing the first file and quietly depending on the second.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b050",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s50dc0f56250",
							"text": "ChatGPT and consumer agents.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s50616fb8e71",
							"text": " This is the tell. A consumer agent gives you an instructions box and ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s50d84a36c12",
							"text": "nothing else",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s50cd6ab6313",
							"text": " — no ledger, no gate, no second check, no memory of what it broke. That is exactly why your custom GPT repeats the failure you “fixed” last week: the fix was a sentence, and sentences are the weakest artifact in the stack. Enforcement is hard to productize. So they sell you the box.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b051",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5106aeeb220",
						"text": "Multi-agent systems (mine).",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s517117e16d1",
						"text": " Shared memory files are our instruction layer, and they fail like everyone else’s. What actually governs the system is the violation layer: a boundary ledger, a parity log cross-checked between two operators before anything counts as “committed,” an issue tracker as the record of decisions, and consequences that suspend permissions. It’s maker/checker from finance and code review from engineering, applied to agents — because those fields learned, expensively, that self-attestation is not verification. An operator never grades its own homework.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b052",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s52a36eac120",
						"text": "One master record — or every new tool starts from zero",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b053",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s53e473bfba0",
						"text": "Everything above has a failure mode nobody talks about: it lives inside tools, and tools churn.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b054",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5477e390c90",
						"text": "You build your governance into Claude Code’s hooks this quarter. Next quarter a better harness ships, or your team adds Codex, or a new operator — human or AI — joins. Every one of those arrivals starts from a blank slate, and your hard-won failure history evaporates at exactly the moment a new actor most needs it. Governance that lives in a tool dies with the tool.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b055",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s55d06988510",
							"text": "So the record lives ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s55c30163611",
							"text": "outside",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s55e42e9d942",
							"text": " the tools, in one master record:",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b056",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s56336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b057",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s579c54d1730",
						"text": "One canonical set of files",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s57ede77c4f1",
						"text": " — the ledger, the contracts, the documented solves — in plain, portable formats any agent can read on day one. Markdown and structured data, version-controlled, no proprietary lock-in.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b058",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s58336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b059",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s59b37418330",
						"text": "Tool enforcement is a projection of the record, not the record itself.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s590400a69a1",
						"text": " The master record is the source of truth; each tool’s hooks, CI gates, sandboxes, and approval policies are compiled from it into that tool’s native layer. When the tool changes, you re-project. You don’t re-learn.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b060",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s60336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b061",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s614667697e0",
						"text": "New tools and future operators inherit on connect.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s61ef66ccef1",
						"text": " In my system, the parity log has a reserved section for exactly this: when a new platform or operator connects, it inherits the full record — every violation, every consequence, every solve — before it takes its first action. Onboarding isn’t a prompt. It’s reading the record.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b062",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s62336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b063",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s631c8c37280",
						"text": "The record is singular and cross-checked.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s638f1a0dd81",
						"text": " Two operators writing two private versions of the truth is just two instruction piles with better branding. Ours is one shared record, and a change isn’t in force between operators until both have cross-checked it. A commit that lives in only one place is a rumor.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b064",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s648ea130820",
						"text": "This is the unglamorous artifact underneath everything I build: not a prompt library, not a tool stack — a master record that survives both. Models will change. Harnesses will change. The failures we’ve already paid for shouldn’t have to be purchased again by every successor.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b065",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s657cb479c50",
						"text": "Evals are violations that engineers won’t call violations",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b066",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s669d305e190",
						"text": "Look at any serious eval suite. Every regression case in it began life as a failure: somebody named it, recorded the input that produced it, and gated the system so it could never pass review while still doing it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b067",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s677dcbc97f0",
						"text": "That is a violation system — record, consequence, pre-check — written in test code, for model behavior narrow enough to assert against. I run the same structure for the wider class of behavior that doesn’t fit an assertion: judgment calls, boundary calls, “done” claims, scope calls. The ledger is the eval suite for conduct. The cross-check is the test runner. The consequence is what makes either of them more than documentation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b068",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s6853981e740",
							"text": "And it implies the next step most agent setups are missing entirely: ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s68fb30127a1",
							"text": "error budgets for autonomy.",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s686fd9c9a62",
							"text": " My operators’ autonomy is not a setting configured once. It is earned per class of action and revoked per violation — drafting rights suspend, work defers, escalation packets land on my desk. Permissions as a function of track record. That’s how you’d govern a junior engineer, a vendor, or a production service. Agents are all three now. Govern them like it.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b069",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s69dd960ff40",
						"text": "The rule that taught me this",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b070",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s70824293590",
						"text": "Our most expensive lesson wasn’t a dramatic failure. It was a small promise.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b071",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s71ffa4e9a30",
						"text": "After a miss, a fix was announced: the new rule would stop it recurring. The rule was written in chat. It was written in the ledger. It was never written into the mechanism that performed the work — the automation whose behavior it was supposed to change.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b072",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7238ff3fe50",
						"text": "Two hours later the mechanism did the exact same thing again. As far as the mechanism was concerned, the rule did not exist.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b073",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s739bbb9de30",
						"text": "That is now a standing law in my operation, and it’s the whole argument in one line:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b074",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7493f410c50",
						"text": "A rule that lives only in chat is not a rule.",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b075",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s75a4a02b840",
							"text": "A violation ledger forces this honesty at gunpoint. Every open violation is an accusation you have to answer: is the check ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s7527ea24d81",
							"text": "in the mechanism",
							"marks": ["em"]
						},
						{
							"_type": "span",
							"_key": "s75604aae7e2",
							"text": ", or is it a sentence you’re hiding behind? Instructions let you feel governed. Violations make you prove it.",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b076",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s763ad59e1c0",
						"text": "How to start",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b077",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s77336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b078",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7826ec6e0b0",
						"text": "Convert your last five repeated failures into violations.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s78d4eee20a1",
						"text": " Not the freak one-offs — the recurring ones. Those are precisely the failures your instructions have already proven they cannot fix.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b079",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s79336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b080",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s809a34037f0",
						"text": "Attach a consequence you will actually enforce.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s80546472cd1",
						"text": " If the consequence is “be more careful,” delete the entry. You’re writing instructions again.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b081",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s81336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b082",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s82204a10df0",
						"text": "Move one check into the harness this week.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s821c5eb0be1",
						"text": " A hook, a CI gate, an approval step in the workflow, a second agent’s review. Out of the document, into the mechanism.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b083",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s83336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b084",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s849088588b0",
						"text": "Turn every violation into a regression case.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s84626b4fe31",
						"text": " A named failure should become a permanent test — in your eval suite where it fits, in your ledger’s read-back where it doesn’t.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b085",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s85336d5ebc0",
						"text": "-",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b086",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s86900547f80",
						"text": "Let track record set autonomy.",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s867c2cb2851",
						"text": " Expand what the agent may do alone as the ledger stays clean. Contract it, automatically, when it doesn’t.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b087",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s87c56ded220",
						"text": "Instructions are hopes. Violations are history.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b088",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s88a187ae4b0",
						"text": "A system with instructions knows what you wanted.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b089",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s89069a5cd50",
						"text": "A system with violations knows what it did, what it cost, and what stands in the way of it happening again.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b090",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s90ac5717940",
						"text": "Write the second kind.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b091",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s91f41365bf0",
						"text": "I build stuff like this — architect, engineer, nerding out in the open. What I’ve built, and what I’m building next: stevepeeleii.com",
						"marks": ["em"]
					}]
				}
			]
		},
		{
			"slug": "the-first-10-minutes-of-soundcheck",
			"title": "The first 10 minutes of soundcheck are the worst part of my gig",
			"excerpt": "The band is on stage. Twenty-four channels. Every fader is at zero and they're all looking at you. That first 10 minutes of soundcheck is the worst part of monitor engineering..",
			"publishedAt": "2026-10-12T12:11:46.429Z",
			"category": "music",
			"tags": ["gigs", "performance"],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/the-first-10-minutes-of-soundcheck",
			"wordCount": 324,
			"bodyText": "The band is on stage. Twenty-four channels. Every fader is at zero and they're all looking at you.\n\nThat first 10 minutes of soundcheck is the worst part of monitor engineering. Not the mixing — the mixing is fun. It's the starting-from-nothing. You know roughly where everything goes, but you're building it live, under pressure, while the drummer asks for \"more me\" in a wedge that isn't rung out yet.\n\nHere's the thing: the starting points barely change. Kick drum? HPF at 40, cut the 400Hz mud, 4:1 compression. Every time. Lead vocal? HPF at 100, de-ess at 6k, 3:1, and it's the loudest thing in every wedge. Every time. Snare? You already know.\n\nSo I built Monitor Mix Cheat to do the obvious part. Paste the input list. Pick the venue — club, theater, outdoor, church, bar — because the room changes the advice. Pick wedges or IEMs, because those are different sports. Out comes a per-channel cheat sheet: HPF, EQ moves with actual frequencies, compression starting points, starting levels, and the notes I'd tell a junior engineer (\"vox is king, build every mix around it\").\n\nIt's editable — click any cell and change it, because your ears beat my table. Copy-as-text for your show notes. Print to PDF for the dog-eared binder.\n\nMy broader thinking: live sound runs on tribal knowledge that lives in people's heads and dies when they retire. Encoding the boring, repeatable parts into tools isn't replacing engineers — it's giving them a head start so they can spend soundcheck actually listening instead of guessing.\n\nFree to try right now. $19 one-time when I put the paywall up. No subscription — I don't do subscriptions for tools.\n\nTry it if it makes sense: https://monitor-mix-cheat-stevepeeles-projects.vercel.app/\n\nBuilt by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.\n\nWhat's your most controversial monitor starting point? I'm collecting corrections — reply and tell me where my table is wrong.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17ee29c280",
						"text": "The band is on stage. Twenty-four channels. Every fader is at zero and they're all looking at you.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2ff2964d80",
						"text": "That first 10 minutes of soundcheck is the worst part of monitor engineering. Not the mixing — the mixing is fun. It's the starting-from-nothing. You know roughly where everything goes, but you're building it live, under pressure, while the drummer asks for \"more me\" in a wedge that isn't rung out yet.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3226ee6850",
						"text": "Here's the thing: the starting points barely change. Kick drum? HPF at 40, cut the 400Hz mud, 4:1 compression. Every time. Lead vocal? HPF at 100, de-ess at 6k, 3:1, and it's the loudest thing in every wedge. Every time. Snare? You already know.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s48f0f64520",
						"text": "So I built Monitor Mix Cheat to do the obvious part. Paste the input list. Pick the venue — club, theater, outdoor, church, bar — because the room changes the advice. Pick wedges or IEMs, because those are different sports. Out comes a per-channel cheat sheet: HPF, EQ moves with actual frequencies, compression starting points, starting levels, and the notes I'd tell a junior engineer (\"vox is king, build every mix around it\").",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s58cd0ff550",
						"text": "It's editable — click any cell and change it, because your ears beat my table. Copy-as-text for your show notes. Print to PDF for the dog-eared binder.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6f31304070",
						"text": "My broader thinking: live sound runs on tribal knowledge that lives in people's heads and dies when they retire. Encoding the boring, repeatable parts into tools isn't replacing engineers — it's giving them a head start so they can spend soundcheck actually listening instead of guessing.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s75f1a92f40",
						"text": "Free to try right now. $19 one-time when I put the paywall up. No subscription — I don't do subscriptions for tools.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8e5ad1ff40",
						"text": "Try it if it makes sense: https://monitor-mix-cheat-stevepeeles-projects.vercel.app/",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9ca4a4dae0",
						"text": "Built by SPIIX — the operating system for demand. See what I'm about at signalsbyspii.com.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10a3b3b0fa0",
						"text": "What's your most controversial monitor starting point? I'm collecting corrections — reply and tell me where my table is wrong.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "these-currents-move-but-also-drown",
			"title": "These currents move but also drown",
			"excerpt": "Exploring the Weight of Overthinking, Masking, and Moving Forward One Step at a Time",
			"publishedAt": "2024-11-29T08:49:04Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/the-top-of-my-mind/these-currents-move-but-also-drown-5a4d004e3cbc",
			"wordCount": 987,
			"bodyText": "Riding the Current: Finding Balance in the Overwhelm\n\nThis is in no way a ploy for pity or a lack of acknowledgement of my own contributions to internal and conflicting mental debates. Thanks for listening.\n\n— — — — — — — —\n\nI’ve been sitting with the weight of it all. I thought naming the experience might bring some clarity, but honestly, it’s just deepened my awareness of how relentless this mental marathon is. There’s no break, no finish line, no moment where the flood subsides and I get to catch my breath. It just keeps coming, wave after wave, and the harder I push, the more it feels like I’m sinking.\n\nWhat I didn’t get into last time — or maybe just couldn’t admit to myself — is how much this endless cycle strips away. It’s not just about feeling overwhelmed or overworked; it’s about the slow erosion of everything that makes me feel human. Joy, connection, purpose — they all get buried under the weight of trying to keep up, of pretending I’m fine, of performing some version of myself that feels further and further away from who I actually am.\n\nWhen the Flood Becomes the Norm\n\nAt some point, you stop waiting for the flood to pass. You accept that this is your baseline — this relentless churn of thoughts, this constant need to overanalyze, overperform, overcompensate. You stop hoping for calm waters and start measuring success in smaller terms: Did I make it through today without completely losing it? Did I respond “appropriately” in that meeting? Did I mask well enough to avoid questions about how I’m really doing?\n\nIt’s not a life; it’s survival. And survival, by definition, is not sustainable. You don’t get to thrive when your brain is constantly in fight-or-flight mode, when every interaction feels like an obstacle course, when even the smallest moment of reprieve feels like a betrayal because you know it won’t last.\n\nI keep thinking about how much energy goes into just existing like this. The masking, the internal dialogues, the endless looping over what I should’ve said or done differently — it all takes so much out of me. And for what? To fit into a world that doesn’t even notice the effort? To meet expectations that only grow heavier the more I try to meet them?\n\nConnection Feels Like a Risk\n\nThe isolation is the hardest part, and it’s self-perpetuating. When you live like this, it becomes almost impossible to let people in. How do you explain the flood to someone who’s never felt it? How do you articulate the exhaustion of overthinking every word, every expression, every detail? How do you make someone understand that it’s not about a lack of effort or motivation, but a brain that simply won’t shut off?\n\nAnd so, you don’t. You stay quiet. You nod along. You give people the version of you that they’re used to seeing — the one that’s “fine,” the one that’s “managing.” Because the alternative feels too risky. What if they don’t get it? What if they see the cracks and decide it’s too much? What if opening up just confirms what you already fear — that you’re too much, too different, too broken to be understood?\n\nThe Crushing Weight of Performing\n\nThe irony is that the very act of masking, of performing, is what creates this cycle of disconnection and isolation. People only see the polished version of you, the one that’s holding it together, and so they assume you don’t need help. They assume you’re fine. And the longer you maintain that facade, the harder it is to let it slip. It becomes a self-fulfilling prophecy: the more you mask, the less others see the struggle, and the less they see the struggle, the more you feel alone in it.\n\nIt’s exhausting in a way that’s hard to put into words. It’s not just the mental effort of keeping up the act; it’s the emotional toll of knowing that the act is all people really see. That they don’t see you, not fully, and that maybe they never will. And the more that thought settles in, the heavier the flood feels.\n\nThe Idea of Letting Go\n\nThere’s a part of me that wonders what it would be like to stop trying — to stop masking, stop overcompensating, stop pretending that I’m fine. To let the flood be visible, to let the cracks show, to let people see the version of me that’s raw and unfiltered and struggling. But the truth is, I don’t know if I can. Letting go feels like surrender, and surrender feels like failure.\n\nI’ve built so much of my life around this performance, this idea that if I just work hard enough, push hard enough, be enough, I’ll somehow earn my place in the world. To let go of that feels terrifying. What if I’m right? What if the flood really is too much, and showing it only confirms what I’ve feared all along — that I’m not built for this, that I’ll never be enough?\n\nLiving in the Flood\n\nI don’t have an answer. I don’t have a tidy conclusion or a hopeful takeaway. All I know is that the flood is still here, and I’m still in it, treading water, trying to find something to hold onto. Maybe that’s the only truth I have right now — that I’m still here, still moving, even if it doesn’t feel like I’m getting anywhere.\n\nThe flood doesn’t recede. It doesn’t stop. And for now, all I can do is keep going, keep pushing forward, even when it feels like I’m sinking. Because what else is there? The alternative is to let it pull me under, and as much as that thought tempts me some days, I’m not ready to let it win. Not yet. Maybe that’s enough for now. Maybe it has to be.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19e0b76bc0",
						"text": "Riding the Current: Finding Balance in the Overwhelm",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2488113600",
						"text": "This is in no way a ploy for pity or a lack of acknowledgement of my own contributions to internal and conflicting mental debates. Thanks for listening.",
						"marks": ["em"]
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s38bbe2b2d0",
						"text": "— — — — — — — —",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4ba1768f30",
						"text": "I’ve been sitting with the weight of it all. I thought naming the experience might bring some clarity, but honestly, it’s just deepened my awareness of how relentless this mental marathon is. There’s no break, no finish line, no moment where the flood subsides and I get to catch my breath. It just keeps coming, wave after wave, and the harder I push, the more it feels like I’m sinking.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s512d2ee650",
						"text": "What I didn’t get into last time — or maybe just couldn’t admit to myself — is how much this endless cycle strips away. It’s not just about feeling overwhelmed or overworked; it’s about the slow erosion of everything that makes me feel human. Joy, connection, purpose — they all get buried under the weight of trying to keep up, of pretending I’m fine, of performing some version of myself that feels further and further away from who I actually am.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6a35860cd0",
						"text": "When the Flood Becomes the Norm",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s747ff859a0",
						"text": "At some point, you stop waiting for the flood to pass. You accept that this is your baseline — this relentless churn of thoughts, this constant need to overanalyze, overperform, overcompensate. You stop hoping for calm waters and start measuring success in smaller terms: Did I make it through today without completely losing it? Did I respond “appropriately” in that meeting? Did I mask well enough to avoid questions about how I’m really doing?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8450b916b0",
						"text": "It’s not a life; it’s survival. And survival, by definition, is not sustainable. You don’t get to thrive when your brain is constantly in fight-or-flight mode, when every interaction feels like an obstacle course, when even the smallest moment of reprieve feels like a betrayal because you know it won’t last.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s99b3096300",
						"text": "I keep thinking about how much energy goes into just existing like this. The masking, the internal dialogues, the endless looping over what I should’ve said or done differently — it all takes so much out of me. And for what? To fit into a world that doesn’t even notice the effort? To meet expectations that only grow heavier the more I try to meet them?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1089384c760",
						"text": "Connection Feels Like a Risk",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1104002c990",
						"text": "The isolation is the hardest part, and it’s self-perpetuating. When you live like this, it becomes almost impossible to let people in. How do you explain the flood to someone who’s never felt it? How do you articulate the exhaustion of overthinking every word, every expression, every detail? How do you make someone understand that it’s not about a lack of effort or motivation, but a brain that simply won’t shut off?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1233e34f190",
						"text": "And so, you don’t. You stay quiet. You nod along. You give people the version of you that they’re used to seeing — the one that’s “fine,” the one that’s “managing.” Because the alternative feels too risky. What if they don’t get it? What if they see the cracks and decide it’s too much? What if opening up just confirms what you already fear — that you’re too much, too different, too broken to be understood?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13a9f698b40",
						"text": "The Crushing Weight of Performing",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1478975d8f0",
						"text": "The irony is that the very act of masking, of performing, is what creates this cycle of disconnection and isolation. People only see the polished version of you, the one that’s holding it together, and so they assume you don’t need help. They assume you’re fine. And the longer you maintain that facade, the harder it is to let it slip. It becomes a self-fulfilling prophecy: the more you mask, the less others see the struggle, and the less they see the struggle, the more you feel alone in it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s151af44b530",
						"text": "It’s exhausting in a way that’s hard to put into words. It’s not just the mental effort of keeping up the act; it’s the emotional toll of knowing that the act is all people really see. That they don’t see you, not fully, and that maybe they never will. And the more that thought settles in, the heavier the flood feels.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16ff128b1e0",
						"text": "The Idea of Letting Go",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1754b01b1c0",
						"text": "There’s a part of me that wonders what it would be like to stop trying — to stop masking, stop overcompensating, stop pretending that I’m fine. To let the flood be visible, to let the cracks show, to let people see the version of me that’s raw and unfiltered and struggling. But the truth is, I don’t know if I can. Letting go feels like surrender, and surrender feels like failure.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18834c819c0",
						"text": "I’ve built so much of my life around this performance, this idea that if I just work hard enough, push hard enough, be enough, I’ll somehow earn my place in the world. To let go of that feels terrifying. What if I’m right? What if the flood really is too much, and showing it only confirms what I’ve feared all along — that I’m not built for this, that I’ll never be enough?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s197e73ae8e0",
						"text": "Living in the Flood",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s20844a3b410",
						"text": "I don’t have an answer. I don’t have a tidy conclusion or a hopeful takeaway. All I know is that the flood is still here, and I’m still in it, treading water, trying to find something to hold onto. Maybe that’s the only truth I have right now — that I’m still here, still moving, even if it doesn’t feel like I’m getting anywhere.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s21cc93475c0",
						"text": "The flood doesn’t recede. It doesn’t stop. And for now, all I can do is keep going, keep pushing forward, even when it feels like I’m sinking. Because what else is there? The alternative is to let it pull me under, and as much as that thought tempts me some days, I’m not ready to let it win. Not yet. Maybe that’s enough for now. Maybe it has to be.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "understanding-my-neurodivergent-operating-system",
			"title": "Understanding My Neurodivergent Operating System",
			"excerpt": "There are a handful of nights in my life that make a lot more sense now.",
			"publishedAt": "2026-08-02T05:56:56Z",
			"category": "personal",
			"tags": ["series:top-of-my-mind", "neurodivergence"],
			"sourceName": "Medium",
			"sourceUrl": "https://medium.com/the-top-of-my-mind/understanding-my-neurodivergent-operating-system-fc8162d32a9e",
			"wordCount": 1465,
			"bodyText": "There are a handful of nights in my life that make a lot more sense now.\n\nNot because the events themselves changed, but because I finally understand the operating system underneath them.\n\nFor most of my life, I thought I was just:\n\noverly intense,\n\n* too analytical,\n\n* emotionally “a lot,”\n\n* hyper-self-aware,\n\n* hard on myself,\n\n* occasionally inconsistent,\n\n* and somehow both extremely capable and secretly incapable at the same time.\n\nI thought everybody was manually steering themselves through social interaction the way I was.\n\nI thought everybody walked into rooms immediately scanning tone, pacing, tension, hierarchy, emotional shifts, contradictions, and possible outcomes.\n\nI thought everybody replayed conversations later trying to figure out whether they missed a cue or misunderstood an expectation.\n\nI thought everybody needed to reconstruct entire timelines during conflict because accuracy felt emotionally necessary.\n\nTurns out, not really.\n\nOr at least not like this.\n\n⸻\n\nLooking Back Through a Different Lens\n\nThe strange thing about discovering high-masking autism as an adult is that it reorganizes your entire history retroactively.\n\nYou start realizing that what you thought was personality was often adaptation.\n\nNot fake adaptation.\n\nSurvival adaptation.\n\nAnd because I became very good at it, nobody saw it.\n\nIncluding me.\n\n⸻\n\nI Became Highly Functional Through Compensation\n\nThat sounds dramatic until you realize how many things in my life were built around trying to reduce friction between myself and the world:\n\nbecoming articulate enough to explain myself correctly,\n\n* becoming emotionally aware enough to prevent conflict before it happened,\n\n* becoming useful enough to justify my existence in rooms,\n\n* becoming strategic enough to survive unpredictability,\n\n* becoming observant enough to catch emotional shifts before they turned into rejection or instability.\n\nPeople usually experience me as:\n\nthoughtful,\n\n* emotionally intelligent,\n\n* intense,\n\n* hyper-aware,\n\n* analytical,\n\n* creative,\n\n* deeply engaged,\n\n* sometimes exhausting,\n\n* sometimes overwhelming,\n\n* sometimes magnetic.\n\nBut very few people realize how much active processing is happening underneath that presentation.\n\n⸻\n\nThe Translation Layer\n\nI don’t really relax socially in the way other people seem to.\n\nEven in good environments, my brain is usually tracking:\n\nwhether someone’s tone changed,\n\n* whether I explained myself correctly,\n\n* whether tension entered the room,\n\n* whether expectations shifted,\n\n* whether somebody became emotionally distant,\n\n* whether I’m talking too much,\n\n* whether I’m becoming overwhelming,\n\n* whether I need to recalibrate myself.\n\nThat’s not anxiety in the traditional sense.\n\nIt’s more like continuous live translation.\n\nAnd because I’ve done it my whole life, I thought it was normal.\n\n⸻\n\nCrisis Is Where I Shine\n\nOne of the biggest proof points for me came from realizing how often people describe me as “a lot” while simultaneously relying on me during moments of chaos.\n\nThat contradiction matters.\n\nIn crisis, I become extremely functional.\n\nI can compartmentalize.\n\nI can problem-solve.\n\nI can emotionally translate.\n\nI can stabilize environments.\n\nI can absorb pressure.\n\nI can hold operational complexity while other people panic.\n\nPeople tend to trust me in emergencies because my brain becomes even sharper under immediate demand.\n\nBut afterward…\n\nI crash privately.\n\nHard.\n\nThat’s the part almost nobody sees.\n\nThere have been countless moments where externally I looked composed while internally my nervous system was already deep into overload.\n\nAnd because I can still speak clearly while overloaded, people often assume I’m okay.\n\nThat misunderstanding has shaped a huge part of my life.\n\n⸻\n\nI Don’t Collapse Outwardly\n\nSome people collapse outwardly.\n\nI collapse structurally.\n\nThe systems start failing one at a time:\n\ncommunication delays,\n\n* executive dysfunction,\n\n* inability to prioritize,\n\n* emotional flooding,\n\n* sensory intolerance,\n\n* disappearing socially,\n\n* sleep destruction,\n\n* physical exhaustion,\n\n* paralysis around small tasks,\n\n* complete inability to transition between states.\n\nAnd because my baseline capability is high, the collapse confuses people.\n\n“How can someone capable of that struggle with this?”\n\nThat question haunted me for years.\n\nThe answer is that my functioning is incredibly load-dependent.\n\nI don’t struggle most with complexity.\n\nI struggle with saturation.\n\nThere’s a difference.\n\n⸻\n\nWhat Actually Overloads Me\n\nI can handle difficult truths.\n\nI can handle grief.\n\nI can handle pressure.\n\nI can handle operational complexity most people would avoid entirely.\n\nWhat destabilizes me is ambiguity.\n\nMixed signals.\n\n* Contradiction.\n\n* Passive aggression.\n\n* Emotionally incoherent environments.\n\n* Unclear expectations.\n\n* Situations where the stated reality and actual emotional reality don’t match.\n\nMy brain keeps trying to solve those situations because unresolved inconsistency feels physically unfinished in my nervous system.\n\n⸻\n\nWhy I Over-Explain\n\nThat’s why I over-explain.\n\nAnd that’s probably one of the most externally visible behaviors people notice in me.\n\nI don’t just tell stories.\n\nI provide context layers:\n\ntimestamps,\n\n* emotional intent,\n\n* sequence,\n\n* environmental conditions,\n\n* why I made a decision,\n\n* what I thought someone meant,\n\n* what I feared they meant,\n\n* what I was trying to avoid,\n\n* what I should have done differently.\n\nTo me, this feels responsible.\n\nTo other people, it can feel overwhelming or defensive.\n\nBut the truth is I’m usually trying to reduce misunderstanding before misunderstanding becomes relational damage.\n\nI think that behavior developed because being misunderstood has historically felt catastrophic to me.\n\nNot uncomfortable.\n\nCatastrophic.\n\nAnd I didn’t fully understand why until recently.\n\n⸻\n\nThe Cost of Masking\n\nAnother major proof point has been realizing how much energy masking actually consumes.\n\nI always thought masking meant consciously pretending to be someone else.\n\nWhat I didn’t realize is that masking can also look like:\n\nconstant tone calibration,\n\n* editing yourself in real time,\n\n* rehearsing conversations beforehand,\n\n* replaying them afterward,\n\n* becoming hyper-useful,\n\n* overperforming emotionally,\n\n* mirroring communication styles,\n\n* forcing eye contact,\n\n* suppressing overwhelm,\n\n* strategically managing your intensity,\n\n* apologizing preemptively,\n\n* softening directness,\n\n* learning how to become digestible.\n\nEventually that becomes automatic.\n\nYou stop realizing you’re doing it.\n\nIt just feels like adulthood.\n\nThen one day you realize most people are not manually managing themselves at this level every waking second.\n\nAnd honestly…\n\nThat realization is both relieving and devastating.\n\n⸻\n\nIt Explains So Much\n\nIt explains why socializing exhausts me even when I enjoy it.\n\nWhy conflict can consume my entire nervous system for days.\n\nWhy I disappear after prolonged output.\n\nWhy recovery time feels medically necessary instead of optional.\n\nWhy emotionally chaotic environments drain me faster than actual hard work.\n\nWhy I can perform extremely well publicly and privately collapse afterward.\n\nWhy I’ve spent so much of my life feeling like I was simultaneously “too much” and not enough at the same time.\n\n⸻\n\nWhere Epilepsy Fits\n\nThe epilepsy piece connected even more dots.\n\nThe more I’ve learned about autism and neurological regulation, the more obvious it’s become that my nervous system has been operating under sustained overload for years.\n\nThere’s almost never a true off-switch internally.\n\nEven when I appear calm, my brain is usually still:\n\nprocessing,\n\n* anticipating,\n\n* emotionally scanning,\n\n* pattern matching,\n\n* organizing,\n\n* monitoring,\n\n* compensating.\n\nAnd when you combine that with:\n\nchronic stress,\n\n* prolonged masking,\n\n* emotional hypervigilance,\n\n* sleep disruption,\n\n* burnout cycles,\n\n* sensory overload,\n\n* unresolved tension,\n\n* pushing past limits repeatedly,\n\neventually the body starts forcing boundaries the mind ignored.\n\nThat has been one of the hardest lessons of my life.\n\nI cannot outperform my nervous system forever.\n\n⸻\n\nFunctioning Isn’t the Same as Sustainability\n\nFor years, I genuinely believed I could solve myself through intelligence and self-awareness.\n\nIf I just became disciplined enough…\n\nEmotionally aware enough…\n\nAccountable enough…\n\nStrategic enough…\n\nI could eventually optimize my way into stability.\n\nBut autism doesn’t work like that.\n\nAnd neither does epilepsy.\n\nThis isn’t about weakness.\n\nIf anything, the problem is that I learned how to survive through over-functioning.\n\nThat adaptation worked so well externally that people often only saw the moments I broke down — not the thousands of moments I spent holding myself together beforehand.\n\nThat’s the painful part.\n\nPeople see inconsistency.\n\nThey don’t see cumulative overload.\n\nPeople see intensity.\n\nThey don’t see active neurological regulation happening in real time.\n\nPeople see overthinking.\n\nThey don’t see a nervous system trying desperately to create coherence in environments that feel emotionally contradictory.\n\nPeople see capability.\n\nThey don’t see the recovery cost attached to it.\n\n⸻\n\nWhat I’m Learning Now\n\nI think that’s ultimately what I’m still learning:\n\nThere’s a difference between functioning and sustainability.\n\nI mastered functioning.\n\nSustainability is newer territory.\n\nFor most of my life, I built myself around adaptation.\n\nAround being useful.\n\nAround being understandable.\n\nAround becoming whatever version of myself made the room easier to survive.\n\nNow I’m trying to figure out what remains underneath all of that.\n\nNot a less intense version of me.\n\nNot a smaller version.\n\nJust a version that no longer has to earn rest, safety, understanding, or love entirely through performance.",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12e670e430",
						"text": "There are a handful of nights in my life that make a lot more sense now.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s26b9bcf3e0",
						"text": "Not because the events themselves changed, but because I finally understand the operating system underneath them.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3ee541c880",
						"text": "For most of my life, I thought I was just:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s42d6daace0",
						"text": "overly intense,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s531a9c8a00",
						"text": "* too analytical,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6e45f6e6b0",
						"text": "* emotionally “a lot,”",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7b887e4640",
						"text": "* hyper-self-aware,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8731ab5d60",
						"text": "* hard on myself,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s94c9b7cac0",
						"text": "* occasionally inconsistent,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10053991910",
						"text": "* and somehow both extremely capable and secretly incapable at the same time.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11942cedc30",
						"text": "I thought everybody was manually steering themselves through social interaction the way I was.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1280eb4efb0",
						"text": "I thought everybody walked into rooms immediately scanning tone, pacing, tension, hierarchy, emotional shifts, contradictions, and possible outcomes.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s137cdd15ae0",
						"text": "I thought everybody replayed conversations later trying to figure out whether they missed a cue or misunderstood an expectation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s14286cb4fd0",
						"text": "I thought everybody needed to reconstruct entire timelines during conflict because accuracy felt emotionally necessary.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s156921ec5d0",
						"text": "Turns out, not really.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s167e2b6a490",
						"text": "Or at least not like this.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18af0317570",
						"text": "Looking Back Through a Different Lens",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19905284880",
						"text": "The strange thing about discovering high-masking autism as an adult is that it reorganizes your entire history retroactively.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s209ad204020",
						"text": "You start realizing that what you thought was personality was often adaptation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s21b39cda8a0",
						"text": "Not fake adaptation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b022",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s221a70c0b60",
						"text": "Survival adaptation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b023",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2390e2cf920",
						"text": "And because I became very good at it, nobody saw it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b024",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s24f4bde4a10",
						"text": "Including me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b025",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s25902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b026",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s26abc59cbd0",
						"text": "I Became Highly Functional Through Compensation",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b027",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2786c87fe20",
						"text": "That sounds dramatic until you realize how many things in my life were built around trying to reduce friction between myself and the world:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b028",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s28b69e16580",
						"text": "becoming articulate enough to explain myself correctly,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b029",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s294c8207ad0",
						"text": "* becoming emotionally aware enough to prevent conflict before it happened,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b030",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s300e49d61c0",
						"text": "* becoming useful enough to justify my existence in rooms,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b031",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31ac99b7ca0",
						"text": "* becoming strategic enough to survive unpredictability,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b032",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s32f8e7846b0",
						"text": "* becoming observant enough to catch emotional shifts before they turned into rejection or instability.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b033",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s33959167a70",
						"text": "People usually experience me as:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b034",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s34b973c64f0",
						"text": "thoughtful,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b035",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s35a77dcd000",
						"text": "* emotionally intelligent,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b036",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s367a2a0dd30",
						"text": "* intense,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b037",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s376daa53e30",
						"text": "* hyper-aware,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b038",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s383478d2110",
						"text": "* analytical,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b039",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s398456c6e80",
						"text": "* creative,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b040",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s409e4abedb0",
						"text": "* deeply engaged,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b041",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s410ad790680",
						"text": "* sometimes exhausting,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b042",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s42262a6ada0",
						"text": "* sometimes overwhelming,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b043",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s43df533bc60",
						"text": "* sometimes magnetic.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b044",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s443593e78a0",
						"text": "But very few people realize how much active processing is happening underneath that presentation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b045",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s45902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b046",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s46d3ef680c0",
						"text": "The Translation Layer",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b047",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s476e2393f90",
						"text": "I don’t really relax socially in the way other people seem to.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b048",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s48e6e03df80",
						"text": "Even in good environments, my brain is usually tracking:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b049",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4977d457140",
						"text": "whether someone’s tone changed,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b050",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s50f59d4d3b0",
						"text": "* whether I explained myself correctly,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b051",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s519c6808120",
						"text": "* whether tension entered the room,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b052",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s52ddca40e70",
						"text": "* whether expectations shifted,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b053",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s535aa1bc020",
						"text": "* whether somebody became emotionally distant,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b054",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5476ec48060",
						"text": "* whether I’m talking too much,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b055",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s55883622c10",
						"text": "* whether I’m becoming overwhelming,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b056",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5614bd932c0",
						"text": "* whether I need to recalibrate myself.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b057",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s573a92ec850",
						"text": "That’s not anxiety in the traditional sense.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b058",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s58e5329b2f0",
						"text": "It’s more like continuous live translation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b059",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s59e7c367710",
						"text": "And because I’ve done it my whole life, I thought it was normal.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b060",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s60902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b061",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s615a3d69890",
						"text": "Crisis Is Where I Shine",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b062",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s62862ea8d10",
						"text": "One of the biggest proof points for me came from realizing how often people describe me as “a lot” while simultaneously relying on me during moments of chaos.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b063",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s63a29d06dc0",
						"text": "That contradiction matters.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b064",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s647b3f77c40",
						"text": "In crisis, I become extremely functional.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b065",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s658775e92c0",
						"text": "I can compartmentalize.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b066",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6690fe26c90",
						"text": "I can problem-solve.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b067",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s67138d99ef0",
						"text": "I can emotionally translate.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b068",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s68cd0f69af0",
						"text": "I can stabilize environments.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b069",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s69bedf136e0",
						"text": "I can absorb pressure.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b070",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s709525c12b0",
						"text": "I can hold operational complexity while other people panic.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b071",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7190903bdb0",
						"text": "People tend to trust me in emergencies because my brain becomes even sharper under immediate demand.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b072",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s72b92171df0",
						"text": "But afterward…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b073",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s73f26e14970",
						"text": "I crash privately.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b074",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s746705eae20",
						"text": "Hard.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b075",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7568ff68590",
						"text": "That’s the part almost nobody sees.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b076",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s768539688b0",
						"text": "There have been countless moments where externally I looked composed while internally my nervous system was already deep into overload.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b077",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s77ba74d9de0",
						"text": "And because I can still speak clearly while overloaded, people often assume I’m okay.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b078",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s78c623815e0",
						"text": "That misunderstanding has shaped a huge part of my life.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b079",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s79902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b080",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s801926b9d10",
						"text": "I Don’t Collapse Outwardly",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b081",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8150de3a7f0",
						"text": "Some people collapse outwardly.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b082",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s82c15cbbc70",
						"text": "I collapse structurally.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b083",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s839689a44d0",
						"text": "The systems start failing one at a time:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b084",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s84bf85970f0",
						"text": "communication delays,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b085",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s85e66949b80",
						"text": "* executive dysfunction,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b086",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s866f1079180",
						"text": "* inability to prioritize,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b087",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s87e773f8350",
						"text": "* emotional flooding,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b088",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s881f093b9d0",
						"text": "* sensory intolerance,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b089",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s89c0f2bc760",
						"text": "* disappearing socially,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b090",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s909f42f79d0",
						"text": "* sleep destruction,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b091",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s91a2b9b1c90",
						"text": "* physical exhaustion,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b092",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s92edec93280",
						"text": "* paralysis around small tasks,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b093",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s936025a0d90",
						"text": "* complete inability to transition between states.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b094",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s94e1274d1d0",
						"text": "And because my baseline capability is high, the collapse confuses people.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b095",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s95a31be2880",
						"text": "“How can someone capable of that struggle with this?”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b096",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9678a0d5fe0",
						"text": "That question haunted me for years.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b097",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s97f8ac2f650",
						"text": "The answer is that my functioning is incredibly load-dependent.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b098",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s98cc6698220",
						"text": "I don’t struggle most with complexity.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b099",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s99d95a90e10",
						"text": "I struggle with saturation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b100",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1002238343a0",
						"text": "There’s a difference.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b101",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s101902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b102",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s102ff1e0daa0",
						"text": "What Actually Overloads Me",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b103",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1037f71924c0",
						"text": "I can handle difficult truths.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b104",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s104fe775ba70",
						"text": "I can handle grief.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b105",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10588fe77d60",
						"text": "I can handle pressure.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b106",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1061b3e18790",
						"text": "I can handle operational complexity most people would avoid entirely.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b107",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s107188b09110",
						"text": "What destabilizes me is ambiguity.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b108",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s108995be3f80",
						"text": "Mixed signals.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b109",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1094b156df50",
						"text": "* Contradiction.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b110",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s110f27cdb0e0",
						"text": "* Passive aggression.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b111",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1111800e43e0",
						"text": "* Emotionally incoherent environments.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b112",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s112086615440",
						"text": "* Unclear expectations.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b113",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s113773ea65d0",
						"text": "* Situations where the stated reality and actual emotional reality don’t match.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b114",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s114c2f5cefe0",
						"text": "My brain keeps trying to solve those situations because unresolved inconsistency feels physically unfinished in my nervous system.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b115",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s115902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b116",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1168ca4e8ea0",
						"text": "Why I Over-Explain",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b117",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s117d47124150",
						"text": "That’s why I over-explain.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b118",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s118eafbb3510",
						"text": "And that’s probably one of the most externally visible behaviors people notice in me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b119",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s119954074840",
						"text": "I don’t just tell stories.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b120",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1202028a6eb0",
						"text": "I provide context layers:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b121",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s121c76fa4af0",
						"text": "timestamps,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b122",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1226c8b28f00",
						"text": "* emotional intent,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b123",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12318a431330",
						"text": "* sequence,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b124",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s124b74b5bfe0",
						"text": "* environmental conditions,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b125",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12541c319d50",
						"text": "* why I made a decision,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b126",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1266a3c0fd20",
						"text": "* what I thought someone meant,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b127",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1274059e43b0",
						"text": "* what I feared they meant,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b128",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12824e071800",
						"text": "* what I was trying to avoid,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b129",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s129c5e08ff80",
						"text": "* what I should have done differently.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b130",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1301b144aed0",
						"text": "To me, this feels responsible.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b131",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13148f2afb10",
						"text": "To other people, it can feel overwhelming or defensive.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b132",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s132b48c6ee60",
						"text": "But the truth is I’m usually trying to reduce misunderstanding before misunderstanding becomes relational damage.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b133",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13388c1c8aa0",
						"text": "I think that behavior developed because being misunderstood has historically felt catastrophic to me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b134",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1343b9404930",
						"text": "Not uncomfortable.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b135",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1352d821c6e0",
						"text": "Catastrophic.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b136",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s136973901060",
						"text": "And I didn’t fully understand why until recently.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b137",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s137902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b138",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s13865987b5e0",
						"text": "The Cost of Masking",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b139",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s139a01c6fc70",
						"text": "Another major proof point has been realizing how much energy masking actually consumes.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b140",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s140c87eae710",
						"text": "I always thought masking meant consciously pretending to be someone else.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b141",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s141de12064b0",
						"text": "What I didn’t realize is that masking can also look like:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b142",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1425c4005ed0",
						"text": "constant tone calibration,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b143",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s14344afe9970",
						"text": "* editing yourself in real time,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b144",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s144ad39e26f0",
						"text": "* rehearsing conversations beforehand,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b145",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s145a1baa3800",
						"text": "* replaying them afterward,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b146",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s146b04e20280",
						"text": "* becoming hyper-useful,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b147",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s147fcddead80",
						"text": "* overperforming emotionally,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b148",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1487397fd5f0",
						"text": "* mirroring communication styles,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b149",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1490d6439250",
						"text": "* forcing eye contact,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b150",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s150eb355d620",
						"text": "* suppressing overwhelm,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b151",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1519fe98ee60",
						"text": "* strategically managing your intensity,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b152",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1526affec9f0",
						"text": "* apologizing preemptively,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b153",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1532b9b3f920",
						"text": "* softening directness,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b154",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1542465006b0",
						"text": "* learning how to become digestible.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b155",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s155f4dc02100",
						"text": "Eventually that becomes automatic.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b156",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s15697ef63a70",
						"text": "You stop realizing you’re doing it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b157",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1577e9e9fdd0",
						"text": "It just feels like adulthood.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b158",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1583225119e0",
						"text": "Then one day you realize most people are not manually managing themselves at this level every waking second.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b159",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1595c9698970",
						"text": "And honestly…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b160",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s160bf2ff6460",
						"text": "That realization is both relieving and devastating.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b161",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s161902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b162",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s162c2ce8f0f0",
						"text": "It Explains So Much",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b163",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16372a48e700",
						"text": "It explains why socializing exhausts me even when I enjoy it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b164",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1642f9ecf850",
						"text": "Why conflict can consume my entire nervous system for days.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b165",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s165137294b20",
						"text": "Why I disappear after prolonged output.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b166",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s166b215fe000",
						"text": "Why recovery time feels medically necessary instead of optional.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b167",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1673d4355730",
						"text": "Why emotionally chaotic environments drain me faster than actual hard work.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b168",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s16872d8df420",
						"text": "Why I can perform extremely well publicly and privately collapse afterward.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b169",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1693814fd5a0",
						"text": "Why I’ve spent so much of my life feeling like I was simultaneously “too much” and not enough at the same time.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b170",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s170902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b171",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s171b336eb080",
						"text": "Where Epilepsy Fits",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b172",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s17299a8e5aa0",
						"text": "The epilepsy piece connected even more dots.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b173",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s173ac232e7a0",
						"text": "The more I’ve learned about autism and neurological regulation, the more obvious it’s become that my nervous system has been operating under sustained overload for years.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b174",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s174331b1a9b0",
						"text": "There’s almost never a true off-switch internally.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b175",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s175e66270d40",
						"text": "Even when I appear calm, my brain is usually still:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b176",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s176d430584a0",
						"text": "processing,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b177",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1777a9817bb0",
						"text": "* anticipating,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b178",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1788853d3ad0",
						"text": "* emotionally scanning,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b179",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s179fc34cdb50",
						"text": "* pattern matching,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b180",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s180e7eeb04a0",
						"text": "* organizing,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b181",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s181ae7192740",
						"text": "* monitoring,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b182",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18281e14d020",
						"text": "* compensating.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b183",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18307d847080",
						"text": "And when you combine that with:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b184",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s184242996730",
						"text": "chronic stress,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b185",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1850b0883250",
						"text": "* prolonged masking,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b186",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s186fd94f93d0",
						"text": "* emotional hypervigilance,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b187",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s187661eb64a0",
						"text": "* sleep disruption,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b188",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18886bf2dd80",
						"text": "* burnout cycles,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b189",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s189bbfa1e790",
						"text": "* sensory overload,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b190",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19029c4a04c0",
						"text": "* unresolved tension,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b191",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s191c15493b80",
						"text": "* pushing past limits repeatedly,",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b192",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s19241fb78330",
						"text": "eventually the body starts forcing boundaries the mind ignored.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b193",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s193519ba8640",
						"text": "That has been one of the hardest lessons of my life.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b194",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1941fa68ba30",
						"text": "I cannot outperform my nervous system forever.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b195",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s195902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b196",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s196e132803d0",
						"text": "Functioning Isn’t the Same as Sustainability",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b197",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s197f73f90330",
						"text": "For years, I genuinely believed I could solve myself through intelligence and self-awareness.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b198",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s198e33cf53b0",
						"text": "If I just became disciplined enough…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b199",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s199b821efa20",
						"text": "Emotionally aware enough…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b200",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2005b2890070",
						"text": "Accountable enough…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b201",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s201d817d41b0",
						"text": "Strategic enough…",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b202",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2020b60c9230",
						"text": "I could eventually optimize my way into stability.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b203",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2033597fc0b0",
						"text": "But autism doesn’t work like that.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b204",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s204615d9f0f0",
						"text": "And neither does epilepsy.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b205",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2059df471870",
						"text": "This isn’t about weakness.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b206",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s206e9b309210",
						"text": "If anything, the problem is that I learned how to survive through over-functioning.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b207",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2078c56dd860",
						"text": "That adaptation worked so well externally that people often only saw the moments I broke down — not the thousands of moments I spent holding myself together beforehand.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b208",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2085371a1f60",
						"text": "That’s the painful part.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b209",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s20960a5fa550",
						"text": "People see inconsistency.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b210",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s21077d01daa0",
						"text": "They don’t see cumulative overload.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b211",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s21104f37f140",
						"text": "People see intensity.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b212",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s212b302b2e40",
						"text": "They don’t see active neurological regulation happening in real time.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b213",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s213e6a1c8ff0",
						"text": "People see overthinking.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b214",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2147434dcf20",
						"text": "They don’t see a nervous system trying desperately to create coherence in environments that feel emotionally contradictory.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b215",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2157b4318170",
						"text": "People see capability.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b216",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2166e453e450",
						"text": "They don’t see the recovery cost attached to it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b217",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s217902a35660",
						"text": "⸻",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b218",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s218bd2d131e0",
						"text": "What I’m Learning Now",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b219",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s219e77058450",
						"text": "I think that’s ultimately what I’m still learning:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b220",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s22090f4df3c0",
						"text": "There’s a difference between functioning and sustainability.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b221",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2219fb3a6370",
						"text": "I mastered functioning.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b222",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2225b2423bf0",
						"text": "Sustainability is newer territory.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b223",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s223880871250",
						"text": "For most of my life, I built myself around adaptation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b224",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2244b68d6620",
						"text": "Around being useful.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b225",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s225a8277c090",
						"text": "Around being understandable.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b226",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s226610063b40",
						"text": "Around becoming whatever version of myself made the room easier to survive.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b227",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s227f953b5e20",
						"text": "Now I’m trying to figure out what remains underneath all of that.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b228",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s228953971110",
						"text": "Not a less intense version of me.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b229",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2299104c19c0",
						"text": "Not a smaller version.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b230",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s23080087b7b0",
						"text": "Just a version that no longer has to earn rest, safety, understanding, or love entirely through performance.",
						"marks": []
					}]
				}
			]
		},
		{
			"slug": "you-do-not-need-a-new-life",
			"title": "You Do Not Need a New Life. You Need a Better Next Move.",
			"excerpt": "When everything feels behind, the answer is rarely a dramatic reinvention.  ",
			"publishedAt": "2026-09-16T09:12:56.205Z",
			"category": "personal",
			"tags": ["series:steady-operator", "operating-systems"],
			"sourceName": "Substack",
			"sourceUrl": "https://stevepeeleii.substack.com/p/you-do-not-need-a-new-life-you-need",
			"wordCount": 1288,
			"bodyText": "There is a kind of stress that makes you believe your entire life is broken.\n\nYou look at the unfinished work. The unanswered texts. The money situation. The goals you have been meaning to pursue. The version of yourself you thought you would be by now.\n\nAnd suddenly, your brain starts pitching a total reboot:\n\nNew routine.\n\nNew job.\n\nNew city.\n\nNew body.\n\nNew personality.\n\nNew everything.\n\nSometimes, a major change is necessary. Sometimes the job is wrong, the relationship is wrong, the environment is wrong, or the way you are living is genuinely not sustainable.\n\nBut most of the time, when life feels impossible, you do not need a completely new life.\n\nYou need a better next move.\n\nWelcome to The Steady Operator.\n\nThis is a newsletter for people who want to grow professionally without losing themselves personally. Every week, I will share:\n\nOne inner tool for your mind, emotions, and capacity.\n\nOne outer tool for your work, career, systems, and execution.\n\nNo hustle-culture bullshit. No pretending you can “optimize” your way out of being human.\n\nJust useful ideas for becoming more grounded internally and more effective externally.\n\nThe Inner Tool: Find the Next True Thing\n\nWhen your mind is overwhelmed, it tends to make everything feel equally urgent, equally permanent, and equally catastrophic.\n\nThat is why a small problem can feel like proof that you are failing at life.\n\nYou miss one deadline, and suddenly you are convinced you are unreliable.\n\nYou avoid one difficult email, and now you think you cannot handle adulthood.\n\nYou have a hard month financially, and your brain starts writing a story that your future is over.\n\nThe problem is not that you care. The problem is that your brain has turned a specific situation into a verdict about your entire identity.\n\nSo instead of asking:\n\n“How do I fix everything?”\n\nAsk:\n\n“What is the next true thing I can do?”\n\nThe next true thing is not necessarily the biggest move, the most impressive move, or the move that makes you feel instantly redeemed.\n\nIt is simply the honest action that creates movement.\n\nIt might be:\n\nOpening the bill instead of imagining the worst-case number.\n\nSending the email you have been avoiding.\n\nWriting down what is actually due this week.\n\nTaking a shower, eating something, and sleeping before deciding your life is over.\n\nApplying to one job instead of building a perfect five-year career plan.\n\nSaying, “I cannot take this on right now,” instead of silently resenting another commitment.\n\nCalling someone you trust and saying, “I am having a rough week.”\n\nThe next true thing is powerful because it does not require you to feel ready.\n\nIt only requires you to be honest about reality and willing to take one step inside it.\n\nThat matters because confidence is not usually something that arrives before action. More often, confidence is evidence you collect after you act.\n\nEvery time you take a next true step—especially when you do not feel like it—you teach yourself something important:\n\n“I can face what is in front of me.”\n\nThat is self-trust.\n\nAnd self-trust is one of the most useful forms of high performance there is.\n\nThe Outer Tool: Build a Next-Move List\n\nMost to-do lists are emotional garbage dumps.\n\nThey become a place where every obligation, idea, fear, goal, guilt, and unfinished task gets thrown into one pile. Then you look at the pile, feel terrible, and avoid it.\n\nA useful list should not make you feel guilty. It should help you decide.\n\nHere is the simplest version of a next-move list.\n\nCreate three sections:\n\n1. Must move this week\n\nPut things here when ignoring them has a real consequence.\n\nExamples:\n\nPay or negotiate a bill due Friday.\n\nFinish the report your team needs.\n\nReply to the client waiting on a decision.\n\nSchedule the appointment that affects your health, job, or finances.\n\nSubmit the application before the deadline.\n\nKeep this list short. Ideally, no more than three to five items.\n\n2. Would help this week\n\nPut things here when they matter, but they are not on fire.\n\nExamples:\n\nUpdate your résumé.\n\nClean up your calendar.\n\nReach out to one former coworker.\n\nSpend 30 minutes learning a skill that supports your next career move.\n\nOrganize the documents you keep promising yourself you will organize.\n\nThis is where progress lives. You do not need to finish all of it. You need to move one or two things forward.\n\n3. Can wait\n\nThis is not a graveyard. It is a protection system.\n\nPut things here when they are real but not urgent, not important enough right now, or not yours to solve.\n\nExamples:\n\nA project you might want to start next month.\n\nA personal admin task with no immediate consequence.\n\nA request someone made that you have not decided to accept.\n\nAn idea you want to explore when you have actual capacity.\n\nThe point is to stop treating every open loop like an emergency.\n\nMake Every Item Physical\n\nThe biggest upgrade you can make is this:\n\nDo not write projects. Write physical next actions.\n\n“Fix my finances” is not an action.\n\n“Open my bank app and list every bill due before Friday” is an action.\n\n“Get a better job” is not an action.\n\n“Update my LinkedIn headline and message one former coworker” is an action.\n\n“Be more organized” is not an action.\n\n“Spend 15 minutes putting every appointment from my texts into my calendar” is an action.\n\nVague tasks make your nervous system feel like it is being chased.\n\nSpecific next actions make the work visible and survivable.\n\nA Simple Example\n\nLet’s say you feel behind in life because work is messy, money is tight, and you have been avoiding career moves.\n\nYour old to-do list might say:\n\nFix work\n\nFigure out money\n\nFind a new job\n\nGet organized\n\nBe better\n\nThat list is not a plan. It is a guilt machine.\n\nYour next-move list could say:\n\nMust move this week\n\nLog into my bank account and write down all bills due by Friday.\n\nSend my manager the status update I have been avoiding.\n\nSpend 20 minutes reviewing my résumé.\n\nWould help this week\n\nText one former coworker and ask how they are doing.\n\nCreate a folder for job applications.\n\nBlock 90 minutes on Saturday for planning next week.\n\nCan wait\n\nBuild a perfect personal budget spreadsheet.\n\nResearch five career paths.\n\nReorganize every file on my laptop.\n\nDecide the next five years of my life.\n\nSee the difference?\n\nThe second list does not solve your whole life. It gives you traction.\n\nAnd traction is what you need before clarity becomes possible.\n\nThis Week’s Practice\n\nChoose one area of your life that feels too large, too complicated, or too emotionally loaded.\n\nThen write down:\n\n1. What is actually happening—not the story, just the facts?\n\n2. What must move this week?\n\n3. What is the next true thing I can do in the next 30 minutes?\n\nDo that one thing before noon.\n\nNot because you need to become a flawless, disciplined machine.\n\nBecause you deserve the relief of knowing you did not abandon yourself today.\n\nBefore You Go\n\nThe Steady Operator is about building a life that can hold your ambition.\n\nThat means learning to be emotionally steady enough to face what is real—and practically capable enough to do something about it.\n\nSome weeks, the inner work will be the most important part.\n\nOther weeks, you will need a better system, a cleaner boundary, a smarter plan, or a more direct conversation.\n\nEither way, we are going to work on both.\n\nReply and tell me: What is one problem you have been treating like a whole-life crisis that might actually just need one honest next move?\n\nI read every response.\n\n—Steve\n\n",
			"body": [
				{
					"_type": "block",
					"_key": "b001",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1a7c0a8020",
						"text": "There is a kind of stress that makes you believe your entire life is broken.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b002",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s25e66ed0d0",
						"text": "You look at the unfinished work. The unanswered texts. The money situation. The goals you have been meaning to pursue. The version of yourself you thought you would be by now.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b003",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s32d6defb10",
						"text": "And suddenly, your brain starts pitching a total reboot:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b004",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4d57798b80",
						"text": "New routine.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b005",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s52302a8c80",
						"text": "New job.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b006",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s647dc91390",
						"text": "New city.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b007",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s704459f280",
						"text": "New body.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b008",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8212975570",
						"text": "New personality.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b009",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s93a53dad60",
						"text": "New everything.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b010",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s102aa168c60",
						"text": "Sometimes, a major change is necessary. Sometimes the job is wrong, the relationship is wrong, the environment is wrong, or the way you are living is genuinely not sustainable.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b011",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11ce2878440",
						"text": "But most of the time, when life feels impossible, you do not need a completely new life.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b012",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1298a8e93d0",
						"text": "You need a better next move.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b013",
					"style": "normal",
					"markDefs": [],
					"children": [
						{
							"_type": "span",
							"_key": "s13bc5aa9650",
							"text": "Welcome to ",
							"marks": []
						},
						{
							"_type": "span",
							"_key": "s13ad9679a11",
							"text": "The Steady Operator",
							"marks": ["strong"]
						},
						{
							"_type": "span",
							"_key": "s135058f1af2",
							"text": ".",
							"marks": []
						}
					]
				},
				{
					"_type": "block",
					"_key": "b014",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s142e7897940",
						"text": "This is a newsletter for people who want to grow professionally without losing themselves personally. Every week, I will share:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b015",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s15d2ff6cef0",
						"text": "One inner tool",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s1526fc3d3c1",
						"text": " for your mind, emotions, and capacity.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b016",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1662fb505c0",
						"text": "One outer tool",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s16fb0966141",
						"text": " for your work, career, systems, and execution.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b017",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1701c525d40",
						"text": "No hustle-culture bullshit. No pretending you can “optimize” your way out of being human.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b018",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s18233d2bbc0",
						"text": "Just useful ideas for becoming more grounded internally and more effective externally.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b019",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1926419aad0",
						"text": "The Inner Tool: Find the Next True Thing",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b020",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s205b8559b10",
						"text": "When your mind is overwhelmed, it tends to make everything feel equally urgent, equally permanent, and equally catastrophic.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b021",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s210d0b52ff0",
						"text": "That is why a small problem can feel like proof that you are failing at life.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b022",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s225812ac370",
						"text": "You miss one deadline, and suddenly you are convinced you are unreliable.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b023",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s23ef248b850",
						"text": "You avoid one difficult email, and now you think you cannot handle adulthood.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b024",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s24218517ab0",
						"text": "You have a hard month financially, and your brain starts writing a story that your future is over.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b025",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s25dde8f1430",
						"text": "The problem is not that you care. The problem is that your brain has turned a specific situation into a verdict about your entire identity.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b026",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s267de76aac0",
						"text": "So instead of asking:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b027",
					"style": "blockquote",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2780924f240",
						"text": "“How do I fix everything?”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b028",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s28eddc51f80",
						"text": "Ask:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b029",
					"style": "blockquote",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s2924fa33200",
						"text": "“What is the next true thing I can do?”",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b030",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3003d077ab0",
						"text": "The next true thing is not necessarily the biggest move, the most impressive move, or the move that makes you feel instantly redeemed.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b031",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s31d4d7d1e80",
						"text": "It is simply the honest action that creates movement.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b032",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s324d1475680",
						"text": "It might be:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b033",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s33a195c27b0",
						"text": "Opening the bill instead of imagining the worst-case number.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b034",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3470ef085b0",
						"text": "Sending the email you have been avoiding.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b035",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3577be4a3a0",
						"text": "Writing down what is actually due this week.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b036",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s36a65ca17a0",
						"text": "Taking a shower, eating something, and sleeping before deciding your life is over.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b037",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s37d00917080",
						"text": "Applying to one job instead of building a perfect five-year career plan.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b038",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s3819b062ff0",
						"text": "Saying, “I cannot take this on right now,” instead of silently resenting another commitment.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b039",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s39302c7c7c0",
						"text": "Calling someone you trust and saying, “I am having a rough week.”",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b040",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s401b1f4fac0",
						"text": "The next true thing is powerful because it does not require you to feel ready.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b041",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s41c401c5160",
						"text": "It only requires you to be honest about reality and willing to take one step inside it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b042",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s42409ada7c0",
						"text": "That matters because confidence is not usually something that arrives before action. More often, confidence is evidence you collect after you act.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b043",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s433f30ed1a0",
						"text": "Every time you take a next true step—especially when you do not feel like it—you teach yourself something important:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b044",
					"style": "blockquote",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s440847fc620",
						"text": "“I can face what is in front of me.”",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b045",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s45a016f62c0",
						"text": "That is self-trust.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b046",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s468e4188da0",
						"text": "And self-trust is one of the most useful forms of high performance there is.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b047",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4762e87f080",
						"text": "The Outer Tool: Build a Next-Move List",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b048",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s4887f94f0a0",
						"text": "Most to-do lists are emotional garbage dumps.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b049",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s49797144440",
						"text": "They become a place where every obligation, idea, fear, goal, guilt, and unfinished task gets thrown into one pile. Then you look at the pile, feel terrible, and avoid it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b050",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s50231db29b0",
						"text": "A useful list should not make you feel guilty. It should help you decide.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b051",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s51338e95090",
						"text": "Here is the simplest version of a next-move list.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b052",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s527694291e0",
						"text": "Create three sections:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b053",
					"style": "h3",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5332fca8a60",
						"text": "1. Must move this week",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b054",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s545aaffb2d0",
						"text": "Put things here when ignoring them has a real consequence.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b055",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s55fd05d7f60",
						"text": "Examples:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b056",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s5643a4a0030",
						"text": "Pay or negotiate a bill due Friday.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b057",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s57cccce0c70",
						"text": "Finish the report your team needs.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b058",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s586cd863730",
						"text": "Reply to the client waiting on a decision.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b059",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s59103623660",
						"text": "Schedule the appointment that affects your health, job, or finances.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b060",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s604214d69a0",
						"text": "Submit the application before the deadline.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b061",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s61f3c469270",
						"text": "Keep this list short. Ideally, no more than three to five items.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b062",
					"style": "h3",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s62ba417ba60",
						"text": "2. Would help this week",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b063",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s632ddaef910",
						"text": "Put things here when they matter, but they are not on fire.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b064",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s64fd05d7f60",
						"text": "Examples:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b065",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s65416914cc0",
						"text": "Update your résumé.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b066",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s66d55059660",
						"text": "Clean up your calendar.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b067",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s67aef37ce90",
						"text": "Reach out to one former coworker.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b068",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s6854ff720a0",
						"text": "Spend 30 minutes learning a skill that supports your next career move.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b069",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s696e0b54940",
						"text": "Organize the documents you keep promising yourself you will organize.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b070",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s70a3bc66090",
						"text": "This is where progress lives. You do not need to finish all of it. You need to move one or two things forward.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b071",
					"style": "h3",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s712a865f720",
						"text": "3. Can wait",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b072",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s7271c173070",
						"text": "This is not a graveyard. It is a protection system.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b073",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s731a83440a0",
						"text": "Put things here when they are real but not urgent, not important enough right now, or not yours to solve.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b074",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s74fd05d7f60",
						"text": "Examples:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b075",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s75e3e9621a0",
						"text": "A project you might want to start next month.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b076",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s76911235c30",
						"text": "A personal admin task with no immediate consequence.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b077",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s772ed55d810",
						"text": "A request someone made that you have not decided to accept.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b078",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s78784567ed0",
						"text": "An idea you want to explore when you have actual capacity.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b079",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s79d7f1ec0e0",
						"text": "The point is to stop treating every open loop like an emergency.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b080",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s800228929c0",
						"text": "Make Every Item Physical",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b081",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s81298bc5360",
						"text": "The biggest upgrade you can make is this:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b082",
					"style": "blockquote",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8277f8fcf00",
						"text": "Do not write projects. Write physical next actions.",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b083",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s8304e35a940",
						"text": "“Fix my finances” is not an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b084",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s84f18954fb0",
						"text": "“Open my bank app and list every bill due before Friday” is an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b085",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s857ac65bbf0",
						"text": "“Get a better job” is not an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b086",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s867337cf790",
						"text": "“Update my LinkedIn headline and message one former coworker” is an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b087",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s87e89afe980",
						"text": "“Be more organized” is not an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b088",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s880eae9ddf0",
						"text": "“Spend 15 minutes putting every appointment from my texts into my calendar” is an action.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b089",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s89fbdb13760",
						"text": "Vague tasks make your nervous system feel like it is being chased.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b090",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9064caaac90",
						"text": "Specific next actions make the work visible and survivable.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b091",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s91a8f953250",
						"text": "A Simple Example",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b092",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s92a7e1d2300",
						"text": "Let’s say you feel behind in life because work is messy, money is tight, and you have been avoiding career moves.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b093",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s931e4dd7b40",
						"text": "Your old to-do list might say:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b094",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s94c35bf4c10",
						"text": "Fix work",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b095",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s9536b24f1a0",
						"text": "Figure out money",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b096",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s965759b46b0",
						"text": "Find a new job",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b097",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s978d517a070",
						"text": "Get organized",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b098",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s98c363d2a10",
						"text": "Be better",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b099",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s99291331920",
						"text": "That list is not a plan. It is a guilt machine.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b100",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1008231882b0",
						"text": "Your next-move list could say:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b101",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10172ad85570",
						"text": "Must move this week",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b102",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s102b95c474f0",
						"text": "Log into my bank account and write down all bills due by Friday.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b103",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s103ae386d430",
						"text": "Send my manager the status update I have been avoiding.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b104",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1040be351000",
						"text": "Spend 20 minutes reviewing my résumé.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b105",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s105b54bc0910",
						"text": "Would help this week",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b106",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s106bbec655b0",
						"text": "Text one former coworker and ask how they are doing.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b107",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s107dec0c5970",
						"text": "Create a folder for job applications.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b108",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1086fee421a0",
						"text": "Block 90 minutes on Saturday for planning next week.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b109",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s10934a9d7360",
						"text": "Can wait",
						"marks": ["strong"]
					}]
				},
				{
					"_type": "block",
					"_key": "b110",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11066fda6a40",
						"text": "Build a perfect personal budget spreadsheet.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b111",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11190866e560",
						"text": "Research five career paths.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b112",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s112619f5d3f0",
						"text": "Reorganize every file on my laptop.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b113",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s113a68ea2230",
						"text": "Decide the next five years of my life.",
						"marks": []
					}],
					"listItem": "bullet",
					"level": 1
				},
				{
					"_type": "block",
					"_key": "b114",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1145847a9630",
						"text": "See the difference?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b115",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1152d99413c0",
						"text": "The second list does not solve your whole life. It gives you traction.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b116",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s11603a95ccd0",
						"text": "And traction is what you need before clarity becomes possible.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b117",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s117bb69d6ed0",
						"text": "This Week’s Practice",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b118",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1186e89fb0d0",
						"text": "Choose one area of your life that feels too large, too complicated, or too emotionally loaded.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b119",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s119e97688760",
						"text": "Then write down:",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b120",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s120a0c6e7f60",
						"text": "1. What is actually happening—not the story, just the facts?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b121",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s121b122f17d0",
						"text": "2. What must move this week?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b122",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s122635fbf470",
						"text": "3. What is the next true thing I can do in the next 30 minutes?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b123",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s123dd08d59c0",
						"text": "Do that one thing before noon.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b124",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s12419c3fb1f0",
						"text": "Not because you need to become a flawless, disciplined machine.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b125",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s125b79926860",
						"text": "Because you deserve the relief of knowing you did not abandon yourself today.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b126",
					"style": "h2",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s126c56d21d80",
						"text": "Before You Go",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b127",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1277c3aa7ec0",
						"text": "The Steady Operator is about building a life that can hold your ambition.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b128",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1289a2230340",
						"text": "That means learning to be emotionally steady enough to face what is real—and practically capable enough to do something about it.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b129",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s129382c261b0",
						"text": "Some weeks, the inner work will be the most important part.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b130",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1307806f86a0",
						"text": "Other weeks, you will need a better system, a cleaner boundary, a smarter plan, or a more direct conversation.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b131",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s131cd08c1d90",
						"text": "Either way, we are going to work on both.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b132",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s132e64160c00",
						"text": "Reply and tell me:",
						"marks": ["strong"]
					}, {
						"_type": "span",
						"_key": "s132f872ea811",
						"text": " What is one problem you have been treating like a whole-life crisis that might actually just need one honest next move?",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b133",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s133682591f30",
						"text": "I read every response.",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b134",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s1342bcdb3cc0",
						"text": "—Steve",
						"marks": []
					}]
				},
				{
					"_type": "block",
					"_key": "b135",
					"style": "normal",
					"markDefs": [],
					"children": [{
						"_type": "span",
						"_key": "s135d41d8cd90",
						"text": "",
						"marks": ["strong"]
					}]
				}
			]
		}
	]
};
var BLOG_CATEGORIES = DATA.categories;
var SERIES = DATA.series;
var IMPORTED_POSTS = DATA.imports;
/** Kill list (SPIIX-1203 runbook, clear case): a duplicate launch post for
*  the same product as promptvault-launch, superseded twice over. Held out
*  of every listing and route here until the Sanity unpublish lands. */
var SUPPRESSED_SLUGS = /* @__PURE__ */ new Set();
var categoryBySlug = new Map(BLOG_CATEGORIES.map((c) => [c.slug, c]));
var taxonomyBySlug = new Map(Object.entries(DATA.taxonomy));
var importBySlug = new Map(IMPORTED_POSTS.map((p) => [p.slug, p]));
function categoryRef(slug) {
	const def = categoryBySlug.get(slug);
	return def ? {
		_id: `category-${slug}`,
		name: def.name,
		slug: def.slug
	} : null;
}
function getImportedPost(slug) {
	return importBySlug.get(slug) ?? null;
}
/** Fill a card's category, tags, and featured flag from the taxonomy. */
function applyTaxonomy(card) {
	const t = taxonomyBySlug.get(card.slug);
	if (!t) return card;
	const out = { ...card };
	if (t.category) {
		const ref = categoryRef(t.category);
		if (ref) out.categories = [ref];
	}
	const tags = /* @__PURE__ */ new Set([...card.tags ?? [], ...t.tags ?? []]);
	if (tags.size) out.tags = [...tags];
	if (t.featured) out.featured = true;
	return out;
}
function importToCard(imp) {
	const card = {
		_id: `import-${imp.slug}`,
		title: imp.title,
		slug: imp.slug,
		excerpt: imp.excerpt,
		publishedAt: imp.publishedAt,
		tags: [...imp.tags],
		author: { name: "Steve Peele II" },
		wordCount: imp.wordCount,
		bodyText: imp.bodyText
	};
	if (imp.category) {
		const ref = categoryRef(imp.category);
		if (ref) card.categories = [ref];
	}
	return applyTaxonomy(card);
}
function importToPost(imp) {
	return {
		...importToCard(imp),
		body: imp.body,
		sourceName: imp.sourceName,
		sourceUrl: imp.sourceUrl
	};
}
var byDateDesc = (a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
/** Merge Sanity cards with the data layer: suppress the kill list, apply
*  taxonomy, fold in the imports, newest first. */
function mergeBlogCards(sanityCards) {
	const seen = /* @__PURE__ */ new Set();
	const merged = [];
	for (const raw of sanityCards) {
		if (SUPPRESSED_SLUGS.has(raw.slug) || seen.has(raw.slug)) continue;
		seen.add(raw.slug);
		merged.push(applyTaxonomy(raw));
	}
	for (const imp of IMPORTED_POSTS) {
		if (seen.has(imp.slug)) continue;
		seen.add(imp.slug);
		merged.push(importToCard(imp));
	}
	return merged.sort(byDateDesc);
}
/** Same merge for plain cards (no body stats). */
function mergePostCards(sanityCards) {
	return mergeBlogCards(sanityCards);
}
function allCategories() {
	return BLOG_CATEGORIES.map((c) => ({
		name: c.name,
		slug: c.slug
	}));
}
function categoryDef(slug) {
	return categoryBySlug.get(slug) ?? null;
}
/** The series a post belongs to (first match wins), or null. */
function seriesForSlug(slug) {
	return SERIES.find((s) => s.posts.includes(slug)) ?? null;
}
/** Prev/next inside the post's series, resolving titles from a card list. */
function seriesNavFor(slug, cards) {
	const series = seriesForSlug(slug);
	if (!series) return null;
	const live = series.posts.filter((s) => !SUPPRESSED_SLUGS.has(s) && (importBySlug.has(s) || cards.some((c) => c.slug === s)));
	const i = live.indexOf(slug);
	if (i === -1) return null;
	const titleOf = (s) => cards.find((c) => c.slug === s)?.title ?? importBySlug.get(s)?.title ?? s;
	return {
		series,
		index: i,
		total: live.length,
		prev: i > 0 ? {
			slug: live[i - 1],
			title: titleOf(live[i - 1])
		} : null,
		next: i < live.length - 1 ? {
			slug: live[i + 1],
			title: titleOf(live[i + 1])
		} : null
	};
}
/** Collection summaries for the index: name, description, size, entry post. */
function collectionSummaries(cards) {
	return SERIES.map((s) => {
		const live = s.posts.filter((slug) => !SUPPRESSED_SLUGS.has(slug) && (importBySlug.has(slug) || cards.some((c) => c.slug === slug)));
		return {
			slug: s.slug,
			name: s.name,
			description: s.description,
			count: live.length,
			firstSlug: live[0] ?? null
		};
	}).filter((c) => c.count > 1 && c.firstSlug);
}
async function safeFetch(query, params = {}) {
	if (!sanityConfigured) return /\[0\]\s*\{/.test(query) ? null : [];
	return sanityClient.fetch(query, params);
}
/**
* Published writing only. Drafts never leave the published perspective,
* and a future publishedAt stays off the archive and the article route.
*/
var PUBLISHED_POST_FILTER = "_type == \"post\" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()";
var cardFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featured,
  mainImage { asset-> { url }, alt },
  tags,
  author-> { name },
  categories[]-> { _id, name, "slug": slug.current }
`;
var postFields = `
  ${cardFields},
  body,
  seoTitle,
  seoDescription,
  socialImage { asset-> { url } },
  "audioUrl": audio.asset->url,
  relatedPosts[]-> { ${cardFields} }
`;
async function fetchLatestCardsRaw(limit) {
	return safeFetch(`*[${PUBLISHED_POST_FILTER}] | order(publishedAt desc) ${typeof limit === "number" ? "[0...$limit]" : ""} { ${cardFields} }`, typeof limit === "number" ? { limit } : {});
}
async function getLatestPosts(limit) {
	const merged = mergePostCards(await fetchLatestCardsRaw());
	return typeof limit === "number" ? merged.slice(0, limit) : merged;
}
async function getPostBySlug(slug) {
	if (SUPPRESSED_SLUGS.has(slug)) return null;
	const imp = getImportedPost(slug);
	if (imp) return importToPost(imp);
	const post = await safeFetch(`*[${PUBLISHED_POST_FILTER} && slug.current == $slug] [0] { ${postFields} }`, { slug });
	if (!post) return null;
	const enriched = applyTaxonomy(post);
	if (enriched.relatedPosts) enriched.relatedPosts = enriched.relatedPosts.filter((r) => !SUPPRESSED_SLUGS.has(r.slug)).map((r) => applyTaxonomy(r));
	return enriched;
}
async function getCategoryBySlug(slug) {
	const def = categoryDef(slug);
	if (def) {
		const cards = await getBlogCards();
		return {
			name: def.name,
			description: def.description,
			posts: cards.filter((c) => (c.categories ?? []).some((cat) => cat.slug === slug))
		};
	}
	return safeFetch(`*[_type == "category" && slug.current == $slug] [0] {
      name,
      description,
      "posts": *[${PUBLISHED_POST_FILTER} && references(^._id)] | order(publishedAt desc) { ${cardFields} }
    }`, { slug });
}
async function getAllCategories() {
	const fromSanity = await safeFetch(`*[_type == "category"] | order(name asc) { name, "slug": slug.current }`);
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const c of [...allCategories(), ...fromSanity]) {
		if (!c.slug || seen.has(c.slug)) continue;
		seen.add(c.slug);
		out.push(c);
	}
	return out;
}
/**
* Cards for the blog index and category pages (SPIIX-1201): the card fields
* plus a word count and the body's plain text, both computed by Sanity so
* reading time and fallback excerpts never need the raw Portable Text on
* listing pages. Callers derive display fields and drop bodyText.
* Omit limit to load every published post. The archive pages through that
* full set, so a cap here would hide writing from readers.
*/
async function getBlogCards(limit) {
	const merged = mergeBlogCards(await safeFetch(`*[${PUBLISHED_POST_FILTER}] | order(publishedAt desc) ${typeof limit === "number" ? "[0...$limit]" : ""} {
      ${cardFields},
      "wordCount": length(string::split(pt::text(body), " ")),
      "bodyText": pt::text(body)
    }`, typeof limit === "number" ? { limit } : {}));
	return typeof limit === "number" ? merged.slice(0, limit) : merged;
}
function blockText(block) {
	const b = block;
	if (!b || b._type !== "block" || !Array.isArray(b.children)) return "";
	return b.children.map((c) => typeof c?.text === "string" ? c.text : "").join("");
}
function plainTextFromBody(body) {
	if (!Array.isArray(body)) return "";
	return body.map((b) => blockText(b)).filter(Boolean).join("\n\n");
}
function wordCountFromText(text) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	return text.trim() ? words.length : 0;
}
/** Reading time at 200 wpm, never below one minute. */
function readingMinutes(wordCount) {
	if (!wordCount) return 0;
	return Math.max(1, Math.round(wordCount / 200));
}
/**
* Drop stored markdown markers from a listing excerpt: heading hashes and
* a single-line *italic* wrapper. The article page promotes those markers
* into real type; the card should show the sentence.
*/
function tidyExcerpt(text) {
	return text.replace(/(^|\s)#{1,3}\s+/g, "$1").replace(/(^|\s)\*([^*\n]+)\*(?=\s|$)/g, "$1$2").replace(/\s+/g, " ").trim();
}
/** One-line excerpt derived from body text for posts without an excerpt. */
function fallbackExcerpt(text, maxChars = 190) {
	const paragraphs = text.split(/\n\s*\n/).map((part) => tidyExcerpt(part)).filter(Boolean);
	const opening = paragraphs[0] ?? "";
	const clean = opening.length >= 80 ? opening : paragraphs.join(" ") || tidyExcerpt(text);
	if (clean.length <= maxChars) return clean;
	const cut = clean.slice(0, maxChars);
	const lastSpace = cut.lastIndexOf(" ");
	return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}
/**
* Some posts store the whole article as one Portable Text block whose
* single span holds blank-line-separated text. Split those blocks back
* into paragraphs so the article renders as written. Text is preserved
* verbatim; synthesized blocks are flagged `_split` so the renderer can
* keep their single line breaks (lists, verse) via CSS. Blocks with
* real structure (headings, lists, media) pass through untouched.
*/
function normalizeBody(body) {
	if (!Array.isArray(body)) return [];
	const out = [];
	for (const raw of body) {
		const b = raw;
		if (!(b && b._type === "block" && !b.listItem && (b.style === void 0 || b.style === "normal") && Array.isArray(b.children) && b.children.some((c) => typeof c?.text === "string" && /\n\s*\n/.test(c.text)))) {
			out.push(raw);
			continue;
		}
		const segments = [];
		let current = [];
		for (const child of b.children ?? []) (typeof child.text === "string" ? child.text : "").split(/(\n\s*\n)/).forEach((part, i) => {
			if (/^\n\s*\n$/.test(part)) {
				segments.push(current);
				current = [];
			} else if (part !== "") current.push({
				_type: "span",
				_key: `${child._key ?? "span"}-${i}`,
				text: part,
				marks: child.marks ?? []
			});
		});
		segments.push(current);
		let n = 0;
		for (const seg of segments) {
			const spans = seg.map((s) => ({ ...s })).filter((s) => (s.text ?? "").trim() !== "" || segments.length === 1);
			if (spans.length === 0) continue;
			const first = spans[0];
			const last = spans[spans.length - 1];
			if (first) first.text = (first.text ?? "").replace(/^\s*\n/, "");
			if (last) last.text = (last.text ?? "").replace(/\n\s*$/, "");
			if (spans.every((s) => (s.text ?? "").trim() === "")) continue;
			out.push({
				...b,
				_key: `${b._key ?? "block"}-p${n++}`,
				children: spans,
				_split: true
			});
		}
	}
	return promotePlainMarkup(out);
}
/**
* A few essays were stored as plain paragraphs that still carry markdown
* markers: a line that is only "## Heading", or a single-line *italic* dek.
* Promote those to real headings and emphasis so the article page can
* typeset them. Markers are display syntax, not part of the sentence.
* Paragraphs with existing annotations are left alone.
*/
function promotePlainMarkup(blocks) {
	return blocks.map((raw) => {
		const b = raw;
		if (!b || b._type !== "block" || b.listItem) return raw;
		if (b.style && b.style !== "normal") return raw;
		const spans = b.children ?? [];
		if (spans.some((span) => (span.marks ?? []).length > 0)) return raw;
		const text = blockText(b).replace(/\s+$/g, "").replace(/^\s+/g, "");
		if (!text || text.includes("\n")) return raw;
		const heading = /^(#{1,3})\s+(\S.*)$/.exec(text);
		if (heading) {
			const level = heading[1]?.length ?? 2;
			return {
				...b,
				style: level >= 3 ? "h3" : "h2",
				children: [{
					_type: "span",
					_key: `${b._key ?? "h"}-text`,
					text: heading[2]?.trim() ?? "",
					marks: []
				}]
			};
		}
		const italic = /^\*([^*].*[^*])\*$/.exec(text) ?? /^\*([^*])\*$/.exec(text);
		if (italic) return {
			...b,
			children: [{
				_type: "span",
				_key: spans[0]?._key ?? `${b._key ?? "em"}-text`,
				text: italic[1]?.trim() ?? "",
				marks: ["em"]
			}]
		};
		return raw;
	});
}
function slugifyHeading(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}
/** Headings (h2/h3) of a normalized body, with stable unique anchor ids. */
function extractHeadings(body) {
	const seen = /* @__PURE__ */ new Map();
	const entries = [];
	for (const raw of body) {
		const b = raw;
		if (!b || b._type !== "block" || b.style !== "h2" && b.style !== "h3") continue;
		const text = blockText(b).trim();
		if (!text) continue;
		const base = slugifyHeading(text);
		const count = (seen.get(base) ?? 0) + 1;
		seen.set(base, count);
		entries.push({
			blockKey: b._key ?? base,
			id: count === 1 ? base : `${base}-${count}`,
			level: b.style === "h2" ? 2 : 3,
			text
		});
	}
	return entries;
}
function categoryKeys(post) {
	return (post.categories ?? []).map((c) => c._id ?? c.slug).filter(Boolean);
}
function tagKeys(post) {
	return (post.tags ?? []).map((t) => t.toLowerCase());
}
/**
* Related posts that genuinely relate: editor picks first (handled by
* the caller), then shared category, then shared tags, then recency.
*/
function scoreRelated(post, candidate) {
	const cats = categoryKeys(post);
	const candCats = categoryKeys(candidate);
	const sharedCats = cats.filter((c) => candCats.includes(c)).length;
	const tags = tagKeys(post);
	const candTags = tagKeys(candidate);
	const sharedTags = tags.filter((t) => candTags.includes(t)).length;
	return sharedCats * 10 + sharedTags * 3;
}
function pickRelated(post, all, count = 3) {
	const pool = all.filter((p) => p._id !== post._id);
	const scored = pool.map((p) => ({
		p,
		score: scoreRelated(post, p)
	})).filter((x) => x.score > 0).sort((a, b) => {
		if (b.score !== a.score) return b.score - a.score;
		return (b.p.publishedAt ?? "").localeCompare(a.p.publishedAt ?? "");
	}).map((x) => x.p);
	const picked = [];
	for (const p of [...scored, ...pool]) {
		if (picked.length >= count) break;
		if (!picked.some((x) => x._id === p._id)) picked.push(p);
	}
	return picked;
}
/** Chronological neighbors from a newest-first card list. */
function chronologicalNeighbors(allDesc, slug) {
	const i = allDesc.findIndex((p) => p.slug === slug);
	if (i === -1) return {
		newer: null,
		older: null
	};
	return {
		newer: i > 0 ? allDesc[i - 1] ?? null : null,
		older: i < allDesc.length - 1 ? allDesc[i + 1] ?? null : null
	};
}
var writing_feeds_default = {
	fetchedAt: "2026-12-19T12:55:10.540Z",
	items: [
		{
			"id": "substack-stop-writing-instructions-start-writing",
			"title": "Stop Writing Instructions. Start Writing Violations.",
			"link": "https://stevepeeleii.substack.com/p/stop-writing-instructions-start-writing",
			"pubDate": "Fri, 30 Oct 2026 11:12:43 GMT",
			"excerpt": "Your agent doesn’t have a knowledge problem. It has a consequences problem. Every agentic tool on the market right now hands you the same thing: a bigger instructions box. A longer system prompt. A CLAUDE.md, an AGENTS.md, a rules file, a c…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-the-voice-that-wasnt-mine",
			"title": "The voice that wasn't mine",
			"link": "https://stevepeeleii.substack.com/p/the-voice-that-wasnt-mine",
			"pubDate": "Fri, 16 Oct 2026 20:24:12 GMT",
			"excerpt": "Hey — Quick field report from today's sprint. My AI pipeline caught a prompt injection that impersonated my own operator, ordering policy changes in her voice. The checks killed it cold. Here's the full anatomy, written up while it's fresh.…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-i-gave-my-ai-an-org-chart-its-the",
			"title": "I gave my AI an org chart. It's the best system I've ever built.",
			"link": "https://stevepeeleii.substack.com/p/i-gave-my-ai-an-org-chart-its-the",
			"pubDate": "Thu, 15 Oct 2026 04:55:42 GMT",
			"excerpt": "This week I did something that sounds absurd until you see it work: I wrote an org chart for my artificial intelligence. Not a metaphor. A real one. Five layers, three execution arms, eight standing work lanes, a triage runbook, hard rules,…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "medium-i-run-a-5-layer-ai-org-and-the-org-chart-is-the-product-efa539cc8b00",
			"title": "I Run a 5-Layer AI Org and the Org Chart Is the Product",
			"link": "https://stevepeeleii.medium.com/i-run-a-5-layer-ai-org-and-the-org-chart-is-the-product-efa539cc8b00",
			"pubDate": "Thu, 15 Oct 2026 04:01:10 GMT",
			"excerpt": "",
			"image": "https://cdn-images-1.medium.com/max/2564/1*vxFaSeVF_xEZk-O4dNTWlA.png",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "substack-the-first-10-minutes-of-soundcheck",
			"title": "The first 10 minutes of soundcheck are the worst part of my gig",
			"link": "https://stevepeeleii.substack.com/p/the-first-10-minutes-of-soundcheck",
			"pubDate": "Mon, 12 Oct 2026 12:11:46 GMT",
			"excerpt": "The band is on stage. Twenty-four channels. Every fader is at zero and they're all looking at you. That first 10 minutes of soundcheck is the worst part of monitor engineering. Not the mixing — the mixing is fun. It's the starting-from-noth…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-profolio-v1-real-accounts-real-backend",
			"title": "Profolio v1: real accounts, real backend",
			"link": "https://stevepeeleii.substack.com/p/profolio-v1-real-accounts-real-backend",
			"pubDate": "Sat, 10 Oct 2026 12:35:46 GMT",
			"excerpt": "I have a folder on my computer called \"career stuff.\" Resumes from 2019, 2021, 2023. A \"master resume\" that's nine pages long. Cover letter templates with [COMPANY NAME] still in them. Every time I needed to send something to someone, I'd o…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-i-spent-a-week-automating-the-most",
			"title": "I spent a week automating the most boring part of my gig",
			"link": "https://stevepeeleii.substack.com/p/i-spent-a-week-automating-the-most",
			"pubDate": "Sat, 10 Oct 2026 12:10:38 GMT",
			"excerpt": "There's a specific kind of tired that hits at 1am when the input list finally arrives and you open PowerPoint. You know the routine. Rectangles for the drums. Smaller rectangles for the wedges. Labels in 10pt font. Export a PDF that looks l…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-you-do-not-need-a-new-life-you-need",
			"title": "You Do Not Need a New Life. You Need a Better Next Move.",
			"link": "https://stevepeeleii.substack.com/p/you-do-not-need-a-new-life-you-need",
			"pubDate": "Wed, 16 Sep 2026 09:12:56 GMT",
			"excerpt": "There is a kind of stress that makes you believe your entire life is broken. You look at the unfinished work. The unanswered texts. The money situation. The goals you have been meaning to pursue. The version of yourself you thought you woul…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "medium-understanding-my-neurodivergent-operating-system-fc8162d32a9e",
			"title": "Understanding My Neurodivergent Operating System",
			"link": "https://medium.com/the-top-of-my-mind/understanding-my-neurodivergent-operating-system-fc8162d32a9e",
			"pubDate": "Sun, 02 Aug 2026 05:56:56 GMT",
			"excerpt": "There are a handful of nights in my life that make a lot more sense now. Not because the events themselves changed, but because I finally understand the operating system underneath them. For most of my life, I thought I was just: overly int…",
			"image": "",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-no-questions-just-observation-and-resolve-a41dd8dd3b78",
			"title": "No questions. Just observation. and Resolve…. some words.",
			"link": "https://stevepeeleii.medium.com/no-questions-just-observation-and-resolve-a41dd8dd3b78",
			"pubDate": "Sat, 22 Nov 2025 02:49:28 GMT",
			"excerpt": "Lately, I’ve been paying closer attention to the quiet honesty in people’s words, actions, and convictions. Not the polished stories we all tell, but the lived truth that spills out in how someone treats you, responds to you, or refuses to.…",
			"image": "https://cdn-images-1.medium.com/max/1024/0*JiPVdSzhLW7hcm9D",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-i-got-stuck-and-god-is-still-unsticking-me-07be27965c8f",
			"title": "I Got Stuck. And God Is Still Unsticking Me.",
			"link": "https://medium.com/daily-writing-random-thoughts/i-got-stuck-and-god-is-still-unsticking-me-07be27965c8f",
			"pubDate": "Sun, 17 Aug 2025 09:54:58 GMT",
			"excerpt": "There are some truths I’ve circled for years like a wounded animal — afraid to speak them, afraid of what they’d mean if I did. But healing begins where honesty starts, and for me, that begins here: I struggle to swallow what I now believe…",
			"image": "https://cdn-images-1.medium.com/max/1024/1*Vp5aGNoUEh1-xCwPC8cc4g@2x.jpeg",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-something-like-understanding-962343873949",
			"title": "Something like understanding",
			"link": "https://medium.com/the-top-of-my-mind/something-like-understanding-962343873949",
			"pubDate": "Sat, 14 Jun 2025 08:12:46 GMT",
			"excerpt": "Unraveling doesn’t always look like breaking.",
			"image": "https://cdn-images-1.medium.com/max/1024/1*gkcwwk27-u3alLcKwMpvUQ@2x.jpeg",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-i-cant-solve-this-but-i-can-see-you-9f6a511af8cf",
			"title": "I can’t solve this, but i can see you",
			"link": "https://medium.com/the-top-of-my-mind/i-cant-solve-this-but-i-can-see-you-9f6a511af8cf",
			"pubDate": "Fri, 29 Nov 2024 09:00:03 GMT",
			"excerpt": "I can’t solve it, but I see you “Hearing the Flood: Learning to Listen to What Others Carry” — — — — - I’ve spent a lot of time writing about what it’s like to live in my own mental flood — the constant overthinking, the weight of masking,…",
			"image": "",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-these-currents-move-but-also-drown-5a4d004e3cbc",
			"title": "These currents move but also drown",
			"link": "https://medium.com/the-top-of-my-mind/these-currents-move-but-also-drown-5a4d004e3cbc",
			"pubDate": "Fri, 29 Nov 2024 08:49:04 GMT",
			"excerpt": "Riding the Current: Finding Balance in the Overwhelm This is in no way a ploy for pity or a lack of acknowledgement of my own contributions to internal and conflicting mental debates. Thanks for listening. — — — — — — — — I’ve been sitting…",
			"image": "",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-life-is-a-flood-most-are-trying-not-to-drown-in-2940ce45cb90",
			"title": "Life is a flood most are trying not to drown in.",
			"link": "https://medium.com/the-top-of-my-mind/life-is-a-flood-most-are-trying-not-to-drown-in-2940ce45cb90",
			"pubDate": "Sat, 09 Nov 2024 13:17:00 GMT",
			"excerpt": "Life Feels Like a Flood: Staying Afloat When the World Overwhelms Some days — or weeks, or entire stretches of life — feel like a fucking flood. Every moment is a battle to keep my head above water, to stay upright against a current of thou…",
			"image": "",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-living-in-a-loop-a-chaotic-spiral-into-obsessing-over-everything-while-no",
			"title": "Living in a loop: A chaotic spiral into obsessing over everything, while not understanding anything.",
			"link": "https://medium.com/an-idea/living-in-a-loop-a-chaotic-spiral-into-obsessing-over-everything-while-not-understanding-anything-6ab2137ac98e",
			"pubDate": "Sat, 02 Nov 2024 16:49:57 GMT",
			"excerpt": "Living in a loop: Understanding everything and nothing at all. Living with a mind that seems to operate on a different wavelength is a constant, grinding battle. Every day, I’m faced with the reality of trying to navigate a world that doesn…",
			"image": "",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "medium-sorry-for-being-sorry-22b3ae954403",
			"title": "Sorry for stumbling or fumbling or grumbling or tumbling the wrong way or not at all or not enough.",
			"link": "https://medium.com/the-top-of-my-mind/sorry-for-being-sorry-22b3ae954403",
			"pubDate": "Sat, 25 Nov 2023 02:53:06 GMT",
			"excerpt": "I’m sorry for giving it all yet not enough or not the right way or whatever else was wrong about giving a fuck. Calming photo to not trigger any cocked guns or explosives nearby. I apologize that my pleas and efforts weren’t enough for you…",
			"image": "https://cdn-images-1.medium.com/max/1024/1*5F35dZf_2NTg-igtbWxsRQ@2x.jpeg",
			"source": "Medium",
			"alsoOn": []
		},
		{
			"id": "substack-mental-health-in-startups-a-comprehensive",
			"title": "Mental Health in Startups: A Comprehensive Guide to Navigating the Challenges and Thriving in the Startup Environment",
			"link": "https://stevepeeleii.substack.com/p/mental-health-in-startups-a-comprehensive",
			"pubDate": "Thu, 11 May 2023 08:48:14 GMT",
			"excerpt": "",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-mentally-suffering-no-help-78bb4bab6882",
			"title": "Mentally Suffering: No Help",
			"link": "https://stevepeeleii.substack.com/p/mentally-suffering-no-help-78bb4bab6882",
			"pubDate": "Tue, 07 Mar 2023 07:01:35 GMT",
			"excerpt": "",
			"image": "https://substackcdn.com/image/fetch/$s_!8CHW!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff7045798-8f76-459b-b4ab-f564bb0aaa81_2600x1733.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-goodbye-nothing-left-f20fdd29252c",
			"title": "Goodbye, Nothing Left.",
			"link": "https://stevepeeleii.substack.com/p/goodbye-nothing-left-f20fdd29252c",
			"pubDate": "Fri, 20 Jan 2023 14:42:25 GMT",
			"excerpt": "Being in a difficult mental state can be difficult to overcome, but it is not impossible. No one should feel like they have no way out and…",
			"image": "https://substackcdn.com/image/fetch/$s_!N-tV!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2663e568-7800-4adf-9287-31e823158fe9_2600x1734.png",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-im-worthy-of-peace-404f13be1d96",
			"title": "I’m Worthy of Peace",
			"link": "https://stevepeeleii.substack.com/p/im-worthy-of-peace-404f13be1d96",
			"pubDate": "Thu, 19 Jan 2023 14:42:25 GMT",
			"excerpt": "Everyone deserves peace in their lives and it doesn’t have to be something that’s out of reach. It may take some time and effort to find…",
			"image": "",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-1-starting-to-love-myself-while-also-learning-to-not-doubt-my-vision-an",
			"title": "#1 — Starting to love myself while also learning to not doubt my vision and reality.",
			"link": "https://stevepeeleii.substack.com/p/1-starting-to-love-myself-while-also-learning-to-not-doubt-my-vision-and-reality-966792824247",
			"pubDate": "2023-01-12T13:47:00.000Z",
			"excerpt": "As a person stuck in the pattern of insecurity, I’ve always had to battle with self-doubt.",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/06ec8527-eeda-4086-a461-c10bfaf5fe64_2600x1950.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-tmi-my-priorities-for-growth-this-year-6911d7673613",
			"title": "TMI: My Priorities For Growth This Year",
			"link": "https://stevepeeleii.substack.com/p/tmi-my-priorities-for-growth-this-year-6911d7673613",
			"pubDate": "2019-01-08T12:33:30.000Z",
			"excerpt": "",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/9a575e84-2798-4026-937f-f584f1759cf0_1880x1253.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-finding-peace-an-honest-manifesto-on-my-mental-health-addiction-challen",
			"title": "Finding My Peace: an honest inventory of my mental health challenges. (An external exercise)",
			"link": "https://stevepeeleii.substack.com/p/finding-peace-an-honest-manifesto-on-my-mental-health-addiction-challenges-cf8288f660d9",
			"pubDate": "2018-11-11T11:16:26.000Z",
			"excerpt": "NOTE: I will likely alienate or piss someone off for this.",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/198a80d6-f407-4a23-a61a-ec340083b27a_940x629.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-99-of-the-time-growth-doesnt-require-more-staff-growth-notes-episode-2-",
			"title": "99% of the time growth doesn’t require more staff. (Growth Notes: Episode 2)",
			"link": "https://stevepeeleii.substack.com/p/99-of-the-time-growth-doesnt-require-more-staff-growth-notes-episode-2-76e7da06929",
			"pubDate": "2018-07-24T05:47:41.000Z",
			"excerpt": "99% of the time growth doesn’t require more staff.",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/551fe2d0-c56f-47ac-ba40-532665601969_1024x768.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-late-night-with-dave-and-steve-why-being-open-minded-matters-when-it-co",
			"title": "Late Night with Dave and Steve: Why Being Open-Minded Matters When it Comes to Growth",
			"link": "https://stevepeeleii.substack.com/p/late-night-with-dave-and-steve-why-being-open-minded-matters-when-it-comes-to-growth-db88b58d5b66",
			"pubDate": "2018-07-19T21:26:05.000Z",
			"excerpt": "Dave Paprocki and Steve Peele II let us in on on one of their late-night phone calls.",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/c7860290-096d-439a-b918-67130a10cf64_750x501.jpeg",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-three-content-marketing-hacks-for-any-kind-of-marketer-6e89d4a9eab",
			"title": "Three Content Marketing Hacks for Any Kind of Marketer",
			"link": "https://stevepeeleii.substack.com/p/three-content-marketing-hacks-for-any-kind-of-marketer-6e89d4a9eab",
			"pubDate": "2018-07-14T00:38:24.000Z",
			"excerpt": "",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/1abe5136-ddae-483f-8820-9a8489bc356a_940x470.png",
			"source": "Substack",
			"alsoOn": []
		},
		{
			"id": "substack-three-real-life-lessons-on-growth-6d2663dcb4a7",
			"title": "Three Real-Life Lessons on Growth",
			"link": "https://stevepeeleii.substack.com/p/three-real-life-lessons-on-growth-6d2663dcb4a7",
			"pubDate": "2018-06-08T22:59:50.000Z",
			"excerpt": "Growing up, I felt pressure or an unspoken “understanding” around how my path should look in life: do well in high school, pick a degree, graduate, get a job, start a family, etc.",
			"image": "https://substack-post-media.s3.amazonaws.com/public/images/0dc3ce30-177e-4b97-8968-b2e4b765c0c1_750x497.jpeg",
			"source": "Substack",
			"alsoOn": []
		}
	]
};
var SUBSTACK_HOME = "https://stevepeeleii.substack.com";
var SUBSTACK_NAME = "The Steady Operator";
var MEDIUM_HOME = "https://stevepeeleii.medium.com";
var MEDIUM_NAME = "Top of My Mind";
writing_feeds_default.fetchedAt;
var EXTERNAL_ITEMS = (writing_feeds_default.items ?? []).filter((i) => i && i.title && i.link);
function normalizeTitle(t) {
	return t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
/**
* Conservative title match (carried over from PLX-332): exact
* normalized match, or a long containment in either direction, which
* guards against subtitle drift between platforms.
*/
function titlesMatch(a, b) {
	const n = normalizeTitle(a);
	const m = normalizeTitle(b);
	if (!n || !m || n.length < 12) return false;
	return n === m || n.length > 24 && m.includes(n) || m.length > 24 && n.includes(m);
}
/**
* Every external home for a blog post: feed items whose title matches,
* expanded through feed-level cross-links so a piece carried by both
* platforms reports both, once each.
*/
function crossPostsFor(postTitle) {
	const found = /* @__PURE__ */ new Map();
	for (const item of EXTERNAL_ITEMS) {
		if (!titlesMatch(postTitle, item.title)) continue;
		if (!found.has(item.source)) found.set(item.source, item.link);
		for (const [source, link] of Object.entries(item.crossLinks ?? {})) if (link && !found.has(source)) found.set(source, link);
	}
	return [...found.entries()].map(([source, link]) => ({
		source,
		link
	}));
}
/**
* Feed items with no home on the blog yet: the pieces that exist only
* on Substack or Medium, listed as link-out cards (cover, title,
* preview) that read at the original. Anything whose title matches a
* blog post is a cross-post (badged on the post), never a duplicate
* card here. The full set is listed by default: the snapshot is the
* complete catalog of both platforms, not a recent-posts teaser.
*/
function externalOnlyItems(postTitles, limit = Number.POSITIVE_INFINITY) {
	return EXTERNAL_ITEMS.filter((item) => !postTitles.some((t) => titlesMatch(t, item.title))).slice(0, limit);
}
function formatExternalDate(pubDate) {
	if (!pubDate) return "";
	const d = new Date(pubDate);
	if (Number.isNaN(d.getTime())) return "";
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
//#endregion
export { sanityImageUrl as C, wordCountFromText as E, sanityConfig as S, tidyExcerpt as T, getPostBySlug as _, chronologicalNeighbors as a, plainTextFromBody as b, externalOnlyItems as c, formatExternalDate as d, formatSanityDate as f, getLatestPosts as g, getCategoryBySlug as h, SUBSTACK_NAME as i, extractHeadings as l, getBlogCards as m, MEDIUM_NAME as n, collectionSummaries as o, getAllCategories as p, SUBSTACK_HOME as r, crossPostsFor as s, MEDIUM_HOME as t, fallbackExcerpt as u, normalizeBody as v, seriesNavFor as w, readingMinutes as x, pickRelated as y };
