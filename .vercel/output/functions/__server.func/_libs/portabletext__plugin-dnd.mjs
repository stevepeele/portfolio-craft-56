import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "./dnd-kit__accessibility+react.mjs";
import { B as getFocusBlock, Dt as isKeyedSegment, F as effect, G as getFragment, H as getFocusInlineObject, I as forward, N as useEditor, P as defineBehavior, Qt as require_jsx_runtime, R as isEmptyTextBlock, U as getFocusSpan, W as getFocusTextBlock, X as getSelectionEndBlock, Yt as require_compiler_runtime, Z as getSelectionStartBlock, at as isSelectionExpanded$1, ct as getBlockEndPoint, dt as isEqualSelectionPoints, f as BehaviorPlugin, ft as isSelectionCollapsed$1, it as isSelectionCollapsed, lt as getBlockStartPoint, nt as isOverlappingSelection, rt as isSelectingEntireBlocks, u as getSelectedBlocks, ut as isEqualPaths, z as isEqualSelections } from "./@portabletext/editor+[...].mjs";
//#region node_modules/@portabletext/plugin-dnd/dist/index.js
var import_compiler_runtime = require_compiler_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Given the current editor `snapshot` and an `eventSelection` representing
* where the drag event originates from, calculate the selection in the
* editor that should be dragged.
*
* Duplicated from the editor's internal `getDragSelection` rather than
* imported: exporting it from core would add permanent public API for what
* is an implementation detail of this plugin. Built on public selectors
* only. Keep in sync with
* `packages/editor/src/selectors/drag-selection.ts`.
*/
function getDragSelection({ eventSelection, snapshot }) {
	let dragSelection = eventSelection;
	if (getFocusInlineObject({
		...snapshot,
		context: {
			...snapshot.context,
			selection: eventSelection
		}
	})) return dragSelection;
	let draggingCollapsedSelection = isSelectionCollapsed({
		...snapshot,
		context: {
			...snapshot.context,
			selection: eventSelection
		}
	}), draggedTextBlock = getFocusTextBlock({
		...snapshot,
		context: {
			...snapshot.context,
			selection: eventSelection
		}
	}), draggedSpan = getFocusSpan({
		...snapshot,
		context: {
			...snapshot.context,
			selection: eventSelection
		}
	});
	draggingCollapsedSelection && draggedTextBlock && draggedSpan && (dragSelection = {
		anchor: getBlockStartPoint({
			context: snapshot.context,
			block: draggedTextBlock
		}),
		focus: getBlockEndPoint({
			context: snapshot.context,
			block: draggedTextBlock
		})
	});
	let selectedBlocks = getFragment(snapshot);
	if (snapshot.context.selection && isSelectionExpanded$1(snapshot) && selectedBlocks.length > 1) {
		let selectionStartBlock = getSelectionStartBlock(snapshot), selectionEndBlock = getSelectionEndBlock(snapshot);
		if (!selectionStartBlock || !selectionEndBlock) return dragSelection;
		let selectionStartPoint = getBlockStartPoint({
			context: snapshot.context,
			block: selectionStartBlock
		}), selectionEndPoint = getBlockEndPoint({
			context: snapshot.context,
			block: selectionEndBlock
		});
		isOverlappingSelection(eventSelection)({
			...snapshot,
			context: {
				...snapshot.context,
				selection: {
					anchor: selectionStartPoint,
					focus: selectionEndPoint
				}
			}
		}) && (dragSelection = {
			anchor: selectionStartPoint,
			focus: selectionEndPoint
		});
	}
	return dragSelection;
}
function createDropPositionStore(getEditorElement) {
	let current, restoreCaretColor, subscribers = /* @__PURE__ */ new Map();
	function notify(serializedPath) {
		if (serializedPath === void 0) return;
		let bucket = subscribers.get(serializedPath);
		if (bucket !== void 0) for (let callback of bucket) callback();
	}
	return {
		get: (serializedPath) => current?.serializedPath === serializedPath ? current.position : void 0,
		subscribeKey: (serializedPath, callback) => {
			let bucket = subscribers.get(serializedPath);
			return bucket === void 0 && (bucket = /* @__PURE__ */ new Set(), subscribers.set(serializedPath, bucket)), bucket.add(callback), () => {
				bucket.delete(callback), bucket.size === 0 && subscribers.delete(serializedPath);
			};
		},
		set: (next) => {
			let previous = current;
			current = next ? {
				serializedPath: serializePath(next.path),
				position: next.position
			} : void 0;
			let editorElement = getEditorElement();
			if (editorElement) if (current && !restoreCaretColor) {
				let previousCaretColor = editorElement.style.caretColor;
				restoreCaretColor = () => {
					editorElement.style.caretColor = previousCaretColor;
				}, editorElement.style.caretColor = "transparent";
			} else !current && restoreCaretColor && (restoreCaretColor(), restoreCaretColor = void 0);
			(previous?.serializedPath !== current?.serializedPath || previous?.position !== current?.position) && (previous?.serializedPath !== current?.serializedPath && notify(previous?.serializedPath), notify(current?.serializedPath));
		}
	};
}
function createDropPositionBehaviors(setDropPosition) {
	let dragOriginState;
	function getDragOriginState(snapshot, dragOriginSelection) {
		if (dragOriginState && dragOriginState.value === snapshot.context.value && isEqualSelections(dragOriginState.dragOriginSelection, dragOriginSelection)) return dragOriginState;
		let dragSelection = getDragSelection({
			eventSelection: dragOriginSelection,
			snapshot
		}), dragSnapshot = {
			...snapshot,
			context: {
				...snapshot.context,
				selection: dragSelection
			}
		}, draggedBlocks = getSelectedBlocks(dragSnapshot), draggedFocusBlock = getFocusBlock(dragSnapshot);
		return dragOriginState = {
			value: snapshot.context.value,
			dragOriginSelection,
			draggedBlockKeys: new Set(draggedBlocks.map((draggedBlock) => draggedBlock.node._key)),
			draggedFocusBlockPath: draggedFocusBlock?.path,
			draggingEntireBlocks: isSelectingEntireBlocks(dragSnapshot)
		}, dragOriginState;
	}
	return [defineBehavior({
		on: "drag.dragover",
		guard: ({ snapshot, event }) => {
			let dropFocusBlock = getFocusBlock({
				...snapshot,
				context: {
					...snapshot.context,
					selection: event.position.selection
				}
			});
			if (!dropFocusBlock) return !1;
			let dragOrigin = event.dragOrigin;
			if (!dragOrigin) return !1;
			let { draggedBlockKeys, draggedFocusBlockPath, draggingEntireBlocks } = getDragOriginState(snapshot, dragOrigin.selection);
			if (draggedBlockKeys.has(dropFocusBlock.node._key) || draggedFocusBlockPath !== void 0 && isEqualPaths(draggedFocusBlockPath, dropFocusBlock.path)) return {
				dropFocusBlock,
				droppedInsideTextBlock: !1,
				clear: !0
			};
			if (!draggingEntireBlocks) return !1;
			let dropSnapshot = {
				...snapshot,
				context: {
					...snapshot.context,
					selection: event.position.selection
				}
			}, focusTextBlock = getFocusTextBlock(dropSnapshot);
			return {
				dropFocusBlock,
				droppedInsideTextBlock: isSelectionCollapsed$1(event.position.selection) && focusTextBlock !== void 0 && !isEmptyTextBlock(snapshot.context, focusTextBlock.node) && getFocusInlineObject(dropSnapshot) === void 0 && !isEqualSelectionPoints(event.position.selection.focus, getBlockStartPoint({
					context: snapshot.context,
					block: focusTextBlock
				})) && !isEqualSelectionPoints(event.position.selection.focus, getBlockEndPoint({
					context: snapshot.context,
					block: focusTextBlock
				})),
				clear: !1
			};
		},
		actions: [({ event }, { dropFocusBlock, droppedInsideTextBlock, clear }) => [effect(() => {
			setDropPosition(clear || droppedInsideTextBlock ? void 0 : {
				path: dropFocusBlock.path,
				position: event.position.block
			});
		}), forward(event)]]
	}), defineBehavior({
		on: "drag.*",
		guard: ({ event }) => event.type !== "drag.dragover" && event.type !== "drag.drag" && event.type !== "drag.dragenter",
		actions: [({ event }) => [effect(() => {
			setDropPosition(void 0);
		}), forward(event)]]
	})];
}
var DndContext = (0, import_react.createContext)(void 0);
/**
* Tracks the drop position during drag and drop and serves it through
* context. Mount inside `EditorProvider`, wrapping whatever reads the
* position:
*
* ```tsx
* <EditorProvider initialConfig={...}>
*   <DndProvider>
*     <PortableTextEditable />
*   </DndProvider>
* </EditorProvider>
* ```
*
* Reads via {@link useDropPosition} only re-render when the drop position
* at their own path changes.
*
* @beta
*/
function DndProvider(props) {
	let $ = (0, import_compiler_runtime.c)(13), editor = useEditor(), t0;
	$[0] === editor ? t0 = $[1] : (t0 = createDropPositionStore(() => {
		let editorElement = editor.dom.getEditorElement();
		return editorElement instanceof HTMLElement ? editorElement : void 0;
	}), $[0] = editor, $[1] = t0);
	let store = t0, t1;
	$[2] === store.set ? t1 = $[3] : (t1 = createDropPositionBehaviors(store.set), $[2] = store.set, $[3] = t1);
	let behaviors = t1, t2, t3;
	$[4] === store ? (t2 = $[5], t3 = $[6]) : (t2 = () => () => {
		store.set(void 0);
	}, t3 = [store], $[4] = store, $[5] = t2, $[6] = t3), (0, import_react.useEffect)(t2, t3);
	let t4;
	$[7] === behaviors ? t4 = $[8] : (t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BehaviorPlugin, { behaviors }), $[7] = behaviors, $[8] = t4);
	let t5;
	return $[9] !== props.children || $[10] !== store || $[11] !== t4 ? (t5 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DndContext.Provider, {
		value: store,
		children: [t4, props.children]
	}), $[9] = props.children, $[10] = store, $[11] = t4, $[12] = t5) : t5 = $[12], t5;
}
/**
* Read where a drop would land relative to the block at `path`: `'start'`,
* `'end'`, or `undefined` when no drag is hovering this block. Re-renders
* only when the position at this path changes.
*
* `path` is the keyed block path render callbacks receive, e.g.
* `[{_key: 'b0'}]`.
*
* @beta
*/
function useDropPosition(path) {
	let $ = (0, import_compiler_runtime.c)(8), store = (0, import_react.useContext)(DndContext);
	if (store === void 0) throw Error("useDropPosition must be used below a <DndProvider>");
	let t0;
	$[0] === path ? t0 = $[1] : (t0 = serializePath(path), $[0] = path, $[1] = t0);
	let serializedPath = t0, t1;
	$[2] !== serializedPath || $[3] !== store ? (t1 = (callback) => store.subscribeKey(serializedPath, callback), $[2] = serializedPath, $[3] = store, $[4] = t1) : t1 = $[4];
	let subscribe = t1, t2;
	$[5] !== serializedPath || $[6] !== store ? (t2 = () => store.get(serializedPath), $[5] = serializedPath, $[6] = store, $[7] = t2) : t2 = $[7];
	let getSnapshot = t2;
	return (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
}
/**
* Serialize a keyed path to a string using Sanity's bracket notation.
* Duplicated from the editor's internal `serializePath`; see
* `drag-selection.ts` for the duplication rationale.
*/
function serializePath(path) {
	return path.reduce((result, segment, index) => isKeyedSegment(segment) ? `${result}[_key=="${segment._key}"]` : `${result}${index === 0 ? "" : "."}${segment}`, "");
}
//#endregion
export { useDropPosition as n, DndProvider as t };
