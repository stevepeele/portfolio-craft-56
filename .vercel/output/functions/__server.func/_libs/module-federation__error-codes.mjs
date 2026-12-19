//#region node_modules/@module-federation/error-codes/dist/getShortErrorMsg.mjs
var getDocsUrl = (errorCode) => {
	return `View the docs to see how to solve: https://module-federation.io/guide/troubleshooting/${errorCode.split("-")[0].toLowerCase()}#${errorCode.toLowerCase()}`;
};
var getShortErrorMsg = (errorCode, errorDescMap, args, originalErrorMsg) => {
	const msg = [`${[errorDescMap[errorCode]]} #${errorCode}`];
	args && msg.push(`args: ${JSON.stringify(args)}`);
	msg.push(getDocsUrl(errorCode));
	originalErrorMsg && msg.push(`Original Error Message:\n ${originalErrorMsg}`);
	return msg.join("\n");
};
//#endregion
//#region node_modules/@module-federation/error-codes/dist/browser.mjs
function logAndReport(code, descMap, args, logger, originalErrorMsg, context) {
	return logger(getShortErrorMsg(code, descMap, args, originalErrorMsg));
}
//#endregion
//#region node_modules/@module-federation/error-codes/dist/error-codes.mjs
var RUNTIME_001 = "RUNTIME-001";
var RUNTIME_002 = "RUNTIME-002";
var RUNTIME_003 = "RUNTIME-003";
var RUNTIME_004 = "RUNTIME-004";
var RUNTIME_005 = "RUNTIME-005";
var RUNTIME_006 = "RUNTIME-006";
var RUNTIME_007 = "RUNTIME-007";
var RUNTIME_008 = "RUNTIME-008";
var RUNTIME_009 = "RUNTIME-009";
var RUNTIME_010 = "RUNTIME-010";
var RUNTIME_011 = "RUNTIME-011";
var RUNTIME_012 = "RUNTIME-012";
var RUNTIME_013 = "RUNTIME-013";
var RUNTIME_014 = "RUNTIME-014";
var RUNTIME_015 = "RUNTIME-015";
var TYPE_001 = "TYPE-001";
var BUILD_001 = "BUILD-001";
var BUILD_002 = "BUILD-002";
//#endregion
//#region node_modules/@module-federation/error-codes/dist/desc.mjs
var runtimeDescMap = {
	[RUNTIME_001]: "Failed to get remoteEntry exports.",
	[RUNTIME_002]: "The remote entry interface does not contain \"init\"",
	[RUNTIME_003]: "Failed to get manifest.",
	[RUNTIME_004]: "Failed to locate remote.",
	[RUNTIME_005]: "Invalid loadShareSync function call from bundler runtime",
	[RUNTIME_006]: "Invalid loadShareSync function call from runtime",
	[RUNTIME_007]: "Failed to get remote snapshot.",
	[RUNTIME_008]: "Failed to load script resources.",
	[RUNTIME_009]: "Please call createInstance first.",
	[RUNTIME_010]: "The name option cannot be changed after initialization. If you want to create a new instance with a different name, please use \"createInstance\" api.",
	[RUNTIME_011]: "The remoteEntry URL is missing from the remote snapshot.",
	[RUNTIME_012]: "The getter for the shared module is not a function. This may be caused by setting \"shared.import: false\" without the host providing the corresponding lib.",
	[RUNTIME_013]: "The manifest is not a valid Module Federation manifest.",
	[RUNTIME_014]: "The remote does not expose the requested module.",
	[RUNTIME_015]: "Remote container initialization failed."
};
var typeDescMap = { [TYPE_001]: "Failed to generate type declaration. Execute the below cmd to reproduce and fix the error." };
var buildDescMap = {
	[BUILD_001]: "Failed to find expose module.",
	[BUILD_002]: "PublicPath is required in prod mode."
};
({
	...runtimeDescMap,
	...typeDescMap,
	...buildDescMap
});
//#endregion
export { RUNTIME_004 as a, RUNTIME_007 as c, RUNTIME_011 as d, RUNTIME_013 as f, getShortErrorMsg as g, logAndReport as h, RUNTIME_003 as i, RUNTIME_008 as l, RUNTIME_015 as m, RUNTIME_001 as n, RUNTIME_005 as o, RUNTIME_014 as p, RUNTIME_002 as r, RUNTIME_006 as s, runtimeDescMap as t, RUNTIME_010 as u };
