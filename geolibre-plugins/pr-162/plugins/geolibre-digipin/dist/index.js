var We = Object.defineProperty;
var je = (n, e, t) => e in n ? We(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var D = (n, e, t) => je(n, typeof e != "symbol" ? e + "" : e, t);
const Je = {
  minLat: 2.5,
  maxLat: 38.5,
  minLon: 63.5,
  maxLon: 99.5
}, Ye = {
  minLat: -90,
  maxLat: 90,
  minLon: -180,
  maxLon: 180
}, ke = [
  ["F", "C", "9", "8"],
  ["J", "3", "2", "7"],
  ["K", "4", "5", "6"],
  ["L", "M", "P", "T"]
], F = 10, Pe = 2e4, Fe = new Map(
  ke.flatMap((n, e) => n.map((t, i) => [t, [e, i]]))
), Re = [
  2406,
  2534,
  2662,
  2790,
  2918,
  3046,
  3174,
  3302,
  3430
];
function Ae(n) {
  let e = "";
  for (let t = 0; t < n.length; t += 1) {
    const i = n.charCodeAt(t);
    let o = !1;
    for (let l = 0; l < Re.length; l += 1) {
      const s = Re[l];
      if (i >= s && i <= s + 9) {
        e += String(i - s), o = !0;
        break;
      }
    }
    o || (e += n[t]);
  }
  return e;
}
function J(n) {
  return n === "global" ? Ye : Je;
}
function Y(n, e = "india") {
  if (typeof n != "string") return null;
  let t = Ae(n).trim().replace(/\./g, "-");
  if (!t) return null;
  let i = e, o = !1;
  if (/^digipin\s*:\s*/i.test(t) && (t = t.replace(/^digipin\s*:\s*/i, "").trim(), o = !0), /^(?:g|global)\s*[-:]\s*/i.test(t) && (t = t.replace(/^(?:g|global)\s*[-:]\s*/i, "").trim(), i = "global", o = !0), !t || /^-|-$|--/.test(t) || !/^[23456789CFJKLMPT\s-]+$/i.test(t)) return null;
  const l = t.replace(/[\s-]+/g, "").toUpperCase();
  if (l.length < 1 || l.length > F) return null;
  for (let s = 0; s < l.length; s += 1)
    if (!Fe.has(l[s])) return null;
  return { code: l, boundsMode: i, explicitPrefix: o };
}
function ct(n) {
  var e;
  return ((e = Y(n, "india")) == null ? void 0 : e.code) ?? null;
}
function at(n, e = "india") {
  return Y(n, e) !== null;
}
function Ve(n, e = "india") {
  const t = Y(n, e);
  if (!t)
    throw new Error(`Invalid DIGIPIN code: ${n}`);
  const { code: i } = t;
  let o;
  return i.length <= 3 ? o = i : i.length <= 7 ? o = `${i.slice(0, 3)}-${i.slice(3)}` : o = `${i.slice(0, 3)}-${i.slice(3, 7)}-${i.slice(7)}`, t.boundsMode === "global" ? `G-${o}` : o;
}
function he(n, e, t = F, i = "india") {
  if (!Number.isFinite(n) || !Number.isFinite(e))
    throw new Error("encodeDigipin: latitude and longitude must be finite numbers");
  const o = J(i);
  if (n < o.minLat || n > o.maxLat || e < o.minLon || e > o.maxLon)
    throw new Error(
      `encodeDigipin: coordinates (${n}, ${e}) fall outside ${i} DIGIPIN bounds [${o.minLat}..${o.maxLat}, ${o.minLon}..${o.maxLon}]`
    );
  if (!Number.isInteger(t) || t < 1 || t > F)
    throw new Error(`encodeDigipin: level must be an integer between 1 and ${F}`);
  let l = o.minLat, s = o.maxLat, r = o.minLon, d = o.maxLon, u = "";
  for (let c = 1; c <= t; c += 1) {
    const a = (s - l) / 4, g = (d - r) / 4;
    let m = 3, x = s, L = s - a;
    for (let y = 0; y < 4; y += 1) {
      if (n >= L && n <= x) {
        m = y;
        break;
      }
      x = L, L = x - a;
    }
    m === 3 && L < l && (L = l);
    let C = 3, b = r, I = r + g;
    for (let y = 0; y < 4; y += 1) {
      if (e >= b && e <= I) {
        C = y;
        break;
      }
      b = I, I = b + g;
    }
    C === 3 && I > d && (I = d), u += ke[m][C], l = L, s = x, r = b, d = I;
  }
  return u;
}
function R(n, e = "india") {
  const t = Y(n, e);
  if (!t)
    throw new Error(`Invalid DIGIPIN code: ${n}`);
  const i = J(t.boundsMode);
  let o = i.minLat, l = i.maxLat, s = i.minLon, r = i.maxLon;
  for (let d = 0; d < t.code.length; d += 1) {
    const [u, c] = Fe.get(t.code[d]), a = (l - o) / 4, g = (r - s) / 4, m = l - u * a, x = m - a, L = s + c * g, C = L + g;
    o = x, l = m, s = L, r = C;
  }
  return {
    code: t.code,
    displayCode: Ve(t.code, t.boundsMode),
    boundsMode: t.boundsMode,
    level: t.code.length,
    lat: (o + l) / 2,
    lon: (s + r) / 2,
    south: o,
    north: l,
    west: s,
    east: r,
    bbox: [s, o, r, l]
  };
}
function Te(n, e = "india") {
  const t = Y(n, e);
  if (!t || t.code.length <= 1) return null;
  const i = t.code.slice(0, -1);
  return t.boundsMode === "global" ? `G-${i}` : i;
}
function Oe(n, e = "india") {
  const t = R(n, e), i = J(t.boundsMode), o = t.north - t.south, l = t.east - t.west, s = /* @__PURE__ */ new Set();
  for (const [r, d] of [
    [1, 0],
    [-1, 0],
    [0, -1],
    [0, 1]
  ]) {
    const u = t.lat + r * o;
    let c = t.lon + d * l;
    if (u < i.minLat || u > i.maxLat) continue;
    if (t.boundsMode === "global")
      c < -180 && (c += 360), c > 180 && (c -= 360);
    else if (c < i.minLon || c > i.maxLon)
      continue;
    const a = he(u, c, t.level, t.boundsMode);
    a !== t.code && s.add(t.boundsMode === "global" ? `G-${a}` : a);
  }
  return [...s];
}
function Be(n) {
  const t = (n.north - n.south) * 111320;
  return { widthM: (n.east - n.west) * 111320 * Math.max(0.01, Math.cos(n.lat * Math.PI / 180)), heightM: t };
}
function He(n, e = "india") {
  const i = n - (e === "global" ? 2 : 0);
  return i < 4.5 ? 1 : i < 6.5 ? 2 : i < 8.5 ? 3 : i < 10.5 ? 4 : i < 12.5 ? 5 : i < 14.5 ? 6 : i < 16.5 ? 7 : i < 18.5 ? 8 : i < 20.5 ? 9 : 10;
}
function Ze(n, e = "india") {
  const t = Math.max(1, Math.min(F, Math.round(n))), i = e === "global" ? 1 : 0;
  return Math.max(2, (t - 1) * 2 + 2 + i);
}
function ge(n) {
  const { widthM: e, heightM: t } = Be(n);
  return {
    type: "Feature",
    id: n.displayCode,
    properties: {
      digipin: n.displayCode,
      code: n.code,
      level: n.level,
      domain: n.boundsMode,
      center_lat: Number(n.lat.toFixed(7)),
      center_lon: Number(n.lon.toFixed(7)),
      width_m: Number(e.toFixed(2)),
      height_m: Number(t.toFixed(2))
    },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [n.west, n.south],
          [n.east, n.south],
          [n.east, n.north],
          [n.west, n.north],
          [n.west, n.south]
        ]
      ]
    }
  };
}
function qe(n, e, t = Pe, i = "india") {
  const o = J(i), l = Math.max(1, Math.min(F, Math.round(e))), s = Math.max(o.minLon, n[0]), r = Math.max(o.minLat, n[1]), d = Math.min(o.maxLon, n[2]), u = Math.min(o.maxLat, n[3]);
  if (s >= d || r >= u)
    return { type: "FeatureCollection", features: [] };
  const c = 4 ** l, a = (o.maxLat - o.minLat) / c, g = (o.maxLon - o.minLon) / c, m = Math.max(0, Math.floor((s - o.minLon) / g)), x = Math.min(c - 1, Math.floor((d - o.minLon - 1e-12) / g)), L = Math.max(0, Math.floor((r - o.minLat) / a)), C = Math.min(c - 1, Math.floor((u - o.minLat - 1e-12) / a)), b = x - m + 1, I = C - L + 1;
  if (b <= 0 || I <= 0)
    return { type: "FeatureCollection", features: [] };
  if (b * I > t)
    throw new RangeError(`DIGIPIN cell limit exceeded (${b * I} > ${t})`);
  const y = [];
  for (let p = m; p <= x; p += 1) {
    const v = o.minLon + (p + 0.5) * g;
    for (let G = L; G <= C; G += 1) {
      const $ = o.minLat + (G + 0.5) * a, w = he($, v, l, i);
      y.push(ge(R(w, i)));
    }
  }
  return { type: "FeatureCollection", features: y };
}
const Ke = /^([+-]?\d+(?:\.\d+)?)\s*°(?:\s*(\d+(?:\.\d+)?)\s*['′’])?(?:\s*(\d+(?:\.\d+)?)\s*(?:"|″|”|''))?\s*([NSEW])?$/i;
function _e(n) {
  var d;
  const e = Ke.exec(n.trim());
  if (!e) return null;
  const t = Number(e[1]), i = e[2] !== void 0 ? Number(e[2]) : 0, o = e[3] !== void 0 ? Number(e[3]) : 0;
  if (!Number.isFinite(t) || !Number.isFinite(i) || !Number.isFinite(o) || i < 0 || i >= 60 || o < 0 || o >= 60) return null;
  let s = (t < 0 ? -1 : 1) * (Math.abs(t) + i / 60 + o / 3600);
  const r = (d = e[4]) == null ? void 0 : d.toUpperCase();
  return (r === "S" || r === "W") && (s = -Math.abs(s)), { value: s, hemi: r };
}
function Xe(n) {
  var l, s, r;
  const e = Ae(n).trim();
  if (!e) return null;
  const t = e.includes(",") ? e.split(",").map((d) => d.trim()) : ((l = e.match(/[+-]?\d+(?:\.\d+)?\s*°[^NSEW°]*[NSEW]?/gi)) == null ? void 0 : l.map((d) => d.trim())) ?? null;
  if (t && t.length === 2 && e.includes("°")) {
    const d = _e(t[0]), u = _e(t[1]);
    if (d && u) {
      let c = d.value, a = u.value;
      if ((d.hemi === "E" || d.hemi === "W") && (u.hemi === "N" || u.hemi === "S") && (c = u.value, a = d.value), Math.abs(c) <= 90 && Math.abs(a) <= 180)
        return { lat: c, lon: a };
    }
  }
  const o = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*([NS])?\s*(?:,|;|\s+)\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*([EW])?$/i.exec(e);
  if (o) {
    let d = Number(o[1]), u = Number(o[3]);
    if (((s = o[2]) == null ? void 0 : s.toUpperCase()) === "S" && (d = -Math.abs(d)), ((r = o[4]) == null ? void 0 : r.toUpperCase()) === "W" && (u = -Math.abs(u)), Number.isFinite(d) && Number.isFinite(u) && Math.abs(d) <= 90 && Math.abs(u) <= 180)
      return { lat: d, lon: u };
  }
  return null;
}
function ze(n, e = "india") {
  const t = Y(n, e);
  if (t)
    return { kind: "digipin", area: R(t.code, t.boundsMode) };
  const i = Xe(n);
  if (i) {
    const o = J(e), s = i.lat >= o.minLat && i.lat <= o.maxLat && i.lon >= o.minLon && i.lon <= o.maxLon ? R(he(i.lat, i.lon, F, e), e) : null;
    return { kind: "coordinate", lat: i.lat, lon: i.lon, area: s };
  }
  return null;
}
function xe(n) {
  const { widthM: e, heightM: t } = Be(n), i = (o) => o >= 1e3 ? `${(o / 1e3).toFixed(o >= 1e4 ? 0 : 1)} km` : `${o.toFixed(1)} m`;
  return `${i(e)} × ${i(t)}`;
}
function Qe(n) {
  const e = "digipin,code,level,domain,center_lat,center_lon,width_m,height_m", t = n.features.map((i) => {
    const o = i.properties;
    return [
      o.digipin,
      o.code,
      o.level,
      o.domain,
      o.center_lat,
      o.center_lon,
      o.width_m,
      o.height_m
    ].map((l) => String(l ?? "")).join(",");
  });
  return [e, ...t].join(`
`);
}
function et(n) {
  var e, t, i, o;
  return n ? ((e = n.getMap) == null ? void 0 : e.call(n)) ?? ((t = n.getMapboxMap) == null ? void 0 : t.call(n)) ?? ((i = n.getArcgisControlMap) == null ? void 0 : i.call(n)) ?? ((o = n.getCesiumControlMap) == null ? void 0 : o.call(n)) ?? null : null;
}
const P = {
  showGrid: !0,
  boundsMode: "india",
  autoResolution: !0,
  resolution: 3,
  fillColor: "#0f766e",
  fillOpacity: 0.08,
  lineColor: "#0f766e",
  lineWidth: 1,
  showLabels: !0,
  includeParent: !1,
  includeNeighbors: !1
}, _ = "geolibre-digipin-grid-source", ce = "geolibre-digipin-grid-fill", ae = "geolibre-digipin-grid-line", ue = "geolibre-digipin-grid-label", U = "geolibre-digipin-neighbors-source", ve = "geolibre-digipin-neighbors-fill", Ne = "geolibre-digipin-neighbors-line", W = "geolibre-digipin-parent-source", Se = "geolibre-digipin-parent-line", j = "geolibre-digipin-selected-source", Me = "geolibre-digipin-selected-fill", Ee = "geolibre-digipin-selected-line", tt = [
  Ee,
  Me,
  Se,
  Ne,
  ve,
  ue,
  ae,
  ce
], nt = [j, W, U, _], M = {
  type: "FeatureCollection",
  features: []
};
function pe(n) {
  if (!n || typeof n != "object" || Array.isArray(n))
    return { ...P };
  const e = n, t = (i, o, l, s) => typeof i == "number" && Number.isFinite(i) ? Math.min(l, Math.max(o, i)) : s;
  return {
    showGrid: typeof e.showGrid == "boolean" ? e.showGrid : P.showGrid,
    boundsMode: e.boundsMode === "global" ? "global" : "india",
    autoResolution: typeof e.autoResolution == "boolean" ? e.autoResolution : P.autoResolution,
    resolution: Math.round(t(e.resolution, 1, F, P.resolution)),
    fillColor: typeof e.fillColor == "string" && e.fillColor.trim() ? e.fillColor : P.fillColor,
    fillOpacity: t(e.fillOpacity, 0, 1, P.fillOpacity),
    lineColor: typeof e.lineColor == "string" && e.lineColor.trim() ? e.lineColor : P.lineColor,
    lineWidth: t(e.lineWidth, 0.5, 6, P.lineWidth),
    showLabels: typeof e.showLabels == "boolean" ? e.showLabels : P.showLabels,
    includeParent: typeof e.includeParent == "boolean" ? e.includeParent : P.includeParent,
    includeNeighbors: typeof e.includeNeighbors == "boolean" ? e.includeNeighbors : P.includeNeighbors
  };
}
class it {
  constructor(e, t) {
    D(this, "app");
    D(this, "settings");
    D(this, "selected", null);
    D(this, "currentGrid", M);
    D(this, "stats", {
      activeLevel: P.resolution,
      cellCount: 0,
      limitExceeded: !1,
      outsideDomain: !1
    });
    D(this, "map", null);
    D(this, "unsubBasemap", null);
    D(this, "listeners", /* @__PURE__ */ new Set());
    D(this, "onMoveEnd", () => {
      this.refreshGrid();
    });
    D(this, "onStyleLoad", () => {
      this.syncOverlay();
    });
    D(this, "onMapClick", (e) => {
      var r, d;
      if (!(e != null && e.lngLat) || (d = (r = this.app).getActiveMapTool) != null && d.call(r)) return;
      const { lng: t, lat: i } = e.lngLat, o = J(this.settings.boundsMode);
      if (i < o.minLat || i > o.maxLat || t < o.minLon || t > o.maxLon)
        return;
      const l = this.computeActiveLevel(), s = he(i, t, l, this.settings.boundsMode);
      this.selectCell(R(s, this.settings.boundsMode), !1);
    });
    this.app = e, this.settings = pe({ ...P, ...t });
  }
  subscribe(e) {
    return this.listeners.add(e), () => {
      this.listeners.delete(e);
    };
  }
  notify() {
    for (const e of this.listeners) e();
  }
  getSettings() {
    return { ...this.settings };
  }
  getSelected() {
    return this.selected;
  }
  getStats() {
    return { ...this.stats };
  }
  getCurrentGrid() {
    return this.currentGrid;
  }
  mount() {
    var e, t;
    this.attachToCurrentMap(), this.unsubBasemap = ((t = (e = this.app).onBasemapChange) == null ? void 0 : t.call(e, () => {
      this.syncOverlay();
    })) ?? null;
  }
  unmount() {
    var e;
    (e = this.unsubBasemap) == null || e.call(this), this.unsubBasemap = null, this.detachFromMap();
  }
  attachToCurrentMap() {
    var t, i, o, l, s, r;
    const e = et(this.app);
    e !== this.map && (this.detachFromMap(), this.map = e, this.map && ((i = (t = this.map).on) == null || i.call(t, "moveend", this.onMoveEnd), (l = (o = this.map).on) == null || l.call(o, "style.load", this.onStyleLoad), (r = (s = this.map).on) == null || r.call(s, "click", this.onMapClick), this.syncOverlay()));
  }
  detachFromMap() {
    var e, t, i, o, l, s;
    this.map && ((t = (e = this.map).off) == null || t.call(e, "moveend", this.onMoveEnd), (o = (i = this.map).off) == null || o.call(i, "style.load", this.onStyleLoad), (s = (l = this.map).off) == null || s.call(l, "click", this.onMapClick), this.removeLayers(this.map), this.map = null);
  }
  removeLayers(e) {
    var t, i, o, l;
    for (const s of tt)
      try {
        (t = e.getLayer) != null && t.call(e, s) && ((i = e.removeLayer) == null || i.call(e, s));
      } catch {
      }
    for (const s of nt)
      try {
        (o = e.getSource) != null && o.call(e, s) && ((l = e.removeSource) == null || l.call(e, s));
      } catch {
      }
  }
  ensureLayers(e) {
    var t, i, o, l, s, r, d, u, c, a, g, m, x, L, C, b, I, y, p, v, G, $, w, A;
    if (e.isStyleLoaded && !e.isStyleLoaded()) return !1;
    try {
      return (t = e.getSource) != null && t.call(e, _) || (i = e.addSource) == null || i.call(e, _, { type: "geojson", data: M }), (o = e.getLayer) != null && o.call(e, ce) || (l = e.addLayer) == null || l.call(e, {
        id: ce,
        type: "fill",
        source: _,
        paint: {
          "fill-color": this.settings.fillColor,
          "fill-opacity": this.settings.fillOpacity
        }
      }), (s = e.getLayer) != null && s.call(e, ae) || (r = e.addLayer) == null || r.call(e, {
        id: ae,
        type: "line",
        source: _,
        paint: {
          "line-color": this.settings.lineColor,
          "line-width": this.settings.lineWidth
        }
      }), (d = e.getLayer) != null && d.call(e, ue) || (u = e.addLayer) == null || u.call(e, {
        id: ue,
        type: "symbol",
        source: _,
        minzoom: Ze(this.stats.activeLevel, this.settings.boundsMode),
        layout: {
          "text-field": ["get", "digipin"],
          "text-size": 11,
          "text-allow-overlap": !1,
          visibility: this.settings.showLabels ? "visible" : "none"
        },
        paint: {
          "text-color": this.settings.lineColor,
          "text-halo-color": "#ffffff",
          "text-halo-width": 1.2
        }
      }), (c = e.getSource) != null && c.call(e, U) || (a = e.addSource) == null || a.call(e, U, { type: "geojson", data: M }), (g = e.getLayer) != null && g.call(e, ve) || (m = e.addLayer) == null || m.call(e, {
        id: ve,
        type: "fill",
        source: U,
        paint: { "fill-color": "#f59e0b", "fill-opacity": 0.14 }
      }), (x = e.getLayer) != null && x.call(e, Ne) || (L = e.addLayer) == null || L.call(e, {
        id: Ne,
        type: "line",
        source: U,
        paint: { "line-color": "#d97706", "line-width": 1.8 }
      }), (C = e.getSource) != null && C.call(e, W) || (b = e.addSource) == null || b.call(e, W, { type: "geojson", data: M }), (I = e.getLayer) != null && I.call(e, Se) || (y = e.addLayer) == null || y.call(e, {
        id: Se,
        type: "line",
        source: W,
        paint: {
          "line-color": "#7c3aed",
          "line-width": 2.4,
          "line-dasharray": [3, 2]
        }
      }), (p = e.getSource) != null && p.call(e, j) || (v = e.addSource) == null || v.call(e, j, { type: "geojson", data: M }), (G = e.getLayer) != null && G.call(e, Me) || ($ = e.addLayer) == null || $.call(e, {
        id: Me,
        type: "fill",
        source: j,
        paint: { "fill-color": "#e11d48", "fill-opacity": 0.18 }
      }), (w = e.getLayer) != null && w.call(e, Ee) || (A = e.addLayer) == null || A.call(e, {
        id: Ee,
        type: "line",
        source: j,
        paint: { "line-color": "#e11d48", "line-width": 3 }
      }), !0;
    } catch {
      return !1;
    }
  }
  applyPaint(e) {
    var t, i, o, l, s, r;
    try {
      (t = e.setPaintProperty) == null || t.call(e, ce, "fill-color", this.settings.fillColor), (i = e.setPaintProperty) == null || i.call(e, ce, "fill-opacity", this.settings.fillOpacity), (o = e.setPaintProperty) == null || o.call(e, ae, "line-color", this.settings.lineColor), (l = e.setPaintProperty) == null || l.call(e, ae, "line-width", this.settings.lineWidth), (s = e.setPaintProperty) == null || s.call(e, ue, "text-color", this.settings.lineColor), (r = e.setLayoutProperty) == null || r.call(
        e,
        ue,
        "visibility",
        this.settings.showGrid && this.settings.showLabels ? "visible" : "none"
      );
    } catch {
    }
  }
  computeActiveLevel() {
    var t, i;
    if (!this.settings.autoResolution) return this.settings.resolution;
    const e = (i = (t = this.map) == null ? void 0 : t.getZoom) == null ? void 0 : i.call(t);
    return typeof e == "number" && Number.isFinite(e) ? He(e, this.settings.boundsMode) : this.settings.resolution;
  }
  readViewportBounds() {
    var i, o, l, s;
    const e = (o = (i = this.app).getViewBounds) == null ? void 0 : o.call(i);
    if (e && e.length === 4 && e.every(Number.isFinite))
      return e;
    const t = (s = (l = this.map) == null ? void 0 : l.getBounds) == null ? void 0 : s.call(l);
    return t ? [t.getWest(), t.getSouth(), t.getEast(), t.getNorth()] : null;
  }
  updateSettings(e) {
    const t = this.settings.boundsMode;
    this.settings = pe({ ...this.settings, ...e }), this.selected && t !== this.settings.boundsMode && (this.selected = null), this.syncOverlay(), this.notify();
  }
  selectCell(e, t = !1) {
    var i, o, l, s, r, d;
    this.selected = e, e && e.boundsMode !== this.settings.boundsMode && (this.settings = { ...this.settings, boundsMode: e.boundsMode }), e ? ((o = (i = this.app).setUrlParameters) == null || o.call(i, new URLSearchParams({ digipin: e.displayCode })), t && ((s = (l = this.app).fitBounds) == null || s.call(l, e.bbox))) : (d = (r = this.app).setUrlParameters) == null || d.call(r, new URLSearchParams()), this.syncOverlay(), this.notify();
  }
  syncOverlay() {
    this.attachToCurrentMap();
    const e = this.map;
    if (!e) {
      this.notify();
      return;
    }
    this.ensureLayers(e) && (this.applyPaint(e), this.refreshGrid(), this.refreshSelection(e));
  }
  refreshGrid() {
    var s, r, d, u, c, a, g, m, x, L, C, b, I, y, p;
    const e = this.map, t = this.computeActiveLevel();
    if (!this.settings.showGrid) {
      this.currentGrid = M, this.stats = { activeLevel: t, cellCount: 0, limitExceeded: !1, outsideDomain: !1 }, (d = (r = (s = e == null ? void 0 : e.getSource) == null ? void 0 : s.call(e, _)) == null ? void 0 : r.setData) == null || d.call(r, M), this.notify();
      return;
    }
    const i = this.readViewportBounds();
    if (!i) {
      this.currentGrid = M, this.stats = { activeLevel: t, cellCount: 0, limitExceeded: !1, outsideDomain: !1 }, (a = (c = (u = e == null ? void 0 : e.getSource) == null ? void 0 : u.call(e, _)) == null ? void 0 : c.setData) == null || a.call(c, M), this.notify();
      return;
    }
    const o = J(this.settings.boundsMode);
    if (!(i[0] < o.maxLon && i[2] > o.minLon && i[1] < o.maxLat && i[3] > o.minLat)) {
      this.currentGrid = M, this.stats = { activeLevel: t, cellCount: 0, limitExceeded: !1, outsideDomain: !0 }, (x = (m = (g = e == null ? void 0 : e.getSource) == null ? void 0 : g.call(e, _)) == null ? void 0 : m.setData) == null || x.call(m, M), this.notify();
      return;
    }
    try {
      const v = qe(
        i,
        t,
        Pe,
        this.settings.boundsMode
      );
      this.currentGrid = v, this.stats = {
        activeLevel: t,
        cellCount: v.features.length,
        limitExceeded: !1,
        outsideDomain: !1
      }, (b = (C = (L = e == null ? void 0 : e.getSource) == null ? void 0 : L.call(e, _)) == null ? void 0 : C.setData) == null || b.call(C, v);
    } catch {
      this.currentGrid = M, this.stats = { activeLevel: t, cellCount: 0, limitExceeded: !0, outsideDomain: !1 }, (p = (y = (I = e == null ? void 0 : e.getSource) == null ? void 0 : I.call(e, _)) == null ? void 0 : y.setData) == null || p.call(y, M);
    }
    this.notify();
  }
  refreshSelection(e) {
    var t, i, o, l, s, r, d, u, c, a, g, m, x, L, C, b, I, y, p, v, G, $, w, A;
    if (!this.selected) {
      (o = (i = (t = e.getSource) == null ? void 0 : t.call(e, j)) == null ? void 0 : i.setData) == null || o.call(i, M), (r = (s = (l = e.getSource) == null ? void 0 : l.call(e, W)) == null ? void 0 : s.setData) == null || r.call(s, M), (c = (u = (d = e.getSource) == null ? void 0 : d.call(e, U)) == null ? void 0 : u.setData) == null || c.call(u, M);
      return;
    }
    if ((m = (g = (a = e.getSource) == null ? void 0 : a.call(e, j)) == null ? void 0 : g.setData) == null || m.call(g, {
      type: "FeatureCollection",
      features: [ge(this.selected)]
    }), this.settings.includeParent) {
      const T = Te(this.selected.displayCode, this.selected.boundsMode), k = T ? [ge(R(T, this.selected.boundsMode))] : [];
      (C = (L = (x = e.getSource) == null ? void 0 : x.call(e, W)) == null ? void 0 : L.setData) == null || C.call(L, {
        type: "FeatureCollection",
        features: k
      });
    } else
      (y = (I = (b = e.getSource) == null ? void 0 : b.call(e, W)) == null ? void 0 : I.setData) == null || y.call(I, M);
    if (this.settings.includeNeighbors) {
      const T = Oe(this.selected.displayCode, this.selected.boundsMode).map(
        (k) => ge(R(k, this.selected.boundsMode))
      );
      (G = (v = (p = e.getSource) == null ? void 0 : p.call(e, U)) == null ? void 0 : v.setData) == null || G.call(v, {
        type: "FeatureCollection",
        features: T
      });
    } else
      (A = (w = ($ = e.getSource) == null ? void 0 : $.call(e, U)) == null ? void 0 : w.setData) == null || A.call(w, M);
  }
}
function $e(n) {
  var e;
  return typeof navigator < "u" && ((e = navigator.clipboard) != null && e.writeText) ? navigator.clipboard.writeText(n).then(
    () => !0,
    () => !1
  ) : Promise.resolve(!1);
}
function ot(n) {
  if (typeof window > "u") return `?digipin=${encodeURIComponent(n)}&plugin=geolibre-digipin`;
  const e = new URL(window.location.href);
  return e.searchParams.set("digipin", n), e.searchParams.set("plugin", "geolibre-digipin"), e.toString();
}
function st(n, e, t) {
  const i = document.createElement("div");
  i.className = "gl-digipin-panel";
  const o = document.createElement("section");
  o.className = "gl-digipin-card";
  const l = document.createElement("h3");
  l.className = "gl-digipin-heading", l.textContent = "Search DIGIPIN or Coordinates";
  const s = document.createElement("form");
  s.className = "gl-digipin-search-row";
  const r = document.createElement("input");
  r.type = "text", r.className = "gl-digipin-input", r.placeholder = "39J-49LL-8T4, DIGIPIN: 39J-49, or lat, lon…", r.setAttribute("aria-label", "DIGIPIN or coordinates");
  const d = document.createElement("button");
  d.type = "submit", d.className = "gl-digipin-btn gl-digipin-btn-primary", d.textContent = "Go";
  const u = document.createElement("button");
  u.type = "button", u.className = "gl-digipin-btn", u.textContent = "Clear", s.append(r, d, u);
  const c = document.createElement("div");
  c.className = "gl-digipin-feedback";
  const a = document.createElement("div");
  a.className = "gl-digipin-selected", o.append(l, s, c, a);
  const g = document.createElement("section");
  g.className = "gl-digipin-card";
  const m = document.createElement("h3");
  m.className = "gl-digipin-heading", m.textContent = "DIGIPIN Grid Overlay";
  const x = le("Enable live grid overlay", (f) => {
    t.updateSettings({ showGrid: f });
  }), L = document.createElement("label");
  L.className = "gl-digipin-field";
  const C = document.createElement("span");
  C.textContent = "Grid domain";
  const b = document.createElement("select");
  b.className = "gl-digipin-select", b.innerHTML = `
    <option value="india">India Post Official (2.5°–38.5°N, 63.5°–99.5°E)</option>
    <option value="global">Planetary 4×4 Extension (-90°–90°, -180°–180°)</option>
  `, b.onchange = () => {
    t.updateSettings({ boundsMode: b.value });
  }, L.append(C, b);
  const I = le("Automatic level from zoom", (f) => {
    t.updateSettings({ autoResolution: f });
  }), y = document.createElement("label");
  y.className = "gl-digipin-field";
  const p = document.createElement("span");
  p.textContent = "Level (1–10)";
  const v = document.createElement("select");
  v.className = "gl-digipin-select";
  for (let f = 1; f <= F; f += 1) {
    const S = document.createElement("option");
    S.value = String(f), S.textContent = `Level ${f}`, v.appendChild(S);
  }
  v.onchange = () => {
    t.updateSettings({ autoResolution: !1, resolution: Number(v.value) });
  }, y.append(p, v);
  const G = le("Show cell IDs", (f) => {
    t.updateSettings({ showLabels: f });
  }), $ = le("Outline selected cell parent", (f) => {
    t.updateSettings({ includeParent: f });
  }), w = le("Highlight selected cell neighbors", (f) => {
    t.updateSettings({ includeNeighbors: f });
  }), A = document.createElement("div");
  A.className = "gl-digipin-inline";
  const T = document.createElement("label");
  T.className = "gl-digipin-mini-field", T.textContent = "Color";
  const k = document.createElement("input");
  k.type = "color", k.oninput = () => {
    t.updateSettings({ fillColor: k.value, lineColor: k.value });
  }, T.appendChild(k);
  const fe = document.createElement("label");
  fe.className = "gl-digipin-mini-field", fe.textContent = "Fill opacity";
  const O = document.createElement("input");
  O.type = "range", O.min = "0", O.max = "0.6", O.step = "0.02", O.oninput = () => {
    t.updateSettings({ fillOpacity: Number(O.value) });
  }, fe.appendChild(O), A.append(T, fe);
  const V = document.createElement("div");
  V.className = "gl-digipin-stats";
  const Le = document.createElement("div");
  Le.className = "gl-digipin-actions";
  const X = document.createElement("button");
  X.type = "button", X.className = "gl-digipin-btn", X.textContent = "Add Grid as Layer", X.onclick = () => {
    const f = t.getCurrentGrid();
    if (!f.features.length) {
      c.textContent = "No grid cells currently in view to add as a layer.";
      return;
    }
    const { activeLevel: S } = t.getStats();
    e.addGeoJsonLayer(`DIGIPIN L${S} Grid`, f), c.textContent = `Added ${f.features.length} DIGIPIN L${S} cells as a GeoJSON layer.`;
  };
  const Q = document.createElement("button");
  Q.type = "button", Q.className = "gl-digipin-btn", Q.textContent = "Export GeoJSON", Q.onclick = () => {
    var h;
    const f = t.getCurrentGrid();
    if (!f.features.length) return;
    const { activeLevel: S } = t.getStats();
    (h = e.exportTextFile) == null || h.call(e, `digipin-L${S}.geojson`, JSON.stringify(f, null, 2), {
      description: "GeoJSON",
      extensions: ["geojson"],
      mimeType: "application/geo+json"
    });
  };
  const ee = document.createElement("button");
  ee.type = "button", ee.className = "gl-digipin-btn", ee.textContent = "Export CSV", ee.onclick = () => {
    var h;
    const f = t.getCurrentGrid();
    if (!f.features.length) return;
    const { activeLevel: S } = t.getStats();
    (h = e.exportTextFile) == null || h.call(e, `digipin-L${S}.csv`, Qe(f), {
      description: "CSV",
      extensions: ["csv"],
      mimeType: "text/csv"
    });
  }, Le.append(X, Q, ee), g.append(
    m,
    x.label,
    L,
    I.label,
    y,
    G.label,
    $.label,
    w.label,
    A,
    V,
    Le
  ), i.append(o, g), n.appendChild(i), s.onsubmit = (f) => {
    var H;
    f.preventDefault();
    const S = r.value.trim();
    if (!S) return;
    const h = ze(S, t.getSettings().boundsMode);
    if (!h) {
      c.textContent = "Enter a valid DIGIPIN (e.g. 39J-49LL-8T4) or lat, lon coordinate.";
      return;
    }
    if (h.kind === "digipin") {
      c.textContent = `Resolved ${h.area.displayCode} (Level ${h.area.level}).`, t.selectCell(h.area, !0);
      return;
    }
    h.area ? (c.textContent = `Encoded (${h.lat.toFixed(5)}, ${h.lon.toFixed(5)}) → ${h.area.displayCode}.`, t.selectCell(h.area, !0)) : (c.textContent = `Coordinate (${h.lat.toFixed(5)}, ${h.lon.toFixed(5)}) is outside India Post DIGIPIN bounds (switch domain to Planetary 4×4 to encode globally).`, (H = e.fitBounds) == null || H.call(e, [h.lon - 0.01, h.lat - 0.01, h.lon + 0.01, h.lat + 0.01]));
  }, u.onclick = () => {
    r.value = "", c.textContent = "", t.selectCell(null, !1);
  };
  const Ge = () => {
    const f = t.getSettings(), S = t.getStats(), h = t.getSelected();
    if (x.input.checked = f.showGrid, b.value = f.boundsMode, I.input.checked = f.autoResolution, v.value = String(f.autoResolution ? S.activeLevel : f.resolution), v.disabled = f.autoResolution, G.input.checked = f.showLabels, $.input.checked = f.includeParent, w.input.checked = f.includeNeighbors, k.value = f.lineColor, O.value = String(f.fillOpacity), f.showGrid ? S.outsideDomain ? V.textContent = "Current map view is outside India Post DIGIPIN bounds (2.5°–38.5°N, 63.5°–99.5°E)." : S.limitExceeded ? V.textContent = `View exceeds the ${Pe.toLocaleString()} cell cap for L${S.activeLevel}. Zoom in or choose a coarser level.` : V.textContent = `Level L${S.activeLevel} · ${S.cellCount.toLocaleString()} cells in view. Click any cell on the map to inspect.` : V.textContent = "Grid overlay paused (click map or search a DIGIPIN anytime).", a.innerHTML = "", !h) {
      const E = document.createElement("p");
      E.className = "gl-digipin-hint", E.textContent = "Click the map or search above to inspect a DIGIPIN cell.", a.appendChild(E);
      return;
    }
    const H = document.createElement("div");
    H.className = "gl-digipin-code-banner";
    const we = document.createElement("code");
    we.textContent = h.displayCode;
    const me = document.createElement("span");
    me.className = "gl-digipin-badge", me.textContent = `L${h.level} · ${xe(h)}`, H.append(we, me);
    const ye = document.createElement("div");
    ye.className = "gl-digipin-meta", ye.textContent = `Center: ${h.lat.toFixed(6)}, ${h.lon.toFixed(6)}`;
    const Ce = document.createElement("div");
    Ce.className = "gl-digipin-actions";
    const te = document.createElement("button");
    te.type = "button", te.className = "gl-digipin-btn", te.textContent = "Copy DIGIPIN", te.onclick = () => {
      $e(h.displayCode).then((E) => {
        c.textContent = E ? `Copied ${h.displayCode}.` : h.displayCode;
      });
    };
    const ne = document.createElement("button");
    ne.type = "button", ne.className = "gl-digipin-btn", ne.textContent = "Copy Link", ne.onclick = () => {
      const E = ot(h.displayCode);
      $e(E).then((Z) => {
        c.textContent = Z ? "Copied shareable ?digipin= link." : E;
      });
    };
    const ie = document.createElement("button");
    ie.type = "button", ie.className = "gl-digipin-btn", ie.textContent = "Zoom", ie.onclick = () => {
      var E;
      return (E = e.fitBounds) == null ? void 0 : E.call(e, h.bbox);
    };
    const oe = document.createElement("button");
    oe.type = "button", oe.className = "gl-digipin-btn", oe.textContent = "Add Layer", oe.onclick = () => {
      e.addGeoJsonLayer(`DIGIPIN ${h.displayCode}`, {
        type: "FeatureCollection",
        features: [ge(h)]
      }), c.textContent = `Added ${h.displayCode} as a GeoJSON layer.`;
    }, Ce.append(te, ne, ie, oe), a.append(H, ye, Ce);
    const Ie = Te(h.displayCode, h.boundsMode), De = Oe(h.displayCode, h.boundsMode);
    if (Ie || De.length > 0) {
      const E = document.createElement("div");
      if (E.className = "gl-digipin-chips", Ie) {
        const Z = R(Ie, h.boundsMode), B = document.createElement("button");
        B.type = "button", B.className = "gl-digipin-chip", B.textContent = `Parent: ${Z.displayCode}`, B.onclick = () => t.selectCell(Z, !0), E.appendChild(B);
      }
      for (const Z of De) {
        const B = R(Z, h.boundsMode), se = document.createElement("button");
        se.type = "button", se.className = "gl-digipin-chip", se.textContent = B.displayCode, se.onclick = () => t.selectCell(B, !0), E.appendChild(se);
      }
      a.appendChild(E);
    }
  };
  Ge();
  const Ue = t.subscribe(Ge);
  return () => {
    Ue(), i.remove();
  };
}
function le(n, e) {
  const t = document.createElement("label");
  t.className = "gl-digipin-check";
  const i = document.createElement("input");
  i.type = "checkbox", i.onchange = () => e(i.checked);
  const o = document.createElement("span");
  return o.textContent = n, t.append(i, o), { label: t, input: i };
}
const K = "geolibre-digipin", re = "geolibre-digipin-panel";
let N = null, de = null, z = null, be = "top-right", q = [];
function lt(n) {
  let e = null;
  return {
    onAdd() {
      e = document.createElement("div"), e.className = "maplibregl-ctrl maplibregl-ctrl-group";
      const t = document.createElement("button");
      return t.type = "button", t.className = "gl-digipin-fallback-btn", t.textContent = "DIGIPIN", t.title = "Toggle DIGIPIN Grid Overlay", t.onclick = () => {
        const i = n.getSettings();
        n.updateSettings({ showGrid: !i.showGrid });
      }, e.appendChild(t), e;
    },
    onRemove() {
      e == null || e.remove(), e = null;
    }
  };
}
function rt(n, e) {
  var r, d, u, c;
  const t = [], i = (r = n.registerAssistantToolSpec) == null ? void 0 : r.call(
    n,
    {
      name: "digipin_encode",
      description: "Encode a WGS84 latitude/longitude into an official India Post DIGIPIN (Levels 1-10) or experimental global G-DIGIPIN.",
      inputSchema: {
        type: "object",
        properties: {
          lat: { type: "number", description: "Latitude in decimal degrees" },
          lon: { type: "number", description: "Longitude in decimal degrees" },
          level: { type: "integer", minimum: 1, maximum: 10, default: 10 },
          boundsMode: { type: "string", enum: ["india", "global"], default: "india" }
        },
        required: ["lat", "lon"]
      },
      execute: (a) => {
        const g = Number(a.lat), m = Number(a.lon), x = typeof a.level == "number" ? Math.round(a.level) : F, L = a.boundsMode === "global" ? "global" : "india", C = he(g, m, x, L), b = R(C, L);
        return {
          digipin: b.displayCode,
          code: b.code,
          level: b.level,
          boundsMode: b.boundsMode,
          center: [b.lon, b.lat],
          bbox: b.bbox,
          size: xe(b)
        };
      }
    },
    K
  );
  i && t.push(i);
  const o = (d = n.registerAssistantToolSpec) == null ? void 0 : d.call(
    n,
    {
      name: "digipin_decode",
      description: "Decode a DIGIPIN code (e.g. 39J-49LL-8T4) into WGS84 center and bounding box.",
      inputSchema: {
        type: "object",
        properties: {
          digipin: { type: "string", description: "DIGIPIN code (Levels 1-10)" }
        },
        required: ["digipin"]
      },
      execute: (a) => {
        const g = R(String(a.digipin ?? ""), e.getSettings().boundsMode);
        return {
          digipin: g.displayCode,
          code: g.code,
          level: g.level,
          boundsMode: g.boundsMode,
          center: [g.lon, g.lat],
          bbox: g.bbox,
          size: xe(g)
        };
      }
    },
    K
  );
  o && t.push(o);
  const l = (u = n.registerAssistantToolSpec) == null ? void 0 : u.call(
    n,
    {
      name: "digipin_zoom_to",
      description: "Decode, highlight, and zoom the GeoLibre map to a DIGIPIN cell.",
      inputSchema: {
        type: "object",
        properties: {
          digipin: { type: "string", description: "DIGIPIN code (e.g. 39J-49LL-8T4)" }
        },
        required: ["digipin"]
      },
      execute: (a) => {
        const g = ze(String(a.digipin ?? ""), e.getSettings().boundsMode);
        if (!g || g.kind !== "digipin")
          throw new Error(`Invalid DIGIPIN code: ${String(a.digipin ?? "")}`);
        return e.selectCell(g.area, !0), {
          zoomed: !0,
          digipin: g.area.displayCode,
          center: [g.area.lon, g.area.lat],
          bbox: g.area.bbox
        };
      }
    },
    K
  );
  l && t.push(l);
  const s = (c = n.registerAssistantGuidance) == null ? void 0 : c.call(
    n,
    "When the user asks to encode, decode, inspect, or zoom to an India Post DIGIPIN code (e.g. 39J-49LL-8T4), prefer the digipin_encode, digipin_decode, and digipin_zoom_to tools.",
    K
  );
  return s && t.push(s), t;
}
const ut = {
  id: K,
  name: "DIGIPIN Grid & Search",
  version: "0.1.0",
  engines: ["maplibre", "mapbox", "cesium", "arcgis"],
  urlParameterNames: ["digipin"],
  activate(n) {
    var t, i;
    if (N = new it(n, de ?? void 0), N.mount(), q = [], n.registerRightPanel) {
      const o = n.registerRightPanel({
        id: re,
        title: "DIGIPIN Grid & Search",
        defaultWidth: 340,
        render: (l) => st(l, n, N)
      });
      q.push(o), (t = n.openRightPanel) == null || t.call(n, re);
    } else
      z = lt(N), n.addMapControl(z, be);
    const e = (i = n.registerMenuContribution) == null ? void 0 : i.call(n, {
      id: `${K}-controls`,
      menu: "controls",
      items: [
        {
          id: "open-panel",
          label: "Open DIGIPIN Grid & Search",
          onSelect: () => {
            var o;
            return (o = n.openRightPanel) == null ? void 0 : o.call(n, re);
          }
        },
        {
          id: "toggle-grid",
          label: "Toggle DIGIPIN Grid Overlay",
          onSelect: () => {
            if (!N) return;
            const o = N.getSettings();
            N.updateSettings({ showGrid: !o.showGrid });
          }
        }
      ]
    });
    e && q.push(e), q.push(...rt(n, N));
  },
  handleUrlParameters(n, e) {
    var l, s;
    const t = (l = e.get("digipin")) == null ? void 0 : l.trim();
    if (!t || !N) return;
    const i = Y(t, N.getSettings().boundsMode);
    if (!i) return;
    const o = R(i.code, i.boundsMode);
    N.selectCell(o, !0), (s = n.openRightPanel) == null || s.call(n, re);
  },
  deactivate(n) {
    var e;
    for (const t of q) t();
    q = [], (e = n.closeRightPanel) == null || e.call(n, re), z && (n.removeMapControl(z), z = null), N && (de = N.getSettings(), N.unmount(), N = null);
  },
  getMapControlPosition() {
    return be;
  },
  setMapControlPosition(n, e) {
    be = e, z && (n.removeMapControl(z), n.addMapControl(z, be));
  },
  getProjectState() {
    return (N == null ? void 0 : N.getSettings()) ?? de ?? void 0;
  },
  applyProjectState(n, e) {
    return !e || typeof e != "object" || Array.isArray(e) ? !1 : (de = pe(e), N == null || N.updateSettings(de), !0);
  }
};
export {
  P as DEFAULT_DIGIPIN_SETTINGS,
  ke as DIGIPIN_GRID,
  F as DIGIPIN_MAX_LEVEL,
  Pe as DIGIPIN_VIEWPORT_CELL_LIMIT,
  Ye as GLOBAL_DIGIPIN_BOUNDS,
  Je as INDIA_DIGIPIN_BOUNDS,
  R as decodeDigipin,
  ut as default,
  ge as digipinCellFeature,
  Be as digipinCellSizeMeters,
  Qe as digipinCollectionToCsv,
  qe as digipinGridForBounds,
  Ze as digipinLabelMinZoom,
  Oe as digipinNeighbors,
  Te as digipinParent,
  He as digipinResolutionForZoom,
  J as domainBoundsFor,
  he as encodeDigipin,
  xe as formatCellSizeLabel,
  Ve as formatDigipinDisplay,
  at as isValidDigipin,
  ct as normalizeDigipin,
  pe as normalizeDigipinSettings,
  Y as normalizeDigipinToken,
  Ae as normalizeIndicDigits,
  Xe as parseCoordinateInput,
  ze as parseSearchInput,
  ut as plugin
};
