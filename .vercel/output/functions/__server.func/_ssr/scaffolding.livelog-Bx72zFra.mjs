import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { B as ChevronDown, T as GitBranch, _ as Pause, m as Play, p as Radio } from "../_libs/lucide-react.mjs";
import { i as ScaffoldingShell } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.livelog-Bx72zFra.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useLivelogHealth(pollMs = 3e4) {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const load = async () => {
			try {
				const r = await fetch(`/api/livelog-health?t=${Date.now()}`, { cache: "no-store" });
				if (!r.ok) throw new Error("bad status");
				const j = await r.json();
				if (alive) {
					setData(j);
					setError(false);
				}
			} catch {
				if (alive) setError(true);
			}
		};
		load();
		const id = setInterval(load, pollMs);
		return () => {
			alive = false;
			clearInterval(id);
		};
	}, [pollMs]);
	return {
		data,
		error
	};
}
var STATUS_HEX = {
	healthy: "#34d399",
	degraded: "#fbbf24",
	down: "#f87171",
	unknown: "#a1a1aa"
};
var STATUS_TAILWIND = {
	healthy: "bg-emerald-400",
	degraded: "bg-amber-400",
	down: "bg-red-400",
	unknown: "bg-zinc-500"
};
function ageText(iso) {
	if (!iso) return "never";
	const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 48) return `${hrs}h ago`;
	return `${Math.floor(hrs / 24)}d ago`;
}
function hopById(data, id) {
	return data?.hops.find((h) => h.id === id);
}
function DataFlowDiagram({ health }) {
	const nodes = [
		{
			hopId: "segment",
			short: "SEG",
			title: "Segment",
			sub: "SPIIX source"
		},
		{
			hopId: "segment",
			short: "WH",
			title: "Live Log Ingest",
			sub: "webhook destination"
		},
		{
			hopId: "ingest",
			short: "API",
			title: "/api/livelog-ingest",
			sub: hopById(health, "ingest")?.latency_ms != null ? `${hopById(health, "ingest").latency_ms}ms probe` : "probe pending"
		},
		{
			hopId: "supabase",
			short: "DB",
			title: "livelog_events",
			sub: health?.metrics.last_event_at ? `latest ${ageText(health.metrics.last_event_at)}` : "no rows yet"
		},
		{
			hopId: "page",
			short: "UI",
			title: "/scaffolding/livelog",
			sub: hopById(health, "page")?.latency_ms != null ? `${hopById(health, "page").latency_ms}ms probe` : "this page"
		}
	];
	const W = 980;
	const Y = 110;
	const xs = [
		70,
		267,
		464,
		661,
		858
	];
	const R = 30;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes livelog-dashflow { to { stroke-dashoffset: -26; } }
        .livelog-flow { stroke-dasharray: 7 7; animation: livelog-dashflow 1.1s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .livelog-flow { animation: none; } }
      ` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold uppercase tracking-widest text-zinc-300",
					children: "Live data flow"
				}), health && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-zinc-500",
					children: ["checked ", ageText(health.checked_at)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: `0 0 ${W} 210`,
				className: "h-auto w-full",
				role: "img",
				"aria-label": "Live data-flow diagram of the livelog pipeline",
				children: [xs.slice(0, -1).map((x, i) => {
					const downstream = hopById(health, nodes[i + 1].hopId);
					const color = STATUS_HEX[downstream?.status ?? "unknown"];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: x + R + 4,
						y1: Y,
						x2: xs[i + 1] - R - 4,
						y2: Y,
						stroke: color,
						strokeWidth: 2.5,
						strokeOpacity: .75,
						className: downstream?.status === "healthy" ? "livelog-flow" : void 0
					}, i);
				}), nodes.map((n, i) => {
					const hop = hopById(health, n.hopId);
					const color = STATUS_HEX[hop?.status ?? "unknown"];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: xs[i],
							cy: Y,
							r: R,
							fill: "#0c0c0e",
							stroke: color,
							strokeWidth: 2.5
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: xs[i],
							cy: Y,
							r: R,
							fill: "none",
							stroke: color,
							strokeWidth: 6,
							opacity: .12
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: xs[i],
							y: 115,
							textAnchor: "middle",
							fill: color,
							fontSize: 13,
							fontWeight: 800,
							fontFamily: "inherit",
							children: n.short
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: xs[i] + R - 4,
							cy: 84,
							r: 7,
							fill: color,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: hop ? `${hop.label}: ${hop.status} — ${hop.detail}` : "health probe pending" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: xs[i],
							y: 160,
							textAnchor: "middle",
							fill: "#e4e4e7",
							fontSize: 12.5,
							fontWeight: 700,
							fontFamily: "inherit",
							children: n.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: xs[i],
							y: 176,
							textAnchor: "middle",
							fill: "#71717a",
							fontSize: 10.5,
							fontFamily: "inherit",
							children: n.sub
						})
					] }, i);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500",
				children: [Object.keys(STATUS_HEX).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${STATUS_TAILWIND[s]}` }), s]
				}, s)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-auto",
					children: "edges animate while the downstream hop is healthy"
				})]
			})
		]
	});
}
function StatTile({ label, value, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-white/10 bg-black/30 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] font-bold uppercase tracking-widest text-zinc-500",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xl font-bold text-zinc-100",
				children: value
			}),
			sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-[11px] text-zinc-500",
				children: sub
			})
		]
	});
}
function MonitoringPanels({ health }) {
	const m = health?.metrics;
	const buckets = m?.throughput_24h ?? [];
	const max = Math.max(1, ...buckets.map((b) => b.count));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold uppercase tracking-widest text-zinc-300",
					children: "Pipeline monitoring"
				}), health && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-zinc-500",
					children: "live · refreshes every 30s"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						label: "Events · 1h",
						value: m ? String(m.events_1h) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						label: "Events · 24h",
						value: m ? String(m.events_24h) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						label: "Table rows",
						value: m ? String(m.table_total) : "—",
						sub: "livelog_events"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						label: "Last event",
						value: m ? ageText(m.last_event_at) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						label: "Last Segment delivery",
						value: m ? ageText(m.last_segment_event_at) : "—"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-[11px] font-bold uppercase tracking-widest text-zinc-500",
					children: "Throughput · events per hour · last 24h"
				}), buckets.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-24 items-end gap-[3px]",
					role: "img",
					"aria-label": "Hourly event throughput bar chart",
					children: buckets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						title: `${new Date(b.hour).toLocaleString("en-US", {
							month: "short",
							day: "numeric",
							hour: "numeric",
							hour12: true
						})} — ${b.count} events`,
						className: `flex-1 rounded-t ${b.count > 0 ? "bg-emerald-400/70" : "bg-white/10"}`,
						style: { height: `${Math.max(4, b.count / max * 100)}%` }
					}, i))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500",
					children: "waiting for first health probe…"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-white/10 pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-[11px] font-bold uppercase tracking-widest text-zinc-500",
					children: "Hop detail"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-1.5",
					children: [(health?.hops ?? []).map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `size-2 rounded-full ${STATUS_TAILWIND[h.status]}`,
								title: h.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-zinc-200",
								children: h.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-500",
								children: h.detail
							}),
							h.latency_ms != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-auto font-mono text-zinc-400",
								children: [h.latency_ms, "ms"]
							})
						]
					}, h.id)), !health && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-xs text-zinc-500",
						children: "waiting for first health probe…"
					})]
				})]
			})
		]
	});
}
function SchemaVisual({ schema }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-sm font-bold uppercase tracking-widest text-zinc-300",
					children: ["Schema · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono normal-case tracking-normal text-emerald-300",
						children: "livelog_events"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-zinc-500",
					children: "live from Supabase"
				})]
			}),
			!schema ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500",
				children: "waiting for first health probe…"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-white/10 text-[10px] uppercase tracking-widest text-zinc-500",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-bold",
								children: "Column"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-bold",
								children: "Type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-bold",
								children: "Default"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-bold",
								children: "Nullable"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: schema.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-white/5 last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-mono font-semibold text-zinc-100",
									children: [
										c.name,
										c.pk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-amber-400/40 bg-amber-400/10 px-1 py-px text-[9px] font-bold tracking-widest text-amber-300",
											children: "PK"
										}),
										c.required && !c.pk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-white/15 bg-white/5 px-1 py-px text-[9px] font-bold tracking-widest text-zinc-400",
											children: "REQ"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3 font-mono text-sky-300",
								children: c.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3 font-mono text-zinc-400",
								children: c.def ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 text-zinc-400",
								children: c.nullable ? "yes" : "no"
							})
						]
					}, c.name)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-[11px] leading-relaxed text-zinc-500",
				children: [
					"Writers: Segment webhook writes ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-zinc-400",
						children: "track"
					}),
					"/",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-zinc-400",
						children: "identify"
					}),
					" as",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-zinc-400",
						children: "meta.segment_type"
					}),
					";",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-zinc-400",
						children: "log-event.py"
					}),
					" dual-writes hand-logged entries with decision-tree detail inside ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-zinc-400",
						children: "meta"
					}),
					"."
				]
			})
		]
	});
}
var KINDS = [
	"query",
	"dialogue",
	"conversation",
	"processing",
	"decision",
	"done",
	"blocker",
	"event"
];
var LANE_STYLE = {
	lauren: {
		label: "⚡ LAUREN",
		cls: "text-amber-300 border-amber-400/30 bg-amber-400/10"
	},
	oscar: {
		label: "OSCAR",
		cls: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10"
	},
	system: {
		label: "SYSTEM",
		cls: "text-zinc-400 border-zinc-500/30 bg-zinc-500/10"
	}
};
var SUPABASE_URL = "https://sddcdfpgbgawoywupmvz.supabase.co";
var SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkZGNkZnBnYmdhd295d3VwbXZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NzIxOTAsImV4cCI6MjEwNzM0ODE5MH0.-7DiWOn6p8PzOoQGh5uhFH1fiZcDMrozWoJCB-WRJdo";
var KIND_STYLE = {
	query: "text-sky-300",
	dialogue: "text-violet-300",
	conversation: "text-violet-300",
	processing: "text-zinc-300",
	decision: "text-amber-200",
	done: "text-emerald-300",
	blocker: "text-red-300",
	event: "text-cyan-300"
};
function fmtTime(iso) {
	return new Date(iso).toLocaleString("en-US", {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
		hour12: true
	});
}
function relTime(iso) {
	const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 24) return `${hrs}h ago`;
	return `${Math.floor(hrs / 24)}d ago`;
}
function hasTree(e) {
	return e.options && e.options.length > 0 || !!e.decision || !!e.outcome;
}
function TreeNode({ label, text, tone, chip }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative ml-1 pl-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `mb-1 inline-block rounded border px-1.5 py-0.5 text-[10px] font-bold tracking-widest ${chip}`,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-[13px] leading-relaxed ${tone}`,
			children: text
		})]
	});
}
function DecisionTree({ e }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-lg border border-white/10 bg-black/30 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-200/80",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "size-3.5" }), " Decision tree"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeNode, {
					label: "Trigger",
					text: e.text,
					tone: "text-zinc-300",
					chip: "text-zinc-300 border-white/20 bg-white/5"
				}),
				e.options.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-3 space-y-2 border-l border-white/15 py-1 pl-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-widest text-zinc-500",
						children: "Options weighed"
					}), e.options.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-4 top-1/2 h-px w-4 -translate-y-1/2 bg-white/15" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `block rounded border px-2.5 py-1.5 text-[13px] leading-relaxed ${e.chosen === i ? "border-amber-400/50 bg-amber-400/10 text-amber-100" : "border-white/10 bg-white/[0.03] text-zinc-400"}`,
							children: [e.chosen === i ? "✓ " : "· ", o]
						})]
					}, i))]
				}),
				e.decision && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeNode, {
					label: "Decision",
					text: e.decision,
					tone: "text-amber-100",
					chip: "text-amber-200 border-amber-400/40 bg-amber-400/10"
				}),
				e.outcome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeNode, {
					label: "Outcome",
					text: e.outcome,
					tone: "text-emerald-200",
					chip: "text-emerald-300 border-emerald-400/40 bg-emerald-400/10"
				})
			]
		})]
	});
}
function EntryCard({ e, fresh, parentText, expanded, onToggle }) {
	const tree = hasTree(e);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `panel overflow-hidden p-4 sm:p-5 ${fresh ? "livelog-flash" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: onToggle,
			className: "block w-full text-left",
			"aria-expanded": expanded,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 text-xs",
				children: [
					fresh && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-emerald-400/20 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-emerald-300",
						children: "NEW"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-zinc-500",
						title: fmtTime(e.t),
						children: relTime(e.t)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded border px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${LANE_STYLE[e.lane].cls}`,
						children: LANE_STYLE[e.lane].label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `uppercase text-[10px] font-semibold tracking-widest ${KIND_STYLE[e.kind]}`,
						children: e.kind
					}),
					tree && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 text-[10px] font-semibold tracking-widest text-amber-200/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "size-3" }), " TREE"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `ml-auto size-4 shrink-0 text-zinc-500 transition-transform ${expanded ? "rotate-180" : ""}` })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 text-[15px] font-semibold leading-snug text-zinc-100",
				children: e.text
			})]
		}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 border-t border-white/10 pt-3",
			children: [
				e.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-zinc-300",
					children: e.detail
				}),
				e.link && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: e.link,
						target: "_blank",
						rel: "noreferrer",
						className: "text-sm text-sky-400 underline decoration-sky-400/40 underline-offset-2 hover:text-sky-300",
						children: "Open linked record ↗"
					})
				}),
				parentText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-zinc-500",
					children: ["Triggered by: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-zinc-300",
						children: parentText
					})]
				}),
				tree && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecisionTree, { e }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-zinc-600",
					children: fmtTime(e.t)
				})
			]
		})]
	});
}
function LiveLogPage() {
	const [events, setEvents] = (0, import_react.useState)([]);
	const [live, setLive] = (0, import_react.useState)(true);
	const [laneFilter, setLaneFilter] = (0, import_react.useState)("all");
	const [treesOnly, setTreesOnly] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [freshIds, setFreshIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [lastSync, setLastSync] = (0, import_react.useState)(null);
	const seenRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const { data: health, error: healthError } = useLivelogHealth(3e4);
	const fetchLog = (0, import_react.useCallback)(async () => {
		try {
			const res = await fetch(`/ai-ops-log.json?t=${Date.now()}`, { cache: "no-store" });
			if (!res.ok) return;
			const data = await res.json();
			let sbEvents = [];
			try {
				const sb = await fetch(`${SUPABASE_URL}/rest/v1/livelog_events?select=id,t,lane,kind,text,link&order=t.desc&limit=100`, {
					headers: { apikey: SUPABASE_ANON },
					cache: "no-store"
				});
				if (sb.ok) sbEvents = (await sb.json()).map((r) => ({
					id: `sb-${r.id}`,
					t: r.t,
					lane: [
						"lauren",
						"oscar",
						"system"
					].includes(r.lane) ? r.lane : "system",
					kind: KINDS.includes(r.kind) ? r.kind : "event",
					text: r.text,
					detail: null,
					link: r.link ?? null,
					parent: null,
					options: [],
					chosen: null,
					decision: null,
					outcome: null
				}));
			} catch {}
			const evts = [...sbEvents, ...data.events].sort((a, b) => b.t.localeCompare(a.t));
			const fresh = /* @__PURE__ */ new Set();
			for (const e of evts) if (!seenRef.current.has(e.id)) {
				fresh.add(e.id);
				seenRef.current.add(e.id);
			}
			if (fresh.size > 0) {
				setFreshIds(fresh);
				window.setTimeout(() => setFreshIds((prev) => {
					const next = new Set(prev);
					for (const id of fresh) next.delete(id);
					return next;
				}), 4e3);
			}
			setEvents(evts);
			setLastSync(data.generatedAt ?? null);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		fetchLog();
		const id = setInterval(() => {
			if (live) fetchLog();
		}, 3e3);
		return () => clearInterval(id);
	}, [fetchLog, live]);
	const byId = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useEffect)(() => {
		byId.current = new Map(events.map((e) => [e.id, e]));
	}, [events]);
	const toggle = (id) => setExpanded((prev) => {
		const next = new Set(prev);
		if (next.has(id)) next.delete(id);
		else next.add(id);
		return next;
	});
	const visible = events.filter((e) => (laneFilter === "all" || e.lane === laneFilter) && (!treesOnly || hasTree(e)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/livelog",
		eyebrow: "Scaffolding / Live Ops Log",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["The operation, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "as it happens."
		})] }),
		intro: "Newest first — headlines up top, full logs and AI decision trees one tap down. Polls for new entries every 3 seconds. Live pipeline health, monitoring, and the event schema sit alongside the stream below.",
		updated: "2026-10-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes livelog-flash-in {
          0% { opacity: 0; transform: translateY(-10px); box-shadow: 0 0 0 2px rgba(52, 211, 153, 0.55); }
          60% { opacity: 1; transform: translateY(0); box-shadow: 0 0 0 2px rgba(52, 211, 153, 0.25); }
          100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
        }
        .livelog-flash { animation: livelog-flash-in 1.6s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .livelog-flash { animation: none; }
        }
      ` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center gap-3",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex overflow-hidden rounded-full border border-white/15 text-xs",
						children: [
							"all",
							"lauren",
							"oscar",
							"system"
						].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setLaneFilter(l),
							className: `px-3 py-1 font-medium capitalize ${laneFilter === l ? "bg-white/15 text-white" : "text-zinc-400 hover:text-zinc-200"}`,
							children: l === "lauren" ? "⚡ Lauren" : l
						}, l))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTreesOnly((v) => !v),
						className: `inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${treesOnly ? "border-amber-400/50 bg-amber-400/10 text-amber-200" : "border-white/15 text-zinc-400 hover:text-zinc-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "size-3" }), " Decision trees"]
					}),
					lastSync && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-xs text-zinc-500",
						children: ["synced ", fmtTime(lastSync)]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataFlowDiagram, { health }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitoringPanels, { health }),
					healthError && !health && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber-300/80",
						children: "Pipeline health probe unreachable — stream below is unaffected."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchemaVisual, { schema: health?.schema })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-3",
				children: [visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-zinc-500",
					children: "No entries match this filter."
				}), visible.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryCard, {
					e,
					fresh: freshIds.has(e.id),
					parentText: e.parent ? byId.current.get(e.parent)?.text ?? null : null,
					expanded: expanded.has(e.id),
					onToggle: () => toggle(e.id)
				}, e.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-xs text-zinc-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-3" }), "Entries are logged as work happens and Segment events land live via webhook. Pipeline diagram, monitoring, and schema above are driven by live probes. Unlisted · noindex · internal reference."]
			})
		]
	});
}
//#endregion
export { LiveLogPage as component };
