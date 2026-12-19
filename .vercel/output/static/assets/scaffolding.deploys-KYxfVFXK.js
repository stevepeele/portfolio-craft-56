import{t as e}from"./jsx-runtime-NZYk81nU.js";import{a as t,i as n,n as r,o as i,t as a}from"./scaffolding-shell-CV_JGGDL.js";import{t as o}from"./scaffolding-deploys-un2g4ADi.js";var s=e(),c=`  MAIN SITE
  stevepeele/portfolio-craft-56 (GitHub, main)
      │ push  (connector push_files API — plain git push has no creds on VM)
      ▼
  Vercel "stevepeeleii" — GitHub integration (connected 2026-10-14)
      │ build: bun run build → .vercel/output
      ▼
  Production: stevepeeleii.com · www · hi

  APPS
  per-app GitHub repo (main) → Vercel project → auto-deploy on push
  (where connected; some apps deploy via Vercel dashboard)

  ROLLBACK
  Vercel dashboard → Deployments → promote a previous READY deployment.
  DNS rollback: GoDaddy A records back to 185.158.133.1 (old Lovable IPs).`;function l(){let e=o;return(0,s.jsxs)(n,{path:`/scaffolding/deploys`,eyebrow:`Scaffolding / Deploys`,title:(0,s.jsxs)(s.Fragment,{children:[`What shipped, `,(0,s.jsx)(`span`,{className:`text-gradient`,children:`where.`})]}),intro:`The deploy pipeline plus the recent deploy log across the portfolio. Refreshed daily by the changelog updater — entries merge Vercel deployment state with the GitHub commits that triggered them.`,updated:e.generated_at.slice(0,10),children:[(0,s.jsxs)(`section`,{className:`space-y-6`,children:[(0,s.jsxs)(t,{n:`01`,sub:`GitHub → Vercel. Auto-deploy connected 2026-10-14.`,children:[`The `,(0,s.jsx)(`span`,{className:`text-gradient`,children:`pipeline.`})]}),(0,s.jsx)(a,{children:c}),(0,s.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,s.jsxs)(`div`,{className:`panel p-5`,children:[(0,s.jsx)(`p`,{className:`font-semibold`,children:`Main site`}),(0,s.jsx)(`p`,{className:`mt-2 text-sm text-muted-foreground`,children:e.pipeline.main_site})]}),(0,s.jsxs)(`div`,{className:`panel p-5`,children:[(0,s.jsx)(`p`,{className:`font-semibold`,children:`Apps`}),(0,s.jsx)(`p`,{className:`mt-2 text-sm text-muted-foreground`,children:e.pipeline.apps})]})]})]}),(0,s.jsxs)(`section`,{className:`space-y-6`,children:[(0,s.jsxs)(t,{n:`02`,sub:e.note,children:[`Recent `,(0,s.jsx)(`span`,{className:`text-gradient`,children:`deploys.`})]}),(0,s.jsx)(r,{head:[`Date`,`Project`,`Env`,`Status`,`Note`],rows:e.deploys.map(e=>[(0,s.jsx)(`code`,{className:`font-mono text-xs`,children:e.date}),e.project,e.env,(0,s.jsx)(i,{status:e.status}),(0,s.jsxs)(`span`,{children:[e.note,e.ref?(0,s.jsx)(`code`,{className:`ml-2 font-mono text-xs text-muted-foreground`,children:e.ref}):null]})])}),(0,s.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[`Generated `,e.generated_at,`. Statuses: READY = live in production · BLOCKED = deploy attempted but held (see note) · FAILED = build or deploy error.`]})]})]})}export{l as component};