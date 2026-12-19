import { Ft as isArrayOfObjectsSchemaType, Pt as isArrayOfBlocksSchemaType, R as dequal, U as isPlainObject, at as memoize, cn as isReference, et as get$1, fn as isSlug, gn as isTypedObject, m as Rule, nn as isKeyedObject, wt as flatten } from "./@portabletext/sanity-bridge+[...].mjs";
import { a as require_operators, o as require_cjs } from "./@sanity/bifur-client+[...].mjs";
import { r as getPublishedId } from "./sanity__id-utils+ts-brand.mjs";
import { V as ConcurrencyLimiter, v as format } from "./date-fns+sanity__util.mjs";
//#region node_modules/i18next/dist/esm/i18next.js
var import_cjs = require_cjs();
var import_operators = require_operators();
var isString = (obj) => typeof obj === "string";
var defer$1 = () => {
	let res;
	let rej;
	const promise = new Promise((resolve, reject) => {
		res = resolve;
		rej = reject;
	});
	promise.resolve = res;
	promise.reject = rej;
	return promise;
};
var makeString = (object) => {
	if (object == null) return "";
	return String(object);
};
var copy = (a, s, t) => {
	a.forEach((m) => {
		if (s[m]) t[m] = s[m];
	});
};
var lastOfPathSeparatorRegExp = /###/g;
var cleanKey = (key) => key && key.includes("###") ? key.replace(lastOfPathSeparatorRegExp, ".") : key;
var canNotTraverseDeeper = (object) => !object || isString(object);
var getLastOfPath = (object, path, Empty) => {
	const stack = !isString(path) ? path : path.split(".");
	let stackIndex = 0;
	while (stackIndex < stack.length - 1) {
		if (canNotTraverseDeeper(object)) return {};
		const key = cleanKey(stack[stackIndex]);
		if (!object[key] && Empty) object[key] = new Empty();
		if (Object.prototype.hasOwnProperty.call(object, key)) object = object[key];
		else object = {};
		++stackIndex;
	}
	if (canNotTraverseDeeper(object)) return {};
	return {
		obj: object,
		k: cleanKey(stack[stackIndex])
	};
};
var setPath = (object, path, newValue) => {
	const { obj, k } = getLastOfPath(object, path, Object);
	if (obj !== void 0 || path.length === 1) {
		obj[k] = newValue;
		return;
	}
	let e = path[path.length - 1];
	let p = path.slice(0, path.length - 1);
	let last = getLastOfPath(object, p, Object);
	while (last.obj === void 0 && p.length) {
		e = `${p[p.length - 1]}.${e}`;
		p = p.slice(0, p.length - 1);
		last = getLastOfPath(object, p, Object);
		if (last?.obj && typeof last.obj[`${last.k}.${e}`] !== "undefined") last.obj = void 0;
	}
	last.obj[`${last.k}.${e}`] = newValue;
};
var pushPath = (object, path, newValue, concat) => {
	const { obj, k } = getLastOfPath(object, path, Object);
	obj[k] = obj[k] || [];
	obj[k].push(newValue);
};
var getPath = (object, path) => {
	const { obj, k } = getLastOfPath(object, path);
	if (!obj) return void 0;
	if (!Object.prototype.hasOwnProperty.call(obj, k)) return void 0;
	return obj[k];
};
var getPathWithDefaults = (data, defaultData, key) => {
	const value = getPath(data, key);
	if (value !== void 0) return value;
	return getPath(defaultData, key);
};
var deepExtend = (target, source, overwrite) => {
	for (const prop in source) if (prop !== "__proto__" && prop !== "constructor") if (Object.prototype.hasOwnProperty.call(target, prop)) if (isString(target[prop]) || target[prop] instanceof String || isString(source[prop]) || source[prop] instanceof String) {
		if (overwrite) target[prop] = source[prop];
	} else deepExtend(target[prop], source[prop], overwrite);
	else target[prop] = source[prop];
	return target;
};
var regexEscape = (str) => str.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var _entityMap = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;",
	"/": "&#x2F;"
};
var escape = (data) => {
	if (isString(data)) return data.replace(/[&<>"'\/]/g, (s) => _entityMap[s]);
	return data;
};
var RegExpCache = class {
	constructor(capacity) {
		this.capacity = capacity;
		this.regExpMap = /* @__PURE__ */ new Map();
		this.regExpQueue = [];
	}
	getRegExp(pattern) {
		const regExpFromCache = this.regExpMap.get(pattern);
		if (regExpFromCache !== void 0) return regExpFromCache;
		const regExpNew = new RegExp(pattern);
		if (this.regExpQueue.length === this.capacity) this.regExpMap.delete(this.regExpQueue.shift());
		this.regExpMap.set(pattern, regExpNew);
		this.regExpQueue.push(pattern);
		return regExpNew;
	}
};
var chars = [
	" ",
	",",
	"?",
	"!",
	";"
];
var looksLikeObjectPathRegExpCache = new RegExpCache(20);
var looksLikeObjectPath = (key, nsSeparator, keySeparator) => {
	nsSeparator = nsSeparator || "";
	keySeparator = keySeparator || "";
	const possibleChars = chars.filter((c) => !nsSeparator.includes(c) && !keySeparator.includes(c));
	if (possibleChars.length === 0) return true;
	const r = looksLikeObjectPathRegExpCache.getRegExp(`(${possibleChars.map((c) => c === "?" ? "\\?" : c).join("|")})`);
	let matched = !r.test(key);
	if (!matched) {
		const ki = key.indexOf(keySeparator);
		if (ki > 0 && !r.test(key.substring(0, ki))) matched = true;
	}
	return matched;
};
var deepFind = (obj, path, keySeparator = ".") => {
	if (!obj) return void 0;
	if (obj[path]) {
		if (!Object.prototype.hasOwnProperty.call(obj, path)) return void 0;
		return obj[path];
	}
	const tokens = path.split(keySeparator);
	let current = obj;
	for (let i = 0; i < tokens.length;) {
		if (!current || typeof current !== "object") return;
		let next;
		let nextPath = "";
		for (let j = i; j < tokens.length; ++j) {
			if (j !== i) nextPath += keySeparator;
			nextPath += tokens[j];
			next = current[nextPath];
			if (next !== void 0) {
				if ([
					"string",
					"number",
					"boolean"
				].includes(typeof next) && j < tokens.length - 1) continue;
				i += j - i + 1;
				break;
			}
		}
		current = next;
	}
	return current;
};
var getCleanedCode = (code) => code?.replace(/_/g, "-");
var consoleLogger = {
	type: "logger",
	log(args) {
		this.output("log", args);
	},
	warn(args) {
		this.output("warn", args);
	},
	error(args) {
		this.output("error", args);
	},
	output(type, args) {
		console?.[type]?.apply?.(console, args);
	}
};
var baseLogger = new class Logger {
	constructor(concreteLogger, options = {}) {
		this.init(concreteLogger, options);
	}
	init(concreteLogger, options = {}) {
		this.prefix = options.prefix || "i18next:";
		this.logger = concreteLogger || consoleLogger;
		this.options = options;
		this.debug = options.debug;
	}
	log(...args) {
		return this.forward(args, "log", "", true);
	}
	warn(...args) {
		return this.forward(args, "warn", "", true);
	}
	error(...args) {
		return this.forward(args, "error", "");
	}
	deprecate(...args) {
		return this.forward(args, "warn", "WARNING DEPRECATED: ", true);
	}
	forward(args, lvl, prefix, debugOnly) {
		if (debugOnly && !this.debug) return null;
		args = args.map((a) => isString(a) ? a.replace(/[\r\n\x00-\x1F\x7F]/g, " ") : a);
		if (isString(args[0])) args[0] = `${prefix}${this.prefix} ${args[0]}`;
		return this.logger[lvl](args);
	}
	create(moduleName) {
		return new Logger(this.logger, {
			prefix: `${this.prefix}:${moduleName}:`,
			...this.options
		});
	}
	clone(options) {
		options = options || this.options;
		options.prefix = options.prefix || this.prefix;
		return new Logger(this.logger, options);
	}
}();
var EventEmitter = class {
	constructor() {
		this.observers = {};
	}
	on(events, listener) {
		events.split(" ").forEach((event) => {
			if (!this.observers[event]) this.observers[event] = /* @__PURE__ */ new Map();
			const numListeners = this.observers[event].get(listener) || 0;
			this.observers[event].set(listener, numListeners + 1);
		});
		return this;
	}
	off(event, listener) {
		if (!this.observers[event]) return;
		if (!listener) {
			delete this.observers[event];
			return;
		}
		this.observers[event].delete(listener);
	}
	once(event, listener) {
		const wrapper = (...args) => {
			listener(...args);
			this.off(event, wrapper);
		};
		this.on(event, wrapper);
		return this;
	}
	emit(event, ...args) {
		if (this.observers[event]) Array.from(this.observers[event].entries()).forEach(([observer, numTimesAdded]) => {
			for (let i = 0; i < numTimesAdded; i++) observer(...args);
		});
		if (this.observers["*"]) Array.from(this.observers["*"].entries()).forEach(([observer, numTimesAdded]) => {
			for (let i = 0; i < numTimesAdded; i++) observer(event, ...args);
		});
	}
};
var nonEmptyBundles = /* @__PURE__ */ new WeakSet();
var ResourceStore = class extends EventEmitter {
	constructor(data, options = {
		ns: ["translation"],
		defaultNS: "translation"
	}) {
		super();
		this.data = data || {};
		this.options = options;
		if (this.options.keySeparator === void 0) this.options.keySeparator = ".";
		if (this.options.ignoreJSONStructure === void 0) this.options.ignoreJSONStructure = true;
	}
	addNamespaces(ns) {
		if (!this.options.ns.includes(ns)) this.options.ns.push(ns);
	}
	removeNamespaces(ns) {
		const index = this.options.ns.indexOf(ns);
		if (index > -1) this.options.ns.splice(index, 1);
	}
	getResource(lng, ns, key, options = {}) {
		const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
		const ignoreJSONStructure = options.ignoreJSONStructure !== void 0 ? options.ignoreJSONStructure : this.options.ignoreJSONStructure;
		let path;
		if (lng.includes(".")) path = lng.split(".");
		else {
			path = [lng, ns];
			if (key) if (Array.isArray(key)) path.push(...key);
			else if (isString(key) && keySeparator) path.push(...key.split(keySeparator));
			else path.push(key);
		}
		const result = getPath(this.data, path);
		if (!result && !ns && !key && lng.includes(".")) {
			lng = path[0];
			ns = path[1];
			key = path.slice(2).join(".");
		}
		if (result || !ignoreJSONStructure || !isString(key)) return result;
		return deepFind(this.data?.[lng]?.[ns], key, keySeparator);
	}
	addResource(lng, ns, key, value, options = { silent: false }) {
		const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
		let path = [lng, ns];
		if (key) path = path.concat(keySeparator ? key.split(keySeparator) : key);
		if (lng.includes(".")) {
			path = lng.split(".");
			value = ns;
			ns = path[1];
		}
		this.addNamespaces(ns);
		setPath(this.data, path, value);
		if (!options.silent) this.emit("added", lng, ns, key, value);
	}
	addResources(lng, ns, resources, options = { silent: false }) {
		for (const m in resources) if (isString(resources[m]) || Array.isArray(resources[m])) this.addResource(lng, ns, m, resources[m], { silent: true });
		if (!options.silent) this.emit("added", lng, ns, resources);
	}
	addResourceBundle(lng, ns, resources, deep, overwrite, options = {
		silent: false,
		skipCopy: false
	}) {
		let path = [lng, ns];
		if (lng.includes(".")) {
			path = lng.split(".");
			deep = resources;
			resources = ns;
			ns = path[1];
		}
		this.addNamespaces(ns);
		let pack = getPath(this.data, path) || {};
		if (!options.skipCopy) resources = JSON.parse(JSON.stringify(resources));
		if (deep) deepExtend(pack, resources, overwrite);
		else pack = {
			...pack,
			...resources
		};
		setPath(this.data, path, pack);
		if (!options.silent) this.emit("added", lng, ns, resources);
	}
	removeResourceBundle(lng, ns) {
		if (this.hasResourceBundle(lng, ns)) delete this.data[lng][ns];
		this.removeNamespaces(ns);
		this.emit("removed", lng, ns);
	}
	hasResourceBundle(lng, ns) {
		return this.getResource(lng, ns) !== void 0;
	}
	getResourceBundle(lng, ns) {
		if (!ns) ns = this.options.defaultNS;
		return this.getResource(lng, ns);
	}
	getDataByLanguage(lng) {
		return this.data[lng];
	}
	hasLanguageSomeTranslations(lng) {
		const data = this.getDataByLanguage(lng);
		return !!(data && Object.keys(data) || []).find((v) => {
			const bundle = data[v];
			if (nonEmptyBundles.has(bundle)) return true;
			if (!bundle || Object.keys(bundle).length === 0) return false;
			if (typeof bundle === "object") nonEmptyBundles.add(bundle);
			return true;
		});
	}
	toJSON() {
		return this.data;
	}
};
var postProcessor = {
	processors: {},
	addPostProcessor(module) {
		this.processors[module.name] = module;
	},
	handle(processors, value, key, options, translator) {
		processors.forEach((processor) => {
			value = this.processors[processor]?.process(value, key, options, translator) ?? value;
		});
		return value;
	}
};
var PATH_KEY = Symbol("i18next/PATH_KEY");
function createProxy() {
	const state = [];
	const handler = Object.create(null);
	let proxy;
	handler.get = (target, key) => {
		proxy?.revoke?.();
		if (key === PATH_KEY) return state;
		state.push(key);
		proxy = Proxy.revocable(target, handler);
		return proxy.proxy;
	};
	return Proxy.revocable(Object.create(null), handler).proxy;
}
function keysFromSelector(selector, opts) {
	const { [PATH_KEY]: path } = selector(createProxy());
	const keySeparator = opts?.keySeparator ?? ".";
	const nsSeparator = opts?.nsSeparator ?? ":";
	const strict = opts?.enableSelector === "strict";
	if (path.length > 1 && nsSeparator) {
		const ns = opts?.ns;
		const nsList = strict ? Array.isArray(ns) ? ns : ns ? [ns] : null : Array.isArray(ns) ? ns : null;
		if (nsList) {
			if ((strict ? nsList : nsList.length > 1 ? nsList.slice(1) : []).includes(path[0])) return `${path[0]}${nsSeparator}${path.slice(1).join(keySeparator)}`;
		}
	}
	return path.join(keySeparator);
}
var shouldHandleAsObject = (res) => !isString(res) && typeof res !== "boolean" && typeof res !== "number";
var Translator = class Translator extends EventEmitter {
	constructor(services, options = {}) {
		super();
		copy([
			"resourceStore",
			"languageUtils",
			"pluralResolver",
			"interpolator",
			"backendConnector",
			"i18nFormat",
			"utils"
		], services, this);
		this.options = options;
		if (this.options.keySeparator === void 0) this.options.keySeparator = ".";
		this.logger = baseLogger.create("translator");
		this.checkedLoadedFor = {};
	}
	changeLanguage(lng) {
		if (lng) this.language = lng;
	}
	exists(key, o = { interpolation: {} }) {
		const opt = { ...o };
		if (key == null) return false;
		const resolved = this.resolve(key, opt);
		if (resolved?.res === void 0) return false;
		const isObject = shouldHandleAsObject(resolved.res);
		if (opt.returnObjects === false && isObject) return false;
		return true;
	}
	extractFromKey(key, opt) {
		let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
		if (nsSeparator === void 0) nsSeparator = ":";
		const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
		let namespaces = opt.ns || this.options.defaultNS || [];
		const wouldCheckForNsInKey = nsSeparator && key.includes(nsSeparator);
		const seemsNaturalLanguage = !this.options.userDefinedKeySeparator && !opt.keySeparator && !this.options.userDefinedNsSeparator && !opt.nsSeparator && !looksLikeObjectPath(key, nsSeparator, keySeparator);
		if (wouldCheckForNsInKey && !seemsNaturalLanguage) {
			const m = key.match(this.interpolator.nestingRegexp);
			if (m && m.length > 0) return {
				key,
				namespaces: isString(namespaces) ? [namespaces] : namespaces
			};
			const parts = key.split(nsSeparator);
			if (nsSeparator !== keySeparator || nsSeparator === keySeparator && this.options.ns.includes(parts[0])) namespaces = parts.shift();
			key = parts.join(keySeparator);
		}
		return {
			key,
			namespaces: isString(namespaces) ? [namespaces] : namespaces
		};
	}
	translate(keys, o, lastKey) {
		let opt = typeof o === "object" ? { ...o } : o;
		if (typeof opt !== "object" && this.options.overloadTranslationOptionHandler) opt = this.options.overloadTranslationOptionHandler(arguments);
		if (typeof opt === "object") opt = { ...opt };
		if (!opt) opt = {};
		if (keys == null) return "";
		if (typeof keys === "function") keys = keysFromSelector(keys, {
			...this.options,
			...opt
		});
		if (!Array.isArray(keys)) keys = [String(keys)];
		keys = keys.map((k) => typeof k === "function" ? keysFromSelector(k, {
			...this.options,
			...opt
		}) : String(k));
		const returnDetails = opt.returnDetails !== void 0 ? opt.returnDetails : this.options.returnDetails;
		const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
		const { key, namespaces } = this.extractFromKey(keys[keys.length - 1], opt);
		const namespace = namespaces[namespaces.length - 1];
		let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
		if (nsSeparator === void 0) nsSeparator = ":";
		const lng = opt.lng || this.language;
		const appendNamespaceToCIMode = opt.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
		if (lng?.toLowerCase() === "cimode") {
			if (appendNamespaceToCIMode) {
				if (returnDetails) return {
					res: `${namespace}${nsSeparator}${key}`,
					usedKey: key,
					exactUsedKey: key,
					usedLng: lng,
					usedNS: namespace,
					usedParams: this.getUsedParamsDetails(opt)
				};
				return `${namespace}${nsSeparator}${key}`;
			}
			if (returnDetails) return {
				res: key,
				usedKey: key,
				exactUsedKey: key,
				usedLng: lng,
				usedNS: namespace,
				usedParams: this.getUsedParamsDetails(opt)
			};
			return key;
		}
		const resolved = this.resolve(keys, opt);
		let res = resolved?.res;
		const resUsedKey = resolved?.usedKey || key;
		const resExactUsedKey = resolved?.exactUsedKey || key;
		const noObject = [
			"[object Number]",
			"[object Function]",
			"[object RegExp]"
		];
		const joinArrays = opt.joinArrays !== void 0 ? opt.joinArrays : this.options.joinArrays;
		const handleAsObjectInI18nFormat = !this.i18nFormat || this.i18nFormat.handleAsObject;
		const needsPluralHandling = opt.count !== void 0 && !isString(opt.count);
		const hasDefaultValue = Translator.hasDefaultValue(opt);
		const defaultValueSuffix = needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, opt) : "";
		const defaultValueSuffixOrdinalFallback = opt.ordinal && needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, { ordinal: false }) : "";
		const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
		const defaultValue = needsZeroSuffixLookup && opt[`defaultValue${this.options.pluralSeparator}zero`] || opt[`defaultValue${defaultValueSuffix}`] || opt[`defaultValue${defaultValueSuffixOrdinalFallback}`] || opt.defaultValue;
		let resForObjHndl = res;
		if (handleAsObjectInI18nFormat && !res && hasDefaultValue) resForObjHndl = defaultValue;
		const handleAsObject = shouldHandleAsObject(resForObjHndl);
		const resType = Object.prototype.toString.apply(resForObjHndl);
		if (handleAsObjectInI18nFormat && resForObjHndl && handleAsObject && !noObject.includes(resType) && !(isString(joinArrays) && Array.isArray(resForObjHndl))) {
			if (!opt.returnObjects && !this.options.returnObjects) {
				if (!this.options.returnedObjectHandler) this.logger.warn("accessing an object - but returnObjects options is not enabled!");
				const r = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(resUsedKey, resForObjHndl, {
					...opt,
					ns: namespaces
				}) : `key '${key} (${this.language})' returned an object instead of string.`;
				if (returnDetails) {
					resolved.res = r;
					resolved.usedParams = this.getUsedParamsDetails(opt);
					return resolved;
				}
				return r;
			}
			if (keySeparator) {
				const resTypeIsArray = Array.isArray(resForObjHndl);
				const copy = resTypeIsArray ? [] : {};
				const newKeyToUse = resTypeIsArray ? resExactUsedKey : resUsedKey;
				for (const m in resForObjHndl) if (Object.prototype.hasOwnProperty.call(resForObjHndl, m)) {
					const deepKey = `${newKeyToUse}${keySeparator}${m}`;
					if (hasDefaultValue && !res) copy[m] = this.translate(deepKey, {
						...opt,
						defaultValue: shouldHandleAsObject(defaultValue) ? defaultValue[m] : void 0,
						joinArrays: false,
						ns: namespaces
					});
					else copy[m] = this.translate(deepKey, {
						...opt,
						joinArrays: false,
						ns: namespaces
					});
					if (copy[m] === deepKey) copy[m] = resForObjHndl[m];
				}
				res = copy;
			}
		} else if (handleAsObjectInI18nFormat && isString(joinArrays) && Array.isArray(res)) {
			res = res.join(joinArrays);
			if (res) res = this.extendTranslation(res, keys, opt, lastKey);
		} else {
			let usedDefault = false;
			let usedKey = false;
			if (!this.isValidLookup(res) && hasDefaultValue) {
				usedDefault = true;
				res = defaultValue;
			}
			if (!this.isValidLookup(res)) {
				usedKey = true;
				res = key;
			}
			const resForMissing = (opt.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && usedKey ? void 0 : res;
			const updateMissing = hasDefaultValue && defaultValue !== res && this.options.updateMissing;
			if (usedKey || usedDefault || updateMissing) {
				this.logger.log(updateMissing ? "updateKey" : "missingKey", lng, namespace, needsPluralHandling && !updateMissing ? `${key}${this.pluralResolver.getSuffix(lng, opt.count, opt)}` : key, updateMissing ? defaultValue : res);
				if (keySeparator) {
					const fk = this.resolve(key, {
						...opt,
						keySeparator: false
					});
					if (fk && fk.res) this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
				}
				let lngs = [];
				const fallbackLngs = this.languageUtils.getFallbackCodes(this.options.fallbackLng, opt.lng || this.language);
				if (this.options.saveMissingTo === "fallback" && fallbackLngs && fallbackLngs[0]) for (let i = 0; i < fallbackLngs.length; i++) lngs.push(fallbackLngs[i]);
				else if (this.options.saveMissingTo === "all") lngs = this.languageUtils.toResolveHierarchy(opt.lng || this.language);
				else lngs.push(opt.lng || this.language);
				const send = (l, k, specificDefaultValue) => {
					const defaultForMissing = hasDefaultValue && specificDefaultValue !== res ? specificDefaultValue : resForMissing;
					if (this.options.missingKeyHandler) this.options.missingKeyHandler(l, namespace, k, defaultForMissing, updateMissing, opt);
					else if (this.backendConnector?.saveMissing) this.backendConnector.saveMissing(l, namespace, k, defaultForMissing, updateMissing, opt);
					this.emit("missingKey", l, namespace, k, res);
				};
				if (this.options.saveMissing) if (this.options.saveMissingPlurals && needsPluralHandling) lngs.forEach((language) => {
					const suffixes = this.pluralResolver.getSuffixes(language, opt);
					if (needsZeroSuffixLookup && opt[`defaultValue${this.options.pluralSeparator}zero`] && !suffixes.includes(`${this.options.pluralSeparator}zero`)) suffixes.push(`${this.options.pluralSeparator}zero`);
					suffixes.forEach((suffix) => {
						send([language], key + suffix, opt[`defaultValue${suffix}`] || defaultValue);
					});
				});
				else send(lngs, key, defaultValue);
			}
			res = this.extendTranslation(res, keys, opt, resolved, lastKey);
			if (usedKey && res === key && this.options.appendNamespaceToMissingKey) res = `${namespace}${nsSeparator}${key}`;
			if ((usedKey || usedDefault) && this.options.parseMissingKeyHandler) res = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${namespace}${nsSeparator}${key}` : key, usedDefault ? res : void 0, opt);
		}
		if (returnDetails) {
			resolved.res = res;
			resolved.usedParams = this.getUsedParamsDetails(opt);
			return resolved;
		}
		return res;
	}
	extendTranslation(res, key, opt, resolved, lastKey) {
		if (this.i18nFormat?.parse) res = this.i18nFormat.parse(res, {
			...this.options.interpolation.defaultVariables,
			...opt
		}, opt.lng || this.language || resolved.usedLng, resolved.usedNS, resolved.usedKey, { resolved });
		else if (!opt.skipInterpolation) {
			if (opt.interpolation) this.interpolator.init({
				...opt,
				interpolation: {
					...this.options.interpolation,
					...opt.interpolation
				}
			});
			const skipOnVariables = isString(res) && (opt?.interpolation?.skipOnVariables !== void 0 ? opt.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
			let nestBef;
			if (skipOnVariables) {
				const nb = res.match(this.interpolator.nestingRegexp);
				nestBef = nb && nb.length;
			}
			let data = opt.replace && !isString(opt.replace) ? opt.replace : opt;
			if (this.options.interpolation.defaultVariables) data = {
				...this.options.interpolation.defaultVariables,
				...data
			};
			res = this.interpolator.interpolate(res, data, opt.lng || this.language || resolved.usedLng, opt);
			if (skipOnVariables) {
				const na = res.match(this.interpolator.nestingRegexp);
				const nestAft = na && na.length;
				if (nestBef < nestAft) opt.nest = false;
			}
			if (!opt.lng && resolved && resolved.res) opt.lng = this.language || resolved.usedLng;
			if (opt.nest !== false) res = this.interpolator.nest(res, (...args) => {
				if (lastKey?.[0] === args[0] && !opt.context) {
					this.logger.warn(`It seems you are nesting recursively key: ${args[0]} in key: ${key[0]}`);
					return null;
				}
				return this.translate(...args, key);
			}, opt);
			if (opt.interpolation) this.interpolator.reset();
		}
		const postProcess = opt.postProcess || this.options.postProcess;
		const postProcessorNames = isString(postProcess) ? [postProcess] : postProcess;
		if (res != null && postProcessorNames?.length && opt.applyPostProcessor !== false) res = postProcessor.handle(postProcessorNames, res, key, this.options && this.options.postProcessPassResolved ? {
			i18nResolved: {
				...resolved,
				usedParams: this.getUsedParamsDetails(opt)
			},
			...opt
		} : opt, this);
		return res;
	}
	resolve(keys, opt = {}) {
		let found;
		let usedKey;
		let exactUsedKey;
		let usedLng;
		let usedNS;
		if (isString(keys)) keys = [keys];
		if (Array.isArray(keys)) keys = keys.map((k) => typeof k === "function" ? keysFromSelector(k, {
			...this.options,
			...opt
		}) : k);
		keys.forEach((k) => {
			if (this.isValidLookup(found)) return;
			const extracted = this.extractFromKey(k, opt);
			const key = extracted.key;
			usedKey = key;
			let namespaces = extracted.namespaces;
			if (this.options.fallbackNS) namespaces = namespaces.concat(this.options.fallbackNS);
			const needsPluralHandling = opt.count !== void 0 && !isString(opt.count);
			const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
			const needsContextHandling = opt.context !== void 0 && (isString(opt.context) || typeof opt.context === "number") && opt.context !== "";
			const codes = opt.lngs ? opt.lngs : this.languageUtils.toResolveHierarchy(opt.lng || this.language, opt.fallbackLng);
			namespaces.forEach((ns) => {
				if (this.isValidLookup(found)) return;
				usedNS = ns;
				if (!this.checkedLoadedFor[`${codes[0]}-${ns}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(usedNS)) {
					this.checkedLoadedFor[`${codes[0]}-${ns}`] = true;
					this.logger.warn(`key "${usedKey}" for languages "${codes.join(", ")}" won't get resolved as namespace "${usedNS}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
				}
				codes.forEach((code) => {
					if (this.isValidLookup(found)) return;
					usedLng = code;
					const finalKeys = [key];
					if (this.i18nFormat?.addLookupKeys) this.i18nFormat.addLookupKeys(finalKeys, key, code, ns, opt);
					else {
						let pluralSuffix;
						if (needsPluralHandling) pluralSuffix = this.pluralResolver.getSuffix(code, opt.count, opt);
						const zeroSuffix = `${this.options.pluralSeparator}zero`;
						const ordinalPrefix = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
						if (needsPluralHandling) {
							if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) finalKeys.push(key + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
							finalKeys.push(key + pluralSuffix);
							if (needsZeroSuffixLookup) finalKeys.push(key + zeroSuffix);
						}
						if (needsContextHandling) {
							const contextKey = `${key}${this.options.contextSeparator || "_"}${opt.context}`;
							finalKeys.push(contextKey);
							if (needsPluralHandling) {
								if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) finalKeys.push(contextKey + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
								finalKeys.push(contextKey + pluralSuffix);
								if (needsZeroSuffixLookup) finalKeys.push(contextKey + zeroSuffix);
							}
						}
					}
					let possibleKey;
					while (possibleKey = finalKeys.pop()) if (!this.isValidLookup(found)) {
						exactUsedKey = possibleKey;
						found = this.getResource(code, ns, possibleKey, opt);
					}
				});
			});
		});
		return {
			res: found,
			usedKey,
			exactUsedKey,
			usedLng,
			usedNS
		};
	}
	isValidLookup(res) {
		return res !== void 0 && !(!this.options.returnNull && res === null) && !(!this.options.returnEmptyString && res === "");
	}
	getResource(code, ns, key, options = {}) {
		if (this.i18nFormat?.getResource) return this.i18nFormat.getResource(code, ns, key, options);
		return this.resourceStore.getResource(code, ns, key, options);
	}
	getUsedParamsDetails(options = {}) {
		const optionsKeys = [
			"defaultValue",
			"ordinal",
			"context",
			"replace",
			"lng",
			"lngs",
			"fallbackLng",
			"ns",
			"keySeparator",
			"nsSeparator",
			"returnObjects",
			"returnDetails",
			"joinArrays",
			"postProcess",
			"interpolation"
		];
		const useOptionsReplaceForData = options.replace && !isString(options.replace);
		let data = useOptionsReplaceForData ? options.replace : options;
		if (useOptionsReplaceForData && typeof options.count !== "undefined") data = {
			...data,
			count: options.count
		};
		if (this.options.interpolation.defaultVariables) data = {
			...this.options.interpolation.defaultVariables,
			...data
		};
		if (!useOptionsReplaceForData) {
			data = { ...data };
			for (const key of optionsKeys) delete data[key];
		}
		return data;
	}
	static hasDefaultValue(options) {
		const prefix = "defaultValue";
		for (const option in options) if (Object.prototype.hasOwnProperty.call(options, option) && option.startsWith(prefix) && void 0 !== options[option]) return true;
		return false;
	}
};
var LanguageUtil = class {
	constructor(options) {
		this.options = options;
		this.supportedLngs = this.options.supportedLngs || false;
		this.logger = baseLogger.create("languageUtils");
		this.resolveHierarchyCache = {};
	}
	clearCache() {
		this.resolveHierarchyCache = {};
	}
	getScriptPartFromCode(code) {
		code = getCleanedCode(code);
		if (!code || !code.includes("-")) return null;
		const p = code.split("-");
		if (p.length === 2) return null;
		p.pop();
		if (p[p.length - 1].toLowerCase() === "x") return null;
		return this.formatLanguageCode(p.join("-"));
	}
	getLanguagePartFromCode(code) {
		code = getCleanedCode(code);
		if (!code || !code.includes("-")) return code;
		const p = code.split("-");
		return this.formatLanguageCode(p[0]);
	}
	formatLanguageCode(code) {
		if (isString(code) && code.includes("-")) {
			let formattedCode;
			try {
				formattedCode = Intl.getCanonicalLocales(code)[0];
			} catch (e) {}
			if (formattedCode && this.options.lowerCaseLng) formattedCode = formattedCode.toLowerCase();
			if (formattedCode) return formattedCode;
			if (this.options.lowerCaseLng) return code.toLowerCase();
			return code;
		}
		return this.options.cleanCode || this.options.lowerCaseLng ? code.toLowerCase() : code;
	}
	isSupportedCode(code) {
		if (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) code = this.getLanguagePartFromCode(code);
		return !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.includes(code);
	}
	getBestMatchFromCodes(codes) {
		if (!codes) return null;
		let found;
		codes.forEach((code) => {
			if (found) return;
			const cleanedLng = this.formatLanguageCode(code);
			if (!this.options.supportedLngs || this.isSupportedCode(cleanedLng)) found = cleanedLng;
		});
		if (!found && this.options.supportedLngs) codes.forEach((code) => {
			if (found) return;
			const lngScOnly = this.getScriptPartFromCode(code);
			if (this.isSupportedCode(lngScOnly)) return found = lngScOnly;
			const lngOnly = this.getLanguagePartFromCode(code);
			if (this.isSupportedCode(lngOnly)) return found = lngOnly;
			found = this.options.supportedLngs.find((supportedLng) => {
				if (supportedLng === lngOnly) return true;
				if (!supportedLng.includes("-") && !lngOnly.includes("-")) return false;
				if (supportedLng.includes("-") && !lngOnly.includes("-") && supportedLng.slice(0, supportedLng.indexOf("-")) === lngOnly) return true;
				if (supportedLng.startsWith(lngOnly) && lngOnly.length > 1) return true;
				return false;
			});
		});
		if (!found) found = this.getFallbackCodes(this.options.fallbackLng)[0];
		return found;
	}
	getFallbackCodes(fallbacks, code) {
		if (!fallbacks) return [];
		if (typeof fallbacks === "function") fallbacks = fallbacks(code);
		if (isString(fallbacks)) fallbacks = [fallbacks];
		if (Array.isArray(fallbacks)) return fallbacks;
		if (!code) return fallbacks.default || [];
		let found = fallbacks[code];
		if (!found) found = fallbacks[this.getScriptPartFromCode(code)];
		if (!found) found = fallbacks[this.formatLanguageCode(code)];
		if (!found) found = fallbacks[this.getLanguagePartFromCode(code)];
		if (!found) found = fallbacks.default;
		return found || [];
	}
	toResolveHierarchy(code, fallbackCode) {
		const fallbackLng = this.options.fallbackLng;
		const fallbackLngKey = Array.isArray(fallbackLng) ? fallbackLng.join("|") : fallbackLng;
		if (fallbackLngKey !== this._cachedFallbackLng) {
			this.resolveHierarchyCache = {};
			this._cachedFallbackLng = fallbackLngKey;
		}
		const hasCacheableFallback = fallbackCode === void 0 || fallbackCode === false || isString(fallbackCode);
		const usesUncacheableOptionsFallback = fallbackCode === void 0 && typeof this.options.fallbackLng === "function";
		const cacheable = isString(code) && hasCacheableFallback && !usesUncacheableOptionsFallback;
		let cacheKey = null;
		if (cacheable) {
			let fallbackCacheKey;
			if (fallbackCode === void 0) fallbackCacheKey = "undefined";
			else if (fallbackCode === false) fallbackCacheKey = "boolean:false";
			else fallbackCacheKey = `string:${fallbackCode}`;
			cacheKey = `${code.length}:${code}|${fallbackCacheKey}`;
		}
		if (cacheKey !== null) {
			const cached = this.resolveHierarchyCache[cacheKey];
			if (cached !== void 0) return cached.slice();
		}
		const fallbackCodes = this.getFallbackCodes((fallbackCode === false ? [] : fallbackCode) || this.options.fallbackLng || [], code);
		const codes = [];
		const addCode = (c) => {
			if (!c) return;
			if (this.isSupportedCode(c)) codes.push(c);
			else this.logger.warn(`rejecting language code not found in supportedLngs: ${c}`);
		};
		if (isString(code) && (code.includes("-") || code.includes("_"))) {
			if (this.options.load !== "languageOnly") addCode(this.formatLanguageCode(code));
			if (this.options.load !== "languageOnly" && this.options.load !== "currentOnly") addCode(this.getScriptPartFromCode(code));
			if (this.options.load !== "currentOnly") addCode(this.getLanguagePartFromCode(code));
		} else if (isString(code)) addCode(this.formatLanguageCode(code));
		fallbackCodes.forEach((fc) => {
			if (!codes.includes(fc)) addCode(this.formatLanguageCode(fc));
		});
		if (cacheKey !== null) {
			this.resolveHierarchyCache[cacheKey] = codes;
			return codes.slice();
		}
		return codes;
	}
};
var suffixesOrder = {
	zero: 0,
	one: 1,
	two: 2,
	few: 3,
	many: 4,
	other: 5
};
var dummyRule = {
	select: (count) => count === 1 ? "one" : "other",
	resolvedOptions: () => ({ pluralCategories: ["one", "other"] })
};
var PluralResolver = class {
	constructor(languageUtils, options = {}) {
		this.languageUtils = languageUtils;
		this.options = options;
		this.logger = baseLogger.create("pluralResolver");
		this.pluralRulesCache = {};
	}
	clearCache() {
		this.pluralRulesCache = {};
	}
	getRule(code, options = {}) {
		const cleanedCode = getCleanedCode(code === "dev" ? "en" : code);
		const type = options.ordinal ? "ordinal" : "cardinal";
		const cacheKey = JSON.stringify({
			cleanedCode,
			type
		});
		if (cacheKey in this.pluralRulesCache) return this.pluralRulesCache[cacheKey];
		let rule;
		try {
			rule = new Intl.PluralRules(cleanedCode, { type });
		} catch (err) {
			if (typeof Intl === "undefined") {
				this.logger.error("No Intl support, please use an Intl polyfill!");
				return dummyRule;
			}
			if (!code.match(/-|_/)) return dummyRule;
			const lngPart = this.languageUtils.getLanguagePartFromCode(code);
			rule = this.getRule(lngPart, options);
		}
		this.pluralRulesCache[cacheKey] = rule;
		return rule;
	}
	needsPlural(code, options = {}) {
		let rule = this.getRule(code, options);
		if (!rule) rule = this.getRule("dev", options);
		return rule?.resolvedOptions().pluralCategories.length > 1;
	}
	getPluralFormsOfKey(code, key, options = {}) {
		return this.getSuffixes(code, options).map((suffix) => `${key}${suffix}`);
	}
	getSuffixes(code, options = {}) {
		let rule = this.getRule(code, options);
		if (!rule) rule = this.getRule("dev", options);
		if (!rule) return [];
		return rule.resolvedOptions().pluralCategories.sort((pluralCategory1, pluralCategory2) => suffixesOrder[pluralCategory1] - suffixesOrder[pluralCategory2]).map((pluralCategory) => `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${pluralCategory}`);
	}
	getSuffix(code, count, options = {}) {
		const rule = this.getRule(code, options);
		if (rule) return `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${rule.select(count)}`;
		this.logger.warn(`no plural rule found for: ${code}`);
		return this.getSuffix("dev", count, options);
	}
};
var deepFindWithDefaults = (data, defaultData, key, keySeparator = ".", ignoreJSONStructure = true) => {
	let path = getPathWithDefaults(data, defaultData, key);
	if (!path && ignoreJSONStructure && isString(key)) {
		path = deepFind(data, key, keySeparator);
		if (path === void 0) path = deepFind(defaultData, key, keySeparator);
	}
	return path;
};
var regexSafe = (val) => val.replace(/\$/g, "$$$$");
var Interpolator = class {
	constructor(options = {}) {
		this.logger = baseLogger.create("interpolator");
		this.options = options;
		this.format = options?.interpolation?.format || ((value) => value);
		this.init(options);
	}
	init(options = {}) {
		if (!options.interpolation) options.interpolation = { escapeValue: true };
		const { escape: escape$1, escapeValue, useRawValueToEscape, prefix, prefixEscaped, suffix, suffixEscaped, formatSeparator, unescapeSuffix, unescapePrefix, nestingPrefix, nestingPrefixEscaped, nestingSuffix, nestingSuffixEscaped, nestingOptionsSeparator, maxReplaces, alwaysFormat } = options.interpolation;
		this.escape = escape$1 !== void 0 ? escape$1 : escape;
		this.escapeValue = escapeValue !== void 0 ? escapeValue : true;
		this.useRawValueToEscape = useRawValueToEscape !== void 0 ? useRawValueToEscape : false;
		this.prefix = prefix ? regexEscape(prefix) : prefixEscaped || "{{";
		this.suffix = suffix ? regexEscape(suffix) : suffixEscaped || "}}";
		this.formatSeparator = formatSeparator || ",";
		this.unescapePrefix = unescapeSuffix ? "" : unescapePrefix ? regexEscape(unescapePrefix) : "-";
		this.unescapeSuffix = this.unescapePrefix ? "" : unescapeSuffix ? regexEscape(unescapeSuffix) : "";
		this.nestingPrefix = nestingPrefix ? regexEscape(nestingPrefix) : nestingPrefixEscaped || regexEscape("$t(");
		this.nestingSuffix = nestingSuffix ? regexEscape(nestingSuffix) : nestingSuffixEscaped || regexEscape(")");
		this.nestingOptionsSeparator = nestingOptionsSeparator || ",";
		this.maxReplaces = maxReplaces || 1e3;
		this.alwaysFormat = alwaysFormat !== void 0 ? alwaysFormat : false;
		this.resetRegExp();
	}
	reset() {
		if (this.options) this.init(this.options);
	}
	resetRegExp() {
		const getOrResetRegExp = (existingRegExp, pattern) => {
			if (existingRegExp?.source === pattern) {
				existingRegExp.lastIndex = 0;
				return existingRegExp;
			}
			return new RegExp(pattern, "g");
		};
		this.regexp = getOrResetRegExp(this.regexp, `${this.prefix}(.+?)${this.suffix}`);
		this.regexpUnescape = getOrResetRegExp(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`);
		this.nestingRegexp = getOrResetRegExp(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
	}
	interpolate(str, data, lng, options) {
		let match;
		let value;
		let replaces;
		const defaultData = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {};
		const handleFormat = (key) => {
			if (!key.includes(this.formatSeparator)) {
				const path = deepFindWithDefaults(data, defaultData, key, this.options.keySeparator, this.options.ignoreJSONStructure);
				return this.alwaysFormat ? this.format(path, void 0, lng, {
					...options,
					...data,
					interpolationkey: key
				}) : path;
			}
			const p = key.split(this.formatSeparator);
			const k = p.shift().trim();
			const f = p.join(this.formatSeparator).trim();
			return this.format(deepFindWithDefaults(data, defaultData, k, this.options.keySeparator, this.options.ignoreJSONStructure), f, lng, {
				...options,
				...data,
				interpolationkey: k
			});
		};
		this.resetRegExp();
		if (!this.escapeValue && typeof str === "string" && /\$t\([^)]*\{[^}]*\{\{/.test(str)) this.logger.warn("nesting options string contains interpolated variables with escapeValue: false — if any of those values are attacker-controlled they can inject additional nesting options (e.g. redirect lng/ns). Sanitise untrusted input before passing it to t(), or keep escapeValue: true.");
		const missingInterpolationHandler = options?.missingInterpolationHandler || this.options.missingInterpolationHandler;
		const skipOnVariables = options?.interpolation?.skipOnVariables !== void 0 ? options.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
		[{
			regex: this.regexpUnescape,
			safeValue: (val) => val
		}, {
			regex: this.regexp,
			safeValue: (val) => this.escapeValue ? this.escape(val) : val
		}].forEach((todo) => {
			replaces = 0;
			while (match = todo.regex.exec(str)) {
				const matchedVar = match[1].trim();
				value = handleFormat(matchedVar);
				if (value === void 0) if (typeof missingInterpolationHandler === "function") {
					const temp = missingInterpolationHandler(str, match, options);
					value = isString(temp) ? temp : "";
				} else if (options && Object.prototype.hasOwnProperty.call(options, matchedVar)) value = "";
				else if (skipOnVariables) {
					value = match[0];
					continue;
				} else {
					this.logger.warn(`missed to pass in variable ${matchedVar} for interpolating ${str}`);
					value = "";
				}
				else if (!isString(value) && !this.useRawValueToEscape) value = makeString(value);
				const safeValue = todo.safeValue(value);
				str = str.replace(match[0], regexSafe(safeValue));
				if (skipOnVariables) {
					todo.regex.lastIndex += safeValue.length;
					todo.regex.lastIndex -= match[0].length;
				} else todo.regex.lastIndex = 0;
				replaces++;
				if (replaces >= this.maxReplaces) break;
			}
		});
		return str;
	}
	nest(str, fc, options = {}) {
		let match;
		let value;
		let clonedOptions;
		const handleHasOptions = (key, inheritedOptions) => {
			const sep = this.nestingOptionsSeparator;
			if (!key.includes(sep)) return key;
			const c = key.split(new RegExp(`${regexEscape(sep)}[ ]*{`));
			let optionsString = `{${c[1]}`;
			key = c[0];
			optionsString = this.interpolate(optionsString, clonedOptions);
			const matchedSingleQuotes = optionsString.match(/'/g);
			const matchedDoubleQuotes = optionsString.match(/"/g);
			if ((matchedSingleQuotes?.length ?? 0) % 2 === 0 && !matchedDoubleQuotes || (matchedDoubleQuotes?.length ?? 0) % 2 !== 0) optionsString = optionsString.replace(/'/g, "\"");
			try {
				clonedOptions = JSON.parse(optionsString);
				if (inheritedOptions) clonedOptions = {
					...inheritedOptions,
					...clonedOptions
				};
			} catch (e) {
				this.logger.warn(`failed parsing options string in nesting for key ${key}`, e);
				return `${key}${sep}${optionsString}`;
			}
			if (clonedOptions.defaultValue && clonedOptions.defaultValue.includes(this.prefix)) delete clonedOptions.defaultValue;
			return key;
		};
		const nestingRegexp = new RegExp(this.nestingRegexp);
		let out = "";
		let lastEnd = 0;
		while (match = nestingRegexp.exec(str)) {
			let formatters = [];
			clonedOptions = { ...options };
			clonedOptions = clonedOptions.replace && !isString(clonedOptions.replace) ? clonedOptions.replace : clonedOptions;
			clonedOptions.applyPostProcessor = false;
			delete clonedOptions.defaultValue;
			const keyEndIndex = /{.*}/s.test(match[1]) ? match[1].lastIndexOf("}") + 1 : match[1].indexOf(this.formatSeparator);
			if (keyEndIndex !== -1) {
				formatters = match[1].slice(keyEndIndex).split(this.formatSeparator).map((elem) => elem.trim()).filter(Boolean);
				match[1] = match[1].slice(0, keyEndIndex);
			}
			value = fc(handleHasOptions.call(this, match[1].trim(), clonedOptions), clonedOptions);
			if (value && match[0] === str && !isString(value)) return value;
			if (!isString(value)) value = makeString(value);
			if (!value) {
				this.logger.warn(`missed to resolve ${match[1]} for nesting ${str}`);
				value = "";
			}
			if (formatters.length) value = formatters.reduce((v, f) => this.format(v, f, options.lng, {
				...options,
				interpolationkey: match[1].trim()
			}), value.trim());
			out += str.slice(lastEnd, match.index) + makeString(value);
			lastEnd = nestingRegexp.lastIndex;
			this.regexp.lastIndex = 0;
		}
		return lastEnd ? out + str.slice(lastEnd) : str;
	}
};
var parseFormatStr = (formatStr) => {
	let formatName = formatStr.toLowerCase().trim();
	const formatOptions = {};
	if (formatStr.includes("(")) {
		const p = formatStr.split("(");
		formatName = p[0].toLowerCase().trim();
		const optStr = p[1].slice(0, -1);
		if (formatName === "currency" && !optStr.includes(":")) {
			if (!formatOptions.currency) formatOptions.currency = optStr.trim();
		} else if (formatName === "relativetime" && !optStr.includes(":")) {
			if (!formatOptions.range) formatOptions.range = optStr.trim();
		} else optStr.split(";").forEach((opt) => {
			if (opt) {
				const [key, ...rest] = opt.split(":");
				const val = rest.join(":").trim().replace(/^'+|'+$/g, "");
				const trimmedKey = key.trim();
				if (!formatOptions[trimmedKey]) formatOptions[trimmedKey] = val;
				if (val === "false") formatOptions[trimmedKey] = false;
				if (val === "true") formatOptions[trimmedKey] = true;
				if (!isNaN(val)) formatOptions[trimmedKey] = parseInt(val, 10);
			}
		});
	}
	return {
		formatName,
		formatOptions
	};
};
var createCachedFormatter = (fn) => {
	const cache = {};
	return (v, l, o) => {
		let optForCache = o;
		if (o && o.interpolationkey && o.formatParams && o.formatParams[o.interpolationkey] && o[o.interpolationkey]) optForCache = {
			...optForCache,
			[o.interpolationkey]: void 0
		};
		const key = l + JSON.stringify(optForCache);
		let frm = cache[key];
		if (!frm) {
			frm = fn(getCleanedCode(l), o);
			cache[key] = frm;
		}
		return frm(v);
	};
};
var createNonCachedFormatter = (fn) => (v, l, o) => fn(getCleanedCode(l), o)(v);
var Formatter = class {
	constructor(options = {}) {
		this.logger = baseLogger.create("formatter");
		this.options = options;
		this.init(options);
	}
	init(services, options = { interpolation: {} }) {
		this.formatSeparator = options.interpolation.formatSeparator || ",";
		const cf = options.cacheInBuiltFormats ? createCachedFormatter : createNonCachedFormatter;
		this.formats = {
			number: cf((lng, opt) => {
				const formatter = new Intl.NumberFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			}),
			currency: cf((lng, opt) => {
				const formatter = new Intl.NumberFormat(lng, {
					...opt,
					style: "currency"
				});
				return (val) => formatter.format(val);
			}),
			datetime: cf((lng, opt) => {
				const formatter = new Intl.DateTimeFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			}),
			relativetime: cf((lng, opt) => {
				const formatter = new Intl.RelativeTimeFormat(lng, { ...opt });
				return (val) => formatter.format(val, opt.range || "day");
			}),
			list: cf((lng, opt) => {
				const formatter = new Intl.ListFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			})
		};
	}
	add(name, fc) {
		this.formats[name.toLowerCase().trim()] = fc;
	}
	addCached(name, fc) {
		this.formats[name.toLowerCase().trim()] = createCachedFormatter(fc);
	}
	format(value, format, lng, options = {}) {
		if (!format) return value;
		if (value == null) return value;
		const rawFormats = format.split(this.formatSeparator);
		const formats = [];
		for (let i = 0; i < rawFormats.length; i++) {
			let f = rawFormats[i];
			while (f.indexOf("(") > -1 && !f.includes(")") && i + 1 < rawFormats.length) f = `${f}${this.formatSeparator}${rawFormats[++i]}`;
			formats.push(f);
		}
		return formats.reduce((mem, f) => {
			const { formatName, formatOptions } = parseFormatStr(f);
			if (this.formats[formatName]) {
				let formatted = mem;
				try {
					const valOptions = options?.formatParams?.[options.interpolationkey] || {};
					const l = valOptions.locale || valOptions.lng || options.locale || options.lng || lng;
					formatted = this.formats[formatName](mem, l, {
						...formatOptions,
						...options,
						...valOptions
					});
				} catch (error) {
					this.logger.warn(error);
				}
				return formatted;
			} else this.logger.warn(`there was no format function for ${formatName}`);
			return mem;
		}, value);
	}
};
var removePending = (q, name) => {
	if (q.pending[name] !== void 0) {
		delete q.pending[name];
		q.pendingCount--;
	}
};
var Connector = class extends EventEmitter {
	constructor(backend, store, services, options = {}) {
		super();
		this.backend = backend;
		this.store = store;
		this.services = services;
		this.languageUtils = services.languageUtils;
		this.options = options;
		this.logger = baseLogger.create("backendConnector");
		this.waitingReads = [];
		this.maxParallelReads = options.maxParallelReads || 10;
		this.readingCalls = 0;
		this.maxRetries = options.maxRetries >= 0 ? options.maxRetries : 5;
		this.retryTimeout = options.retryTimeout >= 1 ? options.retryTimeout : 350;
		this.state = {};
		this.queue = [];
		this.backend?.init?.(services, options.backend, options);
	}
	queueLoad(languages, namespaces, options, callback) {
		const toLoad = {};
		const pending = {};
		const toLoadLanguages = {};
		const toLoadNamespaces = {};
		languages.forEach((lng) => {
			let hasAllNamespaces = true;
			namespaces.forEach((ns) => {
				const name = `${lng}|${ns}`;
				if (!options.reload && this.store.hasResourceBundle(lng, ns)) this.state[name] = 2;
				else if (this.state[name] < 0);
				else if (this.state[name] === 1) {
					if (pending[name] === void 0) pending[name] = true;
				} else {
					this.state[name] = 1;
					hasAllNamespaces = false;
					if (pending[name] === void 0) pending[name] = true;
					if (toLoad[name] === void 0) toLoad[name] = true;
					if (toLoadNamespaces[ns] === void 0) toLoadNamespaces[ns] = true;
				}
			});
			if (!hasAllNamespaces) toLoadLanguages[lng] = true;
		});
		if (Object.keys(toLoad).length || Object.keys(pending).length) this.queue.push({
			pending,
			pendingCount: Object.keys(pending).length,
			loaded: {},
			errors: [],
			callback
		});
		return {
			toLoad: Object.keys(toLoad),
			pending: Object.keys(pending),
			toLoadLanguages: Object.keys(toLoadLanguages),
			toLoadNamespaces: Object.keys(toLoadNamespaces)
		};
	}
	loaded(name, err, data) {
		const s = name.split("|");
		const lng = s[0];
		const ns = s[1];
		if (err) this.emit("failedLoading", lng, ns, err);
		if (!err && data) this.store.addResourceBundle(lng, ns, data, void 0, void 0, { skipCopy: true });
		this.state[name] = err ? -1 : 2;
		if (err && data) this.state[name] = 0;
		const loaded = {};
		this.queue.forEach((q) => {
			pushPath(q.loaded, [lng], ns);
			removePending(q, name);
			if (err) q.errors.push(err);
			if (q.pendingCount === 0 && !q.done) {
				Object.keys(q.loaded).forEach((l) => {
					if (!loaded[l]) loaded[l] = {};
					const loadedKeys = q.loaded[l];
					if (loadedKeys.length) loadedKeys.forEach((n) => {
						if (loaded[l][n] === void 0) loaded[l][n] = true;
					});
				});
				q.done = true;
				if (q.errors.length) q.callback(q.errors);
				else q.callback();
			}
		});
		this.emit("loaded", loaded);
		this.queue = this.queue.filter((q) => !q.done);
	}
	read(lng, ns, fcName, tried = 0, wait = this.retryTimeout, callback) {
		if (!lng.length) return callback(null, {});
		if (this.readingCalls >= this.maxParallelReads) {
			this.waitingReads.push({
				lng,
				ns,
				fcName,
				tried,
				wait,
				callback
			});
			return;
		}
		this.readingCalls++;
		const resolver = (err, data) => {
			this.readingCalls--;
			if (this.waitingReads.length > 0) {
				const next = this.waitingReads.shift();
				this.read(next.lng, next.ns, next.fcName, next.tried, next.wait, next.callback);
			}
			if (err && data && tried < this.maxRetries) {
				setTimeout(() => {
					this.read(lng, ns, fcName, tried + 1, wait * 2, callback);
				}, wait);
				return;
			}
			callback(err, data);
		};
		const fc = this.backend[fcName].bind(this.backend);
		if (fc.length === 2) {
			try {
				const r = fc(lng, ns);
				if (r && typeof r.then === "function") r.then((data) => resolver(null, data)).catch(resolver);
				else resolver(null, r);
			} catch (err) {
				resolver(err);
			}
			return;
		}
		return fc(lng, ns, resolver);
	}
	prepareLoading(languages, namespaces, options = {}, callback) {
		if (!this.backend) {
			this.logger.warn("No backend was added via i18next.use. Will not load resources.");
			return callback && callback();
		}
		if (isString(languages)) languages = this.languageUtils.toResolveHierarchy(languages);
		if (isString(namespaces)) namespaces = [namespaces];
		const toLoad = this.queueLoad(languages, namespaces, options, callback);
		if (!toLoad.toLoad.length) {
			if (!toLoad.pending.length) callback();
			return null;
		}
		toLoad.toLoad.forEach((name) => {
			this.loadOne(name);
		});
	}
	load(languages, namespaces, callback) {
		this.prepareLoading(languages, namespaces, {}, callback);
	}
	reload(languages, namespaces, callback) {
		this.prepareLoading(languages, namespaces, { reload: true }, callback);
	}
	loadOne(name, prefix = "") {
		const s = name.split("|");
		const lng = s[0];
		const ns = s[1];
		this.read(lng, ns, "read", void 0, void 0, (err, data) => {
			if (err) this.logger.warn(`${prefix}loading namespace ${ns} for language ${lng} failed`, err);
			if (!err && data) this.logger.log(`${prefix}loaded namespace ${ns} for language ${lng}`, data);
			this.loaded(name, err, data);
		});
	}
	saveMissing(languages, namespace, key, fallbackValue, isUpdate, options = {}, clb = () => {}) {
		if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(namespace)) {
			this.logger.warn(`did not save key "${key}" as the namespace "${namespace}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
			return;
		}
		if (key === void 0 || key === null || key === "") return;
		if (this.backend?.create) {
			const opts = {
				...options,
				isUpdate
			};
			const fc = this.backend.create.bind(this.backend);
			if (fc.length < 6) try {
				let r;
				if (fc.length === 5) r = fc(languages, namespace, key, fallbackValue, opts);
				else r = fc(languages, namespace, key, fallbackValue);
				if (r && typeof r.then === "function") r.then((data) => clb(null, data)).catch(clb);
				else clb(null, r);
			} catch (err) {
				clb(err);
			}
			else fc(languages, namespace, key, fallbackValue, clb, opts);
		}
		if (!languages || !languages[0]) return;
		this.store.addResource(languages[0], namespace, key, fallbackValue);
	}
};
var get = () => ({
	debug: false,
	initAsync: true,
	ns: ["translation"],
	defaultNS: ["translation"],
	fallbackLng: ["dev"],
	fallbackNS: false,
	supportedLngs: false,
	nonExplicitSupportedLngs: false,
	load: "all",
	preload: false,
	keySeparator: ".",
	nsSeparator: ":",
	pluralSeparator: "_",
	contextSeparator: "_",
	enableSelector: false,
	partialBundledLanguages: false,
	saveMissing: false,
	updateMissing: false,
	saveMissingTo: "fallback",
	saveMissingPlurals: true,
	missingKeyHandler: false,
	missingInterpolationHandler: false,
	postProcess: false,
	postProcessPassResolved: false,
	returnNull: false,
	returnEmptyString: true,
	returnObjects: false,
	joinArrays: false,
	returnedObjectHandler: false,
	parseMissingKeyHandler: false,
	appendNamespaceToMissingKey: false,
	appendNamespaceToCIMode: false,
	overloadTranslationOptionHandler: (args) => {
		let ret = {};
		if (typeof args[1] === "object") ret = args[1];
		if (isString(args[1])) ret.defaultValue = args[1];
		if (isString(args[2])) ret.tDescription = args[2];
		if (typeof args[2] === "object" || typeof args[3] === "object") {
			const options = args[3] || args[2];
			Object.keys(options).forEach((key) => {
				ret[key] = options[key];
			});
		}
		return ret;
	},
	interpolation: {
		escapeValue: true,
		prefix: "{{",
		suffix: "}}",
		formatSeparator: ",",
		unescapePrefix: "-",
		nestingPrefix: "$t(",
		nestingSuffix: ")",
		nestingOptionsSeparator: ",",
		maxReplaces: 1e3,
		skipOnVariables: true
	},
	cacheInBuiltFormats: true
});
var transformOptions = (options) => {
	if (isString(options.ns)) options.ns = [options.ns];
	if (isString(options.fallbackLng)) options.fallbackLng = [options.fallbackLng];
	if (isString(options.fallbackNS)) options.fallbackNS = [options.fallbackNS];
	if (options.supportedLngs && !options.supportedLngs.includes("cimode")) options.supportedLngs = options.supportedLngs.concat(["cimode"]);
	return options;
};
var noop = () => {};
var bindMemberFunctions = (inst) => {
	Object.getOwnPropertyNames(Object.getPrototypeOf(inst)).forEach((mem) => {
		if (typeof inst[mem] === "function") inst[mem] = inst[mem].bind(inst);
	});
};
var instance = class I18n extends EventEmitter {
	constructor(options = {}, callback) {
		super();
		this.options = transformOptions(options);
		this.services = {};
		this.logger = baseLogger;
		this.modules = { external: [] };
		bindMemberFunctions(this);
		if (callback && !this.isInitialized && !options.isClone) {
			if (!this.options.initAsync) {
				this.init(options, callback);
				return this;
			}
			setTimeout(() => {
				this.init(options, callback);
			}, 0);
		}
	}
	init(options = {}, callback) {
		this.isInitializing = true;
		if (typeof options === "function") {
			callback = options;
			options = {};
		}
		if (options.defaultNS == null && options.ns) {
			if (isString(options.ns)) options.defaultNS = options.ns;
			else if (!options.ns.includes("translation")) options.defaultNS = options.ns[0];
		}
		const defOpts = get();
		this.options = {
			...defOpts,
			...this.options,
			...transformOptions(options)
		};
		this.options.interpolation = {
			...defOpts.interpolation,
			...this.options.interpolation
		};
		if (options.keySeparator !== void 0) this.options.userDefinedKeySeparator = options.keySeparator;
		if (options.nsSeparator !== void 0) this.options.userDefinedNsSeparator = options.nsSeparator;
		if (typeof this.options.overloadTranslationOptionHandler !== "function") this.options.overloadTranslationOptionHandler = defOpts.overloadTranslationOptionHandler;
		const createClassOnDemand = (ClassOrObject) => {
			if (!ClassOrObject) return null;
			if (typeof ClassOrObject === "function") return new ClassOrObject();
			return ClassOrObject;
		};
		if (!this.options.isClone) {
			if (this.modules.logger) baseLogger.init(createClassOnDemand(this.modules.logger), this.options);
			else baseLogger.init(null, this.options);
			let formatter;
			if (this.modules.formatter) formatter = this.modules.formatter;
			else formatter = Formatter;
			const lu = new LanguageUtil(this.options);
			this.store = new ResourceStore(this.options.resources, this.options);
			const s = this.services;
			s.logger = baseLogger;
			s.resourceStore = this.store;
			s.languageUtils = lu;
			s.pluralResolver = new PluralResolver(lu, { prepend: this.options.pluralSeparator });
			if (formatter) {
				s.formatter = createClassOnDemand(formatter);
				if (s.formatter.init) s.formatter.init(s, this.options);
				this.options.interpolation.format = s.formatter.format.bind(s.formatter);
			}
			s.interpolator = new Interpolator(this.options);
			s.utils = { hasLoadedNamespace: this.hasLoadedNamespace.bind(this) };
			s.backendConnector = new Connector(createClassOnDemand(this.modules.backend), s.resourceStore, s, this.options);
			s.backendConnector.on("*", (event, ...args) => {
				this.emit(event, ...args);
			});
			if (this.modules.languageDetector) {
				s.languageDetector = createClassOnDemand(this.modules.languageDetector);
				if (s.languageDetector.init) s.languageDetector.init(s, this.options.detection, this.options);
			}
			if (this.modules.i18nFormat) {
				s.i18nFormat = createClassOnDemand(this.modules.i18nFormat);
				if (s.i18nFormat.init) s.i18nFormat.init(this);
			}
			this.translator = new Translator(this.services, this.options);
			this.translator.on("*", (event, ...args) => {
				this.emit(event, ...args);
			});
			this.modules.external.forEach((m) => {
				if (m.init) m.init(this);
			});
		}
		this.format = this.options.interpolation.format;
		if (!callback) callback = noop;
		if (this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
			const codes = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
			if (codes.length > 0 && codes[0] !== "dev") this.options.lng = codes[0];
		}
		if (!this.services.languageDetector && !this.options.lng) this.logger.warn("init: no languageDetector is used and no lng is defined");
		[
			"getResource",
			"hasResourceBundle",
			"getResourceBundle",
			"getDataByLanguage"
		].forEach((fcName) => {
			this[fcName] = (...args) => this.store[fcName](...args);
		});
		[
			"addResource",
			"addResources",
			"addResourceBundle",
			"removeResourceBundle"
		].forEach((fcName) => {
			this[fcName] = (...args) => {
				this.store[fcName](...args);
				return this;
			};
		});
		const deferred = defer$1();
		const load = () => {
			const finish = (err, t) => {
				this.isInitializing = false;
				if (this.isInitialized && !this.initializedStoreOnce) this.logger.warn("init: i18next is already initialized. You should call init just once!");
				this.isInitialized = true;
				if (!this.options.isClone) this.logger.log("initialized", this.options);
				this.emit("initialized", this.options);
				deferred.resolve(t);
				callback(err, t);
			};
			if ((this.languages || this.isLanguageChangingTo) && !this.isInitialized) return finish(null, this.t.bind(this));
			this.changeLanguage(this.options.lng, finish);
		};
		if (this.options.resources || !this.options.initAsync) load();
		else setTimeout(load, 0);
		return deferred;
	}
	loadResources(language, callback = noop) {
		let usedCallback = callback;
		const usedLng = isString(language) ? language : this.language;
		if (typeof language === "function") usedCallback = language;
		if (!this.options.resources || this.options.partialBundledLanguages) {
			if (usedLng?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return usedCallback();
			const toLoad = [];
			const append = (lng) => {
				if (!lng) return;
				if (lng === "cimode") return;
				this.services.languageUtils.toResolveHierarchy(lng).forEach((l) => {
					if (l === "cimode") return;
					if (!toLoad.includes(l)) toLoad.push(l);
				});
			};
			if (!usedLng) this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((l) => append(l));
			else append(usedLng);
			this.options.preload?.forEach?.((l) => append(l));
			this.services.backendConnector.load(toLoad, this.options.ns, (e) => {
				if (!e && !this.resolvedLanguage && this.language) this.setResolvedLanguage(this.language);
				usedCallback(e);
			});
		} else usedCallback(null);
	}
	reloadResources(lngs, ns, callback) {
		const deferred = defer$1();
		if (typeof lngs === "function") {
			callback = lngs;
			lngs = void 0;
		}
		if (typeof ns === "function") {
			callback = ns;
			ns = void 0;
		}
		if (!lngs) lngs = this.languages;
		if (!ns) ns = this.options.ns;
		if (!callback) callback = noop;
		this.services.backendConnector.reload(lngs, ns, (err) => {
			deferred.resolve();
			callback(err);
		});
		return deferred;
	}
	use(module) {
		if (!module) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
		if (!module.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
		if (module.type === "backend") this.modules.backend = module;
		if (module.type === "logger" || module.log && module.warn && module.error) this.modules.logger = module;
		if (module.type === "languageDetector") this.modules.languageDetector = module;
		if (module.type === "i18nFormat") this.modules.i18nFormat = module;
		if (module.type === "postProcessor") postProcessor.addPostProcessor(module);
		if (module.type === "formatter") this.modules.formatter = module;
		if (module.type === "3rdParty") this.modules.external.push(module);
		return this;
	}
	setResolvedLanguage(l) {
		if (!l || !this.languages) return;
		if (["cimode", "dev"].includes(l)) return;
		for (let li = 0; li < this.languages.length; li++) {
			const lngInLngs = this.languages[li];
			if (["cimode", "dev"].includes(lngInLngs)) continue;
			if (this.store.hasLanguageSomeTranslations(lngInLngs)) {
				this.resolvedLanguage = lngInLngs;
				break;
			}
		}
		if (!this.resolvedLanguage && !this.languages.includes(l) && this.store.hasLanguageSomeTranslations(l)) {
			this.resolvedLanguage = l;
			this.languages.unshift(l);
		}
	}
	changeLanguage(lng, callback) {
		this.isLanguageChangingTo = lng;
		const deferred = defer$1();
		this.emit("languageChanging", lng);
		const setLngProps = (l) => {
			this.language = l;
			this.languages = this.services.languageUtils.toResolveHierarchy(l);
			this.resolvedLanguage = void 0;
			this.setResolvedLanguage(l);
		};
		const done = (err, l) => {
			if (l) {
				if (this.isLanguageChangingTo === lng) {
					setLngProps(l);
					this.translator.changeLanguage(l);
					this.isLanguageChangingTo = void 0;
					this.emit("languageChanged", l);
					this.logger.log("languageChanged", l);
				}
			} else this.isLanguageChangingTo = void 0;
			deferred.resolve((...args) => this.t(...args));
			if (callback) callback(err, (...args) => this.t(...args));
		};
		const setLng = (lngs) => {
			if (!lng && !lngs && this.services.languageDetector) lngs = [];
			const fl = isString(lngs) ? lngs : lngs && lngs[0];
			const l = this.store.hasLanguageSomeTranslations(fl) ? fl : this.services.languageUtils.getBestMatchFromCodes(isString(lngs) ? [lngs] : lngs);
			if (l) {
				if (!this.language) setLngProps(l);
				if (!this.translator.language) this.translator.changeLanguage(l);
				this.services.languageDetector?.cacheUserLanguage?.(l);
			}
			this.loadResources(l, (err) => {
				done(err, l);
			});
		};
		if (!lng && this.services.languageDetector && !this.services.languageDetector.async) setLng(this.services.languageDetector.detect());
		else if (!lng && this.services.languageDetector && this.services.languageDetector.async) if (this.services.languageDetector.detect.length === 0) this.services.languageDetector.detect().then(setLng);
		else this.services.languageDetector.detect(setLng);
		else setLng(lng);
		return deferred;
	}
	getFixedT(lng, ns, keyPrefix, fixedOpts) {
		const scopeNs = fixedOpts?.scopeNs;
		const fixedT = (key, opts, ...rest) => {
			let o;
			if (typeof opts !== "object") o = this.options.overloadTranslationOptionHandler([key, opts].concat(rest));
			else o = { ...opts };
			o.lng = o.lng || fixedT.lng;
			o.lngs = o.lngs || fixedT.lngs;
			const explicitCallNs = o.ns !== void 0 && o.ns !== null;
			o.ns = o.ns || fixedT.ns;
			if (o.keyPrefix !== "") o.keyPrefix = o.keyPrefix || keyPrefix || fixedT.keyPrefix;
			const selectorOpts = {
				...this.options,
				...o
			};
			if (Array.isArray(scopeNs) && !explicitCallNs) selectorOpts.ns = scopeNs;
			if (typeof o.keyPrefix === "function") o.keyPrefix = keysFromSelector(o.keyPrefix, selectorOpts);
			const keySeparator = this.options.keySeparator || ".";
			let resultKey;
			if (o.keyPrefix && Array.isArray(key)) resultKey = key.map((k) => {
				if (typeof k === "function") k = keysFromSelector(k, selectorOpts);
				return `${o.keyPrefix}${keySeparator}${k}`;
			});
			else {
				if (typeof key === "function") key = keysFromSelector(key, selectorOpts);
				resultKey = o.keyPrefix ? `${o.keyPrefix}${keySeparator}${key}` : key;
			}
			return this.t(resultKey, o);
		};
		if (isString(lng)) fixedT.lng = lng;
		else fixedT.lngs = lng;
		fixedT.ns = ns;
		fixedT.keyPrefix = keyPrefix;
		return fixedT;
	}
	t(...args) {
		return this.translator?.translate(...args);
	}
	exists(...args) {
		return this.translator?.exists(...args);
	}
	setDefaultNamespace(ns) {
		this.options.defaultNS = ns;
	}
	hasLoadedNamespace(ns, options = {}) {
		if (!this.isInitialized) {
			this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages);
			return false;
		}
		if (!this.languages || !this.languages.length) {
			this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages);
			return false;
		}
		const lng = options.lng || this.resolvedLanguage || this.languages[0];
		const fallbackLng = this.options ? this.options.fallbackLng : false;
		const lastLng = this.languages[this.languages.length - 1];
		if (lng.toLowerCase() === "cimode") return true;
		const loadNotPending = (l, n) => {
			const loadState = this.services.backendConnector.state[`${l}|${n}`];
			return loadState === -1 || loadState === 0 || loadState === 2;
		};
		if (options.precheck) {
			const preResult = options.precheck(this, loadNotPending);
			if (preResult !== void 0) return preResult;
		}
		if (this.hasResourceBundle(lng, ns)) return true;
		if (!this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages) return true;
		if (loadNotPending(lng, ns) && (!fallbackLng || loadNotPending(lastLng, ns))) return true;
		return false;
	}
	loadNamespaces(ns, callback) {
		const deferred = defer$1();
		if (!this.options.ns) {
			if (callback) callback();
			return Promise.resolve();
		}
		if (isString(ns)) ns = [ns];
		ns.forEach((n) => {
			if (!this.options.ns.includes(n)) this.options.ns.push(n);
		});
		this.loadResources((err) => {
			deferred.resolve();
			if (callback) callback(err);
		});
		return deferred;
	}
	loadLanguages(lngs, callback) {
		const deferred = defer$1();
		if (isString(lngs)) lngs = [lngs];
		const preloaded = this.options.preload || [];
		const newLngs = lngs.filter((lng) => !preloaded.includes(lng) && this.services.languageUtils.isSupportedCode(lng));
		if (!newLngs.length) {
			if (callback) callback();
			return Promise.resolve();
		}
		this.options.preload = preloaded.concat(newLngs);
		this.loadResources((err) => {
			deferred.resolve();
			if (callback) callback(err);
		});
		return deferred;
	}
	dir(lng) {
		if (!lng) lng = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language);
		if (!lng) return "rtl";
		try {
			const l = new Intl.Locale(lng);
			if (l && l.getTextInfo) {
				const ti = l.getTextInfo();
				if (ti && ti.direction) return ti.direction;
			}
		} catch (e) {}
		const rtlLngs = [
			"ar",
			"shu",
			"sqr",
			"ssh",
			"xaa",
			"yhd",
			"yud",
			"aao",
			"abh",
			"abv",
			"acm",
			"acq",
			"acw",
			"acx",
			"acy",
			"adf",
			"ads",
			"aeb",
			"aec",
			"afb",
			"ajp",
			"apc",
			"apd",
			"arb",
			"arq",
			"ars",
			"ary",
			"arz",
			"auz",
			"avl",
			"ayh",
			"ayl",
			"ayn",
			"ayp",
			"bbz",
			"pga",
			"he",
			"iw",
			"ps",
			"pbt",
			"pbu",
			"pst",
			"prp",
			"prd",
			"ug",
			"ur",
			"ydd",
			"yds",
			"yih",
			"ji",
			"yi",
			"hbo",
			"men",
			"xmn",
			"fa",
			"jpr",
			"peo",
			"pes",
			"prs",
			"dv",
			"sam",
			"ckb"
		];
		const languageUtils = this.services?.languageUtils || new LanguageUtil(get());
		if (lng.toLowerCase().indexOf("-latn") > 1) return "ltr";
		return rtlLngs.includes(languageUtils.getLanguagePartFromCode(lng)) || lng.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
	}
	static createInstance(options = {}, callback) {
		const instance = new I18n(options, callback);
		instance.createInstance = I18n.createInstance;
		return instance;
	}
	cloneInstance(options = {}, callback = noop) {
		const forkResourceStore = options.forkResourceStore;
		if (forkResourceStore) delete options.forkResourceStore;
		const mergedOptions = {
			...this.options,
			...options,
			isClone: true
		};
		const clone = new I18n(mergedOptions);
		if (options.debug !== void 0 || options.prefix !== void 0) clone.logger = clone.logger.clone(options);
		[
			"store",
			"services",
			"language"
		].forEach((m) => {
			clone[m] = this[m];
		});
		clone.services = { ...this.services };
		clone.services.utils = { hasLoadedNamespace: clone.hasLoadedNamespace.bind(clone) };
		if (forkResourceStore) {
			clone.store = new ResourceStore(Object.keys(this.store.data).reduce((prev, l) => {
				prev[l] = { ...this.store.data[l] };
				prev[l] = Object.keys(prev[l]).reduce((acc, n) => {
					acc[n] = { ...prev[l][n] };
					return acc;
				}, prev[l]);
				return prev;
			}, {}), mergedOptions);
			clone.services.resourceStore = clone.store;
		}
		if (options.interpolation) {
			const mergedInterpolation = {
				...get().interpolation,
				...this.options.interpolation,
				...options.interpolation
			};
			const mergedForInterpolator = {
				...mergedOptions,
				interpolation: mergedInterpolation
			};
			clone.services.interpolator = new Interpolator(mergedForInterpolator);
		}
		clone.translator = new Translator(clone.services, mergedOptions);
		clone.translator.on("*", (event, ...args) => {
			clone.emit(event, ...args);
		});
		clone.init(mergedOptions, callback);
		clone.translator.options = mergedOptions;
		clone.translator.backendConnector.services.utils = { hasLoadedNamespace: clone.hasLoadedNamespace.bind(clone) };
		return clone;
	}
	toJSON() {
		return {
			options: this.options,
			store: this.store,
			language: this.language,
			languages: this.languages,
			resolvedLanguage: this.resolvedLanguage
		};
	}
}.createInstance();
var createInstance = instance.createInstance;
instance.dir;
instance.init;
instance.loadResources;
instance.reloadResources;
instance.use;
instance.changeLanguage;
instance.getFixedT;
instance.t;
instance.exists;
instance.setDefaultNamespace;
instance.hasLoadedNamespace;
instance.loadNamespaces;
instance.loadLanguages;
//#endregion
//#region node_modules/@sanity/validation/lib/validateDocument-CYEdxAfl.js
/** Machine-readable codes emitted by built-in document validation. @beta */
var validationMarkerCodes = {
	arrayDuplicateItem: "array.duplicate-item",
	arrayExactLength: "array.exact-length",
	arrayMaximumLength: "array.maximum-length",
	arrayMinimumLength: "array.minimum-length",
	assetRequired: "asset.required",
	custom: "custom",
	dateInvalidFormat: "date.invalid-format",
	dateMaximum: "date.maximum",
	dateMinimum: "date.minimum",
	documentUnknownType: "document.unknown-type",
	mediaCustom: "media.custom",
	mediaInvalidReference: "media.invalid-reference",
	mediaNotFound: "media.not-found",
	numberGreaterThan: "number.greater-than",
	numberInteger: "number.integer",
	numberLessThan: "number.less-than",
	numberMaximum: "number.maximum",
	numberMinimum: "number.minimum",
	numberPrecision: "number.precision",
	objectUnknownField: "object.unknown-field",
	referenceInvalid: "reference.invalid",
	referenceNotPublished: "reference.not-published",
	ruleAllFailed: "rule.all-failed",
	ruleEitherFailed: "rule.either-failed",
	slugInvalidType: "slug.invalid-type",
	slugMissingCurrent: "slug.missing-current",
	slugNotUnique: "slug.not-unique",
	stringEmail: "string.email",
	stringExactLength: "string.exact-length",
	stringLowercase: "string.lowercase",
	stringMaximumLength: "string.maximum-length",
	stringMinimumLength: "string.minimum-length",
	stringRegexMatch: "string.regex-match",
	stringRegexMismatch: "string.regex-mismatch",
	stringUppercase: "string.uppercase",
	stringUrlCredentialsNotAllowed: "string.url.credentials-not-allowed",
	stringUrlInvalid: "string.url.invalid",
	stringUrlNotAbsolute: "string.url.not-absolute",
	stringUrlNotRelative: "string.url.not-relative",
	stringUrlSchemeNotAllowed: "string.url.scheme-not-allowed",
	validationException: "validation.exception",
	validationFailed: "validation.failed",
	valueNotAllowed: "value.not-allowed",
	valueRequired: "value.required",
	valueTypeMismatch: "value.type-mismatch"
};
function abortSignalAsObservable(signal) {
	return new import_cjs.Observable((subscriber) => {
		let onAbort = () => subscriber.error(signal.reason);
		if (signal.aborted) {
			onAbort();
			return;
		}
		return signal.addEventListener("abort", onAbort, { once: !0 }), () => signal.removeEventListener("abort", onAbort);
	});
}
function cancelWith(signal) {
	return (source) => signal ? source.pipe((0, import_cjs.takeUntil)(abortSignalAsObservable(signal))) : source;
}
var ClientUnavailableError = class extends Error {
	name = "ClientUnavailableError";
	constructor() {
		super("A Sanity client is required to run this validation check");
	}
};
var validationLocaleStrings = {
	"array.exact-length": "Must have exactly {{wantedLength}} items",
	"array.exact-length_blocks": "Must have exactly {{wantedLength}} blocks",
	"array.item-duplicate": "Can't be a duplicate",
	"array.maximum-length": "Must have at most {{maxLength}} items",
	"array.maximum-length_blocks": "Must have at most {{maxLength}} blocks",
	"array.minimum-length": "Must have at least {{minLength}} items",
	"array.minimum-length_blocks": "Must have at least {{minLength}} blocks",
	"date.invalid-format": "Must be a valid ISO-8601 formatted date string",
	"date.maximum": "Must be at or before {{maxDate}}",
	"date.minimum": "Must be at or after {{minDate}}",
	"generic.incorrect-type": "Expected type \"{{expectedType}}\", got \"{{actualType}}\"",
	"generic.not-allowed": "Value did not match any allowed values",
	"generic.not-allowed_hint": "Value \"{{hint}}\" did not match any allowed values",
	"generic.required": "Required",
	"number.greater-than": "Must be greater than {{threshold}}",
	"number.less-than": "Must be less than {{threshold}}",
	"number.maximum": "Must be lower than or equal to {{maxNumber}}",
	"number.maximum-precision": "Max precision is {{limit}}",
	"number.minimum": "Must be greater than or equal to {{minNumber}}",
	"number.non-integer": "Must be an integer",
	"object.asset-required": "Asset is required",
	"object.asset-required_file": "File is required",
	"object.asset-required_image": "Image is required",
	"object.media-not-found": "The asset could not be found in the Media Library",
	"object.not-media-library-asset": "Must be a reference to a Media Library asset",
	"object.not-reference": "Must be a reference to a document",
	"object.reference-not-published": "Referenced document must be published",
	"slug.missing-current": "Slug must have a value",
	"slug.not-object": "Slug must be an object",
	"slug.not-unique": "Slug is already in use",
	"string.email": "Must be a valid email address",
	"string.exact-length": "Must be exactly {{wantedLength}} characters long",
	"string.lowercase": "Must be all lowercase characters",
	"string.maximum-length": "Must be at most {{maxLength}} characters long",
	"string.minimum-length": "Must be at least {{minLength}} characters long",
	"string.regex-does-not-match": "Does not match \"{{name}}\"-pattern",
	"string.regex-match": "Should not match \"{{name}}\"-pattern",
	"string.uppercase": "Must be all uppercase characters",
	"string.url.disallowed-scheme": "Does not match allowed protocols/schemes",
	"string.url.includes-credentials": "Username/password not allowed",
	"string.url.invalid": "Not a valid URL",
	"string.url.not-absolute": "Relative URLs are not allowed",
	"string.url.not-relative": "Only relative URLs are allowed"
};
var fallbackLocaleSource;
function getFallbackLocaleSource() {
	if (fallbackLocaleSource) return fallbackLocaleSource;
	let i18n = createInstance({
		defaultNS: "validation",
		fallbackLng: "en-US",
		initAsync: !1,
		interpolation: { escapeValue: !1 },
		lng: "en-US",
		ns: ["validation"],
		resources: { "en-US": { validation: validationLocaleStrings } },
		supportedLngs: ["en-US"]
	});
	return i18n.init(), fallbackLocaleSource = {
		currentLocale: { id: "en-US" },
		loadNamespaces: (namespaces) => i18n.loadNamespaces(namespaces),
		t: i18n.t
	}, fallbackLocaleSource;
}
var internalValidators = /* @__PURE__ */ new WeakSet();
function markInternalValidator(validator) {
	return internalValidators.add(validator), validator;
}
function isInternalValidator(validator) {
	return typeof validator == "function" && internalValidators.has(validator);
}
function resolveConditionalProperty(property, context) {
	let { currentUser, document, parent, value, path } = context;
	return typeof property == "boolean" || property === void 0 ? !!property : property({
		document,
		parent,
		value,
		currentUser,
		path
	}) === !0;
}
function pathToString(path = []) {
	return path.reduce((target, segment, i) => {
		let segmentType = typeof segment;
		if (segmentType === "number") return `${target}[${segment}]`;
		if (segmentType === "string") return `${target}${i === 0 ? "" : "."}${segment}`;
		if (isKeyedObject(segment)) return `${target}[_key=="${segment._key}"]`;
		throw Error(`Unsupported path segment "${segment}"`);
	}, "");
}
function convertToValidationMarker(validatorResult, level, context, fallback = { code: validationMarkerCodes.validationFailed }) {
	if (!context) throw Error("missing context");
	if (validatorResult === !0) return [];
	if (Array.isArray(validatorResult)) return validatorResult.flatMap((child) => convertToValidationMarker(child, level, context, fallback));
	if (typeof validatorResult == "string") return convertToValidationMarker({ message: validatorResult }, level, context, fallback);
	if (typeof validatorResult.message != "string") throw Error(`${pathToString(context.path)}: Validator must return 'true' if valid or an error message as a string on errors`);
	let { message, __internal_metadata } = validatorResult, code = validatorResult.code || fallback.code, details = validatorResult.details || fallback.details, normalizedPaths = [];
	validatorResult.path && normalizedPaths.push(validatorResult.path);
	for (let path of validatorResult.paths || []) normalizedPaths.push(path);
	return normalizedPaths.length ? normalizedPaths.map((path) => ({
		code,
		...details && { details },
		path: (context.path || []).concat(path),
		level: level || "error",
		item: { message },
		message,
		__internal_metadata
	})) : [{
		code,
		...details && { details },
		level: level || "error",
		item: { message },
		message,
		path: context.path || [],
		__internal_metadata
	}];
}
/**
* Extracts the correct localized validation message based on given locale source
*
* @param message - Localized messages to extract string from
* @param i18n - Locale source, holding the current locale
* @returns The localized string, or a fallback "Unknown error" if not found
* @internal
*/
function localizeMessage(message, i18n) {
	let { currentLocale } = i18n, locale = currentLocale.id;
	if (message[locale]) return message[locale];
	if (locale.includes("-")) {
		let language = locale.split("-", 1)[0];
		if (message[language]) return message[language];
	}
	return message["en-US"] || message["en-GB"] || message.en || "Unknown validation error (not localized)";
}
/**
* Check if passed message/result is a localized message object
*
* @param message - Message to check
* @returns True if message is a localized message object, false otherwise
* @internal
*/
function isLocalizedMessages(message) {
	return message !== !0 && message !== void 0 && typeof message != "string" && isPlainObject(message) && !("message" in message);
}
/**
* Modified version of fast-deep-equal (https://github.com/epoberezkin/fast-deep-equal)
* MIT-licensed, copyright (c) 2017 Evgeny Poberezkin
**/
function deepEqualsIgnoreKey(a, b) {
	if (a === b) return !0;
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length != b.length) return !1;
		for (let i = 0; i < a.length; i++) if (!deepEqualsIgnoreKey(a[i], b[i])) return !1;
		return !0;
	}
	if (Array.isArray(a) != Array.isArray(b)) return !1;
	if (a && b && typeof a == "object" && typeof b == "object") {
		let keys = Object.keys(a).filter((key) => key !== "_key");
		if (keys.length !== Object.keys(b).filter((key) => key !== "_key").length) return !1;
		if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
		if (a instanceof Date != b instanceof Date) return !1;
		if (a instanceof RegExp && b instanceof RegExp) return a.toString() == b.toString();
		if (a instanceof RegExp != b instanceof RegExp) return !1;
		for (let i = 0; i < keys.length; i++) if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return !1;
		for (let i = 0; i < keys.length; i++) {
			let key = keys[i];
			if (!deepEqualsIgnoreKey(a[key], b[key])) return !1;
		}
		return !0;
	}
	return !1;
}
var _toString = {}.toString;
var builtIns = [
	Object,
	Function,
	Array,
	String,
	Boolean,
	Number,
	Date,
	RegExp,
	Error
];
function isBuiltIn(_constructor) {
	for (let i = 0; i < builtIns.length; i++) if (builtIns[i] === _constructor) return !0;
	return !1;
}
function typeString(obj) {
	let stringType = _toString.call(obj).slice(8, -1);
	if (obj == null) return stringType.toLowerCase();
	let constructorType = obj.constructor;
	return constructorType && !isBuiltIn(constructorType) ? constructorType.name : stringType;
}
var SLOW_VALIDATOR_TIMEOUT = 5e3;
var formatValidationErrors = (options) => {
	let message = options.message || (options.results.length === 1 ? options.results[0]?.message : options.i18n.t("{{messages, list}}", {
		messages: options.results.map((err) => err.message || err.item?.message),
		formatParams: { messages: {
			style: "long",
			type: options.operation
		} }
	}));
	return {
		code: options.operation === "conjunction" ? validationMarkerCodes.ruleAllFailed : validationMarkerCodes.ruleEitherFailed,
		details: { causes: options.results.map(({ code, details, item, message: causeMessage, path }) => ({
			code: code || validationMarkerCodes.validationFailed,
			details,
			message: causeMessage || item?.message,
			path
		})) },
		message: message || "Validation failed"
	};
};
var genericValidators = {
	type: (expectedType, value, message, { i18n }) => {
		let actualType = typeString(value);
		return actualType !== expectedType && actualType !== "undefined" ? {
			code: validationMarkerCodes.valueTypeMismatch,
			details: {
				actualType,
				expectedType
			},
			message: message || i18n.t("validation:generic.incorrect-type", {
				actualType,
				expectedType
			})
		} : !0;
	},
	presence: (expected, value, message, { i18n }) => value === void 0 && expected === "required" ? {
		code: validationMarkerCodes.valueRequired,
		message: message || i18n.t("validation:generic.required")
	} : !0,
	all: async (children, value, message, context) => {
		let results = (await Promise.all(children.map((child) => child.validate(value, context)))).flat();
		return results.length === 0 || formatValidationErrors({
			message,
			results,
			operation: "conjunction",
			i18n: context.i18n
		});
	},
	either: async (children, value, message, context) => {
		let resolved = await Promise.all(children.map((child) => child.validate(value, context))), results = resolved.flat();
		return resolved.find((result) => !result.length) ? !0 : formatValidationErrors({
			message,
			results,
			operation: "disjunction",
			i18n: context.i18n
		});
	},
	valid: (allowedValues, actual, message, { i18n }) => {
		let valueType = typeof actual;
		if (valueType === "undefined") return !0;
		let value = (valueType === "number" || valueType === "string") && `${actual}`, strValue = value && value.length > 30 ? `${value.slice(0, 30)}…` : value;
		return allowedValues.some((expected) => deepEqualsIgnoreKey(expected, actual)) ? !0 : {
			code: validationMarkerCodes.valueNotAllowed,
			details: { allowedValuesCount: allowedValues.length },
			message: message || i18n.t("validation:generic.not-allowed", value ? {
				context: "hint",
				replace: { hint: strValue }
			} : {})
		};
	},
	custom: async (fn, value, message, context) => {
		let slowTimer = setTimeout(() => {
			context.environment === "studio" && console.warn(`Custom validator at ${pathToString(context.path)} has taken more than ${SLOW_VALIDATOR_TIMEOUT}ms to respond`);
		}, SLOW_VALIDATOR_TIMEOUT), result;
		try {
			result = await fn(value, context);
		} finally {
			clearTimeout(slowTimer);
		}
		return isLocalizedMessages(result) ? localizeMessage(result, context.i18n) : typeof result == "string" && message || result;
	}
};
var arrayValidators = {
	...genericValidators,
	min: (minLength, value, message, { i18n, type }) => {
		if (!value || value.length >= minLength) return !0;
		let context = isArrayOfBlocksSchemaType(type) ? "blocks" : void 0;
		return {
			code: validationMarkerCodes.arrayMinimumLength,
			details: {
				actualLength: value.length,
				minimumLength: minLength
			},
			message: message || i18n.t("validation:array.minimum-length", {
				minLength,
				context
			})
		};
	},
	max: (maxLength, value, message, { i18n, type }) => {
		if (!value || value.length <= maxLength) return !0;
		let context = isArrayOfBlocksSchemaType(type) ? "blocks" : void 0;
		return {
			code: validationMarkerCodes.arrayMaximumLength,
			details: {
				actualLength: value.length,
				maximumLength: maxLength
			},
			message: message || i18n.t("validation:array.maximum-length", {
				maxLength,
				context
			})
		};
	},
	length: (wantedLength, value, message, { i18n, type }) => {
		if (!value || value.length === wantedLength) return !0;
		let context = isArrayOfBlocksSchemaType(type) ? "blocks" : void 0;
		return {
			code: validationMarkerCodes.arrayExactLength,
			details: {
				actualLength: value.length,
				expectedLength: wantedLength
			},
			message: message || i18n.t("validation:array.exact-length", {
				wantedLength,
				context
			})
		};
	},
	presence: (flag, value, message, { i18n }) => flag === "required" && !value ? {
		code: validationMarkerCodes.valueRequired,
		message: message || i18n.t("validation:generic.required", { context: "array" })
	} : !0,
	valid: (allowedValues, values, message, { i18n }) => {
		if (values === void 0) return !0;
		let paths = [];
		for (let i = 0; i < values.length; i++) {
			let value = values[i];
			if (allowedValues.some((expected) => deepEqualsIgnoreKey(expected, value))) continue;
			let pathSegment = value && value._key ? { _key: value._key } : i;
			paths.push([pathSegment]);
		}
		let sharedMessage = message || i18n.t("validation:generic.not-allowed");
		return paths.map((path) => ({
			code: validationMarkerCodes.valueNotAllowed,
			details: { allowedValuesCount: allowedValues.length },
			message: sharedMessage,
			path
		}));
	},
	unique: (_unused, value, message, { i18n }) => {
		let dupeIndices = [];
		if (!value) return !0;
		for (let x = 0; x < value.length; x++) for (let y = x + 1; y < value.length; y++) {
			let itemA = value[x], itemB = value[y];
			deepEqualsIgnoreKey(itemA, itemB) && (dupeIndices.indexOf(x) === -1 && dupeIndices.push(x), dupeIndices.indexOf(y) === -1 && dupeIndices.push(y));
		}
		let paths = dupeIndices.map((idx) => {
			let item = value[idx];
			return [item && item._key ? { _key: item._key } : idx];
		}), sharedMessage = message || i18n.t("validation:array.item-duplicate");
		return paths.map((path) => ({
			code: validationMarkerCodes.arrayDuplicateItem,
			message: sharedMessage,
			path
		}));
	}
};
var booleanValidators = {
	...genericValidators,
	presence: (flag, value, message, { i18n }) => flag === "required" && typeof value != "boolean" ? {
		code: validationMarkerCodes.valueRequired,
		message: message || i18n.t("validation:generic.required", { context: "boolean" })
	} : !0
};
function getTypeChain(type, visited = /* @__PURE__ */ new Set()) {
	return !type || visited.has(type) ? [] : (visited.add(type), [...type.type ? getTypeChain(type.type, visited) : [], type]);
}
function isRecord$1(obj) {
	return typeof obj == "object" && !!obj && !Array.isArray(obj);
}
var isoDate = /^(?:[-+]\d{2})?(?:\d{4}(?!\d{2}\b))(?:(-?)(?:(?:0[1-9]|1[0-2])(?:\1(?:[12]\d|0[1-9]|3[01]))?|W(?:[0-4]\d|5[0-2])(?:-?[1-7])?|(?:00[1-9]|0[1-9]\d|[12]\d{2}|3(?:[0-5]\d|6[1-6])))(?![T]$|[T][\d]+Z$)(?:[T\s](?:(?:(?:[01]\d|2[0-3])(?:(:?)[0-5]\d)?|24:?00)(?:[.,]\d+(?!:))?)(?:\2[0-5]\d(?:[.,]\d+)?)?(?:[Z]|(?:[+-])(?:[01]\d|2[0-3])(?::?[0-5]\d)?)?)?)?$/;
var getFormattedDate = (type, value, options) => {
	let dateOnly = getTypeChain(type).some((candidate) => candidate.name === "date"), dateFormat = options?.dateFormat || "YYYY-MM-DD", timeFormat = options?.timeFormat || "HH:mm";
	return format(value, dateOnly ? dateFormat : `${dateFormat} ${timeFormat}`, { useUTC: dateOnly });
};
function parseDate(date, throwOnError = !1) {
	if (!date) return null;
	if (date === "now") return /* @__PURE__ */ new Date();
	let parsed = new Date(date), isInvalid = isNaN(parsed.getTime());
	if (isInvalid && throwOnError) throw Error(`Unable to parse "${date}" to a date`);
	return isInvalid ? null : parsed;
}
var dateValidators = {
	...genericValidators,
	type: (_unused, value, message, { i18n }) => value === void 0 || isoDate.test(`${value}`) ? !0 : {
		code: validationMarkerCodes.dateInvalidFormat,
		details: { actualValue: value },
		message: message || i18n.t("validation:date.invalid-format")
	},
	min: (minDate, value, message, { type, i18n }) => {
		let dateVal = parseDate(value), minDateVal = parseDate(minDate, !0);
		if (!dateVal || !value || dateVal >= minDateVal) return !0;
		if (!type) throw Error("`type` was not provided in validation context.");
		let dateTimeOptions = isRecord$1(type.options) ? type.options : {};
		return {
			code: validationMarkerCodes.dateMinimum,
			details: {
				actualValue: value,
				minimum: minDate
			},
			message: message || i18n.t("validation:date.minimum", {
				minDate: getFormattedDate(type, minDateVal, dateTimeOptions),
				providedMinDate: minDate
			})
		};
	},
	max: (maxDate, value, message, { type, i18n }) => {
		let dateVal = parseDate(value), maxDateVal = parseDate(maxDate, !0);
		if (!dateVal || !value || dateVal <= maxDateVal) return !0;
		if (!type) throw Error("`type` was not provided in validation context.");
		let dateTimeOptions = isRecord$1(type.options) ? type.options : {};
		return {
			code: validationMarkerCodes.dateMaximum,
			details: {
				actualValue: value,
				maximum: maxDate
			},
			message: message || i18n.t("validation:date.maximum", {
				maxDate: getFormattedDate(type, maxDateVal, dateTimeOptions),
				providedMaxDate: maxDate
			})
		};
	}
};
var precisionRx = /(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/;
var numberValidators = {
	...genericValidators,
	integer: (_unused, value, message, { i18n }) => Number.isInteger(value) ? !0 : {
		code: validationMarkerCodes.numberInteger,
		details: { actualValue: value },
		message: message || i18n.t("validation:number.non-integer")
	},
	precision: (limit, value, message, { i18n }) => {
		if (value === void 0) return !0;
		let places = value.toString().match(precisionRx), decimals = Math.max((places[1] ? places[1].length : 0) - (places[2] ? parseInt(places[2], 10) : 0), 0);
		return decimals > limit ? {
			code: validationMarkerCodes.numberPrecision,
			details: {
				actualPrecision: decimals,
				maximumPrecision: limit
			},
			message: message || i18n.t("validation:number.maximum-precision", { limit })
		} : !0;
	},
	min: (minNumber, value, message, { i18n }) => value >= minNumber || {
		code: validationMarkerCodes.numberMinimum,
		details: {
			actualValue: value,
			minimum: minNumber
		},
		message: message || i18n.t("validation:number.minimum", { minNumber })
	},
	max: (maxNumber, value, message, { i18n }) => value <= maxNumber || {
		code: validationMarkerCodes.numberMaximum,
		details: {
			actualValue: value,
			maximum: maxNumber
		},
		message: message || i18n.t("validation:number.maximum", { maxNumber })
	},
	greaterThan: (threshold, value, message, { i18n }) => value > threshold || {
		code: validationMarkerCodes.numberGreaterThan,
		details: {
			actualValue: value,
			threshold
		},
		message: message || i18n.t("validation:number.greater-than", { threshold })
	},
	lessThan: (threshold, value, message, { i18n }) => value < threshold || {
		code: validationMarkerCodes.numberLessThan,
		details: {
			actualValue: value,
			threshold
		},
		message: message || i18n.t("validation:number.less-than", { threshold })
	}
};
var metaKeys = [
	"_key",
	"_type",
	"_weak"
];
var objectValidators = {
	...genericValidators,
	presence: (expected, value, message, { i18n }) => {
		if (expected !== "required") return !0;
		let keys = value && Object.keys(value).filter((key) => !metaKeys.includes(key));
		return value === void 0 || keys && keys.length === 0 ? {
			code: validationMarkerCodes.valueRequired,
			message: message || i18n.t("validation:generic.required", { context: "object" })
		} : !0;
	},
	reference: async (_unused, value, message, context) => {
		if (!value) return !0;
		let { type, document, getDocumentExists, i18n } = context;
		if (!isReference(value)) return {
			code: validationMarkerCodes.referenceInvalid,
			details: { actualType: typeString(value) },
			message: message || i18n.t("validation:object.not-reference")
		};
		if (!type) throw Error("`type` was not provided in validation context");
		if ("weak" in type && type.weak) return !0;
		if (!getDocumentExists) throw Error("`getDocumentExists` was not provided in validation context");
		let documentId = document?._id;
		return documentId && value._ref == getPublishedId(documentId) || await getDocumentExists({
			id: value._ref,
			signal: context.signal
		}) ? !0 : {
			code: validationMarkerCodes.referenceNotPublished,
			details: { referenceId: value._ref },
			message: i18n.t("validation:object.reference-not-published", { documentId: value._ref })
		};
	},
	assetRequired: (flag, value, message, { i18n }) => !value || !value.asset || !value.asset._ref ? {
		__internal_metadata: { name: "assetRequired" },
		code: validationMarkerCodes.assetRequired,
		details: { assetType: flag.assetType },
		message: message || i18n.t("validation:object.asset-required", { context: flag.assetType || "" })
	} : !0,
	media: async (fn, value, message, context) => {
		let slowTimer = setTimeout(() => {
			context.environment === "studio" && console.warn(`Media validator at ${pathToString(context.path)} has taken more than ${SLOW_VALIDATOR_TIMEOUT}ms to respond`);
		}, SLOW_VALIDATOR_TIMEOUT);
		if (!value) return !0;
		if (!value || !value.media || !value.media._ref) return {
			code: validationMarkerCodes.mediaInvalidReference,
			message: context.i18n.t("validation:object.not-media-library-asset")
		};
		let result = !0;
		try {
			let [type, libraryId, documentId] = value.media._ref.split(":", 3), resourceConfig = { resource: {
				type,
				id: libraryId
			} }, asset = await context.getClient({ apiVersion: "2025-02-19" }).withConfig(resourceConfig).fetch("*[_id == $id] { ..., 'currentVersion': @.currentVersion-> { ... }  }[0]", { id: documentId }, { signal: context.signal });
			if (!asset) return console.warn(`${context.i18n.t("validation:object.media-not-found")}\nAsset ID: ${value.media._ref}`), {
				code: validationMarkerCodes.mediaNotFound,
				details: { referenceId: value.media._ref },
				message: context.i18n.t("validation:object.media-not-found")
			};
			result = await fn({
				media: { asset },
				value
			}, context);
		} catch (err) {
			throw Error(`Media validator at ${pathToString(context.path)} failed with an error: ${err instanceof Error ? err.message : String(err)}`, { cause: err });
		} finally {
			clearTimeout(slowTimer);
		}
		let validationErrorMetadata = { __internal_metadata: { name: "media" } };
		return result === !0 || Array.isArray(result) ? result : [result].map((res) => typeof res == "string" ? {
			...validationErrorMetadata,
			message: message || res
		} : isLocalizedMessages(res) ? {
			...validationErrorMetadata,
			message: message || localizeMessage(res, context.i18n)
		} : {
			...validationErrorMetadata,
			...res,
			message: message || res.message
		});
	}
};
var memoizedWarnOnArraySlug = memoize(warnOnArraySlug);
function hasCustomSlugUniqueness(options) {
	return typeof options == "object" && !!options && "isUnique" in options && typeof options.isUnique == "function";
}
function serializePath(path) {
	return path.reduce((target, part, i) => {
		let isIndex = typeof part == "number", isKey = isKeyedObject(part);
		return `${target}${isIndex || isKey ? "[]" : `${i === 0 ? "" : "."}${part}`}`;
	}, "");
}
var defaultIsUnique = (slug, context) => {
	let { getClient, document, path, type } = context, schemaOptions = type?.options;
	if (!document) throw Error("`document` was not provided in validation context.");
	if (!path) throw Error("`path` was not provided in validation context.");
	let disableArrayWarning = schemaOptions?.disableArrayWarning || !1, docType = document._type, atPath = serializePath(path.concat("current"));
	!disableArrayWarning && atPath.includes("[]") && context.environment === "studio" && memoizedWarnOnArraySlug(serializePath(path));
	let constraints = [
		"_type == $docType",
		"!sanity::versionOf($published)",
		`${atPath} == $slug`
	].join(" && ");
	return getClient({ apiVersion: "2025-02-19" }).withConfig({ perspective: "raw" }).fetch(`!defined(*[${constraints}][0]._id)`, {
		docType,
		published: getPublishedId(document._id),
		slug
	}, {
		signal: context.signal,
		tag: "validation.slug-is-unique"
	});
};
function warnOnArraySlug(serializedPath) {
	console.warn([
		`Slug field at path ${serializedPath} is within an array and cannot be automatically checked for uniqueness`,
		"If you need to check for uniqueness, provide your own \"isUnique\" method",
		"To disable this message, set `disableArrayWarning: true` on the slug `options` field"
	].join("\n"));
}
var slugStructureValidator = (value, context) => {
	if (!value) return !0;
	let { i18n } = context;
	return typeof value != "object" || Array.isArray(value) ? {
		code: validationMarkerCodes.slugInvalidType,
		details: { actualType: typeString(value) },
		message: i18n.t("validation:slug.not-object")
	} : !isSlug(value) || value.current.trim().length === 0 ? {
		code: validationMarkerCodes.slugMissingCurrent,
		message: i18n.t("validation:slug.missing-current")
	} : !0;
};
async function validateSlugUniqueness(value, context, isUnique) {
	if (!isSlug(value) || value.current.trim().length === 0) return !0;
	let { i18n } = context, slugContext = {
		...context,
		parent: context.parent,
		type: context.type,
		defaultIsUnique
	};
	return await isUnique(value.current, slugContext) ? !0 : {
		code: validationMarkerCodes.slugNotUnique,
		details: { slug: value.current },
		message: i18n.t("validation:slug.not-unique", { slug: value.current })
	};
}
var slugUniquenessValidator = (value, context) => {
	let options = context.type?.options;
	return validateSlugUniqueness(value, context, hasCustomSlugUniqueness(options) ? options.isUnique : defaultIsUnique);
};
var DUMMY_ORIGIN = "http://sanity";
var isRelativeUrl = (url) => /^\.*\//.test(url);
var emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var typeValidators = {
	Boolean: booleanValidators,
	Number: numberValidators,
	String: {
		...genericValidators,
		min: (minLength, value, message, { i18n }) => !value || value.length >= minLength || {
			code: validationMarkerCodes.stringMinimumLength,
			details: {
				actualLength: value.length,
				minimumLength: minLength
			},
			message: message || i18n.t("validation:string.minimum-length", { minLength })
		},
		max: (maxLength, value, message, { i18n }) => !value || value.length <= maxLength || {
			code: validationMarkerCodes.stringMaximumLength,
			details: {
				actualLength: value.length,
				maximumLength: maxLength
			},
			message: message || i18n.t("validation:string.maximum-length", { maxLength })
		},
		length: (wantedLength, value, message, { i18n }) => {
			let strValue = value || "";
			return strValue.length === wantedLength || {
				code: validationMarkerCodes.stringExactLength,
				details: {
					actualLength: strValue.length,
					expectedLength: wantedLength
				},
				message: message || i18n.t("validation:string.exact-length", { wantedLength })
			};
		},
		uri: (constraints, value, message, { i18n }) => {
			let strValue = value || "";
			if (!strValue) return !0;
			let { options } = constraints, { allowCredentials, relativeOnly } = options, allowRelative = options.allowRelative || relativeOnly, url;
			try {
				url = allowRelative ? new URL(strValue, DUMMY_ORIGIN) : new URL(strValue);
			} catch {
				return {
					code: validationMarkerCodes.stringUrlInvalid,
					message: message || i18n.t("validation:string.url.invalid")
				};
			}
			if (relativeOnly && url.origin !== DUMMY_ORIGIN) return {
				code: validationMarkerCodes.stringUrlNotRelative,
				message: message || i18n.t("validation:string.url.not-relative")
			};
			if (!allowRelative && url.origin === DUMMY_ORIGIN && isRelativeUrl(strValue)) return {
				code: validationMarkerCodes.stringUrlNotAbsolute,
				message: message || i18n.t("validation:string.url.not-absolute")
			};
			if (!allowCredentials && (url.username || url.password)) return {
				code: validationMarkerCodes.stringUrlCredentialsNotAllowed,
				message: message || i18n.t("validation:string.url.includes-credentials")
			};
			let urlScheme = url.protocol.replace(/:$/, "");
			return isRelativeUrl(strValue) || options.scheme.some((scheme) => scheme.test(urlScheme)) ? !0 : {
				code: validationMarkerCodes.stringUrlSchemeNotAllowed,
				details: { scheme: urlScheme },
				message: message || i18n.t("validation:string.url.disallowed-scheme", { scheme: urlScheme })
			};
		},
		stringCasing: (casing, value, message, { i18n }) => {
			let strValue = value || "";
			return casing === "uppercase" && strValue !== strValue.toLocaleUpperCase() ? {
				code: validationMarkerCodes.stringUppercase,
				message: message || i18n.t("validation:string.uppercase")
			} : casing === "lowercase" && strValue !== strValue.toLocaleLowerCase() ? {
				code: validationMarkerCodes.stringLowercase,
				message: message || i18n.t("validation:string.lowercase")
			} : !0;
		},
		presence: (flag, value, message, { i18n }) => flag === "required" && !value ? {
			code: validationMarkerCodes.valueRequired,
			message: message || i18n.t("validation:generic.required", { context: "string" })
		} : !0,
		regex: (options, value, message, { i18n }) => {
			let { pattern, name, invert } = options, regName = name || `${pattern.toString()}`, strValue = value || "";
			pattern.lastIndex = 0;
			let matches = pattern.test(strValue);
			return !invert && !matches || invert && matches ? {
				code: invert ? validationMarkerCodes.stringRegexMatch : validationMarkerCodes.stringRegexMismatch,
				details: {
					invert,
					name: regName,
					pattern: pattern.source
				},
				message: message || (invert ? i18n.t("validation:string.regex-match", { name: regName }) : i18n.t("validation:string.regex-does-not-match", { name: regName }))
			} : !0;
		},
		email: (_unused, value, message, { i18n }) => {
			let strValue = `${value || ""}`.trim();
			return !strValue || emailRegex.test(strValue) ? !0 : {
				code: validationMarkerCodes.stringEmail,
				message: message || i18n.t("validation:string.email")
			};
		}
	},
	Array: arrayValidators,
	Object: objectValidators,
	Date: dateValidators
};
var isFieldRef = (constraint) => typeof constraint != "object" || !constraint ? !1 : constraint.type === Rule$2.FIELD_REF;
var EMPTY_ARRAY = [];
var fallbackCodeForRule = (flag) => flag === "custom" ? validationMarkerCodes.custom : flag === "media" ? validationMarkerCodes.mediaCustom : flag === "all" ? validationMarkerCodes.ruleAllFailed : flag === "either" ? validationMarkerCodes.ruleEitherFailed : validationMarkerCodes.validationFailed;
var Rule$2 = class Rule$1 extends Rule {
	static array = (def) => new Rule$1(def).type("Array");
	static object = (def) => new Rule$1(def).type("Object");
	static string = (def) => new Rule$1(def).type("String");
	static number = (def) => new Rule$1(def).type("Number");
	static boolean = (def) => new Rule$1(def).type("Boolean");
	static dateTime = (def) => new Rule$1(def).type("Date");
	clone() {
		let rule = new Rule$1();
		return rule._type = this._type, rule._message = this._message, rule._required = this._required, rule._rules = [...this._rules], rule._level = this._level, rule._fieldRules = this._fieldRules, rule._typeDef = this._typeDef, rule;
	}
	async validate(value, options) {
		let { __internal = {}, ...context } = options, { customValidation = !0, customValidationConcurrencyLimiter, markIncomplete } = __internal, valueIsEmpty = value == null;
		if (valueIsEmpty && this._required === "optional") return EMPTY_ARRAY;
		let rules = this._required === void 0 && valueIsEmpty ? this._rules.filter((curr) => curr.flag === "custom") : this._rules, validators = this._type && typeValidators[this._type] || genericValidators;
		return (await Promise.all(rules.map(async (curr) => {
			if (curr.flag === void 0) throw Error("Invalid rule, did not contain \"flag\"-property");
			let validator = validators[curr.flag];
			if (!validator) {
				let forType = this._type ? `type "${this._type}"` : "rule without declared type";
				throw Error(`Validator for flag "${curr.flag}" not found for ${forType}`);
			}
			let specConstraint = "constraint" in curr ? curr.constraint : null;
			if (isFieldRef(specConstraint) && (specConstraint = get$1(context.parent, specConstraint.path)), curr.flag === "custom" || curr.flag === "media") {
				let usesCustomSlugUniqueness = specConstraint === slugUniquenessValidator && hasCustomSlugUniqueness(context.type?.options);
				if ((!isInternalValidator(specConstraint) || usesCustomSlugUniqueness) && !customValidation) return markIncomplete?.(), [];
			}
			if (curr.flag === "custom" && customValidationConcurrencyLimiter && !specConstraint?.bypassConcurrencyLimit) {
				let customValidator = specConstraint;
				specConstraint = (...args) => customValidationConcurrencyLimiter.run(() => customValidator(...args), context.signal);
			}
			let message = isLocalizedMessages(this._message) ? localizeMessage(this._message, context.i18n) : this._message;
			try {
				return convertToValidationMarker(await validator(specConstraint, value, message, context), this._level, context, { code: fallbackCodeForRule(curr.flag) });
			} catch (err) {
				if (context.signal?.throwIfAborted(), err instanceof ClientUnavailableError) return markIncomplete?.(), [];
				let errorMessage = `${pathToString(context.path)}: Exception occurred while validating value: ${err.message}`;
				return convertToValidationMarker({
					code: validationMarkerCodes.validationException,
					message: errorMessage
				}, "error", context);
			}
		}))).flat();
	}
};
var ruleConstraintTypes = {
	array: !0,
	boolean: !0,
	date: !0,
	number: !0,
	object: !0,
	string: !0
};
var isRuleConstraint = (typeString) => typeString in ruleConstraintTypes;
var compiledValidations = /* @__PURE__ */ new WeakMap();
function compileValidationRules(type) {
	let inherited = Array.isArray(type.validation) ? compiledValidations.get(type.validation) : void 0, definition = inherited ? inherited.definition : type.validation, rules = normalizeValidationRules(type);
	return compiledValidations.set(rules, {
		type,
		definition,
		rules
	}), rules;
}
function baseRuleReducer(baseRule, type) {
	return type.name === "datetime" || type.name === "date" ? baseRule.type("Date") : type.name === "url" ? baseRule.uri() : type.name === "slug" ? baseRule.custom(markInternalValidator(slugStructureValidator), { bypassConcurrencyLimit: !0 }).custom(markInternalValidator(slugUniquenessValidator), { bypassConcurrencyLimit: !0 }) : type.name === "reference" ? baseRule.reference() : type.name === "email" ? baseRule.email() : baseRule;
}
function hasValueField(typeDef) {
	return typeDef ? !("fields" in typeDef) && typeDef.type ? hasValueField(typeDef.type) : !("fields" in typeDef) || !Array.isArray(typeDef.fields) ? !1 : typeDef.fields.some((field) => field.name === "value") : !1;
}
function extractValueFromListOption(option, typeDef) {
	return isArrayOfObjectsSchemaType(typeDef) || typeDef.jsonType === "object" && hasValueField(typeDef) || option.value === void 0 ? option : option.value;
}
var isUriSpec = (spec) => spec.flag === "uri";
function omitLeakedDefaultUri(rules, typeDef) {
	if (!getTypeChain(typeDef).some((type) => type.name === "url")) return rules;
	let defaultUri = new Rule$2(typeDef).uri()._rules.find(isUriSpec)?.constraint, isDefaultUri = (spec) => isUriSpec(spec) && dequal(spec.constraint, defaultUri), isCustomUri = (spec) => isUriSpec(spec) && !dequal(spec.constraint, defaultUri);
	return rules.some((rule) => rule._rules.some(isCustomUri)) ? rules.map((rule) => {
		if (!rule._rules.some(isDefaultUri)) return rule;
		let cleaned = rule.clone();
		return cleaned._rules = rule._rules.filter((spec) => !isDefaultUri(spec)), cleaned;
	}) : rules;
}
function normalizeValidationRules(typeDef, context) {
	if (!typeDef) return [];
	let compiled = Array.isArray(typeDef.validation) ? compiledValidations.get(typeDef.validation) : void 0;
	if (compiled) return compiled.type === typeDef ? compiled.rules : normalizeValidationRules({
		...typeDef,
		validation: compiled.definition
	}, context);
	let validation = typeDef.validation;
	if (Array.isArray(validation)) return omitLeakedDefaultUri(validation.flatMap((i) => normalizeValidationRules({
		...typeDef,
		validation: i
	}, context)), typeDef);
	let initialRule = new Rule$2(typeDef), baseRule = Object.values(getTypeChain(typeDef).reduce((acc, type) => (acc[type.name] = type, acc), {})).reduce(baseRuleReducer, isRuleConstraint(typeDef.jsonType) ? initialRule.type(typeDef.jsonType) : initialRule), options = typeDef.options, list = options && typeof options == "object" && "list" in options ? options.list : void 0;
	return Array.isArray(list) && (baseRule = baseRule.valid(list.map((option) => extractValueFromListOption(option, typeDef)))), validation && typeof validation == "object" ? [validation] : validation && typeof validation == "function" ? normalizeValidationRules({
		...typeDef,
		validation: validation(baseRule, context)
	}, context) : [baseRule];
}
/**
* Simple requestIdleCallback polyfill
* Can be removed when all browsers support requestIdleCallback: https://caniuse.com/requestidlecallback
* @param callback -
* @param options -
*/
var requestIdleCallbackShim = function requestIdleCallbackShim(callback, _options) {
	let start = Date.now();
	return globalThis.setTimeout(() => {
		callback({
			didTimeout: !1,
			timeRemaining() {
				return Math.max(0, Date.now() - start);
			}
		});
	}, 0);
};
var cancelIdleCallbackShim = function cancelIdleCallbackShim(handle) {
	return globalThis.clearTimeout(handle);
};
var win = typeof window > "u" ? void 0 : window;
var requestIdleCallback = win?.requestIdleCallback || requestIdleCallbackShim;
var cancelIdleCallback = win?.cancelIdleCallback || cancelIdleCallbackShim;
var unknownFieldsValidator = (type) => (value) => {
	if (typeof value != "object" || !value) return !0;
	let fieldNames = new Set(type.fields?.map((field) => field.name));
	return Object.keys(value).filter((key) => !key.startsWith("_")).filter((key) => !fieldNames.has(key)).map((unknownField) => ({
		code: validationMarkerCodes.objectUnknownField,
		details: {
			fieldName: unknownField,
			typeName: type.name
		},
		message: `Field '${unknownField}' does not exist on type '${type.name}'`,
		path: [unknownField]
	}));
};
var isRecord = (maybeRecord) => typeof maybeRecord == "object" && !!maybeRecord && !Array.isArray(maybeRecord);
/**
* Recursively extracts all `_fieldRules` from a rule and its nested constraints.
* This handles cases where `Rule.fields()` is used inside `Rule.all()` or `Rule.either()`.
*/
function extractFieldRulesFromRule(rule) {
	let results = [];
	rule._fieldRules && results.push(rule._fieldRules);
	for (let ruleSpec of rule._rules) if (ruleSpec.flag === "all" || ruleSpec.flag === "either") {
		let childRules = ruleSpec.constraint;
		if (Array.isArray(childRules)) for (let childRule of childRules) results.push(...extractFieldRulesFromRule(childRule));
	}
	return results;
}
/**
* @internal
*/
function resolveTypeForArrayItem(item, candidates) {
	if (candidates.length === 1) return candidates[0];
	let itemType = isTypedObject(item) && item._type, primitive = item == null || !itemType && typeString(item).toLowerCase();
	return primitive && primitive !== "object" ? candidates.find((candidate) => candidate.jsonType === primitive) : candidates.find((candidate) => candidate.type?.name === itemType) || candidates.find((candidate) => candidate.name === itemType) || candidates.find((candidate) => candidate.name === "object" && primitive === "object");
}
function createDocumentValidationResult(markers, complete) {
	return {
		status: getDocumentValidationStatus(markers, complete),
		markers: markers.map(toDocumentValidationMarker)
	};
}
function getDocumentValidationStatus(markers, complete) {
	return markers.length > 0 ? "failed" : complete ? "passed" : "notEvaluated";
}
var customValidationConcurrencyLimiters = /* @__PURE__ */ new WeakMap();
/**
* Validates a document against the given schema, including completion status.
* @internal
*/
function evaluateDocumentObservable(options) {
	let { signal } = options;
	return (0, import_cjs.defer)(() => (signal?.throwIfAborted(), evaluateDocumentObservableWithoutCancellation(options))).pipe(cancelWith(signal));
}
function evaluateDocumentObservableWithoutCancellation({ document, getClient, i18n = getFallbackLocaleSource(), schema, getDocumentExists, environment, maxCustomValidationConcurrency, currentUser, customValidation = !0, signal }) {
	if (typeof document?._type != "string") throw Error("Tried to validate a value without a '_type'");
	let documentType = schema.get(document._type);
	if (!documentType) return environment === "studio" ? (console.warn("Schema type for object type \"%s\" not found, skipping validation", document._type), (0, import_cjs.of)(createDocumentValidationResult([], !0))) : (0, import_cjs.of)(createDocumentValidationResult([{
		code: validationMarkerCodes.documentUnknownType,
		details: { documentType: document._type },
		level: "warning",
		message: `Could not find schema type for type '${document._type}', skipping validation`,
		path: []
	}], !0));
	let customValidationConcurrencyLimiter = customValidationConcurrencyLimiters.get(schema);
	return customValidationConcurrencyLimiter || (customValidationConcurrencyLimiter = new ConcurrencyLimiter(maxCustomValidationConcurrency ?? 5), customValidationConcurrencyLimiters.set(schema, customValidationConcurrencyLimiter)), (0, import_cjs.defer)(() => {
		let complete = !0, validationOptions = {
			getClient,
			schema,
			parent: void 0,
			value: document,
			path: [],
			document,
			type: documentType,
			i18n,
			getDocumentExists,
			environment,
			customValidationConcurrencyLimiter,
			currentUser,
			customValidation,
			signal,
			__internal: { markIncomplete: () => {
				complete = !1;
			} }
		};
		return (0, import_cjs.from)(i18n.loadNamespaces(["validation"])).pipe((0, import_operators.switchMap)(() => validateItemObservable(validationOptions)), (0, import_operators.map)((markers) => createDocumentValidationResult(markers, complete)), (0, import_operators.catchError)((err) => {
			if (signal?.aborted) return (0, import_cjs.throwError)(() => signal.reason);
			console.error(err);
			let message = err?.message || "Unknown error", errorMarker = {
				code: validationMarkerCodes.validationException,
				level: "error",
				message,
				item: { message },
				path: []
			};
			return (0, import_cjs.of)(createDocumentValidationResult([errorMarker], complete));
		}));
	});
}
function validateItem(opts) {
	return (0, import_cjs.lastValueFrom)((0, import_cjs.defer)(() => (opts.signal?.throwIfAborted(), validateItemObservable(opts))).pipe(cancelWith(opts.signal)));
}
function validateRule(rule, value, context) {
	return rule.validate(value, context);
}
function validateItemObservable({ value, type, path = [], parent, customValidationConcurrencyLimiter, environment, customValidation = !0, __internal, ...restOfContext }) {
	let ancestorHidden = restOfContext.hidden === !0, resolveHiddenForType = (schemaType, schemaValue, schemaParent, schemaPath, ancestorHiddenValue) => schemaType ? ancestorHiddenValue || resolveConditionalProperty(schemaType.hidden, {
		...restOfContext,
		parent: schemaParent,
		value: schemaValue,
		path: schemaPath || [],
		currentUser: restOfContext.currentUser ?? null
	}) : ancestorHiddenValue, hidden = resolveHiddenForType(type, value, parent, path, ancestorHidden), addUnknownFieldsValidator = (rule) => type?.jsonType === "object" && getTypeChain(type).find((t) => [
		"object",
		"document",
		"file",
		"image"
	].includes(t.name)) && environment !== "studio" ? rule.custom(markInternalValidator(unknownFieldsValidator(type)), { bypassConcurrencyLimit: !0 }).warning() : rule, rules = normalizeValidationRules(type, {
		...restOfContext,
		hidden,
		environment,
		parent,
		path,
		type
	}), selfChecks = rules.map(addUnknownFieldsValidator).map((rule) => (0, import_cjs.defer)(() => validateRule(rule, value, {
		...restOfContext,
		environment,
		hidden,
		parent,
		path,
		type,
		__internal: {
			...__internal,
			customValidation,
			customValidationConcurrencyLimiter
		}
	}))), nestedChecks = [], selfIsRequired = rules.some((rule) => rule.isRequired());
	if (type?.jsonType === "object" && (value || value == null && selfIsRequired)) {
		let fieldTypes = type.fields.reduce((acc, field) => (acc[field.name] = field.type, acc), {});
		nestedChecks = nestedChecks.concat(rules.flatMap((rule) => extractFieldRulesFromRule(rule)).flatMap((fieldResults) => Object.entries(fieldResults)).flatMap(([name, validation]) => {
			let fieldType = fieldTypes[name], nestedValue = isRecord(value) ? value[name] : void 0, fieldContext = {
				...restOfContext,
				parent: value,
				path: path.concat(name),
				type: fieldType,
				environment,
				hidden: resolveHiddenForType(fieldType, nestedValue, value, path.concat(name), hidden)
			};
			return normalizeValidationRules({
				...fieldType,
				validation
			}, fieldContext).map(addUnknownFieldsValidator).map((subRule) => (0, import_cjs.defer)(() => validateRule(subRule, nestedValue, {
				...fieldContext,
				__internal: {
					...__internal,
					customValidation,
					customValidationConcurrencyLimiter
				}
			})));
		})), nestedChecks = nestedChecks.concat(type.fields.map((field) => validateItemObservable({
			...restOfContext,
			hidden,
			parent: value,
			value: isRecord(value) ? value[field.name] : void 0,
			path: path.concat(field.name),
			type: field.type,
			environment,
			customValidationConcurrencyLimiter,
			customValidation,
			__internal
		})));
	}
	return type?.jsonType === "array" && Array.isArray(value) && (nestedChecks = nestedChecks.concat(value.map((item, index) => validateItemObservable({
		...restOfContext,
		hidden,
		parent: value,
		value: item,
		path: path.concat(isKeyedObject(item) ? { _key: item._key } : index),
		type: resolveTypeForArrayItem(item, type.of),
		environment,
		customValidationConcurrencyLimiter,
		customValidation,
		__internal
	})))), (0, import_cjs.defer)(() => (0, import_cjs.merge)([...selfChecks, ...nestedChecks])).pipe((0, import_operators.mergeMap)((validateNode) => (0, import_cjs.concat)(idle(), validateNode), 40), (0, import_operators.mergeAll)(), (0, import_operators.toArray)(), (0, import_operators.map)(flatten), (0, import_operators.map)((results) => rules.some((rule) => extractFieldRulesFromRule(rule).length > 0) ? deduplicateMarkers(results) : results));
}
function deduplicateMarkers(markers) {
	let buckets = /* @__PURE__ */ new Map();
	return markers.filter((marker) => {
		let key = JSON.stringify([
			marker.level,
			marker.code,
			marker.message,
			marker.path
		]), bucket = buckets.get(key);
		return bucket ? !bucket.some((existing) => dequal(existing, marker)) && (bucket.push(marker), !0) : (buckets.set(key, [marker]), !0);
	});
}
function hasValidationMarkerCode(marker) {
	return typeof marker.code == "string";
}
function toDocumentValidationMarker(marker) {
	return hasValidationMarkerCode(marker) ? marker : {
		...marker,
		code: validationMarkerCodes.validationFailed
	};
}
function idle(timeout) {
	return new import_cjs.Observable((observer) => {
		let handle = requestIdleCallback(() => {
			observer.complete();
		}, timeout ? { timeout } : void 0);
		return () => cancelIdleCallback(handle);
	});
}
//#endregion
//#region node_modules/@sanity/validation/lib/_internal.js
function inferFromSchemaType(typeDef) {
	return traverse(typeDef, /* @__PURE__ */ new Set()), typeDef;
}
function traverse(typeDef, visited) {
	if (!visited.has(typeDef)) {
		if (visited.add(typeDef), hasValidationContext(typeDef.validation) || (typeDef.validation = compileValidationRules(typeDef)), "fields" in typeDef) for (let field of typeDef.fields) traverse(field.type, visited);
		if ("of" in typeDef) for (let candidate of typeDef.of) traverse(candidate, visited);
		if (typeDef.annotations) for (let annotation of typeDef.annotations) traverse(annotation, visited);
	}
}
/**
* Checks if a validation function may use the context parameter.
*
* Functions with 2+ parameters like `(rule, context) => ...` need runtime context
* (e.g., `context.hidden`, `context.document`) and cannot be pre-evaluated at schema compile time.
*
* Simple functions with only a rule parameter can be normalized immediately.
* Unrecognized signatures are deferred because their arity may hide context usage.
*
* @internal
*/
function hasValidationContext(validation) {
	if (!validation) return !1;
	if (Array.isArray(validation)) return validation.some(hasValidationContext);
	if (typeof validation != "function") return !1;
	if (validation.length >= 2) return !0;
	let signature = Function.prototype.toString.call(validation);
	return /\barguments\b|\[native code\]/.test(signature) ? !0 : !/^\s*(?:[\w$]+|\(\s*(?:[\w$]+\s*)?\))\s*=>/.test(signature) && !/^\s*(?:function(?:\s+[\w$]+)?|[\w$]+)\s*\(\s*(?:[\w$]+\s*)?\)\s*\{/.test(signature);
}
function inferFromSchema(schema) {
	return schema.getLocalTypeNames().forEach((typeName) => {
		let schemaType = schema.get(typeName);
		schemaType && inferFromSchemaType(schemaType);
	}), schema;
}
//#endregion
export { validateItem as a, pathToString as i, evaluateDocumentObservable as n, createInstance as o, normalizeValidationRules as r, inferFromSchema as t };
