import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "./dnd-kit__accessibility+react.mjs";
import { Qt as require_jsx_runtime } from "./@portabletext/editor+[...].mjs";
import { d as noopLogger, f as onPageHide, p as onVisibilityHidden, u as createDeferredStore } from "./@sanity/sdk+[...].mjs";
//#region node_modules/@sanity/telemetry/dist/react/index.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function useTelemetryStoreLifeCycleEvents(store) {
	(0, import_react.useEffect)(() => onVisibilityHidden(store.flush), [store.flush]);
	(0, import_react.useEffect)(() => onPageHide(store.endWithBeacon), [store.endWithBeacon]);
}
var DeferredEventsContext = (0, import_react.createContext)(null);
function useDeferredEvents() {
	return (0, import_react.useContext)(DeferredEventsContext);
}
function DeferredTelemetryProvider(_ref) {
	let { children } = _ref;
	const [deferredStore] = (0, import_react.useState)(() => createDeferredStore());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeferredEventsContext.Provider, {
		value: deferredStore.consumeEvents,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelemetryLoggerContext.Provider, {
			value: deferredStore.logger,
			children
		})
	});
}
var TelemetryLoggerContext = (0, import_react.createContext)(noopLogger);
function TelemetryProvider(_ref2) {
	let { children, store } = _ref2;
	const consumeDeferredEvents = useDeferredEvents();
	(0, import_react.useEffect)(() => {
		if (consumeDeferredEvents) store.logger.resume(consumeDeferredEvents());
	}, [store, consumeDeferredEvents]);
	useTelemetryStoreLifeCycleEvents(store);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelemetryLoggerContext.Provider, {
		value: store.logger,
		children
	});
}
function useTelemetry() {
	return (0, import_react.useContext)(TelemetryLoggerContext);
}
//#endregion
export { TelemetryProvider as n, useTelemetry as r, DeferredTelemetryProvider as t };
