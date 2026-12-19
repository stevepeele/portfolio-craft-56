import { Ft as make, Lt as stringify, Mt as cleanupEfficiency, Pt as diff } from "./@portabletext/editor+[...].mjs";
//#region node_modules/@sanity/sdk/node_modules/@sanity/diff-patch/dist/index.js
var IS_DOTTABLE_RE$1 = /^[A-Za-z_][A-Za-z0-9_]*$/;
function pathToString$1(path) {
	return path.reduce((target, segment, i) => {
		if (Array.isArray(segment)) return `${target}[${segment.join(":")}]`;
		if (isKeyedObject$1(segment)) return `${target}[_key=="${segment._key}"]`;
		if (typeof segment == "number") return `${target}[${segment}]`;
		if (typeof segment == "string" && !IS_DOTTABLE_RE$1.test(segment)) return `${target}['${segment}']`;
		if (typeof segment == "string") return `${target}${i === 0 ? "" : "."}${segment}`;
		throw new Error(`Unsupported path segment "${segment}"`);
	}, "");
}
function isKeyedObject$1(obj) {
	return typeof obj == "object" && !!obj && "_key" in obj && typeof obj._key == "string";
}
var DiffError$1 = class extends Error {
	path;
	value;
	serializedPath;
	constructor(message, path, value) {
		const serializedPath = pathToString$1(path);
		super(`${message} (at '${serializedPath}')`), this.path = path, this.serializedPath = serializedPath, this.value = value;
	}
};
var idPattern$1 = /^[a-z0-9][a-z0-9_.-]+$/i;
var propPattern$1 = /^[a-zA-Z_][a-zA-Z0-9_-]*$/;
var propStartPattern$1 = /^[a-z_]/i;
function validateProperty$1(property, value, path) {
	if (!propStartPattern$1.test(property)) throw new DiffError$1("Keys must start with a letter (a-z)", path.concat(property), value);
	if (!propPattern$1.test(property)) throw new DiffError$1("Keys can only contain letters, numbers and underscores", path.concat(property), value);
	if (property === "_key" || property === "_ref" || property === "_type") {
		if (typeof value != "string") throw new DiffError$1("Keys must be strings", path.concat(property), value);
		if (!idPattern$1.test(value)) throw new DiffError$1("Invalid key - use less exotic characters", path.concat(property), value);
	}
	return property;
}
function difference(source, target) {
	if ("difference" in Set.prototype) return source.difference(target);
	const result = /* @__PURE__ */ new Set();
	for (const item of source) target.has(item) || result.add(item);
	return result;
}
function intersection(source, target) {
	if ("intersection" in Set.prototype) return source.intersection(target);
	const result = /* @__PURE__ */ new Set();
	for (const item of source) target.has(item) && result.add(item);
	return result;
}
var SYSTEM_KEYS = [
	"_id",
	"_type",
	"_createdAt",
	"_updatedAt",
	"_rev"
];
var DMP_MAX_STRING_SIZE = 1e6;
var DMP_MAX_STRING_LENGTH_CHANGE_RATIO = .4;
var DMP_MIN_SIZE_FOR_RATIO_CHECK = 1e4;
function diffValue(source, target, basePath = []) {
	return serializePatches(diffItem$1(source, target, basePath));
}
function diffItem$1(source, target, path = [], patches = []) {
	return source === target ? patches : typeof source == "string" && typeof target == "string" ? (diffString(source, target, path, patches), patches) : Array.isArray(source) && Array.isArray(target) ? (diffArray$1(source, target, path, patches), patches) : isRecord(source) && isRecord(target) ? (diffObject$1(source, target, path, patches), patches) : target === void 0 ? (patches.push({
		op: "unset",
		path
	}), patches) : (patches.push({
		op: "set",
		path,
		value: target
	}), patches);
}
function diffObject$1(source, target, path, patches) {
	const atRoot = path.length === 0, aKeys = Object.keys(source).filter(atRoot ? isNotIgnoredKey$1 : yes$1).map((key) => validateProperty$1(key, source[key], path)), aKeysLength = aKeys.length, bKeys = Object.keys(target).filter(atRoot ? isNotIgnoredKey$1 : yes$1).map((key) => validateProperty$1(key, target[key], path)), bKeysLength = bKeys.length;
	for (let i = 0; i < aKeysLength; i++) {
		const key = aKeys[i];
		key in target || patches.push({
			op: "unset",
			path: path.concat(key)
		});
	}
	for (let i = 0; i < bKeysLength; i++) {
		const key = bKeys[i];
		diffItem$1(source[key], target[key], path.concat([key]), patches);
	}
	return patches;
}
function diffArray$1(source, target, path, patches) {
	return isUniquelyKeyed$1(source) && isUniquelyKeyed$1(target) ? diffArrayByKey$1(source, target, path, patches) : diffArrayByIndex$1(source, target, path, patches);
}
function diffArrayByIndex$1(source, target, path, patches) {
	if (target.length > source.length && patches.push({
		op: "insert",
		position: "after",
		path: path.concat([-1]),
		items: target.slice(source.length).map(nullifyUndefined$1)
	}), target.length < source.length) {
		const isSingle = source.length - target.length === 1, unsetItems = source.slice(target.length);
		isUniquelyKeyed$1(unsetItems) ? patches.push(...unsetItems.map((item) => ({
			op: "unset",
			path: path.concat({ _key: item._key })
		}))) : patches.push({
			op: "unset",
			path: path.concat([isSingle ? target.length : [target.length, ""]])
		});
	}
	for (let i = 0; i < target.length; i++) if (Array.isArray(target[i])) throw new DiffError$1("Multi-dimensional arrays not supported", path.concat(i), target[i]);
	const overlapping = Math.min(source.length, target.length), segmentA = source.slice(0, overlapping), segmentB = target.slice(0, overlapping);
	for (let i = 0; i < segmentA.length; i++) diffItem$1(segmentA[i], nullifyUndefined$1(segmentB[i]), path.concat(i), patches);
	return patches;
}
function diffArrayByKey$1(source, target, path, patches) {
	const sourceItemsByKey = new Map(source.map((item) => [item._key, item])), targetItemsByKey = new Map(target.map((item) => [item._key, item])), sourceKeys = new Set(sourceItemsByKey.keys()), targetKeys = new Set(targetItemsByKey.keys()), keysRemovedFromSource = difference(sourceKeys, targetKeys), keysAddedToTarget = difference(targetKeys, sourceKeys), keysInBothArrays = intersection(sourceKeys, targetKeys), sourceKeysStillPresent = Array.from(difference(sourceKeys, keysRemovedFromSource)), targetKeysAlreadyPresent = Array.from(difference(targetKeys, keysAddedToTarget)), keyReorderOperations = [];
	for (let i = 0; i < keysInBothArrays.size; i++) {
		const keyAtPositionInSource = sourceKeysStillPresent[i], keyAtPositionInTarget = targetKeysAlreadyPresent[i];
		keyAtPositionInSource !== keyAtPositionInTarget && keyReorderOperations.push({
			sourceKey: keyAtPositionInSource,
			targetKey: keyAtPositionInTarget
		});
	}
	keyReorderOperations.length && patches.push({
		op: "reorder",
		path,
		snapshot: source,
		reorders: keyReorderOperations
	});
	for (const key of keysInBothArrays) diffItem$1(sourceItemsByKey.get(key), targetItemsByKey.get(key), [...path, { _key: key }], patches);
	for (const keyToRemove of keysRemovedFromSource) patches.push({
		op: "unset",
		path: [...path, { _key: keyToRemove }]
	});
	if (keysAddedToTarget.size) {
		let insertionAnchorKey, itemsPendingInsertion = [];
		const flushPendingInsertions = () => {
			itemsPendingInsertion.length && patches.push({
				op: "insert",
				...insertionAnchorKey ? {
					position: "after",
					path: [...path, { _key: insertionAnchorKey }]
				} : {
					position: "before",
					path: [...path, 0]
				},
				items: itemsPendingInsertion
			});
		};
		for (const key of targetKeys) keysAddedToTarget.has(key) ? itemsPendingInsertion.push(targetItemsByKey.get(key)) : keysInBothArrays.has(key) && (flushPendingInsertions(), insertionAnchorKey = key, itemsPendingInsertion = []);
		flushPendingInsertions();
	}
	return patches;
}
function shouldUseDiffMatchPatch(source, target) {
	const maxLength = Math.max(source.length, target.length);
	return maxLength > DMP_MAX_STRING_SIZE ? !1 : maxLength < DMP_MIN_SIZE_FOR_RATIO_CHECK ? !0 : !(Math.abs(target.length - source.length) / maxLength > DMP_MAX_STRING_LENGTH_CHANGE_RATIO);
}
function getDiffMatchPatch$1(source, target, path) {
	const last = path.at(-1);
	if (!(typeof last == "string" && last.startsWith("_")) && shouldUseDiffMatchPatch(source, target)) try {
		return {
			op: "diffMatchPatch",
			path,
			value: stringify(make(source, target))
		};
	} catch {
		return;
	}
}
function diffString(source, target, path, patches) {
	const dmp = getDiffMatchPatch$1(source, target, path);
	return patches.push(dmp ?? {
		op: "set",
		path,
		value: target
	}), patches;
}
function isNotIgnoredKey$1(key) {
	return SYSTEM_KEYS.indexOf(key) === -1;
}
function serializePatches(patches, curr) {
	const [patch, ...rest] = patches;
	if (!patch) return curr ? [curr] : [];
	switch (patch.op) {
		case "set":
		case "diffMatchPatch": {
			const emptyOp = { [patch.op]: {} };
			return curr ? patch.op in curr ? (Object.assign(curr[patch.op], { [pathToString$1(patch.path)]: patch.value }), serializePatches(rest, curr)) : [curr, ...serializePatches(patches, emptyOp)] : serializePatches(patches, emptyOp);
		}
		case "unset": {
			const emptyOp = { unset: [] };
			return curr ? "unset" in curr ? (curr.unset.push(pathToString$1(patch.path)), serializePatches(rest, curr)) : [curr, ...serializePatches(patches, emptyOp)] : serializePatches(patches, emptyOp);
		}
		case "insert": return curr ? [curr, ...serializePatches(patches)] : [{ insert: {
			[patch.position]: pathToString$1(patch.path),
			items: patch.items
		} }, ...serializePatches(rest)];
		case "reorder": {
			if (curr) return [curr, ...serializePatches(patches)];
			const tempKeyOperations = {};
			tempKeyOperations.set = {};
			for (const { sourceKey, targetKey } of patch.reorders) {
				const temporaryKey = `__temp_reorder_${sourceKey}__`, finalContentForThisPosition = patch.snapshot[getIndexForKey(patch.snapshot, targetKey)];
				Object.assign(tempKeyOperations.set, { [pathToString$1([...patch.path, { _key: sourceKey }])]: {
					...finalContentForThisPosition,
					_key: temporaryKey
				} });
			}
			const finalKeyOperations = {};
			finalKeyOperations.set = {};
			for (const { sourceKey, targetKey } of patch.reorders) {
				const temporaryKey = `__temp_reorder_${sourceKey}__`;
				Object.assign(finalKeyOperations.set, { [pathToString$1([
					...patch.path,
					{ _key: temporaryKey },
					"_key"
				])]: targetKey });
			}
			return [
				tempKeyOperations,
				finalKeyOperations,
				...serializePatches(rest)
			];
		}
		default: return [];
	}
}
function isUniquelyKeyed$1(arr) {
	const seenKeys = /* @__PURE__ */ new Set();
	for (const item of arr) {
		if (!isKeyedObject$1(item) || seenKeys.has(item._key)) return !1;
		seenKeys.add(item._key);
	}
	return !0;
}
var keyToIndexCache = /* @__PURE__ */ new WeakMap();
function getIndexForKey(keyedArray, targetKey) {
	const cachedMapping = keyToIndexCache.get(keyedArray);
	if (cachedMapping) return cachedMapping[targetKey];
	const keyToIndexMapping = keyedArray.reduce((mapping, { _key }, arrayIndex) => (mapping[_key] = arrayIndex, mapping), {});
	return keyToIndexCache.set(keyedArray, keyToIndexMapping), keyToIndexMapping[targetKey];
}
function isRecord(value) {
	return typeof value == "object" && !!value && !Array.isArray(value);
}
function nullifyUndefined$1(item) {
	return item === void 0 ? null : item;
}
function yes$1(_) {
	return !0;
}
//#endregion
//#region node_modules/@sanity/diff-patch/dist/index.js
var IS_DOTTABLE_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
function pathToString(path) {
	return path.reduce((target, segment, i) => {
		if (Array.isArray(segment)) return `${target}[${segment.join(":")}]`;
		if (isKeyedObject(segment)) return `${target}[_key=="${segment._key}"]`;
		if (typeof segment == "number") return `${target}[${segment}]`;
		if (typeof segment == "string" && !IS_DOTTABLE_RE.test(segment)) return `${target}['${segment}']`;
		if (typeof segment == "string") return `${target}${i === 0 ? "" : "."}${segment}`;
		throw new Error(`Unsupported path segment "${segment}"`);
	}, "");
}
function isKeyedObject(obj) {
	return typeof obj == "object" && typeof obj._key == "string";
}
var DiffError = class extends Error {
	path;
	value;
	serializedPath;
	constructor(message, path, value) {
		const serializedPath = pathToString(path);
		super(`${message} (at '${serializedPath}')`), this.path = path, this.serializedPath = serializedPath, this.value = value;
	}
};
var idPattern = /^[a-z0-9][a-z0-9_.-]+$/i;
var propPattern = /^[a-zA-Z_][a-zA-Z0-9_-]*$/;
var propStartPattern = /^[a-z_]/i;
function validateProperty(property, value, path) {
	if (!propStartPattern.test(property)) throw new DiffError("Keys must start with a letter (a-z)", path.concat(property), value);
	if (!propPattern.test(property)) throw new DiffError("Keys can only contain letters, numbers and underscores", path.concat(property), value);
	if (property === "_key" || property === "_ref" || property === "_type") {
		if (typeof value != "string") throw new DiffError("Keys must be strings", path.concat(property), value);
		if (!idPattern.test(value)) throw new DiffError("Invalid key - use less exotic characters", path.concat(property), value);
	}
	return property;
}
var ignoredKeys = [
	"_id",
	"_type",
	"_createdAt",
	"_updatedAt",
	"_rev"
];
var defaultOptions = {
	hideWarnings: !1,
	diffMatchPatch: {
		enabled: !0,
		lengthThresholdAbsolute: 30,
		lengthThresholdRelative: 1.2
	}
};
function mergeOptions(options) {
	return {
		...defaultOptions,
		...options,
		diffMatchPatch: {
			...defaultOptions.diffMatchPatch,
			...options.diffMatchPatch || {}
		}
	};
}
function diffItem(itemA, itemB, opts = defaultOptions, path = [], patches = []) {
	if (itemA === itemB) return patches;
	const aType = Array.isArray(itemA) ? "array" : typeof itemA, bType = Array.isArray(itemB) ? "array" : typeof itemB, aIsUndefined = aType === "undefined", bIsUndefined = bType === "undefined";
	if (aIsUndefined && !bIsUndefined) return patches.push({
		op: "set",
		path,
		value: itemB
	}), patches;
	if (!aIsUndefined && bIsUndefined) return patches.push({
		op: "unset",
		path
	}), patches;
	const options = mergeOptions(opts), dataType = aIsUndefined ? bType : aType;
	return dataType === "object" || dataType === "array" ? aType !== bType ? (patches.push({
		op: "set",
		path,
		value: itemB
	}), patches) : dataType === "array" ? diffArray(itemA, itemB, options, path, patches) : diffObject(itemA, itemB, options, path, patches) : diffPrimitive(itemA, itemB, options, path, patches);
}
function diffObject(itemA, itemB, options, path, patches) {
	const atRoot = path.length === 0, aKeys = Object.keys(itemA).filter(atRoot ? isNotIgnoredKey : yes).map((key) => validateProperty(key, itemA[key], path)), aKeysLength = aKeys.length, bKeys = Object.keys(itemB).filter(atRoot ? isNotIgnoredKey : yes).map((key) => validateProperty(key, itemB[key], path)), bKeysLength = bKeys.length;
	for (let i = 0; i < aKeysLength; i++) {
		const key = aKeys[i];
		key in itemB || patches.push({
			op: "unset",
			path: path.concat(key)
		});
	}
	for (let i = 0; i < bKeysLength; i++) {
		const key = bKeys[i];
		diffItem(itemA[key], itemB[key], options, path.concat([key]), patches);
	}
	return patches;
}
function diffArray(itemA, itemB, options, path, patches) {
	if (itemB.length > itemA.length && patches.push({
		op: "insert",
		after: path.concat([-1]),
		items: itemB.slice(itemA.length).map((item, i) => nullifyUndefined(item, path, i, options))
	}), itemB.length < itemA.length) {
		const isSingle = itemA.length - itemB.length === 1, unsetItems = itemA.slice(itemB.length);
		isRevisionLocked(options) || !isUniquelyKeyed(unsetItems) ? patches.push({
			op: "unset",
			path: path.concat([isSingle ? itemB.length : [itemB.length, ""]])
		}) : patches.push(...unsetItems.map((item) => ({
			op: "unset",
			path: path.concat({ _key: item._key })
		})));
	}
	for (let i = 0; i < itemB.length; i++) if (Array.isArray(itemB[i])) throw new DiffError("Multi-dimensional arrays not supported", path.concat(i), itemB[i]);
	const overlapping = Math.min(itemA.length, itemB.length), segmentA = itemA.slice(0, overlapping), segmentB = itemB.slice(0, overlapping);
	return isUniquelyKeyed(segmentA) && isUniquelyKeyed(segmentB) ? diffArrayByKey(segmentA, segmentB, options, path, patches) : diffArrayByIndex(segmentA, segmentB, options, path, patches);
}
function diffArrayByIndex(itemA, itemB, options, path, patches) {
	for (let i = 0; i < itemA.length; i++) diffItem(itemA[i], nullifyUndefined(itemB[i], path, i, options), options, path.concat(i), patches);
	return patches;
}
function diffArrayByKey(itemA, itemB, options, path, patches) {
	const keyedA = indexByKey(itemA), keyedB = indexByKey(itemB);
	if (!arrayIsEqual(keyedA.keys, keyedB.keys)) return diffArrayByIndex(itemA, itemB, options, path, patches);
	for (let i = 0; i < keyedB.keys.length; i++) {
		const key = keyedB.keys[i], valueA = keyedA.index[key];
		diffItem(valueA, nullifyUndefined(keyedB.index[key], path, i, options), options, path.concat({ _key: key }), patches);
	}
	return patches;
}
function getDiffMatchPatch(itemA, itemB, options, path) {
	const { enabled, lengthThresholdRelative, lengthThresholdAbsolute } = options.diffMatchPatch, segment = path[path.length - 1];
	if (!enabled || typeof itemA != "string" || typeof itemB != "string" || typeof segment == "string" && segment[0] === "_" || itemB.length < lengthThresholdAbsolute) return;
	let strPatch = "";
	try {
		const patch = diff(itemA, itemB), diff$1 = cleanupEfficiency(patch);
		strPatch = stringify(make(diff$1));
	} catch {
		return;
	}
	return strPatch.length > itemB.length * lengthThresholdRelative ? void 0 : {
		op: "diffMatchPatch",
		path,
		value: strPatch
	};
}
function diffPrimitive(itemA, itemB, options, path, patches) {
	const dmp = getDiffMatchPatch(itemA, itemB, options, path);
	return patches.push(dmp || {
		op: "set",
		path,
		value: itemB
	}), patches;
}
function isNotIgnoredKey(key) {
	return ignoredKeys.indexOf(key) === -1;
}
function isUniquelyKeyed(arr) {
	const keys = [];
	for (let i = 0; i < arr.length; i++) {
		const key = getKey(arr[i]);
		if (!key || keys.indexOf(key) !== -1) return !1;
		keys.push(key);
	}
	return !0;
}
function getKey(obj) {
	return typeof obj == "object" && obj !== null && obj._key;
}
function indexByKey(arr) {
	return arr.reduce((acc, item) => (acc.keys.push(item._key), acc.index[item._key] = item, acc), {
		keys: [],
		index: {}
	});
}
function arrayIsEqual(itemA, itemB) {
	return itemA.length === itemB.length && itemA.every((item, i) => itemB[i] === item);
}
function nullifyUndefined(item, path, index, options) {
	if (typeof item < "u") return item;
	if (!options.hideWarnings) {
		const serializedPath = pathToString(path.concat(index));
		console.warn(`undefined value in array converted to null (at '${serializedPath}')`);
	}
	return null;
}
function isRevisionLocked(options) {
	return !!options.ifRevisionID;
}
function yes(_) {
	return !0;
}
//#endregion
export { diffValue as n, diffItem as t };
