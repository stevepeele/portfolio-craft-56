import { o as __toESM } from "../_runtime.mjs";
import { i as require_react } from "./dnd-kit__accessibility+react.mjs";
import { $ as isActiveDecorator, A as createKeyboardShortcut, Ct as getSibling, Et as getParent, L as raise, N as useEditor, P as defineBehavior, Q as isActiveAnnotation, Qt as require_jsx_runtime, St as getPathSubSchema, T as useEditorSelector, V as getFocusBlockObject, W as getFocusTextBlock, Y as getSelectedTextBlocks, Yt as require_compiler_runtime, _t as getText, b as defineContainer, bt as getBlock, ct as getBlockEndPoint, dt as isEqualSelectionPoints, et as isActiveListItem, f as BehaviorPlugin, ht as getLeaf, it as isSelectionCollapsed, lt as getBlockStartPoint, m as NodePlugin, mt as getLastChild, pt as getFirstChild, tt as isActiveStyle, ut as isEqualPaths, vt as pathContains, wt as getChildren, xt as getEnclosingBlock, yt as comparePoints } from "./@portabletext/editor+[...].mjs";
import { x as require_react_dom } from "./@dnd-kit/core+[...].mjs";
import { c as offset, i as computePosition, r as autoUpdate, s as hide } from "./@floating-ui/dom+[...].mjs";
//#region node_modules/@portabletext/plugin-table/dist/get-table-selection-WATsEvf8.js
var defaultTableConfig = {
	tableType: "table",
	rowsField: "rows",
	rowType: "row",
	cellsField: "cells",
	cellType: "cell",
	valueField: "value"
};
var registeredConfigs = [];
function registerTableConfig(config) {
	let existingIndex = registeredConfigs.findIndex((candidate) => candidate.tableType === config.tableType);
	existingIndex === -1 ? registeredConfigs.push(config) : registeredConfigs[existingIndex] = config;
}
/**
* The registered config whose table, row, or cell type matches `type`,
* falling back to the canonical names for consumers that never called
* `defineTable`.
*/
function resolveTableConfig(type) {
	return registeredConfigs.find((config) => config.tableType === type || config.rowType === type || config.cellType === type) ?? defaultTableConfig;
}
/**
* Node guards bound to a configuration.
*/
function createTableGuards(config) {
	return {
		isTable: (node) => node._type === config.tableType && Array.isArray(readField(node, config.rowsField)),
		isRow: (node) => node._type === config.rowType && Array.isArray(readField(node, config.cellsField)),
		isCell: (node) => node._type === config.cellType
	};
}
/**
* Field accessors bound to a configuration. The node types carry no field
* names (those are configurable), so all structural reads go through these.
*/
function tableRows(config, table) {
	return readField(table, config.rowsField) ?? [];
}
function rowCells(config, row) {
	return readField(row, config.cellsField) ?? [];
}
function cellValue(config, cell) {
	return readField(cell, config.valueField) ?? [];
}
function readField(node, field) {
	return node[field];
}
/**
* Resolves the table cell enclosing `path`, together with its row and table.
* Returns `undefined` when `path` isn't inside a cell.
*/
function resolveCell(snapshot, path, config = defaultTableConfig) {
	let { isCell, isRow, isTable } = createTableGuards(config), cell = getEnclosingBlock(snapshot, path, { match: isCell }), row = cell && getParent(snapshot, cell.path, { match: isRow }), table = row && getParent(snapshot, row.path, { match: isTable });
	if (cell && row && table) return {
		cell,
		row,
		table
	};
}
/**
* Derives a rectangular table selection from the linear editor selection.
*
* Returns `undefined` when:
* - the selection is null
* - both endpoints resolve to the same cell (ordinary linear selection)
* - either endpoint is outside any cell
* - endpoints resolve to cells in different tables
*
* @public
*/
function getTableSelection(snapshot, config = defaultTableConfig) {
	let selection = snapshot.context.selection;
	if (!selection) return;
	let anchor = resolveCell(snapshot, selection.anchor.path, config), focus = resolveCell(snapshot, selection.focus.path, config);
	if (!anchor || !focus || anchor.cell.node._key === focus.cell.node._key || anchor.table.node._key !== focus.table.node._key) return;
	let rows = tableRows(config, anchor.table.node), anchorRowIndex = rows.findIndex((row) => row._key === anchor.row.node._key), focusRowIndex = rows.findIndex((row) => row._key === focus.row.node._key), anchorColIndex = rowCells(config, anchor.row.node).findIndex((cell) => cell._key === anchor.cell.node._key), focusColIndex = rowCells(config, focus.row.node).findIndex((cell) => cell._key === focus.cell.node._key);
	if (anchorRowIndex !== -1 && focusRowIndex !== -1 && anchorColIndex !== -1 && focusColIndex !== -1) return {
		tablePath: anchor.table.path,
		rowRange: [Math.min(anchorRowIndex, focusRowIndex), Math.max(anchorRowIndex, focusRowIndex)],
		colRange: [Math.min(anchorColIndex, focusColIndex), Math.max(anchorColIndex, focusColIndex)]
	};
}
/**
* `getTableSelection` together with the table node it targets, so behaviors
* acting on the rectangle don't have to re-resolve the table. Returns
* `undefined` for an ordinary single-cell selection.
*/
function resolveTableSelection(snapshot, config = defaultTableConfig) {
	let tableSelection = getTableSelection(snapshot, config);
	if (!tableSelection) return;
	let table = getEnclosingBlock(snapshot, tableSelection.tablePath, { match: createTableGuards(config).isTable });
	if (table) return {
		tableSelection,
		table
	};
}
/**
* The cells inside the rectangle, in row-major order, each with its keyed
* path.
*/
function* memberCells(tableSelection, table, config = defaultTableConfig) {
	let [rowStart, rowEnd] = tableSelection.rowRange, [colStart, colEnd] = tableSelection.colRange;
	for (let rowIndex = rowStart; rowIndex <= rowEnd; rowIndex++) {
		let row = tableRows(config, table)[rowIndex];
		if (row) for (let colIndex = colStart; colIndex <= colEnd; colIndex++) {
			let cell = rowCells(config, row)[colIndex];
			cell && (yield {
				node: cell,
				path: [
					...tableSelection.tablePath,
					config.rowsField,
					{ _key: row._key },
					config.cellsField,
					{ _key: cell._key }
				]
			});
		}
	}
}
//#endregion
//#region node_modules/@portabletext/plugin-table/dist/index.js
var import_compiler_runtime = require_compiler_runtime();
var import_jsx_runtime = require_jsx_runtime();
/**
* Intercepts `delete` and `split` when the editor selection spans more
* than one table cell. Cells inside the rectangular cell selection get
* cleared to a single empty text block and the selection collapses to
* the start of the top-left cell. Within a single cell, the engine's
* built-in behavior is unchanged.
*/
function createDeleteBehaviors(config) {
	return [
		defineBehavior({
			on: "delete",
			guard: ({ snapshot, event }) => {
				if (event.direction === void 0) return !1;
				let resolved = resolveTableSelection(snapshot, config);
				if (!resolved) return !1;
				let [rowStart, rowEnd] = resolved.tableSelection.rowRange, [colStart, colEnd] = resolved.tableSelection.colRange, rows = tableRows(config, resolved.table.node), columnCount = Math.max(...rows.map((row) => rowCells(config, row).length));
				return rowStart === 0 && colStart === 0 && rowEnd === rows.length - 1 && colEnd === columnCount - 1 && { tablePath: resolved.table.path };
			},
			actions: [(_, { tablePath }) => [raise({
				type: "unset",
				at: tablePath
			})]]
		}),
		defineBehavior({
			on: "delete",
			guard: ({ snapshot, event }) => event.at ? !1 : resolveTableSelection(snapshot, config) ?? !1,
			actions: [(_, resolved) => clearCellsAndCollapse(config, resolved)]
		}),
		defineBehavior({
			on: "split",
			guard: ({ snapshot }) => resolveTableSelection(snapshot, config) ?? !1,
			actions: [(_, resolved) => clearCellsAndCollapse(config, resolved)]
		})
	];
}
function clearCellsAndCollapse(config, { tableSelection, table }) {
	let actions = [], topLeftCellPath = null;
	for (let cell of memberCells(tableSelection, table.node, config)) {
		topLeftCellPath === null && (topLeftCellPath = cell.path);
		for (let block of cellValue(config, cell.node)) actions.push(raise({
			type: "unset",
			at: [
				...cell.path,
				config.valueField,
				{ _key: block._key }
			]
		}));
	}
	return topLeftCellPath && actions.push(raise({
		type: "select.block",
		at: topLeftCellPath,
		select: "start"
	})), actions;
}
/** The point at the start of the cell's first block. */
function cellStartPoint$1(snapshot, cellPath) {
	let firstChild = getFirstChild(snapshot, cellPath), firstBlock = firstChild && getBlock(snapshot, firstChild.path);
	if (firstBlock) return getBlockStartPoint({
		context: snapshot.context,
		block: firstBlock
	});
}
/** The point at the end of the cell's last block. */
function cellEndPoint(snapshot, cellPath) {
	let lastChild = getLastChild(snapshot, cellPath), lastBlock = lastChild && getBlock(snapshot, lastChild.path);
	if (lastBlock) return getBlockEndPoint({
		context: snapshot.context,
		block: lastBlock
	});
}
/**
* A rectangular cell selection is represented as a linear anchor->focus
* range, and the two disagree about membership: a column selection's linear
* range covers every intermediate cell. Formatting events therefore get
* re-raised once per member cell, each carrying an explicit `at`, instead of
* acting on the linear range.
*
* The span-level guards (decorators, annotations) bail when the event
* carries an explicit `at`: addressed events (including our own re-raises)
* already know where to apply, so only selection-scoped events need
* remapping. This is also what keeps the re-raises from recursing. The
* block-level events (styles, list items) carry no `at` at all; their
* decomposition terminates in path-addressed `block.set`/`block.unset`
* primitives instead.
*/
function createFormatBehaviors(config) {
	return [
		defineBehavior({
			on: "decorator.toggle",
			guard: ({ snapshot, event }) => {
				if (event.at) return !1;
				let ranges = spanRanges(config, snapshot);
				return ranges ? resolveMembers(snapshot, ranges, isActiveDecorator(event.decorator)) : !1;
			},
			actions: [({ event }, { members, active }) => members.filter((member) => active ? !0 : !member.active).map((member) => raise({
				type: active ? "decorator.remove" : "decorator.add",
				decorator: event.decorator,
				at: member.range
			}))]
		}),
		defineBehavior({
			on: "annotation.toggle",
			guard: ({ snapshot, event }) => {
				if (event.at) return !1;
				let ranges = spanRanges(config, snapshot);
				return ranges ? resolveMembers(snapshot, ranges, isActiveAnnotation(event.annotation.name)) : !1;
			},
			actions: [({ event }, { members, active }) => members.filter((member) => active ? !0 : !member.active).map((member) => raise(active ? {
				type: "annotation.remove",
				annotation: { name: event.annotation.name },
				at: member.range
			} : {
				type: "annotation.add",
				annotation: event.annotation,
				at: member.range
			}))]
		}),
		fanOutOverRectangle(config, "decorator.add"),
		fanOutOverRectangle(config, "decorator.remove"),
		fanOutOverRectangle(config, "annotation.add"),
		fanOutOverRectangle(config, "annotation.remove"),
		defineBehavior({
			on: "style.toggle",
			guard: ({ snapshot, event }) => {
				let ranges = rectangleRanges(config, snapshot);
				return ranges ? resolveMembers(snapshot, ranges, isActiveStyle(event.style)) : !1;
			},
			actions: [({ event }, { active }) => [raise({
				type: active ? "style.remove" : "style.add",
				style: event.style
			})]]
		}),
		defineBehavior({
			on: "list item.toggle",
			guard: ({ snapshot, event }) => {
				let ranges = rectangleRanges(config, snapshot);
				return ranges ? resolveMembers(snapshot, ranges, isActiveListItem(event.listItem)) : !1;
			},
			actions: [({ event }, { active }) => [raise({
				type: active ? "list item.remove" : "list item.add",
				listItem: event.listItem
			})]]
		}),
		defineBehavior({
			on: "style.add",
			guard: ({ snapshot }) => rectangleTextBlocks(config, snapshot),
			actions: [({ event }, blocks) => blocks.map((block) => raise({
				type: "block.set",
				at: block.path,
				props: { style: event.style }
			}))]
		}),
		defineBehavior({
			on: "style.remove",
			guard: ({ snapshot }) => rectangleTextBlocks(config, snapshot),
			actions: [(_, blocks) => blocks.map((block) => raise({
				type: "block.unset",
				at: block.path,
				props: ["style"]
			}))]
		}),
		defineBehavior({
			on: "list item.add",
			guard: ({ snapshot, event }) => {
				let blocks = rectangleTextBlocks(config, snapshot);
				if (!blocks) return !1;
				let listBlocks = blocks.filter((block) => getPathSubSchema(snapshot, block.path).lists.some((list) => list.name === event.listItem));
				return listBlocks.length > 0 && listBlocks;
			},
			actions: [({ event }, blocks) => blocks.map((block) => raise({
				type: "block.set",
				at: block.path,
				props: {
					level: block.node.level ?? 1,
					listItem: event.listItem
				}
			}))]
		}),
		defineBehavior({
			on: "list item.remove",
			guard: ({ snapshot }) => rectangleTextBlocks(config, snapshot),
			actions: [(_, blocks) => blocks.map((block) => raise({
				type: "block.unset",
				at: block.path,
				props: ["level", "listItem"]
			}))]
		})
	];
}
/**
* Re-raise the event once per member cell. No aggregate is involved: add
* adds and remove removes.
*/
function fanOutOverRectangle(config, on) {
	return defineBehavior({
		on,
		guard: ({ snapshot, event }) => !event.at && spanRanges(config, snapshot),
		actions: [({ event }, ranges) => ranges.map((range) => raise({
			...event,
			at: range
		}))]
	});
}
/**
* Each range paired with whether the formatting is active on it, plus the
* aggregate across all of them, so toggles can decide once and apply
* uniformly. The active state comes from core's own selectors, evaluated
* against each member cell's range.
*/
function resolveMembers(snapshot, ranges, isActive) {
	let members = ranges.map((range) => ({
		range,
		active: isActive({
			...snapshot,
			context: {
				...snapshot.context,
				selection: range
			}
		})
	}));
	return {
		members,
		active: members.every((member) => member.active)
	};
}
/**
* The selected text blocks of every member cell, resolved per member-cell
* range, or `false` when the selection isn't a rectangle. Block-level
* formatting includes empty cells: their blocks are legitimately styleable.
*/
function rectangleTextBlocks(config, snapshot) {
	let ranges = rectangleRanges(config, snapshot);
	if (!ranges) return !1;
	let blocks = ranges.flatMap((range) => getSelectedTextBlocks({
		...snapshot,
		context: {
			...snapshot.context,
			selection: range
		}
	}));
	return blocks.length > 0 && blocks;
}
/**
* Member ranges with content. Empty cells are excluded: there is nothing
* span-level to format in them, and span-level active selectors would read
* the caret's mark state instead of the cell's content.
*/
function spanRanges(config, snapshot) {
	let ranges = rectangleRanges(config, snapshot);
	if (!ranges) return !1;
	let inhabited = ranges.filter((range) => !isEqualSelectionPoints(range.anchor, range.focus));
	return inhabited.length > 0 && inhabited;
}
/**
* The content range of every member cell in the rectangle, or `false` when
* the selection isn't a rectangle.
*/
function rectangleRanges(config, snapshot) {
	let resolved = resolveTableSelection(snapshot, config);
	if (!resolved) return !1;
	let ranges = [];
	for (let cell of memberCells(resolved.tableSelection, resolved.table.node, config)) {
		let anchor = cellStartPoint$1(snapshot, cell.path), focus = cellEndPoint(snapshot, cell.path);
		anchor && focus && ranges.push({
			anchor,
			focus
		});
	}
	return ranges.length > 0 && ranges;
}
function createInsertBehaviors(config) {
	let { isRow, isTable } = createTableGuards(config);
	return [defineBehavior({
		on: "custom.insert.row",
		guard: ({ snapshot, event }) => {
			let enclosingRow = getEnclosingBlock(snapshot, event.at, { match: isRow });
			if (enclosingRow) return {
				row: enclosingRow.node,
				rowPath: enclosingRow.path
			};
			let enclosingTable = getEnclosingBlock(snapshot, event.at, { match: isTable });
			if (!enclosingTable) return !1;
			let edgeRow = event.position === "before" ? tableRows(config, enclosingTable.node).at(0) : tableRows(config, enclosingTable.node).at(-1);
			return edgeRow ? {
				row: edgeRow,
				rowPath: [
					...enclosingTable.path,
					config.rowsField,
					{ _key: edgeRow._key }
				]
			} : !1;
		},
		actions: [({ event }, { row, rowPath }) => {
			let point = {
				path: rowPath,
				offset: 0
			};
			return [raise({
				type: "insert.block",
				block: {
					_type: config.rowType,
					[config.cellsField]: rowCells(config, row).map(() => ({ _type: config.cellType }))
				},
				placement: event.position,
				select: "none",
				at: {
					anchor: point,
					focus: point
				}
			})];
		}]
	}), defineBehavior({
		on: "custom.insert.column",
		guard: ({ snapshot, event }) => {
			let resolved = resolveCell(snapshot, event.at, config);
			if (resolved) {
				let columnIndex = rowCells(config, resolved.row.node).findIndex((cell) => cell._key === resolved.cell.node._key);
				return columnIndex !== -1 && {
					table: resolved.table.node,
					tablePath: resolved.table.path,
					columnIndex
				};
			}
			let enclosingTable = getEnclosingBlock(snapshot, event.at, { match: isTable });
			if (!enclosingTable) return !1;
			let firstRow = tableRows(config, enclosingTable.node).at(0);
			if (!firstRow) return !1;
			let columnIndex = event.position === "before" ? 0 : rowCells(config, firstRow).length - 1;
			return {
				table: enclosingTable.node,
				tablePath: enclosingTable.path,
				columnIndex
			};
		},
		actions: [({ event }, { table, tablePath, columnIndex }) => tableRows(config, table).flatMap((row) => {
			let cellAtColumn = rowCells(config, row).at(columnIndex);
			if (!cellAtColumn) return [];
			let point = {
				path: [
					...tablePath,
					config.rowsField,
					{ _key: row._key },
					config.cellsField,
					{ _key: cellAtColumn._key }
				],
				offset: 0
			};
			return [raise({
				type: "insert.block",
				block: { _type: config.cellType },
				placement: event.position,
				select: "none",
				at: {
					anchor: point,
					focus: point
				}
			})];
		})]
	})];
}
function createMoveBehaviors(config) {
	let { isCell, isRow, isTable } = createTableGuards(config);
	return [defineBehavior({
		on: "custom.move.row",
		guard: ({ snapshot, event }) => {
			let originRow = getEnclosingBlock(snapshot, event.at, { match: isRow });
			if (!originRow) return !1;
			let destinationRow = getEnclosingBlock(snapshot, event.to, { match: isRow });
			if (!destinationRow || originRow.node._key === destinationRow.node._key) return !1;
			let originTable = getParent(snapshot, originRow.path, { match: isTable }), destinationTable = getParent(snapshot, destinationRow.path, { match: isTable });
			return !originTable || !destinationTable || originTable.node._key !== destinationTable.node._key ? !1 : {
				originRowPath: originRow.path,
				destinationRowPath: destinationRow.path,
				savedSelection: snapshot.context.selection
			};
		},
		actions: [(_, { originRowPath, destinationRowPath, savedSelection }) => {
			let actions = [raise({
				type: "move.block",
				at: originRowPath,
				to: destinationRowPath
			})];
			return savedSelection && actions.push(raise({
				type: "select",
				at: savedSelection
			})), actions;
		}]
	}), defineBehavior({
		on: "custom.move.column",
		guard: ({ snapshot, event }) => {
			let originCell = getEnclosingBlock(snapshot, event.at, { match: isCell });
			if (!originCell) return !1;
			let destinationCell = getEnclosingBlock(snapshot, event.to, { match: isCell });
			if (!destinationCell) return !1;
			let originRow = getParent(snapshot, originCell.path, { match: isRow }), destinationRow = getParent(snapshot, destinationCell.path, { match: isRow });
			if (!originRow || !destinationRow) return !1;
			let originTable = getParent(snapshot, originRow.path, { match: isTable }), destinationTable = getParent(snapshot, destinationRow.path, { match: isTable });
			if (!originTable || !destinationTable || originTable.node._key !== destinationTable.node._key) return !1;
			let originIndex = rowCells(config, originRow.node).findIndex((cell) => cell._key === originCell.node._key), destinationIndex = rowCells(config, destinationRow.node).findIndex((cell) => cell._key === destinationCell.node._key);
			return originIndex === -1 || destinationIndex === -1 || originIndex === destinationIndex ? !1 : {
				table: originTable.node,
				tablePath: originTable.path,
				originIndex,
				destinationIndex,
				savedSelection: snapshot.context.selection
			};
		},
		actions: [(_, { table, tablePath, originIndex, destinationIndex, savedSelection }) => {
			let actions = tableRows(config, table).flatMap((row) => {
				let originCell = rowCells(config, row).at(originIndex), destinationCell = rowCells(config, row).at(destinationIndex);
				if (!originCell || !destinationCell) return [];
				let rowPath = [
					...tablePath,
					config.rowsField,
					{ _key: row._key }
				];
				return [raise({
					type: "move.block",
					at: [
						...rowPath,
						config.cellsField,
						{ _key: originCell._key }
					],
					to: [
						...rowPath,
						config.cellsField,
						{ _key: destinationCell._key }
					]
				})];
			});
			return savedSelection && actions.push(raise({
				type: "select",
				at: savedSelection
			})), actions;
		}]
	})];
}
var tab = createKeyboardShortcut({ default: [{
	key: "Tab",
	alt: !1,
	ctrl: !1,
	meta: !1,
	shift: !1
}] });
var shiftTab = createKeyboardShortcut({ default: [{
	key: "Tab",
	alt: !1,
	ctrl: !1,
	meta: !1,
	shift: !0
}] });
var arrowDown = createKeyboardShortcut({ default: [{
	key: "ArrowDown",
	alt: !1,
	ctrl: !1,
	meta: !1,
	shift: !1
}] });
var arrowUp = createKeyboardShortcut({ default: [{
	key: "ArrowUp",
	alt: !1,
	ctrl: !1,
	meta: !1,
	shift: !1
}] });
function createNavBehaviors(config) {
	return [
		defineBehavior({
			on: "keyboard.keydown",
			guard: ({ snapshot, event }) => {
				if (!tab.guard(event.originEvent) || getFocusTextBlock(snapshot)?.node.listItem !== void 0) return !1;
				let position = resolveFocusCell(config, snapshot);
				if (!position) return !1;
				let cells = getChildren(snapshot, position.row.path), nextRow = getSibling(snapshot, position.row.path, { direction: "next" }), target = cells[indexOf(cells, position.cell) + 1] ?? (nextRow && getFirstChild(snapshot, nextRow.path)), at = target && cellStart(snapshot, target.path);
				return at ? { at } : !1;
			},
			actions: [(_, { at }) => [raise({
				type: "select",
				at
			})]]
		}),
		defineBehavior({
			on: "keyboard.keydown",
			guard: ({ snapshot, event }) => {
				if (!shiftTab.guard(event.originEvent) || getFocusTextBlock(snapshot)?.node.listItem !== void 0) return !1;
				let position = resolveFocusCell(config, snapshot);
				if (!position) return !1;
				let cells = getChildren(snapshot, position.row.path), columnIndex = indexOf(cells, position.cell), previousRow = getSibling(snapshot, position.row.path, { direction: "previous" }), target = (columnIndex > 0 ? cells[columnIndex - 1] : void 0) ?? (previousRow && getLastChild(snapshot, previousRow.path)), at = target && cellStart(snapshot, target.path);
				return at ? { at } : !1;
			},
			actions: [(_, { at }) => [raise({
				type: "select",
				at
			})]]
		}),
		defineBehavior({
			on: "keyboard.keydown",
			guard: ({ snapshot, event, dom }) => {
				if (!arrowDown.guard(event.originEvent) || getFocusBlockObject(snapshot)) return !1;
				let position = resolveFocusCell(config, snapshot);
				if (!position || !focusAtCellEdge(snapshot, position.cell.path, "last") || !focusOnVisualEdge(snapshot, dom, "last")) return !1;
				let rowBelow = getSibling(snapshot, position.row.path, { direction: "next" });
				if (!rowBelow) {
					let siblingBelow = getSibling(snapshot, position.table.path, { direction: "next" });
					if (siblingBelow) {
						let at = blockEntrySelection(snapshot, dom, siblingBelow, "first");
						return at ? { at } : !1;
					}
					return { escapeTablePath: position.table.path };
				}
				let target = sameColumnCell(snapshot, position.cell, position.row, rowBelow), at = target && cellEntrySelection(config, snapshot, dom, target.path, "first");
				return at ? { at } : !1;
			},
			actions: [({ snapshot }, result) => "at" in result ? [raise({
				type: "select",
				at: result.at
			})] : [escapeTableAction(snapshot, result.escapeTablePath, "after")]]
		}),
		defineBehavior({
			on: "keyboard.keydown",
			guard: ({ snapshot, event, dom }) => {
				if (!arrowUp.guard(event.originEvent) || getFocusBlockObject(snapshot)) return !1;
				let position = resolveFocusCell(config, snapshot);
				if (!position || !focusAtCellEdge(snapshot, position.cell.path, "first") || !focusOnVisualEdge(snapshot, dom, "first")) return !1;
				let rowAbove = getSibling(snapshot, position.row.path, { direction: "previous" });
				if (!rowAbove) {
					let siblingAbove = getSibling(snapshot, position.table.path, { direction: "previous" });
					if (siblingAbove) {
						let at = blockEntrySelection(snapshot, dom, siblingAbove, "last");
						return at ? { at } : !1;
					}
					return { escapeTablePath: position.table.path };
				}
				let target = sameColumnCell(snapshot, position.cell, position.row, rowAbove), at = target && cellEntrySelection(config, snapshot, dom, target.path, "last");
				return at ? { at } : !1;
			},
			actions: [({ snapshot }, result) => "at" in result ? [raise({
				type: "select",
				at: result.at
			})] : [escapeTableAction(snapshot, result.escapeTablePath, "before")]]
		})
	];
}
/**
* Insert an empty text block beyond the table and move the caret into it.
* Arrow navigation at a table edge with no sibling to land in would
* otherwise trap the caret.
*/
function escapeTableAction(snapshot, tablePath, placement) {
	return raise({
		type: "insert.block",
		block: { _type: snapshot.context.schema.block.name },
		placement,
		at: {
			anchor: {
				path: tablePath,
				offset: 0
			},
			focus: {
				path: tablePath,
				offset: 0
			}
		},
		select: "start"
	});
}
/**
* The table cell the collapsed selection focus sits in, with its enclosing row
* and table. Returns `undefined` when the focus isn't inside a cell.
*/
function resolveFocusCell(config, snapshot) {
	let selection = snapshot.context.selection;
	if (selection && isSelectionCollapsed(snapshot)) return resolveCell(snapshot, selection.focus.path, config);
}
/** A collapsed selection at the start of the cell's first block. */
function cellStart(snapshot, cellPath) {
	let point = cellStartPoint$1(snapshot, cellPath);
	return point && {
		anchor: point,
		focus: point
	};
}
/** A collapsed selection at the end of the cell's last block. */
function cellEnd(snapshot, cellPath) {
	let point = cellEndPoint(snapshot, cellPath);
	return point && {
		anchor: point,
		focus: point
	};
}
/**
* A collapsed selection in the cell, at the caret's current x where possible:
* hit-tests the caret's x on the cell's first (or last) line and uses the
* resolved point when it lands inside the cell. Falls back to the start (or
* end) of the cell, e.g. when the cell is narrower than the caret's x.
*/
function cellEntrySelection(config, snapshot, dom, cellPath, edge) {
	let fallback = edge === "first" ? cellStart(snapshot, cellPath) : cellEnd(snapshot, cellPath);
	if (!fallback) return;
	let caretRect = dom.getSelectionRect(snapshot), entryLineRect = dom.getSelectionRect({
		...snapshot,
		context: {
			...snapshot.context,
			selection: fallback
		}
	});
	if (!caretRect || !entryLineRect) return fallback;
	let point = dom.getPointAtCoordinates({
		x: caretRect.left,
		y: entryLineRect.top + entryLineRect.height / 2
	}), resolved = point && resolveCell(snapshot, point.path, config);
	return !resolved || !isEqualPaths(resolved.cell.path, cellPath) ? fallback : {
		anchor: point,
		focus: point
	};
}
/**
* A collapsed selection in a sibling block outside the table, at the
* caret's current x where possible, the same hit-testing idiom as
* `cellEntrySelection`. Falls back to the block's edge point, e.g. when
* the rects cannot be measured.
*/
function blockEntrySelection(snapshot, dom, sibling, edge) {
	let block = {
		node: sibling.node,
		path: sibling.path
	}, edgePoint = edge === "first" ? getBlockStartPoint({
		context: snapshot.context,
		block
	}) : getBlockEndPoint({
		context: snapshot.context,
		block
	}), fallback = {
		anchor: edgePoint,
		focus: edgePoint
	}, caretRect = dom.getSelectionRect(snapshot), entryLineRect = dom.getSelectionRect({
		...snapshot,
		context: {
			...snapshot.context,
			selection: fallback
		}
	});
	if (!caretRect || !entryLineRect) return fallback;
	let point = dom.getPointAtCoordinates({
		x: caretRect.left,
		y: entryLineRect.top + entryLineRect.height / 2
	}), pointRootSegment = point?.path[0], blockRootSegment = block.path[0];
	return !point || pointRootSegment === void 0 || blockRootSegment === void 0 || !isEqualPaths([pointRootSegment], [blockRootSegment]) ? fallback : {
		anchor: point,
		focus: point
	};
}
/** Whether the focus sits in the cell's first (or last) block. */
function focusAtCellEdge(snapshot, cellPath, edge) {
	let selection = snapshot.context.selection;
	if (!selection) return !1;
	let focusBlock = getEnclosingBlock(snapshot, selection.focus.path), edgeBlock = edge === "first" ? getFirstChild(snapshot, cellPath) : getLastChild(snapshot, cellPath);
	return !!focusBlock && !!edgeBlock && isEqualPaths(focusBlock.path, edgeBlock.path);
}
/**
* Whether the caret sits on the first (or last) visual line of its block. The
* caret's client rect and the block edge point's rect share a vertical band
* when they render on the same line. Returns `false` when either rect can't be
* measured, e.g. the selection isn't currently rendered.
*/
function focusOnVisualEdge(snapshot, dom, edge) {
	let selection = snapshot.context.selection;
	if (!selection) return !1;
	let focusBlock = getEnclosingBlock(snapshot, selection.focus.path);
	if (!focusBlock) return !1;
	let edgePoint = edge === "first" ? getBlockStartPoint({
		context: snapshot.context,
		block: focusBlock
	}) : getBlockEndPoint({
		context: snapshot.context,
		block: focusBlock
	}), caretRect = dom.getSelectionRect(snapshot), edgeRect = dom.getSelectionRect({
		...snapshot,
		context: {
			...snapshot.context,
			selection: {
				anchor: edgePoint,
				focus: edgePoint
			}
		}
	});
	return !!caretRect && !!edgeRect && sameLine(caretRect, edgeRect);
}
/** The row `offset` positions above (-1) or below (+1) `row` in `table`. */
/** The cell in `neighborRow` sharing `cell`'s column, clamped to the row width. */
function sameColumnCell(snapshot, cell, row, neighborRow) {
	let columnIndex = indexOf(getChildren(snapshot, row.path), cell), cells = getChildren(snapshot, neighborRow.path);
	return cells[Math.min(columnIndex, cells.length - 1)];
}
/** Whether two client rects share a vertical band, i.e. render on one line. */
function sameLine(first, second) {
	return withinBand(first, second) && withinBand(second, first);
}
function withinBand(rect, compareRect) {
	let middle = (compareRect.top + compareRect.bottom) / 2;
	return rect.top <= middle && rect.bottom >= middle;
}
/** The index of `entry` among `entries`. */
function indexOf(entries, entry) {
	return entries.findIndex((candidate) => isEqualPaths(candidate.path, entry.path));
}
/**
* Pasting a table fragment into a table distributes it cell-per-cell from
* the anchor (the target rectangle's top-left, or the caret's cell), the
* spreadsheet convention, instead of dropping the whole fragment into one
* cell. A larger target rectangle only provides the anchor; a fragment
* extending past the table's edges grows rows and columns, padding
* off-fragment positions with empty cells. Non-table fragments fall through
* to the editor's paste handling, which replaces the rectangle through the
* `delete` decomposition.
*/
function createPasteBehaviors(config) {
	return [defineBehavior({
		on: "clipboard.paste",
		guard: ({ snapshot, event }) => {
			let fragment = tableFragment(config, snapshot, event.originEvent.dataTransfer);
			if (!fragment) return !1;
			let anchor = resolveAnchorCell(config, snapshot);
			return anchor ? planDistribution(config, snapshot, fragment, anchor) : !1;
		},
		actions: [(_, { replacements, cellAppends, rowAppends, selection }) => [
			...cellAppends.map((append) => raise({
				type: "insert",
				at: append.afterCellPath,
				value: append.cell,
				position: "after"
			})),
			...rowAppends.map((append) => raise({
				type: "insert",
				at: append.afterRowPath,
				value: append.row,
				position: "after"
			})),
			...replacements.flatMap((replacement) => {
				let lastOriginalKey = replacement.originalBlockKeys[replacement.originalBlockKeys.length - 1];
				return lastOriginalKey === void 0 ? [] : [...replacement.blocks.map((block, index) => raise({
					type: "insert",
					at: [
						...replacement.cellPath,
						config.valueField,
						{ _key: index === 0 ? lastOriginalKey : replacement.blocks[index - 1]?._key }
					],
					value: block,
					position: "after"
				})), ...replacement.originalBlockKeys.map((blockKey) => raise({
					type: "unset",
					at: [
						...replacement.cellPath,
						config.valueField,
						{ _key: blockKey }
					]
				}))];
			}),
			raise({
				type: "select",
				at: selection
			})
		]]
	})];
}
function planDistribution(config, snapshot, fragment, anchor) {
	let keyGenerator = snapshot.context.keyGenerator, fragmentRows = tableRows(config, fragment), anchorRows = tableRows(config, anchor.table), fragmentColCount = Math.max(...fragmentRows.map((row) => rowCells(config, row).length)), tableColCount = Math.max(...anchorRows.map((row) => rowCells(config, row).length)), grownColCount = Math.max(tableColCount, anchor.colIndex + fragmentColCount), grownRowCount = Math.max(anchorRows.length, anchor.rowIndex + fragmentRows.length), firstRow = anchorRows[0], firstCell = firstRow ? rowCells(config, firstRow)[0] : void 0;
	if (!firstRow || !firstCell) return !1;
	let cellSchema = getPathSubSchema(snapshot, cellPathFor(config, anchor.tablePath, firstRow._key, firstCell._key)), allowedTypes = /* @__PURE__ */ new Set([cellSchema.block.name, ...cellSchema.blockObjects.map((blockObject) => blockObject.name)]), contentAt = (rowIndex, colIndex) => {
		let fragmentRow = fragmentRows[rowIndex - anchor.rowIndex], fragmentCell = fragmentRow ? rowCells(config, fragmentRow)[colIndex - anchor.colIndex] : void 0;
		if (!fragmentCell) return;
		let blocks = cellValue(config, fragmentCell).filter((block) => allowedTypes.has(block._type));
		return blocks.length > 0 ? {
			...fragmentCell,
			[config.valueField]: blocks
		} : void 0;
	}, replacements = [], cellAppends = [], rowAppends = [], contentTargets = [], buildCell = (fragmentCell) => ({
		_type: config.cellType,
		_key: keyGenerator(),
		[config.valueField]: fragmentCell ? rekeyBlocks(keyGenerator, cellValue(config, fragmentCell)) : [emptyBlock(keyGenerator)]
	}), previousRowKey = anchorRows[anchorRows.length - 1]?._key;
	if (previousRowKey === void 0) return !1;
	for (let rowIndex = 0; rowIndex < grownRowCount; rowIndex++) {
		let existingRow = anchorRows[rowIndex];
		if (!existingRow) {
			let newCells = [], row = {
				_type: config.rowType,
				_key: keyGenerator(),
				[config.cellsField]: newCells
			};
			for (let colIndex = 0; colIndex < grownColCount; colIndex++) {
				let fragmentCell = contentAt(rowIndex, colIndex), cellNode = buildCell(fragmentCell);
				newCells.push(cellNode), fragmentCell && contentTargets.push({
					cellPath: cellPathFor(config, anchor.tablePath, row._key, cellNode._key),
					blocks: cellValue(config, cellNode)
				});
			}
			rowAppends.push({
				afterRowPath: [
					...anchor.tablePath,
					config.rowsField,
					{ _key: previousRowKey }
				],
				row
			}), previousRowKey = row._key;
			continue;
		}
		let existingCells = rowCells(config, existingRow), previousCellKey = existingCells[existingCells.length - 1]?._key;
		for (let colIndex = 0; colIndex < grownColCount; colIndex++) {
			let fragmentCell = contentAt(rowIndex, colIndex), existingCell = existingCells[colIndex];
			if (existingCell) {
				if (fragmentCell) {
					let blocks = rekeyBlocks(keyGenerator, cellValue(config, fragmentCell)), cellPath = cellPathFor(config, anchor.tablePath, existingRow._key, existingCell._key);
					replacements.push({
						cellPath,
						originalBlockKeys: cellValue(config, existingCell).map((block) => block._key),
						blocks
					}), contentTargets.push({
						cellPath,
						blocks
					});
				}
				continue;
			}
			if (previousCellKey === void 0) return !1;
			let cellNode = buildCell(fragmentCell);
			cellAppends.push({
				afterCellPath: [
					...anchor.tablePath,
					config.rowsField,
					{ _key: existingRow._key },
					config.cellsField,
					{ _key: previousCellKey }
				],
				cell: cellNode
			}), previousCellKey = cellNode._key, fragmentCell && contentTargets.push({
				cellPath: cellPathFor(config, anchor.tablePath, existingRow._key, cellNode._key),
				blocks: cellValue(config, cellNode)
			});
		}
	}
	let selection = pastedSelection(config, snapshot.context, contentTargets);
	return selection ? {
		replacements,
		cellAppends,
		rowAppends,
		selection
	} : !1;
}
function cellPathFor(config, tablePath, rowKey, cellKey) {
	return [
		...tablePath,
		config.rowsField,
		{ _key: rowKey },
		config.cellsField,
		{ _key: cellKey }
	];
}
function emptyBlock(keyGenerator) {
	return {
		_type: "block",
		_key: keyGenerator(),
		style: "normal",
		markDefs: [],
		children: [{
			_type: "span",
			_key: keyGenerator(),
			text: "",
			marks: []
		}]
	};
}
/**
* The single table block in the clipboard's Portable Text data, or
* `undefined` when the clipboard carries anything else. The data goes
* through the same converter the editor's own paste uses, which validates
* the fragment against this editor's schema, down into the cells' blocks.
* The parser preserves existing keys, so re-keying stays a separate step.
*/
function tableFragment(config, snapshot, dataTransfer) {
	let data = dataTransfer.getData("application/x-portable-text");
	if (!data) return;
	let converter = snapshot.context.converters.find((candidate) => candidate.mimeType === "application/x-portable-text");
	if (!converter) return;
	let result = converter.deserialize({
		snapshot,
		event: {
			type: "deserialize",
			data
		}
	});
	if (result.type !== "deserialization.success") return;
	let blocks = result.data;
	if (!Array.isArray(blocks) || blocks.length !== 1) return;
	let block = blocks[0], { isTable } = createTableGuards(config);
	if (!isTable(block)) return;
	let blockRows = tableRows(config, block);
	return blockRows.length > 0 && blockRows.every((row) => {
		let cells = rowCells(config, row);
		return cells.length > 0 && cells.every((cellNode) => Array.isArray(cellValue(config, cellNode)));
	}) ? block : void 0;
}
/**
* The cell the distribution starts from: the target rectangle's top-left,
* or the caret's cell.
*/
function resolveAnchorCell(config, snapshot) {
	let tableSelection = getTableSelection(snapshot, config);
	if (tableSelection) {
		let anchorCell = resolveCell(snapshot, snapshot.context.selection?.anchor.path ?? [], config);
		return anchorCell ? {
			table: anchorCell.table.node,
			tablePath: anchorCell.table.path,
			rowIndex: tableSelection.rowRange[0],
			colIndex: tableSelection.colRange[0]
		} : void 0;
	}
	if (!isSelectionCollapsed(snapshot)) return;
	let caretCell = resolveCell(snapshot, snapshot.context.selection?.focus.path ?? [], config);
	if (!caretCell) return;
	let rowIndex = tableRows(config, caretCell.table.node).findIndex((row) => row._key === caretCell.row.node._key), colIndex = rowCells(config, caretCell.row.node).findIndex((cellNode) => cellNode._key === caretCell.cell.node._key);
	if (rowIndex !== -1 && colIndex !== -1) return {
		table: caretCell.table.node,
		tablePath: caretCell.table.path,
		rowIndex,
		colIndex
	};
}
/**
* Deep-copy blocks with fresh keys, remapping span marks that reference
* re-keyed markDefs. Pasting a column next to itself must not duplicate
* keys; the deserializing parser preserves keys, so this cannot be
* delegated to it.
*/
function rekeyBlocks(keyGenerator, blocks) {
	return blocks.map((block) => {
		let blockKey = keyGenerator();
		if (!Array.isArray(block.children)) return {
			...block,
			_key: blockKey
		};
		let markDefKeys = /* @__PURE__ */ new Map(), markDefs = (Array.isArray(block.markDefs) ? block.markDefs : []).map((markDef) => {
			let markDefKey = keyGenerator();
			return markDefKeys.set(markDef._key, markDefKey), {
				...markDef,
				_key: markDefKey
			};
		}), children = block.children.map((child) => ({
			...child,
			_key: keyGenerator(),
			...Array.isArray(child.marks) ? { marks: child.marks.map((mark) => markDefKeys.get(mark) ?? mark) } : {}
		}));
		return {
			...block,
			_key: blockKey,
			markDefs,
			children
		};
	});
}
/** An expanded selection spanning the pasted cells leaf-to-leaf. */
function pastedSelection(config, context, targets) {
	let first = targets.find((target) => target.blocks.length > 0), last = [...targets].reverse().find((target) => target.blocks.length > 0);
	if (!first || !last) return;
	let firstBlock = first.blocks[0], lastBlock = last.blocks[last.blocks.length - 1];
	return {
		anchor: getBlockStartPoint({
			context,
			block: {
				node: firstBlock,
				path: [
					...first.cellPath,
					config.valueField,
					{ _key: firstBlock._key }
				]
			}
		}),
		focus: getBlockEndPoint({
			context,
			block: {
				node: lastBlock,
				path: [
					...last.cellPath,
					config.valueField,
					{ _key: lastBlock._key }
				]
			}
		})
	};
}
/**
* Clamps selections that stray into the table's chrome band. During a drag
* the browser maps the pointer to the nearest document position
* continuously, and the gutters, handle overhangs, and lane padding resolve
* to container-level points on the table, so a text drag inside a cell
* leaps to a table-spanning selection the moment the pointer crosses the
* chrome. The pathological shape is precise: the anchor resolves inside a
* cell while the focus resolves inside the same table but inside no cell.
*
* The clamp re-addresses instead of suppressing: keep the previous focus
* when it lives in the same table (the selection freezes over chrome and
* resumes in the next cell), otherwise fall back to the anchor cell's edge
* in the drag's direction. The re-raised focus is always a cell-resident
* point, so the re-raise cannot re-match the guard.
*/
function createSelectBehaviors(config) {
	let { isCell, isTable } = createTableGuards(config);
	return [defineBehavior({
		on: "select",
		guard: ({ snapshot, event }) => {
			if (!event.at) return !1;
			let anchorCell = getEnclosingBlock(snapshot, event.at.anchor.path, { match: isCell });
			if (!anchorCell || getEnclosingBlock(snapshot, event.at.focus.path, { match: isCell })) return !1;
			let focusTable = getEnclosingBlock(snapshot, event.at.focus.path, { match: isTable }), anchorTable = getEnclosingBlock(snapshot, anchorCell.path, { match: isTable });
			if (!focusTable || !anchorTable || !isEqualPaths(focusTable.path, anchorTable.path)) return !1;
			let previousFocus = snapshot.context.selection?.focus, previousFocusCell = previousFocus ? getEnclosingBlock(snapshot, previousFocus.path, { match: isCell }) : void 0, previousFocusTable = previousFocusCell ? getEnclosingBlock(snapshot, previousFocusCell.path, { match: isTable }) : void 0, clampedFocus = previousFocus && previousFocusTable && isEqualPaths(previousFocusTable.path, anchorTable.path) ? previousFocus : event.at.backward ? cellStartPoint$1(snapshot, anchorCell.path) : cellEndPoint(snapshot, anchorCell.path);
			return clampedFocus ? {
				anchor: event.at.anchor,
				focus: clampedFocus,
				backward: comparePoints(snapshot, clampedFocus, event.at.anchor) === -1
			} : !1;
		},
		actions: [(_, at) => [raise({
			type: "select",
			at
		})]]
	})];
}
/**
* Copying or cutting a rectangular cell selection must serialize the
* rectangle, not the linear fragment between its corners, which covers
* cells outside a column selection by construction. The interception calls
* the same converter core would call, but against a snapshot whose value is
* a synthetic table sliced to the rectangle and whose selection spans it
* leaf-to-leaf, the same snapshot-override idiom core's own `serialize.data`
* behavior uses for drag origins. The rectangle clear on cut comes from the
* `delete` that `clipboard.cut` raises after `serialize`.
*/
function createSerializeBehaviors(config) {
	return [defineBehavior({
		on: "serialize.data",
		guard: ({ snapshot, event }) => {
			if (event.originEvent.type !== "clipboard.copy" && event.originEvent.type !== "clipboard.cut") return !1;
			let resolved = resolveTableSelection(snapshot, config);
			if (!resolved) return !1;
			let converter = snapshot.context.converters.find((candidate) => candidate.mimeType === event.mimeType);
			if (!converter) return !1;
			let rectangle = sliceTable(config, resolved.table.node, resolved.tableSelection);
			if (event.mimeType === "text/plain") return {
				type: "serialization.success",
				data: tableToTsv(config, rectangle),
				mimeType: "text/plain",
				originEvent: event.originEvent.type
			};
			let rectangleRows = tableRows(config, rectangle), firstRow = rectangleRows[0], lastRow = rectangleRows[rectangleRows.length - 1], firstCell = firstRow ? rowCells(config, firstRow)[0] : void 0, lastCells = lastRow ? rowCells(config, lastRow) : [], lastCell = lastCells[lastCells.length - 1];
			if (!firstRow || !lastRow || !firstCell || !lastCell) return !1;
			let doctoredSnapshot = {
				...snapshot,
				context: {
					...snapshot.context,
					value: [rectangle]
				}
			}, anchor = cellStartPoint$1(doctoredSnapshot, cellPath(config, rectangle, firstRow, firstCell)), focus = cellEndPoint(doctoredSnapshot, cellPath(config, rectangle, lastRow, lastCell));
			return !anchor || !focus ? !1 : converter.serialize({
				snapshot: {
					...doctoredSnapshot,
					context: {
						...doctoredSnapshot.context,
						selection: {
							anchor,
							focus
						}
					}
				},
				event: {
					type: "serialize",
					originEvent: event.originEvent.type
				}
			});
		},
		actions: [({ event }, serialization) => [raise({
			...serialization,
			originEvent: event.originEvent
		})]]
	})];
}
function sliceTable(config, table, tableSelection) {
	let [rowStart, rowEnd] = tableSelection.rowRange, [colStart, colEnd] = tableSelection.colRange, slicedRows = tableRows(config, table).slice(rowStart, rowEnd + 1).map((row) => ({
		...row,
		[config.cellsField]: rowCells(config, row).slice(colStart, colEnd + 1)
	})), sliced = {
		...table,
		[config.rowsField]: slicedRows
	};
	return typeof table.headerRows == "number" && (sliced.headerRows = rowStart === 0 ? Math.min(table.headerRows, slicedRows.length) : 0), sliced;
}
function tableToTsv(config, table) {
	return tableRows(config, table).map((row) => rowCells(config, row).map((cell) => cellText(config, cell)).join("	")).join("\n");
}
function cellText(config, cell) {
	return cellValue(config, cell).map((block) => "children" in block && Array.isArray(block.children) ? block.children.map((child) => typeof child.text == "string" ? child.text : "").join("") : "").join(" ").replace(/[\t\n]/g, " ");
}
function cellPath(config, table, row, cell) {
	return [
		{ _key: table._key },
		config.rowsField,
		{ _key: row._key },
		config.cellsField,
		{ _key: cell._key }
	];
}
function selectionTouches(selection, paths) {
	return selection ? paths.some((path) => pathContains(path, selection.anchor.path) || pathContains(path, selection.focus.path)) : !1;
}
function createUnsetBehaviors(config) {
	let { isCell, isRow, isTable } = createTableGuards(config);
	return [
		defineBehavior({
			on: "custom.unset.row",
			guard: ({ snapshot, event }) => {
				let enclosingRow = getEnclosingBlock(snapshot, event.at, { match: isRow });
				if (!enclosingRow) return !1;
				let table = getParent(snapshot, enclosingRow.path, { match: isTable });
				if (!table) return !1;
				let rows = tableRows(config, table.node), rowIndex = rows.findIndex((row) => row._key === enclosingRow.node._key);
				if (rowIndex === -1) return !1;
				let neighborRow = rows[rowIndex + 1] ?? rows[rowIndex - 1];
				if (!neighborRow) return !1;
				let enclosingCell = getEnclosingBlock(snapshot, event.at, { match: isCell }), columnIndex = enclosingCell ? rowCells(config, enclosingRow.node).findIndex((cell) => cell._key === enclosingCell.node._key) : 0, safeColumnIndex = Math.min(Math.max(columnIndex, 0), rowCells(config, neighborRow).length - 1), neighborCell = rowCells(config, neighborRow).at(safeColumnIndex);
				if (!neighborCell) return !1;
				let neighborCellPath = [
					...table.path,
					config.rowsField,
					{ _key: neighborRow._key },
					config.cellsField,
					{ _key: neighborCell._key }
				];
				return {
					rowPath: enclosingRow.path,
					columnIndex: safeColumnIndex,
					neighborCellPath
				};
			},
			actions: [({ snapshot }, { rowPath, neighborCellPath }) => {
				let actions = [raise({
					type: "unset",
					at: rowPath
				})];
				if (selectionTouches(snapshot.context.selection, [rowPath])) {
					let leaf = getLeaf(snapshot, neighborCellPath, { edge: "start" });
					if (leaf) {
						let point = {
							path: leaf.path,
							offset: 0
						};
						actions.push(raise({
							type: "select",
							at: {
								anchor: point,
								focus: point
							}
						}));
					}
				}
				return actions;
			}]
		}),
		defineBehavior({
			on: "custom.unset.column",
			guard: ({ snapshot, event }) => {
				let enclosingCell = getEnclosingBlock(snapshot, event.at, { match: isCell });
				if (!enclosingCell) return !1;
				let enclosingRow = getParent(snapshot, enclosingCell.path, { match: isRow });
				if (!enclosingRow) return !1;
				let columnIndex = rowCells(config, enclosingRow.node).findIndex((cell) => cell._key === enclosingCell.node._key);
				if (columnIndex === -1) return !1;
				let table = getParent(snapshot, enclosingRow.path, { match: isTable });
				if (!table || rowCells(config, enclosingRow.node).length <= 1) return !1;
				let neighborColumnIndex = columnIndex + 1 < rowCells(config, enclosingRow.node).length ? columnIndex + 1 : columnIndex - 1, neighborCell = rowCells(config, enclosingRow.node).at(neighborColumnIndex);
				if (!neighborCell) return !1;
				let neighborCellPath = [
					...enclosingRow.path,
					config.cellsField,
					{ _key: neighborCell._key }
				];
				return {
					cellPaths: tableRows(config, table.node).flatMap((row) => {
						let cellAtColumn = rowCells(config, row).at(columnIndex);
						return cellAtColumn ? [[
							...table.path,
							config.rowsField,
							{ _key: row._key },
							config.cellsField,
							{ _key: cellAtColumn._key }
						]] : [];
					}),
					neighborCellPath
				};
			},
			actions: [({ snapshot }, { cellPaths, neighborCellPath }) => {
				let actions = cellPaths.map((cellPath) => raise({
					type: "unset",
					at: cellPath
				}));
				if (selectionTouches(snapshot.context.selection, cellPaths)) {
					let leaf = getLeaf(snapshot, neighborCellPath, { edge: "start" });
					if (leaf) {
						let point = {
							path: leaf.path,
							offset: 0
						};
						actions.push(raise({
							type: "select",
							at: {
								anchor: point,
								focus: point
							}
						}));
					}
				}
				return actions;
			}]
		}),
		defineBehavior({
			on: "custom.unset.table",
			guard: ({ snapshot, event }) => {
				let enclosingTable = getEnclosingBlock(snapshot, event.at, { match: isTable });
				if (!enclosingTable) return !1;
				let nextSibling = getSibling(snapshot, enclosingTable.path, { direction: "next" }), previousSibling = getSibling(snapshot, enclosingTable.path, { direction: "previous" });
				return {
					tablePath: enclosingTable.path,
					neighborBlockPath: nextSibling?.path ?? previousSibling?.path
				};
			},
			actions: [({ snapshot }, { tablePath, neighborBlockPath }) => {
				let actions = [raise({
					type: "unset",
					at: tablePath
				})];
				if (neighborBlockPath && selectionTouches(snapshot.context.selection, [tablePath])) {
					let leaf = getLeaf(snapshot, neighborBlockPath, { edge: "start" });
					if (leaf) {
						let point = {
							path: leaf.path,
							offset: 0
						};
						actions.push(raise({
							type: "select",
							at: {
								anchor: point,
								focus: point
							}
						}));
					}
				}
				return actions;
			}]
		})
	];
}
/**
* Builds a table definition over role-keyed container definitions. The
* consumer owns each definition (type name, array field, render, and the
* cell's `of`); the plugin owns the nesting, grafting `table.of → row.of →
* cell` itself, because every behavior and the clipboard format depend
* on the three-level shape. An `of` on the table or row
* definition draws a warning instead of being honored.
*
* No argument yields the canonical definition: `table`/`row`/`cell` type
* names, `rows`/`cells`/`value` array fields, and bare
* `<table>`/`<tr>`/`<td>` renders.
*
* @public
*/
function defineTable(options = {}) {
	let containers = options.containers ?? {}, table = withFallbackRender(containers.table ?? canonicalTableContainer, bareTableRender), row = withFallbackRender(containers.row ?? canonicalRowContainer, bareRowRender), cell = withFallbackRender(containers.cell ?? canonicalCellContainer, bareCellRender);
	for (let [role, definition] of [["table", table], ["row", row]]) definition.of && console.warn(`[@portabletext/plugin-table] The ${role} definition ('${definition.type}') declares an \`of\`, which \`defineTable\` owns: the nesting is grafted as table.of → row.of → cell. The declared \`of\` is ignored. Cell-scoped node definitions belong on the cell definition's \`of\`.`);
	let config = {
		tableType: table.type,
		rowsField: table.arrayField,
		rowType: row.type,
		cellsField: row.arrayField,
		cellType: cell.type,
		valueField: cell.arrayField
	};
	registerTableConfig(config);
	let graftedTable = {
		...table,
		of: [{
			...row,
			of: [cell]
		}]
	}, behaviors = createTableBehaviors(config);
	function Plugin() {
		let $ = (0, import_compiler_runtime.c)(1), t0;
		return $[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NodePlugin, { nodes: [graftedTable] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BehaviorPlugin, { behaviors })] }), $[0] = t0) : t0 = $[0], t0;
	}
	return {
		Plugin,
		behaviors,
		createBlock: ({ rows = 3, columns = 3, headerRows } = {}) => ({
			_type: config.tableType,
			...headerRows === void 0 ? {} : { headerRows },
			[config.rowsField]: Array.from({ length: rows }, () => ({
				_type: config.rowType,
				[config.cellsField]: Array.from({ length: columns }, () => ({
					_type: config.cellType,
					[config.valueField]: [{
						_type: "block",
						style: "normal",
						markDefs: [],
						children: [{
							_type: "span",
							text: "",
							marks: []
						}]
					}]
				}))
			}))
		}),
		getTableSelection: (snapshot) => getTableSelection(snapshot, config),
		...createTableGuards(config)
	};
}
function createTableBehaviors(config) {
	return [
		...createInsertBehaviors(config),
		...createUnsetBehaviors(config),
		...createMoveBehaviors(config),
		...createDeleteBehaviors(config),
		...createNavBehaviors(config),
		...createSelectBehaviors(config),
		...createFormatBehaviors(config),
		...createSerializeBehaviors(config),
		...createPasteBehaviors(config)
	];
}
var bareTableRender = ({ attributes, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
	...attributes,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children })
});
var bareRowRender = ({ attributes, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	...attributes,
	children
});
var bareCellRender = ({ attributes, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	...attributes,
	children
});
var canonicalTableContainer = defineContainer({
	type: "table",
	arrayField: "rows"
});
var canonicalRowContainer = defineContainer({
	type: "row",
	arrayField: "cells"
});
var canonicalCellContainer = defineContainer({
	type: "cell",
	arrayField: "value"
});
function withFallbackRender(definition, fallback) {
	return definition.render ? definition : {
		...definition,
		render: fallback
	};
}
//#endregion
//#region node_modules/@portabletext/plugin-table/dist/ui/index.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var BLUE = "var(--pt-plugin-table-accent)";
var BORDER = "var(--pt-plugin-table-border)";
var HEADER_BG = "var(--pt-plugin-table-header-bg)";
var HEADER_WEIGHT = "var(--pt-plugin-table-header-weight, 600)";
var SELECTED_BG = "var(--pt-plugin-table-selected-bg)";
var TABLE_RADIUS = "var(--pt-plugin-table-radius)";
/** Which edges of the selection rectangle this cell sits on (for the outline). */
function cellRangeEdges(row, col, range) {
	return !range || row < range.r0 || row > range.r1 || col < range.c0 || col > range.c1 ? {
		top: !1,
		bottom: !1,
		left: !1,
		right: !1,
		inside: !1
	} : {
		top: row === range.r0,
		bottom: row === range.r1,
		left: col === range.c0,
		right: col === range.c1,
		inside: !0
	};
}
function cornerRadius(rowIdx, colIdx, rowCount, colCount) {
	let style = {};
	return rowIdx === 0 && colIdx === 0 && (style.borderTopLeftRadius = TABLE_RADIUS), rowIdx === 0 && colIdx === colCount - 1 && (style.borderTopRightRadius = TABLE_RADIUS), rowIdx === rowCount - 1 && colIdx === 0 && (style.borderBottomLeftRadius = TABLE_RADIUS), rowIdx === rowCount - 1 && colIdx === colCount - 1 && (style.borderBottomRightRadius = TABLE_RADIUS), style;
}
function suppressRightGrid(rowIdx, colIdx, range) {
	return !!range && colIdx + 1 === range.c0 && rowIdx >= range.r0 && rowIdx <= range.r1;
}
function suppressBottomGrid(rowIdx, colIdx, range) {
	return !!range && rowIdx + 1 === range.r0 && colIdx >= range.c0 && colIdx <= range.c1;
}
/**
* The inline style for one cell: grey grid borders, blue selection outline on
* the selection-rectangle edges, corner radii on the table corners, header
* base, and the light-blue overlay on selected cells. Faithful to the branch's
* `cellGridAndSelectionStyle` / `cellCornerRadius`, scoped to a single range.
*/
function cellStyle({ rowIdx, colIdx, rowCount, colCount, isHeader, range }) {
	let outline = cellRangeEdges(rowIdx, colIdx, range), showOverlay = outline.inside, gridSide = `1px solid ${BORDER}`, selSide = `1.5px solid ${BLUE}`, shadows = [], borderTop = outline.top ? selSide : rowIdx === 0 ? gridSide : "none", borderLeft = outline.left ? selSide : colIdx === 0 ? gridSide : "none", borderBottom = outline.bottom ? selSide : gridSide, borderRight = outline.right ? selSide : gridSide;
	!outline.right && suppressRightGrid(rowIdx, colIdx, range) && (borderRight = "none"), !outline.bottom && suppressBottomGrid(rowIdx, colIdx, range) && (borderBottom = "none"), showOverlay && (outline.bottom || (borderBottom = "none"), outline.right || (borderRight = "none"), !outline.bottom && rowIdx < rowCount - 1 && shadows.push(`inset 0 -1px 0 0 ${BORDER}`), !outline.right && colIdx < colCount - 1 && shadows.push(`inset -1px 0 0 0 ${BORDER}`));
	let background = isHeader ? HEADER_BG : "var(--pt-plugin-table-bg)";
	return showOverlay && (background = isHeader ? `linear-gradient(${SELECTED_BG}, ${SELECTED_BG}), ${HEADER_BG}` : SELECTED_BG), {
		...cornerRadius(rowIdx, colIdx, rowCount, colCount),
		borderTop,
		borderLeft,
		borderBottom,
		borderRight,
		boxShadow: shadows.length > 0 ? shadows.join(", ") : void 0,
		padding: "var(--pt-plugin-table-cell-padding)",
		verticalAlign: "top",
		background,
		fontWeight: isHeader ? HEADER_WEIGHT : 400,
		color: "var(--pt-plugin-table-fg)",
		wordBreak: "break-word",
		...showOverlay ? {
			position: "relative",
			zIndex: 1
		} : {}
	};
}
function EllipsisIcon(props) {
	let $ = (0, import_compiler_runtime.c)(5), t0, t1, t2;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "1"
	}), t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "19",
		cy: "12",
		r: "1"
	}), t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "5",
		cy: "12",
		r: "1"
	}), $[0] = t0, $[1] = t1, $[2] = t2) : (t0 = $[0], t1 = $[1], t2 = $[2]);
	let t3;
	return $[3] === props ? t3 = $[4] : (t3 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icon, {
		...props,
		children: [
			t0,
			t1,
			t2
		]
	}), $[3] = props, $[4] = t3), t3;
}
function PanelTopIcon(props) {
	let $ = (0, import_compiler_runtime.c)(4), t0, t1;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 9h18" }), $[0] = t0, $[1] = t1) : (t0 = $[0], t1 = $[1]);
	let t2;
	return $[2] === props ? t2 = $[3] : (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icon, {
		...props,
		children: [t0, t1]
	}), $[2] = props, $[3] = t2), t2;
}
function TableIcon(props) {
	let $ = (0, import_compiler_runtime.c)(6), t0, t1, t2, t3;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v18" }), t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 9h18" }), t3 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 15h18" }), $[0] = t0, $[1] = t1, $[2] = t2, $[3] = t3) : (t0 = $[0], t1 = $[1], t2 = $[2], t3 = $[3]);
	let t4;
	return $[4] === props ? t4 = $[5] : (t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icon, {
		...props,
		children: [
			t0,
			t1,
			t2,
			t3
		]
	}), $[4] = props, $[5] = t4), t4;
}
function Trash2Icon(props) {
	let $ = (0, import_compiler_runtime.c)(7), t0, t1, t2, t3, t4;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 11v6" }), t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 11v6" }), t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }), t3 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 6h18" }), t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }), $[0] = t0, $[1] = t1, $[2] = t2, $[3] = t3, $[4] = t4) : (t0 = $[0], t1 = $[1], t2 = $[2], t3 = $[3], t4 = $[4]);
	let t5;
	return $[5] === props ? t5 = $[6] : (t5 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Icon, {
		...props,
		children: [
			t0,
			t1,
			t2,
			t3,
			t4
		]
	}), $[5] = props, $[6] = t5), t5;
}
function Icon(t0) {
	let $ = (0, import_compiler_runtime.c)(3), { size, children } = t0, t1;
	return $[0] !== children || $[1] !== size ? (t1 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children
	}), $[0] = children, $[1] = size, $[2] = t1) : t1 = $[2], t1;
}
/** Round to device pixels so 1px borders and small dots stay crisp. */
function snapPx(px) {
	if (typeof window > "u") return px;
	let dpr = window.devicePixelRatio || 1;
	return Math.round(px * dpr) / dpr;
}
/**
* Snap to the nearest device-pixel *center*. A 1px grid line rasterizes
* centered on a device pixel, so chrome that must sit on the line (boundary
* dots, insert guides) snaps to the same lattice; snapping to pixel edges
* instead leaves it visibly off by up to half a device pixel.
*/
function snapPxCenter(px) {
	if (typeof window > "u") return px;
	let dpr = window.devicePixelRatio || 1;
	return (Math.round(px * dpr - .5) + .5) / dpr;
}
/**
* Measures row centers and column centers relative to the `<table>` box so
* chrome can be pinned to the real border lines (not a guessed CSS grid).
* Ported from the design prototype's `useTableMetrics`.
*/
function useTableMetrics(tableRef, revision) {
	let $ = (0, import_compiler_runtime.c)(5), [metrics, setMetrics] = (0, import_react.useState)(null), t0;
	$[0] === tableRef ? t0 = $[1] : (t0 = () => {
		let table = tableRef.current;
		if (!table) return;
		let measure = () => {
			let rect = table.getBoundingClientRect(), trs = [...table.querySelectorAll("tbody tr")], firstRowCells = trs[0]?.querySelectorAll("td") ?? [], rows = trs.map((tr) => {
				let r = tr.getBoundingClientRect(), top = snapPx(r.top - rect.top), height = snapPx(r.height);
				return {
					top,
					height,
					centerY: snapPx(top + height / 2)
				};
			}), cols = [...firstRowCells].map((td) => {
				let c = td.getBoundingClientRect(), left = snapPx(c.left - rect.left), width = snapPx(c.width);
				return {
					left,
					width,
					centerX: snapPx(left + width / 2)
				};
			});
			setMetrics({
				width: snapPx(rect.width),
				height: snapPx(rect.height),
				rows,
				cols
			});
		};
		measure();
		let observer = new ResizeObserver(measure);
		return observer.observe(table), window.addEventListener("resize", measure), () => {
			observer.disconnect(), window.removeEventListener("resize", measure);
		};
	}, $[0] = tableRef, $[1] = t0);
	let t1;
	return $[2] !== revision || $[3] !== tableRef ? (t1 = [tableRef, revision], $[2] = revision, $[3] = tableRef, $[4] = t1) : t1 = $[4], (0, import_react.useLayoutEffect)(t0, t1), metrics;
}
var HANDLE_REST_ROW = {
	w: 3,
	h: 16
};
var HANDLE_REST_COL = {
	w: 16,
	h: 3
};
var HANDLE_BTN_ROW = {
	w: 12,
	h: 16
};
var HANDLE_BTN_COL = {
	w: 16,
	h: 12
};
var HANDLE_EXPANDED_SHADOW = `inset 0 0 0 0.5px var(--pt-plugin-table-handle-ring), 0 0 0 1px ${BORDER}`;
var GRID_LINE_HALF = .5;
var INSERT_GUIDE = 1.5;
/** Vertical grid line at a column insert boundary (relative to the table). */
function colBorderX(metrics, index) {
	let { cols, width } = metrics;
	return index <= 0 ? snapPxCenter((cols[0]?.left ?? 0) + GRID_LINE_HALF) : index >= cols.length ? snapPxCenter(width - GRID_LINE_HALF) : snapPxCenter(cols[index].left - GRID_LINE_HALF);
}
/** Horizontal grid line at a row insert boundary (relative to the table). */
function rowBorderY(metrics, index) {
	let { rows, height } = metrics;
	return index <= 0 ? snapPxCenter(GRID_LINE_HALF) : index >= rows.length ? snapPxCenter(height - GRID_LINE_HALF) : snapPxCenter(rows[index].top - GRID_LINE_HALF);
}
var defaultLabels = {
	"add-column": "Add column at end",
	"add-row": "Add row at end",
	"column-handle": "Column handle",
	"delete-column": "Delete column",
	"delete-row": "Delete row",
	"insert-here": "Insert here",
	"menu-delete-table": "Delete table",
	"menu-header-row": "Header row",
	"menu-select-table": "Select table",
	"row-handle": "Row handle",
	"table-options": "Table options"
};
function TableChrome(t0) {
	let $ = (0, import_compiler_runtime.c)(94), { metrics, active, hoverCell, selectedRow, selectedCol, onHandlePointerDown, onHandleKeyboardSelect, drag, onInsertRow, onInsertCol, labels } = t0, [boundary, setBoundary] = (0, import_react.useState)(null);
	if (!metrics) return null;
	let dragging = !!drag?.active, lastRow = metrics.rows.length - 1, lastCol = metrics.cols.length - 1, t1;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = {
		position: "absolute",
		inset: 0,
		pointerEvents: "none"
	}, $[0] = t1) : t1 = $[0];
	let t2;
	$[1] === metrics.width ? t2 = $[2] : (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			position: "absolute",
			top: 0,
			left: 12,
			width: metrics.width,
			height: 20,
			pointerEvents: "auto"
		},
		onPointerDown: _temp$1
	}), $[1] = metrics.width, $[2] = t2);
	let t3 = labels["add-row"], t4 = active && !dragging && hoverCell?.row === lastRow, t5 = 20 + metrics.height + 3, t6;
	$[3] !== metrics.width || $[4] !== t5 ? (t6 = {
		left: 12,
		top: t5,
		width: metrics.width,
		height: 17
	}, $[3] = metrics.width, $[4] = t5, $[5] = t6) : t6 = $[5];
	let t7;
	$[6] !== metrics.rows.length || $[7] !== onInsertRow ? (t7 = () => onInsertRow(metrics.rows.length), $[6] = metrics.rows.length, $[7] = onInsertRow, $[8] = t7) : t7 = $[8];
	let t8;
	$[9] !== t3 || $[10] !== t4 || $[11] !== t6 || $[12] !== t7 ? (t8 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExtendBar, {
		label: t3,
		visible: t4,
		style: t6,
		onClick: t7
	}), $[9] = t3, $[10] = t4, $[11] = t6, $[12] = t7, $[13] = t8) : t8 = $[13];
	let t9 = labels["add-column"], t10 = active && !dragging && hoverCell?.col === lastCol, t11 = 12 + metrics.width + 3, t12;
	$[14] !== metrics.height || $[15] !== t11 ? (t12 = {
		left: t11,
		top: 20,
		width: 17,
		height: metrics.height
	}, $[14] = metrics.height, $[15] = t11, $[16] = t12) : t12 = $[16];
	let t13;
	$[17] !== metrics.cols.length || $[18] !== onInsertCol ? (t13 = () => onInsertCol(metrics.cols.length), $[17] = metrics.cols.length, $[18] = onInsertCol, $[19] = t13) : t13 = $[19];
	let t14;
	$[20] !== t10 || $[21] !== t12 || $[22] !== t13 || $[23] !== t9 ? (t14 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExtendBar, {
		label: t9,
		visible: t10,
		style: t12,
		onClick: t13
	}), $[20] = t10, $[21] = t12, $[22] = t13, $[23] = t9, $[24] = t14) : t14 = $[24];
	let t15;
	if ($[25] !== active || $[26] !== drag?.kind || $[27] !== dragging || $[28] !== hoverCell?.col || $[29] !== labels || $[30] !== metrics.cols || $[31] !== onHandleKeyboardSelect || $[32] !== onHandlePointerDown || $[33] !== selectedCol) {
		let t16;
		$[35] !== active || $[36] !== drag?.kind || $[37] !== dragging || $[38] !== hoverCell?.col || $[39] !== labels || $[40] !== onHandleKeyboardSelect || $[41] !== onHandlePointerDown || $[42] !== selectedCol ? (t16 = (col, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handle, {
			kind: "column",
			index,
			x: 12 + col.centerX,
			y: 20,
			active,
			cellHot: hoverCell?.col === index,
			selected: selectedCol === index,
			dragging: dragging && drag?.kind === "column",
			onPointerDown: (event_0) => onHandlePointerDown("column", index, event_0),
			label: labels["column-handle"],
			onKeyboardSelect: () => onHandleKeyboardSelect("column", index)
		}, `col-${index}`), $[35] = active, $[36] = drag?.kind, $[37] = dragging, $[38] = hoverCell?.col, $[39] = labels, $[40] = onHandleKeyboardSelect, $[41] = onHandlePointerDown, $[42] = selectedCol, $[43] = t16) : t16 = $[43], t15 = metrics.cols.map(t16), $[25] = active, $[26] = drag?.kind, $[27] = dragging, $[28] = hoverCell?.col, $[29] = labels, $[30] = metrics.cols, $[31] = onHandleKeyboardSelect, $[32] = onHandlePointerDown, $[33] = selectedCol, $[34] = t15;
	} else t15 = $[34];
	let t16;
	if ($[44] !== active || $[45] !== drag?.kind || $[46] !== dragging || $[47] !== hoverCell?.row || $[48] !== labels || $[49] !== metrics.rows || $[50] !== onHandleKeyboardSelect || $[51] !== onHandlePointerDown || $[52] !== selectedRow) {
		let t17;
		$[54] !== active || $[55] !== drag?.kind || $[56] !== dragging || $[57] !== hoverCell?.row || $[58] !== labels || $[59] !== onHandleKeyboardSelect || $[60] !== onHandlePointerDown || $[61] !== selectedRow ? (t17 = (row, index_0) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handle, {
			kind: "row",
			index: index_0,
			x: 12,
			y: 20 + row.centerY,
			active,
			cellHot: hoverCell?.row === index_0,
			selected: selectedRow === index_0,
			dragging: dragging && drag?.kind === "row",
			onPointerDown: (event_1) => onHandlePointerDown("row", index_0, event_1),
			label: labels["row-handle"],
			onKeyboardSelect: () => onHandleKeyboardSelect("row", index_0)
		}, `row-${index_0}`), $[54] = active, $[55] = drag?.kind, $[56] = dragging, $[57] = hoverCell?.row, $[58] = labels, $[59] = onHandleKeyboardSelect, $[60] = onHandlePointerDown, $[61] = selectedRow, $[62] = t17) : t17 = $[62], t16 = metrics.rows.map(t17), $[44] = active, $[45] = drag?.kind, $[46] = dragging, $[47] = hoverCell?.row, $[48] = labels, $[49] = metrics.rows, $[50] = onHandleKeyboardSelect, $[51] = onHandlePointerDown, $[52] = selectedRow, $[53] = t16;
	} else t16 = $[53];
	let t17;
	$[63] !== drag || $[64] !== metrics ? (t17 = drag?.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReorderInsertLine, {
		metrics,
		kind: drag.kind,
		insertIndex: drag.insertIndex
	}) : null, $[63] = drag, $[64] = metrics, $[65] = t17) : t17 = $[65];
	let t18;
	$[66] !== active || $[67] !== boundary || $[68] !== dragging || $[69] !== labels || $[70] !== metrics || $[71] !== onInsertCol ? (t18 = Array.from({ length: Math.max(metrics.cols.length - 1, 0) }, (_, k) => {
		let index_1 = k + 1;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoundaryControl, {
			x: 12 + colBorderX(metrics, index_1),
			y: 20,
			visible: active && !dragging,
			hot: boundary?.kind === "column" && boundary.index === index_1,
			onEnter: () => setBoundary({
				kind: "column",
				index: index_1
			}),
			onLeave: () => setBoundary(null),
			onInsert: () => onInsertCol(index_1),
			label: labels["insert-here"]
		}, `col-boundary-${index_1}`);
	}), $[66] = active, $[67] = boundary, $[68] = dragging, $[69] = labels, $[70] = metrics, $[71] = onInsertCol, $[72] = t18) : t18 = $[72];
	let t19;
	$[73] !== active || $[74] !== boundary || $[75] !== dragging || $[76] !== labels || $[77] !== metrics || $[78] !== onInsertRow ? (t19 = Array.from({ length: Math.max(metrics.rows.length - 1, 0) }, (__0, k_0) => {
		let index_2 = k_0 + 1;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoundaryControl, {
			x: 12,
			y: 20 + rowBorderY(metrics, index_2),
			visible: active && !dragging,
			hot: boundary?.kind === "row" && boundary.index === index_2,
			onEnter: () => setBoundary({
				kind: "row",
				index: index_2
			}),
			onLeave: () => setBoundary(null),
			onInsert: () => onInsertRow(index_2),
			label: labels["insert-here"]
		}, `row-boundary-${index_2}`);
	}), $[73] = active, $[74] = boundary, $[75] = dragging, $[76] = labels, $[77] = metrics, $[78] = onInsertRow, $[79] = t19) : t19 = $[79];
	let t20;
	$[80] !== active || $[81] !== boundary || $[82] !== metrics ? (t20 = active && boundary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsertGuideline, {
		metrics,
		hovered: boundary
	}) : null, $[80] = active, $[81] = boundary, $[82] = metrics, $[83] = t20) : t20 = $[83];
	let t21;
	return $[84] !== t14 || $[85] !== t15 || $[86] !== t16 || $[87] !== t17 || $[88] !== t18 || $[89] !== t19 || $[90] !== t2 || $[91] !== t20 || $[92] !== t8 ? (t21 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		contentEditable: !1,
		style: t1,
		children: [
			t2,
			t8,
			t14,
			t15,
			t16,
			t17,
			t18,
			t19,
			t20
		]
	}), $[84] = t14, $[85] = t15, $[86] = t16, $[87] = t17, $[88] = t18, $[89] = t19, $[90] = t2, $[91] = t20, $[92] = t8, $[93] = t21) : t21 = $[93], t21;
}
function _temp$1(event) {
	event.preventDefault();
}
function ExtendBar(t0) {
	let $ = (0, import_compiler_runtime.c)(14), { label, visible, style, onClick } = t0, [hovered, setHovered] = (0, import_react.useState)(!1), t1 = visible ? 0 : -1, t2, t3;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t2 = () => setHovered(!0), t3 = () => setHovered(!1), $[0] = t2, $[1] = t3) : (t2 = $[0], t3 = $[1]);
	let t4 = visible ? "auto" : "none", t5 = +!!visible, t6 = hovered ? "var(--pt-plugin-table-lane-bg-hover)" : "var(--pt-plugin-table-lane-bg)", t7 = hovered ? "var(--pt-plugin-table-lane-icon-hover)" : "var(--pt-plugin-table-lane-icon)", t8;
	$[2] !== style || $[3] !== t4 || $[4] !== t5 || $[5] !== t6 || $[6] !== t7 ? (t8 = {
		position: "absolute",
		...style,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		border: "none",
		borderRadius: 3,
		padding: 0,
		pointerEvents: t4,
		opacity: t5,
		transition: "opacity 100ms ease, background 100ms ease",
		background: t6,
		color: t7,
		cursor: "pointer",
		zIndex: 1
	}, $[2] = style, $[3] = t4, $[4] = t5, $[5] = t6, $[6] = t7, $[7] = t8) : t8 = $[7];
	let t9;
	$[8] === Symbol.for("react.memo_cache_sentinel") ? (t9 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		"aria-hidden": "true",
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M7 2.5v9M2.5 7h9",
			stroke: "currentColor",
			strokeWidth: "1.15",
			strokeLinecap: "round"
		})
	}), $[8] = t9) : t9 = $[8];
	let t10;
	return $[9] !== label || $[10] !== onClick || $[11] !== t1 || $[12] !== t8 ? (t10 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		tabIndex: t1,
		onPointerDown: _temp2$1,
		onClick,
		onMouseEnter: t2,
		onMouseLeave: t3,
		style: t8,
		children: t9
	}), $[9] = label, $[10] = onClick, $[11] = t1, $[12] = t8, $[13] = t10) : t10 = $[13], t10;
}
function _temp2$1(event) {
	event.preventDefault();
}
function BoundaryControl(t0) {
	let $ = (0, import_compiler_runtime.c)(15), { x, y, visible, hot, onEnter, onLeave, onInsert, label } = t0, t1 = visible ? 0 : -1, t2 = x - 10, t3 = y - 10, t4 = visible ? "auto" : "none", t5;
	$[0] !== t2 || $[1] !== t3 || $[2] !== t4 ? (t5 = {
		position: "absolute",
		left: t2,
		top: t3,
		width: 20,
		height: 20,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		pointerEvents: t4,
		cursor: "pointer",
		zIndex: 6,
		border: "none",
		background: "transparent",
		padding: 0
	}, $[0] = t2, $[1] = t3, $[2] = t4, $[3] = t5) : t5 = $[3];
	let t6;
	$[4] !== hot || $[5] !== visible ? (t6 = hot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			width: 18,
			height: 18,
			borderRadius: "50%",
			background: BLUE,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			boxShadow: "0 1px 4px color-mix(in srgb, var(--pt-plugin-table-accent) 40%, transparent)"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			"aria-hidden": "true",
			width: "10",
			height: "10",
			viewBox: "0 0 10 10",
			fill: "none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5 1v8M1 5h8",
				stroke: "var(--pt-plugin-table-accent-fg)",
				strokeWidth: "1.5",
				strokeLinecap: "round"
			})
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
		width: 4,
		height: 4,
		borderRadius: "50%",
		background: "var(--pt-plugin-table-boundary-dot)",
		opacity: +!!visible,
		transition: "opacity 100ms ease"
	} }), $[4] = hot, $[5] = visible, $[6] = t6) : t6 = $[6];
	let t7;
	return $[7] !== label || $[8] !== onEnter || $[9] !== onInsert || $[10] !== onLeave || $[11] !== t1 || $[12] !== t5 || $[13] !== t6 ? (t7 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		tabIndex: t1,
		onMouseEnter: onEnter,
		onMouseLeave: onLeave,
		onPointerDown: _temp3$1,
		onClick: onInsert,
		style: t5,
		children: t6
	}), $[7] = label, $[8] = onEnter, $[9] = onInsert, $[10] = onLeave, $[11] = t1, $[12] = t5, $[13] = t6, $[14] = t7) : t7 = $[14], t7;
}
function _temp3$1(event) {
	event.preventDefault(), event.stopPropagation();
}
function InsertGuideline(t0) {
	let $ = (0, import_compiler_runtime.c)(6), { metrics, hovered } = t0;
	if (hovered.kind === "column") {
		let t1 = 12 + colBorderX(metrics, hovered.index), t2;
		return $[0] !== metrics.height || $[1] !== t1 ? (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
			position: "absolute",
			left: t1,
			top: 20,
			width: INSERT_GUIDE,
			height: metrics.height,
			transform: "translateX(-50%)",
			background: BLUE,
			pointerEvents: "none",
			zIndex: 3
		} }), $[0] = metrics.height, $[1] = t1, $[2] = t2) : t2 = $[2], t2;
	}
	let t1 = 20 + rowBorderY(metrics, hovered.index), t2;
	return $[3] !== metrics.width || $[4] !== t1 ? (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
		position: "absolute",
		left: 12,
		top: t1,
		width: metrics.width,
		height: INSERT_GUIDE,
		transform: "translateY(-50%)",
		background: BLUE,
		pointerEvents: "none",
		zIndex: 3
	} }), $[3] = metrics.width, $[4] = t1, $[5] = t2) : t2 = $[5], t2;
}
function Handle(t0) {
	let $ = (0, import_compiler_runtime.c)(36), { kind, index, x, y, active, cellHot, selected, dragging, onPointerDown, onKeyboardSelect, label } = t0, [hot, setHot] = (0, import_react.useState)(!1), isColumn = kind === "column", rest = isColumn ? HANDLE_REST_COL : HANDLE_REST_ROW, btn = isColumn ? HANDLE_BTN_COL : HANDLE_BTN_ROW, showRest = cellHot && !hot && !selected, showExpanded = hot || selected, lit = active && (cellHot || hot || selected), t1 = lit ? 0 : -1, t2, t3;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t2 = () => setHot(!0), t3 = () => setHot(!1), $[0] = t2, $[1] = t3) : (t2 = $[0], t3 = $[1]);
	let t4;
	$[2] === onKeyboardSelect ? t4 = $[3] : (t4 = keyboardActivation(onKeyboardSelect), $[2] = onKeyboardSelect, $[3] = t4);
	let t5 = lit ? "auto" : "none", t6 = +!!lit, t7 = dragging ? "grabbing" : showExpanded ? "grab" : "pointer", t8;
	$[4] !== t5 || $[5] !== t6 || $[6] !== t7 || $[7] !== x || $[8] !== y ? (t8 = {
		position: "absolute",
		left: x,
		top: y,
		transform: "translate(-50%, -50%)",
		width: 24,
		height: 24,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		pointerEvents: t5,
		opacity: t6,
		transition: "opacity 100ms ease",
		cursor: t7,
		zIndex: 5,
		border: "none",
		background: "transparent",
		padding: 0
	}, $[4] = t5, $[5] = t6, $[6] = t7, $[7] = x, $[8] = y, $[9] = t8) : t8 = $[9];
	let t9 = showExpanded ? btn.w : rest.w, t10 = showExpanded ? btn.h : rest.h, t11 = showExpanded ? 4 : 3, t12 = showExpanded ? 3 : 0, t13;
	$[10] !== selected || $[11] !== showExpanded || $[12] !== showRest ? (t13 = showExpanded ? {
		background: selected ? BLUE : "var(--pt-plugin-table-handle-bg)",
		boxShadow: selected ? "inset 0 0 0 0.5px var(--pt-plugin-table-handle-ring), 0 0 0 1px var(--pt-plugin-table-handle-bg)" : HANDLE_EXPANDED_SHADOW
	} : showRest ? {
		background: "var(--pt-plugin-table-handle-rest)",
		boxShadow: "inset 0 0 0 0.5px var(--pt-plugin-table-handle-ring)"
	} : { background: "transparent" }, $[10] = selected, $[11] = showExpanded, $[12] = showRest, $[13] = t13) : t13 = $[13];
	let t14;
	$[14] !== t10 || $[15] !== t11 || $[16] !== t12 || $[17] !== t13 || $[18] !== t9 ? (t14 = {
		width: t9,
		height: t10,
		boxSizing: "border-box",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: t11,
		padding: t12,
		...t13
	}, $[14] = t10, $[15] = t11, $[16] = t12, $[17] = t13, $[18] = t9, $[19] = t14) : t14 = $[19];
	let t15;
	$[20] !== isColumn || $[21] !== selected || $[22] !== showExpanded ? (t15 = showExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DragDots, {
		isColumn,
		selected
	}) : null, $[20] = isColumn, $[21] = selected, $[22] = showExpanded, $[23] = t15) : t15 = $[23];
	let t16;
	$[24] !== t14 || $[25] !== t15 ? (t16 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: t14,
		children: t15
	}), $[24] = t14, $[25] = t15, $[26] = t16) : t16 = $[26];
	let t17;
	return $[27] !== index || $[28] !== kind || $[29] !== label || $[30] !== onPointerDown || $[31] !== t1 || $[32] !== t16 || $[33] !== t4 || $[34] !== t8 ? (t17 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		"data-pt-plugin-table-handle": kind,
		"data-pt-plugin-table-handle-index": index,
		tabIndex: t1,
		onMouseEnter: t2,
		onMouseLeave: t3,
		onPointerDown,
		onClick: t4,
		style: t8,
		children: t16
	}), $[27] = index, $[28] = kind, $[29] = label, $[30] = onPointerDown, $[31] = t1, $[32] = t16, $[33] = t4, $[34] = t8, $[35] = t17) : t17 = $[35], t17;
}
function DragDots(t0) {
	let $ = (0, import_compiler_runtime.c)(7), { isColumn, selected } = t0, t1 = `repeat(${isColumn ? 3 : 2}, 2px)`, t2;
	$[0] === t1 ? t2 = $[1] : (t2 = {
		display: "grid",
		gridTemplateColumns: t1,
		gap: 2
	}, $[0] = t1, $[1] = t2);
	let t3;
	$[2] === selected ? t3 = $[3] : (t3 = Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
		width: 2,
		height: 2,
		borderRadius: "50%",
		background: selected ? "var(--pt-plugin-table-accent-fg)" : "var(--pt-plugin-table-handle-dots)"
	} }, index)), $[2] = selected, $[3] = t3);
	let t4;
	return $[4] !== t2 || $[5] !== t3 ? (t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": !0,
		style: t2,
		children: t3
	}), $[4] = t2, $[5] = t3, $[6] = t4) : t4 = $[6], t4;
}
/**
* Row/column delete buttons in a top-level portal so they are never clipped
* by the editable's scrollport. Fixed-positioned from the live table rect,
* re-measured on resize and any scroll.
*/
function TableTrashLayer(t0) {
	let $ = (0, import_compiler_runtime.c)(19), { tableRef, metrics, selectedRow, selectedCol, canDeleteRow, canDeleteCol, onDeleteRow, onDeleteCol, portalElement, trashIcon, labels, tokenStyle } = t0, rowIndex = selectedRow !== null && canDeleteRow ? selectedRow : null, colIndex = selectedCol !== null && canDeleteCol ? selectedCol : null;
	if (!metrics || rowIndex === null && colIndex === null) return null;
	let t1;
	$[0] !== labels || $[1] !== onDeleteRow || $[2] !== rowIndex || $[3] !== tableRef || $[4] !== trashIcon ? (t1 = rowIndex === null ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashButton, {
		icon: trashIcon,
		label: labels["delete-row"],
		placement: "left",
		handleKind: "row",
		handleIndex: rowIndex,
		tableRef,
		onClick: () => onDeleteRow(rowIndex)
	}), $[0] = labels, $[1] = onDeleteRow, $[2] = rowIndex, $[3] = tableRef, $[4] = trashIcon, $[5] = t1) : t1 = $[5];
	let t2;
	$[6] !== colIndex || $[7] !== labels || $[8] !== onDeleteCol || $[9] !== tableRef || $[10] !== trashIcon ? (t2 = colIndex === null ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashButton, {
		icon: trashIcon,
		label: labels["delete-column"],
		placement: "top",
		handleKind: "column",
		handleIndex: colIndex,
		tableRef,
		onClick: () => onDeleteCol(colIndex)
	}), $[6] = colIndex, $[7] = labels, $[8] = onDeleteCol, $[9] = tableRef, $[10] = trashIcon, $[11] = t2) : t2 = $[11];
	let t3;
	$[12] !== t1 || $[13] !== t2 || $[14] !== tokenStyle ? (t3 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-plugin-table-portal",
		style: tokenStyle,
		children: [t1, t2]
	}), $[12] = t1, $[13] = t2, $[14] = tokenStyle, $[15] = t3) : t3 = $[15];
	let t4 = portalElement ?? document.body, t5;
	return $[16] !== t3 || $[17] !== t4 ? (t5 = (0, import_react_dom.createPortal)(t3, t4), $[16] = t3, $[17] = t4, $[18] = t5) : t5 = $[18], t5;
}
function TrashButton(t0) {
	let $ = (0, import_compiler_runtime.c)(21), { icon, label, placement, handleKind, handleIndex, tableRef, onClick } = t0, [hovered, setHovered] = (0, import_react.useState)(!1), floatingRef = (0, import_react.useRef)(null), [position, setPosition] = (0, import_react.useState)(null), t1, t2;
	$[0] !== handleIndex || $[1] !== handleKind || $[2] !== placement || $[3] !== tableRef ? (t1 = () => {
		let floating = floatingRef.current, reference = tableRef.current?.parentElement?.querySelector(`[data-pt-plugin-table-handle="${handleKind}"][data-pt-plugin-table-handle-index="${handleIndex}"]`);
		if (!floating || !reference) return;
		let update = () => {
			computePosition(reference, floating, {
				strategy: "fixed",
				placement,
				middleware: [offset(8), hide()]
			}).then((t3) => {
				let { x, y, middlewareData } = t3;
				setPosition({
					left: x,
					top: y,
					hidden: middlewareData.hide?.referenceHidden ?? !1
				});
			});
		};
		return autoUpdate(reference, floating, update);
	}, t2 = [
		placement,
		handleKind,
		handleIndex,
		tableRef
	], $[0] = handleIndex, $[1] = handleKind, $[2] = placement, $[3] = tableRef, $[4] = t1, $[5] = t2) : (t1 = $[4], t2 = $[5]), (0, import_react.useLayoutEffect)(t1, t2);
	let hidden = !position || position.hidden, t3, t4;
	$[6] === Symbol.for("react.memo_cache_sentinel") ? (t3 = () => setHovered(!0), t4 = () => setHovered(!1), $[6] = t3, $[7] = t4) : (t3 = $[6], t4 = $[7]);
	let t5 = position?.left ?? 0, t6 = position?.top ?? 0, t7 = hidden ? "hidden" : "visible", t8 = hidden ? "none" : "auto", t9 = hovered ? "var(--pt-plugin-table-danger)" : "var(--pt-plugin-table-trash-bg)", t10;
	$[8] !== t5 || $[9] !== t6 || $[10] !== t7 || $[11] !== t8 || $[12] !== t9 ? (t10 = {
		fontSize: 15,
		position: "fixed",
		left: t5,
		top: t6,
		visibility: t7,
		pointerEvents: t8,
		width: 26,
		height: 26,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		background: t9,
		color: "var(--pt-plugin-table-trash-fg)",
		border: "none",
		borderRadius: 4,
		padding: 0,
		cursor: "pointer",
		zIndex: 10050,
		transition: "background 100ms ease"
	}, $[8] = t5, $[9] = t6, $[10] = t7, $[11] = t8, $[12] = t9, $[13] = t10) : t10 = $[13];
	let t11;
	$[14] === icon ? t11 = $[15] : (t11 = icon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2Icon, { size: 14 }), $[14] = icon, $[15] = t11);
	let t12;
	return $[16] !== label || $[17] !== onClick || $[18] !== t10 || $[19] !== t11 ? (t12 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref: floatingRef,
		type: "button",
		"aria-label": label,
		onMouseEnter: t3,
		onMouseLeave: t4,
		onPointerDown: _temp4,
		onClick,
		style: t10,
		children: t11
	}), $[16] = label, $[17] = onClick, $[18] = t10, $[19] = t11, $[20] = t12) : t12 = $[20], t12;
}
function _temp4(event) {
	event.preventDefault();
}
/**
* Plugin-owned positioning for a consumer-rendered table menu (the
* `renderMenu` slot): anchored top-right like the built-in menu, bottom edge
* sitting just above the table's top edge regardless of the widget's height,
* revealed on table hover or while the consumer reports the menu open.
*/
function TableMenuAnchor(t0) {
	let $ = (0, import_compiler_runtime.c)(9), { right, visible, children } = t0, anchorRef = (0, import_react.useRef)(null), [clipped, setClipped] = (0, import_react.useState)(!1), t1, t2;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = () => {
		let anchor = anchorRef.current;
		if (!anchor) return;
		let observer = new IntersectionObserver((t3) => {
			let [entry] = t3;
			setClipped(!(entry?.isIntersecting ?? !0));
		});
		return observer.observe(anchor), () => observer.disconnect();
	}, t2 = [], $[0] = t1, $[1] = t2) : (t1 = $[0], t2 = $[1]), (0, import_react.useLayoutEffect)(t1, t2);
	let t3 = visible && !clipped ? "auto" : "none", t4 = visible && !clipped ? 1 : 0, t5;
	$[2] !== right || $[3] !== t3 || $[4] !== t4 ? (t5 = {
		position: "absolute",
		right,
		top: 38,
		transform: "translateY(-100%)",
		pointerEvents: t3,
		opacity: t4,
		transition: "opacity 100ms ease",
		zIndex: 6
	}, $[2] = right, $[3] = t3, $[4] = t4, $[5] = t5) : t5 = $[5];
	let t6 = clipped ? null : children, t7;
	return $[6] !== t5 || $[7] !== t6 ? (t7 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: anchorRef,
		contentEditable: !1,
		onPointerDown: _temp5,
		style: t5,
		children: t6
	}), $[6] = t5, $[7] = t6, $[8] = t7) : t7 = $[8], t7;
}
function _temp5(event) {
	event.preventDefault();
}
/**
* The table-level `...` menu: trigger tight to the table's top edge, top-right,
* fading in on table hover; dropdown portaled to document.body so it never
* clips or scrolls the editable.
*/
function TableMenu(t0) {
	let $ = (0, import_compiler_runtime.c)(33), { right, active, handlers, portalElement, labels, tokenStyle } = t0, triggerRef = (0, import_react.useRef)(null), menuRef = (0, import_react.useRef)(null), [open, setOpen] = (0, import_react.useState)(!1), [hovered, setHovered] = (0, import_react.useState)(!1), [menuPos, setMenuPos] = (0, import_react.useState)(null), t1;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = () => {
		setOpen(!1), setMenuPos(null);
	}, $[0] = t1) : t1 = $[0];
	let closeMenu = t1, t2, t3;
	$[1] === open ? (t2 = $[2], t3 = $[3]) : (t2 = () => {
		if (!open) return;
		let trigger = triggerRef.current, menu = menuRef.current;
		if (!trigger || !menu) return;
		let update = () => {
			computePosition(trigger, menu, {
				strategy: "fixed",
				placement: "bottom-end",
				middleware: [offset(6), hide()]
			}).then((t4) => {
				let { x, y, middlewareData } = t4;
				if (middlewareData.hide?.referenceHidden) {
					closeMenu();
					return;
				}
				setMenuPos({
					left: x,
					top: y
				});
			});
		};
		return autoUpdate(trigger, menu, update);
	}, t3 = [open, closeMenu], $[1] = open, $[2] = t2, $[3] = t3), (0, import_react.useLayoutEffect)(t2, t3);
	let t4, t5;
	$[4] === open ? (t4 = $[5], t5 = $[6]) : (t4 = () => {
		if (!open) return;
		let onPointerDown = (event) => {
			let target = event.target;
			target instanceof Node && (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) || closeMenu();
		}, onKeyDown = (event_0) => {
			event_0.key === "Escape" && closeMenu();
		};
		return document.addEventListener("pointerdown", onPointerDown), document.addEventListener("keydown", onKeyDown), () => {
			document.removeEventListener("pointerdown", onPointerDown), document.removeEventListener("keydown", onKeyDown);
		};
	}, t5 = [open, closeMenu], $[4] = open, $[5] = t4, $[6] = t5), (0, import_react.useLayoutEffect)(t4, t5);
	let visible = active || open, t6 = labels["table-options"], t7 = visible ? 0 : -1, t8, t9;
	$[7] === Symbol.for("react.memo_cache_sentinel") ? (t8 = () => setHovered(!0), t9 = () => setHovered(!1), $[7] = t8, $[8] = t9) : (t8 = $[7], t9 = $[8]);
	let t10;
	$[9] === open ? t10 = $[10] : (t10 = () => {
		open ? closeMenu() : setOpen(!0);
	}, $[9] = open, $[10] = t10);
	let t11 = open ? "var(--pt-plugin-table-lane-bg-hover)" : hovered ? "var(--pt-plugin-table-header-bg)" : "transparent", t12 = visible ? "auto" : "none", t13 = +!!visible, t14;
	$[11] !== right || $[12] !== t11 || $[13] !== t12 || $[14] !== t13 ? (t14 = {
		position: "absolute",
		right,
		top: 13,
		width: 25,
		height: 25,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		border: "none",
		borderRadius: 3,
		padding: 0,
		background: t11,
		color: "var(--pt-plugin-table-fg)",
		cursor: "pointer",
		pointerEvents: t12,
		opacity: t13,
		transition: "opacity 100ms ease, background 100ms ease",
		zIndex: 6
	}, $[11] = right, $[12] = t11, $[13] = t12, $[14] = t13, $[15] = t14) : t14 = $[15];
	let t15;
	$[16] === Symbol.for("react.memo_cache_sentinel") ? (t15 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisIcon, { size: 20 }), $[16] = t15) : t15 = $[16];
	let t16;
	$[17] !== open || $[18] !== t10 || $[19] !== t14 || $[20] !== t6 || $[21] !== t7 ? (t16 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref: triggerRef,
		type: "button",
		contentEditable: !1,
		"aria-label": t6,
		"aria-haspopup": "menu",
		"aria-expanded": open,
		tabIndex: t7,
		onMouseEnter: t8,
		onMouseLeave: t9,
		onPointerDown: _temp6,
		onClick: t10,
		style: t14,
		children: t15
	}), $[17] = open, $[18] = t10, $[19] = t14, $[20] = t6, $[21] = t7, $[22] = t16) : t16 = $[22];
	let t17;
	$[23] !== handlers || $[24] !== labels || $[25] !== menuPos || $[26] !== open || $[27] !== portalElement || $[28] !== tokenStyle ? (t17 = open ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: menuRef,
		role: "menu",
		className: "pt-plugin-table-portal",
		style: {
			...tokenStyle,
			position: "fixed",
			left: menuPos?.left ?? 0,
			top: menuPos?.top ?? 0,
			visibility: menuPos ? "visible" : "hidden",
			width: 200,
			background: "var(--pt-plugin-table-menu-bg)",
			border: "1px solid var(--pt-plugin-table-menu-border)",
			borderRadius: "var(--pt-plugin-table-radius)",
			padding: 5,
			zIndex: 10100
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRow, {
				label: labels["menu-header-row"],
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTopIcon, { size: 16 }),
				trailing: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleSwitch, { checked: handlers.hasHeader }),
				onClick: handlers.onToggleHeader
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRow, {
				label: labels["menu-select-table"],
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableIcon, { size: 16 }),
				onClick: () => {
					closeMenu(), handlers.onSelectTable();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRow, {
				label: labels["menu-delete-table"],
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2Icon, { size: 16 }),
				destructive: !0,
				onClick: () => {
					closeMenu(), handlers.onDeleteTable();
				}
			})
		]
	}), portalElement ?? document.body) : null, $[23] = handlers, $[24] = labels, $[25] = menuPos, $[26] = open, $[27] = portalElement, $[28] = tokenStyle, $[29] = t17) : t17 = $[29];
	let t18;
	return $[30] !== t16 || $[31] !== t17 ? (t18 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [t16, t17] }), $[30] = t16, $[31] = t17, $[32] = t18) : t18 = $[32], t18;
}
function _temp6(event_1) {
	event_1.preventDefault(), event_1.stopPropagation();
}
function MenuRow(t0) {
	let $ = (0, import_compiler_runtime.c)(17), { label, icon, trailing, destructive, onClick } = t0, [hovered, setHovered] = (0, import_react.useState)(!1), t1, t2;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = () => setHovered(!0), t2 = () => setHovered(!1), $[0] = t1, $[1] = t2) : (t1 = $[0], t2 = $[1]);
	let t3 = hovered ? "var(--pt-plugin-table-menu-hover)" : "transparent", t4 = destructive ? "var(--pt-plugin-table-danger)" : "var(--pt-plugin-table-fg)", t5;
	$[2] !== t3 || $[3] !== t4 ? (t5 = {
		display: "flex",
		alignItems: "center",
		gap: 10,
		width: "100%",
		padding: "8px 10px",
		border: "none",
		background: t3,
		cursor: "pointer",
		borderRadius: 4,
		textAlign: "left",
		fontSize: 13,
		color: t4
	}, $[2] = t3, $[3] = t4, $[4] = t5) : t5 = $[4];
	let t6;
	$[5] === Symbol.for("react.memo_cache_sentinel") ? (t6 = {
		width: 21,
		height: 21,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		flexShrink: 0
	}, $[5] = t6) : t6 = $[5];
	let t7;
	$[6] === icon ? t7 = $[7] : (t7 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		style: t6,
		children: icon
	}), $[6] = icon, $[7] = t7);
	let t8;
	$[8] === Symbol.for("react.memo_cache_sentinel") ? (t8 = {
		flex: 1,
		whiteSpace: "nowrap"
	}, $[8] = t8) : t8 = $[8];
	let t9;
	$[9] === label ? t9 = $[10] : (t9 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		style: t8,
		children: label
	}), $[9] = label, $[10] = t9);
	let t10;
	return $[11] !== onClick || $[12] !== t5 || $[13] !== t7 || $[14] !== t9 || $[15] !== trailing ? (t10 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "menuitem",
		onPointerDown: _temp7,
		onClick,
		onMouseEnter: t1,
		onMouseLeave: t2,
		style: t5,
		children: [
			t7,
			t9,
			trailing
		]
	}), $[11] = onClick, $[12] = t5, $[13] = t7, $[14] = t9, $[15] = trailing, $[16] = t10) : t10 = $[16], t10;
}
function _temp7(event) {
	return event.preventDefault();
}
function ToggleSwitch(t0) {
	let $ = (0, import_compiler_runtime.c)(6), { checked } = t0, t1 = checked ? "var(--pt-plugin-table-toggle-track-on)" : "var(--pt-plugin-table-toggle-track)", t2 = checked ? "flex-end" : "flex-start", t3;
	$[0] !== t1 || $[1] !== t2 ? (t3 = {
		width: 28,
		height: 16,
		borderRadius: 8,
		padding: 2,
		background: t1,
		display: "flex",
		alignItems: "center",
		justifyContent: t2,
		flexShrink: 0,
		transition: "background 100ms ease"
	}, $[0] = t1, $[1] = t2, $[2] = t3) : t3 = $[2];
	let t4;
	$[3] === Symbol.for("react.memo_cache_sentinel") ? (t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
		width: 12,
		height: 12,
		borderRadius: "50%",
		background: "var(--pt-plugin-table-toggle-knob)",
		boxShadow: "0 1px 2px rgba(0,0,0,0.15)"
	} }), $[3] = t4) : t4 = $[3];
	let t5;
	return $[4] === t3 ? t5 = $[5] : (t5 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		style: t3,
		children: t4
	}), $[4] = t3, $[5] = t5), t5;
}
/** IX15: insertion line while dragging to reorder. */
function ReorderInsertLine(t0) {
	let $ = (0, import_compiler_runtime.c)(6), { metrics, kind, insertIndex } = t0;
	if (kind === "column") {
		let t1 = 12 + colBorderX(metrics, insertIndex), t2;
		return $[0] !== metrics.height || $[1] !== t1 ? (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
			position: "absolute",
			left: t1,
			top: 20,
			width: INSERT_GUIDE,
			height: metrics.height,
			transform: "translateX(-50%)",
			background: BLUE,
			pointerEvents: "none",
			zIndex: 12
		} }), $[0] = metrics.height, $[1] = t1, $[2] = t2) : t2 = $[2], t2;
	}
	let t1 = 20 + rowBorderY(metrics, insertIndex), t2;
	return $[3] !== metrics.width || $[4] !== t1 ? (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
		position: "absolute",
		left: 12,
		top: t1,
		width: metrics.width,
		height: INSERT_GUIDE,
		transform: "translateY(-50%)",
		background: BLUE,
		pointerEvents: "none",
		zIndex: 12
	} }), $[3] = metrics.width, $[4] = t1, $[5] = t2) : t2 = $[5], t2;
}
/**
* The handle must act on `pointerdown` (the press starts the drag
* session), so its keyboard path cannot share the chrome's act-on-click
* pattern: a pointer press already resolves press-without-drag to a
* select on `pointerup`, and an unguarded `click` would double-fire.
* `Space`/`Enter` synthesize a `click` with `detail === 0`;
* pointer-initiated clicks carry a positive count.
*/
function keyboardActivation(action) {
	return (event) => {
		event.detail === 0 && action();
	};
}
var GHOST_SHADOW = "0 10px 32px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.06)";
/** IX15: the lifted row/column follows the pointer as a solid preview. */
function ReorderGhost(t0) {
	let $ = (0, import_compiler_runtime.c)(32), { drag, metrics, hasHeader, cellTexts } = t0;
	if (!drag?.active || !metrics || !cellTexts) return null;
	let left = drag.clientX - drag.grabOffsetX, top = drag.clientY - drag.grabOffsetY;
	if (drag.kind === "row") {
		let rowMetrics = metrics.rows[drag.index];
		if (!rowMetrics) return null;
		let isHeader = hasHeader && drag.index === 0, t1 = isHeader ? "var(--pt-plugin-table-header-bg)" : "var(--pt-plugin-table-bg)", t2 = isHeader ? HEADER_WEIGHT : 400, t3;
		$[0] !== left || $[1] !== metrics.width || $[2] !== rowMetrics.height || $[3] !== t1 || $[4] !== t2 || $[5] !== top ? (t3 = {
			position: "fixed",
			left,
			top,
			width: metrics.width,
			height: rowMetrics.height,
			display: "flex",
			pointerEvents: "none",
			zIndex: 1e4,
			borderRadius: "var(--pt-plugin-table-radius)",
			border: `1px solid ${BORDER}`,
			background: t1,
			boxShadow: GHOST_SHADOW,
			overflow: "hidden",
			fontWeight: t2
		}, $[0] = left, $[1] = metrics.width, $[2] = rowMetrics.height, $[3] = t1, $[4] = t2, $[5] = top, $[6] = t3) : t3 = $[6];
		let t4;
		if ($[7] !== cellTexts || $[8] !== metrics.cols) {
			let t5;
			$[10] !== cellTexts || $[11] !== metrics.cols.length ? (t5 = (col, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					width: col.width,
					padding: "8px 12px",
					borderRight: index < metrics.cols.length - 1 ? `1px solid ${BORDER}` : "none",
					overflow: "hidden",
					whiteSpace: "nowrap",
					textOverflow: "ellipsis"
				},
				children: cellTexts[index]
			}, index), $[10] = cellTexts, $[11] = metrics.cols.length, $[12] = t5) : t5 = $[12], t4 = metrics.cols.map(t5), $[7] = cellTexts, $[8] = metrics.cols, $[9] = t4;
		} else t4 = $[9];
		let t5;
		return $[13] !== t3 || $[14] !== t4 ? (t5 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			contentEditable: !1,
			style: t3,
			children: t4
		}), $[13] = t3, $[14] = t4, $[15] = t5) : t5 = $[15], t5;
	}
	let colMetrics = metrics.cols[drag.index];
	if (!colMetrics) return null;
	let t1;
	$[16] !== colMetrics.width || $[17] !== left || $[18] !== metrics.height || $[19] !== top ? (t1 = {
		position: "fixed",
		left,
		top,
		width: colMetrics.width,
		height: metrics.height,
		display: "flex",
		flexDirection: "column",
		pointerEvents: "none",
		zIndex: 1e4,
		borderRadius: "var(--pt-plugin-table-radius)",
		border: `1px solid ${BORDER}`,
		background: "var(--pt-plugin-table-bg)",
		boxShadow: GHOST_SHADOW,
		overflow: "hidden"
	}, $[16] = colMetrics.width, $[17] = left, $[18] = metrics.height, $[19] = top, $[20] = t1) : t1 = $[20];
	let t2;
	if ($[21] !== cellTexts || $[22] !== hasHeader || $[23] !== metrics.rows) {
		let t3;
		$[25] !== cellTexts || $[26] !== hasHeader || $[27] !== metrics.rows.length ? (t3 = (row, index_0) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				height: row.height,
				padding: "8px 12px",
				borderBottom: index_0 < metrics.rows.length - 1 ? `1px solid ${BORDER}` : "none",
				background: hasHeader && index_0 === 0 ? "var(--pt-plugin-table-header-bg)" : void 0,
				fontWeight: hasHeader && index_0 === 0 ? HEADER_WEIGHT : 400,
				overflow: "hidden",
				whiteSpace: "nowrap",
				textOverflow: "ellipsis"
			},
			children: cellTexts[index_0]
		}, index_0), $[25] = cellTexts, $[26] = hasHeader, $[27] = metrics.rows.length, $[28] = t3) : t3 = $[28], t2 = metrics.rows.map(t3), $[21] = cellTexts, $[22] = hasHeader, $[23] = metrics.rows, $[24] = t2;
	} else t2 = $[24];
	let t3;
	return $[29] !== t1 || $[30] !== t2 ? (t3 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		contentEditable: !1,
		style: t1,
		children: t2
	}), $[29] = t1, $[30] = t2, $[31] = t3) : t3 = $[31], t3;
}
/** Left/right fade hints over the scrollport edges when the table overflows. */
function TableScrollFade(t0) {
	let $ = (0, import_compiler_runtime.c)(8), { left, right } = t0;
	if (!left && !right) return null;
	let t1;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = {
		position: "absolute",
		top: 40,
		bottom: 32,
		width: 36,
		pointerEvents: "none",
		zIndex: 7
	}, $[0] = t1) : t1 = $[0];
	let fadeBase = t1, t2;
	$[1] === left ? t2 = $[2] : (t2 = left ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		contentEditable: !1,
		"aria-hidden": "true",
		style: {
			...fadeBase,
			left: 0,
			background: "linear-gradient(to right, var(--pt-plugin-table-bg) 0%, transparent 100%)"
		}
	}) : null, $[1] = left, $[2] = t2);
	let t3;
	$[3] === right ? t3 = $[4] : (t3 = right ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		contentEditable: !1,
		"aria-hidden": "true",
		style: {
			...fadeBase,
			right: 0,
			background: "linear-gradient(to left, var(--pt-plugin-table-bg) 0%, transparent 100%)"
		}
	}) : null, $[3] = right, $[4] = t3);
	let t4;
	return $[5] !== t2 || $[6] !== t3 ? (t4 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [t2, t3] }), $[5] = t2, $[6] = t3, $[7] = t4) : t4 = $[7], t4;
}
/** Pointer offset from ghost top-left, keeps the cursor anchored where the handle was grabbed. */
function computeGhostGrabOffset(kind, index, clientX, clientY, tableRect, metrics) {
	if (!tableRect || !metrics) return {
		grabOffsetX: 0,
		grabOffsetY: 0
	};
	if (kind === "row") {
		let rowMetrics = metrics.rows[index];
		return rowMetrics ? {
			grabOffsetX: clientX - tableRect.left,
			grabOffsetY: clientY - (tableRect.top + rowMetrics.top)
		} : {
			grabOffsetX: 0,
			grabOffsetY: 0
		};
	}
	let colMetrics = metrics.cols[index];
	return colMetrics ? {
		grabOffsetX: clientX - (tableRect.left + colMetrics.left),
		grabOffsetY: clientY - tableRect.top
	} : {
		grabOffsetX: 0,
		grabOffsetY: 0
	};
}
/** The row boundary (0..rows.length) nearest to the pointer. */
function computeRowInsertIndex(clientY, tableRect, rows) {
	if (rows.length === 0) return 0;
	let y = clientY - tableRect.top, lastRow = rows[rows.length - 1];
	return nearestBoundary(y, [...rows.map((row) => row.top), lastRow.top + lastRow.height]);
}
/** The column boundary (0..cols.length) nearest to the pointer. */
function computeColInsertIndex(clientX, tableRect, cols) {
	if (cols.length === 0) return 0;
	let x = clientX - tableRect.left, lastCol = cols[cols.length - 1];
	return nearestBoundary(x, [...cols.map((col) => col.left), lastCol.left + lastCol.width]);
}
function nearestBoundary(position, boundaries) {
	let nearest = 0, best = Infinity;
	return boundaries.forEach((boundary, index) => {
		let distance = Math.abs(position - boundary);
		distance < best && (best = distance, nearest = index);
	}), nearest;
}
/** The final index of the item after dropping it before `insertBefore`. */
function reorderIndex(from, insertBefore) {
	return insertBefore === from || insertBefore === from + 1 ? from : insertBefore > from ? insertBefore - 1 : insertBefore;
}
/**
* Pointer-driven row/column reorder from a handle (IX15, B5). Below the 4px
* threshold a pointer-up is a click and selects; past it the drag tracks the
* nearest insert boundary and commits on drop.
*/
function useTableDragReorder(t0) {
	let $ = (0, import_compiler_runtime.c)(14), { tableRef, metrics, onCommitRow, onCommitCol, onSelectRow, onSelectCol } = t0, sessionRef = (0, import_react.useRef)(null), [drag, setDrag] = (0, import_react.useState)(null), t1;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t1 = () => {
		sessionRef.current = null, setDrag(null), document.body.style.userSelect = "", document.body.style.cursor = "";
	}, $[0] = t1) : t1 = $[0];
	let endSession = t1, t2;
	$[1] !== metrics || $[2] !== onCommitCol || $[3] !== onCommitRow || $[4] !== onSelectCol || $[5] !== onSelectRow || $[6] !== tableRef ? (t2 = (kind, index, event) => {
		if (event.button !== 0) return;
		event.preventDefault(), event.stopPropagation();
		let target = event.currentTarget;
		target.setPointerCapture(event.pointerId);
		let tableRect = tableRef.current?.getBoundingClientRect() ?? null, { grabOffsetX, grabOffsetY } = computeGhostGrabOffset(kind, index, event.clientX, event.clientY, tableRect, metrics);
		sessionRef.current = {
			kind,
			index,
			startX: event.clientX,
			startY: event.clientY,
			clientX: event.clientX,
			clientY: event.clientY,
			grabOffsetX,
			grabOffsetY,
			active: !1,
			insertIndex: index,
			pointerId: event.pointerId
		}, setDrag({ ...sessionRef.current }), document.body.style.userSelect = "none";
		let onMove = (moveEvent) => {
			let session = sessionRef.current;
			if (!session || moveEvent.pointerId !== session.pointerId) return;
			let dx = moveEvent.clientX - session.startX, dy = moveEvent.clientY - session.startY, active = session.active || Math.hypot(dx, dy) >= 4, table = tableRef.current, insertIndex = session.insertIndex;
			if (active && table && metrics) {
				let rect = table.getBoundingClientRect();
				insertIndex = session.kind === "row" ? computeRowInsertIndex(moveEvent.clientY, rect, metrics.rows) : computeColInsertIndex(moveEvent.clientX, rect, metrics.cols);
			}
			sessionRef.current = {
				...session,
				active,
				clientX: moveEvent.clientX,
				clientY: moveEvent.clientY,
				insertIndex
			}, setDrag({ ...sessionRef.current }), active && (document.body.style.cursor = "grabbing");
		}, onUp = (upEvent) => {
			let session_0 = sessionRef.current;
			if (session_0 && upEvent.pointerId === session_0.pointerId) {
				try {
					target.releasePointerCapture(session_0.pointerId);
				} catch {}
				session_0.active ? session_0.kind === "row" ? onCommitRow(session_0.index, session_0.insertIndex) : onCommitCol(session_0.index, session_0.insertIndex) : session_0.kind === "row" ? onSelectRow(session_0.index) : onSelectCol(session_0.index), window.removeEventListener("pointermove", onMove), window.removeEventListener("pointerup", onUp), window.removeEventListener("pointercancel", onUp), endSession();
			}
		};
		window.addEventListener("pointermove", onMove), window.addEventListener("pointerup", onUp), window.addEventListener("pointercancel", onUp);
	}, $[1] = metrics, $[2] = onCommitCol, $[3] = onCommitRow, $[4] = onSelectCol, $[5] = onSelectRow, $[6] = tableRef, $[7] = t2) : t2 = $[7];
	let onHandlePointerDown = t2, t3, t4;
	$[8] === Symbol.for("react.memo_cache_sentinel") ? (t3 = () => () => endSession(), t4 = [endSession], $[8] = t3, $[9] = t4) : (t3 = $[8], t4 = $[9]), (0, import_react.useEffect)(t3, t4);
	let t5 = !!drag?.active, t6;
	return $[10] !== drag || $[11] !== onHandlePointerDown || $[12] !== t5 ? (t6 = {
		drag,
		onHandlePointerDown,
		isDragging: t5
	}, $[10] = drag, $[11] = onHandlePointerDown, $[12] = t5, $[13] = t6) : t6 = $[13], t6;
}
/**
* Hybrid column width (IX10): columns share the width equally while the field
* fits; fixed min column width plus horizontal scroll inside the table
* container once `colCount x MIN_COL_PX` exceeds the scrollport.
*/
function useTableHorizontalLayout(scrollRef, colCount, revision) {
	let $ = (0, import_compiler_runtime.c)(10), [enforceMinColumnWidth, setEnforceMinColumnWidth] = (0, import_react.useState)(!1), t0;
	$[0] !== colCount || $[1] !== scrollRef ? (t0 = () => {
		let element = scrollRef.current;
		if (!element || colCount < 1) {
			setEnforceMinColumnWidth(!1);
			return;
		}
		let next = colCount * 140 > element.clientWidth + 2;
		setEnforceMinColumnWidth((prev) => prev === next ? prev : next);
	}, $[0] = colCount, $[1] = scrollRef, $[2] = t0) : t0 = $[2];
	let measure = t0, t1;
	$[3] !== measure || $[4] !== scrollRef ? (t1 = () => {
		let element_0 = scrollRef.current;
		if (!element_0) return;
		measure(), window.addEventListener("resize", measure);
		let observer = new ResizeObserver(measure);
		return observer.observe(element_0), element_0.firstElementChild && observer.observe(element_0.firstElementChild), () => {
			window.removeEventListener("resize", measure), observer.disconnect();
		};
	}, $[3] = measure, $[4] = scrollRef, $[5] = t1) : t1 = $[5];
	let t2;
	return $[6] !== measure || $[7] !== revision || $[8] !== scrollRef ? (t2 = [
		scrollRef,
		measure,
		revision
	], $[6] = measure, $[7] = revision, $[8] = scrollRef, $[9] = t2) : t2 = $[9], (0, import_react.useLayoutEffect)(t1, t2), enforceMinColumnWidth;
}
/** Left/right fade hints when the horizontal scrollport overflows. */
function useScrollFade(scrollRef, revision) {
	let $ = (0, import_compiler_runtime.c)(10), t0;
	$[0] === Symbol.for("react.memo_cache_sentinel") ? (t0 = {
		left: !1,
		right: !1
	}, $[0] = t0) : t0 = $[0];
	let [fade, setFade] = (0, import_react.useState)(t0), t1;
	$[1] === scrollRef ? t1 = $[2] : (t1 = () => {
		let element = scrollRef.current;
		if (!element) {
			setFade({
				left: !1,
				right: !1
			});
			return;
		}
		let { scrollLeft, scrollWidth, clientWidth } = element, overflows = scrollWidth > clientWidth + 2;
		setFade((prev) => {
			let next = {
				left: overflows && scrollLeft > 2,
				right: overflows && scrollLeft + clientWidth < scrollWidth - 2
			};
			return prev.left === next.left && prev.right === next.right ? prev : next;
		});
	}, $[1] = scrollRef, $[2] = t1);
	let measure = t1, t2;
	$[3] !== measure || $[4] !== scrollRef ? (t2 = () => {
		let element_0 = scrollRef.current;
		if (!element_0) return;
		measure(), element_0.addEventListener("scroll", measure, { passive: !0 }), window.addEventListener("resize", measure);
		let observer = new ResizeObserver(measure);
		return observer.observe(element_0), element_0.firstElementChild && observer.observe(element_0.firstElementChild), () => {
			element_0.removeEventListener("scroll", measure), window.removeEventListener("resize", measure), observer.disconnect();
		};
	}, $[3] = measure, $[4] = scrollRef, $[5] = t2) : t2 = $[5];
	let t3;
	return $[6] !== measure || $[7] !== revision || $[8] !== scrollRef ? (t3 = [
		scrollRef,
		measure,
		revision
	], $[6] = measure, $[7] = revision, $[8] = scrollRef, $[9] = t3) : t3 = $[9], (0, import_react.useEffect)(t2, t3), fade;
}
var TableDragContext = (0, import_react.createContext)(null);
/**
* The reference render for the table container: chrome (handles, lanes,
* menu, trash, drag ghost), scroll handling, and selection visuals around the
* editable `<table>`. Wire it into the container definition:
*
* ```tsx
* defineContainer({
*   type: 'table',
*   arrayField: 'rows',
*   render: (props) => <Table {...props} />,
* })
* ```
*
* The component resolves its table definition (type names, array fields)
* from the node it renders, so it works under renamed types without extra
* wiring.
*
* @public
*/
function Table(t0) {
	let $ = (0, import_compiler_runtime.c)(143), { attributes, children, node, path, portalElement, renderMenu, icons, labels, tokens } = t0, t1;
	$[0] === labels ? t1 = $[1] : (t1 = {
		...defaultLabels,
		...labels
	}, $[0] = labels, $[1] = t1);
	let resolvedLabels = t1, tokenStyle = tokens, editor = useEditor(), config = resolveTableConfig(node._type), { isTable } = createTableGuards(config), table = isTable(node) ? node : void 0, rows = table ? tableRows(config, table) : [], rowCount = rows.length, columnCount = rows[0] ? rowCells(config, rows[0]).length : 0, tableRef = (0, import_react.useRef)(null), scrollRef = (0, import_react.useRef)(null), structureRevision = rows.map((row) => `${row._key}:${rowCells(config, row).map(_temp).join(",")}`).join("|"), metrics = useTableMetrics(tableRef, structureRevision), scrollWide = useTableHorizontalLayout(scrollRef, columnCount, structureRevision), fade = useScrollFade(scrollRef, structureRevision), [active, setActive] = (0, import_react.useState)(!1), [hoverCell, setHoverCell] = (0, import_react.useState)(null), [menuOpen, setMenuOpen] = (0, import_react.useState)(!1), readOnly = useEditorSelector(editor, _temp2), t2;
	$[2] !== config || $[3] !== path ? (t2 = (snapshot_0) => {
		let selection = getTableSelection(snapshot_0, config);
		return selection && isEqualPaths(selection.tablePath, path) ? selection : null;
	}, $[2] = config, $[3] = path, $[4] = t2) : t2 = $[4];
	let tableSelection = useEditorSelector(editor, t2, isEqualTableSelection), hasCellRange = tableSelection !== null, selectedRow = tableSelection && tableSelection.rowRange[0] === tableSelection.rowRange[1] && tableSelection.colRange[0] === 0 && tableSelection.colRange[1] === columnCount - 1 ? tableSelection.rowRange[0] : null, selectedCol = tableSelection && tableSelection.colRange[0] === tableSelection.colRange[1] && tableSelection.rowRange[0] === 0 && tableSelection.rowRange[1] === rowCount - 1 ? tableSelection.colRange[0] : null, t3;
	$[5] === editor ? t3 = $[6] : (t3 = (anchorCellPath, focusCellPath) => {
		let snapshot_1 = editor.getSnapshot(), anchor = cellStartPoint(snapshot_1, anchorCellPath), focus = cellStartPoint(snapshot_1, focusCellPath);
		anchor && focus && editor.send({
			type: "select",
			at: {
				anchor,
				focus
			}
		});
	}, $[5] = editor, $[6] = t3);
	let selectCells = t3, t4;
	$[7] !== editor || $[8] !== path || $[9] !== selectCells ? (t4 = (index) => {
		let snapshot_2 = editor.getSnapshot(), row_0 = getChildren(snapshot_2, path).at(index), cells = row_0 ? getChildren(snapshot_2, row_0.path) : [], first = cells.at(0), last = cells.at(-1);
		first && last && selectCells(first.path, last.path);
	}, $[7] = editor, $[8] = path, $[9] = selectCells, $[10] = t4) : t4 = $[10];
	let selectRow = t4, t5;
	$[11] !== editor || $[12] !== path || $[13] !== selectCells ? (t5 = (index_0) => {
		let snapshot_3 = editor.getSnapshot(), rows_0 = getChildren(snapshot_3, path), firstRow = rows_0.at(0), lastRow = rows_0.at(-1), first_0 = firstRow && getChildren(snapshot_3, firstRow.path).at(index_0), last_0 = lastRow && getChildren(snapshot_3, lastRow.path).at(index_0);
		first_0 && last_0 && selectCells(first_0.path, last_0.path);
	}, $[11] = editor, $[12] = path, $[13] = selectCells, $[14] = t5) : t5 = $[14];
	let selectCol = t5, t6;
	$[15] !== editor || $[16] !== path ? (t6 = (boundary) => {
		let snapshot_4 = editor.getSnapshot(), rows_1 = getChildren(snapshot_4, path), referenceRow = rows_1.at(Math.min(boundary, rows_1.length - 1)), referenceCell = referenceRow && getChildren(snapshot_4, referenceRow.path).at(0), insideCell = referenceCell && getFirstChild(snapshot_4, referenceCell.path);
		insideCell && editor.send({
			type: "custom.insert.row",
			at: insideCell.path,
			position: boundary < rows_1.length ? "before" : "after"
		});
	}, $[15] = editor, $[16] = path, $[17] = t6) : t6 = $[17];
	let insertRow = t6, t7;
	$[18] !== editor || $[19] !== path ? (t7 = (boundary_0) => {
		let snapshot_5 = editor.getSnapshot(), firstRow_0 = getChildren(snapshot_5, path).at(0), cells_0 = firstRow_0 ? getChildren(snapshot_5, firstRow_0.path) : [], referenceCell_0 = cells_0.at(Math.min(boundary_0, cells_0.length - 1)), insideCell_0 = referenceCell_0 && getFirstChild(snapshot_5, referenceCell_0.path);
		insideCell_0 && editor.send({
			type: "custom.insert.column",
			at: insideCell_0.path,
			position: boundary_0 < cells_0.length ? "before" : "after"
		});
	}, $[18] = editor, $[19] = path, $[20] = t7) : t7 = $[20];
	let insertCol = t7, hasHeader = (Number(table?.headerRows) || 0) >= 1, t8;
	$[21] !== editor || $[22] !== hasHeader || $[23] !== path ? (t8 = () => {
		editor.send({
			type: "block.set",
			at: path,
			props: { headerRows: +!hasHeader }
		});
	}, $[21] = editor, $[22] = hasHeader, $[23] = path, $[24] = t8) : t8 = $[24];
	let toggleHeader = t8, t9;
	$[25] !== editor || $[26] !== path || $[27] !== selectCells ? (t9 = () => {
		let snapshot_6 = editor.getSnapshot(), rows_2 = getChildren(snapshot_6, path), firstRow_1 = rows_2.at(0), lastRow_0 = rows_2.at(-1), first_1 = firstRow_1 && getChildren(snapshot_6, firstRow_1.path).at(0), last_1 = lastRow_0 && getChildren(snapshot_6, lastRow_0.path).at(-1);
		first_1 && last_1 && selectCells(first_1.path, last_1.path);
	}, $[25] = editor, $[26] = path, $[27] = selectCells, $[28] = t9) : t9 = $[28];
	let selectTable = t9, t10;
	$[29] !== editor || $[30] !== path ? (t10 = () => {
		let snapshot_7 = editor.getSnapshot(), firstRow_2 = getChildren(snapshot_7, path).at(0), cell = firstRow_2 && getChildren(snapshot_7, firstRow_2.path).at(0), insideCell_1 = cell && getFirstChild(snapshot_7, cell.path);
		insideCell_1 && editor.send({
			type: "custom.unset.table",
			at: insideCell_1.path
		});
	}, $[29] = editor, $[30] = path, $[31] = t10) : t10 = $[31];
	let deleteTable = t10, t11;
	$[32] !== editor || $[33] !== path ? (t11 = (index_1) => {
		let snapshot_8 = editor.getSnapshot(), row_1 = getChildren(snapshot_8, path).at(index_1), cell_0 = row_1 && getChildren(snapshot_8, row_1.path).at(0), insideCell_2 = cell_0 && getFirstChild(snapshot_8, cell_0.path);
		insideCell_2 && editor.send({
			type: "custom.unset.row",
			at: insideCell_2.path
		});
	}, $[32] = editor, $[33] = path, $[34] = t11) : t11 = $[34];
	let deleteRow = t11, t12;
	$[35] !== editor || $[36] !== path ? (t12 = (index_2) => {
		let snapshot_9 = editor.getSnapshot(), firstRow_3 = getChildren(snapshot_9, path).at(0), cell_1 = firstRow_3 && getChildren(snapshot_9, firstRow_3.path).at(index_2), insideCell_3 = cell_1 && getFirstChild(snapshot_9, cell_1.path);
		insideCell_3 && editor.send({
			type: "custom.unset.column",
			at: insideCell_3.path
		});
	}, $[35] = editor, $[36] = path, $[37] = t12) : t12 = $[37];
	let deleteCol = t12, t13;
	$[38] !== editor || $[39] !== path ? (t13 = (from, insertBefore) => {
		let finalIndex = reorderIndex(from, insertBefore);
		if (finalIndex === from) return;
		let snapshot_10 = editor.getSnapshot(), rows_3 = getChildren(snapshot_10, path), origin = rows_3.at(from), destination = rows_3.at(finalIndex);
		origin && destination && editor.send({
			type: "custom.move.row",
			at: origin.path,
			to: destination.path
		});
	}, $[38] = editor, $[39] = path, $[40] = t13) : t13 = $[40];
	let commitRowDrag = t13, t14;
	$[41] !== editor || $[42] !== path ? (t14 = (from_0, insertBefore_0) => {
		let finalIndex_0 = reorderIndex(from_0, insertBefore_0);
		if (finalIndex_0 === from_0) return;
		let snapshot_11 = editor.getSnapshot(), firstRow_4 = getChildren(snapshot_11, path).at(0), cells_1 = firstRow_4 ? getChildren(snapshot_11, firstRow_4.path) : [], origin_0 = cells_1.at(from_0), destination_0 = cells_1.at(finalIndex_0);
		origin_0 && destination_0 && editor.send({
			type: "custom.move.column",
			at: origin_0.path,
			to: destination_0.path
		});
	}, $[41] = editor, $[42] = path, $[43] = t14) : t14 = $[43];
	let commitColDrag = t14, t15;
	$[44] !== commitColDrag || $[45] !== commitRowDrag || $[46] !== metrics || $[47] !== selectCol || $[48] !== selectRow ? (t15 = {
		tableRef,
		metrics,
		onCommitRow: commitRowDrag,
		onCommitCol: commitColDrag,
		onSelectRow: selectRow,
		onSelectCol: selectCol
	}, $[44] = commitColDrag, $[45] = commitRowDrag, $[46] = metrics, $[47] = selectCol, $[48] = selectRow, $[49] = t15) : t15 = $[49];
	let { drag, onHandlePointerDown } = useTableDragReorder(t15), activeDragKind = drag?.active ? drag.kind : null, activeDragIndex = drag?.active ? drag.index : null, dragKind = drag?.kind ?? null, dragIndex = drag?.index ?? null, t16;
	$[50] !== activeDragIndex || $[51] !== activeDragKind ? (t16 = activeDragKind !== null && activeDragIndex !== null ? {
		kind: activeDragKind,
		index: activeDragIndex
	} : null, $[50] = activeDragIndex, $[51] = activeDragKind, $[52] = t16) : t16 = $[52];
	let dragContextValue = t16, t17;
	if ($[53] !== dragIndex || $[54] !== dragKind || $[55] !== editor || $[56] !== path) {
		bb0: {
			if (dragKind === null || dragIndex === null) {
				t17 = null;
				break bb0;
			}
			let snapshot_12 = editor.getSnapshot(), rows_4 = getChildren(snapshot_12, path);
			if (dragKind === "row") {
				let row_2 = rows_4.at(dragIndex);
				if (!row_2) {
					t17 = null;
					break bb0;
				}
				t17 = getChildren(snapshot_12, row_2.path).map((cell_2) => getText(snapshot_12, cell_2.path) ?? "");
				break bb0;
			}
			t17 = rows_4.map((row_3) => {
				let cell_3 = getChildren(snapshot_12, row_3.path).at(dragIndex);
				return cell_3 ? getText(snapshot_12, cell_3.path) ?? "" : "";
			});
		}
		$[53] = dragIndex, $[54] = dragKind, $[55] = editor, $[56] = path, $[57] = t17;
	} else t17 = $[57];
	let ghostCellTexts = t17, t18;
	$[58] === metrics ? t18 = $[59] : (t18 = (event) => {
		let rect = tableRef.current?.getBoundingClientRect();
		if (!rect || !metrics) return;
		let relY = event.clientY - rect.top, relX = event.clientX - rect.left, row_4 = metrics.rows.findIndex((candidate) => relY >= candidate.top && relY < candidate.top + candidate.height), col = metrics.cols.findIndex((candidate_0) => relX >= candidate_0.left && relX < candidate_0.left + candidate_0.width), lastRow_1 = metrics.rows.at(-1);
		row_4 === -1 && lastRow_1 && relY >= lastRow_1.top && relY <= metrics.height + 20 && (row_4 = metrics.rows.length - 1);
		let lastCol = metrics.cols.at(-1);
		col === -1 && lastCol && relX >= lastCol.left && relX <= metrics.width + 20 && (col = metrics.cols.length - 1), setHoverCell(row_4 >= 0 && col >= 0 ? {
			row: row_4,
			col
		} : null);
	}, $[58] = metrics, $[59] = t18);
	let onMouseMove = t18, t19, t20;
	$[60] === Symbol.for("react.memo_cache_sentinel") ? (t19 = () => setActive(!0), t20 = () => {
		setActive(!1), setHoverCell(null);
	}, $[60] = t19, $[61] = t20) : (t19 = $[60], t20 = $[61]);
	let t21 = scrollWide ? "auto" : void 0, t22 = scrollWide ? 12 : void 0, t23;
	$[62] !== t21 || $[63] !== t22 ? (t23 = {
		overflowX: t21,
		paddingBottom: t22
	}, $[62] = t21, $[63] = t22, $[64] = t23) : t23 = $[64];
	let t24 = scrollWide ? columnCount * 140 + 32 : void 0, t25;
	$[65] === t24 ? t25 = $[66] : (t25 = {
		position: "relative",
		padding: "20px 20px 20px 12px",
		width: t24
	}, $[65] = t24, $[66] = t25);
	let t26 = hasCellRange ? "" : void 0, t27;
	$[67] === columnCount ? t27 = $[68] : (t27 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("colgroup", {
		contentEditable: !1,
		children: Array.from({ length: columnCount }, _temp3)
	}), $[67] = columnCount, $[68] = t27);
	let t28;
	$[69] !== children || $[70] !== dragContextValue ? (t28 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableDragContext.Provider, {
		value: dragContextValue,
		children
	}) }), $[69] = children, $[70] = dragContextValue, $[71] = t28) : t28 = $[71];
	let t29;
	$[72] !== t26 || $[73] !== t27 || $[74] !== t28 ? (t29 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
		ref: tableRef,
		className: "pt-plugin-table",
		"data-pt-plugin-table-cell-range": t26,
		children: [t27, t28]
	}), $[72] = t26, $[73] = t27, $[74] = t28, $[75] = t29) : t29 = $[75];
	let t30;
	$[76] !== active || $[77] !== drag || $[78] !== hoverCell || $[79] !== insertCol || $[80] !== insertRow || $[81] !== metrics || $[82] !== onHandlePointerDown || $[83] !== readOnly || $[84] !== resolvedLabels || $[85] !== selectCol || $[86] !== selectRow || $[87] !== selectedCol || $[88] !== selectedRow ? (t30 = readOnly ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableChrome, {
		labels: resolvedLabels,
		metrics,
		active,
		hoverCell,
		selectedRow,
		selectedCol,
		onHandlePointerDown,
		onHandleKeyboardSelect: (kind, index_4) => {
			kind === "row" ? selectRow(index_4) : selectCol(index_4);
		},
		drag,
		onInsertRow: insertRow,
		onInsertCol: insertCol
	}), $[76] = active, $[77] = drag, $[78] = hoverCell, $[79] = insertCol, $[80] = insertRow, $[81] = metrics, $[82] = onHandlePointerDown, $[83] = readOnly, $[84] = resolvedLabels, $[85] = selectCol, $[86] = selectRow, $[87] = selectedCol, $[88] = selectedRow, $[89] = t30) : t30 = $[89];
	let t31;
	$[90] !== t25 || $[91] !== t29 || $[92] !== t30 ? (t31 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-plugin-table-inner",
		style: t25,
		children: [t29, t30]
	}), $[90] = t25, $[91] = t29, $[92] = t30, $[93] = t31) : t31 = $[93];
	let t32;
	$[94] !== t23 || $[95] !== t31 ? (t32 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: scrollRef,
		className: "pt-plugin-table-scroll",
		style: t23,
		children: t31
	}), $[94] = t23, $[95] = t31, $[96] = t32) : t32 = $[96];
	let t33;
	$[97] !== drag || $[98] !== ghostCellTexts || $[99] !== hasHeader || $[100] !== metrics || $[101] !== readOnly ? (t33 = readOnly ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReorderGhost, {
		drag,
		metrics,
		hasHeader,
		cellTexts: ghostCellTexts
	}), $[97] = drag, $[98] = ghostCellTexts, $[99] = hasHeader, $[100] = metrics, $[101] = readOnly, $[102] = t33) : t33 = $[102];
	let t34;
	$[103] !== active || $[104] !== deleteTable || $[105] !== hasHeader || $[106] !== menuOpen || $[107] !== portalElement || $[108] !== readOnly || $[109] !== renderMenu || $[110] !== resolvedLabels || $[111] !== scrollWide || $[112] !== selectTable || $[113] !== toggleHeader || $[114] !== tokenStyle ? (t34 = readOnly ? null : renderMenu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableMenuAnchor, {
		right: scrollWide ? 0 : 20,
		visible: active || menuOpen,
		children: renderMenu({
			hasHeader,
			onToggleHeader: toggleHeader,
			onSelectTable: selectTable,
			onDeleteTable: deleteTable,
			onOpenChange: setMenuOpen
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableMenu, {
		labels: resolvedLabels,
		tokenStyle,
		right: scrollWide ? 0 : 20,
		active,
		portalElement,
		handlers: {
			hasHeader,
			onToggleHeader: toggleHeader,
			onSelectTable: selectTable,
			onDeleteTable: deleteTable
		}
	}), $[103] = active, $[104] = deleteTable, $[105] = hasHeader, $[106] = menuOpen, $[107] = portalElement, $[108] = readOnly, $[109] = renderMenu, $[110] = resolvedLabels, $[111] = scrollWide, $[112] = selectTable, $[113] = toggleHeader, $[114] = tokenStyle, $[115] = t34) : t34 = $[115];
	let t35;
	$[116] !== fade.left || $[117] !== fade.right ? (t35 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableScrollFade, {
		left: fade.left,
		right: fade.right
	}), $[116] = fade.left, $[117] = fade.right, $[118] = t35) : t35 = $[118];
	let t36;
	$[119] !== columnCount || $[120] !== deleteCol || $[121] !== deleteRow || $[122] !== icons?.trash || $[123] !== metrics || $[124] !== portalElement || $[125] !== readOnly || $[126] !== resolvedLabels || $[127] !== rowCount || $[128] !== selectedCol || $[129] !== selectedRow || $[130] !== tokenStyle ? (t36 = readOnly ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableTrashLayer, {
		labels: resolvedLabels,
		tokenStyle,
		tableRef,
		metrics,
		portalElement,
		trashIcon: icons?.trash,
		selectedRow,
		selectedCol,
		canDeleteRow: rowCount > 1,
		canDeleteCol: columnCount > 1,
		onDeleteRow: deleteRow,
		onDeleteCol: deleteCol
	}), $[119] = columnCount, $[120] = deleteCol, $[121] = deleteRow, $[122] = icons?.trash, $[123] = metrics, $[124] = portalElement, $[125] = readOnly, $[126] = resolvedLabels, $[127] = rowCount, $[128] = selectedCol, $[129] = selectedRow, $[130] = tokenStyle, $[131] = t36) : t36 = $[131];
	let t37;
	$[132] !== onMouseMove || $[133] !== t32 || $[134] !== t33 || $[135] !== t34 || $[136] !== t35 || $[137] !== t36 || $[138] !== tokenStyle ? (t37 = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-plugin-table-chrome",
		style: tokenStyle,
		onMouseEnter: t19,
		onMouseLeave: t20,
		onMouseMove,
		children: [
			t32,
			t33,
			t34,
			t35,
			t36
		]
	}), $[132] = onMouseMove, $[133] = t32, $[134] = t33, $[135] = t34, $[136] = t35, $[137] = t36, $[138] = tokenStyle, $[139] = t37) : t37 = $[139];
	let t38;
	return $[140] !== attributes || $[141] !== t37 ? (t38 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		...attributes,
		children: t37
	}), $[140] = attributes, $[141] = t37, $[142] = t38) : t38 = $[142], t38;
}
function _temp3(_, index_3) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", {}, index_3);
}
function _temp2(snapshot) {
	return snapshot.context.readOnly;
}
function _temp(rowCell) {
	return rowCell._key;
}
/**
* The reference render for the `row` container.
*
* @public
*/
function TableRow(t0) {
	let $ = (0, import_compiler_runtime.c)(4), { attributes, children, selected } = t0, t1 = selected ? "" : void 0, t2;
	return $[0] !== attributes || $[1] !== children || $[2] !== t1 ? (t2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
		...attributes,
		"data-pt-plugin-table-selected": t1,
		children
	}), $[0] = attributes, $[1] = children, $[2] = t1, $[3] = t2) : t2 = $[3], t2;
}
/**
* The reference render for the `cell` container. Cells read the derived
* `getTableSelection` (a rectangle) and draw the grey grid + selection
* outline + overlay per cell. Position and header state come from resolving
* the cell -> row -> table by path.
*
* @public
*/
function TableCell(t0) {
	let $ = (0, import_compiler_runtime.c)(15), { attributes, children, node, path } = t0, editor = useEditor(), t1;
	$[0] === node._type ? t1 = $[1] : (t1 = resolveTableConfig(node._type), $[0] = node._type, $[1] = t1);
	let config = t1, t2;
	$[2] !== config || $[3] !== path ? (t2 = (snapshot) => {
		let { isCell, isRow, isTable } = createTableGuards(config), cell = getEnclosingBlock(snapshot, path, { match: isCell }), row = cell && getParent(snapshot, cell.path, { match: isRow }), table = row && getParent(snapshot, row.path, { match: isTable });
		if (!cell || !row || !table) return null;
		let tableRowsList = tableRows(config, table.node), rowIdx = tableRowsList.findIndex((candidate) => candidate._key === row.node._key), colIdx = rowCells(config, row.node).findIndex((candidate_0) => candidate_0._key === cell.node._key), selection = getTableSelection(snapshot, config), range = selection && isEqualPaths(selection.tablePath, table.path) ? {
			r0: selection.rowRange[0],
			r1: selection.rowRange[1],
			c0: selection.colRange[0],
			c1: selection.colRange[1]
		} : null, firstRow = tableRowsList[0];
		return {
			rowIdx,
			colIdx,
			rowCount: tableRowsList.length,
			colCount: firstRow ? rowCells(config, firstRow).length : 0,
			isHeader: (Number(table.node.headerRows) || 0) >= 1 && rowIdx === 0,
			range
		};
	}, $[2] = config, $[3] = path, $[4] = t2) : t2 = $[4];
	let descriptor = useEditorSelector(editor, t2, isEqualCellDescriptor), dragContext = (0, import_react.useContext)(TableDragContext), dimmed = descriptor !== null && dragContext !== null && (dragContext.kind === "row" ? descriptor.rowIdx === dragContext.index : descriptor.colIdx === dragContext.index), t3;
	$[5] === descriptor ? t3 = $[6] : (t3 = descriptor ? cellStyle(descriptor) : void 0, $[5] = descriptor, $[6] = t3);
	let style = t3, t4 = descriptor?.isHeader ? "" : void 0, t5;
	$[7] !== dimmed || $[8] !== style ? (t5 = dimmed ? {
		...style,
		opacity: .35
	} : style, $[7] = dimmed, $[8] = style, $[9] = t5) : t5 = $[9];
	let t6;
	return $[10] !== attributes || $[11] !== children || $[12] !== t4 || $[13] !== t5 ? (t6 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
		...attributes,
		"data-pt-plugin-table-header": t4,
		style: t5,
		children
	}), $[10] = attributes, $[11] = children, $[12] = t4, $[13] = t5, $[14] = t6) : t6 = $[14], t6;
}
/** The point at the start of a cell's first block. */
function cellStartPoint(snapshot, cellPath) {
	let firstChild = getFirstChild(snapshot, cellPath), block = firstChild && getBlock(snapshot, firstChild.path);
	return block ? getBlockStartPoint({
		context: snapshot.context,
		block
	}) : null;
}
function isEqualTableSelection(a, b) {
	return a === b ? !0 : !a || !b ? !1 : a.rowRange[0] === b.rowRange[0] && a.rowRange[1] === b.rowRange[1] && a.colRange[0] === b.colRange[0] && a.colRange[1] === b.colRange[1] && isEqualPaths(a.tablePath, b.tablePath);
}
function isEqualCellDescriptor(a, b) {
	return a === b ? !0 : !a || !b ? !1 : a.rowIdx === b.rowIdx && a.colIdx === b.colIdx && a.rowCount === b.rowCount && a.colCount === b.colCount && a.isHeader === b.isHeader && isEqualCellRange(a.range, b.range);
}
function isEqualCellRange(a, b) {
	return a === b ? !0 : !a || !b ? !1 : a.r0 === b.r0 && a.r1 === b.r1 && a.c0 === b.c0 && a.c1 === b.c1;
}
/**
* The pre-wired container definitions: canonical type names and array
* fields with the reference renders. Pass to `defineTable` for the
* reference UI:
*
* ```tsx
* import {defineTable} from '@portabletext/plugin-table'
* import {referenceContainers} from '@portabletext/plugin-table/ui'
*
* export const table = defineTable({containers: referenceContainers})
* ```
*
* @public
*/
var referenceContainers = {
	table: defineContainer({
		type: "table",
		arrayField: "rows",
		render: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, { ...props })
	}),
	row: defineContainer({
		type: "row",
		arrayField: "cells",
		render: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { ...props })
	}),
	cell: defineContainer({
		type: "cell",
		arrayField: "value",
		render: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { ...props })
	})
};
//#endregion
export { referenceContainers as n, defineTable as r, Table as t };
