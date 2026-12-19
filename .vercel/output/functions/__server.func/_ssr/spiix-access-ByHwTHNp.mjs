import { a as stringType, i as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spiix-access-ByHwTHNp.js
var signalRequestSchema = objectType({
	name: stringType().trim().min(2, "Enter your name.").max(100),
	email: stringType().trim().email("Enter a valid email address.").max(254),
	company: stringType().trim().min(1, "Enter your company.").max(120),
	role: stringType().trim().min(1, "Enter your role.").max(100)
});
var spiixAccessKey = "spiix-monolith-access-v1";
function hasMonolithAccess() {
	try {
		return window.localStorage.getItem(spiixAccessKey) === "unlocked";
	} catch {
		return false;
	}
}
function unlockMonolith() {
	try {
		window.localStorage.setItem(spiixAccessKey, "unlocked");
		return true;
	} catch {
		return false;
	}
}
//#endregion
export { signalRequestSchema as n, unlockMonolith as r, hasMonolithAccess as t };
