import { a as stringType, i as objectType, n as enumType, r as numberType, t as arrayType } from "../_libs/zod.mjs";
import "./spiix-leads-B56Dv5M_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/growth-ladders-leads-BGIUflfm.js
var rungs = [
	"signal",
	"strategy",
	"systems",
	"scale"
];
var diagnosticItems = [
	{
		rung: "signal",
		text: "For each metric on our main dashboard, we can name the last decision it changed."
	},
	{
		rung: "signal",
		text: "Marketing, sales, and finance report the same count for the same stage."
	},
	{
		rung: "strategy",
		text: "We can name the one constraint limiting useful output today, with evidence."
	},
	{
		rung: "strategy",
		text: "Our current priority has one owner, one metric, and a written stop rule."
	},
	{
		rung: "systems",
		text: "Every handoff has written acceptance criteria, a receiver, and a clock."
	},
	{
		rung: "systems",
		text: "Our critical workflow has a runbook a second operator has run end to end."
	},
	{
		rung: "scale",
		text: "We expand spend in bounded, reversible steps, not in one big commitment."
	},
	{
		rung: "scale",
		text: "A decision ledger records what we changed and what would reverse it."
	}
];
function rungTotals(scores) {
	const totals = {
		signal: 0,
		strategy: 0,
		systems: 0,
		scale: 0
	};
	diagnosticItems.forEach((item, i) => {
		totals[item.rung] += scores[i] ?? 0;
	});
	return totals;
}
/** Lowest total wins; ties go to the lower rung (lowest broken dependency). */
function weakestRung(scores) {
	const totals = rungTotals(scores);
	let weakest = "signal";
	for (const r of rungs) if (totals[r] < totals[weakest]) weakest = r;
	return weakest;
}
var growthLadderSignupSchema = objectType({
	id: stringType().uuid(),
	name: stringType().trim().min(2).max(120),
	email: stringType().trim().email().max(254),
	company: stringType().trim().min(1).max(160),
	role: stringType().trim().min(1).max(160),
	weakestRung: enumType(rungs).nullable(),
	scores: arrayType(numberType().int().min(0).max(2)).max(8).nullable(),
	honeypot: stringType().max(200).optional().default(""),
	formStartedAt: numberType().int().positive().optional()
});
var growthLaddersAutoresponse = [
	"Here's your copy — Growth Ladders, Operators Edition (PDF):",
	"https://stevepeeleii.com/growth-ladders-operators-edition.pdf",
	"",
	"The full SPIIX body of work. If you ran the diagnostic, start with your weakest rung.",
	"",
	"Questions about what it means for your team? Reply here — it comes straight to me.",
	"",
	"— Steve Peele II"
].join("\n");
function growthLadderPayload(input) {
	const d = growthLadderSignupSchema.parse(input);
	return {
		name: d.name,
		email: d.email,
		company: d.company,
		role: d.role,
		weakest_rung: d.weakestRung ?? "not taken",
		_subject: "New Growth Ladders signup",
		_template: "table",
		_autoresponse: growthLaddersAutoresponse
	};
}
async function deliverGrowthLadderSignup(input) {
	const body = JSON.stringify(growthLadderPayload(input));
	for (let attempt = 0; attempt < 2; attempt++) try {
		if ((await fetch("https://formsubmit.co/ajax/3d3ff26bdc6ac727ee48ee558c9efc12", {
			method: "POST",
			body,
			keepalive: true,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			}
		})).ok) return true;
	} catch {}
	return false;
}
//#endregion
export { weakestRung as i, diagnosticItems as n, growthLadderSignupSchema as r, deliverGrowthLadderSignup as t };
