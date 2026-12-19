import { r as __exportAll$1 } from "../../_runtime.mjs";
import { It as parse$2, jt as apply } from "../@portabletext/editor+[...].mjs";
import { a as createClient, g as ServerError, h as CorsOriginError, i as DisconnectError, m as ClientError, r as ConnectionFailedError } from "./client+[...].mjs";
import { nn as isKeyedObject, tn as isKeySegment } from "../@portabletext/sanity-bridge+[...].mjs";
import { a as require_operators, i as fromUrl, o as require_cjs } from "./bifur-client+[...].mjs";
import { n as createNode, t as FETCH_TIMEOUT_DEFAULT } from "../sanity__comlink+uuid.mjs";
import { c as isPublishedIdEqual, i as getVersionId, l as isVersionId, n as getDraftId, o as isDraftId, r as getPublishedId, s as isPublishedId, t as DocumentId } from "../sanity__id-utils+ts-brand.mjs";
import { i as stringifyPath, n as jsonMatch, r as slicePath, t as getIndexForKey } from "../sanity__json-match.mjs";
import { n as SDK_NODE_NAME, t as SDK_CHANNEL_NAME } from "../sanity__message-protocol.mjs";
import { t as createDocumentLoaderFromClient } from "../lodash+mendoza+sanity__mutate.mjs";
import { n as diffValue } from "../sanity__diff-patch.mjs";
import { formatWithOptions, inspect } from "node:util";
import { isatty } from "node:tty";
//#region node_modules/zustand/esm/middleware.mjs
var import_cjs = require_cjs();
var shouldDispatchFromDevtools = (api) => !!api.dispatchFromDevtools && typeof api.dispatch === "function";
var trackedConnections = /* @__PURE__ */ new Map();
var getTrackedConnectionState = (name) => {
	const api = trackedConnections.get(name);
	if (!api) return {};
	return Object.fromEntries(Object.entries(api.stores).map(([key, api2]) => [key, api2.getState()]));
};
var extractConnectionInformation = (store, extensionConnector, options) => {
	if (store === void 0) return {
		type: "untracked",
		connection: extensionConnector.connect(options)
	};
	const existingConnection = trackedConnections.get(options.name);
	if (existingConnection) return {
		type: "tracked",
		store,
		...existingConnection
	};
	const newConnection = {
		connection: extensionConnector.connect(options),
		stores: {}
	};
	trackedConnections.set(options.name, newConnection);
	return {
		type: "tracked",
		store,
		...newConnection
	};
};
var removeStoreFromTrackedConnections = (name, store) => {
	if (store === void 0) return;
	const connectionInfo = trackedConnections.get(name);
	if (!connectionInfo) return;
	delete connectionInfo.stores[store];
	if (Object.keys(connectionInfo.stores).length === 0) trackedConnections.delete(name);
};
var v8StackLineRe = /^at (?:new |async )?(.+?) \(/;
var geckoStackLineRe = /^([^@]+)@/;
function findCallerName(stack) {
	var _a, _b, _c;
	if (!stack) return void 0;
	const traceLines = stack.split("\n");
	const apiSetStateLineIndex = traceLines.findIndex((traceLine) => traceLine.includes("api.setState"));
	if (apiSetStateLineIndex < 0) return void 0;
	const callerLine = ((_a = traceLines[apiSetStateLineIndex + 1]) == null ? void 0 : _a.trim()) || "";
	return ((_b = v8StackLineRe.exec(callerLine)) == null ? void 0 : _b[1]) || ((_c = geckoStackLineRe.exec(callerLine)) == null ? void 0 : _c[1]);
}
var devtoolsImpl = (fn, devtoolsOptions = {}) => (set, get, api) => {
	const { enabled, anonymousActionType, store, ...options } = devtoolsOptions;
	let extensionConnector;
	try {
		extensionConnector = (enabled != null ? enabled : false) && window.__REDUX_DEVTOOLS_EXTENSION__;
	} catch (e) {}
	if (!extensionConnector) return fn(set, get, api);
	const { connection, ...connectionInformation } = extractConnectionInformation(store, extensionConnector, options);
	let isRecording = true;
	api.setState = ((state, replace, nameOrAction) => {
		const r = set(state, replace);
		if (!isRecording) return r;
		const action = nameOrAction === void 0 ? { type: anonymousActionType || findCallerName((/* @__PURE__ */ new Error()).stack) || "anonymous" } : typeof nameOrAction === "string" ? { type: nameOrAction } : nameOrAction;
		if (store === void 0) {
			connection?.send(action, get());
			return r;
		}
		connection?.send({
			...action,
			type: `${store}/${action.type}`
		}, {
			...getTrackedConnectionState(options.name),
			[store]: api.getState()
		});
		return r;
	});
	api.devtools = { cleanup: () => {
		if (connection && typeof connection.unsubscribe === "function") connection.unsubscribe();
		removeStoreFromTrackedConnections(options.name, store);
	} };
	const setStateFromDevtools = (...a) => {
		const originalIsRecording = isRecording;
		isRecording = false;
		set(...a);
		isRecording = originalIsRecording;
	};
	const initialState = fn(api.setState, get, api);
	if (connectionInformation.type === "untracked") connection?.init(initialState);
	else {
		connectionInformation.stores[connectionInformation.store] = api;
		connection?.init(Object.fromEntries(Object.entries(connectionInformation.stores).map(([key, store2]) => [key, key === connectionInformation.store ? initialState : store2.getState()])));
	}
	if (shouldDispatchFromDevtools(api)) {
		const originalDispatch = api.dispatch;
		api.dispatch = (...args) => {
			originalDispatch(...args);
		};
	}
	connection.subscribe((message) => {
		var _a;
		switch (message.type) {
			case "ACTION":
				if (typeof message.payload !== "string") {
					console.error("[zustand devtools middleware] Unsupported action format");
					return;
				}
				return parseJsonThen(message.payload, (action) => {
					if (action.type === "__setState") {
						if (store === void 0) {
							setStateFromDevtools(action.state);
							return;
						}
						if (Object.keys(action.state).length !== 1) console.error(`
                    [zustand devtools middleware] Unsupported __setState action format.
                    When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                    and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                    `);
						const stateFromDevtools = action.state[store];
						if (stateFromDevtools === void 0 || stateFromDevtools === null) return;
						if (JSON.stringify(api.getState()) !== JSON.stringify(stateFromDevtools)) setStateFromDevtools(stateFromDevtools);
						return;
					}
					if (shouldDispatchFromDevtools(api)) api.dispatch(action);
				});
			case "DISPATCH":
				switch (message.payload.type) {
					case "RESET":
						setStateFromDevtools(initialState);
						if (store === void 0) return connection == null ? void 0 : connection.init(api.getState());
						return connection == null ? void 0 : connection.init(getTrackedConnectionState(options.name));
					case "COMMIT":
						if (store === void 0) {
							connection?.init(api.getState());
							return;
						}
						return connection == null ? void 0 : connection.init(getTrackedConnectionState(options.name));
					case "ROLLBACK": return parseJsonThen(message.state, (state) => {
						if (store === void 0) {
							setStateFromDevtools(state);
							connection?.init(api.getState());
							return;
						}
						setStateFromDevtools(state[store]);
						connection?.init(getTrackedConnectionState(options.name));
					});
					case "JUMP_TO_STATE":
					case "JUMP_TO_ACTION": return parseJsonThen(message.state, (state) => {
						if (store === void 0) {
							setStateFromDevtools(state);
							return;
						}
						if (JSON.stringify(api.getState()) !== JSON.stringify(state[store])) setStateFromDevtools(state[store]);
					});
					case "IMPORT_STATE": {
						const { nextLiftedState } = message.payload;
						const lastComputedState = (_a = nextLiftedState.computedStates.slice(-1)[0]) == null ? void 0 : _a.state;
						if (!lastComputedState) return;
						if (store === void 0) setStateFromDevtools(lastComputedState);
						else setStateFromDevtools(lastComputedState[store]);
						connection?.send(null, nextLiftedState);
						return;
					}
					case "PAUSE_RECORDING": return isRecording = !isRecording;
				}
				return;
		}
	});
	return initialState;
};
var devtools = devtoolsImpl;
var parseJsonThen = (stringified, fn) => {
	let parsed;
	try {
		parsed = JSON.parse(stringified);
	} catch (e) {
		console.error("[zustand devtools middleware] Could not parse the received json", e);
	}
	if (parsed !== void 0) fn(parsed);
};
//#endregion
//#region node_modules/zustand/esm/vanilla.mjs
var createStoreImpl = (createState) => {
	let state;
	const listeners = /* @__PURE__ */ new Set();
	const setState = (partial, replace) => {
		const nextState = typeof partial === "function" ? partial(state) : partial;
		if (!Object.is(nextState, state)) {
			const previousState = state;
			state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
			listeners.forEach((listener) => listener(state, previousState));
		}
	};
	const getState = () => state;
	const getInitialState = () => initialState;
	const subscribe = (listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	};
	const api = {
		setState,
		getState,
		getInitialState,
		subscribe
	};
	const initialState = state = createState(setState, getState, api);
	return api;
};
var createStore$1 = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
//#endregion
//#region node_modules/@sanity/sdk/dist/createStateSourceAction-Bn0po7Z3.js
/**
* @beta
*/
function isDatasetResource(resource) {
	return "projectId" in resource && "dataset" in resource;
}
/**
* @beta
*/
function isMediaLibraryResource(resource) {
	return "mediaLibraryId" in resource;
}
/**
* @beta
*/
function isCanvasResource(resource) {
	return "canvasId" in resource;
}
var isReleasePerspective = (perspective) => typeof perspective == "object" && !!perspective && "releaseName" in perspective;
function getEnv(key) {
	return {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SANITY_DATASET": "production",
		"VITE_SANITY_PROJECT_ID": "k74pcbpp",
		"VITE_SUPABASE_PROJECT_ID": "oqnaszhvjkqdjbsybsmk",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NBaGye7xXqF5wtYAZ12O6g_7XBIy9F6",
		"VITE_SUPABASE_URL": "https://oqnaszhvjkqdjbsybsmk.supabase.co"
	}[key];
}
function unref(timer) {
	let t = timer;
	typeof t == "object" && t && "unref" in t && typeof t.unref == "function" && t.unref();
}
/**
* Like `setTimeout`, but calls `.unref()` on the timer when running in Node.js.
*
* In Node.js, active timers prevent the process from exiting. Cleanup timers
* (e.g. deferred subscription removal) should not keep the process alive -
* `.unref()` lets the process exit naturally while still firing the timer if
* the process happens to still be running.
*
* In browsers, `setTimeout` returns a number and has no `.unref()` method,
* so this is a no-op there.
*/
function setCleanupTimeout(fn, delay) {
	let timer = setTimeout(fn, delay);
	return unref(timer), timer;
}
/**
* Like `setInterval`, but calls `.unref()` on the timer when running in Node.js
* so a recurring poll never keeps the process alive. See {@link setCleanupTimeout}
* for why cleanup and background timers must not block process exit.
*/
function setCleanupInterval(fn, delay) {
	let timer = setInterval(fn, delay);
	return unref(timer), timer;
}
/**
* Emits once after `delay` on a cleanup timer. For rxjs reset notifiers such as
* `share({resetOnRefCountZero})`, which would otherwise use a timer that keeps
* Node.js alive. See {@link setCleanupTimeout}.
*/
function cleanupTimer(delay) {
	return new import_cjs.Observable((subscriber) => {
		let timer = setCleanupTimeout(() => subscriber.next(), delay);
		return () => clearTimeout(timer);
	});
}
/**
* Creates a reactive store state container with multiple access patterns
* @param initialState - Initial state value for the store
* @param devToolsOptions - Configuration for Zustand devtools integration
* @returns StoreState instance with get/set/observable interface
*
* @example
* ```typescript
* // Create a simple counter store
* const counterStore = createStoreState({ count: 0 });
*
* // Update state
* counterStore.set('increment', { count: 1 });
*
* // Observe changes
* counterStore.observable.subscribe(console.log);
* ```
*
* @remarks
* Uses Zustand for state management under the hood with RxJS for observable interface.
* Designed to work with both imperative and reactive programming patterns.
*/
function createStoreState(initialState, devToolsOptions) {
	let store = createStore$1()(devtools(() => initialState, devToolsOptions));
	return {
		get: store.getState,
		set: (actionKey, updatedState) => {
			let currentState = store.getState(), nextState = typeof updatedState == "function" ? updatedState(currentState) : updatedState;
			currentState !== nextState && store.setState(nextState, !1, actionKey);
		},
		observable: new import_cjs.Observable((observer) => {
			let emit = () => observer.next(store.getState());
			emit();
			let unsubscribe = store.subscribe(emit);
			return () => unsubscribe();
		})
	};
}
/**
* Typescript helper function for creating store definitions
*
* @param storeDefinition - Configuration object defining the store
* @returns The finalized store definition
*/
function defineStore(storeDefinition) {
	return storeDefinition;
}
/**
* How long a store keeps its upstream open after its last subscriber leaves.
* Matches the query and document entry clear delays, and covers Strict Mode
* double effects and Suspense flicker without reconnecting.
*/
var UPSTREAM_CLOSE_DELAY_MS = 1e3;
/**
* Creates a new instance of a store from a store definition
*
* @param instance - The Sanity instance this store will be associated with
* @param storeDefinition - The store definition containing initial state and initialization logic
* @returns A store instance with state management and lifecycle methods
*
* @remarks
* The store instance maintains its own state that is scoped to the given Sanity instance.
* If the store definition includes an initialize function, it will be called during
* instance creation, and its cleanup function will be called during disposal.
*
* @example
* ```ts
* const counterStore = defineStore({
*   name: 'Counter',
*   getInitialState: () => ({ count: 0 }),
*   initialize: ({state}) => {
*     console.log('Counter store initialized')
*     return () => console.log('Counter store disposed')
*   }
* })
*
* const instance = createStoreInstance(sanityInstance, counterStore)
* // Later when done with the store:
* instance.dispose()
* ```
*/
function createStoreInstance(instance, key, { name, getInitialState, initialize, upstream }) {
	let state = createStoreState(getInitialState(instance, key), {
		enabled: !!getEnv("DEV"),
		name: `${name}-${key.name}`
	}), dispose = initialize?.({
		state,
		instance,
		key
	}), disposed = { current: !1 }, disposed$ = new import_cjs.Subject(), upstreamError, upstreamErrorTimer;
	return {
		state,
		upstream$: upstream ? new import_cjs.Observable((subscriber) => {
			if (disposed.current) return subscriber.complete();
			clearTimeout(upstreamErrorTimer);
			try {
				let subscription = upstream({
					state,
					instance,
					key
				});
				return upstreamError = void 0, subscription;
			} catch (error) {
				throw upstreamError = { error }, upstreamErrorTimer = setCleanupTimeout(() => {
					upstreamError = void 0;
				}, UPSTREAM_CLOSE_DELAY_MS), error;
			}
		}).pipe((0, import_cjs.takeUntil)(disposed$), (0, import_cjs.share)({
			resetOnComplete: !1,
			resetOnRefCountZero: () => cleanupTimer(UPSTREAM_CLOSE_DELAY_MS)
		})) : import_cjs.EMPTY,
		upstreamError: () => upstreamError,
		dispose: () => {
			disposed.current || (disposed.current = !0, disposed$.next(), dispose?.());
		},
		isDisposed: () => disposed.current
	};
}
/**
* Creates an action binder function that uses the provided key function
* to determine how store instances are shared between Sanity instances
*
* @param keyFn - Function that generates a key from a Sanity config
* @returns A function that binds store actions to Sanity instances
*
* @remarks
* Action binders determine how store instances are shared across multiple
* Sanity instances. The key function determines which instances share state.
*
* @example
* ```ts
* // Create a custom binder that uses a tenant ID for isolation
* const bindActionByTenant = createActionBinder(config => config.tenantId || 'default')
*
* // Use the custom binder with a store definition
* const getTenantUsers = bindActionByTenant(
*   userStore,
*   ({state}) => state.get().users
* )
* ```
*/
function createActionBinder(keyFn) {
	let instanceRegistry = /* @__PURE__ */ new Map(), storeRegistry = /* @__PURE__ */ new Map();
	/**
	* Binds a store action to a store definition
	*
	* @param storeDefinition - The store definition
	* @param action - The action to bind
	* @returns A function that executes the action with a Sanity instance
	*/
	return function bindAction(storeDefinition, action) {
		return function boundAction(instance, ...params) {
			let key = keyFn(instance, ...params), compositeKey = storeDefinition.name + (key.name ? `:${key.name}` : ""), instances = instanceRegistry.get(compositeKey);
			instances || (instances = /* @__PURE__ */ new Set(), instanceRegistry.set(compositeKey, instances)), instances.has(instance.instanceId) || (instances.add(instance.instanceId), instance.onDispose(() => {
				instances.delete(instance.instanceId), instances.size === 0 && (storeRegistry.get(compositeKey)?.dispose(), storeRegistry.delete(compositeKey), instanceRegistry.delete(compositeKey));
			}));
			let storeInstance = storeRegistry.get(compositeKey);
			return storeInstance || (storeInstance = createStoreInstance(instance, key, storeDefinition), storeRegistry.set(compositeKey, storeInstance)), action({
				instance,
				state: storeInstance.state,
				key,
				upstream$: storeInstance.upstream$,
				upstreamError: storeInstance.upstreamError
			}, ...params);
		};
	};
}
var createResourceKey = (instance, resource) => {
	let name, resourceForKey, effectiveResource = resource ?? instance.config.resource;
	if (effectiveResource) {
		if (resourceForKey = effectiveResource, isDatasetResource(effectiveResource)) name = `${effectiveResource.projectId}.${effectiveResource.dataset}`;
		else if (isMediaLibraryResource(effectiveResource)) name = `media-library:${effectiveResource.mediaLibraryId}`;
		else if (isCanvasResource(effectiveResource)) name = `canvas:${effectiveResource.canvasId}`;
		else throw Error(`Received invalid resource: ${JSON.stringify(effectiveResource)}`);
		return {
			name,
			resource: resourceForKey
		};
	}
	let { projectId, dataset } = instance.config;
	if (!projectId || !dataset) throw Error("This API requires a project ID and dataset configured.");
	return {
		name: `${projectId}.${dataset}`,
		resource: {
			projectId,
			dataset
		}
	};
};
var bindActionByResource = createActionBinder((instance, { resource }) => createResourceKey(instance, resource));
var bindActionByResourceAndPerspective = createActionBinder((instance, options) => {
	let { resource, perspective } = options, utilizedPerspective = perspective ?? instance.config.perspective ?? "drafts", perspectiveKey;
	perspectiveKey = isReleasePerspective(utilizedPerspective) ? utilizedPerspective.releaseName : typeof utilizedPerspective == "string" ? utilizedPerspective : JSON.stringify(utilizedPerspective);
	let sourceKey = createResourceKey(instance, resource);
	return {
		name: `${sourceKey.name}:${perspectiveKey}`,
		resource: sourceKey.resource,
		perspective: utilizedPerspective
	};
});
var bindActionGlobally = createActionBinder((..._rest) => ({ name: "global" }));
/**
* Creates a state source action that generates StateSource instances
*
* @remarks
* The returned action can be bound to a store using createActionBinder.
* When invoked, returns a StateSource that stays synchronized with the store.
*
* Key performance features:
* - Memoizes selector contexts to prevent redundant object creation
* - Only runs selectors when the underlying state changes
*
* For complex data transformations, consider using memoized selectors
* (like those from Reselect) to prevent expensive recalculations.
*
* @example
* ```ts
* // Create a simple counter source
* const getCount = createStateSourceAction(({state}: SelectorContext<CounterState>) => state.count)
* ```
*
* @example
* ```ts
* // Create a parameterized source with setup/cleanup
* const getItem = createStateSourceAction({
*   selector: ({state}, index: number) => state.items[index],
*   onSubscribe: (context, index) => {
*     trackItemSubscription(index)
*     return () => untrackItem(index)
*   }
* })
* ```
*
* @example
* ```ts
* // Binding a state source to a specific store
* const documentStore = defineStore<DocumentState>({
*   name: 'Documents',
*   getInitialState: () => ({ documents: {} }),
*   // ...
* })
*
* const getDocument = bindActionByResource(
*   documentStore,
*   createStateSourceAction(({state}, documentId: string) => state.documents[documentId])
* )
*
* // Usage
* const documentSource = getDocument(sanityInstance, 'doc123')
* const doc = documentSource.getCurrent()
* const subscription = documentSource.observable.subscribe(updatedDoc => {
*   console.log('Document changed:', updatedDoc)
* })
* ```
*/
function createStateSourceAction(options) {
	let selector = typeof options == "function" ? options : options.selector, subscribeHandler = options && "onSubscribe" in options ? options.onSubscribe : void 0, isEqual = options && "isEqual" in options ? options.isEqual ?? Object.is : Object.is, selectorContextCache = /* @__PURE__ */ new WeakMap();
	/**
	* The state source action implementation
	* @param context - Store context providing access to state and instance
	* @param params - Parameters provided when invoking the bound action
	*/
	function stateSourceAction(context, ...params) {
		let { state, instance } = context, getCurrent = (currentState) => {
			if (typeof currentState != "object" || !currentState) throw Error(`Expected store state to be an object but got "${typeof currentState}" instead`);
			let instanceCache = selectorContextCache.get(currentState);
			instanceCache || (instanceCache = /* @__PURE__ */ new WeakMap(), selectorContextCache.set(currentState, instanceCache));
			let selectorContext = instanceCache.get(instance);
			return selectorContext || (selectorContext = {
				state: currentState,
				instance
			}, instanceCache.set(instance, selectorContext)), selector(selectorContext, ...params);
		}, values = state.observable.pipe((0, import_cjs.map)(getCurrent), (0, import_cjs.distinctUntilChanged)(isEqual));
		subscribeHandler && (values = withSubscribeHook(values, () => subscribeHandler(context, ...params))), context.upstream$ && (values = (0, import_cjs.merge)(values, context.upstream$));
		let sharedValues = values.pipe((0, import_cjs.shareReplay)({
			bufferSize: 1,
			refCount: !0
		})), subscribe = (onStoreChanged) => {
			let subscription = sharedValues.pipe((0, import_cjs.skip)(1)).subscribe({
				next: () => onStoreChanged?.(),
				error: () => onStoreChanged?.()
			});
			return () => {
				subscription.unsubscribe();
			};
		};
		return {
			getCurrent: () => {
				let upstreamError = context.upstreamError?.();
				if (upstreamError) throw upstreamError.error;
				return getCurrent(state.get());
			},
			subscribe,
			observable: sharedValues
		};
	}
	return stateSourceAction;
}
/**
* Creates a new Observable which wraps an existing Observable which will invoke
* the function when a new subscriber appears.
*/
function withSubscribeHook(obs, fn) {
	return (0, import_cjs.defer)(() => {
		let cleanup = fn();
		return cleanup ? obs.pipe((0, import_cjs.finalize)(() => cleanup())) : obs;
	});
}
//#endregion
//#region node_modules/@sanity/sdk/dist/object-CxXlSVg7.js
/**
* Returns true when the input is a non-null object.
*
* @internal
*/
function isObject(value) {
	return typeof value == "object" && !!value;
}
var hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
var isPlainObject = (value) => {
	if (!isObject(value)) return !1;
	let prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
};
/**
* Creates a shallow copy without the provided property.
*
* @internal
*/
function omitProperty(value, key) {
	if (!value) return {};
	let { [key]: _omitted, ...rest } = value;
	return rest;
}
/**
* Creates a shallow copy containing only the provided properties.
*
* @internal
*/
function pickProperties(value, keys) {
	let result = {};
	for (let key of keys) hasOwn(value, key) && (result[key] = value[key]);
	return result;
}
var areSetsEqual = (left, right) => {
	if (left.size !== right.size) return !1;
	let unmatched = [...right];
	outer: for (let leftValue of left) {
		for (let index = 0; index < unmatched.length; index++) if (isDeepEqual(leftValue, unmatched[index])) {
			unmatched.splice(index, 1);
			continue outer;
		}
		return !1;
	}
	return unmatched.length === 0;
};
var areMapsEqual = (left, right) => {
	if (left.size !== right.size) return !1;
	let unmatched = [...right.entries()];
	outer: for (let [leftKey, leftValue] of left) {
		for (let index = 0; index < unmatched.length; index++) {
			let [rightKey, rightValue] = unmatched[index];
			if (isDeepEqual(leftKey, rightKey) && isDeepEqual(leftValue, rightValue)) {
				unmatched.splice(index, 1);
				continue outer;
			}
		}
		return !1;
	}
	return unmatched.length === 0;
};
/**
* Compares values deeply across the plain object, array, map, and set shapes used by the SDK.
* This helper is intended for acyclic SDK data structures and does not guard against circular
* references.
*
* @internal
*/
function isDeepEqual(left, right) {
	if (Object.is(left, right)) return !0;
	if (!isObject(left) || !isObject(right)) return !1;
	if (left instanceof Date && right instanceof Date) return left.getTime() === right.getTime();
	if (left instanceof RegExp && right instanceof RegExp) return left.source === right.source && left.flags === right.flags;
	if (left instanceof Set && right instanceof Set) return areSetsEqual(left, right);
	if (left instanceof Map && right instanceof Map) return areMapsEqual(left, right);
	if (Array.isArray(left) || Array.isArray(right)) return !Array.isArray(left) || !Array.isArray(right) || left.length !== right.length ? !1 : left.every((value, index) => isDeepEqual(value, right[index]));
	if (!isPlainObject(left) || !isPlainObject(right)) return !1;
	let leftKeys = Object.keys(left), rightKeys = Object.keys(right);
	if (leftKeys.length !== rightKeys.length) return !1;
	for (let key of leftKeys) if (!hasOwn(right, key) || !isDeepEqual(left[key], right[key])) return !1;
	return !0;
}
//#endregion
//#region node_modules/@sanity/sdk/dist/rolldown-runtime-vyAXikos.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: !0
	});
	return no_symbols || __defProp(target, Symbol.toStringTag, { value: "Module" }), target;
};
//#endregion
//#region node_modules/@sanity/sdk/dist/authStore-DRX3qU3e.js
var authStore_DRX3qU3e_exports = /* @__PURE__ */ __exportAll$1({
	A: () => DEFAULT_BASE,
	B: () => getAuthLogger,
	C: () => getDefaultLocation,
	D: () => authMode_exports,
	F: () => isMessageBusEnvironment,
	I: () => isMessageBusInstalled,
	M: () => MessageBusError,
	N: () => connectMessageBus,
	O: () => isStudioConfig,
	R: () => _defineProperty,
	U: () => createLogger,
	V: () => getStagingApiHost,
	_: () => createLoggedInAuthState,
	a: () => getCurrentUserState,
	c: () => getTokenState,
	d: () => appendResourceIndicator,
	f: () => createOAuthClient,
	g: () => toOAuthTokens,
	h: () => serializeTokens,
	i: () => getAuthState,
	j: () => REQUEST_TAG_PREFIX,
	k: () => DEFAULT_API_VERSION,
	l: () => setAuthToken,
	m: () => postTokenRequest,
	n: () => authStore_exports,
	o: () => getIsInDashboardState,
	p: () => getOAuthOptions,
	r: () => getAuthMethodState,
	s: () => getLoginUrlState,
	t: () => authStore,
	u: () => runOAuthTokenRefresh,
	v: () => getAuthCode,
	w: () => getTokenFromLocation,
	y: () => getCleanedUrl,
	z: () => capabilities
});
var LOG_LEVEL_PRIORITY = {
	error: 0,
	warn: 1,
	info: 2,
	debug: 3,
	trace: 4
};
var DEFAULT_CONFIG = {
	level: "warn",
	namespaces: [],
	internal: !1,
	timestamps: !0,
	enableInProduction: !1,
	handler: {
		error: console.error.bind(console),
		warn: console.warn.bind(console),
		info: console.info.bind(console),
		debug: console.debug.bind(console),
		trace: console.debug.bind(console)
	}
};
/**
* Parse DEBUG environment variable for automatic logging configuration
*
* Supports patterns similar to Sanity CLI/Studio:
* - DEBUG=sanity:* (all namespaces, debug level)
* - DEBUG=sanity:auth,sanity:document (specific namespaces)
* - DEBUG=sanity:trace:* (all namespaces, trace level)
* - DEBUG=sanity:*:internal (enable internal logs)
*
* @internal
*/
function parseDebugEnvVar() {
	if (typeof process > "u" || !process.env?.DEBUG) return null;
	let debug = process.env.DEBUG;
	if (!debug.includes("sanity")) return null;
	let config = {}, levelMatch = debug.match(/sanity:(trace|debug|info|warn|error):/), hasLevelSpecifier = !!levelMatch;
	if (config.level = levelMatch ? levelMatch[1] : "debug", debug === "sanity") config.namespaces = ["*"];
	else if (hasLevelSpecifier && debug.match(/sanity:(trace|debug|info|warn|error):\*/)) config.namespaces = ["*"];
	else if (!hasLevelSpecifier && debug.includes("sanity:*")) config.namespaces = ["*"];
	else {
		let namespaces = debug.split(",").filter((s) => s.includes("sanity:")).map((s) => {
			let cleaned = s.replace(/^sanity:/, "");
			return hasLevelSpecifier && cleaned.match(/^(trace|debug|info|warn|error):/) ? cleaned.split(":").slice(1).join(":") : cleaned.split(":")[0];
		}).filter(Boolean).filter((ns) => ns !== "*");
		namespaces.length > 0 && (config.namespaces = namespaces);
	}
	return debug.includes(":internal") && (config.internal = !0), config;
}
var envConfig = parseDebugEnvVar();
var globalConfig = {
	...DEFAULT_CONFIG,
	...envConfig ?? {}
};
/* c8 ignore next 14 */
envConfig && ([
	"info",
	"debug",
	"trace"
].includes(globalConfig.level) || globalConfig.level === "warn") && console.info(`[${(/* @__PURE__ */ new Date()).toISOString()}] [INFO] [sdk] Logging auto-configured from DEBUG environment variable`, {
	level: globalConfig.level,
	namespaces: globalConfig.namespaces,
	internal: globalConfig.internal,
	source: "env:DEBUG",
	value: typeof process < "u" ? process.env?.DEBUG : void 0
});
/**
* Check if logging is enabled in the current environment
* @internal
*/
function isLoggingEnabled() {
	return typeof process < "u" && true ? globalConfig.enableInProduction : !0;
}
/**
* Check if a namespace is enabled
* @internal
*/
function isNamespaceEnabled(namespace) {
	return isLoggingEnabled() ? globalConfig.namespaces.includes("*") ? !0 : globalConfig.namespaces.includes(namespace) : !1;
}
/**
* Check if a log level is enabled
* @internal
*/
function isLevelEnabled(level) {
	return isLoggingEnabled() ? LOG_LEVEL_PRIORITY[level] <= LOG_LEVEL_PRIORITY[globalConfig.level] : !1;
}
/**
* Format a log message with timestamp, namespace, and instance context
* @internal
*/
function formatMessage(namespace, level, message, context) {
	let parts = [];
	if (globalConfig.timestamps) {
		let timestamp = (/* @__PURE__ */ new Date()).toISOString();
		parts.push(`[${timestamp}]`);
	}
	parts.push(`[${level.toUpperCase()}]`), parts.push(`[${namespace}]`);
	let instanceContext = context?.instanceContext;
	return instanceContext && (instanceContext.projectId && parts.push(`[project:${instanceContext.projectId}]`), instanceContext.dataset && parts.push(`[dataset:${instanceContext.dataset}]`), instanceContext.instanceId && parts.push(`[instance:${instanceContext.instanceId.slice(0, 8)}]`)), parts.push(message), [parts.join(" "), context];
}
/**
* Sanitize context for logging (remove sensitive data)
* @internal
* @remarks
* This performs shallow sanitization only - it redacts top-level keys that contain
* sensitive names (token, password, secret, apiKey, authorization).
* Nested sensitive data (e.g., `\{auth: \{token: 'secret'\}\}`) will NOT be redacted.
* If deep sanitization is needed in the future, this can be enhanced to recursively
* traverse nested objects.
*/
function sanitizeContext(context) {
	if (!context || Object.keys(context).length === 0) return;
	let sanitized = { ...context }, sensitiveKeys = [
		"token",
		"password",
		"secret",
		"apiKey",
		"authorization"
	];
	for (let key of Object.keys(sanitized)) sensitiveKeys.some((sensitive) => key.toLowerCase().includes(sensitive)) && (sanitized[key] = "[REDACTED]");
	return sanitized;
}
/**
* Create a logger for a specific namespace
* @param namespace - A string identifier for the logging domain (e.g., 'auth', 'document')
* @param baseContext - Optional base context to include in all log messages
* @remarks
* If baseContext includes an `instanceContext` property (with projectId, dataset, instanceId),
* it will be automatically formatted into the log output for easier debugging of
* multi-instance scenarios.
* @public
*/
function createLogger(namespace, baseContext) {
	let logAtLevel = (level, message, context) => {
		if (!isNamespaceEnabled(namespace) || !isLevelEnabled(level) || context?.internal && !globalConfig.internal) return;
		let [formatted, finalContext] = formatMessage(namespace, level, message, sanitizeContext({
			...baseContext,
			...context
		}));
		globalConfig.handler[level](formatted, finalContext);
	};
	return {
		namespace,
		error: (message, context) => logAtLevel("error", message, context),
		warn: (message, context) => logAtLevel("warn", message, context),
		info: (message, context) => logAtLevel("info", message, context),
		debug: (message, context) => logAtLevel("debug", message, context),
		trace: (message, context) => logAtLevel("trace", message, {
			...context,
			internal: !0
		}),
		isLevelEnabled: (level) => isNamespaceEnabled(namespace) && isLevelEnabled(level),
		child: (childContext) => createLogger(namespace, {
			...baseContext,
			...childContext
		}),
		getInstanceContext: () => baseContext?.instanceContext
	};
}
/**
* Returns the staging API host if the `__SANITY_STAGING__` build-time flag is
* set to `true` (mirroring how Sanity Studio detects staging builds).
*
* @internal
*/
function getStagingApiHost() {
	if (typeof __SANITY_STAGING__ < "u" && __SANITY_STAGING__ === !0) return "https://api.sanity.work";
}
var loggers = /* @__PURE__ */ new WeakMap();
/**
* Returns the auth logger for a Sanity instance, creating it on first use.
*
* The logger is cached per instance so repeated action calls (logout,
* setAuthToken, handleAuthCallback) reuse the same logger instead of
* rebuilding it. The instance details are nested under `instanceContext`,
* which is what the logger's formatter reads to render the
* `[project:x] [dataset:y] [instance:z]` prefix.
*
* @internal
*/
function getAuthLogger(instance) {
	let logger = loggers.get(instance);
	return logger || (logger = createLogger("auth", { instanceContext: {
		instanceId: instance.instanceId,
		projectId: instance.config.projectId,
		dataset: instance.config.dataset
	} }), loggers.set(instance, logger)), logger;
}
/**
* The capabilities a host can provide.
*
* Reuses the Studio's rendering-context identifiers so an application can hide its own
* implementation of anything the host provides.
* @public
* @category Message Bus
*/
var capabilities = [
	"globalUserMenu",
	"favorites",
	"history"
];
var stateTopic = (seed) => ({
	kind: "state",
	seed
});
var dashboardEvent = {
	kind: "event",
	ownership: { type: "same_app" }
};
var DASHBOARD_TOPIC_MANIFEST = {
	"access.request": dashboardEvent,
	"applications.activity": dashboardEvent,
	"applications.base-path": stateTopic(void 0),
	"applications.capabilities": stateTopic(void 0),
	"applications.config": stateTopic(void 0),
	"applications.context": stateTopic(void 0),
	"applications.context.update": dashboardEvent,
	"applications.foreground": stateTopic(void 0),
	"applications.list": stateTopic(void 0),
	"applications.status.update": dashboardEvent,
	"auth.token": stateTopic(void 0),
	"auth.token.refresh": dashboardEvent,
	"favorites.documents": stateTopic(void 0),
	"favorites.update": dashboardEvent,
	"navigation.location": stateTopic(void 0),
	"navigation.location.update": dashboardEvent,
	"organizations.current": stateTopic(void 0),
	"panels.mode": stateTopic({
		ok: !0,
		value: null
	}),
	"panels.mode.set": dashboardEvent,
	"preferences.color-scheme": stateTopic(void 0),
	"preferences.dock-locked": stateTopic(void 0),
	"users.current": stateTopic(void 0)
};
var topicMigrations = {};
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
		return typeof o;
	} : function(o) {
		return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
function toPrimitive(t, r) {
	if (_typeof(t) != "object" || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (e !== void 0) {
		var i = e.call(t, r || "default");
		if (_typeof(i) != "object") return i;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (r === "string" ? String : Number)(t);
}
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return _typeof(i) == "symbol" ? i : i + "";
}
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
/**
* An error raised by the message bus protocol.
* @public
* @category Message Bus
*/
var MessageBusError = class extends Error {
	/** Creates a message bus protocol error. */
	constructor(code, message, options) {
		super(message ?? code, options), _defineProperty(this, "code", void 0), this.name = "MessageBusError", this.code = code;
	}
};
var MESSAGE_BUS_KEY = Symbol.for("sanity.os.bus");
var MESSAGE_BUS_PROTOCOL_KEY = Symbol.for("sanity.os.protocol");
var MESSAGE_BUS_REGISTRY_KEY = Symbol.for("sanity.os.registry");
var MESSAGE_BUS_PENDING_REPLY_KEY = Symbol.for("sanity.os.request");
var DEFAULT_TIMEOUT_MS = 5e3;
var NO_VALUE = Symbol.for("sanity.os.no-value");
function resolveStateSubject(registry, connection, type) {
	if (connection.abort.signal.aborted) throw new MessageBusError("ABORTED");
	let subject = connection.stateSubjects.get(type);
	if (!subject) {
		let topic = registry.topics.get(type);
		topic || console.warn(`[sanity-sdk:message-bus] state topic "${type}" is not declared`);
		let seed = topic?.kind === "state" ? topic.seed : void 0;
		subject = new import_cjs.BehaviorSubject(seed === void 0 ? NO_VALUE : seed), connection.stateSubjects.set(type, subject);
	}
	return subject;
}
function toStateSource(values, getCurrent) {
	let source = values;
	source.getCurrent = getCurrent;
	let firstValue;
	return Object.defineProperty(source, "firstValue", { get: () => firstValue ??= (0, import_cjs.firstValueFrom)(values) }), source;
}
function assertCompatibleTopicManifest(registry, manifest) {
	for (let [type, entry] of Object.entries(manifest)) {
		let existing = registry.topics.get(type);
		if (existing && existing.kind !== entry.kind) throw new MessageBusError("PROTOCOL_MISMATCH", `topic "${type}" is declared "${entry.kind}" but the installed bus knows it as "${existing.kind}"`);
		if (existing?.kind === "event" && entry.kind === "event" && existing.ownership.type !== entry.ownership.type) throw new MessageBusError("OWNERSHIP_MISMATCH", `topic "${type}" has conflicting ownership`);
	}
}
function mergeTopicManifest(registry, manifest) {
	assertCompatibleTopicManifest(registry, manifest);
	for (let [type, entry] of Object.entries(manifest)) registry.topics.set(type, entry);
}
function resolveEventSubject(registry, type) {
	let subject = registry.eventSubjects.get(type);
	return subject || (subject = new import_cjs.Subject(), registry.eventSubjects.set(type, subject)), subject;
}
function settleReply(reply, outcome) {
	reply.settled || (reply.settled = !0, reply.settlePromise ? reply.settlePromise(outcome) : reply.outcomeBeforeAwait = outcome);
}
function createEventMessage(appId, moduleId, type, payload, pendingReply) {
	let message = {
		type,
		payload,
		meta: {
			appId,
			moduleId,
			timestamp: Date.now()
		},
		reply: (value) => {
			if (pendingReply.settled) {
				console.warn(`[sanity-sdk:message-bus] reply ignored for "${type}": no waiting caller or already replied`);
				return;
			}
			settleReply(pendingReply, {
				ok: !0,
				value
			});
		},
		reject: (reason) => {
			if (pendingReply.settled) {
				console.warn(`[sanity-sdk:message-bus] reject ignored for "${type}": no waiting caller or already replied`);
				return;
			}
			settleReply(pendingReply, {
				ok: !1,
				error: new MessageBusError("REFUSED", reason)
			});
		},
		get signal() {
			return pendingReply.responderSignal;
		}
	};
	return message[MESSAGE_BUS_PENDING_REPLY_KEY] = pendingReply, message;
}
function createReplyPromise(pendingReply, options) {
	return new Promise((resolve, reject) => {
		let settlePromise = (outcome) => outcome.ok ? resolve(outcome.value) : reject(outcome.error);
		if (pendingReply.outcomeBeforeAwait) {
			pendingReply.responderAbort.abort(), settlePromise(pendingReply.outcomeBeforeAwait);
			return;
		}
		if (!options.hadResponderAtEmission) {
			reject(new MessageBusError("NO_RESPONDER"));
			return;
		}
		let timeoutMs = options.timeout === void 0 ? DEFAULT_TIMEOUT_MS : options.timeout, timer, onAbort = () => settleReply(pendingReply, {
			ok: !1,
			error: new MessageBusError("ABORTED")
		});
		pendingReply.settlePromise = (outcome) => {
			timer !== void 0 && clearTimeout(timer), options.signal?.removeEventListener("abort", onAbort), pendingReply.responderAbort.abort(), settlePromise(outcome);
		}, timeoutMs !== null && (timer = setTimeout(() => settleReply(pendingReply, {
			ok: !1,
			error: new MessageBusError("TIMEOUT")
		}), timeoutMs)), options.signal && (options.signal.aborted ? onAbort() : options.signal.addEventListener("abort", onAbort, { once: !0 }));
	});
}
function createLazyReply(awaitReply) {
	return {
		then: (onFulfilled, onRejected) => awaitReply().then(onFulfilled, onRejected),
		catch: (onRejected) => awaitReply().then(void 0, onRejected),
		finally: (onFinally) => awaitReply().finally(onFinally)
	};
}
function emitEvent(registry, type, payload, options, appId, moduleId) {
	let hadResponderAtEmission = (registry.responderCounts.get(type) ?? 0) > 0, responderAbort = new AbortController(), pendingReply = {
		responderAbort,
		responderSignal: scopeSignal(options?.signal, responderAbort.signal),
		settled: !1
	};
	resolveEventSubject(registry, type).next(createEventMessage(appId, moduleId, type, payload, pendingReply));
	let awaitReply = () => pendingReply.replyPromise ??= createReplyPromise(pendingReply, {
		...options,
		hadResponderAtEmission
	});
	return createLazyReply(awaitReply);
}
var isStateTopic = (registry, type) => registry.topics.get(type)?.kind === "state";
var canRespond = (registry, ownership, appId) => ownership.type === "any_app" || appId === registry.appId;
function emit(registry, type, payload, options, appId, moduleId, connectionSignal) {
	if (isStateTopic(registry, type)) throw new MessageBusError("OWNERSHIP_MISMATCH", `Cannot emit state topic "${type}" from app "${appId}". The host writes state to each connection through its client handle. Read it with query() or subscribe().`);
	return emitEvent(registry, type, payload, {
		...options,
		signal: scopeSignal(options?.signal, registry.resetAbort.signal, connectionSignal)
	}, appId, moduleId);
}
function emitState(registry, connection, type, value) {
	connection.rejections.delete(type);
	let subject = resolveStateSubject(registry, connection, type);
	Object.is(subject.getValue(), value) || subject.next(value);
}
function query(source, type, options, connectionSignal, resetSignal, connection) {
	let rejection = () => new MessageBusError("REFUSED", connection.rejections.get(type));
	if (connection.rejections.has(type)) return Promise.reject(rejection());
	let current = source.getCurrent();
	if (current !== void 0) return Promise.resolve(current);
	let signal = scopeSignal(options?.signal, resetSignal, connectionSignal);
	if (signal.aborted) return Promise.reject(new MessageBusError("ABORTED"));
	let timeoutMs = options?.timeout === void 0 ? DEFAULT_TIMEOUT_MS : options.timeout;
	return new Promise((resolve, reject) => {
		let timer = timeoutMs === null ? void 0 : setTimeout(() => {
			clear(), signal?.removeEventListener("abort", onAbort), reject(new MessageBusError("TIMEOUT", `query("${type}") timed out`));
		}, timeoutMs), rejectedSub = connection.rejected$.subscribe((rejectedType) => {
			rejectedType === type && (clear(), signal?.removeEventListener("abort", onAbort), reject(rejection()));
		}), clear = () => {
			timer !== void 0 && clearTimeout(timer), rejectedSub.unsubscribe();
		}, onAbort = () => {
			clear(), reject(new MessageBusError("ABORTED"));
		};
		signal?.addEventListener("abort", onAbort, { once: !0 }), source.firstValue.then((value) => {
			clear(), signal?.removeEventListener("abort", onAbort), resolve(value);
		}, (error) => {
			clear(), signal?.removeEventListener("abort", onAbort), reject(error);
		});
	});
}
function unsubscribeOnAbort(subscription, signal) {
	if (signal) {
		if (signal.aborted) {
			subscription.unsubscribe();
			return;
		}
		signal.addEventListener("abort", () => subscription.unsubscribe(), { once: !0 });
	}
}
function scopeSignal(signal, ...lifecycles) {
	return signal ? AbortSignal.any([signal, ...lifecycles]) : AbortSignal.any(lifecycles);
}
function invokeResponder(handler, message) {
	let pendingReply = message[MESSAGE_BUS_PENDING_REPLY_KEY], fail = (error) => {
		pendingReply && settleReply(pendingReply, {
			ok: !1,
			error: new MessageBusError("HANDLER_THREW", void 0, { cause: error })
		});
	};
	try {
		let result = handler(message);
		result instanceof Promise && result.catch(fail);
	} catch (error) {
		fail(error);
	}
}
function respond(registry, type, handler, options, appId, connectionSignal) {
	let topic = registry.topics.get(type);
	if (topic?.kind === "event" && !canRespond(registry, topic.ownership, appId)) throw new MessageBusError("OWNERSHIP_MISMATCH", `Cannot register a handler for event topic "${type}" from app "${appId}". Only the app that owns this topic can respond to it. Other apps can send it with emit().`);
	registry.responderCounts.set(type, (registry.responderCounts.get(type) ?? 0) + 1);
	let subscription = resolveEventSubject(registry, type).subscribe((message) => invokeResponder(handler, message));
	subscription.add(() => {
		let count = registry.responderCounts.get(type) ?? 0;
		count > 0 && registry.responderCounts.set(type, count - 1);
	}), unsubscribeOnAbort(subscription, scopeSignal(options?.signal, registry.resetAbort.signal, connectionSignal));
}
var bundledMigrations = () => new Map(Object.entries(topicMigrations));
var identityMigration = {
	up: (value) => value,
	down: (value) => value
};
function effectiveTopicVersions(migrations) {
	let versions = /* @__PURE__ */ new Map();
	for (let [topic, steps] of migrations) {
		let version = 1;
		for (let step of steps) step.to > version && (version = step.to);
		versions.set(topic, version);
	}
	return versions;
}
function migrationTransformAt(steps, version, select) {
	let step = steps?.find((candidate) => candidate.from === version);
	return (step ? select(step) : void 0) ?? identityMigration;
}
function migrateVersionedValue(steps, value, from, to, select) {
	if (from === to) return value;
	let current = value;
	if (from < to) for (let version = from; version < to; version++) current = migrationTransformAt(steps, version, select).up(current);
	else for (let version = from; version > to; version--) current = migrationTransformAt(steps, version - 1, select).down(current);
	return current;
}
function createTopicCompatibility(installedMigrations, applicationMigrations) {
	let installedVersions = effectiveTopicVersions(installedMigrations), applicationVersions = effectiveTopicVersions(applicationMigrations), applicationVersion = (type) => applicationVersions.get(type) ?? 1, installedVersion = (type) => installedVersions.get(type) ?? 1, migrationChainFor = (type) => (applicationVersion(type) > installedVersion(type) ? applicationMigrations : installedMigrations).get(type), createVersionAdapter = (select) => ({
		toInstalled: (type, value) => migrateVersionedValue(migrationChainFor(type), value, applicationVersion(type), installedVersion(type), select),
		toApplication: (type, value) => migrateVersionedValue(migrationChainFor(type), value, installedVersion(type), applicationVersion(type), select)
	}), stateValueAndEventPayload = createVersionAdapter((step) => step), eventReply = createVersionAdapter((step) => step.reply);
	return {
		toInstalledEmission: stateValueAndEventPayload.toInstalled,
		toApplicationStateValue: stateValueAndEventPayload.toApplication,
		toApplicationEventPayload: stateValueAndEventPayload.toApplication,
		toInstalledEventReply: eventReply.toInstalled,
		toApplicationEventReply: eventReply.toApplication
	};
}
function projectCurrent(input, project) {
	let lastInput, lastOutput, cached = !1;
	return () => {
		let current = input();
		if (current !== void 0) return (!cached || current !== lastInput) && (lastInput = current, lastOutput = project(current), cached = !0), lastOutput;
	};
}
function createStateSource(subject, project, completeOn) {
	let getCurrent = () => {
		let current = subject.getValue();
		return current === NO_VALUE ? void 0 : current;
	};
	return toStateSource(subject.pipe((0, import_cjs.filter)((value) => value !== NO_VALUE), (0, import_cjs.map)(project), (0, import_cjs.takeUntil)(completeOn)), projectCurrent(getCurrent, project));
}
function migrateEventMessage(message, payload, reply) {
	return {
		type: message.type,
		payload: payload(message.payload),
		meta: message.meta,
		reply: (value) => message.reply(reply(value)),
		reject: (reason) => message.reject(reason),
		get signal() {
			return message.signal;
		}
	};
}
function migrateEventReply(result, project) {
	let projected;
	return createLazyReply(() => projected ??= Promise.resolve(result).then(project));
}
function createRejectedConnection(appId, connectionError) {
	let throwConnectionError = () => {
		throw connectionError();
	};
	return {
		appId,
		emit: throwConnectionError,
		query: () => Promise.reject(connectionError()),
		subscribe: throwConnectionError,
		disconnect: () => {}
	};
}
/**
* Connects an application to an isolated message bus.
* @internal
*/
function connectApplicationToMessageBus(installedMessageBus, config) {
	config.appId || throwMissingAppId();
	let { appId } = config, installedProtocol = installedMessageBus[MESSAGE_BUS_PROTOCOL_KEY];
	if (installedProtocol !== 1) return console.error(`[sanity-sdk:message-bus] protocol mismatch for "${appId}": installed ${String(installedProtocol)}, this copy speaks 1`), createRejectedConnection(appId, () => new MessageBusError("PROTOCOL_MISMATCH", `installed message bus speaks protocol ${String(installedProtocol)}, this copy speaks 1`));
	let registry = installedMessageBus[MESSAGE_BUS_REGISTRY_KEY];
	if (!registry) return console.error(`[sanity-sdk:message-bus] incompatible message bus for "${appId}"`), createRejectedConnection(appId, () => new MessageBusError("PROTOCOL_MISMATCH", "installed message bus does not expose a compatible registry"));
	try {
		mergeTopicManifest(registry, DASHBOARD_TOPIC_MANIFEST);
	} catch (error) {
		return console.error(`[sanity-sdk:message-bus] topic manifest conflict for "${appId}"`, { error }), createRejectedConnection(appId, () => error);
	}
	return createConnection(registry, config);
}
function createClient$1(registry, record, compatibility) {
	return {
		appId: record.appId,
		moduleId: record.moduleId,
		closed: record.abort.signal,
		emit: (type, value) => {
			if (record.abort.signal.aborted) {
				console.warn(`[sanity-sdk:message-bus] "${type}" not written: connection "${record.moduleId}" has closed`);
				return;
			}
			emitState(registry, record, type, compatibility.toInstalledEmission(type, value));
		},
		reject: (type, message) => {
			record.abort.signal.aborted || (record.rejections.set(type, message), record.rejected$.next(type));
		}
	};
}
function createConnectionsSource(registry, self, compatibility, completeOn) {
	let clients = /* @__PURE__ */ new WeakMap(), clientFor = (record) => {
		let client = clients.get(record);
		return client || (client = createClient$1(registry, record, compatibility), clients.set(record, client)), client;
	};
	return (0, import_cjs.defer)(() => (0, import_cjs.concat)((0, import_cjs.from)([...registry.connections]), registry.connected$)).pipe((0, import_cjs.filter)((record) => record !== self), (0, import_cjs.map)(clientFor), (0, import_cjs.takeUntil)(completeOn));
}
function createConnection(registry, config) {
	let { appId } = config, moduleId = config.moduleId ?? appId, connectionAbort = new AbortController(), connectionSignal = connectionAbort.signal, connectionAborted$ = new import_cjs.ReplaySubject(1);
	connectionSignal.addEventListener("abort", () => connectionAborted$.next(), { once: !0 });
	let record = {
		appId,
		moduleId,
		stateSubjects: /* @__PURE__ */ new Map(),
		rejections: /* @__PURE__ */ new Map(),
		rejected$: new import_cjs.Subject(),
		abort: connectionAbort
	}, compatibility = createTopicCompatibility(registry.migrations, config.migrations ?? bundledMigrations()), isState = (type) => isStateTopic(registry, type), applicationStreams = /* @__PURE__ */ new Map(), streamGeneration = registry.generation, cachedStream = (type, create) => {
		streamGeneration !== registry.generation && (applicationStreams.clear(), streamGeneration = registry.generation);
		let stream = applicationStreams.get(type);
		return stream || (stream = create(), applicationStreams.set(type, stream)), stream;
	}, stateSource = (type) => cachedStream(type, () => createStateSource(resolveStateSubject(registry, record, type), (value) => compatibility.toApplicationStateValue(type, value), connectionAborted$)), eventStream = (type) => cachedStream(type, () => resolveEventSubject(registry, type).pipe((0, import_cjs.map)((message) => compatibility.toApplicationEventPayload(type, message.payload)), (0, import_cjs.takeUntil)(connectionAborted$))), throwIfDisconnected = () => {
		if (connectionSignal.aborted) throw new MessageBusError("ABORTED");
	}, connection = {
		appId,
		emit: (type, payload, options) => (throwIfDisconnected(), migrateEventReply(emit(registry, type, compatibility.toInstalledEmission(type, payload), options, appId, moduleId, connectionSignal), (value) => compatibility.toApplicationEventReply(type, value))),
		query: (type, options) => connectionSignal.aborted ? Promise.reject(new MessageBusError("ABORTED")) : query(stateSource(type), type, options, connectionSignal, registry.resetAbort.signal, record),
		subscribe: (type, handler, options) => {
			if (throwIfDisconnected(), isState(type)) {
				let source = stateSource(type);
				if (!handler) return source;
				unsubscribeOnAbort(source.subscribe(handler), scopeSignal(options?.signal, registry.resetAbort.signal, connectionSignal));
				return;
			}
			if (!handler) return eventStream(type);
			respond(registry, type, (message) => handler(migrateEventMessage(message, (value) => compatibility.toApplicationEventPayload(type, value), (value) => compatibility.toInstalledEventReply(type, value))), options, appId, connectionSignal);
		},
		disconnect: () => {
			if (!connectionSignal.aborted) {
				connectionAbort.abort();
				for (let subject of record.stateSubjects.values()) subject.complete();
				record.stateSubjects.clear(), record.rejected$.complete(), registry.connections.delete(record);
			}
		}
	};
	appId === registry.appId && Object.assign(connection, { connections: createConnectionsSource(registry, record, compatibility, connectionAborted$) });
	let instance = connection;
	return instance[MESSAGE_BUS_REGISTRY_KEY] = registry, instance[MESSAGE_BUS_PROTOCOL_KEY] = 1, registry.connections.add(record), registry.connected$.next(record), instance;
}
function throwMissingAppId() {
	throw new MessageBusError("MISSING_APP_ID", "Cannot initialize the message bus without an app ID. Build the application with the Sanity CLI or pass an app ID when connecting.");
}
var resolveAppId = (appId) => appId ?? (typeof __SANITY_APP_ID__ == "string" ? __SANITY_APP_ID__ : void 0);
function getInstalledMessageBus() {
	let bus = globalThis[MESSAGE_BUS_KEY];
	return typeof bus == "object" && bus && MESSAGE_BUS_REGISTRY_KEY in bus ? bus : void 0;
}
/**
* Returns whether a message bus registry is installed.
* @internal
*/
function isMessageBusInstalled() {
	return getInstalledMessageBus() !== void 0;
}
/**
* Returns whether this application installed the message bus and hosts the others on it.
* @internal
*/
function isMessageBusHost() {
	let installedMessageBus = getInstalledMessageBus();
	return !!installedMessageBus && installedMessageBus[MESSAGE_BUS_REGISTRY_KEY].appId === resolveAppId();
}
/**
* Returns whether this application runs on an installed message bus.
* @internal
*/
function isMessageBusEnvironment() {
	return isMessageBusInstalled();
}
/**
* Connects to the installed message bus, or returns `undefined` when no compatible connection exists.
* @public
* @category Message Bus
*/
function connectMessageBus(options = {}) {
	let installedMessageBus = getInstalledMessageBus();
	if (!installedMessageBus) return;
	let appId = resolveAppId(options.appId);
	if (!appId) {
		console.warn("[sanity-sdk:message-bus] cannot connect without an app ID; build with the Sanity CLI or pass appId");
		return;
	}
	let connection = connectApplicationToMessageBus(installedMessageBus, {
		appId,
		moduleId: options.moduleId
	});
	return MESSAGE_BUS_REGISTRY_KEY in connection ? connection : void 0;
}
var DEFAULT_BASE = "http://localhost";
var DEFAULT_API_VERSION = "2021-06-07";
var REQUEST_TAG_PREFIX = "sanity.sdk.auth";
var authMode_exports = /* @__PURE__ */ __exportAll({
	isStudioConfig: () => isStudioConfig,
	resolveAuthMode: () => resolveAuthMode
});
/**
* Determines the auth mode from instance config and environment.
*
* Priority:
* 1. `studio` config provided → `'studio'`
* 2. `auth.oauth` config provided → `'oauth'` (explicit config wins over
*    environment detection)
* 3. Dashboard context detected (`_context` URL param with content) → `'dashboard'`
* 4. Otherwise → `'standalone'`
*
* @internal
*/
function resolveAuthMode(config, locationHref) {
	return isStudioConfig(config) ? "studio" : config.auth?.oauth ? "oauth" : isMessageBusEnvironment() && !isMessageBusHost() || detectDashboardContext(locationHref) ? "dashboard" : "standalone";
}
/**
* Returns `true` when the config indicates the SDK is running inside a Studio.
*
* @internal
*/
function isStudioConfig(config) {
	return !!config.studio;
}
/**
* Checks whether the given location href contains a `_context` URL parameter
* with a non-empty JSON object, indicating the SDK is running inside the
* Sanity Dashboard.
*
* @internal
*/
function detectDashboardContext(locationHref) {
	try {
		let contextParam = new URL(locationHref, DEFAULT_BASE).searchParams.get("_context");
		if (!contextParam) return !1;
		let parsed = JSON.parse(contextParam);
		return typeof parsed == "object" && !!parsed && !Array.isArray(parsed) && Object.keys(parsed).length > 0;
	} catch (err) {
		return console.error("Failed to parse dashboard context from initial location:", err), !1;
	}
}
var REFRESH_INTERVAL = 432e5;
function createTokenRefreshStream(token, clientFactory, apiHost) {
	return new import_cjs.Observable((subscriber) => {
		let subscription = clientFactory({
			apiVersion: DEFAULT_API_VERSION,
			requestTagPrefix: REQUEST_TAG_PREFIX,
			useProjectHostname: !1,
			useCdn: !1,
			token,
			ignoreBrowserTokenWarning: !0,
			...apiHost && { apiHost }
		}).observable.request({
			url: "auth/refresh-token",
			method: "POST",
			tag: "refresh-token",
			body: { token }
		}).subscribe(subscriber);
		return () => subscription.unsubscribe();
	});
}
function shouldRefreshToken(lastRefresh) {
	return !lastRefresh || Date.now() - lastRefresh >= REFRESH_INTERVAL;
}
/**
* Periodically refreshes stamped auth tokens (those containing `-st`).
*
* Two triggers cause a refresh while the user stays logged in:
* - a 12-hour interval timer (only fires while the tab is visible)
* - the tab becoming visible again after `lastTokenRefresh` has gone stale
*
* Non-stamped tokens (e.g. personal access tokens) are never refreshed.
*
* @internal
*/
var refreshStampedToken = ({ state, instance }) => {
	let logger = getAuthLogger(instance), { clientFactory, apiHost, storageArea, storageKey } = state.get().options;
	return state.observable.pipe((0, import_cjs.map)((storeState) => storeState.authState), (0, import_cjs.filter)((authState) => authState.type === "logged-in"), (0, import_cjs.distinctUntilChanged)((prev, curr) => prev.token === curr.token), (0, import_cjs.filter)((authState) => authState.token.includes("-st")), (0, import_cjs.exhaustMap)(() => new import_cjs.Observable((subscriber) => {
		let visibilityHandler = () => {
			let currentState = state.get();
			document.visibilityState === "visible" && currentState.authState.type === "logged-in" && shouldRefreshToken(currentState.authState.lastTokenRefresh) && createTokenRefreshStream(currentState.authState.token, clientFactory, apiHost).subscribe({
				next: (response) => {
					state.set("setRefreshStampedToken", (prev) => ({ authState: prev.authState.type === "logged-in" ? {
						...prev.authState,
						token: response.token,
						lastTokenRefresh: Date.now()
					} : prev.authState })), subscriber.next(response);
				},
				error: (error) => subscriber.error(error)
			});
		}, timerSubscription = (0, import_cjs.timer)(REFRESH_INTERVAL, REFRESH_INTERVAL).pipe((0, import_cjs.filter)(() => document.visibilityState === "visible"), (0, import_cjs.switchMap)(() => {
			let currentState = state.get().authState;
			if (currentState.type !== "logged-in") throw Error("User logged out before refresh could complete");
			return createTokenRefreshStream(currentState.token, clientFactory, apiHost);
		})).subscribe({
			next: (response) => {
				state.set("setRefreshStampedToken", (prev) => ({ authState: prev.authState.type === "logged-in" ? {
					...prev.authState,
					token: response.token,
					lastTokenRefresh: Date.now()
				} : prev.authState })), subscriber.next(response);
			},
			error: (error) => subscriber.error(error)
		});
		return document.addEventListener("visibilitychange", visibilityHandler), () => {
			document.removeEventListener("visibilitychange", visibilityHandler), timerSubscription.unsubscribe();
		};
	}).pipe((0, import_cjs.takeWhile)(() => state.get().authState.type === "logged-in"), (0, import_cjs.map)((response) => ({ token: response.token }))))).subscribe({
		next: (response) => {
			logger.debug("Token refresh completed, updating state"), state.set("setRefreshStampedToken", (prev) => ({ authState: prev.authState.type === "logged-in" ? {
				...prev.authState,
				token: response.token,
				lastTokenRefresh: Date.now()
			} : prev.authState })), storageArea?.setItem(storageKey, JSON.stringify({ token: response.token }));
		},
		error: (error) => {
			logger.error("Token refresh failed", { error }), state.set("setRefreshStampedTokenError", { authState: {
				type: "error",
				error
			} });
		}
	});
};
var subscribeToStateAndFetchCurrentUser = ({ state, instance }, fetchOptions) => {
	let logger = getAuthLogger(instance), { clientFactory, apiHost } = state.get().options, useProjectHostname = fetchOptions?.useProjectHostname ?? isStudioConfig(instance.config), projectId = instance.config.projectId;
	return state.observable.pipe((0, import_cjs.map)(({ authState, options: storeOptions }) => ({
		authState,
		authMethod: storeOptions.authMethod
	})), (0, import_cjs.filter)((value) => value.authState.type === "logged-in" && !value.authState.currentUser), (0, import_cjs.map)((value) => ({
		token: value.authState.token,
		authMethod: value.authMethod
	})), (0, import_cjs.distinctUntilChanged)((prev, curr) => prev.token === curr.token && prev.authMethod === curr.authMethod)).pipe((0, import_cjs.map)(({ token, authMethod }) => clientFactory({
		apiVersion: DEFAULT_API_VERSION,
		requestTagPrefix: REQUEST_TAG_PREFIX,
		token: authMethod === "cookie" ? void 0 : token,
		ignoreBrowserTokenWarning: !0,
		useProjectHostname,
		useCdn: !1,
		...authMethod === "cookie" ? { withCredentials: !0 } : {},
		...useProjectHostname && projectId ? { projectId } : {},
		...apiHost && { apiHost }
	})), (0, import_cjs.switchMap)((client) => client.observable.request({
		url: "/users/me",
		method: "GET",
		tag: "users.get-current"
	}).pipe(
		/**
		* Catch inside switchMap so the outer subscription survives.
		* Without this, a 401 terminates the subscription permanently
		* and subsequent token refreshes via comlink never re-fetch /users/me.
		* @see SDK-1409
		*/
		(0, import_cjs.catchError)((error) => (logger.error("Failed to fetch current user", { error }), state.set("setError", { authState: {
			type: "error",
			error
		} }), import_cjs.EMPTY))
	))).subscribe({ next: (currentUser) => {
		logger.info("Current user fetched successfully", { hasEmail: !!currentUser.email }), logger.debug("Current user details", { userId: currentUser.id }), state.set("setCurrentUser", (prev) => ({ authState: prev.authState.type === "logged-in" ? {
			...prev.authState,
			currentUser
		} : prev.authState }));
	} });
};
/**
* Creates a properly initialized {@link LoggedInAuthState}.
*
* For stamped tokens (containing `"-st"`), `lastTokenRefresh` is set to
* `Date.now()` so that the visibility-change handler in
* {@link refreshStampedToken} does not trigger an unnecessary refresh the
* first time the tab becomes visible.
*
* @param token - The auth token.
* @param currentUser - The current user, or `null` if not yet fetched.
* @param existingLastTokenRefresh - An existing timestamp to preserve
*   (e.g. when updating a token while keeping the previous refresh time).
* @internal
*/
function createLoggedInAuthState(token, currentUser, existingLastTokenRefresh) {
	let isStampedToken = token.includes("-st"), lastTokenRefresh = existingLastTokenRefresh ?? (isStampedToken ? Date.now() : void 0);
	return {
		type: "logged-in",
		token,
		currentUser,
		...lastTokenRefresh !== void 0 && { lastTokenRefresh }
	};
}
function getAuthCode(callbackUrl, locationHref) {
	let loc = new URL(locationHref, DEFAULT_BASE), callbackLocation = callbackUrl ? new URL(callbackUrl, DEFAULT_BASE) : void 0, callbackLocationMatches = !callbackLocation || loc.pathname.toLowerCase().startsWith(callbackLocation.pathname.toLowerCase()), authCode = new URLSearchParams(loc.hash.slice(1)).get("sid") || new URLSearchParams(loc.search).get("sid");
	if (!authCode) {
		let contextParam = new URLSearchParams(loc.search).get("_context");
		if (contextParam) try {
			let parsedContext = JSON.parse(contextParam);
			parsedContext && typeof parsedContext == "object" && typeof parsedContext.sid == "string" && parsedContext.sid && (authCode = parsedContext.sid);
		} catch {}
	}
	return authCode && callbackLocationMatches ? authCode : null;
}
function getTokenFromLocation(locationHref) {
	let loc = new URL(locationHref);
	return new URLSearchParams(loc.hash.slice(1)).get("token") || null;
}
/**
* Attempts to retrieve a token from the configured storage.
* If invalid or not present, returns null.
*/
function getTokenFromStorage(storageArea, storageKey) {
	if (!storageArea) return null;
	let item = storageArea.getItem(storageKey);
	if (item === null) return null;
	try {
		let parsed = JSON.parse(item);
		if (typeof parsed != "object" || !parsed || !("token" in parsed) || typeof parsed.token != "string") throw Error("Invalid stored auth data structure");
		return parsed.token;
	} catch {
		return storageArea.removeItem(storageKey), null;
	}
}
/**
* Creates an observable stream of storage events. If not in a browser environment,
* returns an EMPTY observable.
*/
function getStorageEvents() {
	return typeof window > "u" || typeof window.addEventListener != "function" ? import_cjs.EMPTY : (0, import_cjs.fromEvent)(window, "storage");
}
/**
* Returns a default storage instance (localStorage) if available.
* If not available or an error occurs, returns undefined.
*/
function getDefaultStorage() {
	try {
		return typeof localStorage < "u" && typeof localStorage.getItem == "function" ? localStorage : void 0;
	} catch {
		return;
	}
}
/**
* Returns the default location to use.
* Tries accessing `location.href`, falls back to a default base if not available or on error.
*/
function getDefaultLocation() {
	try {
		return typeof location > "u" ? DEFAULT_BASE : typeof location.href == "string" ? location.href : DEFAULT_BASE;
	} catch {
		return DEFAULT_BASE;
	}
}
/**
* Cleans up the URL by removing the `token` from the hash and the `sid` and `url` search params.
* @internal
*/
function getCleanedUrl(locationUrl) {
	let loc = new URL(locationUrl), rawHash = loc.hash.startsWith("#") ? loc.hash.slice(1) : loc.hash;
	if (rawHash && rawHash.includes("=")) {
		let hashParams = new URLSearchParams(rawHash);
		hashParams.delete("token"), hashParams.delete("withSid");
		let nextHash = hashParams.toString();
		loc.hash = nextHash ? `#${nextHash}` : "";
	}
	return loc.searchParams.delete("sid"), loc.searchParams.delete("url"), loc.toString();
}
/**
* Parses the dashboard context from a location href's `_context` URL parameter.
* Strips the `sid` property from the parsed context (it's handled separately).
*
* @internal
*/
function parseDashboardContext(locationHref) {
	try {
		let contextParam = new URL(locationHref, DEFAULT_BASE).searchParams.get("_context");
		if (contextParam) {
			let parsedContext = JSON.parse(contextParam);
			if (parsedContext && typeof parsedContext == "object" && !Array.isArray(parsedContext) && Object.keys(parsedContext).length > 0) return delete parsedContext.sid, parsedContext;
		}
	} catch (err) {
		console.error("Failed to parse dashboard context from initial location:", err);
	}
	return {};
}
/**
* Resolves the initial auth state for Dashboard mode.
*
* In dashboard mode the token is provided by the parent frame via Comlink,
* so the SDK starts in a `LOGGED_OUT` state and waits for the token to arrive.
* The `_context` URL parameter provides dashboard metadata (orgId, mode, env).
*
* A provided token (`auth.token`) or an auth code/callback still takes
* precedence, even when running inside the dashboard.
*
* @internal
*/
function getDashboardInitialState(options) {
	let { authConfig, initialLocationHref } = options, providedToken = authConfig.token, callbackUrl = authConfig.callbackUrl, storageKey = "__sanity_auth_token", dashboardContext = parseDashboardContext(initialLocationHref);
	return providedToken ? {
		authState: createLoggedInAuthState(providedToken, null),
		storageKey,
		storageArea: void 0,
		authMethod: void 0,
		dashboardContext
	} : getAuthCode(callbackUrl, initialLocationHref) || getTokenFromLocation(initialLocationHref) ? {
		authState: {
			type: "logging-in",
			isExchangingToken: !1
		},
		storageKey,
		storageArea: void 0,
		authMethod: void 0,
		dashboardContext
	} : {
		authState: {
			type: "logged-out",
			isDestroyingSession: !1
		},
		storageKey,
		storageArea: void 0,
		authMethod: void 0,
		dashboardContext
	};
}
/**
* Initialize Dashboard auth subscriptions:
* - Subscribe to state changes and fetch current user
* - Start stamped token refresh
*
* Note: storage events are NOT subscribed in dashboard mode since
* the dashboard does not use localStorage for token persistence.
*
* @internal
*/
function initializeDashboardAuth(context, tokenRefresherRunning) {
	let subscriptions = [], startedRefresher = !1;
	return subscriptions.push(subscribeToStateAndFetchCurrentUser(context, { useProjectHostname: !1 })), tokenRefresherRunning || (startedRefresher = !0, subscriptions.push(refreshStampedToken(context))), {
		dispose: () => {
			for (let subscription of subscriptions) subscription.unsubscribe();
		},
		tokenRefresherStarted: startedRefresher
	};
}
/** Builds the RFC 8707 resource indicator for an organisation. */
function getResourceIndicator(organizationId) {
	return `urn:io.sanity:organization:${organizationId}`;
}
/**
* Appends the RFC 8707 `resource` indicator to `params` when an organisation
* id is configured. Without one, the request is left unscoped.
*/
function appendResourceIndicator(params, oauth) {
	oauth.organizationId && params.append("resource", getResourceIndicator(oauth.organizationId));
}
/**
* Serialises tokens for storage, converting `expiresAt` to an ISO string.
*
* @internal
*/
function serializeTokens(tokens) {
	return JSON.stringify({
		accessToken: tokens.accessToken,
		tokenType: tokens.tokenType,
		expiresIn: tokens.expiresIn,
		expiresAt: tokens.expiresAt.toISOString(),
		...tokens.refreshToken !== void 0 && { refreshToken: tokens.refreshToken }
	});
}
/**
* Reads the store options, throwing when the instance was not configured for
* OAuth.
*/
function getOAuthOptions(state) {
	let { options } = state;
	if (!options.oauth) throw Error("OAuth is not configured on this instance (missing `auth.oauth`).");
	return options;
}
/** Creates a client for the (unauthenticated) public OAuth token/revoke calls. */
function createOAuthClient(options) {
	return options.clientFactory({
		apiVersion: "v1",
		requestTagPrefix: REQUEST_TAG_PREFIX,
		useProjectHostname: !1,
		useCdn: !1,
		...options.apiHost && { apiHost: options.apiHost }
	});
}
/** POSTs form-encoded params to the OAuth token endpoint. */
function postTokenRequest(client, params, tag) {
	return client.request({
		method: "POST",
		url: "/auth/oauth/token",
		headers: { "content-type": "application/x-www-form-urlencoded" },
		body: params.toString(),
		tag
	});
}
/** Converts a token endpoint response to the {@link OAuthTokens} shape. */
function toOAuthTokens(response) {
	return {
		accessToken: response.access_token,
		tokenType: "bearer",
		expiresIn: response.expires_in,
		expiresAt: new Date(Date.now() + response.expires_in * 1e3),
		...response.refresh_token !== void 0 && { refreshToken: response.refresh_token }
	};
}
/**
* A refresh failure is unrecoverable only when the token endpoint rejects the
* refresh token itself (a 4xx). Rate-limit (429) and request-timeout (408)
* responses, 5xx errors and network failures are transient, so the session is
* kept intact for the caller to retry rather than forcing a logout.
*/
function isUnrecoverableRefreshError(error) {
	return error instanceof ClientError && error.statusCode !== 408 && error.statusCode !== 429;
}
var refreshInFlight = null;
/**
* Refreshes the OAuth tokens using the `refresh_token` grant. Concurrent
* callers share a single in-flight request. An unrecoverable failure (a 4xx
* rejecting the refresh token) clears the tokens and transitions to
* `LOGGED_OUT`; transient failures (network, 5xx, rate limits) leave the
* session intact and rethrow so the caller can retry. The resolved tokens omit
* the refresh token, which core retains internally for subsequent refreshes.
*
* Lives outside `oauthActions` so the auth store's initialisation path can
* call it without importing the bound actions (which import the store).
*
* @internal
*/
function runOAuthTokenRefresh(context) {
	return refreshInFlight || (refreshInFlight = doRefreshOAuthTokens(context).finally(() => {
		refreshInFlight = null;
	}), refreshInFlight);
}
async function doRefreshOAuthTokens({ state, instance }) {
	let logger = getAuthLogger(instance), options = getOAuthOptions(state.get()), current = state.get().oauthTokens;
	if (!current?.refreshToken) return logger.warn("No refresh token available — logging out"), options.storageArea?.removeItem(options.storageKey), state.set("oauthRefreshNoToken", {
		authState: {
			type: "logged-out",
			isDestroyingSession: !1
		},
		oauthTokens: void 0
	}), null;
	try {
		let client = createOAuthClient(options), params = new URLSearchParams({
			grant_type: "refresh_token",
			refresh_token: current.refreshToken,
			client_id: options.oauth.clientId
		});
		appendResourceIndicator(params, options.oauth);
		let tokens = toOAuthTokens(await postTokenRequest(client, params, "oauth.refresh"));
		tokens.refreshToken ||= current.refreshToken, options.storageArea?.setItem(options.storageKey, serializeTokens(tokens)), logger.info("OAuth tokens refreshed"), state.set("oauthRefreshed", {
			authState: createLoggedInAuthState(tokens.accessToken, null),
			oauthTokens: tokens
		});
		let { refreshToken: _refreshToken, ...publicTokens } = tokens;
		return publicTokens;
	} catch (error) {
		throw isUnrecoverableRefreshError(error) ? (logger.error("OAuth token refresh failed — logging out", { error }), options.storageArea?.removeItem(options.storageKey), state.set("oauthRefreshFailed", {
			authState: {
				type: "logged-out",
				isDestroyingSession: !1
			},
			oauthTokens: void 0
		}), error) : (logger.warn("OAuth token refresh failed — keeping session for retry", { error }), error);
	}
}
/** localStorage (or configured `storageArea`) key for persisted OAuth tokens. */
var OAUTH_TOKENS_KEY = "__sanity_oauth_tokens";
/**
* Parses persisted token JSON back into {@link OAuthTokens}. Returns `null`
* when the value is missing or malformed, including an `expiresAt` that does
* not parse to a valid date (an `Invalid Date` would otherwise read as never
* expiring, since `NaN <= now` is always `false`).
*
* @internal
*/
function deserializeTokens(raw) {
	if (!raw) return null;
	try {
		let parsed = JSON.parse(raw);
		if (typeof parsed != "object" || !parsed || !("accessToken" in parsed) || typeof parsed.accessToken != "string" || !("expiresAt" in parsed) || typeof parsed.expiresAt != "string") return null;
		let value = parsed, expiresAt = new Date(value.expiresAt);
		return Number.isNaN(expiresAt.getTime()) ? null : {
			accessToken: value.accessToken,
			tokenType: "bearer",
			expiresIn: value.expiresIn,
			expiresAt,
			...value.refreshToken !== void 0 && { refreshToken: value.refreshToken }
		};
	} catch {
		return null;
	}
}
/**
* Reads the persisted tokens, discarding entries that can never lead to a
* session: corrupt JSON, or an expired access token with no refresh token.
* Dropping them from storage stops them shadowing a fresh login.
*/
function readPersistedTokens(storageArea) {
	let raw = storageArea?.getItem("__sanity_oauth_tokens") ?? null, tokens = deserializeTokens(raw), expired = tokens !== null && tokens.expiresAt.getTime() <= Date.now();
	return tokens && (!expired || tokens.refreshToken) ? {
		tokens,
		expired
	} : (raw && storageArea?.removeItem(OAUTH_TOKENS_KEY), null);
}
/**
* Resolves the initial auth state for OAuth mode.
*
* State discovery order:
* 1. Persisted tokens in `__sanity_oauth_tokens` → `LOGGED_IN`, or
*    `LOGGING_IN` when the access token has expired but a refresh token is
*    available (`initializeOauthAuth` then refreshes). Corrupt or expired
*    tokens without a refresh token are discarded.
* 2. Callback URL (contains `code` or `error` and matches `redirectUri`)
*    → `LOGGING_IN`
* 3. Otherwise → `LOGGED_OUT`
*
* @internal
*/
function getOauthInitialState(options) {
	let { authConfig, initialLocationHref } = options, storageKey = OAUTH_TOKENS_KEY, storageArea = authConfig.storageArea ?? getDefaultStorage(), redirectUri = authConfig.oauth?.redirectUri, persisted = readPersistedTokens(storageArea);
	if (persisted) {
		let { tokens, expired } = persisted;
		return {
			authState: expired ? {
				type: "logging-in",
				isExchangingToken: !0
			} : createLoggedInAuthState(tokens.accessToken, null),
			storageKey,
			storageArea,
			authMethod: "localstorage",
			dashboardContext: {},
			oauthTokens: tokens
		};
	}
	let { searchParams } = new URL(initialLocationHref, DEFAULT_BASE), isCallback = searchParams.has("code") || searchParams.has("error");
	if (redirectUri && isCallback) {
		let loc = new URL(initialLocationHref, DEFAULT_BASE), redirect = new URL(redirectUri, DEFAULT_BASE);
		if (loc.origin === redirect.origin && loc.pathname === redirect.pathname) return {
			authState: {
				type: "logging-in",
				isExchangingToken: !1
			},
			storageKey,
			storageArea,
			authMethod: void 0,
			dashboardContext: {}
		};
	}
	return {
		authState: {
			type: "logged-out",
			isDestroyingSession: !1
		},
		storageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
}
/**
* Subscribes to cross-tab `storage` events for the OAuth tokens key, syncing
* this tab's auth state when tokens change in another tab.
*
* @internal
*/
function subscribeToOAuthStorageEvents({ state }) {
	let { storageArea } = state.get().options;
	return (0, import_cjs.defer)(getStorageEvents).pipe((0, import_cjs.filter)((e) => e.storageArea === storageArea && e.key === "__sanity_oauth_tokens"), (0, import_cjs.map)(() => deserializeTokens(storageArea?.getItem("__sanity_oauth_tokens") ?? null)), (0, import_cjs.distinctUntilChanged)((a, b) => a?.accessToken === b?.accessToken)).subscribe((tokens) => {
		state.set("updateOAuthTokensFromStorageEvent", {
			authState: tokens ? createLoggedInAuthState(tokens.accessToken, null) : {
				type: "logged-out",
				isDestroyingSession: !1
			},
			oauthTokens: tokens ?? void 0
		});
	});
}
/**
* Initialize OAuth auth subscriptions:
* - Refresh persisted tokens that expired while the app was closed
* - Subscribe to state changes and fetch current user
* - Subscribe to cross-tab storage events for the OAuth tokens key
*
* OAuth tokens are refreshed via the `refresh_token` grant (see
* `refreshOAuthTokens`), so the stamped-token refresher is not started here.
*
* @internal
*/
function initializeOauthAuth(context) {
	let subscriptions = [], { authState, oauthTokens, options } = context.state.get();
	return authState.type === "logging-in" && oauthTokens && runOAuthTokenRefresh(context).catch((error) => {
		context.state.set("oauthStartupRefreshError", { authState: {
			type: "error",
			error
		} });
	}), subscriptions.push(subscribeToStateAndFetchCurrentUser(context, { useProjectHostname: !1 })), options?.storageArea && subscriptions.push(subscribeToOAuthStorageEvents(context)), {
		dispose: () => {
			for (let subscription of subscriptions) subscription.unsubscribe();
		},
		tokenRefresherStarted: !1
	};
}
var subscribeToStorageEventsAndSetToken = ({ state }) => {
	let { storageArea, storageKey } = state.get().options;
	return (0, import_cjs.defer)(getStorageEvents).pipe((0, import_cjs.filter)((e) => e.storageArea === storageArea && e.key === storageKey), (0, import_cjs.map)(() => getTokenFromStorage(storageArea, storageKey)), (0, import_cjs.distinctUntilChanged)()).subscribe((token) => {
		state.set("updateTokenFromStorageEvent", { authState: token ? createLoggedInAuthState(token, null) : {
			type: "logged-out",
			isDestroyingSession: !1
		} });
	});
};
/**
* Resolves the initial auth state for Standalone mode.
*
* Token discovery order:
* 1. Provided token (`auth.token` in config)
* 2. Auth code or token from location (OAuth callback)
* 3. localStorage: `__sanity_auth_token`
* 4. Falls back to `LOGGED_OUT`
*
* @internal
*/
function getStandaloneInitialState(options) {
	let { authConfig, initialLocationHref } = options, providedToken = authConfig.token, callbackUrl = authConfig.callbackUrl, storageKey = "__sanity_auth_token", storageArea = authConfig.storageArea ?? getDefaultStorage();
	if (providedToken) return {
		authState: createLoggedInAuthState(providedToken, null),
		storageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
	if (getAuthCode(callbackUrl, initialLocationHref) || getTokenFromLocation(initialLocationHref)) return {
		authState: {
			type: "logging-in",
			isExchangingToken: !1
		},
		storageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
	let token = getTokenFromStorage(storageArea, storageKey);
	return token ? {
		authState: createLoggedInAuthState(token, null),
		storageKey,
		storageArea,
		authMethod: "localstorage",
		dashboardContext: {}
	} : {
		authState: {
			type: "logged-out",
			isDestroyingSession: !1
		},
		storageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
}
/**
* Initialize Standalone auth subscriptions:
* - Subscribe to state changes and fetch current user
* - Subscribe to storage events for token key
* - Start stamped token refresh
*
* @internal
*/
function initializeStandaloneAuth(context, tokenRefresherRunning) {
	let subscriptions = [], startedRefresher = !1;
	return subscriptions.push(subscribeToStateAndFetchCurrentUser(context, { useProjectHostname: !1 })), context.state.get().options?.storageArea && subscriptions.push(subscribeToStorageEventsAndSetToken(context)), tokenRefresherRunning || (startedRefresher = !0, subscriptions.push(refreshStampedToken(context))), {
		dispose: () => {
			for (let subscription of subscriptions) subscription.unsubscribe();
		},
		tokenRefresherStarted: startedRefresher
	};
}
/**
* Attempts to check for cookie auth by making a withCredentials request to the users endpoint.
* @param projectId - The project ID to check for cookie auth.
* @param clientFactory - A factory function that creates a Sanity client.
* @returns True if the user is authenticated, false otherwise.
* @internal
*/
async function checkForCookieAuth(projectId, clientFactory) {
	if (!projectId) return !1;
	try {
		let user = await clientFactory({
			projectId,
			useCdn: !1,
			requestTagPrefix: REQUEST_TAG_PREFIX,
			timeout: 1e4
		}).request({
			url: "/users/me",
			withCredentials: !0,
			tag: "users.get-current"
		});
		return typeof user == "object" && !!user && typeof user.id == "string";
	} catch {
		return !1;
	}
}
/**
* Attempts to retrieve a studio token from local storage.
* @param storageArea - The storage area to retrieve the token from.
* @param storageKey - The storage key to retrieve the token from.
* @returns The studio token or null if it does not exist.
* @internal
*/
function getStudioTokenFromLocalStorage(storageArea, storageKey) {
	return !storageArea || !storageKey ? null : getTokenFromStorage(storageArea, storageKey) || null;
}
/**
* Resolves the initial auth state for Studio mode.
*
* When a `tokenSource` is provided (via `config.studio.auth.token`), the
* initial state is `LOGGING_IN` — the actual token arrives asynchronously
* via the subscription set up in `initializeStudioAuth`.
*
* Fallback token discovery order (no tokenSource):
* 1. Provided token (`auth.token` in config)
* 2. localStorage: `__studio_auth_token_${projectId}`
* 3. Falls back to `LOGGED_OUT` (cookie auth is checked async in `initializeStudioAuth`)
*
* @internal
*/
function getStudioInitialState(options) {
	let { authConfig, projectId, tokenSource } = options, storageArea = authConfig.storageArea ?? getDefaultStorage(), studioStorageKey = `__studio_auth_token_${projectId ?? ""}`;
	if (tokenSource) return {
		authState: {
			type: "logging-in",
			isExchangingToken: !1
		},
		storageKey: studioStorageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
	let providedToken = authConfig.token, authMethod, token = getStudioTokenFromLocalStorage(storageArea, studioStorageKey);
	return token && (authMethod = "localstorage"), providedToken ? {
		authState: createLoggedInAuthState(providedToken, null),
		storageKey: studioStorageKey,
		storageArea,
		authMethod,
		dashboardContext: {}
	} : token ? {
		authState: createLoggedInAuthState(token, null),
		storageKey: studioStorageKey,
		storageArea,
		authMethod: "localstorage",
		dashboardContext: {}
	} : {
		authState: {
			type: "logged-out",
			isDestroyingSession: !1
		},
		storageKey: studioStorageKey,
		storageArea,
		authMethod: void 0,
		dashboardContext: {}
	};
}
/**
* Initialize Studio auth subscriptions.
*
* When a `tokenSource` is available (reactive path), subscribes to it for
* ongoing token sync. The Studio is the token authority — no independent
* token refresh or cookie auth probing is needed.
*
* Fallback path (no tokenSource):
* - Subscribe to state changes and fetch current user
* - Subscribe to storage events for studio token key
* - Check for cookie auth asynchronously if no token was found
* - Start stamped token refresh
*
* @internal
*/
function initializeStudioAuth(context, tokenRefresherRunning) {
	let tokenSource = context.instance.config.studio?.auth?.token;
	return tokenSource ? initializeWithTokenSource(context, tokenSource) : initializeWithFallback(context, tokenRefresherRunning);
}
/**
* Subscribe to a reactive token source from the Studio workspace.
*
* When the token source emits a non-null token, the SDK uses it directly.
* When it emits `null`, the behavior depends on the `authenticated` flag
* from the Studio's workspace config:
*
* - `authenticated: true` — the Studio has already verified the user is
*   logged in (e.g. via cookie auth). The SDK treats the null token as
*   cookie-based auth and stays in the LOGGED_IN state.
*
* - `authenticated` absent/false — the user is genuinely not authenticated;
*   transition to LOGGED_OUT.
*
* No async cookie probing is needed here because this code path only runs
* when a Studio provides SDKStudioContext, and the Studio's Workspace type
* always includes `authenticated`. The async `checkForCookieAuth` fallback
* remains in `initializeWithFallback` for the non-Studio path.
*/
function initializeWithTokenSource(context, tokenSource) {
	let subscriptions = [], studioAuthenticated = context.instance.config.studio?.authenticated === !0;
	subscriptions.push(subscribeToStateAndFetchCurrentUser(context, { useProjectHostname: !0 }));
	let tokenSub = tokenSource.subscribe({ next: (token) => {
		let { state } = context;
		token ? state.set("studioTokenSource", (prev) => ({
			options: {
				...prev.options,
				authMethod: void 0
			},
			authState: createLoggedInAuthState(token, null)
		})) : studioAuthenticated ? state.set("studioTokenSourceCookieAuth", (prev) => ({
			options: {
				...prev.options,
				authMethod: "cookie"
			},
			authState: prev.authState.type === "logged-in" ? prev.authState : createLoggedInAuthState("", null)
		})) : state.set("studioTokenSourceLoggedOut", (prev) => ({
			options: {
				...prev.options,
				authMethod: void 0
			},
			authState: {
				type: "logged-out",
				isDestroyingSession: !1
			}
		}));
	} });
	return {
		dispose: () => {
			tokenSub.unsubscribe();
			for (let subscription of subscriptions) subscription.unsubscribe();
		},
		tokenRefresherStarted: !1
	};
}
/**
* Fallback initialization when no reactive token source is available.
* Uses localStorage/cookie discovery (existing behavior).
*/
function initializeWithFallback(context, tokenRefresherRunning) {
	let subscriptions = [], startedRefresher = !1;
	subscriptions.push(subscribeToStateAndFetchCurrentUser(context, { useProjectHostname: !0 })), context.state.get().options?.storageArea && subscriptions.push(subscribeToStorageEventsAndSetToken(context));
	try {
		let { instance, state } = context;
		if (!(state.get().authState?.type === "logged-in" && state.get().authState.token)) {
			let projectIdValue = instance.config.projectId, clientFactory = state.get().options.clientFactory;
			checkForCookieAuth(projectIdValue, clientFactory).then((isCookieAuthEnabled) => {
				isCookieAuthEnabled && state.set("enableCookieAuth", (prev) => ({
					options: {
						...prev.options,
						authMethod: "cookie"
					},
					authState: prev.authState.type === "logged-in" ? prev.authState : createLoggedInAuthState("", null)
				}));
			});
		}
	} catch {}
	return tokenRefresherRunning || (startedRefresher = !0, subscriptions.push(refreshStampedToken(context))), {
		dispose: () => {
			for (let subscription of subscriptions) subscription.unsubscribe();
		},
		tokenRefresherStarted: startedRefresher
	};
}
var authStore_exports = /* @__PURE__ */ __exportAll({
	authStore: () => authStore,
	getAuthMethodState: () => getAuthMethodState,
	getAuthState: () => getAuthState,
	getCurrentUserState: () => getCurrentUserState,
	getIsInDashboardState: () => getIsInDashboardState,
	getLoginUrlState: () => getLoginUrlState,
	getTokenState: () => getTokenState,
	setAuthToken: () => setAuthToken
});
var tokenRefresherRunning = !1;
var authStore = defineStore({
	name: "Auth",
	getInitialState(instance) {
		let logger = getAuthLogger(instance);
		logger.debug("Initializing auth store", {
			hasProvidedToken: !!instance.config.auth?.token,
			hasCustomProviders: !!(instance.config.auth?.providers && instance.config.auth.providers.length > 0)
		});
		let { apiHost: configApiHost, callbackUrl, providers: customProviders, token: providedToken, clientFactory = createClient, initialLocationHref = getDefaultLocation() } = instance.config.auth ?? {}, apiHost = configApiHost ?? getStagingApiHost(), authConfig = instance.config.auth ?? {}, loginDomain = "https://www.sanity.io";
		try {
			apiHost && new URL(apiHost).hostname.endsWith(".sanity.work") && (loginDomain = "https://www.sanity.work");
		} catch {}
		let loginUrl = new URL("/login", loginDomain);
		loginUrl.searchParams.set("origin", getCleanedUrl(initialLocationHref)), loginUrl.searchParams.set("type", "stampedToken"), loginUrl.searchParams.set("withSid", "true");
		let mode = resolveAuthMode(instance.config, initialLocationHref), strategyOptions = {
			authConfig,
			projectId: instance.config.projectId,
			initialLocationHref,
			clientFactory,
			tokenSource: instance.config.studio?.auth?.token
		}, result;
		switch (mode) {
			case "studio":
				result = getStudioInitialState(strategyOptions);
				break;
			case "oauth":
				result = getOauthInitialState(strategyOptions);
				break;
			case "dashboard":
				result = getDashboardInitialState(strategyOptions);
				break;
			case "standalone": result = getStandaloneInitialState(strategyOptions);
		}
		return logger.debug("Auth state initialized", {
			authStateType: result.authState.type,
			mode,
			authMethod: result.authMethod
		}), {
			authState: result.authState,
			dashboardContext: result.dashboardContext,
			oauthTokens: result.oauthTokens,
			options: {
				apiHost,
				loginUrl: loginUrl.toString(),
				callbackUrl,
				customProviders,
				providedToken,
				clientFactory,
				initialLocationHref,
				storageKey: result.storageKey,
				storageArea: result.storageArea,
				authMethod: result.authMethod,
				oauth: mode === "oauth" ? authConfig.oauth : void 0
			}
		};
	},
	initialize(context) {
		let logger = getAuthLogger(context.instance), initialLocationHref = context.state.get().options?.initialLocationHref ?? getDefaultLocation(), mode = resolveAuthMode(context.instance.config, initialLocationHref);
		logger.debug("Setting up auth subscriptions", { mode });
		let initResult;
		switch (mode) {
			case "studio":
				initResult = initializeStudioAuth(context, tokenRefresherRunning);
				break;
			case "oauth":
				initResult = initializeOauthAuth(context);
				break;
			case "dashboard":
				initResult = initializeDashboardAuth(context, tokenRefresherRunning);
				break;
			case "standalone": initResult = initializeStandaloneAuth(context, tokenRefresherRunning);
		}
		return initResult.tokenRefresherStarted && (tokenRefresherRunning = !0), () => {
			logger.debug("Cleaning up auth subscriptions"), initResult.dispose();
		};
	}
});
var getCurrentUserState = bindActionGlobally(authStore, createStateSourceAction(({ state: { authState } }) => authState.type === "logged-in" ? authState.currentUser : null));
var getTokenState = bindActionGlobally(authStore, createStateSourceAction(({ state: { authState } }) => authState.type === "logged-in" ? authState.token : null));
var getAuthMethodState = bindActionGlobally(authStore, createStateSourceAction(({ state: { options } }) => options.authMethod));
var getLoginUrlState = bindActionGlobally(authStore, createStateSourceAction(({ state: { options } }) => options.loginUrl));
var getAuthState = bindActionGlobally(authStore, createStateSourceAction(({ state: { authState } }) => authState));
var getIsInDashboardState = bindActionGlobally(authStore, createStateSourceAction(({ state: { dashboardContext } }) => !!dashboardContext && Object.keys(dashboardContext).length > 0));
var setAuthToken = bindActionGlobally(authStore, ({ state, instance }, token) => {
	let logger = getAuthLogger(instance), currentAuthState = state.get().authState;
	if (token) {
		if (currentAuthState.type !== "logged-in" || currentAuthState.token !== token) {
			logger.info("Setting auth token");
			let currentUser = currentAuthState.type === "logged-in" ? currentAuthState.currentUser : null, preservedLastTokenRefresh = currentAuthState.type === "logged-in" ? currentAuthState.lastTokenRefresh : void 0;
			state.set("setToken", { authState: createLoggedInAuthState(token, currentUser, preservedLastTokenRefresh) });
		}
	} else currentAuthState.type !== "logged-out" && (logger.info("Clearing auth token"), state.set("setToken", { authState: {
		type: "logged-out",
		isDestroyingSession: !1
	} }));
});
//#endregion
//#region node_modules/@sanity/sdk/dist/clientStore-mFP_nOqf.js
var clientStore_mFP_nOqf_exports = /* @__PURE__ */ __exportAll$1({
	n: () => getClient,
	r: () => getClientState,
	t: () => clientStore_exports
});
var clientStore_exports = /* @__PURE__ */ __exportAll({
	getClient: () => getClient,
	getClientState: () => getClientState
});
var allowedKeys = Object.keys({
	apiHost: null,
	useCdn: null,
	token: null,
	perspective: null,
	proxy: null,
	withCredentials: null,
	timeout: null,
	maxRetries: null,
	dataset: null,
	projectId: null,
	scope: null,
	apiVersion: null,
	requestTagPrefix: null,
	useProjectHostname: null,
	resource: null
});
var DEFAULT_CLIENT_CONFIG = {
	apiVersion: "2024-11-12",
	useCdn: !1,
	ignoreBrowserTokenWarning: !0,
	allowReconfigure: !1,
	requestTagPrefix: "sanity.sdk"
};
var clientStore = defineStore({
	name: "clientStore",
	getInitialState: (instance) => ({
		clients: {},
		token: getTokenState(instance).getCurrent()
	}),
	initialize(context) {
		let subscription = listenToToken(context), authMethodSubscription = listenToAuthMethod(context);
		return () => {
			subscription.unsubscribe(), authMethodSubscription.unsubscribe();
		};
	}
});
var listenToToken = ({ instance, state }) => getTokenState(instance).observable.subscribe((token) => {
	state.set("setTokenAndResetClients", {
		token,
		clients: {}
	});
});
var listenToAuthMethod = ({ instance, state }) => getAuthMethodState(instance).observable.subscribe((authMethod) => {
	state.set("setAuthMethod", { authMethod });
});
var getClientConfigKey = (options) => JSON.stringify(pickProperties(options, allowedKeys));
var getClient = bindActionGlobally(clientStore, ({ state, instance }, options) => {
	if (!options || typeof options != "object") throw Error("getClient() requires a configuration object with at least an \"apiVersion\" property. Example: getClient(instance, { apiVersion: \"2024-11-12\" })");
	let disallowedKeys = Object.keys(options).filter((key) => !allowedKeys.includes(key));
	if (disallowedKeys.length > 0) {
		let listFormatter = new Intl.ListFormat("en", {
			style: "long",
			type: "conjunction"
		});
		throw Error(`The client options provided contains unsupported properties: ${listFormatter.format(disallowedKeys)}. Allowed keys are: ${listFormatter.format(allowedKeys)}.`);
	}
	let tokenFromState = state.get().token, { clients, authMethod } = state.get(), projectId = options.projectId ?? instance.config.projectId, dataset = options.dataset ?? instance.config.dataset, resource;
	options.resource && (isMediaLibraryResource(options.resource) ? resource = {
		type: "media-library",
		id: options.resource.mediaLibraryId
	} : isCanvasResource(options.resource) ? resource = {
		type: "canvas",
		id: options.resource.canvasId
	} : isDatasetResource(options.resource) && (projectId = options.resource.projectId, dataset = options.resource.dataset));
	let apiHost = options.apiHost ?? instance.config.auth?.apiHost ?? getStagingApiHost(), effectiveOptions = {
		...DEFAULT_CLIENT_CONFIG,
		...(options.scope === "global" || !projectId || resource) && { useProjectHostname: !1 },
		token: authMethod === "cookie" ? void 0 : tokenFromState ?? void 0,
		...options,
		...projectId && { projectId },
		...dataset && { dataset },
		...resource ? { resource } : { resource: void 0 },
		...apiHost && { apiHost }
	};
	resource && (delete effectiveOptions.projectId, delete effectiveOptions.dataset), effectiveOptions.token === null || effectiveOptions.token === void 0 ? (delete effectiveOptions.token, authMethod === "cookie" && (effectiveOptions.withCredentials = !0)) : delete effectiveOptions.withCredentials;
	let key = getClientConfigKey(effectiveOptions);
	if (clients[key]) return clients[key];
	let client = createClient(effectiveOptions);
	return state.set("addClient", (prev) => ({ clients: {
		...prev.clients,
		[key]: client
	} })), client;
});
var getClientState = bindActionGlobally(clientStore, createStateSourceAction(({ instance }, options) => getClient(instance, options)));
//#endregion
//#region node_modules/reselect/dist/reselect.mjs
var StrongRef = class {
	constructor(value) {
		this.value = value;
	}
	deref() {
		return this.value;
	}
};
var getWeakRef = () => typeof WeakRef === "undefined" ? StrongRef : WeakRef;
var Ref = /* @__PURE__ */ getWeakRef();
var UNTERMINATED = 0;
var TERMINATED = 1;
function createCacheNode() {
	return {
		s: UNTERMINATED,
		v: void 0,
		o: null,
		p: null
	};
}
function maybeDeref(r) {
	if (r instanceof Ref) return r.deref();
	return r;
}
function weakMapMemoize(func, options = {}) {
	let fnNode = createCacheNode();
	const { resultEqualityCheck, maxSize } = options;
	const useGenerations = maxSize !== void 0;
	if (useGenerations && (!Number.isInteger(maxSize) || maxSize < 1)) throw new TypeError(`maxSize must be a positive integer, received: ${maxSize}`);
	let prevNode = null;
	let insertionCount = 0;
	let lastResult;
	let resultsCount = 0;
	function maybeFlipGenerations() {
		if (insertionCount >= maxSize) {
			prevNode = fnNode;
			fnNode = createCacheNode();
			insertionCount = 0;
		}
	}
	function memoized() {
		let cacheNode = fnNode;
		const { length } = arguments;
		for (let i = 0, l = length; i < l; i++) {
			const arg = arguments[i];
			if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
				let objectCache = cacheNode.o;
				if (objectCache === null) cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
				const objectNode = objectCache.get(arg);
				if (objectNode === void 0) {
					cacheNode = createCacheNode();
					objectCache.set(arg, cacheNode);
				} else cacheNode = objectNode;
			} else {
				let primitiveCache = cacheNode.p;
				if (primitiveCache === null) cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
				const primitiveNode = primitiveCache.get(arg);
				if (primitiveNode === void 0) {
					cacheNode = createCacheNode();
					primitiveCache.set(arg, cacheNode);
					insertionCount++;
				} else cacheNode = primitiveNode;
			}
		}
		if (cacheNode.s === TERMINATED) return cacheNode.v;
		if (prevNode !== null) {
			let prevCacheNode = prevNode;
			for (let i = 0, l = length; i < l; i++) {
				const arg = arguments[i];
				let next;
				if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
					const prevObjectCache = prevCacheNode.o;
					next = prevObjectCache !== null ? prevObjectCache.get(arg) : void 0;
				} else {
					const prevPrimitiveCache = prevCacheNode.p;
					next = prevPrimitiveCache !== null ? prevPrimitiveCache.get(arg) : void 0;
				}
				if (next === void 0) {
					prevCacheNode = null;
					break;
				}
				prevCacheNode = next;
			}
			if (prevCacheNode !== null && prevCacheNode.s === TERMINATED) {
				const promotedNode = cacheNode;
				promotedNode.s = TERMINATED;
				promotedNode.v = prevCacheNode.v;
				maybeFlipGenerations();
				return prevCacheNode.v;
			}
		}
		const terminatedNode = cacheNode;
		let result = func.apply(null, arguments);
		resultsCount++;
		if (resultEqualityCheck) {
			const lastResultValue = maybeDeref(lastResult);
			if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
				result = lastResultValue;
				resultsCount !== 0 && resultsCount--;
			}
			lastResult = typeof result === "object" && result !== null || typeof result === "function" ? /* @__PURE__ */ new Ref(result) : result;
		}
		terminatedNode.s = TERMINATED;
		terminatedNode.v = result;
		if (useGenerations) maybeFlipGenerations();
		return result;
	}
	memoized.clearCache = () => {
		fnNode = createCacheNode();
		prevNode = null;
		insertionCount = 0;
		memoized.resetResultsCount();
	};
	memoized.resultsCount = () => resultsCount;
	memoized.resetResultsCount = () => {
		resultsCount = 0;
	};
	return memoized;
}
function assertIsFunction(func, errorMessage = `expected a function, instead received ${typeof func}`) {
	if (typeof func !== "function") throw new TypeError(errorMessage);
}
function assertIsArrayOfFunctions(array, errorMessage = `expected all items to be functions, instead received the following types: `) {
	if (!array.every((item) => typeof item === "function")) {
		const itemTypes = array.map((item) => typeof item === "function" ? `function ${item.name || "unnamed"}()` : typeof item).join(", ");
		throw new TypeError(`${errorMessage}[${itemTypes}]`);
	}
}
var ensureIsArray = (item) => {
	return Array.isArray(item) ? item : [item];
};
function getDependencies(createSelectorArgs) {
	const dependencies = Array.isArray(createSelectorArgs[0]) ? createSelectorArgs[0] : createSelectorArgs;
	assertIsArrayOfFunctions(dependencies, `createSelector expects all input-selectors to be functions, but received the following types: `);
	return dependencies;
}
function createSelectorCreator(memoizeOrOptions, ...memoizeOptionsFromArgs) {
	const createSelectorCreatorOptions = typeof memoizeOrOptions === "function" ? {
		memoize: memoizeOrOptions,
		memoizeOptions: memoizeOptionsFromArgs
	} : memoizeOrOptions;
	const createSelector2 = (...createSelectorArgs) => {
		let recomputations = 0;
		let dependencyRecomputations = 0;
		let lastResult;
		let directlyPassedOptions = {};
		let resultFunc = createSelectorArgs.pop();
		if (typeof resultFunc === "object") {
			directlyPassedOptions = resultFunc;
			resultFunc = createSelectorArgs.pop();
		}
		assertIsFunction(resultFunc, `createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`);
		const { memoize, memoizeOptions = [], argsMemoize = weakMapMemoize, argsMemoizeOptions = [] } = {
			...createSelectorCreatorOptions,
			...directlyPassedOptions
		};
		const finalMemoizeOptions = ensureIsArray(memoizeOptions);
		const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
		const dependencies = getDependencies(createSelectorArgs);
		const memoizedResultFunc = memoize(function recomputationWrapper() {
			recomputations++;
			return resultFunc.apply(null, arguments);
		}, ...finalMemoizeOptions);
		const selector = argsMemoize(function dependenciesChecker() {
			dependencyRecomputations++;
			const { length } = dependencies;
			const inputSelectorResults = new Array(length);
			for (let i = 0; i < length; i++) inputSelectorResults[i] = dependencies[i].apply(null, arguments);
			lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
			return lastResult;
		}, ...finalArgsMemoizeOptions);
		return Object.assign(selector, {
			resultFunc,
			memoizedResultFunc,
			dependencies,
			dependencyRecomputations: () => dependencyRecomputations,
			resetDependencyRecomputations: () => {
				dependencyRecomputations = 0;
			},
			lastResult: () => lastResult,
			recomputations: () => recomputations,
			resetRecomputations: () => {
				recomputations = 0;
			},
			memoize,
			argsMemoize
		});
	};
	Object.assign(createSelector2, { withTypes: () => createSelector2 });
	return createSelector2;
}
var createSelector = /* @__PURE__ */ createSelectorCreator(weakMapMemoize);
//#endregion
//#region node_modules/@sanity/sdk/dist/getNodeState-CkxvEZD5.js
var getOrCreateNode$1 = ({ state }, options) => {
	let nodes = state.get().nodes, existing = nodes.get(options.name);
	if (existing) {
		if (!isDeepEqual(existing.options, options)) throw Error(`Node "${options.name}" already exists with different options`);
		return existing.node.start(), existing.node;
	}
	let node = createNode(options);
	node.start();
	let entry = {
		node,
		options,
		status: "idle",
		statusUnsub: node.onStatus((status) => {
			let currentNodes = state.get().nodes, currentEntry = currentNodes.get(options.name);
			if (!currentEntry) return;
			let updatedEntry = {
				...currentEntry,
				status
			};
			state.set("updateNodeStatus", { nodes: new Map(currentNodes).set(options.name, updatedEntry) });
		})
	};
	return nodes.set(options.name, entry), state.set("createNode", { nodes }), node;
};
var releaseNode$1 = ({ state }, name) => {
	let nodes = state.get().nodes, existing = nodes.get(name);
	if (existing) {
		existing.statusUnsub && existing.statusUnsub(), existing.node.stop(), nodes.delete(name), state.set("removeNode", { nodes });
		return;
	}
};
var comlinkNodeStore = defineStore({
	name: "nodeStore",
	getInitialState: () => ({
		nodes: /* @__PURE__ */ new Map(),
		subscriptions: /* @__PURE__ */ new Map()
	}),
	initialize({ state }) {
		return () => {
			state.get().nodes.forEach(({ node }) => {
				node.stop();
			});
		};
	}
});
var releaseNode = bindActionGlobally(comlinkNodeStore, releaseNode$1);
var _getOrCreateNode = bindActionGlobally(comlinkNodeStore, getOrCreateNode$1);
/**
* Retrieve or create a node to be used for communication between
* an application and the controller -- specifically, a node should
* be created within a frame / window to communicate with the controller.
*
* Nodes are shared by name, so the message types must match the protocol spoken on that name.
* @public
*/
function getOrCreateNode(instance, options) {
	return _getOrCreateNode(instance, options);
}
var selectNode = (context, nodeInput) => context.state.nodes.get(nodeInput.name);
/**
* Provides a subscribable state source for a node by name
* @param instance - The Sanity instance to get the node state for
* @param nodeInput - The configuration for the node to get the state for

* @returns A subscribable state source for the node
* @public
*/
function getNodeState(instance, nodeInput) {
	return _getNodeState(instance, nodeInput);
}
var _getNodeState = bindActionGlobally(comlinkNodeStore, createStateSourceAction({
	selector: createSelector([selectNode], (nodeEntry) => nodeEntry?.status === "connected" ? {
		node: nodeEntry.node,
		status: nodeEntry.status
	} : void 0),
	onSubscribe: ({ state, instance }, nodeInput) => {
		let nodeName = nodeInput.name, subscriberId = Symbol("comlink-node-subscriber");
		getOrCreateNode(instance, nodeInput);
		let subs = state.get().subscriptions.get(nodeName);
		return subs || (subs = /* @__PURE__ */ new Set(), state.get().subscriptions.set(nodeName, subs)), subs.add(subscriberId), () => {
			setCleanupTimeout(() => {
				let activeSubs = state.get().subscriptions.get(nodeName);
				activeSubs && (activeSubs.delete(subscriberId), activeSubs.size === 0 && (state.get().subscriptions.delete(nodeName), releaseNode(instance, nodeName)));
			}, 5e3);
		};
	}
}));
//#endregion
//#region node_modules/@sanity/sdk/dist/version-asrkIujR.js
/**
* Generates a random ID of the given length from the alphabet `[a-zA-Z0-9]`, the same shape
* `@sanity/client` and Sanity Studio use for short IDs such as release IDs.
*
* Ported from `@sanity/client`'s `generateReleaseId`, which uses rejection sampling to keep
* the output unbiased. Uses `crypto.getRandomValues`, which unlike `crypto.randomUUID` is
* also available on insecure origins (plain http).
*
* @internal
*/
function randomId(length = 8) {
	let id = "";
	for (; id.length < length;) {
		let bytes = crypto.getRandomValues(new Uint8Array(length - id.length));
		for (let byte of bytes) {
			let index = byte & 63;
			index < 62 && (id += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".charAt(index));
		}
	}
	return id;
}
/**
* Generates a random v4 UUID.
*
* Prefers the native `crypto.randomUUID`, which is only available in secure contexts
* (https, localhost). Falls back to deriving the UUID from `crypto.getRandomValues`,
* which has no such restriction, so ID generation also works when an app is served over
* plain http, e.g. when testing from a phone on a local network.
*
* @internal
*/
function randomUuid() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let bytes = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), hex = Array.from(bytes, (byte, index) => (index === 6 && (byte = byte & 15 | 64), index === 8 && (byte = byte & 63 | 128), byte.toString(16).padStart(2, "0"))).join("");
	return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
var definitions = /* @__PURE__ */ new Map();
var inflight = /* @__PURE__ */ new Map();
var gcTimers = /* @__PURE__ */ new Map();
var intervalTimers = /* @__PURE__ */ new Map();
var snapshotCache = /* @__PURE__ */ new WeakMap();
var PENDING_SNAPSHOT = {
	status: "pending",
	data: void 0,
	error: void 0,
	isFetching: !1,
	dataUpdatedAt: void 0
};
var entryKey = (fetcherName, rawKey) => `${fetcherName}:${rawKey}`;
var computeTags = (def, data, params) => typeof def.tags == "function" ? def.tags(data, ...params) : def.tags ?? [];
var isUpdaterFn = (updater) => typeof updater == "function";
var applyUpdater = (updater, current) => isUpdaterFn(updater) ? updater(current) : updater;
var needsFetch = (entry, def) => entry.isFetching ? !1 : entry.status !== "success" || entry.forcedStale || Date.now() - (entry.dataUpdatedAt ?? 0) >= (def.staleTime ?? 3e4);
var asTyped = (entry) => entry;
var toSnapshot = (entry) => {
	if (!entry) return PENDING_SNAPSHOT;
	let cached = snapshotCache.get(entry);
	if (cached) return cached;
	let snapshot;
	return snapshot = entry.status === "success" ? {
		status: "success",
		data: entry.data,
		error: entry.error,
		isFetching: entry.isFetching,
		dataUpdatedAt: entry.dataUpdatedAt
	} : entry.status === "error" ? {
		status: "error",
		data: void 0,
		error: entry.error,
		isFetching: entry.isFetching,
		dataUpdatedAt: void 0
	} : {
		status: "pending",
		data: void 0,
		error: void 0,
		isFetching: entry.isFetching,
		dataUpdatedAt: void 0
	}, snapshotCache.set(entry, snapshot), snapshot;
};
var cacheStore = defineStore({
	name: "FetcherCache",
	getInitialState: () => ({ entries: {} }),
	initialize: () => () => {
		for (let timer of gcTimers.values()) clearTimeout(timer);
		for (let timer of intervalTimers.values()) clearInterval(timer);
		for (let fetch of inflight.values()) fetch.sub.unsubscribe();
		gcTimers.clear(), intervalTimers.clear(), inflight.clear();
	}
});
var updateEntry$1 = (state, key, actionName, updater) => {
	state.set(actionName, (prev) => {
		let next = updater(prev.entries[key]);
		if (next === prev.entries[key]) return prev;
		let entries = { ...prev.entries };
		return next === void 0 ? delete entries[key] : entries[key] = next, { entries };
	});
};
var baseEntry = (def, key, instance, params) => {
	let seeded = def.initialData?.(instance, ...params);
	return seeded ? {
		fetcherName: def.name,
		key,
		params,
		instance,
		status: "success",
		data: seeded.data,
		error: void 0,
		dataUpdatedAt: seeded.dataUpdatedAt,
		isFetching: !1,
		version: 0,
		forcedStale: !1,
		tags: computeTags(def, seeded.data, params),
		subscriptions: 0
	} : {
		fetcherName: def.name,
		key,
		params,
		instance,
		status: "pending",
		data: void 0,
		error: void 0,
		dataUpdatedAt: void 0,
		isFetching: !1,
		version: 0,
		forcedStale: !1,
		tags: [],
		subscriptions: 0
	};
};
var startFetch = (state, def, instance, params, force) => {
	let key = entryKey(def.name, def.getKey(instance, ...params)), existing = inflight.get(key);
	if (existing && !force) return existing.promise;
	existing && (existing.sub.unsubscribe(), inflight.delete(key)), updateEntry$1(state, key, "fetchStart", (prev) => ({
		...prev ?? baseEntry(def, key, instance, params),
		isFetching: !0
	}));
	let startVersion = state.get().entries[key]?.version ?? 0, resolve, reject, promise = new Promise((res, rej) => {
		resolve = res, reject = rej;
	});
	existing && promise.then(existing.resolve, existing.reject);
	let sub = new import_cjs.Subscription();
	return inflight.set(key, {
		sub,
		promise,
		resolve,
		reject,
		startVersion
	}), sub.add(def.fetch(instance)(...params).pipe((0, import_cjs.take)(1)).subscribe({
		next: (data) => {
			let current = state.get().entries[key];
			if (current && current.version !== startVersion) {
				inflight.delete(key), current.isFetching && updateEntry$1(state, key, "fetchDiscard", (prev) => prev && {
					...prev,
					isFetching: !1
				}), resolve(current.data), sub.unsubscribe();
				return;
			}
			updateEntry$1(state, key, "fetchSuccess", (prev) => ({
				...prev ?? baseEntry(def, key, instance, params),
				status: "success",
				data,
				error: void 0,
				dataUpdatedAt: Date.now(),
				isFetching: !1,
				forcedStale: !1,
				tags: computeTags(def, data, params)
			})), resolve(data);
		},
		error: (error) => {
			updateEntry$1(state, key, "fetchError", (prev) => prev && (prev.status === "success" ? {
				...prev,
				error,
				isFetching: !1
			} : {
				...prev,
				status: "error",
				error,
				isFetching: !1
			})), inflight.delete(key), reject(error);
		},
		complete: () => {
			inflight.delete(key), state.get().entries[key]?.isFetching && updateEntry$1(state, key, "fetchSettle", (prev) => prev && {
				...prev,
				isFetching: !1
			});
		}
	})), promise;
};
var detach = (promise) => {
	promise.catch(() => {});
};
var markStale = (state, key) => updateEntry$1(state, key, "markStale", (prev) => prev && {
	...prev,
	forcedStale: !0
});
var startInterval = (state, def, instance, params, key) => {
	if (!def.refetchInterval || intervalTimers.has(key)) return;
	let timer = setCleanupInterval(() => {
		if (typeof document < "u" && document.hidden) return;
		let entry = state.get().entries[key];
		entry && entry.subscriptions > 0 && detach(startFetch(state, def, instance, params, !0));
	}, def.refetchInterval);
	intervalTimers.set(key, timer);
};
var scheduleGc = (state, def, key) => {
	if (gcTimers.has(key)) return;
	let entry = state.get().entries[key];
	if (!entry || entry.subscriptions > 0) return;
	let timer = setCleanupTimeout(() => {
		gcTimers.delete(key);
		let fetch = inflight.get(key);
		fetch && (fetch.sub.unsubscribe(), inflight.delete(key)), updateEntry$1(state, key, "gc", () => void 0);
	}, def.gcTime ?? 3e5);
	gcTimers.set(key, timer);
};
var invalidateByTags = bindActionGlobally(cacheStore, ({ state }, targets) => {
	let refetches = [];
	for (let [key, entry] of Object.entries(state.get().entries)) {
		if (!entry.tags.some((tag) => targets.some((target) => tag.type === target.type && (target.id === void 0 || tag.id === target.id))) || (markStale(state, key), entry.subscriptions <= 0)) continue;
		let def = definitions.get(entry.fetcherName);
		def && refetches.push(startFetch(state, def, entry.instance, entry.params, !0).catch(() => void 0));
	}
	return Promise.all(refetches).then(() => void 0);
});
/**
* Registers a fetcher definition against the shared cache and returns its typed
* handle.
*
* @internal
*/
function defineFetcher(definition) {
	let def = definition;
	definitions.set(definition.name, def);
	let getState = bindActionGlobally(cacheStore, createStateSourceAction({
		selector: ({ state, instance }, ...params) => {
			let key = entryKey(def.name, def.getKey(instance, ...params)), entry = state.entries[key];
			return toSnapshot(entry && asTyped(entry));
		},
		onSubscribe: ({ state, instance }, ...params) => {
			let key = entryKey(def.name, def.getKey(instance, ...params)), pendingGc = gcTimers.get(key);
			return pendingGc && (clearTimeout(pendingGc), gcTimers.delete(key)), updateEntry$1(state, key, "subscribe", (prev) => ({
				...prev ?? baseEntry(def, key, instance, params),
				instance,
				subscriptions: (prev?.subscriptions ?? 0) + 1
			})), startInterval(state, def, instance, params, key), queueMicrotask(() => {
				let entry = state.get().entries[key];
				entry && entry.subscriptions > 0 && needsFetch(entry, def) && detach(startFetch(state, def, instance, params, !1));
			}), () => {
				updateEntry$1(state, key, "unsubscribe", (prev) => prev && {
					...prev,
					subscriptions: Math.max(0, prev.subscriptions - 1)
				});
				let entry = state.get().entries[key];
				if (!entry || entry.subscriptions > 0) return;
				let interval = intervalTimers.get(key);
				interval && (clearInterval(interval), intervalTimers.delete(key)), scheduleGc(state, def, key);
			};
		}
	})), resolveState = (instance, ...params) => (0, import_cjs.firstValueFrom)(getState(instance, ...params).observable.pipe((0, import_cjs.filter)((snapshot) => snapshot.status !== "pending"), (0, import_cjs.map)((snapshot) => {
		if (snapshot.status === "error") throw snapshot.error;
		return snapshot.data;
	})));
	return {
		getState,
		resolveState,
		invalidate: bindActionGlobally(cacheStore, ({ state, instance }, ...params) => {
			let key = entryKey(def.name, def.getKey(instance, ...params));
			markStale(state, key);
			let entry = state.get().entries[key];
			entry && entry.subscriptions > 0 && detach(startFetch(state, def, instance, params, !0));
		}),
		invalidateAll: bindActionGlobally(cacheStore, ({ state }) => {
			let prefix = `${def.name}:`;
			for (let [key, entry] of Object.entries(state.get().entries)) key.startsWith(prefix) && (markStale(state, key), entry.subscriptions > 0 && detach(startFetch(state, def, entry.instance, entry.params, !0)));
		}),
		refetch: bindActionGlobally(cacheStore, ({ state, instance }, ...params) => {
			let key = entryKey(def.name, def.getKey(instance, ...params)), promise = startFetch(state, def, instance, params, !0);
			return scheduleGc(state, def, key), promise;
		}),
		setData: bindActionGlobally(cacheStore, ({ state, instance }, params, updater) => {
			let key = entryKey(def.name, def.getKey(instance, ...params)), previous;
			return updateEntry$1(state, key, "setData", (prev) => {
				previous = prev;
				let from = asTyped(prev ?? baseEntry(def, key, instance, params)), nextData = applyUpdater(updater, from.data);
				return {
					...from,
					status: "success",
					data: nextData,
					dataUpdatedAt: from.dataUpdatedAt ?? Date.now(),
					version: from.version + 1,
					tags: computeTags(def, nextData, params)
				};
			}), scheduleGc(state, def, key), { undo: () => updateEntry$1(state, key, "undoSetData", () => previous) };
		})
	};
}
/**
* Creates a bound mutation from its definition. The returned action resolves at
* server settlement — not after invalidation refetches, which run as background
* reconciliation (see {@link MutationResult.invalidated}).
*
* @internal
*/
function defineMutation(definition) {
	return (instance, input) => {
		let undos = [], write = (fetcher, params, updater) => {
			undos.push(fetcher.setData(instance, params, updater).undo);
		};
		return definition.onMutate?.(write, input), (0, import_cjs.firstValueFrom)(definition.mutationFn(instance)(input)).then((result) => {
			definition.onSuccess?.(write, result, input);
			let targets = typeof definition.invalidates == "function" ? definition.invalidates(result, input) : definition.invalidates ?? [];
			return {
				data: result,
				invalidated: targets.length ? invalidateByTags(instance, targets) : Promise.resolve()
			};
		}, (error) => {
			for (let i = undos.length - 1; i >= 0; i--) undos[i]();
			throw error;
		});
	};
}
/** Data API version used for reading and writing comments in the addon dataset. */
var COMMENTS_API_VERSION = "v2025-05-06";
var ADDON_DATASET_API_VERSION = "v2025-02-19";
var COMMENTS_STATE_CLEAR_DELAY = 5e3;
var LISTEN_OPTIONS = {
	events: [
		"welcome",
		"mutation",
		"reconnect"
	],
	includeResult: !0,
	includeAllVersions: !0,
	visibility: "query",
	tag: "comments.listen"
};
var BASE_FILTERS = ["_type == \"comment\"", "target.document._ref == $documentId"];
/**
* Which comments belong to a document, matching the Studio's filter.
*
* A release's comments are kept apart from the default ones: asking for a
* release returns only that release's comments, and asking without one returns
* only comments with no version at all.
*/
function buildCommentsFilter(documentVersionId) {
	return [...BASE_FILTERS, documentVersionId ? "target.documentVersionId == $documentVersionId" : "!defined(target.documentVersionId)"].join(" && ");
}
/** The snapshot query. Newest comment first, as the Studio orders it. */
function buildCommentsQuery(documentVersionId) {
	return `*[${buildCommentsFilter(documentVersionId)}] {
  _createdAt,
  _id,
  _rev,
  authorId,
  contentSnapshot,
  context,
  lastEditedAt,
  message,
  parentCommentId,
  reactions,
  status,
  target,
  threadId
} | order(_createdAt desc)`;
}
/**
* The listener query. Unprojected on purpose: mutation events carry the whole
* comment, so there is nothing to trim.
*/
function buildCommentsListenQuery(documentVersionId) {
	return `*[${buildCommentsFilter(documentVersionId)}]`;
}
/**
* Comments need a project and a dataset. There is nowhere to put them for a
* media library or a canvas, and no Studio to interoperate with either.
*
* @internal
*/
function assertDatasetResource(resource) {
	if (!isDatasetResource(resource)) throw Error(`Comments are only supported for dataset resources, received: ${JSON.stringify(resource)}`);
	return resource;
}
function isMissingOrForbidden(error) {
	if (typeof error != "object" || !error || !("statusCode" in error)) return !1;
	let { statusCode } = error;
	return statusCode === 403 || statusCode === 404;
}
function requestAddonDataset(client, { projectId, dataset }) {
	return client.observable.request({
		url: `/projects/${projectId}/datasets?datasetProfile=comments&addonFor=${dataset}`,
		tag: "comments.addon-dataset.list"
	}).pipe((0, import_cjs.map)((datasets) => datasets?.[0]?.name));
}
function discover(instance, resource) {
	return getClientState(instance, {
		apiVersion: ADDON_DATASET_API_VERSION,
		projectId: resource.projectId,
		useProjectHostname: !0
	}).observable.pipe((0, import_cjs.switchMap)((client) => requestAddonDataset(client, resource).pipe((0, import_cjs.catchError)((error) => isMissingOrForbidden(error) ? (0, import_cjs.of)(void 0) : import_cjs.EMPTY))));
}
async function discoverOnce(instance, resource) {
	let client = await (0, import_cjs.firstValueFrom)(getClientState(instance, {
		apiVersion: ADDON_DATASET_API_VERSION,
		projectId: resource.projectId,
		useProjectHostname: !0
	}).observable.pipe((0, import_cjs.take)(1)));
	try {
		return await (0, import_cjs.firstValueFrom)(requestAddonDataset(client, resource));
	} catch (error) {
		if (isMissingOrForbidden(error)) return;
		throw error;
	}
}
var addonDatasetStore = defineStore({
	name: "CommentsAddonDataset",
	getInitialState: () => ({ status: "unknown" }),
	initialize: ({ instance, state, key }) => {
		let subscription = discover(instance, assertDatasetResource(key.resource)).subscribe((datasetName) => state.set("setAddonDataset", datasetName ? {
			status: "resolved",
			datasetName
		} : { status: "missing" }));
		return () => subscription.unsubscribe();
	}
});
var getAddonDatasetState = bindActionByResource(addonDatasetStore, createStateSourceAction(({ state }) => {
	if (state.status !== "unknown") return state.datasetName ?? null;
}));
var provisionAddonDataset = bindActionByResource(addonDatasetStore, ({ instance, state, key }) => {
	let current = state.get();
	if (current.datasetName) return Promise.resolve(current.datasetName);
	if (current.provisioning) return current.provisioning;
	let resource = assertDatasetResource(key.resource), provisioning = (async () => {
		let existing = await discoverOnce(instance, resource);
		if (existing) return existing;
		let response = await getClient(instance, {
			apiVersion: ADDON_DATASET_API_VERSION,
			projectId: resource.projectId,
			useProjectHostname: !0
		}).request({
			url: `/comments/${resource.dataset}/setup`,
			method: "POST",
			tag: "comments.addon-dataset.setup"
		});
		if (!response?.datasetName) throw Error("Creating the comments addon dataset returned no dataset name.");
		return response.datasetName;
	})().then((datasetName) => (state.set("setAddonDataset", {
		status: "resolved",
		datasetName,
		provisioning: void 0
	}), datasetName)).catch((error) => {
		throw state.set("clearProvisioning", { provisioning: void 0 }), error;
	});
	return state.set("startProvisioning", { provisioning }), provisioning;
});
var observeAddonDatasetClient = bindActionByResource(addonDatasetStore, ({ instance, key }) => {
	let { projectId } = assertDatasetResource(key.resource);
	return getAddonDatasetState(instance, { resource: key.resource }).observable.pipe((0, import_cjs.distinctUntilChanged)(), (0, import_cjs.filter)((datasetName) => datasetName !== void 0), (0, import_cjs.switchMap)((datasetName) => typeof datasetName == "string" ? getClientState(instance, {
		apiVersion: COMMENTS_API_VERSION,
		projectId,
		dataset: datasetName
	}).observable : (0, import_cjs.of)(null)));
});
var RESERVED_SEGMENT = /\.(true|false|null)(?=$|[.[])/g;
var QUOTED_OR_PLAIN = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^"']+/g;
function quoteReservedFieldSegments(path) {
	return path.replace(QUOTED_OR_PLAIN, (chunk) => chunk.startsWith("\"") || chunk.startsWith("'") ? chunk : chunk.replace(RESERVED_SEGMENT, "[\"$1\"]"));
}
/**
* Normalises a field path to the string form comments are stored in.
*
* Comments keep `target.path.field` as a string rather than a path array,
* because that is what the Studio writes and reading it back has to match
* exactly. A string given here is parsed and re-stringified, so both a path
* array and a hand-written string come out in the same canonical form.
*
* `undefined` and `[]` both produce `''`. Callers writing a comment reject that
* rather than passing it on, since a comment has to point at a field.
*
* @example
* ```ts
* toCommentFieldPath(['body', {_key: 'intro'}, 'content'])
* // 'body[_key=="intro"].content'
* toCommentFieldPath(undefined)
* // ''
* ```
*
* @internal
*/
function toCommentFieldPath(path) {
	return quoteReservedFieldSegments(stringifyPath(path));
}
/**
* Groups a flat comment list into threads.
*
* A thread's parent is the comment with no `parentCommentId`; replies point at
* the parent's `id`. Replies whose parent is missing from the input are
* dropped, which is what happens when a parent is deleted but its replies have
* not disappeared yet.
*
* Threads come back in the order their parents appear in `comments`, so passing
* the store's newest-first list gives newest-thread-first. Replies within a
* thread are always oldest first, since that is reading order.
*
* @internal
*/
function buildCommentThreads(comments) {
	let repliesByParent = /* @__PURE__ */ new Map();
	for (let comment of comments) {
		if (!comment.parentCommentId) continue;
		let existing = repliesByParent.get(comment.parentCommentId);
		existing ? existing.push(comment) : repliesByParent.set(comment.parentCommentId, [comment]);
	}
	let threads = [];
	for (let parentComment of comments) {
		if (parentComment.parentCommentId) continue;
		let replies = (repliesByParent.get(parentComment.id) ?? []).sort((a, b) => a.createdAt.localeCompare(b.createdAt)), lastReply = replies[replies.length - 1];
		threads.push({
			threadId: parentComment.threadId,
			fieldPath: parentComment.fieldPath,
			parentComment,
			replies,
			commentsCount: replies.length + 1,
			status: parentComment.status,
			lastActivityAt: lastReply ? lastReply.createdAt : parentComment.createdAt
		});
	}
	return threads;
}
/**
* Turns a stored comment into the shape consumers see.
*
* This is the whole seam between the storage format and the public API. When
* comments move to the organization-level store, the three fields that differ
* are handled here and nothing downstream changes:
*
* - the author moves from `authorId` to `_system.createdBy`
* - `target.document` becomes a global document reference, so `documentId` is
*   parsed out of a `resourceType:resourceId:documentId` string rather than
*   read off `_ref`
* - `_type` goes from `comment` to `sanity.comment`, and stops being exposed
*
* @internal
*/
function normalizeComment(stored) {
	let { target } = stored;
	return {
		id: stored._id,
		createdAt: stored._createdAt,
		...stored.authorId ? { authorId: stored.authorId } : {},
		message: stored.message,
		threadId: stored.threadId,
		...stored.parentCommentId ? { parentCommentId: stored.parentCommentId } : {},
		status: stored.status,
		...stored.lastEditedAt ? { lastEditedAt: stored.lastEditedAt } : {},
		documentId: target.document._ref,
		documentType: target.documentType,
		fieldPath: target.path?.field ?? "",
		...target.path?.selection ? { selection: target.path.selection } : {},
		...stored.contentSnapshot === void 0 ? {} : { contentSnapshot: stored.contentSnapshot },
		reactions: (stored.reactions ?? []).map(({ shortName, userId, addedAt }) => ({
			shortName,
			userId,
			addedAt
		})),
		...stored._state ? { state: stored._state } : {}
	};
}
function toCommentsEvent(event) {
	if (event.type === "mutation") {
		if (event.transition === "disappear") return {
			type: "disappear",
			commentId: event.documentId
		};
		if (event.result) return event.transition === "appear" ? {
			type: "appear",
			comment: event.result
		} : {
			type: "update",
			comment: event.result,
			transactionId: event.transactionId
		};
	}
}
/**
* Watches one document's comments: a snapshot on connect, then live changes.
*
* The Studio awaits its snapshot inside the event handler, which loses any
* mutation that arrives while the fetch is in flight, because the older
* snapshot overwrites it. Here the mutations that arrive during a fetch are
* held and replayed straight after the snapshot, so nothing is dropped.
*
* A reconnect produces a fresh `welcome`, which cancels any fetch still running
* and starts a new one. Reconnects emit nothing themselves: dropping the list
* while reconnecting would only make readers suspend again for data we still
* have.
*
* @internal
*/
function observeComments(options) {
	let { client, documentId, documentVersionId } = options, params = {
		documentId,
		...documentVersionId ? { documentVersionId } : {}
	}, events$ = client.observable.listen(buildCommentsListenQuery(documentVersionId), params, LISTEN_OPTIONS).pipe((0, import_cjs.share)()), mutations$ = events$.pipe((0, import_cjs.map)(toCommentsEvent), (0, import_cjs.filter)((event) => event !== void 0));
	return events$.pipe((0, import_cjs.filter)((event) => event.type === "welcome"), (0, import_cjs.switchMap)(() => new import_cjs.Observable((observer) => {
		let buffered = [], snapshotReceived = !1, mutationSubscription = mutations$.subscribe({
			next: (event) => {
				snapshotReceived ? observer.next(event) : buffered.push(event);
			},
			error: (error) => observer.error(error)
		}), snapshotSubscription = client.observable.fetch(buildCommentsQuery(documentVersionId), params, { tag: "comments.list" }).pipe((0, import_cjs.take)(1)).subscribe({
			next: (comments) => {
				observer.next({
					type: "snapshot",
					comments
				}), snapshotReceived = !0;
				for (let event of buffered) observer.next(event);
				buffered.length = 0;
			},
			error: (error) => {
				observer.next({
					type: "error",
					error
				}), observer.complete();
			}
		});
		return () => {
			mutationSubscription.unsubscribe(), snapshotSubscription.unsubscribe(), buffered.length = 0;
		};
	})));
}
function getCommentsKey({ documentId, documentVersionId }) {
	return JSON.stringify([documentId, documentVersionId ?? null]);
}
function parseCommentsKey(key) {
	let [documentId, documentVersionId] = JSON.parse(key);
	return {
		documentId,
		...documentVersionId ? { documentVersionId } : {}
	};
}
var addSubscriber$1 = (key, subscriptionId) => (prev) => {
	let entry = prev.entries[key], subscribers = [...entry?.subscribers ?? [], subscriptionId];
	return {
		...prev,
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				subscribers
			}
		}
	};
};
var removeSubscriber$1 = (key, subscriptionId) => (prev) => {
	let entry = prev.entries[key];
	if (!entry) return prev;
	let subscribers = entry.subscribers.filter((id) => id !== subscriptionId);
	if (!subscribers.length) {
		let pendingCreates = { ...prev.pendingCreates }, pendingTransactions = { ...prev.pendingTransactions };
		for (let commentId of Object.keys(entry.comments ?? {})) delete pendingCreates[commentId], delete pendingTransactions[commentId];
		return {
			...prev,
			entries: omitProperty(prev.entries, key),
			pendingCreates,
			pendingTransactions
		};
	}
	return {
		...prev,
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				subscribers
			}
		}
	};
};
var setComments = (key, comments) => (prev) => {
	let entry = prev.entries[key];
	if (!entry) return prev;
	let byId = Object.fromEntries(comments.map((comment) => [comment._id, comment])), pendingCreates = { ...prev.pendingCreates };
	for (let [commentId, localComment] of Object.entries(entry.comments ?? {})) Object.hasOwn(byId, commentId) ? delete pendingCreates[commentId] : (Object.hasOwn(pendingCreates, commentId) || localComment._state) && (byId[commentId] = localComment);
	return {
		...prev,
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				comments: byId,
				error: void 0
			}
		},
		pendingCreates
	};
};
var setCommentsError = (key, error) => (prev) => {
	let entry = prev.entries[key];
	return entry ? {
		...prev,
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				error
			}
		}
	} : prev;
};
var receiveComment = (key, comment) => (prev) => {
	let entry = prev.entries[key], pendingCreates = omitProperty(prev.pendingCreates, comment._id);
	return entry ? {
		...prev,
		pendingCreates,
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				comments: {
					...entry.comments,
					[comment._id]: comment
				}
			}
		}
	} : {
		...prev,
		pendingCreates
	};
};
/** A create that already failed once is being retried, not written fresh. */
function isRetryingCreate(existing) {
	let state = existing?._state?.type;
	return state === "createError" || state === "createRetrying";
}
function mergeOptimisticComment(existing, comment) {
	return {
		...existing,
		...comment,
		_createdAt: comment._createdAt ?? existing?._createdAt ?? (/* @__PURE__ */ new Date()).toISOString(),
		_rev: comment._rev ?? existing?._rev ?? "",
		...isRetryingCreate(existing) ? { _state: { type: "createRetrying" } } : {}
	};
}
var addComment = (key, comment) => (prev) => {
	let entry = prev.entries[key];
	if (!entry) return prev;
	let existing = entry.comments && Object.hasOwn(entry.comments, comment._id) ? entry.comments[comment._id] : void 0;
	return {
		...prev,
		pendingCreates: {
			...prev.pendingCreates,
			[comment._id]: !0
		},
		entries: {
			...prev.entries,
			[key]: {
				...entry,
				comments: {
					...entry.comments,
					[comment._id]: mergeOptimisticComment(existing, comment)
				}
			}
		}
	};
};
var applyCommentUpdate = (commentId, patch) => (prev) => {
	let entries = { ...prev.entries }, changed = !1;
	for (let [key, entry] of Object.entries(prev.entries)) {
		let comment = entry?.comments?.[commentId];
		entry && comment && (changed = !0, entries[key] = {
			...entry,
			comments: {
				...entry.comments,
				[commentId]: {
					...comment,
					...patch
				}
			}
		});
	}
	return changed ? {
		...prev,
		entries
	} : prev;
};
var removeCommentById = (commentId) => (prev) => {
	let entries = { ...prev.entries }, removedIds = /* @__PURE__ */ new Set(), changed = !1;
	for (let [key, entry] of Object.entries(prev.entries)) {
		if (!entry?.comments) continue;
		let remaining = Object.fromEntries(Object.entries(entry.comments).filter(([id, comment]) => {
			let keep = id !== commentId && comment.parentCommentId !== commentId;
			return keep || removedIds.add(id), keep;
		}));
		Object.keys(remaining).length !== Object.keys(entry.comments).length && (changed = !0, entries[key] = {
			...entry,
			comments: remaining
		});
	}
	if (!changed) return prev;
	let pendingCreates = { ...prev.pendingCreates }, pendingTransactions = { ...prev.pendingTransactions };
	for (let id of removedIds) delete pendingCreates[id], delete pendingTransactions[id];
	return {
		...prev,
		entries,
		pendingCreates,
		pendingTransactions
	};
};
var setPendingTransaction = (commentId, transactionId) => (prev) => ({
	...prev,
	pendingTransactions: {
		...prev.pendingTransactions,
		[commentId]: transactionId
	}
});
var clearPendingTransaction = (commentId) => (prev) => ({
	...prev,
	pendingTransactions: omitProperty(prev.pendingTransactions, commentId)
});
var setCommentCreateError = (commentId, error) => (prev) => {
	if (!Object.hasOwn(prev.pendingCreates, commentId)) return prev;
	let next = applyCommentUpdate(commentId, { _state: {
		type: "createError",
		error
	} })(prev);
	return {
		...next,
		pendingCreates: omitProperty(next.pendingCreates, commentId)
	};
};
var rollbackCommentUpdate = (commentId, transactionId, previous) => (prev) => {
	if (!Object.hasOwn(prev.pendingTransactions, commentId) || prev.pendingTransactions[commentId] !== transactionId) return prev;
	let entries = Object.fromEntries(Object.entries(prev.entries).map(([key, entry]) => entry?.comments?.[commentId] ? [key, {
		...entry,
		comments: {
			...entry.comments,
			[commentId]: previous
		}
	}] : [key, entry]));
	return {
		...prev,
		entries,
		pendingTransactions: omitProperty(prev.pendingTransactions, commentId)
	};
};
var restoreComments = (removed) => (prev) => {
	let entries = { ...prev.entries }, changed = !1;
	for (let { key, comments } of removed) {
		let entry = entries[key];
		if (!entry) continue;
		let missing = comments.filter((comment) => !Object.hasOwn(entry.comments ?? {}, comment._id));
		missing.length && (changed = !0, entries[key] = {
			...entry,
			comments: Object.fromEntries([...Object.entries(entry.comments ?? {}), ...missing.map((comment) => [comment._id, comment])])
		});
	}
	return changed ? {
		...prev,
		entries
	} : prev;
};
/**
* Which comment list an option set addresses.
*
* Comments hang off the published id, so a draft and its published document
* share one list. A release keeps its own.
*/
function toCommentsKeyParts(instance, options) {
	let perspective = options.perspective ?? instance.config.perspective;
	return {
		documentId: getPublishedId(DocumentId(options.documentId)),
		...isReleasePerspective(perspective) ? { documentVersionId: perspective.releaseName } : {}
	};
}
function applyEvent(state, key, event) {
	switch (event.type) {
		case "snapshot":
			state.set("setComments", setComments(key, event.comments));
			return;
		case "appear":
			state.set("receiveComment", receiveComment(key, event.comment));
			return;
		case "disappear":
			state.set("removeComment", removeCommentById(event.commentId));
			return;
		case "error":
			state.set("setCommentsError", setCommentsError(key, event.error));
			return;
		case "update": {
			let pending = state.get().pendingTransactions[event.comment._id];
			if (pending && pending !== event.transactionId) return;
			state.set("receiveComment", receiveComment(key, event.comment)), pending && state.set("clearPendingTransaction", clearPendingTransaction(event.comment._id));
		}
	}
}
var watchSubscribedDocuments = ({ state, instance, key }) => {
	let client$ = observeAddonDatasetClient(instance, { resource: key.resource });
	return state.observable.pipe((0, import_cjs.map)((current) => new Set(Object.keys(current.entries))), (0, import_cjs.distinctUntilChanged)((a, b) => a.size === b.size && Array.from(b).every((entry) => a.has(entry))), (0, import_cjs.startWith)(/* @__PURE__ */ new Set()), (0, import_cjs.pairwise)(), (0, import_cjs.mergeMap)(([previous, current]) => [...Array.from(current).filter((entry) => !previous.has(entry)).map((entry) => ({
		key: entry,
		added: !0
	})), ...Array.from(previous).filter((entry) => !current.has(entry)).map((entry) => ({
		key: entry,
		added: !1
	}))]), (0, import_cjs.groupBy)((event) => event.key), (0, import_cjs.mergeMap)((group$) => group$.pipe((0, import_cjs.switchMap)((event) => {
		if (!event.added) return import_cjs.EMPTY;
		let { documentId, documentVersionId } = parseCommentsKey(group$.key);
		return client$.pipe((0, import_cjs.switchMap)((client) => client ? observeComments({
			client,
			documentId,
			documentVersionId
		}).pipe((0, import_cjs.tap)((commentsEvent) => applyEvent(state, group$.key, commentsEvent)), (0, import_cjs.catchError)((error) => (state.set("setCommentsError", setCommentsError(group$.key, error)), import_cjs.EMPTY))) : (state.set("setComments", setComments(group$.key, [])), import_cjs.EMPTY)));
	})))).subscribe({ error: (error) => state.set("setError", { error }) });
};
var commentsStore = defineStore({
	name: "Comments",
	getInitialState: () => ({
		entries: {},
		pendingCreates: {},
		pendingTransactions: {}
	}),
	initialize: (context) => {
		let subscription = watchSubscribedDocuments(context);
		return () => subscription.unsubscribe();
	}
});
var normalizedCache = /* @__PURE__ */ new WeakMap();
var filteredCache = /* @__PURE__ */ new WeakMap();
var threadCache = /* @__PURE__ */ new WeakMap();
/**
* The stored map turned into what consumers see, newest first.
*
* Cached alongside the filters below rather than done per read, so the
* normalised objects keep their identity for as long as the stored map does.
*/
function normalizeAll(commentsById) {
	let cached = normalizedCache.get(commentsById);
	if (cached) return cached;
	let normalized = Object.values(commentsById).map(normalizeComment).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
	return normalizedCache.set(commentsById, normalized), normalized;
}
function filterComments(all, fieldPath, status) {
	let byFilter = filteredCache.get(all);
	byFilter || (byFilter = /* @__PURE__ */ new Map(), filteredCache.set(all, byFilter));
	let cacheKey = `${fieldPath ?? "\0"}|${status ?? ""}`, cached = byFilter.get(cacheKey);
	if (cached) return cached;
	let filtered = all.filter((comment) => status && comment.status !== status ? !1 : fieldPath === void 0 || comment.fieldPath === fieldPath);
	return byFilter.set(cacheKey, filtered), filtered;
}
function selectComments({ state, instance }, options) {
	if (state.error) throw state.error;
	let entry = state.entries[getCommentsKey(toCommentsKeyParts(instance, options))];
	if (entry?.error) throw entry.error;
	if (entry?.comments) return filterComments(normalizeAll(entry.comments), options.fieldPath === void 0 ? void 0 : toCommentFieldPath(options.fieldPath), options.status);
}
function selectCommentThreads(context, options) {
	let comments = selectComments(context, {
		...options,
		fieldPath: void 0,
		status: void 0
	});
	if (comments === void 0) return;
	let byFilter = threadCache.get(comments);
	byFilter || (byFilter = /* @__PURE__ */ new Map(), threadCache.set(comments, byFilter));
	let fieldPath = options.fieldPath === void 0 ? void 0 : toCommentFieldPath(options.fieldPath), cacheKey = `${fieldPath ?? "\0"}|${options.status ?? ""}`, cached = byFilter.get(cacheKey);
	if (cached) return cached;
	let threads = buildCommentThreads(comments).filter((thread) => options.status && thread.parentComment.status !== options.status ? !1 : fieldPath === void 0 || thread.fieldPath === fieldPath);
	return byFilter.set(cacheKey, threads), threads;
}
/**
* Every comment on a document, newest first.
*
* `undefined` until the first snapshot arrives. Replies are included; use
* {@link getCommentThreadsState} to read them grouped.
*
* @beta
*/
var getCommentsState = bindActionByResource(commentsStore, createStateSourceAction({
	selector: selectComments,
	onSubscribe: ({ state, instance }, options) => {
		let key = getCommentsKey(toCommentsKeyParts(instance, options)), subscriptionId = randomId(16);
		return state.set("addSubscriber", addSubscriber$1(key, subscriptionId)), () => {
			setCleanupTimeout(() => state.set("removeSubscriber", removeSubscriber$1(key, subscriptionId)), COMMENTS_STATE_CLEAR_DELAY);
		};
	}
}));
var getCommentThreadsState = bindActionByResource(commentsStore, createStateSourceAction({
	selector: selectCommentThreads,
	onSubscribe: ({ state, instance }, options) => {
		let key = getCommentsKey(toCommentsKeyParts(instance, options)), subscriptionId = randomId(16);
		return state.set("addSubscriber", addSubscriber$1(key, subscriptionId)), () => {
			setCleanupTimeout(() => state.set("removeSubscriber", removeSubscriber$1(key, subscriptionId)), COMMENTS_STATE_CLEAR_DELAY);
		};
	}
}));
bindActionByResource(commentsStore, ({ state, instance }, { signal, ...options }) => resolveList(state, instance, options, signal, getCommentsState));
bindActionByResource(commentsStore, ({ state, instance }, { signal, ...options }) => resolveList(state, instance, options, signal, getCommentThreadsState));
function resolveList(state, instance, options, signal, getState) {
	let key = getCommentsKey(toCommentsKeyParts(instance, options)), { getCurrent } = getState(instance, options), subscriptionId = randomId(16);
	state.set("addSubscriber", addSubscriber$1(key, subscriptionId));
	let release = () => state.set("removeSubscriber", removeSubscriber$1(key, subscriptionId)), aborted$ = signal ? new import_cjs.Observable((observer) => {
		let listener = () => {
			release(), observer.error(new DOMException("The operation was aborted.", "AbortError"));
		};
		return signal.addEventListener("abort", listener), () => signal.removeEventListener("abort", listener);
	}) : import_cjs.NEVER, resolved$ = state.observable.pipe((0, import_cjs.map)(() => getCurrent()), (0, import_cjs.first)((value) => value !== void 0)), promise = (0, import_cjs.firstValueFrom)((0, import_cjs.race)([resolved$, aborted$])), releaseLater = () => setCleanupTimeout(release, COMMENTS_STATE_CLEAR_DELAY);
	return promise.then(releaseLater, releaseLater), promise;
}
/**
* The `document` a favorite write addresses over Comlink.
*
* @internal
*/
function toFavoriteDocument(context) {
	return {
		id: context.documentId,
		type: context.documentType,
		resource: {
			id: context.resourceId,
			type: context.resourceType,
			...context.schemaName ? { schemaName: context.schemaName } : {}
		}
	};
}
function createFavoriteKey(context) {
	return `${context.documentId}:${context.documentType}:${context.resourceId}:${context.resourceType}${context.schemaName ? `:${context.schemaName}` : ""}`;
}
/**
* Fetcher for a document's favorite status, read from the dashboard over
* comlink, on the shared fetcher cache.
*
* @internal
*/
var favorites = defineFetcher({
	name: "favorites",
	getKey: (_instance, context) => createFavoriteKey(context),
	tags: (_data, context) => [{
		type: "favorite",
		id: createFavoriteKey(context)
	}],
	fetch: (instance) => (context) => {
		let nodeStateSource = getNodeState(instance, {
			name: SDK_NODE_NAME,
			connectTo: SDK_CHANNEL_NAME
		}), payload = { document: toFavoriteDocument(context) };
		return nodeStateSource.observable.pipe((0, import_cjs.first)((nodeState) => !!nodeState), (0, import_cjs.switchMap)((nodeState) => {
			let node = nodeState.node;
			return (0, import_cjs.from)(node.fetch("dashboard/v1/events/favorite/query", payload)).pipe((0, import_cjs.map)((response) => ({ isFavorited: response.isFavorited })), (0, import_cjs.catchError)((err) => (console.error("Favorites service connection error", err), (0, import_cjs.of)({ isFavorited: !1 }))));
		}));
	}
});
var setFavorite = defineMutation({
	name: "setFavorite",
	mutationFn: (instance) => ({ isFavorited, ...context }) => {
		let nodeStateSource = getNodeState(instance, {
			name: SDK_NODE_NAME,
			connectTo: SDK_CHANNEL_NAME
		}), payload = {
			eventType: isFavorited ? "added" : "removed",
			document: toFavoriteDocument(context)
		};
		return nodeStateSource.observable.pipe((0, import_cjs.first)((nodeState) => !!nodeState), (0, import_cjs.switchMap)((nodeState) => {
			let node = nodeState.node;
			return (0, import_cjs.from)(node.fetch("dashboard/v1/events/favorite/mutate", payload)).pipe((0, import_cjs.map)((response) => {
				if (!response.success) throw Error("Failed to update favorite status");
				return { isFavorited };
			}));
		}));
	},
	onMutate: (write, { isFavorited, ...context }) => write(favorites, [context], { isFavorited }),
	invalidates: (_result, input) => [{
		type: "favorite",
		id: createFavoriteKey(input)
	}]
});
var PROJECT_API_VERSION = "2025-07-18";
var USERS_STATE_CLEAR_DELAY = 5e3;
var getUsersKey = (instance, { resourceType, organizationId, batchSize = 100, projectId = instance.config.projectId, userId } = {}) => JSON.stringify({
	resourceType,
	organizationId,
	batchSize,
	projectId,
	userId
});
var parseUsersKey = (key) => JSON.parse(key);
var addSubscription = (subscriptionId, key) => (prev) => {
	let group = prev.users[key], subscriptions = [...group?.subscriptions ?? [], subscriptionId];
	return {
		...prev,
		users: {
			...prev.users,
			[key]: {
				...group,
				subscriptions
			}
		}
	};
};
var removeSubscription = (subscriptionId, key) => (prev) => {
	let group = prev.users[key];
	if (!group) return prev;
	let subscriptions = group.subscriptions.filter((id) => id !== subscriptionId);
	return subscriptions.length ? {
		...prev,
		users: {
			...prev.users,
			[key]: {
				...group,
				subscriptions
			}
		}
	} : {
		...prev,
		users: omitProperty(prev.users, key)
	};
};
var setUsersData = (key, { data, nextCursor, totalCount }) => (prev) => {
	let group = prev.users[key];
	if (!group) return prev;
	let users = [...group.users ?? [], ...data];
	return {
		...prev,
		users: {
			...prev.users,
			[key]: {
				...group,
				users,
				totalCount,
				nextCursor
			}
		}
	};
};
var updateLastLoadMoreRequest = (timestamp, key) => (prev) => {
	let group = prev.users[key];
	return group ? {
		...prev,
		users: {
			...prev.users,
			[key]: {
				...group,
				lastLoadMoreRequest: timestamp
			}
		}
	} : prev;
};
var setUsersError = (key, error) => (prev) => {
	let group = prev.users[key];
	return group ? {
		...prev,
		users: {
			...prev.users,
			[key]: {
				...group,
				error
			}
		}
	} : prev;
};
var cancelRequest = (key) => (prev) => {
	let group = prev.users[key];
	return !group || group.subscriptions.length ? prev : {
		...prev,
		users: omitProperty(prev.users, key)
	};
};
var initializeRequest = (key) => (prev) => prev.users[key] ? prev : {
	...prev,
	users: {
		...prev.users,
		[key]: { subscriptions: [] }
	}
};
/**
* Emits Live Content API messages for a dataset so consumers can invalidate
* fetched data via sync tags.
*
* All consumers observe the same underlying EventSource connection:
* `@sanity/client` caches the live-events stream per URL and connection
* options, and every subscription made through this function uses the same
* API version and request tag.
*
* @internal
*/
function observeLiveEvents(instance, { resource, onCorsError }) {
	return getClientState(instance, {
		apiVersion: "v2025-05-06",
		resource
	}).observable.pipe((0, import_cjs.switchMap)((client) => (0, import_cjs.defer)(() => client.live.events({
		includeDrafts: !!client.config().token,
		tag: "live-events"
	})).pipe((0, import_cjs.catchError)((error) => {
		if (error instanceof CorsOriginError) return onCorsError(error), import_cjs.EMPTY;
		if (error instanceof DisconnectError || error instanceof ConnectionFailedError && typeof error.status == "number" && error.status >= 400 && error.status < 500) return import_cjs.EMPTY;
		throw error;
	}), (0, import_cjs.retry)({ delay: 1e3 }))), (0, import_cjs.filter)((e) => e.type === "message"));
}
/**
* Emits every release document (including archived and published), refetching
* whenever a Live Content API event matches the query's sync tags.
*
* This fetches directly through the client store — deliberately not via the
* query store — because release data is itself an input to query perspective
* resolution (`getPerspectiveState`); fetching through the query store would
* make the two stores mutually dependent.
*
* @internal
*/
function observeReleases(instance, { resource, onCorsError }) {
	return getClientState(instance, {
		apiVersion: "v2025-05-06",
		resource
	}).observable.pipe((0, import_cjs.switchMap)((client) => {
		let syncTags$ = new import_cjs.BehaviorSubject(void 0);
		return (0, import_cjs.combineLatest)([observeLiveEvents(instance, {
			resource,
			onCorsError
		}).pipe((0, import_cjs.startWith)(void 0)), syncTags$]).pipe((0, import_cjs.filter)(([message, syncTags]) => message === void 0 || message.tags.some((tag) => syncTags?.includes(tag))), (0, import_cjs.map)(([message]) => message?.id), (0, import_cjs.distinctUntilChanged)()).pipe((0, import_cjs.switchMap)((lastLiveEventId) => client.observable.fetch("releases::all()", {}, {
			perspective: "raw",
			filterResponse: !1,
			returnQuery: !1,
			lastLiveEventId,
			tag: "releases"
		})), (0, import_cjs.tap)((response) => {
			syncTags$.next(response.syncTags);
		}), (0, import_cjs.map)((response) => response.result));
	}));
}
function sortReleases(releases = []) {
	return [...releases].sort((a, b) => {
		let aType = a.metadata?.releaseType, bType = b.metadata?.releaseType;
		if (aType === "undecided" && bType !== "undecided") return -1;
		if (aType !== "undecided" && bType === "undecided") return 1;
		if (aType === "undecided" && bType === "undecided") return new Date(b._createdAt).getTime() - new Date(a._createdAt).getTime();
		if (aType === "scheduled" && bType === "scheduled") {
			let aPublishAt = a.publishAt || a.metadata?.intendedPublishAt;
			if (!aPublishAt) return 1;
			let bPublishAt = b.publishAt || b.metadata?.intendedPublishAt;
			return bPublishAt ? new Date(bPublishAt).getTime() - new Date(aPublishAt).getTime() : -1;
		}
		return aType === "asap" && bType !== "asap" ? 1 : aType !== "asap" && bType === "asap" ? -1 : aType === "asap" && bType === "asap" ? new Date(b._createdAt).getTime() - new Date(a._createdAt).getTime() : 0;
	});
}
var ARCHIVED_RELEASE_STATES = ["archived", "published"];
var STABLE_EMPTY_RELEASES = [];
var releasesStore = defineStore({
	name: "Releases",
	getInitialState: () => ({
		activeReleases: STABLE_EMPTY_RELEASES,
		allReleases: STABLE_EMPTY_RELEASES
	}),
	upstream: (context) => subscribeToReleases(context)
});
var _getActiveReleasesState = bindActionByResource(releasesStore, createStateSourceAction({ selector: ({ state }) => {
	if (state.error) throw state.error;
	return state.activeReleases;
} }));
var getActiveReleasesState = (instance, options) => _getActiveReleasesState(instance, options ?? {});
var _getAllReleasesState = bindActionByResource(releasesStore, createStateSourceAction({ selector: ({ state }) => {
	if (state.error) throw state.error;
	return state.allReleases;
} }));
var getAllReleasesState = (instance, options) => _getAllReleasesState(instance, options ?? {});
var subscribeToReleases = ({ instance, state, key: { resource } }) => observeReleases(instance, {
	resource,
	onCorsError: (error) => state.set("setError", { error })
}).pipe((0, import_cjs.map)((releases) => {
	let sorted = sortReleases(releases ?? STABLE_EMPTY_RELEASES).reverse();
	state.set("setReleases", {
		allReleases: sorted,
		activeReleases: sorted.filter((release) => !ARCHIVED_RELEASE_STATES.includes(release.state))
	});
})).subscribe({ error: (error) => state.set("setError", { error }) });
var optionsCache = /* @__PURE__ */ new Map();
var selectInstancePerspective = (context, _) => context.instance.config.perspective;
var selectActiveReleases = (context) => context.state.activeReleases;
var selectOptions = (_context, options) => options;
var _boundGetPerspectiveState = bindActionByResource(releasesStore, createStateSourceAction({ selector: createSelector([
	selectInstancePerspective,
	selectActiveReleases,
	createSelector([selectActiveReleases, selectOptions], (activeReleases, options) => {
		if (!options || !activeReleases) return options;
		let releaseIds = activeReleases.map((release) => release._id).join(","), nestedCache = optionsCache.get(releaseIds);
		nestedCache || (nestedCache = /* @__PURE__ */ new Map(), optionsCache.set(releaseIds, nestedCache));
		let optionsKey = JSON.stringify(options), cachedOptions = nestedCache.get(optionsKey);
		return cachedOptions || (cachedOptions = options, nestedCache.set(optionsKey, cachedOptions)), cachedOptions;
	})
], (instancePerspective, activeReleases, memoizedOptions) => {
	let perspective = memoizedOptions?.perspective ?? instancePerspective ?? "drafts";
	if (!isReleasePerspective(perspective)) return perspective;
	if (!activeReleases || activeReleases.length === 0) return;
	let releaseNames = sortReleases(activeReleases).map((release) => release.name), index = releaseNames.findIndex((name) => name === perspective.releaseName);
	if (index < 0) throw Error(`Release "${perspective.releaseName}" not found in active releases`);
	return ["drafts", ...releaseNames.slice(0, index + 1)].filter((name) => !perspective.excludedPerspectives?.includes(name)).reverse();
}) }));
var getPerspectiveState = (instance, ...rest) => _boundGetPerspectiveState(instance, ...rest.length ? rest : [{}]);
var QUERY_STATE_CLEAR_DELAY = UPSTREAM_CLOSE_DELAY_MS;
var setQueryError = (key, error) => (prev) => {
	let prevQuery = prev.queries[key];
	return prevQuery ? {
		...prev,
		queries: {
			...prev.queries,
			[key]: {
				...prevQuery,
				error
			}
		}
	} : prev;
};
var setQueryData = (key, result, syncTags) => (prev) => {
	let prevQuery = prev.queries[key];
	return prevQuery ? {
		...prev,
		queries: {
			...prev.queries,
			[key]: {
				...prevQuery,
				result: result ?? null,
				syncTags
			}
		}
	} : prev;
};
var setLastLiveEventId = (key, lastLiveEventId) => (prev) => {
	let prevQuery = prev.queries[key];
	return prevQuery ? {
		...prev,
		queries: {
			...prev.queries,
			[key]: {
				...prevQuery,
				lastLiveEventId
			}
		}
	} : prev;
};
var addSubscriber$2 = (key, subscriptionId) => (prev) => {
	let prevQuery = prev.queries[key], subscribers = [...prevQuery?.subscribers ?? [], subscriptionId];
	return {
		...prev,
		queries: {
			...prev.queries,
			[key]: {
				...prevQuery,
				subscribers
			}
		}
	};
};
var removeSubscriber$2 = (key, subscriptionId) => (prev) => {
	let prevQuery = prev.queries[key];
	if (!prevQuery) return prev;
	let subscribers = prevQuery.subscribers.filter((id) => id !== subscriptionId);
	return subscribers.length ? {
		...prev,
		queries: {
			...prev.queries,
			[key]: {
				...prevQuery,
				subscribers
			}
		}
	} : {
		...prev,
		queries: omitProperty(prev.queries, key)
	};
};
var EMPTY_ARRAY = [];
var getQueryKey = (instance, options) => JSON.stringify(normalizeOptionsWithPerspective(instance, options));
var parseQueryKey = (key) => JSON.parse(key);
/**
* Ensures the query key includes an effective perspective so that
* implicit differences (e.g. different instance.config.perspective)
* don't collide in the dataset-scoped store.
*
* Since perspectives are unique, we can depend on the release stacks
* to be correct when we retrieve the results.
*
*/
function normalizeOptionsWithPerspective(instance, options) {
	if (options.perspective !== void 0) return options;
	let instancePerspective = instance.config.perspective;
	return {
		...options,
		perspective: instancePerspective === void 0 ? "drafts" : instancePerspective
	};
}
var queryStore = defineStore({
	name: "QueryStore",
	getInitialState: () => ({ queries: {} }),
	initialize(context) {
		let subscription = listenForNewSubscribersAndFetch(context);
		return () => subscription.unsubscribe();
	},
	upstream: (context) => listenToLiveClientAndSetLastLiveEventIds(context)
});
var errorHandler$1 = (state) => (error) => state.set("setError", { error });
var listenForNewSubscribersAndFetch = ({ state, instance }) => state.observable.pipe((0, import_cjs.map)((s) => new Set(Object.keys(s.queries))), (0, import_cjs.distinctUntilChanged)((curr, next) => curr.size === next.size && Array.from(next).every((i) => curr.has(i))), (0, import_cjs.startWith)(/* @__PURE__ */ new Set()), (0, import_cjs.pairwise)(), (0, import_cjs.mergeMap)(([curr, next]) => {
	let added = Array.from(next).filter((i) => !curr.has(i)), removed = Array.from(curr).filter((i) => !next.has(i));
	return [...added.map((key) => ({
		key,
		added: !0
	})), ...removed.map((key) => ({
		key,
		added: !1
	}))];
}), (0, import_cjs.groupBy)((i) => i.key), (0, import_cjs.mergeMap)((group$) => group$.pipe((0, import_cjs.switchMap)((e) => {
	if (!e.added) return import_cjs.EMPTY;
	let lastLiveEventId$ = state.observable.pipe((0, import_cjs.map)((s) => s.queries[group$.key]?.lastLiveEventId), (0, import_cjs.distinctUntilChanged)()), { query, params, projectId, dataset, tag, resource, perspective: perspectiveFromOptions, ...restOptions } = parseQueryKey(group$.key), perspective$ = isReleasePerspective(perspectiveFromOptions) ? getPerspectiveState(instance, {
		perspective: perspectiveFromOptions,
		resource
	}).observable.pipe((0, import_cjs.filter)(Boolean)) : (0, import_cjs.of)(perspectiveFromOptions ?? "drafts"), client$ = getClientState(instance, {
		apiVersion: "v2025-05-06",
		projectId,
		dataset,
		resource
	}).observable;
	return (0, import_cjs.combineLatest)({
		lastLiveEventId: lastLiveEventId$,
		client: client$,
		perspective: perspective$
	}).pipe((0, import_cjs.switchMap)(({ lastLiveEventId, client, perspective }) => client.observable.fetch(query, params, {
		...restOptions,
		perspective,
		filterResponse: !1,
		returnQuery: !1,
		lastLiveEventId,
		tag
	})), (0, import_cjs.tap)(({ result, syncTags }) => {
		state.set("setQueryData", setQueryData(group$.key, result, syncTags));
	}), (0, import_cjs.catchError)((error) => (state.set("setQueryError", setQueryError(group$.key, error)), import_cjs.EMPTY)));
})))).subscribe({ error: errorHandler$1(state) });
var listenToLiveClientAndSetLastLiveEventIds = ({ state, instance, key: { resource } }) => {
	let liveMessages$ = observeLiveEvents(instance, {
		resource,
		onCorsError: (error) => state.set("setError", { error })
	}).pipe((0, import_cjs.share)());
	return state.observable.pipe((0, import_cjs.mergeMap)((s) => Object.entries(s.queries)), (0, import_cjs.groupBy)(([key]) => key), (0, import_cjs.mergeMap)((group$) => {
		let syncTags$ = group$.pipe((0, import_cjs.map)(([, queryState]) => queryState), (0, import_cjs.map)((i) => i?.syncTags ?? EMPTY_ARRAY), (0, import_cjs.distinctUntilChanged)());
		return (0, import_cjs.combineLatest)([liveMessages$, syncTags$]).pipe((0, import_cjs.filter)(([message, syncTags]) => message.tags.some((tag) => syncTags.includes(tag))), (0, import_cjs.tap)(([message]) => {
			state.set("setLastLiveEventId", setLastLiveEventId(group$.key, message.id));
		}));
	})).subscribe({ error: errorHandler$1(state) });
};
/** @beta */
function getQueryState(...args) {
	return _getQueryState(...args);
}
var _getQueryState = bindActionByResource(queryStore, createStateSourceAction({
	selector: ({ state, instance }, options) => {
		if (state.error) throw state.error;
		let key = getQueryKey(instance, options), queryState = state.queries[key];
		if (queryState?.error) throw queryState.error;
		return queryState?.result;
	},
	onSubscribe: ({ state, instance }, options) => {
		let subscriptionId = randomId(16), key = getQueryKey(instance, options);
		return state.set("addSubscriber", addSubscriber$2(key, subscriptionId)), () => {
			setCleanupTimeout(() => state.set("removeSubscriber", removeSubscriber$2(key, subscriptionId)), QUERY_STATE_CLEAR_DELAY);
		};
	}
}));
/** @beta */
function resolveQuery(...args) {
	return _resolveQuery(...args);
}
var _resolveQuery = bindActionByResource(queryStore, ({ state, instance }, { signal, ...options }) => {
	let normalized = normalizeOptionsWithPerspective(instance, options), { getCurrent } = getQueryState(instance, normalized), key = getQueryKey(instance, normalized), subscriptionId = randomId(16);
	state.set("addSubscriber", addSubscriber$2(key, subscriptionId));
	let aborted$ = signal ? new import_cjs.Observable((observer) => {
		let cleanup = () => {
			signal.removeEventListener("abort", listener);
		}, listener = () => {
			observer.error(new DOMException("The operation was aborted.", "AbortError")), observer.complete(), cleanup();
		};
		return signal.addEventListener("abort", listener), cleanup;
	}).pipe((0, import_cjs.catchError)((error) => {
		throw error instanceof Error && error.name === "AbortError" && state.set("removeSubscriber", removeSubscriber$2(key, subscriptionId)), error;
	})) : import_cjs.NEVER, resolved$ = state.observable.pipe((0, import_cjs.map)(getCurrent), (0, import_cjs.first)((i) => i !== void 0)), promise = (0, import_cjs.firstValueFrom)((0, import_cjs.race)([resolved$, aborted$])), releaseSubscriber = () => {
		setCleanupTimeout(() => {
			state.set("removeSubscriber", removeSubscriber$2(key, subscriptionId));
		}, QUERY_STATE_CLEAR_DELAY);
	};
	return promise.then(releaseSubscriber, releaseSubscriber), promise;
});
var CORE_SDK_VERSION = getEnv("PKG_VERSION") || "3.8.0-development";
//#endregion
//#region node_modules/@sanity/sdk/dist/topicStore-D5RKaWQk.js
/**
* Returns the message bus connection for this instance, connecting on first call.
*
* @remarks
* One connection is made per {@link SanityInstance}, carrying that window's
* module identity. The first caller wins; later callers get the cached
* connection. When no host bus is installed it returns `undefined` without
* caching, so a later call retries once a host installs the bus.
* @internal
*/
var getDashboardMessageBus = createActionBinder((instance) => ({ name: instance.instanceId }))(defineStore({
	name: "dashboardMessageBus",
	getInitialState: () => ({}),
	initialize: ({ state }) => () => state.get().connection?.disconnect()
}), ({ state }, moduleId) => {
	let current = state.get().connection;
	if (current) return current;
	if (!isMessageBusInstalled()) return;
	let connection = connectMessageBus({ moduleId });
	if (connection) return state.set("connect", { connection }), connection;
});
/**
* Returns the instance's message bus connection, or throws when no dashboard host has
* installed a bus. `action` names what the caller was about to do, e.g. `read topic "x"`.
* @internal
*/
function requireDashboardMessageBus(instance, action) {
	let messageBus = getDashboardMessageBus(instance);
	if (!messageBus) throw Error(`Cannot ${action} without an installed dashboard message bus`);
	return messageBus;
}
/**
* An error raised when a dashboard state topic reports failure.
* @public
* @category Message Bus
*/
var TopicError = class extends Error {
	/** Creates an error for a failed topic. */
	constructor(topic) {
		super(`Topic "${topic}" failed`), _defineProperty(this, "topic", void 0), this.name = "TopicError", this.topic = topic;
	}
};
function isTopicResult(value) {
	return typeof value == "object" && !!value && "ok" in value && typeof value.ok == "boolean";
}
function unwrapTopicResult(topic, value) {
	if (!isTopicResult(value)) return value;
	if (!value.ok) throw new TopicError(topic);
	return value.value;
}
var TOPIC_STATE_CLEAR_DELAY = 1e3;
var bindActionByInstance = createActionBinder((instance) => ({ name: instance.instanceId }));
var dashboardTopicsStore = defineStore({
	name: "dashboardTopics",
	getInitialState: () => ({ topics: {} })
});
var getMessageBus = (instance, topic) => requireDashboardMessageBus(instance, `read topic "${topic}"`);
function getSource(instance, topic) {
	return getMessageBus(instance, topic).subscribe(topic);
}
var updateEntry = (topic, update) => (state) => {
	let { [topic]: entry = { subscribers: 0 }, ...rest } = state.topics, next = update(entry);
	return { topics: next.subscribers > 0 ? {
		...rest,
		[topic]: next
	} : rest };
};
var addSubscriber = (topic) => updateEntry(topic, (entry) => ({
	...entry,
	subscribers: entry.subscribers + 1
}));
var removeSubscriber = (topic) => updateEntry(topic, (entry) => ({
	...entry,
	subscribers: entry.subscribers - 1
}));
var getTopicState = bindActionByInstance(dashboardTopicsStore, createStateSourceAction({
	selector: ({ state, instance }, topic) => {
		let current = getSource(instance, topic).getCurrent(), entry = state.topics[topic];
		if (current === void 0 && entry?.error) throw entry.error;
		return unwrapTopicResult(topic, current);
	},
	onSubscribe: ({ state, instance }, topic) => {
		state.set("addSubscriber", addSubscriber(topic));
		let subscription = getSource(instance, topic).subscribe(() => state.set("publish", updateEntry(topic, (entry) => ({ ...entry }))));
		return () => {
			subscription.unsubscribe(), setCleanupTimeout(() => state.set("removeSubscriber", removeSubscriber(topic)), TOPIC_STATE_CLEAR_DELAY);
		};
	}
}));
var resolveTopic = bindActionByInstance(dashboardTopicsStore, ({ state, instance }, topic) => {
	let existing = state.get().topics[topic]?.pending;
	if (existing) return existing;
	let release = () => setCleanupTimeout(() => state.set("removeSubscriber", removeSubscriber(topic)), TOPIC_STATE_CLEAR_DELAY), pending = getMessageBus(instance, topic).query(topic).then(() => state.set("resolved", updateEntry(topic, ({ pending: _pending, ...entry }) => entry)), (error) => state.set("failed", updateEntry(topic, ({ pending: _pending, ...entry }) => ({
		...entry,
		error
	}))));
	return pending.then(release, release), state.set("query", updateEntry(topic, (entry) => ({
		...entry,
		pending,
		subscribers: entry.subscribers + 1
	}))), pending;
});
var getComlinkOrganizationId = bindActionGlobally(authStore, createStateSourceAction(({ state: { dashboardContext } }) => dashboardContext?.orgId));
/**
* Returns the organization the dashboard has selected: the `organizations.current` topic on a
* message bus, or the `_context` URL param in a Comlink dashboard.
* @public
*/
function getDashboardOrganizationId(instance) {
	if (!getDashboardMessageBus(instance)) return getComlinkOrganizationId(instance);
	let organization = getTopicState(instance, "organizations.current"), observable = organization.observable.pipe((0, import_cjs.map)((value) => value?.id), (0, import_cjs.distinctUntilChanged)());
	return {
		subscribe: (onStoreChanged) => {
			let subscription = observable.pipe((0, import_cjs.skip)(1)).subscribe({
				next: () => onStoreChanged?.(),
				error: () => onStoreChanged?.()
			});
			return () => subscription.unsubscribe();
		},
		getCurrent: () => organization.getCurrent()?.id,
		observable
	};
}
//#endregion
//#region node_modules/groq-js/dist/shared-C7P2VCv4.js
function escapeRegExp(string) {
	return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function pathRegExp(pattern) {
	let re = [];
	for (let part of pattern.split(".")) part === "*" ? re.push("[^.]+") : part === "**" ? re.push(".*") : re.push(escapeRegExp(part));
	return RegExp(`^${re.join(".")}$`);
}
var Path$1 = class {
	pattern;
	patternRe;
	constructor(pattern) {
		this.pattern = pattern, this.patternRe = pathRegExp(pattern);
	}
	matches(str) {
		return this.patternRe.test(str);
	}
	toJSON() {
		return this.pattern;
	}
};
var RFC3339_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|([-+]\d{2}:\d{2}))$/;
function parseRFC3339(str) {
	return RFC3339_REGEX.test(str) ? new Date(str) : null;
}
function formatRFC3339(d) {
	let year = addLeadingZero(d.getUTCFullYear(), 4), month = addLeadingZero(d.getUTCMonth() + 1, 2), day = addLeadingZero(d.getUTCDate(), 2), hour = addLeadingZero(d.getUTCHours(), 2), minute = addLeadingZero(d.getUTCMinutes(), 2), second = addLeadingZero(d.getUTCSeconds(), 2), fractionalSecond = "", millis = d.getMilliseconds();
	return millis != 0 && (fractionalSecond = `.${addLeadingZero(millis, 3)}`), `${year}-${month}-${day}T${hour}:${minute}:${second}${fractionalSecond}Z`;
}
function addLeadingZero(num, targetLength) {
	let str = num.toString();
	for (; str.length < targetLength;) str = `0${str}`;
	return str;
}
var StaticValue$1 = class {
	data;
	type;
	constructor(data, type) {
		this.data = data, this.type = type;
	}
	isArray() {
		return this.type === "array";
	}
	async get() {
		return this.data;
	}
	asStatic() {
		return this;
	}
	[Symbol.asyncIterator]() {
		if (Array.isArray(this.data)) return (function* (data) {
			for (let element of data) yield fromJS(element);
		})(this.data);
		throw Error(`Cannot iterate over: ${this.type}`);
	}
};
var NULL_VALUE = new StaticValue$1(null, "null");
var TRUE_VALUE = new StaticValue$1(!0, "boolean");
var FALSE_VALUE = new StaticValue$1(!1, "boolean");
var DateTime$1 = class DateTime$1 {
	date;
	constructor(date) {
		this.date = date;
	}
	static parseToValue(str) {
		let date = parseRFC3339(str);
		return date ? new StaticValue$1(new DateTime$1(date), "datetime") : NULL_VALUE;
	}
	equals(other) {
		return this.date.getTime() == other.date.getTime();
	}
	add(secs) {
		let copy = new Date(this.date.getTime());
		return copy.setTime(copy.getTime() + secs * 1e3), new DateTime$1(copy);
	}
	difference(other) {
		return (this.date.getTime() - other.date.getTime()) / 1e3;
	}
	compareTo(other) {
		return this.date.getTime() - other.date.getTime();
	}
	toString() {
		return formatRFC3339(this.date);
	}
	toJSON() {
		return this.toString();
	}
};
function fromNumber(num) {
	return Number.isFinite(num) ? new StaticValue$1(num, "number") : NULL_VALUE;
}
function fromString(str) {
	return new StaticValue$1(str, "string");
}
function fromDateTime(dt) {
	return new StaticValue$1(dt, "datetime");
}
function fromPath(path) {
	return new StaticValue$1(path, "path");
}
function isIterator(obj) {
	return obj && typeof obj.next == "function";
}
function fromArray(val) {
	return new StaticValue$1(val, "array");
}
function fromJS(val) {
	return isIterator(val) ? new StreamValue$1(async function* () {
		for await (let value of val) yield fromJS(value);
	}) : val == null ? NULL_VALUE : new StaticValue$1(val, getType(val));
}
/**
* Returns the type of the value.
*/
function getType(data) {
	return data == null ? "null" : Array.isArray(data) ? "array" : data instanceof Path$1 ? "path" : data instanceof DateTime$1 ? "datetime" : typeof data;
}
var StreamValue$1 = class {
	type = "stream";
	generator;
	ticker;
	isDone;
	data;
	constructor(generator) {
		this.generator = generator, this.ticker = null, this.isDone = !1, this.data = [];
	}
	isArray() {
		return !0;
	}
	async get() {
		let result = [];
		for await (let value of this) result.push(await value.get());
		return result;
	}
	async asStatic() {
		return new StaticValue$1(await this.get(), "array");
	}
	async *[Symbol.asyncIterator]() {
		let i = 0;
		for (;;) {
			for (; i < this.data.length; i++) yield this.data[i];
			if (this.isDone) return;
			await this._nextTick();
		}
	}
	_nextTick() {
		if (this.ticker) return this.ticker;
		let currentResolver, currentRejector, setupTicker = () => {
			this.ticker = new Promise((resolve, reject) => {
				currentResolver = resolve, currentRejector = reject;
			});
		}, tick = () => {
			currentResolver(), setupTicker();
		};
		return setupTicker(), (async () => {
			try {
				for await (let value of this.generator()) this.data.push(value), tick();
				this.isDone = !0, tick();
			} catch (error) {
				currentRejector(error);
			}
		})(), this.ticker;
	}
};
function isSelectorNode$1(node) {
	return [
		"AccessAttribute",
		"SelectorFuncCall",
		"Group",
		"Tuple",
		"ArrayCoerce",
		"Filter",
		"SelectorNested"
	].includes(node.type);
}
function isSelectorNested$1(node) {
	return [
		"AccessAttribute",
		"ArrayCoerce",
		"Filter",
		"Group",
		"Tuple",
		"SelectorNested"
	].includes(node.type);
}
var CHARS = /([^!@#$%^&*(),\\/?";:{}|[\]+<>\s-])+/g;
var CHARS_WITH_WILDCARD = /([^!@#$%^&(),\\/?";:{}|[\]+<>\s-])+/g;
var EDGE_CHARS = /(\b\.+|\.+\b)/g;
function matchText(tokens, patterns) {
	return tokens.length === 0 || patterns.length === 0 ? !1 : patterns.every((pattern) => pattern(tokens));
}
function matchTokenize(text) {
	return text.replace(EDGE_CHARS, "").match(CHARS) || [];
}
function matchAnalyzePattern(text) {
	return matchPatternRegex(text).map((re) => (tokens) => tokens.some((token) => re.test(token)));
}
function matchPatternRegex(text) {
	return (text.replace(EDGE_CHARS, "").match(CHARS_WITH_WILDCARD) || []).map((term) => RegExp(`^${term.slice(0, 1024).replace(/\*/g, ".*")}$`, "i"));
}
function gatherText(value, flatMap) {
	if (value.type === "string") return {
		parts: flatMap(value.data),
		success: !0
	};
	if (value.type === "array") {
		let success = !0, parts = [];
		for (let part of value.data) typeof part == "string" ? parts.push(...flatMap(part)) : success = !1;
		return {
			parts,
			success
		};
	}
	return value.type === "stream" ? (async () => {
		let success = !0, parts = [];
		for await (let part of value) part.type === "string" ? parts.push(...flatMap(part.data)) : success = !1;
		return {
			parts,
			success
		};
	})() : {
		parts: [],
		success: !1
	};
}
function canConstantEvaluate(node) {
	switch (node.type) {
		case "Group": return canConstantEvaluate(node.base);
		case "Value":
		case "Parameter": return !0;
		case "Pos":
		case "Neg": return canConstantEvaluate(node.base);
		case "OpCall": switch (node.op) {
			case "+":
			case "-":
			case "*":
			case "/":
			case "%":
			case "**": return canConstantEvaluate(node.left) && canConstantEvaluate(node.right);
			default: return !1;
		}
		default: return !1;
	}
}
function tryConstantEvaluate(node) {
	return canConstantEvaluate(node) ? constantEvaluate(node) : null;
}
function isRecord(val) {
	return val.constructor === Object || val.constructor === void 0;
}
/**
* Converts a plain JS value to a static GROQ value.
* Only handles types that can appear in Value nodes (no iterators/streams).
*/
function staticFromJS(val) {
	return val == null ? NULL_VALUE : typeof val == "boolean" ? val ? TRUE_VALUE : FALSE_VALUE : typeof val == "number" ? fromNumber(val) : typeof val == "string" ? fromString(val) : Array.isArray(val) ? fromArray(val) : typeof val == "object" && isRecord(val) ? new StaticValue$1(val, "object") : NULL_VALUE;
}
function constantEvaluate(node) {
	switch (node.type) {
		case "Value": return staticFromJS(node.value);
		case "Parameter": return NULL_VALUE;
		case "Group": return constantEvaluate(node.base);
		case "Pos": {
			let base = constantEvaluate(node.base);
			return base.type === "number" ? fromNumber(base.data) : NULL_VALUE;
		}
		case "Neg": {
			let base = constantEvaluate(node.base);
			return base.type === "number" ? fromNumber(-base.data) : NULL_VALUE;
		}
		case "OpCall": {
			let left = constantEvaluate(node.left), right = constantEvaluate(node.right);
			switch (node.op) {
				case "+": return left.type === "number" && right.type === "number" ? fromNumber(left.data + right.data) : left.type === "string" && right.type === "string" ? fromString(left.data + right.data) : left.type === "array" && right.type === "array" ? fromArray(left.data.concat(right.data)) : left.type === "object" && right.type === "object" ? new StaticValue$1({
					...left.data,
					...right.data
				}, "object") : NULL_VALUE;
				case "-": return left.type === "number" && right.type === "number" ? fromNumber(left.data - right.data) : NULL_VALUE;
				case "*": return left.type === "number" && right.type === "number" ? fromNumber(left.data * right.data) : NULL_VALUE;
				case "/": return left.type === "number" && right.type === "number" ? fromNumber(left.data / right.data) : NULL_VALUE;
				case "%": return left.type === "number" && right.type === "number" ? fromNumber(left.data % right.data) : NULL_VALUE;
				case "**": return left.type === "number" && right.type === "number" ? fromNumber(left.data ** +right.data) : NULL_VALUE;
				default: return NULL_VALUE;
			}
		}
		default: return NULL_VALUE;
	}
}
/**
* Registry of all built-in GROQ functions and their metadata, organized by namespace.
* The parser uses this to validate function calls without importing the evaluator.
*/
var namespaceRegistry = {
	global: {
		anywhere: { arity: 1 },
		coalesce: {},
		count: { arity: 1 },
		dateTime: { arity: 1 },
		defined: { arity: 1 },
		identity: { arity: 0 },
		length: { arity: 1 },
		path: { arity: 1 },
		string: { arity: 1 },
		references: { arity: (c) => c >= 1 },
		round: { arity: (count) => count >= 1 && count <= 2 },
		now: { arity: 0 },
		boost: { arity: 2 },
		lower: { arity: 1 },
		upper: { arity: 1 }
	},
	string: {
		lower: { arity: 1 },
		upper: { arity: 1 },
		split: { arity: 2 },
		startsWith: { arity: 2 }
	},
	array: {
		join: { arity: 2 },
		compact: { arity: 1 },
		unique: { arity: 1 },
		intersects: { arity: 2 }
	},
	pt: { text: { arity: 1 } },
	delta: {
		operation: {},
		changedAny: {
			arity: 1,
			mode: "delta"
		},
		changedOnly: {
			arity: 1,
			mode: "delta"
		}
	},
	diff: {
		changedAny: { arity: 3 },
		changedOnly: { arity: 3 }
	},
	media: { aspect: { arity: 2 } },
	sanity: {
		projectId: {},
		dataset: {},
		versionOf: { arity: 1 },
		partOfRelease: { arity: 1 }
	},
	math: {
		min: { arity: 1 },
		max: { arity: 1 },
		sum: { arity: 1 },
		avg: { arity: 1 }
	},
	dateTime: { now: { arity: 0 } },
	releases: { all: { arity: 0 } },
	text: {
		query: { arity: 1 },
		semanticSimilarity: { arity: 1 }
	},
	geo: {
		latLng: {},
		contains: {},
		intersects: {},
		distance: {}
	},
	documents: {
		get: {},
		incomingRefCount: {},
		incomingGlobalDocumentReferenceCount: {}
	},
	user: { attributes: {} }
};
var pipeFunctionRegistry = {
	order: { arity: (count) => count >= 1 },
	score: { arity: (count) => count >= 1 }
};
//#endregion
//#region node_modules/groq-js/dist/evaluator-Cjkvq48Q.js
function isEqual(a, b) {
	return a.type === "string" && b.type === "string" || a.type === "boolean" && b.type === "boolean" || a.type === "null" && b.type === "null" || a.type === "number" && b.type === "number" ? a.data === b.data : a.type === "datetime" && b.type === "datetime" && a.data.equals(b.data);
}
function deepEqual(a, b) {
	if (a === null || b === null) return a === b;
	let typeOfA = typeof a, typeOfB = typeof b;
	if (typeOfA === "undefined" && typeOfB === "undefined") return !0;
	if (typeOfA === "function" && typeOfB === "function") return a === b;
	if (typeOfA === "object" && typeOfB === "object") {
		let keysOfA = Object.keys(a), keysOfB = Object.keys(b);
		if (keysOfA.length !== keysOfB.length) return !1;
		for (let key of keysOfA) if (!deepEqual(a[key], b[key])) return !1;
		return !0;
	}
	return a === b;
}
var array = {};
array.join = mappedExecutor((args) => args, (_, arr, sep) => {
	if (arr.type !== "array" || sep.type !== "string") return NULL_VALUE;
	let buf = "", needSep = !1;
	for (let elem of arr.data) {
		switch (needSep && (buf += sep.data), getType(elem)) {
			case "number":
			case "string":
			case "boolean":
			case "datetime":
				buf += `${elem}`;
				break;
			default: return NULL_VALUE;
		}
		needSep = !0;
	}
	return fromString(buf);
}), array.compact = arrayExecutor(([array]) => ({ array }), function* (_, item) {
	item !== null && (yield item);
}), array.unique = arrayExecutor((args) => ({
	array: args[0],
	state: /* @__PURE__ */ new Set()
}), function* (_node, iter, _inner, added) {
	switch (getType(iter)) {
		case "number":
		case "string":
		case "boolean":
		case "datetime":
			added.has(iter) || (added.add(iter), yield iter);
			break;
		default: yield iter;
	}
}), array.intersects = mappedExecutor((args) => args, (_, arr1, arr2) => {
	if (arr1.type !== "array" || arr2.type !== "array") return NULL_VALUE;
	for (let v1 of arr1.data) for (let v2 of arr2.data) if (isEqual(fromJS(v1), fromJS(v2))) return TRUE_VALUE;
	return FALSE_VALUE;
});
var dateTime = {};
dateTime.now = constantExecutor((_, scope) => fromDateTime(new DateTime$1(scope.context.timestamp)));
async function valueAtPath(arg, keyPath) {
	function tryAccessor(arg, accessor) {
		try {
			return arg[accessor];
		} catch {
			return;
		}
	}
	let current = await arg.get();
	for (let part of keyPath) if (current = tryAccessor(current, part), !current) break;
	return current;
}
function startsWith(keyPath, prefix) {
	return prefix.every((item, index) => keyPath[index] === item);
}
async function* diffKeyPaths(before, after) {
	let currPaths = [[]];
	for (; currPaths.length > 0;) {
		let currPath = currPaths.shift() || [], b = fromJS(await valueAtPath(before, currPath)), a = fromJS(await valueAtPath(after, currPath));
		if (a.type !== b.type) yield currPath;
		else if (a.type === "string" && b.type === "string" || a.type === "boolean" && b.type === "boolean" || a.type === "null" && b.type === "null" || a.type === "number" && b.type === "number") a.data !== b.data && (yield currPath);
		else if (a.type === "datetime" && b.type === "datetime") a.data.equals(b.data) || (yield currPath);
		else if (a.type === "object" && b.type === "object") {
			if (!deepEqual(a.data, b.data)) {
				let aKeys = Object.keys(a.data), bKeys = Object.keys(b.data);
				new Set(aKeys.concat(bKeys)).forEach((key) => {
					currPaths.push([...currPath, key]);
				});
			}
		} else if (a.type === "array" && b.type === "array") {
			if (a.data.length !== b.data.length) yield currPath;
			else if (!deepEqual(a.data, b.data)) for (let i = 0; i < b.data.length; i++) currPaths.push([...currPath, i]);
		} else if (a.type === "stream" && b.type === "stream") {
			let arrayA = await a.get(), arrayB = await b.get();
			if (arrayA.length !== arrayB.length) yield currPath;
			else if (!deepEqual(arrayA, arrayB)) for (let i = 0; i < arrayB.length; i++) currPaths.push([...currPath, i]);
		}
	}
}
async function evaluateSelector(node, value, scope) {
	switch (node.type) {
		case "Group": return await evaluateSelector(node.base, value, scope);
		case "Tuple":
			let tuplePaths = [];
			for (let member of node.members) {
				let memberPaths = await evaluateSelector(member, value, scope);
				tuplePaths.push(...memberPaths);
			}
			return tuplePaths;
		case "AccessAttribute": return node.base ? (await evaluateSelector(node.base, value, scope)).map((path) => [...path, node.name]) : [[node.name]];
		case "ArrayCoerce": {
			let paths = await evaluateSelector(node.base, value, scope), arrayPaths = [];
			for (let keyPath of paths) {
				let innerValue = await valueAtPath(value, keyPath);
				if (Array.isArray(innerValue)) for (let i = 0; i < innerValue.length; i++) arrayPaths.push([...keyPath, i]);
			}
			return arrayPaths;
		}
		case "Filter": {
			let paths = await evaluateSelector(node.base, value, scope), filter = {
				...node,
				base: { type: "This" }
			}, arrayPaths = [];
			for (let keyPath of paths) {
				let innerValue = await valueAtPath(value, keyPath);
				if (Array.isArray(innerValue)) for (let i = 0; i < innerValue.length; i++) {
					let item = innerValue[i];
					(await (await evaluate(filter, scope.createNested(fromJS([item])))).get()).length > 0 && arrayPaths.push([...keyPath, i]);
				}
			}
			return arrayPaths;
		}
		case "SelectorFuncCall": return anywhere(node.arg, scope.createHidden(value));
		case "SelectorNested": {
			let { base, nested: expr } = node, paths = await evaluateSelector(base, value, scope), nestedPaths = [];
			for (let keyPath of paths) {
				let innerValue = await valueAtPath(value, keyPath);
				switch (expr.type) {
					case "AccessAttribute":
					case "ArrayCoerce":
					case "Filter":
						let accessPaths = await evaluateSelector(expr, fromJS(innerValue), scope);
						for (let i = 0; i < accessPaths.length; i++) nestedPaths.push([...keyPath, ...accessPaths[i]]);
						break;
					case "Group":
						let innerResult = await evaluateSelector(expr.base, fromJS(innerValue), scope);
						for (let innerKeyPath of innerResult) nestedPaths.push([...keyPath, ...innerKeyPath]);
						break;
					case "Tuple": for (let inner of expr.members) {
						let innerResult = await evaluateSelector(inner, fromJS(innerValue), scope);
						for (let innerKeyPath of innerResult) nestedPaths.push([...keyPath, ...innerKeyPath]);
					}
				}
			}
			return nestedPaths;
		}
	}
}
async function anywhere(expr, scope, base = []) {
	let value = scope.value, pathList = [];
	if (value.isArray()) {
		let arr = await value.get();
		for (let i = 0; i < arr.length; i++) {
			let subPaths = await anywhere(expr, scope.createHidden(fromJS(arr[i])), [...base, i]);
			pathList.push(...subPaths);
		}
	} else if (value.type === "object") {
		let result = await evaluate(expr, scope);
		result.type === "boolean" && result.data === !0 && pathList.push(base);
		for (let key of Object.keys(value.data)) {
			let subPaths = await anywhere(expr, scope.createHidden(fromJS(value.data[key])), [...base, key]);
			pathList.push(...subPaths);
		}
	}
	return pathList;
}
async function changedAny(before, after, selector, scope) {
	let beforeSelectorScope = scope.createHidden(before), beforePaths = await evaluateSelector(selector, beforeSelectorScope.value, beforeSelectorScope), afterSelectorScope = scope.createHidden(after), afterPaths = await evaluateSelector(selector, afterSelectorScope.value, afterSelectorScope);
	if (beforePaths.length !== afterPaths.length) return TRUE_VALUE;
	for (let path of beforePaths) {
		for (let i = 0; i < path.length; i++) if (typeof path[i] == "number") {
			let slice = path.slice(0, i), beforeArr = await valueAtPath(before, slice), afterArr = await valueAtPath(after, slice);
			if (!Array.isArray(beforeArr) || !Array.isArray(afterArr) || beforeArr.length !== afterArr.length) return TRUE_VALUE;
		}
		if (!deepEqual(await valueAtPath(before, path), await valueAtPath(after, path))) return TRUE_VALUE;
	}
	return FALSE_VALUE;
}
async function changedOnly(before, after, selector, scope) {
	let beforeSelectorScope = scope.createHidden(before), selectedPaths = await evaluateSelector(selector, beforeSelectorScope.value, beforeSelectorScope);
	for await (let diffPath of diffKeyPaths(before, after)) {
		let found = !1;
		for (let selectedPath of selectedPaths) if (startsWith(diffPath, selectedPath)) {
			found = !0;
			break;
		}
		if (!found) return FALSE_VALUE;
	}
	return TRUE_VALUE;
}
var diff = {};
diff.changedAny = asyncOnlyExecutor(async (args, scope) => {
	let lhs = args[0], rhs = args[1], selector = args[2];
	if (!isSelectorNode$1(selector)) throw Error("changedAny third argument must be a selector");
	return changedAny(await executeAsync(lhs, scope), await executeAsync(rhs, scope), selector, scope);
}), diff.changedOnly = asyncOnlyExecutor(async (args, scope) => {
	let lhs = args[0], rhs = args[1], selector = args[2];
	if (!isSelectorNode$1(selector)) throw Error("changedOnly third argument must be a selector");
	return changedOnly(await executeAsync(lhs, scope), await executeAsync(rhs, scope), selector, scope);
});
var delta = {};
delta.operation = constantExecutor((_, scope) => {
	let hasBefore = scope.context.before !== null, hasAfter = scope.context.after !== null;
	return hasBefore && hasAfter ? fromString("update") : hasAfter ? fromString("create") : hasBefore ? fromString("delete") : NULL_VALUE;
}), delta.changedAny = asyncOnlyExecutor(async (args, scope) => {
	let before = scope.context.before || NULL_VALUE, after = scope.context.after || NULL_VALUE, selector = args[0];
	if (!isSelectorNode$1(selector)) throw Error("changedAny first argument must be a selector");
	return changedAny(before, after, selector, scope);
}), delta.changedOnly = asyncOnlyExecutor(async (args, scope) => {
	let before = scope.context.before || NULL_VALUE, after = scope.context.after || NULL_VALUE, selector = args[0];
	if (!isSelectorNode$1(selector)) throw Error("changedOnly first argument must be a selector");
	return changedOnly(before, after, selector, scope);
});
var documents = {};
documents.get = constantExecutor(() => {
	throw Error("not implemented");
}), documents.incomingRefCount = constantExecutor(() => {
	throw Error("not implemented");
}), documents.incomingGlobalDocumentReferenceCount = constantExecutor(() => {
	throw Error("not implemented");
});
var geo = {};
geo.latLng = constantExecutor(() => {
	throw Error("not implemented");
}), geo.contains = constantExecutor(() => {
	throw Error("not implemented");
}), geo.intersects = constantExecutor(() => {
	throw Error("not implemented");
}), geo.distance = constantExecutor(() => {
	throw Error("not implemented");
});
var string = {};
string.lower = mappedExecutor((args) => args, (_, value) => value.type === "string" ? fromString(value.data.toLowerCase()) : NULL_VALUE), string.upper = mappedExecutor((args) => args, (_, value) => value.type === "string" ? fromString(value.data.toUpperCase()) : NULL_VALUE), string.split = mappedExecutor((args) => args, (_, str, sep) => str.type !== "string" || sep.type !== "string" ? NULL_VALUE : str.data.length === 0 ? fromArray([]) : sep.data.length === 0 ? fromArray(Array.from(str.data)) : fromArray(str.data.split(sep.data))), string.startsWith = mappedExecutor((args) => args, (_, str, prefix) => str.type !== "string" || prefix.type !== "string" ? NULL_VALUE : str.data.startsWith(prefix.data) ? TRUE_VALUE : FALSE_VALUE);
var _global = {};
_global.anywhere = constantExecutor(() => {
	throw Error("not implemented");
}), _global.coalesce = {
	async executeAsync(args, scope) {
		for (let arg of args) {
			let value = await executeAsync(arg, scope);
			if (value.type !== "null") return value;
		}
		return NULL_VALUE;
	},
	executeSync(args, scope) {
		for (let arg of args) {
			let value = executeSync(arg, scope);
			if (value.type !== "null") return value;
		}
		return NULL_VALUE;
	}
}, _global.count = arrayReducerExecutor((args) => ({ array: args[0] }), () => 0, (_, count) => count + 1, fromNumber), _global.dateTime = mappedExecutor((args) => args, (_, val) => val.type === "datetime" ? val : val.type === "string" ? DateTime$1.parseToValue(val.data) : NULL_VALUE), _global.defined = mappedExecutor((args) => args, (_, inner) => inner.type === "null" ? FALSE_VALUE : TRUE_VALUE), _global.identity = constantExecutor((_args, scope) => fromString(scope.context.identity)), _global.length = mappedExecutor((args) => args, (_, inner) => inner.type === "string" ? fromNumber(countUTF8(inner.data)) : inner.type === "array" ? fromNumber(inner.data.length) : NULL_VALUE), _global.path = mappedExecutor((args) => args, (_, inner) => inner.type === "string" ? fromPath(new Path$1(inner.data)) : NULL_VALUE), _global.string = mappedExecutor((args) => args, (_, value) => {
	switch (value.type) {
		case "number":
		case "string":
		case "boolean":
		case "datetime": return fromString(`${value.data}`);
		default: return NULL_VALUE;
	}
}), _global.references = mappedExecutor((args) => [{ type: "This" }, ...args], (_, scopeValue, ...args) => {
	let pathSet = /* @__PURE__ */ new Set();
	for (let path of args) if (path.type === "string") pathSet.add(path.data);
	else if (path.type === "array") for (let elem of path.data) typeof elem == "string" && pathSet.add(elem);
	return pathSet.size === 0 ? FALSE_VALUE : hasReference(scopeValue, pathSet) ? TRUE_VALUE : FALSE_VALUE;
}), _global.round = mappedExecutor((args) => args, (_, value, precValue) => {
	if (value.type !== "number") return NULL_VALUE;
	let num = value.data, prec = 0;
	if (precValue) {
		if (precValue.type !== "number" || precValue.data < 0 || !Number.isInteger(precValue.data)) return NULL_VALUE;
		prec = precValue.data;
	}
	return fromNumber(prec === 0 ? num < 0 ? -Math.round(-num) : Math.round(num) : Number(num.toFixed(prec)));
}), _global.now = constantExecutor((_args, scope) => fromString(scope.context.timestamp.toISOString())), _global.boost = constantExecutor(() => {
	throw Error("unexpected boost call");
}), _global.lower = string.lower, _global.upper = string.upper;
function countUTF8(str) {
	let count = 0;
	for (let i = 0; i < str.length; i++) {
		let code = str.charCodeAt(i);
		code >= 55296 && code <= 56319 || count++;
	}
	return count;
}
function hasReference(value, pathSet) {
	switch (getType(value)) {
		case "array":
			for (let v of value) if (hasReference(v, pathSet)) return !0;
			break;
		case "object":
			if (value._ref) return pathSet.has(value._ref);
			for (let v of Object.values(value)) if (hasReference(v, pathSet)) return !0;
	}
	return !1;
}
var math = {};
math.min = arrayReducerExecutor((args) => ({ array: args[0] }), () => void 0, (_, n, item) => item === null ? n : typeof item == "number" ? n === void 0 || item < n ? item : n : STOP_ITERATOR, (n) => n === void 0 ? NULL_VALUE : fromNumber(n)), math.max = arrayReducerExecutor((args) => ({ array: args[0] }), () => void 0, (_, n, item) => item === null ? n : typeof item == "number" ? n === void 0 || item > n ? item : n : STOP_ITERATOR, (n) => n === void 0 ? NULL_VALUE : fromNumber(n)), math.sum = arrayReducerExecutor((args) => ({ array: args[0] }), () => 0, (_, n, item) => item === null ? n : typeof item == "number" ? n + item : STOP_ITERATOR, fromNumber), math.avg = arrayReducerExecutor((args) => ({ array: args[0] }), () => ({
	count: 0,
	sum: 0
}), (_, { count, sum }, item) => item === null ? {
	count,
	sum
} : typeof item == "number" ? {
	count: count + 1,
	sum: sum + item
} : STOP_ITERATOR, ({ count, sum }) => count === 0 ? NULL_VALUE : fromNumber(sum / count));
var media = {};
media.aspect = constantExecutor(() => {
	throw Error("not implemented");
});
function portableTextContent(value) {
	if (value.type === "object") return blockText(value.data);
	if (value.type === "array") {
		let texts = arrayText(value.data);
		if (texts.length > 0) return texts.join("\n\n");
	}
	return null;
}
function arrayText(value, result = []) {
	for (let block of value) if (Array.isArray(block)) arrayText(block, result);
	else if (typeof block == "object" && block) {
		let text = blockText(block);
		text !== null && result.push(text);
	}
	return result;
}
function blockText(obj) {
	if (typeof obj._type != "string") return null;
	let children = obj.children;
	if (!Array.isArray(children)) return null;
	let result = "";
	for (let child of children) child && typeof child == "object" && typeof child._type == "string" && child._type === "span" && typeof child.text == "string" && (result += child.text);
	return result;
}
var pt = {};
pt.text = mappedExecutor((args) => args, (_, value) => {
	let text = portableTextContent(value);
	return text === null ? NULL_VALUE : fromString(text);
});
var releases = {};
releases.all = arrayExecutor(() => ({ array: { type: "Everything" } }), function* (_, value) {
	typeof value == "object" && value && "_type" in value && value._type === "system.release" && (yield value);
});
var sanity = {};
sanity.projectId = constantExecutor((_, scope) => scope.context.sanity ? fromString(scope.context.sanity.projectId) : NULL_VALUE), sanity.dataset = constantExecutor((_, scope) => scope.context.sanity ? fromString(scope.context.sanity.dataset) : NULL_VALUE), sanity.versionOf = mappedExecutor(([value]) => [value, { type: "This" }], (_, value, val) => {
	if (value.type !== "string") return NULL_VALUE;
	let baseId = value.data;
	if (val.type !== "object" || typeof val.data._id != "string") return NULL_VALUE;
	if (val.data._id === baseId) return TRUE_VALUE;
	let components = val.data._id.split(".");
	return components.length >= 2 && components[0] === "drafts" && components.slice(1).join(".") === baseId || components.length >= 3 && components[0] === "versions" && components.slice(2).join(".") === baseId ? TRUE_VALUE : FALSE_VALUE;
}), sanity.partOfRelease = mappedExecutor((args) => [args[0], { type: "This" }], (_, value, val) => {
	if (value.type !== "string") return NULL_VALUE;
	let baseId = value.data;
	if (val.type !== "object" || typeof val.data._id != "string") return NULL_VALUE;
	let components = val.data._id.split(".");
	return components.length >= 3 && components[0] === "versions" && components[1] === baseId ? TRUE_VALUE : FALSE_VALUE;
});
/**
* Text query function - no-op implementation.
*
* groq-js has no search engine, but we provide this no-op implementation
* to avoid throwing errors when parsing queries that use text::query().
*/
var text = {};
text.query = constantExecutor(() => {
	throw Error("not implemented");
}), text.semanticSimilarity = constantExecutor(() => {
	throw Error("not implemented");
});
var user = {};
user.attributes = constantExecutor(() => {
	throw Error("not implemented");
});
var TYPE_ORDER = {
	datetime: 1,
	number: 2,
	string: 3,
	boolean: 4
};
function partialCompare(a, b) {
	let aType = getType(a);
	if (aType !== getType(b)) return null;
	switch (aType) {
		case "number":
		case "boolean": return a - b;
		case "string": return a < b ? -1 : +(a > b);
		case "datetime": return a.compareTo(b);
		default: return null;
	}
}
function totalCompare(a, b) {
	let aType = getType(a), bType = getType(b), aTypeOrder = TYPE_ORDER[aType] || 100, bTypeOrder = TYPE_ORDER[bType] || 100;
	if (aTypeOrder !== bTypeOrder) return aTypeOrder - bTypeOrder;
	let result = partialCompare(a, b);
	return result === null && (result = 0), result;
}
var Scope$1 = class Scope$1 {
	params;
	source;
	value;
	parent;
	context;
	isHidden = !1;
	constructor(params, source, value, context, parent) {
		this.params = params, this.source = source, this.value = value, this.context = context, this.parent = parent;
	}
	createNested(value) {
		return this.isHidden ? new Scope$1(this.params, this.source, value, this.context, this.parent) : new Scope$1(this.params, this.source, value, this.context, this);
	}
	createHidden(value) {
		let result = this.createNested(value);
		return result.isHidden = !0, result;
	}
};
async function evaluateScoreAsync(node, scope) {
	if (node.type === "OpCall" && node.op === "match") return evaluateMatchScoreAsync(node.left, node.right, scope);
	if (node.type === "FuncCall" && node.name === "boost") {
		let innerScore = await evaluateScoreAsync(node.args[0], scope), boost = await executeAsync(node.args[1], scope);
		return boost.type === "number" && innerScore > 0 ? innerScore + boost.data : 0;
	}
	switch (node.type) {
		case "Or": return await evaluateScoreAsync(node.left, scope) + await evaluateScoreAsync(node.right, scope);
		case "And": {
			let leftScore = await evaluateScoreAsync(node.left, scope), rightScore = await evaluateScoreAsync(node.right, scope);
			return leftScore === 0 || rightScore === 0 ? 0 : leftScore + rightScore;
		}
		default: {
			let res = await executeAsync(node, scope);
			return +(res.type === "boolean" && res.data === !0);
		}
	}
}
function evaluateScoreSync(node, scope) {
	if (node.type === "OpCall" && node.op === "match") return evaluateMatchScoreSync(node.left, node.right, scope);
	if (node.type === "FuncCall" && node.name === "boost") {
		let innerScore = evaluateScoreSync(node.args[0], scope), boost = executeSync(node.args[1], scope);
		return boost.type === "number" && innerScore > 0 ? innerScore + boost.data : 0;
	}
	switch (node.type) {
		case "Or": return evaluateScoreSync(node.left, scope) + evaluateScoreSync(node.right, scope);
		case "And": {
			let leftScore = evaluateScoreSync(node.left, scope), rightScore = evaluateScoreSync(node.right, scope);
			return leftScore === 0 || rightScore === 0 ? 0 : leftScore + rightScore;
		}
		default: {
			let res = executeSync(node, scope);
			return +(res.type === "boolean" && res.data === !0);
		}
	}
}
function evaluateMatchScoreSync(left, right, scope) {
	let result = processMatchScore(executeSync(left, scope), executeSync(right, scope));
	if (typeof result == "number") return result;
	throw Error("Found synchronous value in match()");
}
async function evaluateMatchScoreAsync(left, right, scope) {
	return processMatchScore(await executeAsync(left, scope), await executeAsync(right, scope));
}
function processMatchScore(text, pattern) {
	let tokens = gatherText(text, (part) => matchTokenize(part)), terms = gatherText(pattern, (part) => matchPatternRegex(part)), process = (tokens, terms) => {
		if (!terms.success || tokens.parts.length === 0 || terms.parts.length === 0) return 0;
		let score = 0;
		for (let re of terms.parts) {
			let freq = tokens.parts.reduce((c, token) => c + +!!re.test(token), 0);
			score += freq * 2.2 / (freq + 1.2);
		}
		return score;
	};
	return "then" in tokens || "then" in terms ? (async () => process(await tokens, await terms))() : process(tokens, terms);
}
function extractOrderArgs(args) {
	let mappers = [], directions = [];
	for (let mapper of args) {
		let direction = "asc";
		mapper.type === "Desc" ? (direction = "desc", mapper = mapper.base) : mapper.type === "Asc" && (mapper = mapper.base), mappers.push(mapper), directions.push(direction);
	}
	return {
		mappers,
		directions
	};
}
function sortArray(aux, directions) {
	return aux.sort((aTuple, bTuple) => {
		for (let i = 0; i < directions.length; i++) {
			let c = totalCompare(aTuple[i + 2], bTuple[i + 2]);
			if (directions[i] === "desc" && (c = -c), c !== 0) return c;
		}
		return aTuple[1] - bTuple[1];
	}), aux.map((v) => v[0]);
}
var pipeFunctions = {};
pipeFunctions.order = {
	executeSync({ base, args }, scope) {
		let { mappers, directions } = extractOrderArgs(args), aux = [], idx = 0, n = directions.length;
		for (let value of base.data) {
			let newScope = scope.createNested(fromJS(value)), tuple = [value, idx];
			for (let i = 0; i < n; i++) {
				let result = executeSync(mappers[i], newScope);
				tuple.push(result.data);
			}
			aux.push(tuple), idx++;
		}
		return fromArray(sortArray(aux, directions));
	},
	async executeAsync({ base, args }, scope) {
		let { mappers, directions } = extractOrderArgs(args), aux = [], idx = 0, n = directions.length;
		for await (let value of base) {
			let newScope = scope.createNested(value), tuple = [await value.get(), idx];
			for (let i = 0; i < n; i++) {
				let result = await executeAsync(mappers[i], newScope);
				tuple.push(await result.get());
			}
			aux.push(tuple), idx++;
		}
		return fromArray(sortArray(aux, directions));
	}
}, pipeFunctions.score = {
	async executeAsync({ base, args }, scope) {
		let unknown = [], scored = [];
		for await (let value of base) {
			if (value.type !== "object") {
				unknown.push(await value.get());
				continue;
			}
			let newScope = scope.createNested(value), valueScore = typeof value.data._score == "number" ? value.data._score : 0;
			for (let arg of args) valueScore += await evaluateScoreAsync(arg, newScope);
			let newObject = Object.assign({}, value.data, { _score: valueScore });
			scored.push(newObject);
		}
		return scored.sort((a, b) => b._score - a._score), fromJS(scored);
	},
	executeSync({ base, args }, scope) {
		let unknown = [], scored = [];
		for (let value of base.data) {
			if (getType(value) !== "object") {
				unknown.push(value);
				continue;
			}
			let valueObj = value, newScope = scope.createNested(fromJS(value)), valueScore = typeof valueObj._score == "number" ? valueObj._score : 0;
			for (let arg of args) valueScore += evaluateScoreSync(arg, newScope);
			let newObject = Object.assign({}, valueObj, { _score: valueScore });
			scored.push(newObject);
		}
		return scored.sort((a, b) => b._score - a._score), fromArray(scored);
	}
};
var namespaces = {
	global: _global,
	string,
	array,
	pt,
	delta,
	diff,
	media,
	sanity,
	math,
	dateTime,
	releases,
	text,
	geo,
	documents,
	user
};
var operators = {
	"==": function(left, right) {
		return isEqual(left, right) ? TRUE_VALUE : FALSE_VALUE;
	},
	"!=": function(left, right) {
		return isEqual(left, right) ? FALSE_VALUE : TRUE_VALUE;
	},
	">": function(left, right) {
		if (left.type === "stream" || right.type === "stream") return NULL_VALUE;
		let result = partialCompare(left.data, right.data);
		return result === null ? NULL_VALUE : result > 0 ? TRUE_VALUE : FALSE_VALUE;
	},
	">=": function(left, right) {
		if (left.type === "stream" || right.type === "stream") return NULL_VALUE;
		let result = partialCompare(left.data, right.data);
		return result === null ? NULL_VALUE : result >= 0 ? TRUE_VALUE : FALSE_VALUE;
	},
	"<": function(left, right) {
		if (left.type === "stream" || right.type === "stream") return NULL_VALUE;
		let result = partialCompare(left.data, right.data);
		return result === null ? NULL_VALUE : result < 0 ? TRUE_VALUE : FALSE_VALUE;
	},
	"<=": function(left, right) {
		if (left.type === "stream" || right.type === "stream") return NULL_VALUE;
		let result = partialCompare(left.data, right.data);
		return result === null ? NULL_VALUE : result <= 0 ? TRUE_VALUE : FALSE_VALUE;
	},
	in: function(left, right) {
		if (right.type === "path") return left.type === "string" ? right.data.matches(left.data) ? TRUE_VALUE : FALSE_VALUE : NULL_VALUE;
		if (right.type === "array") {
			for (let b of right.data) if (isEqual(left, fromJS(b))) return TRUE_VALUE;
			return FALSE_VALUE;
		}
		return right.type === "stream" ? (async () => {
			for await (let b of right) if (isEqual(left, b)) return TRUE_VALUE;
			return FALSE_VALUE;
		})() : NULL_VALUE;
	},
	match: function(left, right) {
		let tokens = gatherText(left, (part) => matchTokenize(part)), patterns = gatherText(right, (part) => matchAnalyzePattern(part)), process = (tokens, patterns) => patterns.success && matchText(tokens.parts, patterns.parts) ? TRUE_VALUE : FALSE_VALUE;
		return "then" in tokens || "then" in patterns ? (async () => process(await tokens, await patterns))() : process(tokens, patterns);
	},
	"+": function(left, right) {
		return left.type === "datetime" && right.type === "number" ? fromDateTime(left.data.add(right.data)) : left.type === "number" && right.type === "datetime" ? fromDateTime(right.data.add(left.data)) : left.type === "number" && right.type === "number" ? fromNumber(left.data + right.data) : left.type === "string" && right.type === "string" ? fromString(left.data + right.data) : left.type === "object" && right.type === "object" ? fromJS({
			...left.data,
			...right.data
		}) : left.type === "array" && right.type === "array" ? fromJS(left.data.concat(right.data)) : left.isArray() && right.isArray() ? new StreamValue$1(async function* () {
			for await (let val of left) yield val;
			for await (let val of right) yield val;
		}) : NULL_VALUE;
	},
	"-": function(left, right) {
		return left.type === "datetime" && right.type === "number" ? fromDateTime(left.data.add(-right.data)) : left.type === "datetime" && right.type === "datetime" ? fromNumber(left.data.difference(right.data)) : left.type === "number" && right.type === "number" ? fromNumber(left.data - right.data) : NULL_VALUE;
	},
	"*": numericOperator((a, b) => a * b),
	"/": numericOperator((a, b) => a / b),
	"%": numericOperator((a, b) => a % b),
	"**": numericOperator((a, b) => a ** +b)
};
function numericOperator(impl) {
	return function(left, right) {
		return left.type === "number" && right.type === "number" ? fromNumber(impl(left.data, right.data)) : NULL_VALUE;
	};
}
function evaluate(node, scope) {
	return executeAsync(node, scope);
}
function executeSync(node, scope) {
	return EXECUTORS[node.type].executeSync(node, scope);
}
function executeAsync(node, scope) {
	return EXECUTORS[node.type].executeAsync(node, scope);
}
/**
* Defines an executor which is only valid in `evaluateAsync`.
*
* @deprecated This is a temporary helper. Over time we want everything to be both sync and async.
**/
function asyncOnlyExecutor(executeAsync) {
	return {
		executeSync() {
			throw Error("executeSync not supported");
		},
		executeAsync
	};
}
function constantExecutor(fn) {
	return {
		executeSync(node, scope) {
			let value = fn(node, scope);
			if (value.type === "stream") throw Error("Stream encountered in evaluateSync");
			return value;
		},
		async executeAsync(node, scope) {
			return fn(node, scope);
		}
	};
}
function mappedExecutor(map, reduce) {
	return {
		executeSync(node, scope) {
			let value = reduce(node, ...map(node).map((node) => executeSync(node, scope)));
			if (value.type === "stream") throw Error("Stream/iterator not supported in synchronous mode");
			return value;
		},
		async executeAsync(node, scope) {
			let nodes = map(node);
			return reduce(node, ...await Promise.all(nodes.map((node) => executeAsync(node, scope).then((value) => value.asStatic()))));
		}
	};
}
var STOP_ITERATOR = Symbol();
/**
* An executor for procesing an array into a single value.
*
* @param map Returns a set of nodes which will be executed.
* @param init Called once to produce an internal state.
* @param reduce Called per item in the array.
* @param wrap Turns the state into a static value.
*/
function arrayReducerExecutor(map, init, reduce, wrap) {
	return {
		executeSync(node, scope) {
			let { array: arrayNode, args: argNodes = [] } = map(node), arr = executeSync(arrayNode, scope);
			if (arr.type !== "array") return NULL_VALUE;
			let args = argNodes.map((node) => executeSync(node, scope)), state = init(node, ...args);
			for (let item of arr.data) {
				let result = reduce(node, state, item, ...args);
				if (result === STOP_ITERATOR) return NULL_VALUE;
				state = result;
			}
			return wrap(state);
		},
		async executeAsync(node, scope) {
			let { array: arrayNode, args: argNodes = [] } = map(node), arr = await executeAsync(arrayNode, scope);
			if (arr.type !== "array" && arr.type !== "stream") return NULL_VALUE;
			let args = await Promise.all(argNodes.map((node) => executeAsync(node, scope).then((v) => v.asStatic()))), state = init(node, ...args);
			if (arr.type === "stream") for await (let item of arr) {
				let result = reduce(node, state, await item.get(), ...args);
				if (result === STOP_ITERATOR) return NULL_VALUE;
				state = result;
			}
			else for (let item of arr.data) {
				let result = reduce(node, state, item, ...args);
				if (result === STOP_ITERATOR) return NULL_VALUE;
				state = result;
			}
			return wrap(state);
		}
	};
}
/**
* An executor which processes an array and returns another array.
*/
function arrayExecutor(map, reduce, { hidden = !1 } = {}) {
	return {
		executeSync(node, scope) {
			let mapping = map(node), arr = executeSync(mapping.array, scope);
			if (arr.type !== "array") return NULL_VALUE;
			let result = [];
			for (let item of arr.data) {
				let inner;
				if (mapping.inner) {
					let newScope = hidden ? scope.createHidden(fromJS(item)) : scope.createNested(fromJS(item));
					inner = executeSync(mapping.inner, newScope).data;
				}
				for (let entry of reduce(node, item, inner, mapping.state)) result.push(entry);
			}
			return fromArray(result);
		},
		async executeAsync(node, scope) {
			let mapping = map(node), arr = await executeAsync(mapping.array, scope);
			return arr.isArray() ? new StreamValue$1(async function* () {
				for await (let item of arr) {
					let inner;
					if (mapping.inner) {
						let newScope = hidden ? scope.createHidden(item) : scope.createNested(item);
						inner = await (await executeAsync(mapping.inner, newScope)).get();
					}
					for (let entry of reduce(node, await item.get(), inner, mapping.state)) yield fromJS(entry);
				}
			}) : NULL_VALUE;
		}
	};
}
var EXECUTORS = {
	This: constantExecutor((_, scope) => scope.value),
	SelectorNested: constantExecutor(() => {
		throw Error("Unexpected node type: SelectorNested");
	}),
	SelectorFuncCall: constantExecutor(() => {
		throw Error("Unexpected node type: SelectorFuncCall");
	}),
	Everything: constantExecutor((_, scope) => scope.source),
	Parameter: constantExecutor(({ name }, scope) => fromJS(scope.params[name])),
	Context: constantExecutor(({ key }, scope) => {
		if (key === "before" || key === "after") return scope.context[key] || NULL_VALUE;
		throw Error(`unknown context key: ${key}`);
	}),
	Parent: constantExecutor(({ n }, scope) => {
		let current = scope;
		for (let i = 0; i < n; i++) {
			if (!current.parent) return NULL_VALUE;
			current = current.parent;
		}
		return current.value;
	}),
	OpCall: {
		async executeAsync({ op, left, right }, scope) {
			let func = operators[op];
			if (!func) throw Error(`Unknown operator: ${op}`);
			return func(await executeAsync(left, scope), await executeAsync(right, scope));
		},
		executeSync({ op, left, right }, scope) {
			let func = operators[op];
			if (!func) throw Error(`Unknown operator: ${op}`);
			let result = func(executeSync(left, scope), executeSync(right, scope));
			if ("then" in result || result.type === "stream") throw Error(`Operator ${op} not possible in evaluteSync`);
			return result;
		}
	},
	Select: {
		executeSync({ alternatives, fallback }, scope) {
			for (let alt of alternatives) {
				let altCond = executeSync(alt.condition, scope);
				if (altCond.type === "boolean" && altCond.data === !0) return executeSync(alt.value, scope);
			}
			return fallback ? executeSync(fallback, scope) : NULL_VALUE;
		},
		async executeAsync({ alternatives, fallback }, scope) {
			for (let alt of alternatives) {
				let altCond = await executeAsync(alt.condition, scope);
				if (altCond.type === "boolean" && altCond.data === !0) return executeAsync(alt.value, scope);
			}
			return fallback ? executeAsync(fallback, scope) : NULL_VALUE;
		}
	},
	InRange: mappedExecutor(({ base, left, right }) => [
		base,
		left,
		right
	], ({ isInclusive }, value, leftValue, rightValue) => {
		let leftCmp = partialCompare(value.data, leftValue.data);
		if (leftCmp === null) return NULL_VALUE;
		let rightCmp = partialCompare(value.data, rightValue.data);
		return rightCmp === null ? NULL_VALUE : isInclusive ? leftCmp >= 0 && rightCmp <= 0 ? TRUE_VALUE : FALSE_VALUE : leftCmp >= 0 && rightCmp < 0 ? TRUE_VALUE : FALSE_VALUE;
	}),
	Filter: arrayExecutor(({ base, expr }) => ({
		array: base,
		inner: expr
	}), function* (_, elem, inner) {
		inner === !0 && (yield elem);
	}),
	Projection: {
		executeSync({ base, expr }, scope) {
			let baseValue = executeSync(base, scope);
			return baseValue.type === "object" ? executeSync(expr, scope.createNested(baseValue)) : NULL_VALUE;
		},
		async executeAsync({ base, expr }, scope) {
			let baseValue = await executeAsync(base, scope);
			return baseValue.type === "object" ? executeAsync(expr, scope.createNested(baseValue)) : NULL_VALUE;
		}
	},
	FuncCall: {
		executeAsync({ namespace, name, args }, scope) {
			let func = namespaces[namespace]?.[name];
			if (!func) throw Error(`Unknown function: ${namespace}::${name}`);
			return func.executeAsync(args, scope);
		},
		executeSync({ namespace, name, args }, scope) {
			let func = namespaces[namespace]?.[name];
			if (!func) throw Error(`Unknown function: ${namespace}::${name}`);
			return func.executeSync(args, scope);
		}
	},
	PipeFuncCall: {
		async executeAsync({ name, base, args }, scope) {
			let func = pipeFunctions[name];
			if (!func) throw Error(`Unknown pipe function: ${name}`);
			let baseValue = await executeAsync(base, scope);
			return baseValue.type !== "stream" && baseValue.type !== "array" ? NULL_VALUE : func.executeAsync({
				base: baseValue,
				args
			}, scope);
		},
		executeSync({ name, base, args }, scope) {
			let func = pipeFunctions[name];
			if (!func) throw Error(`Unknown pipe function: ${name}`);
			let baseValue = executeSync(base, scope);
			return baseValue.type === "array" ? func.executeSync({
				base: baseValue,
				args
			}, scope) : NULL_VALUE;
		}
	},
	AccessAttribute: mappedExecutor(({ base }) => [base || { type: "This" }], ({ name }, value) => value.type === "object" && value.data.hasOwnProperty(name) ? fromJS(value.data[name]) : NULL_VALUE),
	AccessElement: mappedExecutor(({ base }) => [base], ({ index }, baseValue) => {
		if (baseValue.type !== "array") return NULL_VALUE;
		let data = baseValue.data;
		return fromJS(data[index < 0 ? index + data.length : index]);
	}),
	Slice: mappedExecutor(({ base }) => [base], ({ left, right, isInclusive }, baseValue) => {
		if (baseValue.type !== "array") return NULL_VALUE;
		let array = baseValue.data, leftIdx = left, rightIdx = right;
		return leftIdx < 0 && (leftIdx = array.length + leftIdx), rightIdx < 0 && (rightIdx = array.length + rightIdx), isInclusive && rightIdx++, leftIdx < 0 && (leftIdx = 0), rightIdx < 0 && (rightIdx = 0), fromArray(array.slice(leftIdx, rightIdx));
	}),
	Deref: {
		executeSync({ base }, scope) {
			let value = executeSync(base, scope);
			if (value.type !== "object") return NULL_VALUE;
			let id = value.data._ref;
			if (typeof id != "string") return NULL_VALUE;
			if (scope.context.dereference) {
				let value = scope.context.dereference({ _ref: id });
				if (value && typeof value == "object" && "then" in value) throw Error("Dereference returned promise in synchronous mode");
				return fromJS(value);
			}
			if (scope.source.type !== "array") return NULL_VALUE;
			for (let doc of scope.source.data) if (doc && typeof doc == "object" && "_id" in doc && id === doc._id) return fromJS(doc);
			return NULL_VALUE;
		},
		async executeAsync({ base }, scope) {
			let value = await executeAsync(base, scope);
			if (!scope.source.isArray() || value.type !== "object") return NULL_VALUE;
			let id = value.data._ref;
			if (typeof id != "string") return NULL_VALUE;
			if (scope.context.dereference) return fromJS(await scope.context.dereference({ _ref: id }));
			for await (let doc of scope.source) if (doc.type === "object" && id === doc.data._id) return doc;
			return NULL_VALUE;
		}
	},
	Value: constantExecutor(({ value }) => fromJS(value)),
	Group: {
		executeSync({ base }, scope) {
			return executeSync(base, scope);
		},
		executeAsync({ base }, scope) {
			return executeAsync(base, scope);
		}
	},
	Object: {
		executeSync({ attributes }, scope) {
			let result = {};
			for (let attr of attributes) {
				let attrType = attr.type;
				switch (attr.type) {
					case "ObjectAttributeValue": {
						let value = executeSync(attr.value, scope);
						result[attr.name] = value.data;
						break;
					}
					case "ObjectConditionalSplat": {
						let cond = executeSync(attr.condition, scope);
						if (cond.type !== "boolean" || cond.data === !1) continue;
						let value = executeSync(attr.value, scope);
						value.type === "object" && Object.assign(result, value.data);
						break;
					}
					case "ObjectSplat": {
						let value = executeSync(attr.value, scope);
						value.type === "object" && Object.assign(result, value.data);
						break;
					}
					default: throw Error(`Unknown node type: ${attrType}`);
				}
			}
			return fromJS(result);
		},
		async executeAsync({ attributes }, scope) {
			let result = {};
			for (let attr of attributes) {
				let attrType = attr.type;
				switch (attr.type) {
					case "ObjectAttributeValue": {
						let value = await executeAsync(attr.value, scope);
						result[attr.name] = await value.get();
						break;
					}
					case "ObjectConditionalSplat": {
						let cond = await executeAsync(attr.condition, scope);
						if (cond.type !== "boolean" || cond.data === !1) continue;
						let value = await executeAsync(attr.value, scope);
						value.type === "object" && Object.assign(result, value.data);
						break;
					}
					case "ObjectSplat": {
						let value = await executeAsync(attr.value, scope);
						value.type === "object" && Object.assign(result, value.data);
						break;
					}
					default: throw Error(`Unknown node type: ${attrType}`);
				}
			}
			return fromJS(result);
		}
	},
	Array: {
		executeSync({ elements }, scope) {
			let result = [];
			for (let element of elements) {
				let value = executeSync(element.value, scope);
				if (element.isSplat) {
					if (value.type === "array") for (let v of value.data) result.push(v);
				} else result.push(value.data);
			}
			return fromArray(result);
		},
		async executeAsync({ elements }, scope) {
			return new StreamValue$1(async function* () {
				for (let element of elements) {
					let value = await executeAsync(element.value, scope);
					if (element.isSplat) {
						if (value.isArray()) for await (let v of value) yield v;
					} else yield value;
				}
			});
		}
	},
	Tuple: constantExecutor(() => {
		throw Error("tuples can not be evaluated");
	}),
	Or: mappedExecutor(({ left, right }) => [left, right], (_, leftValue, rightValue) => leftValue.type === "boolean" && leftValue.data === !0 || rightValue.type === "boolean" && rightValue.data === !0 ? TRUE_VALUE : leftValue.type !== "boolean" || rightValue.type !== "boolean" ? NULL_VALUE : FALSE_VALUE),
	And: mappedExecutor(({ left, right }) => [left, right], (_, leftValue, rightValue) => leftValue.type === "boolean" && leftValue.data === !1 || rightValue.type === "boolean" && rightValue.data === !1 ? FALSE_VALUE : leftValue.type !== "boolean" || rightValue.type !== "boolean" ? NULL_VALUE : TRUE_VALUE),
	Not: mappedExecutor(({ base }) => [base], (_, value) => value.type === "boolean" ? value.data ? FALSE_VALUE : TRUE_VALUE : NULL_VALUE),
	Neg: mappedExecutor(({ base }) => [base], (_, value) => value.type === "number" ? fromNumber(-value.data) : NULL_VALUE),
	Pos: mappedExecutor(({ base }) => [base], (_, value) => value.type === "number" ? fromNumber(value.data) : NULL_VALUE),
	Asc: constantExecutor(() => NULL_VALUE),
	Desc: constantExecutor(() => NULL_VALUE),
	ArrayCoerce: {
		executeSync({ base }, scope) {
			let value = executeSync(base, scope);
			return value.isArray() ? value : NULL_VALUE;
		},
		async executeAsync({ base }, scope) {
			let value = await executeAsync(base, scope);
			return value.isArray() ? value : NULL_VALUE;
		}
	},
	Map: arrayExecutor(({ base, expr }) => ({
		array: base,
		inner: expr
	}), function* (_, _item, inner) {
		yield inner;
	}, { hidden: !0 }),
	FlatMap: arrayExecutor(({ base, expr }) => ({
		array: base,
		inner: expr
	}), function* (_, _item, inner) {
		if (Array.isArray(inner)) for (let innerInner of inner) yield innerInner;
		else yield inner;
	}, { hidden: !0 })
};
/**
* Evaluates a query.
* @internal
*/
function evaluateQuery$1(tree, options = {}) {
	return executeAsync(tree, scopeFromOptions(options));
}
/**
* Evaluates a query synchronously.
*
* This currently only supports a tiny subset of the GROQ language.
* @internal
*/
function evaluateQuerySync$1(tree, options = {}) {
	return executeSync(tree, scopeFromOptions(options));
}
function scopeFromOptions(options) {
	let root = fromJS(options.root), dataset = fromJS(options.dataset);
	return new Scope$1({ ...options.params }, dataset, root, {
		timestamp: options.timestamp || /* @__PURE__ */ new Date(),
		identity: options.identity === void 0 ? "me" : options.identity,
		sanity: options.sanity,
		after: options.after ? fromJS(options.after) : null,
		before: options.before ? fromJS(options.before) : null,
		dereference: options.dereference
	}, null);
}
//#endregion
//#region node_modules/groq-js/node_modules/obug/dist/core.js
/**
* Coerce `value`.
*/
function coerce(value) {
	if (value instanceof Error) return value.stack || value.message;
	return value;
}
/**
* Selects a color for a debug namespace
* @return An ANSI color code for the given namespace
*/
function selectColor(colors, namespace) {
	let hash = 0;
	for (let i = 0; i < namespace.length; i++) {
		hash = (hash << 5) - hash + namespace.charCodeAt(i);
		hash |= 0;
	}
	return colors[Math.abs(hash) % colors.length];
}
/**
* Checks if the given string matches a namespace template, honoring
* asterisks as wildcards.
*/
function matchesTemplate(search, template) {
	let searchIndex = 0;
	let templateIndex = 0;
	let starIndex = -1;
	let matchIndex = 0;
	while (searchIndex < search.length) if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) if (template[templateIndex] === "*") {
		starIndex = templateIndex;
		matchIndex = searchIndex;
		templateIndex++;
	} else {
		searchIndex++;
		templateIndex++;
	}
	else if (starIndex !== -1) {
		templateIndex = starIndex + 1;
		matchIndex++;
		searchIndex = matchIndex;
	} else return false;
	while (templateIndex < template.length && template[templateIndex] === "*") templateIndex++;
	return templateIndex === template.length;
}
function humanize(value) {
	if (value >= 1e3) return `${(value / 1e3).toFixed(1)}s`;
	return `${value}ms`;
}
var globalNamespaces = "";
function createDebug$1(namespace, options) {
	let prevTime;
	let enableOverride;
	let namespacesCache;
	let enabledCache;
	const debug = ((...args) => {
		if (!debug.enabled) return;
		const curr = Date.now();
		const diff = curr - (prevTime || curr);
		prevTime = curr;
		args[0] = coerce(args[0]);
		if (typeof args[0] !== "string") args.unshift("%O");
		let index = 0;
		args[0] = args[0].replace(/%([a-z%])/gi, (match, format) => {
			if (match === "%%") return "%";
			index++;
			const formatter = options.formatters[format];
			if (typeof formatter === "function") {
				const value = args[index];
				match = formatter.call(debug, value);
				args.splice(index, 1);
				index--;
			}
			return match;
		});
		options.formatArgs.call(debug, diff, args);
		debug.log(...args);
	});
	debug.extend = function(namespace, delimiter = ":") {
		return createDebug$1(this.namespace + delimiter + namespace, {
			useColors: this.useColors,
			color: this.color,
			formatArgs: this.formatArgs,
			formatters: this.formatters,
			inspectOpts: this.inspectOpts,
			log: this.log,
			humanize: this.humanize
		});
	};
	Object.assign(debug, options);
	debug.namespace = namespace;
	Object.defineProperty(debug, "enabled", {
		enumerable: true,
		configurable: false,
		get: () => {
			if (enableOverride != null) return enableOverride;
			if (namespacesCache !== globalNamespaces) {
				namespacesCache = globalNamespaces;
				enabledCache = enabled(namespace);
			}
			return enabledCache;
		},
		set: (v) => {
			enableOverride = v;
		}
	});
	return debug;
}
var names = [];
var skips = [];
function enable(namespaces) {
	globalNamespaces = namespaces;
	names = [];
	skips = [];
	const split = globalNamespaces.trim().replace(/\s+/g, ",").split(",").filter(Boolean);
	for (const ns of split) if (ns[0] === "-") skips.push(ns.slice(1));
	else names.push(ns);
}
/**
* Returns true if the given mode name is enabled, false otherwise.
*/
function enabled(name) {
	for (const skip of skips) if (matchesTemplate(name, skip)) return false;
	for (const ns of names) if (matchesTemplate(name, ns)) return true;
	return false;
}
//#endregion
//#region node_modules/groq-js/node_modules/obug/dist/ansi.js
var env = {};
try {
	process.env.DEBUG;
	env = process.env;
} catch (_unused) {}
var colors = process.stderr.getColorDepth && process.stderr.getColorDepth(env) > 2 ? [
	20,
	21,
	26,
	27,
	32,
	33,
	38,
	39,
	40,
	41,
	42,
	43,
	44,
	45,
	56,
	57,
	62,
	63,
	68,
	69,
	74,
	75,
	76,
	77,
	78,
	79,
	80,
	81,
	92,
	93,
	98,
	99,
	112,
	113,
	128,
	129,
	134,
	135,
	148,
	149,
	160,
	161,
	162,
	163,
	164,
	165,
	166,
	167,
	168,
	169,
	170,
	171,
	172,
	173,
	178,
	179,
	184,
	185,
	196,
	197,
	198,
	199,
	200,
	201,
	202,
	203,
	204,
	205,
	206,
	207,
	208,
	209,
	214,
	215,
	220,
	221
] : [
	6,
	2,
	3,
	4,
	5,
	1
];
var inspectOpts = Object.keys(env).filter((key) => /^debug_/i.test(key)).reduce((obj, key) => {
	const prop = key.slice(6).toLowerCase().replace(/_([a-z])/g, (_, k) => k.toUpperCase());
	let value = env[key];
	const lowerCase = typeof value === "string" && value.toLowerCase();
	if (value === "null") value = null;
	else if (lowerCase === "yes" || lowerCase === "on" || lowerCase === "true" || lowerCase === "enabled") value = true;
	else if (lowerCase === "no" || lowerCase === "off" || lowerCase === "false" || lowerCase === "disabled") value = false;
	else value = Number(value);
	obj[prop] = value;
	return obj;
}, Object.create(null));
/**
* Is stdout a TTY? Colored output is enabled when `true`.
*/
function useColors() {
	return "colors" in inspectOpts ? Boolean(inspectOpts.colors) : isatty(process.stderr.fd);
}
function getDate() {
	if (inspectOpts.hideDate) return "";
	return `${(/* @__PURE__ */ new Date()).toISOString()} `;
}
/**
* Adds ANSI color escape codes if enabled.
*/
function formatArgs(diff, args) {
	const { namespace: name, useColors } = this;
	if (useColors) {
		const c = this.color;
		const colorCode = `\u{1B}[3${c < 8 ? c : `8;5;${c}`}`;
		const prefix = `  ${colorCode};1m${name} \u{1B}[0m`;
		args[0] = prefix + args[0].split("\n").join(`\n${prefix}`);
		args.push(`${colorCode}m+${this.humanize(diff)}\u{1B}[0m`);
	} else args[0] = `${getDate()}${name} ${args[0]}`;
}
function log$1(...args) {
	process.stderr.write(`${formatWithOptions(this.inspectOpts, ...args)}\n`);
}
var defaultOptions = {
	useColors: useColors(),
	formatArgs,
	formatters: {
		/**
		* Map %o to `util.inspect()`, all on a single line.
		*/
		o(v) {
			this.inspectOpts.colors = this.useColors;
			return inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
		},
		/**
		* Map %O to `util.inspect()`, allowing multiple lines if needed.
		*/
		O(v) {
			this.inspectOpts.colors = this.useColors;
			return inspect(v, this.inspectOpts);
		}
	},
	inspectOpts,
	log: log$1,
	humanize
};
function createDebug(namespace, options) {
	var _ref;
	const color = (_ref = options && options.color) !== null && _ref !== void 0 ? _ref : selectColor(colors, namespace);
	return createDebug$1(namespace, Object.assign(defaultOptions, { color }, options));
}
enable(env.DEBUG || "");
//#endregion
//#region node_modules/groq-js/dist/1-BobtwIDv.js
var MarkProcessor = class {
	_string;
	marks;
	index;
	customFunctions;
	parseOptions;
	allowBoost = !1;
	constructor(string, marks, customFunctions, parseOptions) {
		this._string = string, this.marks = marks, this.customFunctions = customFunctions, this.index = 0, this.parseOptions = parseOptions;
	}
	hasMark(pos = 0) {
		return this.index + pos < this.marks.length;
	}
	getMark(pos = 0) {
		return this.marks[this.index + pos];
	}
	shift() {
		this.index += 1;
	}
	process(visitor) {
		let mark = this.marks[this.index];
		this.shift();
		let func = visitor[mark.name];
		if (!func) throw Error(`Unknown handler: ${mark.name}`);
		return func.call(visitor, this, mark);
	}
	processString() {
		return this.shift(), this.processStringEnd();
	}
	processStringEnd() {
		let prev = this.marks[this.index - 1], curr = this.marks[this.index];
		return this.shift(), this.string.slice(prev.position, curr.position);
	}
	slice(len) {
		let pos = this.marks[this.index].position;
		return this.string.slice(pos, pos + len);
	}
	get string() {
		return this._string;
	}
};
var WS = /^([\t\n\v\f\r \u0085\u00A0]|(\/\/[^\n]*\n))+/;
var NUM = /^\d+/;
var IDENT = /^[a-zA-Z_][a-zA-Z_0-9]*/;
function parse$1(str) {
	let pos = 0;
	pos = skipWS(str, pos);
	let customFunctions = {};
	for (; pos < str.length && str.substring(pos, pos + 2) === "fn";) {
		let funcResult = parseFunctionDeclaration(str, pos);
		if (funcResult.type === "error") return funcResult;
		customFunctions[`${funcResult.namespace}::${funcResult.name}`] = funcResult, pos = skipWS(str, funcResult.position);
	}
	let result = parseExpr(str, pos, 0);
	return result.type === "error" ? result : (pos = skipWS(str, result.position), pos === str.length ? (delete result.position, delete result.failPosition, result.customFunctions = customFunctions, result) : (result.failPosition && (pos = result.failPosition - 1), {
		type: "error",
		message: "Unexpected end of query",
		position: pos
	}));
}
function parseExpr(str, pos, level) {
	let startPos = pos, token = str[pos], marks;
	switch (token) {
		case "+": {
			let rhs = parseExpr(str, skipWS(str, pos + 1), 10);
			if (rhs.type === "error") return rhs;
			marks = [{
				name: "pos",
				position: startPos
			}].concat(rhs.marks), pos = rhs.position;
			break;
		}
		case "-": {
			let rhs = parseExpr(str, skipWS(str, pos + 1), 8);
			if (rhs.type === "error") return rhs;
			marks = [{
				name: "neg",
				position: startPos
			}].concat(rhs.marks), pos = rhs.position;
			break;
		}
		case "(": {
			let result = parseGroupOrTuple(str, pos);
			if (result.type === "error") return result;
			pos = result.position, marks = result.marks;
			break;
		}
		case "!": {
			let rhs = parseExpr(str, skipWS(str, pos + 1), 10);
			if (rhs.type === "error") return rhs;
			marks = [{
				name: "not",
				position: startPos
			}].concat(rhs.marks), pos = rhs.position;
			break;
		}
		case "{": {
			let result = parseObject(str, pos);
			if (result.type === "error") return result;
			marks = result.marks, pos = result.position;
			break;
		}
		case "[":
			if (marks = [{
				name: "array",
				position: pos
			}], pos = skipWS(str, pos + 1), str[pos] !== "]") for (;;) {
				str.slice(pos, pos + 3) === "..." && (marks.push({
					name: "array_splat",
					position: pos
				}), pos = skipWS(str, pos + 3));
				let res = parseExpr(str, pos, 0);
				if (res.type === "error") return res;
				if (marks = marks.concat(res.marks), pos = res.position, pos = skipWS(str, pos), str[pos] !== "," || (pos = skipWS(str, pos + 1), str[pos] === "]")) break;
			}
			if (str[pos] === "]") pos++, marks.push({
				name: "array_end",
				position: pos
			});
			else return {
				type: "error",
				message: "Expected \"]\" after array expression",
				position: pos
			};
			break;
		case "'":
		case "\"": {
			let result = parseString(str, pos);
			if (result.type === "error") return result;
			marks = result.marks, pos = result.position;
			break;
		}
		case "^":
			for (pos++, marks = []; str[pos] === "." && str[pos + 1] === "^";) marks.push({
				name: "dblparent",
				position: startPos
			}), pos += 2;
			marks.push({
				name: "parent",
				position: startPos
			});
			break;
		case "@":
			marks = [{
				name: "this",
				position: startPos
			}], pos++;
			break;
		case "*":
			marks = [{
				name: "everything",
				position: startPos
			}], pos++;
			break;
		case "$": {
			let identLen = parseRegex(str, pos + 1, IDENT);
			identLen && (pos += 1 + identLen, marks = [
				{
					name: "param",
					position: startPos
				},
				{
					name: "ident",
					position: startPos + 1
				},
				{
					name: "ident_end",
					position: pos
				}
			]);
			break;
		}
		default: {
			let numLen = parseRegex(str, pos, NUM);
			if (numLen) {
				pos += numLen;
				let name = "integer";
				if (str[pos] === ".") {
					let fracLen = parseRegex(str, pos + 1, NUM);
					fracLen && (name = "float", pos += 1 + fracLen);
				}
				if (str[pos] === "e" || str[pos] === "E") {
					name = "sci", pos++, (str[pos] === "+" || str[pos] === "-") && pos++;
					let expLen = parseRegex(str, pos, NUM);
					if (!expLen) return {
						type: "error",
						message: "Exponent must be a number",
						position: pos
					};
					pos += expLen;
				}
				marks = [{
					name,
					position: startPos
				}, {
					name: name + "_end",
					position: pos
				}];
				break;
			}
			let identLen = parseRegex(str, pos, IDENT);
			if (identLen) {
				switch (pos += identLen, str[pos]) {
					case ":":
					case "(": {
						let result = parseFuncCall(str, startPos, pos);
						if (result.type === "error") return result;
						marks = result.marks, pos = result.position;
						break;
					}
					default: marks = [
						{
							name: "this_attr",
							position: startPos
						},
						{
							name: "ident",
							position: startPos
						},
						{
							name: "ident_end",
							position: pos
						}
					];
				}
				break;
			}
		}
	}
	if (!marks) return {
		type: "error",
		message: "Expected expression",
		position: pos
	};
	let lhsLevel = 12, trav;
	loop: for (;;) {
		let innerPos = skipWS(str, pos);
		if (innerPos === str.length) {
			pos = innerPos;
			break;
		}
		if (trav = parseTraversal(str, innerPos), trav.type === "success") {
			for (marks.unshift({
				name: "traverse",
				position: startPos
			}); trav.type === "success";) marks = marks.concat(trav.marks), pos = trav.position, trav = parseTraversal(str, skipWS(str, pos));
			marks.push({
				name: "traversal_end",
				position: pos
			});
			continue;
		}
		switch (str[innerPos]) {
			case "=":
				switch (str[innerPos + 1]) {
					case ">": {
						if (level > 1 || lhsLevel <= 1) break loop;
						let rhs = parseExpr(str, skipWS(str, innerPos + 2), 1);
						if (rhs.type === "error") return rhs;
						marks = marks.concat(rhs.marks), marks.unshift({
							name: "pair",
							position: startPos
						}), pos = rhs.position, lhsLevel = 1;
						break;
					}
					case "=": {
						if (level > 4 || lhsLevel <= 4) break loop;
						let rhs = parseExpr(str, skipWS(str, innerPos + 2), 5);
						if (rhs.type === "error") return rhs;
						marks.unshift({
							name: "comp",
							position: startPos
						}), marks.push({
							name: "op",
							position: innerPos
						}, {
							name: "op_end",
							position: innerPos + 2
						}), marks = marks.concat(rhs.marks), pos = rhs.position, lhsLevel = 4;
						break;
					}
					default: break loop;
				}
				break;
			case "+": {
				if (level > 6 || lhsLevel < 6) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 1), 7);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "add",
					position: startPos
				}), pos = rhs.position, lhsLevel = 6;
				break;
			}
			case "-": {
				if (level > 6 || lhsLevel < 6) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 1), 7);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "sub",
					position: startPos
				}), pos = rhs.position, lhsLevel = 6;
				break;
			}
			case "*": {
				if (str[innerPos + 1] === "*") {
					if (level > 8 || lhsLevel <= 8) break loop;
					let rhs = parseExpr(str, skipWS(str, innerPos + 2), 8);
					if (rhs.type === "error") return rhs;
					marks = marks.concat(rhs.marks), marks.unshift({
						name: "pow",
						position: startPos
					}), pos = rhs.position, lhsLevel = 8;
					break;
				}
				if (level > 7 || lhsLevel < 7) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 1), 8);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "mul",
					position: startPos
				}), pos = rhs.position, lhsLevel = 7;
				break;
			}
			case "/": {
				if (level > 7 || lhsLevel < 7) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 1), 8);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "div",
					position: startPos
				}), pos = rhs.position, lhsLevel = 7;
				break;
			}
			case "%": {
				if (level > 7 || lhsLevel < 7) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 1), 8);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "mod",
					position: startPos
				}), pos = rhs.position, lhsLevel = 7;
				break;
			}
			case "<":
			case ">": {
				if (level > 4 || lhsLevel <= 4) break loop;
				let nextPos = innerPos + 1;
				str[nextPos] === "=" && nextPos++;
				let rhs = parseExpr(str, skipWS(str, nextPos), 5);
				if (rhs.type === "error") return rhs;
				marks.unshift({
					name: "comp",
					position: startPos
				}), marks.push({
					name: "op",
					position: innerPos
				}, {
					name: "op_end",
					position: nextPos
				}), marks = marks.concat(rhs.marks), pos = rhs.position, lhsLevel = 4;
				break;
			}
			case "|":
				if (str[innerPos + 1] === "|") {
					if (level > 2 || lhsLevel < 2) break loop;
					let rhs = parseExpr(str, skipWS(str, innerPos + 2), 3);
					if (rhs.type === "error") return rhs;
					marks = marks.concat(rhs.marks), marks.unshift({
						name: "or",
						position: startPos
					}), pos = rhs.position, lhsLevel = 2;
				} else {
					if (level > 11 || lhsLevel < 11) break loop;
					let identPos = skipWS(str, innerPos + 1), identLen = parseRegex(str, identPos, IDENT);
					if (!identLen) return {
						type: "error",
						message: "Expected identifier",
						position: identPos
					};
					if (pos = identPos + identLen, str[pos] === "(" || str[pos] === ":") {
						let result = parseFuncCall(str, identPos, pos);
						if (result.type === "error") return result;
						marks = marks.concat(result.marks), marks.unshift({
							name: "pipecall",
							position: startPos
						}), pos = result.position, lhsLevel = 11;
					}
				}
				break;
			case "&": {
				if (str[innerPos + 1] != "&" || level > 3 || lhsLevel < 3) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 2), 4);
				if (rhs.type === "error") return rhs;
				marks = marks.concat(rhs.marks), marks.unshift({
					name: "and",
					position: startPos
				}), pos = rhs.position, lhsLevel = 3;
				break;
			}
			case "!": {
				if (str[innerPos + 1] !== "=" || level > 4 || lhsLevel <= 4) break loop;
				let rhs = parseExpr(str, skipWS(str, innerPos + 2), 5);
				if (rhs.type === "error") return rhs;
				marks.unshift({
					name: "comp",
					position: startPos
				}), marks.push({
					name: "op",
					position: innerPos
				}, {
					name: "op_end",
					position: innerPos + 2
				}), marks = marks.concat(rhs.marks), pos = rhs.position, lhsLevel = 4;
				break;
			}
			case "d":
				if (str.slice(innerPos, innerPos + 4) !== "desc" || level > 4 || lhsLevel < 4) break loop;
				marks.unshift({
					name: "desc",
					position: startPos
				}), pos = innerPos + 4, lhsLevel = 4;
				break;
			case "a":
				if (str.slice(innerPos, innerPos + 3) !== "asc" || level > 4 || lhsLevel < 4) break loop;
				marks.unshift({
					name: "asc",
					position: startPos
				}), pos = innerPos + 3, lhsLevel = 4;
				break;
			default: switch (parseRegexStr(str, innerPos, IDENT)) {
				case "in": {
					if (level > 4 || lhsLevel <= 4) break loop;
					pos = skipWS(str, innerPos + 2);
					let isGroup = !1;
					str[pos] === "(" && (isGroup = !0, pos = skipWS(str, pos + 1));
					let rangePos = pos, result = parseExpr(str, pos, 5);
					if (result.type === "error") return result;
					if (pos = skipWS(str, result.position), str[pos] === "." && str[pos + 1] === ".") {
						let type = "inc_range";
						str[pos + 2] === "." ? (type = "exc_range", pos = skipWS(str, pos + 3)) : pos = skipWS(str, pos + 2);
						let rhs = parseExpr(str, pos, 5);
						if (rhs.type === "error") return rhs;
						marks.unshift({
							name: "in_range",
							position: startPos
						}), marks = marks.concat({
							name: type,
							position: rangePos
						}, result.marks, rhs.marks), pos = rhs.position;
					} else marks.unshift({
						name: "comp",
						position: startPos
					}), marks.push({
						name: "op",
						position: innerPos
					}, {
						name: "op_end",
						position: innerPos + 2
					}), marks = marks.concat(result.marks);
					if (isGroup) {
						if (pos = skipWS(str, pos), str[pos] !== ")") return {
							type: "error",
							message: "Expected \")\" in group",
							position: pos
						};
						pos++;
					}
					lhsLevel = 4;
					break;
				}
				case "match": {
					if (level > 4 || lhsLevel <= 4) break loop;
					let rhs = parseExpr(str, skipWS(str, innerPos + 5), 5);
					if (rhs.type === "error") return rhs;
					marks.unshift({
						name: "comp",
						position: startPos
					}), marks.push({
						name: "op",
						position: innerPos
					}, {
						name: "op_end",
						position: innerPos + 5
					}), marks = marks.concat(rhs.marks), pos = rhs.position, lhsLevel = 4;
					break;
				}
				default: break loop;
			}
		}
	}
	let failPosition = trav?.type === "error" && trav.position;
	return {
		type: "success",
		marks,
		position: pos,
		failPosition
	};
}
function parseGroupOrTuple(str, pos) {
	let startPos = pos, marks, rhs = parseExpr(str, skipWS(str, pos + 1), 0);
	if (rhs.type === "error") return rhs;
	switch (pos = skipWS(str, rhs.position), str[pos]) {
		case ",":
			for (marks = [{
				name: "tuple",
				position: startPos
			}].concat(rhs.marks), pos = skipWS(str, pos + 1);;) {
				if (rhs = parseExpr(str, pos, 0), rhs.type === "error") return rhs;
				if (marks.push(...rhs.marks), pos = skipWS(str, rhs.position), str[pos] !== ",") break;
				pos = skipWS(str, pos + 1);
			}
			if (str[pos] !== ")") return {
				type: "error",
				message: "Expected \")\" after tuple expression",
				position: pos
			};
			pos++, marks.push({
				name: "tuple_end",
				position: pos
			});
			break;
		case ")":
			pos++, marks = [{
				name: "group",
				position: startPos
			}].concat(rhs.marks);
			break;
		default: return {
			type: "error",
			message: `Unexpected character "${str[pos]}"`,
			position: pos
		};
	}
	return {
		type: "success",
		marks,
		position: pos
	};
}
function parseTraversal(str, pos) {
	let startPos = pos;
	switch (str[pos]) {
		case ".": {
			if (pos = skipWS(str, pos + 1), str[pos] === "(") return parseGroupOrTuple(str, pos);
			let identStart = pos, identLen = parseRegex(str, pos, IDENT);
			return identLen ? (pos += identLen, {
				type: "success",
				marks: [
					{
						name: "attr_access",
						position: startPos
					},
					{
						name: "ident",
						position: identStart
					},
					{
						name: "ident_end",
						position: pos
					}
				],
				position: pos
			}) : {
				type: "error",
				message: "Expected identifier after \".\"",
				position: pos
			};
		}
		case "-":
			if (str[pos + 1] !== ">") return {
				type: "error",
				message: "Expected \">\" in reference",
				position: pos
			};
			let marks = [{
				name: "deref",
				position: startPos
			}];
			pos += 2;
			let identPos = skipWS(str, pos), identLen = parseRegex(str, identPos, IDENT);
			return identLen && (pos = identPos + identLen, marks.push({
				name: "deref_attr",
				position: identPos
			}, {
				name: "ident",
				position: identPos
			}, {
				name: "ident_end",
				position: pos
			})), {
				type: "success",
				marks,
				position: pos
			};
		case "[": {
			if (pos = skipWS(str, pos + 1), str[pos] === "]") return {
				type: "success",
				marks: [{
					name: "array_postfix",
					position: startPos
				}],
				position: pos + 1
			};
			let rangePos = pos, result = parseExpr(str, pos, 0);
			if (result.type === "error") return result;
			if (pos = skipWS(str, result.position), str[pos] === "." && str[pos + 1] === ".") {
				let type = "inc_range";
				str[pos + 2] === "." ? (type = "exc_range", pos += 3) : pos += 2, pos = skipWS(str, pos);
				let rhs = parseExpr(str, pos, 0);
				return rhs.type === "error" ? rhs : (pos = skipWS(str, rhs.position), str[pos] === "]" ? {
					type: "success",
					marks: [{
						name: "slice",
						position: startPos
					}, {
						name: type,
						position: rangePos
					}].concat(result.marks, rhs.marks),
					position: pos + 1
				} : {
					type: "error",
					message: "Expected \"]\" after array expression",
					position: pos
				});
			}
			return str[pos] === "]" ? {
				type: "success",
				marks: [{
					name: "square_bracket",
					position: startPos
				}].concat(result.marks),
				position: pos + 1
			} : {
				type: "error",
				message: "Expected \"]\" after array expression",
				position: pos
			};
		}
		case "|":
			if (pos = skipWS(str, pos + 1), str[pos] === "{") {
				let result = parseObject(str, pos);
				return result.type === "error" || result.marks.unshift({
					name: "projection",
					position: startPos
				}), result;
			}
			break;
		case "{": {
			let result = parseObject(str, pos);
			return result.type === "error" || result.marks.unshift({
				name: "projection",
				position: startPos
			}), result;
		}
	}
	return {
		type: "error",
		message: "Unexpected character in traversal",
		position: pos
	};
}
function parseFuncCall(str, startPos, pos) {
	let marks = [];
	if (marks.push({
		name: "func_call",
		position: startPos
	}), str[pos] === ":" && str[pos + 1] === ":") {
		marks.push({
			name: "namespace",
			position: startPos
		}), marks.push({
			name: "ident",
			position: startPos
		}, {
			name: "ident_end",
			position: pos
		}), pos = skipWS(str, pos + 2);
		let nameLen = parseRegex(str, pos, IDENT);
		if (!nameLen) return {
			type: "error",
			message: "Expected function name",
			position: pos
		};
		if (marks.push({
			name: "ident",
			position: pos
		}, {
			name: "ident_end",
			position: pos + nameLen
		}), pos = skipWS(str, pos + nameLen), str[pos] !== "(") return {
			type: "error",
			message: "Expected \"(\" after function name",
			position: pos
		};
		pos++, pos = skipWS(str, pos);
	} else marks.push({
		name: "ident",
		position: startPos
	}, {
		name: "ident_end",
		position: pos
	}), pos = skipWS(str, pos + 1);
	let lastPos = pos;
	if (str[pos] !== ")") for (;;) {
		let result = parseExpr(str, pos, 0);
		if (result.type === "error") return result;
		if (marks = marks.concat(result.marks), lastPos = result.position, pos = skipWS(str, result.position), str[pos] !== "," || (pos = skipWS(str, pos + 1), str[pos] === ")")) break;
	}
	return str[pos] === ")" ? (marks.push({
		name: "func_args_end",
		position: lastPos
	}), {
		type: "success",
		marks,
		position: pos + 1
	}) : {
		type: "error",
		message: "Expected \")\" after function arguments",
		position: pos
	};
}
function parseObject(str, pos) {
	let marks = [{
		name: "object",
		position: pos
	}];
	pos = skipWS(str, pos + 1);
	loop: for (; str[pos] !== "}";) {
		let pairPos = pos;
		if (str.slice(pos, pos + 3) === "...") if (pos = skipWS(str, pos + 3), str[pos] !== "}" && str[pos] !== ",") {
			let expr = parseExpr(str, pos, 0);
			if (expr.type === "error") return expr;
			marks.push({
				name: "object_splat",
				position: pairPos
			}), marks = marks.concat(expr.marks), pos = expr.position;
		} else marks.push({
			name: "object_splat_this",
			position: pairPos
		});
		else {
			let expr = parseExpr(str, pos, 0);
			if (expr.type === "error") return expr;
			let nextPos = skipWS(str, expr.position);
			if (expr.marks[0].name === "str" && str[nextPos] === ":") {
				let value = parseExpr(str, skipWS(str, nextPos + 1), 0);
				if (value.type === "error") return value;
				marks.push({
					name: "object_pair",
					position: pairPos
				}), marks = marks.concat(expr.marks, value.marks), pos = value.position;
			} else marks = marks.concat({
				name: "object_expr",
				position: pos
			}, expr.marks), pos = expr.position;
		}
		if (pos = skipWS(str, pos), str[pos] !== ",") break;
		pos = skipWS(str, pos + 1);
	}
	return str[pos] === "}" ? (pos++, marks.push({
		name: "object_end",
		position: pos
	}), {
		type: "success",
		marks,
		position: pos
	}) : {
		type: "error",
		message: "Expected \"}\" after object",
		position: pos
	};
}
function parseString(str, pos) {
	let token = str[pos];
	pos += 1;
	let marks = [{
		name: "str",
		position: pos
	}];
	str: for (;; pos++) {
		if (pos > str.length) return {
			type: "error",
			message: "Unexpected end of query",
			position: pos
		};
		switch (str[pos]) {
			case token:
				marks.push({
					name: "str_end",
					position: pos
				}), pos++;
				break str;
			case "\\": marks.push({
				name: "str_pause",
				position: pos
			}), str[pos + 1] === "u" ? str[pos + 2] === "{" ? (marks.push({
				name: "unicode_hex",
				position: pos + 3
			}), pos = str.indexOf("}", pos + 3), marks.push({
				name: "unicode_hex_end",
				position: pos
			})) : (marks.push({
				name: "unicode_hex",
				position: pos + 2
			}), marks.push({
				name: "unicode_hex_end",
				position: pos + 6
			}), pos += 5) : (marks.push({
				name: "single_escape",
				position: pos + 1
			}), pos += 1), marks.push({
				name: "str_start",
				position: pos + 1
			});
		}
	}
	return {
		type: "success",
		marks,
		position: pos
	};
}
function skipWS(str, pos) {
	return pos + parseRegex(str, pos, WS);
}
/**
* Parses a regex at a position and returns the number of characters that was matched.
*/
function parseRegex(str, pos, re) {
	let m = re.exec(str.slice(pos));
	return m ? m[0].length : 0;
}
/**
* Parses a regex at a position and returns matched string.
*/
function parseRegexStr(str, pos, re) {
	let m = re.exec(str.slice(pos));
	return m ? m[0] : null;
}
/**
* Parses a function declaration: fn namespace::name(params) = body;
*/
function parseFunctionDeclaration(str, startPos) {
	let pos = startPos, marks = [], namespace = "", name = "";
	if (str.substring(pos, pos + 2) !== "fn") return {
		type: "success",
		position: pos,
		marks
	};
	marks.push({
		name: "func_decl",
		position: startPos
	}), pos = skipWS(str, pos + 2);
	let identStart = pos;
	if (namespace = parseRegexStr(str, pos, IDENT), !namespace) return {
		type: "error",
		message: "Expected function name",
		position: pos
	};
	if (marks.push({
		name: "ident",
		position: identStart
	}, {
		name: "ident_end",
		position: pos + namespace.length
	}), pos = skipWS(str, pos + namespace.length), str.substring(pos, pos + 2) !== "::") return {
		type: "error",
		message: "Expected \"::\" after namespace",
		position: pos
	};
	if (pos = skipWS(str, pos + 2), name = parseRegexStr(str, pos, IDENT), !name) return {
		type: "error",
		message: "Expected function name",
		position: pos
	};
	if (marks.push({
		name: "ident",
		position: pos
	}, {
		name: "ident_end",
		position: pos + name.length
	}), pos = skipWS(str, pos + name.length), str[pos] !== "(") return {
		type: "error",
		message: "Expected \"(\"",
		position: pos
	};
	for (pos = skipWS(str, pos + 1); pos < str.length && str[pos] !== ")";) {
		if (str[pos] !== "$") return {
			type: "error",
			message: "Parameter should start with \"$\"",
			position: pos
		};
		let startPos = pos;
		pos++;
		let paramName = parseRegexStr(str, pos, IDENT);
		if (!paramName) return {
			type: "error",
			message: "Expected function name",
			position: pos
		};
		if (pos += paramName.length, marks.push({
			name: "param",
			position: startPos
		}, {
			name: "ident",
			position: startPos + 1
		}, {
			name: "ident_end",
			position: pos
		}), pos = skipWS(str, pos), str[pos] === ",") pos = skipWS(str, pos + 1);
		else if (str[pos] !== ")") return {
			type: "error",
			message: "Expected \",\" or \")\"",
			position: pos
		};
	}
	if (str[pos] !== ")") return {
		type: "error",
		message: "Expected \")\"",
		position: pos
	};
	if (marks.push({
		name: "func_params_end",
		position: pos
	}), pos = skipWS(str, pos + 1), str[pos] !== "=") return {
		type: "error",
		message: "Expected \"=\"",
		position: pos
	};
	pos = skipWS(str, pos + 1);
	let bodyResult = parseExpr(str, pos, 0);
	return bodyResult.type === "error" ? bodyResult : (marks = marks.concat(bodyResult.marks), pos = skipWS(str, bodyResult.position), str[pos] === ";" ? (pos++, {
		type: "success",
		position: pos,
		marks,
		namespace,
		name
	}) : {
		type: "error",
		message: "Expected \";\" after function declaration",
		position: pos
	});
}
/**
* Join combines two traversals, returning a mapper which is the result of first
* applying `a` and then applying `b`.
*/
function join(a, b) {
	return (base) => b(a(base));
}
/**
* Map returns a new mapper which will the inner mappe to each element of the array.
*/
function map$3(inner) {
	return (base) => ({
		type: "Map",
		base,
		expr: inner({ type: "This" })
	});
}
function flatMap(inner) {
	return (base) => ({
		type: "FlatMap",
		base,
		expr: inner({ type: "This" })
	});
}
function traverseArray(build, right) {
	if (!right) return {
		type: "a-a",
		build
	};
	switch (right.type) {
		case "a-a": return {
			type: "a-a",
			build: join(build, right.build)
		};
		case "a-b": return {
			type: "a-b",
			build: join(build, right.build)
		};
		case "b-b": return {
			type: "a-a",
			build: join(build, map$3(right.build))
		};
		case "b-a": return {
			type: "a-a",
			build: join(build, flatMap(right.build))
		};
		default: throw Error(`unknown type: ${right.type}`);
	}
}
function traversePlain(mapper, right) {
	if (!right) return {
		type: "b-b",
		build: mapper
	};
	switch (right.type) {
		case "a-a":
		case "b-a": return {
			type: "b-a",
			build: join(mapper, right.build)
		};
		case "a-b":
		case "b-b": return {
			type: "b-b",
			build: join(mapper, right.build)
		};
		default: throw Error(`unknown type: ${right.type}`);
	}
}
function traverseElement(mapper, right) {
	if (!right) return {
		type: "a-b",
		build: mapper
	};
	switch (right.type) {
		case "a-a":
		case "b-a": return {
			type: "a-a",
			build: join(mapper, right.build)
		};
		case "a-b":
		case "b-b": return {
			type: "a-b",
			build: join(mapper, right.build)
		};
		default: throw Error(`unknown type: ${right.type}`);
	}
}
function traverseProjection(mapper, right) {
	if (!right) return {
		type: "b-b",
		build: mapper
	};
	switch (right.type) {
		case "a-a": return {
			type: "a-a",
			build: join(map$3(mapper), right.build)
		};
		case "a-b": return {
			type: "a-b",
			build: join(map$3(mapper), right.build)
		};
		case "b-a": return {
			type: "b-a",
			build: join(mapper, right.build)
		};
		case "b-b": return {
			type: "b-b",
			build: join(mapper, right.build)
		};
		default: throw Error(`unknown type: ${right.type}`);
	}
}
function walkValidateCustomFunction(node, functionParameters, level = 0) {
	switch (node.type) {
		case "Projection": return {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level),
			expr: walkValidateCustomFunction(node.expr, functionParameters, level + 1)
		};
		case "Filter": return {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level),
			expr: walkValidateCustomFunction(node.expr, functionParameters, level + 1)
		};
		case "Parent":
			if (level - node.n < 0) throw Error(`Invalid use of parent operator (^). No parent n ${node.n} at level ${level}.`);
			return node;
		case "Parameter":
			if (functionParameters.find((p) => p.name === node.name)) throw Error(`Function parameters are not allowed outside function declarations: ${node.name}`);
			return node;
		case "Array": return {
			...node,
			elements: node.elements.map((el) => ({
				...el,
				value: walkValidateCustomFunction(el.value, functionParameters, level)
			}))
		};
		case "PipeFuncCall": return {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level),
			args: node.args.map((arg) => walkValidateCustomFunction(arg, functionParameters, level))
		};
		case "Object": return {
			...node,
			attributes: node.attributes.map((attr) => {
				switch (attr.type) {
					case "ObjectAttributeValue": return {
						...attr,
						value: walkValidateCustomFunction(attr.value, functionParameters, level)
					};
					case "ObjectConditionalSplat": return {
						...attr,
						condition: walkValidateCustomFunction(attr.condition, functionParameters, level),
						value: walkValidateCustomFunction(attr.value, functionParameters, level)
					};
					case "ObjectSplat": return {
						...attr,
						value: walkValidateCustomFunction(attr.value, functionParameters, level)
					};
					default: return attr;
				}
			})
		};
		case "FlatMap":
		case "Map": return {
			...node,
			expr: walkValidateCustomFunction(node.expr, functionParameters, level),
			base: walkValidateCustomFunction(node.base, functionParameters, level)
		};
		case "FuncCall": return {
			...node,
			args: node.args.map((arg) => walkValidateCustomFunction(arg, functionParameters, level))
		};
		case "Tuple": return {
			...node,
			members: node.members.map((member) => walkValidateCustomFunction(member, functionParameters, level))
		};
		case "Select": {
			let alternatives = node.alternatives.map((alt) => ({
				...alt,
				condition: walkValidateCustomFunction(alt.condition, functionParameters, level),
				value: walkValidateCustomFunction(alt.value, functionParameters, level)
			}));
			return node.fallback ? {
				...node,
				alternatives,
				fallback: walkValidateCustomFunction(node.fallback, functionParameters, level)
			} : {
				...node,
				alternatives
			};
		}
		case "SelectorNested": return {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level),
			nested: walkValidateCustomFunction(node.nested, functionParameters, level)
		};
		case "SelectorFuncCall": return {
			...node,
			arg: walkValidateCustomFunction(node.arg, functionParameters, level)
		};
		case "AccessAttribute":
		case "AccessElement":
		case "ArrayCoerce":
		case "Asc":
		case "Desc":
		case "Deref":
		case "Group":
		case "Neg":
		case "Not":
		case "Slice":
		case "Pos": return node.base ? {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level)
		} : node;
		case "InRange": return {
			...node,
			base: walkValidateCustomFunction(node.base, functionParameters, level),
			left: walkValidateCustomFunction(node.left, functionParameters, level),
			right: walkValidateCustomFunction(node.right, functionParameters, level)
		};
		case "OpCall":
		case "And":
		case "Or": return {
			...node,
			left: walkValidateCustomFunction(node.left, functionParameters, level),
			right: walkValidateCustomFunction(node.right, functionParameters, level)
		};
		case "Parameter":
		case "Everything":
		case "This":
		case "Value":
		case "Context": return node;
		default: throw Error(`Handle all cases: ${node.type}`);
	}
}
var ESCAPE_SEQUENCE = {
	"'": "'",
	"\"": "\"",
	"\\": "\\",
	"/": "/",
	b: "\b",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "	"
};
function expandHex(str) {
	let charCode = parseInt(str, 16);
	return String.fromCharCode(charCode);
}
var GroqQueryError = class extends Error {
	name = "GroqQueryError";
};
function createExpressionBuilder(parseOptions, recursion = /* @__PURE__ */ new Set()) {
	let exprBuilder = {
		group(p) {
			return {
				type: "Group",
				base: p.process(exprBuilder)
			};
		},
		everything() {
			return { type: "Everything" };
		},
		this() {
			return { type: "This" };
		},
		parent() {
			return {
				type: "Parent",
				n: 1
			};
		},
		dblparent(p) {
			return {
				type: "Parent",
				n: p.process(exprBuilder).n + 1
			};
		},
		traverse(p) {
			let base = p.process(exprBuilder), traversalList = [];
			for (; p.getMark().name !== "traversal_end";) traversalList.push(p.process(TRAVERSE_BUILDER));
			p.shift();
			let traversal = null;
			for (let i = traversalList.length - 1; i >= 0; i--) traversal = traversalList[i](traversal);
			if ((base.type === "Everything" || base.type === "Array" || base.type === "PipeFuncCall") && (traversal = traverseArray((val) => val, traversal)), traversal === null) throw Error("BUG: unexpected empty traversal");
			return traversal.build(base);
		},
		this_attr(p) {
			let name = p.processString();
			return name === "null" ? {
				type: "Value",
				value: null
			} : name === "true" ? {
				type: "Value",
				value: !0
			} : name === "false" ? {
				type: "Value",
				value: !1
			} : {
				type: "AccessAttribute",
				name
			};
		},
		neg(p) {
			return {
				type: "Neg",
				base: p.process(exprBuilder)
			};
		},
		pos(p) {
			return {
				type: "Pos",
				base: p.process(exprBuilder)
			};
		},
		add(p) {
			return {
				type: "OpCall",
				op: "+",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		sub(p) {
			return {
				type: "OpCall",
				op: "-",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		mul(p) {
			return {
				type: "OpCall",
				op: "*",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		div(p) {
			return {
				type: "OpCall",
				op: "/",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		mod(p) {
			return {
				type: "OpCall",
				op: "%",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		pow(p) {
			return {
				type: "OpCall",
				op: "**",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		comp(p) {
			let left = p.process(exprBuilder);
			return {
				type: "OpCall",
				op: p.processString(),
				left,
				right: p.process(exprBuilder)
			};
		},
		in_range(p) {
			let base = p.process(exprBuilder), isInclusive = p.getMark().name === "inc_range";
			return p.shift(), {
				type: "InRange",
				base,
				left: p.process(exprBuilder),
				right: p.process(exprBuilder),
				isInclusive
			};
		},
		str(p) {
			let value = "";
			loop: for (; p.hasMark();) {
				let mark = p.getMark();
				switch (mark.name) {
					case "str_end":
						value += p.processStringEnd();
						break loop;
					case "str_pause":
						value += p.processStringEnd();
						break;
					case "str_start":
						p.shift();
						break;
					case "single_escape": {
						let char = p.slice(1);
						p.shift(), value += ESCAPE_SEQUENCE[char];
						break;
					}
					case "unicode_hex":
						p.shift(), value += expandHex(p.processStringEnd());
						break;
					default: throw Error(`unexpected mark: ${mark.name}`);
				}
			}
			return {
				type: "Value",
				value
			};
		},
		integer(p) {
			let strValue = p.processStringEnd();
			return {
				type: "Value",
				value: Number(strValue)
			};
		},
		float(p) {
			let strValue = p.processStringEnd();
			return {
				type: "Value",
				value: Number(strValue)
			};
		},
		sci(p) {
			let strValue = p.processStringEnd();
			return {
				type: "Value",
				value: Number(strValue)
			};
		},
		object(p) {
			let attributes = [];
			for (; p.getMark().name !== "object_end";) attributes.push(p.process(OBJECT_BUILDER));
			return p.shift(), {
				type: "Object",
				attributes
			};
		},
		array(p) {
			let elements = [];
			for (; p.getMark().name !== "array_end";) {
				let isSplat = !1;
				p.getMark().name === "array_splat" && (isSplat = !0, p.shift());
				let value = p.process(exprBuilder);
				elements.push({
					type: "ArrayElement",
					value,
					isSplat
				});
			}
			return p.shift(), {
				type: "Array",
				elements
			};
		},
		tuple(p) {
			let members = [];
			for (; p.getMark().name !== "tuple_end";) members.push(p.process(exprBuilder));
			return p.shift(), {
				type: "Tuple",
				members
			};
		},
		func_call(p) {
			let namespace = "global";
			p.getMark().name === "namespace" && (p.shift(), namespace = p.processString());
			let name = p.processString();
			if (namespace === "global" && name === "select") {
				let result = {
					type: "Select",
					alternatives: []
				};
				for (; p.getMark().name !== "func_args_end";) if (p.getMark().name === "pair") {
					if (result.fallback) throw new GroqQueryError("unexpected argument to select()");
					p.shift();
					let condition = p.process(exprBuilder), value = p.process(exprBuilder);
					result.alternatives.push({
						type: "SelectAlternative",
						condition,
						value
					});
				} else {
					if (result.fallback) throw new GroqQueryError("unexpected argument to select()");
					result.fallback = p.process(exprBuilder);
				}
				return p.shift(), result;
			}
			let args = [];
			for (; p.getMark().name !== "func_args_end";) argumentShouldBeSelector(namespace, name, args.length) ? args.push(p.process(SELECTOR_BUILDER)) : args.push(p.process(exprBuilder));
			if (p.shift(), namespace === "global" && (name === "before" || name === "after") && p.parseOptions.mode === "delta") return {
				type: "Context",
				key: name
			};
			if (namespace === "global" && name === "boost" && !p.allowBoost) throw new GroqQueryError("unexpected boost");
			let customFunction = p.customFunctions[`${namespace}::${name}`];
			if (customFunction !== void 0) {
				let FUNCTION_DECL_BUILDER = createFunctionDeclarationBuilder(parseOptions, recursion), funcDecl = new MarkProcessor(p.string, customFunction.marks, p.customFunctions, parseOptions).process(FUNCTION_DECL_BUILDER);
				return validateArity(name, funcDecl.params.length, args.length), mapCustomFunction(funcDecl.body, (body) => walkValidateCustomFunction(body, funcDecl.params), (parameterNode) => resolveFunctionParameter(parameterNode, funcDecl.params, args));
			}
			let funcs = namespaceRegistry[namespace];
			if (!funcs) throw new GroqQueryError(`Undefined namespace: ${namespace}`);
			let funcEntry = funcs[name];
			if (!funcEntry || (funcEntry.arity !== void 0 && validateArity(name, funcEntry.arity, args.length), funcEntry.mode !== void 0 && funcEntry.mode !== p.parseOptions.mode)) throw new GroqQueryError(`Undefined function: ${name}`);
			return {
				type: "FuncCall",
				namespace,
				name,
				args
			};
		},
		pipecall(p) {
			let base = p.process(exprBuilder);
			p.shift();
			let namespace = "global";
			if (p.getMark().name === "namespace" && (p.shift(), namespace = p.processString()), namespace !== "global") throw new GroqQueryError(`Undefined namespace: ${namespace}`);
			let name = p.processString(), args = [], oldAllowBoost = p.allowBoost;
			for (name === "score" && (p.allowBoost = !0);;) {
				let markName = p.getMark().name;
				if (markName === "func_args_end") break;
				if (name === "order") {
					if (markName === "asc") {
						p.shift(), args.push({
							type: "Asc",
							base: p.process(exprBuilder)
						});
						continue;
					} else if (markName === "desc") {
						p.shift(), args.push({
							type: "Desc",
							base: p.process(exprBuilder)
						});
						continue;
					}
				}
				args.push(p.process(exprBuilder));
			}
			p.shift(), p.allowBoost = oldAllowBoost;
			let funcEntry = pipeFunctionRegistry[name];
			if (!funcEntry) throw new GroqQueryError(`Undefined pipe function: ${name}`);
			return funcEntry.arity && validateArity(name, funcEntry.arity, args.length), {
				type: "PipeFuncCall",
				base,
				name,
				args
			};
		},
		pair() {
			throw new GroqQueryError("unexpected =>");
		},
		and(p) {
			return {
				type: "And",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		or(p) {
			return {
				type: "Or",
				left: p.process(exprBuilder),
				right: p.process(exprBuilder)
			};
		},
		not(p) {
			return {
				type: "Not",
				base: p.process(exprBuilder)
			};
		},
		asc() {
			throw new GroqQueryError("unexpected asc");
		},
		desc() {
			throw new GroqQueryError("unexpected desc");
		},
		param(p) {
			let name = p.processString();
			return p.parseOptions.params && p.parseOptions.params.hasOwnProperty(name) ? {
				type: "Value",
				value: p.parseOptions.params[name]
			} : {
				type: "Parameter",
				name
			};
		}
	}, OBJECT_BUILDER = {
		object_expr(p) {
			if (p.getMark().name === "pair") return p.shift(), {
				type: "ObjectConditionalSplat",
				condition: p.process(exprBuilder),
				value: p.process(exprBuilder)
			};
			let value = p.process(exprBuilder);
			return {
				type: "ObjectAttributeValue",
				name: extractPropertyKey(value),
				value
			};
		},
		object_pair(p) {
			let name = p.process(exprBuilder);
			if (name.type !== "Value") throw Error("name must be string");
			let value = p.process(exprBuilder);
			return {
				type: "ObjectAttributeValue",
				name: name.value,
				value
			};
		},
		object_splat(p) {
			return {
				type: "ObjectSplat",
				value: p.process(exprBuilder)
			};
		},
		object_splat_this() {
			return {
				type: "ObjectSplat",
				value: { type: "This" }
			};
		}
	}, TRAVERSE_BUILDER = {
		square_bracket(p) {
			let expr = p.process(exprBuilder), value = tryConstantEvaluate(expr);
			return value && value.type === "number" ? (right) => traverseElement((base) => ({
				type: "AccessElement",
				base,
				index: value.data
			}), right) : value && value.type === "string" ? (right) => traversePlain((base) => ({
				type: "AccessAttribute",
				base,
				name: value.data
			}), right) : (right) => traverseArray((base) => ({
				type: "Filter",
				base,
				expr
			}), right);
		},
		slice(p) {
			let isInclusive = p.getMark().name === "inc_range";
			p.shift();
			let left = p.process(exprBuilder), right = p.process(exprBuilder), leftValue = tryConstantEvaluate(left), rightValue = tryConstantEvaluate(right);
			if (!leftValue || !rightValue || leftValue.type !== "number" || rightValue.type !== "number") throw new GroqQueryError("slicing must use constant numbers");
			return (rhs) => traverseArray((base) => ({
				type: "Slice",
				base,
				left: leftValue.data,
				right: rightValue.data,
				isInclusive
			}), rhs);
		},
		projection(p) {
			let obj = p.process(exprBuilder);
			return (right) => traverseProjection((base) => ({
				type: "Projection",
				base,
				expr: obj
			}), right);
		},
		attr_access(p) {
			let name = p.processString();
			return (right) => traversePlain((base) => ({
				type: "AccessAttribute",
				base,
				name
			}), right);
		},
		deref(p) {
			let attr = null;
			p.getMark().name === "deref_attr" && (p.shift(), attr = p.processString());
			let wrap = (base) => attr ? {
				type: "AccessAttribute",
				base,
				name: attr
			} : base;
			return (right) => traversePlain((base) => wrap({
				type: "Deref",
				base
			}), right);
		},
		array_postfix() {
			return (right) => traverseArray((base) => ({
				type: "ArrayCoerce",
				base
			}), right);
		}
	}, SELECTOR_BUILDER = {
		group(p) {
			return p.process(SELECTOR_BUILDER);
		},
		everything() {
			throw Error("Invalid selector syntax");
		},
		this() {
			throw Error("Invalid selector syntax");
		},
		parent() {
			throw Error("Invalid selector syntax");
		},
		dblparent() {
			throw Error("Invalid selector syntax");
		},
		traverse(p) {
			let node = p.process(SELECTOR_BUILDER);
			for (; p.getMark().name !== "traversal_end";) if (p.getMark().name === "array_postfix") p.shift(), node = {
				type: "ArrayCoerce",
				base: node
			};
			else if (p.getMark().name === "square_bracket") {
				p.shift();
				let expr = p.process(exprBuilder), value = tryConstantEvaluate(expr);
				if (value && value.type === "number") throw Error("Invalid array access expression");
				node = value && value.type === "string" ? {
					type: "AccessAttribute",
					base: node,
					name: value.data
				} : {
					type: "Filter",
					base: node,
					expr
				};
			} else if (p.getMark().name === "attr_access") {
				p.shift();
				let name = p.processString();
				node = {
					type: "AccessAttribute",
					base: node,
					name
				};
			} else if (p.getMark().name === "tuple" || p.getMark().name === "group") {
				let selector = p.process(SELECTOR_BUILDER);
				if (!isSelectorNested$1(selector)) throw Error(`Unexpected result parsing nested selector: ${selector.type}`);
				node = {
					type: "SelectorNested",
					base: node,
					nested: selector
				};
			} else throw Error("Invalid selector syntax");
			return p.shift(), node;
		},
		this_attr(p) {
			return {
				type: "AccessAttribute",
				name: p.processString()
			};
		},
		attr_access() {
			throw Error("Invalid selector syntax");
		},
		neg() {
			throw Error("Invalid selector syntax");
		},
		pos() {
			throw Error("Invalid selector syntax");
		},
		add() {
			throw Error("Invalid selector syntax");
		},
		sub() {
			throw Error("Invalid selector syntax");
		},
		mul() {
			throw Error("Invalid selector syntax");
		},
		div() {
			throw Error("Invalid selector syntax");
		},
		mod() {
			throw Error("Invalid selector syntax");
		},
		pow() {
			throw Error("Invalid selector syntax");
		},
		comp() {
			throw Error("Invalid selector syntax");
		},
		in_range() {
			throw Error("Invalid selector syntax");
		},
		str() {
			throw Error("Invalid selector syntax");
		},
		integer() {
			throw Error("Invalid selector syntax");
		},
		float() {
			throw Error("Invalid selector syntax");
		},
		sci() {
			throw Error("Invalid selector syntax");
		},
		object() {
			throw Error("Invalid selector syntax");
		},
		array() {
			throw Error("Invalid selector syntax");
		},
		tuple(p) {
			let selectors = [];
			for (; p.getMark().name !== "tuple_end";) selectors.push(p.process(SELECTOR_BUILDER));
			return p.shift(), {
				type: "Tuple",
				members: selectors
			};
		},
		func_call(p, mark) {
			let func = exprBuilder.func_call(p, mark);
			if (func.name === "anywhere" && func.args.length === 1) return {
				type: "SelectorFuncCall",
				name: "anywhere",
				arg: func.args[0]
			};
			throw Error("Invalid selector syntax");
		},
		pipecall() {
			throw Error("Invalid selector syntax");
		},
		pair() {
			throw Error("Invalid selector syntax");
		},
		and() {
			throw Error("Invalid selector syntax");
		},
		or() {
			throw Error("Invalid selector syntax");
		},
		not() {
			throw Error("Invalid selector syntax");
		},
		asc() {
			throw Error("Invalid selector syntax");
		},
		desc() {
			throw Error("Invalid selector syntax");
		},
		param() {
			throw Error("Invalid selector syntax");
		}
	};
	return exprBuilder;
}
function extractPropertyKey(node) {
	if (node.type === "AccessAttribute" && !node.base) return node.name;
	if (node.type === "PipeFuncCall" || node.type === "Deref" || node.type === "Map" || node.type === "FlatMap" || node.type === "Projection" || node.type === "Slice" || node.type === "Filter" || node.type === "AccessElement" || node.type === "ArrayCoerce" || node.type === "Group") return extractPropertyKey(node.base);
	throw new GroqQueryError(`Cannot determine property key for type: ${node.type}`);
}
function validateArity(name, arity, count) {
	if (typeof arity == "number") {
		if (count !== arity) throw new GroqQueryError(`Incorrect number of arguments to function ${name}(). Expected ${arity}, got ${count}.`);
	} else if (arity && !arity(count)) throw new GroqQueryError(`Incorrect number of arguments to function ${name}().`);
}
function resolveFunctionParameter(parameter, params, args) {
	if (parameter.type !== "Parameter") throw new GroqQueryError(`Expected parameter node, got ${parameter.type}`);
	let index = params.findIndex((p) => p.name === parameter.name);
	if (index === -1) throw new GroqQueryError(`Missing argument for parameter ${parameter.name} in function call`);
	return args[index];
}
/**
* The function body is one of the forms:
* - $param{…}
* - $param->{…}
* - $param[]{…}
* - $param[]->{…}
*
* https://github.com/sanity-io/go-groq/blob/b7fb57f5aefe080becff9e3522c0b7b52a79ffd0/parser/internal/parserv2/parser.go#L975-L981
*/
function mapCustomFunction(body, bodyMapper, parameterMapper = (n) => n) {
	if (body.type === "Projection") {
		if (body.base.type === "Parameter") return {
			type: "Projection",
			base: parameterMapper(body.base),
			expr: bodyMapper(body.expr)
		};
		if (body.base.type === "Deref" && body.base.base.type === "Parameter") return {
			type: "Projection",
			base: {
				type: "Deref",
				base: parameterMapper(body.base.base)
			},
			expr: bodyMapper(body.expr)
		};
	}
	if (body.type === "Map" && body.base.type === "ArrayCoerce" && body.base.base.type === "Parameter") return {
		type: "Map",
		base: {
			type: "ArrayCoerce",
			base: parameterMapper(body.base.base)
		},
		expr: bodyMapper(body.expr)
	};
	throw new GroqQueryError(`Unexpected function body, must be a projection. Got "${body.type}"`);
}
function argumentShouldBeSelector(namespace, functionName, argCount) {
	return namespace == "diff" && argCount == 2 && ["changedAny", "changedOnly"].includes(functionName);
}
/**
* Error thrown when a GROQ query contains a syntax error.
*
* Provides the position of the error as both a string offset and
* a line/column pair. All values use UTF-16 code unit offsets,
* matching JavaScript string indexing and the LSP default encoding.
*/
var GroqSyntaxError = class extends Error {
	/**
	* 0-based UTF-16 code unit offset from the start of the query string.
	*/
	position;
	/**
	* 1-based line number where the error occurred.
	*/
	line;
	/**
	* 1-based column number within the line, in UTF-16 code units.
	*/
	column;
	name = "GroqSyntaxError";
	constructor(position, query, detail) {
		super(`Syntax error in GROQ query at position ${position}${detail ? `: ${detail}` : ""}`), this.position = position;
		let line = 1, lineStart = 0;
		for (let i = 0; i < position && i < query.length; i++) query[i] === "\n" && (line++, lineStart = i + 1);
		this.line = line, this.column = position - lineStart + 1;
	}
};
/**
* Parses a GROQ query and returns a tree structure.
*/
function parse(input, options = {}) {
	let result = parse$1(input);
	if (result.type === "error") throw new GroqSyntaxError(result.position, input, result.message);
	validateCustomFunctions(input, result.customFunctions, options);
	let processor = new MarkProcessor(input, result.marks, result.customFunctions, options), exprBuilder = createExpressionBuilder(options);
	return processor.process(exprBuilder);
}
function createFunctionDeclarationBuilder(parseOptions, recursion = /* @__PURE__ */ new Set()) {
	return { func_decl(p) {
		let namespace = p.processString(), name = p.processString(), functionId = `${namespace}::${name}`;
		if (recursion.has(functionId)) throw new GroqQueryError(`Recursive function definition detected for ${functionId}`);
		let exprBuilder = createExpressionBuilder(parseOptions, /* @__PURE__ */ new Set([...recursion, functionId])), params = [];
		for (; p.getMark().name !== "func_params_end";) {
			let param = p.process(exprBuilder);
			if (param.type !== "Parameter") throw Error("expected parameter");
			params.push(param);
		}
		if (params.length !== 1) throw new GroqQueryError("Custom functions can only have one parameter");
		return p.shift(), {
			type: "FuncDeclaration",
			namespace,
			name,
			params,
			body: p.process(exprBuilder)
		};
	} };
}
function validateCustomFunctions(query, customFunctions, parseOptions) {
	for (let functionId in customFunctions) {
		if (!customFunctions.hasOwnProperty(functionId)) continue;
		let customFunction = customFunctions[functionId], processor = new MarkProcessor(query, customFunction.marks, customFunctions, parseOptions), FUNCTION_DECL_BUILDER = createFunctionDeclarationBuilder(parseOptions), funcDecl = processor.process(FUNCTION_DECL_BUILDER);
		mapCustomFunction(funcDecl.body, (body) => walkValidateCustomFunction(body, funcDecl.params));
	}
}
var { compare } = new Intl.Collator("en");
createDebug("typeEvaluator:evaluate:trace", { log: console.log.bind(console) });
createDebug("typeEvaluator:evaluate:debug", { log: console.log.bind(console) });
createDebug("typeEvaluator:evaluate:warn");
//#endregion
//#region node_modules/@sanity/sdk/dist/index.js
var import_operators = require_operators();
/**
* Creates a new Sanity resource instance
* @param config - Configuration for the instance (optional)
* @returns A configured SanityInstance
*
* @public
*/
function createSanityInstance(config = {}) {
	let instanceId = randomId(16), disposeListeners = /* @__PURE__ */ new Map(), disposed = { current: !1 }, logger = createLogger("sdk", { instanceContext: {
		instanceId,
		projectId: config.projectId,
		dataset: config.dataset
	} });
	return logger.info("Sanity instance created", {
		hasProjectId: !!config.projectId,
		hasDataset: !!config.dataset,
		hasAuth: !!config.auth,
		hasPerspective: !!config.perspective
	}), logger.debug("Instance configuration", {
		projectId: config.projectId,
		dataset: config.dataset,
		perspective: config.perspective,
		hasStudioConfig: !!config.studio,
		hasStudioTokenSource: !!config.studio?.auth?.token,
		hasAuthProviders: !!config.auth?.providers,
		hasAuthToken: !!config.auth?.token
	}), {
		instanceId,
		config,
		isDisposed: () => disposed.current,
		dispose: () => {
			if (disposed.current) {
				logger.trace("Dispose called on already disposed instance", { internal: !0 });
				return;
			}
			logger.trace("Disposing instance", {
				internal: !0,
				listenerCount: disposeListeners.size
			}), disposed.current = !0, disposeListeners.forEach((listener) => listener()), disposeListeners.clear(), logger.info("Instance disposed");
		},
		onDispose: (cb) => {
			let listenerId = randomId(16);
			return disposeListeners.set(listenerId, cb), () => {
				disposeListeners.delete(listenerId);
			};
		}
	};
}
/**
* Serialises store options into a `@sanity/client` request query object.
* Scalars are stringified and `undefined` values dropped; string arrays pass
* through untouched so the client serialises them as repeated keys
* (`permissions=a&permissions=b`).
*
* @internal
*/
function buildQuery(params) {
	return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== void 0).map(([key, value]) => [key, Array.isArray(value) ? value : String(value)]));
}
/** The API takes `include` as a comma-separated list; sorted so key and query agree */
function serializeInclude$1(include) {
	return include?.length ? [...include].sort().join(",") : void 0;
}
/**
* Fetcher for an organization's applications (`GET /applications`), on the
* shared fetcher cache.
*
* @see https://www.sanity.io/docs/http-reference/applications-api
* @internal
*/
var applications = defineFetcher({
	name: "applications",
	getKey: (_instance, options) => [
		options.organizationId,
		options.type ?? "",
		serializeInclude$1(options.include) ?? "",
		options.limit ?? "",
		options.cursor ?? ""
	].join(":"),
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: "/applications",
		query: buildQuery({
			organizationId: options.organizationId,
			type: options.type,
			include: serializeInclude$1(options.include),
			limit: options.limit,
			cursor: options.cursor
		}),
		tag: "applications.list"
	}))),
	tags: (data) => [{
		type: "application",
		id: "LIST"
	}, ...data.data.map((app) => ({
		type: "application",
		id: app.id
	}))]
});
var application = defineFetcher({
	name: "application",
	getKey: (_instance, applicationId, options) => `${applicationId}:${serializeInclude$1(options?.include) ?? ""}`,
	fetch: (instance) => (applicationId, options) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/applications/${applicationId}`,
		query: buildQuery({ include: serializeInclude$1(options?.include) }),
		tag: "applications.get"
	}))),
	tags: (data) => [{
		type: "application",
		id: data.id
	}]
});
var updateApplication = defineMutation({
	name: "updateApplication",
	mutationFn: (instance) => ({ applicationId, ...body }) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/applications/${applicationId}`,
		method: "PATCH",
		body,
		tag: "applications.update"
	}))),
	invalidates: (_result, { applicationId }) => [{
		type: "application",
		id: "LIST"
	}, {
		type: "application",
		id: applicationId
	}]
});
var deleteApplication = defineMutation({
	name: "deleteApplication",
	mutationFn: (instance) => ({ applicationId }) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/applications/${applicationId}`,
		method: "DELETE",
		tag: "applications.delete"
	}))),
	invalidates: (_result, { applicationId }) => [{
		type: "application",
		id: "LIST"
	}, {
		type: "application",
		id: applicationId
	}]
});
/** The API takes `include` as a comma-separated list; sorted so key and query agree */
function serializeInclude(include) {
	return include?.length ? [...include].sort().join(",") : void 0;
}
/**
* Fetcher for an organization's installations (`GET /installations`), on the
* shared fetcher cache.
*
* @see https://www.sanity.io/docs/http-reference/applications-api
* @internal
*/
var installations = defineFetcher({
	name: "installations",
	getKey: (_instance, options) => [
		options.organizationId,
		serializeInclude(options.include) ?? "",
		options.limit ?? "",
		options.cursor ?? ""
	].join(":"),
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: "/installations",
		query: buildQuery({
			organizationId: options.organizationId,
			include: serializeInclude(options.include),
			limit: options.limit,
			cursor: options.cursor
		}),
		tag: "installations.list"
	}))),
	tags: (data) => [{
		type: "installation",
		id: "LIST"
	}, ...data.data.map((installation) => ({
		type: "installation",
		id: installation.id
	}))]
});
var installation = defineFetcher({
	name: "installation",
	getKey: (_instance, installationId, options) => `${installationId}:${serializeInclude(options?.include) ?? ""}`,
	fetch: (instance) => (installationId, options) => getClientState(instance, {
		apiVersion: "vX",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/installations/${installationId}`,
		query: buildQuery({ include: serializeInclude(options?.include) }),
		tag: "installations.get"
	}))),
	tags: (data) => [{
		type: "installation",
		id: data.id
	}]
});
function resolveOrganizationId(options) {
	let organizationId = options?.organizationId;
	if (!organizationId) throw Error("An organizationId is required to use the organization API.");
	return organizationId;
}
function normalizeOrganizationOptions(options) {
	return {
		includeMembers: options?.includeMembers ?? !1,
		includeFeatures: options?.includeFeatures ?? !1
	};
}
/** @internal */
function getOrganizationCacheKey(_instance, options) {
	let organizationId = resolveOrganizationId(options), { includeMembers, includeFeatures } = normalizeOrganizationOptions(options);
	return `organization:${organizationId}${includeMembers ? ":members" : ""}${includeFeatures ? ":features" : ""}`;
}
/**
* Fetcher for a single organization (`GET /organizations/:id`), on the shared
* fetcher cache. No pre-seeding from the organizations list: it returns a
* subset of the detail fields, and a partial seed would serve as fresh for
* the whole stale window.
*
* @internal
*/
var organization = defineFetcher({
	name: "organization",
	getKey: getOrganizationCacheKey,
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "v2025-02-19",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/organizations/${resolveOrganizationId(options)}`,
		query: buildQuery(normalizeOrganizationOptions(options)),
		tag: "organizations.get"
	}))),
	tags: (data) => [{
		type: "organization",
		id: data.id
	}]
});
var checkPermissions = defineFetcher({
	name: "checkPermissions",
	getKey: (_instance, resourceType, resourceId, permissions) => `${resourceType}:${resourceId}:${[...permissions].sort().join(",")}`,
	fetch: (instance) => (resourceType, resourceId, permissions) => getClientState(instance, {
		apiVersion: "v2025-07-11",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/access/${resourceType}/${resourceId}/user-permissions/me/check`,
		query: { permissions },
		tag: "access.check"
	}).pipe((0, import_cjs.map)((response) => response.data)))),
	tags: (_data, resourceType, resourceId) => [{
		type: "access",
		id: `${resourceType}:${resourceId}`
	}]
});
function normalizeProjectsOptions(options) {
	return {
		organizationId: options?.organizationId,
		includeMembers: options?.includeMembers ?? !1,
		includeFeatures: options?.includeFeatures ?? !0,
		onlyExplicitMembership: options?.onlyExplicitMembership ?? !1
	};
}
/** @internal */
function getProjectsCacheKey(_instance, options) {
	let { organizationId, includeMembers, includeFeatures, onlyExplicitMembership } = normalizeProjectsOptions(options);
	return `projects${organizationId ? `:org:${organizationId}` : ""}${includeMembers ? ":members" : ""}${includeFeatures ? ":features" : ""}${onlyExplicitMembership ? ":explicit" : ""}`;
}
/**
* Fetcher for the current user's projects (`GET /projects`), on the shared
* fetcher cache.
*
* @internal
*/
var projects = defineFetcher({
	name: "projects",
	getKey: getProjectsCacheKey,
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "v2025-02-19",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: "/projects",
		query: buildQuery(normalizeProjectsOptions(options)),
		tag: "projects.list"
	}))),
	tags: (data) => [{
		type: "project",
		id: "LIST"
	}, ...data.map((project) => ({
		type: "project",
		id: project.id
	}))]
});
function normalizeProjectOptions(options) {
	return {
		includeMembers: options?.includeMembers ?? !0,
		includeFeatures: options?.includeFeatures ?? !0
	};
}
function resolveProjectId$1(instance, options) {
	let projectId = options?.projectId ?? instance.config.projectId;
	if (!projectId) throw Error("A projectId is required to use the project API.");
	return projectId;
}
/** @internal */
function getProjectCacheKey(instance, options) {
	let projectId = resolveProjectId$1(instance, options), { includeMembers, includeFeatures } = normalizeProjectOptions(options);
	return `project:${projectId}${includeMembers ? ":members" : ""}${includeFeatures ? ":features" : ""}`;
}
/**
* Fetcher for a single project (`GET /projects/:id`), on the shared fetcher
* cache. Pre-seeds from the default {@link projects} list entry when it can
* satisfy the read — the default list carries features but not members, so
* only `includeMembers: false` reads seed.
*
* @internal
*/
var project = defineFetcher({
	name: "project",
	getKey: getProjectCacheKey,
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "v2025-02-19",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: `/projects/${resolveProjectId$1(instance, options)}`,
		query: buildQuery(normalizeProjectOptions(options)),
		tag: "projects.get"
	}))),
	tags: (data) => [{
		type: "project",
		id: data.id
	}],
	initialData: (instance, options) => {
		if (normalizeProjectOptions(options).includeMembers) return;
		let snapshot = projects.getState(instance).getCurrent();
		if (snapshot.status !== "success") return;
		let projectId = resolveProjectId$1(instance, options), match = snapshot.data.find((item) => item.id === projectId);
		return match && {
			data: match,
			dataUpdatedAt: snapshot.dataUpdatedAt
		};
	}
});
/**
* Encodes a byte array as a base64url string (RFC 4648 §5) with no padding,
* as required for PKCE `code_verifier`/`code_challenge` values.
*
* @internal
*/
function base64UrlEncode(bytes) {
	let binary = "";
	for (let byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function randomString() {
	let bytes = /* @__PURE__ */ new Uint8Array(32);
	return crypto.getRandomValues(bytes), base64UrlEncode(bytes);
}
/**
* Generates a PKCE `code_verifier`
*
* @internal
*/
function generateCodeVerifier() {
	return randomString();
}
/**
* Generates the `state` parameter used to defend against CSRF on the OAuth
* callback.
*
* @internal
*/
function generateState() {
	return randomString();
}
/**
* Derives the PKCE `code_challenge` from a `code_verifier` using
* `base64url(sha256(verifier))` (the `S256` method).
*
* @internal
*/
async function generateCodeChallenge(codeVerifier) {
	let data = new TextEncoder().encode(codeVerifier), digest = await crypto.subtle.digest("SHA-256", data);
	return base64UrlEncode(new Uint8Array(digest));
}
/** sessionStorage key for the PKCE `code_verifier`. */
var OAUTH_VERIFIER_KEY = "__sanity_oauth_verifier";
var OAUTH_STATE_KEY = "__sanity_oauth_state";
var OAUTH_RETURN_TO_KEY = "__sanity_oauth_return_to";
var OAUTH_CALLBACK_PARAMS = [
	"code",
	"state",
	"error",
	"error_description"
];
/** Strips the OAuth callback params from a URL. */
function stripOAuthParams(href) {
	let url = new URL(href, DEFAULT_BASE);
	for (let param of OAUTH_CALLBACK_PARAMS) url.searchParams.delete(param);
	return url.toString();
}
/** Whether `href` is the registered redirect URI (origin + pathname; query and hash ignored). */
function isCallbackRoute(href, redirectUri) {
	let current = new URL(href, DEFAULT_BASE), redirect = new URL(redirectUri, DEFAULT_BASE);
	return current.origin === redirect.origin && current.pathname === redirect.pathname;
}
/**
* Starts the OAuth authorization-code + PKCE flow: generates a `code_verifier`,
* `code_challenge` and `state`, persists the verifier and state to
* `sessionStorage`, then navigates the browser to the authorize endpoint.
*
* @public
*/
var startOAuthAuthorization = bindActionGlobally(authStore, async ({ state, instance }) => {
	let logger = getAuthLogger(instance), options = getOAuthOptions(state.get()), codeVerifier = generateCodeVerifier(), oauthState = generateState(), codeChallenge = await generateCodeChallenge(codeVerifier), session = typeof sessionStorage < "u" ? sessionStorage : void 0;
	session?.setItem(OAUTH_VERIFIER_KEY, codeVerifier), session?.setItem(OAUTH_STATE_KEY, oauthState);
	let currentHref = getDefaultLocation();
	if (currentHref !== "http://localhost") {
		let returnTo = isCallbackRoute(currentHref, options.oauth.redirectUri) ? stripOAuthParams(currentHref) : currentHref;
		session?.setItem(OAUTH_RETURN_TO_KEY, returnTo);
	}
	let authorizeUrl = new URL("/v1/auth/oauth/authorize", options.apiHost ?? "https://api.sanity.io");
	authorizeUrl.searchParams.set("response_type", "code"), authorizeUrl.searchParams.set("client_id", options.oauth.clientId), authorizeUrl.searchParams.set("redirect_uri", options.oauth.redirectUri), authorizeUrl.searchParams.set("state", oauthState), authorizeUrl.searchParams.set("code_challenge", codeChallenge), authorizeUrl.searchParams.set("code_challenge_method", "S256"), appendResourceIndicator(authorizeUrl.searchParams, options.oauth), logger.info("Starting OAuth authorization"), typeof window < "u" && typeof window.location?.assign == "function" && window.location.assign(authorizeUrl.toString());
});
var handleOAuthCallback = bindActionGlobally(authStore, async ({ state, instance }, locationHref = getDefaultLocation()) => {
	let logger = getAuthLogger(instance), options = getOAuthOptions(state.get()), { authState } = state.get();
	if (authState.type === "logging-in" && authState.isExchangingToken) return logger.debug("Skipping OAuth callback - token exchange already in progress"), !1;
	let callbackUrl = new URL(locationHref, DEFAULT_BASE), code = callbackUrl.searchParams.get("code"), returnedState = callbackUrl.searchParams.get("state"), error = callbackUrl.searchParams.get("error"), errorDescription = callbackUrl.searchParams.get("error_description"), session = typeof sessionStorage < "u" ? sessionStorage : void 0, cleanedUrl = stripOAuthParams(locationHref), rejectCallback = (name, message) => authState.type === "logged-in" ? (logger.warn(`${message} — ignoring callback, session already established`), cleanedUrl) : (logger.error(`${message} — rejecting callback`), clearOAuthArtifacts(session), state.set(name, { authState: {
		type: "error",
		error: Error(message)
	} }), cleanedUrl);
	if (error) return rejectCallback("oauthCallbackError", errorDescription ? `${error}: ${errorDescription}` : error);
	if (!code) return logger.debug("No OAuth code found in callback URL"), !1;
	let storedState = session?.getItem("__sanity_oauth_state") ?? null;
	if (!returnedState || !storedState || returnedState !== storedState) return rejectCallback("oauthStateMismatch", "OAuth state mismatch");
	let codeVerifier = session?.getItem("__sanity_oauth_verifier") ?? null;
	if (!codeVerifier) return rejectCallback("oauthVerifierMissing", "OAuth code verifier missing");
	logger.info("Exchanging OAuth code for tokens"), state.set("oauthExchange", { authState: {
		type: "logging-in",
		isExchangingToken: !0
	} });
	try {
		let client = createOAuthClient(options), params = new URLSearchParams({
			grant_type: "authorization_code",
			code,
			code_verifier: codeVerifier,
			redirect_uri: options.oauth.redirectUri,
			client_id: options.oauth.clientId
		});
		appendResourceIndicator(params, options.oauth);
		let tokens = toOAuthTokens(await postTokenRequest(client, params, "oauth.token"));
		options.storageArea?.setItem(options.storageKey, serializeTokens(tokens));
		let returnTo = getSameOriginReturnTo(session, options.oauth.redirectUri);
		return clearOAuthArtifacts(session), logger.info("OAuth tokens obtained, user logged in"), state.set("oauthLoggedIn", {
			authState: createLoggedInAuthState(tokens.accessToken, null),
			oauthTokens: tokens
		}), returnTo ?? cleanedUrl;
	} catch (exchangeError) {
		return logger.error("Failed to exchange OAuth code for tokens", { error: exchangeError }), clearOAuthArtifacts(session), state.set("oauthExchangeError", { authState: {
			type: "error",
			error: exchangeError
		} }), cleanedUrl;
	}
});
var refreshOAuthTokens = bindActionGlobally(authStore, runOAuthTokenRefresh);
var revokeOAuthTokens = bindActionGlobally(authStore, async ({ state, instance }) => {
	let logger = getAuthLogger(instance), options = getOAuthOptions(state.get()), current = state.get().oauthTokens, token = current?.refreshToken ?? current?.accessToken;
	try {
		if (token) {
			let client = createOAuthClient(options), params = new URLSearchParams({
				token,
				client_id: options.oauth.clientId
			});
			await client.request({
				method: "POST",
				url: "/auth/oauth/revoke",
				headers: { "content-type": "application/x-www-form-urlencoded" },
				body: params.toString(),
				tag: "oauth.revoke"
			}), logger.info("OAuth tokens revoked");
		}
	} catch (error) {
		logger.warn("OAuth revoke request failed — clearing local state anyway", { error });
	} finally {
		options.storageArea?.removeItem(options.storageKey), state.set("oauthRevoked", {
			authState: {
				type: "logged-out",
				isDestroyingSession: !1
			},
			oauthTokens: void 0
		});
	}
});
var selectPublicOAuthTokens = createSelector((state) => state.oauthTokens, (oauthTokens) => {
	if (!oauthTokens) return null;
	let { refreshToken: _refreshToken, ...tokens } = oauthTokens;
	return tokens;
});
var getOAuthTokensState = bindActionGlobally(authStore, createStateSourceAction(({ state }) => selectPublicOAuthTokens(state)));
/** Removes the transient PKCE artifacts from session storage. */
function clearOAuthArtifacts(session) {
	session?.removeItem(OAUTH_VERIFIER_KEY), session?.removeItem(OAUTH_STATE_KEY), session?.removeItem(OAUTH_RETURN_TO_KEY);
}
/**
* Reads the stashed pre-authorize location, only honouring it when it shares
* the registered redirect URI's origin so a tampered value cannot redirect
* off-site. (`origin` includes the scheme, so non-http(s) URLs are rejected.)
*/
function getSameOriginReturnTo(session, redirectUri) {
	let returnTo = session?.getItem("__sanity_oauth_return_to") ?? null;
	if (!returnTo) return null;
	try {
		return new URL(returnTo).origin === new URL(redirectUri).origin ? returnTo : null;
	} catch {
		return null;
	}
}
/**
* Handles the auth redirect callback. In OAuth mode this delegates to
* {@link handleOAuthCallback}; otherwise it exchanges the legacy `sid` for a
* long-lived token.
*
* @public
*/
var handleAuthCallback = bindActionGlobally(authStore, async ({ state, instance }, locationHref = getDefaultLocation()) => {
	let logger = getAuthLogger(instance), { providedToken, callbackUrl, clientFactory, apiHost, storageArea, storageKey, oauth } = state.get().options;
	if (providedToken) return logger.debug("Skipping auth callback - token already provided"), !1;
	if (oauth) return logger.debug("OAuth mode - delegating to handleOAuthCallback"), handleOAuthCallback(instance, locationHref);
	let { authState } = state.get();
	if (authState.type === "logging-in" && authState.isExchangingToken) return logger.debug("Skipping auth callback - token exchange already in progress"), !1;
	let cleanedUrl = getCleanedUrl(locationHref), tokenFromUrl = getTokenFromLocation(locationHref);
	if (tokenFromUrl) return logger.info("Auth token found in URL, logging in"), state.set("setTokenFromUrl", { authState: createLoggedInAuthState(tokenFromUrl, null) }), cleanedUrl;
	let authCode = getAuthCode(callbackUrl, locationHref);
	if (!authCode) return logger.debug("No auth code found in callback URL"), !1;
	let parsedUrl = new URL(locationHref), dashboardContext = {};
	try {
		let contextParam = parsedUrl.searchParams.get("_context");
		if (contextParam) {
			let parsedContext = JSON.parse(contextParam);
			parsedContext && typeof parsedContext == "object" && (delete parsedContext.sid, dashboardContext = parsedContext, logger.debug("Dashboard context parsed from callback URL", { hasDashboardContext: !0 }));
		}
	} catch (err) {
		logger.warn("Failed to parse dashboard context from callback URL", { error: err });
	}
	logger.info("Exchanging auth code for token"), state.set("exchangeSessionForToken", {
		authState: {
			type: "logging-in",
			isExchangingToken: !0
		},
		dashboardContext
	});
	try {
		let client = clientFactory({
			apiVersion: DEFAULT_API_VERSION,
			requestTagPrefix: REQUEST_TAG_PREFIX,
			useProjectHostname: !1,
			useCdn: !1,
			...apiHost && { apiHost }
		});
		logger.debug("Fetching token from auth endpoint");
		let { token } = await client.request({
			method: "GET",
			url: "/auth/fetch",
			query: { sid: authCode },
			tag: "fetch-token"
		});
		return logger.info("Auth token obtained successfully, user logged in"), storageArea?.setItem(storageKey, JSON.stringify({ token })), state.set("setToken", { authState: createLoggedInAuthState(token, null) }), cleanedUrl;
	} catch (error) {
		return logger.error("Failed to exchange auth code for token", { error }), state.set("exchangeSessionForTokenError", { authState: {
			type: "error",
			error
		} }), cleanedUrl;
	}
});
var logout = bindActionGlobally(authStore, async ({ state, instance }) => {
	let logger = getAuthLogger(instance), { clientFactory, apiHost, providedToken, storageArea, storageKey, oauth } = state.get().options;
	if (providedToken) {
		logger.debug("Skipping logout - token is statically provided");
		return;
	}
	let { authState } = state.get();
	if (authState.type === "logged-out" && authState.isDestroyingSession) {
		logger.debug("Skipping logout - already in progress");
		return;
	}
	if (oauth) {
		logger.debug("OAuth mode - revoking tokens instead of calling /auth/logout"), state.set("loggingOut", { authState: {
			type: "logged-out",
			isDestroyingSession: !0
		} }), await revokeOAuthTokens(instance);
		return;
	}
	let token = authState.type === "logged-in" && authState.token;
	try {
		if (token) {
			logger.info("Logging out user"), state.set("loggingOut", { authState: {
				type: "logged-out",
				isDestroyingSession: !0
			} });
			let client = clientFactory({
				token,
				requestTagPrefix: REQUEST_TAG_PREFIX,
				apiVersion: DEFAULT_API_VERSION,
				...apiHost && { apiHost },
				useProjectHostname: !1,
				useCdn: !1
			});
			logger.debug("Calling logout endpoint"), await client.request({
				url: "/auth/logout",
				method: "POST",
				tag: "logout"
			});
		} else logger.debug("No token to logout - already logged out");
	} catch (error) {
		throw logger.error("Logout request failed", { error }), error;
	} finally {
		logger.info("User logged out, clearing stored tokens"), state.set("logoutSuccess", {
			authState: {
				type: "logged-out",
				isDestroyingSession: !1
			},
			oauthTokens: void 0
		}), storageArea?.removeItem(storageKey), storageArea?.removeItem(`${storageKey}_last_refresh`);
	}
});
function weaken(node) {
	return Array.isArray(node) ? node.map(weaken) : node && typeof node == "object" ? "_ref" in node ? {
		...node,
		_weak: !0
	} : Object.fromEntries(Object.entries(node).map(([key, value]) => [key, weaken(value)])) : node;
}
/**
* Marks every reference in a content snapshot weak.
*
* A comment's snapshot is written into the addon dataset, but its references
* point at documents in the main one. Left strong, Content Lake would refuse to
* delete any document a snapshot happens to mention, so an old comment could
* pin a document forever.
*
* @internal
*/
function weakenReferencesInContentSnapshot(snapshot) {
	return weaken(snapshot);
}
/**
* Refuses to write a comment that points at nothing.
*
* The type already requires `fieldPath`, but an empty string or an empty path
* array both survive that and normalise to `''`. Such a comment is not merely
* useless: the Studio's comment inspector calls `fromString` on the stored
* path, which throws on `''`, so the inspector crashes for everyone viewing
* that document until the comment is deleted. Cheaper to refuse the write.
*/
function requireFieldPath(fieldPath) {
	let normalized = toCommentFieldPath(fieldPath);
	if (!normalized) throw Error("A comment needs a field path. Comments attach to a field, not to a document as a whole.");
	return normalized;
}
function requireCurrentUserId(instance) {
	let userId = getCurrentUserState(instance).getCurrent()?.id;
	if (!userId) throw Error("Writing a comment requires a logged in user.");
	return userId;
}
/** Waits out discovery, then insists the addon dataset exists. */
async function requireAddonDataset(instance, resource) {
	let datasetName = await (0, import_cjs.firstValueFrom)(getAddonDatasetState(instance, { resource }).observable.pipe((0, import_cjs.filter)((value) => value !== void 0), (0, import_cjs.take)(1)));
	if (!datasetName) throw Error("This project has no comments dataset, so there is no comment to change.");
	return datasetName;
}
async function getWritableClient(instance, resource, { createIfMissing }) {
	let { projectId } = assertDatasetResource(resource);
	return getClient(instance, {
		apiVersion: COMMENTS_API_VERSION,
		projectId,
		dataset: createIfMissing ? await provisionAddonDataset(instance, { resource }) : await requireAddonDataset(instance, resource)
	});
}
function buildCommentPayload(options) {
	let { handle, resource } = options;
	return {
		_id: options.commentId,
		_type: "comment",
		authorId: options.authorId,
		message: options.message,
		threadId: options.threadId,
		...options.parentCommentId ? { parentCommentId: options.parentCommentId } : {},
		status: options.status,
		reactions: null,
		context: {
			tool: "",
			...options.context
		},
		...options.contentSnapshot === void 0 ? {} : { contentSnapshot: weakenReferencesInContentSnapshot(options.contentSnapshot) },
		target: {
			documentRevisionId: options.documentRevisionId ?? "",
			path: {
				field: options.fieldPath,
				...options.selection ? { selection: options.selection } : {}
			},
			document: {
				_dataset: resource.dataset,
				_projectId: resource.projectId,
				_ref: getPublishedId(DocumentId(handle.documentId)),
				_type: "crossDatasetReference",
				_weak: !0
			},
			documentType: handle.documentType,
			...options.documentVersionId ? { documentVersionId: options.documentVersionId } : {}
		}
	};
}
function findComment(state, commentsKey, commentId) {
	let comments = state.get().entries[commentsKey]?.comments;
	return comments && Object.hasOwn(comments, commentId) ? comments[commentId] : void 0;
}
function findCommentById(state, commentId) {
	for (let entry of Object.values(state.get().entries)) {
		let comments = entry?.comments, comment = comments && Object.hasOwn(comments, commentId) ? comments[commentId] : void 0;
		if (comment) return comment;
	}
}
async function postComment(context, handle, payload) {
	let { state, instance, key } = context, commentsKey = getCommentsKey(toCommentsKeyParts(instance, handle));
	state.set("addComment", addComment(commentsKey, payload));
	try {
		let created = await (await getWritableClient(instance, key.resource, { createIfMissing: !0 })).createIfNotExists(payload, { tag: "comments.create" });
		return state.set("receiveComment", receiveComment(commentsKey, created)), normalizeComment(created);
	} catch (error) {
		throw state.set("setCommentCreateError", setCommentCreateError(payload._id, error instanceof Error ? error : Error(String(error)))), error;
	}
}
bindActionByResource(commentsStore, async (context, options) => {
	let { instance, key } = context, perspective = options.perspective ?? instance.config.perspective, fieldPath = requireFieldPath(options.fieldPath);
	return postComment(context, options, buildCommentPayload({
		authorId: requireCurrentUserId(instance),
		commentId: options.commentId ?? randomUuid(),
		contentSnapshot: options.contentSnapshot,
		context: options.context,
		documentRevisionId: options.documentRevisionId,
		handle: options,
		message: options.message,
		resource: assertDatasetResource(key.resource),
		fieldPath,
		selection: options.selection,
		status: options.status ?? "open",
		threadId: options.threadId ?? randomUuid(),
		...isReleasePerspective(perspective) ? { documentVersionId: perspective.releaseName } : {}
	}));
});
bindActionByResource(commentsStore, async (context, options) => {
	let { instance, key, state } = context, parent = findComment(state, getCommentsKey(toCommentsKeyParts(instance, options)), options.parentCommentId), threadId = options.threadId ?? parent?.threadId;
	if (!threadId) throw Error(`Cannot reply to "${options.parentCommentId}": it is not loaded, so pass its threadId.`);
	let status = parent?.status ?? options.status;
	if (!status) throw Error(`Cannot reply to "${options.parentCommentId}": it is not loaded, so pass its status.`);
	let perspective = options.perspective ?? instance.config.perspective;
	return postComment(context, options, buildCommentPayload({
		authorId: requireCurrentUserId(instance),
		commentId: options.commentId ?? randomUuid(),
		handle: options,
		message: options.message,
		parentCommentId: parent?.parentCommentId ?? options.parentCommentId,
		resource: assertDatasetResource(key.resource),
		fieldPath: requireFieldPath(options.fieldPath ?? parent?.target.path?.field ?? ""),
		status,
		threadId,
		...isReleasePerspective(perspective) ? { documentVersionId: perspective.releaseName } : {}
	}));
});
bindActionByResource(commentsStore, async ({ state, instance, key }, { commentId, message }) => {
	let lastEditedAt = (/* @__PURE__ */ new Date()).toISOString(), transactionId = randomUuid(), previous = findCommentById(state, commentId);
	previous && (state.set("setPendingTransaction", setPendingTransaction(commentId, transactionId)), state.set("updateComment", applyCommentUpdate(commentId, {
		message,
		lastEditedAt
	})));
	try {
		let client = await getWritableClient(instance, key.resource, { createIfMissing: !1 });
		await client.transaction().transactionId(transactionId).patch(client.patch(commentId).set({
			message,
			lastEditedAt
		})).commit({ tag: "comments.update" }), previous && state.set("clearPendingTransaction", clearPendingTransaction(commentId));
	} catch (error) {
		throw previous && state.set("rollbackCommentUpdate", rollbackCommentUpdate(commentId, transactionId, previous)), error;
	}
});
bindActionByResource(commentsStore, async ({ state, instance, key }, { commentId, status }) => {
	let transactionId = randomUuid(), previousComments = [];
	for (let entry of Object.values(state.get().entries)) for (let candidate of Object.values(entry?.comments ?? {})) (candidate._id === commentId || candidate.parentCommentId === commentId) && (previousComments.push(candidate), state.set("setPendingTransaction", setPendingTransaction(candidate._id, transactionId)), state.set("updateCommentStatus", applyCommentUpdate(candidate._id, { status })));
	try {
		await (await getWritableClient(instance, key.resource, { createIfMissing: !1 })).mutate([{ patch: {
			id: commentId,
			set: { status }
		} }, { patch: {
			query: "*[_type == \"comment\" && parentCommentId == $commentId]",
			params: { commentId },
			set: { status }
		} }], {
			transactionId,
			tag: "comments.set-status"
		});
		for (let previous of previousComments) state.set("clearPendingTransaction", clearPendingTransaction(previous._id));
	} catch (error) {
		for (let previous of previousComments) state.set("rollbackCommentUpdate", rollbackCommentUpdate(previous._id, transactionId, previous));
		throw error;
	}
});
bindActionByResource(commentsStore, async ({ state, instance, key }, { commentId }) => {
	let removed = Object.entries(state.get().entries).flatMap(([entryKey, entry]) => {
		let comments = Object.values(entry?.comments ?? {}).filter((comment) => comment._id === commentId || comment.parentCommentId === commentId);
		return comments.length ? [{
			key: entryKey,
			comments
		}] : [];
	});
	state.set("removeComment", removeCommentById(commentId));
	try {
		await (await getWritableClient(instance, key.resource, { createIfMissing: !1 })).mutate([{ delete: {
			query: "*[_type == \"comment\" && parentCommentId == $commentId]",
			params: { commentId }
		} }, { delete: { id: commentId } }], { tag: "comments.remove" });
	} catch (error) {
		throw state.set("restoreComments", restoreComments(removed)), error;
	}
});
function resolveProjectId(instance, options) {
	let projectId = options?.projectId ?? instance.config.projectId;
	if (!projectId) throw Error("A projectId is required to use the datasets API.");
	return projectId;
}
/**
* Fetcher for a project's datasets (`GET /datasets`), on the shared fetcher
* cache.
*
* @internal
*/
var datasets = defineFetcher({
	name: "datasets",
	getKey: resolveProjectId,
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "v2025-02-19",
		projectId: resolveProjectId(instance, options),
		useProjectHostname: !0
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.datasets.list()))
});
/**
* The id of the specific document a user is editing under a given perspective:
* the draft, the published document, or a release version.
*
* Distinct from {@link getEffectiveDocumentId}, which resolves the canonical key a
* document's state is stored under and so collapses a draft onto its published id.
* This one keeps them apart, because some things compare the exact id. Presence is
* the motivating case: the Studio's field indicators match the id its form is on,
* exactly, so an app reporting the published id shows up in the Studio at document
* level while never lighting up a single field.
*
* @remarks
* Resolved from the handle alone, which is right whenever a draft or version
* exists, so for any document actually being edited. The Studio additionally falls
* back to whichever document exists, so for a published document nobody has edited
* yet its form sits on the published id where this returns the draft id. Matching
* that would mean reading document state, which presence deliberately does not
* depend on.
*
* @internal
*/
function getEditingDocumentId(doc) {
	return doc.liveEdit ? getPublishedId(DocumentId(doc.documentId)) : isReleasePerspective(doc.perspective) ? getVersionId(DocumentId(doc.documentId), doc.perspective.releaseName) : doc.perspective === "published" ? getPublishedId(DocumentId(doc.documentId)) : getDraftId(DocumentId(doc.documentId));
}
function getEffectiveDocumentId(doc) {
	return doc.liveEdit ? doc.documentId : isReleasePerspective(doc.perspective) ? getVersionId(DocumentId(doc.documentId), doc.perspective.releaseName) : getPublishedId(DocumentId(doc.documentId));
}
/**
* When a document has no more subscribers, its state is cleaned up and removed
* from the store. A delay used to prevent re-creating resources when the last
* subscriber is removed quickly before another one is added. This is helpful
* when used in a frontend where components may suspend or transition to
* different views quickly.
*/
var API_VERSION$2 = "v2025-05-06";
/**
* Returns the full release document ID for the given release name.
* e.g. `getReleaseDocumentId('my-release') === '_.releases.my-release'`
* @beta
*/
function getReleaseDocumentId(releaseId) {
	return `_.releases.${releaseId}`;
}
var RELEASE_ACTION_TYPES = /* @__PURE__ */ new Set([
	"release.create",
	"release.edit",
	"release.publish",
	"release.schedule",
	"release.unschedule",
	"release.archive",
	"release.unarchive",
	"release.delete"
]);
function isReleaseAction(action) {
	return RELEASE_ACTION_TYPES.has(action.type);
}
function generateArrayKey(length = 12) {
	let numBytes = Math.ceil(length / 2), bytes = crypto.getRandomValues(new Uint8Array(numBytes));
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, length);
}
function memoize(fn) {
	let cache = /* @__PURE__ */ new WeakMap();
	return ((input) => {
		if (!input || typeof input != "object") return fn(input);
		let cached = cache.get(input);
		if (cached) return cached;
		let result = fn(input);
		return cache.set(input, result), result;
	});
}
/**
* Recursively traverse a value. When an array is encountered, ensure that
* each object item has a _key property. Memoized such that sub-objects that
* have not changed aren't re-computed.
*/
var ensureArrayKeysDeep = memoize((input) => {
	if (!input || typeof input != "object") return input;
	if (Array.isArray(input)) return !input.length || typeof input[0] != "object" || input.every(isKeyedObject) ? input : input.map((item) => !item || typeof item != "object" ? item : isKeyedObject(item) ? ensureArrayKeysDeep(item) : {
		...ensureArrayKeysDeep(item),
		_key: generateArrayKey()
	});
	let entries = Object.entries(input).map(([key, value]) => [key, ensureArrayKeysDeep(value)]);
	return entries.every(([key, value]) => input[key] === value) ? input : Object.fromEntries(entries);
});
/**
* Whether every array-addressing segment (keyed `[_key=="…"]` or numeric
* index) in the given match path resolves to an existing array item.
*
* This mirrors Content Lake, which auto-creates missing *object* properties
* when setting but never creates *array items*:
*
* ```js
* // object properties are created, even nested ones:
* set({}, {'meta.author.name': 'Ada'})
* // -> {meta: {author: {name: 'Ada'}}}                    (applies)
*
* // array items are not:
* set({items: [{_key: 'a'}]}, {'items[_key=="b"].title': 'x'})
* // -> {items: [{_key: 'a'}]}                             (no-op)
* ```
*
* Without this filter, the second example fabricated a degenerate item
* (`{title: 'x'}`, no `_key`) that would never exist on the server, which
* is how concurrent Portable Text edits grew phantom span-less children.
*/
function resolvesArraySegments(input, path) {
	let current = input;
	for (let segment of path) {
		if (typeof segment == "string") {
			current = typeof current == "object" && current && !Array.isArray(current) ? current[segment] : void 0;
			continue;
		}
		if (!Array.isArray(current)) return !1;
		if (isKeySegment(segment)) {
			let index = getIndexForKey(current, segment._key);
			if (index === void 0) return !1;
			current = current[index];
		} else {
			let index = segment < 0 ? current.length + segment : segment;
			if (!(index in current)) return !1;
			current = current[index];
		}
	}
	return !0;
}
function set(input, pathExpressionValues) {
	return ensureArrayKeysDeep(Object.entries(pathExpressionValues).flatMap(([pathExpression, replacementValue]) => Array.from(jsonMatch(input, pathExpression)).map((matchEntry) => ({
		...matchEntry,
		replacementValue
	}))).filter(({ path }) => resolvesArraySegments(input, path)).reduce((acc, { path, replacementValue }) => setDeep(acc, path, replacementValue), input));
}
function setIfMissing(input, pathExpressionValues) {
	return ensureArrayKeysDeep(Object.entries(pathExpressionValues).flatMap(([pathExpression, replacementValue]) => Array.from(jsonMatch(input, pathExpression)).map((matchEntry) => ({
		...matchEntry,
		replacementValue
	}))).filter((matchEntry) => matchEntry.value === null || matchEntry.value === void 0).filter(({ path }) => resolvesArraySegments(input, path)).reduce((acc, { path, replacementValue }) => setDeep(acc, path, replacementValue), input));
}
function unset(input, pathExpressions) {
	return ensureArrayKeysDeep(pathExpressions.flatMap((pathExpression) => Array.from(jsonMatch(input, pathExpression))).reverse().reduce((acc, { path }) => unsetDeep(acc, path), input));
}
function insert(input, { items, ...insertPatch }) {
	let operation, pathExpression;
	if ("before" in insertPatch ? (operation = "before", pathExpression = insertPatch.before) : "after" in insertPatch ? (operation = "after", pathExpression = insertPatch.after) : "replace" in insertPatch && (operation = "replace", pathExpression = insertPatch.replace), !operation || typeof pathExpression != "string" || !pathExpression.length) return input;
	let arrayPath = slicePath(pathExpression, 0, -1), positionPath = slicePath(pathExpression, -1), result = input;
	for (let { path, value } of jsonMatch(input, arrayPath)) {
		if (!Array.isArray(value)) continue;
		let arr = value;
		switch (operation) {
			case "replace": {
				let indexesToRemove = /* @__PURE__ */ new Set(), position = Infinity;
				for (let itemMatch of jsonMatch(arr, positionPath)) {
					if (itemMatch.path.length !== 1) continue;
					let [segment] = itemMatch.path;
					if (typeof segment == "string") continue;
					let index;
					typeof segment == "number" && (index = segment), typeof index == "number" && index < 0 && (index = arr.length + index), isKeySegment(segment) && (index = getIndexForKey(arr, segment._key)), typeof index == "number" && (index < 0 && (index = arr.length + index), indexesToRemove.add(index), index < position && (position = index));
				}
				if (position === Infinity) continue;
				arr = arr.map((item, index) => ({
					item,
					index
				})).filter(({ index }) => !indexesToRemove.has(index)).map(({ item }) => item), arr = [
					...arr.slice(0, position),
					...items,
					...arr.slice(position, arr.length)
				];
				break;
			}
			case "before": {
				let position = Infinity;
				for (let itemMatch of jsonMatch(arr, positionPath)) {
					if (itemMatch.path.length !== 1) continue;
					let [segment] = itemMatch.path;
					if (typeof segment == "string") continue;
					let index;
					typeof segment == "number" && (index = segment), typeof index == "number" && index < 0 && (index = arr.length + index), isKeySegment(segment) && (index = getIndexForKey(arr, segment._key)), typeof index == "number" && (index < 0 && (index = arr.length - index), index < position && (position = index));
				}
				if (position === Infinity) continue;
				arr = [
					...arr.slice(0, position),
					...items,
					...arr.slice(position, arr.length)
				];
				break;
			}
			case "after": {
				let position = -Infinity;
				for (let itemMatch of jsonMatch(arr, positionPath)) {
					if (itemMatch.path.length !== 1) continue;
					let [segment] = itemMatch.path;
					if (typeof segment == "string") continue;
					let index;
					typeof segment == "number" && (index = segment), typeof index == "number" && index < 0 && (index = arr.length + index), isKeySegment(segment) && (index = getIndexForKey(arr, segment._key)), typeof index == "number" && index > position && (position = index);
				}
				if (position === -Infinity) continue;
				arr = [
					...arr.slice(0, position + 1),
					...items,
					...arr.slice(position + 1, arr.length)
				];
				break;
			}
			default: continue;
		}
		result = setDeep(result, path, arr);
	}
	return ensureArrayKeysDeep(result);
}
function inc(input, pathExpressionValues) {
	return ensureArrayKeysDeep(Object.entries(pathExpressionValues).flatMap(([pathExpression, valueToAdd]) => Array.from(jsonMatch(input, pathExpression)).map((matchEntry) => ({
		...matchEntry,
		valueToAdd
	}))).filter((matchEntry) => typeof matchEntry.value == "number").reduce((acc, { path, value, valueToAdd }) => setDeep(acc, path, value + valueToAdd), input));
}
function dec$1(input, pathExpressionValues) {
	return ensureArrayKeysDeep(inc(input, Object.fromEntries(Object.entries(pathExpressionValues).filter(([, value]) => typeof value == "number").map(([key, value]) => [key, -value]))));
}
function diffMatchPatch(input, pathExpressionValues) {
	return ensureArrayKeysDeep(Object.entries(pathExpressionValues).flatMap(([pathExpression, dmp]) => Array.from(jsonMatch(input, pathExpression)).map((m) => ({
		...m,
		dmp
	}))).filter((i) => i.value !== void 0).map(({ path, value, dmp }) => {
		if (typeof value != "string") throw Error(`Can't diff-match-patch \`${JSON.stringify(value)}\` at path \`${stringifyPath(path)}\`, because it is not a string`);
		let [nextValue] = apply(parse$2(dmp), value, { allowExceedingIndices: !0 });
		return {
			path,
			value: nextValue
		};
	}).reduce((acc, { path, value }) => setDeep(acc, path, value), input));
}
function ifRevisionID(input, revisionId) {
	let inputRev = typeof input == "object" && input && "_rev" in input && typeof input._rev == "string" ? input._rev : void 0;
	if (typeof inputRev != "string") throw Error("Patch specified `ifRevisionID` but could not find document's revision ID.");
	if (revisionId !== inputRev) throw Error(`Patch's \`ifRevisionID\` \`${revisionId}\` does not match document's revision ID \`${inputRev}\``);
	return input;
}
function setDeep(input, path, value) {
	let [currentSegment, ...restOfPath] = path;
	if (currentSegment === void 0) return value;
	if (typeof input != "object" || !input) {
		if (typeof currentSegment == "string") return { [currentSegment]: setDeep(null, restOfPath, value) };
		let index;
		if (isKeySegment(currentSegment)) index = 0;
		else if (typeof currentSegment == "number" && currentSegment >= 0) index = currentSegment;
		else return input;
		return [...Array.from({ length: index }).fill(null), setDeep(null, restOfPath, value)];
	}
	if (Array.isArray(input)) {
		let index;
		return isKeySegment(currentSegment) ? index = getIndexForKey(input, currentSegment._key) ?? input.length : typeof currentSegment == "number" && (index = currentSegment < 0 ? input.length + currentSegment : currentSegment), index === void 0 ? input : index in input ? input.map((nestedInput, i) => i === index ? setDeep(nestedInput, restOfPath, value) : nestedInput) : [
			...input,
			...Array.from({ length: index - input.length }).fill(null),
			setDeep(null, restOfPath, value)
		];
	}
	return typeof currentSegment == "object" ? input : currentSegment in input ? Object.fromEntries(Object.entries(input).map(([key, nestedInput]) => key === currentSegment ? [key, setDeep(nestedInput, restOfPath, value)] : [key, nestedInput])) : {
		...input,
		[currentSegment]: setDeep(null, restOfPath, value)
	};
}
function unsetDeep(input, path) {
	let [currentSegment, ...restOfPath] = path;
	if (currentSegment === void 0 || typeof input != "object" || !input) return input;
	let _segment;
	if (isKeySegment(currentSegment) ? _segment = getIndexForKey(input, currentSegment._key) : (typeof currentSegment == "string" || typeof currentSegment == "number") && (_segment = currentSegment), _segment === void 0) return input;
	let segment = _segment;
	return typeof segment == "number" && Array.isArray(input) && (segment = segment < 0 ? input.length + segment : segment), segment in input ? restOfPath.length ? Array.isArray(input) ? input.map((nestedInput, index) => index === segment ? unsetDeep(nestedInput, restOfPath) : nestedInput) : Object.fromEntries(Object.entries(input).map(([key, value]) => key === segment ? [key, unsetDeep(value, restOfPath)] : [key, value])) : Array.isArray(input) ? input.filter((_nestedInput, index) => index !== segment) : Object.fromEntries(Object.entries(input).filter(([key]) => key !== segment.toString())) : input;
}
/**
* Exposes the patch operations used by {@link processMutations}.
*
* @remarks
* Property order determines execution order in {@link processMutations}:
* `ifRevisionID`, `set`, `setIfMissing`, `unset`, `inc`, `dec`, `insert`,
* then `diffMatchPatch`. Reordering the properties changes mutation results.
* Freezes the collection to prevent callers from replacing the functions
* used by the SDK's mutation evaluator.
*
* @see https://www.sanity.io/docs/http-mutations#5b4db1396e56
*
* @example
* ```ts
* const document = {items: [{_key: 'a', title: 'Before'}]}
* const updated = patchOperations.set<typeof document>(document, {
*   'items[_key=="a"].title': 'After',
* })
* ```
*
* @internal
*/
var patchOperations = Object.freeze({
	ifRevisionID,
	set,
	setIfMissing,
	unset,
	inc,
	dec: dec$1,
	insert,
	diffMatchPatch
});
/**
* Implements ID generation:
*
* A create mutation creates a new document. It takes the literal document
* content as its argument. The rules for the new document's identifier are as
* follows:
*
* - If the `_id` attribute is missing, then a new, random, unique ID is
*   generated.
* - If the `_id` attribute is present but ends with `.`, then it is used as a
*   prefix for a new, random, unique ID.
* - If the _id attribute is present, it is used as-is.
*
* [- source](https://www.sanity.io/docs/http-mutations#c732f27330a4)
*/
function getId(id) {
	return !id || typeof id != "string" ? randomUuid() : id.endsWith(".") ? `${id}${randomUuid()}` : id;
}
function getDocumentIds(selection) {
	if ("id" in selection) {
		let ids = (Array.isArray(selection.id) ? selection.id : [selection.id]).filter((id) => typeof id == "string");
		return Array.from(new Set(ids));
	}
	if ("query" in selection) throw Error("'query' in mutations is not supported.");
	return [];
}
/**
* Applies mutations to an in-memory set of Sanity documents.
* Deleted documents remain in the returned set with a value of `null`.
*
* Include every document affected by `mutations` in `documents`, using `null`
* for documents that do not exist.
*
* Returns `documents` itself when `mutations` is empty. Otherwise, returns a
* shallow copy of that object. The result can reuse document objects and
* nested objects from `documents`. Mutating a reused object through the
* result also changes the input.
*
* Sets `_rev` to `transactionId` on created, replaced, and patched documents.
* Uses `timestamp` for timestamps unless the mutation preserves them.
* Ignores `merge` patches; `inc` and `dec` skip values that are not numbers.
* Generates document IDs when omitted or ending in `.`.
* Patch operations can generate missing array keys.
*
* Does not persist documents or run Content Lake's server validation.
*
* @throws If a selection uses a query, a `create` targets an existing document,
* or a `patch` targets a document that does not exist.
* @throws If a patch operation fails, including a revision check failure or
* `diffMatchPatch` applied to a value other than a string or `undefined`.
*
* @internal
*/
function processMutations({ documents, mutations, transactionId, timestamp }) {
	if (!mutations.length) return documents;
	let dataset = { ...documents }, now = timestamp || (/* @__PURE__ */ new Date()).toISOString();
	for (let mutation of mutations) {
		if ("create" in mutation) {
			let id = getId(mutation.create._id);
			if (dataset[id]) throw Error(`Cannot create document with \`_id\` \`${id}\` because another document with the same ID already exists.`);
			dataset[id] = {
				_createdAt: now,
				_updatedAt: now,
				...mutation.create,
				_rev: transactionId,
				_id: id
			};
			continue;
		}
		if ("createOrReplace" in mutation) {
			let id = getId(mutation.createOrReplace._id), prev = dataset[id];
			dataset[id] = {
				...mutation.createOrReplace,
				_createdAt: prev?._createdAt || typeof mutation.createOrReplace._createdAt == "string" && mutation.createOrReplace._createdAt || now,
				_updatedAt: prev ? now : typeof mutation.createOrReplace._updatedAt == "string" && mutation.createOrReplace._updatedAt || now,
				_rev: transactionId,
				_id: id
			};
			continue;
		}
		if ("createIfNotExists" in mutation) {
			let id = getId(mutation.createIfNotExists._id);
			if (dataset[id]) continue;
			dataset[id] = {
				_createdAt: now,
				_updatedAt: now,
				...mutation.createIfNotExists,
				_rev: transactionId,
				_id: id
			};
			continue;
		}
		if ("delete" in mutation) {
			for (let id of getDocumentIds(mutation.delete)) dataset[id] = null;
			continue;
		}
		if ("patch" in mutation) {
			let { patch } = mutation, patched = getDocumentIds(patch).map((id) => {
				if (!dataset[id]) throw Error(`Cannot patch document with ID \`${id}\` because it was not found.`);
				return Object.entries(patchOperations).reduce((acc, [type, operation]) => patch[type] ? operation(acc, patch[type]) : acc, dataset[id]);
			});
			for (let result of patched) dataset[result._id] = {
				...result,
				_rev: transactionId,
				_updatedAt: now
			};
			continue;
		}
	}
	return dataset;
}
var OutOfSyncError = class extends Error {
	constructor(message, state) {
		super(message), _defineProperty(
			this,
			/**
			* Attach state to the error for debugging/reporting
			*/
			"state",
			void 0
		), this.name = "OutOfSyncError", this.state = state;
	}
};
var DeadlineExceededError = class extends OutOfSyncError {
	constructor(message, state) {
		super(message, state), this.name = "DeadlineExceededError";
	}
};
var MaxBufferExceededError = class extends OutOfSyncError {
	constructor(message, state) {
		super(message, state), this.name = "MaxBufferExceededError";
	}
};
/**
* Orders the given mutation events into chains where each event's
* `previousRev` points at another event's `resultRev`. Events whose
* `previousRev` matches no other event start a new chain. The buffer may have
* multiple holes in it, so multiple chains can exist at once.
*/
function toOrderedChains(events) {
	return events.filter((event) => !events.some((other) => other.resultRev === event.previousRev)).map((start) => {
		let chain = [], current = start;
		for (; current;) {
			chain.push(current);
			let currentResultRev = current.resultRev;
			current = events.find((event) => event.previousRev === currentResultRev);
		}
		return chain;
	});
}
/**
* Discards the leading events of a chain up to and including the event whose
* `resultRev` equals the given revision. These events describe changes that
* are already reflected in the current base (e.g. events replayed by a
* resumed listener after the snapshot was refetched).
*/
function discardChainTo(chain, revision) {
	let revisionIndex = chain.findIndex((event) => event.resultRev === revision);
	return revisionIndex === -1 ? chain : chain.slice(revisionIndex + 1);
}
/**
* Takes an input observable of listener events that might arrive out of order, and emits them in sequence
* If we receive mutation events that doesn't line up in [previousRev, resultRev] pairs we'll put them in a buffer and
* check if we have an unbroken chain every time we receive a new event
*
* Buffered chains that lead up to the current base revision are discarded:
* they describe changes already reflected in the base (e.g. events replayed
* by a resumed listener after the snapshot was refetched)
*
* If the buffer grows beyond `maxBufferSize`, or if `resolveChainDeadline` milliseconds passes before the chain resolves
* an OutOfSyncError will be thrown on the stream
*
* @internal
*/
function sortListenerEvents(options) {
	let { resolveChainDeadline = 3e4, maxBufferSize = 20 } = options || {};
	return (input$) => input$.pipe((0, import_operators.scan)((state, event) => {
		if (event.type === "sync") return {
			base: { revision: event.document?._rev },
			buffer: [],
			emitEvents: [event]
		};
		if (event.type === "mutation") {
			if (!state.base) throw Error("Invalid state. Cannot process mutation event without a base sync event");
			let baseRevision = state.base.revision, chains = toOrderedChains(state.buffer.concat(event)).map((chain) => discardChainTo(chain, baseRevision)).filter((chain) => chain.length > 0), applicable = chains.find((chain) => chain[0].previousRev === baseRevision), buffer = chains.filter((chain) => chain !== applicable).flat();
			if (applicable) {
				let last = applicable[applicable.length - 1];
				return {
					base: { revision: last.transition === "disappear" ? void 0 : last.resultRev },
					buffer,
					emitEvents: applicable
				};
			}
			if (buffer.length >= maxBufferSize) throw new MaxBufferExceededError(`Too many unchainable mutation events (${buffer.length}) waiting to resolve.`, {
				base: { revision: baseRevision },
				buffer,
				emitEvents: []
			});
			return {
				base: { revision: baseRevision },
				buffer,
				emitEvents: []
			};
		}
		return {
			...state,
			emitEvents: [event]
		};
	}, {
		base: void 0,
		buffer: [],
		emitEvents: []
	}), (0, import_cjs.switchMap)((state) => state.buffer.length > 0 ? (0, import_cjs.concat)((0, import_cjs.of)(state), (0, import_cjs.timer)(resolveChainDeadline).pipe((0, import_operators.mergeMap)(() => (0, import_cjs.throwError)(() => new DeadlineExceededError(`Did not resolve chain within a deadline of ${resolveChainDeadline}ms`, state))))) : (0, import_cjs.of)(state)), (0, import_operators.mergeMap)((state) => (0, import_cjs.of)(...state.emitEvents)));
}
var listen$1 = ({ state }, documentId) => {
	let { sharedListener, fetchDocument } = state.get();
	return sharedListener.events.pipe((0, import_cjs.concatMap)((e) => e.type === "welcome" || e.type === "reset" ? fetchDocument(documentId).pipe((0, import_cjs.map)((document) => ({
		type: "sync",
		document
	}))) : e.type === "mutation" && e.documentId === documentId ? (0, import_cjs.of)(e) : import_cjs.EMPTY), sortListenerEvents(), (0, import_cjs.withLatestFrom)(state.observable.pipe((0, import_cjs.map)((s) => s.documentStates[documentId]), (0, import_cjs.filter)(Boolean), (0, import_cjs.distinctUntilChanged)())), (0, import_cjs.map)(([next, documentState]) => {
		if (next.type === "sync") return {
			type: "sync",
			documentId,
			document: next.document,
			revision: next.document?._rev,
			timestamp: next.document?._updatedAt ?? (/* @__PURE__ */ new Date()).toISOString()
		};
		let [document] = Object.values(processMutations({
			documents: { [documentId]: documentState.remote },
			mutations: next.mutations,
			transactionId: next.transactionId,
			timestamp: next.timestamp
		})), { previousRev, transactionId, timestamp } = next;
		return {
			type: "mutation",
			documentId,
			document: document ?? null,
			revision: transactionId,
			timestamp,
			mutations: next.mutations,
			...previousRev && { previousRev }
		};
	}));
};
function _checkPrivateRedeclaration(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function _classPrivateMethodInitSpec(e, a) {
	_checkPrivateRedeclaration(e, a), a.add(e);
}
function _classPrivateFieldInitSpec(e, t, a) {
	_checkPrivateRedeclaration(e, t), t.set(e, a);
}
function _assertClassBrand(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function _classPrivateFieldGet2(s, a) {
	return s.get(_assertClassBrand(s, a));
}
var _rootMap = /* @__PURE__ */ new WeakMap();
var _idCache = /* @__PURE__ */ new WeakMap();
var _MultiKeyWeakMap_brand = /* @__PURE__ */ new WeakSet();
var MultiKeyWeakMap = class {
	constructor() {
		_classPrivateMethodInitSpec(this, _MultiKeyWeakMap_brand), _classPrivateFieldInitSpec(this, _rootMap, /* @__PURE__ */ new WeakMap()), _classPrivateFieldInitSpec(this, _idCache, /* @__PURE__ */ new WeakMap());
	}
	/**
	* Retrieves the value associated with the array of keys.
	* The keys are de-duplicated and sorted so that the order does not matter.
	*/
	get(keys) {
		let arrangedKeys = _assertClassBrand(_MultiKeyWeakMap_brand, this, _arrangeKeys).call(this, keys);
		return _assertClassBrand(_MultiKeyWeakMap_brand, this, _getDeep).call(this, arrangedKeys, _classPrivateFieldGet2(_rootMap, this));
	}
	/**
	* Associates the value with the given array of keys.
	*/
	set(keys, value) {
		let arrangedKeys = _assertClassBrand(_MultiKeyWeakMap_brand, this, _arrangeKeys).call(this, keys);
		_assertClassBrand(_MultiKeyWeakMap_brand, this, _setDeep).call(this, arrangedKeys, _classPrivateFieldGet2(_rootMap, this), value);
	}
};
/**
* Assigns a numeric ID to the key.
*/
function _assignId(key) {
	var _MultiKeyWeakMap$glob;
	let cachedId = _classPrivateFieldGet2(_idCache, this).get(key);
	if (cachedId !== void 0) return cachedId;
	let id = _globalIdCounter._;
	return _classPrivateFieldGet2(_idCache, this).set(key, id), _globalIdCounter._ = (_MultiKeyWeakMap$glob = _globalIdCounter._, _MultiKeyWeakMap$glob++, _MultiKeyWeakMap$glob), id;
}
/**
* Remove duplicate keys and arrange them in a consistent order
* by sorting according to their assigned IDs.
*/
function _arrangeKeys(keys) {
	let keyed = Array.from(new Set(keys)).map((key) => [_assertClassBrand(_MultiKeyWeakMap_brand, this, _assignId).call(this, key), key]);
	return keyed.sort((a, b) => a[0] - b[0]), keyed.map(([, key]) => key);
}
/**
* Recursively search the nested WeakMap structure for the value.
*/
function _getDeep(keys, map) {
	if (keys.length === 0) return;
	let [firstKey, ...restKeys] = keys, node = map.get(firstKey);
	if (node) return restKeys.length === 0 ? node.value : _assertClassBrand(_MultiKeyWeakMap_brand, this, _getDeep).call(this, restKeys, node.next);
}
/**
* Recursively create nodes along the key chain until the final key
* is reached, then assign the value.
*/
function _setDeep(keys, map, value) {
	if (keys.length === 0) return;
	let [firstKey, ...restKeys] = keys, node = map.get(firstKey);
	node || (node = {
		value: void 0,
		next: /* @__PURE__ */ new WeakMap()
	}, map.set(firstKey, node)), restKeys.length === 0 ? node.value = value : _assertClassBrand(_MultiKeyWeakMap_brand, this, _setDeep).call(this, restKeys, node.next, value);
}
var _globalIdCounter = { _: 0 };
function checkGrant(grantExpr, document, identity) {
	let value = evaluateQuerySync$1(grantExpr, {
		params: { document },
		identity
	});
	return value.type === "boolean" && value.data;
}
/**
* Thrown when a precondition for an action failed.
*/
var ActionError = class extends Error {
	constructor(options) {
		super(options.message), _defineProperty(this, "documentId", void 0), _defineProperty(this, "transactionId", void 0), Object.assign(this, options);
	}
};
var PermissionActionError = class extends ActionError {};
/**
* Creates a `processMutations` wrapper that surfaces application failures as
* `ActionError`s when the caller asked to preserve their patch operations.
* With preserved operations, patches can legitimately fail to apply (e.g.
* re-applied onto a diverged document during a rebase), so wrapping lets a
* rebase skip the transaction instead of failing the store. Without
* `preserveOperations`, errors are rethrown untouched.
*/
function createMutationApplier(options) {
	let { documentId, transactionId, timestamp, preserveOperations } = options;
	return (documents, mutations, documentSetName) => {
		try {
			return processMutations({
				documents,
				transactionId,
				mutations,
				timestamp
			});
		} catch (error) {
			throw preserveOperations ? new ActionError({
				documentId,
				transactionId,
				message: `Failed to apply patches to the ${documentSetName} document: ${error instanceof Error ? error.message : "Unknown error"}`
			}) : error;
		}
	};
}
/**
* Re-applies the operational intent of user-supplied `inc`/`dec` patches to a
* set of snapshot-diffed patches.
*
* The outgoing patches sent to Content Lake are re-derived by diffing the
* base document before and after the user's patches were applied. That diff
* collapses an `inc` into a `set` of the resulting number, which turns
* concurrent increments from different clients into last-write-wins. This
* helper finds diffed `set` operations that are exactly explained by the
* user's `inc`/`dec` operations and swaps them back, so the server applies
* the increment against whatever value is current at commit time.
*
* A `set` is only swapped when its value equals the base value plus the
* accumulated user deltas for that exact path; anything else (e.g. an `inc`
* combined with a `set` of the same field) keeps the diffed `set`.
*
* Content Lake fails the whole transaction when `inc`/`dec` targets a missing
* path (unlike `set`, which always succeeds). To avoid turning a concurrent
* field removal into a transaction revert, the emitted patch seeds the target
* with a `setIfMissing` of the base value; the server executes `setIfMissing`
* before `inc`/`dec` within a single patch, so a concurrently removed field
* degrades to the same result the diffed `set` would have produced. A path
* into a concurrently removed keyed array item can still fail the
* transaction (`setIfMissing` cannot create array items); the transaction is
* then reverted and reported, which is preferable to silently resurrecting
* the item.
*/
function preserveNumericOperations(baseBefore, userPatches, diffedPatches) {
	if (!baseBefore || !userPatches?.length) return diffedPatches;
	let targets = /* @__PURE__ */ new Map();
	for (let patch of userPatches) for (let [op, sign] of [["inc", 1], ["dec", -1]]) {
		let record = patch[op];
		if (record) {
			for (let [pathExpression, amount] of Object.entries(record)) if (typeof amount == "number") for (let match of jsonMatch(baseBefore, pathExpression)) {
				let path = stringifyPath(match.path), existing = targets.get(path);
				existing ? (existing.expectedValue += sign * amount, existing.delta += sign * amount) : typeof match.value == "number" && targets.set(path, {
					baseValue: match.value,
					expectedValue: match.value + sign * amount,
					delta: sign * amount
				});
			}
		}
	}
	if (!targets.size) return diffedPatches;
	let preserved = /* @__PURE__ */ new Map(), next = diffedPatches.flatMap((patch) => {
		if (!patch.set) return [patch];
		let keptSet = {};
		for (let [path, value] of Object.entries(patch.set)) {
			let target = targets.get(path);
			target && typeof value == "number" && value === target.expectedValue ? preserved.set(path, {
				delta: target.delta,
				baseValue: target.baseValue
			}) : keptSet[path] = value;
		}
		if (Object.keys(keptSet).length === Object.keys(patch.set).length) return [patch];
		let { set: _set, ...rest } = patch, withKept = Object.keys(keptSet).length ? {
			...rest,
			set: keptSet
		} : rest;
		return Object.keys(withKept).length ? [withKept] : [];
	});
	if (!preserved.size) return next;
	let setIfMissing = {}, inc = {}, dec = {};
	for (let [path, { delta, baseValue }] of preserved) setIfMissing[path] = baseValue, delta >= 0 ? inc[path] = delta : dec[path] = -delta;
	return [...next, {
		setIfMissing,
		...Object.keys(inc).length && { inc },
		...Object.keys(dec).length && { dec }
	}];
}
/**
* Shared logic for applying user-provided patches to a single document that
* is identified by an exact ID (no draft/published wrapping). Used by the
* liveEdit branch of `document.edit` and by `release.edit`.
*
* Returns the updated base + working sets, plus the diffed patches in both
* raw and mutation form so the caller can decide what to send to the server.
*/
function applySingleDocPatch({ base: initialBase, working: initialWorking, documentId, patches, transactionId, timestamp, grants, identity, notFoundMessage = "Cannot edit document because it does not exist.", permissionMessage = `You do not have permission to edit document "${documentId}".`, preserveOperations }) {
	let base = initialBase, working = initialWorking, userPatches = patches?.map((patch) => ({ patch: {
		id: documentId,
		...patch
	} }));
	if (!userPatches?.length) return {
		base,
		working,
		diffedPatches: [],
		workingMutations: []
	};
	if (!working[documentId] || !base[documentId]) throw new ActionError({
		documentId,
		transactionId,
		message: notFoundMessage
	});
	let applyMutations = createMutationApplier({
		documentId,
		transactionId,
		timestamp,
		preserveOperations
	}), baseBefore = base[documentId];
	base = applyMutations(base, userPatches, "base");
	let baseAfter = base[documentId], diffedPatches = preserveOperations ? patches : preserveNumericOperations(baseBefore, patches, diffValue(baseBefore, baseAfter)), workingBefore = working[documentId];
	if (!checkGrant(grants.update, workingBefore, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: permissionMessage
	});
	let workingMutations = diffedPatches.map((patch) => ({ patch: {
		id: documentId,
		...patch
	} }));
	return working = applyMutations(working, workingMutations, "working"), {
		base,
		working,
		diffedPatches,
		workingMutations
	};
}
function createGrantsLookup(datasetAcl) {
	let filtersByGrant = {
		create: /* @__PURE__ */ new Set(),
		history: /* @__PURE__ */ new Set(),
		read: /* @__PURE__ */ new Set(),
		update: /* @__PURE__ */ new Set()
	};
	for (let entry of datasetAcl) for (let grant of entry.permissions) {
		let set = filtersByGrant[grant];
		set && (set.add(entry.filter), filtersByGrant[grant] = set);
	}
	return Object.fromEntries(Object.entries(filtersByGrant).map(([grant, filters]) => {
		let combinedFilter = Array.from(filters).map((i) => `(${i})`).join("||");
		return combinedFilter ? [grant, parse(`$document {"_": ${combinedFilter}}._`)] : [grant, parse("false")];
	}));
}
var documentsCache = new MultiKeyWeakMap();
var actionsCache = /* @__PURE__ */ new WeakMap();
var nullReplacer = {};
var documentsSelector = createSelector([({ state: { documentStates } }) => documentStates, (_context, { actions }) => actions], (documentStates, actions) => {
	let documentIds = new Set(actions.map((action) => {
		if (typeof action.documentId != "string") return [];
		if (action.liveEdit) return [action.documentId];
		let ids = [getPublishedId(DocumentId(action.documentId)), getDraftId(DocumentId(action.documentId))];
		return isReleasePerspective(action.perspective) && ids.push(getVersionId(DocumentId(action.documentId), action.perspective.releaseName)), ids;
	}).flat()), documents = {};
	for (let documentId of documentIds) {
		let local = documentStates[documentId]?.local;
		if (local === void 0) return;
		documents[documentId] = local;
	}
	let keys = Object.values(documents).map((doc) => doc === null ? nullReplacer : doc);
	return documentsCache.get(keys) || (documentsCache.set(keys, documents), documents);
});
var memoizedActionsSelector = createSelector([documentsSelector, (_state, { actions }) => actions], (documents, actions) => {
	if (!documents) return;
	let nestedCache = actionsCache.get(documents);
	nestedCache || (nestedCache = /* @__PURE__ */ new Map(), actionsCache.set(documents, nestedCache));
	let normalizedActions = Array.isArray(actions) ? actions : [actions], actionsKey = JSON.stringify(normalizedActions);
	return nestedCache.get(actionsKey) || (nestedCache.set(actionsKey, normalizedActions), normalizedActions);
});
var enNarrowConjunction = new Intl.ListFormat("en", {
	style: "narrow",
	type: "conjunction"
});
function calculatePermissions(...args) {
	return _calculatePermissions(...args);
}
var _calculatePermissions = createSelector([
	({ state: { grants } }) => grants,
	({ state: { identity } }) => identity,
	documentsSelector,
	memoizedActionsSelector
], (grants, identity, documents, actions) => {
	if (!documents || !grants || !actions) return;
	let timestamp = (/* @__PURE__ */ new Date()).toISOString(), reasons = [];
	try {
		processActions({
			actions,
			transactionId: randomId(16),
			working: documents,
			base: documents,
			timestamp,
			grants,
			identity
		});
	} catch (error) {
		if (error instanceof PermissionActionError) reasons.push({
			message: error.message,
			documentId: error.documentId,
			type: "access"
		});
		else if (error instanceof ActionError) reasons.push({
			message: error.message,
			documentId: error.documentId,
			type: "precondition"
		});
		else throw error;
	}
	for (let action of actions) if (action.type === "document.edit" && !action.patches?.length) {
		let docId = action.documentId, doc;
		doc = action.liveEdit ? documents[docId] : isReleasePerspective(action.perspective) ? documents[getVersionId(DocumentId(docId), action.perspective.releaseName)] : documents[getDraftId(DocumentId(docId))] ?? documents[getPublishedId(DocumentId(docId))], doc ? checkGrant(grants.update, doc, identity) || reasons.push({
			type: "access",
			message: `You are not allowed to edit the document with ID "${docId}".`,
			documentId: docId
		}) : isReleasePerspective(action.perspective) ? reasons.push({
			type: "precondition",
			message: `The version document with ID "${docId}" could not be found. Please create it or add it to the release first.`,
			documentId: docId
		}) : reasons.push({
			type: "precondition",
			message: `The document with ID "${docId}" could not be found. Please check that it exists before editing.`,
			documentId: docId
		});
	}
	let allowed = reasons.length === 0;
	if (allowed) return { allowed };
	let sortedReasons = reasons.map((reason, index) => ({
		...reason,
		index
	})).sort((a, b) => a.type === b.type ? a.message.localeCompare(b.message, "en-US") : a.type === "access" ? -1 : 1).map(({ index: _index, ...reason }) => reason);
	return {
		allowed,
		reasons: sortedReasons,
		message: enNarrowConjunction.format(sortedReasons.map((i) => i.message))
	};
});
function handleCreate(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = getId(action.documentId);
	if (action.liveEdit) {
		if (working[documentId]) throw new ActionError({
			documentId,
			transactionId,
			message: "This document already exists."
		});
		let newDocBase = {
			_type: action.documentType,
			_id: documentId,
			...action.initialValue
		}, mutations = [{ create: {
			_type: action.documentType,
			_id: documentId,
			...action.initialValue
		} }];
		if (base = processMutations({
			documents: base,
			transactionId,
			mutations: [{ create: newDocBase }],
			timestamp
		}), working = processMutations({
			documents: working,
			transactionId,
			mutations,
			timestamp
		}), !checkGrant(grants.create, working[documentId], identity)) throw new PermissionActionError({
			documentId,
			transactionId,
			message: `You do not have permission to create document "${documentId}".`
		});
		return outgoingMutations.push(...mutations), {
			base,
			working
		};
	}
	let versionId = isReleasePerspective(action.perspective) ? getVersionId(DocumentId(documentId), action.perspective.releaseName) : void 0, draftId = getDraftId(DocumentId(documentId)), publishedId = getPublishedId(DocumentId(documentId));
	if (versionId ? working[versionId] : working[draftId]) {
		let errorDocType = versionId ? "release version" : "draft";
		throw new ActionError({
			documentId,
			transactionId,
			message: `A ${errorDocType} of this document already exists. Please use or discard the existing ${errorDocType} before creating a new one.`
		});
	}
	let newDocBase = {
		...base[draftId] ?? base[publishedId],
		_type: action.documentType,
		_id: versionId ?? draftId,
		...action.initialValue
	}, newDocWorking = {
		...working[draftId] ?? working[publishedId],
		_type: action.documentType,
		_id: versionId ?? draftId,
		...action.initialValue
	}, mutations = [{ create: newDocWorking }];
	if (base = processMutations({
		documents: base,
		transactionId,
		mutations: [{ create: newDocBase }],
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), versionId && !checkGrant(grants.create, working[versionId], identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to create a release version for document "${documentId}".`
	});
	if (!versionId && !checkGrant(grants.create, working[draftId], identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to create a draft for document "${documentId}".`
	});
	return outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.document.version.create",
		publishedId,
		attributes: newDocWorking
	}), {
		base,
		working
	};
}
function handleDelete(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = action.documentId;
	if (isReleasePerspective(action.perspective)) throw new ActionError({
		documentId,
		transactionId,
		message: "Cannot delete a version document. You may want to use the \"unpublish\" or \"discard\" actions instead."
	});
	if (action.liveEdit) {
		if (!working[documentId]) throw new ActionError({
			documentId,
			transactionId,
			message: "The document you are trying to delete does not exist."
		});
		if (!checkGrant(grants.update, working[documentId], identity)) throw new PermissionActionError({
			documentId,
			transactionId,
			message: "You do not have permission to delete this document."
		});
		let mutations = [{ delete: { id: documentId } }];
		return base = processMutations({
			documents: base,
			transactionId,
			mutations,
			timestamp
		}), working = processMutations({
			documents: working,
			transactionId,
			mutations,
			timestamp
		}), outgoingMutations.push(...mutations), {
			base,
			working
		};
	}
	let draftId = getDraftId(DocumentId(documentId)), publishedId = getPublishedId(DocumentId(documentId));
	if (!working[publishedId]) throw new ActionError({
		documentId,
		transactionId,
		message: working[draftId] ? "Cannot delete a document without a published version." : "The document you are trying to delete does not exist."
	});
	let cantDeleteDraft = working[draftId] && !checkGrant(grants.update, working[draftId], identity), cantDeletePublished = working[publishedId] && !checkGrant(grants.update, working[publishedId], identity);
	if (cantDeleteDraft || cantDeletePublished) throw new PermissionActionError({
		documentId,
		transactionId,
		message: "You do not have permission to delete this document."
	});
	let mutations = [{ delete: { id: publishedId } }, { delete: { id: draftId } }], includeDrafts = working[draftId] ? [draftId] : void 0;
	return base = processMutations({
		documents: base,
		transactionId,
		mutations,
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.document.delete",
		publishedId,
		...includeDrafts ? { includeDrafts } : {}
	}), {
		base,
		working
	};
}
function handleDiscard(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = getId(action.documentId);
	if (action.liveEdit) throw new ActionError({
		documentId,
		transactionId,
		message: `Cannot discard changes for liveEdit document "${documentId}". LiveEdit documents do not support drafts.`
	});
	let versionId = isReleasePerspective(action.perspective) ? getVersionId(DocumentId(documentId), action.perspective.releaseName) : getDraftId(DocumentId(documentId)), mutations = [{ delete: { id: versionId } }];
	if (!working[versionId]) throw new ActionError({
		documentId,
		transactionId,
		message: `There is no draft or version available to discard for document "${documentId}".`
	});
	if (!checkGrant(grants.update, working[versionId], identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to discard changes for document "${documentId}".`
	});
	return base = processMutations({
		documents: base,
		transactionId,
		mutations,
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.document.version.discard",
		versionId
	}), {
		base,
		working
	};
}
function handleEdit(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = getId(action.documentId);
	if (action.liveEdit) {
		let result = applySingleDocPatch({
			base,
			working,
			documentId,
			patches: action.patches,
			transactionId,
			timestamp,
			grants,
			identity,
			preserveOperations: action.preserveOperations
		});
		return outgoingMutations.push(...result.workingMutations), {
			base: result.base,
			working: result.working
		};
	}
	let versionId = isReleasePerspective(action.perspective) ? getVersionId(DocumentId(documentId), action.perspective.releaseName) : void 0, draftId = getDraftId(DocumentId(documentId)), publishedId = getPublishedId(DocumentId(documentId)), patchDocumentId = isReleasePerspective(action.perspective) ? versionId : draftId, userPatches = action.patches?.map((patch) => ({ patch: {
		id: patchDocumentId,
		...patch
	} }));
	if (!userPatches?.length) return {
		base,
		working
	};
	if (isReleasePerspective(action.perspective)) {
		if (!working[versionId] && !base[versionId]) throw new ActionError({
			documentId,
			transactionId,
			message: "This document does not exist in the release. Please create it or add it to the release first."
		});
	} else if (!working[draftId] && !working[publishedId] || !base[draftId] && !base[publishedId]) throw new ActionError({
		documentId,
		transactionId,
		message: "Cannot edit document because it does not exist in draft or published form."
	});
	let applyMutations = createMutationApplier({
		documentId,
		transactionId,
		timestamp,
		preserveOperations: action.preserveOperations
	}), baseMutations = [];
	!isReleasePerspective(action.perspective) && !base[draftId] && base[publishedId] && baseMutations.push({ create: {
		...base[publishedId],
		_id: draftId
	} });
	let baseBefore = base[patchDocumentId] ?? base[publishedId];
	userPatches && baseMutations.push(...userPatches), base = applyMutations(base, baseMutations, "base");
	let baseAfter = base[patchDocumentId], patches = action.preserveOperations ? action.patches ?? [] : preserveNumericOperations(baseBefore, action.patches, diffValue(baseBefore, baseAfter)), workingMutations = [];
	if (!isReleasePerspective(action.perspective) && !working[draftId] && working[publishedId]) {
		let newDraftFromPublished = {
			...working[publishedId],
			_id: draftId
		};
		if (!checkGrant(grants.create, newDraftFromPublished, identity)) throw new PermissionActionError({
			documentId,
			transactionId,
			message: "You do not have permission to create a draft for editing this document."
		});
		workingMutations.push({ create: newDraftFromPublished });
	}
	let workingBefore = working[patchDocumentId] ?? working[publishedId];
	if (!checkGrant(grants.update, workingBefore, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to edit document "${documentId}".`
	});
	return workingMutations.push(...patches.map((patch) => ({ patch: {
		id: patchDocumentId,
		...patch
	} }))), working = applyMutations(working, workingMutations, "working"), outgoingMutations.push(...workingMutations), outgoingActions.push(...patches.map((patch) => ({
		actionType: "sanity.action.document.edit",
		draftId: patchDocumentId,
		publishedId,
		patch
	}))), {
		base,
		working
	};
}
function handlePublish(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = getId(action.documentId);
	if (action.liveEdit || isReleasePerspective(action.perspective)) throw new ActionError({
		documentId,
		transactionId,
		message: "Cannot publish this document. Publishing is not supported for liveEdit or version (release) documents."
	});
	let draftId = getDraftId(DocumentId(documentId)), publishedId = getPublishedId(DocumentId(documentId)), workingDraft = working[draftId], baseDraft = base[draftId];
	if (!workingDraft || !baseDraft) throw new ActionError({
		documentId,
		transactionId,
		message: `Cannot publish because no draft version was found for document "${documentId}".`
	});
	if (!isDeepEqual(workingDraft, baseDraft)) throw new ActionError({
		documentId,
		transactionId,
		message: "Publish aborted: The document has changed elsewhere. Please try again."
	});
	let newPublishedFromDraft = {
		...strengthenOnPublish(workingDraft),
		_id: publishedId
	}, mutations = [{ delete: { id: draftId } }, { createOrReplace: newPublishedFromDraft }];
	if (working[draftId] && !checkGrant(grants.update, working[draftId], identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `Publish failed: You do not have permission to update the draft for "${documentId}".`
	});
	if (working[publishedId] && !checkGrant(grants.update, newPublishedFromDraft, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `Publish failed: You do not have permission to update the published version of "${documentId}".`
	});
	if (!working[publishedId] && !checkGrant(grants.create, newPublishedFromDraft, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `Publish failed: You do not have permission to publish a new version of "${documentId}".`
	});
	return base = processMutations({
		documents: base,
		transactionId,
		mutations,
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.document.publish",
		draftId,
		publishedId
	}), {
		base,
		working
	};
}
function strengthenOnPublish(draft) {
	let isStrengthenReference = (value) => "_strengthenOnPublish" in value;
	function strengthen(value) {
		if (typeof value != "object" || !value) return value;
		if (isStrengthenReference(value)) {
			let { _strengthenOnPublish, _weak, ...rest } = value;
			return {
				...rest,
				..._strengthenOnPublish.weak && { _weak: !0 }
			};
		}
		return Array.isArray(value) ? value.map(strengthen) : Object.fromEntries(Object.entries(value).map(([k, v]) => [k, strengthen(v)]));
	}
	return strengthen(draft);
}
function handleReleaseArchive(action, ctx) {
	let { base, working, grants, outgoingActions, transactionId, identity } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId), existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot archive release "${action.releaseId}" because it does not exist.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to archive release "${action.releaseId}".`
	});
	return outgoingActions.push({
		actionType: "sanity.action.release.archive",
		releaseId: action.releaseId
	}), {
		base,
		working
	};
}
function handleReleaseUnarchive(action, ctx) {
	let { base, working, grants, outgoingActions, transactionId, identity } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId), existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot unarchive release "${action.releaseId}" because it does not exist.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to unarchive release "${action.releaseId}".`
	});
	return outgoingActions.push({
		actionType: "sanity.action.release.unarchive",
		releaseId: action.releaseId
	}), {
		base,
		working
	};
}
function handleReleaseCreate(action, ctx) {
	let { transactionId, timestamp, grants, outgoingActions, outgoingMutations, identity } = ctx, { base, working } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId);
	if (working[releaseDocumentId] || base[releaseDocumentId]) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `A release with id "${action.releaseId}" already exists.`
	});
	let mutations = [{ create: {
		_id: releaseDocumentId,
		_type: "system.release",
		name: action.releaseId,
		state: "active",
		metadata: action.metadata
	} }];
	if (base = processMutations({
		documents: base,
		transactionId,
		mutations,
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), !checkGrant(grants.create, working[releaseDocumentId], identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to create release "${action.releaseId}".`
	});
	return outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.release.create",
		releaseId: action.releaseId,
		metadata: action.metadata
	}), {
		base,
		working
	};
}
var DELETABLE_STATES = /* @__PURE__ */ new Set(["archived", "published"]);
function handleReleaseDelete(action, ctx) {
	let { transactionId, timestamp, grants, outgoingActions, outgoingMutations, identity } = ctx, { base, working } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId), existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot delete release "${action.releaseId}" because it does not exist.`
	});
	let state = existing.state;
	if (state && typeof state == "string" && !DELETABLE_STATES.has(state)) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot delete release "${action.releaseId}" while it is "${state}". Archive it first.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to delete release "${action.releaseId}".`
	});
	let mutations = [{ delete: { id: releaseDocumentId } }];
	return base = processMutations({
		documents: base,
		transactionId,
		mutations,
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.release.delete",
		releaseId: action.releaseId
	}), {
		base,
		working
	};
}
function handleReleaseEdit(action, ctx) {
	let { transactionId, timestamp, grants, outgoingActions, outgoingMutations, identity } = ctx, { base, working } = ctx, result = applySingleDocPatch({
		base,
		working,
		documentId: getReleaseDocumentId(action.releaseId),
		patches: [action.patch],
		transactionId,
		timestamp,
		grants,
		identity,
		notFoundMessage: `Cannot edit release "${action.releaseId}" because it does not exist.`,
		permissionMessage: `You do not have permission to edit release "${action.releaseId}".`
	});
	return outgoingMutations.push(...result.workingMutations), outgoingActions.push(...result.diffedPatches.map((patch) => ({
		actionType: "sanity.action.release.edit",
		releaseId: action.releaseId,
		patch
	}))), {
		base: result.base,
		working: result.working
	};
}
function handleReleasePublish(action, ctx) {
	let { base, working, grants, outgoingActions, transactionId, identity } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId), existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot publish release "${action.releaseId}" because it does not exist.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to publish release "${action.releaseId}".`
	});
	return outgoingActions.push({
		actionType: "sanity.action.release.publish",
		releaseId: action.releaseId
	}), {
		base,
		working
	};
}
function handleReleaseSchedule(action, ctx) {
	let { base, working, grants, outgoingActions, transactionId, identity } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId);
	if (Number.isNaN(Date.parse(action.publishAt))) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot schedule release "${action.releaseId}": "publishAt" must be a valid ISO 8601 timestamp (received "${action.publishAt}").`
	});
	let existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot schedule release "${action.releaseId}" because it does not exist.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to schedule release "${action.releaseId}".`
	});
	return outgoingActions.push({
		actionType: "sanity.action.release.schedule",
		releaseId: action.releaseId,
		publishAt: action.publishAt
	}), {
		base,
		working
	};
}
function handleReleaseUnschedule(action, ctx) {
	let { base, working, grants, outgoingActions, transactionId, identity } = ctx, releaseDocumentId = getReleaseDocumentId(action.releaseId), existing = working[releaseDocumentId] ?? base[releaseDocumentId];
	if (!existing) throw new ActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `Cannot unschedule release "${action.releaseId}" because it does not exist.`
	});
	if (!checkGrant(grants.update, existing, identity)) throw new PermissionActionError({
		documentId: releaseDocumentId,
		transactionId,
		message: `You do not have permission to unschedule release "${action.releaseId}".`
	});
	return outgoingActions.push({
		actionType: "sanity.action.release.unschedule",
		releaseId: action.releaseId
	}), {
		base,
		working
	};
}
function handleUnpublish(action, ctx) {
	let { transactionId, timestamp, grants, identity, outgoingActions, outgoingMutations } = ctx, { base, working } = ctx, documentId = getId(action.documentId);
	if (action.liveEdit || isReleasePerspective(action.perspective)) throw new ActionError({
		documentId,
		transactionId,
		message: "Cannot unpublish this document. Unpublishing is not supported for liveEdit or version (release) documents."
	});
	let draftId = getDraftId(DocumentId(documentId)), publishedId = getPublishedId(DocumentId(documentId));
	if (!working[publishedId] && !base[publishedId]) throw new ActionError({
		documentId,
		transactionId,
		message: `Cannot unpublish because the document "${documentId}" is not currently published.`
	});
	let sourceDoc = working[publishedId] ?? base[publishedId], newDraftFromPublished = {
		...sourceDoc,
		_id: draftId
	}, mutations = [{ delete: { id: publishedId } }, { createIfNotExists: newDraftFromPublished }];
	if (!checkGrant(grants.update, sourceDoc, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to unpublish the document "${documentId}".`
	});
	if (!working[draftId] && !checkGrant(grants.create, newDraftFromPublished, identity)) throw new PermissionActionError({
		documentId,
		transactionId,
		message: `You do not have permission to create a draft from the published version of "${documentId}".`
	});
	return base = processMutations({
		documents: base,
		transactionId,
		mutations: [{ delete: { id: publishedId } }, { createIfNotExists: {
			...base[publishedId] ?? sourceDoc,
			_id: draftId
		} }],
		timestamp
	}), working = processMutations({
		documents: working,
		transactionId,
		mutations,
		timestamp
	}), outgoingMutations.push(...mutations), outgoingActions.push({
		actionType: "sanity.action.document.unpublish",
		draftId,
		publishedId
	}), {
		base,
		working
	};
}
/**
* Applies the given set of actions to the working set of documents and converts
* high-level actions into lower-level outgoing mutations/actions that respect
* the current state of the working documents.
*
* Supports a "base" and "working" set of documents to allow actions to be
* applied on top of a different working set of documents in a 3-way merge
*
* Actions are applied to the base set of documents first. The difference
* between the base before and after is used to create a patch. This patch is
* then applied to the working set of documents and is set as the outgoing patch
* sent to the server.
*/
function processActions({ actions, transactionId, working: initialWorking, base: initialBase, timestamp, grants, identity }) {
	let base = { ...initialBase }, working = { ...initialWorking }, outgoingActions = [], outgoingMutations = [], liveEditAction = actions.find((action) => !isReleaseAction(action) && action.liveEdit), otherAction = actions.find((action) => isReleaseAction(action) || !action.liveEdit);
	if (liveEditAction && otherAction) throw new ActionError({
		documentId: liveEditAction.documentId,
		transactionId,
		message: "Cannot combine liveEdit document actions with other actions in the same transaction. Submit them as separate transactions."
	});
	for (let action of actions) {
		let result = dispatch(action, {
			base,
			working,
			transactionId,
			timestamp,
			grants,
			identity,
			outgoingActions,
			outgoingMutations
		});
		base = result.base, working = result.working;
	}
	let previousRevs = Object.fromEntries(Object.entries(initialWorking).map(([id, doc]) => [id, doc?._rev]));
	return {
		working,
		outgoingActions,
		outgoingMutations,
		previous: initialWorking,
		previousRevs
	};
}
function dispatch(action, ctx) {
	switch (action.type) {
		case "document.create": return handleCreate(action, ctx);
		case "document.delete": return handleDelete(action, ctx);
		case "document.discard": return handleDiscard(action, ctx);
		case "document.edit": return handleEdit(action, ctx);
		case "document.publish": return handlePublish(action, ctx);
		case "document.unpublish": return handleUnpublish(action, ctx);
		case "release.create": return handleReleaseCreate(action, ctx);
		case "release.edit": return handleReleaseEdit(action, ctx);
		case "release.publish": return handleReleasePublish(action, ctx);
		case "release.schedule": return handleReleaseSchedule(action, ctx);
		case "release.unschedule": return handleReleaseUnschedule(action, ctx);
		case "release.archive": return handleReleaseArchive(action, ctx);
		case "release.unarchive": return handleReleaseUnarchive(action, ctx);
		case "release.delete": return handleReleaseDelete(action, ctx);
		default: throw Error(`Unknown action type: "${action.type}". Please contact support if this issue persists.`);
	}
}
var EMPTY_REVISIONS = {};
function queueTransaction(prev, transaction) {
	let { transactionId, actions } = transaction;
	return {
		...getDocumentIdsFromHandleLikes(actions).reduce((acc, id) => addSubscriptionIdToDocument(acc, id, transactionId), prev),
		queued: [...prev.queued, transaction]
	};
}
function removeQueuedTransaction(prev, transactionId) {
	let transaction = prev.queued.find((t) => t.transactionId === transactionId);
	return transaction ? {
		...getDocumentIdsFromHandleLikes(transaction.actions).reduce((acc, id) => removeSubscriptionIdFromDocument(acc, id, transactionId), prev),
		queued: prev.queued.filter((t) => transactionId !== t.transactionId)
	} : prev;
}
function applyFirstQueuedTransaction(prev) {
	let queued = prev.queued.at(0);
	if (!queued || !prev.grants) return prev;
	let ids = getDocumentIdsFromHandleLikes(queued.actions);
	if (ids.some((id) => prev.documentStates[id]?.local === void 0)) return prev;
	let working = ids.reduce((acc, id) => (acc[id] = prev.documentStates[id]?.local, acc), {}), timestamp = (/* @__PURE__ */ new Date()).toISOString(), result = processActions({
		...queued,
		working,
		base: working,
		timestamp,
		grants: prev.grants,
		identity: prev.identity
	}), applied = {
		...queued,
		...result,
		base: result.previous,
		timestamp
	};
	return {
		...prev,
		applied: [...prev.applied, applied],
		queued: prev.queued.filter((t) => t.transactionId !== queued.transactionId),
		documentStates: Object.entries(result.working).reduce((acc, [id, next]) => {
			let prevDoc = acc[id];
			return prevDoc && (acc[id] = {
				...prevDoc,
				local: next
			}), acc;
		}, { ...prev.documentStates })
	};
}
function batchAppliedTransactions([curr, ...rest]) {
	if (!curr) return;
	if (!curr.actions.length) return batchAppliedTransactions(rest);
	if (curr.actions.length > 1) return {
		...curr,
		disableBatching: !0,
		batchedTransactionIds: [curr.transactionId]
	};
	let [action] = curr.actions;
	if (action.type !== "document.edit" || curr.disableBatching) return {
		...curr,
		disableBatching: !0,
		batchedTransactionIds: [curr.transactionId]
	};
	let editAction = {
		...curr,
		actions: [action],
		disableBatching: !1,
		batchedTransactionIds: [curr.transactionId]
	};
	if (!rest.length) return editAction;
	let next = batchAppliedTransactions(rest);
	if (!next) return;
	if (next.disableBatching) return editAction;
	let nextFirst = next.actions[0], nextLiveEdit = nextFirst && "liveEdit" in nextFirst ? nextFirst.liveEdit : !1;
	return !!action.liveEdit == !!nextLiveEdit ? {
		disableBatching: !1,
		transactionId: next.transactionId,
		actions: [action, ...next.actions],
		outgoingActions: [...curr.outgoingActions, ...next.outgoingActions],
		batchedTransactionIds: [curr.transactionId, ...next.batchedTransactionIds],
		outgoingMutations: [...curr.outgoingMutations, ...next.outgoingMutations],
		working: {
			...curr.working,
			...next.working
		},
		previousRevs: {
			...next.previousRevs,
			...curr.previousRevs
		},
		previous: {
			...next.previous,
			...curr.previous
		},
		base: {
			...next.base,
			...curr.base
		},
		timestamp: curr.timestamp ?? next.timestamp
	} : editAction;
}
function transitionAppliedTransactionsToOutgoing(prev) {
	if (prev.outgoing) return prev;
	let transaction = batchAppliedTransactions(prev.applied);
	if (!transaction) return prev;
	let { transactionId, previousRevs, working, batchedTransactionIds: consumedTransactions } = transaction, timestamp = (/* @__PURE__ */ new Date()).toISOString();
	return {
		...prev,
		outgoing: transaction,
		applied: prev.applied.filter((i) => !consumedTransactions.includes(i.transactionId)),
		documentStates: Object.entries(previousRevs).reduce((acc, [documentId, previousRev]) => {
			if (working[documentId]?._rev === previousRev) return acc;
			let documentState = prev.documentStates[documentId];
			return documentState && (acc[documentId] = {
				...documentState,
				unverifiedRevisions: {
					...documentState.unverifiedRevisions,
					[transactionId]: {
						documentId,
						previousRev,
						transactionId,
						timestamp
					}
				},
				recentOwnTransactionIds: [...(documentState.recentOwnTransactionIds ?? []).slice(-49), transactionId]
			}), acc;
		}, { ...prev.documentStates })
	};
}
function cleanupOutgoingTransaction(prev) {
	let { outgoing } = prev;
	if (!outgoing) return prev;
	let next = prev, ids = getDocumentIdsFromHandleLikes(outgoing.actions);
	for (let transactionId of outgoing.batchedTransactionIds) for (let documentId of ids) next = removeSubscriptionIdFromDocument(next, documentId, transactionId);
	return {
		...next,
		outgoing: void 0,
		documentStates: evictOrphanedDocumentStates(next.documentStates)
	};
}
function revertOutgoingTransaction(prev) {
	if (!prev.grants) return prev;
	let base = prev;
	if (prev.outgoing) {
		let ids = getDocumentIdsFromHandleLikes(prev.outgoing.actions);
		for (let transactionId of prev.outgoing.batchedTransactionIds) for (let documentId of ids) base = removeSubscriptionIdFromDocument(base, documentId, transactionId);
	}
	let working = Object.fromEntries(Object.entries(base.documentStates).map(([documentId, documentState]) => [documentId, documentState?.remote])), nextApplied = [];
	for (let t of prev.applied) try {
		let next = processActions({
			...t,
			working,
			grants: prev.grants,
			identity: prev.identity
		});
		working = next.working, nextApplied.push({
			...t,
			...next
		});
	} catch (error) {
		if (error instanceof ActionError) continue;
		throw error;
	}
	return {
		...base,
		applied: nextApplied,
		outgoing: void 0,
		documentStates: evictOrphanedDocumentStates(Object.fromEntries(Object.entries(base.documentStates).filter((e) => !!e[1]).map(([documentId, documentState]) => {
			let { unverifiedRevisions = {} } = documentState, next = {
				...documentState,
				unverifiedRevisions: prev.outgoing && prev.outgoing.transactionId in unverifiedRevisions ? omitProperty(unverifiedRevisions, prev.outgoing.transactionId) : unverifiedRevisions
			};
			return !next.subscriptions.length && isAwaitingOwnEcho(next) ? [documentId, next] : [documentId, {
				...next,
				local: documentId in working ? working[documentId] : next.local
			}];
		})))
	};
}
/**
* Extracts the patch operations addressed to the given document from a set of
* raw listener mutations, stripping the mutation-level `id` addressing so the
* patches are rooted at the document. A transaction can carry mutations for
* other documents, so anything not explicitly id-addressed to this document
* (including query-addressed patches) is dropped.
*/
function extractPatchOperations(mutations, documentId) {
	return mutations ? mutations.flatMap((mutation) => {
		if (!("patch" in mutation) || !mutation.patch) return [];
		let { id, ...operations } = mutation.patch;
		return id === documentId ? [operations] : [];
	}) : [];
}
function applyRemoteDocument(prev, { document, documentId, previousRev, revision, timestamp, type, mutations }, events) {
	if (!prev.grants) return prev;
	let prevDocState = prev.documentStates[documentId];
	if (!prevDocState) return prev;
	let prevUnverifiedRevisions = prevDocState.unverifiedRevisions, revisionToVerify = revision ? prevUnverifiedRevisions?.[revision] : void 0, unverifiedRevisions = prevUnverifiedRevisions ?? EMPTY_REVISIONS;
	if (revision && revisionToVerify && (unverifiedRevisions = omitProperty(prevUnverifiedRevisions, revision)), type === "mutation" && revision) {
		let patches = extractPatchOperations(mutations, documentId);
		if (patches.length) {
			let isOwnTransaction = !!revisionToVerify || (prevDocState.recentOwnTransactionIds?.includes(revision) ?? !1);
			events.next({
				type: "remote-patches",
				documentId,
				transactionId: revision,
				previousRev,
				timestamp,
				patches,
				origin: isOwnTransaction ? "local" : "remote"
			});
		}
	}
	if (type === "sync" && (unverifiedRevisions = Object.fromEntries(Object.entries(unverifiedRevisions).filter(([, unverifiedRevision]) => unverifiedRevision ? new Date(timestamp).getTime() <= new Date(unverifiedRevision.timestamp).getTime() : !1))), revisionToVerify && revisionToVerify.previousRev === previousRev) {
		let modifiesDocument = (transaction) => transaction.working[documentId]?._rev !== transaction.previousRevs[documentId], local = !prev.applied.some(modifiesDocument) && (!prev.outgoing || prev.outgoing.transactionId === revision || !modifiesDocument(prev.outgoing)) && !isDeepEqual(prevDocState.local, document) ? document : prevDocState.local;
		return {
			...prev,
			documentStates: evictOrphanedDocumentStates({
				...prev.documentStates,
				[documentId]: {
					...prevDocState,
					remote: document,
					remoteRev: revision,
					local,
					unverifiedRevisions
				}
			})
		};
	}
	let working = {
		...prev.applied.at(0)?.previous,
		[documentId]: document
	}, nextApplied = [];
	for (let curr of prev.applied) try {
		let next = processActions({
			...curr,
			working,
			grants: prev.grants,
			identity: prev.identity
		});
		working = next.working, nextApplied.push({
			...curr,
			...next
		});
	} catch (error) {
		if (error instanceof ActionError) {
			events.next({
				type: "rebase-error",
				transactionId: error.transactionId,
				documentId: error.documentId,
				message: error.message,
				error
			});
			continue;
		}
		throw error;
	}
	let nextLocal = working[documentId], local = isDeepEqual(prevDocState.local, nextLocal) ? prevDocState.local : nextLocal;
	return {
		...prev,
		applied: nextApplied,
		documentStates: evictOrphanedDocumentStates({
			...prev.documentStates,
			[documentId]: {
				...prevDocState,
				remote: document,
				remoteRev: revision,
				local,
				unverifiedRevisions
			}
		})
	};
}
function addSubscriptionIdToDocument(prev, documentId, subscriptionId) {
	let prevDocState = prev.documentStates?.[documentId], prevSubscriptions = prevDocState?.subscriptions ?? [];
	return {
		...prev,
		documentStates: {
			...prev.documentStates,
			[documentId]: {
				...prevDocState,
				id: documentId,
				subscriptions: [...prevSubscriptions, subscriptionId]
			}
		}
	};
}
function removeSubscriptionIdFromDocument(prev, documentId, subscriptionId) {
	let prevDocState = prev.documentStates?.[documentId];
	if (!prevDocState) return prev;
	let subscriptions = prevDocState.subscriptions.filter((id) => id !== subscriptionId);
	return !subscriptions.length && !isAwaitingOwnEcho(prevDocState) ? {
		...prev,
		documentStates: omitProperty(prev.documentStates, documentId)
	} : {
		...prev,
		documentStates: {
			...prev.documentStates,
			[documentId]: {
				...prevDocState,
				subscriptions
			}
		}
	};
}
/**
* Whether this document still expects the listener echo of one of its own
* submitted transactions. That expectation is the only reason a document state
* with no subscribers is kept around.
*
* Revisions stop counting after `UNVERIFIED_REVISION_RETENTION_TIME` because an
* echo is not guaranteed to arrive at all: Content Lake records no transaction
* when every operation resolves to a no-op (e.g. a keyed path that no longer
* exists), while the client bumps `_rev` regardless and so tracks a revision
* for it. Without the expiry, such a document (and the listener keyed off its
* state) would be pinned for the lifetime of the store.
*
* `recentOwnTransactionIds` deliberately does not extend the wait: it is capped
* rather than drained, so honoring it would keep every edited document alive.
*/
function isAwaitingOwnEcho(documentState) {
	let expiresAfter = Date.now() - 3e4;
	return Object.values(documentState.unverifiedRevisions ?? {}).some((revision) => !!revision && new Date(revision.timestamp).getTime() > expiresAfter);
}
/**
* Removes every document state that has no subscribers left and no own
* transaction still awaiting its echo.
*
* This is a sweep rather than a decision made where the last subscriber leaves
* because `removeSubscriptionIdFromDocument` defers that eviction while an echo
* is in flight, and both halves of the condition can change without a
* subscriber going anywhere: the echo can verify, be dropped by a sync, be
* discarded by a revert, or simply never arrive. Every reducer that can settle
* an in-flight transaction sweeps, so the deferred decision is always re-made.
*
* Note this can evict the very document whose remote event is being processed,
* which synchronously unsubscribes that document's listener from inside its own
* emission (see `subscribeToSubscriptionsAndListenToDocuments`).
*/
function evictOrphanedDocumentStates(documentStates) {
	let next = documentStates;
	for (let [documentId, documentState] of Object.entries(documentStates)) documentState && (documentState.subscriptions.length || isAwaitingOwnEcho(documentState) || (next = omitProperty(next, documentId)));
	return next;
}
function manageSubscriberIds({ state }, handles) {
	let documentIds = getDocumentIdsFromHandleLikes(handles), subscriptionId = randomId(16);
	return state.set("addSubscribers", (prev) => documentIds.reduce((acc, id) => addSubscriptionIdToDocument(acc, id, subscriptionId), prev)), () => {
		setCleanupTimeout(() => {
			state.set("removeSubscribers", (prev) => documentIds.reduce((acc, id) => removeSubscriptionIdFromDocument(acc, id, subscriptionId), prev));
		}, 1e3);
	};
}
function getDocumentIdsFromHandleLikes(handles) {
	return handles.flatMap((handle) => {
		if ("type" in handle && isReleaseAction(handle)) return [getReleaseDocumentId(handle.releaseId)];
		let idsForDocument = [];
		return handle.documentId ? handle.liveEdit ? [handle.documentId] : (isReleasePerspective(handle.perspective) && idsForDocument.push(getVersionId(DocumentId(handle.documentId), handle.perspective.releaseName)), idsForDocument.push(getDraftId(DocumentId(handle.documentId))), idsForDocument.push(getPublishedId(DocumentId(handle.documentId))), idsForDocument) : [];
	});
}
var actionMap = {
	"document.create": "created",
	"document.delete": "deleted",
	"document.discard": "discarded",
	"document.edit": "edited",
	"document.publish": "published",
	"document.unpublish": "unpublished",
	"release.create": "created",
	"release.edit": "edited",
	"release.delete": "deleted"
};
function getDocumentEvents(outgoing) {
	let documentIdsByAction = outgoing.actions.reduce((acc, action) => {
		if (!(action.type in actionMap)) return acc;
		let documentId = isReleaseAction(action) ? getReleaseDocumentId(action.releaseId) : action.documentId;
		if (!documentId) return acc;
		let type = action.type, ids = acc[type] ?? /* @__PURE__ */ new Set();
		return ids.add(documentId), acc[type] = ids, acc;
	}, {});
	return Object.entries(documentIdsByAction).flatMap(([actionType, documentIds]) => Array.from(documentIds ?? []).map((documentId) => ({
		type: actionMap[actionType],
		documentId,
		outgoing
	})));
}
/**
* Drops mutation events that have already been observed, keyed by
* `transactionId#documentId`. With `enableResume`, the listener replays
* missed events after a reconnect on an at-least-once basis, so the same
* event can be delivered twice. A duplicate would never chain onto the
* current base revision and would clog the sequencing buffer until it
* overflows into an `OutOfSyncError`.
*
* Seen keys expire after `ttl` milliseconds and the cache is capped at
* `maxEntries`, evicting the oldest entries first.
*
* @internal
*/
function dedupeListenerEvents(options) {
	let { ttl = 12e4, maxEntries = 1e3 } = options ?? {};
	return (source) => (0, import_cjs.defer)(() => {
		let seen = /* @__PURE__ */ new Map();
		return source.pipe((0, import_cjs.filter)((event) => {
			if (event.type !== "mutation") return !0;
			let key = `${event.transactionId}#${event.documentId}`, now = Date.now(), expiry = seen.get(key);
			if (expiry !== void 0 && expiry > now) return !1;
			seen.delete(key), seen.set(key, now + ttl);
			for (let [existingKey, existingExpiry] of seen) {
				if (seen.size <= maxEntries && existingExpiry > now) break;
				seen.delete(existingKey);
			}
			return !0;
		}));
	});
}
/**
* Buffers the mutation events of multi-document transactions (e.g. a publish
* touching both the draft and the published document) until every event of
* the transaction has arrived, then emits them contiguously. Without this,
* a rebase can run between the two halves of a transaction and observe the
* dataset in a state that never existed on the server (draft deleted, but
* published not yet updated).
*
* The backend's streaming listener pipeline delivers a transaction's events
* contiguously and in order, but the legacy pipeline can interleave
* concurrent transactions. So while a multi-document transaction is
* incomplete, mutation events from other transactions are held (in arrival
* order) rather than emitted, and released right after the transaction
* completes; released events are re-processed so a held multi-document
* transaction is grouped too. Per-document `previousRev` sequencing
* downstream tolerates the reordering this introduces.
*
* Escape hatches so a lost event degrades to ungrouped delivery instead of
* stalling the stream: everything is released in arrival order when a
* non-mutation event (e.g. reconnect/welcome) arrives, when more than
* `maxHeldEvents` are held, or after `flushDeadline` milliseconds.
* Single-event transactions pass through untouched when nothing is buffered.
*
* @internal
*/
function groupTransactionEvents(options) {
	let { flushDeadline = 3e4, maxHeldEvents = 100 } = options ?? {};
	return (source) => new import_cjs.Observable((subscriber) => {
		let open = null, held = [], closeOpen = () => {
			if (!open) return;
			clearTimeout(open.timer);
			let { events } = open;
			open = null;
			for (let event of events) subscriber.next(event);
		}, releaseHeld = () => {
			let queue = held;
			held = [];
			for (let event of queue) processEvent(event);
		}, releaseEverything = () => {
			closeOpen();
			let queue = held;
			held = [];
			for (let event of queue) subscriber.next(event);
		}, processEvent = (event) => {
			if (event.type !== "mutation") {
				releaseEverything(), subscriber.next(event);
				return;
			}
			let isMultiDocument = (event.transactionTotalEvents ?? 0) > 1;
			if (!open) {
				if (!isMultiDocument) {
					subscriber.next(event);
					return;
				}
				open = {
					transactionId: event.transactionId,
					events: [event],
					total: event.transactionTotalEvents,
					timer: setCleanupTimeout(() => {
						closeOpen(), releaseHeld();
					}, flushDeadline)
				};
				return;
			}
			if (event.transactionId === open.transactionId) {
				open.events.push(event), open.events.length >= open.total && (closeOpen(), releaseHeld());
				return;
			}
			held.push(event), held.length > maxHeldEvents && releaseEverything();
		}, subscription = source.subscribe({
			next: processEvent,
			error: (error) => {
				releaseEverything(), subscriber.error(error);
			},
			complete: () => {
				releaseEverything(), subscriber.complete();
			}
		});
		return () => {
			open && clearTimeout(open.timer), open = null, held = [], subscription.unsubscribe();
		};
	});
}
var API_VERSION$1 = "v2025-05-06";
function createSharedListener(instance, resource) {
	let dispose$ = new import_cjs.Subject(), events$ = getClientState(instance, {
		apiVersion: API_VERSION$1,
		resource
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.listen("*", {}, {
		events: [
			"mutation",
			"welcome",
			"welcomeback",
			"reconnect",
			"reset"
		],
		enableResume: !0,
		includeResult: !1,
		includeAllVersions: !0,
		tag: "document-listener"
	})), dedupeListenerEvents(), groupTransactionEvents(), (0, import_cjs.takeUntil)(dispose$), (0, import_cjs.share)()), [welcome$, mutation$] = (0, import_cjs.partition)(events$, (e) => e.type === "welcome");
	return {
		events: (0, import_cjs.merge)(welcome$.pipe((0, import_cjs.share)({
			connector: () => new import_cjs.ReplaySubject(1),
			resetOnComplete: !1,
			resetOnRefCountZero: () => cleanupTimer(UPSTREAM_CLOSE_DELAY_MS)
		})), mutation$),
		dispose: () => dispose$.next()
	};
}
function createFetchDocument(instance, resource) {
	return function(documentId) {
		return getClientState(instance, {
			apiVersion: API_VERSION$1,
			resource
		}).observable.pipe((0, import_cjs.switchMap)((client) => createDocumentLoaderFromClient(client)(documentId)), (0, import_cjs.map)((result) => {
			if (!result.accessible) {
				if (result.reason === "existence") return null;
				throw Error(`Document with ID \`${documentId}\` is inaccessible due to permissions.`);
			}
			return result.document;
		}), (0, import_cjs.first)());
	};
}
var REJECTED_TRANSACTION_STATUS_CODES = /* @__PURE__ */ new Set([
	400,
	402,
	403,
	404,
	409,
	410,
	412,
	413,
	422
]);
function getErrorType(error) {
	let details = error.details;
	if (details && typeof details == "object" && "type" in details) return details.type;
}
/**
* Classifies a failed transaction submission. Unknown failures (network
* errors, timeouts, 5xx and 429 responses, and anything that is not a
* `ClientError`) default to `retry`: wrongly retrying a rejected transaction
* leaves the document visibly unsynced with the edits still on screen, while
* wrongly reverting a transient failure silently discards the user's work.
*
* @internal
*/
function classifySubmissionError(error) {
	if (error instanceof CorsOriginError) return "revert";
	if (!(error instanceof ClientError)) return "retry";
	if (error.statusCode === 409) {
		let errorType = getErrorType(error);
		if (errorType === "transactionAlreadyExistsError") return "accepted";
		if (errorType === "transactionConflictError") return "retry";
	}
	return REJECTED_TRANSACTION_STATUS_CODES.has(error.statusCode) ? "revert" : "retry";
}
var documentStore = defineStore({
	name: "Document",
	getInitialState: (instance, { resource }) => ({
		documentStates: {},
		queued: [],
		applied: [],
		sharedListener: createSharedListener(instance, resource),
		fetchDocument: createFetchDocument(instance, resource),
		events: new import_cjs.Subject()
	}),
	initialize(context) {
		let { sharedListener } = context.state.get(), subscriptions = [
			subscribeToQueuedAndApplyNextTransaction(context),
			subscribeToSubscriptionsAndListenToDocuments(context),
			subscribeToAppliedAndSubmitNextTransaction(context),
			subscribeToClientAndFetchDatasetAcl(context),
			subscribeToCurrentUserAndSetIdentity(context)
		];
		return () => {
			sharedListener.dispose(), subscriptions.forEach((subscription) => subscription.unsubscribe());
		};
	}
});
/** @beta */
function getDocumentState(...args) {
	return _getDocumentState(...args);
}
function throwDocumentError(documentStates, documentIds) {
	for (let documentId of documentIds) {
		let documentError = documentStates[documentId]?.error;
		if (documentError) throw documentError;
	}
}
/** Version wins over draft, and draft over published. Undefined until every read has arrived. */
function selectLocalDocument(documentStates, documentIds) {
	throwDocumentError(documentStates, documentIds);
	let selected = null;
	for (let documentId of documentIds) {
		let local = documentStates[documentId]?.local;
		if (local === void 0) return;
		selected === null && (selected = local);
	}
	return selected;
}
function hasEveryDocumentArrived(documentStates, documentIds) {
	return throwDocumentError(documentStates, documentIds), documentIds.every((documentId) => documentStates[documentId] !== void 0);
}
var _getDocumentState = bindActionByResource(documentStore, createStateSourceAction({
	selector: ({ state: { error, documentStates } }, options) => {
		let { path } = options;
		if (error) throw error;
		let document = selectLocalDocument(documentStates, getDocumentIdsFromHandleLikes([options]));
		if (document === void 0) return;
		if (!path) return document;
		let result = jsonMatch(document, path).next();
		if (result.done) return;
		let { value } = result.value;
		return value;
	},
	onSubscribe: (context, options) => manageSubscriberIds(context, [options])
}));
/** @beta */
function resolveDocument(...args) {
	return _resolveDocument(...args);
}
var _resolveDocument = bindActionByResource(documentStore, ({ instance }, docHandle) => (0, import_cjs.firstValueFrom)(getDocumentState(instance, {
	...docHandle,
	path: void 0
}).observable.pipe((0, import_cjs.filter)((i) => i !== void 0))));
var getDocumentSyncStatus = bindActionByResource(documentStore, createStateSourceAction({
	selector: ({ state: { error, documentStates: documents, outgoing, applied, queued } }, doc) => {
		if (error) throw error;
		if (hasEveryDocumentArrived(documents, getDocumentIdsFromHandleLikes([doc]))) return !queued.length && !applied.length && !outgoing;
	},
	onSubscribe: (context, doc) => manageSubscriberIds(context, [doc])
}));
var getPermissionsState = bindActionByResource(documentStore, createStateSourceAction({
	selector: calculatePermissions,
	onSubscribe: (context, { actions }) => {
		manageSubscriberIds(context, actions);
	}
}));
bindActionByResource(documentStore, ({ instance }, options) => (0, import_cjs.firstValueFrom)(getPermissionsState(instance, options).observable.pipe((0, import_cjs.filter)((i) => i !== void 0))));
bindActionByResource(documentStore, ({ state }, options) => {
	let { events } = state.get(), subscription = events.subscribe(options.eventHandler);
	return () => subscription.unsubscribe();
});
function failTransactionOnUnreadableDocument({ queued, documentStates }) {
	let transaction = queued.at(0);
	if (!transaction) return;
	let unreadableId = getDocumentIdsFromHandleLikes(transaction.actions).find((id) => documentStates[id]?.error);
	if (unreadableId === void 0) return;
	let error = documentStates[unreadableId]?.error, actionError = new ActionError({
		message: error instanceof Error ? error.message : String(error),
		documentId: unreadableId,
		transactionId: transaction.transactionId
	});
	throw actionError.cause = error, actionError;
}
var subscribeToQueuedAndApplyNextTransaction = ({ state }) => {
	let { events } = state.get();
	return state.observable.pipe((0, import_cjs.tap)(failTransactionOnUnreadableDocument), (0, import_cjs.map)(applyFirstQueuedTransaction), (0, import_cjs.distinctUntilChanged)(), (0, import_cjs.tap)((next) => state.set("applyFirstQueuedTransaction", next)), (0, import_cjs.catchError)((error, caught) => {
		if (error instanceof ActionError) return state.set("removeQueuedTransaction", (prev) => removeQueuedTransaction(prev, error.transactionId)), events.next({
			type: "error",
			message: error.message,
			documentId: error.documentId,
			transactionId: error.transactionId,
			error
		}), caught;
		throw error;
	})).subscribe({ error: (error) => state.set("setError", { error }) });
};
var getErrorMessage = (error) => error instanceof Error ? error.message : "Request failed";
var submitOutgoingTransaction = (client, outgoing) => outgoing.actions.some((action) => !isReleaseAction(action) && action.liveEdit) ? client.observable.mutate(outgoing.outgoingMutations, {
	transactionId: outgoing.transactionId,
	visibility: "async",
	returnDocuments: !1,
	returnFirst: !1,
	tag: "document.mutate",
	skipCrossDatasetReferenceValidation: !0
}) : client.observable.action(outgoing.outgoingActions, {
	transactionId: outgoing.transactionId,
	skipCrossDatasetReferenceValidation: !0,
	tag: "document.action"
});
var subscribeToAppliedAndSubmitNextTransaction = ({ state, instance, key: { resource } }) => {
	let { events } = state.get(), clients$ = getClientState(instance, {
		apiVersion: API_VERSION$2,
		resource
	}).observable;
	return state.observable.pipe((0, import_cjs.throttle)((s) => s.outgoing ? state.observable.pipe((0, import_cjs.first)(({ outgoing }) => !outgoing)) : (0, import_cjs.timer)(1e3), {
		leading: !1,
		trailing: !0
	}), (0, import_cjs.map)(transitionAppliedTransactionsToOutgoing), (0, import_cjs.distinctUntilChanged)((a, b) => a.outgoing?.transactionId === b.outgoing?.transactionId), (0, import_cjs.tap)((next) => state.set("transitionAppliedTransactionsToOutgoing", next)), (0, import_cjs.map)((s) => s.outgoing), (0, import_cjs.distinctUntilChanged)(), (0, import_cjs.withLatestFrom)(clients$), (0, import_cjs.concatMap)(([outgoing, initialClient]) => {
		if (!outgoing) return import_cjs.EMPTY;
		let attemptClient;
		return (0, import_cjs.defer)(() => attemptClient ? clients$.pipe((0, import_cjs.first)()) : (0, import_cjs.of)(initialClient)).pipe((0, import_cjs.concatMap)((client) => (attemptClient = client, submitOutgoingTransaction(client, outgoing))), (0, import_cjs.retry)({ delay: (error, retryCount) => {
			if (classifySubmissionError(error) !== "retry") return (0, import_cjs.throwError)(() => error);
			events.next({
				type: "submission-failed",
				message: getErrorMessage(error),
				error,
				outgoing,
				attempt: retryCount
			});
			let backoff = Math.min(1e3 * 2 ** (retryCount - 1), 1e4);
			return (0, import_cjs.race)((0, import_cjs.timer)(backoff), clients$.pipe((0, import_cjs.first)((client) => client !== attemptClient)));
		} }), (0, import_cjs.catchError)((error) => classifySubmissionError(error) === "accepted" ? (0, import_cjs.of)({
			transactionId: outgoing.transactionId,
			documentIds: [],
			results: []
		}) : (state.set("revertOutgoingTransaction", revertOutgoingTransaction), events.next({
			type: "reverted",
			message: getErrorMessage(error),
			outgoing,
			error
		}), import_cjs.EMPTY)), (0, import_cjs.map)((result) => ({
			result,
			outgoing
		})));
	}), (0, import_cjs.tap)(({ outgoing, result }) => {
		state.set("cleanupOutgoingTransaction", cleanupOutgoingTransaction);
		for (let e of getDocumentEvents(outgoing)) events.next(e);
		events.next({
			type: "accepted",
			outgoing,
			result
		});
	})).subscribe({ error: (error) => state.set("setError", { error }) });
};
var subscribeToSubscriptionsAndListenToDocuments = (context) => {
	let { state } = context, { events } = state.get();
	return state.observable.pipe((0, import_cjs.filter)((s) => !!s.grants), (0, import_cjs.map)((s) => Object.keys(s.documentStates)), (0, import_cjs.distinctUntilChanged)((curr, next) => {
		if (curr.length !== next.length) return !1;
		let currSet = new Set(curr);
		return next.every((i) => currSet.has(i));
	}), (0, import_cjs.startWith)(/* @__PURE__ */ new Set()), (0, import_cjs.pairwise)(), (0, import_cjs.switchMap)((pair) => {
		let [curr, next] = pair.map((ids) => new Set(ids)), added = Array.from(next).filter((i) => !curr.has(i)), removed = Array.from(curr).filter((i) => !next.has(i)), changes = [...added.map((id) => ({
			id,
			add: !0
		})), ...removed.map((id) => ({
			id,
			add: !1
		}))].sort((a, b) => {
			let aIsDraft = a.id === getDraftId(DocumentId(a.id)), bIsDraft = b.id === getDraftId(DocumentId(b.id));
			return aIsDraft && bIsDraft ? a.id.localeCompare(b.id, "en-US") : aIsDraft ? -1 : bIsDraft ? 1 : a.id.localeCompare(b.id, "en-US");
		});
		return (0, import_cjs.of)(...changes);
	}), (0, import_cjs.groupBy)((i) => i.id), (0, import_cjs.mergeMap)((group) => group.pipe((0, import_cjs.switchMap)((e) => e.add ? listen$1(context, e.id).pipe((0, import_cjs.retry)({
		count: 5,
		resetOnSuccess: !0,
		delay: (error, retryCount) => {
			if (!(error instanceof OutOfSyncError || error instanceof ServerError || error instanceof ClientError && (error.statusCode === 408 || error.statusCode === 429))) return (0, import_cjs.throwError)(() => error);
			let backoff = Math.min(500 * 2 ** (retryCount - 1), 1e4);
			return (0, import_cjs.timer)(backoff);
		}
	}), (0, import_cjs.catchError)((error) => (state.set("setDocumentError", (prev) => {
		let documentState = prev.documentStates[e.id];
		return documentState ? {
			...prev,
			documentStates: {
				...prev.documentStates,
				[e.id]: {
					...documentState,
					error
				}
			}
		} : prev;
	}), import_cjs.EMPTY)), (0, import_cjs.tap)((remote) => state.set("applyRemoteDocument", (prev) => applyRemoteDocument(prev, remote, events)))) : import_cjs.EMPTY)))).subscribe({ error: (error) => state.set("setError", { error }) });
};
var subscribeToClientAndFetchDatasetAcl = ({ instance, state, key: { resource } }) => {
	let clientOptions = {
		apiVersion: API_VERSION$2,
		resource
	}, url;
	if (resource && isDatasetResource(resource)) url = `/projects/${resource.projectId}/datasets/${resource.dataset}/acl`;
	else if (resource && isMediaLibraryResource(resource)) url = `/media-libraries/${resource.mediaLibraryId}/acl`;
	else if (resource && isCanvasResource(resource)) url = `/canvases/${resource.canvasId}/acl`;
	else throw Error(`Received invalid resource: ${JSON.stringify(resource)}`);
	return getClientState(instance, clientOptions).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url,
		tag: "acl.get"
	}).pipe((0, import_cjs.retry)({ delay: (error, retryCount) => {
		let isTransientClientError = error instanceof ClientError && (error.statusCode === 408 || error.statusCode === 429);
		if (error instanceof ClientError && !isTransientClientError || error instanceof CorsOriginError) return (0, import_cjs.throwError)(() => error);
		let backoff = Math.min(500 * 2 ** (retryCount - 1), 1e4);
		return (0, import_cjs.timer)(backoff);
	} }))), (0, import_cjs.tap)((datasetAcl) => state.set("setGrants", { grants: createGrantsLookup(datasetAcl) }))).subscribe({ error: (error) => state.set("setError", { error }) });
};
var subscribeToCurrentUserAndSetIdentity = ({ instance, state }) => getCurrentUserState(instance).observable.subscribe({
	next: (currentUser) => state.set("setIdentity", { identity: currentUser?.id }),
	error: () => state.set("setIdentity", { identity: void 0 })
});
var MEDIA_LIBRARY_DRAFTED_TYPES = /* @__PURE__ */ new Set(["sanity.asset"]);
/**
* Different resources have different "default" editing models.
*
* Canvas uses a liveEdit model.
* Medial Library is mostly liveEdit except for `sanity.asset`, which retains the
* draft/published model. Neither resource supports release perspectives.
*/
function getEffectiveDocumentModel(resource, documentType) {
	return resource ? isCanvasResource(resource) ? {
		liveEdit: !0,
		supportsReleases: !1
	} : isMediaLibraryResource(resource) ? {
		liveEdit: !(documentType && MEDIA_LIBRARY_DRAFTED_TYPES.has(documentType)),
		supportsReleases: !1
	} : {
		liveEdit: void 0,
		supportsReleases: !0
	} : {
		liveEdit: void 0,
		supportsReleases: !0
	};
}
function describeResource(resource) {
	return resource && isCanvasResource(resource) ? "Canvas" : resource && isMediaLibraryResource(resource) ? "Media Library" : "this resource";
}
/**
* Rewrites edit actions to match the editing model of the bound resource.
*
* Canvas and Media Library resources do not support release perspectives, and
* Canvas (plus most Media Library types) does not have a draft/published
* model. When an edit action arrives with a release perspective for a resource
* that doesn't support it, the perspective is stripped and a single warning
* is logged. When the resource forces liveEdit, the action's `liveEdit` flag
* is set so the dispatcher takes the liveEdit branch.
*
* Only `document.edit` actions are normalized today — other action types
* (publish, unpublish, release actions, etc.) pass through unchanged.
*
* @internal
*/
function normalizeActionsForResource(actions, resource) {
	let stripped = [], normalized = actions.map((action) => {
		if (action.type !== "document.edit") return action;
		let { liveEdit: forcedLiveEdit, supportsReleases } = getEffectiveDocumentModel(resource, action.documentType), shouldRemovePerspective = isReleasePerspective(action.perspective) && !supportsReleases, shouldForceLiveEdit = forcedLiveEdit === !0 && !action.liveEdit;
		if (!shouldRemovePerspective && !shouldForceLiveEdit) return action;
		let corrected = { ...action };
		return shouldForceLiveEdit && (corrected.liveEdit = !0), shouldRemovePerspective && (corrected.perspective = void 0), corrected.documentId = getEffectiveDocumentId({
			...corrected,
			documentId: getPublishedId(DocumentId(corrected.documentId))
		}), shouldRemovePerspective && stripped.push({
			documentType: action.documentType,
			documentId: corrected.documentId
		}), corrected;
	});
	if (stripped.length > 0) {
		let docs = stripped.map((e) => `${e.documentType} (${e.documentId})`).join(", ");
		console.warn(`[sanity-sdk] ${describeResource(resource)} does not support release perspectives — falling back to the standard editing path for: ${docs}`);
	}
	return normalized;
}
bindActionByResource(documentStore, _applyDocumentActions);
/**
* Returns the result of a transaction with no actions. `batchAppliedTransactions`
* skips empty transactions, so one that reached the queue would never be consumed
* into an outgoing transaction: it would sit in `applied` and its `submitted()`
* would never resolve.
*/
function emptyActionsResult(transactionId) {
	return {
		transactionId,
		documents: {},
		previous: {},
		previousRevs: {},
		appeared: [],
		updated: [],
		disappeared: [],
		submitted: async () => ({ transactionId })
	};
}
/** @internal */
async function _applyDocumentActions({ state }, { actions, resource, transactionId = randomUuid(), disableBatching }) {
	if (!actions.length) return emptyActionsResult(transactionId);
	let { events } = state.get(), transaction = {
		transactionId,
		actions: normalizeActionsForResource(actions, resource),
		...disableBatching && { disableBatching }
	}, fatalError$ = state.observable.pipe((0, import_cjs.map)((s) => s.error), (0, import_cjs.first)(Boolean), (0, import_cjs.map)((error) => ({
		type: "error",
		error
	}))), transactionError$ = events.pipe((0, import_cjs.filter)((e) => e.type === "error"), (0, import_cjs.first)((e) => e.transactionId === transactionId)), appliedTransaction$ = state.observable.pipe((0, import_cjs.map)((s) => s.applied), (0, import_cjs.distinctUntilChanged)(), (0, import_cjs.map)((applied) => applied.find((t) => t.transactionId === transactionId)), (0, import_cjs.first)(Boolean)), successfulTransaction$ = events.pipe((0, import_cjs.filter)((e) => e.type === "accepted"), (0, import_cjs.first)((e) => e.outgoing.batchedTransactionIds.includes(transactionId))), rejectedTransaction$ = events.pipe((0, import_cjs.filter)((e) => e.type === "reverted"), (0, import_cjs.first)((e) => e.outgoing.batchedTransactionIds.includes(transactionId))), appliedTransactionOrError = (0, import_cjs.firstValueFrom)((0, import_cjs.race)([
		fatalError$,
		transactionError$,
		appliedTransaction$
	])), acceptedOrRejectedTransaction = (0, import_cjs.firstValueFrom)((0, import_cjs.race)([
		successfulTransaction$,
		rejectedTransaction$,
		transactionError$
	]));
	state.set("queueTransaction", (prev) => queueTransaction(prev, transaction));
	let result = await appliedTransactionOrError;
	if ("type" in result && result.type === "error") throw result.error;
	let { working: documents, previous, previousRevs } = result, existingIds = new Set(Object.entries(previous).filter(([, value]) => !!value).map(([key]) => key)), resultingIds = new Set(Object.entries(documents).filter(([, value]) => !!value).map(([key]) => key)), allIds = /* @__PURE__ */ new Set([...existingIds, ...resultingIds]), updated = [], appeared = [], disappeared = [];
	for (let id of allIds) existingIds.has(id) && resultingIds.has(id) ? updated.push(id) : !existingIds.has(id) && resultingIds.has(id) ? appeared.push(id) : !resultingIds.has(id) && existingIds.has(id) && disappeared.push(id);
	async function submitted() {
		let raceResult = await acceptedOrRejectedTransaction;
		if (raceResult.type !== "accepted") throw raceResult.error;
		return raceResult.result;
	}
	return {
		transactionId,
		documents,
		previous,
		previousRevs,
		appeared,
		updated,
		disappeared,
		submitted
	};
}
function normalizeOrganizationsOptions(options) {
	return {
		includeImplicitMemberships: options?.includeImplicitMemberships ?? !1,
		includeMembers: options?.includeMembers ?? !1,
		includeFeatures: options?.includeFeatures ?? !1
	};
}
/** @internal */
function getOrganizationsCacheKey(_instance, options) {
	let { includeMembers, includeFeatures, includeImplicitMemberships } = normalizeOrganizationsOptions(options);
	return `organizations${includeMembers ? ":members" : ""}${includeFeatures ? ":features" : ""}${includeImplicitMemberships ? ":implicit" : ""}`;
}
/**
* Fetcher for the current user's organizations (`GET /organizations`), on the
* shared fetcher cache.
*
* @internal
*/
var organizations = defineFetcher({
	name: "organizations",
	getKey: getOrganizationsCacheKey,
	fetch: (instance) => (options) => getClientState(instance, {
		apiVersion: "v2025-02-19",
		scope: "global"
	}).observable.pipe((0, import_cjs.switchMap)((client) => client.observable.request({
		url: "/organizations",
		query: buildQuery(normalizeOrganizationsOptions(options)),
		tag: "organizations.list"
	}))),
	tags: (data) => [{
		type: "organization",
		id: "LIST"
	}, ...data.map((org) => ({
		type: "organization",
		id: org.id
	}))]
});
var usersStore = defineStore({
	name: "UsersStore",
	getInitialState: () => ({ users: {} }),
	initialize: (context) => {
		let subscription = listenForLoadMoreAndFetch(context);
		return () => subscription.unsubscribe();
	}
});
var errorHandler = (state) => (error) => state.set("setError", { error });
var listenForLoadMoreAndFetch = ({ state, instance }) => state.observable.pipe((0, import_cjs.map)((s) => new Set(Object.keys(s.users))), (0, import_cjs.distinctUntilChanged)((curr, next) => curr.size === next.size && Array.from(next).every((i) => curr.has(i))), (0, import_cjs.startWith)(/* @__PURE__ */ new Set()), (0, import_cjs.pairwise)(), (0, import_cjs.mergeMap)(([curr, next]) => {
	let added = Array.from(next).filter((i) => !curr.has(i)), removed = Array.from(curr).filter((i) => !next.has(i));
	return [...added.map((key) => ({
		key,
		added: !0
	})), ...removed.map((key) => ({
		key,
		added: !1
	}))];
}), (0, import_cjs.groupBy)((i) => i.key), (0, import_cjs.mergeMap)((group$) => group$.pipe((0, import_cjs.switchMap)((e) => {
	if (!e.added) return import_cjs.EMPTY;
	let { userId, batchSize, ...options } = parseUsersKey(group$.key);
	if (userId) {
		if (userId.startsWith("p")) return getClient(instance, {
			apiVersion: PROJECT_API_VERSION,
			projectId: options.projectId,
			useProjectHostname: !0
		}).observable.request({
			method: "GET",
			url: `/users/${userId}`,
			tag: "users.get"
		}).pipe((0, import_cjs.map)((user) => ({
			data: [{
				sanityUserId: user.sanityUserId,
				profile: {
					id: user.id,
					displayName: user.displayName,
					familyName: user.familyName ?? void 0,
					givenName: user.givenName ?? void 0,
					middleName: user.middleName ?? void 0,
					imageUrl: user.imageUrl ?? void 0,
					createdAt: user.createdAt,
					updatedAt: user.updatedAt,
					isCurrentUser: user.isCurrentUser,
					email: user.email,
					provider: user.provider
				},
				memberships: []
			}],
			totalCount: 1,
			nextCursor: null
		})), (0, import_cjs.catchError)((error) => (state.set("setUsersError", setUsersError(group$.key, error)), import_cjs.EMPTY)), (0, import_cjs.tap)((response) => state.set("setUsersData", setUsersData(group$.key, response))));
		let client = getClient(instance, {
			scope: userId.startsWith("g") ? "global" : void 0,
			apiVersion: "vX"
		}), resourceType = options.resourceType || "project", resourceId = resourceType === "organization" ? options.organizationId : options.projectId;
		return resourceId ? client.observable.request({
			method: "GET",
			url: `access/${resourceType}/${resourceId}/users/${userId}`,
			tag: "users.get"
		}).pipe((0, import_cjs.map)((response) => "sanityUserId" in response ? {
			data: [response],
			totalCount: 1,
			nextCursor: null
		} : response), (0, import_cjs.catchError)((error) => (state.set("setUsersError", setUsersError(group$.key, error)), import_cjs.EMPTY)), (0, import_cjs.tap)((response) => state.set("setUsersData", setUsersData(group$.key, response)))) : (0, import_cjs.throwError)(() => /* @__PURE__ */ Error("An organizationId or a projectId is required"));
	}
	let projectId = options.projectId, resourceType = options.resourceType ?? (options.organizationId ? "organization" : projectId ? "project" : "organization"), organizationId$ = options.organizationId ? (0, import_cjs.of)(options.organizationId) : getDashboardOrganizationId(instance).observable.pipe((0, import_cjs.filter)((i) => typeof i == "string")), resource$ = resourceType === "project" ? projectId ? (0, import_cjs.of)({
		type: "project",
		id: projectId
	}) : (0, import_cjs.throwError)(() => /* @__PURE__ */ Error("Project ID required for this API.")) : organizationId$.pipe((0, import_cjs.map)((id) => ({
		type: "organization",
		id
	}))), client$ = getClientState(instance, {
		scope: "global",
		apiVersion: "vX"
	}).observable, loadMore$ = state.observable.pipe((0, import_cjs.map)((s) => s.users[group$.key]?.lastLoadMoreRequest), (0, import_cjs.distinctUntilChanged)()), cursor$ = state.observable.pipe((0, import_cjs.map)((s) => s.users[group$.key]?.nextCursor), (0, import_cjs.distinctUntilChanged)(), (0, import_cjs.filter)((cursor) => cursor !== null));
	return (0, import_cjs.combineLatest)([
		resource$,
		client$,
		loadMore$
	]).pipe((0, import_cjs.withLatestFrom)(cursor$), (0, import_cjs.switchMap)(([[resource, client], cursor]) => client.observable.request({
		method: "GET",
		url: `access/${resource.type}/${resource.id}/users`,
		tag: "users.list",
		query: cursor ? {
			nextCursor: cursor,
			limit: batchSize.toString()
		} : { limit: batchSize.toString() }
	})), (0, import_cjs.catchError)((error) => (state.set("setUsersError", setUsersError(group$.key, error)), import_cjs.EMPTY)), (0, import_cjs.tap)((response) => state.set("setUsersData", setUsersData(group$.key, response))));
})))).subscribe({ error: errorHandler(state) });
var getUsersState = bindActionGlobally(usersStore, createStateSourceAction({
	selector: createSelector([
		({ instance, state }, options) => state.error ?? state.users[getUsersKey(instance, options)]?.error,
		({ instance, state }, options) => state.users[getUsersKey(instance, options)]?.users,
		({ instance, state }, options) => state.users[getUsersKey(instance, options)]?.totalCount,
		({ instance, state }, options) => state.users[getUsersKey(instance, options)]?.nextCursor
	], (error, data, totalCount, nextCursor) => {
		if (error) throw error;
		if (data !== void 0 && totalCount !== void 0 && nextCursor !== void 0) return {
			data,
			totalCount,
			hasMore: nextCursor !== null
		};
	}),
	onSubscribe: ({ instance, state }, options) => {
		let subscriptionId = randomId(16), key = getUsersKey(instance, options);
		return state.set("addSubscription", addSubscription(subscriptionId, key)), () => {
			setCleanupTimeout(() => state.set("removeSubscription", removeSubscription(subscriptionId, key)), USERS_STATE_CLEAR_DELAY);
		};
	}
}));
var resolveUsers = bindActionGlobally(usersStore, async ({ state, instance }, { signal, ...options }) => {
	let key = getUsersKey(instance, options), { getCurrent } = getUsersState(instance, options), aborted$ = signal ? new import_cjs.Observable((observer) => {
		let cleanup = () => {
			signal.removeEventListener("abort", listener);
		}, listener = () => {
			observer.error(new DOMException("The operation was aborted.", "AbortError")), observer.complete(), cleanup();
		};
		return signal.addEventListener("abort", listener), cleanup;
	}).pipe((0, import_cjs.catchError)((error) => {
		throw error instanceof Error && error.name === "AbortError" && state.set("cancelRequest", cancelRequest(key)), error;
	})) : import_cjs.NEVER;
	state.set("initializeRequest", initializeRequest(key));
	let resolved$ = state.observable.pipe((0, import_cjs.map)(getCurrent), (0, import_cjs.first)((i) => i !== void 0));
	return (0, import_cjs.firstValueFrom)((0, import_cjs.race)([resolved$, aborted$]));
});
bindActionGlobally(usersStore, async ({ state, instance }, options) => {
	let key = getUsersKey(instance, options), users = getUsersState(instance, options), usersState = users.getCurrent();
	if (!usersState) throw Error("Users not loaded for specified resource. Please call resolveUsers first.");
	if (!usersState.hasMore) throw Error("No more users available to load for this resource.");
	let promise = (0, import_cjs.firstValueFrom)(users.observable.pipe((0, import_cjs.filter)((i) => i !== void 0), (0, import_cjs.skip)(1))), timestamp = (/* @__PURE__ */ new Date()).toISOString();
	return state.set("updateLastLoadMoreRequest", updateLastLoadMoreRequest(timestamp, key)), await promise;
});
var getUserState = bindActionGlobally(usersStore, ({ instance }, { userId, ...options }) => getUsersState(instance, {
	userId,
	...options
}).observable.pipe((0, import_cjs.map)((res) => res?.data[0]), (0, import_cjs.distinctUntilChanged)((a, b) => a?.profile.updatedAt === b?.profile.updatedAt)));
bindActionGlobally(usersStore, async ({ instance }, { signal, ...options }) => (await resolveUsers(instance, {
	signal,
	...options
}))?.data[0]);
function getBifurClient(client, token$) {
	let { resource, dataset, url: baseUrl, requestTagPrefix = "sanity.sdk.presence" } = client.withConfig({ apiVersion: "2022-06-30" }).config(), resourcePath;
	if (resource?.type === "canvas") resourcePath = `canvases/${resource.id}`;
	else if (dataset) resourcePath = dataset;
	else throw Error("Unable to determine presence URL: no canvas resource or dataset configured");
	let urlWithTag = `${`${baseUrl}/socket/${resourcePath}`.replace(/^http/, "ws")}?tag=${requestTagPrefix}`;
	return fromUrl(urlWithTag, { token$ });
}
var handleIncomingMessage = (event) => {
	switch (event.type) {
		case "rollCall": return {
			type: "rollCall",
			userId: event.i,
			sessionId: event.session
		};
		case "state": {
			let { sessionId, locations } = event.m;
			return {
				type: "state",
				userId: event.i,
				sessionId,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				locations
			};
		}
		case "disconnect": return {
			type: "disconnect",
			userId: event.i,
			sessionId: event.m.session,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		};
		default: throw Error(`Got unknown presence event: ${JSON.stringify(event)}`);
	}
};
var createConnections = (bifur) => {
	let generation = 0;
	return (0, import_cjs.defer)(() => {
		let current = ++generation;
		return bifur.heartbeats.pipe((0, import_operators.map)(() => current));
	}).pipe((0, import_operators.retry)({
		delay: (_error, retryCount) => (0, import_cjs.timer)(Math.min(24e4, 2 ** retryCount * 100)),
		resetOnSuccess: !0
	}), (0, import_operators.distinctUntilChanged)(), (0, import_operators.share)());
};
var createIncomingEvents = (bifur, connections$) => connections$.pipe((0, import_operators.switchMap)(() => bifur.listen("presence").pipe((0, import_operators.catchError)(() => import_cjs.EMPTY))), (0, import_operators.map)(handleIncomingMessage), (0, import_operators.share)());
var createUnload = () => typeof window > "u" ? import_cjs.EMPTY : (0, import_cjs.merge)((0, import_cjs.fromEvent)(window, "beforeunload"), (0, import_cjs.fromEvent)(window, "pagehide")).pipe((0, import_operators.map)(() => void 0));
var createBifurTransport = (options) => {
	let { client, token$, sessionId } = options, bifur = getBifurClient(client, token$), connections$ = createConnections(bifur), incomingEvents$ = createIncomingEvents(bifur, connections$), dispatchMessage = (message) => {
		switch (message.type) {
			case "rollCall": return bifur.request("presence_rollcall", { session: sessionId });
			case "state": return bifur.request("presence_announce", { data: {
				locations: message.locations,
				sessionId
			} });
			case "disconnect": return bifur.request("presence_disconnect", { session: sessionId });
			default: return import_cjs.EMPTY;
		}
	};
	return [
		incomingEvents$,
		dispatchMessage,
		connections$,
		createUnload()
	];
};
/**
* Segments are not always strings, despite what `PresenceLocation.path` declares.
* Array items arrive as `{_key}` and Portable Text spans as a mix of keys and
* property names, because that is what the Studio sends.
*/
function isKeyedSegment(segment) {
	return typeof segment == "object" && !!segment && !Array.isArray(segment) && "_key" in segment;
}
/**
* Index tuples (`[from, to]`) only occur in slice selections, which presence never
* reports. Compared structurally rather than assumed absent.
*/
function isEqualTuple(a, b) {
	return a.length === b.length && a.every((value, index) => value === b[index]);
}
/** Compares two path segments, whatever shape they arrive in. */
function isEqualSegment(a, b) {
	return a === b ? !0 : isKeyedSegment(a) && isKeyedSegment(b) ? a._key === b._key : Array.isArray(a) && Array.isArray(b) ? isEqualTuple(a, b) : !1;
}
/**
* True when `candidate` is at or below `prefix` in the document tree.
*
* Equivalent to `startsWith` from the Studio's `@sanity/util/paths`, which is not
* an SDK dependency.
*
* @internal
*/
function startsWithPath(prefix, candidate) {
	return prefix.length > candidate.length ? !1 : prefix.every((segment, index) => isEqualSegment(segment, candidate[index]));
}
var logger$1 = createLogger("presence");
var PRESENCE_API_VERSION = "2026-03-30";
var SWEEP_INTERVAL = 15e3;
var getInitialState = () => ({
	locations: /* @__PURE__ */ new Map(),
	users: {}
});
var sendSafely = (dispatch, message) => dispatch(message).pipe((0, import_cjs.catchError)((error) => (logger$1.warn("Failed to send presence message", {
	messageType: message.type,
	error
}), import_cjs.EMPTY)));
var asTrigger = (source$, name) => source$.pipe((0, import_cjs.map)(() => void 0), (0, import_cjs.catchError)((error) => (logger$1.error("Presence announce trigger failed", {
	trigger: name,
	error
}), import_cjs.EMPTY)));
var locationKey = ({ documentId, path, selection }) => JSON.stringify([
	documentId,
	path,
	selection ?? null
]);
/**
* Compares reported locations by value. Key order within a caller-supplied
* `selection` could in principle differ and read as a change, which costs one
* extra announcement and nothing else.
*/
function isEqualLocations(a, b) {
	return a === b ? !0 : !a || !b || a.length !== b.length ? !1 : a.every((location, index) => locationKey(location) === locationKey(b[index]));
}
/** @public */
var presenceStore = defineStore({
	name: "presence",
	getInitialState,
	initialize: (context) => {
		if (isMediaLibraryResource(context.key.resource)) throw Error("Presence is not supported for media library resources.");
		let subscription = resolvePresenceUsers(context);
		return () => subscription.unsubscribe();
	},
	upstream: (context) => {
		let { instance, state, key: { resource } } = context, sessionId = randomId(16), [incomingEvents$, dispatch, connections$, unload$] = createBifurTransport({
			client: isDatasetResource(resource) ? getClient(instance, {
				apiVersion: PRESENCE_API_VERSION,
				projectId: resource.projectId,
				dataset: resource.dataset,
				useProjectHostname: !0
			}) : getClient(instance, {
				apiVersion: PRESENCE_API_VERSION,
				resource
			}),
			token$: getTokenState(instance).observable.pipe((0, import_cjs.distinctUntilChanged)()),
			sessionId
		}), subscription = new import_cjs.Subscription();
		subscription.add(incomingEvents$.subscribe({
			next: (event) => {
				"sessionId" in event && event.sessionId === sessionId || (event.type === "state" ? state.set("presence/state", (prevState) => {
					let newLocations = new Map(prevState.locations);
					return newLocations.set(event.sessionId, {
						userId: event.userId,
						locations: event.locations,
						lastSeenAt: Date.now()
					}), {
						...prevState,
						locations: newLocations
					};
				}) : event.type === "disconnect" && state.set("presence/disconnect", (prevState) => {
					let newLocations = new Map(prevState.locations);
					return newLocations.delete(event.sessionId), {
						...prevState,
						locations: newLocations
					};
				}));
			},
			error: (error) => {
				logger$1.error("Presence event stream failed", { error });
			}
		})), subscription.add(connections$.subscribe(() => {
			state.set("presence/reset", (prevState) => ({
				...prevState,
				locations: /* @__PURE__ */ new Map()
			})), sendSafely(dispatch, { type: "rollCall" }).subscribe();
		})), subscription.add(connections$.pipe((0, import_cjs.switchMap)(() => (0, import_cjs.timer)(SWEEP_INTERVAL, SWEEP_INTERVAL))).subscribe(() => {
			state.set("presence/expire", (prevState) => {
				let cutoff = Date.now() - 9e4, stale = [...prevState.locations].filter(([, s]) => s.lastSeenAt < cutoff);
				if (stale.length === 0) return prevState;
				let newLocations = new Map(prevState.locations);
				for (let [staleSessionId] of stale) newLocations.delete(staleSessionId);
				return {
					...prevState,
					locations: newLocations
				};
			});
		})), subscription.add(unload$.pipe((0, import_cjs.switchMap)(() => sendSafely(dispatch, { type: "disconnect" }))).subscribe());
		let localLocations$ = state.observable.pipe((0, import_cjs.map)((s) => s.localLocations), (0, import_cjs.distinctUntilChanged)(isEqualLocations)), rollCallRequests$ = incomingEvents$.pipe((0, import_cjs.filter)((event) => event.type === "rollCall" && event.sessionId !== sessionId));
		return subscription.add((0, import_cjs.merge)(asTrigger(localLocations$, "locationChange"), asTrigger(rollCallRequests$, "rollCall"), asTrigger(connections$, "connection")).pipe((0, import_cjs.switchMap)(() => (0, import_cjs.timer)(0, 3e4)), (0, import_cjs.withLatestFrom)(localLocations$), (0, import_cjs.map)(([, locations]) => locations), (0, import_cjs.filter)((locations) => locations !== void 0), (0, import_cjs.auditTime)(200), (0, import_cjs.switchMap)((locations) => sendSafely(dispatch, {
			type: "state",
			locations
		}))).subscribe()), new import_cjs.Subscription(() => {
			sendSafely(dispatch, { type: "disconnect" }).subscribe(), subscription.unsubscribe(), state.set("presence/reset", (prevState) => ({
				...prevState,
				locations: /* @__PURE__ */ new Map()
			}));
		});
	}
});
function resolvePresenceUsers({ instance, state, key: { resource } }) {
	let subscription = new import_cjs.Subscription(), userIds$ = state.observable.pipe((0, import_cjs.map)((s) => Array.from(s.locations.values()).map((l) => l.userId).filter((id) => !!id)), (0, import_cjs.distinctUntilChanged)((a, b) => a.length === b.length && a.every((v, i) => v === b[i]))), organizationId$ = isCanvasResource(resource) ? state.observable.pipe((0, import_cjs.filter)((s) => s.organizationId !== void 0 || s.organizationIdError !== void 0), (0, import_cjs.first)(), (0, import_cjs.map)((s) => s.organizationId)) : (0, import_cjs.of)(void 0);
	if (subscription.add((0, import_cjs.combineLatest)([userIds$, organizationId$]).pipe((0, import_cjs.switchMap)(([userIds, organizationId]) => {
		if (userIds.length === 0 || !isDatasetResource(resource) && !organizationId) return (0, import_cjs.of)([]);
		let userObservables = userIds.map((userId) => getUserState(instance, {
			userId,
			...isDatasetResource(resource) ? {
				resourceType: "project",
				projectId: resource.projectId
			} : {
				resourceType: "organization",
				organizationId
			}
		}).pipe((0, import_cjs.filter)((v) => !!v)));
		return (0, import_cjs.combineLatest)(userObservables);
	})).subscribe((users) => {
		state.set("presence/users", (prevState) => ({
			...prevState,
			users: {
				...prevState.users,
				...users.reduce((acc, user) => (user && (acc[user.profile.id] = user), acc), {})
			}
		}));
	})), isCanvasResource(resource)) {
		let globalClient = getClient(instance, { apiVersion: PRESENCE_API_VERSION });
		subscription.add(globalClient.observable.request({
			url: `/canvases/${resource.canvasId}`,
			tag: "canvases.get"
		}).subscribe({
			next: ({ organizationId }) => {
				state.set("presence/organizationId", (prev) => ({
					...prev,
					organizationId
				}));
			},
			error: (organizationIdError) => {
				state.set("presence/organizationIdError", (prev) => ({
					...prev,
					organizationIdError
				}));
			}
		}));
	}
	return subscription;
}
var selectLocations = (state) => state.locations;
var selectUsers = (state) => state.users;
var createUnresolvedUser = (userId) => ({
	sanityUserId: userId,
	profile: {
		id: userId,
		displayName: "Unknown user",
		email: "",
		provider: "",
		createdAt: ""
	},
	memberships: []
});
var selectPresence = createSelector(selectLocations, selectUsers, (locations, users) => Array.from(locations.entries()).map(([sessionId, { userId, locations: locs }]) => ({
	user: users[userId] || createUnresolvedUser(userId),
	sessionId,
	locations: locs
})));
var documentPresenceCache = /* @__PURE__ */ new WeakMap();
/** Flattens the session map down to one document. */
function selectDocumentPresence(state, options) {
	let cacheKey = JSON.stringify([
		getEditingDocumentId(options),
		options.path ?? null,
		options.excludeVersions ?? !1
	]), perState = documentPresenceCache.get(state);
	perState || (perState = /* @__PURE__ */ new Map(), documentPresenceCache.set(state, perState));
	let cached = perState.get(cacheKey);
	if (cached) return cached;
	let computed = computeDocumentPresence(state, options);
	return perState.set(cacheKey, computed), computed;
}
/**
* The id a query and a location are compared on. Exact when `excludeVersions` is
* set, otherwise normalized so a draft, its published version, and any release
* version count as one document.
*/
var scopeId = (documentId, excludeVersions) => excludeVersions ? documentId : getPublishedId(DocumentId(documentId));
var pathOf = (location) => location.path;
function matchesQuery(location, target, { path, excludeVersions }) {
	return scopeId(location.documentId, excludeVersions) === target ? !path || startsWithPath(path, pathOf(location)) : !1;
}
function toDocumentPresence(users, sessionId, userId, location) {
	return {
		user: users[userId] || createUnresolvedUser(userId),
		sessionId,
		documentId: location.documentId,
		path: pathOf(location),
		lastActiveAt: location.lastActiveAt,
		...location.selection === void 0 ? {} : { selection: location.selection }
	};
}
function computeDocumentPresence(state, options) {
	let target = scopeId(getEditingDocumentId(options), options.excludeVersions);
	return Array.from(state.locations).flatMap(([sessionId, session]) => session.locations.filter((location) => matchesQuery(location, target, options)).map((location) => toDocumentPresence(state.users, sessionId, session.userId, location)));
}
bindActionByResource(presenceStore, createStateSourceAction({ selector: (context) => selectPresence(context.state) }));
bindActionByResource(presenceStore, createStateSourceAction({ selector: ({ state }, options) => selectDocumentPresence(state, options) }));
bindActionByResource(presenceStore, ({ state }, { locations }) => {
	let lastActiveAt = (/* @__PURE__ */ new Date()).toISOString(), wireLocations = locations.map((location) => ({
		type: "document",
		documentId: getEditingDocumentId(location),
		path: location.path ?? [],
		lastActiveAt,
		...location.selection === void 0 ? {} : { selection: location.selection }
	}));
	state.set("presence/report", (prevState) => ({
		...prevState,
		localLocations: wireLocations
	}));
});
function hashString(str) {
	let hash = 0;
	for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) % 2147483647;
	return Math.abs(hash).toString(16).padStart(8, "0");
}
var PROJECTION_TAG = "projection";
var STABLE_EMPTY_PROJECTION = {
	data: null,
	isPending: !1
};
function validateProjection(projection) {
	if (!projection.startsWith("{") || !projection.endsWith("}")) throw Error(`Invalid projection format: "${projection}". Projections must be enclosed in curly braces, e.g. "{title, 'author': author.name}"`);
	return projection;
}
function createProjectionQuery(documentIds, documentProjections) {
	let projections = Array.from(documentIds).flatMap((id) => {
		let projectionsForDoc = documentProjections[id];
		return projectionsForDoc ? Object.entries(projectionsForDoc).map(([projectionHash, projection]) => ({
			documentId: id,
			projection: validateProjection(projection),
			projectionHash
		})) : [];
	}).reduce((acc, { documentId, projection, projectionHash }) => {
		let obj = acc[projectionHash] ?? {
			documentIds: /* @__PURE__ */ new Set(),
			projection
		};
		return obj.documentIds.add(documentId), acc[projectionHash] = obj, acc;
	}, {});
	return {
		query: `[${Object.entries(projections).map(([projectionHash, { projection }]) => `...*[_id in $__ids_${projectionHash}]{_id,_type,_updatedAt,"__projectionHash":"${projectionHash}","result":{...${projection}}}`).join(",")}]`,
		params: Object.fromEntries(Object.entries(projections).map(([projectionHash, value]) => {
			let idsInProjection = Array.from(value.documentIds).flatMap((id) => DocumentId(id));
			return [`__ids_${projectionHash}`, Array.from(idsInProjection)];
		}))
	};
}
function processProjectionQuery({ ids, results, documentStatuses }) {
	let groupedResults = {};
	for (let result of results) {
		let originalId = getPublishedId(DocumentId(result._id)), hash = result.__projectionHash;
		ids.has(originalId) && (groupedResults[originalId] || (groupedResults[originalId] = {}), groupedResults[originalId][hash] || (groupedResults[originalId][hash] = void 0), groupedResults[originalId][hash] = result);
	}
	let finalValues = {};
	for (let originalId of ids) {
		finalValues[originalId] = {};
		let projectionsForDoc = groupedResults[originalId];
		if (projectionsForDoc) for (let hash in projectionsForDoc) {
			let projectionResultData = projectionsForDoc[hash]?.result;
			if (!projectionResultData) {
				finalValues[originalId][hash] = {
					data: null,
					isPending: !1
				};
				continue;
			}
			let statusFromStore = documentStatuses?.[originalId];
			finalValues[originalId][hash] = {
				data: {
					...projectionResultData,
					_status: statusFromStore
				},
				isPending: !1
			};
		}
	}
	return finalValues;
}
/**
* Builds an array of document IDs to query for status information using the "raw" perspective.
* Includes draft, published, and version IDs as needed.
*/
function buildStatusQueryIds(documentIds, perspective) {
	let ids = [], releaseName = isReleasePerspective(perspective) ? perspective.releaseName : null;
	for (let id of documentIds) {
		let publishedId = getPublishedId(DocumentId(id)), draftId = getDraftId(publishedId);
		ids.push(draftId, publishedId), releaseName && ids.push(getVersionId(publishedId, releaseName));
	}
	return ids;
}
/**
* Processes status query results into documentStatuses (same shape as _status returned to users).
*/
function processStatusQueryResults(results) {
	let documentStatuses = {};
	for (let result of results) {
		let id = DocumentId(result._id), updatedAt = result._updatedAt, publishedId = getPublishedId(id), statusData = documentStatuses[publishedId] ?? {};
		isDraftId(id) ? statusData.lastEditedDraftAt = updatedAt : isVersionId(id) ? statusData.lastEditedVersionAt = updatedAt : isPublishedId(id) && (statusData.lastEditedPublishedAt = updatedAt), documentStatuses[publishedId] = statusData;
	}
	return documentStatuses;
}
var isSetEqual = (a, b) => a.size === b.size && Array.from(a).every((i) => b.has(i));
var subscribeToStateAndFetchBatches = ({ state, instance, key: { resource, perspective } }) => {
	let documentProjections$ = state.observable.pipe((0, import_cjs.map)((s) => s.documentProjections), (0, import_cjs.distinctUntilChanged)(isDeepEqual)), activeDocumentIds$ = state.observable.pipe((0, import_cjs.map)(({ subscriptions }) => new Set(Object.keys(subscriptions).map((id) => DocumentId(id)))), (0, import_cjs.distinctUntilChanged)(isSetEqual)), pendingUpdateSubscription = activeDocumentIds$.pipe((0, import_cjs.debounceTime)(50), (0, import_cjs.startWith)(/* @__PURE__ */ new Set()), (0, import_cjs.pairwise)(), (0, import_cjs.tap)(([prevIds, currIds]) => {
		let newIds = [...currIds].filter((id) => !prevIds.has(id));
		newIds.length !== 0 && state.set("updatingPending", (prev) => {
			let nextValues = { ...prev.values };
			for (let id of newIds) {
				let projectionsForDoc = prev.documentProjections[id];
				if (!projectionsForDoc) continue;
				let updatedValuesForDoc = { ...prev.values[id] ?? {} };
				for (let hash in projectionsForDoc) updatedValuesForDoc[hash] = {
					data: updatedValuesForDoc[hash]?.data ?? null,
					isPending: !0
				};
				nextValues[id] = updatedValuesForDoc;
			}
			return { values: nextValues };
		});
	})).subscribe(), queryExecutionSubscription = (0, import_cjs.combineLatest)([activeDocumentIds$, documentProjections$]).pipe((0, import_cjs.debounceTime)(50), (0, import_cjs.distinctUntilChanged)(isDeepEqual)).pipe((0, import_cjs.switchMap)(([ids, documentProjections]) => {
		if (!ids.size) return import_cjs.EMPTY;
		let { query, params } = createProjectionQuery(ids, documentProjections), controller = new AbortController(), statusQueryIds = buildStatusQueryIds(ids, perspective), statusQuery = "*[_id in $statusIds]{_id, _updatedAt}", statusParams = { statusIds: statusQueryIds }, projectionQuery$ = new import_cjs.Observable((observer) => {
			let { getCurrent, observable } = getQueryState(instance, {
				query,
				params,
				tag: PROJECTION_TAG,
				perspective,
				resource
			}), subscription = (0, import_cjs.defer)(() => getCurrent() === void 0 ? (0, import_cjs.from)(resolveQuery(instance, {
				query,
				params,
				tag: PROJECTION_TAG,
				signal: controller.signal,
				perspective,
				resource
			})).pipe((0, import_cjs.switchMap)(() => observable)) : observable).pipe((0, import_cjs.filter)((result) => result !== void 0)).subscribe(observer);
			return () => {
				controller.signal.aborted || controller.abort(), subscription.unsubscribe();
			};
		}), statusQuery$ = new import_cjs.Observable((observer) => {
			let { getCurrent, observable } = getQueryState(instance, {
				query: statusQuery,
				params: statusParams,
				tag: PROJECTION_TAG,
				perspective: "raw",
				resource
			}), subscription = (0, import_cjs.defer)(() => getCurrent() === void 0 ? (0, import_cjs.from)(resolveQuery(instance, {
				query: statusQuery,
				params: statusParams,
				tag: PROJECTION_TAG,
				signal: controller.signal,
				perspective: "raw",
				resource
			})).pipe((0, import_cjs.switchMap)(() => observable)) : observable).pipe((0, import_cjs.filter)((result) => result !== void 0)).subscribe(observer);
			return () => {
				subscription.unsubscribe();
			};
		});
		return (0, import_cjs.combineLatest)([projectionQuery$, statusQuery$]).pipe((0, import_cjs.filter)((pair) => pair[0] !== void 0 && pair[1] !== void 0), (0, import_cjs.map)(([projection, status]) => ({
			data: projection,
			ids,
			statusResults: status
		})));
	}), (0, import_cjs.map)(({ ids, data, statusResults }) => {
		let documentStatuses = processStatusQueryResults(statusResults);
		return state.set("updateStatuses", (prev) => ({ documentStatuses: {
			...prev.documentStatuses,
			...documentStatuses
		} })), processProjectionQuery({
			ids,
			results: data,
			documentStatuses: state.get().documentStatuses,
			perspective
		});
	})).subscribe({
		next: (processedValues) => {
			state.set("updateResult", (prev) => {
				let nextValues = { ...prev.values };
				for (let docId in processedValues) processedValues[docId] && (nextValues[docId] = {
					...prev.values[docId] ?? {},
					...processedValues[docId]
				});
				return { values: nextValues };
			});
		},
		error: (err) => {
			console.error("Error fetching projection batches:", err);
		}
	});
	return new import_cjs.Subscription(() => {
		pendingUpdateSubscription.unsubscribe(), queryExecutionSubscription.unsubscribe();
	});
};
var projectionStore = defineStore({
	name: "Projection",
	getInitialState() {
		return {
			values: {},
			documentProjections: {},
			subscriptions: {},
			documentStatuses: {}
		};
	},
	initialize(context) {
		let batchSubscription = subscribeToStateAndFetchBatches(context);
		return () => batchSubscription.unsubscribe();
	}
});
/**
* @beta
*/
function getProjectionState(...args) {
	return _getProjectionState(...args);
}
/**
* @beta
*/
var _getProjectionState = bindActionByResourceAndPerspective(projectionStore, createStateSourceAction({
	selector: ({ state }, options) => {
		let documentId = getPublishedId(DocumentId(options.documentId)), projectionHash = hashString(options.projection);
		return state.values[documentId]?.[projectionHash] ?? STABLE_EMPTY_PROJECTION;
	},
	onSubscribe: ({ state }, options) => {
		let { projection, ...docHandle } = options, subscriptionId = randomId(16), documentId = getPublishedId(DocumentId(docHandle.documentId)), validProjection = validateProjection(projection), projectionHash = hashString(validProjection);
		return state.set("addSubscription", (prev) => ({
			documentProjections: {
				...prev.documentProjections,
				[documentId]: {
					...prev.documentProjections[documentId],
					[projectionHash]: validProjection
				}
			},
			subscriptions: {
				...prev.subscriptions,
				[documentId]: {
					...prev.subscriptions[documentId],
					[projectionHash]: {
						...prev.subscriptions[documentId]?.[projectionHash],
						[subscriptionId]: !0
					}
				}
			}
		})), () => {
			setCleanupTimeout(() => {
				state.set("removeSubscription", (prev) => {
					let documentSubscriptionsForHash = omitProperty(prev.subscriptions[documentId]?.[projectionHash], subscriptionId), hasSubscribersForProjection = !!Object.keys(documentSubscriptionsForHash).length, nextSubscriptions = { ...prev.subscriptions }, nextDocumentProjections = { ...prev.documentProjections }, nextValues = { ...prev.values };
					if (hasSubscribersForProjection) nextSubscriptions[documentId] && (nextSubscriptions[documentId][projectionHash] = documentSubscriptionsForHash);
					else {
						delete nextSubscriptions[documentId][projectionHash], delete nextDocumentProjections[documentId][projectionHash];
						let currentProjectionValue = prev.values[documentId]?.[projectionHash];
						currentProjectionValue && nextValues[documentId] && (nextValues[documentId][projectionHash] = {
							data: currentProjectionValue.data,
							isPending: !1
						});
					}
					return Object.values(nextSubscriptions[documentId] ?? {}).some((subs) => Object.keys(subs).length > 0) || (delete nextSubscriptions[documentId], delete nextDocumentProjections[documentId]), {
						subscriptions: nextSubscriptions,
						documentProjections: nextDocumentProjections,
						values: nextValues
					};
				});
			}, 1e3);
		};
	}
}));
bindActionByResourceAndPerspective(projectionStore, ({ instance }, options) => (0, import_cjs.firstValueFrom)(getProjectionState(instance, options).observable.pipe((0, import_cjs.filter)((state) => !!state?.data))));
//#endregion
//#region node_modules/@sanity/telemetry/node_modules/typeid-js/dist/chunk-4WQUCFGE.mjs
var alphabet = "0123456789abcdefghjkmnpqrstvwxyz";
var dec = new Uint8Array([
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	10,
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	255,
	18,
	19,
	255,
	20,
	21,
	255,
	22,
	23,
	24,
	25,
	26,
	255,
	27,
	28,
	29,
	30,
	31,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255,
	255
]);
function encode(src) {
	const dst = new Array(26).fill("");
	if (src.length !== 16) throw new Error("Invalid length");
	dst[0] = alphabet[(src[0] & 224) >> 5];
	dst[1] = alphabet[src[0] & 31];
	dst[2] = alphabet[(src[1] & 248) >> 3];
	dst[3] = alphabet[(src[1] & 7) << 2 | (src[2] & 192) >> 6];
	dst[4] = alphabet[(src[2] & 62) >> 1];
	dst[5] = alphabet[(src[2] & 1) << 4 | (src[3] & 240) >> 4];
	dst[6] = alphabet[(src[3] & 15) << 1 | (src[4] & 128) >> 7];
	dst[7] = alphabet[(src[4] & 124) >> 2];
	dst[8] = alphabet[(src[4] & 3) << 3 | (src[5] & 224) >> 5];
	dst[9] = alphabet[src[5] & 31];
	dst[10] = alphabet[(src[6] & 248) >> 3];
	dst[11] = alphabet[(src[6] & 7) << 2 | (src[7] & 192) >> 6];
	dst[12] = alphabet[(src[7] & 62) >> 1];
	dst[13] = alphabet[(src[7] & 1) << 4 | (src[8] & 240) >> 4];
	dst[14] = alphabet[(src[8] & 15) << 1 | (src[9] & 128) >> 7];
	dst[15] = alphabet[(src[9] & 124) >> 2];
	dst[16] = alphabet[(src[9] & 3) << 3 | (src[10] & 224) >> 5];
	dst[17] = alphabet[src[10] & 31];
	dst[18] = alphabet[(src[11] & 248) >> 3];
	dst[19] = alphabet[(src[11] & 7) << 2 | (src[12] & 192) >> 6];
	dst[20] = alphabet[(src[12] & 62) >> 1];
	dst[21] = alphabet[(src[12] & 1) << 4 | (src[13] & 240) >> 4];
	dst[22] = alphabet[(src[13] & 15) << 1 | (src[14] & 128) >> 7];
	dst[23] = alphabet[(src[14] & 124) >> 2];
	dst[24] = alphabet[(src[14] & 3) << 3 | (src[15] & 224) >> 5];
	dst[25] = alphabet[src[15] & 31];
	return dst.join("");
}
function decode(s) {
	if (s.length !== 26) throw new Error("Invalid length");
	const v = new TextEncoder().encode(s);
	if (dec[v[0]] === 255 || dec[v[1]] === 255 || dec[v[2]] === 255 || dec[v[3]] === 255 || dec[v[4]] === 255 || dec[v[5]] === 255 || dec[v[6]] === 255 || dec[v[7]] === 255 || dec[v[8]] === 255 || dec[v[9]] === 255 || dec[v[10]] === 255 || dec[v[11]] === 255 || dec[v[12]] === 255 || dec[v[13]] === 255 || dec[v[14]] === 255 || dec[v[15]] === 255 || dec[v[16]] === 255 || dec[v[17]] === 255 || dec[v[18]] === 255 || dec[v[19]] === 255 || dec[v[20]] === 255 || dec[v[21]] === 255 || dec[v[22]] === 255 || dec[v[23]] === 255 || dec[v[24]] === 255 || dec[v[25]] === 255) throw new Error("Invalid base32 character");
	const id = /* @__PURE__ */ new Uint8Array(16);
	id[0] = dec[v[0]] << 5 | dec[v[1]];
	id[1] = dec[v[2]] << 3 | dec[v[3]] >> 2;
	id[2] = (dec[v[3]] & 3) << 6 | dec[v[4]] << 1 | dec[v[5]] >> 4;
	id[3] = (dec[v[5]] & 15) << 4 | dec[v[6]] >> 1;
	id[4] = (dec[v[6]] & 1) << 7 | dec[v[7]] << 2 | dec[v[8]] >> 3;
	id[5] = (dec[v[8]] & 7) << 5 | dec[v[9]];
	id[6] = dec[v[10]] << 3 | dec[v[11]] >> 2;
	id[7] = (dec[v[11]] & 3) << 6 | dec[v[12]] << 1 | dec[v[13]] >> 4;
	id[8] = (dec[v[13]] & 15) << 4 | dec[v[14]] >> 1;
	id[9] = (dec[v[14]] & 1) << 7 | dec[v[15]] << 2 | dec[v[16]] >> 3;
	id[10] = (dec[v[16]] & 7) << 5 | dec[v[17]];
	id[11] = dec[v[18]] << 3 | dec[v[19]] >> 2;
	id[12] = (dec[v[19]] & 3) << 6 | dec[v[20]] << 1 | dec[v[21]] >> 4;
	id[13] = (dec[v[21]] & 15) << 4 | dec[v[22]] >> 1;
	id[14] = (dec[v[22]] & 1) << 7 | dec[v[23]] << 2 | dec[v[24]] >> 3;
	id[15] = (dec[v[24]] & 7) << 5 | dec[v[25]];
	return id;
}
//#endregion
//#region node_modules/@sanity/telemetry/node_modules/typeid-js/dist/chunk-5QL2QZCM.mjs
function parseUUID(uuid) {
	let v;
	const arr = /* @__PURE__ */ new Uint8Array(16);
	arr[0] = (v = parseInt(uuid.slice(0, 8), 16)) >>> 24;
	arr[1] = v >>> 16 & 255;
	arr[2] = v >>> 8 & 255;
	arr[3] = v & 255;
	arr[4] = (v = parseInt(uuid.slice(9, 13), 16)) >>> 8;
	arr[5] = v & 255;
	arr[6] = (v = parseInt(uuid.slice(14, 18), 16)) >>> 8;
	arr[7] = v & 255;
	arr[8] = (v = parseInt(uuid.slice(19, 23), 16)) >>> 8;
	arr[9] = v & 255;
	arr[10] = (v = parseInt(uuid.slice(24, 36), 16)) / 1099511627776 & 255;
	arr[11] = v / 4294967296 & 255;
	arr[12] = v >>> 24 & 255;
	arr[13] = v >>> 16 & 255;
	arr[14] = v >>> 8 & 255;
	arr[15] = v & 255;
	return arr;
}
//#endregion
//#region node_modules/@sanity/telemetry/node_modules/typeid-js/dist/chunk-R5Q6Z3GN.mjs
var __pow = Math.pow;
//#endregion
//#region node_modules/@sanity/telemetry/node_modules/typeid-js/dist/chunk-FOHWUNKU.mjs
var DIGITS = "0123456789abcdef";
var UUID = class {
	/** @param bytes - The 16-byte byte array representation. */
	constructor(bytes) {
		this.bytes = bytes;
		if (bytes.length !== 16) throw new TypeError("not 128-bit length");
	}
	/**
	* Builds a byte array from UUIDv7 field values.
	*
	* @param unixTsMs - A 48-bit `unix_ts_ms` field value.
	* @param randA - A 12-bit `rand_a` field value.
	* @param randBHi - The higher 30 bits of 62-bit `rand_b` field value.
	* @param randBLo - The lower 32 bits of 62-bit `rand_b` field value.
	*/
	static fromFieldsV7(unixTsMs, randA, randBHi, randBLo) {
		if (!Number.isInteger(unixTsMs) || !Number.isInteger(randA) || !Number.isInteger(randBHi) || !Number.isInteger(randBLo) || unixTsMs < 0 || randA < 0 || randBHi < 0 || randBLo < 0 || unixTsMs > 0xffffffffffff || randA > 4095 || randBHi > 1073741823 || randBLo > 4294967295) throw new RangeError("invalid field value");
		const bytes = /* @__PURE__ */ new Uint8Array(16);
		bytes[0] = unixTsMs / __pow(2, 40);
		bytes[1] = unixTsMs / __pow(2, 32);
		bytes[2] = unixTsMs / __pow(2, 24);
		bytes[3] = unixTsMs / __pow(2, 16);
		bytes[4] = unixTsMs / __pow(2, 8);
		bytes[5] = unixTsMs;
		bytes[6] = 112 | randA >>> 8;
		bytes[7] = randA;
		bytes[8] = 128 | randBHi >>> 24;
		bytes[9] = randBHi >>> 16;
		bytes[10] = randBHi >>> 8;
		bytes[11] = randBHi;
		bytes[12] = randBLo >>> 24;
		bytes[13] = randBLo >>> 16;
		bytes[14] = randBLo >>> 8;
		bytes[15] = randBLo;
		return new UUID(bytes);
	}
	/** @returns The 8-4-4-4-12 canonical hexadecimal string representation. */
	toString() {
		let text = "";
		for (let i = 0; i < this.bytes.length; i++) {
			text += DIGITS.charAt(this.bytes[i] >>> 4);
			text += DIGITS.charAt(this.bytes[i] & 15);
			if (i === 3 || i === 5 || i === 7 || i === 9) text += "-";
		}
		return text;
	}
	/** Creates an object from `this`. */
	clone() {
		return new UUID(this.bytes.slice(0));
	}
	/** Returns true if `this` is equivalent to `other`. */
	equals(other) {
		return this.compareTo(other) === 0;
	}
	/**
	* Returns a negative integer, zero, or positive integer if `this` is less
	* than, equal to, or greater than `other`, respectively.
	*/
	compareTo(other) {
		for (let i = 0; i < 16; i++) {
			const diff = this.bytes[i] - other.bytes[i];
			if (diff !== 0) return Math.sign(diff);
		}
		return 0;
	}
};
var V7Generator = class {
	constructor() {
		this.timestamp = 0;
		this.counter = 0;
		this.random = new DefaultRandom();
	}
	/**
	* Generates a new UUIDv7 object from the current timestamp, or resets the
	* generator upon significant timestamp rollback.
	*
	* This method returns monotonically increasing UUIDs unless the up-to-date
	* timestamp is significantly (by ten seconds or more) smaller than the one
	* embedded in the immediately preceding UUID. If such a significant clock
	* rollback is detected, this method resets the generator and returns a new
	* UUID based on the current timestamp.
	*/
	generate() {
		const value = this.generateOrAbort();
		if (value !== void 0) return value;
		else {
			this.timestamp = 0;
			return this.generateOrAbort();
		}
	}
	/**
	* Generates a new UUIDv7 object from the current timestamp, or returns
	* `undefined` upon significant timestamp rollback.
	*
	* This method returns monotonically increasing UUIDs unless the up-to-date
	* timestamp is significantly (by ten seconds or more) smaller than the one
	* embedded in the immediately preceding UUID. If such a significant clock
	* rollback is detected, this method aborts and returns `undefined`.
	*/
	generateOrAbort() {
		const MAX_COUNTER = 4398046511103;
		const ROLLBACK_ALLOWANCE = 1e4;
		const ts = Date.now();
		if (ts > this.timestamp) {
			this.timestamp = ts;
			this.resetCounter();
		} else if (ts + ROLLBACK_ALLOWANCE > this.timestamp) {
			this.counter++;
			if (this.counter > MAX_COUNTER) {
				this.timestamp++;
				this.resetCounter();
			}
		} else return;
		return UUID.fromFieldsV7(this.timestamp, Math.trunc(this.counter / __pow(2, 30)), this.counter & __pow(2, 30) - 1, this.random.nextUint32());
	}
	/** Initializes the counter at a 42-bit random integer. */
	resetCounter() {
		this.counter = this.random.nextUint32() * 1024 + (this.random.nextUint32() & 1023);
	}
};
var getRandomValues = (buffer) => {
	if (typeof UUIDV7_DENY_WEAK_RNG !== "undefined" && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
	for (let i = 0; i < buffer.length; i++) buffer[i] = Math.trunc(Math.random() * 65536) * 65536 + Math.trunc(Math.random() * 65536);
	return buffer;
};
if (typeof crypto !== "undefined" && crypto.getRandomValues) getRandomValues = (buffer) => crypto.getRandomValues(buffer);
var DefaultRandom = class {
	constructor() {
		this.buffer = /* @__PURE__ */ new Uint32Array(8);
		this.cursor = 99;
	}
	nextUint32() {
		if (this.cursor >= this.buffer.length) {
			getRandomValues(this.buffer);
			this.cursor = 0;
		}
		return this.buffer[this.cursor++];
	}
};
var defaultGenerator;
var uuidv7obj = () => (defaultGenerator || (defaultGenerator = new V7Generator())).generate();
function isValidPrefix(str) {
	if (str.length > 63) return false;
	let code;
	let i;
	let len;
	for (i = 0, len = str.length; i < len; i += 1) {
		code = str.charCodeAt(i);
		if (!(code > 96 && code < 123)) return false;
	}
	return true;
}
var TypeID = class {
	constructor(prefix, suffix = "") {
		this.prefix = prefix;
		this.suffix = suffix;
		if (!isValidPrefix(prefix)) throw new Error("Invalid prefix. Must be at most 63 ascii letters [a-z]");
		this.prefix = prefix;
		if (suffix) this.suffix = suffix;
		else {
			const uuid = uuidv7obj();
			this.suffix = encode(uuid.bytes);
		}
		if (this.suffix.length !== 26) throw new Error(`Invalid length. Suffix should have 26 characters, got ${suffix.length}`);
		if (this.suffix[0] > "7") throw new Error("Invalid suffix. First character must be in the range [0-7]");
		decode(this.suffix);
	}
	getType() {
		return this.prefix;
	}
	getSuffix() {
		return this.suffix;
	}
	asType(prefix) {
		const self = this;
		if (self.prefix !== prefix) throw new Error(`Cannot convert TypeID of type ${self.prefix} to type ${prefix}`);
		return self;
	}
	toUUIDBytes() {
		return decode(this.suffix);
	}
	toUUID() {
		return new UUID(this.toUUIDBytes()).toString();
	}
	toString() {
		if (this.prefix === "") return this.suffix;
		return `${this.prefix}_${this.suffix}`;
	}
	static fromString(str) {
		const parts = str.split("_");
		if (parts.length === 1) return new TypeID("", parts[0]);
		if (parts.length === 2) {
			if (parts[0] === "") throw new Error(`Invalid TypeID. Prefix cannot be empty when there's a separator: ${str}`);
			return new TypeID(parts[0], parts[1]);
		}
		throw new Error(`Invalid TypeID string: ${str}`);
	}
	static fromUUIDBytes(prefix, bytes) {
		return new TypeID(prefix, encode(bytes));
	}
	static fromUUID(prefix, uuid) {
		return new TypeID(prefix, encode(parseUUID(uuid)));
	}
};
function typeid(prefix = "", suffix = "") {
	return new TypeID(prefix, suffix);
}
/*! Bundled license information:

uuidv7/dist/index.js:
(**
* uuidv7: An experimental implementation of the proposed UUID Version 7
*
* @license Apache-2.0
* @copyright 2021-2023 LiosK
* @packageDocumentation
*)
*/
//#endregion
//#region node_modules/@sanity/telemetry/dist/_chunks/createDeferredStore-5760b8dc.js
var capture = { capture: true };
function listen(target, type, cb) {
	target.addEventListener(type, cb, capture);
	return () => target.removeEventListener(type, cb, capture);
}
function onPageHide(listener) {
	if ("onpagehide" in window) return listen(window, "pagehide", listener);
	const cleanupUnload = listen(window, "unload", listener);
	const cleanupBeforeUnload = listen(window, "unload", listener);
	return () => {
		cleanupUnload();
		cleanupBeforeUnload();
	};
}
function onVisibilityHidden(cb) {
	return listen(document, "visibilitychange", () => {
		if (document.visibilityState === "hidden") cb();
	});
}
function createNoopLogger() {
	const logger = {
		updateUserProperties() {},
		trace,
		resume,
		log
	};
	function trace(telemetryTrace) {
		return {
			start() {},
			log(data) {},
			complete() {},
			newContext(name) {
				return logger;
			},
			error(error) {},
			await: (promise) => promise
		};
	}
	function log(event, data) {}
	function resume(events) {}
	return logger;
}
var noopLogger = createNoopLogger();
function createDeferredStore() {
	let buffer = [];
	const logger = {
		log(event, data) {
			buffer.push({
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				event,
				data
			});
		},
		trace(event) {
			return {
				start() {},
				log() {},
				complete() {},
				error() {},
				newContext() {
					return logger;
				},
				await: (promise) => promise
			};
		},
		updateUserProperties() {},
		resume(events) {
			buffer.push(...events);
		}
	};
	function consumeEvents() {
		const events = buffer;
		buffer = [];
		return events;
	}
	return {
		logger,
		consumeEvents
	};
}
//#endregion
//#region node_modules/@sanity/telemetry/dist/index.js
function createSessionId() {
	return typeid("session").toString();
}
function createTraceId() {
	return typeid("trace").toString();
}
function splitAt(str, index) {
	return index < 1 ? [str, ""] : [str.substring(0, index), str.substring(index)];
}
var MAX_LENGTH = 1024;
function trimErrorMessage(errorMessage) {
	const newLineIndex = errorMessage.indexOf("\n");
	const [first, rest] = splitAt(errorMessage, newLineIndex === -1 ? MAX_LENGTH : Math.min(newLineIndex, MAX_LENGTH));
	return first + (rest ? "… (+".concat(rest.length, ")") : "");
}
function createStore(sessionId) {
	const logEntries$ = new import_cjs.Subject();
	const eventSampleTimes = /* @__PURE__ */ new WeakMap();
	function pushTraceError(traceId, telemetryTrace, error, context) {
		logEntries$.next({
			sessionId,
			type: "trace.error",
			traceId,
			name: telemetryTrace.name,
			version: telemetryTrace.version,
			data: { message: trimErrorMessage(error.message) },
			context,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	function pushTraceEntry(type, traceId, telemetryTrace, data, context) {
		logEntries$.next({
			sessionId,
			type,
			traceId,
			name: telemetryTrace.name,
			version: telemetryTrace.version,
			data,
			context,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	function pushLogEntry(type, event, data) {
		logEntries$.next({
			sessionId,
			type,
			version: event.version,
			name: event.name,
			data,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	function resumeEvents(events) {
		events.forEach((event) => {
			logEntries$.next({
				sessionId,
				type: event.event.type,
				version: event.event.version,
				name: event.event.name,
				data: event.data,
				createdAt: event.createdAt
			});
		});
	}
	function pushUserPropertiesEntry(properties) {
		logEntries$.next({
			sessionId,
			type: "userProperties",
			properties,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	function createTrace(traceId, traceDef, context) {
		return {
			start() {
				pushTraceEntry("trace.start", traceId, traceDef, void 0, context);
			},
			newContext(name) {
				return {
					trace(innerTraceDef) {
						return createTrace("".concat(traceId, ".").concat(name), innerTraceDef, context);
					},
					resume: resumeEvents,
					updateUserProperties() {},
					log
				};
			},
			log(data) {
				pushTraceEntry("trace.log", traceId, traceDef, data, context);
			},
			complete() {
				pushTraceEntry("trace.complete", traceId, traceDef, void 0, context);
			},
			error(error) {
				pushTraceError(traceId, traceDef, error, context);
			},
			await(promise, data) {
				this.start();
				promise.then((result) => {
					this.log(data ? data : result);
					this.complete();
					return result;
				}, (error) => {
					this.error(error);
					throw error;
				});
				return promise;
			}
		};
	}
	function log(event, data) {
		if (typeof event.maxSampleRate === "number" && event.maxSampleRate > 0) {
			const lastSampledAt = eventSampleTimes.get(event);
			const now = /* @__PURE__ */ new Date();
			if (!lastSampledAt || now.getTime() - lastSampledAt.getTime() > event.maxSampleRate) {
				eventSampleTimes.set(event, now);
				pushLogEntry("log", event, data);
			}
		} else pushLogEntry("log", event, data);
	}
	return {
		events$: logEntries$.asObservable(),
		logger: {
			updateUserProperties(properties) {
				pushUserPropertiesEntry(properties);
			},
			resume: resumeEvents,
			trace: (traceDef, context) => {
				return createTrace(createTraceId(), traceDef, context);
			},
			log
		}
	};
}
var unrefTimer = (ms) => new import_cjs.Observable((subscriber) => {
	const timeout = setTimeout(() => {
		subscriber.next(void 0);
		subscriber.complete();
	}, ms);
	if (typeof timeout.unref === "function") timeout.unref();
	return () => clearTimeout(timeout);
});
function createBatchedStore(sessionId, options) {
	var _a;
	const store = createStore(sessionId);
	function resolveConsent() {
		return options.resolveConsent().catch((err) => ({ status: "undetermined" }));
	}
	const _buffer = [];
	function consume() {
		const buf = _buffer.slice();
		_buffer.length = 0;
		return buf;
	}
	function submit() {
		const pending = consume();
		if (pending.length === 0) return import_cjs.EMPTY;
		return (0, import_cjs.combineLatest)([(0, import_cjs.of)(pending), resolveConsent()]).pipe((0, import_cjs.mergeMap)((_ref) => {
			let [events, consent] = _ref;
			if (events.length === 0 || consent.status !== "granted") return import_cjs.EMPTY;
			return (0, import_cjs.from)(options.sendEvents(events)).pipe((0, import_cjs.catchError)((err) => {
				_buffer.unshift(...events);
				return import_cjs.EMPTY;
			}));
		}));
	}
	const flushInterval = (_a = options.flushInterval) != null ? _a : 3e4;
	const flush$ = store.events$.pipe((0, import_cjs.tap)((ev) => _buffer.push(ev)), (0, import_cjs.map)(() => {}), (0, import_cjs.throttle)(() => unrefTimer(flushInterval), {
		leading: false,
		trailing: true
	}), (0, import_cjs.concatMap)(() => submit()));
	function flush() {
		return (0, import_cjs.lastValueFrom)(submit(), { defaultValue: void 0 }).then(() => {});
	}
	const subscription = flush$.subscribe();
	function endWithBeacon() {
		if (!options.sendBeacon) {
			end();
			return true;
		}
		const events = consume();
		subscription.unsubscribe();
		return events.length > 0 ? options.sendBeacon(events) : true;
	}
	function end() {
		return flush().then(() => {}, () => {}).finally(() => {
			subscription.unsubscribe();
		});
	}
	return {
		end,
		endWithBeacon,
		flush,
		logger: store.logger
	};
}
function defineEvent(options) {
	return {
		type: "log",
		name: options.name,
		version: options.version,
		description: options.description,
		maxSampleRate: options.maxSampleRate,
		schema: void 0
	};
}
//#endregion
//#region node_modules/@sanity/sdk/dist/_exports/_internal.js
/**
* The origin an application is served from, or `null` when it has neither an external URL nor
* a slug to derive one from. Callers treat `null` as "nothing to load" rather than failing the
* whole list on one bad record.
*
* @internal
*/
function getApplicationOrigin(application) {
	if (application.externalUrl !== null) return new URL(application.externalUrl).origin;
	if (application.slug === null) return null;
	let staging = globalThis.__SANITY_STAGING__ === !0;
	if (application.isSingleton) {
		let domain = staging ? "run.sanity.work" : "sanity.run";
		return `https://${application.slug}-apps-${application.organizationId}.${domain}`;
	}
	let domain = staging ? "studio.sanity.work" : "sanity.studio";
	return `https://${application.slug}.${domain}`;
}
function toBusFavoriteDocument(context) {
	let document = toFavoriteDocument(context), type = context.resourceType === "studio" ? "dataset" : context.resourceType;
	return {
		...document,
		resource: {
			...document.resource,
			type
		}
	};
}
var isSameFavorite = (a, b) => a.type === b.type && a.resource.id === b.resource.id && a.resource.type === b.resource.type && a.resource.schemaName === b.resource.schemaName && isPublishedIdEqual(DocumentId(a.id), DocumentId(b.id));
/**
* A state source for whether a document is favorited, matched against the `favorites.documents`
* the dashboard message bus host publishes. The message bus counterpart to the Comlink
* {@link favorites} fetcher.
*
* @remarks
* Returns `undefined` until the host publishes `applications.capabilities` and, while it provides
* `favorites`, `favorites.documents`; use {@link resolveBusFavorite} to wait for them. Returns
* `false` when the host does not provide `favorites` or the `favorites.documents` read fails.
* A favorite is identified by its published document ID, type, resource and `schemaName`
* (workspace), like in Dashboard.
* @internal
*/
function getBusFavoriteState(instance, context) {
	let capabilities = getTopicState(instance, "applications.capabilities"), documents = getTopicState(instance, "favorites.documents"), target = toBusFavoriteDocument(context), getCurrent = () => {
		let provided = capabilities.getCurrent();
		if (provided !== void 0) {
			if (provided.favorites !== !0) return !1;
			try {
				return documents.getCurrent()?.some((favorite) => isSameFavorite(favorite, target));
			} catch {
				return !1;
			}
		}
	}, subscribe = (onStoreChanged) => {
		let unsubscribes = [capabilities.subscribe(onStoreChanged), documents.subscribe(onStoreChanged)];
		return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
	};
	return {
		getCurrent,
		subscribe,
		observable: (0, import_cjs.merge)(capabilities.observable, documents.observable.pipe((0, import_cjs.catchError)(() => import_cjs.EMPTY))).pipe((0, import_cjs.map)(getCurrent), (0, import_cjs.distinctUntilChanged)())
	};
}
/**
* Resolves once {@link getBusFavoriteState} has the next value it waits for: the host's
* capabilities first, then its `favorites.documents`.
*
* @internal
*/
function resolveBusFavorite(instance) {
	return resolveTopic(instance, getTopicState(instance, "applications.capabilities").getCurrent() === void 0 ? "applications.capabilities" : "favorites.documents");
}
/**
* Sets a document's favorite state over the dashboard message bus. The message bus counterpart
* to `setFavorite`; the host keeps `favorites.documents` current, so there is no cache to
* invalidate.
*
* @internal
*/
var setBusFavorite = defineMutation({
	name: "setBusFavorite",
	mutationFn: (instance) => ({ isFavorited, ...context }) => (0, import_cjs.defer)(() => requireDashboardMessageBus(instance, "update a favorite").emit("favorites.update", {
		document: toBusFavoriteDocument(context),
		favorited: isFavorited
	}, { timeout: FETCH_TIMEOUT_DEFAULT })).pipe((0, import_cjs.map)(() => ({ isFavorited })))
});
var TITLE_CANDIDATES = [
	"title",
	"name",
	"label",
	"heading",
	"header",
	"caption"
];
var SUBTITLE_CANDIDATES = [
	"description",
	"subtitle",
	...TITLE_CANDIDATES
];
`${TITLE_CANDIDATES.map((field) => `"${field}": ${field}`).join(",\n      ")}${SUBTITLE_CANDIDATES.map((field) => `"${field}": ${field}`).join(",\n      ")}`;
/**
* Hostname suffixes that count as Sanity-controlled for the purposes of
* production telemetry. A user reaching one of these hosts in the
* browser is authenticated against Sanity and has a Populus consent
* record, so we apply the same telemetry rules as the Studio's
* `telemetry-sink`.
*
* The leading `.` is required: it ensures suffix matches hit a real
* subdomain boundary, so apex matches (`sanity.io`, `sanity.studio`)
* and lookalikes (`evilsanity.studio`) are excluded. Only production
* hosts are listed; staging (`*.sanity.work`) and preview
* (`*.sanity.dev`) hosts are excluded by omission.
*
* @internal
*/
var SANITY_CONTROLLED_HOST_SUFFIXES = [".sanity.studio", ".sanity.io"];
function getBrowserHostname(win) {
	let hostname = win.location?.hostname;
	return typeof hostname == "string" && hostname.length > 0 ? hostname.toLowerCase() : null;
}
function isLocalHostname(hostname) {
	return hostname === "localhost" || hostname === "127.0.0.1";
}
function isSanityControlledHostname(hostname) {
	return SANITY_CONTROLLED_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix));
}
/**
* Returns the telemetry environment for the current runtime, or `null`
* when telemetry should not run at all.
*
* Browser:
* - `localhost` / `127.0.0.1` → `'development'`
* - host matches the Sanity-controlled allowlist → `'production'`
* - anything else (customer domains, unknown contexts) → `null`
*
* Node (scripts, SSR, tests):
* - `NODE_ENV=development` → `'development'`
* - otherwise → `null`. Production-side server runtimes don't carry the
*   browser-authenticated user/consent assumption, so we don't enable
*   them under the production gate.
*
* Bracket-notation `process.env['NODE_ENV']` is used to avoid bundler
* dead-code replacement.
*
* @internal
*/
function getTelemetryEnvironment() {
	if (typeof window < "u") {
		let hostname = getBrowserHostname(window);
		return hostname ? isLocalHostname(hostname) ? "development" : isSanityControlledHostname(hostname) ? "production" : null : null;
	}
	return null;
}
/** @internal */
var SDKSessionStarted = defineEvent({
	name: "SDK Session Started",
	version: 1,
	description: "SDK instance created (environment is recorded in the event context)"
});
var SDKHookMounted = defineEvent({
	name: "SDK Hook Mounted",
	version: 1,
	description: "An SDK hook was mounted for the first time in this session"
});
var SDKSessionEnded = defineEvent({
	name: "SDK Session Ended",
	version: 1,
	description: "SDK instance disposed (environment is recorded in the event context)"
});
var SDKError = defineEvent({
	name: "SDK Error",
	version: 1,
	description: "Runtime error caught in the SDK"
});
var telemetryManager_exports = /* @__PURE__ */ __exportAll({ createTelemetryManager: () => createTelemetryManager });
var log = createLogger("telemetry");
/**
* Creates a telemetry manager for a single SDK instance session.
*
* The manager initializes a `createBatchedStore` from `@sanity/telemetry`,
* caches the consent check for the lifetime of the session, and provides
* typed methods for each SDK telemetry event.
*
* @internal
*/
function createTelemetryManager(options) {
	let { sessionId, getClient, projectId, environment, authMethod, runtimeContext } = options, startedAt = Date.now(), emittedHooks = /* @__PURE__ */ new Set(), cachedConsent = null, resolveConsent = async () => {
		if (cachedConsent) return cachedConsent;
		try {
			cachedConsent = await getClient().request({
				url: "/intake/telemetry-status",
				tag: "telemetry-consent.sdk"
			});
		} catch {
			cachedConsent = { status: "undetermined" };
		}
		return cachedConsent;
	}, enrichBatch = (batch) => batch.map((event) => {
		let existing = "context" in event ? event.context : void 0;
		return {
			...event,
			context: {
				...existing,
				version: CORE_SDK_VERSION,
				environment,
				origin: typeof window < "u" ? window.location.origin : "node"
			}
		};
	}), sendEvents = async (batch) => {
		let client = getClient();
		return log.debug("sending event batch", {
			batchSize: batch.length,
			environment
		}), client.request({
			url: "/intake/batch",
			method: "POST",
			body: {
				projectId,
				batch: enrichBatch(batch)
			},
			tag: "telemetry.batch"
		});
	}, store = createBatchedStore(sessionId, {
		flushInterval: 3e4,
		resolveConsent,
		sendEvents
	}), logger = store.logger;
	return {
		async checkConsent() {
			let { status } = await resolveConsent();
			return status === "granted";
		},
		logSessionStarted(data) {
			log.debug("event: SDK Session Started", {
				projectId: data.projectId,
				perspective: data.perspective,
				authMethod,
				runtimeContext,
				version: CORE_SDK_VERSION,
				environment
			}), logger.log(SDKSessionStarted, {
				version: CORE_SDK_VERSION,
				...data,
				authMethod,
				runtimeContext
			});
		},
		logHookFirstUsed(hookName) {
			emittedHooks.has(hookName) || (emittedHooks.add(hookName), log.debug("event: SDK Hook Mounted", {
				hookName,
				authMethod,
				runtimeContext
			}), logger.log(SDKHookMounted, {
				hookName,
				authMethod,
				runtimeContext
			}));
		},
		logError(errorType, hookName) {
			log.debug("event: SDK Error", {
				errorType,
				hookName
			}), logger.log(SDKError, {
				errorType,
				hookName
			});
		},
		endSession() {
			let durationSeconds = Math.round((Date.now() - startedAt) / 1e3);
			log.debug("event: SDK Session Ended", {
				durationSeconds,
				hooksUsed: [...emittedHooks],
				authMethod,
				runtimeContext,
				environment
			}), logger.log(SDKSessionEnded, {
				durationSeconds,
				hooksUsed: [...emittedHooks],
				authMethod,
				runtimeContext
			}), store.flush().catch(() => {}), store.end();
		},
		dispose() {
			store.end();
		},
		get hooksUsed() {
			return emittedHooks;
		}
	};
}
var logger = createLogger("telemetry");
var telemetryManagers = /* @__PURE__ */ new WeakMap();
var pendingHooks = /* @__PURE__ */ new WeakMap();
var initInFlight = /* @__PURE__ */ new WeakSet();
/**
* Initializes telemetry for a SDK instance if the runtime environment
* qualifies. The environment is resolved by `getTelemetryEnvironment()`:
*
* - `'development'` — local dev servers (`localhost` / `127.0.0.1`, or
*   Node with `NODE_ENV=development`). This is the original opt-in
*   surface.
* - `'production'` — apps deployed to Sanity-controlled domains
*   (e.g. `*.sanity.studio`, the dashboard). End users are
*   authenticated Sanity users with Populus consent records, so we
*   apply the same consent gate as the Studio's `telemetry-sink`.
*
* Apps on customer-controlled domains return `null` and skip telemetry
* entirely.
*
* `telemetryManager` and `clientStore` are dynamically imported so the
* telemetry code path stays out of production bundles for apps that
* don't qualify. Only the lightweight environment check runs at boot.
*
* The `projectId` must be passed explicitly because the resource
* configuration is typically set by the React layer after the
* instance has already been created.
*
* @internal
*/
function initTelemetry(instance, projectId) {
	let environment = getTelemetryEnvironment();
	if (!environment) {
		logger.trace("initTelemetry skipped: environment not eligible", { internal: !0 });
		return;
	}
	if (!projectId) {
		logger.trace("initTelemetry skipped: no projectId", { internal: !0 });
		return;
	}
	telemetryManagers.has(instance) || initInFlight.has(instance) || (initInFlight.add(instance), logger.debug("initializing telemetry", {
		projectId,
		environment
	}), Promise.all([
		Promise.resolve().then(() => telemetryManager_exports),
		Promise.resolve().then(() => clientStore_mFP_nOqf_exports).then((n) => n.t),
		Promise.resolve().then(() => authStore_DRX3qU3e_exports).then((n) => n.n),
		Promise.resolve().then(() => authStore_DRX3qU3e_exports).then((n) => n.D)
	]).then(async ([{ createTelemetryManager }, { getClient }, { getTokenState }, { isStudioConfig }]) => {
		if (instance.isDisposed()) {
			initInFlight.delete(instance), logger.debug("telemetry skipped: instance disposed before imports resolved");
			return;
		}
		let token = getTokenState(instance).getCurrent();
		if (logger.trace("auth token check", {
			tokenPresent: !!token,
			internal: !0
		}), !token && (logger.debug("waiting for auth token"), !await new Promise((resolve) => {
			if (instance.isDisposed()) return resolve(!1);
			let cleanup = { unsubscribe: () => {} }, unsub = instance.onDispose(() => {
				cleanup.unsubscribe(), resolve(!1);
			}), received = !1, sub = getTokenState(instance).observable.subscribe((t) => {
				!received && t && (received = !0, logger.debug("auth token received"), unsub(), resolve(!0), cleanup.unsubscribe());
			});
			cleanup.unsubscribe = () => sub.unsubscribe(), received && cleanup.unsubscribe();
		}) || instance.isDisposed())) {
			initInFlight.delete(instance), logger.debug("telemetry skipped: no token resolved or instance disposed");
			return;
		}
		let config = instance.config, perspective = typeof config.perspective == "string" ? config.perspective : "published", runtimeContext = isStudioConfig(config) ? "studio" : "app", authMethod = config.auth?.token ? "token" : config.studio?.auth?.token ? "studio" : "default", manager = createTelemetryManager({
			sessionId: instance.instanceId,
			getClient: () => getClient(instance, { apiVersion: "2024-11-12" }),
			projectId,
			environment,
			authMethod,
			runtimeContext
		}), consented = await manager.checkConsent();
		if (logger.debug("consent check complete", { consented }), !consented || instance.isDisposed()) {
			initInFlight.delete(instance), manager.dispose();
			return;
		}
		initInFlight.delete(instance), telemetryManagers.set(instance, manager);
		let buffered = pendingHooks.get(instance);
		if (buffered) {
			logger.debug("flushing buffered hooks", { hooks: Array.from(buffered) });
			for (let hookName of buffered) manager.logHookFirstUsed(hookName);
			pendingHooks.delete(instance);
		}
		logger.info("telemetry session started", {
			projectId,
			perspective,
			authMethod,
			runtimeContext,
			environment
		}), manager.logSessionStarted({
			projectId,
			perspective
		}), instance.onDispose(() => {
			manager.endSession(), telemetryManagers.delete(instance), logger.debug("telemetry session ended");
		});
	}).catch((err) => {
		initInFlight.delete(instance), logger.warn("telemetry init failed", { error: err });
	}));
}
/**
* Record a hook name for an instance. If the telemetry manager is
* already initialized the event is logged immediately. Otherwise
* the name is buffered and flushed when init completes.
*
* @internal
*/
function trackHookMounted(instance, hookName) {
	if (!getTelemetryEnvironment()) return;
	let manager = findManager(instance);
	if (manager) {
		logger.trace("hook mounted (logged)", {
			hookName,
			internal: !0
		}), manager.logHookFirstUsed(hookName);
		return;
	}
	let root = getRootInstance(instance), hooks = pendingHooks.get(root);
	hooks || (hooks = /* @__PURE__ */ new Set(), pendingHooks.set(root, hooks)), hooks.has(hookName) || logger.trace("hook mounted (buffered)", {
		hookName,
		internal: !0
	}), hooks.add(hookName);
}
function findManager(instance) {
	return telemetryManagers.get(instance);
}
function getRootInstance(instance) {
	return instance;
}
//#endregion
export { createLogger as $, project as A, getTopicState as B, handleAuthCallback as C, logout as D, installations as E, startOAuthAuthorization as F, getAllReleasesState as G, resolveTopic as H, updateApplication as I, getNodeState as J, getPerspectiveState as K, parse as L, refreshOAuthTokens as M, resolveDocument as N, organization as O, revokeOAuthTokens as P, connectMessageBus as Q, evaluateQuery$1 as R, getOAuthTokensState as S, installation as T, favorites as U, requireDashboardMessageBus as V, getActiveReleasesState as W, getClientState as X, getOrCreateNode as Y, capabilities as Z, createSanityInstance as _, setBusFavorite as a, isDatasetResource as at, getDocumentState as b, createSessionId as c, noopLogger as d, getAuthState as et, onPageHide as f, checkPermissions as g, applications as h, resolveBusFavorite as i, isDeepEqual as it, projects as j, organizations as k, defineEvent as l, application as m, getBusFavoriteState as n, getTokenState as nt, trackHookMounted as o, onVisibilityHidden as p, setFavorite as q, initTelemetry as r, isMessageBusEnvironment as rt, createBatchedStore as s, getApplicationOrigin as t, getCurrentUserState as tt, createDeferredStore as u, datasets as v, handleOAuthCallback as w, getDocumentSyncStatus as x, deleteApplication as y, TopicError as z };
