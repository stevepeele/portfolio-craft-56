import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { r as signalSubmissionSchema } from "./spiix-leads-B56Dv5M_.mjs";
import { a as setResponseHeader } from "./request-response-BhtOCnD0.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { t as serverSpamCheck } from "./spam-guard.server-CbIu4pvK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-leads.functions-Du4YrgjX.js
var recordSignalSubmission_createServerFn_handler = createServerRpc({
	id: "9b9e82f89af2167e59409007284abc757f66362bc15c2d49c1cce52d7aa45503",
	name: "recordSignalSubmission",
	filename: "src/lib/spiix-leads.functions.ts"
}, (opts) => recordSignalSubmission.__executeServer(opts));
var recordSignalSubmission = createServerFn({ method: "POST" }).inputValidator((input) => signalSubmissionSchema.parse(input)).handler(recordSignalSubmission_createServerFn_handler, async ({ data }) => {
	setResponseHeader("Cache-Control", "no-store");
	if (serverSpamCheck(data, "spiix-signal")) return { stored: false };
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("spiix_signal_submissions").upsert({
		id: data.id,
		name: data.name,
		email: data.email,
		company: data.company,
		role: data.role,
		page_url: data.pageUrl,
		page_name: data.pageName
	}, {
		onConflict: "id",
		ignoreDuplicates: true
	});
	if (error) {
		console.error("Signal record failed", error.code);
		return { stored: false };
	}
	return { stored: true };
});
//#endregion
export { recordSignalSubmission_createServerFn_handler };
