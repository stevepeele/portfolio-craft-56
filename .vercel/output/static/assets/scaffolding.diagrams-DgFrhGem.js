import{t as e}from"./jsx-runtime-NZYk81nU.js";import{a as t,i as n,t as r}from"./scaffolding-shell-CV_JGGDL.js";var i=e(),a=`                          ┌─────────────────────────────┐
                          │      stevepeeleii.com       │
                          │   TanStack Start · Vercel   │
                          │  portfolio-craft-56 (main)  │
                          └──────┬──────────────┬───────┘
                                 │              │
              ┌──────────────────┘              └──────────────────┐
              │                                                   │
   ┌──────────▼──────────┐                           ┌───────────▼───────────┐
   │   Sanity CMS        │                           │   Supabase (dardo)    │
   │   k74pcbpp / prod   │                           │   sddcdfpgbgawoywup   │
   │   blog + content    │                           │   auth + lead tables  │
   └─────────────────────┘                           └───────────┬───────────┘
                                                                │
              ┌──────────────────┬──────────────┬────────────────┼───────────────┐
              │                  │              │                │               │
   ┌──────────▼───────┐ ┌────────▼────────┐ ┌───▼──────────┐ ┌──▼───────────┐ ┌─▼──────────────┐
   │ Mission Control  │ │ Local Growth Fix│ │  9 v2 apps   │ │    Vault     │ │ Sozo Loveland  │
   │ missioncontrol.  │ │  ops app        │ │ StagePlot AI │ │ vault.       │ │ sozo-loveland  │
   │ stevepeeleii.com │ │ (Vercel)        │ │ Profolio …   │ │ stevepeeleii │ │ (Vercel)       │
   └──────────────────┘ └─────────────────┘ │ GigSplit …   │ │ .com         │ └────────────────┘
                                           └──────────────┘ └────────────────┘
   Shared services (all properties): Segment analytics · Slack #deploys alerts
   · Linear (P-PLX-8 + per-app projects) · GitHub stevepeele`,o=`  Supabase project "dardo" (sddcdfpgbgawoywupmvz, us-east-1)
  Free tier → 2-project limit → MULTIPLE APPS SHARE THIS PROJECT

  ┌──────────────────────────────────────────────────────────┐
  │ auth.users                                               │
  │  └─ Mission Control: steve@stevepeeleii.com only          │
  │  └─ per-app sign up/login (each v2 app ships auth)        │
  ├──────────────────────────────────────────────────────────┤
  │ lead tables                                              │
  │  ├─ growth-ladders signups (main site /growth-ladders)    │
  │  ├─ SPIIX signal submissions (service-only records)       │
  │  └─ per-app data (each app's own tables, same project)   │
  ├──────────────────────────────────────────────────────────┤
  │ service-only tables                                      │
  │  └─ AI access-denial state (SPIIX pathway recommender)    │
  │     — persists across restarts, no visitor data stored    │
  └──────────────────────────────────────────────────────────┘

  Client wiring: src/integrations/supabase/ (main site)
  Server keys: SUPABASE_SERVICE_ROLE_KEY — Vercel env, server-only, never in bundle`,s=`  MAIN SITE
  ─────────
  stevepeele/portfolio-craft-56 (GitHub, main)
      │ push  (via connector push_files API — plain git push has no creds on VM)
      ▼
  Vercel — GitHub integration (connected 2026-10-14)
      │ build: bun run build → .vercel/output
      ▼
  Production: stevepeeleii.com · www · hi

  APPS
  ────
  per-app GitHub repo (main) → Vercel project → auto-deploy on push
  (where connected; some apps deploy via Vercel dashboard)

  CAPS & GOTCHAS
  ──────────────
  • 402 api-deployments-free-per-day: 100 deploys/day cap — retry next day
  • Redeploy rebuilds the SAME commit — push to ship new code
  • Binary assets (og-image.jpg) can't push via connector API — use GitHub web UI
  • package-lock.json excluded from connector pushes (size limit)`,c=`  /contact, /spiix/signal, /growth-ladders (visitor fills form)
                        │
            ┌───────────┴────────────┐
            ▼                        ▼
      formsubmit.co            Supabase (dardo)
      → steve@stevepeeleii.com  → lead tables
      (SPIIX "Get the signal")  (growth-ladders signups)

  NOTE: the HubSpot form/workflow path was killed by his "stop." (2026-10-09).
  Lead delivery is direct email + Supabase — no HubSpot routing.`,l=`  Page view / CTA click / form interaction
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
     Segment     HubSpot     PostHog
  (hardcoded   (portal     (deferred —
   write key,   22009185,   active only if
   __root.tsx)  chat+CRM)   VITE_POSTHOG_KEY set)

  Segment: initSegment + segmentPage on every client-side navigation
           track() on CTA events — see /scaffolding/architecture/analytics`,u=`  Steve edits at stevepeeleii.com/studio (Sanity Studio, /studio/$ wildcard)
      │  CORS: stevepeeleii.com + www.stevepeeleii.com, credentials allowed
      ▼
  Sanity API — project k74pcbpp, dataset production (GROQ, CDN images)
      │
      ▼
  Site fetches at request time (SSR) → /blog, /blog/:slug

  Every post: hero image + supporting visuals (his standing order).
  Posts end with "A note from the author" card + Related reading.`;function d(){return(0,i.jsxs)(n,{path:`/scaffolding/diagrams`,eyebrow:`Scaffolding / Diagrams`,title:(0,i.jsxs)(i.Fragment,{children:[`How it all `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`fits together.`})]}),intro:`Topology, data maps, pipelines, and flows across the portfolio. ASCII on purpose — readable in any terminal, version-controlled like code.`,updated:`2026-10-14`,children:[(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`01`,sub:`Main site, apps, shared backend, and shared services in one view.`,children:[`Portfolio `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`topology.`})]}),(0,i.jsx)(r,{children:a})]}),(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`02`,sub:`One Supabase project backs many apps — the free-tier 2-project limit made sharing the architecture.`,children:[`Supabase `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`data map.`})]}),(0,i.jsx)(r,{children:o})]}),(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`03`,sub:`GitHub → Vercel for the main site and every app.`,children:[`Deploy `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`pipeline.`})]}),(0,i.jsx)(r,{children:s})]}),(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`04`,sub:`Where visitor data goes when someone reaches out.`,children:[`Lead capture `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`flows.`})]}),(0,i.jsx)(r,{children:c})]}),(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`05`,sub:`Every tracked event fans out to three destinations.`,children:[`Analytics `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`fan-out.`})]}),(0,i.jsx)(r,{children:l})]}),(0,i.jsxs)(`section`,{className:`space-y-6`,children:[(0,i.jsxs)(t,{n:`06`,sub:`Sanity Studio → API → SSR pages.`,children:[`Blog `,(0,i.jsx)(`span`,{className:`text-gradient`,children:`publishing flow.`})]}),(0,i.jsx)(r,{children:u})]})]})}export{d as component};