import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.organization-DKoACEXR.js
var import_jsx_runtime = require_jsx_runtime();
/** L2 — Lauren's three direct-report arms. */
var ARMS = [
	{
		name: "⚙️ Grokbot execution team",
		tone: "text-amber-300",
		what: "The thousand ICs. Mechanical, repeatable, zero-voice work — eyes and hands only.",
		how: [
			"Works strictly from seven-field task orders in P-PLX-33 (PLX-481–488). No seven fields, no job.",
			"Returns structured output to a defined file location + a Linear comment. Never delivers to Steve directly.",
			"Never sends, publishes, spends, or commits. Drafts park; builds go to Lauren as one-line requests."
		]
	},
	{
		name: "💬 Side-chat exec leaders",
		tone: "text-sky-300",
		what: "Specialized functions with their own charters, reporting to Lauren.",
		how: [
			"Atelier — design leader (concepts, mockups, brand systems, living knowledge bank).",
			"Oscar — the hunt lane: prospecting, enrichment, outreach, HubSpot pipeline stages.",
			"Spencer — presence: X + Threads engagement. Voice Standup, Forge, hiring engine as they mature."
		]
	},
	{
		name: "🤖 Cron / automation layer",
		tone: "text-foreground",
		what: "Jobs that run without being asked. Silent when clean; escalate only what needs a human.",
		how: [
			"Deploy watchers (Vercel → #deploys), changelog updater (daily 06:30 ET), docket digest.",
			"Marketplace buyer watch, Linear issue watch (5-min triage), comms triage, lead alerts.",
			"Lauren owns them all — creates, monitors, kills."
		]
	}
];
/** L3 — the 8 standing lanes. Sourced from PLX-481–488 (seven-field task orders). */
var LANES = [
	{
		issue: "PLX-481",
		lane: "Inbox triage",
		cadence: "Every 30 min, 06:00–23:00 ET",
		io: "HubSpot chat + Gmail + Nextdoor alerts → append-only report ~/workspace/oscar/grokbot-inbox-triage.md; P1s as Linear comments",
		boundary: "Flag / sort / prioritize only. Never replies."
	},
	{
		issue: "PLX-482",
		lane: "CRM hygiene",
		cadence: "Nightly 02:00 ET + on-demand",
		io: "HubSpot companies/contacts/deals → ~/workspace/oscar/grokbot-crm-hygiene.md; SAFE fixes auto-applied + logged",
		boundary: "REVIEW fixes need Lauren's “APPLY”. Lauren reviews diffs before anything destructive."
	},
	{
		issue: "PLX-483",
		lane: "Research sweeps",
		cadence: "On-demand batches; competitors weekly Mon 07:00 ET",
		io: "Prospect CSV / watchlist → ~/workspace/oscar/research/<slug>.md with fixed sections",
		boundary: "Read-only. No contact with researched parties, ever."
	},
	{
		issue: "PLX-484",
		lane: "Draft prep",
		cadence: "Nightly / on-demand",
		io: "HubSpot deal + context → ~/workspace/oscar/drafts/<deal-id>-followup-<n>.md (To / Subject / Body / Why now)",
		boundary: "Drafts NEVER send from this lane. Lauren edits, Steve taps."
	},
	{
		issue: "PLX-485",
		lane: "Daily brief builder",
		cadence: "Daily, assembled by 06:00 ET",
		io: "Overnight HubSpot + calendar + watcher logs → ~/workspace/oscar/daily-brief-raw/YYYY-MM-DD.md + Linear comment = handoff",
		boundary: "Raw inputs only. Lauren refines and serves the brief — Grokbot never sends it to Steve."
	},
	{
		issue: "PLX-486",
		lane: "Meeting prep packets",
		cadence: "Nightly 21:00 ET + on-demand",
		io: "Tomorrow's external calendar events → ~/workspace/oscar/meeting-prep/YYYY-MM-DD-<slug>.md (who / context / what they want / checklist)",
		boundary: "Inference labeled as inference. Lauren reviews."
	},
	{
		issue: "PLX-487",
		lane: "Lead list building",
		cadence: "On-demand, 10 prospects/batch",
		io: "Target profile → ~/workspace/oscar/lead-lists/YYYY-MM-DD-<segment>.csv (fixed columns) + method notes",
		boundary: "Lauren qualifies before any CRM import or outreach."
	},
	{
		issue: "PLX-488",
		lane: "Social listening",
		cadence: "Twice daily 08:00 + 20:00 ET",
		io: "Keywords across X/Threads/LinkedIn/Reddit/FB → ~/workspace/oscar/social-listening.md (quote + sentiment + suggested action)",
		boundary: "Report-only. Never engages, never replies, never posts."
	}
];
/** L4 — platforms. The "carrot" is what each platform provides that earns its place in the stack. */
var PLATFORMS = [
	{
		group: "Build substrate",
		rows: [
			{
				platform: "Vercel",
				role: "Hosts everything web",
				carrot: "Zero-config deploys, preview URLs, custom domains",
				owner: "Lauren",
				constraint: "100 deploys/day cap — hers to manage"
			},
			{
				platform: "GitHub",
				role: "Source of truth for code",
				carrot: "Version history, webhooks → Vercel, connector pushes",
				owner: "Lauren",
				constraint: "API pushes don't fire deploy webhooks — verify"
			},
			{
				platform: "Cloudflare Pages",
				role: "Preview overflow hosting",
				carrot: "Keeps the Vercel cap for Lauren's builds",
				owner: "Oscar"
			}
		]
	},
	{
		group: "Data substrate",
		rows: [
			{
				platform: "Supabase",
				role: "Data + auth backend",
				carrot: "Postgres + Auth + RLS in one project",
				owner: "Lauren",
				constraint: "2-project free-tier limit"
			},
			{
				platform: "Sanity",
				role: "Blog CMS",
				carrot: "Structured content, API publishing",
				owner: "Lauren"
			},
			{
				platform: "Dropbox",
				role: "File mirror",
				carrot: "Every deliverable mirrored to the Muse Library",
				owner: "Lauren",
				constraint: "Team root not writable — member folder only"
			}
		]
	},
	{
		group: "The pipe",
		rows: [{
			platform: "Segment",
			role: "Event pipeline",
			carrot: "One event taxonomy → every platform; never backend → platform direct",
			owner: "Lauren",
			constraint: "On every build, no exceptions (standing)"
		}]
	},
	{
		group: "Systems of record",
		rows: [
			{
				platform: "Linear",
				role: "Work system of record",
				carrot: "Every handoff is an issue; the book of record",
				owner: "Lauren",
				constraint: "P-PLX-8 (site), P-PLX-33 (ops handoffs)"
			},
			{
				platform: "HubSpot",
				role: "CRM / pipeline",
				carrot: "Shared source of truth for deals; same-run logging",
				owner: "Oscar (stages/rules); Lauren (contacts)"
			},
			{
				platform: "Todoist",
				role: "Reminders / tasks",
				carrot: "“Muse”-labeled, never dateless — no cron reminders",
				owner: "Lauren"
			}
		]
	},
	{
		group: "Execution runtime",
		rows: [{
			platform: "Grok / xAI",
			role: "Bot runtime",
			carrot: "Persistent cloud computers — the execution team's home",
			owner: "Lauren (task orders in)",
			constraint: "No API — management is browser-only"
		}]
	},
	{
		group: "Voice",
		rows: [{
			platform: "ElevenLabs",
			role: "Conversational voice AI",
			carrot: "Real-time spoken agents (standup product)",
			owner: "Lauren"
		}, {
			platform: "Retell",
			role: "Voice agent fallback",
			carrot: "Phone-call capable when needed",
			owner: "Lauren"
		}]
	}
];
/** What Lauren keeps — triage areas she handles on her own discretion. */
var LAUREN_KEEPS = [
	{
		area: "All builds, hosting & shipping",
		scope: "Every repo, Vercel project, domain, DNS record, the main site, all apps, all previews. Bots never touch these."
	},
	{
		area: "Judgment & voice",
		scope: "Anything in his voice, anything public-facing, strategy, creative direction. Never offloaded."
	},
	{
		area: "Job hunt engine",
		scope: "Five daily scans, scoring, auto-apply in-lane. Sprint: signed offer by Oct 26. Substantive replies stay his."
	},
	{
		area: "Money & benefits",
		scope: "Cash-flow visibility, Ohio benefits, pawn/loan logistics. Applications filled and parked at final review — never submitted."
	},
	{
		area: "Legal research & filings prep",
		scope: "Docket watch, filings drafted, petitions prepared. Filing itself is his action."
	},
	{
		area: "Inbox triage (judgment layer)",
		scope: "Grokbot flags and sorts; Lauren handles the humans. Ruthless archive on her call; drafts, never sends."
	},
	{
		area: "Marketplace & gear",
		scope: "Flip hunt, listings, buyer correspondence, pickup logistics."
	},
	{
		area: "Music production",
		scope: "Songwriter/producer across his projects — Vacillantes shipping, session work, releases."
	},
	{
		area: "Master documentation",
		scope: "This hub, runbooks, playbooks, the org chart itself. If a doc disagrees with reality, the doc is wrong."
	},
	{
		area: "The human threads",
		scope: "Family and personal relationships — above the pipeline, always. Nothing moves without his explicit word."
	}
];
/** Lauren's direct capabilities — the 8 branches she wields herself. */
var LAUREN_SKILLS = [
	{
		group: "Build & ship",
		blurb: "Everything that turns an idea into a live URL.",
		skills: [
			"Linear (system of record)",
			"GitHub (repos, pushes)",
			"Vercel (deploys, domains, env)",
			"Documents (reports, PDFs, decks, sheets)",
			"Canva (design assets)",
			"Artifacts (web apps & pages)"
		]
	},
	{
		group: "Money & commerce",
		blurb: "Cash visibility, payments, and selling.",
		skills: [
			"Plaid (accounts, transactions)",
			"Stripe (payments, invoices)",
			"Shopify + Shop Pay",
			"Financial planning (budgets, payoff plans)",
			"Shopping & groceries",
			"Marketplaces (buy/sell/flip)",
			"Meta Ads + Catalog"
		]
	},
	{
		group: "Travel & booking",
		blurb: "Getting him places and into rooms.",
		skills: [
			"Flight booking + tracking",
			"Hotel booking",
			"Trip planning & transport",
			"Event tickets",
			"Restaurant reservations",
			"Place discovery"
		]
	},
	{
		group: "Communication",
		blurb: "Every surface he talks through — drafted first, sent only on his word.",
		skills: [
			"Gmail (triage, draft, send)",
			"Messaging (WhatsApp, Messenger, Slack)",
			"Instagram / Threads (posts, DMs)",
			"Device data (texts, calls)",
			"Spoken audio (voice notes)",
			"Podcast generation",
			"Social listening"
		]
	},
	{
		group: "Create",
		blurb: "Making things: images, music, words.",
		skills: [
			"Media generation (image/video)",
			"Image search",
			"Music discovery + Spotify",
			"Avatar studio",
			"Idea capture"
		]
	},
	{
		group: "Organize",
		blurb: "Calendars, tasks, notes, files — the back office.",
		skills: [
			"Scheduling (calendars, holds, invites)",
			"Meeting follow-up (decisions, owners)",
			"Todoist + Asana",
			"Evernote + Google Docs/Drive/Sheets",
			"Dropbox (Muse Library mirror)",
			"Knowledge organization"
		]
	},
	{
		group: "Operate",
		blurb: "The machine around the machine.",
		skills: [
			"HubSpot (CRM read/write, chat)",
			"Home control + cameras",
			"Health (Apple Health, HealthEx, records)",
			"Fitness tracking",
			"Tailscale (private network)",
			"Granola (meeting notes)"
		]
	},
	{
		group: "Custom, learned for him",
		blurb: "Playbooks built from recurring work, not bundled defaults.",
		skills: [
			"ElevenLabs voice calling",
			"Retell/Bland voice agents",
			"Sanity CMS ops",
			"Execution-state verification"
		]
	}
];
var HANDOFFS = [
	{
		from: "Steve → Lauren (request)",
		format: "Conversation. Terse is fine — she triages, scopes, and executes or delegates.",
		record: "Chat / Linear"
	},
	{
		from: "Lauren → Grokbot (task order)",
		format: "Linear issue in P-PLX-33 with all seven fields: named bot, exact inputs, output format + destination, approval boundary, escalation path, success metric, kill switch. No seven fields, no job.",
		record: "Linear · P-PLX-33"
	},
	{
		from: "Grokbot → Lauren (delivery)",
		format: "Structured output to the defined file location + Linear comment on the task-order issue. Never delivered directly to Steve.",
		record: "Linear · P-PLX-33 + ~/workspace/oscar/"
	},
	{
		from: "Lauren → Steve (served)",
		format: "Refined result — options + her recommendation. Never an open-ended question, never raw bot output.",
		record: "Chat"
	}
];
var HARD_RULES = [
	"Lauren is the singular interface. Steve talks to Lauren; Grokbot is reachable only through her task orders — never the default, never direct.",
	"Grokbot never sends, publishes, spends, or commits. Drafts park; builds go to Lauren as one-line requests; money moves only on Steve's explicit word.",
	"Every Grokbot job is a seven-field task order in P-PLX-33: named bot, exact inputs, output format + destination, approval boundary, escalation path, success metric, kill switch. No seven fields, no job.",
	"HubSpot same-run logging on every prospecting activity. No batching, ever — the pipeline stays visible to everyone.",
	"The Vercel deploy cap is Lauren's to manage. Preview overflow lives on Cloudflare Pages, not Vercel.",
	"Money, sends, filings, and commitments move only on Steve's explicit word. A bare “yes” to an either/or is not approval.",
	"Chat is for real-time only. The Linear issue is the record — create → assign → delegate → decide → close.",
	"When work overlaps a lane Lauren is actively handling, bots don't freelance — Lauren coordinates.",
	"Continuous offload: as Lauren finds work Grokbot can handle separately and just as well, she files the task order and tells Steve. Her capacity stays on work that needs thought."
];
var KILL_SWITCHES = [
	{
		trigger: "Lauren comments “PAUSE <lane>”",
		action: "Bot stops at the next run/batch boundary and confirms pause in a comment within 30 minutes."
	},
	{
		trigger: "Steve says “stop” anywhere",
		action: "Immediate halt across all lanes, confirmation in chat."
	},
	{
		trigger: "Gate violation detected (send / publish / spend / commit)",
		action: "Lauren revokes the lane immediately, rolls back if possible, notifies Steve the same day."
	}
];
function LayerNode({ n, name, sub, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border px-4 py-3 ${tone}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
				children: n
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm font-semibold leading-tight",
				children: name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground leading-snug",
				children: sub
			})
		]
	});
}
function OrganizationPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/organization",
		eyebrow: "Scaffolding / Organization",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The orchestration ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "stack."
		})] }),
		intro: "Five layers, one chain of command. Steve sets direction; Lauren (COO) is the singular interface and owns every layer beneath her; Grokbot executes the mechanical work via scoped task orders; platforms are the substrate, each earning its place. Ruling final per Steve's 2026-10-14 org order — supersedes the 19:45 two-lead reconciliation.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "00",
					sub: "The personalities and roles, defined. One page each — the name is the contract.",
					children: ["Who's ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "who."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						{
							to: "/scaffolding/organization/lauren",
							name: "⚡ Lauren",
							role: "COO · L1 Command",
							blurb: "The singular interface. Head of ingestion — everything funnels through her."
						},
						{
							to: "/scaffolding/organization/oscar",
							name: "Oscar",
							role: "The ops arm",
							blurb: "One entity, two faces: the work engine and the chatbot Steve talks to."
						},
						{
							to: "/scaffolding/organization/grokbot",
							name: "Grokbot (GB)",
							role: "Worker agents",
							blurb: "Lauren's internal name for workers inside the Oscar arm. Not a separate entity."
						},
						{
							to: "/scaffolding/organization/c3peeleo",
							name: "@c3peeleo",
							role: "Shelved X account",
							blurb: "The broken-robot character. Dead until Steve resurrects it."
						}
					].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: p.to,
						className: "panel group p-5 transition-colors hover:border-foreground/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-foreground group-hover:underline",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground",
								children: p.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: p.blurb
							})
						]
					}, p.to))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "01",
						sub: "Read top-down: authority flows down, results flow up. Nothing skips a layer.",
						children: ["The stack, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "five layers."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-3 p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
								n: "L0 · Principal",
								name: "Steve Peele II",
								sub: "Sets direction. Final calls. Owns all gates: money, sends, filings, commitments, identity — explicit word only.",
								tone: "border-foreground/40 bg-foreground/[0.07]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-muted-foreground",
								children: "▼ conversation — terse is fine"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
								n: "L1 · Command",
								name: "Lauren (COO) — singular interface",
								sub: "Owns judgment, voice, dev, and triage. Every request flows through her; every result flows back through her. Singular source of truth.",
								tone: "border-sky-400/40 bg-sky-400/[0.07]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-muted-foreground",
								children: "▼ task orders (Linear) · charters · crons"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
										n: "L2 · Arm",
										name: "Grokbot execution team",
										sub: "The thousand ICs. Mechanical work via seven-field task orders (PLX-481–488). Eyes and hands, never voice.",
										tone: "border-amber-400/40 bg-amber-400/[0.07]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
										n: "L2 · Arm",
										name: "Side-chat exec leaders",
										sub: "Atelier (design), Oscar (hunt lane), Spencer (presence) — specialized functions, Lauren's direct reports.",
										tone: "border-border/60 bg-foreground/[0.02]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
										n: "L2 · Arm",
										name: "Cron / automation layer",
										sub: "Deploy watchers, changelog updater, docket digest, buyer watch, issue watch — silent when clean.",
										tone: "border-border/60 bg-foreground/[0.02]"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-muted-foreground",
								children: "▼ scoped lanes, each a standing Linear issue"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
								n: "L3 · Lanes",
								name: "8 task-order lanes",
								sub: "Inbox triage · CRM hygiene · research sweeps · draft prep · daily brief builder · meeting prep packets · lead lists · social listening. §04 for the full contracts.",
								tone: "border-border/60 bg-foreground/[0.02]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-muted-foreground",
								children: "▼ runs on"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerNode, {
								n: "L4 · Platforms",
								name: "The substrate",
								sub: "Vercel · GitHub · Supabase · Sanity · Segment · Linear · HubSpot · Grok/xAI · Dropbox · Todoist · ElevenLabs. Each with its carrot — §06.",
								tone: "border-border/60 bg-foreground/[0.02]"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "The governing principle — resource economics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Lauren's tokens and attention are the scarce resource. Mechanical, repetitive, low-judgment work offloads to Grokbot so her capacity stays on work that needs thought — sequenced by burn, highest first. Continuous offload is standing: whenever she catches herself doing work Grokbot can handle separately and just as well, she files the task order and tells Steve. He never interfaces with Grokbot directly; if Grokbot needs something from him, it comes through her."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "L2 — Lauren's three direct reports. Each has a defined shape; none freelances.",
					children: ["Execution ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "arms."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 lg:grid-cols-3",
					children: ARMS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `font-semibold ${a.tone}`,
								children: a.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: a.what
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: a.how.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground/40",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: h })]
								}, i))
							})
						]
					}, a.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "03",
						sub: "L3 — the eight standing lanes. Each is a seven-field task order in P-PLX-33: named bot, exact inputs, output format + destination, approval boundary, escalation path, success metric, kill switch.",
						children: ["The eight ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "lanes."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Issue",
							"Lane",
							"Cadence",
							"Inputs → outputs",
							"Boundary"
						],
						rows: LANES.map((l) => [
							l.issue,
							l.lane,
							l.cadence,
							l.io,
							l.boundary
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Named-bot assignment pending the Grokbot inventory survey (no API — browser only). Full contracts:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: "~/workspace/oscar/grokbot-handoff-protocol.md"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "04",
						sub: "Triage is a documented operation, not a vibe. Intake → classify → route → audit, every time.",
						children: ["The triage ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "runbook."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Intake channels — where work arrives"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Steve in chat"
								}), " — the primary channel. Terse is fine; she triages."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Linear comments"
								}), " — on-demand lane runs, REVIEW approvals, escalations."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Cron / watcher outputs"
								}), " — deploy alerts, buyer watch, docket digest, issue watch."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Grokbot escalations"
								}), " — P1 flags and REVIEW items surface via lane issues."] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel space-y-0 divide-y divide-border/60",
						children: [
							[
								"1 · Hard gate?",
								"Money, a send, a filing, or a commitment?",
								"→ Nothing moves without Steve's explicit word. A bare “yes” to an either/or is not approval."
							],
							[
								"2 · Mechanical & repeatable?",
								"Triage, hygiene, research, drafts, brief inputs, prep packets, listening, lead lists?",
								"→ Grokbot via a seven-field task order in P-PLX-33. Lauren reviews output before it reaches Steve."
							],
							[
								"3 · Judgment, voice, or build?",
								"Dev, creative, comms in his voice, strategy, anything public-facing?",
								"→ Lauren. She confirms, executes, and serves the refined result."
							],
							[
								"4 · Ambiguous / overlap?",
								"Touches multiple arms, or unclear whose it is?",
								"→ Lauren triages as the single point of contact. She coordinates — arms don't freelance on work she's handling."
							]
						].map(([step, q, out]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 px-5 py-4 sm:grid-cols-[150px_1fr_1fr]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-foreground",
									children: step
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: q
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-foreground",
									children: out
								})
							]
						}, step))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Routing — first match wins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"· Gate → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: "Steve"
										}),
										" (explicit word required)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"· Mechanical → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: "Grokbot lane"
										}),
										" (matching PLX-481–488, or a new seven-field issue)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"· Judgment / build / voice → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: "Lauren"
										}),
										" directly"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"· New recurring mechanical work → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: "new lane"
										}),
										" (continuous offload)"
									] })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "SLAs & audit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "· P1 escalation → Lauren same run; pause confirmed within 30 min" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "· REVIEW items (CRM hygiene) → approved or rejected same day" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "· Daily monitoring checklist runs after the 06:00 brief handoff" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "· Spot-check one lane per day, rotating — gate violations kill the lane same day" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "· P-PLX-33 is the audit trail. Chat is real-time only." })
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "05",
					sub: "L4 — the substrate. Every platform lists its carrot: the concrete value that earns its place. No carrot, no platform.",
					children: ["Platforms & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "their carrots."
					})]
				}), PLATFORMS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground",
						children: g.group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Platform",
							"Role",
							"Carrot — why it stays",
							"Owner",
							"Constraint"
						],
						rows: g.rows.map((r) => [
							r.platform,
							r.role,
							r.carrot,
							r.owner,
							r.constraint || "—"
						])
					})]
				}, g.group))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "06",
						sub: "Four links, one chain. Authority flows down; results flow up; nothing skips Lauren.",
						children: ["Handoff ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "contracts."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Handoff",
							"Format",
							"Book of record"
						],
						rows: HANDOFFS.map((h) => [
							h.from,
							h.format,
							h.record
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "The Linear lifecycle — P-PLX-33 “Muse × Oscar Ops”"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: "Create"
									}),
									" → every handoff becomes an issue; title names the ask.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: "Assign"
									}),
									" → the arm doing the work owns it.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: "Delegate"
									}),
									" → Lauren writes the seven-field task order, sets the due date.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: "Decide"
									}),
									" → issues labeled decision carry options + a recommendation; nothing moves without his word.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: "Close"
									}),
									" → Done only when the outcome is delivered, not when work starts. Comments replace side-channel DMs."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Active" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "P-PLX-33 is the book of record for every handoff."
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "07",
						sub: "Load-bearing. These don't bend for urgency, convenience, or momentum.",
						children: ["Hard rules & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "kill switches."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel divide-y divide-border/60",
						children: HARD_RULES.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "px-5 py-3 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-2 font-semibold text-foreground",
								children: String(i + 1).padStart(2, "0")
							}), r]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: ["Kill switch", "What happens"],
						rows: KILL_SWITCHES.map((k) => [k.trigger, k.action])
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "08",
						sub: "What stays with Lauren no matter what: the judgment layer and the capabilities she wields directly.",
						children: ["Lauren's direct ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "stack."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: ["Area she keeps", "Scope"],
						rows: LAUREN_KEEPS.map((t) => [t.area, t.scope])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: LAUREN_SKILLS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-sky-300",
									children: g.group
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: g.blurb
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1.5 text-sm text-muted-foreground",
									children: g.skills.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground/40",
											children: "↳"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })]
									}, s))
								})
							]
						}, g.group))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Sources: 2026-10-14 reconciliation (~19:45–20:40 ET) · 2026-10-14 org order (~22:08 ET — Lauren COO, Grokbot execution team beneath; supersedes the two-lead model) · handoff protocol",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: "~/workspace/oscar/grokbot-handoff-protocol.md"
							}),
							" · lanes",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: "PLX-481–488"
							}),
							" · ops companion",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/ops",
								className: "underline hover:text-foreground",
								children: "/scaffolding/ops"
							}),
							" · part of the Scaffolding + Architecture program — see also",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scaffolding/architecture",
								className: "underline hover:text-foreground",
								children: "Architecture"
							}),
							"."
						]
					})
				]
			})
		]
	});
}
//#endregion
export { OrganizationPage as component };
