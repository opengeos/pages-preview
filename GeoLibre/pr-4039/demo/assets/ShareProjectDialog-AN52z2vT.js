import{o as ct}from"./rolldown-runtime-BOZwL7Z0.js";import{Un as Yt,rt as Gt}from"./src-CKtZMaCC.js";import{a as Xt}from"./vector-layer-sync-Czxr2dvv.js";import{Bt as Ht,It as qt,O as Wt,Vt as Kt}from"./datum-shift-D4mdp3Ba.js";import{k as Zt}from"./vector-loader-B13rpZue.js";import{a as Jt}from"./three-d-tiles-CrZxAmc_.js";import{J as se,K as Ve,T as J,Y as N,d as dt,f as ut,m as pt,p as ht,u as mt,w as R}from"./context-Be9geVaH.js";import{t as Qt}from"./circle-check-CTTQhKnS.js";import{t as Te}from"./copy-QO6gOdUx.js";import{t as fe}from"./external-link-BaxRkDYU.js";import{U as ft,l as gt,n as xt}from"./SettingsDialog-BzOs7B0Z.js";import{t as Q}from"./loader-circle-CX3lYqiV.js";import{i as er,n as tr,r as rr,t as bt}from"./log-in-D-R8ijgg.js";import{t as Ue}from"./share-2-u6wA6oDs.js";import{t as ar}from"./trash-DI_5cVsS.js";import{t as yt}from"./triangle-exclamation-point-CFBQo7uT.js";import{t as sr}from"./react-DpVz-kin.js";import{n as Oe}from"./useTranslation-CbQqklcO.js";import{_ as nr}from"./useDesktopSettings-BHiGksMh.js";import{t as ie}from"./open-external-DoMyAtNX.js";import{b as ir,g as lr,p as or,s as vt,t as wt,v as cr,x as jt}from"./share-oauth-BYn7480_.js";import{_ as dr,c as ur,d as pr,m as hr,o as mr,p as fr,s as gr,u as St,y as xr}from"./share-fetch-BdFtuJK6.js";import{t as kt}from"./fetch-error-CDE3z9rh.js";import{t as br}from"./download-DGlp5JRH.js";import{O as yr}from"./tauri-io-Cck5KRZ_.js";import{t as vr}from"./jsx-runtime-Bvb06gZY.js";import{_ as wr,b as jr,d as Sr,r as kr,u as Nr}from"./share-gallery-C38y4hgG.js";var d=ct(sr(),1),ge={local:5,credentialed:4,missing:3,blocked:2,unchecked:1,reachable:0};function Be(e){return typeof e=="string"&&e.trim()!==""}function De(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Ar(e){return typeof e=="string"?e.trim()!=="":Array.isArray(e)?e.length>0:De(e)?Object.keys(e).length>0:e!=null}function xe(e,a=0){if(a>=12)return!1;if(Array.isArray(e))return e.some(s=>xe(s,a+1));if(!De(e))return!1;for(const[s,l]of Object.entries(e))if(qt(s)&&Ar(l)||xe(l,a+1))return!0;return!1}function Er(e){return/\{[a-z0-9_-]+(?::[a-z0-9_-]+)?\}/i.test(e)}function Cr(e){const a=e.replace(/\{([a-z0-9_-]+(?::[a-z0-9_-]+)?)\}/gi,(l,r)=>{const c=r.toLowerCase();if(c==="z"||c==="x"||c==="y"||c==="-y")return"0";const i=/^date:(.+)$/i.exec(r)?.[1];return i?i.replace(/YYYY/g,"2000").replace(/YY/g,"00").replace(/MM/g,"01").replace(/DD/g,"01").replace(/HH/g,"00").replace(/mm/g,"00").replace(/ss/g,"00"):"0"});let s;try{s=new URL(a)}catch{return null}return s.protocol!=="http:"&&s.protocol!=="https:"?null:s.toString()}function _e(e){const a=e.trim();if(a===""||a.startsWith("data:")||/^\/broker\/[A-Za-z0-9_-]+(?:\/|$|[?#])/.test(a))return null;if(a.startsWith("blob:"))return{status:"local",reason:"local-file",probeUrl:null};if(a.startsWith("file://")||/^[\\/]{2}/.test(a)||Yt(a))return{status:"local",reason:"local-file",probeUrl:null};if(!/^https?:\/\//i.test(a))return null;let s;try{s=new URL(a)}catch{return null}return Zt(s.hostname)?{status:"local",reason:"private-host",probeUrl:null}:Kt(a)!==a?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:Jt(a)?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:{status:"unchecked",reason:"ok",probeUrl:Cr(a)}}function Lr(e){const a=e.source??{},s=e.metadata??{},l=[],r=(i,u)=>{Be(u)&&l.push({field:i,url:u.trim()})};r("source.url",a.url),r("source.data",a.data),r("source.baseUrl",a.baseUrl),r("source.arcgisQueryUrl",a.arcgisQueryUrl),Array.isArray(a.tiles)&&a.tiles.forEach((i,u)=>r(`source.tiles[${u}]`,i)),Array.isArray(a.urls)&&a.urls.forEach((i,u)=>r(`source.urls[${u}]`,i)),r("metadata.originalUrl",s.originalUrl),r("metadata.tileUrl",s.tileUrl),r("metadata.localFilePath",s.localFilePath),r("metadata.localBytesUrl",s.localBytesUrl),r("layer.sourcePath",e.sourcePath);const c=new Set;return l.filter(i=>c.has(i.url)?!1:(c.add(i.url),!0))}function $r(e,a){if(a?.has(e.id)||e.geojson||e.datasetId||e.geoarrow||(e.metadata??{}).embeddedGeoJSON)return!0;const s=(e.source??{}).data;return De(s)||Array.isArray(s)}function Nt(e){const a=[];for(const s of e.layers){const l=$r(s,e.embeddedLayerIds),r=Lr(s);if(l)continue;if(r.length===0){a.push({layerId:s.id,label:s.name,field:"source",url:"",probeUrl:null,status:"local",reason:"no-source"});continue}const c=xe(s.source)||xe(s.metadata);for(const i of r){let u=_e(i.url);u&&(u.status==="local"&&(i.field==="metadata.localFilePath"||i.field==="metadata.localBytesUrl")&&(u={...u,reason:"local-file"}),a.push({layerId:s.id,label:s.name,field:i.field,url:i.url,...c&&u.status==="unchecked"?{probeUrl:null,status:"credentialed",reason:"credential-stripped"}:u}))}}if(Be(e.basemapStyleUrl)){const s=_e(e.basemapStyleUrl);s&&a.push({layerId:null,label:"",field:"basemapStyleUrl",url:e.basemapStyleUrl.trim(),...s})}for(const[s,l]of(e.pluginManifestUrls??[]).entries()){if(!Be(l)||!/^https?:\/\//i.test(l))continue;const r=_e(l);r&&a.push({layerId:null,label:"",field:`plugins.manifestUrls[${s}]`,url:l.trim(),...r})}return a}var Pr=new Set([400,403,405,501]);function Ye(e,a){const s=gt(a);return s==="cap-reached"?{status:"credentialed",reason:"broker-cap-reached"}:s==="expired"||s==="revoked"||s==="origin-denied"?{status:"credentialed",reason:"broker-unavailable"}:e===401||e===403||e===407?{status:"credentialed",reason:"auth-required"}:e===404||e===410?{status:"missing",reason:"not-found"}:e>=500||e===429?{status:"unchecked",reason:"ok"}:{status:"reachable",reason:"ok"}}async function Fr(e,a,s,l){const r=AbortSignal.timeout(s),c=l?AbortSignal.any([l,r]):r,i=async u=>a(e,{method:u,credentials:"omit",cache:"no-store",redirect:"follow",...u==="GET"?{headers:{Range:"bytes=0-0"}}:{},signal:c});try{const u=await i("HEAD"),f=u.headers?.get("x-geolibre-broker-status")??null,m=gt(f);if(m==="cap-reached"||m==="expired"||m==="revoked"||m==="origin-denied"||!Pr.has(u.status))return Ye(u.status,f);try{const w=await i("GET");return Ye(w.status,w.headers?.get("x-geolibre-broker-status")??null)}catch(w){const j=kt(w);return j.kind==="abort"?{status:"unchecked",reason:"aborted"}:j.kind==="timeout"?{status:"unchecked",reason:"timeout"}:Ye(u.status,f)}}catch(u){const f=kt(u);return f.kind==="abort"?{status:"unchecked",reason:"aborted"}:f.kind==="timeout"?{status:"unchecked",reason:"timeout"}:f.kind==="network"?{status:"blocked",reason:"cors"}:{status:"unchecked",reason:"ok"}}}async function Mr(e,a={}){const s=a.fetchImpl??globalThis.fetch,l=a.timeoutMs??6e3,r=a.maxProbes??16,c=new Set;for(const m of e)m.status!=="unchecked"||!m.probeUrl||c.add(m.probeUrl);const i=[...c].slice(0,r),u=c.size>i.length,f=new Map;if(typeof s=="function"){const m=await Promise.all(i.map(w=>Fr(w,s,l,a.signal)));i.forEach((w,j)=>f.set(w,m[j]))}return{refs:e.map(m=>{if(m.status!=="unchecked"||!m.probeUrl)return m;const w=f.get(m.probeUrl);return w?w.status==="missing"&&Er(m.url)?{...m,status:"reachable",reason:"ok"}:{...m,...w}:{...m,reason:"probe-budget"}}),probeCount:f.size,truncated:u}}function At(e){const a=new Map;for(const s of e){const l=s.layerId??`${s.field}:${s.url}`,r=a.get(l),c={layerId:s.layerId,label:s.label,field:s.field,status:s.status,reason:s.reason,url:s.url};(!r||ge[c.status]>ge[r.status])&&a.set(l,c)}return[...a.values()]}function Et(e){return e.status==="local"&&e.reason!=="private-host"}function zr(e){return At(Nt(e).filter(Et))}async function Ir(e,a={}){const{refs:s,probeCount:l,truncated:r}=await Mr(Nt(e),a),c=At(s);return{items:c,problems:c.filter(i=>i.status!=="reachable").sort((i,u)=>ge[u.status]-ge[i.status]),probeCount:l,truncated:r}}function Rr(e,a={}){const s=Ht(e).project,l=s.appParameters??[],r=s.widgets??[],c=s.storymap?.chapters??[],i=c.length>0&&r.length>0?"story-dashboard":r.length>0?"split":l.length>0?"sidebar":"kiosk";return{version:1,title:a.title?.trim()||s.name||"GeoLibre Map App",subtitle:a.subtitle?.trim()||"",layout:a.layout??i,theme:a.theme??"system",allowLayerToggle:a.allowLayerToggle??!0,allowExport:a.allowExport??!1,showLegend:a.showLegend??!0,parameters:l,widgets:r,storyChapters:c,...a.shareUrl?{shareUrl:a.shareUrl}:{},projectSnapshot:s}}function g(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Vr(e){return JSON.stringify(e).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function Ct(e){if(!e)return null;try{const a=new URL(e);if((a.protocol==="https:"||a.protocol==="http:")&&!a.username&&!a.password)return a.toString()}catch{}return null}var Tr=Ct,Ur=`(function(){
  var specEl = document.getElementById("geolibre-app-spec");
  if (!specEl) return;
  var spec;
  try { spec = JSON.parse(specEl.textContent || "{}"); } catch (e) { return; }
  var project = spec.project;
  var svg = document.getElementById("geolibre-map-svg");
  if (!project || !svg) return;

  var SVG_NS = "http://www.w3.org/2000/svg";
  var layers = Array.isArray(project.layers) ? project.layers : [];
  var layerVisible = Object.create(null);
  for (var i = 0; i < layers.length; i++) {
    layerVisible[layers[i].id || ("layer-" + i)] = layers[i].visible !== false;
  }

  var safeColor = function(c, fallback) {
    if (typeof c === "string" && /^#[0-9a-fA-F]{3,8}$/.test(c.trim())) return c.trim();
    return fallback;
  };

  var mercX = function(lng) { return (Math.max(-180, Math.min(180, lng)) + 180) / 360; };
  var mercY = function(lat) {
    var clamped = Math.max(-85.0511, Math.min(85.0511, lat));
    var rad = clamped * Math.PI / 180;
    return (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2;
  };

  var viewState = {
    centerLng: (project.mapView && Array.isArray(project.mapView.center) && isFinite(project.mapView.center[0])) ? project.mapView.center[0] : 0,
    centerLat: (project.mapView && Array.isArray(project.mapView.center) && isFinite(project.mapView.center[1])) ? project.mapView.center[1] : 20,
    zoom: (project.mapView && isFinite(project.mapView.zoom)) ? project.mapView.zoom : 2,
    filterText: ""
  };

  var computeDataBounds = function() {
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    var visit = function(pos) {
      if (!Array.isArray(pos) || pos.length < 2) return;
      var lng = Number(pos[0]), lat = Number(pos[1]);
      if (!isFinite(lng) || !isFinite(lat)) return;
      var x = mercX(lng), y = mercY(lat);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };
    var walk = function(geom) {
      if (!geom) return;
      var t = geom.type, c = geom.coordinates;
      if (t === "Point") visit(c);
      else if (t === "MultiPoint" || t === "LineString") (c || []).forEach(visit);
      else if (t === "MultiLineString" || t === "Polygon") (c || []).forEach(function(r){ (r || []).forEach(visit); });
      else if (t === "MultiPolygon") (c || []).forEach(function(p){ (p || []).forEach(function(r){ (r || []).forEach(visit); }); });
      else if (t === "GeometryCollection") (geom.geometries || []).forEach(walk);
    };
    layers.forEach(function(l) {
      var fc = l.geojson;
      if (fc && Array.isArray(fc.features)) fc.features.forEach(function(f){ walk(f && f.geometry); });
    });
    if (!isFinite(minX)) return null;
    return { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
  };

  var initialBounds = computeDataBounds();
  var fitData = function() {
    if (!initialBounds) {
      viewState.centerLng = (project.mapView && project.mapView.center && project.mapView.center[0]) || 0;
      viewState.centerLat = (project.mapView && project.mapView.center && project.mapView.center[1]) || 20;
      viewState.zoom = (project.mapView && project.mapView.zoom) || 2;
      render();
      return;
    }
    var cx = (initialBounds.minX + initialBounds.maxX) / 2;
    var cy = (initialBounds.minY + initialBounds.maxY) / 2;
    viewState.centerLng = cx * 360 - 180;
    var n = Math.PI - 2 * Math.PI * cy;
    viewState.centerLat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    var span = Math.max(initialBounds.maxX - initialBounds.minX, initialBounds.maxY - initialBounds.minY, 1e-4);
    viewState.zoom = Math.max(1, Math.min(16, Math.log2(0.75 / span)));
    render();
  };

  var popupEl = document.getElementById("geolibre-feature-popup");
  var statusEl = document.getElementById("geolibre-map-status");

  var showFeaturePopup = function(layerName, props) {
    if (!popupEl) return;
    while (popupEl.firstChild) popupEl.removeChild(popupEl.firstChild);
    var head = document.createElement("div");
    head.className = "gl-popup-head";
    var title = document.createElement("strong");
    title.textContent = layerName;
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "gl-btn-icon";
    closeBtn.textContent = "x";
    closeBtn.setAttribute("aria-label", "Close popup");
    closeBtn.addEventListener("click", function(){ popupEl.hidden = true; });
    head.appendChild(title);
    head.appendChild(closeBtn);
    popupEl.appendChild(head);

    var table = document.createElement("dl");
    table.className = "gl-popup-props";
    var keys = props ? Object.keys(props) : [];
    if (keys.length === 0) {
      var empty = document.createElement("p");
      empty.className = "gl-widget-meta";
      empty.textContent = "No attributes";
      popupEl.appendChild(empty);
    } else {
      keys.slice(0, 14).forEach(function(k) {
        var dt = document.createElement("dt");
        dt.textContent = k;
        var dd = document.createElement("dd");
        var v = props[k];
        dd.textContent = (v === null || v === undefined) ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
        table.appendChild(dt);
        table.appendChild(dd);
      });
      popupEl.appendChild(table);
    }
    popupEl.hidden = false;
  };

  var paramDefs = Array.isArray(spec.parameters) ? spec.parameters : [];
  var paramValues = Object.create(null);
  for (var pi = 0; pi < paramDefs.length; pi++) {
    if (paramDefs[pi] && paramDefs[pi].id) {
      paramValues[paramDefs[pi].id] = paramDefs[pi].value !== undefined ? paramDefs[pi].value : paramDefs[pi].defaultValue;
    }
  }

  var findMatchingProp = function(props, pid) {
    if (Object.prototype.hasOwnProperty.call(props, pid)) return props[pid];
    var lower = String(pid).toLowerCase();
    var keys = Object.keys(props);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === lower) return props[keys[i]];
    }
    return undefined;
  };

  var evalFilterExpr = function(expr, props) {
    if (!Array.isArray(expr) || expr.length === 0) return true;
    var op = expr[0];
    var resolveArg = function(arg) {
      if (Array.isArray(arg)) {
        if (arg[0] === "get" && typeof arg[1] === "string") return props ? props[arg[1]] : undefined;
        if (arg[0] === "literal") return arg[1];
        return evalFilterExpr(arg, props);
      }
      return arg;
    };
    if (op === "all") {
      for (var i = 1; i < expr.length; i++) if (!evalFilterExpr(expr[i], props)) return false;
      return true;
    }
    if (op === "any") {
      for (var j = 1; j < expr.length; j++) if (evalFilterExpr(expr[j], props)) return true;
      return false;
    }
    if (op === "!") return !evalFilterExpr(expr[1], props);
    if (op === "has") return Boolean(props && Object.prototype.hasOwnProperty.call(props, String(expr[1])) && props[String(expr[1])] !== undefined && props[String(expr[1])] !== null);
    if (op === "!has") return !(props && Object.prototype.hasOwnProperty.call(props, String(expr[1])) && props[String(expr[1])] !== undefined && props[String(expr[1])] !== null);
    var lhs = resolveArg(expr[1]);
    var rhs = resolveArg(expr[2]);
    if (op === "==") return lhs === rhs;
    if (op === "!=") return lhs !== rhs;
    if (op === "<") return Number(lhs) < Number(rhs);
    if (op === "<=") return Number(lhs) <= Number(rhs);
    if (op === ">") return Number(lhs) > Number(rhs);
    if (op === ">=") return Number(lhs) >= Number(rhs);
    if (op === "in") {
      if (Array.isArray(rhs)) return rhs.indexOf(lhs) !== -1;
      if (typeof rhs === "string") return rhs.indexOf(String(lhs)) !== -1;
      return expr.slice(2).indexOf(lhs) !== -1;
    }
    return true;
  };

  var matchesParams = function(feature) {
    if (paramDefs.length === 0) return true;
    var props = feature && feature.properties;
    if (!props) return true;
    for (var i = 0; i < paramDefs.length; i++) {
      var p = paramDefs[i];
      if (!p || !p.id) continue;
      var propVal = findMatchingProp(props, p.id);
      if (propVal === undefined) continue;
      var activeVal = paramValues[p.id];
      if (p.type === "number") {
        var threshold = Number(activeVal);
        var numericProp = Number(propVal);
        if (isFinite(threshold) && isFinite(numericProp) && numericProp < threshold) return false;
      } else if (p.type === "boolean") {
        if (Boolean(propVal) !== Boolean(activeVal)) return false;
      } else if (p.type === "date-range" && Array.isArray(activeVal)) {
        var s = String(propVal).slice(0, 10);
        if (activeVal[0] && s < String(activeVal[0])) return false;
        if (activeVal[1] && s > String(activeVal[1])) return false;
      } else if (p.type !== "aoi" && activeVal !== null && activeVal !== undefined && String(activeVal).trim() !== "") {
        var target = String(activeVal).trim().toLowerCase();
        var actual = String(propVal).toLowerCase();
        if (p.type === "select" ? actual !== target : actual.indexOf(target) === -1) return false;
      }
    }
    return true;
  };

  var matchesFilter = function(feature, query, layerFilter) {
    if (layerFilter && !evalFilterExpr(layerFilter, feature && feature.properties)) return false;
    if (!matchesParams(feature)) return false;
    if (!query) return true;
    var props = feature && feature.properties;
    if (!props) return false;
    var keys = Object.keys(props);
    for (var i = 0; i < keys.length; i++) {
      var val = props[keys[i]];
      if (val !== null && val !== undefined && String(val).toLowerCase().indexOf(query) !== -1) {
        return true;
      }
    }
    return false;
  };

  var render = function() {
    var rect = svg.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 800));
    var h = Math.max(240, Math.round(rect.height || 500));
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var scale = Math.pow(2, viewState.zoom) * Math.min(w, h) * 0.5;
    var cx = mercX(viewState.centerLng);
    var cy = mercY(viewState.centerLat);
    var projectPt = function(pos) {
      var x = (mercX(pos[0]) - cx) * scale + w / 2;
      var y = (mercY(pos[1]) - cy) * scale + h / 2;
      return [x, y];
    };

    // Subtle graticule lines for spatial context
    var gratGroup = document.createElementNS(SVG_NS, "g");
    gratGroup.setAttribute("class", "gl-graticule");
    for (var lon = -180; lon <= 180; lon += 30) {
      var x = projectPt([lon, 0])[0];
      if (x >= -10 && x <= w + 10) {
        var gl = document.createElementNS(SVG_NS, "line");
        gl.setAttribute("x1", x.toFixed(1));
        gl.setAttribute("y1", "0");
        gl.setAttribute("x2", x.toFixed(1));
        gl.setAttribute("y2", String(h));
        gratGroup.appendChild(gl);
      }
    }
    for (var lat = -60; lat <= 60; lat += 30) {
      var y = projectPt([0, lat])[1];
      if (y >= -10 && y <= h + 10) {
        var hl = document.createElementNS(SVG_NS, "line");
        hl.setAttribute("x1", "0");
        hl.setAttribute("y1", y.toFixed(1));
        hl.setAttribute("x2", String(w));
        hl.setAttribute("y2", y.toFixed(1));
        gratGroup.appendChild(hl);
      }
    }
    svg.appendChild(gratGroup);

    var query = viewState.filterText.trim().toLowerCase();
    var renderedFeatures = 0;
    var palette = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];

    layers.forEach(function(layer, idx) {
      var id = layer.id || ("layer-" + idx);
      if (!layerVisible[id]) return;
      var fc = layer.geojson;
      if (!fc || !Array.isArray(fc.features)) return;
      var group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("data-layer-id", id);
      var style = layer.style || {};
      var fallbackColor = palette[idx % palette.length];
      var fill = safeColor(style.fillColor, fallbackColor);
      var lineStroke = safeColor(style.strokeColor, fallbackColor);
      var polyStroke = safeColor(style.strokeColor, "#0f172a");
      var opacity = isFinite(layer.opacity) ? Math.max(0, Math.min(1, layer.opacity)) : 0.85;
      var fillOpacity = isFinite(style.fillOpacity) ? Math.max(0, Math.min(1, style.fillOpacity)) : 0.55;
      group.setAttribute("opacity", String(opacity));
      var layerFilter = Array.isArray(layer.filterExpression) ? layer.filterExpression : null;

      var ringPath = function(ring) {
        return ring.map(function(p, k) {
          var pt = projectPt(p);
          return (k === 0 ? "M" : "L") + pt[0].toFixed(1) + "," + pt[1].toFixed(1);
        }).join(" ");
      };

      fc.features.forEach(function(feature) {
        if (!feature || !feature.geometry || !matchesFilter(feature, query, layerFilter)) return;
        renderedFeatures++;
        var g = feature.geometry;
        var el = null;
        if (g.type === "Point") {
          var pt = projectPt(g.coordinates);
          el = document.createElementNS(SVG_NS, "circle");
          el.setAttribute("cx", pt[0].toFixed(1));
          el.setAttribute("cy", pt[1].toFixed(1));
          el.setAttribute("r", String(isFinite(style.circleRadius) ? Math.max(3, Math.min(14, style.circleRadius)) : (isFinite(style.pointRadius) ? Math.max(3, Math.min(14, style.pointRadius)) : 5)));
          el.setAttribute("fill", fill);
          el.setAttribute("stroke", "#ffffff");
          el.setAttribute("stroke-width", "1.2");
        } else if (g.type === "MultiPoint") {
          el = document.createElementNS(SVG_NS, "g");
          (g.coordinates || []).forEach(function(coord) {
            var pt = projectPt(coord);
            var c = document.createElementNS(SVG_NS, "circle");
            c.setAttribute("cx", pt[0].toFixed(1));
            c.setAttribute("cy", pt[1].toFixed(1));
            c.setAttribute("r", "4");
            c.setAttribute("fill", fill);
            el.appendChild(c);
          });
        } else if (g.type === "LineString") {
          el = document.createElementNS(SVG_NS, "path");
          el.setAttribute("d", ringPath(g.coordinates || []));
          el.setAttribute("fill", "none");
          el.setAttribute("stroke", lineStroke);
          el.setAttribute("stroke-width", String(isFinite(style.strokeWidth) ? style.strokeWidth : 2));
        } else if (g.type === "MultiLineString") {
          el = document.createElementNS(SVG_NS, "path");
          el.setAttribute("d", (g.coordinates || []).map(ringPath).join(" "));
          el.setAttribute("fill", "none");
          el.setAttribute("stroke", lineStroke);
          el.setAttribute("stroke-width", String(isFinite(style.strokeWidth) ? style.strokeWidth : 2));
        } else if (g.type === "Polygon") {
          el = document.createElementNS(SVG_NS, "path");
          el.setAttribute("d", (g.coordinates || []).map(function(r){ return ringPath(r) + " Z"; }).join(" "));
          el.setAttribute("fill", fill);
          el.setAttribute("fill-opacity", String(fillOpacity));
          el.setAttribute("stroke", polyStroke);
          el.setAttribute("stroke-width", "1");
        } else if (g.type === "MultiPolygon") {
          el = document.createElementNS(SVG_NS, "path");
          var d = [];
          (g.coordinates || []).forEach(function(poly) {
            (poly || []).forEach(function(r){ d.push(ringPath(r) + " Z"); });
          });
          el.setAttribute("d", d.join(" "));
          el.setAttribute("fill", fill);
          el.setAttribute("fill-opacity", String(fillOpacity));
          el.setAttribute("stroke", polyStroke);
          el.setAttribute("stroke-width", "1");
        }
        if (el) {
          el.style.cursor = "pointer";
          el.addEventListener("click", function(ev) {
            if (didDrag) return;
            ev.stopPropagation();
            showFeaturePopup(layer.name || "Feature", feature.properties || {});
          });
          group.appendChild(el);
        }
      });
      svg.appendChild(group);
    });

    if (statusEl) {
      statusEl.textContent = "Center: " + viewState.centerLng.toFixed(3) + ", " + viewState.centerLat.toFixed(3) +
        " | Zoom " + viewState.zoom.toFixed(1) + " | Features: " + renderedFeatures;
    }
  };

  var rafPending = false;
  var scheduleRender = function() {
    if (rafPending) return;
    rafPending = true;
    var raf = typeof window.requestAnimationFrame === "function" ? window.requestAnimationFrame : function(cb) { return setTimeout(cb, 16); };
    raf(function() {
      rafPending = false;
      render();
    });
  };

  // Interactive pan & wheel zoom. Capture the pointer only after movement
  // exceeds a small drag threshold so plain clicks on feature paths/circles
  // are never retargeted away from the clicked feature element.
  var pointerDown = false, dragging = false, didDrag = false, downX = 0, downY = 0, lastX = 0, lastY = 0;
  svg.addEventListener("pointerdown", function(e) {
    pointerDown = true;
    dragging = false;
    didDrag = false;
    downX = lastX = e.clientX;
    downY = lastY = e.clientY;
  });
  svg.addEventListener("pointermove", function(e) {
    if (!pointerDown) return;
    if (!dragging) {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 4) return;
      dragging = true;
      didDrag = true;
      if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
    }
    var rect = svg.getBoundingClientRect();
    var scale = Math.pow(2, viewState.zoom) * Math.min(Math.max(320, rect.width), Math.max(240, rect.height)) * 0.5;
    var dx = (e.clientX - lastX) / scale;
    var dy = (e.clientY - lastY) / scale;
    lastX = e.clientX;
    lastY = e.clientY;
    var nextX = Math.max(0, Math.min(1, mercX(viewState.centerLng) - dx));
    var nextY = Math.max(0.01, Math.min(0.99, mercY(viewState.centerLat) - dy));
    viewState.centerLng = nextX * 360 - 180;
    var n = Math.PI - 2 * Math.PI * nextY;
    viewState.centerLat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    scheduleRender();
  });
  var endPointer = function(e) {
    if (dragging && svg.releasePointerCapture && e && typeof e.pointerId === "number") {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    pointerDown = false;
    dragging = false;
  };
  svg.addEventListener("pointerup", endPointer);
  svg.addEventListener("pointercancel", endPointer);
  svg.addEventListener("wheel", function(e) {
    e.preventDefault();
    var step = e.deltaY < 0 ? 0.5 : -0.5;
    viewState.zoom = Math.max(0.5, Math.min(18, viewState.zoom + step));
    scheduleRender();
  }, { passive: false });

  // Live AppParameter controls: keep spec.parameters, project.appParameters,
  // and matchesParams() synchronized so edits filter matching features live.
  var paramInputs = document.querySelectorAll("[data-param-id]");
  paramInputs.forEach(function(input) {
    var syncParam = function() {
      var pid = input.getAttribute("data-param-id");
      if (!pid) return;
      var part = input.getAttribute("data-param-part");
      var nextVal;
      if (part === "start" || part === "end") {
        var pair = Array.isArray(paramValues[pid]) ? paramValues[pid].slice(0, 2) : ["", ""];
        pair[part === "start" ? 0 : 1] = input.value || "";
        nextVal = pair;
      } else {
        nextVal = input.type === "checkbox" ? !!input.checked : (input.type === "number" ? Number(input.value) : input.value);
      }
      paramValues[pid] = nextVal;
      var lists = [spec.parameters, project.appParameters];
      lists.forEach(function(list) {
        if (!Array.isArray(list)) return;
        for (var k = 0; k < list.length; k++) {
          if (list[k] && list[k].id === pid) list[k].value = nextVal;
        }
      });
      scheduleRender();
    };
    input.addEventListener("input", syncParam);
    input.addEventListener("change", syncParam);
  });

  var zoomInBtn = document.getElementById("gl-zoom-in");
  var zoomOutBtn = document.getElementById("gl-zoom-out");
  var resetBtn = document.getElementById("gl-zoom-reset");
  if (zoomInBtn) zoomInBtn.addEventListener("click", function(){ viewState.zoom = Math.min(18, viewState.zoom + 1); render(); });
  if (zoomOutBtn) zoomOutBtn.addEventListener("click", function(){ viewState.zoom = Math.max(0.5, viewState.zoom - 1); render(); });
  if (resetBtn) resetBtn.addEventListener("click", fitData);

  // Layer toggles
  var toggles = document.querySelectorAll("[data-gl-layer-toggle]");
  toggles.forEach(function(input) {
    input.addEventListener("change", function() {
      var id = input.getAttribute("data-gl-layer-toggle");
      if (id) {
        layerVisible[id] = !!input.checked;
        render();
      }
    });
  });

  // Quick filter input
  var filterInput = document.getElementById("gl-quick-filter");
  if (filterInput) {
    filterInput.addEventListener("input", function() {
      viewState.filterText = filterInput.value || "";
      scheduleRender();
    });
  }

  // Story chapter camera navigation
  var chapterEls = document.querySelectorAll("[data-gl-chapter-idx]");
  chapterEls.forEach(function(el) {
    el.addEventListener("click", function() {
      var idx = Number(el.getAttribute("data-gl-chapter-idx"));
      var ch = Array.isArray(spec.storyChapters) ? spec.storyChapters[idx] : null;
      if (ch && ch.location && Array.isArray(ch.location.center)) {
        viewState.centerLng = ch.location.center[0];
        viewState.centerLat = ch.location.center[1];
        if (isFinite(ch.location.zoom)) viewState.zoom = ch.location.zoom;
        render();
      }
    });
  });

  // Export sanitized project JSON
  var exportBtn = document.getElementById("gl-export-json");
  if (exportBtn) {
    exportBtn.addEventListener("click", function() {
      var blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = (spec.title || "geolibre-app").replace(/[^a-zA-Z0-9_-]+/g, "_") + ".geolibre.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  window.addEventListener("resize", scheduleRender);
  if (initialBounds) fitData();
  else render();
})();`;function Or(e){const a=g(e.id),s=g(e.label),l=g(e.type);if(e.type==="boolean")return`<label class="gl-param"><span class="gl-param-label">${s}</span><input type="checkbox" data-param-id="${a}"${e.value?" checked":""} /><span class="gl-param-type">${l}</span></label>`;if(e.type==="number"){const c=typeof e.min=="number"?` min="${g(String(e.min))}"`:"",i=typeof e.max=="number"?` max="${g(String(e.max))}"`:"",u=Number.isFinite(e.value)?e.value:0;return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="number" data-param-id="${a}"${c}${i}${` value="${g(String(u))}"`} /><span class="gl-param-type">${l}</span></div>`}if(e.type==="select"&&Array.isArray(e.options)&&e.options.length>0){const c=e.value||e.defaultValue||"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><select class="gl-input-inline" data-param-id="${a}">${['<option value="">All</option>',...e.options.map(i=>{const u=i.value===c?" selected":"";return`<option value="${g(i.value)}"${u}>${g(i.label??i.value)}</option>`})].join("")}</select><span class="gl-param-type">${l}</span></div>`}if(e.type==="date-range")return`<div class="gl-param"><span class="gl-param-label">${s}</span><span class="gl-param-dates"><input class="gl-input-inline" type="date" data-param-id="${a}" data-param-part="start" value="${g(String(e.value?.[0]??e.defaultValue?.[0]??""))}" aria-label="${s} start" /><input class="gl-input-inline" type="date" data-param-id="${a}" data-param-part="end" value="${g(String(e.value?.[1]??e.defaultValue?.[1]??""))}" aria-label="${s} end" /></span></div>`;if(e.type==="aoi")return`<div class="gl-param"><span class="gl-param-label">${s}</span><span class="gl-param-type">${e.value?"AOI active":"Whole extent"}</span></div>`;const r=e.value||e.defaultValue||"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="text" data-param-id="${a}"${` value="${g(String(r))}"`} /><span class="gl-param-type">${l}</span></div>`}function Lt(e){return e.layers.filter(a=>!a.geojson||!Array.isArray(a.geojson.features)||a.geojson.features.length===0).map((a,s)=>({id:a.id||`layer-${s}`,name:a.name,type:a.type}))}function le(e,a){if(!Array.isArray(e)||e.length===0)return!0;const s=e[0],l=i=>Array.isArray(i)?i[0]==="get"&&typeof i[1]=="string"?a?.[i[1]]:i[0]==="literal"?i[1]:le(i,a):i;if(s==="all")return e.slice(1).every(i=>le(i,a));if(s==="any")return e.slice(1).some(i=>le(i,a));if(s==="!")return!le(e[1],a);if(s==="has"){const i=String(e[1]);return!!(a&&Object.prototype.hasOwnProperty.call(a,i)&&a[i]!=null)}if(s==="!has"){const i=String(e[1]);return!(a&&Object.prototype.hasOwnProperty.call(a,i)&&a[i]!=null)}const r=l(e[1]),c=l(e[2]);return s==="=="?r===c:s==="!="?r!==c:s==="<"?Number(r)<Number(c):s==="<="?Number(r)<=Number(c):s===">"?Number(r)>Number(c):s===">="?Number(r)>=Number(c):s==="in"?Array.isArray(c)?c.includes(r):typeof c=="string"?c.includes(String(r)):e.slice(2).includes(r):!0}function Br(e){const l=o=>(o+180)/360,r=o=>{const b=Math.max(-85,Math.min(85,o))*Math.PI/180;return(1-Math.log(Math.tan(b)+1/Math.cos(b))/Math.PI)/2};let c=1/0,i=1/0,u=-1/0,f=-1/0;const m=o=>{if(!(!Array.isArray(o)||o.length===0)){if(typeof o[0]=="number"&&typeof o[1]=="number"){o[0]<c&&(c=o[0]),o[0]>u&&(u=o[0]),o[1]<i&&(i=o[1]),o[1]>f&&(f=o[1]);return}for(const b of o)m(b)}};for(const o of e.layers)if(!(o.visible===!1||!o.geojson?.features))for(const b of o.geojson.features)b?.geometry&&"coordinates"in b.geometry&&m(b.geometry.coordinates);let w=e.mapView.center[0]??0,j=e.mapView.center[1]??20,U=e.mapView.zoom??2;if(Number.isFinite(c)&&Number.isFinite(u)){w=(c+u)/2,j=(i+f)/2;const o=Math.max(5e-4,l(u)-l(c)),b=Math.max(5e-4,r(i)-r(f)),L=Math.min(.8/o,.8/b);U=Math.max(1,Math.min(16,Math.log2(L)))}const M=Math.pow(2,U)*Math.min(800,500)*.5,O=l(w),A=r(j),x=o=>[(l(o[0])-O)*M+800/2,(r(o[1])-A)*M+500/2],S=(o,b)=>typeof o=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(o.trim())?o.trim():b,B=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],E=[],P=o=>o.map((b,L)=>{const k=x(b);return`${L===0?"M":"L"}${k[0].toFixed(1)},${k[1].toFixed(1)}`}).join(" ");return e.layers.forEach((o,b)=>{if(o.visible===!1||!o.geojson?.features?.length)return;const L=B[b%B.length],k=g(S(o.style?.fillColor,L)),V=g(S(o.style?.strokeColor,L)),D=g(S(o.style?.strokeColor,"#0f172a")),$=Number.isFinite(o.opacity)?Math.max(0,Math.min(1,o.opacity)):.85,X=Number.isFinite(o.style?.fillOpacity)?Math.max(0,Math.min(1,o.style.fillOpacity)):.55,H=Number.isFinite(o.style?.strokeWidth)?o.style.strokeWidth:2,_=Number.isFinite(o.style?.circleRadius)?Math.max(3,Math.min(14,o.style.circleRadius)):5,F=[];for(const z of o.geojson.features){if(!z?.geometry||Array.isArray(o.filterExpression)&&!le(o.filterExpression,z.properties))continue;const y=z.geometry;if(y.type==="Point"){const[C,I]=x(y.coordinates);F.push(`<circle cx="${C.toFixed(1)}" cy="${I.toFixed(1)}" r="${_}" fill="${k}" stroke="#ffffff" stroke-width="1.2" />`)}else if(y.type==="MultiPoint")for(const C of y.coordinates){const[I,Y]=x(C);F.push(`<circle cx="${I.toFixed(1)}" cy="${Y.toFixed(1)}" r="4" fill="${k}" />`)}else if(y.type==="LineString")F.push(`<path d="${P(y.coordinates)}" fill="none" stroke="${V}" stroke-width="${H}" />`);else if(y.type==="MultiLineString"){const C=y.coordinates.map(P).join(" ");F.push(`<path d="${C}" fill="none" stroke="${V}" stroke-width="${H}" />`)}else if(y.type==="Polygon"){const C=y.coordinates.map(I=>`${P(I)} Z`).join(" ");F.push(`<path d="${C}" fill="${k}" fill-opacity="${X}" stroke="${D}" stroke-width="1" />`)}else if(y.type==="MultiPolygon"){const C=y.coordinates.flatMap(I=>I.map(Y=>`${P(Y)} Z`)).join(" ");F.push(`<path d="${C}" fill="${k}" fill-opacity="${X}" stroke="${D}" stroke-width="1" />`)}}F.length>0&&E.push(`<g data-static-layer="${g(o.id||`layer-${b}`)}" opacity="${$}">${F.join("")}</g>`)}),E.join("")}function Dr(e){const a=g(e.title),s=g(e.subtitle),l=Tr(e.shareUrl),r=e.parameters.map(Or).join(""),c=e.storyChapters.map((x,S)=>`<button type="button" class="gl-chapter" data-gl-chapter-idx="${S}"><h3>${S+1}. ${g(x.title||`Chapter ${S+1}`)}</h3>${x.description?`<p>${g(x.description)}</p>`:""}</button>`).join(""),i=e.widgets.map(x=>`<div class="gl-widget"><div class="gl-widget-title">${g(x.title||x.type)}</div><div class="gl-widget-meta">${g(x.type)}</div></div>`).join(""),u=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],f=Lt(e.projectSnapshot),m=e.projectSnapshot.layers.map((x,S)=>{const B=g(x.id||`layer-${S}`),E=g(x.name),P=g(x.type),o=x.style?.fillColor??x.style?.strokeColor,b=typeof o=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(o.trim())?g(o.trim()):u[S%u.length],L=e.showLegend?`<span class="gl-swatch" style="background:${b}"></span>`:"",k=x.visible!==!1?" checked":"";return e.allowLayerToggle?`<li class="gl-layer-item"><label class="gl-layer-toggle"><input type="checkbox" data-gl-layer-toggle="${B}"${k} />${L}<span>${E}</span></label><span class="gl-widget-meta">${P}</span></li>`:`<li class="gl-layer-item"><span class="gl-layer-toggle">${L}<span>${E}</span></span><span class="gl-widget-meta">${P}</span></li>`}).join(""),w=(e.showLegend||e.allowLayerToggle)&&e.projectSnapshot.layers.length>0,j=!l&&f.length>0?`<p class="gl-offline-note">${g(`${f.length} non-vector layer(s) (${f.map(x=>x.name).join(", ")}) require a hosted share URL and are not rendered offline.`)}</p>`:"",U=w?`<div class="${e.showLegend?"gl-legend":"gl-layers"}" aria-label="${e.showLegend?"Map legend":"Map layers"}"><div class="gl-section-label">${e.showLegend?"Legend":"Layers"}</div><ul class="gl-layer-list">${m}</ul>${j}</div>`:j,M=l?"":Br(e.projectSnapshot),O=l?`<iframe class="gl-map-frame" src="${g(l)}" title="${a}" loading="lazy" allowfullscreen></iframe>`:`<div class="gl-map-stage" id="geolibre-map-stage" data-center="${g(e.projectSnapshot.mapView.center.join(","))}" data-zoom="${g(String(e.projectSnapshot.mapView.zoom))}">
        <div class="gl-map-toolbar">
          <div class="gl-map-controls">
            <button type="button" class="gl-btn" id="gl-zoom-in" aria-label="Zoom in">+</button>
            <button type="button" class="gl-btn" id="gl-zoom-out" aria-label="Zoom out">-</button>
            <button type="button" class="gl-btn" id="gl-zoom-reset">Reset</button>
            ${e.allowExport?'<button type="button" class="gl-btn" id="gl-export-json">Export JSON</button>':""}
          </div>
          <input type="search" id="gl-quick-filter" class="gl-filter-input" placeholder="Filter features..." aria-label="Filter features" />
        </div>
        <svg id="geolibre-map-svg" class="gl-map-svg" viewBox="0 0 800 500" role="img" aria-label="${a} interactive map">${M}</svg>
        <div id="geolibre-feature-popup" class="gl-popup" hidden></div>
        <div id="geolibre-map-status" class="gl-status-bar">Center: ${g(e.projectSnapshot.mapView.center.map(x=>x.toFixed(3)).join(", "))} | Zoom ${g(String(e.projectSnapshot.mapView.zoom))}</div>
      </div>`,A=e.layout==="sidebar"||e.layout==="story-dashboard"||e.parameters.length>0||e.storyChapters.length>0||!l&&(e.allowLayerToggle||e.showLegend)&&e.projectSnapshot.layers.length>0;return`<!doctype html>
<html lang="en"${e.theme==="dark"?' data-theme="dark"':e.theme==="light"?' data-theme="light"':' data-theme="system"'}>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${a}</title>
<style>
  :root { --bg: #f8fafc; --fg: #0f172a; --card: #ffffff; --border: #e2e8f0; --muted: #64748b; --map-bg: #eef2f7; --grid: rgba(100,116,139,0.2); }
  [data-theme="dark"] { --bg: #0b1120; --fg: #f8fafc; --card: #111827; --border: #1e293b; --muted: #94a3b8; --map-bg: #0f172a; --grid: rgba(148,163,184,0.18); }
  @media (prefers-color-scheme: dark) {
    [data-theme="system"] { --bg: #0b1120; --fg: #f8fafc; --card: #111827; --border: #1e293b; --muted: #94a3b8; --map-bg: #0f172a; --grid: rgba(148,163,184,0.18); }
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--fg); min-height: 100vh; display: flex; flex-direction: column; }
  header { padding: 12px 20px; border-bottom: 1px solid var(--border); background: var(--card); display: flex; align-items: baseline; gap: 12px; }
  header h1 { margin: 0; font-size: 16px; font-weight: 600; }
  header p { margin: 0; font-size: 13px; color: var(--muted); }
  main { flex: 1; display: grid; grid-template-columns: ${A?"320px 1fr":"1fr"}; min-height: 0; }
  aside { border-inline-end: 1px solid var(--border); background: var(--card); padding: 14px; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
  .gl-stage { display: flex; flex-direction: column; min-height: 0; }
  .gl-map-frame { flex: 1; width: 100%; min-height: 460px; border: 0; }
  .gl-map-stage { position: relative; flex: 1; display: flex; flex-direction: column; min-height: 460px; background: var(--map-bg); overflow: hidden; }
  .gl-map-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-bottom: 1px solid var(--border); background: var(--card); z-index: 2; }
  .gl-map-controls { display: flex; gap: 6px; }
  .gl-btn { border: 1px solid var(--border); background: var(--bg); color: var(--fg); border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; }
  .gl-btn:hover { opacity: 0.85; }
  .gl-btn-icon { border: 0; background: transparent; color: var(--muted); cursor: pointer; font-size: 13px; }
  .gl-filter-input, .gl-input-inline { border: 1px solid var(--border); background: var(--bg); color: var(--fg); border-radius: 6px; padding: 4px 8px; font-size: 12px; }
  .gl-filter-input { min-width: 180px; }
  .gl-input-inline { width: 88px; }
  .gl-map-svg { flex: 1; width: 100%; min-height: 360px; display: block; touch-action: none; cursor: grab; }
  .gl-map-svg:active { cursor: grabbing; }
  .gl-graticule line { stroke: var(--grid); stroke-width: 1; stroke-dasharray: 3 3; }
  .gl-popup { position: absolute; inset-inline-end: 12px; top: 56px; z-index: 5; width: 260px; max-height: 300px; overflow: auto; border: 1px solid var(--border); border-radius: 10px; background: var(--card); padding: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.16); font-size: 12px; }
  .gl-popup-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
  .gl-popup-props { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 4px 8px; }
  .gl-popup-props dt { color: var(--muted); font-weight: 500; }
  .gl-popup-props dd { margin: 0; word-break: break-word; }
  .gl-status-bar { padding: 6px 12px; border-top: 1px solid var(--border); background: var(--card); font-size: 11px; color: var(--muted); font-family: ui-monospace, SFMono-Regular, monospace; }
  .gl-section-label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); margin-bottom: 6px; }
  .gl-layer-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
  .gl-layer-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; padding: 6px 8px; border-radius: 6px; background: var(--bg); border: 1px solid var(--border); }
  .gl-layer-toggle { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
  .gl-swatch { width: 10px; height: 10px; border-radius: 3px; display: inline-block; flex-shrink: 0; }
  .gl-widgets { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; padding: 12px; border-top: 1px solid var(--border); background: var(--card); }
  .gl-widget, .gl-param, .gl-chapter { border: 1px solid var(--border); border-radius: 8px; padding: 10px; background: var(--bg); }
  .gl-param { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; }
  .gl-param-dates { display: inline-flex; gap: 4px; }
  .gl-chapter { cursor: pointer; text-align: start; width: 100%; font: inherit; color: inherit; }
  .gl-offline-note { margin: 8px 0 0; font-size: 11px; color: var(--muted); }
  .gl-chapter h3 { margin: 0 0 4px; font-size: 13px; font-weight: 600; }
  .gl-chapter p { margin: 0; font-size: 12px; color: var(--muted); }
  .gl-param-type, .gl-widget-meta { font-size: 11px; color: var(--muted); }
  .gl-widget-title { font-size: 13px; font-weight: 600; }
  @media (max-width: 768px) { main { grid-template-columns: 1fr; } aside { border-inline-end: 0; border-bottom: 1px solid var(--border); } }
</style>
</head>
<body>
  <header>
    <h1>${a}</h1>
    ${s?`<p>${s}</p>`:""}
  </header>
  <main data-layout="${g(e.layout)}">
    ${A?`<aside>${r}${c}${l?"":U}${!r&&!c&&!U?'<p class="gl-widget-meta">Interactive controls</p>':""}</aside>`:""}
    <div class="gl-stage">
      ${O}
      ${i?`<section class="gl-widgets">${i}</section>`:""}
    </div>
  </main>
  <script id="geolibre-app-spec" type="application/json">${Vr({version:e.version,title:e.title,layout:e.layout,theme:e.theme,allowLayerToggle:e.allowLayerToggle,allowExport:e.allowExport,showLegend:e.showLegend,parameters:e.parameters,widgets:e.widgets,storyChapters:e.storyChapters,project:l?void 0:e.projectSnapshot})}<\/script>
  ${l?"":`<script>${Ur}<\/script>`}
</body>
</html>`}var t=ct(vr(),1);function $t({initialTitle:e,initialShareUrl:a="",getProject:s,onClose:l}){const{t:r}=Oe(),[c,i]=(0,d.useState)(e||"GeoLibre Map App"),[u,f]=(0,d.useState)(""),[m,w]=(0,d.useState)("sidebar"),[j,U]=(0,d.useState)("system"),[M,O]=(0,d.useState)(!0),[A,x]=(0,d.useState)(!0),[S,B]=(0,d.useState)(!1),[E,P]=(0,d.useState)(a),[o,b]=(0,d.useState)(!1),[L,k]=(0,d.useState)(null),[V,D]=(0,d.useState)(null),[$,X]=(0,d.useState)([]),[H,_]=(0,d.useState)(0),[F,z]=(0,d.useState)(!1),y=(0,d.useRef)(null);(0,d.useEffect)(()=>()=>{y.current!==null&&window.clearTimeout(y.current)},[]),(0,d.useEffect)(()=>{a&&P(a)},[a]),(0,d.useEffect)(()=>{D(null)},[c,u,m,j,M,A,S,E]);const C=async()=>{const h=E.trim();if(h&&!Ct(h))throw new Error(r("share.publishApp.invalidShareUrl"));const G=c.trim()||"GeoLibre Map App",{content:ee,redactedCount:de=0}=await s(G);_(de);const te=Wt(ee),re=h?[]:Lt(te);return X(re.map(ue=>ue.name)),{html:Dr(Rr(te,{title:G,subtitle:u,layout:m,theme:j,allowLayerToggle:M,showLegend:A,allowExport:S,...h?{shareUrl:h}:{}})),filename:`${G.replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"geolibre-app"}.html`}},I=async()=>{if(V){D(null);return}b(!0),k(null);try{const{html:h}=await C();D(h)}catch(h){k(h instanceof Error?h.message:String(h))}finally{b(!1)}},Y=async()=>{b(!0),k(null);try{const{html:h,filename:G}=await C(),ee=new TextEncoder().encode(h);await yr(ee,{defaultName:G,mimeType:"text/html",filters:[{name:"HTML",extensions:["html"]}],browserTypes:[{description:"HTML",accept:{"text/html":[".html"]}}]})}catch(h){k(h instanceof Error?h.message:String(h))}finally{b(!1)}},ce=async()=>{b(!0),k(null);try{const{html:h}=await C();await navigator.clipboard.writeText(h),z(!0),y.current!==null&&window.clearTimeout(y.current),y.current=window.setTimeout(()=>{y.current=null,z(!1)},1800)}catch(h){k(h instanceof Error?h.message:String(h))}finally{b(!1)}};return(0,t.jsxs)("div",{className:"space-y-3","data-testid":"publish-app-tab",children:[(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"publish-app-title",children:r("share.publishApp.title")}),(0,t.jsx)(se,{id:"publish-app-title",value:c,onChange:h=>i(h.target.value),placeholder:r("share.publishApp.titlePlaceholder")})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"publish-app-subtitle",children:r("share.publishApp.subtitle")}),(0,t.jsx)(se,{id:"publish-app-subtitle",value:u,onChange:h=>f(h.target.value),placeholder:r("share.publishApp.subtitlePlaceholder")})]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"publish-app-layout",children:r("share.publishApp.layout")}),(0,t.jsxs)(J,{id:"publish-app-layout",value:m,onChange:h=>w(h.target.value),children:[(0,t.jsx)("option",{value:"sidebar",children:r("share.publishApp.layoutSidebar")}),(0,t.jsx)("option",{value:"split",children:r("share.publishApp.layoutSplit")}),(0,t.jsx)("option",{value:"story-dashboard",children:r("share.publishApp.layoutStoryDashboard")}),(0,t.jsx)("option",{value:"kiosk",children:r("share.publishApp.layoutKiosk")})]})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"publish-app-theme",children:r("share.publishApp.theme")}),(0,t.jsxs)(J,{id:"publish-app-theme",value:j,onChange:h=>U(h.target.value),children:[(0,t.jsx)("option",{value:"system",children:r("share.publishApp.themeSystem")}),(0,t.jsx)("option",{value:"light",children:r("share.publishApp.themeLight")}),(0,t.jsx)("option",{value:"dark",children:r("share.publishApp.themeDark")})]})]})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"publish-app-share-url",children:r("share.publishApp.shareUrlOptional")}),(0,t.jsx)(se,{id:"publish-app-share-url",value:E,onChange:h=>P(h.target.value),placeholder:r("share.publishApp.shareUrlPlaceholder")}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.publishApp.offlineFallbackHint")})]}),(0,t.jsxs)("div",{className:"flex flex-wrap gap-4 text-xs",children:[(0,t.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,t.jsx)("input",{type:"checkbox",checked:M,onChange:h=>O(h.target.checked)}),r("share.publishApp.allowLayerToggle")]}),(0,t.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,t.jsx)("input",{type:"checkbox",checked:A,onChange:h=>x(h.target.checked)}),r("share.publishApp.showLegend")]}),(0,t.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,t.jsx)("input",{type:"checkbox",checked:S,onChange:h=>B(h.target.checked)}),r("share.publishApp.allowExport")]})]}),!E.trim()&&(0,t.jsx)("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.offlineDataNotice")}),H>0&&(0,t.jsx)("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.redactedNotice",{count:H})}),!E.trim()&&$.length>0&&(0,t.jsx)("p",{role:"status",className:"rounded-md border border-amber-500/40 bg-amber-500/10 p-2 text-xs text-amber-800 dark:text-amber-200",children:r("share.publishApp.unsupportedLayersWarning",{count:$.length,names:$.slice(0,3).join(", ")})}),V&&(0,t.jsxs)("div",{className:"space-y-1",children:[(0,t.jsx)("div",{className:"overflow-hidden rounded-md border",children:(0,t.jsx)("iframe",{title:r("share.publishApp.previewTitle"),srcDoc:V,sandbox:"allow-scripts",className:"h-64 w-full border-0"})}),!E.trim()&&(0,t.jsx)("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.previewStaticHint")})]}),L&&(0,t.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-xs text-destructive",children:L}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center justify-end gap-2 pt-1",children:[(0,t.jsx)(N,{type:"button",variant:"outline",size:"sm",onClick:l,children:r("common.cancel")}),(0,t.jsxs)(N,{type:"button",variant:"secondary",size:"sm",disabled:o,onClick:()=>{I()},children:[V?(0,t.jsx)(er,{className:"me-1.5 h-3.5 w-3.5"}):(0,t.jsx)(rr,{className:"me-1.5 h-3.5 w-3.5"}),r(V?"share.publishApp.hidePreview":"share.publishApp.preview")]}),(0,t.jsxs)(N,{type:"button",variant:"secondary",size:"sm",disabled:o,onClick:()=>{ce()},children:[F?(0,t.jsx)(Ve,{className:"me-1.5 h-3.5 w-3.5"}):(0,t.jsx)(Te,{className:"me-1.5 h-3.5 w-3.5"}),r(F?"share.publishApp.copied":"share.publishApp.copyHtml")]}),(0,t.jsxs)(N,{type:"button",size:"sm",disabled:o,onClick:()=>{Y()},children:[o?(0,t.jsx)(Q,{className:"me-1.5 h-3.5 w-3.5 animate-spin"}):(0,t.jsx)(br,{className:"me-1.5 h-3.5 w-3.5"}),r("share.publishApp.downloadHtml")]})]})]})}var _r="https://geolibre.app/user-guide/projects/#sharing-local-data";function Yr(e=pr()){return e?`${e}/settings`:null}function Gr(e,a){return{layers:e.layers,basemapStyleUrl:e.basemapVisible?e.basemapStyleUrl:null,pluginManifestUrls:e.projectPlugins?.manifestUrls??[],embeddedLayerIds:new Set(e.layers.filter(a).map(s=>s.id))}}function Pt(e,a){return e.label?e.label:e.field==="basemapStyleUrl"?a("share.readinessBasemapLabel"):a("share.readinessPluginLabel")}function Ft(e){if(e.status==="unchecked")return{reason:"share.readinessReasonUnchecked",advice:null};switch(e.reason){case"credential-stripped":return{reason:"share.readinessReasonCredentialStripped",advice:"share.readinessAdviceCredential"};case"auth-required":return{reason:"share.readinessReasonAuthRequired",advice:"share.readinessAdviceCredential"};case"broker-cap-reached":return{reason:"share.readinessReasonBrokerCapReached",advice:"share.readinessAdviceBrokerCapReached"};case"broker-unavailable":return{reason:"share.readinessReasonBrokerUnavailable",advice:"share.readinessAdviceBrokerUnavailable"};case"cors":return{reason:"share.readinessReasonCors",advice:"share.readinessAdviceCors"};case"not-found":return{reason:"share.readinessReasonNotFound",advice:"share.readinessAdviceNotFound"};case"local-file":return{reason:"share.readinessReasonLocalFile",advice:"share.readinessAdviceLocal"};case"private-host":return{reason:"share.readinessReasonPrivateHost",advice:"share.readinessAdviceLocal"};case"no-source":return{reason:"share.readinessReasonNoSource",advice:"share.readinessAdviceLocal"};default:return{reason:"share.readinessReasonUnchecked",advice:null}}}function Mt(e){return`${e.layerId??e.field}:${e.url}`}function zt(e){return e.layerId??`${e.field}:${e.url}`}function Xr(e,a){const s=new Set(a.map(zt)),l=r=>!Et(r)&&!s.has(zt(r));return{remoteProblems:e?.problems.filter(l)??[],remoteItemCount:e?.items.filter(l).length??0}}var Hr={unlisted:"share.visibilityUnlistedShort",public:"share.visibilityPublicShort",private:"share.visibilityPrivateShort",organization:"share.visibilityOrganizationShort"},qr={view:"share.roleViewShort",comment:"share.roleCommentShort",edit:"share.roleEditShort"},Wr={role:"share.role",expiry:"share.expiry",password:"share.passwordSetting"};function Kr(e,a){return e.map(s=>a(Wr[s])).join(", ")}var K={visibility:"public",role:"edit",expiresIn:"never",password:""};function Zr(e,a){return a(e)?e.trim():""}function Jr(e,a,s,l){const r=e.filter(kr),c=r.find(i=>i.id===a)??null;return{ownerOrganizations:r,selectedOrganization:c,publicRestriction:jr(c),publicBlocked:wr(s,c),organizationRequired:s==="organization"&&!c,showOwnerPicker:r.length>0||l,viewerOnly:!l&&e.length>0&&r.length===0}}function Qr(e){return e==="publisher-required"?"share.publicPublisherRequired":"share.publicDisabledByOrgPolicy"}function ea(e,a){return e?e.defaultVisibility:a==="organization"?"unlisted":a}function ta(e,a,s){return{token:a.token,filename:a.filename,content:a.content,visibility:e.visibility,organizationId:e.selectedOrganization?.id,groupIds:e.selectedGroupIds.length>0?[...e.selectedGroupIds]:void 0,role:e.role,expiresIn:e.expiresIn!=="never"?e.expiresIn:void 0,password:e.password.trim()||void 0,signal:s}}function ra(e){return e.uploading||!e.titleValid||e.organizationRequired||e.publicBlocked}function aa(e){return e>0?"share.shareAnyway":"share.shareButton"}function sa(e,a,s){if(e instanceof gr&&(e.code==="username-required"||e.code==="unauthorized"))return{kind:"code",code:e.code};const l=s(e);return l?{kind:"message",message:a(l)}:xr(e)?{kind:"message",message:a("share.errorProjectTooLarge")}:{kind:"message",message:e instanceof Error?e.message:a("share.errorFallback")}}function na(e,a,s){const l=s(e);return l?a(l):e instanceof Error?e.message:a("share.sharesErrorFallback")}function ia(e,a){return e instanceof Error?e.message:a("share.revokeErrorFallback")}function Ge(e){return e instanceof DOMException&&e.name==="AbortError"}function oe(e){return`px-3 py-1.5 text-sm font-medium border-b-2 ${e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}var Xe=e=>e instanceof wt?lr(e.code):null;function la(){return Gr(Gt.getState(),Xt)}function It({problems:e,shareHost:a}){const{t:s}=Oe();return e.length===0?null:(0,t.jsxs)("div",{role:"alert","data-testid":"share-local-warning",className:"space-y-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm",children:[(0,t.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,t.jsx)(yt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),s("share.localWarningTitle",{count:e.length})]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:s("share.localWarningBody",{shareHost:a})}),(0,t.jsx)("ul",{className:"max-h-40 space-y-1 overflow-y-auto",children:e.map(l=>(0,t.jsxs)("li",{className:"space-y-0.5",children:[(0,t.jsx)("p",{className:"truncate font-medium",title:l.url||void 0,children:Pt(l,s)}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:s(Ft(l).reason)})]},Mt(l)))}),(0,t.jsxs)("p",{className:"text-xs text-muted-foreground",children:[s("share.localWarningAdvice")," ",(0,t.jsx)("button",{type:"button",className:"underline underline-offset-2 hover:text-foreground",onClick:()=>{ie(_r)},children:s("share.localWarningLearnMore")})]})]})}function oa({open:e,onOpenChange:a,currentTitle:s,getProject:l}){const{t:r,i18n:c}=Oe(),i=Yr(),u=hr(),f=nr(n=>n.desktopSettings.shareToken),m=ir(),w=jt(n=>n.issuer),j=jt(n=>n.pending),U=m&&w!==null,[M,O]=(0,d.useState)(null),[A,x]=(0,d.useState)("create"),[S,B]=(0,d.useState)(""),[E,P]=(0,d.useState)(K.visibility),[o,b]=(0,d.useState)(K.role),[L,k]=(0,d.useState)(K.expiresIn),[V,D]=(0,d.useState)(K.password),[$,X]=(0,d.useState)("idle"),[H,_]=(0,d.useState)(null),[F,z]=(0,d.useState)(null),[y,C]=(0,d.useState)(null),[I,Y]=(0,d.useState)(null),[ce,h]=(0,d.useState)(0),[G,ee]=(0,d.useState)(null),[de,te]=(0,d.useState)("idle"),[re,ue]=(0,d.useState)([]),[pe,he]=(0,d.useState)([]),[Rt,me]=(0,d.useState)(!1),[be,ye]=(0,d.useState)(null),[He,ve]=(0,d.useState)(null),[we,je]=(0,d.useState)(null),[qe,Se]=(0,d.useState)(null),ae=(0,d.useRef)(null),q=(0,d.useRef)(null),W=(0,d.useRef)(null),[Vt,ke]=(0,d.useState)([]),[We,Ne]=(0,d.useState)([]),[Ae,Ee]=(0,d.useState)(!1),[Ce,Le]=(0,d.useState)(!1),[Ke,Ze]=(0,d.useState)(null),[Je,Qe]=(0,d.useState)([]),et=(0,d.useRef)(null),$e=(0,d.useRef)(null),ne=(0,d.useRef)(null),Z=U||f.trim().length>0,tt=St(S),{remoteProblems:rt,remoteItemCount:at}=Xr(G,re),{ownerOrganizations:Pe,selectedOrganization:Tt,publicRestriction:Fe,publicBlocked:st,organizationRequired:Me,showOwnerPicker:Ut,viewerOnly:Ot}=Jr(Vt,Ke,E,Ae),ze=(0,d.useCallback)(async()=>{if(m)try{const n=await vt();if(n)return n}catch(n){if(!f.trim())throw n}return f},[m,f]),nt=(0,d.useCallback)(async()=>{q.current?.abort();const n=new AbortController;q.current=n,me(!0),ye(null),ve(null);try{const p=await ze(),v=await ur({token:p,signal:n.signal});if(q.current!==n)return;he(v)}catch(p){if(Ge(p)||q.current!==n)return;if(he([]),p instanceof mr){ve(p.host);return}ye(na(p,r,Xe))}finally{q.current===n&&(q.current=null,me(!1))}},[ze,r]);(0,d.useEffect)(()=>{e?(B(Zr(s,St)),P(K.visibility),b(K.role),k(K.expiresIn),D(K.password),X("idle"),_(null),z(null),C(null),Y(null),h(0),O(null),x("create"),Se(null),ye(null),ve(null),he([]),me(!1),Ze(null),Qe([])):(ae.current?.abort(),ae.current=null,q.current?.abort(),q.current=null,me(!1),W.current?.abort(),W.current=null,je(null))},[e,s]),(0,d.useEffect)(()=>{e&&Z&&nt()},[e,Z,nt]),(0,d.useEffect)(()=>{ke([]),Ne([]);const n=e&&Z;if(Ee(n),Le(n),!n)return;const p=new AbortController,v=or(f).then(T=>{if(!T)throw new Error("no share credential");return{token:T,signal:p.signal}});return v.then(Sr).then(T=>{p.signal.aborted||(ke(T),Ee(!1))}).catch(()=>{p.signal.aborted||(ke([]),Ee(!1))}),v.then(Nr).then(T=>{p.signal.aborted||(Ne(T),Le(!1))}).catch(()=>{p.signal.aborted||(Ne([]),Le(!1))}),()=>p.abort()},[e,Z,f]),(0,d.useEffect)(()=>{if(!e){ue([]);return}const n=la();if(ue(zr(n)),!Z)return;const p=new AbortController;return te("checking"),ee(null),Ir(n,{signal:p.signal}).then(v=>{p.signal.aborted||(ee(v),te("idle"))}).catch(()=>{p.signal.aborted||te("failed")}),()=>p.abort()},[e,Z]),(0,d.useEffect)(()=>()=>{ne.current!==null&&window.clearTimeout(ne.current)},[]);const it=()=>{O(null),cr().then(()=>{z(n=>n==="unauthorized"?null:n)}).catch(n=>{O(r(Xe(n)??"share.oauthFailed"))})},Bt=async()=>{if(ae.current||Me||st)return;_(null),z(null),X("uploading");const n=new AbortController;ae.current=n;try{let p=null;if(m)try{p=await vt()}catch(Re){if(!(Re instanceof wt)||Re.code!=="refresh-unavailable"||!f.trim())throw Re}if(m&&!p&&!f.trim()){z("unauthorized"),_(null);return}const{content:v,filename:T,redactedCount:Ie=0}=await l(S.trim()),_t=await dr(ta({visibility:E,selectedOrganization:Tt,selectedGroupIds:Je,role:o,expiresIn:L,password:V},{token:p??f,filename:T,content:v},n.signal));h(Ie),C(_t)}catch(p){if(Ge(p))return;const v=sa(p,r,Xe);v.kind==="code"?(z(v.code),_(null)):_(v.message)}finally{ae.current===n&&(ae.current=null,X("idle"))}},Dt=async n=>{if(!window.confirm(r("share.revokeConfirm"))||W.current)return;const p=new AbortController;W.current=p,je(n),Se(null);try{const v=await ze();if(await fr({token:v,shareId:n,signal:p.signal}),W.current!==p)return;he(T=>T.filter(Ie=>Ie.id!==n))}catch(v){if(Ge(v)||W.current!==p)return;Se(ia(v,r))}finally{W.current===p&&(W.current=null,je(null))}},lt=()=>{a(!1),xt("environment",{focus:"shareToken"})},ot=(n,p)=>{const v=p||y?.projectUrl;v&&navigator.clipboard.writeText(v).then(()=>{ne.current!==null&&window.clearTimeout(ne.current),Y(n),ne.current=window.setTimeout(()=>Y(null),2e3)}).catch(()=>{})};return i?(0,t.jsx)(mt,{open:e,onOpenChange:a,children:(0,t.jsxs)(dt,{className:"sm:max-w-lg",onOpenAutoFocus:n=>{const p=et.current??$e.current;p&&(n.preventDefault(),p.focus())},children:[(0,t.jsxs)(ht,{children:[(0,t.jsxs)(pt,{className:"flex items-center gap-2",children:[(0,t.jsx)(Ue,{className:"h-4 w-4"}),r("share.title")]}),(0,t.jsx)(ut,{children:r("share.description",{shareHost:u})})]}),Z?y?(0,t.jsxs)("div",{className:"space-y-3",children:[ce>0?(0,t.jsx)("p",{className:"rounded-md bg-muted p-2 text-sm text-muted-foreground",children:r("share.credentialsRemoved",{count:ce})}):null,y.unconfirmedSettings.length>0?(0,t.jsx)("p",{role:"alert",className:"rounded-md border border-amber-500/50 bg-amber-500/10 p-2 text-sm",children:r("share.settingsNotApplied",{shareHost:u,settings:Kr(y.unconfirmedSettings,r)})}):null,(0,t.jsx)("p",{className:"text-sm text-muted-foreground",children:r("share.liveAt")}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)(se,{readOnly:!0,value:y.projectUrl,className:"text-xs"}),(0,t.jsx)(N,{type:"button",variant:"secondary","aria-label":r("share.copyLink"),onClick:()=>ot("result"),children:I==="result"?(0,t.jsx)(Ve,{className:"h-3.5 w-3.5"}):(0,t.jsx)(Te,{className:"h-3.5 w-3.5"})})]}),(0,t.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,t.jsxs)(N,{type:"button",variant:"outline",onClick:()=>{ie(y.projectUrl)},children:[(0,t.jsx)(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.open")]}),(0,t.jsx)(N,{type:"button",onClick:()=>a(!1),children:r("share.done")})]})]}):(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)(It,{problems:re,shareHost:u}),(0,t.jsxs)("div",{className:"flex border-b border-border",children:[(0,t.jsx)("button",{type:"button",className:oe(A==="create"),onClick:()=>x("create"),children:r("share.createShare")}),(0,t.jsxs)("button",{type:"button",className:oe(A==="manage"),onClick:()=>x("manage"),children:[r("share.activeShares","Active shares"),pe.length>0&&(0,t.jsx)("span",{className:"ms-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-xs",children:pe.length})]}),(0,t.jsx)("button",{type:"button",className:oe(A==="publish"),onClick:()=>x("publish"),children:r("share.publishApp.tabLabel")})]}),A==="publish"?(0,t.jsx)($t,{initialTitle:S||s,getProject:l,onClose:()=>a(!1)}):A==="create"?(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-title",children:r("share.projectTitle")}),(0,t.jsx)(se,{ref:et,id:"share-title",value:S,onChange:n=>B(n.target.value),placeholder:r("share.titlePlaceholder"),maxLength:100,disabled:$==="uploading"}),!tt&&(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.titleRequired")})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-visibility",children:r("share.visibility")}),(0,t.jsxs)(J,{id:"share-visibility",value:E,onChange:n=>P(n.target.value),disabled:$==="uploading",children:[(0,t.jsx)("option",{value:"unlisted",children:r("share.visibilityUnlisted")}),(0,t.jsx)("option",{value:"public",disabled:Fe!==null,children:r("share.visibilityPublic")}),(0,t.jsx)("option",{value:"private",children:r("share.visibilityPrivate")}),(0,t.jsx)("option",{value:"organization",disabled:Pe.length===0,children:r("share.visibilityOrganization")})]}),Fe&&(0,t.jsx)("p",{className:"text-xs text-destructive",children:r(Qr(Fe))}),Ot&&(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.organizationViewerOnly")})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-role",children:r("share.role","Access role")}),(0,t.jsxs)(J,{id:"share-role",value:o,onChange:n=>b(n.target.value),disabled:$==="uploading",children:[(0,t.jsx)("option",{value:"edit",children:r("share.roleEdit","Edit (full app)")}),(0,t.jsx)("option",{value:"comment",children:r("share.roleComment","Comment (view & comments)")}),(0,t.jsx)("option",{value:"view",children:r("share.roleView","View (read-only)")})]})]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-expiry",children:r("share.expiry","Link expiry")}),(0,t.jsxs)(J,{id:"share-expiry",value:L,onChange:n=>k(n.target.value),disabled:$==="uploading",children:[(0,t.jsx)("option",{value:"never",children:r("share.expiryNever","Never")}),(0,t.jsx)("option",{value:"24h",children:r("share.expiry24h","24 hours")}),(0,t.jsx)("option",{value:"7d",children:r("share.expiry7d","7 days")}),(0,t.jsx)("option",{value:"30d",children:r("share.expiry30d","30 days")})]})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-password",children:r("share.password","Password")}),(0,t.jsx)(se,{id:"share-password",type:"password",value:V,onChange:n=>D(n.target.value),placeholder:r("share.passwordPlaceholder","Optional password"),disabled:$==="uploading"})]})]}),Ut?(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-organization",children:r("share.owner")}),(0,t.jsxs)(J,{id:"share-organization",value:Ke||"",onChange:n=>{const p=Pe.find(v=>v.id===n.target.value)??null;Ze(p?.id??null),P(ea(p,E))},disabled:$==="uploading"||Ae,children:[(0,t.jsx)("option",{value:"",children:r("share.personalAccount")}),Pe.map(n=>(0,t.jsxs)("option",{value:n.id,children:[n.name," (",n.slug,")"]},n.id))]}),Ae?(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingOrganizations")}):null,Me?(0,t.jsx)("p",{className:"text-xs text-destructive",children:r("share.organizationRequired")}):null]}):null,We.length>0||Ce?(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(R,{htmlFor:"share-groups",children:r("share.groups")}),(0,t.jsx)(J,{id:"share-groups",multiple:!0,value:Je,onChange:n=>{const p=Array.from(n.target.selectedOptions).map(v=>v.value);Qe(p)},disabled:$==="uploading"||Ce,className:"h-auto min-h-[80px]",children:We.map(n=>(0,t.jsxs)("option",{value:n.id,children:[n.name," ",n.sharedUpdate&&`(${r("share.sharedUpdate")})`]},n.id))}),Ce?(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingGroups")}):null,(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.groupsHint")})]}):null,de==="checking"?(0,t.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,t.jsx)(Q,{className:"h-3.5 w-3.5 animate-spin"}),r("share.readinessChecking")]}):de==="failed"?(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessUnavailable")}):rt.length>0?(0,t.jsxs)("div",{role:"status",className:"space-y-2 rounded-md border p-3 text-sm",children:[(0,t.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,t.jsx)(yt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),r("share.readinessTitle")]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessNote")}),(0,t.jsx)("ul",{className:"max-h-48 space-y-2 overflow-y-auto",children:rt.map(n=>{const p=Ft(n);return(0,t.jsxs)("li",{className:"space-y-0.5",children:[(0,t.jsx)("p",{className:"truncate font-medium",title:n.url||void 0,children:Pt(n,r)}),(0,t.jsxs)("p",{className:"text-xs text-muted-foreground",children:[r(p.reason),p.advice?` ${r(p.advice)}`:""]}),n.status==="credentialed"?(0,t.jsx)("button",{type:"button",className:"text-xs underline underline-offset-2 text-primary hover:text-primary/80",onClick:()=>{a(!1),xt("environment")},children:r("share.readinessManageBroker")}):null]},Mt(n))})}),G?.truncated?(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessTruncated",{count:G?.probeCount??0})}):null]}):at>0?(0,t.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,t.jsx)(Qt,{className:"h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"}),r("share.readinessAllReachable",{count:at})]}):null,F==="unauthorized"?(0,t.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,t.jsx)("p",{children:r(m?"share.reauthBody":"share.errorUnauthorized",{shareHost:u})}),m?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(N,{type:"button",variant:"outline",size:"sm",onClick:it,disabled:j,children:[j?(0,t.jsx)(Q,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,t.jsx)(bt,{className:"me-2 h-3.5 w-3.5"}),r("share.reauthSignIn")]}),M?(0,t.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:M}):null]}):(0,t.jsxs)(N,{type:"button",variant:"outline",size:"sm",onClick:lt,children:[(0,t.jsx)(ft,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]}):F==="username-required"?(0,t.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,t.jsx)("p",{children:r("share.usernameRequired",{shareHost:u})}),(0,t.jsxs)(N,{type:"button",variant:"outline",size:"sm",onClick:()=>{ie(i)},children:[(0,t.jsx)(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.openAccountSettings")]})]}):H?(0,t.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:H}):null,(0,t.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,t.jsx)(N,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")}),(0,t.jsx)(N,{type:"button",onClick:()=>{Bt()},disabled:ra({uploading:$==="uploading",titleValid:tt,organizationRequired:Me,publicBlocked:st}),children:$==="uploading"?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(Q,{className:"me-2 h-3.5 w-3.5 animate-spin"}),r("share.sharing")]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(Ue,{className:"me-2 h-3.5 w-3.5"}),r(aa(re.length))]})})]})]}):(0,t.jsxs)("div",{className:"space-y-3",children:[qe&&(0,t.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:qe}),be&&(0,t.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:be}),Rt?(0,t.jsx)("div",{className:"flex items-center justify-center py-6",children:(0,t.jsx)(Q,{className:"h-5 w-5 animate-spin text-muted-foreground"})}):He?(0,t.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.sharesUnsupported",{shareHost:He})}):pe.length===0?be?null:(0,t.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.noActiveShares")}):(0,t.jsx)("div",{className:"max-h-60 space-y-2 overflow-y-auto pe-1",children:pe.map(n=>(0,t.jsxs)("div",{className:"flex items-center justify-between gap-2 rounded-md border p-2.5 text-xs",children:[(0,t.jsxs)("div",{className:"min-w-0 flex-1 space-y-1",children:[(0,t.jsx)("p",{className:"truncate font-medium",children:n.title||n.projectSlug}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center gap-1.5 text-muted-foreground",children:[(0,t.jsx)("span",{children:r(Hr[n.visibility])}),(0,t.jsx)("span",{children:"•"}),(0,t.jsx)("span",{children:r(qr[n.role])}),n.hasPassword&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"•"}),(0,t.jsxs)("span",{className:"flex items-center gap-1",children:[(0,t.jsx)(tr,{className:"h-3 w-3"}),r("share.passwordProtected")]})]}),n.expiresAt&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"•"}),(0,t.jsxs)("span",{children:[r("share.expires")," ",new Date(n.expiresAt).toLocaleDateString(c.language)]})]})]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-1",children:[(0,t.jsx)(N,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.copyLink"),title:r("share.copyLink"),onClick:()=>ot(n.id,n.projectUrl),children:I===n.id?(0,t.jsx)(Ve,{className:"h-3.5 w-3.5"}):(0,t.jsx)(Te,{className:"h-3.5 w-3.5"})}),(0,t.jsx)(N,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.open"),title:r("share.open"),onClick:()=>{ie(n.projectUrl)},children:(0,t.jsx)(fe,{className:"h-3.5 w-3.5"})}),(0,t.jsx)(N,{type:"button",variant:"destructive",size:"sm","aria-label":we===n.id?r("share.revoking"):r("share.revoke"),title:r("share.revoke"),disabled:we!==null,onClick:()=>{Dt(n.id)},children:we===n.id?(0,t.jsx)(Q,{className:"h-3.5 w-3.5 animate-spin"}):(0,t.jsx)(ar,{className:"h-3.5 w-3.5"})})]})]},n.id))}),(0,t.jsx)("div",{className:"flex justify-end pt-2",children:(0,t.jsx)(N,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")})})]})]}):(0,t.jsxs)("div",{className:"space-y-4 text-sm",children:[(0,t.jsxs)("div",{className:"flex border-b border-border",children:[(0,t.jsx)("button",{type:"button",className:oe(A!=="publish"),onClick:()=>x("create"),children:r("share.createShare")}),(0,t.jsx)("button",{type:"button",className:oe(A==="publish"),onClick:()=>x("publish"),children:r("share.publishApp.tabLabel")})]}),A==="publish"?(0,t.jsx)($t,{initialTitle:S||s,getProject:l,onClose:()=>a(!1)}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(It,{problems:re,shareHost:u}),m?(0,t.jsxs)("div",{className:"space-y-2 rounded-md border p-3",children:[(0,t.jsx)("p",{className:"font-medium",children:r("share.oauthTitle")}),(0,t.jsx)("p",{className:"text-muted-foreground",children:r("share.oauthSetupDescription",{shareHost:u})}),(0,t.jsxs)(N,{ref:m?$e:void 0,type:"button",onClick:it,disabled:j,children:[j?(0,t.jsx)(Q,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,t.jsx)(bt,{className:"me-2 h-3.5 w-3.5"}),j?r("share.oauthSigningIn"):r("share.oauthSignIn",{shareHost:u})]}),M?(0,t.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:M}):null]}):null,(0,t.jsx)("p",{className:"text-muted-foreground",children:r("share.setupIntro",{shareHost:u})}),(0,t.jsxs)("ol",{className:"space-y-3",children:[(0,t.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,t.jsx)("p",{className:"font-medium",children:r("share.step1Title")}),(0,t.jsx)("p",{className:"text-muted-foreground",children:r("share.step1Description",{shareHost:u})}),(0,t.jsxs)(N,{ref:m?void 0:$e,type:"button",variant:"outline",onClick:()=>{ie(i)},children:[(0,t.jsx)(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.getToken")]})]}),(0,t.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,t.jsx)("p",{className:"font-medium",children:r("share.step2Title")}),(0,t.jsx)("p",{className:"text-muted-foreground",children:r("share.step2Description")}),(0,t.jsxs)(N,{type:"button",onClick:lt,children:[(0,t.jsx)(ft,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]})]})]})]})]})}):(0,t.jsx)(mt,{open:e,onOpenChange:a,children:(0,t.jsx)(dt,{className:"sm:max-w-lg",children:(0,t.jsxs)(ht,{children:[(0,t.jsxs)(pt,{className:"flex items-center gap-2",children:[(0,t.jsx)(Ue,{className:"h-4 w-4"}),r("share.title")]}),(0,t.jsx)(ut,{children:r("gallery.errorNotConfigured")})]})})})}export{oa as ShareProjectDialog};
