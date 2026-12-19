import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { M as Database, Y as Activity, _ as Pause, f as Rocket, m as Play, n as Workflow, p as Radio } from "../_libs/lucide-react.mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill } from "./scaffolding-shell-Cy4KMnxx.mjs";
import { t as scaffolding_deploys_default } from "./scaffolding-deploys-cKkWrV5K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.systems-OxX_0Xgf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var APPS = [
	{
		id: "stevepeeleii",
		domain: "stevepeeleii.com"
	},
	{
		id: "dardo",
		domain: "dardo.stevepeeleii.com"
	},
	{
		id: "stampd",
		domain: "stampd.stevepeeleii.com"
	},
	{
		id: "local-growth",
		domain: "TBD"
	},
	{
		id: "binsly",
		domain: "heybinsly.lol"
	},
	{
		id: "sozo",
		domain: "sozo.stevepeeleii.com"
	},
	{
		id: "wax-and-ash",
		domain: "waxandash.stevepeeleii.com"
	},
	{
		id: "plx-mission-control",
		domain: "plx-mission-control-spiix.vercel.app"
	},
	{
		id: "snout",
		domain: "retired — absorbed into Forge"
	}
];
var DESTS = [
	{
		name: "Warehouse",
		receives: "All events · Postgres / BigQuery · raw firehose"
	},
	{
		name: "Meta Pixel",
		receives: "Page View · CTA Clicked · Email Captured · Trial Started · Order Completed"
	},
	{
		name: "Google Analytics 4",
		receives: "Page views + engagement events"
	},
	{
		name: "ESP / CRM",
		receives: "identify · Email Captured · Trial Started · Subscriptions (Klaviyo or HubSpot — TBD)"
	},
	{
		name: "Ad platforms",
		receives: "Conversion events only · TikTok, LinkedIn"
	}
];
var TAXONOMY = [
	{
		cat: "Page & Screen",
		events: "page()"
	},
	{
		cat: "Identity",
		events: "identify() · alias()"
	},
	{
		cat: "Engagement",
		events: "CTA Clicked · App Card Clicked · Form Started · Form Completed · Content Viewed · Search Performed · Video Played · Video Completed · Ask Submitted"
	},
	{
		cat: "Conversion",
		events: "Email Captured · Signal Flow Started · Signal Step Completed · Signal Flow Completed · Trial Started · Checkout Started"
	},
	{
		cat: "Revenue",
		events: "Order Completed · Subscription Created · Subscription Cancelled"
	}
];
var CONNECTIONS = [
	{
		group: "Hosting & code",
		items: [
			{
				name: "Vercel",
				what: "Deploys",
				note: "Team stevepeeles-projects. Auto-deploy on push where connected. 100/day free cap."
			},
			{
				name: "GitHub",
				what: "Repos",
				note: "stevepeele. Pushes via connector push_files API — plain git push has no creds on the VM."
			},
			{
				name: "GoDaddy + IONOS",
				what: "DNS",
				note: "stevepeeleii.com zone on GoDaddy; signalsbyspii.com 302 via IONOS forwarding."
			}
		]
	},
	{
		group: "Data & content",
		items: [
			{
				name: "Supabase",
				what: "Backend + auth",
				note: "Project “dardo” (sddcdfpgbgawoywupmvz · us-east-1). Free tier, 2-project limit shapes sharing."
			},
			{
				name: "Sanity",
				what: "CMS API",
				note: "Project k74pcbpp — blog content."
			},
			{
				name: "Segment",
				what: "Analytics pipe",
				note: "One workspace, per-app sources. The pipe — events flow Segment → platform, never backend → platform."
			},
			{
				name: "HubSpot",
				what: "Chat + CRM lane",
				note: "Portal 22009185. Live-chat widget on the main site; hubspot-chat-watch cron every 15 min."
			}
		]
	},
	{
		group: "Ops connectors",
		items: [
			{
				name: "Linear",
				what: "Issues / projects",
				note: "System of record for all build work. First tool call on any work is save_issue."
			},
			{
				name: "Dropbox",
				what: "Files",
				note: "Muse Library at /Steve Peele II/Muse Library/. Team root not writable."
			},
			{
				name: "Gmail",
				what: "Email",
				note: "Read / search / send with approval."
			},
			{
				name: "Plaid",
				what: "Finances",
				note: "Bank / card / loan / investment reads."
			},
			{
				name: "Stripe",
				what: "Payments",
				note: "Unconnected on all apps (standing). New secret key unconfirmed.",
				off: true
			}
		]
	}
];
var SCHEMAS = [
	{
		name: "Ops log event",
		source: "public/ai-ops-log.json",
		rows: [
			[
				"id",
				"string",
				"evt-### — feed order"
			],
			[
				"t",
				"ISO-8601",
				"event time"
			],
			[
				"lane",
				"enum",
				"lauren · oscar · system"
			],
			[
				"kind",
				"enum",
				"query · dialogue · conversation · processing · decision · done · blocker"
			],
			[
				"text",
				"string",
				"headline"
			],
			[
				"detail",
				"string | null",
				"expanded body"
			],
			[
				"link",
				"string | null",
				"linked record"
			],
			[
				"parent",
				"string | null",
				"triggering event id"
			],
			[
				"options[]",
				"string[]",
				"options weighed (decision trees)"
			],
			[
				"chosen",
				"number | null",
				"index of option taken"
			],
			[
				"decision / outcome",
				"string | null",
				"decision taken / where it stands"
			]
		]
	},
	{
		name: "livelog_events",
		source: "Supabase · dardo project",
		rows: [
			[
				"id",
				"uuid",
				"primary key"
			],
			[
				"t",
				"timestamptz",
				"event time"
			],
			[
				"lane",
				"text",
				"lauren · oscar · system"
			],
			[
				"kind",
				"text",
				"event kind"
			],
			[
				"text",
				"text",
				"headline"
			],
			[
				"link",
				"text | null",
				"linked record"
			],
			[
				"meta",
				"jsonb",
				"detail, parent, options, chosen, decision, outcome, source"
			]
		]
	},
	{
		name: "Deploy record",
		source: "src/data/scaffolding-deploys.json",
		rows: [
			[
				"id",
				"string",
				"manual-YYYYMMDD-slug"
			],
			[
				"date",
				"date",
				"deploy date"
			],
			[
				"project",
				"string",
				"e.g. stevepeeleii.com"
			],
			[
				"env",
				"string",
				"production"
			],
			[
				"status",
				"string",
				"READY · BLOCKED · …"
			],
			[
				"note",
				"string",
				"what shipped / why blocked"
			],
			[
				"ref",
				"string | null",
				"Linear ref, e.g. PLX-543"
			]
		]
	},
	{
		name: "Changelog entry",
		source: "src/data/scaffolding-changelog.json",
		rows: [
			[
				"id",
				"string",
				"manual-YYYYMMDD-slug"
			],
			[
				"date",
				"date",
				"entry date"
			],
			[
				"title",
				"string",
				"headline"
			],
			[
				"source",
				"string",
				"manual · github · vercel"
			],
			[
				"ref",
				"string | null",
				"Linear ref"
			],
			[
				"detail",
				"string",
				"what changed"
			]
		]
	},
	{
		name: "Segment event envelope",
		source: "SEGMENT-ORCHESTRATION.md v1.0.0",
		rows: [
			[
				"context.app.app_id",
				"string",
				"per-app source id (9 apps)"
			],
			[
				"context.taxonomy_version",
				"string",
				"pinned — currently 1.0.0"
			],
			[
				"properties",
				"object",
				"taxonomy fields; PII scrubbed at source (L1)"
			],
			[
				"attribution_first",
				"object",
				"first touch ever — never overwritten"
			],
			[
				"attribution_last",
				"object",
				"most recent touch — per session"
			],
			[
				"identity",
				"chain",
				"anonymousId → alias() → userId → identify() traits"
			]
		]
	}
];
function deployTone(status) {
	const s = status.toUpperCase();
	if (/READY|DONE|LIVE|SUCCESS|COMPLETE/.test(s)) return "bg-emerald-400";
	if (/BLOCK|FAIL|ERROR/.test(s)) return "bg-red-400";
	if (/PROGRESS|PENDING|QUEUED|RETRY/.test(s)) return "bg-amber-400";
	return "bg-zinc-500";
}
function relTime(iso) {
	const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 24) return `${hrs}h ago`;
	return `${Math.floor(hrs / 24)}d ago`;
}
var VW = 1040;
var VH = 560;
var SRC_X = 14;
var SRC_W = 176;
var CORE = {
	x: 300,
	y: 280,
	w: 150,
	h: 66
};
var HUB = {
	x: 520,
	y: 280,
	w: 176,
	h: 88
};
var DST_X = 836;
var DST_W = 190;
function edge(x1, y1, x2, y2) {
	const mx = (x1 + x2) / 2;
	return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}
