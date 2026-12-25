const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dist-CmSft0xD.js","./maplibre-gl-raster-BkJpvchR.js","./decode-COf_mInb.js","./build-BcV0NQNt.js","./preload-helper-CpbbYwza.js","./pool-DwO2Qfi_.js","./dist-BGR4pmSu.js","./src-DOHfKXtQ.js","./dist-CGfk_nLQ.js","./dist-C4If46eE.js","./rolldown-runtime-5tRUasCf.js","./probe-log-BFMlxtxp.js","./webgl-device-B9iEmQNL.js","./stats-manager-BHoCJ2PJ.js","./array-utils-flat-Dw4mwYaA.js","./get-attribute-from-layouts-BFAQ0ju9.js","./image-types-C_Yp5Sj8.js","./dynamic-buffer-B6a8l87V.js","./clip-space-5REhOTcX.js","./model-CHz4T7Rf.js","./normalize-byte-colors-CSH6MYEm.js","./buffer-transform-CWLwUqpD.js","./lighting-DkJ4DUzo.js","./expression-BJTc4Nus.js","./webgpu-CfEV1OaF.js","./computation-DaLPoaGc.js","./dist-Boz7XO7S.js","./cube-geometry-CmTi4-PE.js","./dist-DSvvC0a1.js","./dist-CmyHjgsU.js","./mesh-simplification-By145s-Y.js","./dist-DrEcHKRu.js","./a5-CknwlILZ.js","./h3-js.es-BMowXGWd.js","./XMLParser-BY58xE0p.js","./ieee754-Dln1Ngo9.js","./maplibre-B8YimI8_.js","./dist-CzpNqvz6.js","./maplibre-gl-time-slider-B1FnODS6.js","./dist-A_c7kyEy.js","./maplibre-earth-engine-D1lyWGqT.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-CpbbYwza.js";
import { r as DEFAULT_LAYER_STYLE } from "./style-DIFKI2eo.js";
import { i as useAppStore } from "./store-0FOWm-BM.js";
import { t as LocalizedError } from "./localized-error-CNUNnmyC.js";
import { f as toEpochMsAxis, i as getTemporalLayerAdapter, o as isSelectorTimeBinding, s as nearestTimeIndex } from "./temporal-layers-B-1LELQm.js";
import { i as getActiveTimeSliderControl } from "./time-slider-state-BtzWOQw6.js";
import { _ as withArcGISContingentValues, a as arcGISServerManagedFields, c as arcGISObjectId, i as arcGISNewFeatureProperties, o as arcGISEditAttributes, s as arcGISEditCapabilities, x as resolveArcGISFieldDomain } from "./arcgis-defaults-BUc_PGUS.js";
import { s as arcGISFeatureLayerConnection } from "./arcgis-layer-Bv21_3CT.js";
import "./temporal-layers-oA_1mSFt.js";
import { i as usesMosaicManifest } from "./time-slider-tile-sample-BQMSRW9V.js";
import { a as closeTauriOauthPopups, d as oauthClientIdValue, f as preloadEarthEngineAuthLibrary, i as clearEarthEngineFunctionInfo, m as shouldUseTauriEarthEngineOAuth, n as authenticateEarthEngine, p as projectValue, s as importMetaEnv } from "./earth-engine-auth-BSGfMOML.js";
// ../../packages/plugins/src/planetary-computer-labels.ts
var DEFAULT_LABELS = {
	stacBrowser: "Browse in STAC catalogs",
	stacBrowserTitle: "Open this collection in the STAC catalogs panel to add point clouds, GeoParquet, Zarr, and other assets the raster tiler cannot draw",
	timeSlider: "Animate in Time slider",
	timeSliderTitle: "Step through these results by date in the Time slider and chart a pixel through time",
	colorbar: "Show colorbar",
	colorbarTitle: "Add a colorbar for this layer's colormap and value range to the map",
	clipToMap: "Add clip to map",
	clipToMapTitle: "Clip this scene to the drawn box (or the map view) and add its raw band values as a raster layer for analysis",
	clipLayerName: "{{item}} clip",
	clipOutsideItem: "The clip area does not overlap this scene. Draw a box inside its footprint or move the map over it.",
	clipUnavailable: "This scene cannot be added as a clip on this map.",
	timeSeriesLayerName: "{{collection}} time series",
	timeSliderNeedsDates: "At least two results with different dates are needed for a time series.",
	timeSliderUnavailable: "The Time slider is not available on this map."
};
var planetaryComputerLabels = DEFAULT_LABELS;
/**
* Sets the translated strings for the panel's GeoLibre buttons.
*
* The buttons read these when they are drawn, so a language switch shows up the
* next time the panel renders a view.
*
* @param next - The translated labels; missing keys keep their English default.
*/
function setPlanetaryComputerLabels(next) {
	planetaryComputerLabels = {
		...DEFAULT_LABELS,
		...next
	};
}
// ../../packages/plugins/src/plugins/time-slider-pixel-identify.ts
/** Raised when the click falls outside the data rather than failing to read it.
* The caller reports "no data here" instead of an error. */
var PixelOutsideCoverageError = class extends Error {
	constructor(message = "The clicked point is outside this layer's coverage.") {
		super(message);
		this.name = "PixelOutsideCoverageError";
	}
};
/**
* Whether a Time Slider source spec exposes readable source pixels.
*
* @param type - The spec's `type` discriminant.
* @returns True for `cog` and `mosaic` sources.
*/
function isPixelIdentifiableSourceType(type) {
	return type === "cog" || type === "mosaic";
}
/**
* Resolves the concrete COG URL to range-read for one source at one date.
*
* A COG source resolves straight to the file. A mosaic resolves to a manifest
* listing many COGs, so the asset covering the click has to be found first —
* except when the "mosaic" is really an engine-rewritten COG (see
* {@link usesMosaicManifest}), which is read directly.
*
* Shared with the pixel time-series module so a value charted over time and a
* value identified at the current date are always read from the same file.
*
* @param spec - The COG or mosaic source spec.
* @param resolvedUrl - The URL the spec's template resolved to for this date.
* @param lngLat - The clicked location, `[lng, lat]` in WGS84.
* @param signal - Aborts the manifest fetch.
* @returns The COG URL to read, or null when a mosaic has no asset covering the
*   point.
* @throws When the manifest cannot be fetched (network, CORS, or no file for
*   this date).
*/
async function resolvePixelReadUrl(spec, resolvedUrl, lngLat, signal) {
	if (!usesMosaicManifest(spec, resolvedUrl)) return resolvedUrl;
	const { loadMosaic, MosaicUnsupportedError } = await __vitePreload(async () => {
		const { loadMosaic, MosaicUnsupportedError } = await import("./dist-CmSft0xD.js");
		return {
			loadMosaic,
			MosaicUnsupportedError
		};
	}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]), import.meta.url);
	try {
		return pickMosaicAsset((await loadMosaic(resolvedUrl, signal)).assets, lngLat);
	} catch (error) {
		if (error instanceof MosaicUnsupportedError) return resolvedUrl;
		throw error;
	}
}
/**
* Look up a Time Slider source by id, when it is pixel-readable.
*
* @param sourceId - The source id (equals the mirrored store layer id).
* @returns The COG or mosaic spec, or null when the dock is closed, the id is
*   unknown, or the source is an XYZ/WMS/GeoJSON one.
*/
function getPixelIdentifiableSource(sourceId) {
	const control = getActiveTimeSliderControl();
	if (!control) return null;
	const spec = control.getSources().find((candidate) => candidate.id === sourceId);
	if (!spec || !isPixelIdentifiableSourceType(spec.type)) return null;
	return spec;
}
/** Format a date as `YYYY-MM-DD` in UTC, matching the pixel-series module. */
function isoDate$1(date) {
	return date.toISOString().slice(0, 10);
}
/** Whether a WGS84 point falls inside a `[minX, minY, maxX, maxY]` bbox. */
function bboxContains(bbox, lng, lat) {
	return lng >= bbox[0] && lng <= bbox[2] && lat >= bbox[1] && lat <= bbox[3];
}
/**
* Pick the mosaic asset to read a point from.
*
* Mosaic assets overlap at their seams, so a point can fall inside several
* bboxes. Prefer the smallest matching asset: overlapping tiles in a mosaic are
* conventionally ordered coarse-to-fine, and the tighter bbox is the one whose
* centre the point is nearest, so it is the least likely to be reading the
* feathered edge of a neighbouring scene.
*
* @param assets - The parsed mosaic's assets.
* @param lngLat - The clicked location, `[lng, lat]` in WGS84.
* @returns The asset URL to read, or null when no asset covers the point.
*/
function pickMosaicAsset(assets, lngLat) {
	const [lng, lat] = lngLat;
	let best = null;
	for (const asset of assets) {
		if (!bboxContains(asset.bbox, lng, lat)) continue;
		const area = (asset.bbox[2] - asset.bbox[0]) * (asset.bbox[3] - asset.bbox[1]);
		if (!best || area < best.area) best = {
			url: asset.url,
			area
		};
	}
	return best?.url ?? null;
}
/**
* Read every band value at one point for a Time Slider COG or mosaic source, at
* the timeline's current date.
*
* @param sourceId - The source id (equals the mirrored store layer id).
* @param lngLat - The clicked location, `[lng, lat]` in WGS84.
* @param options - Optional abort signal.
* @returns The reading, or null when the pixel falls outside the image grid.
* @throws {PixelOutsideCoverageError} When a mosaic has no asset covering the
*   point — a miss in space rather than a failed read.
* @throws When the source is unknown/not pixel-readable, or the COG cannot be
*   opened (network, CORS, or a missing file for this date).
*/
async function identifyTimeSliderPixel(sourceId, lngLat, options = {}) {
	const { signal } = options;
	const control = getActiveTimeSliderControl();
	const spec = getPixelIdentifiableSource(sourceId);
	if (!control || !spec) throw new Error("This Time Slider source has no readable pixels.");
	const date = control.getCurrentDate();
	const { resolveUrl } = await __vitePreload(async () => {
		const { resolveUrl } = await import("./dist-CzpNqvz6.js");
		return { resolveUrl };
	}, __vite__mapDeps([37,38,4]), import.meta.url);
	const resolved = await resolveUrl(spec.url, date);
	if (signal?.aborted) return null;
	const url = await resolvePixelReadUrl(spec, resolved, lngLat, signal);
	if (signal?.aborted) return null;
	if (!url) throw new PixelOutsideCoverageError();
	const { loadGeoTIFF, readBandNames, readPixelValues } = await __vitePreload(async () => {
		const { loadGeoTIFF, readBandNames, readPixelValues } = await import("./dist-CmSft0xD.js");
		return {
			loadGeoTIFF,
			readBandNames,
			readPixelValues
		};
	}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]), import.meta.url);
	const tiff = await loadGeoTIFF(url);
	if (signal?.aborted) return null;
	const reading = await readPixelValues(tiff, lngLat, {
		signal,
		bandNames: readBandNames(tiff)
	});
	if (!reading || reading.bands.length === 0) return null;
	return {
		sourceId,
		date: isoDate$1(date),
		url,
		bands: reading.bands
	};
}
if (typeof window !== "undefined") window.__GEOLIBRE_TIME_SLIDER__ = Object.freeze({ identifyPixelAt: identifyTimeSliderPixel });
// ../../packages/plugins/src/plugins/time-slider-pixel-series.ts
/** Default cap on timeline steps, balancing detail against many range reads. */
var DEFAULT_MAX_STEPS = 120;
/** Concurrent COG reads. Keeps the stack query responsive without flooding. */
var READ_CONCURRENCY = 6;
var pixelSeriesReaderFactories = /* @__PURE__ */ new Set();
/**
* Lets another plugin make one of its Time Slider sources chartable.
*
* The built-in reader range-reads a COG (or a mosaic's COG) per date. A source
* drawn from rendered tiles has no file to read, but its owner may be able to
* fetch the source values another way: a Planetary Computer stack is an XYZ
* source whose pixel values come from the Data API's point endpoint.
*
* @param factory - Recognizes the plugin's sources and returns their reader.
* @returns A function that unregisters the factory.
*/
function registerPixelSeriesReader(factory) {
	pixelSeriesReaderFactories.add(factory);
	return () => pixelSeriesReaderFactories.delete(factory);
}
/**
* The plugin-supplied reader for a source, if any plugin claims it.
*
* @param spec - A Time Slider source.
* @returns The reader, or null when no registered factory recognizes the source.
*/
function pluginPixelSeriesReader(spec) {
	for (const factory of pixelSeriesReaderFactories) {
		const reader = factory(spec);
		if (reader) return reader;
	}
	return null;
}
/**
* Every chartable source on the active Time Slider, in dock order: the
* COG/mosaic sources the built-in reader handles plus any source a plugin
* registered a reader for.
*
* @returns The sources, or an empty array when the dock is closed or has none.
*/
function getTimeSliderSeriesSources() {
	const control = getActiveTimeSliderControl();
	if (!control) return [];
	const sources = [];
	for (const spec of control.getSources()) {
		const reader = pluginPixelSeriesReader(spec);
		if (reader || isPixelIdentifiableSourceType(spec.type)) sources.push({
			spec,
			reader
		});
	}
	return sources;
}
/**
* Layers bound to the Time Slider through their own time dimension (a Zarr
* cube) whose adapter can read values at a point, in Layers-panel order. These
* are not Time Slider sources: the slider steps them through
* `layer.metadata.timeBinding`, so they are found on the store instead.
*
* @returns The chartable layers, or an empty array when the dock is closed.
*/
function getSelectorSeriesLayers() {
	if (!getActiveTimeSliderControl()) return [];
	const layers = [];
	for (const layer of useAppStore.getState().layers) {
		if (!isSelectorTimeBinding(layer.metadata?.timeBinding)) continue;
		const adapter = getTemporalLayerAdapter(layer.id);
		if (!adapter?.readPointSeries) continue;
		const axis = toEpochMsAxis(adapter.getTimeValues());
		if (!axis) continue;
		layers.push({
			id: layer.id,
			name: layer.name,
			url: typeof layer.source.url === "string" ? layer.source.url : "",
			axis,
			valueName: adapter.valueName ?? null,
			readPointSeries: adapter.readPointSeries
		});
	}
	return layers;
}
/**
* Maps each timeline step to the nearest slice of a layer's time axis, the same
* snapping the slider uses to pick the slice it displays, so a charted value is
* the one shown on the map at that step.
*
* @param steps - The timeline steps being charted.
* @param axis - The layer's time axis in epoch milliseconds.
* @returns The axis index per step (-1 where the axis has no usable value), and
*   the distinct indices to read.
*/
function stepAxisIndices(steps, axis) {
	const perStep = steps.map((date) => nearestTimeIndex(axis, date.getTime()));
	return {
		perStep,
		unique: [...new Set(perStep.filter((index) => index >= 0))]
	};
}
/** Time slices per Zarr point query; batches run READ_CONCURRENCY at a time. */
var SELECTOR_BATCH_SIZE = 8;
/**
* The pixel-readable sources currently configured on the active Time Slider, in
* dock order.
*
* COG *and* mosaic sources qualify: both carry real source values behind a
* per-date URL, and both are read here with the same client-side GeoTIFF
* reader — a mosaic just resolves through its manifest to the asset covering
* the click first. This is deliberately the same set Identify accepts
* ({@link isPixelIdentifiableSourceType}), so a source the Layers panel offers
* to identify can also be charted.
*
* Accepting both is not optional for COG support either: the library renders a
* COG through its mosaic adapter on the `gpu`/`wasm` engines and rewrites the
* reported spec to `type: 'mosaic'`, and the dock's COG form defaults to `gpu`.
* Matching only `type === 'cog'` therefore hid the chart for the ordinary case
* of a COG stack added through the dock.
*
* @returns The COG/mosaic source specs, or an empty array when the dock is
*   closed or has none (XYZ/WMS are pre-rendered picture tiles with no source
*   values, and GeoJSON is not raster data).
*/
function getTimeSliderPixelSources() {
	const control = getActiveTimeSliderControl();
	if (!control) return [];
	return control.getSources().filter((spec) => isPixelIdentifiableSourceType(spec.type));
}
/**
* Whether the Time Slider currently exposes a pixel-readable raster stack.
*
* @returns True when at least one COG or mosaic source is configured, a
*   source another plugin registered a reader for
*   ({@link registerPixelSeriesReader}), or a layer bound through its own time
*   dimension whose adapter can read point values (a Zarr cube).
*/
function hasTimeSliderRasterStack() {
	return getTimeSliderSeriesSources().length > 0 || getSelectorSeriesLayers().length > 0;
}
/**
* Downsamples a list of step dates to at most `maxSteps`, keeping the endpoints
* and spreading the rest evenly so a daily timeline over many years still charts
* without thousands of range reads.
*
* @param steps - The full ordered list of step dates.
* @param maxSteps - Maximum steps to keep (coerced to >= 1).
* @returns The kept steps and whether any were dropped.
*/
function downsampleSteps(steps, maxSteps) {
	const cap = Math.max(1, Math.floor(maxSteps));
	if (steps.length <= cap) return {
		steps: steps.slice(),
		truncated: false
	};
	if (cap === 1) return {
		steps: [steps[0]],
		truncated: true
	};
	const kept = [];
	for (let i = 0; i < cap; i++) {
		const index = Math.round(i * (steps.length - 1) / (cap - 1));
		kept.push(steps[index]);
	}
	return {
		steps: kept,
		truncated: true
	};
}
/**
* The steps of an *ordinal* timeline: the explicit date list the slider walks,
* taking every `interval`-th entry so the sampled steps are exactly the marker
* positions the library's ordinal scale reaches from the start.
*
* Exported for testing — an ordinal timeline is what a sparse acquisition
* series (e.g. 16 irregular EMIT overpasses) uses, and deriving its steps from
* start/end/granularity instead would query hundreds of dates that have no data.
*
* @param dates - The clipped, ascending date list from the control's state.
* @param interval - Entries of `dates` between marker positions.
* @returns The step dates.
*/
function ordinalSteps(dates, interval) {
	const stride = Number.isFinite(interval) ? Math.max(1, Math.floor(interval)) : 1;
	const kept = [];
	for (let i = 0; i < dates.length; i += stride) kept.push(dates[i]);
	return kept;
}
/**
* The timeline step dates for the active Time Slider, downsampled to the cap.
*
* A timeline is either *ordinal* (an explicit list of dates the slider visits,
* e.g. a sparse satellite acquisition series) or *continuous* (a start/end range
* walked in granularity units). Reading the range for an ordinal timeline would
* invent steps between the real acquisitions — every one of them a wasted read
* that charts as a gap — so the date list wins when the state carries one.
*
* @param maxSteps - Maximum steps before downsampling.
* @param generateSteps - The Time Slider package's step generator.
* @returns The (possibly downsampled) step dates, whether the timeline was
*   downsampled, and the full step count before downsampling. Empty when the
*   dock is closed.
*/
function getTimeSliderSteps(maxSteps, generateSteps) {
	const control = getActiveTimeSliderControl();
	if (!control) return {
		steps: [],
		truncated: false,
		total: 0
	};
	const state = control.getState();
	const steps = state.dates && state.dates.length > 0 ? ordinalSteps(state.dates, state.interval) : generateSteps(state.startDate, state.endDate, Math.max(1, state.interval), state.granularity);
	return {
		...downsampleSteps(steps, maxSteps),
		total: steps.length
	};
}
/**
* Reads one band's chartable value from a timestep point.
*
* @param point - The timestep point, carrying all band readings.
* @param bandIndex - The 1-based band index to read.
* @returns The raw band value, or null when the band is missing for this step
*   (failed read), its value is the source's nodata, or the value is non-finite
*   (a stray NaN/Infinity would otherwise blank the whole chart via scaleY).
*   Null renders as a gap.
*/
function valueAtBand(point, bandIndex) {
	const band = point.bands.find((entry) => entry.index === bandIndex);
	if (!band || band.isNodata || !Number.isFinite(band.value)) return null;
	return band.value;
}
/**
* The union of bands seen across a set of results, ascending by index, keeping
* the first known name for each index. Lets a band picker offer every band any
* loaded point exposes even if an individual COG read failed.
*
* @param results - The loaded query results.
* @returns Band options sorted by index.
*/
function bandOptionsFromResults(results) {
	const byIndex = /* @__PURE__ */ new Map();
	for (const result of results) for (const band of result.bands) {
		const existing = byIndex.get(band.index);
		if (!existing) byIndex.set(band.index, band);
		else if (existing.name == null && band.name != null) byIndex.set(band.index, band);
	}
	return [...byIndex.values()].sort((a, b) => a.index - b.index);
}
/**
* Runs `tasks` with a bounded number in flight at once, preserving result order.
*
* A rejecting task is swallowed so it cannot kill its worker; its result slot is
* left `undefined`, which the return type reflects. Callers that care about
* failures should handle them inside the task or check for missing slots.
*
* @param tasks - Thunks producing each result.
* @param limit - Maximum concurrent tasks.
* @param signal - Optional abort signal; when aborted, workers stop pulling new
*   tasks so the queue drains immediately instead of running every remaining
*   no-op task. Already-started tasks still settle.
* @returns The results in the same order as `tasks`; failed tasks are `undefined`.
*/
async function runWithConcurrency(tasks, limit, signal) {
	const results = new Array(tasks.length);
	let next = 0;
	async function worker() {
		while (next < tasks.length) {
			if (signal?.aborted) return;
			const index = next++;
			try {
				results[index] = await tasks[index]();
			} catch {}
		}
	}
	const workers = Array.from({ length: Math.min(limit, tasks.length) }, () => worker());
	await Promise.all(workers);
	return results;
}
/**
* Picks the default band index for a result: the first source's first
* configured band (`bidx`) when that band was actually read *for that source*,
* otherwise the first available band. Returns null when nothing was read.
*
* @param sources - The queried COG sources, in order.
* @param bands - The stack-wide union of bands read.
* @param firstSourcePoints - The first source's per-step points, used to confirm
*   its configured band was actually present (so the chart does not open on a
*   band that renders the first series as all gaps).
*/
function pickDefaultBandIndex(sources, bands, firstSourcePoints) {
	if (bands.length === 0) return null;
	const configured = sources[0]?.bidx?.[0];
	const firstSourceBands = new Set(firstSourcePoints.flatMap((point) => point.bands.map((band) => band.index)));
	if (configured !== void 0 && firstSourceBands.has(configured)) return configured;
	return bands[0].index;
}
/**
* Queries a single pixel's value across the Time Slider's raster stack and
* timeline, returning one value-over-time series per COG or mosaic source. Every
* band is read and retained so the UI can switch the charted band without
* re-querying.
*
* For every (source, step) pair the source URL template is resolved to the
* step's date, the COG is opened, and all band values at the click are read via
* an HTTP range read. A mosaic step resolves to a manifest instead, so the asset
* covering the click is located first and read the same way. Reads share a
* per-URL cache so a static (non-templated) source, or a manifest repeated
* across dates, is fetched once. Failed reads become empty points (charted as
* gaps) rather than aborting the whole query.
*
* @param lngLat - The clicked location, `[lng, lat]` in WGS84.
* @param options - Progress, abort, and step-cap controls.
* @returns The assembled result.
* @throws When the Time Slider has no COG/mosaic sources or no timeline steps.
*/
async function queryPixelTimeSeries(lngLat, options = {}) {
	const { signal, onProgress, maxSteps = DEFAULT_MAX_STEPS } = options;
	const { generateSteps, resolveUrl } = await __vitePreload(async () => {
		const { generateSteps, resolveUrl } = await import("./dist-CzpNqvz6.js");
		return {
			generateSteps,
			resolveUrl
		};
	}, __vite__mapDeps([37,38,4]), import.meta.url);
	const seriesSources = getTimeSliderSeriesSources();
	const sources = seriesSources.map((entry) => entry.spec);
	const selectorLayers = getSelectorSeriesLayers();
	if (sources.length === 0 && selectorLayers.length === 0) throw new Error("The Time Slider has no COG, mosaic or data cube layers to query.");
	const { steps, truncated, total: originalStepCount } = getTimeSliderSteps(maxSteps, generateSteps);
	if (steps.length === 0) throw new Error("The Time Slider timeline has no steps to query.");
	const readingCache = /* @__PURE__ */ new Map();
	const readAt = (url) => {
		const cached = readingCache.get(url);
		if (cached) return cached;
		const promise = (async () => {
			const { loadGeoTIFF, readBandNames, readPixelValues } = await __vitePreload(async () => {
				const { loadGeoTIFF, readBandNames, readPixelValues } = await import("./dist-CmSft0xD.js");
				return {
					loadGeoTIFF,
					readBandNames,
					readPixelValues
				};
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]), import.meta.url);
			const tiff = await loadGeoTIFF(url);
			if (signal?.aborted) return null;
			return readPixelValues(tiff, lngLat, {
				signal,
				bandNames: readBandNames(tiff)
			});
		})();
		promise.catch(() => readingCache.delete(url));
		readingCache.set(url, promise);
		return promise;
	};
	const readUrlCache = /* @__PURE__ */ new Map();
	const readUrlFor = (spec, resolvedUrl) => {
		const key = `${spec.type}\n${resolvedUrl}`;
		const cached = readUrlCache.get(key);
		if (cached) return cached;
		const promise = resolvePixelReadUrl(spec, resolvedUrl, lngLat, signal);
		promise.catch(() => readUrlCache.delete(key));
		readUrlCache.set(key, promise);
		return promise;
	};
	const layerPlans = selectorLayers.map((layer) => {
		const { perStep, unique } = stepAxisIndices(steps, layer.axis);
		const batches = [];
		for (let i = 0; i < unique.length; i += SELECTOR_BATCH_SIZE) batches.push(unique.slice(i, i + SELECTOR_BATCH_SIZE));
		return {
			layer,
			perStep,
			batches
		};
	});
	const total = (sources.length + selectorLayers.length) * steps.length;
	let completed = 0;
	const points = sources.map(() => steps.map((date) => ({
		date: isoDate(date),
		timestamp: date.getTime(),
		url: "",
		bands: []
	})));
	const tasks = [];
	sources.forEach((source, si) => {
		steps.forEach((date, di) => {
			tasks.push(async () => {
				const point = {
					date: isoDate(date),
					timestamp: date.getTime(),
					url: "",
					bands: []
				};
				try {
					if (signal?.aborted) throw new Error("aborted");
					const pluginReader = seriesSources[si].reader;
					if (pluginReader) {
						const reading = await pluginReader(date, lngLat, signal);
						if (reading) {
							point.url = reading.url;
							point.bands = reading.bands;
						}
						return;
					}
					const pixelSource = source;
					const resolved = await resolveUrl(pixelSource.url, date);
					point.url = resolved;
					const url = await readUrlFor(pixelSource, resolved);
					if (!url) return;
					point.url = url;
					const reading = await readAt(url);
					if (reading) point.bands = reading.bands;
				} catch {} finally {
					points[si][di] = point;
					completed += 1;
					onProgress?.(completed, total);
				}
			});
		});
	});
	const layerPoints = layerPlans.map(({ layer, perStep }) => steps.map((date, di) => ({
		date: isoDate(date),
		timestamp: date.getTime(),
		url: perStep[di] >= 0 ? layer.url : "",
		bands: []
	})));
	layerPlans.forEach(({ layer, perStep, batches }, li) => {
		const unreadSteps = perStep.filter((index) => index < 0).length;
		if (unreadSteps > 0) {
			completed += unreadSteps;
			onProgress?.(completed, total);
		}
		for (const batch of batches) tasks.push(async () => {
			const batchSet = new Set(batch);
			try {
				if (signal?.aborted) throw new Error("aborted");
				const values = await layer.readPointSeries(lngLat, batch, signal);
				perStep.forEach((index, di) => {
					if (!batchSet.has(index)) return;
					const value = values.get(index) ?? null;
					layerPoints[li][di].bands = [{
						index: 1,
						name: layer.valueName,
						value: value ?? NaN,
						isNodata: value === null
					}];
				});
			} catch {} finally {
				completed += perStep.filter((index) => batchSet.has(index)).length;
				onProgress?.(completed, total);
			}
		});
	});
	await runWithConcurrency(tasks, READ_CONCURRENCY, signal);
	const series = sources.map((source, si) => ({
		sourceId: source.id ?? source.name ?? `${source.type}-${si}`,
		sourceName: source.name ?? source.id ?? `${source.type === "mosaic" ? "Mosaic" : "COG"} ${si + 1}`,
		points: points[si]
	}));
	layerPlans.forEach(({ layer }, li) => {
		series.push({
			sourceId: layer.id,
			sourceName: layer.name,
			points: layerPoints[li]
		});
	});
	const allPoints = [...points, ...layerPoints];
	const bandByIndex = /* @__PURE__ */ new Map();
	for (const sourcePoints of allPoints) for (const point of sourcePoints) for (const band of point.bands) {
		const existing = bandByIndex.get(band.index);
		if (!existing || existing.name == null && band.name != null) bandByIndex.set(band.index, {
			index: band.index,
			name: band.name
		});
	}
	const bands = [...bandByIndex.values()].sort((a, b) => a.index - b.index);
	return {
		lngLat,
		series,
		bands,
		defaultBandIndex: pickDefaultBandIndex(sources, bands, allPoints[0]),
		stepCount: steps.length,
		originalStepCount,
		truncated
	};
}
/**
* Formats a date as an ISO `YYYY-MM-DD` string in UTC, matching the Time Slider
* token expansion so chart labels and the timeline agree.
*/
function isoDate(date) {
	return date.toISOString().slice(0, 10);
}
/**
* Flattens labeled pixel time-series results into a long-format point
* FeatureCollection for export. Every (location, source, timestep, band) becomes
* a Point feature at the clicked location with the label, date, source, band,
* and value as attributes, so the existing vector exporters write it straight to
* CSV or GeoParquet. Long format keeps every band regardless of which one the
* chart currently shows.
*
* @param items - The labeled results to export (one per clicked location).
* @returns A FeatureCollection of one point per (location, source, step, band).
*/
function seriesToFeatureCollection(items) {
	const features = [];
	let id = 0;
	const push = (lng, lat, properties) => features.push({
		type: "Feature",
		id: id++,
		geometry: {
			type: "Point",
			coordinates: [lng, lat]
		},
		properties
	});
	for (const { label, result } of items) {
		const [lng, lat] = result.lngLat;
		for (const series of result.series) for (const point of series.points) {
			const base = {
				label,
				lng,
				lat,
				date: point.date,
				source: series.sourceName
			};
			if (point.bands.length > 0) for (const band of point.bands) push(lng, lat, {
				...base,
				band: band.index,
				band_name: band.name,
				value: band.isNodata || !Number.isFinite(band.value) ? null : band.value,
				is_nodata: band.isNodata
			});
			else push(lng, lat, {
				...base,
				band: null,
				band_name: null,
				value: null,
				is_nodata: null
			});
		}
	}
	return {
		type: "FeatureCollection",
		features
	};
}
// ../../packages/plugins/src/plugins/time-slider-symbology.ts
/** Narrows a value to a finite `[min, max]` pair. */
function normalizeRescale(value) {
	return Array.isArray(value) && value.length === 2 && value.every((n) => Number.isFinite(n)) ? [value[0], value[1]] : null;
}
/**
* Reads the current symbology of a Time Slider raster source.
*
* @param sourceId - The source id (equals the mirrored store layer id).
* @returns The symbology, or null when the dock is closed or the id is not a
*   raster source (an XYZ/WMS/GeoJSON source has none to edit).
*/
function getTimeSliderSymbology(sourceId) {
	const spec = getTimeSliderPixelSources().find((candidate) => candidate.id === sourceId);
	if (!spec) return null;
	return {
		type: spec.type,
		colormap: spec.colormap ?? null,
		bands: Array.isArray(spec.bidx) ? spec.bidx.filter((n) => Number.isInteger(n) && n > 0) : [],
		rescale: normalizeRescale(spec.rescale),
		nodata: spec.nodata ?? null
	};
}
/**
* Applies a symbology change to a Time Slider raster source.
*
* The control merges the patch into the source spec and re-renders, so the
* change is live and is picked up by `getConfig()` when the project is saved.
* Cleared fields are sent as `undefined` rather than omitted, so the renderer
* drops them instead of keeping the previous value.
*
* @param sourceId - The source id (equals the mirrored store layer id).
* @param patch - The fields to change.
* @returns True when the patch was handed to the control.
*/
function setTimeSliderSymbology(sourceId, patch) {
	const control = getActiveTimeSliderControl();
	if (!control) return false;
	if (!getTimeSliderPixelSources().some((candidate) => candidate.id === sourceId)) return false;
	const spec = {};
	if ("colormap" in patch) spec.colormap = patch.colormap || void 0;
	if ("bands" in patch) spec.bidx = patch.bands && patch.bands.length > 0 ? patch.bands : void 0;
	if ("rescale" in patch) spec.rescale = patch.rescale ?? void 0;
	if ("nodata" in patch) spec.nodata = patch.nodata ?? void 0;
	if (Object.keys(spec).length === 0) return false;
	control.setSourceProperty(sourceId, spec);
	return true;
}
/**
* Parses a user-typed band list (e.g. `"4,3,2"`) into 1-based band indexes.
*
* Exported for testing and reuse by the panel: the same rule decides what is
* sent to the renderer and what the field accepts, so a half-typed value never
* reaches the spec.
*
* @param text - The raw field value.
* @returns The parsed indexes, or null when the text is not a valid list
*   (empty input parses to an empty list, meaning "let the renderer decide").
*/
function parseBandList(text) {
	const trimmed = text.trim();
	if (trimmed === "") return [];
	const parts = trimmed.split(/[,\s]+/).filter(Boolean);
	const bands = [];
	for (const part of parts) {
		const value = Number(part);
		if (!Number.isInteger(value) || value < 1) return null;
		bands.push(value);
	}
	return bands;
}
// ../../packages/plugins/src/plugins/arcgis-service-request.ts
var ERROR_KEY$2 = "arcgisService.errors";
/** Set query parameters on a URL, skipping undefined values. */
function withQuery(url, params) {
	const parsed = new URL(url);
	for (const [key, value] of Object.entries(params)) if (value !== void 0) parsed.searchParams.set(key, value);
	return parsed.toString();
}
function requireHttps(url) {
	if (new URL(url).protocol !== "https:") throw new LocalizedError(`${ERROR_KEY$2}.writesRequireHttps`, "ArcGIS writes require HTTPS.");
}
/**
* Turn a service error envelope into a message, distinguishing sign-in and
* permission refusals.
*
* @param error - The reply's `error` object.
* @param fallback - The message when the service gave none.
* @param messages - The operation family's localized errors.
* @returns The error to throw.
*/
function arcGISServiceError(error, fallback, messages) {
	const code = typeof error?.code === "number" ? error.code : Number(error?.code);
	if (code === 498 || code === 499) return messages.signInRequired();
	if (code === 403) return messages.notPermitted();
	const details = Array.isArray(error?.details) ? error.details.filter((d) => typeof d === "string" && d.trim() !== "") : [];
	const text = [error?.message ?? error?.description, ...details].filter((part) => Boolean(part?.trim())).join(" ");
	return new Error(text || fallback);
}
/** Read a JSON reply, rejecting an HTTP failure or a body that is not JSON. */
async function readArcGISJson(response, messages) {
	if (!response.ok) throw new LocalizedError(`${ERROR_KEY$2}.serviceRequestFailed`, "ArcGIS service request failed with {{status}}.", { status: response.status });
	const text = await response.text();
	try {
		return JSON.parse(text);
	} catch {
		throw messages.invalidResponse();
	}
}
/**
* Post a write, telling a refused write apart from one whose outcome is
* unknown: once the request may have reached the server, a lost response must
* not be reported as a failure that is safe to repeat.
*
* @param connection - The layer's live connection.
* @param url - The operation URL; must be HTTPS.
* @param body - A multipart upload or a form-encoded body.
* @param messages - The operation family's localized errors.
* @param signal - Aborts the request; aborting in flight is unconfirmed.
* @returns The parsed reply, which may still carry a service `error`.
*/
async function postArcGISWrite(connection, url, body, messages, signal) {
	requireHttps(url);
	signal?.throwIfAborted();
	let response;
	try {
		response = body instanceof FormData ? await connection.fetch(url, {
			method: "POST",
			body,
			redirect: "error",
			signal
		}) : await connection.fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: body.toString(),
			redirect: "error",
			signal
		});
	} catch (error) {
		throw messages.unconfirmed(error);
	}
	if (response.status >= 400 && response.status < 500) return readArcGISJson(response, messages);
	try {
		return await readArcGISJson(response, messages);
	} catch (error) {
		throw messages.unconfirmed(error);
	}
}
// ../../packages/plugins/src/plugins/arcgis-attachments.ts
var ERROR_KEY$1 = "arcgisService.errors";
var MESSAGES$1 = {
	signInRequired: () => new LocalizedError(`${ERROR_KEY$1}.attachmentSignInRequired`, "The ArcGIS service requires a valid sign-in for this attachment operation. Sign in again and retry."),
	notPermitted: () => new LocalizedError(`${ERROR_KEY$1}.attachmentNotPermitted`, "You do not have permission for this attachment operation on the ArcGIS service."),
	invalidResponse: () => new LocalizedError(`${ERROR_KEY$1}.attachmentInvalidResponse`, "The ArcGIS service returned an unexpected attachment response."),
	unconfirmed: (cause) => new LocalizedError(`${ERROR_KEY$1}.attachmentUnconfirmed`, "The attachment change could not be confirmed. Refresh the attachment list before trying again.", void 0, cause ? { cause } : void 0)
};
/**
* The attachment operations a layer's metadata advertises.
*
* Esri allows adding an attachment with the Create or Update capability, and
* replacing or deleting one with Update (not Delete). Writes also follow the
* feature editing rules: versioned layers stay read-only, and the layer's
* GeoLibre permissions can withhold them. Advertised operations are only an
* upper bound; the server still decides for the signed-in user.
*
* @param layer - Any layer.
* @returns The supported operations, or `undefined` when the layer has no attachments.
*/
function arcGISAttachmentSupport(layer) {
	if (layer?.metadata.sourceKind !== "arcgis-feature-query") return void 0;
	return supportFor(layer, layer.metadata.arcgisEditInfo);
}
/**
* The attachment operations a table related to an ArcGIS feature layer
* advertises, for its rows. The rules are those of
* {@link arcGISAttachmentSupport}, read from the related table's own
* metadata; the parent layer's GeoLibre permissions still apply, and writes
* still need the service to be a FeatureServer.
*
* @param layer - The parent ArcGIS feature layer.
* @param related - The related table's `?f=json` metadata.
* @returns The supported operations, or `undefined` when the table has no attachments.
*/
function arcGISRelatedAttachmentSupport(layer, related) {
	if (layer?.metadata.sourceKind !== "arcgis-feature-query") return void 0;
	return supportFor(layer, related ?? void 0);
}
function supportFor(layer, info) {
	if (typeof layer.source.arcgisQueryUrl !== "string") return void 0;
	if (!info?.hasAttachments || !info.objectIdField) return void 0;
	const caps = new Set(info.capabilities?.toLowerCase().split(",").map((s) => s.trim()));
	const writable = /\/FeatureServer\/\d+\/query\/?$/i.test(layer.source.arcgisQueryUrl) && !info.isDataVersioned;
	const create = layer.capabilities?.create !== false && caps.has("create");
	const update = layer.capabilities?.update !== false && caps.has("update");
	return {
		list: layer.capabilities?.query !== false && (!info.capabilities || caps.has("query")),
		add: writable && (create || update),
		update: writable && update,
		delete: writable && update
	};
}
/**
* The service object ID of a feature, which attachments are keyed by.
*
* @param layer - The ArcGIS feature layer holding the feature.
* @param feature - A feature of that layer.
* @returns The object ID, or `undefined` for a feature not yet saved to the service.
*/
function arcGISAttachmentObjectId(layer, feature) {
	const field = layer.metadata.arcgisEditInfo?.objectIdField;
	if (!field || !feature) return void 0;
	try {
		return arcGISObjectId(feature, field);
	} catch {
		return;
	}
}
async function connect$1(source) {
	const layerId = typeof source === "string" ? source : source.layerId;
	const connection = await arcGISFeatureLayerConnection(layerId);
	if (!connection) throw new LocalizedError(`${ERROR_KEY$1}.missingServiceUrl`, "Missing ArcGIS service URL.");
	if (typeof source === "string") return connection;
	if (!Number.isSafeInteger(source.tableId) || source.tableId < 0) throw new Error(`Invalid ArcGIS table ID: ${source.tableId}.`);
	return {
		...connection,
		layerUrl: `${connection.layerUrl.replace(/\/\d+$/, "")}/${source.tableId}`
	};
}
function recordUrl(connection, objectId) {
	if (!Number.isSafeInteger(objectId) || objectId < 0) throw new Error(`Invalid ArcGIS object ID: ${objectId}.`);
	return `${connection.layerUrl}/${objectId}`;
}
/** Turn a service error envelope into a message, distinguishing sign-in and permission refusals. */
function serviceError$1(error, fallback) {
	return arcGISServiceError(error, fallback, MESSAGES$1);
}
var readJson = (response) => readArcGISJson(response, MESSAGES$1);
function parseAttachmentInfo(value) {
	if (!value || typeof value !== "object") return void 0;
	const entry = value;
	if (!Number.isSafeInteger(entry.id)) return void 0;
	return {
		id: entry.id,
		name: typeof entry.name === "string" ? entry.name : String(entry.id),
		contentType: typeof entry.contentType === "string" && entry.contentType ? entry.contentType : "application/octet-stream",
		size: typeof entry.size === "number" && entry.size >= 0 ? entry.size : 0,
		...typeof entry.globalId === "string" ? { globalId: entry.globalId } : {},
		...typeof entry.keywords === "string" && entry.keywords ? { keywords: entry.keywords } : {}
	};
}
/**
* List the files attached to one record.
*
* @param source - The ArcGIS feature layer, or a table related to it.
* @param objectId - The record's service object ID.
* @param signal - Aborts the request, for example when the selection changes.
* @returns The record's attachments, in service order.
*/
async function listArcGISAttachments(source, objectId, signal) {
	const connection = await connect$1(source);
	const url = withQuery(`${recordUrl(connection, objectId)}/attachments`, {
		f: "json",
		token: connection.token
	});
	const json = await readJson(await connection.fetch(url, { signal }));
	if (json.error) throw serviceError$1(json.error, "ArcGIS could not list the attachments.");
	if (!Array.isArray(json.attachmentInfos)) throw MESSAGES$1.invalidResponse();
	return json.attachmentInfos.map(parseAttachmentInfo).filter((info) => info !== void 0);
}
/**
* Download one attachment's original bytes.
*
* An attachment that is itself JSON passes through untouched; for any other
* type, a JSON body is the service reporting an error in place of the file.
*
* @param source - The ArcGIS feature layer, or a table related to it.
* @param objectId - The record's service object ID.
* @param attachment - The attachment, as listed.
* @param signal - Aborts the transfer.
* @returns The file, typed with the attachment's content type.
*/
async function downloadArcGISAttachment(source, objectId, attachment, signal) {
	const connection = await connect$1(source);
	const url = withQuery(`${recordUrl(connection, objectId)}/attachments/${attachment.id}`, { token: connection.token });
	const response = await connection.fetch(url, { signal });
	if (!response.ok) throw new LocalizedError(`${ERROR_KEY$1}.serviceRequestFailed`, "ArcGIS service request failed with {{status}}.", { status: response.status });
	const bytes = await response.arrayBuffer();
	const served = response.headers.get("Content-Type")?.toLowerCase() ?? "";
	if (!/json/i.test(attachment.contentType) && served.includes("json")) {
		let error;
		try {
			error = JSON.parse(new TextDecoder().decode(bytes)).error;
		} catch {
			error = void 0;
		}
		if (error) throw serviceError$1(error, "ArcGIS could not download the attachment.");
	}
	return new Blob([bytes], { type: attachment.contentType });
}
function postAttachmentWrite(connection, url, body, signal) {
	return postArcGISWrite(connection, url, body, MESSAGES$1, signal);
}
function uploadForm(file, fileName, token) {
	const form = new FormData();
	form.set("f", "json");
	if (token) form.set("token", token);
	form.set("attachment", file, fileName);
	return form;
}
function attachmentResult(result, fallback) {
	if (!result || typeof result.success !== "boolean") throw MESSAGES$1.invalidResponse();
	if (!result.success) throw serviceError$1(result.error, fallback);
	return Number.isSafeInteger(result.objectId) ? result.objectId : void 0;
}
/**
* Attach a file to a record.
*
* @param source - The ArcGIS feature layer, or a table related to it.
* @param objectId - The record's service object ID.
* @param file - The file to upload.
* @param fileName - The name to store, defaulting to the file's own.
* @param signal - Aborts the upload; an upload aborted in flight is unconfirmed.
* @returns The new attachment's ID.
*/
async function addArcGISAttachment(source, objectId, file, fileName = file instanceof File ? file.name : "attachment", signal) {
	const connection = await connect$1(source);
	const json = await postAttachmentWrite(connection, `${recordUrl(connection, objectId)}/addAttachment`, uploadForm(file, fileName, connection.token), signal);
	if (json.error) throw serviceError$1(json.error, "ArcGIS rejected the attachment.");
	const id = attachmentResult(json.addAttachmentResult, "ArcGIS rejected the attachment.");
	if (id === void 0) throw MESSAGES$1.unconfirmed();
	return id;
}
/**
* Replace the content of an existing attachment, keeping its ID.
*
* @param source - The ArcGIS feature layer, or a table related to it.
* @param objectId - The record's service object ID.
* @param attachmentId - The attachment to replace.
* @param file - The new content.
* @param fileName - The name to store, defaulting to the file's own.
* @param signal - Aborts the upload; an upload aborted in flight is unconfirmed.
*/
async function updateArcGISAttachment(source, objectId, attachmentId, file, fileName = file instanceof File ? file.name : "attachment", signal) {
	const connection = await connect$1(source);
	const form = uploadForm(file, fileName, connection.token);
	form.set("attachmentId", String(attachmentId));
	const json = await postAttachmentWrite(connection, `${recordUrl(connection, objectId)}/updateAttachment`, form, signal);
	if (json.error) throw serviceError$1(json.error, "ArcGIS rejected the replacement.");
	attachmentResult(json.updateAttachmentResult, "ArcGIS rejected the replacement.");
}
/**
* Delete attachments of one record.
*
* @param source - The ArcGIS feature layer, or a table related to it.
* @param objectId - The record's service object ID.
* @param attachmentIds - The attachments to delete.
* @returns The IDs deleted, and a message per attachment the service refused.
*/
async function deleteArcGISAttachments(source, objectId, attachmentIds) {
	if (!attachmentIds.length) return {
		deleted: [],
		errors: []
	};
	const connection = await connect$1(source);
	const body = new URLSearchParams({
		f: "json",
		attachmentIds: attachmentIds.join(",")
	});
	if (connection.token) body.set("token", connection.token);
	const json = await postAttachmentWrite(connection, `${recordUrl(connection, objectId)}/deleteAttachments`, body);
	if (json.error) throw serviceError$1(json.error, "ArcGIS could not delete the attachments.");
	const results = json.deleteAttachmentResults;
	if (!Array.isArray(results) || results.length !== attachmentIds.length) throw MESSAGES$1.invalidResponse();
	const deleted = [];
	const errors = [];
	results.forEach((result, i) => {
		const id = Number.isSafeInteger(result?.objectId) ? result.objectId : attachmentIds[i];
		if (result?.success === true) deleted.push(id);
		else errors.push(`${id}: ${serviceError$1(result?.error, "ArcGIS could not delete the attachment.").message}`);
	});
	return {
		deleted,
		errors
	};
}
// ../../packages/plugins/src/plugins/arcgis-related-records.ts
var ERROR_KEY = "arcgisService.errors";
var MESSAGES = {
	signInRequired: () => new LocalizedError(`${ERROR_KEY}.relatedSignInRequired`, "The ArcGIS service requires a valid sign-in for related records. Sign in again and retry."),
	notPermitted: () => new LocalizedError(`${ERROR_KEY}.relatedNotPermitted`, "You do not have permission for this related record operation on the ArcGIS service."),
	invalidResponse: () => new LocalizedError(`${ERROR_KEY}.relatedInvalidResponse`, "The ArcGIS service returned an unexpected related records response."),
	unconfirmed: (cause) => new LocalizedError(`${ERROR_KEY}.relatedUnconfirmed`, "The related record change could not be confirmed. Refresh the related records before trying again.", void 0, cause ? { cause } : void 0)
};
/** Pages read before a related history is reported incomplete. */
var MAX_RELATED_PAGES = 50;
/** Rows per page when the service does not state its own limit. */
var DEFAULT_RELATED_PAGE_SIZE = 1e3;
var CARDINALITIES = {
	esrirelcardinalityonetoone: "oneToOne",
	esrirelcardinalityonetomany: "oneToMany",
	esrirelcardinalitymanytomany: "manyToMany"
};
var ROLES = {
	esrirelroleorigin: "origin",
	esrireldestination: "destination",
	esrirelroledestination: "destination"
};
/** Parse a metadata `relationships[]` array, keeping only entries with usable IDs. */
function parseRelationships(value) {
	if (!Array.isArray(value)) return [];
	const result = [];
	for (const entry of value) {
		if (!entry || typeof entry !== "object") continue;
		const rel = entry;
		if (!Number.isSafeInteger(rel.id) || !Number.isSafeInteger(rel.relatedTableId)) continue;
		const id = rel.id;
		result.push({
			id,
			name: typeof rel.name === "string" && rel.name.trim() ? rel.name : String(id),
			relatedTableId: rel.relatedTableId,
			cardinality: CARDINALITIES[String(rel.cardinality).toLowerCase()] ?? "unknown",
			role: ROLES[String(rel.role).toLowerCase()] ?? "unknown",
			...typeof rel.keyField === "string" && rel.keyField ? { keyField: rel.keyField } : {},
			composite: rel.composite === true,
			...Number.isSafeInteger(rel.relationshipTableId) ? { relationshipTableId: rel.relationshipTableId } : {}
		});
	}
	return result;
}
function layerInfo(layer) {
	return layer.metadata.arcgisEditInfo;
}
function isFeatureServer(layer) {
	const url = layer.source.arcgisQueryUrl;
	return typeof url === "string" && /\/FeatureServer\/\d+\/query\/?$/i.test(url);
}
/**
* The relationships an ArcGIS feature layer publishes, read from the metadata
* it already holds.
*
* @param layer - Any layer.
* @returns The relationships, empty for layers that publish none or cannot be queried.
*/
function arcGISRelationships(layer) {
	if (layer?.metadata.sourceKind !== "arcgis-feature-query") return [];
	const url = layer.source.arcgisQueryUrl;
	if (typeof url !== "string" || !/\/(FeatureServer|MapServer)\/\d+\/query\/?$/i.test(url)) return [];
	if (layer.capabilities?.query === false) return [];
	const info = layerInfo(layer);
	if (!info?.objectIdField) return [];
	return parseRelationships(info.relationships);
}
/**
* The service object ID of a feature, which related records are queried by.
*
* @param layer - The ArcGIS feature layer holding the feature.
* @param feature - A feature of that layer.
* @returns The object ID, or `undefined` for a feature not yet saved to the service.
*/
function arcGISRelatedParentObjectId(layer, feature) {
	const field = layerInfo(layer)?.objectIdField;
	if (!field || !feature) return void 0;
	try {
		return arcGISObjectId(feature, field);
	} catch {
		return;
	}
}
/** A field name as `fields[]` spells it; ArcGIS field names are case-insensitive. */
function fieldName(info, name) {
	if (!name) return void 0;
	const lower = name.toLowerCase();
	return info.fields?.find((field) => field.name.toLowerCase() === lower)?.name;
}
/** A record's value for a field, matching the name case-insensitively. */
function valueOf(properties, name) {
	if (!properties) return void 0;
	if (Object.hasOwn(properties, name)) return properties[name];
	const lower = name.toLowerCase();
	const key = Object.keys(properties).find((candidate) => candidate.toLowerCase() === lower);
	return key === void 0 ? void 0 : properties[key];
}
/**
* The related-record writes a relationship allows from this layer's side.
*
* Writes need this layer to be the origin of a one-to-one or one-to-many
* relationship without an intermediate table, both ends on a FeatureServer,
* and the related resource to advertise the edit and to name the foreign key
* in its own `relationships[]` entry. Adding is limited to nonspatial tables,
* since a related feature would need a geometry this workflow does not draw.
* The layer's GeoLibre permissions can withhold writes, and the server still
* decides for the signed-in user.
*
* @param layer - The parent ArcGIS feature layer.
* @param relationship - One of {@link arcGISRelationships}.
* @param related - The related resource's metadata.
* @returns The allowed writes and the managed foreign key field.
*/
function arcGISRelatedEditSupport(layer, relationship, related) {
	const none = {
		add: false,
		update: false,
		delete: false
	};
	if (!isFeatureServer(layer) || relationship.role !== "origin" || relationship.cardinality !== "oneToOne" && relationship.cardinality !== "oneToMany" || relationship.relationshipTableId !== void 0) return none;
	const info = layerInfo(layer);
	const parentKey = info && fieldName(info, relationship.keyField);
	const foreignKeyField = fieldName(related, parseRelationships(related.relationships).find((entry) => entry.id === relationship.id && entry.role === "destination")?.keyField);
	if (!parentKey || !foreignKeyField) return none;
	const caps = arcGISEditCapabilities(related);
	const foreignKey = related.fields?.find((field) => field.name === foreignKeyField);
	const table = !related.geometryType;
	return {
		add: caps.create && table && foreignKey?.editable !== false && layer.capabilities?.create !== false,
		update: caps.update && layer.capabilities?.update !== false,
		delete: caps.delete && layer.capabilities?.delete !== false,
		foreignKeyField
	};
}
/**
* The parent's value for the relationship key, which a new related record's
* foreign key takes. It comes from the published key field, which may be a
* global ID or any other field, never from the object ID by assumption.
*
* @param layer - The parent ArcGIS feature layer.
* @param relationship - The relationship, from this layer's side.
* @param parent - The selected parent feature.
* @returns The key value, or `undefined` when the parent does not carry it.
*/
function arcGISRelatedParentKey(layer, relationship, parent) {
	const info = layerInfo(layer);
	const name = info && fieldName(info, relationship.keyField);
	if (!name || !parent) return void 0;
	const value = valueOf(parent.properties, name);
	return typeof value === "string" || typeof value === "number" ? value : void 0;
}
var INTEGER_FIELD_TYPES = /* @__PURE__ */ new Set([
	"esriFieldTypeInteger",
	"esriFieldTypeSmallInteger",
	"esriFieldTypeBigInteger"
]);
/**
* The related table's fields as a row editor shows them, following the
* related table's own metadata: its aliases, nullability, lengths, and the
* coded-value and range domains that apply to the row's type or subtype.
* Server-managed fields and the managed foreign key are read-only. Geometry
* and blob fields are left out.
*
* @param related - The related table's metadata.
* @param support - The relationship's {@link arcGISRelatedEditSupport}.
* @param values - The row being shown or edited, including unsaved values.
* @returns The fields, in the table's order.
*/
function arcGISRelatedFields(related, support, values) {
	const managed = arcGISServerManagedFields(related);
	const result = [];
	for (const field of related.fields ?? []) {
		if ([
			"esriFieldTypeGeometry",
			"esriFieldTypeBlob",
			"esriFieldTypeRaster"
		].includes(field.type)) continue;
		const managedKey = field.name === support.foreignKeyField;
		const kind = INTEGER_FIELD_TYPES.has(field.type) ? "integer" : field.type === "esriFieldTypeSingle" || field.type === "esriFieldTypeDouble" ? "number" : field.type === "esriFieldTypeDate" ? "date" : field.type === "esriFieldTypeString" || field.type === "esriFieldTypeGUID" ? "text" : "other";
		const domain = resolveArcGISFieldDomain(related, field.name, values);
		result.push({
			name: field.name,
			label: field.alias?.trim() || field.name,
			kind,
			editable: !managed.has(field.name.toLowerCase()) && !managedKey && kind !== "other",
			...managedKey ? { managedKey: true } : {},
			required: field.nullable === false,
			...field.type === "esriFieldTypeString" && field.length ? { maxLength: field.length } : {},
			...domain.kind === "codedValue" ? { codedValues: domain.codedValues } : {},
			...domain.kind === "range" ? {
				min: domain.min,
				max: domain.max
			} : {}
		});
	}
	return result;
}
/**
* The values a new related row starts with: the related table's creation
* defaults (template, subtype and field defaults), without server-managed
* fields or the managed foreign key. {@link addArcGISRelatedRecord} applies the
* same defaults, so a form can show them before anything is saved.
*
* @param related - The related table's metadata.
* @param support - The relationship's {@link arcGISRelatedEditSupport}.
* @returns The starting attributes.
*/
function arcGISRelatedNewRecordDefaults(related, support) {
	const values = arcGISNewFeatureProperties(related, {});
	const key = support.foreignKeyField?.toLowerCase();
	for (const name of Object.keys(values)) if (name.toLowerCase() === key) delete values[name];
	return values;
}
async function connect(layerId) {
	const connection = await arcGISFeatureLayerConnection(layerId);
	if (!connection) throw new LocalizedError(`${ERROR_KEY}.missingServiceUrl`, "Missing ArcGIS service URL.");
	return connection;
}
/** The related resource's URL: the same service, the relationship's table ID. */
function relatedUrl(connection, relatedTableId) {
	if (!Number.isSafeInteger(relatedTableId) || relatedTableId < 0) throw new Error(`Invalid ArcGIS table ID: ${relatedTableId}.`);
	return `${connection.layerUrl.replace(/\/\d+$/, "")}/${relatedTableId}`;
}
function serviceError(error, fallback) {
	return arcGISServiceError(error, fallback, MESSAGES);
}
/**
* Read the metadata of the layer or table a relationship points to.
*
* @param layerId - The parent ArcGIS feature layer.
* @param relationship - The relationship to follow.
* @param signal - Aborts the request.
* @returns The related resource's metadata, with its contingent values when it publishes any.
*/
async function fetchArcGISRelatedTableInfo(layerId, relationship, signal) {
	const connection = await connect(layerId);
	const url = withQuery(relatedUrl(connection, relationship.relatedTableId), {
		f: "json",
		token: connection.token
	});
	const json = await readArcGISJson(await connection.fetch(url, { signal }), MESSAGES);
	if (json.error) {
		const error = serviceError(json.error, "");
		if (error instanceof LocalizedError) throw error;
		throw new LocalizedError(`${ERROR_KEY}.relatedUnavailable`, "The related table {{id}} is not available from this service. Check that it is published in the same service and shared with you.", { id: relationship.relatedTableId });
	}
	if (!json.objectIdField || !Array.isArray(json.fields)) throw MESSAGES.invalidResponse();
	return withArcGISContingentValues(relatedUrl(connection, relationship.relatedTableId), json, async (resource) => {
		const body = await readArcGISJson(await connection.fetch(withQuery(resource, {
			f: "json",
			token: connection.token
		}), { signal }), MESSAGES);
		if (body.error) throw serviceError(body.error, "ArcGIS service request failed.");
		return body;
	}, signal);
}
/**
* Read the related rows of one record.
*
* Every row must belong to the requested record and carry its own object ID;
* anything else is rejected rather than shown under the wrong parent. When the
* layer supports related-record pagination the rows are paged through in
* object ID order, otherwise a capped result is reported as incomplete.
*
* @param layerId - The parent ArcGIS feature layer.
* @param objectId - The parent record's service object ID.
* @param relationship - The relationship to follow.
* @param related - The related resource's metadata.
* @param signal - Aborts the request, for example when the selection changes.
* @returns The related rows and whether they are complete.
*/
async function queryArcGISRelatedRecords(layerId, objectId, relationship, related, signal) {
	if (!Number.isSafeInteger(objectId) || objectId < 0) throw new Error(`Invalid ArcGIS object ID: ${objectId}.`);
	const relatedOid = related.objectIdField;
	if (!relatedOid) throw MESSAGES.invalidResponse();
	const connection = await connect(layerId);
	const layer = useAppStore.getState().layers.find((entry) => entry.id === layerId);
	const paged = (layer && layerInfo(layer)?.advancedQueryCapabilities?.supportsQueryRelatedPagination) === true;
	const pageSize = Number.isSafeInteger(related.maxRecordCount) && related.maxRecordCount > 0 ? related.maxRecordCount : DEFAULT_RELATED_PAGE_SIZE;
	const records = [];
	const seen = /* @__PURE__ */ new Set();
	let offset = 0;
	for (let page = 0; page < (paged ? MAX_RELATED_PAGES : 1); page++) {
		const url = withQuery(`${connection.layerUrl}/queryRelatedRecords`, {
			f: "json",
			objectIds: String(objectId),
			relationshipId: String(relationship.id),
			outFields: "*",
			returnGeometry: "false",
			...paged ? {
				orderByFields: `${relatedOid} ASC`,
				resultOffset: String(offset),
				resultRecordCount: String(pageSize)
			} : {},
			token: connection.token
		});
		const json = await readArcGISJson(await connection.fetch(url, { signal }), MESSAGES);
		if (json.error) throw serviceError(json.error, "ArcGIS could not read the related records.");
		if (!Array.isArray(json.relatedRecordGroups)) throw MESSAGES.invalidResponse();
		let received = 0;
		for (const group of json.relatedRecordGroups) {
			if (group?.objectId !== objectId || !Array.isArray(group.relatedRecords)) throw MESSAGES.invalidResponse();
			for (const row of group.relatedRecords) {
				const attributes = row?.attributes;
				if (!attributes || typeof attributes !== "object") throw MESSAGES.invalidResponse();
				const id = valueOf(attributes, relatedOid);
				if (typeof id !== "number" || !Number.isSafeInteger(id) || id < 0) throw MESSAGES.invalidResponse();
				received++;
				if (seen.has(id)) continue;
				seen.add(id);
				records.push({
					objectId: id,
					attributes: { ...attributes }
				});
			}
		}
		if (!json.exceededTransferLimit) return {
			records,
			complete: true
		};
		if (!received) break;
		offset += received;
	}
	return {
		records,
		complete: false
	};
}
/** Send one edit to the related resource's `applyEdits` and return its single result. */
async function applyRelatedEdit(layerId, relationship, kind, value, signal) {
	const connection = await connect(layerId);
	const body = new URLSearchParams({
		f: "json",
		[kind]: typeof value === "string" ? value : JSON.stringify(value),
		rollbackOnFailure: "true"
	});
	if (connection.token) body.set("token", connection.token);
	const json = await postArcGISWrite(connection, `${relatedUrl(connection, relationship.relatedTableId)}/applyEdits`, body, MESSAGES, signal);
	if (json.error) throw serviceError(json.error, "ArcGIS rejected the related record edit.");
	const results = kind === "adds" ? json.addResults : kind === "updates" ? json.updateResults : json.deleteResults;
	const result = Array.isArray(results) && results.length === 1 ? results[0] : void 0;
	if (!result || typeof result !== "object" || typeof result.success !== "boolean") throw MESSAGES.unconfirmed();
	if (!result.success) throw serviceError(result.error, "ArcGIS rejected the related record edit.");
	return result;
}
function asFeature(properties) {
	return { properties };
}
/**
* Add a related row to a parent already saved to the service.
*
* The row starts from the related table's own creation defaults, then takes
* the values given; its foreign key is set from the parent's published key
* and cannot be overridden. Values are validated against the related table's
* fields and domains before anything is sent.
*
* @param layerId - The parent ArcGIS feature layer.
* @param relationship - The relationship, from the parent's side.
* @param related - The related table's metadata.
* @param support - The relationship's {@link arcGISRelatedEditSupport}.
* @param parentKey - The parent's {@link arcGISRelatedParentKey}.
* @param values - The new row's attributes.
* @param signal - Aborts the request; aborting in flight is unconfirmed.
* @returns The new row's service object ID.
*/
async function addArcGISRelatedRecord(layerId, relationship, related, support, parentKey, values, signal) {
	const foreignKey = support.foreignKeyField;
	if (!support.add || !foreignKey) throw new LocalizedError(`${ERROR_KEY}.relatedEditNotSupported`, "This relationship does not allow that related record edit.");
	const properties = arcGISNewFeatureProperties(related, values, { keepGiven: true });
	for (const key of Object.keys(properties)) if (key.toLowerCase() === foreignKey.toLowerCase()) delete properties[key];
	properties[foreignKey] = parentKey;
	const result = await applyRelatedEdit(layerId, relationship, "adds", [{ attributes: arcGISEditAttributes(asFeature(properties), void 0, related) }], signal);
	if (typeof result.objectId !== "number" || !Number.isSafeInteger(result.objectId)) throw MESSAGES.unconfirmed();
	return result.objectId;
}
/**
* Update a related row, sending only the attributes that changed.
*
* The foreign key is managed by this workflow, so an edit that would move the
* row to another parent is refused. A value the user did not change is not
* checked, so rows holding historical values can still be edited.
*
* @param layerId - The parent ArcGIS feature layer.
* @param relationship - The relationship, from the parent's side.
* @param related - The related table's metadata.
* @param support - The relationship's {@link arcGISRelatedEditSupport}.
* @param record - The row as last read from the service.
* @param values - The edited attributes.
* @param signal - Aborts the request; aborting in flight is unconfirmed.
* @returns Whether anything was sent: `false` when no attribute changed.
*/
async function updateArcGISRelatedRecord(layerId, relationship, related, support, record, values, signal) {
	const oid = related.objectIdField;
	if (!support.update || !oid) throw new LocalizedError(`${ERROR_KEY}.relatedEditNotSupported`, "This relationship does not allow that related record edit.");
	const foreignKey = support.foreignKeyField;
	const next = {
		...record.attributes,
		...values
	};
	if (foreignKey && JSON.stringify(valueOf(next, foreignKey)) !== JSON.stringify(valueOf(record.attributes, foreignKey))) throw new LocalizedError(`${ERROR_KEY}.relatedKeyManaged`, "The relationship key of a related record cannot be changed here.");
	const attributes = arcGISEditAttributes(asFeature(next), asFeature(record.attributes), related);
	if (!Object.keys(attributes).length) return false;
	await applyRelatedEdit(layerId, relationship, "updates", [{ attributes: {
		...attributes,
		[oid]: record.objectId
	} }], signal);
	return true;
}
/**
* Delete one related row. The service applies any composite-relationship
* behavior; nothing is cascaded here.
*
* @param layerId - The parent ArcGIS feature layer.
* @param relationship - The relationship, from the parent's side.
* @param support - The relationship's {@link arcGISRelatedEditSupport}.
* @param objectId - The related row's service object ID.
*/
async function deleteArcGISRelatedRecord(layerId, relationship, support, objectId) {
	if (!support.delete) throw new LocalizedError(`${ERROR_KEY}.relatedEditNotSupported`, "This relationship does not allow that related record edit.");
	if (!Number.isSafeInteger(objectId) || objectId < 0) throw new Error(`Invalid ArcGIS object ID: ${objectId}.`);
	await applyRelatedEdit(layerId, relationship, "deletes", String(objectId));
}
// ../../packages/plugins/src/plugins/maplibre-earth-engine.ts
var STORAGE_PREFIX = "geolibre.earthEngine";
var EARTH_ENGINE_CONTROL_POSITION = "top-left";
var EARTH_ENGINE_PANEL_CLASS = "geolibre-earth-engine-panel";
function earthEngineOptions() {
	return {
		className: "geolibre-earth-engine-control",
		collapsed: false,
		oauthClientId: oauthClientIdValue(importMetaEnv().VITE_GEE_OAUTH_CLIENT_ID),
		panelWidth: 420,
		projectId: projectValue(importMetaEnv().VITE_GEE_PROJECT_ID, STORAGE_PREFIX),
		storagePrefix: STORAGE_PREFIX,
		title: "Earth Engine"
	};
}
var earthEngineControl = null;
var earthEngineControlMounted = false;
var earthEngineControlVisible = false;
var earthEngineOpenGeneration = 0;
var earthEngineOpenPending = false;
var earthEngineStoreUnsubscribe = null;
var syncingEarthEngineControlToStore = false;
var syncingEarthEngineStoreToControl = false;
var earthEnginePanelListeners = /* @__PURE__ */ new Set();
var syncedEarthEngineControls = /* @__PURE__ */ new WeakSet();
function openEarthEnginePanel(app) {
	earthEngineOpenPending = true;
	openStandaloneEarthEngineControl(app).catch((error) => {
		console.error("[GeoLibre] Failed to open the Earth Engine panel", error);
		setEarthEngineControlVisible(false);
	}).finally(() => {
		earthEngineOpenPending = false;
	});
}
function toggleEarthEnginePanel(app) {
	if (earthEngineOpenPending && !earthEngineControl) {
		earthEngineOpenGeneration += 1;
		earthEngineOpenPending = false;
		return;
	}
	if (earthEngineControlVisible) {
		hideEarthEngineControl(earthEngineControl);
		return;
	}
	openEarthEnginePanel(app);
}
function closeEarthEnginePanel(app) {
	earthEngineOpenGeneration += 1;
	earthEngineOpenPending = false;
	earthEngineStoreUnsubscribe?.();
	earthEngineStoreUnsubscribe = null;
	if (earthEngineControl && earthEngineControlMounted) app.removeMapControl(earthEngineControl);
	earthEngineControl = null;
	earthEngineControlMounted = false;
	setEarthEngineControlVisible(false);
}
function isEarthEnginePanelVisible() {
	return earthEngineControlVisible;
}
function subscribeEarthEnginePanel(listener) {
	earthEnginePanelListeners.add(listener);
	return () => earthEnginePanelListeners.delete(listener);
}
async function openStandaloneEarthEngineControl(app) {
	if (!earthEngineControl) {
		const generation = earthEngineOpenGeneration;
		const EarthEngineControl = await loadEarthEngineControlClass();
		if (generation !== earthEngineOpenGeneration) return false;
		earthEngineControl ??= new EarthEngineControl(earthEngineOptions());
	}
	wireEarthEngineLayerSync(earthEngineControl);
	if (!earthEngineControlMounted) {
		if (!app.addMapControl(earthEngineControl, EARTH_ENGINE_CONTROL_POSITION)) {
			earthEngineControl = null;
			earthEngineControlMounted = false;
			setEarthEngineControlVisible(false);
			return false;
		}
		earthEngineControlMounted = true;
	}
	setTimeout(() => {
		showEarthEngineControl(earthEngineControl);
		earthEngineControl?.expand();
		wireEarthEngineCloseButton(earthEngineControl);
		if (earthEngineControl) syncEarthEngineControlLayersToStore(earthEngineControl);
	}, 0);
	preloadEarthEngineAuthLibrary();
	return true;
}
var earthEngineControlClass = null;
/**
* Loads maplibre-gl-earth-engine and builds the GeoLibre control subclass.
*
* The package is about 1.7 MB, so it is imported only when the panel first
* opens rather than at app startup.
*
* @returns The GeoLibre Earth Engine control class.
*/
function loadEarthEngineControlClass() {
	if (earthEngineControlClass) return earthEngineControlClass;
	earthEngineControlClass = __vitePreload(async () => {
		const { PluginControl } = await import("./dist-A_c7kyEy.js");
		return { PluginControl };
	}, __vite__mapDeps([39,40]), import.meta.url).then(({ PluginControl }) => {
		class GeoLibreEarthEngineControl extends PluginControl {
			async authenticate(projectId, oauthClientId) {
				const isTauriAuth = shouldUseTauriEarthEngineOAuth();
				if (isTauriAuth) {
					const activeOAuthClientId = oauthClientIdValue(oauthClientId || activeOAuthClientIdFromControl(this));
					if (tokenFromControlOptions(this)?.accessToken) {
						try {
							clearEarthEngineFunctionInfo();
							await super.authenticate(projectId, activeOAuthClientId);
						} finally {
							await closeTauriOauthPopups();
						}
						return;
					}
					const token = await authenticateEarthEngine(activeOAuthClientId);
					if (token?.accessToken) {
						await closeTauriOauthPopups();
						applyTokenToControlOptions(this, token);
						try {
							clearEarthEngineFunctionInfo();
							await super.authenticate(projectId, activeOAuthClientId);
						} finally {
							await closeTauriOauthPopups();
						}
						return;
					}
				}
				try {
					clearEarthEngineFunctionInfo();
					await super.authenticate(projectId, oauthClientId);
				} finally {
					if (isTauriAuth) await closeTauriOauthPopups();
				}
			}
			async loadAsset(assetId, vis) {
				clearEarthEngineFunctionInfo();
				await super.loadAsset(assetId, vis);
			}
			async runScript(script, vis) {
				clearEarthEngineFunctionInfo();
				await super.runScript(script, vis);
			}
		}
		return GeoLibreEarthEngineControl;
	});
	earthEngineControlClass.catch(() => {
		earthEngineControlClass = null;
	});
	return earthEngineControlClass;
}
function activeOAuthClientIdFromControl(control) {
	const internals = control;
	return internals._authOAuthClientInput?.value || internals._oauthClientId || internals._options?.oauthClientId || "";
}
function tokenFromControlOptions(control) {
	const options = control._options;
	if (!options?.accessToken) return null;
	return {
		accessToken: options.accessToken,
		tokenType: options.tokenType || "Bearer",
		expiresIn: options.tokenExpiresIn || 3600
	};
}
function applyTokenToControlOptions(control, token) {
	const options = control._options;
	if (!options || !token.accessToken) return;
	options.accessToken = token.accessToken.replace(/^Bearer\s+/i, "").trim();
	options.tokenType = token.tokenType || "Bearer";
	options.tokenExpiresIn = token.expiresIn || 3600;
}
function wireEarthEngineLayerSync(control) {
	if (syncedEarthEngineControls.has(control)) return;
	syncedEarthEngineControls.add(control);
	const methods = control;
	const originalRenderLayersList = methods._renderLayersList?.bind(control);
	if (originalRenderLayersList) methods._renderLayersList = () => {
		originalRenderLayersList();
		syncEarthEngineControlLayersToStore(control);
	};
	const originalApplyLayerOpacity = methods._applyLayerOpacity?.bind(control);
	if (originalApplyLayerOpacity) methods._applyLayerOpacity = (layer) => {
		originalApplyLayerOpacity(layer);
		syncEarthEngineControlLayersToStore(control);
	};
	const originalApplyLayerVisibility = methods._applyLayerVisibility?.bind(control);
	if (originalApplyLayerVisibility) methods._applyLayerVisibility = (layer) => {
		originalApplyLayerVisibility(layer);
		syncEarthEngineControlLayersToStore(control);
	};
	const originalRemoveManagedLayer = methods._removeManagedLayer?.bind(control);
	if (originalRemoveManagedLayer) methods._removeManagedLayer = (layerId) => {
		originalRemoveManagedLayer(layerId);
		syncEarthEngineControlLayersToStore(control);
	};
	earthEngineStoreUnsubscribe ??= useAppStore.subscribe((state, previous) => {
		if (syncingEarthEngineControlToStore || !earthEngineControl) return;
		const previousEarthEngineLayerIds = new Set(previous.layers.filter(isEarthEngineStoreLayer).map((layer) => layer.id));
		const currentById = new Map(state.layers.map((layer) => [layer.id, layer]));
		const controlLayers = earthEngineControlLayers(earthEngineControl);
		let needsRender = false;
		const removedLayerIds = /* @__PURE__ */ new Set();
		syncingEarthEngineStoreToControl = true;
		try {
			for (const layer of controlLayers) {
				const storeLayer = currentById.get(layer.id);
				if (!storeLayer) {
					removeEarthEngineControlLayer(earthEngineControl, layer.id);
					removedLayerIds.add(layer.id);
					needsRender = true;
					continue;
				}
				if (!isEarthEngineStoreLayer(storeLayer)) continue;
				if (layer.visible !== storeLayer.visible) {
					layer.visible = storeLayer.visible;
					applyEarthEngineLayerVisibility(earthEngineControl, layer);
					needsRender = true;
				}
				if (layer.opacity !== storeLayer.opacity) {
					layer.opacity = storeLayer.opacity;
					applyEarthEngineLayerOpacity(earthEngineControl, layer);
					needsRender = true;
				}
			}
			for (const previousId of previousEarthEngineLayerIds) {
				if (currentById.has(previousId)) continue;
				if (removedLayerIds.has(previousId)) continue;
				removeEarthEngineControlLayer(earthEngineControl, previousId);
				needsRender = true;
			}
		} finally {
			syncingEarthEngineStoreToControl = false;
		}
		if (needsRender) renderEarthEngineLayersList(earthEngineControl);
	});
}
function syncEarthEngineControlLayersToStore(control) {
	if (syncingEarthEngineStoreToControl) return;
	const controlLayers = earthEngineControlLayers(control);
	const controlLayerIds = new Set(controlLayers.map((layer) => layer.id));
	const store = useAppStore.getState();
	syncingEarthEngineControlToStore = true;
	try {
		for (const storeLayer of store.layers) {
			if (!isEarthEngineStoreLayer(storeLayer)) continue;
			if (!controlLayerIds.has(storeLayer.id)) store.removeLayer(storeLayer.id);
		}
		for (const controlLayer of controlLayers) {
			const layer = createEarthEngineStoreLayer(controlLayer);
			const existing = useAppStore.getState().layers.find((current) => current.id === layer.id);
			if (existing) {
				if (existing.name !== layer.name || existing.visible !== layer.visible || existing.opacity !== layer.opacity || JSON.stringify(existing.metadata) !== JSON.stringify(layer.metadata)) useAppStore.getState().updateLayer(layer.id, {
					metadata: layer.metadata,
					name: layer.name,
					opacity: layer.opacity,
					source: layer.source,
					sourcePath: layer.sourcePath,
					visible: layer.visible
				});
				continue;
			}
			useAppStore.getState().addLayer(layer);
		}
	} finally {
		syncingEarthEngineControlToStore = false;
	}
}
function createEarthEngineStoreLayer(controlLayer) {
	return {
		id: controlLayer.id,
		name: controlLayer.name,
		type: "raster",
		source: {
			sourceId: controlLayer.sourceId,
			tiles: [controlLayer.tileUrl],
			type: "raster"
		},
		visible: controlLayer.visible,
		opacity: controlLayer.opacity,
		style: { ...DEFAULT_LAYER_STYLE },
		metadata: {
			assetId: controlLayer.assetId,
			earthEngineLayerId: controlLayer.id,
			earthEngineLayerName: controlLayer.name,
			externalNativeLayer: true,
			identifiable: false,
			nativeLayerIds: [controlLayer.layerId],
			sourceId: controlLayer.sourceId,
			sourceIds: [controlLayer.sourceId],
			sourceKind: "earth-engine-raster",
			tileType: "raster",
			tileUrl: controlLayer.tileUrl
		},
		sourcePath: controlLayer.assetId ?? controlLayer.name
	};
}
function isEarthEngineStoreLayer(layer) {
	return layer.type === "raster" && layer.metadata.sourceKind === "earth-engine-raster" && layer.metadata.externalNativeLayer === true;
}
function earthEngineControlLayers(control) {
	const layers = control._layers;
	return Array.isArray(layers) ? layers : [];
}
function removeEarthEngineControlLayer(control, layerId) {
	control._removeManagedLayer?.(layerId);
}
function applyEarthEngineLayerOpacity(control, layer) {
	control._applyLayerOpacity?.(layer);
}
function applyEarthEngineLayerVisibility(control, layer) {
	control._applyLayerVisibility?.(layer);
}
function renderEarthEngineLayersList(control) {
	control._renderLayersList?.();
}
function wireEarthEngineCloseButton(control) {
	const panel = earthEnginePanelElement(control);
	applyEarthEnginePanelClass(panel);
	const closeButton = panel?.querySelector(".plugin-control-close");
	if (!closeButton || closeButton.dataset.geolibreCloseWired === "true") return;
	closeButton.dataset.geolibreCloseWired = "true";
	closeButton.addEventListener("click", () => hideEarthEngineControl(control));
}
function hideEarthEngineControl(control) {
	const container = earthEngineContainerElement(control);
	const panel = earthEnginePanelElement(control);
	applyEarthEnginePanelClass(panel);
	if (container) container.style.display = "none";
	if (panel) panel.style.display = "none";
	setEarthEngineControlVisible(false);
}
function showEarthEngineControl(control) {
	const container = earthEngineContainerElement(control);
	const panel = earthEnginePanelElement(control);
	applyEarthEnginePanelClass(panel);
	if (container) container.style.display = "";
	if (panel) panel.style.display = "";
	setEarthEngineControlVisible(true);
}
function applyEarthEnginePanelClass(panel) {
	panel?.classList.add(EARTH_ENGINE_PANEL_CLASS);
}
function earthEngineContainerElement(control) {
	return control?._container;
}
function earthEnginePanelElement(control) {
	return control?._panel;
}
function setEarthEngineControlVisible(visible) {
	if (earthEngineControlVisible === visible) return;
	earthEngineControlVisible = visible;
	for (const listener of earthEnginePanelListeners) listener();
}
export { getTimeSliderPixelSources as A, isPixelIdentifiableSourceType as B, listArcGISAttachments as C, setTimeSliderSymbology as D, parseBandList as E, seriesToFeatureCollection as F, setPlanetaryComputerLabels as H, valueAtBand as I, PixelOutsideCoverageError as L, ordinalSteps as M, queryPixelTimeSeries as N, bandOptionsFromResults as O, registerPixelSeriesReader as P, getPixelIdentifiableSource as R, downloadArcGISAttachment as S, getTimeSliderSymbology as T, planetaryComputerLabels as V, addArcGISAttachment as _, toggleEarthEnginePanel as a, arcGISRelatedAttachmentSupport as b, arcGISRelatedFields as c, arcGISRelatedParentObjectId as d, arcGISRelationships as f, updateArcGISRelatedRecord as g, queryArcGISRelatedRecords as h, subscribeEarthEnginePanel as i, hasTimeSliderRasterStack as j, downsampleSteps as k, arcGISRelatedNewRecordDefaults as l, fetchArcGISRelatedTableInfo as m, isEarthEnginePanelVisible as n, addArcGISRelatedRecord as o, deleteArcGISRelatedRecord as p, openEarthEnginePanel as r, arcGISRelatedEditSupport as s, closeEarthEnginePanel as t, arcGISRelatedParentKey as u, arcGISAttachmentObjectId as v, updateArcGISAttachment as w, deleteArcGISAttachments as x, arcGISAttachmentSupport as y, identifyTimeSliderPixel as z };
