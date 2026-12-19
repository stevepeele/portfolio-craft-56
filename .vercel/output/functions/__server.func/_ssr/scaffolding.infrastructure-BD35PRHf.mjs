import { Qt as require_jsx_runtime } from "../_libs/@portabletext/editor+[...].mjs";
import { a as SectionHead, i as ScaffoldingShell, n as DocTable, o as StatusPill, t as CodeBlock } from "./scaffolding-shell-Cy4KMnxx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scaffolding.infrastructure-BD35PRHf.js
var import_jsx_runtime = require_jsx_runtime();
var VERCEL_ROWS = [
	[
		"Team",
		"stevepeeles-projects",
		"All projects live under this team"
	],
	[
		"stevepeeleii",
		"prj_FJURyGFI1tDorfFPbGab4PVTRUwO",
		"Main site. Auto-deploy on push to main (connected 2026-10-14)"
	],
	[
		"sozo-loveland",
		"Vercel project",
		"Sozo Loveland church site. Vercel Authentication (SSO) disabled 2026-10-14 — public"
	],
	[
		"mission-control",
		"Vercel project",
		"Mission Control ops dashboard (missioncontrol.stevepeeleii.com). Deploys blocked 2026-10-14 by 402 daily cap"
	],
	[
		"local-growth-*",
		"Vercel project",
		"Local Growth Fix ops app. Deployed to production 2026-10-14 (PLX-316)"
	]
];
var GITHUB_ROWS = [
	[
		"Account",
		"stevepeele",
		"Personal account; repos created via browser (connector API 403s on repo creation)"
	],
	[
		"portfolio-craft-56",
		"main",
		"Main site. Push via connector push_files API — plain git push has no credentials on the VM"
	],
	[
		"App repos",
		"main",
		"Per-app repos (stageplot-ai, profolio, dardo, etc. — see Projects). Verify placement after connector ops"
	]
];
var SUPABASE_ROWS = [
	[
		"Organization",
		"free tier — 2-project limit",
		"Several apps share Dardo's project because of this limit"
	],
	[
		"dardo",
		"sddcdfpgbgawoywupmvz · us-east-1",
		"Shared backend: auth + lead tables for the main site and multiple apps"
	],
	[
		"Mission Control auth",
		"Supabase Auth, steve@stevepeeleii.com only",
		"Login page supports password + magic link/OTP"
	]
];
var SECRET_ROWS = [
	[
		"Vercel project env",
		"All API keys and env vars (production / preview / dev)",
		"Set in Vercel dashboard per project"
	],
	[
		"Secure Vault",
		"Supabase PAT, service credentials",
		"Muse secure storage — never in chat, never in repo"
	],
	[
		"~/.ssh",
		"Ed25519 key pair (persistent)",
		"Default pair for authorized SSH; never expose private key"
	],
	[
		"Browser saved logins",
		"Site credentials (Sanity, Vercel, etc.)",
		"Agent browser profile — sign-in handled by browser"
	],
	[
		"UC Health MyChart login",
		"Saved in vault",
		"Portal messaging to Dr. Dailey is blocked — phone path only"
	]
];
var CONNECTOR_ROWS = [
	[
		"Linear",
		"Issues/projects",
		"Read + write (OAuth). System of record for all build work"
	],
	[
		"GitHub",
		"Repos",
		"push_files API for pushes; API 403s on repo creation — use browser"
	],
	[
		"Vercel",
		"Deploys",
		"Auto-deploy on push; dashboard for manual redeploy/rollback"
	],
	[
		"Supabase",
		"Management API",
		"PAT in vault. sb-mgmt CLI is BROKEN (bad import path) — use inline python with corrected sys.path"
	],
	[
		"Sanity",
		"CMS API",
		"Project k74pcbpp. Token 'Muse-v3' (Editor) minted 2026-10-14 via browser — value used transiently, stored nowhere"
	],
	[
		"Dropbox",
		"Files",
		"Team root NOT writable — use /Steve Peele II/Muse Library/. Verify placement (double-nest quirk)"
	],
	[
		"Gmail",
		"Email",
		"Read/search/send with approval. Protected OTP reads for sign-in flows"
	],
	[
		"Plaid",
		"Finances",
		"Bank/card/loan/investment reads. Mercury-Atlas link unconfirmed (flagged, not acted on)"
	],
	[
		"Stripe",
		"Payments",
		"Unconnected on all apps (standing). New secret key unconfirmed (flagged)"
	]
];
var SUBDOMAIN_DIAGRAM = `stevepeeleii.com ───────────── main site (Vercel: stevepeeleii)
www.stevepeeleii.com ───────── CNAME → cname.vercel-dns.com
hi.stevepeeleii.com ────────── CNAME → cname.vercel-dns.com
vault.stevepeeleii.com ─────── Muse Vault — 98 templates (Product Hunt launch 2026-10-14)
missioncontrol.stevepeeleii.com  Mission Control — ops dashboard (Supabase Auth)
meet.stevepeeleii.com ───────── → cal.com/peele (scheduling)
signalsbyspii.com ──────────── 302 → stevepeeleii.com/spiix (IONOS forwarding)

Rule (standing): all new projects deploy on stevepeeleii.com subdomains,
never on vercel.app URLs. DNS records handed to Steve to add.`;
function InfrastructurePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScaffoldingShell, {
		path: "/scaffolding/infrastructure",
		eyebrow: "Scaffolding / Infrastructure",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Where everything ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gradient",
			children: "lives."
		})] }),
		intro: "Every account, project, region, and secret location across the portfolio. Names only — values live in Vercel project env and the Secure Vault, never here.",
		updated: "2026-10-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "01",
						sub: "Team stevepeeles-projects. Auto-deploy on push to main where connected.",
						children: ["Vercel ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "hosting."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Project",
							"ID / detail",
							"Notes"
						],
						rows: VERCEL_ROWS.map((r) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs",
								children: r[0]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs",
								children: r[1]
							}),
							r[2]
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-2 p-5 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Free-plan deploy cap:"
								}),
								" 100 deployments/day — the 402 ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "api-deployments-free-per-day" }),
								" error blocked Mission Control on 2026-10-14. Retry next day (cron set)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Webhook gap (2026-10-14):"
							}), " commits pushed via the GitHub connector API do not fire Vercel's build webhook. After every connector push, POST the \"manual-deploy\" hook (dashboard → stevepeeleii → Settings → Git → Deploy Hooks) and confirm the deployment appears."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Redeploy vs push:"
							}), " dashboard Redeploy rebuilds the same commit — it does not pull latest. Push a commit to ship new code."] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "02",
					sub: "Source of truth for code. GitHub actions are pre-approved when he asked for the work.",
					children: ["GitHub ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "source control."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"What",
						"Detail",
						"Notes"
					],
					rows: GITHUB_ROWS.map((r) => [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs",
							children: r[0]
						}),
						r[1],
						r[2]
					])
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "03",
						sub: "Backend for auth and data. Free-tier limits shape the architecture.",
						children: ["Supabase ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "backend."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"What",
							"Detail",
							"Notes"
						],
						rows: SUPABASE_ROWS.map((r) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs",
								children: r[0]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-xs",
								children: r[1]
							}),
							r[2]
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel space-y-2 p-5 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Password reset note (2026-10-14):"
							}),
							" Management API ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/auth/v1/admin/users" }),
							" 404s — use SQL ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "update auth.users set encrypted_password = crypt(...)" }),
							" via the management API query path instead."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Magic link:"
							}),
							" triggerable server-side via POST to ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/auth/v1/otp" }),
							" with the anon key in ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "~/workspace/mission-control/.env" }),
							" (name only — the file itself stays on the VM)."
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "04",
						sub: "Content, analytics, CRM — the third-party services wired into the stack.",
						children: ["Services ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "& integrations."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Service",
							"Project / ID",
							"Status"
						],
						rows: [
							[
								"Sanity CMS",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-xs",
									children: "k74pcbpp"
								}),
								"dataset production · org ouqdj95oz"
							],
							[
								"Segment",
								"write key hardcoded in src/lib/segment.ts",
								"sitewide analytics — key value never shown"
							],
							[
								"HubSpot",
								"portal 22009185 (Pan Labs)",
								"live chat flows + CRM; chat management cron replies as his assistant"
							],
							[
								"PostHog",
								"gated on VITE_POSTHOG_KEY",
								"instrumented but dormant until key is set"
							],
							[
								"formsubmit.co",
								"SPIIX signal + growth-ladders leads",
								"emails steve@stevepeeleii.com directly"
							]
						].map((r) => [
							r[0],
							r[1],
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: typeof r[2] === "string" && r[2].includes("dormant") ? "Deferred" : "Live" })
						])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Detail: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/architecture/analytics"
							}),
							" and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: "/scaffolding/architecture/data-flows"
							}),
							"."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
						n: "05",
						sub: "Registrar, records, and the subdomain rule.",
						children: ["Domains & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "DNS."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
						title: "Subdomain map",
						children: SUBDOMAIN_DIAGRAM
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
						head: [
							"Host",
							"Type",
							"Value",
							"Registrar"
						],
						rows: [
							[
								"@",
								"A",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-xs",
									children: "76.76.21.21"
								}),
								"GoDaddy (stevepeeleii.com zone)"
							],
							[
								"www",
								"CNAME",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-xs",
									children: "cname.vercel-dns.com"
								}),
								"GoDaddy"
							],
							[
								"hi",
								"CNAME",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-xs",
									children: "cname.vercel-dns.com"
								}),
								"GoDaddy"
							],
							[
								"signalsbyspii.com @",
								"302 redirect",
								"→ https://stevepeeleii.com/spiix",
								"IONOS (forwarding rule)"
							]
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "06",
					sub: "Where credentials live. This table lists locations, never values.",
					children: ["Secret ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "locations."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"Location",
						"What lives there",
						"Notes"
					],
					rows: SECRET_ROWS.map((r) => [
						r[0],
						r[1],
						r[2]
					])
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionHead, {
					n: "07",
					sub: "Connected accounts Muse can operate — and their quirks.",
					children: ["Connector ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "inventory."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocTable, {
					head: [
						"Connector",
						"Use",
						"Notes"
					],
					rows: CONNECTOR_ROWS.map((r) => [
						r[0],
						r[1],
						r[2]
					])
				})]
			})
		]
	});
}
//#endregion
export { InfrastructurePage as component };
