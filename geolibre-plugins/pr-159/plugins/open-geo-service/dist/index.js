const { min: Kn, max: Jn } = Math, rt = (t, e = 0, n = 1) => Kn(Jn(e, t), n), ce = (t) => {
  t._clipped = !1, t._unclipped = t.slice(0);
  for (let e = 0; e <= 3; e++) e < 3 ? ((t[e] < 0 || t[e] > 255) && (t._clipped = !0), t[e] = rt(t[e], 0, 255)) : e === 3 && (t[e] = rt(t[e], 0, 1));
  return t;
}, ze = {};
for (let t of ["Boolean", "Number", "String", "Function", "Array", "Date", "RegExp", "Undefined", "Null"]) ze[`[object ${t}]`] = t.toLowerCase();
function S(t) {
  return ze[Object.prototype.toString.call(t)] || "object";
}
const N = (t, e = null) => t.length >= 3 ? Array.prototype.slice.call(t) : S(t[0]) == "object" && e ? e.split("").filter((n) => t[0][n] !== void 0).map((n) => t[0][n]) : t[0].slice(0), dt = (t) => {
  if (t.length < 2) return null;
  const e = t.length - 1;
  return S(t[e]) == "string" ? t[e].toLowerCase() : null;
}, { PI: jt, min: Ve, max: Ke } = Math, Z = (t) => Math.round(t * 100) / 100, Qt = (t) => Math.round(t * 100) / 100, K = jt * 2, It = jt / 3, Qn = jt / 180, tr = 180 / jt;
function Je(t) {
  return [...t.slice(0, 3).reverse(), ...t.slice(3)];
}
const M = { format: {}, autodetect: [] };
class h {
  constructor(...e) {
    const n = this;
    if (S(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
    let r = dt(e), o = !1;
    if (!r) {
      o = !0, M.sorted || (M.autodetect = M.autodetect.sort((s, a) => a.p - s.p), M.sorted = !0);
      for (let s of M.autodetect) if (r = s.test(...e), r) break;
    }
    if (M.format[r]) {
      const s = M.format[r].apply(null, o ? e : e.slice(0, -1));
      n._rgb = ce(s);
    } else throw new Error("unknown format: " + e);
    n._rgb.length === 3 && n._rgb.push(1);
  }
  toString() {
    return S(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
  }
}
const er = "3.2.0", $ = (...t) => new h(...t);
$.version = er;
const lt = { aliceblue: "#f0f8ff", antiquewhite: "#faebd7", aqua: "#00ffff", aquamarine: "#7fffd4", azure: "#f0ffff", beige: "#f5f5dc", bisque: "#ffe4c4", black: "#000000", blanchedalmond: "#ffebcd", blue: "#0000ff", blueviolet: "#8a2be2", brown: "#a52a2a", burlywood: "#deb887", cadetblue: "#5f9ea0", chartreuse: "#7fff00", chocolate: "#d2691e", coral: "#ff7f50", cornflowerblue: "#6495ed", cornsilk: "#fff8dc", crimson: "#dc143c", cyan: "#00ffff", darkblue: "#00008b", darkcyan: "#008b8b", darkgoldenrod: "#b8860b", darkgray: "#a9a9a9", darkgreen: "#006400", darkgrey: "#a9a9a9", darkkhaki: "#bdb76b", darkmagenta: "#8b008b", darkolivegreen: "#556b2f", darkorange: "#ff8c00", darkorchid: "#9932cc", darkred: "#8b0000", darksalmon: "#e9967a", darkseagreen: "#8fbc8f", darkslateblue: "#483d8b", darkslategray: "#2f4f4f", darkslategrey: "#2f4f4f", darkturquoise: "#00ced1", darkviolet: "#9400d3", deeppink: "#ff1493", deepskyblue: "#00bfff", dimgray: "#696969", dimgrey: "#696969", dodgerblue: "#1e90ff", firebrick: "#b22222", floralwhite: "#fffaf0", forestgreen: "#228b22", fuchsia: "#ff00ff", gainsboro: "#dcdcdc", ghostwhite: "#f8f8ff", gold: "#ffd700", goldenrod: "#daa520", gray: "#808080", green: "#008000", greenyellow: "#adff2f", grey: "#808080", honeydew: "#f0fff0", hotpink: "#ff69b4", indianred: "#cd5c5c", indigo: "#4b0082", ivory: "#fffff0", khaki: "#f0e68c", laserlemon: "#ffff54", lavender: "#e6e6fa", lavenderblush: "#fff0f5", lawngreen: "#7cfc00", lemonchiffon: "#fffacd", lightblue: "#add8e6", lightcoral: "#f08080", lightcyan: "#e0ffff", lightgoldenrod: "#fafad2", lightgoldenrodyellow: "#fafad2", lightgray: "#d3d3d3", lightgreen: "#90ee90", lightgrey: "#d3d3d3", lightpink: "#ffb6c1", lightsalmon: "#ffa07a", lightseagreen: "#20b2aa", lightskyblue: "#87cefa", lightslategray: "#778899", lightslategrey: "#778899", lightsteelblue: "#b0c4de", lightyellow: "#ffffe0", lime: "#00ff00", limegreen: "#32cd32", linen: "#faf0e6", magenta: "#ff00ff", maroon: "#800000", maroon2: "#7f0000", maroon3: "#b03060", mediumaquamarine: "#66cdaa", mediumblue: "#0000cd", mediumorchid: "#ba55d3", mediumpurple: "#9370db", mediumseagreen: "#3cb371", mediumslateblue: "#7b68ee", mediumspringgreen: "#00fa9a", mediumturquoise: "#48d1cc", mediumvioletred: "#c71585", midnightblue: "#191970", mintcream: "#f5fffa", mistyrose: "#ffe4e1", moccasin: "#ffe4b5", navajowhite: "#ffdead", navy: "#000080", oldlace: "#fdf5e6", olive: "#808000", olivedrab: "#6b8e23", orange: "#ffa500", orangered: "#ff4500", orchid: "#da70d6", palegoldenrod: "#eee8aa", palegreen: "#98fb98", paleturquoise: "#afeeee", palevioletred: "#db7093", papayawhip: "#ffefd5", peachpuff: "#ffdab9", peru: "#cd853f", pink: "#ffc0cb", plum: "#dda0dd", powderblue: "#b0e0e6", purple: "#800080", purple2: "#7f007f", purple3: "#a020f0", rebeccapurple: "#663399", red: "#ff0000", rosybrown: "#bc8f8f", royalblue: "#4169e1", saddlebrown: "#8b4513", salmon: "#fa8072", sandybrown: "#f4a460", seagreen: "#2e8b57", seashell: "#fff5ee", sienna: "#a0522d", silver: "#c0c0c0", skyblue: "#87ceeb", slateblue: "#6a5acd", slategray: "#708090", slategrey: "#708090", snow: "#fffafa", springgreen: "#00ff7f", steelblue: "#4682b4", tan: "#d2b48c", teal: "#008080", thistle: "#d8bfd8", tomato: "#ff6347", turquoise: "#40e0d0", violet: "#ee82ee", wheat: "#f5deb3", white: "#ffffff", whitesmoke: "#f5f5f5", yellow: "#ffff00", yellowgreen: "#9acd32" }, nr = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, rr = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, Qe = (t) => {
  if (t.match(nr)) {
    (t.length === 4 || t.length === 7) && (t = t.substr(1)), t.length === 3 && (t = t.split(""), t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]);
    const e = parseInt(t, 16), n = e >> 16, r = e >> 8 & 255, o = e & 255;
    return [n, r, o, 1];
  }
  if (t.match(rr)) {
    (t.length === 5 || t.length === 9) && (t = t.substr(1)), t.length === 4 && (t = t.split(""), t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2] + t[3] + t[3]);
    const e = parseInt(t, 16), n = e >> 24 & 255, r = e >> 16 & 255, o = e >> 8 & 255, s = Math.round((e & 255) / 255 * 100) / 100;
    return [n, r, o, s];
  }
  throw new Error(`unknown hex color: ${t}`);
}, { round: xt } = Math, tn = (...t) => {
  let [e, n, r, o] = N(t, "rgba"), s = dt(t) || "auto";
  o === void 0 && (o = 1), s === "auto" && (s = o < 1 ? "rgba" : "rgb"), e = xt(e), n = xt(n), r = xt(r);
  let a = "000000" + (e << 16 | n << 8 | r).toString(16);
  a = a.substr(a.length - 6);
  let i = "0" + xt(o * 255).toString(16);
  switch (i = i.substr(i.length - 2), s.toLowerCase()) {
    case "rgba":
      return `#${a}${i}`;
    case "argb":
      return `#${i}${a}`;
    default:
      return `#${a}`;
  }
};
h.prototype.name = function() {
  const t = tn(this._rgb, "rgb");
  for (let e of Object.keys(lt)) if (lt[e] === t) return e.toLowerCase();
  return t;
}, M.format.named = (t) => {
  if (t = t.toLowerCase(), lt[t]) return Qe(lt[t]);
  throw new Error("unknown color name: " + t);
}, M.autodetect.push({ p: 5, test: (t, ...e) => {
  if (!e.length && S(t) === "string" && lt[t.toLowerCase()]) return "named";
} }), h.prototype.alpha = function(t, e = !1) {
  return t !== void 0 && S(t) === "number" ? e ? (this._rgb[3] = t, this) : new h([this._rgb[0], this._rgb[1], this._rgb[2], t], "rgb") : this._rgb[3];
}, h.prototype.clipped = function() {
  return this._rgb._clipped || !1;
};
const z = { Kn: 18, labWhitePoint: "d65", Xn: 0.95047, Yn: 1, Zn: 1.08883, kE: 216 / 24389, kKE: 8, kK: 24389 / 27, RefWhiteRGB: { X: 0.95047, Y: 1, Z: 1.08883 }, MtxRGB2XYZ: { m00: 0.4124564390896922, m01: 0.21267285140562253, m02: 0.0193338955823293, m10: 0.357576077643909, m11: 0.715152155287818, m12: 0.11919202588130297, m20: 0.18043748326639894, m21: 0.07217499330655958, m22: 0.9503040785363679 }, MtxXYZ2RGB: { m00: 3.2404541621141045, m01: -0.9692660305051868, m02: 0.055643430959114726, m10: -1.5371385127977166, m11: 1.8760108454466942, m12: -0.2040259135167538, m20: -0.498531409556016, m21: 0.041556017530349834, m22: 1.0572251882231791 }, As: 0.9414285350000001, Bs: 1.040417467, Cs: 1.089532651, MtxAdaptMa: { m00: 0.8951, m01: -0.7502, m02: 0.0389, m10: 0.2664, m11: 1.7135, m12: -0.0685, m20: -0.1614, m21: 0.0367, m22: 1.0296 }, MtxAdaptMaI: { m00: 0.9869929054667123, m01: 0.43230526972339456, m02: -0.008528664575177328, m10: -0.14705425642099013, m11: 0.5183602715367776, m12: 0.04004282165408487, m20: 0.15996265166373125, m21: 0.0492912282128556, m22: 0.9684866957875502 } }, or = /* @__PURE__ */ new Map([["a", [1.0985, 0.35585]], ["b", [1.0985, 0.35585]], ["c", [0.98074, 1.18232]], ["d50", [0.96422, 0.82521]], ["d55", [0.95682, 0.92149]], ["d65", [0.95047, 1.08883]], ["e", [1, 1, 1]], ["f2", [0.99186, 0.67393]], ["f7", [0.95041, 1.08747]], ["f11", [1.00962, 0.6435]], ["icc", [0.96422, 0.82521]]]);
function J(t) {
  const e = or.get(String(t).toLowerCase());
  if (!e) throw new Error("unknown Lab illuminant " + t);
  z.labWhitePoint = t, z.Xn = e[0], z.Zn = e[1];
}
function wt() {
  return z.labWhitePoint;
}
const fe = (...t) => {
  t = N(t, "lab");
  const [e, n, r] = t, [o, s, a] = sr(e, n, r), [i, l, c] = en(o, s, a);
  return [i, l, c, t.length > 3 ? t[3] : 1];
}, sr = (t, e, n) => {
  const { kE: r, kK: o, kKE: s, Xn: a, Yn: i, Zn: l } = z, c = (t + 16) / 116, u = 2e-3 * e + c, d = c - 5e-3 * n, b = u * u * u, m = d * d * d, g = b > r ? b : (116 * u - 16) / o, k = t > s ? Math.pow((t + 16) / 116, 3) : t / o, y = m > r ? m : (116 * d - 16) / o, w = g * a, T = k * i, j = y * l;
  return [w, T, j];
}, Bt = (t) => {
  const e = Math.sign(t);
  return t = Math.abs(t), (t <= 31308e-7 ? t * 12.92 : 1.055 * Math.pow(t, 1 / 2.4) - 0.055) * e;
}, en = (t, e, n) => {
  const { MtxAdaptMa: r, MtxAdaptMaI: o, MtxXYZ2RGB: s, RefWhiteRGB: a, Xn: i, Yn: l, Zn: c } = z, u = i * r.m00 + l * r.m10 + c * r.m20, d = i * r.m01 + l * r.m11 + c * r.m21, b = i * r.m02 + l * r.m12 + c * r.m22, m = a.X * r.m00 + a.Y * r.m10 + a.Z * r.m20, g = a.X * r.m01 + a.Y * r.m11 + a.Z * r.m21, k = a.X * r.m02 + a.Y * r.m12 + a.Z * r.m22, y = (t * r.m00 + e * r.m10 + n * r.m20) * (m / u), w = (t * r.m01 + e * r.m11 + n * r.m21) * (g / d), T = (t * r.m02 + e * r.m12 + n * r.m22) * (k / b), j = y * o.m00 + w * o.m10 + T * o.m20, O = y * o.m01 + w * o.m11 + T * o.m21, B = y * o.m02 + w * o.m12 + T * o.m22, W = Bt(j * s.m00 + O * s.m10 + B * s.m20), _ = Bt(j * s.m01 + O * s.m11 + B * s.m21), p = Bt(j * s.m02 + O * s.m12 + B * s.m22);
  return [W * 255, _ * 255, p * 255];
}, ue = (...t) => {
  const [e, n, r, ...o] = N(t, "rgb"), [s, a, i] = nn(e, n, r), [l, c, u] = ar(s, a, i);
  return [l, c, u, ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
};
function ar(t, e, n) {
  const { Xn: r, Yn: o, Zn: s, kE: a, kK: i } = z, l = t / r, c = e / o, u = n / s, d = l > a ? Math.pow(l, 1 / 3) : (i * l + 16) / 116, b = c > a ? Math.pow(c, 1 / 3) : (i * c + 16) / 116, m = u > a ? Math.pow(u, 1 / 3) : (i * u + 16) / 116;
  return [116 * b - 16, 500 * (d - b), 200 * (b - m)];
}
function Gt(t) {
  const e = Math.sign(t);
  return t = Math.abs(t), (t <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)) * e;
}
const nn = (t, e, n) => {
  t = Gt(t / 255), e = Gt(e / 255), n = Gt(n / 255);
  const { MtxRGB2XYZ: r, MtxAdaptMa: o, MtxAdaptMaI: s, Xn: a, Yn: i, Zn: l, As: c, Bs: u, Cs: d } = z;
  let b = t * r.m00 + e * r.m10 + n * r.m20, m = t * r.m01 + e * r.m11 + n * r.m21, g = t * r.m02 + e * r.m12 + n * r.m22;
  const k = a * o.m00 + i * o.m10 + l * o.m20, y = a * o.m01 + i * o.m11 + l * o.m21, w = a * o.m02 + i * o.m12 + l * o.m22;
  let T = b * o.m00 + m * o.m10 + g * o.m20, j = b * o.m01 + m * o.m11 + g * o.m21, O = b * o.m02 + m * o.m12 + g * o.m22;
  return T *= k / c, j *= y / u, O *= w / d, b = T * s.m00 + j * s.m10 + O * s.m20, m = T * s.m01 + j * s.m11 + O * s.m21, g = T * s.m02 + j * s.m12 + O * s.m22, [b, m, g];
};
h.prototype.lab = function() {
  return ue(this._rgb);
};
const ir = (...t) => new h(...t, "lab");
Object.assign($, { lab: ir, getLabWhitePoint: wt, setLabWhitePoint: J }), M.format.lab = fe, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "lab"), S(t) === "array" && t.length === 3) return "lab";
} }), h.prototype.darken = function(t = 1) {
  const e = this, n = e.lab();
  return n[0] -= z.Kn * t, new h(n, "lab").alpha(e.alpha(), !0);
}, h.prototype.brighten = function(t = 1) {
  return this.darken(-t);
}, h.prototype.darker = h.prototype.darken, h.prototype.brighter = h.prototype.brighten, h.prototype.get = function(t) {
  const [e, n] = t.split("."), r = this[e]();
  if (n) {
    const o = e.indexOf(n) - (e.substr(0, 2) === "ok" ? 2 : 0);
    if (o > -1) return r[o];
    throw new Error(`unknown channel ${n} in mode ${e}`);
  } else return r;
};
const { pow: lr } = Math, cr = 1e-7, fr = 20;
h.prototype.luminance = function(t, e = "rgb") {
  if (t !== void 0 && S(t) === "number") {
    if (t === 0) return new h([0, 0, 0, this._rgb[3]], "rgb");
    if (t === 1) return new h([255, 255, 255, this._rgb[3]], "rgb");
    let n = this.luminance(), r = fr;
    const o = (a, i) => {
      const l = a.interpolate(i, 0.5, e), c = l.luminance();
      return Math.abs(t - c) < cr || !r-- ? l : c > t ? o(a, l) : o(l, i);
    }, s = (n > t ? o(new h([0, 0, 0]), this) : o(this, new h([255, 255, 255]))).rgb();
    return new h([...s, this._rgb[3]]);
  }
  return ur(...this._rgb.slice(0, 3));
};
const ur = (t, e, n) => (t = Yt(t), e = Yt(e), n = Yt(n), 0.2126 * t + 0.7152 * e + 0.0722 * n), Yt = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : lr((t + 0.055) / 1.055, 2.4)), G = {}, ft = (t, e, n = 0.5, ...r) => {
  let o = r[0] || "lrgb";
  if (!G[o] && !r.length && (o = Object.keys(G)[0]), !G[o]) throw new Error(`interpolation mode ${o} is not defined`);
  return S(t) !== "object" && (t = new h(t)), S(e) !== "object" && (e = new h(e)), G[o](t, e, n).alpha(t.alpha() + n * (e.alpha() - t.alpha()));
};
h.prototype.mix = h.prototype.interpolate = function(t, e = 0.5, ...n) {
  return ft(this, t, e, ...n);
}, h.prototype.premultiply = function(t = !1) {
  const e = this._rgb, n = e[3];
  return t ? (this._rgb = [e[0] * n, e[1] * n, e[2] * n, n], this) : new h([e[0] * n, e[1] * n, e[2] * n, n], "rgb");
};
const { sin: dr, cos: pr } = Math, rn = (...t) => {
  let [e, n, r] = N(t, "lch");
  return isNaN(r) && (r = 0), r = r * Qn, [e, pr(r) * n, dr(r) * n];
}, de = (...t) => {
  t = N(t, "lch");
  const [e, n, r] = t, [o, s, a] = rn(e, n, r), [i, l, c] = fe(o, s, a);
  return [i, l, c, t.length > 3 ? t[3] : 1];
}, hr = (...t) => {
  const e = Je(N(t, "hcl"));
  return de(...e);
}, { sqrt: br, atan2: mr, round: gr } = Math, on = (...t) => {
  const [e, n, r] = N(t, "lab"), o = br(n * n + r * r);
  let s = (mr(r, n) * tr + 360) % 360;
  return gr(o * 1e4) === 0 && (s = Number.NaN), [e, o, s];
}, te = (...t) => {
  const [e, n, r, ...o] = N(t, "rgb"), [s, a, i] = ue(e, n, r), [l, c, u] = on(s, a, i);
  return [l, c, u, ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
};
h.prototype.lch = function() {
  return te(this._rgb);
}, h.prototype.hcl = function() {
  return Je(te(this._rgb));
};
const yr = (...t) => new h(...t, "lch"), wr = (...t) => new h(...t, "hcl");
Object.assign($, { lch: yr, hcl: wr }), M.format.lch = de, M.format.hcl = hr, ["lch", "hcl"].forEach((t) => M.autodetect.push({ p: 2, test: (...e) => {
  if (e = N(e, t), S(e) === "array" && e.length === 3) return t;
} })), h.prototype.saturate = function(t = 1) {
  const e = this, n = e.lch();
  return n[1] += z.Kn * t, n[1] < 0 && (n[1] = 0), new h(n, "lch").alpha(e.alpha(), !0);
}, h.prototype.desaturate = function(t = 1) {
  return this.saturate(-t);
}, h.prototype.set = function(t, e, n = !1) {
  const [r, o] = t.split("."), s = this[r]();
  if (o) {
    const a = r.indexOf(o) - (r.substr(0, 2) === "ok" ? 2 : 0);
    if (a > -1) {
      if (S(e) == "string") switch (e.charAt(0)) {
        case "+":
          s[a] += +e;
          break;
        case "-":
          s[a] += +e;
          break;
        case "*":
          s[a] *= +e.substr(1);
          break;
        case "/":
          s[a] /= +e.substr(1);
          break;
        default:
          s[a] = +e;
      }
      else if (S(e) === "number") s[a] = e;
      else throw new Error("unsupported value for Color.set");
      const i = new h(s, r);
      return n ? (this._rgb = i._rgb, this) : i;
    }
    throw new Error(`unknown channel ${o} in mode ${r}`);
  } else return s;
}, h.prototype.tint = function(t = 0.5, ...e) {
  return ft(this, "white", t, ...e);
}, h.prototype.shade = function(t = 0.5, ...e) {
  return ft(this, "black", t, ...e);
};
const vr = (t, e, n) => {
  const r = t._rgb, o = e._rgb;
  return new h(r[0] + n * (o[0] - r[0]), r[1] + n * (o[1] - r[1]), r[2] + n * (o[2] - r[2]), "rgb");
};
G.rgb = vr;
const { sqrt: Dt, pow: st } = Math, kr = (t, e, n) => {
  const [r, o, s] = t._rgb, [a, i, l] = e._rgb;
  return new h(Dt(st(r, 2) * (1 - n) + st(a, 2) * n), Dt(st(o, 2) * (1 - n) + st(i, 2) * n), Dt(st(s, 2) * (1 - n) + st(l, 2) * n), "rgb");
};
G.lrgb = kr;
const Cr = (t, e, n) => {
  const r = t.lab(), o = e.lab();
  return new h(r[0] + n * (o[0] - r[0]), r[1] + n * (o[1] - r[1]), r[2] + n * (o[2] - r[2]), "lab");
};
G.lab = Cr;
const pt = (t, e, n, r) => {
  let o, s;
  r === "hsl" ? (o = t.hsl(), s = e.hsl()) : r === "hsv" ? (o = t.hsv(), s = e.hsv()) : r === "hcg" ? (o = t.hcg(), s = e.hcg()) : r === "hsi" ? (o = t.hsi(), s = e.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", o = t.hcl(), s = e.hcl()) : r === "oklch" && (o = t.oklch().reverse(), s = e.oklch().reverse());
  let a, i, l, c, u, d;
  (r.substr(0, 1) === "h" || r === "oklch") && ([a, l, u] = o, [i, c, d] = s);
  let b, m, g, k;
  return !isNaN(a) && !isNaN(i) ? (i > a && i - a > 180 ? k = i - (a + 360) : i < a && a - i > 180 ? k = i + 360 - a : k = i - a, m = a + n * k) : isNaN(a) ? isNaN(i) ? m = Number.NaN : (m = i, (u == 1 || u == 0) && r != "hsv" && (b = c)) : (m = a, (d == 1 || d == 0) && r != "hsv" && (b = l)), b === void 0 && (b = l + n * (c - l)), g = u + n * (d - u), r === "oklch" ? new h([g, b, m], r) : new h([m, b, g], r);
}, xe = (t, e, n) => pt(t, e, n, "lch");
G.lch = xe, G.hcl = xe;
const xr = (t) => {
  if (S(t) == "number" && t >= 0 && t <= 16777215) {
    const e = t >> 16, n = t >> 8 & 255, r = t & 255;
    return [e, n, r, 1];
  }
  throw new Error("unknown num color: " + t);
}, Lr = (...t) => {
  const [e, n, r] = N(t, "rgb");
  return (e << 16) + (n << 8) + r;
};
h.prototype.num = function() {
  return Lr(this._rgb);
};
const Mr = (...t) => new h(...t, "num");
Object.assign($, { num: Mr }), M.format.num = xr, M.autodetect.push({ p: 5, test: (...t) => {
  if (t.length === 1 && S(t[0]) === "number" && t[0] >= 0 && t[0] <= 16777215) return "num";
} });
const Nr = (t, e, n) => {
  const r = t.num(), o = e.num();
  return new h(r + n * (o - r), "num");
};
G.num = Nr;
const { floor: Ar } = Math, $r = (...t) => {
  t = N(t, "hcg");
  let [e, n, r] = t, o, s, a;
  r = r * 255;
  const i = n * 255;
  if (n === 0) o = s = a = r;
  else {
    e === 360 && (e = 0), e > 360 && (e -= 360), e < 0 && (e += 360), e /= 60;
    const l = Ar(e), c = e - l, u = r * (1 - n), d = u + i * (1 - c), b = u + i * c, m = u + i;
    switch (l) {
      case 0:
        [o, s, a] = [m, b, u];
        break;
      case 1:
        [o, s, a] = [d, m, u];
        break;
      case 2:
        [o, s, a] = [u, m, b];
        break;
      case 3:
        [o, s, a] = [u, d, m];
        break;
      case 4:
        [o, s, a] = [b, u, m];
        break;
      case 5:
        [o, s, a] = [m, u, d];
        break;
    }
  }
  return [o, s, a, t.length > 3 ? t[3] : 1];
}, Sr = (...t) => {
  const [e, n, r] = N(t, "rgb"), o = Ve(e, n, r), s = Ke(e, n, r), a = s - o, i = a * 100 / 255, l = o / (255 - a) * 100;
  let c;
  return a === 0 ? c = Number.NaN : (e === s && (c = (n - r) / a), n === s && (c = 2 + (r - e) / a), r === s && (c = 4 + (e - n) / a), c *= 60, c < 0 && (c += 360)), [c, i, l];
};
h.prototype.hcg = function() {
  return Sr(this._rgb);
};
const _r = (...t) => new h(...t, "hcg");
$.hcg = _r, M.format.hcg = $r, M.autodetect.push({ p: 1, test: (...t) => {
  if (t = N(t, "hcg"), S(t) === "array" && t.length === 3) return "hcg";
} });
const Er = (t, e, n) => pt(t, e, n, "hcg");
G.hcg = Er;
const { cos: at } = Math, Pr = (...t) => {
  t = N(t, "hsi");
  let [e, n, r] = t, o, s, a;
  return isNaN(e) && (e = 0), isNaN(n) && (n = 0), e > 360 && (e -= 360), e < 0 && (e += 360), e /= 360, e < 1 / 3 ? (a = (1 - n) / 3, o = (1 + n * at(K * e) / at(It - K * e)) / 3, s = 1 - (a + o)) : e < 2 / 3 ? (e -= 1 / 3, o = (1 - n) / 3, s = (1 + n * at(K * e) / at(It - K * e)) / 3, a = 1 - (o + s)) : (e -= 2 / 3, s = (1 - n) / 3, a = (1 + n * at(K * e) / at(It - K * e)) / 3, o = 1 - (s + a)), o = rt(r * o * 3), s = rt(r * s * 3), a = rt(r * a * 3), [o * 255, s * 255, a * 255, t.length > 3 ? t[3] : 1];
}, { min: jr, sqrt: Or, acos: Tr } = Math, Rr = (...t) => {
  let [e, n, r] = N(t, "rgb");
  e /= 255, n /= 255, r /= 255;
  let o;
  const s = jr(e, n, r), a = (e + n + r) / 3, i = a > 0 ? 1 - s / a : 0;
  return i === 0 ? o = NaN : (o = (e - n + (e - r)) / 2, o /= Or((e - n) * (e - n) + (e - r) * (n - r)), o = Tr(o), r > n && (o = K - o), o /= K), [o * 360, i, a];
};
h.prototype.hsi = function() {
  return Rr(this._rgb);
};
const Ur = (...t) => new h(...t, "hsi");
$.hsi = Ur, M.format.hsi = Pr, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "hsi"), S(t) === "array" && t.length === 3) return "hsi";
} });
const Ir = (t, e, n) => pt(t, e, n, "hsi");
G.hsi = Ir;
const ee = (...t) => {
  t = N(t, "hsl");
  const [e, n, r] = t;
  let o, s, a;
  if (n === 0) o = s = a = r * 255;
  else {
    const i = [0, 0, 0], l = [0, 0, 0], c = r < 0.5 ? r * (1 + n) : r + n - r * n, u = 2 * r - c, d = e / 360;
    i[0] = d + 1 / 3, i[1] = d, i[2] = d - 1 / 3;
    for (let b = 0; b < 3; b++) i[b] < 0 && (i[b] += 1), i[b] > 1 && (i[b] -= 1), 6 * i[b] < 1 ? l[b] = u + (c - u) * 6 * i[b] : 2 * i[b] < 1 ? l[b] = c : 3 * i[b] < 2 ? l[b] = u + (c - u) * (2 / 3 - i[b]) * 6 : l[b] = u;
    [o, s, a] = [l[0] * 255, l[1] * 255, l[2] * 255];
  }
  return t.length > 3 ? [o, s, a, t[3]] : [o, s, a, 1];
}, sn = (...t) => {
  t = N(t, "rgba");
  let [e, n, r] = t;
  e /= 255, n /= 255, r /= 255;
  const o = Ve(e, n, r), s = Ke(e, n, r), a = (s + o) / 2;
  let i, l;
  return s === o ? (i = 0, l = Number.NaN) : i = a < 0.5 ? (s - o) / (s + o) : (s - o) / (2 - s - o), e == s ? l = (n - r) / (s - o) : n == s ? l = 2 + (r - e) / (s - o) : r == s && (l = 4 + (e - n) / (s - o)), l *= 60, l < 0 && (l += 360), t.length > 3 && t[3] !== void 0 ? [l, i, a, t[3]] : [l, i, a];
};
h.prototype.hsl = function() {
  return sn(this._rgb);
};
const Br = (...t) => new h(...t, "hsl");
$.hsl = Br, M.format.hsl = ee, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "hsl"), S(t) === "array" && t.length === 3) return "hsl";
} });
const Gr = (t, e, n) => pt(t, e, n, "hsl");
G.hsl = Gr;
const { floor: Yr } = Math, Dr = (...t) => {
  t = N(t, "hsv");
  let [e, n, r] = t, o, s, a;
  if (r *= 255, n === 0) o = s = a = r;
  else {
    e === 360 && (e = 0), e > 360 && (e -= 360), e < 0 && (e += 360), e /= 60;
    const i = Yr(e), l = e - i, c = r * (1 - n), u = r * (1 - n * l), d = r * (1 - n * (1 - l));
    switch (i) {
      case 0:
        [o, s, a] = [r, d, c];
        break;
      case 1:
        [o, s, a] = [u, r, c];
        break;
      case 2:
        [o, s, a] = [c, r, d];
        break;
      case 3:
        [o, s, a] = [c, u, r];
        break;
      case 4:
        [o, s, a] = [d, c, r];
        break;
      case 5:
        [o, s, a] = [r, c, u];
        break;
    }
  }
  return [o, s, a, t.length > 3 ? t[3] : 1];
}, { min: Wr, max: Zr } = Math, qr = (...t) => {
  t = N(t, "rgb");
  let [e, n, r] = t;
  const o = Wr(e, n, r), s = Zr(e, n, r), a = s - o;
  let i, l, c;
  return c = s / 255, s === 0 ? (i = Number.NaN, l = 0) : (l = a / s, e === s && (i = (n - r) / a), n === s && (i = 2 + (r - e) / a), r === s && (i = 4 + (e - n) / a), i *= 60, i < 0 && (i += 360)), [i, l, c];
};
h.prototype.hsv = function() {
  return qr(this._rgb);
};
const Fr = (...t) => new h(...t, "hsv");
$.hsv = Fr, M.format.hsv = Dr, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "hsv"), S(t) === "array" && t.length === 3) return "hsv";
} });
const Hr = (t, e, n) => pt(t, e, n, "hsv");
G.hsv = Hr;
function At(t, e) {
  let n = t.length;
  Array.isArray(t[0]) || (t = [t]), Array.isArray(e[0]) || (e = e.map((a) => [a]));
  let r = e[0].length, o = e[0].map((a, i) => e.map((l) => l[i])), s = t.map((a) => o.map((i) => Array.isArray(a) ? a.reduce((l, c, u) => l + c * (i[u] || 0), 0) : i.reduce((l, c) => l + c * a, 0)));
  return n === 1 && (s = s[0]), r === 1 ? s.map((a) => a[0]) : s;
}
const pe = (...t) => {
  t = N(t, "lab");
  const [e, n, r, ...o] = t, [s, a, i] = Xr([e, n, r]), [l, c, u] = en(s, a, i);
  return [l, c, u, ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
};
function Xr(t) {
  var e = [[1.2268798758459243, -0.5578149944602171, 0.2813910456659647], [-0.0405757452148008, 1.112286803280317, -0.0717110580655164], [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816]], n = [[1, 0.3963377773761749, 0.2158037573099136], [1, -0.1055613458156586, -0.0638541728258133], [1, -0.0894841775298119, -1.2914855480194092]], r = At(n, t);
  return At(e, r.map((o) => o ** 3));
}
const he = (...t) => {
  const [e, n, r, ...o] = N(t, "rgb"), s = nn(e, n, r);
  return [...zr(s), ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
};
function zr(t) {
  const e = [[0.819022437996703, 0.3619062600528904, -0.1288737815209879], [0.0329836539323885, 0.9292868615863434, 0.0361446663506424], [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]], n = [[0.210454268309314, 0.7936177747023054, -0.0040720430116193], [1.9779985324311684, -2.42859224204858, 0.450593709617411], [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]], r = At(e, t);
  return At(n, r.map((o) => Math.cbrt(o)));
}
h.prototype.oklab = function() {
  return he(this._rgb);
};
const Vr = (...t) => new h(...t, "oklab");
Object.assign($, { oklab: Vr }), M.format.oklab = pe, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "oklab"), S(t) === "array" && t.length === 3) return "oklab";
} });
const Kr = (t, e, n) => {
  const r = t.oklab(), o = e.oklab();
  return new h(r[0] + n * (o[0] - r[0]), r[1] + n * (o[1] - r[1]), r[2] + n * (o[2] - r[2]), "oklab");
};
G.oklab = Kr;
const Jr = (t, e, n) => pt(t, e, n, "oklch");
G.oklch = Jr;
const { pow: Wt, sqrt: Zt, PI: qt, cos: Le, sin: Me, atan2: Qr } = Math, to = (t, e = "lrgb", n = null) => {
  const r = t.length;
  n || (n = Array.from(new Array(r)).map(() => 1));
  const o = r / n.reduce(function(d, b) {
    return d + b;
  });
  if (n.forEach((d, b) => {
    n[b] *= o;
  }), t = t.map((d) => new h(d)), e === "lrgb") return eo(t, n);
  const s = t.shift(), a = s.get(e), i = [];
  let l = 0, c = 0;
  for (let d = 0; d < a.length; d++) if (a[d] = (a[d] || 0) * n[0], i.push(isNaN(a[d]) ? 0 : n[0]), e.charAt(d) === "h" && !isNaN(a[d])) {
    const b = a[d] / 180 * qt;
    l += Le(b) * n[0], c += Me(b) * n[0];
  }
  let u = s.alpha() * n[0];
  t.forEach((d, b) => {
    const m = d.get(e);
    u += d.alpha() * n[b + 1];
    for (let g = 0; g < a.length; g++) if (!isNaN(m[g])) if (i[g] += n[b + 1], e.charAt(g) === "h") {
      const k = m[g] / 180 * qt;
      l += Le(k) * n[b + 1], c += Me(k) * n[b + 1];
    } else a[g] += m[g] * n[b + 1];
  });
  for (let d = 0; d < a.length; d++) if (e.charAt(d) === "h") {
    let b = Qr(c / i[d], l / i[d]) / qt * 180;
    for (; b < 0; ) b += 360;
    for (; b >= 360; ) b -= 360;
    a[d] = b;
  } else a[d] = a[d] / i[d];
  return u /= r, new h(a, e).alpha(u > 0.99999 ? 1 : u, !0);
}, eo = (t, e) => {
  const n = t.length, r = [0, 0, 0, 0];
  for (let o = 0; o < t.length; o++) {
    const s = t[o], a = e[o] / n, i = s._rgb;
    r[0] += Wt(i[0], 2) * a, r[1] += Wt(i[1], 2) * a, r[2] += Wt(i[2], 2) * a, r[3] += i[3] * a;
  }
  return r[0] = Zt(r[0]), r[1] = Zt(r[1]), r[2] = Zt(r[2]), r[3] > 0.9999999 && (r[3] = 1), new h(ce(r));
}, { pow: no } = Math;
function $t(t) {
  let e = "rgb", n = $("#ccc"), r = 0, o = [0, 1], s = [0, 1], a = [], i = [0, 0], l = !1, c = [], u = !1, d = 0, b = 1, m = !1, g = {}, k = !0, y = 1;
  const w = function(p) {
    if (p = p || ["#fff", "#000"], p && S(p) === "string" && $.brewer && $.brewer[p.toLowerCase()] && (p = $.brewer[p.toLowerCase()]), S(p) === "array") {
      p.length === 1 && (p = [p[0], p[0]]), p = p.slice(0);
      for (let v = 0; v < p.length; v++) p[v] = $(p[v]);
      a.length = 0;
      for (let v = 0; v < p.length; v++) a.push(v / (p.length - 1));
    }
    return W(), c = p;
  }, T = function(p) {
    if (l != null) {
      const v = l.length - 1;
      let A = 0;
      for (; A < v && p >= l[A]; ) A++;
      return A - 1;
    }
    return 0;
  };
  let j = (p) => p, O = (p) => p;
  const B = function(p, v) {
    let A, C;
    if (v == null && (v = !1), isNaN(p) || p === null) return n;
    v ? C = p : l && l.length > 2 ? C = T(p) / (l.length - 2) : b !== d ? C = (p - d) / (b - d) : C = 1, C = O(C), v || (C = j(C)), y !== 1 && (C = no(C, y)), C = i[0] + C * (1 - i[0] - i[1]), C = rt(C, 0, 1);
    const E = Math.floor(C * 1e4);
    if (k && g[E]) A = g[E];
    else {
      if (S(c) === "array") for (let L = 0; L < a.length; L++) {
        const Y = a[L];
        if (C <= Y) {
          A = c[L];
          break;
        }
        if (C >= Y && L === a.length - 1) {
          A = c[L];
          break;
        }
        if (C > Y && C < a[L + 1]) {
          C = (C - Y) / (a[L + 1] - Y), A = $.interpolate(c[L], c[L + 1], C, e);
          break;
        }
      }
      else S(c) === "function" && (A = c(C));
      k && (g[E] = A);
    }
    return A;
  };
  var W = () => g = {};
  w(t);
  const _ = function(p) {
    const v = $(B(p));
    return u && v[u] ? v[u]() : v;
  };
  return _.classes = function(p) {
    if (p != null) {
      if (S(p) === "array") l = p, o = [p[0], p[p.length - 1]];
      else {
        const v = $.analyze(o);
        p === 0 ? l = [v.min, v.max] : l = $.limits(v, "e", p);
      }
      return _;
    }
    return l;
  }, _.domain = function(p) {
    if (!arguments.length) return s;
    s = p.slice(0), d = p[0], b = p[p.length - 1], a = [];
    const v = c.length;
    if (p.length === v && d !== b) for (let A of Array.from(p)) a.push((A - d) / (b - d));
    else {
      for (let A = 0; A < v; A++) a.push(A / (v - 1));
      if (p.length > 2) {
        const A = p.map((E, L) => L / (p.length - 1)), C = p.map((E) => (E - d) / (b - d));
        C.every((E, L) => A[L] === E) || (O = (E) => {
          if (E <= 0 || E >= 1) return E;
          let L = 0;
          for (; E >= C[L + 1]; ) L++;
          const Y = (E - C[L]) / (C[L + 1] - C[L]);
          return A[L] + Y * (A[L + 1] - A[L]);
        });
      }
    }
    return o = [d, b], _;
  }, _.mode = function(p) {
    return arguments.length ? (e = p, W(), _) : e;
  }, _.range = function(p, v) {
    return w(p), _;
  }, _.out = function(p) {
    return u = p, _;
  }, _.spread = function(p) {
    return arguments.length ? (r = p, _) : r;
  }, _.correctLightness = function(p) {
    return p == null && (p = !0), m = p, W(), m ? j = function(v) {
      const A = B(0, !0).lab()[0], C = B(1, !0).lab()[0], E = A > C;
      let L = B(v, !0).lab()[0];
      const Y = A + (C - A) * v;
      let nt = L - Y, kt = 0, gt = 1, Ct = 20;
      for (; Math.abs(nt) > 0.01 && Ct-- > 0; ) (function() {
        return E && (nt *= -1), nt < 0 ? (kt = v, v += (gt - v) * 0.5) : (gt = v, v += (kt - v) * 0.5), L = B(v, !0).lab()[0], nt = L - Y;
      })();
      return v;
    } : j = (v) => v, _;
  }, _.padding = function(p) {
    return p != null ? (S(p) === "number" && (p = [p, p]), i = p, _) : i;
  }, _.colors = function(p, v) {
    arguments.length < 2 && (v = "hex");
    let A = [];
    if (arguments.length === 0) A = c.slice(0);
    else if (p === 1) A = [_(0.5)];
    else if (p > 1) {
      const C = o[0], E = o[1] - C;
      A = ro(0, p).map((L) => _(C + L / (p - 1) * E));
    } else {
      t = [];
      let C = [];
      if (l && l.length > 2) for (let E = 1, L = l.length, Y = 1 <= L; Y ? E < L : E > L; Y ? E++ : E--) C.push((l[E - 1] + l[E]) * 0.5);
      else C = o;
      A = C.map((E) => _(E));
    }
    return $[v] && (A = A.map((C) => C[v]())), A;
  }, _.cache = function(p) {
    return p != null ? (k = p, _) : k;
  }, _.gamma = function(p) {
    return p != null ? (y = p, _) : y;
  }, _.nodata = function(p) {
    return p != null ? (n = $(p), _) : n;
  }, _;
}
function ro(t, e, n) {
  let r = [], o = t < e, s = e;
  for (let a = t; o ? a < s : a > s; o ? a++ : a--) r.push(a);
  return r;
}
const oo = function(t) {
  let e = [1, 1];
  for (let n = 1; n < t; n++) {
    let r = [1];
    for (let o = 1; o <= e.length; o++) r[o] = (e[o] || 0) + e[o - 1];
    e = r;
  }
  return e;
}, so = function(t) {
  let e, n, r, o;
  if (t = t.map((s) => new h(s)), t.length === 2) [n, r] = t.map((s) => s.lab()), e = function(s) {
    const a = [0, 1, 2].map((i) => n[i] + s * (r[i] - n[i]));
    return new h(a, "lab");
  };
  else if (t.length === 3) [n, r, o] = t.map((s) => s.lab()), e = function(s) {
    const a = [0, 1, 2].map((i) => (1 - s) * (1 - s) * n[i] + 2 * (1 - s) * s * r[i] + s * s * o[i]);
    return new h(a, "lab");
  };
  else if (t.length === 4) {
    let s;
    [n, r, o, s] = t.map((a) => a.lab()), e = function(a) {
      const i = [0, 1, 2].map((l) => (1 - a) * (1 - a) * (1 - a) * n[l] + 3 * (1 - a) * (1 - a) * a * r[l] + 3 * (1 - a) * a * a * o[l] + a * a * a * s[l]);
      return new h(i, "lab");
    };
  } else if (t.length >= 5) {
    let s, a, i;
    s = t.map((l) => l.lab()), i = t.length - 1, a = oo(i), e = function(l) {
      const c = 1 - l, u = [0, 1, 2].map((d) => s.reduce((b, m, g) => b + a[g] * c ** (i - g) * l ** g * m[d], 0));
      return new h(u, "lab");
    };
  } else throw new RangeError("No point in running bezier with only one color.");
  return e;
}, ao = (t) => {
  const e = so(t);
  return e.scale = () => $t(e), e;
}, { round: Ne } = Math;
h.prototype.rgb = function(t = !0) {
  return t === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(Ne);
}, h.prototype.rgba = function(t = !0) {
  return this._rgb.slice(0, 4).map((e, n) => n < 3 ? t === !1 ? e : Ne(e) : e);
};
const io = (...t) => new h(...t, "rgb");
Object.assign($, { rgb: io }), M.format.rgb = (...t) => {
  const e = N(t, "rgba");
  return e[3] === void 0 && (e[3] = 1), e;
}, M.autodetect.push({ p: 3, test: (...t) => {
  if (t = N(t, "rgba"), S(t) === "array" && (t.length === 3 || t.length === 4 && S(t[3]) == "number" && t[3] >= 0 && t[3] <= 1)) return "rgb";
} });
const F = (t, e, n) => {
  if (!F[n]) throw new Error("unknown blend mode " + n);
  return F[n](t, e);
}, tt = (t) => (e, n) => {
  const r = $(n).rgb(), o = $(e).rgb();
  return $.rgb(t(r, o));
}, et = (t) => (e, n) => {
  const r = [];
  return r[0] = t(e[0], n[0]), r[1] = t(e[1], n[1]), r[2] = t(e[2], n[2]), r;
}, lo = (t) => t, co = (t, e) => t * e / 255, fo = (t, e) => t > e ? e : t, uo = (t, e) => t > e ? t : e, po = (t, e) => 255 * (1 - (1 - t / 255) * (1 - e / 255)), ho = (t, e) => e < 128 ? 2 * t * e / 255 : 255 * (1 - 2 * (1 - t / 255) * (1 - e / 255)), bo = (t, e) => 255 * (1 - (1 - e / 255) / (t / 255)), mo = (t, e) => t === 255 ? 255 : (t = 255 * (e / 255) / (1 - t / 255), t > 255 ? 255 : t);
F.normal = tt(et(lo)), F.multiply = tt(et(co)), F.screen = tt(et(po)), F.overlay = tt(et(ho)), F.darken = tt(et(fo)), F.lighten = tt(et(uo)), F.dodge = tt(et(mo)), F.burn = tt(et(bo));
const { pow: go, sin: yo, cos: wo } = Math;
function vo(t = 300, e = -1.5, n = 1, r = 1, o = [0, 1]) {
  let s = 0, a;
  S(o) === "array" ? a = o[1] - o[0] : (a = 0, o = [o, o]);
  const i = function(l) {
    const c = K * ((t + 120) / 360 + e * l), u = go(o[0] + a * l, r), d = (s !== 0 ? n[0] + l * s : n) * u * (1 - u) / 2, b = wo(c), m = yo(c), g = u + d * (-0.14861 * b + 1.78277 * m), k = u + d * (-0.29227 * b - 0.90649 * m), y = u + d * (1.97294 * b);
    return $(ce([g * 255, k * 255, y * 255, 1]));
  };
  return i.start = function(l) {
    return l == null ? t : (t = l, i);
  }, i.rotations = function(l) {
    return l == null ? e : (e = l, i);
  }, i.gamma = function(l) {
    return l == null ? r : (r = l, i);
  }, i.hue = function(l) {
    return l == null ? n : (n = l, S(n) === "array" ? (s = n[1] - n[0], s === 0 && (n = n[1])) : s = 0, i);
  }, i.lightness = function(l) {
    return l == null ? o : (S(l) === "array" ? (o = l, a = l[1] - l[0]) : (o = [l, l], a = 0), i);
  }, i.scale = () => $.scale(i), i.hue(n), i;
}
const ko = "0123456789abcdef", { floor: Co, random: xo } = Math, Lo = (t = xo) => {
  let e = "#";
  for (let n = 0; n < 6; n++) e += ko.charAt(Co(t() * 16));
  return new h(e, "hex");
}, { log: Ae, pow: Mo, floor: No, abs: Ao } = Math;
function an(t, e = null) {
  const n = { min: Number.MAX_VALUE, max: Number.MAX_VALUE * -1, sum: 0, values: [], count: 0 };
  return S(t) === "object" && (t = Object.values(t)), t.forEach((r) => {
    e && S(r) === "object" && (r = r[e]), r != null && !isNaN(r) && (n.values.push(r), n.sum += r, r < n.min && (n.min = r), r > n.max && (n.max = r), n.count += 1);
  }), n.domain = [n.min, n.max], n.limits = (r, o) => ln(n, r, o), n;
}
function ln(t, e = "equal", n = 7) {
  S(t) == "array" && (t = an(t));
  const { min: r, max: o } = t, s = t.values.sort((i, l) => i - l);
  if (n === 1) return [r, o];
  const a = [];
  if (e.substr(0, 1) === "c" && (a.push(r), a.push(o)), e.substr(0, 1) === "e") {
    a.push(r);
    for (let i = 1; i < n; i++) a.push(r + i / n * (o - r));
    a.push(o);
  } else if (e.substr(0, 1) === "l") {
    if (r <= 0) throw new Error("Logarithmic scales are only possible for values > 0");
    const i = Math.LOG10E * Ae(r), l = Math.LOG10E * Ae(o);
    a.push(r);
    for (let c = 1; c < n; c++) a.push(Mo(10, i + c / n * (l - i)));
    a.push(o);
  } else if (e.substr(0, 1) === "q") {
    a.push(r);
    for (let i = 1; i < n; i++) {
      const l = (s.length - 1) * i / n, c = No(l);
      if (c === l) a.push(s[c]);
      else {
        const u = l - c;
        a.push(s[c] * (1 - u) + s[c + 1] * u);
      }
    }
    a.push(o);
  } else if (e.substr(0, 1) === "k") {
    let i;
    const l = s.length, c = new Array(l), u = new Array(n);
    let d = !0, b = 0, m = null;
    m = [], m.push(r);
    for (let y = 1; y < n; y++) m.push(r + y / n * (o - r));
    for (m.push(o); d; ) {
      for (let w = 0; w < n; w++) u[w] = 0;
      for (let w = 0; w < l; w++) {
        const T = s[w];
        let j = Number.MAX_VALUE, O;
        for (let B = 0; B < n; B++) {
          const W = Ao(m[B] - T);
          W < j && (j = W, O = B), u[O]++, c[w] = O;
        }
      }
      const y = new Array(n);
      for (let w = 0; w < n; w++) y[w] = null;
      for (let w = 0; w < l; w++) i = c[w], y[i] === null ? y[i] = s[w] : y[i] += s[w];
      for (let w = 0; w < n; w++) y[w] *= 1 / u[w];
      d = !1;
      for (let w = 0; w < n; w++) if (y[w] !== m[w]) {
        d = !0;
        break;
      }
      m = y, b++, b > 200 && (d = !1);
    }
    const g = {};
    for (let y = 0; y < n; y++) g[y] = [];
    for (let y = 0; y < l; y++) i = c[y], g[i].push(s[y]);
    let k = [];
    for (let y = 0; y < n; y++) k.push(g[y][0]), k.push(g[y][g[y].length - 1]);
    k = k.sort((y, w) => y - w), a.push(k[0]);
    for (let y = 1; y < k.length; y += 2) {
      const w = k[y];
      !isNaN(w) && a.indexOf(w) === -1 && a.push(w);
    }
  }
  return a;
}
const $o = (t, e) => {
  t = new h(t), e = new h(e);
  const n = t.luminance(), r = e.luminance();
  return n > r ? (n + 0.05) / (r + 0.05) : (r + 0.05) / (n + 0.05);
};
const $e = 0.027, So = 5e-4, _o = 0.1, Se = 1.14, Lt = 0.022, _e = 1.414, Eo = (t, e) => {
  t = new h(t), e = new h(e), t.alpha() < 1 && (t = ft(e, t, t.alpha(), "rgb"));
  const n = Ee(...t.rgb()), r = Ee(...e.rgb()), o = n >= Lt ? n : n + Math.pow(Lt - n, _e), s = r >= Lt ? r : r + Math.pow(Lt - r, _e), a = Math.pow(s, 0.56) - Math.pow(o, 0.57), i = Math.pow(s, 0.65) - Math.pow(o, 0.62), l = Math.abs(s - o) < So ? 0 : o < s ? a * Se : i * Se;
  return (Math.abs(l) < _o ? 0 : l > 0 ? l - $e : l + $e) * 100;
};
function Ee(t, e, n) {
  return 0.2126729 * Math.pow(t / 255, 2.4) + 0.7151522 * Math.pow(e / 255, 2.4) + 0.072175 * Math.pow(n / 255, 2.4);
}
const { sqrt: V, pow: R, min: Po, max: jo, atan2: Pe, abs: je, cos: Mt, sin: Oe, exp: Oo, PI: Te } = Math;
function To(t, e, n = 1, r = 1, o = 1) {
  var s = function(Ut) {
    return 360 * Ut / (2 * Te);
  }, a = function(Ut) {
    return 2 * Te * Ut / 360;
  };
  t = new h(t), e = new h(e);
  const [i, l, c] = Array.from(t.lab()), [u, d, b] = Array.from(e.lab()), m = (i + u) / 2, g = V(R(l, 2) + R(c, 2)), k = V(R(d, 2) + R(b, 2)), y = (g + k) / 2, w = 0.5 * (1 - V(R(y, 7) / (R(y, 7) + R(25, 7)))), T = l * (1 + w), j = d * (1 + w), O = V(R(T, 2) + R(c, 2)), B = V(R(j, 2) + R(b, 2)), W = (O + B) / 2, _ = s(Pe(c, T)), p = s(Pe(b, j)), v = _ >= 0 ? _ : _ + 360, A = p >= 0 ? p : p + 360, C = je(v - A) > 180 ? (v + A + 360) / 2 : (v + A) / 2, E = 1 - 0.17 * Mt(a(C - 30)) + 0.24 * Mt(a(2 * C)) + 0.32 * Mt(a(3 * C + 6)) - 0.2 * Mt(a(4 * C - 63));
  let L = A - v;
  L = je(L) <= 180 ? L : A <= v ? L + 360 : L - 360, L = 2 * V(O * B) * Oe(a(L) / 2);
  const Y = u - i, nt = B - O, kt = 1 + 0.015 * R(m - 50, 2) / V(20 + R(m - 50, 2)), gt = 1 + 0.045 * W, Ct = 1 + 0.015 * W * E, Xn = 30 * Oo(-R((C - 275) / 25, 2)), zn = -(2 * V(R(W, 7) / (R(W, 7) + R(25, 7)))) * Oe(2 * a(Xn)), Vn = V(R(Y / (n * kt), 2) + R(nt / (r * gt), 2) + R(L / (o * Ct), 2) + zn * (nt / (r * gt)) * (L / (o * Ct)));
  return jo(0, Po(100, Vn));
}
function Ro(t, e, n = "lab") {
  t = new h(t), e = new h(e);
  const r = t.get(n), o = e.get(n);
  let s = 0;
  for (let a in r) {
    const i = (r[a] || 0) - (o[a] || 0);
    s += i * i;
  }
  return Math.sqrt(s);
}
const Uo = (...t) => {
  try {
    return new h(...t), !0;
  } catch {
    return !1;
  }
}, Io = { cool() {
  return $t([$.hsl(180, 1, 0.9), $.hsl(250, 0.7, 0.4)]);
}, hot() {
  return $t(["#000", "#f00", "#ff0", "#fff"]).mode("rgb");
} }, ne = { OrRd: ["#fff7ec", "#fee8c8", "#fdd49e", "#fdbb84", "#fc8d59", "#ef6548", "#d7301f", "#b30000", "#7f0000"], PuBu: ["#fff7fb", "#ece7f2", "#d0d1e6", "#a6bddb", "#74a9cf", "#3690c0", "#0570b0", "#045a8d", "#023858"], BuPu: ["#f7fcfd", "#e0ecf4", "#bfd3e6", "#9ebcda", "#8c96c6", "#8c6bb1", "#88419d", "#810f7c", "#4d004b"], Oranges: ["#fff5eb", "#fee6ce", "#fdd0a2", "#fdae6b", "#fd8d3c", "#f16913", "#d94801", "#a63603", "#7f2704"], BuGn: ["#f7fcfd", "#e5f5f9", "#ccece6", "#99d8c9", "#66c2a4", "#41ae76", "#238b45", "#006d2c", "#00441b"], YlOrBr: ["#ffffe5", "#fff7bc", "#fee391", "#fec44f", "#fe9929", "#ec7014", "#cc4c02", "#993404", "#662506"], YlGn: ["#ffffe5", "#f7fcb9", "#d9f0a3", "#addd8e", "#78c679", "#41ab5d", "#238443", "#006837", "#004529"], Reds: ["#fff5f0", "#fee0d2", "#fcbba1", "#fc9272", "#fb6a4a", "#ef3b2c", "#cb181d", "#a50f15", "#67000d"], RdPu: ["#fff7f3", "#fde0dd", "#fcc5c0", "#fa9fb5", "#f768a1", "#dd3497", "#ae017e", "#7a0177", "#49006a"], Greens: ["#f7fcf5", "#e5f5e0", "#c7e9c0", "#a1d99b", "#74c476", "#41ab5d", "#238b45", "#006d2c", "#00441b"], YlGnBu: ["#ffffd9", "#edf8b1", "#c7e9b4", "#7fcdbb", "#41b6c4", "#1d91c0", "#225ea8", "#253494", "#081d58"], Purples: ["#fcfbfd", "#efedf5", "#dadaeb", "#bcbddc", "#9e9ac8", "#807dba", "#6a51a3", "#54278f", "#3f007d"], GnBu: ["#f7fcf0", "#e0f3db", "#ccebc5", "#a8ddb5", "#7bccc4", "#4eb3d3", "#2b8cbe", "#0868ac", "#084081"], Greys: ["#ffffff", "#f0f0f0", "#d9d9d9", "#bdbdbd", "#969696", "#737373", "#525252", "#252525", "#000000"], YlOrRd: ["#ffffcc", "#ffeda0", "#fed976", "#feb24c", "#fd8d3c", "#fc4e2a", "#e31a1c", "#bd0026", "#800026"], PuRd: ["#f7f4f9", "#e7e1ef", "#d4b9da", "#c994c7", "#df65b0", "#e7298a", "#ce1256", "#980043", "#67001f"], Blues: ["#f7fbff", "#deebf7", "#c6dbef", "#9ecae1", "#6baed6", "#4292c6", "#2171b5", "#08519c", "#08306b"], PuBuGn: ["#fff7fb", "#ece2f0", "#d0d1e6", "#a6bddb", "#67a9cf", "#3690c0", "#02818a", "#016c59", "#014636"], Viridis: ["#440154", "#482777", "#3f4a8a", "#31678e", "#26838f", "#1f9d8a", "#6cce5a", "#b6de2b", "#fee825"], Spectral: ["#9e0142", "#d53e4f", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#e6f598", "#abdda4", "#66c2a5", "#3288bd", "#5e4fa2"], RdYlGn: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#d9ef8b", "#a6d96a", "#66bd63", "#1a9850", "#006837"], RdBu: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#f7f7f7", "#d1e5f0", "#92c5de", "#4393c3", "#2166ac", "#053061"], PiYG: ["#8e0152", "#c51b7d", "#de77ae", "#f1b6da", "#fde0ef", "#f7f7f7", "#e6f5d0", "#b8e186", "#7fbc41", "#4d9221", "#276419"], PRGn: ["#40004b", "#762a83", "#9970ab", "#c2a5cf", "#e7d4e8", "#f7f7f7", "#d9f0d3", "#a6dba0", "#5aae61", "#1b7837", "#00441b"], RdYlBu: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee090", "#ffffbf", "#e0f3f8", "#abd9e9", "#74add1", "#4575b4", "#313695"], BrBG: ["#543005", "#8c510a", "#bf812d", "#dfc27d", "#f6e8c3", "#f5f5f5", "#c7eae5", "#80cdc1", "#35978f", "#01665e", "#003c30"], RdGy: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#ffffff", "#e0e0e0", "#bababa", "#878787", "#4d4d4d", "#1a1a1a"], PuOr: ["#7f3b08", "#b35806", "#e08214", "#fdb863", "#fee0b6", "#f7f7f7", "#d8daeb", "#b2abd2", "#8073ac", "#542788", "#2d004b"], Set2: ["#66c2a5", "#fc8d62", "#8da0cb", "#e78ac3", "#a6d854", "#ffd92f", "#e5c494", "#b3b3b3"], Accent: ["#7fc97f", "#beaed4", "#fdc086", "#ffff99", "#386cb0", "#f0027f", "#bf5b17", "#666666"], Set1: ["#e41a1c", "#377eb8", "#4daf4a", "#984ea3", "#ff7f00", "#ffff33", "#a65628", "#f781bf", "#999999"], Set3: ["#8dd3c7", "#ffffb3", "#bebada", "#fb8072", "#80b1d3", "#fdb462", "#b3de69", "#fccde5", "#d9d9d9", "#bc80bd", "#ccebc5", "#ffed6f"], Dark2: ["#1b9e77", "#d95f02", "#7570b3", "#e7298a", "#66a61e", "#e6ab02", "#a6761d", "#666666"], Paired: ["#a6cee3", "#1f78b4", "#b2df8a", "#33a02c", "#fb9a99", "#e31a1c", "#fdbf6f", "#ff7f00", "#cab2d6", "#6a3d9a", "#ffff99", "#b15928"], Pastel2: ["#b3e2cd", "#fdcdac", "#cbd5e8", "#f4cae4", "#e6f5c9", "#fff2ae", "#f1e2cc", "#cccccc"], Pastel1: ["#fbb4ae", "#b3cde3", "#ccebc5", "#decbe4", "#fed9a6", "#ffffcc", "#e5d8bd", "#fddaec", "#f2f2f2"] }, cn = Object.keys(ne), Re = new Map(cn.map((t) => [t.toLowerCase(), t])), Bo = typeof Proxy == "function" ? new Proxy(ne, { get(t, e) {
  const n = e.toLowerCase();
  if (Re.has(n)) return t[Re.get(n)];
}, getOwnPropertyNames() {
  return Object.getOwnPropertyNames(cn);
} }) : ne, Go = (...t) => {
  t = N(t, "cmyk");
  const [e, n, r, o] = t, s = t.length > 4 ? t[4] : 1;
  return o === 1 ? [0, 0, 0, s] : [e >= 1 ? 0 : 255 * (1 - e) * (1 - o), n >= 1 ? 0 : 255 * (1 - n) * (1 - o), r >= 1 ? 0 : 255 * (1 - r) * (1 - o), s];
}, { max: Ue } = Math, Yo = (...t) => {
  let [e, n, r] = N(t, "rgb");
  e = e / 255, n = n / 255, r = r / 255;
  const o = 1 - Ue(e, Ue(n, r)), s = o < 1 ? 1 / (1 - o) : 0, a = (1 - e - o) * s, i = (1 - n - o) * s, l = (1 - r - o) * s;
  return [a, i, l, o];
};
h.prototype.cmyk = function() {
  return Yo(this._rgb);
};
const Do = (...t) => new h(...t, "cmyk");
Object.assign($, { cmyk: Do }), M.format.cmyk = Go, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "cmyk"), S(t) === "array" && t.length === 4) return "cmyk";
} });
const Wo = (...t) => {
  const e = N(t, "hsla");
  let n = dt(t) || "lsa";
  return e[0] = Z(e[0] || 0) + "deg", e[1] = Z(e[1] * 100) + "%", e[2] = Z(e[2] * 100) + "%", n === "hsla" || e.length > 3 && e[3] < 1 ? (e[3] = "/ " + (e.length > 3 ? e[3] : 1), n = "hsla") : e.length = 3, `${n.substr(0, 3)}(${e.join(" ")})`;
}, Zo = (...t) => {
  const e = N(t, "lab");
  let n = dt(t) || "lab";
  return e[0] = Z(e[0]) + "%", e[1] = Z(e[1]), e[2] = Z(e[2]), n === "laba" || e.length > 3 && e[3] < 1 ? e[3] = "/ " + (e.length > 3 ? e[3] : 1) : e.length = 3, `lab(${e.join(" ")})`;
}, qo = (...t) => {
  const e = N(t, "lch");
  let n = dt(t) || "lab";
  return e[0] = Z(e[0]) + "%", e[1] = Z(e[1]), e[2] = isNaN(e[2]) ? "none" : Z(e[2]) + "deg", n === "lcha" || e.length > 3 && e[3] < 1 ? e[3] = "/ " + (e.length > 3 ? e[3] : 1) : e.length = 3, `lch(${e.join(" ")})`;
}, Fo = (...t) => {
  const e = N(t, "lab");
  return e[0] = Z(e[0] * 100) + "%", e[1] = Qt(e[1]), e[2] = Qt(e[2]), e.length > 3 && e[3] < 1 ? e[3] = "/ " + (e.length > 3 ? e[3] : 1) : e.length = 3, `oklab(${e.join(" ")})`;
}, fn = (...t) => {
  const [e, n, r, ...o] = N(t, "rgb"), [s, a, i] = he(e, n, r), [l, c, u] = on(s, a, i);
  return [l, c, u, ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
}, Ho = (...t) => {
  const e = N(t, "lch");
  return e[0] = Z(e[0] * 100) + "%", e[1] = Qt(e[1]), e[2] = isNaN(e[2]) ? "none" : Z(e[2]) + "deg", e.length > 3 && e[3] < 1 ? e[3] = "/ " + (e.length > 3 ? e[3] : 1) : e.length = 3, `oklch(${e.join(" ")})`;
}, { round: Ft } = Math, Xo = (...t) => {
  const e = N(t, "rgba");
  let n = dt(t) || "rgb";
  if (n.substr(0, 3) === "hsl") return Wo(sn(e), n);
  if (n.substr(0, 3) === "lab") {
    const r = wt();
    J("d50");
    const o = Zo(ue(e), n);
    return J(r), o;
  }
  if (n.substr(0, 3) === "lch") {
    const r = wt();
    J("d50");
    const o = qo(te(e), n);
    return J(r), o;
  }
  return n.substr(0, 5) === "oklab" ? Fo(he(e)) : n.substr(0, 5) === "oklch" ? Ho(fn(e)) : (e[0] = Ft(e[0]), e[1] = Ft(e[1]), e[2] = Ft(e[2]), (n === "rgba" || e.length > 3 && e[3] < 1) && (e[3] = "/ " + (e.length > 3 ? e[3] : 1), n = "rgba"), `${n.substr(0, 3)}(${e.slice(0, n === "rgb" ? 3 : 4).join(" ")})`);
}, un = (...t) => {
  t = N(t, "lch");
  const [e, n, r, ...o] = t, [s, a, i] = rn(e, n, r), [l, c, u] = pe(s, a, i);
  return [l, c, u, ...o.length > 0 && o[0] < 1 ? [o[0]] : []];
}, Q = /((?:-?\d+)|(?:-?\d+(?:\.\d+)?)%|none)/.source, H = /((?:-?(?:\d+(?:\.\d*)?|\.\d+)%?)|none)/.source, St = /((?:-?(?:\d+(?:\.\d*)?|\.\d+)%)|none)/.source, q = /\s*/.source, ht = /\s+/.source, be = /\s*,\s*/.source, Ot = /((?:-?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?)|none)/.source, bt = /\s*(?:\/\s*((?:[01]|[01]?\.\d+)|\d+(?:\.\d+)?%))?/.source, dn = new RegExp("^rgba?\\(" + q + [Q, Q, Q].join(ht) + bt + "\\)$"), pn = new RegExp("^rgb\\(" + q + [Q, Q, Q].join(be) + q + "\\)$"), hn = new RegExp("^rgba\\(" + q + [Q, Q, Q, H].join(be) + q + "\\)$"), bn = new RegExp("^hsla?\\(" + q + [Ot, St, St].join(ht) + bt + "\\)$"), mn = new RegExp("^hsl?\\(" + q + [Ot, St, St].join(be) + q + "\\)$"), gn = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, yn = new RegExp("^lab\\(" + q + [H, H, H].join(ht) + bt + "\\)$"), wn = new RegExp("^lch\\(" + q + [H, H, Ot].join(ht) + bt + "\\)$"), vn = new RegExp("^oklab\\(" + q + [H, H, H].join(ht) + bt + "\\)$"), kn = new RegExp("^oklch\\(" + q + [H, H, Ot].join(ht) + bt + "\\)$"), { round: Cn } = Math, it = (t) => t.map((e, n) => n <= 2 ? rt(Cn(e), 0, 255) : e), U = (t, e = 0, n = 100, r = !1) => (typeof t == "string" && t.endsWith("%") && (t = parseFloat(t.substring(0, t.length - 1)) / 100, r ? t = e + (t + 1) * 0.5 * (n - e) : t = e + t * (n - e)), +t), D = (t, e) => t === "none" ? e : t, re = (t) => {
  if (t = t.toLowerCase().trim(), t === "transparent") return [0, 0, 0, 0];
  let e;
  if (M.format.named) try {
    return M.format.named(t);
  } catch {
  }
  if ((e = t.match(dn)) || (e = t.match(pn))) {
    let n = e.slice(1, 4);
    for (let o = 0; o < 3; o++) n[o] = +U(D(n[o], 0), 0, 255);
    n = it(n);
    const r = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return n[3] = r, n;
  }
  if (e = t.match(hn)) {
    const n = e.slice(1, 5);
    for (let r = 0; r < 4; r++) n[r] = +U(n[r], 0, 255);
    return n;
  }
  if ((e = t.match(bn)) || (e = t.match(mn))) {
    const n = e.slice(1, 4);
    n[0] = +D(n[0].replace("deg", ""), 0), n[1] = +U(D(n[1], 0), 0, 100) * 0.01, n[2] = +U(D(n[2], 0), 0, 100) * 0.01;
    const r = it(ee(n)), o = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return r[3] = o, r;
  }
  if (e = t.match(gn)) {
    const n = e.slice(1, 4);
    n[1] *= 0.01, n[2] *= 0.01;
    const r = ee(n);
    for (let o = 0; o < 3; o++) r[o] = Cn(r[o]);
    return r[3] = +e[4], r;
  }
  if (e = t.match(yn)) {
    const n = e.slice(1, 4);
    n[0] = U(D(n[0], 0), 0, 100), n[1] = U(D(n[1], 0), -125, 125, !0), n[2] = U(D(n[2], 0), -125, 125, !0);
    const r = wt();
    J("d50");
    const o = it(fe(n));
    J(r);
    const s = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return o[3] = s, o;
  }
  if (e = t.match(wn)) {
    const n = e.slice(1, 4);
    n[0] = U(n[0], 0, 100), n[1] = U(D(n[1], 0), 0, 150, !1), n[2] = +D(n[2].replace("deg", ""), 0);
    const r = wt();
    J("d50");
    const o = it(de(n));
    J(r);
    const s = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return o[3] = s, o;
  }
  if (e = t.match(vn)) {
    const n = e.slice(1, 4);
    n[0] = U(D(n[0], 0), 0, 1), n[1] = U(D(n[1], 0), -0.4, 0.4, !0), n[2] = U(D(n[2], 0), -0.4, 0.4, !0);
    const r = it(pe(n)), o = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return r[3] = o, r;
  }
  if (e = t.match(kn)) {
    const n = e.slice(1, 4);
    n[0] = U(D(n[0], 0), 0, 1), n[1] = U(D(n[1], 0), 0, 0.4, !1), n[2] = +D(n[2].replace("deg", ""), 0);
    const r = it(un(n)), o = e[4] !== void 0 ? +U(e[4], 0, 1) : 1;
    return r[3] = o, r;
  }
};
re.test = (t) => dn.test(t) || bn.test(t) || yn.test(t) || wn.test(t) || vn.test(t) || kn.test(t) || pn.test(t) || hn.test(t) || mn.test(t) || gn.test(t) || t === "transparent", h.prototype.css = function(t) {
  return Xo(this._rgb, t);
};
const zo = (...t) => new h(...t, "css");
$.css = zo, M.format.css = re, M.autodetect.push({ p: 5, test: (t, ...e) => {
  if (!e.length && S(t) === "string" && re.test(t)) return "css";
} }), M.format.gl = (...t) => {
  const e = N(t, "rgba");
  return e[0] *= 255, e[1] *= 255, e[2] *= 255, e;
};
const Vo = (...t) => new h(...t, "gl");
$.gl = Vo, h.prototype.gl = function() {
  const t = this._rgb;
  return [t[0] / 255, t[1] / 255, t[2] / 255, t[3]];
}, h.prototype.hex = function(t) {
  return tn(this._rgb, t);
};
const Ko = (...t) => new h(...t, "hex");
$.hex = Ko, M.format.hex = Qe, M.autodetect.push({ p: 4, test: (t, ...e) => {
  if (!e.length && S(t) === "string" && [3, 4, 5, 6, 7, 8, 9].indexOf(t.length) >= 0) return "hex";
} });
const { log: Nt } = Math, xn = (t) => {
  const e = t / 100;
  let n, r, o;
  return e < 66 ? (n = 255, r = e < 6 ? 0 : -155.25485562709179 - 0.44596950469579133 * (r = e - 2) + 104.49216199393888 * Nt(r), o = e < 20 ? 0 : -254.76935184120902 + 0.8274096064007395 * (o = e - 10) + 115.67994401066147 * Nt(o)) : (n = 351.97690566805693 + 0.114206453784165 * (n = e - 55) - 40.25366309332127 * Nt(n), r = 325.4494125711974 + 0.07943456536662342 * (r = e - 50) - 28.0852963507957 * Nt(r), o = 255), [n, r, o, 1];
}, { round: Jo } = Math, Qo = (...t) => {
  const e = N(t, "rgb"), n = e[0], r = e[2];
  let o = 1e3, s = 4e4;
  const a = 0.4;
  let i;
  for (; s - o > a; ) {
    i = (s + o) * 0.5;
    const l = xn(i);
    l[2] / l[0] >= r / n ? s = i : o = i;
  }
  return Jo(i);
};
h.prototype.temp = h.prototype.kelvin = h.prototype.temperature = function() {
  return Qo(this._rgb);
};
const Ht = (...t) => new h(...t, "temp");
Object.assign($, { temp: Ht, kelvin: Ht, temperature: Ht }), M.format.temp = M.format.kelvin = M.format.temperature = xn, h.prototype.oklch = function() {
  return fn(this._rgb);
};
const ts = (...t) => new h(...t, "oklch");
Object.assign($, { oklch: ts }), M.format.oklch = un, M.autodetect.push({ p: 2, test: (...t) => {
  if (t = N(t, "oklch"), S(t) === "array" && t.length === 3) return "oklch";
} }), Object.assign($, { analyze: an, average: to, bezier: ao, blend: F, brewer: Bo, Color: h, colors: lt, contrast: $o, contrastAPCA: Eo, cubehelix: vo, deltaE: To, distance: Ro, input: M, interpolate: ft, limits: ln, mix: ft, random: Lo, scale: $t, scales: Io, valid: Uo });
function vt(t = "viridis") {
  const e = t.endsWith("_r"), n = e ? t.slice(0, -2) : t;
  try {
    const r = $.scale(n).colors(256);
    return e ? r.reverse() : r;
  } catch {
    return $.scale("viridis").colors(256);
  }
}
const es = 2e4;
function me(t) {
  return t.replace(/\/+$/, "");
}
function ns(t) {
  return t.toUpperCase().replace(/[^A-Z0-9]/g, "").endsWith("CRS84") ? "EPSG:4326" : t;
}
function rs(t) {
  const e = /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(t);
  if (!e) return null;
  const n = (o) => o ? Number(o) : 0, r = { years: n(e[1]), months: n(e[2]), weeks: n(e[3]), days: n(e[4]), hours: n(e[5]), minutes: n(e[6]), seconds: n(e[7]) };
  return Object.values(r).every((o) => o === 0) ? null : r;
}
function os(t, e) {
  const n = new Date(t.getTime());
  return e.years && n.setUTCFullYear(n.getUTCFullYear() + e.years), e.months && n.setUTCMonth(n.getUTCMonth() + e.months), (e.weeks || e.days) && n.setUTCDate(n.getUTCDate() + e.weeks * 7 + e.days), e.hours && n.setUTCHours(n.getUTCHours() + e.hours), e.minutes && n.setUTCMinutes(n.getUTCMinutes() + e.minutes), e.seconds && n.setUTCSeconds(n.getUTCSeconds() + e.seconds), n;
}
function ss(t, e, n) {
  const r = rs(n), o = new Date(t), s = new Date(e);
  if (!r || Number.isNaN(o.getTime()) || Number.isNaN(s.getTime())) return [];
  const a = r.hours > 0 || r.minutes > 0 || r.seconds > 0, i = [];
  let l = o;
  for (; l.getTime() <= s.getTime() && i.length < es; ) {
    i.push(a ? l.toISOString().slice(0, 16).replace("T", " ") : l.toISOString().slice(0, 10));
    const c = os(l, r);
    if (c.getTime() <= l.getTime()) break;
    l = c;
  }
  return i;
}
function as(t) {
  return Object.entries(t).filter(([, e]) => {
    const n = e;
    return n.type !== "spatial" && n.type !== "bands" && (Array.isArray(n.values) || n.extent);
  }).map(([e]) => e);
}
function is(t) {
  const e = t["ogs:control"];
  return e === "slider" || e === "dropdown" ? e : t.type === "temporal" || typeof t.step == "number" ? "slider" : "dropdown";
}
function ls(t, e) {
  return e.type === "temporal" ? "Time step" : t === "dayofyear" ? "Day of year" : t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, " ");
}
function cs(t) {
  if (Array.isArray(t.values)) return t.values;
  const e = t.extent;
  return Array.isArray(e) && e.length === 2 && t.step != null ? ss(String(e[0]), String(e[1]), String(t.step)) : [];
}
const fs = { PT1H: "Hourly", P1D: "Daily", P7D: "Weekly", P1M: "Monthly", P3M: "Seasonal", P1Y: "Yearly" };
function us(t) {
  for (const e of Object.values(t)) {
    const n = e;
    if (n.type === "temporal" && typeof n.step == "string" && n.step) return fs[n.step] ?? n.step;
  }
  return null;
}
async function ds(t) {
  try {
    const e = await fetch(`${me(t)}/extent`);
    if (!e.ok) return null;
    const n = await e.json(), r = n.bbox;
    return !Array.isArray(r) || r.length !== 4 || !r.every((o) => typeof o == "number") ? null : { name: typeof n.name == "string" && n.name ? n.name : null, bbox: [r[0], r[1], r[2], r[3]] };
  } catch {
    return null;
  }
}
const ps = { rasters: "raster", vectors: "vector", tables: "table" };
function Ie(t, e) {
  return (Array.isArray(t.links) ? t.links : []).filter((n) => n.rel === "child" && typeof n.href == "string").map((n) => ({ href: new URL(n.href, e).toString(), title: typeof n.title == "string" && n.title ? n.title : null }));
}
function hs(t) {
  const e = me(new URL(t).pathname).split("/");
  return e[e.length - 1] === "collection.json" && e.pop(), decodeURIComponent(e.pop() ?? "");
}
async function bs(t) {
  const e = `${me(t)}/stac/catalog.json`, n = await fetch(e);
  if (!n.ok) throw new Error(`STAC catalog fetch failed (HTTP ${n.status})`);
  return (await Promise.all(Ie(await n.json(), e).map(async (r) => {
    const o = await fetch(r.href);
    if (!o.ok) return [];
    const s = await o.json(), a = ps[String(s.id)];
    return a ? Ie(s, r.href).map((i) => {
      const l = hs(i.href);
      return { id: l, title: i.title ?? l, href: i.href, kind: a };
    }) : [];
  }))).flat().filter((r) => r.id.length > 0);
}
const ms = { fillColor: "#0066cc", fillOpacity: 0.15, strokeColor: "#1e3a5f", strokeWidth: 1 };
function gs(t) {
  const e = { ...ms }, n = Array.isArray(t?.layers) ? t.layers : [], r = n.find((s) => s.type === "fill")?.paint ?? {}, o = n.find((s) => s.type === "line")?.paint ?? {};
  return typeof r["fill-color"] == "string" && (e.fillColor = r["fill-color"]), typeof r["fill-opacity"] == "number" && (e.fillOpacity = r["fill-opacity"]), typeof o["line-color"] == "string" && (e.strokeColor = o["line-color"]), typeof o["line-width"] == "number" && (e.strokeWidth = o["line-width"]), e;
}
async function Ln(t) {
  const e = t.assets?.style?.href;
  if (typeof e != "string" || !e) return null;
  try {
    const n = await fetch(e);
    return n.ok ? await n.json() : null;
  } catch {
    return null;
  }
}
function Mn(t, e = null) {
  const n = (Array.isArray(t.links) ? t.links : []).find((u) => u.rel === "pmtiles" && typeof u.href == "string"), r = t.assets?.tiles?.href ?? n?.href;
  if (typeof r != "string" || !r) throw new Error("No PMTiles asset found in this feature collection");
  const o = n?.["pmtiles:layers"], s = Array.isArray(o) && o.length > 0 && o.every((u) => typeof u == "string") ? o : ["features"], a = t.extent?.spatial?.bbox?.[0], i = Array.isArray(a) && a.length === 4 && a.every((u) => typeof u == "number") ? [a[0], a[1], a[2], a[3]] : null, l = typeof t["table:row_count"] == "number" ? t["table:row_count"] : null, c = Object.values(e?.sources ?? {}).find((u) => typeof u?.attribution == "string")?.attribution ?? null;
  return { id: String(t.id), title: Nn(t), pmtilesHref: r, sourceLayers: s, style: gs(e), bbox: i, featureCount: l, attribution: c };
}
async function mt(t) {
  const e = await fetch(t);
  if (!e.ok) throw new Error(`Collection fetch failed (HTTP ${e.status}): ${t}`);
  const n = await e.json(), r = (s) => typeof s?.href == "string" ? { ...s, href: new URL(s.href, t).toString() } : s, o = n.assets ?? {};
  return { ...n, assets: Object.fromEntries(Object.entries(o).map(([s, a]) => [s, r(a)])), links: Array.isArray(n.links) ? n.links.map(r) : [] };
}
function Nn(t) {
  return typeof t.title == "string" && t.title ? t.title : String(t.id);
}
function ys(t) {
  const e = t.renders?.default ?? {}, n = t.assets?.icechunk;
  if (!n?.href) throw new Error("This dataset has no Icechunk repository in the catalog.");
  const r = Array.isArray(e.rescale?.[0]) ? e.rescale[0] : [0, 100], o = e.colormap_name ?? "viridis", s = e.nodata ?? null, a = e["ogs:variable"] ?? Object.keys(t["cube:variables"] ?? {})[0] ?? "data", i = t["cube:dimensions"] ?? {}, l = as(i).map((k) => {
    const y = i[k], w = cs(y), T = is(y), j = w.length, O = T === "slider" ? Math.max(0, j - 1) : 0;
    return { key: k, label: ls(k, y), control: T, steps: w, count: j, index: O, isTemporal: y.type === "temporal" };
  }).filter((k) => k.count >= 1), c = ns(t["proj:code"] ?? "EPSG:4326"), u = t["proj:bbox"], d = Array.isArray(u) && u.length === 4 && u.every((k) => typeof k == "number") ? [u[0], u[1], u[2], u[3]] : null, b = t["cube:variables"]?.[a]?.unit ?? "", m = (Array.isArray(t.keywords) ? t.keywords : []).find((k) => k !== "zarr" && k !== "stac" && k !== a && k !== t.id) ?? null, g = us(i);
  return { datasetId: t.id, title: Nn(t), icechunkHref: n.href, variable: a, clim: r, colormapName: o, fillValue: s, crs: c, bounds: d, units: b, source: m, temporalResolution: g, dims: l };
}
function ge(t, e) {
  return e.flatMap((n) => ["fill", "line", "circle"].map((r) => `${t}-${encodeURIComponent(n).replaceAll("%", "_")}-${r}`));
}
const Be = 0.8, ws = "#ffffff";
class vs {
  constructor(e, n) {
    this.app = e, this.id = n;
  }
  app;
  id;
  fill = "#999999";
  circle = "#999999";
  opacity = 1;
  nativeIds = [];
  listening = !1;
  draw(e, n, r) {
    this.remove(), this.nativeIds = ge(this.id, e.sourceLayers), this.app.registerExternalNativeLayer?.({ id: this.id, name: n, type: "pmtiles", sourceId: this.id, source: { url: e.pmtilesHref, sourceLayers: e.sourceLayers, tileType: "vector", type: "vector" }, sourcePath: e.pmtilesHref, nativeLayerIds: this.nativeIds, style: { fillColor: "#999999", fillOpacity: Be, strokeColor: ws, strokeWidth: 0.5 }, ...r ? { beforeId: r } : {}, metadata: { sourceKind: "pmtiles-url", sourceLayers: e.sourceLayers, tileType: "vector", pickable: !0, ...e.attribution ? { attribution: e.attribution } : {} }, paintMode: "plugin", paintBridge: { setOpacity: (s) => {
      this.opacity = s, this.apply();
    } } });
    const o = this.app.getMap?.();
    o?.on && !this.listening && (o.on("styledata", this.apply), this.listening = !0), this.apply();
  }
  setColours(e, n) {
    this.fill = e, this.circle = n, this.apply();
  }
  remove() {
    const e = this.app.getMap?.();
    this.listening && (e?.off?.("styledata", this.apply), this.listening = !1), this.nativeIds.length && this.app.unregisterExternalNativeLayer?.(this.id), this.nativeIds = [];
  }
  apply = () => {
    const e = this.app.getMap?.();
    if (e?.setPaintProperty) for (const n of this.nativeIds) e.getLayer(n) && (n.endsWith("-fill") ? (this.set(n, "fill-color", this.fill), this.set(n, "fill-opacity", Be * this.opacity)) : n.endsWith("-circle") ? (this.set(n, "circle-color", this.circle), this.set(n, "circle-opacity", this.opacity)) : n.endsWith("-line") && this.set(n, "line-opacity", this.opacity));
  };
  set(e, n, r) {
    const o = this.app.getMap?.();
    o?.setPaintProperty && JSON.stringify(o.getPaintProperty?.(e, n)) !== JSON.stringify(r) && o.setPaintProperty(e, n, r);
  }
}
const ks = /* @__PURE__ */ new Set(["collection_id", "collection_version", "feature_id", "period_start", "dataset_id"]), Cs = /* @__PURE__ */ new Set(["feature_id", "collection_id", "period_start", "unit"]);
function An(t) {
  const e = { values: [], choices: [] }, n = Array.isArray(t["table:columns"]) ? t["table:columns"] : [];
  for (const r of n) {
    const o = r["ogs:represents"];
    if (o === "value") e.values.push(r.name);
    else if (o && Cs.has(o)) {
      const s = o;
      e[s] ??= r.name;
    }
    r["ogs:key"] && !ks.has(o ?? "") && e.choices.push(r.name);
  }
  return e;
}
function $n(t) {
  return !!(t.feature_id && t.collection_id && t.period_start && t.values.length);
}
function xs(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = r[e.period_start ?? ""] ?? null;
    o !== null && !n.has(o) && n.set(o, String(r.period ?? o));
  }
  return [...n].sort(([r], [o]) => String(r) < String(o) ? -1 : String(r) > String(o) ? 1 : 0).map(([r, o]) => ({ start: r, label: o }));
}
function Ls(t, e) {
  return e.choices.map((n) => ({ column: n, values: [...new Set(t.map((r) => r[n] ?? null))] })).filter((n) => n.values.length > 1);
}
function Ms(t, e) {
  return [...new Set(t.map((n) => n[e.collection_id ?? ""] ?? null))].filter((n) => n !== null);
}
function Sn(t, e, n) {
  return t[e.collection_id ?? ""] === n.collection && t[n.value] != null && Object.entries(n.choices).every(([r, o]) => (t[r] ?? null) === o);
}
function Ns(t, e, n) {
  const r = /* @__PURE__ */ new Map();
  for (const o of t) o[e.period_start ?? ""] === n.period && Sn(o, e, n) && r.set(String(o[e.feature_id ?? ""]), Number(o[n.value]));
  return r;
}
function As(t, e, n) {
  let r = 1 / 0, o = -1 / 0;
  for (const s of t) if (Sn(s, e, n)) {
    const a = Number(s[n.value]);
    r = Math.min(r, a), o = Math.max(o, a);
  }
  return r <= o ? [r, o] : null;
}
function Ge(t, e, n, r) {
  if (e.size === 0) return r;
  const o = [...e].flatMap(([s, a]) => [s, n(a)]);
  return ["match", ["to-string", ["get", t]], ...o, r];
}
function $s(t, e, n, r) {
  const o = (Array.isArray(t["table:columns"]) ? t["table:columns"] : []).find((a) => a.name === r)?.unit;
  if (o) return String(o);
  const s = n.unit ? e.find((a) => a[n.unit ?? ""] != null && a[r] != null) : void 0;
  return s ? String(s[n.unit ?? ""]) : "";
}
function Ss(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) for (const r of Object.values(n.assets ?? {})) {
    const o = Array.isArray(r?.["classification:classes"]) ? r["classification:classes"] : [];
    for (const s of o) e.set(String(s.value), s.title ?? s.description ?? s.name ?? String(s.value));
  }
  return e;
}
function _s(t) {
  const e = (Array.isArray(t["table:columns"]) ? t["table:columns"] : []).find((n) => n["ogs:represents"] === "feature_id" && n["ogs:key"]);
  return typeof e?.name == "string" ? e.name : null;
}
function Es(t) {
  const e = t.renders?.default ?? {};
  if (e.colormap && typeof e.colormap == "object") {
    const n = Object.values(e.colormap).filter((r) => typeof r == "string");
    if (n.length) return n;
  }
  return vt(typeof e.colormap_name == "string" ? e.colormap_name : "viridis");
}
function Ps(t, [e, n]) {
  const r = $.scale(t).domain(e === n ? [e, e + 1] : [e, n]);
  return (o) => r(o).hex();
}
async function js(t, e) {
  const n = await fetch(`${t.replace(/\/+$/, "")}/tables/${encodeURIComponent(e)}/rows`);
  if (!n.ok) throw new Error(`Failed to load the table's rows (HTTP ${n.status})`);
  const r = await n.json();
  return Array.isArray(r.items) ? r.items : [];
}
const _n = "open-geo-service", Xt = "ocs-panel", Ye = "ocsUrl", De = "dataset", We = "features", zt = "https://geoservice.dhis2.org/nepal", f = { ocsUrl: "", collections: [], instanceExtent: null, datasetId: null, spec: null, table: null, selector: {}, nativeLayerId: null, temporalDetach: null, style: { colormapName: "viridis", clim: [0, 100], opacity: 1 }, vectors: /* @__PURE__ */ new Map() }, Os = ["viridis", "turbo", "magma", "plasma", "inferno", "cividis", "RdBu_r", "RdYlBu_r", "Spectral_r", "Blues", "Reds", "Greens", "YlGnBu", "YlOrRd"];
function x(t, e, n) {
  const r = document.createElement(t);
  return e && (r.className = e), n != null && (r.textContent = n), r;
}
function Ze(t, e) {
  const n = x("button", "ocs-btn", t);
  return n.type = "button", n.addEventListener("click", e), n;
}
let P = null;
function I(t, e = !1) {
  P && (P.status.textContent = t, P.status.classList.toggle("ocs-error", e));
}
function En(t) {
  return `OCS: ${t.title}`;
}
function Pn(t) {
  return { variable: t.variable, selector: { ...f.selector }, clim: f.style.clim, colormap: vt(f.style.colormapName), opacity: f.style.opacity, icechunk: { branch: "main" }, ...t.crs ? { crs: t.crs } : {}, ...t.bounds ? { bounds: t.bounds } : {}, ...oe() ? { beforeLayerId: oe() } : {} };
}
function oe() {
  const t = [...f.vectors.keys()].map(ot);
  if (t.length === 0) return;
  const e = f.app?.getLayers?.();
  return e ? e.find((n) => t.includes(n)) ?? t[0] : t[0];
}
function Ts(t) {
  const e = f.app?.getLayers?.();
  if (!e) return !0;
  const n = e.indexOf(t);
  return [...f.vectors.keys()].some((r) => {
    const o = e.indexOf(ot(r));
    return o >= 0 && n > o;
  });
}
function ut() {
  f.temporalDetach && (f.temporalDetach(), f.temporalDetach = null), f.nativeLayerId && f.app?.removeLayer?.(f.nativeLayerId), f.nativeLayerId = null;
}
function se() {
  f.nativeLayerId && f.app?.setZarrLayerSelector?.(f.nativeLayerId, { ...f.selector });
}
function Rs(t) {
  return new Date(String(t).replace(" ", "T")).getTime();
}
function jn(t, e) {
  const n = e.getTime();
  let r = -1, o = 1 / 0;
  for (let s = 0; s < t.length; s++) {
    const a = Rs(t[s]);
    if (Number.isNaN(a)) continue;
    const i = Math.abs(a - n);
    i < o && (o = i, r = s);
  }
  return r;
}
function Us(t) {
  switch (t) {
    case "Hourly":
      return "hour";
    case "Daily":
    case "Weekly":
      return "day";
    case "Monthly":
    case "Seasonal":
      return "month";
    case "Yearly":
      return "year";
    default:
      return;
  }
}
function On(t, e) {
  const n = f.app;
  if (!n?.registerTemporalLayer) return;
  const r = t.dims.find((a) => a.isTemporal && a.count > 1);
  if (!r) {
    n.unregisterTemporalLayer?.(e);
    return;
  }
  const o = r.steps.map((a) => String(a).replace(" ", "T")), s = Us(t.temporalResolution);
  f.temporalDetach = n.registerTemporalLayer(e, { dimension: r.key, getTimeValues: () => o, setTime: (a) => {
    const i = jn(r.steps, a);
    i < 0 || (f.selector[r.key] = i, se());
  }, ...s ? { granularity: s, displayUnits: [s] } : {} }, { bind: !0 });
}
let qe;
function Fe() {
  window.clearTimeout(qe), qe = window.setTimeout(() => {
    Is();
  }, 200);
}
async function Is() {
  const t = f.app, e = f.spec;
  !t?.addZarrLayer || !e || (ut(), f.nativeLayerId = await t.addZarrLayer(En(e), e.icechunkHref, Pn(e)), On(e, f.nativeLayerId), ye(f.nativeLayerId));
}
async function Bs(t, e, n = () => !0) {
  const r = f.app, o = r?.getMap?.();
  if (!r || !o) return I("GeoLibre map is not available.", !0), !1;
  if (!r.addZarrLayer) return I("Climate datasets need GeoLibre 3.13 or later.", !0), !1;
  ut(), f.selector = {};
  for (const s of t.dims) f.selector[s.key] = s.index;
  return f.nativeLayerId = await r.addZarrLayer(En(t), t.icechunkHref, Pn(t)), n() ? (On(t, f.nativeLayerId), ye(f.nativeLayerId), e && r.fitBounds && ve() && r.fitBounds(e), !0) : (ut(), !1);
}
function ot(t) {
  return `ocs-features-${t}`;
}
const ct = /* @__PURE__ */ new Map();
let Gs = 0;
async function ae(t) {
  const e = f.app;
  if (!e?.registerExternalNativeLayer) return I("This GeoLibre version cannot add vector layers from a plugin.", !0), !1;
  const n = ++Gs;
  ct.set(t, n);
  const r = f.ocsUrl, o = () => ct.get(t) === n && f.ocsUrl === r;
  I(`Loading ${t}…`);
  try {
    const s = await mt(Tt(t)), a = { ...Mn(s, await Ln(s)), id: t };
    return o() ? (ct.delete(t), Tn(a), f.vectors.set(t, a), !f.spec && !f.table && a.bbox && e.fitBounds && ve() && e.fitBounds(a.bbox), I(""), !0) : (I(""), !1);
  } catch (s) {
    return o() && (ct.delete(t), I(`Failed to load ${t}: ${s.message}`, !0)), !1;
  }
}
function Tn(t, e = { ...t.style, fillOpacity: 0 }, n) {
  const r = f.app;
  if (!r?.registerExternalNativeLayer) return;
  const o = ot(t.id);
  r.registerExternalNativeLayer({ id: o, name: `OCS: ${t.title}`, type: "pmtiles", sourceId: o, source: { url: t.pmtilesHref, sourceLayers: t.sourceLayers, tileType: "vector", type: "vector" }, sourcePath: t.pmtilesHref, nativeLayerIds: ge(o, t.sourceLayers), style: { ...e }, ...n != null ? { opacity: n } : {}, metadata: { sourceKind: "pmtiles-url", sourceLayers: t.sourceLayers, tileType: "vector", pickable: !0, datasetId: t.id, ocsUrl: f.ocsUrl, pluginId: _n, ...t.attribution ? { attribution: t.attribution } : {} } });
}
function ye(t) {
  f.vectors.size === 0 || !t || Ts(t) && Ys();
}
function Ys() {
  for (const t of f.vectors.values()) {
    const e = Ds(t), n = f.app?.listLayers?.().find((r) => r.id === ot(t.id))?.opacity;
    f.app?.unregisterExternalNativeLayer?.(ot(t.id)), Tn(t, e, n);
  }
}
function Ds(t) {
  const e = { ...t.style, fillOpacity: 0 }, n = f.app?.getMap?.(), [r, o] = ge(ot(t.id), t.sourceLayers);
  if (!n?.getPaintProperty || !r || !o) return e;
  const s = (u, d) => {
    try {
      return n.getLayer(u) ? n.getPaintProperty?.(u, d) : void 0;
    } catch {
      return;
    }
  }, a = s(r, "fill-color"), i = s(r, "fill-opacity"), l = s(o, "line-color"), c = s(o, "line-width");
  return typeof a == "string" && (e.fillColor = a), typeof i == "number" && (e.fillOpacity = i), typeof l == "string" && (e.strokeColor = l), typeof c == "number" && (e.strokeWidth = c), e;
}
function we(t) {
  ct.delete(t), f.vectors.delete(t) && f.app?.unregisterExternalNativeLayer?.(ot(t));
}
function He(t) {
  for (const e of [...f.vectors.keys()]) t.includes(e) || we(e);
}
function Rn() {
  ct.clear();
  for (const t of [...f.vectors.keys()]) we(t);
}
function Ws() {
  const t = f.app?.getMap?.()?.getBounds?.();
  if (!t) return null;
  const [[e, n], [r, o]] = t.toArray();
  return [e, n, r, o];
}
function Zs(t, e) {
  return t[0] <= e[2] && t[2] >= e[0] && t[1] <= e[3] && t[3] >= e[1];
}
const qs = 2.5;
function ve() {
  const t = f.instanceExtent;
  if (!t) return !0;
  const e = Ws();
  if (!e || !Zs(e, t.bbox)) return !0;
  const n = t.bbox[2] - t.bbox[0], r = t.bbox[3] - t.bbox[1];
  return n <= 0 || r <= 0 ? !1 : Math.min((e[2] - e[0]) / n, (e[3] - e[1]) / r) > qs;
}
function Un(t, e) {
  for (const n of t) {
    const r = e[n.key];
    typeof r == "number" && Number.isInteger(r) && r >= 0 && r < n.count && (n.index = r);
  }
}
function In(t) {
  for (const e of t) e.isTemporal && (e.index = 0);
}
function Bn(t) {
  return f.collections.find((e) => e.id === String(t))?.title ?? String(t ?? "");
}
function Tt(t) {
  const e = f.collections.find((n) => n.id === t);
  if (!e) throw new Error(`'${t}' is not in this instance's catalog`);
  return e.href;
}
let X = 0;
async function ie(t, e) {
  if (!f.ocsUrl) return;
  if (f.collections.find((r) => r.id === t)?.kind === "table") return Ks(t, e);
  const n = ++X;
  I(`Loading ${t}…`);
  try {
    const r = await mt(Tt(t));
    if (n !== X) return;
    const o = ys(r);
    e ? Un(o.dims, e) : f.app?.registerTemporalLayer && In(o.dims);
    const s = r.extent?.spatial?.bbox?.[0] ?? null;
    if (Rt(), f.datasetId = t, f.spec = o, f.style = { colormapName: o.colormapName, clim: o.clim, opacity: 1 }, !await Bs(o, s, () => n === X)) return;
    Fn(o), P?.datasetSection.classList.remove("ocs-hidden"), I("");
  } catch (r) {
    n === X && I(`Failed to load ${t}: ${r.message}`, !0);
  }
}
function Gn() {
  X++, ut(), Rt(), f.datasetId = null, f.spec = null, f.selector = {}, P?.datasetSection.classList.add("ocs-hidden"), P && (P.collectionSelect.value = "");
}
async function Fs(t) {
  const e = await Promise.all(t.map(async (n) => {
    if (n.kind !== "table") return !0;
    try {
      return $n(An(await mt(n.href)));
    } catch {
      return !1;
    }
  }));
  return t.filter((n, r) => e[r]);
}
async function yt(t) {
  const e = t.trim();
  if (e !== f.ocsUrl && (Rn(), Gn()), f.ocsUrl = e, !f.ocsUrl) {
    I("Enter an Open Geo Service URL.", !0);
    return;
  }
  I("Connecting…");
  try {
    const [n, r] = await Promise.all([bs(f.ocsUrl), ds(f.ocsUrl)]), o = await Fs(n);
    f.collections = o, f.instanceExtent = r, Zn(), _t(), r && f.app?.fitBounds && f.app.fitBounds(r.bbox);
    const s = r?.name ? `${r.name} — ` : "", a = (u) => o.filter((d) => d.kind === u).length, i = a("table"), l = a("vector"), c = [`${a("raster")} datasets`, ...i ? [`${i} tables`] : [], ...l ? [`${l} boundary layers`] : []];
    I(o.length ? `${s}${c.join(", ")}` : `${s}no published datasets`);
  } catch (n) {
    I(`Could not reach ${f.ocsUrl}/stac/catalog.json: ${n.message}`, !0);
  }
}
const ke = "ocs-table", Hs = "rgba(0, 0, 0, 0)", Xs = "#999999";
async function zs(t) {
  const e = Array.isArray(t.links) ? t.links : [];
  return (await Promise.all(e.filter((n) => n.rel === "derived_from" && typeof n.href == "string").map((n) => mt(n.href).catch(() => null)))).filter((n) => !!(n?.["cube:dimensions"] && n["cube:variables"]));
}
function Yn(t) {
  return t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, " ");
}
function Vs(t) {
  if (t) {
    if (/^\d{4}$/.test(t)) return "year";
    if (/^\d{4}-\d{2}$/.test(t)) return "month";
    if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return "day";
  }
}
function Vt(t, e, n) {
  return { key: t, label: e, control: "dropdown", steps: n, count: n.length, index: 0, isTemporal: !1 };
}
async function Ks(t, e) {
  const n = f.app;
  if (!n?.registerExternalNativeLayer || !n.getMap?.()) {
    I("GeoLibre map is not available.", !0);
    return;
  }
  const r = ++X;
  I(`Loading ${t}…`);
  try {
    const o = await mt(Tt(t)), s = An(o);
    if (!$n(s)) throw new Error("its rows do not each name a feature, a period and a value, so it cannot be drawn on a map");
    const [a, i] = await Promise.all([js(f.ocsUrl, t), zs(o).then(Ss)]);
    if (r !== X) return;
    const l = xs(a, s), c = Ms(a, s);
    if (!l.length || !c.length) throw new Error("the table has no rows to draw yet");
    const u = Ls(a, s), d = [{ key: "period", label: "Period", control: "slider", steps: l.map((g) => g.label), count: l.length, index: l.length - 1, isTemporal: !0 }, ...c.length > 1 ? [Vt("collection", "Feature collection", c.map(Bn))] : [], ...s.values.length > 1 ? [Vt("value", "Value", s.values)] : [], ...u.map((g) => Vt(`choice:${g.column}`, Yn(g.column), g.values.map((k) => k === null ? "(none)" : i.get(String(k)) ?? k)))];
    e ? Un(d, e) : n.registerTemporalLayer && In(d), ut(), Rt(), f.spec = null, f.datasetId = t;
    const b = f.collections.find((g) => g.id === t)?.title ?? t, m = { id: t, title: b, collection: o, rows: a, meanings: s, periods: l, collections: c, choices: u, dims: d, colours: Es(o), layer: new vs(n, ke), drawn: null, legend: null };
    if (f.table = m, f.selector = Object.fromEntries(d.map((g) => [g.key, g.index])), !await Wn(m, () => r === X && f.table === m)) return;
    Js(m), Ce(m), P?.datasetSection.classList.remove("ocs-hidden"), I("");
  } catch (o) {
    r === X && I(`Failed to load ${t}: ${o.message}`, !0);
  }
}
function Dn(t) {
  const e = (n) => t.dims.find((r) => r.key === n)?.index ?? 0;
  return { period: t.periods[e("period")]?.start ?? null, collection: t.collections[e("collection")] ?? null, value: t.meanings.values[e("value")] ?? "", choices: Object.fromEntries(t.choices.map((n) => [n.column, n.values[e(`choice:${n.column}`)] ?? null])) };
}
async function Wn(t, e = () => f.table === t) {
  const n = Dn(t);
  if (n.collection !== t.drawn?.collection) {
    const i = String(n.collection);
    if (!f.collections.some((d) => d.kind === "vector" && d.id === i)) throw new Error(`the feature collection "${i}" this table reports on is not published`);
    const l = await mt(Tt(i)), c = _s(l);
    if (!c) throw new Error(`the feature collection "${i}" does not say which property identifies a feature`);
    const u = Mn(l, await Ln(l));
    if (!e()) return !1;
    t.layer.draw(u, `OCS: ${t.title}`, oe()), ye(ke), !t.drawn && u.bbox && f.app?.fitBounds && ve() && f.app.fitBounds(u.bbox), t.drawn = { collection: n.collection, idProperty: c };
  }
  const r = t.drawn?.idProperty ?? "", o = Ns(t.rows, t.meanings, n), s = As(t.rows, t.meanings, n) ?? [0, 1], a = Ps(t.colours, s);
  return t.layer.setColours(Ge(r, o, a, Hs), Ge(r, o, a, Xs)), t.legend = { range: s, units: $s(t.collection, t.rows, t.meanings, n.value) }, !0;
}
function le(t) {
  f.selector = Object.fromEntries(t.dims.map((e) => [e.key, e.index])), Wn(t).then((e) => {
    !e || f.table !== t || (Ce(t), I(""));
  }).catch((e) => {
    f.table === t && (t.layer.remove(), t.drawn = null, I(`Cannot draw this selection: ${e.message}`, !0));
  });
}
function Js(t) {
  const e = f.app, n = t.dims.find((s) => s.key === "period");
  if (!e?.registerTemporalLayer || !n || n.count < 2) return;
  const r = t.periods.map((s) => String(s.start)), o = Vs(t.periods[0]?.label);
  f.temporalDetach = e.registerTemporalLayer(ke, { dimension: "period", getTimeValues: () => r, setTime: (s) => {
    const a = jn(r, s);
    a < 0 || a === n.index || f.table !== t || (n.index = a, le(t));
  }, ...o ? { granularity: o, displayUnits: [o] } : {} }, { bind: !0 });
}
function Rt() {
  const t = f.table;
  t && (f.temporalDetach && (f.temporalDetach(), f.temporalDetach = null), t.layer.remove(), f.table = null);
}
function Ce(t) {
  const e = Dn(t);
  qn([...e.value === "value" ? [] : [["Value", Yn(e.value)]], ["Units", t.legend?.units ?? ""], ["Feature collection", Bn(e.collection)], ["Periods", `${t.periods[0]?.label} – ${t.periods[t.periods.length - 1]?.label}`]]), Hn(t.dims, (n, r, o) => {
    window.clearTimeout(Et), o ? Et = window.setTimeout(() => le(t), 120) : le(t);
  }), t.legend && Pt(t.colours, t.legend.range, t.legend.units), P?.styleControls.replaceChildren();
}
function Zn() {
  if (!P) return;
  const t = P.collectionSelect;
  t.replaceChildren();
  const e = x("option", void 0, "Select a dataset…");
  e.value = "", t.appendChild(e);
  const n = f.collections.filter((s) => s.kind === "raster"), r = f.collections.filter((s) => s.kind === "table"), o = r.length ? [["Rasters", n], ["Tables", r]] : [[null, n]];
  for (const [s, a] of o) {
    if (a.length === 0) continue;
    const i = s ? x("optgroup") : t;
    s && (i.label = s);
    for (const l of a) {
      const c = x("option", void 0, l.title);
      c.value = l.id, i.appendChild(c);
    }
    i !== t && t.appendChild(i);
  }
  t.value = f.datasetId ?? "", t.disabled = n.length + r.length === 0;
}
function _t() {
  if (!P) return;
  const t = P.vectors;
  t.replaceChildren();
  const e = f.collections.filter((n) => n.kind === "vector");
  if (t.classList.toggle("ocs-hidden", e.length === 0), e.length !== 0) {
    t.appendChild(x("span", "ocs-field-label", "Vector data"));
    for (const n of e) {
      const r = x("label", "ocs-check"), o = x("input");
      o.type = "checkbox", o.checked = f.vectors.has(n.id), o.addEventListener("change", () => {
        o.checked ? ae(n.id).then((s) => {
          s || (o.checked = !1);
        }) : we(n.id);
      }), r.appendChild(o), r.appendChild(x("span", void 0, n.title)), t.appendChild(r);
    }
  }
}
function qn(t) {
  if (P) {
    P.meta.replaceChildren();
    for (const [e, n] of t) {
      const r = x("div", "ocs-meta-row");
      r.appendChild(x("span", "ocs-meta-label", e)), r.appendChild(x("span", "ocs-meta-value", n || "—")), P.meta.appendChild(r);
    }
  }
}
function Fn(t) {
  qn([["Variable", t.variable], ["Units", t.units], ...t.temporalResolution ? [["Period type", t.temporalResolution]] : [], ["CRS", t.crs], ...t.source ? [["Source", t.source]] : []]), Hn(t.dims, (e, n, r) => {
    if (f.selector[e.key] = n, !r) return se();
    window.clearTimeout(Et), Et = window.setTimeout(se, 120);
  }), Pt(vt(f.style.colormapName), f.style.clim, t.units), Qs(t);
}
let Et;
function Kt(t, e) {
  const n = t.steps[e];
  return n == null ? String(e) : String(n);
}
function Hn(t, e) {
  if (!P) return;
  P.dims.replaceChildren();
  const n = t.filter((r) => r.count > 1 && !(r.isTemporal && f.temporalDetach != null));
  P.dims.classList.toggle("ocs-hidden", n.length === 0);
  for (const r of n) {
    const o = x("div", "ocs-dim"), s = x("div", "ocs-dim-header");
    s.appendChild(x("span", "ocs-dim-label", r.label));
    const a = x("span", "ocs-dim-value", Kt(r, r.index));
    if (s.appendChild(a), o.appendChild(s), r.control === "slider") {
      const i = x("input", "ocs-slider");
      i.type = "range", i.min = "0", i.max = String(r.count - 1), i.step = "1", i.value = String(r.index), i.addEventListener("input", () => {
        const l = Number(i.value);
        r.index = l, a.textContent = Kt(r, l), e(r, l, !0);
      }), o.appendChild(i);
    } else {
      const i = x("select", "ocs-select");
      r.steps.forEach((l, c) => {
        const u = x("option", void 0, String(l));
        u.value = String(c), i.appendChild(u);
      }), i.value = String(r.index), i.addEventListener("change", () => {
        const l = Number(i.value);
        r.index = l, a.textContent = Kt(r, l), e(r, l, !1);
      }), o.appendChild(i);
    }
    P.dims.appendChild(o);
  }
}
const Xe = new Intl.NumberFormat(void 0, { maximumSignificantDigits: 4 }).format;
function Pt(t, e, n) {
  if (!P) return;
  P.legend.replaceChildren();
  const r = x("div", "ocs-legend-bar");
  r.style.background = `linear-gradient(to right, ${t.join(",")})`;
  const o = x("div", "ocs-legend-scale");
  o.appendChild(x("span", void 0, Xe(e[0]))), o.appendChild(x("span", void 0, n || "")), o.appendChild(x("span", void 0, Xe(e[1]))), P.legend.appendChild(r), P.legend.appendChild(o);
}
function Qs(t) {
  if (!P) return;
  const e = P.styleControls;
  e.replaceChildren();
  const n = x("div", "ocs-row");
  n.appendChild(x("label", "ocs-field-label", "Colormap"));
  const r = x("select", "ocs-select");
  for (const c of [f.style.colormapName, ...Os.filter((u) => u !== f.style.colormapName)]) {
    const u = x("option", void 0, c);
    u.value = c, r.appendChild(u);
  }
  r.value = f.style.colormapName, r.addEventListener("change", () => {
    f.style.colormapName = r.value, Fe(), Pt(vt(f.style.colormapName), f.style.clim, t.units);
  }), n.appendChild(r), e.appendChild(n);
  const o = x("div", "ocs-row");
  o.appendChild(x("label", "ocs-field-label", "Range (min / max)"));
  const s = x("div", "ocs-clim"), a = x("input", "ocs-input");
  a.type = "number", a.value = String(f.style.clim[0]);
  const i = x("input", "ocs-input");
  i.type = "number", i.value = String(f.style.clim[1]);
  const l = () => {
    const c = Number(a.value), u = Number(i.value);
    Number.isFinite(c) && Number.isFinite(u) && c < u && (f.style.clim = [c, u], Fe(), Pt(vt(f.style.colormapName), f.style.clim, t.units));
  };
  a.addEventListener("change", l), i.addEventListener("change", l), s.appendChild(a), s.appendChild(i), o.appendChild(s), e.appendChild(o);
}
function ta(t) {
  t.replaceChildren();
  const e = x("div", "ocs-panel"), n = x("div", "ocs-row"), r = x("input", "ocs-input");
  r.type = "text", r.placeholder = "https://my-climate-service.org", r.value = f.ocsUrl, r.addEventListener("keydown", (g) => {
    g.key === "Enter" && yt(r.value);
  }), n.appendChild(x("label", "ocs-field-label", "Open Geo Service URL")), n.appendChild(r);
  const o = x("div", "ocs-actions");
  o.appendChild(Ze("Connect", () => {
    yt(r.value);
  }));
  const s = Ze("Try Nepal demo", () => {
    r.value = zt, yt(zt);
  });
  s.classList.add("ocs-btn-secondary"), s.title = zt, o.appendChild(s), n.appendChild(o), e.appendChild(n);
  const a = x("div", "ocs-status");
  e.appendChild(a);
  const i = x("select", "ocs-select");
  i.disabled = !0, i.setAttribute("aria-label", "Climate dataset"), i.addEventListener("change", () => {
    i.value ? ie(i.value) : Gn();
  }), e.appendChild(i);
  const l = x("div", "ocs-dataset ocs-hidden"), c = x("div", "ocs-meta"), u = x("div", "ocs-dims ocs-hidden"), d = x("div", "ocs-legend"), b = x("div", "ocs-style");
  l.append(c, u, d, b), e.appendChild(l);
  const m = x("div", "ocs-vectors ocs-hidden");
  return e.appendChild(m), t.appendChild(e), P = { datasetSection: l, status: a, collectionSelect: i, meta: c, dims: u, legend: d, styleControls: b, vectors: m }, f.collections.length && (Zn(), _t()), f.spec && Fn(f.spec), f.table && Ce(f.table), l.classList.toggle("ocs-hidden", f.spec == null && f.table == null), () => {
    P = null;
  };
}
let Jt;
const ea = { id: _n, name: "Open Geo Service", version: "0.4.0", urlParameterNames: [Ye, De, We], activate(t) {
  f.app = t, Jt = t.registerRightPanel?.({ id: Xt, title: "Open Geo Service", dock: "right-of-layers", defaultWidth: 320, render: (e) => ta(e) }), t.openRightPanel?.(Xt);
}, deactivate(t) {
  X++, ut(), Rt(), Rn(), Jt?.(), Jt = void 0, t.unregisterRightPanel?.(Xt), P = null, f.app = void 0;
}, async handleUrlParameters(t, e) {
  f.app = t;
  const n = e.get(Ye), r = e.get(De), o = (e.get(We) ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (n) {
    await yt(n), r && await ie(r), He(o);
    for (const s of o) await ae(s);
    _t();
  }
}, getProjectState() {
  return { ocsUrl: f.ocsUrl, datasetId: f.datasetId, selector: f.selector, features: [...f.vectors.keys()] };
}, applyProjectState(t, e) {
  f.app = t;
  const n = e ?? {};
  if (typeof n.ocsUrl == "string" && n.ocsUrl) {
    const r = n.selector && typeof n.selector == "object" ? n.selector : void 0, o = Array.isArray(n.features) ? n.features.filter((s) => typeof s == "string") : [];
    yt(n.ocsUrl).then(async () => {
      n.datasetId && await ie(n.datasetId, r), He(o);
      for (const s of o) await ae(s);
      _t();
    });
  }
} };
export {
  ea as default,
  ea as plugin
};
//# sourceMappingURL=index.js.map
