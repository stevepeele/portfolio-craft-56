import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { r as growthLadderSignupSchema } from "./growth-ladders-leads-BGIUflfm.mjs";
import { a as setResponseHeader } from "./request-response-BhtOCnD0.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { t as serverSpamCheck } from "./spam-guard.server-CbIu4pvK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/growth-ladders.functions-kUcXUhJU.js
var recordGrowthLadderSignup_createServerFn_handler = createServerRpc({
	id: "a683ac100c7beeba1a837e627088f8b4b271a25b2dd2a96a01de43b3e19d9885",
	name: "recordGrowthLadderSignup",
	filename: "src/lib/growth-ladders.functions.ts"
}, (opts) => recordGrowthLadderSignup.__executeServer(opts));
var recordGrowthLadderSignup = createServerFn({ method: "POST" }).inputValidator((input) => growthLadderSignupSchema.parse(input)).handler(recordGrowthLadderSignup_createServerFn_handler, async ({ data }) => {
	setResponseHeader("Cache-Control", "no-store");
	if (serverSpamCheck(data, "growth-ladders")) return { stored: false };
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("growth_ladders_signups").upsert({
		id: data.id,
		name: data.name,
		email: data.email,
		company: data.company,
		role: data.role,
		weakest_rung: data.weakestRung,
		scores: data.scores
	}, {
		onConflict: "id",
		ignoreDuplicates: true
	});
	if (error) {
		console.error("Growth Ladders record failed", error.code);
		return { stored: false };
	}
	return { stored: true };
});
//#endregion
export { recordGrowthLadderSignup_createServerFn_handler };
