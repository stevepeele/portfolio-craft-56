import { a as stringType, r as numberType } from "../_libs/zod.mjs";
import { n as signalRequestSchema } from "./spiix-access-ByHwTHNp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-leads-B56Dv5M_.js
var signalSubmissionSchema = signalRequestSchema.extend({
	id: stringType().uuid(),
	pageUrl: stringType().url().max(2048),
	pageName: stringType().trim().min(1).max(200),
	honeypot: stringType().max(200).optional().default(""),
	formStartedAt: numberType().int().positive().optional()
});
var formsubmitSignalEndpoint = "https://formsubmit.co/ajax/3d3ff26bdc6ac727ee48ee558c9efc12";
var signalAutoresponse = [
	"You're in — Get the Signal is open:",
	"https://stevepeeleii.com/spiix/signal",
	"",
	"Eight chapters, worked examples, illustrated frameworks, PDF included.",
	"Define the measure, read the constraint, choose the intervention, check the result.",
	"",
	"Your access is saved on the browser where you signed up. If you want to talk",
	"through what the framework says about your number, reply here — it comes straight to me.",
	"",
	"— Steve Peele II"
].join("\n");
function formsubmitSignalPayload(input) {
	const data = signalSubmissionSchema.parse(input);
	return {
		name: data.name,
		email: data.email,
		company: data.company,
		role: data.role,
		_subject: "New SPIIX Signal request",
		_template: "table",
		_autoresponse: signalAutoresponse
	};
}
async function deliverSignalToFormsubmit(input) {
	const payload = JSON.stringify(formsubmitSignalPayload(input));
	for (let attempt = 0; attempt < 2; attempt++) try {
		const response = await fetch(formsubmitSignalEndpoint, {
			method: "POST",
			body: payload,
			keepalive: true,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			}
		});
		if (response.ok) {
			const result = await response.json().catch(() => null);
			if (result && typeof result === "object" && "success" in result && (result.success === false || result.success === "false")) continue;
			return true;
		}
	} catch {}
	return false;
}
//#endregion
export { formsubmitSignalEndpoint as n, signalSubmissionSchema as r, deliverSignalToFormsubmit as t };
