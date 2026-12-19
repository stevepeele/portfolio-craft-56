import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "./dnd-kit__accessibility+react.mjs";
import { L as raise, N as useEditor, P as defineBehavior, W as getFocusTextBlock, Yt as require_compiler_runtime, at as isSelectionExpanded$1, kt as isTextBlock, r as mergeTextBlocks } from "./@portabletext/editor+[...].mjs";
//#region node_modules/@portabletext/plugin-one-line/dist/index.js
var import_compiler_runtime = require_compiler_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var oneLineBehaviors = [
	defineBehavior({
		on: "insert.break",
		guard: ({ snapshot }) => snapshot.context.selection && isSelectionExpanded$1(snapshot) ? { selection: snapshot.context.selection } : !1,
		actions: [(_, { selection }) => [raise({
			type: "delete",
			at: selection
		})]]
	}),
	defineBehavior({
		on: "insert.break",
		actions: []
	}),
	defineBehavior({
		on: "insert.block",
		guard: ({ event }) => event.placement === "before" || event.placement === "after",
		actions: []
	}),
	defineBehavior({
		on: "insert.block",
		guard: ({ snapshot, event }) => !getFocusTextBlock(snapshot) || !isTextBlock(snapshot.context, event.block) ? !1 : event.placement !== "auto" || event.select !== "end",
		actions: [({ event }) => [raise({
			type: "insert.block",
			block: event.block,
			placement: "auto",
			select: "end"
		})]]
	}),
	defineBehavior({
		on: "insert.block",
		guard: ({ snapshot, event }) => !getFocusTextBlock(snapshot) || !isTextBlock(snapshot.context, event.block),
		actions: []
	}),
	defineBehavior({
		on: "insert.blocks",
		guard: ({ snapshot, event }) => {
			let textBlocks = event.blocks.filter((block) => isTextBlock(snapshot.context, block));
			return textBlocks.length !== 0 && textBlocks.reduce((targetBlock, incomingBlock) => mergeTextBlocks({
				context: snapshot.context,
				targetBlock,
				incomingBlock
			}));
		},
		actions: [(_, block) => [raise({
			type: "insert.block",
			block,
			placement: "auto"
		})]]
	}),
	defineBehavior({
		on: "insert.blocks",
		actions: []
	})
];
/**
* @public
* Restrict the editor to one line. The plugin takes care of blocking
* `insert.break` events and smart handling of other `insert.*` events.
*
* Mount it before other plugins that handle `insert.*` events: behaviors run
* in registration order, so whichever plugin registers first claims those
* events.
*/
function OneLinePlugin() {
	let $ = (0, import_compiler_runtime.c)(3), editor = useEditor(), t0, t1;
	return $[0] === editor ? (t0 = $[1], t1 = $[2]) : (t0 = () => {
		let unregisterBehaviors = oneLineBehaviors.map((behavior) => editor.registerBehavior({ behavior }));
		return () => {
			for (let unregisterBehavior of unregisterBehaviors) unregisterBehavior();
		};
	}, t1 = [editor], $[0] = editor, $[1] = t0, $[2] = t1), (0, import_react.useEffect)(t0, t1), null;
}
//#endregion
export { OneLinePlugin as t };
