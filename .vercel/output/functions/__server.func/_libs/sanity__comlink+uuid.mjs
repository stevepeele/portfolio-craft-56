import { Rt as import_xstate_cjs } from "./@portabletext/editor+[...].mjs";
import { o as require_cjs } from "./@sanity/bifur-client+[...].mjs";
//#region node_modules/uuid/dist-node/stringify.js
var byteToHex = [];
for (let i = 0; i < 256; ++i) byteToHex.push((i + 256).toString(16).slice(1));
function unsafeStringify(arr, offset = 0) {
	return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
}
//#endregion
//#region node_modules/uuid/dist-node/rng.js
var rnds8 = /* @__PURE__ */ new Uint8Array(16);
function rng() {
	return crypto.getRandomValues(rnds8);
}
//#endregion
//#region node_modules/uuid/dist-node/v4.js
function v4(options, buf, offset) {
	if (!buf && !options && crypto.randomUUID) return crypto.randomUUID();
	return _v4(options, buf, offset);
}
function _v4(options, buf, offset) {
	options = options || {};
	const rnds = options.random ?? options.rng?.() ?? rng();
	if (rnds.length < 16) throw new Error("Random bytes length must be >= 16");
	rnds[6] = rnds[6] & 15 | 64;
	rnds[8] = rnds[8] & 63 | 128;
	if (buf) {
		offset = offset || 0;
		if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		for (let i = 0; i < 16; ++i) buf[offset + i] = rnds[i];
		return buf;
	}
	return unsafeStringify(rnds);
}
//#endregion
//#region node_modules/@sanity/comlink/dist/index.js
var import_cjs = require_cjs();
var listenInputFromContext = (config) => ({ context }) => {
	let { count, include, exclude, responseType = "message.received" } = config;
	return {
		count,
		domain: context.domain,
		from: context.connectTo,
		include: include ? Array.isArray(include) ? include : [include] : [],
		exclude: exclude ? Array.isArray(exclude) ? exclude : [exclude] : [],
		responseType,
		target: context.target,
		to: context.name
	};
};
var listenFilter = (input) => (event) => {
	let { data } = event;
	return (!input.include.length || input.include.includes(data.type)) && (!input.exclude.length || !input.exclude.includes(data.type)) && data.domain === input.domain && data.from === input.from && data.to === input.to && (!input.target || event.source === input.target);
};
var eventToMessage = (type) => (event) => ({
	type,
	message: event
});
var messageEvents$ = (0, import_cjs.defer)(() => (0, import_cjs.fromEvent)(window, "message"));
var createListenLogic = (compatMap) => (0, import_xstate_cjs.fromEventObservable)(({ input }) => messageEvents$.pipe(compatMap ? (0, import_cjs.map)(compatMap) : (0, import_cjs.pipe)(), (0, import_cjs.filter)(listenFilter(input)), (0, import_cjs.map)(eventToMessage(input.responseType)), input.count ? (0, import_cjs.pipe)((0, import_cjs.bufferCount)(input.count), (0, import_cjs.concatMap)((arr) => arr), (0, import_cjs.take)(input.count)) : (0, import_cjs.pipe)()));
var FETCH_TIMEOUT_DEFAULT = 1e4;
var MSG_RESPONSE = "comlink/response";
var MSG_HEARTBEAT = "comlink/heartbeat";
var MSG_DISCONNECT = "comlink/disconnect";
var MSG_HANDSHAKE_SYN = "comlink/handshake/syn";
var MSG_HANDSHAKE_SYN_ACK = "comlink/handshake/syn-ack";
var MSG_HANDSHAKE_ACK = "comlink/handshake/ack";
var throwOnEvent = (message) => (source) => source.pipe((0, import_cjs.take)(1), (0, import_cjs.map)(() => {
	throw Error(message);
}));
var createRequestMachine = () => (0, import_xstate_cjs.setup)({
	types: {},
	actors: { listen: (0, import_xstate_cjs.fromEventObservable)(({ input }) => {
		let abortSignal$ = input.signal ? (0, import_cjs.fromEvent)(input.signal, "abort").pipe(throwOnEvent(`Request ${input.requestId} aborted`)) : import_cjs.EMPTY, messageFilter = (event) => event.data?.type === "comlink/response" && event.data?.responseTo === input.requestId && !!event.source && input.sources.has(event.source);
		return (0, import_cjs.fromEvent)(window, "message").pipe((0, import_cjs.filter)(messageFilter), (0, import_cjs.take)(input.sources.size), (0, import_cjs.takeUntil)(abortSignal$));
	}) },
	actions: {
		"send message": ({ context }, params) => {
			let { sources, targetOrigin } = context, { message } = params;
			sources.forEach((source) => {
				source.postMessage(message, { targetOrigin });
			});
		},
		"on success": (0, import_xstate_cjs.sendTo)(({ context }) => context.parentRef, ({ context, self }) => (context.response && context.resolvable?.resolve(context.response), {
			type: "request.success",
			requestId: self.id,
			response: context.response,
			responseTo: context.responseTo
		})),
		"on fail": (0, import_xstate_cjs.sendTo)(({ context }) => context.parentRef, ({ context, self }) => (context.suppressWarnings || console.warn(`[@sanity/comlink] Received no response to message '${context.type}' on client '${context.from}' (ID: '${context.id}').`), context.resolvable?.reject(/* @__PURE__ */ Error("No response received")), {
			type: "request.failed",
			requestId: self.id
		})),
		"on abort": (0, import_xstate_cjs.sendTo)(({ context }) => context.parentRef, ({ context, self }) => (context.resolvable?.reject(/* @__PURE__ */ Error("Request aborted")), {
			type: "request.aborted",
			requestId: self.id
		}))
	},
	guards: { expectsResponse: ({ context }) => context.expectResponse },
	delays: {
		initialTimeout: 0,
		responseTimeout: ({ context }) => context.responseTimeout ?? 3e3
	}
}).createMachine({
	/** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOlwgBswBiAD1gBd0GwT0AzFgJ2QNwdzoKAFVyowAewCuDItTRY8hUuSoBtAAwBdRKAAOE2P1wT8ukLUQBGAEwBWEgBYAnK+eOAzB7sB2DzY8rABoQAE9rDQc3V0cNTw8fAA4NHwBfVJCFHAJiElgwfAgCKGpNHSQQAyMBU3NLBDsrDxI7DTaAjQA2OOcNDxDwhHsNJx9Ou0TOq2cJxP9HdMyMbOU8gqL8ErUrcv1DY1qK+sbm1vaPLp6+gcRnGydo9wDGycWQLKVc9AB3dGNN6jiWCwdAwMrmKoHMxHRCJRKOEiJHwuZKBZwXKzBMKIGyYkhtAkXOweTqOHw2RJvD45Ug-P4CAH0JgsNicMA8LhwAz4fKicTSWTyZafWm-f5QcEVSE1aGgepwhFIlF9aYYrGDC4+JzEppjGzOUkeGbpDIgfASCBwczU5QQ-YyuqIAC0nRuCBd+IJXu9KSpwppZEoYDt1RMsosiEcNjdVjiJEeGisiSTHkcVgWpptuXyhWKIahjqGzi1BqRJINnVcdkcbuTLS9VYC8ISfsUAbp4vzDphCHJIyjBvJNlxNmRNexQ3sJGH43GPj8jWJrZWuXYfyoEC7YcLsbrgRsjkcvkmdgNbopVhIPhVfnsh8ClMz-tWsCkmEwcHgUvt257u8v+6Hse4xnhOdZnImVidPqCRNB4JqpEAA */
	context: ({ input }) => ({
		channelId: input.channelId,
		data: input.data,
		domain: input.domain,
		expectResponse: input.expectResponse ?? !1,
		from: input.from,
		id: `msg-${v4()}`,
		parentRef: input.parentRef,
		resolvable: input.resolvable,
		response: null,
		responseTimeout: input.responseTimeout,
		responseTo: input.responseTo,
		signal: input.signal,
		sources: input.sources instanceof Set ? input.sources : /* @__PURE__ */ new Set([input.sources]),
		suppressWarnings: input.suppressWarnings,
		targetOrigin: input.targetOrigin,
		to: input.to,
		type: input.type
	}),
	initial: "idle",
	on: { abort: ".aborted" },
	states: {
		idle: { after: { initialTimeout: [{ target: "sending" }] } },
		sending: {
			entry: {
				type: "send message",
				params: ({ context }) => {
					let { channelId, data, domain, from, id, responseTo, to, type } = context;
					return { message: {
						channelId,
						data,
						domain,
						from,
						id,
						to,
						type,
						responseTo
					} };
				}
			},
			always: [{
				guard: "expectsResponse",
				target: "awaiting"
			}, "success"]
		},
		awaiting: {
			invoke: {
				id: "listen for response",
				src: "listen",
				input: ({ context }) => ({
					requestId: context.id,
					sources: context.sources,
					signal: context.signal
				}),
				onError: "aborted"
			},
			after: { responseTimeout: "failed" },
			on: { message: {
				actions: (0, import_xstate_cjs.assign)({
					response: ({ event }) => event.data.data,
					responseTo: ({ event }) => event.data.responseTo
				}),
				target: "success"
			} }
		},
		failed: {
			type: "final",
			entry: "on fail"
		},
		success: {
			type: "final",
			entry: "on success"
		},
		aborted: {
			type: "final",
			entry: "on abort"
		}
	},
	output: ({ context, self }) => ({
		requestId: self.id,
		response: context.response,
		responseTo: context.responseTo
	})
});
(0, import_xstate_cjs.fromCallback)(({ sendBack, input }) => {
	let send = () => {
		sendBack(input.event);
	};
	input.immediate && send();
	let interval = setInterval(send, input.interval);
	return () => {
		clearInterval(interval);
	};
});
function createPromiseWithResolvers() {
	if (typeof Promise.withResolvers == "function") return Promise.withResolvers();
	let resolve, reject;
	return {
		promise: new Promise((res, rej) => {
			resolve = res, reject = rej;
		}),
		resolve,
		reject
	};
}
/**
* @public
*/
var createNodeMachine = () => (0, import_xstate_cjs.setup)({
	types: {},
	actors: {
		requestMachine: createRequestMachine(),
		listen: createListenLogic()
	},
	actions: {
		"buffer handshake": (0, import_xstate_cjs.assign)({ handshakeBuffer: ({ event, context }) => ((0, import_xstate_cjs.assertEvent)(event, "message.received"), [...context.handshakeBuffer, event]) }),
		"buffer message": (0, import_xstate_cjs.enqueueActions)(({ enqueue }) => {
			enqueue.assign({ buffer: ({ event, context }) => ((0, import_xstate_cjs.assertEvent)(event, "post"), [...context.buffer, {
				data: event.data,
				resolvable: event.resolvable,
				options: event.options
			}]) }), enqueue.emit(({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "post"), {
				type: "buffer.added",
				message: event.data
			}));
		}),
		"create request": (0, import_xstate_cjs.assign)({ requests: ({ context, event, self, spawn }) => {
			(0, import_xstate_cjs.assertEvent)(event, "request");
			let requests = (Array.isArray(event.data) ? event.data : [event.data]).map((request) => spawn("requestMachine", {
				id: `req-${v4()}`,
				input: {
					channelId: context.channelId,
					data: request.data,
					domain: context.domain,
					expectResponse: request.expectResponse,
					from: context.name,
					parentRef: self,
					resolvable: request.resolvable,
					responseTimeout: request.options?.responseTimeout,
					responseTo: request.responseTo,
					signal: request.options?.signal,
					sources: context.target,
					suppressWarnings: request.options?.suppressWarnings,
					targetOrigin: context.targetOrigin,
					to: context.connectTo,
					type: request.type
				}
			}));
			return [...context.requests, ...requests];
		} }),
		"emit heartbeat": (0, import_xstate_cjs.emit)(() => ({ type: "heartbeat" })),
		"emit received message": (0, import_xstate_cjs.enqueueActions)(({ enqueue }) => {
			enqueue.emit(({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "message.received"), {
				type: "message",
				message: event.message.data
			}));
		}),
		"emit status": (0, import_xstate_cjs.emit)((_, params) => ({
			type: "status",
			status: params.status
		})),
		"post message": (0, import_xstate_cjs.raise)(({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "post"), {
			type: "request",
			data: {
				data: event.data.data,
				expectResponse: !!event.resolvable,
				type: event.data.type,
				resolvable: event.resolvable,
				options: event.options
			}
		})),
		"process pending handshakes": (0, import_xstate_cjs.enqueueActions)(({ context, enqueue }) => {
			context.handshakeBuffer.forEach((event) => enqueue.raise(event)), enqueue.assign({ handshakeBuffer: [] });
		}),
		"remove request": (0, import_xstate_cjs.enqueueActions)(({ context, enqueue, event }) => {
			(0, import_xstate_cjs.assertEvent)(event, [
				"request.success",
				"request.failed",
				"request.aborted"
			]), (0, import_xstate_cjs.stopChild)(event.requestId), enqueue.assign({ requests: context.requests.filter(({ id }) => id !== event.requestId) });
		}),
		"send response": (0, import_xstate_cjs.raise)(({ event }) => ((0, import_xstate_cjs.assertEvent)(event, ["message.received", "heartbeat.received"]), {
			type: "request",
			data: {
				type: MSG_RESPONSE,
				responseTo: event.message.data.id,
				data: void 0
			}
		})),
		"send handshake syn ack": (0, import_xstate_cjs.raise)({
			type: "request",
			data: { type: MSG_HANDSHAKE_SYN_ACK }
		}),
		"send pending messages": (0, import_xstate_cjs.enqueueActions)(({ enqueue }) => {
			enqueue.raise(({ context }) => ({
				type: "request",
				data: context.buffer.map(({ data, resolvable, options }) => ({
					data: data.data,
					type: data.type,
					expectResponse: !!resolvable,
					resolvable,
					options
				}))
			})), enqueue.emit(({ context }) => ({
				type: "buffer.flushed",
				messages: context.buffer.map(({ data }) => data)
			})), enqueue.assign({ buffer: [] });
		}),
		"set connection config": (0, import_xstate_cjs.assign)({
			channelId: ({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "handshake.syn"), event.message.data.channelId),
			target: ({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "handshake.syn"), event.message.source || void 0),
			targetOrigin: ({ event }) => ((0, import_xstate_cjs.assertEvent)(event, "handshake.syn"), event.message.origin)
		})
	},
	guards: { hasSource: ({ context }) => context.target !== null }
}).createMachine({
	/** @xstate-layout N4IgpgJg5mDOIC5QDsD2EwGIBOYCOArnAC4B0sBAxpXLANoAMAuoqAA6qwCWxXqyrEAA9EAVgYAWUgEYJDUQA4JAZmUSJC0coDsAGhABPRNIYLSErdOkBOAGzbx227YUBfV-rQYc+IrDIAZgCGXAA2kIwsSCAc3Lz8giIIoiakqgBMDKbp2tYS0srp+kYI0ununuhgpFwQ4ZgQ-NVcyABuqADW1V7NdWAILe2UQfHIkZGCsTx8AtFJ6aKipAzWOtrpC7Z5BUWGiNoK6aS26RLW2tLaqkqqFSA9NX2YALa0QTCkuDRcrRHMk5xpgk5ogJLZSNZIVDoVCFLZiohbIVSLkXLZRHZDgxbHcHrV6rFiBNolNRolEVJbCsdGUzsoyhiEcllOC1DowelVmVrOUPPcqqQABZBZAQWDCjotKANJo1NqdboC4Wi8VBSXIKADeXDUbjf4kwFkkEILbg8RZMHKOzWKzKJkHJa086Xa4qZS4pUisUSqU+QgkYnsQ0zcnJaRLDbpZwKNQSBYspm2MEyC5KTnaDSSd18h7K71q32EwMxYPA0BJFLKY5yZxIrKSURM0RnFHSBTrQqQ9babQejBCr2q9XSiBcWCUfjIMCUIn6oNxEPGtTWFFR0RUy7iGzt+3Ip0XURXVZKPvVCfIKczyB+vyzqLzoGzcuIG0MGTyCztjRtjaJjbHVMNAUTdu1PUhz0vYhryLOcSwXMthBfK0ZGsLQGBZekCi0Jso1IdI23WG04zOE4wIg6coIgBox3Imdi1JRdnxNOxSHNSQkWtW0mTjMxMQ7fDzgcbNKn7WjKJeN4Pi+MAfj+e84MfUMFHbZZwxOHZNDyO09gQOQjmAhZJCM9IMjIycKOvQUwCCbBiAAI2sshpNkiB6NLJ9EIQBQbWOdJlMhYCUjbJkchXGsFmsJQMVsWl3BzKp4GiHoAXgjykgAWmkZZ6xy3LZF2EobCy6xsQWJQ42kE4FjA-EwBSxTjSRUhDgqkzgO2BxdykU4AvXFQ-KjMC8yHKV6qNJi6WOdcypcZsXGxe0JG0XySKjM5lKsMyLwsiAxsYzylDfONznUEqrmi+1ThkHqXDONbULi1wgA */
	id: "node",
	context: ({ input }) => ({
		buffer: [],
		channelId: null,
		connectTo: input.connectTo,
		domain: input.domain ?? "sanity/comlink",
		handshakeBuffer: [],
		name: input.name,
		requests: [],
		target: void 0,
		targetOrigin: null
	}),
	invoke: {
		id: "listen for handshake syn",
		src: "listen",
		input: listenInputFromContext({
			include: MSG_HANDSHAKE_SYN,
			responseType: "handshake.syn"
		})
	},
	on: {
		"request.success": { actions: "remove request" },
		"request.failed": { actions: "remove request" },
		"request.aborted": { actions: "remove request" },
		"handshake.syn": {
			actions: "set connection config",
			target: ".handshaking"
		}
	},
	initial: "idle",
	states: {
		idle: {
			entry: [{
				type: "emit status",
				params: { status: "idle" }
			}],
			on: { post: { actions: "buffer message" } }
		},
		handshaking: {
			guard: "hasSource",
			entry: ["send handshake syn ack", {
				type: "emit status",
				params: { status: "handshaking" }
			}],
			invoke: [
				{
					id: "listen for handshake ack",
					src: "listen",
					input: listenInputFromContext({
						include: MSG_HANDSHAKE_ACK,
						count: 1,
						responseType: "handshake.complete"
					}),
					onDone: "connected"
				},
				{
					id: "listen for disconnect",
					src: "listen",
					input: listenInputFromContext({
						include: MSG_DISCONNECT,
						count: 1,
						responseType: "disconnect"
					})
				},
				{
					id: "listen for messages",
					src: "listen",
					input: listenInputFromContext({ exclude: [
						MSG_DISCONNECT,
						MSG_HANDSHAKE_SYN,
						MSG_HANDSHAKE_ACK,
						MSG_HEARTBEAT,
						MSG_RESPONSE
					] })
				}
			],
			on: {
				request: { actions: "create request" },
				post: { actions: "buffer message" },
				"message.received": { actions: "buffer handshake" },
				disconnect: { target: "idle" }
			}
		},
		connected: {
			entry: [
				"process pending handshakes",
				"send pending messages",
				{
					type: "emit status",
					params: { status: "connected" }
				}
			],
			invoke: [
				{
					id: "listen for messages",
					src: "listen",
					input: listenInputFromContext({ exclude: [
						MSG_DISCONNECT,
						MSG_HANDSHAKE_SYN,
						MSG_HANDSHAKE_ACK,
						MSG_HEARTBEAT,
						MSG_RESPONSE
					] })
				},
				{
					id: "listen for heartbeat",
					src: "listen",
					input: listenInputFromContext({
						include: MSG_HEARTBEAT,
						responseType: "heartbeat.received"
					})
				},
				{
					id: "listen for disconnect",
					src: "listen",
					input: listenInputFromContext({
						include: MSG_DISCONNECT,
						count: 1,
						responseType: "disconnect"
					})
				}
			],
			on: {
				request: { actions: "create request" },
				post: { actions: "post message" },
				disconnect: { target: "idle" },
				"message.received": { actions: ["send response", "emit received message"] },
				"heartbeat.received": { actions: ["send response", "emit heartbeat"] }
			}
		}
	}
});
var createNode = (input, machine = createNodeMachine()) => {
	let actor = (0, import_xstate_cjs.createActor)(machine, { input }), eventHandlers = /* @__PURE__ */ new Map(), unhandledMessages = /* @__PURE__ */ new Map(), on = (type, handler, options) => {
		let handlers = eventHandlers.get(type) || /* @__PURE__ */ new Set();
		eventHandlers.has(type) || eventHandlers.set(type, handlers), handlers.add(handler);
		let unhandledMessagesForType = unhandledMessages.get(type);
		if (unhandledMessagesForType) {
			let replayCount = options?.replay ?? 1;
			Array.from(unhandledMessagesForType).slice(-replayCount).forEach(({ data }) => handler(data)), unhandledMessages.delete(type);
		}
		return () => {
			handlers.delete(handler);
		};
	}, cachedStatus, onStatus = (handler, filter) => {
		let subscription = actor.on("status", (event) => {
			cachedStatus = event.status, !(filter && event.status !== filter) && handler(event.status);
		});
		return cachedStatus && handler(cachedStatus), () => subscription.unsubscribe();
	}, post = (type, data) => {
		let _data = {
			type,
			data
		};
		actor.send({
			type: "post",
			data: _data
		});
	}, fetch = (type, data, options) => {
		let { responseTimeout = FETCH_TIMEOUT_DEFAULT, signal, suppressWarnings } = options || {}, resolvable = createPromiseWithResolvers(), _data = {
			type,
			data
		};
		return actor.send({
			type: "post",
			data: _data,
			resolvable,
			options: {
				responseTimeout,
				signal,
				suppressWarnings
			}
		}), resolvable.promise;
	};
	actor.on("message", ({ message }) => {
		let handlers = eventHandlers.get(message.type);
		if (handlers) {
			handlers.forEach((handler) => handler(message.data));
			return;
		}
		let unhandledMessagesForType = unhandledMessages.get(message.type);
		unhandledMessagesForType ? unhandledMessagesForType.add(message) : unhandledMessages.set(message.type, /* @__PURE__ */ new Set([message]));
	});
	let stop = () => {
		actor.stop();
	}, start = () => (actor.start(), stop);
	return {
		actor,
		fetch,
		machine,
		on,
		onStatus,
		post,
		start,
		stop
	};
};
//#endregion
export { createNode as n, FETCH_TIMEOUT_DEFAULT as t };
