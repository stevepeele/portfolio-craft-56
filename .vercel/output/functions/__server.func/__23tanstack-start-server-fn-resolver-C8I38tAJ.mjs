//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-C8I38tAJ.js
var manifest = {
	"9b9e82f89af2167e59409007284abc757f66362bc15c2d49c1cce52d7aa45503": {
		functionName: "recordSignalSubmission_createServerFn_handler",
		importer: () => import("./_ssr/spiix-leads.functions-Du4YrgjX.mjs")
	},
	"9fe1f0de33b098b867bddacc51fe03324687881be2457a1c99e9d80bac9879f9": {
		functionName: "getSpiixGuidance_createServerFn_handler",
		importer: () => import("./_ssr/spiix-guidance.functions-DpHE2nAu.mjs")
	},
	"a683ac100c7beeba1a837e627088f8b4b271a25b2dd2a96a01de43b3e19d9885": {
		functionName: "recordGrowthLadderSignup_createServerFn_handler",
		importer: () => import("./_ssr/growth-ladders.functions-kUcXUhJU.mjs")
	},
	"cffa70cd75c301e0c3349505b4761eb5b50c1429f1cd8bfa7a7f4c7ac2804d7f": {
		functionName: "fetchDraftPost_createServerFn_handler",
		importer: () => import("./_ssr/sanity-preview.functions-CLiSzKoW.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
