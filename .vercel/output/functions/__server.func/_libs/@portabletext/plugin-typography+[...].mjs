import { $ as isActiveDecorator, J as getSelectedSpans, Qt as require_jsx_runtime, St as getPathSubSchema, Yt as require_compiler_runtime } from "./editor+[...].mjs";
import { i as defineTextTransformRule, n as InputRulePlugin } from "./plugin-character-pair-decorator+[...].mjs";
//#region node_modules/@portabletext/plugin-typography/dist/index.js
var import_compiler_runtime = require_compiler_runtime();
var import_jsx_runtime = require_jsx_runtime();
/**
* @public
* Create an `InputRuleGuard` that can prevent the rule from running inside
* certain decorators.
*
* @example
* ```tsx
* const guard = createDecoratorGuard({
*  decorators: ({context}) => context.schema.decorators.flatMap((decorator) => decorator.name === 'code' ? [] : [decorator.name]),
* })
*
* <TypographyPlugin guard={guard} />
* ```
*/
function createDecoratorGuard(config) {
	return ({ snapshot, event }) => {
		let subSchema = getPathSubSchema(snapshot, event.focusBlock.path), allowedDecorators = config.decorators({ context: { schema: subSchema } }), decorators = subSchema.decorators.flatMap((decorator) => allowedDecorators.includes(decorator.name) ? [] : [decorator.name]);
		if (decorators.length === 0) return !0;
		let matchedSpans = event.matches.flatMap((match) => getSelectedSpans({
			...snapshot,
			context: {
				...snapshot.context,
				selection: match.selection
			}
		})), preventInputRule = !1;
		for (let decorator of decorators) {
			if (isActiveDecorator(decorator)(snapshot)) {
				preventInputRule = !0;
				break;
			}
			if (matchedSpans.some((span) => span.node.marks?.includes(decorator))) {
				preventInputRule = !0;
				break;
			}
		}
		return !preventInputRule;
	};
}
/**
* @public
*/
var emDashRule = defineTextTransformRule({
	on: /--/,
	transform: () => "—"
});
var ellipsisRule = defineTextTransformRule({
	on: /\.\.\./,
	transform: () => "…"
});
var openingDoubleQuoteRule = defineTextTransformRule({
	on: RegExp("(?:^|(?<=[\\s{[(<'\"\\u2018\\u201C]))\"", "g"),
	transform: () => "“"
});
var closingDoubleQuoteRule = defineTextTransformRule({
	on: /"/g,
	transform: () => "”"
});
var openingSingleQuoteRule = defineTextTransformRule({
	on: RegExp("(?:^|(?<=[\\s{[(<'\"\\u2018\\u201C]))'", "g"),
	transform: () => "‘"
});
var closingSingleQuoteRule = defineTextTransformRule({
	on: /'/g,
	transform: () => "’"
});
var leftArrowRule = defineTextTransformRule({
	on: /<-/,
	transform: () => "←"
});
var rightArrowRule = defineTextTransformRule({
	on: /->/,
	transform: () => "→"
});
var copyrightRule = defineTextTransformRule({
	on: /\(c\)/,
	transform: () => "©"
});
var servicemarkRule = defineTextTransformRule({
	on: /\(sm\)/,
	transform: () => "℠"
});
var trademarkRule = defineTextTransformRule({
	on: /\(tm\)/,
	transform: () => "™"
});
var registeredTrademarkRule = defineTextTransformRule({
	on: /\(r\)/,
	transform: () => "®"
});
var oneHalfRule = defineTextTransformRule({
	on: /(?:^|\s)(?<fraction>1\/2)\s/,
	transform: { fraction: () => "½" }
});
var plusMinusRule = defineTextTransformRule({
	on: /\+\/-/,
	transform: () => "±"
});
var notEqualRule = defineTextTransformRule({
	on: /!=/,
	transform: () => "≠"
});
var laquoRule = defineTextTransformRule({
	on: /<</,
	transform: () => "«"
});
var raquoRule = defineTextTransformRule({
	on: />>/,
	transform: () => "»"
});
var multiplicationRule = defineTextTransformRule({
	on: /\d+\s?(?<operator>[*x])\s?\d+/,
	transform: { operator: () => "×" }
});
var superscriptTwoRule = defineTextTransformRule({
	on: /\^2/,
	transform: () => "²"
});
var superscriptThreeRule = defineTextTransformRule({
	on: /\^3/,
	transform: () => "³"
});
var oneQuarterRule = defineTextTransformRule({
	on: /(?:^|\s)(?<fraction>1\/4)\s/,
	transform: { fraction: () => "¼" }
});
var threeQuartersRule = defineTextTransformRule({
	on: /(?:^|\s)(?<fraction>3\/4)\s/,
	transform: { fraction: () => "¾" }
});
var defaultRuleConfig = [
	{
		name: "emDash",
		rule: emDashRule,
		state: "on"
	},
	{
		name: "ellipsis",
		rule: ellipsisRule,
		state: "on"
	},
	{
		name: "openingDoubleQuote",
		rule: openingDoubleQuoteRule,
		state: "on"
	},
	{
		name: "closingDoubleQuote",
		rule: closingDoubleQuoteRule,
		state: "on"
	},
	{
		name: "openingSingleQuote",
		rule: openingSingleQuoteRule,
		state: "on"
	},
	{
		name: "closingSingleQuote",
		rule: closingSingleQuoteRule,
		state: "on"
	},
	{
		name: "leftArrow",
		rule: leftArrowRule,
		state: "on"
	},
	{
		name: "rightArrow",
		rule: rightArrowRule,
		state: "on"
	},
	{
		name: "copyright",
		rule: copyrightRule,
		state: "on"
	},
	{
		name: "trademark",
		rule: trademarkRule,
		state: "on"
	},
	{
		name: "servicemark",
		rule: servicemarkRule,
		state: "on"
	},
	{
		name: "registeredTrademark",
		rule: registeredTrademarkRule,
		state: "on"
	},
	{
		name: "oneHalf",
		rule: oneHalfRule,
		state: "off"
	},
	{
		name: "plusMinus",
		rule: plusMinusRule,
		state: "off"
	},
	{
		name: "laquo",
		rule: laquoRule,
		state: "off"
	},
	{
		name: "notEqual",
		rule: notEqualRule,
		state: "off"
	},
	{
		name: "raquo",
		rule: raquoRule,
		state: "off"
	},
	{
		name: "multiplication",
		rule: multiplicationRule,
		state: "off"
	},
	{
		name: "superscriptTwo",
		rule: superscriptTwoRule,
		state: "off"
	},
	{
		name: "superscriptThree",
		rule: superscriptThreeRule,
		state: "off"
	},
	{
		name: "oneQuarter",
		rule: oneQuarterRule,
		state: "off"
	},
	{
		name: "threeQuarters",
		rule: threeQuartersRule,
		state: "off"
	}
];
/**
* @public
*/
function TypographyPlugin(props) {
	let $ = (0, import_compiler_runtime.c)(13), { preset: t0, enable: t1, disable: t2, guard } = props, preset = t0 === void 0 ? "default" : t0, t3;
	$[0] === t1 ? t3 = $[1] : (t3 = t1 === void 0 ? [] : t1, $[0] = t1, $[1] = t3);
	let enable = t3, t4;
	$[2] === t2 ? t4 = $[3] : (t4 = t2 === void 0 ? [] : t2, $[2] = t2, $[3] = t4);
	let disable = t4, enabledRules;
	if ($[4] !== disable || $[5] !== enable || $[6] !== preset) {
		if (enabledRules = /* @__PURE__ */ new Set(), preset === "all") for (let rule of defaultRuleConfig) enabledRules.add(rule.name);
		else if (preset === "default") for (let rule_0 of defaultRuleConfig) rule_0.state === "on" && enabledRules.add(rule_0.name);
		for (let ruleName of enable) enabledRules.add(ruleName);
		for (let ruleName_0 of disable) enabledRules.delete(ruleName_0);
		$[4] = disable, $[5] = enable, $[6] = preset, $[7] = enabledRules;
	} else enabledRules = $[7];
	let t5;
	$[8] !== enabledRules || $[9] !== guard ? (t5 = defaultRuleConfig.flatMap((rule_1) => enabledRules.has(rule_1.name) ? [{
		...rule_1.rule,
		guard: guard ?? _temp
	}] : []), $[8] = enabledRules, $[9] = guard, $[10] = t5) : t5 = $[10];
	let configuredInputRules = t5, t6;
	return $[11] === configuredInputRules ? t6 = $[12] : (t6 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputRulePlugin, { rules: configuredInputRules }), $[11] = configuredInputRules, $[12] = t6), t6;
}
function _temp() {
	return !0;
}
//#endregion
export { createDecoratorGuard as n, TypographyPlugin as t };