function PipelineDiagram() {
	const [motion] = (0, import_react.useState)(() => typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	const srcY = (i) => 40 + i * 56;
	const dstY = (i) => 64 + i * 100;
	const edges = [];
	APPS.forEach((_, i) => edges.push(edge(190, srcY(i), CORE.x, CORE.y)));
	edges.push(edge(CORE.x + CORE.w, CORE.y, HUB.x, HUB.y));
	DESTS.forEach((_, i) => edges.push(edge(HUB.x + HUB.w, HUB.y, DST_X, dstY(i))));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: `0 0 ${VW} ${VH}`,
		className: "w-full",
		role: "img",
		"aria-label": "Segment event pipeline topology",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
				id: "arr",
				viewBox: "0 0 10 10",
				refX: "8",
				refY: "5",
				markerWidth: "6",
				markerHeight: "6",
				orient: "auto-start-reverse",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M 0 1 L 9 5 L 0 9",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				})
			}) }),
			edges.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d,
				fill: "none",
				stroke: "rgba(255,255,255,0.14)",
				strokeWidth: "1.2",
				markerEnd: "url(#arr)",
				className: "text-zinc-500"
			}, i)),
			APPS.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: SRC_X,
					y: srcY(i) - 22,
					width: SRC_W,
					height: 44,
					rx: 8,
					className: "fill-sky-400/10 stroke-sky-400/30",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 26,
					y: srcY(i) - 2,
					className: "fill-sky-200 font-mono",
					fontSize: "12",
					fontWeight: 600,
					children: a.id
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 26,
					y: srcY(i) + 14,
					className: "fill-zinc-500 font-mono",
					fontSize: "9.5",
					children: a.domain
				})
			] }, a.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: CORE.x,
					y: CORE.y - CORE.h / 2,
					width: CORE.w,
					height: CORE.h,
					rx: 10,
					className: "fill-zinc-400/10 stroke-zinc-400/40",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: CORE.x + CORE.w / 2,
					y: CORE.y - 4,
					textAnchor: "middle",
					className: "fill-zinc-100",
					fontSize: "14",
					fontWeight: 700,
					children: "core-ajs"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: CORE.x + CORE.w / 2,
					y: CORE.y + 14,
					textAnchor: "middle",
					className: "fill-zinc-500",
					fontSize: "10",
					children: "analytics.js · middleware"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: HUB.x,
					y: HUB.y - HUB.h / 2,
					width: HUB.w,
					height: HUB.h,
					rx: 12,
					className: "fill-amber-400/10 stroke-amber-400/50",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: HUB.x + HUB.w / 2,
					y: HUB.y - 10,
					textAnchor: "middle",
					className: "fill-amber-200",
					fontSize: "15",
					fontWeight: 800,
					letterSpacing: "1",
					children: "SEGMENT HUB"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: HUB.x + HUB.w / 2,
					y: HUB.y + 10,
					textAnchor: "middle",
					className: "fill-zinc-400",
					fontSize: "10",
					children: "one workspace · per-app sources"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: HUB.x + HUB.w / 2,
					y: HUB.y + 26,
					textAnchor: "middle",
					className: "fill-zinc-500 font-mono",
					fontSize: "9",
					children: "taxonomy v1.0.0"
				})
			] }),
			DESTS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: DST_X,
					y: dstY(i) - 34,
					width: DST_W,
					height: 68,
					rx: 8,
					className: "fill-emerald-400/10 stroke-emerald-400/30",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 848,
					y: dstY(i) - 8,
					className: "fill-emerald-200",
					fontSize: "12.5",
					fontWeight: 700,
					children: d.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 848,
					y: dstY(i) + 10,
					className: "fill-zinc-500",
					fontSize: "9.5",
					children: d.receives.split("·")[0]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 848,
					y: dstY(i) + 23,
					className: "fill-zinc-600",
					fontSize: "9",
					children: d.receives.split("·").slice(1).join("·").trim().slice(0, 34)
				})
			] }, d.name)),
			motion && edges.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				r: "3.2",
				className: "fill-amber-300",
				opacity: "0.9",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("animateMotion", {
					dur: `${2.4 + i % 5 * .35}s`,
					begin: `-${i * .37 % 3}s`,
					repeatCount: "indefinite",
					path: d
				})
			}, `p-${i}`))
		]
	});
}
function PulseSection() {
	const [events, setEvents] = (0, import_react.useState)([]);
	const [live, setLive] = (0, import_react.useState)(true);
	const [synced, setSynced] = (0, import_react.useState)(null);
	const seen = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		let stop = false;
		const fetchLog = async () => {
			try {
				const res = await fetch(`/ai-ops-log.json?t=${Date.now()}`, { cache: "no-store" });
				if (!res.ok || stop) return;
				const data = await res.json();
				const evts = data.events ?? [];
				seen.current = evts.length;
				setEvents(evts);
				setSynced(data.generatedAt ?? null);
			} catch {}
		};
		fetchLog();
		const id = setInterval(() => {
			if (live) fetchLog();
		}, 3e3);
		return () => {
			stop = true;
			clearInterval(id);
		};
	}, [live]);
	const stats = (0, import_react.useMemo)(() => {
		const lanes = {
			lauren: 0,
			oscar: 0,
			system: 0
		};
		for (const e of events) if (e.lane in lanes) lanes[e.lane] = (lanes[e.lane] ?? 0) + 1;
		const sorted = [...events].sort((a, b) => b.t.localeCompare(a.t));
		const buckets = new Array(24).fill(0);
		const now = Date.now();
		for (const e of events) {
			const h = Math.floor((now - new Date(e.t).getTime()) / 36e5);
			if (h >= 0 && h < 24) buckets[23 - h]++;
		}
		return {
			lanes,
			last: sorted[0] ?? null,
			buckets,
			total: events.length
		};
	}, [events]);
	const max = Math.max(1, ...stats.buckets);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
				n: "01",
				sub: "Computed live from public/ai-ops-log.json — same feed as the live log page, polled every 3 seconds.",
				children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient",
					children: "pulse."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-1 flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative flex size-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex size-2 rounded-full bg-emerald-400" })]
						}), "LIVE"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setLive((v) => !v),
						className: "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-zinc-300 hover:border-white/30",
						children: [live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3" }), live ? "Pause" : "Resume"]
					}),
					synced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-xs text-zinc-500",
						children: ["feed generated ", relTime(synced)]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						label: "Events in feed",
						value: String(stats.total),
						tone: "text-zinc-100"
					},
					{
						label: "⚡ Lauren",
						value: String(stats.lanes["lauren"]),
						tone: "text-amber-300"
					},
					{
						label: "Oscar",
						value: String(stats.lanes["oscar"]),
						tone: "text-emerald-300"
					},
					{
						label: "System",
						value: String(stats.lanes["system"]),
						tone: "text-zinc-300"
					}
				].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-widest text-zinc-500",
						children: c.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 font-mono text-4xl font-bold tabular-nums ${c.tone}`,
						children: c.value
					})]
				}, c.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase tracking-widest text-zinc-500",
							children: "Events per hour · last 24h"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 240 64",
							className: "mt-3 w-full",
							role: "img",
							"aria-label": "Events per hour, last 24 hours",
							children: stats.buckets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: i * 10 + 1,
								y: 60 - b / max * 52,
								width: 8,
								height: Math.max(1.5, b / max * 52),
								rx: 1.5,
								className: b > 0 ? "fill-emerald-400/70" : "fill-white/10"
							}, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-zinc-500",
							children: "real counts from the feed — no sampling, no smoothing"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-widest text-zinc-500",
						children: "Latest event"
					}), stats.last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-semibold leading-snug text-zinc-100",
						children: stats.last.text
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-zinc-500",
						children: [
							stats.last.lane,
							" · ",
							stats.last.kind,
							" · ",
							relTime(stats.last.t)
						]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-zinc-500",
						children: "Waiting for the feed…"
					})]
				})]
			})
		]
	});
}
function SystemsPage() {
	const data = scaffolding_deploys_default;
	const deploys = (0, import_react.useMemo)(() => [...data.deploys].sort((a, b) => b.date.localeCompare(a.date)), [data]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScaffoldingShell, {
		path: "/scaffolding/systems",
		eyebrow: "Scaffolding / Systems",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The machine, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "at a glance."
		})] }),
		intro: "Live topology of the operation — the data pipeline, every connected platform, the schemas everything flows through, and the deploy record. Every number traces to a real source.",
		updated: "2026-10-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PulseSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
							n: "02",
							sub: "Topology from SEGMENT-ORCHESTRATION.md v1.0.0 (PLX-544). Packets trace the route events take — not live volume. Live event volume is not instrumented yet.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "size-7 text-amber-300" }),
									" Data ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient",
										children: "transfer."
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel overflow-x-auto p-4 sm:p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-w-[760px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineDiagram, {})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								{
									label: "App sources",
									value: String(APPS.length),
									sub: "distinct app_id values"
								},
								{
									label: "Write keys",
									value: "1",
									sub: "shared portfolio source"
								},
								{
									label: "Destination groups",
									value: String(DESTS.length),
									sub: "warehouse · pixels · CRM · ads"
								},
								{
									label: "Taxonomy",
									value: "v1.0.0",
									sub: "Past Tense, Title Case, Object–Verb"
								}
							].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold uppercase tracking-widest text-zinc-500",
										children: c.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 font-mono text-3xl font-bold text-zinc-100",
										children: c.value
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-zinc-500",
										children: c.sub
									})
								]
							}, c.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
							head: ["Category", "Events"],
							rows: TAXONOMY.map((t) => [t.cat, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs leading-relaxed text-zinc-300",
								children: t.events
							}, t.cat)])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-xs text-zinc-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-3" }), "Rule (standing): Segment is the pipe — events flow Segment → platform, never backend → platform directly. Revenue events are the only server-side exception, via Segment's HTTP API."]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "03",
						sub: "Wired state from /scaffolding/infrastructure (2026-10-14). Off states are shown as off — never as missing.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-7 text-sky-300" }),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "Connections."
								})
							]
						})
					}), CONNECTIONS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500",
						children: g.group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: g.items.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `panel p-5 ${c.off ? "opacity-70" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${c.off ? "bg-zinc-600" : "bg-emerald-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-zinc-100",
										children: c.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium uppercase tracking-widest text-zinc-500",
									children: c.what
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-zinc-400",
									children: c.note
								}),
								c.off && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 inline-block rounded border border-zinc-600/60 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-zinc-400",
									children: "NOT CONNECTED"
								})
							]
						}, c.name))
					})] }, g.group))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "04",
						sub: "The actual shapes everything above flows through — field by field, each labeled with where it lives.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "size-7 text-violet-300" }),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "Schema."
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 lg:grid-cols-2",
						children: SCHEMAS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-white/10 px-5 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-zinc-100",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-mono text-[11px] text-zinc-500",
									children: s.source
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
								className: "w-full text-left text-[13px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: s.rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-white/5 last:border-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-5 py-2 align-top font-mono text-xs text-sky-300",
											children: r[0]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 align-top font-mono text-[11px] text-zinc-500",
											children: r[1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-5 py-2 align-top text-zinc-400",
											children: r[2]
										})
									]
								}, i)) })
							})]
						}, s.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						n: "05",
						sub: `The deploy record — ${deploys.length} entries, newest first. Ledger from src/data/scaffolding-deploys.json, refreshed daily by the changelog updater. Latest ledger update: ${data.generated_at.slice(0, 10)}.`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "size-7 text-emerald-300" }),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "Deploys."
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel p-5 sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "relative ml-2 space-y-6 border-l border-white/10 pl-6",
							children: deploys.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -left-[31px] top-1 size-2.5 rounded-full ${deployTone(d.status)}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-baseline gap-x-3 gap-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-xs text-zinc-500",
												children: d.date
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-zinc-100",
												children: d.project
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-[11px] text-zinc-400",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: d.status })
											}),
											d.ref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-[11px] text-zinc-500",
												children: d.ref
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 max-w-3xl text-sm leading-relaxed text-zinc-400",
										children: d.note
									})
								]
							}, d.id))
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-xs text-zinc-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-3" }), "Unlisted · noindex · internal reference. Sources: ai-ops-log.json (live) · SEGMENT-ORCHESTRATION.md v1.0.0 · /scaffolding/infrastructure · scaffolding-deploys.json · scaffolding-changelog.json."]
				})
			]
		})
	});
}
//#endregion
export { SystemsPage as component };
