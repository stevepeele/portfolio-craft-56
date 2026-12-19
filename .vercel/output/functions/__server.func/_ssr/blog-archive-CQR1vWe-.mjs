//#region node_modules/.nitro/vite/services/ssr/assets/blog-archive-CQR1vWe-.js
function archivePageCount(count, pageSize = 8) {
	if (count <= 0) return 1;
	return Math.ceil(count / pageSize);
}
/** Page numbers from the URL. Missing or invalid values are the first page. */
function parseArchivePage(value) {
	const raw = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
	if (!Number.isFinite(raw) || raw < 1) return 1;
	return Math.floor(raw);
}
function clampArchivePage(page, pageCount) {
	const safeCount = Math.max(1, pageCount);
	if (!Number.isFinite(page) || page < 1) return 1;
	return Math.min(Math.floor(page), safeCount);
}
function sliceArchive(items, page, pageSize = 8) {
	const start = (clampArchivePage(page, archivePageCount(items.length, pageSize)) - 1) * pageSize;
	return items.slice(start, start + pageSize);
}
//#endregion
export { sliceArchive as i, clampArchivePage as n, parseArchivePage as r, archivePageCount as t };
