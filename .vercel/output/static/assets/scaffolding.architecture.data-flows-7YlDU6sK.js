import{t as e}from"./link--nrMXf_P.js";import{t}from"./jsx-runtime-NZYk81nU.js";import{t as n}from"./arrow-left-xftAlavb.js";import{n as r,t as i}from"./site-footer-CsC8FSg1.js";var a=t();function o({children:e}){return(0,a.jsx)(`div`,{className:`panel overflow-x-auto p-5`,children:(0,a.jsx)(`pre`,{className:`font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre`,children:e})})}var s=`  /spiix/signal — "Get the signal" form
        │  (name, email, company, message)
        ▼
  src/lib/spiix-leads.ts
        │  validated server-side
        ├──► formsubmit.co → steve@stevepeeleii.com   (direct email, no HubSpot)
        └──► Supabase (dardo) → service-only submission record (one retry)`,c=`  /growth-ladders — signup / download form
        │
        ▼
  src/lib/growth-ladders-leads.ts + src/lib/growth-ladders.functions.ts
        │
        ├──► Supabase (dardo) → lead tables
        └──► FormSubmit JSON → steve@stevepeeleii.com (backup delivery)`,l=`  Visitor → /blog or /blog/:slug  (SSR)
        │
        ▼
  TanStack Start server function
        │  GROQ query via Sanity client
        ▼
  Sanity API — k74pcbpp / production
        │  (images via cdn.sanity.io)
        ▼
  Rendered HTML → visitor`,u=`  Steve → stevepeeleii.com/studio  (embedded Sanity Studio, /studio/$ wildcard)
        │  login: Google / GitHub / email
        │  CORS: stevepeeleii.com + www.stevepeeleii.com (credentials allowed)
        ▼
  Sanity API — mutations to k74pcbpp / production
        │
        ▼
  Published → live on next page request (no rebuild needed)`,d=`  Visitor → HubSpot live chat widget (portal 22009185)
        │
        ▼
  HubSpot Conversations inbox
        │
        ▼
  cron hubspot-chat-watch (every 15 min)
        │  replies as Steve's assistant (on-site facts only)
        └──► tricky threads → escalated to Steve with thread link`;function f(){return(0,a.jsxs)(`div`,{className:`min-h-screen overflow-x-clip`,children:[(0,a.jsx)(r,{}),(0,a.jsxs)(`main`,{children:[(0,a.jsx)(`section`,{className:`hero-surface border-b border-border/60`,children:(0,a.jsxs)(`div`,{className:`mx-auto max-w-4xl px-5 py-20`,children:[(0,a.jsxs)(e,{to:`/scaffolding/architecture`,className:`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,children:[(0,a.jsx)(n,{className:`size-4`}),` Architecture`]}),(0,a.jsx)(`p`,{className:`eyebrow mt-8`,children:`Scaffolding / Architecture / Data flows`}),(0,a.jsxs)(`h1`,{className:`mt-5 text-4xl font-bold sm:text-5xl`,children:[`Data `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`flows.`})]}),(0,a.jsx)(`p`,{className:`mt-6 max-w-2xl text-lg text-muted-foreground`,children:`Every path data takes through stevepeeleii.com — leads, content, analytics, chat. Unlisted and noindex.`})]})}),(0,a.jsxs)(`section`,{className:`mx-auto max-w-6xl space-y-6 px-5 py-20`,children:[(0,a.jsx)(`p`,{className:`eyebrow`,children:`01`}),(0,a.jsxs)(`h2`,{className:`text-3xl font-bold`,children:[`SPIIX signal `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`leads.`})]}),(0,a.jsx)(o,{children:s}),(0,a.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Lead delivery must never delay reading access — the Monolith stays available even if delivery fails.`})]}),(0,a.jsxs)(`section`,{className:`mx-auto max-w-6xl space-y-6 px-5 py-20`,children:[(0,a.jsx)(`p`,{className:`eyebrow`,children:`02`}),(0,a.jsxs)(`h2`,{className:`text-3xl font-bold`,children:[`Growth Ladders `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`signups.`})]}),(0,a.jsx)(o,{children:c})]}),(0,a.jsxs)(`section`,{className:`mx-auto max-w-6xl space-y-6 px-5 py-20`,children:[(0,a.jsx)(`p`,{className:`eyebrow`,children:`03`}),(0,a.jsxs)(`h2`,{className:`text-3xl font-bold`,children:[`Blog `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`read path.`})]}),(0,a.jsx)(o,{children:l})]}),(0,a.jsxs)(`section`,{className:`mx-auto max-w-6xl space-y-6 px-5 py-20`,children:[(0,a.jsx)(`p`,{className:`eyebrow`,children:`04`}),(0,a.jsxs)(`h2`,{className:`text-3xl font-bold`,children:[`Blog `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`write path.`})]}),(0,a.jsx)(o,{children:u})]}),(0,a.jsxs)(`section`,{className:`mx-auto max-w-4xl px-5 pb-24`,children:[(0,a.jsx)(`p`,{className:`eyebrow`,children:`05`}),(0,a.jsxs)(`h2`,{className:`text-3xl font-bold`,children:[`HubSpot `,(0,a.jsx)(`span`,{className:`text-gradient`,children:`chat.`})]}),(0,a.jsx)(o,{children:d})]})]}),(0,a.jsx)(i,{})]})}export{f as component};