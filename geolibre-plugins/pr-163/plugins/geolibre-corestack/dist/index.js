var Yt = Object.defineProperty;
var Zt = (t, e, n) => e in t ? Yt(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var F = (t, e, n) => Zt(t, typeof e != "symbol" ? e + "" : e, n);
const Lt = [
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
function Le(t) {
  let e = "";
  for (let n = 0; n < t.length; n += 1) {
    const o = t.charCodeAt(n);
    let s = !1;
    for (let r = 0; r < Lt.length; r += 1) {
      const a = Lt[r];
      if (o >= a && o <= a + 9) {
        e += String(o - a), s = !0;
        break;
      }
    }
    s || (e += t[n]);
  }
  return e;
}
const Me = "23456789CFGHJMPQRVWX", ne = "+", J = 8, $e = "0", _ = 20, M = 90, q = 180, B = 10, pe = 15, Rt = pe - B, ke = 5, oe = 4, Mt = _ ** 3, Se = Mt * ke ** Rt, Ee = Mt * oe ** Rt, ce = new Map(
  Array.from(Me).map((t, e) => [t, e])
);
function $t(t) {
  return Math.min(M, Math.max(-M, t));
}
function Ft(t) {
  const e = ((t + q) % 360 + 360) % 360 - q;
  return Object.is(e, -0) ? 0 : e;
}
function Qt(t) {
  return t <= B ? _ ** Math.floor(t / -2 + 2) : _ ** -3 / ke ** (t - B);
}
function Ot(t) {
  if (typeof t != "string" || t.length <= 1) return !1;
  const e = t.indexOf(ne);
  if (e === -1 || e !== t.lastIndexOf(ne) || e > J || e % 2 === 1 || t.length - e - 1 === 1) return !1;
  const n = t.toUpperCase(), o = n.indexOf($e);
  if (o !== -1) {
    if (e < J || o === 0 || o % 2 === 1 || n.length !== e + 1) return !1;
    for (let s = o; s < e; s += 1)
      if (n[s] !== $e) return !1;
  }
  if (n.replace(/[+0]/g, "").length > pe) return !1;
  for (let s = 0; s < n.length; s += 1) {
    const r = n[s];
    if (r !== ne && r !== $e && !ce.has(r))
      return !1;
  }
  return !0;
}
function ft(t) {
  if (!Ot(t)) return !1;
  const e = t.indexOf(ne);
  return e >= 0 && e < J;
}
function ht(t) {
  if (!Ot(t) || ft(t)) return !1;
  const e = t.toUpperCase();
  return !((ce.get(e[0]) ?? 0) * _ >= M * 2 || e.length > 1 && (ce.get(e[1]) ?? 0) * _ >= q * 2);
}
function dt(t, e, n = 10) {
  if (!Number.isFinite(t) || !Number.isFinite(e))
    throw new Error("encodeOlc: coordinates must be finite");
  if (!Number.isInteger(n) || n < 2 || n < B && n % 2 === 1)
    throw new Error(`Invalid OLC length: ${n}`);
  const o = Math.min(n, pe);
  let s = $t(t);
  const r = Ft(e);
  s === M && (s -= Qt(o));
  let a = Math.floor(
    Math.round((s + M) * Se * 1e6) / 1e6
  ), c = Math.floor(
    Math.round((r + q) * Ee * 1e6) / 1e6
  );
  const i = M * 2 * Se;
  a >= i && (a = i - 1), a < 0 && (a = 0);
  const l = q * 2 * Ee;
  c = (c % l + l) % l;
  const f = new Array(pe);
  for (let u = pe - 1; u >= B; u -= 1) {
    const g = a % ke, h = c % oe;
    f[u] = Me[g * oe + h], a = Math.floor(a / ke), c = Math.floor(c / oe);
  }
  for (let u = B - 2; u >= 0; u -= 2) {
    const g = a % _, h = c % _;
    f[u] = Me[g], f[u + 1] = Me[h], a = Math.floor(a / _), c = Math.floor(c / _);
  }
  return o < J ? f.slice(0, o).join("").padEnd(J, $e) + ne : f.slice(0, J).join("") + ne + f.slice(J, o).join("");
}
function ut(t) {
  if (!ht(t))
    throw new Error(`Invalid full OLC: ${t}`);
  const e = t.toUpperCase(), n = e.replace(/[+0]/g, ""), o = n.length;
  let s = _ * Se, r = _ * Ee, a = 0, c = 0;
  const i = Math.min(o, B);
  for (let h = 0; h < i; h += 2)
    h > 0 && (s /= _, r /= _), a += (ce.get(n[h]) ?? 0) * s, c += (ce.get(n[h + 1]) ?? 0) * r;
  for (let h = B; h < o; h += 1) {
    s /= ke, r /= oe;
    const C = ce.get(n[h]) ?? 0;
    a += Math.floor(C / oe) * s, c += C % oe * r;
  }
  const l = -M + a / Se, f = -M + (a + s) / Se, u = -q + c / Ee, g = -q + (c + r) / Ee;
  return {
    code: e,
    latitudeLo: l,
    longitudeLo: u,
    latitudeHi: f,
    longitudeHi: g,
    latitudeCenter: Math.min(l + (f - l) / 2, M),
    longitudeCenter: Math.min(u + (g - u) / 2, q),
    codeLength: o,
    bbox: [u, l, g, f]
  };
}
function en(t, e, n) {
  if (ht(t)) return t.toUpperCase();
  if (!ft(t)) throw new Error(`Invalid short OLC: ${t}`);
  const o = $t(e), s = Ft(n), r = t.toUpperCase(), a = J - r.indexOf(ne), c = _ ** (2 - a / 2), i = c / 2, l = dt(o, s, B), f = ut(l.slice(0, a) + r);
  let u = f.latitudeCenter, g = f.longitudeCenter;
  return o + i < u && u - c >= -M ? u -= c : o - i > u && u + c <= M && (u += c), s + i < g ? g -= c : s - i > g && (g += c), dt(u, g, f.codeLength);
}
const P = {
  minLat: 2.5,
  maxLat: 38.5,
  minLon: 63.5,
  maxLon: 99.5
}, Dt = [
  ["F", "C", "9", "8"],
  ["J", "3", "2", "7"],
  ["K", "4", "5", "6"],
  ["L", "M", "P", "T"]
], Ut = new Map(
  Dt.flatMap((t, e) => t.map((n, o) => [n, [e, o]]))
);
function Oe(t) {
  if (typeof t != "string") return null;
  let e = Le(t).trim().replace(/\./g, "-");
  if (!e || (e = e.replace(/^digipin\s*:\s*/i, "").trim(), !e || /^-|-$|--/.test(e)) || !/^[23456789CFJKLMPT\s-]+$/i.test(e)) return null;
  const n = e.replace(/[\s-]+/g, "").toUpperCase();
  if (n.length < 1 || n.length > 10) return null;
  for (let o = 0; o < n.length; o += 1)
    if (!Ut.has(n[o])) return null;
  return n;
}
function Ht(t) {
  const e = Oe(t);
  if (!e) throw new Error(`Invalid DIGIPIN: ${t}`);
  return e.length <= 3 ? e : e.length <= 7 ? `${e.slice(0, 3)}-${e.slice(3)}` : `${e.slice(0, 3)}-${e.slice(3, 7)}-${e.slice(7)}`;
}
function tn(t, e, n = 10) {
  if (!Number.isFinite(t) || !Number.isFinite(e) || t < P.minLat || t > P.maxLat || e < P.minLon || e > P.maxLon)
    return null;
  let o = P.minLat, s = P.maxLat, r = P.minLon, a = P.maxLon, c = "";
  for (let i = 1; i <= n; i += 1) {
    const l = (s - o) / 4, f = (a - r) / 4;
    let u = 3, g = s, h = s - l;
    for (let N = 0; N < 4; N += 1) {
      if (t >= h && t <= g) {
        u = N;
        break;
      }
      g = h, h = g - l;
    }
    let C = 3, k = r, I = r + f;
    for (let N = 0; N < 4; N += 1) {
      if (e >= k && e <= I) {
        C = N;
        break;
      }
      k = I, I = k + f;
    }
    c += Dt[u][C], o = h, s = g, r = k, a = I;
  }
  return c;
}
function It(t) {
  const e = Oe(t);
  if (!e) throw new Error(`Invalid DIGIPIN: ${t}`);
  let n = P.minLat, o = P.maxLat, s = P.minLon, r = P.maxLon;
  for (let a = 0; a < e.length; a += 1) {
    const [c, i] = Ut.get(e[a]), l = (o - n) / 4, f = (r - s) / 4, u = o - c * l;
    n = u - l, o = u;
    const g = s + i * f;
    r = g + f, s = g;
  }
  return {
    code: e,
    displayCode: Ht(e),
    level: e.length,
    lat: (n + o) / 2,
    lon: (s + r) / 2,
    bbox: [s, n, r, o]
  };
}
const nn = /^([+-]?\d+(?:\.\d+)?)\s*°(?:\s*(\d+(?:\.\d+)?)\s*['′’])?(?:\s*(\d+(?:\.\d+)?)\s*(?:"|″|”|''))?\s*([NSEW])?$/i;
function xt(t) {
  var i;
  const e = nn.exec(t.trim());
  if (!e) return null;
  const n = Number(e[1]), o = e[2] !== void 0 ? Number(e[2]) : 0, s = e[3] !== void 0 ? Number(e[3]) : 0;
  if (!Number.isFinite(n) || !Number.isFinite(o) || !Number.isFinite(s) || o < 0 || o >= 60 || s < 0 || s >= 60) return null;
  let a = (n < 0 ? -1 : 1) * (Math.abs(n) + o / 60 + s / 3600);
  const c = (i = e[4]) == null ? void 0 : i.toUpperCase();
  return (c === "S" || c === "W") && (a = -Math.abs(a)), { value: a, hemi: c };
}
function on(t) {
  var s, r, a;
  const e = Le(t).trim();
  if (!e) return null;
  if (e.includes("°")) {
    const c = e.includes(",") ? e.split(",").map((i) => i.trim()) : ((s = e.match(/[+-]?\d+(?:\.\d+)?\s*°[^NSEW°]*[NSEW]?/gi)) == null ? void 0 : s.map((i) => i.trim())) ?? null;
    if (c && c.length === 2) {
      const i = xt(c[0]), l = xt(c[1]);
      if (i && l) {
        let f = i.value, u = l.value;
        if ((i.hemi === "E" || i.hemi === "W") && (l.hemi === "N" || l.hemi === "S") && (f = l.value, u = i.value), Math.abs(f) <= 90 && Math.abs(u) <= 180)
          return { lat: f, lon: u };
      }
    }
  }
  const o = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*([NS])?\s*(?:,|;|\s+)\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*([EW])?$/i.exec(e);
  if (o) {
    const c = /[,;.]|[NSEW+-]/i.test(e);
    let i = Number(o[1]), l = Number(o[3]);
    if (((r = o[2]) == null ? void 0 : r.toUpperCase()) === "S" && (i = -Math.abs(i)), ((a = o[4]) == null ? void 0 : a.toUpperCase()) === "W" && (l = -Math.abs(l)), !Number.isFinite(i) || !Number.isFinite(l) || Math.abs(i) > 90 || Math.abs(l) > 180 || !c && /^0\d+$/.test(o[3])) return null;
    const u = !o[2] && !o[4] && i >= P.minLon && i <= P.maxLon && l >= P.minLat && l <= P.maxLat;
    return {
      lat: i,
      lon: l,
      ...u ? { alternateIndiaSwap: { lat: l, lon: i } } : {}
    };
  }
  return null;
}
const Nn = [
  "STATE",
  "DIST",
  "TEH",
  "GP",
  "BASIN",
  "SUBBASIN",
  "MWS",
  "VIL",
  "WB",
  "ZOI",
  "PLAN",
  "PT"
];
function De(t) {
  const [e, n, o, s] = t;
  return {
    type: "Polygon",
    coordinates: [
      [
        [e, n],
        [o, n],
        [o, s],
        [e, s],
        [e, n]
      ]
    ]
  };
}
function H(t, e, n, o) {
  const s = dt(e, n, 10), r = tn(e, n, 10), a = r ? Ht(r) : null, c = o != null && String(o).trim() !== "" ? String(o).trim().replace(/[\s@]+/g, "_") : void 0, i = c ? `CS-${t}:${c}` : `CS-${t}`;
  return { olc: s, digipin: a, csHandle: `${i}@${s}` };
}
function sn(t, e) {
  if (/^\s*digipin\s*:/i.test(t)) return !0;
  const n = /[.\s-]/.test(t.trim()), o = /[CFJKLMPT]/.test(e);
  return e.length === 10 ? o || n : n && e.length >= 4 && o;
}
const rn = /^CS-(STATE|DIST|TEH|GP|BASIN|SUBBASIN|MWS|VIL|WB|ZOI|PLAN|PT)(?::([^@\s]+))?@(.+)$/i;
function He(t, e) {
  var c;
  if (typeof t != "string") return null;
  const n = Le(t).trim();
  if (!n) return null;
  const o = rn.exec(n);
  if (o) {
    const i = o[1].toUpperCase(), l = ((c = o[2]) == null ? void 0 : c.trim()) || void 0, f = o[3].trim(), u = He(f, e) ?? (Oe(f) ? Nt(It(f)) : null);
    if (!u) return null;
    const g = H(i, u.lat, u.lon, l);
    return {
      ...u,
      kind: "cs-handle",
      code: g.csHandle,
      label: `${l ? `CS-${i}:${l}` : `CS-${i}`} (${u.label})`,
      entityType: i,
      entityId: l,
      csHandle: g.csHandle
    };
  }
  const s = n.replace(/^olc\s*:\s*/i, "").trim();
  if (s && !/\s/.test(s)) {
    if (ht(s)) {
      const i = ut(s), l = H("PT", i.latitudeCenter, i.longitudeCenter);
      return {
        kind: "olc",
        code: i.code,
        label: `Plus Code ${i.code}`,
        lat: i.latitudeCenter,
        lon: i.longitudeCenter,
        bbox: i.bbox,
        geometry: De(i.bbox),
        olc: i.code,
        digipin: l.digipin,
        csHandle: `CS-PT@${i.code}`
      };
    }
    if (ft(s) && e && Number.isFinite(e[0]) && Number.isFinite(e[1])) {
      const i = en(s, e[1], e[0]), l = ut(i), f = H("PT", l.latitudeCenter, l.longitudeCenter);
      return {
        kind: "olc-short",
        code: l.code,
        label: `Plus Code ${l.code}`,
        lat: l.latitudeCenter,
        lon: l.longitudeCenter,
        bbox: l.bbox,
        geometry: De(l.bbox),
        olc: l.code,
        digipin: f.digipin,
        csHandle: `CS-PT@${l.code}`
      };
    }
  }
  if (!/^digipin\s*:/i.test(n)) {
    const i = on(n);
    if (i) {
      const l = H("PT", i.lat, i.lon);
      return {
        kind: "coords",
        code: `${i.lat.toFixed(6)}, ${i.lon.toFixed(6)}`,
        label: `${i.lat.toFixed(5)}°, ${i.lon.toFixed(5)}°`,
        lat: i.lat,
        lon: i.lon,
        bbox: [i.lon, i.lat, i.lon, i.lat],
        geometry: { type: "Point", coordinates: [i.lon, i.lat] },
        olc: l.olc,
        digipin: l.digipin,
        csHandle: l.csHandle,
        ...i.alternateIndiaSwap ? { alternateIndiaSwap: i.alternateIndiaSwap } : {}
      };
    }
  }
  const a = Oe(n);
  return a && sn(n, a) ? Nt(It(a)) : null;
}
function Nt(t) {
  const e = H("PT", t.lat, t.lon);
  return {
    kind: "digipin",
    code: t.displayCode,
    label: `DIGIPIN ${t.displayCode} (L${t.level})`,
    lat: t.lat,
    lon: t.lon,
    bbox: t.bbox,
    geometry: De(t.bbox),
    olc: e.olc,
    digipin: t.displayCode,
    csHandle: e.csHandle
  };
}
function cn(t) {
  const e = Le(t).trim(), n = /^(?:pin\s*[:#-]?\s*)?([1-8]\d{2})\s?-?\s?(\d{3})$/i.exec(e);
  return n ? `${n[1]}${n[2]}` : null;
}
function vt(t) {
  return Le(t).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]+/gu, " ").trim().split(/\s+/).filter(Boolean);
}
function ln(t, e) {
  if (t === e) return 1;
  if (t.length < 2 || e.length < 2) return t.includes(e) || e.includes(t) ? 0.7 : 0;
  const n = /* @__PURE__ */ new Map();
  for (let s = 0; s < t.length - 1; s += 1) {
    const r = t.slice(s, s + 2);
    n.set(r, (n.get(r) ?? 0) + 1);
  }
  let o = 0;
  for (let s = 0; s < e.length - 1; s += 1) {
    const r = e.slice(s, s + 2), a = n.get(r) ?? 0;
    a > 0 && (o += 1, n.set(r, a - 1));
  }
  return 2 * o / (t.length - 1 + (e.length - 1));
}
function an(t, e) {
  const n = vt(t), o = vt(e);
  if (n.length === 0 || o.length === 0) return 0;
  const s = n.join(" "), r = o.join(" ");
  if (s === r) return 1;
  if (r.startsWith(s)) return 0.92;
  if (r.includes(s)) return 0.84;
  let a = 0;
  for (const c of n) {
    let i = 0;
    for (const l of o) {
      if (l === c) {
        i = 1;
        break;
      }
      l.startsWith(c) ? i = Math.max(i, 0.88) : l.includes(c) ? i = Math.max(i, 0.75) : i = Math.max(i, ln(c, l) * 0.8);
    }
    a += i;
  }
  return a / n.length;
}
function dn(t) {
  return t == null ? null : typeof t == "string" ? t.trim() || null : typeof t == "number" ? Number.isFinite(t) ? String(t) : null : typeof t == "bigint" ? t.toString() : null;
}
function Bt(t) {
  if (!t || typeof t != "object") return null;
  const e = t;
  let n = 1 / 0, o = 1 / 0, s = -1 / 0, r = -1 / 0;
  const a = (c) => {
    if (Array.isArray(c)) {
      if (c.length >= 2 && typeof c[0] == "number" && typeof c[1] == "number" && Number.isFinite(c[0]) && Number.isFinite(c[1])) {
        n = Math.min(n, c[0]), s = Math.max(s, c[0]), o = Math.min(o, c[1]), r = Math.max(r, c[1]);
        return;
      }
      for (const i of c) a(i);
    }
  };
  return a(e.coordinates), !Number.isFinite(n) || !Number.isFinite(o) ? null : {
    bbox: [n, o, s, r],
    center: [(n + s) / 2, (o + r) / 2]
  };
}
function Gt(t, e) {
  const n = t.toLowerCase();
  return n.includes("mws") || n.includes("watershed") || "mws_uid" in e || "uid" in e ? "MWS" : n.includes("waterbod") || n.includes("pond") || n.includes("tank") ? "WB" : n.includes("village") || "village_name" in e ? "VIL" : n.includes("tehsil") || n.includes("block") ? "TEH" : n.includes("district") ? "DIST" : "PT";
}
function un(t, e) {
  return t[0] <= e[2] && t[2] >= e[0] && t[1] <= e[3] && t[3] >= e[1];
}
function mn(t, e, n, o = 10) {
  var c, i;
  const s = e.trim();
  if (s.length < 2) return [];
  const r = ((c = t.listLayers) == null ? void 0 : c.call(t)) ?? [], a = [];
  for (const l of r) {
    if (!l.visible) continue;
    const f = ((i = t.getLayerFeatures) == null ? void 0 : i.call(t, l.id)) ?? [];
    for (const u of f) {
      const g = u.properties;
      if (!g || typeof g != "object") continue;
      let h = "", C = "", k = 0;
      for (const [Be, Ie] of Object.entries(g)) {
        const w = dn(Ie);
        if (!w) continue;
        const T = an(s, w);
        T > k && (k = T, h = Be, C = w);
      }
      if (k < 0.55) continue;
      const I = Bt(u.geometry);
      if (!I) continue;
      const [N, A] = I.center, R = Gt(l.name, g), v = g.mws_uid ?? g.uid ?? g.id ?? u.id, $ = H(R, A, N, v), G = !!(n && un(I.bbox, n)), le = I.bbox[2] > I.bbox[0] && I.bbox[3] > I.bbox[1];
      a.push({
        layerId: l.id,
        layerName: l.name,
        field: h,
        value: C,
        score: k + (G ? 0.15 : 0),
        lat: A,
        lon: N,
        bbox: I.bbox,
        inView: G,
        olc: $.olc,
        digipin: $.digipin,
        csHandle: $.csHandle,
        geometry: le ? De(I.bbox) : { type: "Point", coordinates: [N, A] }
      });
    }
  }
  return a.sort((l, f) => f.score - l.score), a.slice(0, o);
}
function Wt(t, e) {
  let n = 0;
  return {
    fc: { type: "FeatureCollection", features: e.map((s) => {
      const r = Bt(s.geometry);
      if (!r) return s;
      const [a, c] = r.center, i = s.properties && typeof s.properties == "object" ? s.properties : {}, l = Gt(t, i), f = i.mws_uid ?? i.uid ?? i.id ?? s.id, u = H(l, c, a, f);
      return n += 1, {
        ...s,
        properties: {
          ...i,
          olc: u.olc,
          ...u.digipin ? { digipin: u.digipin } : {},
          cs_handle: u.csHandle
        }
      };
    }) },
    enrichedCount: n
  };
}
const Ue = "https://api-doc.core-stack.org", Pt = "http://localhost:8000", Vt = "https://geoserver.core-stack.org/geoserver/wms", Ce = "api-key", Fe = "approved-api-origin", gn = /* @__PURE__ */ new Set([
  "https://api-doc.core-stack.org",
  "https://geoserver.core-stack.org"
]), mt = {
  apiBaseUrl: Ue,
  geoserverWmsUrl: Vt,
  defaultScope: "auto",
  enrichCodesOnLoad: !0
};
function wt(t, e) {
  if (typeof t != "string") return e;
  const n = t.trim().replace(/\/+$/, "");
  if (!n) return e;
  try {
    const o = new URL(n);
    return o.protocol !== "https:" && o.protocol !== "http:" || o.username || o.password ? e : n;
  } catch {
    return e;
  }
}
function gt(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return { ...mt };
  const e = t, n = e.defaultScope, o = n === "view" || n === "nearby" || n === "india" ? n : "auto";
  return {
    apiBaseUrl: wt(e.apiBaseUrl, Ue),
    geoserverWmsUrl: wt(e.geoserverWmsUrl, Vt),
    defaultScope: o,
    enrichCodesOnLoad: typeof e.enrichCodesOnLoad == "boolean" ? e.enrichCodesOnLoad : mt.enrichCodesOnLoad
  };
}
function zt(t, e) {
  try {
    const n = new URL(t).origin;
    return gn.has(n) ? !0 : e && e.trim() ? new URL(e.trim()).origin === n : !1;
  } catch {
    return !1;
  }
}
function fn(t, e) {
  var s, r, a, c;
  const n = (r = (s = t.credentials) == null ? void 0 : s.get(Ce)) == null ? void 0 : r.trim();
  if (!n) return {};
  const o = ((c = (a = t.credentials) == null ? void 0 : a.get(Fe)) == null ? void 0 : c.trim()) || null;
  return zt(e, o) ? { "X-API-Key": n } : {};
}
const hn = 5 * 1024 * 1024;
function _t(t) {
  if (!Array.isArray(t) || t.length !== 4) return null;
  const e = t.map(Number);
  if (e.some((a) => !Number.isFinite(a))) return null;
  const [n, o, s, r] = e;
  return Math.abs(n) > 180 || Math.abs(s) > 180 || Math.abs(o) > 90 || Math.abs(r) > 90 ? null : [n, o, s, r];
}
function yn(t) {
  const e = t.toUpperCase();
  return e.includes("MWS") || e.includes("WATERSHED") ? "MWS" : e.includes("VIL") ? "VIL" : e.includes("TEH") || e.includes("BLOCK") ? "TEH" : e.includes("DIST") ? "DIST" : e.includes("STATE") ? "STATE" : e.includes("WB") || e.includes("WATER") ? "WB" : "PT";
}
function bn(t) {
  if (!t || typeof t != "object") return null;
  const e = t, n = e.properties && typeof e.properties == "object" ? e.properties : e, o = _t(e.bbox) ?? _t(n.bbox), s = Array.isArray(e.center) ? e.center : Array.isArray(n.center) ? n.center : null, r = Number(e.lat ?? e.latitude ?? n.lat ?? (s ? s[1] : o ? (o[1] + o[3]) / 2 : NaN)), a = Number(e.lon ?? e.lng ?? e.longitude ?? n.lon ?? (s ? s[0] : o ? (o[0] + o[2]) / 2 : NaN));
  if (!Number.isFinite(r) || !Number.isFinite(a) || Math.abs(r) > 90 || Math.abs(a) > 180)
    return null;
  const c = o ?? [a, r, a, r], i = String(e.entity_type ?? e.entityType ?? n.entity_type ?? "place"), l = e.entity_id ?? e.entityId ?? n.mws_uid ?? n.uid ?? e.id ?? void 0, f = String(
    e.display_name ?? e.displayName ?? e.name ?? n.name ?? `${r.toFixed(4)}, ${a.toFixed(4)}`
  ), u = [n.tehsil_name ?? e.tehsil, n.district_name ?? e.district, n.state_name ?? e.state].filter((v) => typeof v == "string" && v.trim()).map(String), g = u.length ? `${i} · ${u.join(", ")}` : i, h = H(
    yn(i),
    r,
    a,
    l
  ), C = e.location_codes && typeof e.location_codes == "object" ? e.location_codes : {}, k = typeof C.olc == "string" && C.olc ? C.olc : h.olc, I = typeof C.digipin == "string" && C.digipin ? C.digipin : h.digipin, N = typeof C.core_stack_code == "string" && C.core_stack_code ? C.core_stack_code : h.csHandle, R = c[2] > c[0] && c[3] > c[1] ? {
    type: "Polygon",
    coordinates: [
      [
        [c[0], c[1]],
        [c[2], c[1]],
        [c[2], c[3]],
        [c[0], c[3]],
        [c[0], c[1]]
      ]
    ]
  } : { type: "Point", coordinates: [a, r] };
  return {
    displayName: f,
    subtitle: g,
    entityType: i,
    entityId: l !== void 0 ? String(l) : void 0,
    lat: r,
    lon: a,
    bbox: c,
    inView: !!(e.in_view ?? e.inView ?? !1),
    olc: k,
    digipin: I,
    csHandle: N,
    geometry: R
  };
}
async function Kt(t, e, n, o) {
  var i;
  const s = e.apiBaseUrl.replace(/\/+$/, ""), r = new URL(`${s}/api/v2/search/`);
  if (r.searchParams.set("q", n), r.searchParams.set("limit", String(o.limit ?? 8)), r.searchParams.set("search_scope", o.scope), r.searchParams.set("soft_scope", "true"), o.viewBounds) {
    const [l, f, u, g] = o.viewBounds;
    r.searchParams.set("view_bbox", `${l.toFixed(6)},${f.toFixed(6)},${u.toFixed(6)},${g.toFixed(6)}`), r.searchParams.set("bias_lat", ((f + g) / 2).toFixed(6)), r.searchParams.set("bias_lon", ((l + u) / 2).toFixed(6));
  }
  typeof o.zoom == "number" && Number.isFinite(o.zoom) && r.searchParams.set("zoom", o.zoom.toFixed(2));
  const a = {
    Accept: "application/json",
    ...fn(t, r.toString())
  }, c = o.fetchImpl ?? t.nativeFetch ?? globalThis.fetch;
  try {
    const l = await c(r.toString(), {
      method: "GET",
      headers: a,
      signal: o.signal,
      redirect: "error"
    });
    if (!l.ok)
      return { hits: [], error: `CoRE Stack API returned HTTP ${l.status}` };
    const f = await l.text();
    if (f.length > hn)
      return { hits: [], error: "Response exceeded 5 MB safety limit" };
    const u = JSON.parse(f), g = u.data && typeof u.data == "object" ? u.data : u;
    return { hits: ([g.results, g.items, g.hits, g.features].find(Array.isArray) ?? []).map(bn).filter((k) => k !== null) };
  } catch (l) {
    return (i = o.signal) != null && i.aborted ? { hits: [] } : {
      hits: [],
      error: l instanceof Error ? l.message : "Could not reach CoRE Stack API"
    };
  }
}
const Cn = [
  {
    id: "mws-boundaries",
    name: "CoRE Stack — Micro-Watershed Boundaries",
    wmsLayer: "corestack:mws_boundaries",
    category: "Hydrology",
    description: "Micro-watershed (MWS) hydrological polygons across CoRE Stack blocks.",
    opacity: 0.75
  },
  {
    id: "surface-waterbodies",
    name: "CoRE Stack — Surface Waterbodies",
    wmsLayer: "corestack:surface_waterbodies",
    category: "Hydrology",
    description: "Remote-sensed surface waterbodies & seasonal tanks.",
    opacity: 0.8
  },
  {
    id: "lulc-latest",
    name: "CoRE Stack — Land Use / Land Cover (LULC)",
    wmsLayer: "corestack:lulc_latest",
    category: "Ecology",
    description: "Multi-class cropping, forest, scrub, built-up, and water classification.",
    opacity: 0.75
  },
  {
    id: "drainage-lines",
    name: "CoRE Stack — Drainage Network",
    wmsLayer: "corestack:drainage_lines",
    category: "Hydrology",
    description: "Stream order drainage network derived from DEM hydrology.",
    opacity: 0.85
  },
  {
    id: "terrain-slope",
    name: "CoRE Stack — Terrain & Slope",
    wmsLayer: "corestack:terrain_slope",
    category: "Terrain",
    description: "Elevation & slope classes for watershed conservation planning.",
    opacity: 0.7
  },
  {
    id: "admin-boundaries",
    name: "CoRE Stack — Administrative Boundaries",
    wmsLayer: "corestack:admin_boundaries",
    category: "Data",
    description: "State, district, tehsil/block, and village administrative boundaries.",
    opacity: 0.75
  }
];
function jt(t) {
  var e, n, o, s;
  return t ? ((e = t.getMap) == null ? void 0 : e.call(t)) ?? ((n = t.getMapboxMap) == null ? void 0 : n.call(t)) ?? ((o = t.getArcgisControlMap) == null ? void 0 : o.call(t)) ?? ((s = t.getCesiumControlMap) == null ? void 0 : s.call(t)) ?? null : null;
}
const z = "geolibre-corestack-highlight-source", rt = "geolibre-corestack-highlight-fill", ct = "geolibre-corestack-highlight-line", lt = "geolibre-corestack-highlight-point", At = { type: "FeatureCollection", features: [] };
class pn {
  constructor(e) {
    F(this, "app");
    F(this, "map", null);
    F(this, "unsubBasemap", null);
    F(this, "activeGeometry", null);
    F(this, "clickInspectEnabled", !1);
    F(this, "inspected", null);
    F(this, "listeners", /* @__PURE__ */ new Set());
    F(this, "onStyleLoad", () => {
      this.syncHighlight();
    });
    F(this, "onClick", (e) => {
      var r, a;
      if (!this.clickInspectEnabled || !(e != null && e.lngLat) || (a = (r = this.app).getActiveMapTool) != null && a.call(r)) return;
      const { lng: n, lat: o } = e.lngLat, s = H("PT", o, n);
      this.inspected = { lat: o, lon: n, ...s }, this.activeGeometry = { type: "Point", coordinates: [n, o] }, this.syncHighlight(), this.notify();
    });
    this.app = e;
  }
  subscribe(e) {
    return this.listeners.add(e), () => this.listeners.delete(e);
  }
  notify() {
    for (const e of this.listeners) e();
  }
  setClickInspectEnabled(e) {
    this.clickInspectEnabled = e, this.notify();
  }
  isClickInspectEnabled() {
    return this.clickInspectEnabled;
  }
  getInspectedPoint() {
    return this.inspected;
  }
  mount() {
    var e, n;
    this.attachToCurrentMap(), this.unsubBasemap = ((n = (e = this.app).onBasemapChange) == null ? void 0 : n.call(e, () => this.syncHighlight())) ?? null;
  }
  unmount() {
    var e;
    (e = this.unsubBasemap) == null || e.call(this), this.unsubBasemap = null, this.detachFromMap(), this.activeGeometry = null;
  }
  highlightAndFocus(e, n) {
    var o, s;
    this.activeGeometry = e, this.syncHighlight(), (s = (o = this.app).fitBounds) == null || s.call(o, n);
  }
  clearHighlight() {
    this.activeGeometry = null, this.syncHighlight();
  }
  attachToCurrentMap() {
    var n, o, s, r;
    const e = jt(this.app);
    e !== this.map && (this.detachFromMap(), this.map = e, this.map && ((o = (n = this.map).on) == null || o.call(n, "style.load", this.onStyleLoad), (r = (s = this.map).on) == null || r.call(s, "click", this.onClick), this.syncHighlight()));
  }
  detachFromMap() {
    var e, n, o, s, r, a, c, i, l, f, u, g;
    if (this.map) {
      (n = (e = this.map).off) == null || n.call(e, "style.load", this.onStyleLoad), (s = (o = this.map).off) == null || s.call(o, "click", this.onClick);
      for (const h of [lt, ct, rt])
        try {
          (a = (r = this.map).getLayer) != null && a.call(r, h) && ((i = (c = this.map).removeLayer) == null || i.call(c, h));
        } catch {
        }
      try {
        (f = (l = this.map).getSource) != null && f.call(l, z) && ((g = (u = this.map).removeSource) == null || g.call(u, z));
      } catch {
      }
      this.map = null;
    }
  }
  ensureLayers(e) {
    var n, o, s, r, a, c, i, l;
    if (e.isStyleLoaded && !e.isStyleLoaded()) return !1;
    try {
      return (n = e.getSource) != null && n.call(e, z) || (o = e.addSource) == null || o.call(e, z, { type: "geojson", data: At }), (s = e.getLayer) != null && s.call(e, rt) || (r = e.addLayer) == null || r.call(e, {
        id: rt,
        type: "fill",
        source: z,
        filter: ["==", ["geometry-type"], "Polygon"],
        paint: { "fill-color": "#2563eb", "fill-opacity": 0.16 }
      }), (a = e.getLayer) != null && a.call(e, ct) || (c = e.addLayer) == null || c.call(e, {
        id: ct,
        type: "line",
        source: z,
        filter: ["==", ["geometry-type"], "Polygon"],
        paint: { "line-color": "#2563eb", "line-width": 2.5 }
      }), (i = e.getLayer) != null && i.call(e, lt) || (l = e.addLayer) == null || l.call(e, {
        id: lt,
        type: "circle",
        source: z,
        filter: ["==", ["geometry-type"], "Point"],
        paint: {
          "circle-radius": 7,
          "circle-color": "#2563eb",
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 2
        }
      }), !0;
    } catch {
      return !1;
    }
  }
  syncHighlight() {
    var o, s, r;
    this.attachToCurrentMap();
    const e = this.map;
    if (!e || !this.ensureLayers(e)) return;
    const n = this.activeGeometry ? {
      type: "FeatureCollection",
      features: [{ type: "Feature", properties: {}, geometry: this.activeGeometry }]
    } : At;
    (r = (s = (o = e.getSource) == null ? void 0 : o.call(e, z)) == null ? void 0 : s.setData) == null || r.call(s, n);
  }
}
function at(t) {
  var e;
  return typeof navigator < "u" && ((e = navigator.clipboard) != null && e.writeText) ? navigator.clipboard.writeText(t).then(
    () => !0,
    () => !1
  ) : Promise.resolve(!1);
}
function Sn(t) {
  if (typeof window > "u")
    return `?cs_code=${encodeURIComponent(t)}&plugin=geolibre-corestack`;
  const e = new URL(window.location.href);
  return e.searchParams.set("cs_code", t), e.searchParams.set("plugin", "geolibre-corestack"), e.toString();
}
function En(t, e, n, o, s = "search", r = "") {
  var Ae, St, Et;
  const a = document.createElement("div");
  a.className = "gl-corestack-panel";
  let c = s, i = o.getSettings().defaultScope, l = null, f = null, u = [], g = [], h = "";
  const C = document.createElement("div");
  C.className = "gl-corestack-tabs";
  const k = [
    { id: "search", label: "Search & Codes" },
    { id: "layers", label: "Watersheds & Layers" },
    { id: "settings", label: "API & Keys" }
  ], I = /* @__PURE__ */ new Map();
  for (const d of k) {
    const m = document.createElement("button");
    m.type = "button", m.className = "gl-corestack-tab", m.textContent = d.label, m.onclick = () => {
      c = d.id, Ct();
    }, I.set(d.id, m), C.appendChild(m);
  }
  const N = document.createElement("div");
  N.className = "gl-corestack-body";
  const A = document.createElement("div");
  A.className = "gl-corestack-pane";
  const R = document.createElement("form");
  R.className = "gl-corestack-row";
  const v = document.createElement("input");
  v.type = "text", v.className = "gl-corestack-input", v.placeholder = "Village, MWS, PIN, Plus Code, DIGIPIN, or CS-MWS:…", v.value = r;
  const $ = document.createElement("button");
  $.type = "submit", $.className = "gl-corestack-btn gl-corestack-btn-primary", $.textContent = "Search";
  const G = document.createElement("button");
  G.type = "button", G.className = "gl-corestack-btn", G.textContent = "Clear", R.append(v, $, G);
  const le = document.createElement("div");
  le.className = "gl-corestack-scopes";
  const Be = [
    { id: "auto", label: "Smart" },
    { id: "view", label: "In View" },
    { id: "nearby", label: "Nearby" },
    { id: "india", label: "All India" }
  ], Ie = /* @__PURE__ */ new Map();
  for (const d of Be) {
    const m = document.createElement("button");
    m.type = "button", m.className = "gl-corestack-pill", m.textContent = d.label, m.onclick = () => {
      i = d.id, o.updateSettings({ defaultScope: d.id }), bt(), v.value.trim().length >= 2 && _e(v.value.trim());
    }, Ie.set(d.id, m), le.appendChild(m);
  }
  const w = document.createElement("div");
  w.className = "gl-corestack-status";
  const T = document.createElement("div");
  T.className = "gl-corestack-results", A.append(R, le, w, T);
  const xe = document.createElement("div");
  xe.className = "gl-corestack-pane";
  const Ge = document.createElement("section");
  Ge.className = "gl-corestack-card";
  const We = document.createElement("h4");
  We.className = "gl-corestack-heading", We.textContent = "Map-Click Location Code Inspector";
  const Ve = document.createElement("label");
  Ve.className = "gl-corestack-check";
  const ae = document.createElement("input");
  ae.type = "checkbox", ae.checked = n.isClickInspectEnabled(), ae.onchange = () => n.setClickInspectEnabled(ae.checked);
  const yt = document.createElement("span");
  yt.textContent = "Click map to generate OLC, DIGIPIN & CS-PT handle", Ve.append(ae, yt);
  const de = document.createElement("div");
  de.className = "gl-corestack-inspected", Ge.append(We, Ve, de);
  const ze = document.createElement("section");
  ze.className = "gl-corestack-card";
  const Ke = document.createElement("h4");
  Ke.className = "gl-corestack-heading", Ke.textContent = "Enrich Loaded Vector Layer";
  const je = document.createElement("p");
  je.className = "gl-corestack-hint", je.textContent = "Adds OLC (Plus Code), DIGIPIN, and CS-* entity handle columns to every feature in a loaded vector layer.";
  const Je = document.createElement("div");
  Je.className = "gl-corestack-row";
  const se = document.createElement("select");
  se.className = "gl-corestack-select";
  const X = document.createElement("button");
  X.type = "button", X.className = "gl-corestack-btn gl-corestack-btn-primary", X.textContent = "Enrich";
  const Ne = document.createElement("div");
  Ne.className = "gl-corestack-status", Je.append(se, X), ze.append(Ke, je, Je, Ne);
  const qe = document.createElement("section");
  qe.className = "gl-corestack-card";
  const Xe = document.createElement("h4");
  Xe.className = "gl-corestack-heading", Xe.textContent = "CoRE Stack GeoServer Layers (WMS)";
  const Ye = document.createElement("div");
  Ye.className = "gl-corestack-wms-list";
  const ve = document.createElement("div");
  ve.className = "gl-corestack-status";
  for (const d of Cn) {
    const m = document.createElement("div");
    m.className = "gl-corestack-wms-item";
    const y = document.createElement("div");
    y.className = "gl-corestack-wms-info";
    const p = document.createElement("strong");
    p.textContent = d.name.replace(/^CoRE Stack — /, "");
    const E = document.createElement("span");
    E.textContent = `${d.category} · ${d.description}`, y.append(p, E);
    const S = document.createElement("button");
    S.type = "button", S.className = "gl-corestack-btn", S.textContent = "Add", S.onclick = () => {
      var V, Q;
      if (!e.addWmsLayer) {
        ve.textContent = "This host build does not expose addWmsLayer.";
        return;
      }
      const b = o.getSettings().geoserverWmsUrl, L = e.addWmsLayer(d.name, {
        url: b,
        layers: d.wmsLayer,
        transparent: !0,
        opacity: d.opacity,
        bounds: [68, 6.5, 97.5, 37.5],
        attribution: "CoRE Stack (core-stack.org)",
        metadata: { source: "geolibre-corestack", presetId: d.id }
      }), x = (V = e.addLayerGroup) == null ? void 0 : V.call(e, "CoRE Stack");
      x && ((Q = e.moveLayersToGroup) == null || Q.call(e, [L], x)), ve.textContent = `Added "${d.name}".`;
    }, m.append(y, S), Ye.appendChild(m);
  }
  qe.append(Xe, Ye, ve), xe.append(Ge, ze, qe);
  const Pe = document.createElement("div");
  Pe.className = "gl-corestack-pane";
  const Ze = document.createElement("section");
  Ze.className = "gl-corestack-card";
  const Qe = document.createElement("h4");
  Qe.className = "gl-corestack-heading", Qe.textContent = "CoRE Stack Backend Endpoint";
  const et = document.createElement("div");
  et.className = "gl-corestack-actions";
  const ue = document.createElement("button");
  ue.type = "button", ue.className = "gl-corestack-btn", ue.textContent = "Official API";
  const me = document.createElement("button");
  me.type = "button", me.className = "gl-corestack-btn", me.textContent = "Local Dev (:8000)", et.append(ue, me);
  const O = document.createElement("input");
  O.type = "url", O.className = "gl-corestack-input", O.value = o.getSettings().apiBaseUrl;
  const Y = document.createElement("input");
  Y.type = "url", Y.className = "gl-corestack-input", Y.value = o.getSettings().geoserverWmsUrl;
  const ge = document.createElement("button");
  ge.type = "button", ge.className = "gl-corestack-btn gl-corestack-btn-primary", ge.textContent = "Save Endpoints";
  const fe = document.createElement("div");
  fe.className = "gl-corestack-status", Ze.append(
    Qe,
    et,
    Tt("Gazetteer API Base URL", O),
    Tt("GeoServer WMS URL", Y),
    ge,
    fe
  );
  const tt = document.createElement("section");
  tt.className = "gl-corestack-card";
  const nt = document.createElement("h4");
  nt.className = "gl-corestack-heading", nt.textContent = "Device-Stored API Key (Optional)";
  const ot = document.createElement("p");
  ot.className = "gl-corestack-hint";
  const Jt = ((St = (Ae = e.credentials) == null ? void 0 : Ae.location) == null ? void 0 : St.call(Ae)) === "keychain" ? "OS Keychain" : "device browser storage";
  ot.textContent = `Stored in ${Jt} (never saved in project files). Sent only to official CoRE Stack origins or an origin you explicitly approve below.`;
  const D = document.createElement("input");
  D.type = "password", D.className = "gl-corestack-input", D.placeholder = (Et = e.credentials) != null && Et.get(Ce) ? "•••••••• (saved on device)" : "Paste X-API-Key (optional)…";
  const st = document.createElement("div");
  st.className = "gl-corestack-actions";
  const he = document.createElement("button");
  he.type = "button", he.className = "gl-corestack-btn gl-corestack-btn-primary", he.textContent = "Save Key";
  const ye = document.createElement("button");
  ye.type = "button", ye.className = "gl-corestack-btn", ye.textContent = "Remove Key";
  const W = document.createElement("button");
  W.type = "button", W.className = "gl-corestack-btn", W.textContent = "Trust Current Custom Host", st.append(he, ye, W);
  const ie = document.createElement("div");
  ie.className = "gl-corestack-status", tt.append(nt, ot, D, st, ie), Pe.append(Ze, tt), N.append(A, xe, Pe), a.append(C, N), t.appendChild(a);
  function bt() {
    for (const [d, m] of Ie)
      m.classList.toggle("is-active", d === i);
  }
  function qt() {
    var m;
    se.replaceChildren();
    const d = ((m = e.listLayers) == null ? void 0 : m.call(e)) ?? [];
    if (d.length === 0) {
      const y = document.createElement("option");
      y.value = "", y.textContent = "No vector layers loaded", se.appendChild(y), X.disabled = !0;
      return;
    }
    X.disabled = !1;
    for (const y of d) {
      const p = document.createElement("option");
      p.value = y.id, p.textContent = `${y.name} (${y.type})`, se.appendChild(p);
    }
  }
  function Z() {
    var p, E;
    const d = o.getSettings().apiBaseUrl, m = ((p = e.credentials) == null ? void 0 : p.get(Fe)) || null;
    if (!!!((E = e.credentials) != null && E.get(Ce))) {
      ie.textContent = "No API key saved (public search works without a key where enabled).", W.style.display = "none";
      return;
    }
    zt(d, m) ? (ie.textContent = `Saved key is trusted for ${new URL(d).origin}.`, W.style.display = "none") : (ie.textContent = `Security guard: saved key will NOT be sent to untrusted host ${new URL(d).origin} until approved.`, W.style.display = "");
  }
  function Ct() {
    for (const [d, m] of I)
      m.classList.toggle("is-active", d === c);
    A.style.display = c === "search" ? "flex" : "none", xe.style.display = c === "layers" ? "flex" : "none", Pe.style.display = c === "settings" ? "flex" : "none", c === "layers" && qt(), c === "settings" && (O.value = o.getSettings().apiBaseUrl, Y.value = o.getSettings().geoserverWmsUrl, Z());
  }
  function pt() {
    const d = n.getInspectedPoint();
    if (de.replaceChildren(), !d) {
      de.textContent = "Enable click inspector above and click anywhere on the map.";
      return;
    }
    const m = document.createElement("div");
    m.textContent = `Coords: ${d.lat.toFixed(6)}, ${d.lon.toFixed(6)}`;
    const y = document.createElement("div");
    y.className = "gl-corestack-actions";
    const p = [
      ["OLC", d.olc],
      ...d.digipin ? [["DIGIPIN", d.digipin]] : [],
      ["CS Handle", d.csHandle]
    ];
    for (const [E, S] of p) {
      const b = document.createElement("button");
      b.type = "button", b.className = "gl-corestack-chip", b.textContent = `${E}: ${S}`, b.onclick = () => void at(S), y.appendChild(b);
    }
    de.append(m, y);
  }
  function it(d, m, y) {
    const p = document.createElement("div");
    p.className = "gl-corestack-actions";
    const E = [
      ["OLC", d],
      ...m ? [["DIGIPIN", m]] : [],
      ["Copy CS-*", y]
    ];
    for (const [b, L] of E) {
      const x = document.createElement("button");
      x.type = "button", x.className = "gl-corestack-chip", x.textContent = b === "Copy CS-*" ? L : `${b}: ${L}`, x.onclick = (V) => {
        V.stopPropagation(), at(L).then((Q) => {
          w.textContent = Q ? `Copied ${L}.` : L;
        });
      }, p.appendChild(x);
    }
    const S = document.createElement("button");
    return S.type = "button", S.className = "gl-corestack-chip", S.textContent = "Copy Link", S.onclick = (b) => {
      b.stopPropagation();
      const L = Sn(y);
      at(L).then((x) => {
        w.textContent = x ? "Copied shareable ?cs_code= link." : L;
      });
    }, p.appendChild(S), p;
  }
  function we() {
    if (T.replaceChildren(), f) {
      const d = f, m = document.createElement("div");
      m.className = "gl-corestack-hit gl-corestack-hit-code";
      const y = document.createElement("div");
      y.className = "gl-corestack-hit-head";
      const p = document.createElement("strong");
      p.textContent = d.label;
      const E = document.createElement("span");
      E.className = "gl-corestack-badge", E.textContent = d.kind.toUpperCase(), y.append(p, E);
      const S = document.createElement("div");
      S.className = "gl-corestack-sub", S.textContent = `${d.lat.toFixed(6)}, ${d.lon.toFixed(6)}`;
      const b = document.createElement("button");
      if (b.type = "button", b.className = "gl-corestack-btn gl-corestack-btn-primary", b.textContent = "Focus on Map", b.onclick = () => {
        var L;
        n.highlightAndFocus(d.geometry, d.bbox), (L = e.setUrlParameters) == null || L.call(e, new URLSearchParams({ cs_code: d.csHandle }));
      }, m.append(y, S, it(d.olc, d.digipin, d.csHandle), b), d.alternateIndiaSwap) {
        const L = d.alternateIndiaSwap, x = document.createElement("button");
        x.type = "button", x.className = "gl-corestack-btn", x.textContent = `Did you mean India (${L.lat.toFixed(4)}°N, ${L.lon.toFixed(4)}°E)?`, x.onclick = () => {
          v.value = `${L.lat}, ${L.lon}`, _e(v.value);
        }, m.appendChild(x);
      }
      T.appendChild(m);
    }
    if (u.length > 0) {
      const d = document.createElement("div");
      d.className = "gl-corestack-group-label", d.textContent = `Loaded Map Layers (${u.length})`, T.appendChild(d);
      for (const m of u) {
        const y = document.createElement("div");
        y.className = "gl-corestack-hit", y.onclick = () => {
          var b;
          n.highlightAndFocus(m.geometry, m.bbox), (b = e.setUrlParameters) == null || b.call(e, new URLSearchParams({ cs_code: m.csHandle }));
        };
        const p = document.createElement("div");
        p.className = "gl-corestack-hit-head";
        const E = document.createElement("strong");
        if (E.textContent = m.value, p.appendChild(E), m.inView) {
          const b = document.createElement("span");
          b.className = "gl-corestack-badge", b.textContent = "IN VIEW", p.appendChild(b);
        }
        const S = document.createElement("div");
        S.className = "gl-corestack-sub", S.textContent = `${m.layerName} · ${m.field}`, y.append(p, S, it(m.olc, m.digipin, m.csHandle)), T.appendChild(y);
      }
    }
    if (g.length > 0) {
      const d = document.createElement("div");
      d.className = "gl-corestack-group-label", d.textContent = `CoRE Stack Gazetteer (${g.length})`, T.appendChild(d);
      for (const m of g) {
        const y = document.createElement("div");
        y.className = "gl-corestack-hit", y.onclick = () => {
          var b;
          n.highlightAndFocus(m.geometry, m.bbox), (b = e.setUrlParameters) == null || b.call(e, new URLSearchParams({ cs_code: m.csHandle }));
        };
        const p = document.createElement("div");
        p.className = "gl-corestack-hit-head";
        const E = document.createElement("strong");
        if (E.textContent = m.displayName, p.appendChild(E), m.inView) {
          const b = document.createElement("span");
          b.className = "gl-corestack-badge", b.textContent = "IN VIEW", p.appendChild(b);
        }
        const S = document.createElement("div");
        S.className = "gl-corestack-sub", S.textContent = m.subtitle, y.append(p, S, it(m.olc, m.digipin, m.csHandle)), T.appendChild(y);
      }
    }
    if (!f && u.length === 0 && g.length === 0 && h) {
      const d = document.createElement("p");
      d.className = "gl-corestack-hint", d.textContent = h, T.appendChild(d);
    }
  }
  async function _e(d) {
    var Q, kt;
    l == null || l.abort();
    const m = d.trim();
    if (!m) return;
    const y = ((Q = e.getViewBounds) == null ? void 0 : Q.call(e)) ?? null, p = y ? [(y[0] + y[2]) / 2, (y[1] + y[3]) / 2] : null;
    if (f = He(m, p), u = mn(e, m, y, 8), g = [], h = "", f) {
      w.textContent = `Resolved locally: ${f.label}`, n.highlightAndFocus(f.geometry, f.bbox), we();
      return;
    }
    const E = cn(m);
    w.textContent = E ? `Searching CoRE Stack gazetteer for PIN ${E}…` : `Searching CoRE Stack gazetteer (${i})…`, we();
    const S = new AbortController();
    l = S;
    const b = jt(e), L = (kt = b == null ? void 0 : b.getZoom) == null ? void 0 : kt.call(b), { hits: x, error: V } = await Kt(e, o.getSettings(), E ?? m, {
      scope: i,
      viewBounds: y,
      zoom: L,
      limit: 8,
      signal: S.signal
    });
    S.signal.aborted || (g = x, V ? (h = u.length > 0 ? `Showing ${u.length} local layer match(es). Remote gazetteer unavailable (${V}).` : `Remote gazetteer unavailable (${V}). Offline Plus Codes, DIGIPIN, CS-* handles, and loaded layers still work.`, w.textContent = h) : x.length === 0 ? (h = "No gazetteer results found for this query.", w.textContent = u.length ? `${u.length} loaded-layer match(es).` : h) : w.textContent = `Found ${x.length} gazetteer result(s).`, we());
  }
  R.onsubmit = (d) => {
    d.preventDefault(), _e(v.value);
  }, G.onclick = () => {
    var d;
    l == null || l.abort(), v.value = "", f = null, u = [], g = [], h = "", w.textContent = "", n.clearHighlight(), (d = e.setUrlParameters) == null || d.call(e, new URLSearchParams()), we();
  }, X.onclick = () => {
    var b;
    const d = se.value;
    if (!d || !e.getLayerFeatures || !e.updateGeoJsonLayer) {
      Ne.textContent = "Select a loaded vector layer to enrich.";
      return;
    }
    const m = (((b = e.listLayers) == null ? void 0 : b.call(e)) ?? []).find((L) => L.id === d), y = e.getLayerFeatures(d), { fc: p, enrichedCount: E } = Wt(
      (m == null ? void 0 : m.name) ?? d,
      y
    ), S = e.updateGeoJsonLayer(d, p);
    Ne.textContent = S ? `Enriched ${E} feature(s) in "${(m == null ? void 0 : m.name) ?? d}" with olc, digipin, and cs_handle.` : "Could not update layer (it may be read-only or currently in GeoEditor).";
  }, ue.onclick = () => {
    O.value = Ue, o.updateSettings({ apiBaseUrl: Ue }), fe.textContent = "Switched to official CoRE Stack API.", Z();
  }, me.onclick = () => {
    O.value = Pt, o.updateSettings({ apiBaseUrl: Pt }), fe.textContent = "Switched to local backend (http://localhost:8000).", Z();
  }, ge.onclick = () => {
    const d = gt({
      ...o.getSettings(),
      apiBaseUrl: O.value,
      geoserverWmsUrl: Y.value
    });
    o.updateSettings(d), O.value = d.apiBaseUrl, Y.value = d.geoserverWmsUrl, fe.textContent = "Saved endpoint URLs.", Z();
  }, he.onclick = () => {
    var m;
    const d = D.value.trim();
    d && ((m = e.credentials) == null || m.set(Ce, d), D.value = "", D.placeholder = "•••••••• (saved on device)", Z());
  }, ye.onclick = () => {
    var d, m;
    (d = e.credentials) == null || d.set(Ce, ""), (m = e.credentials) == null || m.set(Fe, ""), D.value = "", D.placeholder = "Paste X-API-Key (optional)…", Z();
  }, W.onclick = () => {
    var d;
    try {
      const m = new URL(o.getSettings().apiBaseUrl).origin;
      (d = e.credentials) == null || d.set(Fe, m), Z();
    } catch {
      ie.textContent = "Invalid API URL.";
    }
  }, bt(), Ct(), pt();
  const Xt = n.subscribe(pt);
  return r.trim() && _e(r.trim()), () => {
    l == null || l.abort(), Xt(), a.remove();
  };
}
function Tt(t, e) {
  const n = document.createElement("label");
  n.className = "gl-corestack-field";
  const o = document.createElement("span");
  return o.textContent = t, n.append(o, e), n;
}
const te = "geolibre-corestack", j = "geolibre-corestack-panel";
let re = { ...mt }, U = null, K = null, Te = "top-right", ee = [], be = "search", Re = "";
function kn(t) {
  let e = null;
  return {
    onAdd() {
      e = document.createElement("div"), e.className = "maplibregl-ctrl maplibregl-ctrl-group";
      const n = document.createElement("button");
      return n.type = "button", n.className = "gl-corestack-fallback-btn", n.textContent = "CoRE Stack", n.onclick = () => {
        var o;
        return (o = t.openRightPanel) == null ? void 0 : o.call(t, j);
      }, e.appendChild(n), e;
    },
    onRemove() {
      e == null || e.remove(), e = null;
    }
  };
}
function Ln(t, e) {
  var c, i, l, f;
  const n = [], o = (c = t.registerAssistantToolSpec) == null ? void 0 : c.call(
    t,
    {
      name: "corestack_resolve_location_code",
      description: "Resolve an Indian DIGIPIN, Open Location Code (Plus Code), CoRE Stack CS-* entity handle (e.g. CS-MWS:42@7JWV439J+26), or coordinates offline and optionally focus the map on it.",
      inputSchema: {
        type: "object",
        properties: {
          code: { type: "string", description: "CS-* handle, DIGIPIN, Plus Code, or coordinates" },
          focus: { type: "boolean", default: !0 }
        },
        required: ["code"]
      },
      execute: (u) => {
        var k;
        const g = (k = t.getViewBounds) == null ? void 0 : k.call(t), h = g ? [(g[0] + g[2]) / 2, (g[1] + g[3]) / 2] : null, C = He(String(u.code ?? ""), h);
        if (!C)
          throw new Error(`Could not resolve spatial code: ${String(u.code ?? "")}`);
        return u.focus !== !1 && e.highlightAndFocus(C.geometry, C.bbox), {
          kind: C.kind,
          label: C.label,
          center: [C.lon, C.lat],
          bbox: C.bbox,
          olc: C.olc,
          digipin: C.digipin,
          csHandle: C.csHandle
        };
      }
    },
    te
  );
  o && n.push(o);
  const s = (i = t.registerAssistantToolSpec) == null ? void 0 : i.call(
    t,
    {
      name: "corestack_search_india",
      description: "Search the CoRE Stack pan-India gazetteer for villages, micro-watersheds (MWS), tehsils, districts, facilities, or PIN codes with optional map-view scope.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search query in English or Indic script" },
          scope: { type: "string", enum: ["auto", "view", "nearby", "india"], default: "auto" },
          limit: { type: "integer", minimum: 1, maximum: 20, default: 6 }
        },
        required: ["query"]
      },
      execute: async (u) => {
        var k;
        const g = ["auto", "view", "nearby", "india"].includes(String(u.scope)) ? String(u.scope) : "auto", h = ((k = t.getViewBounds) == null ? void 0 : k.call(t)) ?? null;
        return await Kt(t, re, String(u.query ?? ""), {
          scope: g,
          viewBounds: h,
          limit: typeof u.limit == "number" ? u.limit : 6
        });
      }
    },
    te
  );
  s && n.push(s);
  const r = (l = t.registerAssistantToolSpec) == null ? void 0 : l.call(
    t,
    {
      name: "corestack_enrich_layer_codes",
      description: "Enrich every feature in a loaded GeoJSON vector layer with computed olc (Plus Code), digipin, and cs_handle columns.",
      inputSchema: {
        type: "object",
        properties: {
          layerId: { type: "string", description: "Loaded GeoLibre layer ID" }
        },
        required: ["layerId"]
      },
      execute: (u) => {
        var A, R, v;
        const g = String(u.layerId ?? ""), h = (((A = t.listLayers) == null ? void 0 : A.call(t)) ?? []).find(($) => $.id === g), C = ((R = t.getLayerFeatures) == null ? void 0 : R.call(t, g)) ?? [], { fc: k, enrichedCount: I } = Wt(
          (h == null ? void 0 : h.name) ?? g,
          C
        ), N = ((v = t.updateGeoJsonLayer) == null ? void 0 : v.call(t, g, k)) ?? !1;
        return { layerId: g, updated: N, enrichedCount: I };
      }
    },
    te
  );
  r && n.push(r);
  const a = (f = t.registerAssistantGuidance) == null ? void 0 : f.call(
    t,
    "When the user works with CoRE Stack watersheds (MWS), Indian villages/tehsils/PINs, DIGIPINs, or CS-* entity handles, prefer the corestack_resolve_location_code, corestack_search_india, and corestack_enrich_layer_codes tools.",
    te
  );
  return a && n.push(a), n;
}
function In(t) {
  const e = t.replace(/^\s+/, "");
  return e ? e.includes("+") ? e.trim() : /^(?:CS-[A-Z0-9_-]+(?::[^@\s]+)?@)?[23456789CFGHJMPQRVWX0]{8} $/i.test(e) ? `${e.slice(0, -1)}+` : e.trim().replace(
    /^((?:CS-[A-Z0-9_-]+(?::[^@\s]+)?@)?)([23456789CFGHJMPQRVWX0]{2,8})\s+([23456789CFGHJMPQRVWX]{2,7})$/i,
    "$1$2+$3"
  ) : "";
}
const vn = {
  id: te,
  name: "CoRE Stack Watersheds & Gazetteer",
  version: "0.1.1",
  engines: ["maplibre", "mapbox", "cesium", "arcgis"],
  urlParameterNames: ["cs_code", "cs_query"],
  activate(t) {
    var o, s, r;
    if (U = new pn(t), U.mount(), ee = [], t.registerRightPanel) {
      const a = t.registerRightPanel({
        id: j,
        title: "CoRE Stack",
        defaultWidth: 360,
        render: (c) => En(
          c,
          t,
          U,
          {
            getSettings: () => ({ ...re }),
            updateSettings: (i) => {
              re = gt({ ...re, ...i });
            }
          },
          be,
          Re
        )
      });
      ee.push(a), (o = t.openRightPanel) == null || o.call(t, j);
    } else
      K = kn(t), t.addMapControl(K, Te);
    const e = (s = t.registerMenuContribution) == null ? void 0 : s.call(t, {
      id: `${te}-controls`,
      menu: "controls",
      items: [
        {
          id: "open-search",
          label: "CoRE Stack Gazetteer & Codes…",
          onSelect: () => {
            var a;
            be = "search", (a = t.openRightPanel) == null || a.call(t, j);
          }
        }
      ]
    });
    e && ee.push(e);
    const n = (r = t.registerMenuContribution) == null ? void 0 : r.call(t, {
      id: `${te}-add-data`,
      menu: "addData",
      items: [
        {
          id: "open-layers",
          label: "CoRE Stack Watersheds & Layers…",
          onSelect: () => {
            var a;
            be = "layers", (a = t.openRightPanel) == null || a.call(t, j);
          }
        }
      ]
    });
    n && ee.push(n), ee.push(...Ln(t, U));
  },
  handleUrlParameters(t, e) {
    var r, a, c, i;
    const n = e.get("cs_code"), o = n ? In(n) : "", s = (r = e.get("cs_query")) == null ? void 0 : r.trim();
    if (o && U) {
      const l = (a = t.getViewBounds) == null ? void 0 : a.call(t), f = l ? [(l[0] + l[2]) / 2, (l[1] + l[3]) / 2] : null, u = He(o, f);
      u && U.highlightAndFocus(u.geometry, u.bbox), Re = o, be = "search", (c = t.openRightPanel) == null || c.call(t, j);
    } else s && (Re = s, be = "search", (i = t.openRightPanel) == null || i.call(t, j));
  },
  deactivate(t) {
    var e;
    for (const n of ee) n();
    ee = [], (e = t.closeRightPanel) == null || e.call(t, j), K && (t.removeMapControl(K), K = null), U && (U.unmount(), U = null), Re = "";
  },
  getMapControlPosition() {
    return Te;
  },
  setMapControlPosition(t, e) {
    Te = e, K && (t.removeMapControl(K), t.addMapControl(K, Te));
  },
  getProjectState() {
    return { ...re };
  },
  applyProjectState(t, e) {
    return !e || typeof e != "object" || Array.isArray(e) ? !1 : (re = gt(e), !0);
  }
};
export {
  Nn as CORESTACK_ENTITY_TYPES,
  Ce as CREDENTIAL_API_KEY_NAME,
  Fe as CREDENTIAL_APPROVED_ORIGIN_NAME,
  Cn as CURATED_CORESTACK_LAYERS,
  Ue as DEFAULT_CORESTACK_API_URL,
  mt as DEFAULT_CORESTACK_SETTINGS,
  Vt as DEFAULT_CORESTACK_WMS_URL,
  P as DIGIPIN_BOUNDS,
  Pt as LOCAL_CORESTACK_API_URL,
  Me as OLC_ALPHABET,
  fn as buildAuthHeadersForUrl,
  H as buildCoreStackHandle,
  zt as canAttachSavedApiKey,
  It as decodeDigipin,
  ut as decodeOlc,
  vn as default,
  tn as encodeDigipin,
  dt as encodeOlc,
  Wt as enrichFeatureCollectionWithLocationCodes,
  Ht as formatDigipinDisplay,
  Bt as geometryBoundsAndCenter,
  ht as isFullOlc,
  ft as isShortOlc,
  Ot as isValidOlc,
  gt as normalizeCoreStackSettings,
  Oe as normalizeDigipin,
  wt as normalizeHttpUrl,
  cn as normalizeIndianPin,
  Le as normalizeIndicDigits,
  on as parseCoordinate,
  vn as plugin,
  en as recoverNearestOlc,
  He as resolveLocationCode,
  dn as safePropertyValueToString,
  an as scoreFuzzyText,
  Kt as searchCoreStackGazetteer,
  mn as searchLoadedLayers
};
