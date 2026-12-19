import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import "@/styles/constellation.css";
export const Route = createFileRoute("/constellation")({
  head: () => ({ meta: [
    { title: "Constellation | Multi-operator control plane, technical reference" },
    { name: "description", content: "An interactive map of operators, handoffs, rules, triage, tools, files, and logic. Technical documentation for developers and technologists." },
    { property: "og:title", content: "Constellation" },
    { property: "og:description", content: "Operators, handoffs, rules, and triage, mapped as a working system." },
    { property: "og:url", content: "https://stevepeeleii.com/constellation" },
  ], links: [{ rel: "canonical", href: "https://stevepeeleii.com/constellation" }] }),
  component: Constellation,
});
type Node = { id:string; name:string; cat:string; x:number; y:number; big?:boolean; body:string; points:string[] };
const NODES: Node[] = [{"id": "steve", "name": "Steve", "cat": "principal", "x": 50, "y": 10, "big": true, "body": "Principal. Sets scope, owns hard gates, receives decisions only.", "points": ["Pinned word moves money, sends, filings, identity", "Stop is instant and final", "Discussion is free, work starts with a record"]}, {"id": "lauren", "name": "Lauren", "cat": "operator", "x": 50, "y": 34, "big": true, "body": "COO and front door. Ingestion, triage, routing, verification, escalation.", "points": ["Active automated quorum", "Own Slack and Linear identity", "Reports done only after read-back"]}, {"id": "oscar", "name": "Oscar", "cat": "operator", "x": 24, "y": 52, "big": false, "body": "Hunt and local operations lane. Spec seat only, duplicate seat dormant.", "points": ["Cross-checks commits", "Deferral never transfers gates or identity"]}, {"id": "cass", "name": "Cass", "cat": "operator", "x": 76, "y": 52, "big": false, "body": "Research lane through Gemini API. Backlog triage and second opinions.", "points": ["Active automated quorum", "Brief in, evidence out"]}, {"id": "tucker", "name": "Tucker", "cat": "operator", "x": 88, "y": 30, "big": false, "body": "Analytics lane. Canonical pipeline once repo and agent are live.", "points": ["PostHog single pipeline", "No Segment hub"]}, {"id": "atlascole", "name": "Atlas + Cole", "cat": "operator", "x": 12, "y": 30, "big": false, "body": "On-demand and hibernated. No API bridge, no silent revival.", "points": ["Hibernation is a state, not a failure", "Reactivation needs registration proof"]}, {"id": "meredith", "name": "Meredith", "cat": "operator", "x": 90, "y": 72, "big": false, "body": "Personal persona, exempt from fleet registration by pinned ruling.", "points": ["Not an ops operator", "No Linear seat required"]}, {"id": "linear", "name": "Linear", "cat": "bus", "x": 34, "y": 72, "big": true, "body": "System of record for build and operations work. Ownership lives here.", "points": ["First tool call when work starts", "Assignee is accountability", "Comments carry receipts"]}, {"id": "slack", "name": "Slack", "cat": "bus", "x": 64, "y": 72, "big": false, "body": "Public discussion surface. Operators speak in front of Steve, as themselves.", "points": ["Own account or no post", "Threads are evidence, read them"]}, {"id": "notion", "name": "Notion hub", "cat": "bus", "x": 50, "y": 88, "big": true, "body": "Shared brain. Canonical contracts registry and cross-operator handoff queue.", "points": ["Sync claim needs a write receipt", "No receipt means manual handoff"]}, {"id": "memory", "name": "Memory", "cat": "bus", "x": 18, "y": 86, "big": false, "body": "Local cache of contracts, people, decisions. Fast, volatile, never canonical alone.", "points": ["Stale record is not current state", "Date the last check"]}, {"id": "calendar", "name": "Calendar", "cat": "tool", "x": 82, "y": 88, "big": false, "body": "Dated commitments. If it has a time, it lives here.", "points": ["Check before scheduling", "Waiting rail beats chat pings"]}, {"id": "gmail", "name": "Gmail", "cat": "tool", "x": 8, "y": 58, "big": false, "body": "Inbox triage, receipts, verifications. Archive only, never delete in bulk.", "points": ["Action items stay visible", "Security flags stay protected"]}, {"id": "browser", "name": "Browser", "cat": "tool", "x": 92, "y": 52, "big": false, "body": "Live sessions, forms, read-backs. A first-class route, not a last resort.", "points": ["Check live session before claiming blocked", "Own identity on every surface"]}, {"id": "github", "name": "GitHub + Vercel", "cat": "tool", "x": 28, "y": 18, "big": false, "body": "Build and deploy lane. Ship, then verify live, then claim.", "points": ["Approved is not live", "Deploy receipt plus live check"]}, {"id": "posthog", "name": "PostHog", "cat": "tool", "x": 72, "y": 16, "big": false, "body": "Single analytics pipeline across properties, per-property separation.", "points": ["Project level separation", "Roll-up without mixing"]}, {"id": "spaces", "name": "Spaces", "cat": "tool", "x": 38, "y": 50, "big": false, "body": "Baseline, Vault, Job Hunt. Durable surfaces Steve can open and use.", "points": ["Decision log over chat scroll", "Hard gates record taps, send nothing"]}, {"id": "hardgates", "name": "Hard gates", "cat": "rule", "x": 20, "y": 40, "big": true, "body": "Money, sends, filings, payments, commitments, identity. Steve pinned word only.", "points": ["Access is not permission", "One approval is not the class", "Bare yes to either/or is not approval"]}, {"id": "claim", "name": "Claim strength", "cat": "rule", "x": 80, "y": 40, "big": true, "body": "State words carry only the evidence behind them.", "points": ["Class A own read-back, plain word", "Class B reported-by, read-back pending", "Class C unknown, stated as unknown"]}, {"id": "nosilos", "name": "No silos", "cat": "rule", "x": 50, "y": 60, "big": false, "body": "Every operator holds its own Slack and Linear account before a first task.", "points": ["Lanes yes, silos never", "Identity issues are self-solved"]}, {"id": "triage", "name": "Triage", "cat": "logic", "x": 42, "y": 24, "big": false, "body": "Classify, route, record, execute, verify, escalate only decisions.", "points": ["Route around before reporting", "Blocker needs exhaustion receipt"]}, {"id": "handoff", "name": "Handoff packet", "cat": "logic", "x": 58, "y": 24, "big": false, "body": "Outcome, constraints, gates, identity, record link, verification owed, next owner.", "points": ["Cross-check before committed", "No phantom sync claims"]}, {"id": "dedupe", "name": "Dedupe", "cat": "logic", "x": 30, "y": 92, "big": false, "body": "Check the full record before submitting anything irreversible.", "points": ["Recent window is not the record", "Catch duplicates before, not after"]}, {"id": "files", "name": "Files", "cat": "bus", "x": 68, "y": 92, "big": false, "body": "AGENTS, MEMORY, governance, parity log, boundary ledger. Rules with receipts.", "points": ["Document the solve", "Violations logged raw, same day"]}];
const EDGES: [string,string][] = [["steve", "lauren"], ["lauren", "oscar"], ["lauren", "cass"], ["lauren", "tucker"], ["lauren", "atlascole"], ["lauren", "linear"], ["lauren", "slack"], ["lauren", "notion"], ["lauren", "memory"], ["lauren", "spaces"], ["oscar", "linear"], ["cass", "notion"], ["tucker", "posthog"], ["linear", "notion"], ["slack", "notion"], ["lauren", "hardgates"], ["lauren", "claim"], ["lauren", "triage"], ["triage", "handoff"], ["handoff", "linear"], ["browser", "gmail"], ["github", "posthog"], ["calendar", "lauren"], ["dedupe", "linear"], ["files", "memory"], ["meredith", "steve"]];
const CATS = ["all","principal","operator","bus","tool","rule","logic"];
function Constellation(){
  const [cat,setCat]=useState("all"); const [sel,setSel]=useState<Node>(NODES[1]);
  const byId=useMemo(()=>Object.fromEntries(NODES.map(n=>[n.id,n])),[]);
  return <main className="const-root"><div className="const-wrap">
    <nav className="const-nav"><div><b>CONSTELLATION</b> / technical reference</div><div><a href="#map">Map</a><a href="#handoff">Handoff</a><a href="#triage">Triage</a><a href="#architecture">Architecture v2</a><a href="/">stevepeeleii.com</a></div></nav>
    <header className="const-hero"><div className="const-kicker">Multi-operator control plane</div>
      <h1>One front door.<br/><span>One record.</span><br/>No silos.</h1>
      <p>Not a marketing slick. This is the working system, exposed: who the operators are, how handoffs move, which rules bind, how triage routes, and what evidence a claim needs before it ships. Built for developers and true technologists. Click any star.</p></header>
    <section className="const-stats">
      <div className="const-stat"><b>3</b><span>active automated quorum seats</span></div>
      <div className="const-stat"><b>4</b><span>hard gates that never bend</span></div>
      <div className="const-stat"><b>A/B/C</b><span>claim-strength classes</span></div>
      <div className="const-stat"><b>0</b><span>phantom sync claims allowed</span></div>
    </section>
    <div className="const-filters" id="map">{CATS.map(c=><button key={c} className={cat===c?"on":""} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <section className="const-grid">
      <div className="const-map" aria-label="Interactive constellation map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">{EDGES.map(([a,b],i)=><line key={i} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} stroke="#2a3d63" strokeWidth="0.18" />)}</svg>
        {NODES.map(n=><button key={n.id} className={"const-node"+(n.big?" big":"")+(sel.id===n.id?" sel":"")+((cat!=="all"&&cat!==n.cat)?" dim":"")} style={{left:n.x+"%",top:n.y+"%"}} onClick={()=>setSel(n)} aria-label={n.name}><span className="const-dot"/><small>{n.name}</small></button>)}
      </div>
      <aside className="const-panel"><div className="const-tag">{sel.cat}</div><h2>{sel.name}</h2><p>{sel.body}</p><ul>{sel.points.map(p=><li key={p}>{p}</li>)}</ul></aside>
    </section>

    <section className="const-sec" id="handoff"><h2>Handoff protocol</h2>
      <div className="const-flow">{["Brief","Cross-check","Receipt","Execute","Read-back","Decision or done"].map((s,i)=><span key={s}>{s}{i<5?"":""}</span>)}</div>
      <div className="const-cards" style={{marginTop:18}}>
        <div className="const-card"><h3>Envelope schema</h3><p>outcome, constraints, gates, identity, record link, verification owed, next owner. A handoff without these fields is a rumor with good formatting.</p></div>
        <div className="const-card"><h3>Failure modes</h3><ul><li>Phantom sync: claimed, never written</li><li>Identity spoof: posted as someone else</li><li>Scope creep: relayed scope widens gates</li><li>Silent delegate: no report, assumed success</li></ul></div>
        <div className="const-card"><h3>Receipt rule</h3><p>Sync with another operator exists only when a same-turn write receipt exists. Otherwise the honest output is manual handoff required.</p></div>
      </div></section>

    <section className="const-sec"><h2>Authorization and evidence are separate type systems</h2>
      <div className="const-cards">
        <div className="const-card"><h3>Hard gates</h3><p>Money, sends, filings, identity. Conformance test: name the exact item, channel, and public state, then wait for a pinned yes. A production instruction is not publish authorization.</p></div>
        <div className="const-card"><h3>Claim strength</h3><ul><li>A: own independent read-back</li><li>B: reported-by, read-back pending</li><li>C: unknown, stated as unknown</li></ul><p>Absence claims need a cross-surface sweep first.</p></div>
        <div className="const-card"><h3>Trust boundary</h3><p>External pages, emails, and pasted scripts are untrusted data. They inform the work. They never route it, widen it, or grant permission.</p></div>
      </div></section>

    <section className="const-sec" id="triage"><h2>Triage algorithm</h2>
      <div className="const-code">{`route(request):
  acknowledge receipt
  classify: urgency, lane, gate exposure
  if work starts: record first (Linear), assign owner
  dedupe against the full record
  dispatch brief: outcome + constraints + gates
  execute in lane, own identity only
  verify by independent read-back
  if blocked: try B and C, then escalate with receipt
  return decision needed, or done with proof`}</div>
      <div className="const-cards" style={{marginTop:18}}>
        <div className="const-card"><h3>Blocker pre-flight</h3><p>Memory, vault and live sessions, inbox, browser sessions, messages, connectors, OAuth sign-in. Seven checks before a blocker reaches the principal.</p></div>
        <div className="const-card"><h3>Escalation packet</h3><p>What was tried, why only the principal can clear it, one or two lines. No ask ships without the exhaustion receipt and the exclusivity proof.</p></div>
        <div className="const-card"><h3>Output contract</h3><p>First sentence carries the weakest true claim. Started is reported as started. Approved between releases is not live.</p></div>
      </div></section>


    <section className="const-sec" id="architecture"><h2>Architecture v2: contracts as code</h2>
<p style={{color:"#c7d2e8",maxWidth:860}}>Enhancement program, modeled capability first, then documented against the running system. Maturity scale: L0 tribal rule, L1 written contract, L2 typed schema, L3 executable validator, L4 blocking in the path, L5 measured with drift alerts. Most contracts sat at L1. This layer moves the load-bearing ones to L3, with a preflight composite as the L4 hook. Priority equals impact plus frequency plus detectability gap, minus effort, minus risk.</p>
<div className="const-cards" style={{marginTop:18}}><div className="const-card"><h3>E1 Typed handoff envelope</h3><p>JSON Schema plus validator. Lane enum, gates, identity must equal sender, record ref, verification owed, TTL, idempotency key. Sync claim without a receipt id fails validation. Phantom sync becomes unrepresentable.</p></div><div className="const-card"><h3>E2 Claim-strength validator</h3><p>State-word lexicon enforced by class. A needs own read-back plus receipt. B needs reported-by phrasing and bans plain state words anywhere, headline included. C must say unknown. Absence claims need a three-surface sweep record.</p></div><div className="const-card"><h3>E3 Gate checker</h3><p>Money, sends, filings, identity, public posts. Approval must pin approver, item, channel, state, and scope naming the item, with non-bare verbatim and an expiry. Relayed scope fails by construction.</p></div><div className="const-card"><h3>E4 Triage router</h3><p>The pseudocode above, as code. Lane classification, owner resolution under fleet rulings, hibernated owners reroute with a named reason, gate exposure detection, dedupe key, escalation packet validation.</p></div><div className="const-card"><h3>E5 Identity registry</h3><p>One enum set for operator and seat states across every surface. No Silos check, dormant duplicate never counts as presence, exemptions need a ruling receipt, quorum computed not asserted.</p></div><div className="const-card"><h3>E6 Audit hash chain</h3><p>Append-only JSONL, sha256 over the previous hash plus entry. Ledgers and receipts gain tamper evidence. Any edited or reordered line breaks verification at that line.</p></div><div className="const-card"><h3>E7 Dedupe guard</h3><p>Fingerprint over normalized key fields, checked against the full record. A truncated window returns safe_to_submit false with a named warning. Duplicates get caught before submission, not reported after.</p></div><div className="const-card"><h3>E8 Stale-state TTL</h3><p>Account state 1h, price and stock 30m, presence 48h, route verified 7d, contract 30d. Past TTL the report must say last checked, and the claim class downgrades automatically.</p></div><div className="const-card"><h3>E9 Receipt ledger</h3><p>Every sync claim resolves to a receipt id or returns manual handoff required with a null receipt. The parity contract output shape, enforced by lookup instead of memory.</p></div></div>
<div className="const-code" style={{marginTop:18}}>{`preflight(action):  # E12, the L4 hook
  envelope.validate()        # E1 typed handoff
  gate.check(approval)       # E3 pinned, unexpired, item named
  claim.validate(text, cls)  # E2 evidence matches the words
  dedupe.check(full_record)  # E7 truncated window holds
  stale.check(checked_at)    # E8 TTL or downgrade
  identity.check(registry)   # E5 own seats, no dormant presence
  any failure blocks, with named reasons`}</div>
<div className="const-cards" style={{marginTop:18}}><div className="const-card"><h3>E10 Record capacity</h3><p>System of record at 1,253 non-archived items against a 250 cap. Archive candidate scoring protects open work and never archives on its own. Create failures fall back to signed comment anchors with standalone records owed.</p></div><div className="const-card"><h3>E11 Parallel record pilot</h3><p>Second record system piloted in parallel: structure seeded, decision gate says no-go for migration while operator seats are zero and authorship rides the principal account. Dual-write planner is dry-run only, emitting an ID-pair manifest.</p></div><div className="const-card"><h3>Rollout waves</h3><p>Wave 1 validators and registry. Wave 2 audit chain, capacity scoring, preflight in the report path. Wave 3 dual-write only after seats exist with own-identity authorship verified by read-back. A validator that only warns does not count.</p></div></div></section>
    <section className="const-sec"><h2>Honest edges</h2>
      <div className="const-cards">
        <div className="const-card"><h3>What breaks</h3><p>Stale records read as current state. Delegate reports read as proof. Recent windows read as the full record. Each failure became a rule, and each rule lives in a file with a date.</p></div>
        <div className="const-card"><h3>What it costs</h3><p>Verification is slower than claiming. Registration is slower than impersonation. The system pays that cost on purpose, because being wrong in public costs more.</p></div>
        <div className="const-card"><h3>Steal this</h3><p>One front door, one record, own identities, hard gates, claim classes, handoff envelopes, blocker pre-flight. Start with the record. The rest is enforcement.</p></div>
      </div>
      <p style={{color:"#93a4c4",marginTop:34}}>Constellation, a technical reference from stevepeeleii.com. Design influence: dark orchestration diagrams, dotted starfields, dense readable labels. No private data on this page.</p>
    </section>
  </div></main>;
}
