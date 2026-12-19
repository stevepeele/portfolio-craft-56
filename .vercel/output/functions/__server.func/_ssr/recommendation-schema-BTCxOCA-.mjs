import { a as stringType, i as objectType, n as enumType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/recommendation-schema-BTCxOCA-.js
var challengeSchema = objectType({ challenge: stringType().trim().min(30, "Add a little more context — at least 30 characters.").max(4e3, "Keep your challenge under 4,000 characters.") });
var recommendationSchema = objectType({
	pathway: enumType([
		"gtm-audit",
		"fractional-advisory",
		"elite-mentorship"
	]),
	headline: stringType(),
	rationale: stringType(),
	nextSteps: arrayType(stringType()),
	question: stringType()
}).strict();
//#endregion
export { recommendationSchema as n, challengeSchema as t };
