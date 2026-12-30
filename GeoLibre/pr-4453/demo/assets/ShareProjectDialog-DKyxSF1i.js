import{o as dt}from"./rolldown-runtime-5tRUasCf.js";import{i as Yt}from"./store-DGaQAUhS.js";import{o as Gt}from"./vector-layer-sync-CZJL4j6d.js";import{t as A}from"./button-BSk-hmvQ.js";import{a as ut,i as pt,n as ht,r as mt,t as ft}from"./dialog-Blpv7b-v.js";import{t as le}from"./input-BKFGl6pN.js";import{t as T}from"./label-C2bPKRJf.js";import{t as Q}from"./select-C9zc0KKo.js";import{t as Te}from"./check-BPbcC0ez.js";import{t as Ht}from"./circle-check-1eEmCQXk.js";import{t as Ue}from"./copy-Dvn0GO4h.js";import{t as fe}from"./external-link-BiPtAyS6.js";import{t as gt}from"./key-round-BZXIXJAb.js";import{t as ee}from"./loader-circle-CnqeHhYv.js";import{n as Xt,t as xt}from"./log-in-BrvnAyDJ.js";import{t as Be}from"./share-2-Y2XV2yAn.js";import{t as qt}from"./trash-BDTmPSq-.js";import{t as bt}from"./triangle-exclamation-point-BmfexVbr.js";import{t as Wt}from"./react-BkhKROlz.js";import{r as Oe}from"./createLucideIcon-5JGrP9iV.js";import{b as Kt}from"./useDesktopSettings-y4Cq7Jzx.js";import{t as de}from"./open-external-jA76mxq4.js";import{T as yt,g as Zt,l as vt,t as wt,w as Jt,x as Qt,y as er}from"./share-oauth-D9FYIeQH.js";import{_ as tr,c as rr,d as ar,m as sr,o as nr,p as ir,s as lr,u as jt,y as or}from"./share-fetch-Dw172xWF.js";import{a as cr}from"./file-name-DZhyMIDq.js";import{a as dr,o as ur,t as pr}from"./credentials-DI1WQZuC.js";import{a as hr}from"./three-d-tiles-BdgL2JPE.js";import{f as mr}from"./vector-loader-Ce5fx0l3.js";import{a as St}from"./credential-broker-UaQAgRz7.js";import{t as kt}from"./fetch-error-CDE3z9rh.js";import{a as Nt}from"./settings-sections-B_G6bh3E.js";import{C as fr}from"./project-Gu1BpwwK.js";import{t as gr}from"./download-Dag955TE.js";import{t as xr}from"./eye-B7vPHxpX.js";import{t as br}from"./eye-off-CHyEVY2R.js";import{n as yr}from"./visibility-CG0Li-zT.js";import{x as vr}from"./tauri-io-DoHmf9CO.js";import{t as wr}from"./jsx-runtime-C7SY2e1g.js";import{_ as jr,b as Sr,d as kr,r as Nr,u as Ar}from"./share-gallery-CnOZwh4Z.js";var c=dt(Wt(),1),ge={local:5,credentialed:4,missing:3,blocked:2,unchecked:1,reachable:0};function De(e){return typeof e=="string"&&e.trim()!==""}function _e(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Er(e){return typeof e=="string"?e.trim()!=="":Array.isArray(e)?e.length>0:_e(e)?Object.keys(e).length>0:e!=null}function xe(e,a=0){if(a>=12)return!1;if(Array.isArray(e))return e.some(s=>xe(s,a+1));if(!_e(e))return!1;for(const[s,i]of Object.entries(e))if(pr(s)&&Er(i)||xe(i,a+1))return!0;return!1}function Cr(e){return/\{[a-z0-9_-]+(?::[a-z0-9_-]+)?\}/i.test(e)}function Lr(e){const a=e.replace(/\{([a-z0-9_-]+(?::[a-z0-9_-]+)?)\}/gi,(i,r)=>{const d=r.toLowerCase();if(d==="z"||d==="x"||d==="y"||d==="-y")return"0";const l=/^date:(.+)$/i.exec(r)?.[1];return l?l.replace(/YYYY/g,"2000").replace(/YY/g,"00").replace(/MM/g,"01").replace(/DD/g,"01").replace(/HH/g,"00").replace(/mm/g,"00").replace(/ss/g,"00"):"0"});let s;try{s=new URL(a)}catch{return null}return s.protocol!=="http:"&&s.protocol!=="https:"?null:s.toString()}function Ye(e){const a=e.trim();if(a===""||a.startsWith("data:")||/^\/broker\/[A-Za-z0-9_-]+(?:\/|$|[?#])/.test(a))return null;if(a.startsWith("blob:"))return{status:"local",reason:"local-file",probeUrl:null};if(a.startsWith("file://")||/^[\\/]{2}/.test(a)||cr(a))return{status:"local",reason:"local-file",probeUrl:null};if(!/^https?:\/\//i.test(a))return null;let s;try{s=new URL(a)}catch{return null}return mr(s.hostname)?{status:"local",reason:"private-host",probeUrl:null}:ur(a)!==a?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:hr(a)?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:{status:"unchecked",reason:"ok",probeUrl:Lr(a)}}function $r(e){const a=e.source??{},s=e.metadata??{},i=[],r=(l,u)=>{De(u)&&i.push({field:l,url:u.trim()})};r("source.url",a.url),r("source.data",a.data),r("source.baseUrl",a.baseUrl),r("source.arcgisQueryUrl",a.arcgisQueryUrl),Array.isArray(a.tiles)&&a.tiles.forEach((l,u)=>r(`source.tiles[${u}]`,l)),Array.isArray(a.urls)&&a.urls.forEach((l,u)=>r(`source.urls[${u}]`,l)),r("metadata.originalUrl",s.originalUrl),r("metadata.tileUrl",s.tileUrl),r("metadata.localFilePath",s.localFilePath),r("metadata.localBytesUrl",s.localBytesUrl),r("layer.sourcePath",e.sourcePath);const d=new Set;return i.filter(l=>d.has(l.url)?!1:(d.add(l.url),!0))}function Mr(e,a){if(a?.has(e.id)||e.geojson||e.datasetId||e.geoarrow||(e.metadata??{}).embeddedGeoJSON)return!0;const s=(e.source??{}).data;return _e(s)||Array.isArray(s)}function At(e){const a=[];for(const s of e.layers){const i=Mr(s,e.embeddedLayerIds),r=$r(s);if(i)continue;if(r.length===0){a.push({layerId:s.id,label:s.name,field:"source",url:"",probeUrl:null,status:"local",reason:"no-source"});continue}const d=xe(s.source)||xe(s.metadata);for(const l of r){let u=Ye(l.url);u&&(u.status==="local"&&(l.field==="metadata.localFilePath"||l.field==="metadata.localBytesUrl")&&(u={...u,reason:"local-file"}),a.push({layerId:s.id,label:s.name,field:l.field,url:l.url,...d&&u.status==="unchecked"?{probeUrl:null,status:"credentialed",reason:"credential-stripped"}:u}))}}if(De(e.basemapStyleUrl)){const s=Ye(e.basemapStyleUrl);s&&a.push({layerId:null,label:"",field:"basemapStyleUrl",url:e.basemapStyleUrl.trim(),...s})}for(const[s,i]of(e.pluginManifestUrls??[]).entries()){if(!De(i)||!/^https?:\/\//i.test(i))continue;const r=Ye(i);r&&a.push({layerId:null,label:"",field:`plugins.manifestUrls[${s}]`,url:i.trim(),...r})}return a}var Pr=new Set([400,403,405,501]);function Ge(e,a){const s=St(a);return s==="cap-reached"?{status:"credentialed",reason:"broker-cap-reached"}:s==="expired"||s==="revoked"||s==="origin-denied"?{status:"credentialed",reason:"broker-unavailable"}:e===401||e===403||e===407?{status:"credentialed",reason:"auth-required"}:e===404||e===410?{status:"missing",reason:"not-found"}:e>=500||e===429?{status:"unchecked",reason:"ok"}:{status:"reachable",reason:"ok"}}async function Fr(e,a,s,i){const r=AbortSignal.timeout(s),d=i?AbortSignal.any([i,r]):r,l=async u=>a(e,{method:u,credentials:"omit",cache:"no-store",redirect:"follow",...u==="GET"?{headers:{Range:"bytes=0-0"}}:{},signal:d});try{const u=await l("HEAD"),g=u.headers?.get("x-geolibre-broker-status")??null,m=St(g);if(m==="cap-reached"||m==="expired"||m==="revoked"||m==="origin-denied"||!Pr.has(u.status))return Ge(u.status,g);try{const v=await l("GET");return Ge(v.status,v.headers?.get("x-geolibre-broker-status")??null)}catch(v){const j=kt(v);return j.kind==="abort"?{status:"unchecked",reason:"aborted"}:j.kind==="timeout"?{status:"unchecked",reason:"timeout"}:Ge(u.status,g)}}catch(u){const g=kt(u);return g.kind==="abort"?{status:"unchecked",reason:"aborted"}:g.kind==="timeout"?{status:"unchecked",reason:"timeout"}:g.kind==="network"?{status:"blocked",reason:"cors"}:{status:"unchecked",reason:"ok"}}}async function zr(e,a={}){const s=a.fetchImpl??globalThis.fetch,i=a.timeoutMs??6e3,r=a.maxProbes??16,d=new Set;for(const m of e)m.status!=="unchecked"||!m.probeUrl||d.add(m.probeUrl);const l=[...d].slice(0,r),u=d.size>l.length,g=new Map;if(typeof s=="function"){const m=await Promise.all(l.map(v=>Fr(v,s,i,a.signal)));l.forEach((v,j)=>g.set(v,m[j]))}return{refs:e.map(m=>{if(m.status!=="unchecked"||!m.probeUrl)return m;const v=g.get(m.probeUrl);return v?v.status==="missing"&&Cr(m.url)?{...m,status:"reachable",reason:"ok"}:{...m,...v}:{...m,reason:"probe-budget"}}),probeCount:g.size,truncated:u}}function Et(e){const a=new Map;for(const s of e){const i=s.layerId??`${s.field}:${s.url}`,r=a.get(i),d={layerId:s.layerId,label:s.label,field:s.field,status:s.status,reason:s.reason,url:s.url};(!r||ge[d.status]>ge[r.status])&&a.set(i,d)}return[...a.values()]}function Ct(e){return e.status==="local"&&e.reason!=="private-host"}function Rr(e){return Et(At(e).filter(Ct))}async function Ir(e,a={}){const{refs:s,probeCount:i,truncated:r}=await zr(At(e),a),d=Et(s);return{items:d,problems:d.filter(l=>l.status!=="reachable").sort((l,u)=>ge[u.status]-ge[l.status]),probeCount:i,truncated:r}}function Vr(e,a={}){const s={...dr(yr(e)).project};delete s.comments,delete s.plugins;const i=s.appParameters??[],r=s.widgets??[],d=s.storymap?.chapters??[],l=d.length>0&&r.length>0?"story-dashboard":r.length>0?"split":i.length>0?"sidebar":"kiosk";return{version:1,title:a.title?.trim()||s.name||"GeoLibre Map App",subtitle:a.subtitle?.trim()||"",layout:a.layout??l,theme:a.theme??"system",allowLayerToggle:a.allowLayerToggle??!0,allowExport:a.allowExport??!1,showLegend:a.showLegend??!0,parameters:i,widgets:r,storyChapters:d,...a.shareUrl?{shareUrl:a.shareUrl}:{},projectSnapshot:s}}function f(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Tr(e){return JSON.stringify(e).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function Lt(e){if(!e)return null;try{const a=new URL(e);if((a.protocol==="https:"||a.protocol==="http:")&&!a.username&&!a.password)return a.toString()}catch{}return null}var Ur=Lt,Br=`(function(){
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
      if (l.visible === false) return;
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
    viewState.zoom = Math.max(1, Math.min(16, Math.log2(1.5 / span)));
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
          var item = list[k];
          if (!item || item.id !== pid) continue;
          // Keep synthetic "All" ("") select filter viewer-only when "" is not
          // a declared option so exported project JSON remains schema-valid.
          if (item.type === "select" && nextVal === "" && Array.isArray(item.options) && !item.options.some(function(o) { return o && o.value === ""; })) {
            continue;
          }
          item.value = nextVal;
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
})();`;function Or(e){const a=f(e.id),s=f(e.label),i=f(e.type);if(e.type==="boolean")return`<label class="gl-param"><span class="gl-param-label">${s}</span><input type="checkbox" data-param-id="${a}"${e.value?" checked":""} /><span class="gl-param-type">${i}</span></label>`;if(e.type==="number"){const d=typeof e.min=="number"?` min="${f(String(e.min))}"`:"",l=typeof e.max=="number"?` max="${f(String(e.max))}"`:"",u=Number.isFinite(e.value)?e.value:0;return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="number" data-param-id="${a}"${d}${l}${` value="${f(String(u))}"`} /><span class="gl-param-type">${i}</span></div>`}if(e.type==="select"&&Array.isArray(e.options)&&e.options.length>0){const d=e.value||e.defaultValue||"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><select class="gl-input-inline" data-param-id="${a}">${['<option value="">All</option>',...e.options.map(l=>{const u=l.value===d?" selected":"";return`<option value="${f(l.value)}"${u}>${f(l.label??l.value)}</option>`})].join("")}</select><span class="gl-param-type">${i}</span></div>`}if(e.type==="date-range")return`<div class="gl-param"><span class="gl-param-label">${s}</span><span class="gl-param-dates"><input class="gl-input-inline" type="date" data-param-id="${a}" data-param-part="start" value="${f(String(e.value?.[0]??e.defaultValue?.[0]??""))}" aria-label="${s} start" /><input class="gl-input-inline" type="date" data-param-id="${a}" data-param-part="end" value="${f(String(e.value?.[1]??e.defaultValue?.[1]??""))}" aria-label="${s} end" /></span></div>`;if(e.type==="aoi")return`<div class="gl-param"><span class="gl-param-label">${s}</span><span class="gl-param-type">${e.value?"AOI active":"Whole extent"}</span></div>`;const r=e.value||e.defaultValue||"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="text" data-param-id="${a}"${` value="${f(String(r))}"`} /><span class="gl-param-type">${i}</span></div>`}function $t(e){return e.layers.filter(a=>!a.geojson||!Array.isArray(a.geojson.features)).map((a,s)=>({id:a.id||`layer-${s}`,name:a.name,type:a.type}))}function ue(e,a){if(!Array.isArray(e)||e.length===0)return!0;const s=e[0],i=l=>Array.isArray(l)?l[0]==="get"&&typeof l[1]=="string"?a?.[l[1]]:l[0]==="literal"?l[1]:ue(l,a):l;if(s==="all")return e.slice(1).every(l=>ue(l,a));if(s==="any")return e.slice(1).some(l=>ue(l,a));if(s==="!")return!ue(e[1],a);if(s==="has"){const l=String(e[1]);return!!(a&&Object.prototype.hasOwnProperty.call(a,l)&&a[l]!=null)}if(s==="!has"){const l=String(e[1]);return!(a&&Object.prototype.hasOwnProperty.call(a,l)&&a[l]!=null)}const r=i(e[1]),d=i(e[2]);return s==="=="?r===d:s==="!="?r!==d:s==="<"?Number(r)<Number(d):s==="<="?Number(r)<=Number(d):s===">"?Number(r)>Number(d):s===">="?Number(r)>=Number(d):s==="in"?Array.isArray(d)?d.includes(r):typeof d=="string"?d.includes(String(r)):e.slice(2).includes(r):!0}function Dr(e){const i=o=>(o+180)/360,r=o=>{const b=Math.max(-85,Math.min(85,o))*Math.PI/180;return(1-Math.log(Math.tan(b)+1/Math.cos(b))/Math.PI)/2};let d=1/0,l=1/0,u=-1/0,g=-1/0;const m=o=>{if(!(!Array.isArray(o)||o.length===0)){if(typeof o[0]=="number"&&typeof o[1]=="number"){o[0]<d&&(d=o[0]),o[0]>u&&(u=o[0]),o[1]<l&&(l=o[1]),o[1]>g&&(g=o[1]);return}for(const b of o)m(b)}};for(const o of e.layers)if(!(o.visible===!1||!o.geojson?.features))for(const b of o.geojson.features)b?.geometry&&"coordinates"in b.geometry&&m(b.geometry.coordinates);let v=i(e.mapView.center[0]??0),j=r(e.mapView.center[1]??20),_=e.mapView.zoom??2;if(Number.isFinite(d)&&Number.isFinite(u)){const o=i(d),b=i(u),N=r(g),E=r(l);v=(o+b)/2,j=(N+E)/2;const R=Math.max(5e-4,b-o),P=Math.max(5e-4,E-N),I=Math.min(1.6/R,1.6/P);_=Math.max(1,Math.min(16,Math.log2(I)))}const z=Math.pow(2,_)*Math.min(800,500)*.5,U=o=>[(i(o[0])-v)*z+800/2,(r(o[1])-j)*z+500/2],S=(o,b)=>typeof o=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(o.trim())?o.trim():b,x=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],k=[],B=o=>o.map((b,N)=>{const E=U(b);return`${N===0?"M":"L"}${E[0].toFixed(1)},${E[1].toFixed(1)}`}).join(" ");return e.layers.forEach((o,b)=>{if(o.visible===!1||!o.geojson?.features?.length)return;const N=x[b%x.length],E=f(S(o.style?.fillColor,N)),R=f(S(o.style?.strokeColor,N)),P=f(S(o.style?.strokeColor,"#0f172a")),I=Number.isFinite(o.opacity)?Math.max(0,Math.min(1,o.opacity)):.85,Y=Number.isFinite(o.style?.fillOpacity)?Math.max(0,Math.min(1,o.style.fillOpacity)):.55,$=Number.isFinite(o.style?.strokeWidth)?o.style.strokeWidth:2,q=Number.isFinite(o.style?.circleRadius)?Math.max(3,Math.min(14,o.style.circleRadius)):5,F=[];for(const O of o.geojson.features){if(!O?.geometry||Array.isArray(o.filterExpression)&&!ue(o.filterExpression,O.properties))continue;const C=O.geometry;if(C.type==="Point"){const[L,w]=U(C.coordinates);F.push(`<circle cx="${L.toFixed(1)}" cy="${w.toFixed(1)}" r="${q}" fill="${E}" stroke="#ffffff" stroke-width="1.2" />`)}else if(C.type==="MultiPoint")for(const L of C.coordinates){const[w,V]=U(L);F.push(`<circle cx="${w.toFixed(1)}" cy="${V.toFixed(1)}" r="4" fill="${E}" />`)}else if(C.type==="LineString")F.push(`<path d="${B(C.coordinates)}" fill="none" stroke="${R}" stroke-width="${$}" />`);else if(C.type==="MultiLineString"){const L=C.coordinates.map(B).join(" ");F.push(`<path d="${L}" fill="none" stroke="${R}" stroke-width="${$}" />`)}else if(C.type==="Polygon"){const L=C.coordinates.map(w=>`${B(w)} Z`).join(" ");F.push(`<path d="${L}" fill="${E}" fill-opacity="${Y}" stroke="${P}" stroke-width="1" />`)}else if(C.type==="MultiPolygon"){const L=C.coordinates.flatMap(w=>w.map(V=>`${B(V)} Z`)).join(" ");F.push(`<path d="${L}" fill="${E}" fill-opacity="${Y}" stroke="${P}" stroke-width="1" />`)}}F.length>0&&k.push(`<g data-static-layer="${f(o.id||`layer-${b}`)}" opacity="${I}">${F.join("")}</g>`)}),k.join("")}function _r(e){const a=f(e.title),s=f(e.subtitle),i=Ur(e.shareUrl),r=e.parameters.map(Or).join(""),d=e.storyChapters.map((x,k)=>`<button type="button" class="gl-chapter" data-gl-chapter-idx="${k}"><h3>${k+1}. ${f(x.title||`Chapter ${k+1}`)}</h3>${x.description?`<p>${f(x.description)}</p>`:""}</button>`).join(""),l=e.widgets.map(x=>`<div class="gl-widget"><div class="gl-widget-title">${f(x.title||x.type)}</div><div class="gl-widget-meta">${f(x.type)}</div></div>`).join(""),u=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],g=$t(e.projectSnapshot),m=e.projectSnapshot.layers.map((x,k)=>{const B=f(x.id||`layer-${k}`),o=f(x.name),b=f(x.type),N=x.style?.fillColor??x.style?.strokeColor,E=typeof N=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(N.trim())?f(N.trim()):u[k%u.length],R=e.showLegend?`<span class="gl-swatch" style="background:${E}"></span>`:"",P=x.visible!==!1?" checked":"";return e.allowLayerToggle?`<li class="gl-layer-item"><label class="gl-layer-toggle"><input type="checkbox" data-gl-layer-toggle="${B}"${P} />${R}<span>${o}</span></label><span class="gl-widget-meta">${b}</span></li>`:`<li class="gl-layer-item"><span class="gl-layer-toggle">${R}<span>${o}</span></span><span class="gl-widget-meta">${b}</span></li>`}).join(""),v=(e.showLegend||e.allowLayerToggle)&&e.projectSnapshot.layers.length>0,j=!i&&g.length>0?`<p class="gl-offline-note">${f(`${g.length} layer(s) without embedded vector data (${g.map(x=>x.name).join(", ")}) require a hosted share URL and are not rendered offline.`)}</p>`:"",_=v?`<div class="${e.showLegend?"gl-legend":"gl-layers"}" aria-label="${e.showLegend?"Map legend":"Map layers"}"><div class="gl-section-label">${e.showLegend?"Legend":"Layers"}</div><ul class="gl-layer-list">${m}</ul>${j}</div>`:j,z=i?"":Dr(e.projectSnapshot),U=i?`<iframe class="gl-map-frame" src="${f(i)}" title="${a}" loading="lazy" allowfullscreen></iframe>`:`<div class="gl-map-stage" id="geolibre-map-stage" data-center="${f(e.projectSnapshot.mapView.center.join(","))}" data-zoom="${f(String(e.projectSnapshot.mapView.zoom))}">
        <div class="gl-map-toolbar">
          <div class="gl-map-controls">
            <button type="button" class="gl-btn" id="gl-zoom-in" aria-label="Zoom in">+</button>
            <button type="button" class="gl-btn" id="gl-zoom-out" aria-label="Zoom out">-</button>
            <button type="button" class="gl-btn" id="gl-zoom-reset">Reset</button>
            ${e.allowExport?'<button type="button" class="gl-btn" id="gl-export-json">Export JSON</button>':""}
          </div>
          <input type="search" id="gl-quick-filter" class="gl-filter-input" placeholder="Filter features..." aria-label="Filter features" />
        </div>
        <svg id="geolibre-map-svg" class="gl-map-svg" viewBox="0 0 800 500" role="img" aria-label="${a} interactive map">${z}</svg>
        <div id="geolibre-feature-popup" class="gl-popup" hidden></div>
        <div id="geolibre-map-status" class="gl-status-bar">Center: ${f(e.projectSnapshot.mapView.center.map(x=>x.toFixed(3)).join(", "))} | Zoom ${f(String(e.projectSnapshot.mapView.zoom))}</div>
      </div>`,S=e.layout==="sidebar"||e.layout==="story-dashboard"||e.parameters.length>0||e.storyChapters.length>0||!i&&(e.allowLayerToggle||e.showLegend)&&e.projectSnapshot.layers.length>0;return`<!doctype html>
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
  main { flex: 1; display: grid; grid-template-columns: ${S?"320px 1fr":"1fr"}; min-height: 0; }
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
  <main data-layout="${f(e.layout)}">
    ${S?`<aside>${r}${d}${i?"":_}${!r&&!d&&!_?'<p class="gl-widget-meta">Interactive controls</p>':""}</aside>`:""}
    <div class="gl-stage">
      ${U}
      ${l?`<section class="gl-widgets">${l}</section>`:""}
    </div>
  </main>
  <script id="geolibre-app-spec" type="application/json">${Tr({version:e.version,title:e.title,layout:e.layout,theme:e.theme,allowLayerToggle:e.allowLayerToggle,allowExport:e.allowExport,showLegend:e.showLegend,parameters:e.parameters,widgets:e.widgets,storyChapters:e.storyChapters,project:i?void 0:e.projectSnapshot})}<\/script>
  ${i?"":`<script>${Br}<\/script>`}
</body>
</html>`}var t=dt(wr(),1);function Mt({initialTitle:e,initialShareUrl:a="",getProject:s,onClose:i}){const{t:r}=Oe(),[d,l]=c.useState(e||"GeoLibre Map App"),[u,g]=c.useState(""),[m,v]=c.useState("sidebar"),[j,_]=c.useState("system"),[z,U]=c.useState(!0),[S,x]=c.useState(!0),[k,B]=c.useState(!1),[o,b]=c.useState(a),[N,E]=c.useState(!1),[R,P]=c.useState(null),[I,Y]=c.useState(null),[$,q]=c.useState([]),[F,O]=c.useState(0),[C,L]=c.useState(!1),w=c.useRef(null),V=c.useRef(0),W=c.useRef(0),K=()=>{W.current+=1,E(!0),P(null)},te=()=>{W.current=Math.max(0,W.current-1),W.current===0&&E(!1)};c.useEffect(()=>()=>{w.current!==null&&window.clearTimeout(w.current)},[]),c.useEffect(()=>{a&&b(a)},[a]),c.useEffect(()=>{V.current+=1,Y(null)},[d,u,m,j,z,S,k,o]);const re=async()=>{const h=o.trim();if(h&&!Lt(h))throw new Error(r("share.publishApp.invalidShareUrl"));const M=d.trim()||"GeoLibre Map App",{content:ae,redactedCount:se=0}=await s(M);O(se);const Z=fr(ae),be=h?[]:$t(Z);return q(be.map(ne=>ne.name)),{html:_r(Vr(Z,{title:M,subtitle:u,layout:m,theme:j,allowLayerToggle:z,showLegend:S,allowExport:k,...h?{shareUrl:h}:{}})),filename:`${M.replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"geolibre-app"}.html`}},oe=async()=>{if(I){V.current+=1,Y(null);return}const h=++V.current;K();try{const{html:M}=await re();V.current===h&&Y(M)}catch(M){V.current===h&&P(M instanceof Error?M.message:String(M))}finally{te()}},he=async()=>{K();try{const{html:h,filename:M}=await re(),ae=new TextEncoder().encode(h);await vr(ae,{defaultName:M,mimeType:"text/html",filters:[{name:"HTML",extensions:["html"]}],browserTypes:[{description:"HTML",accept:{"text/html":[".html"]}}]})}catch(h){P(h instanceof Error?h.message:String(h))}finally{te()}},me=async()=>{K();try{const{html:h}=await re();await navigator.clipboard.writeText(h),L(!0),w.current!==null&&window.clearTimeout(w.current),w.current=window.setTimeout(()=>{w.current=null,L(!1)},1800)}catch(h){P(h instanceof Error?h.message:String(h))}finally{te()}};return t.jsxs("div",{className:"space-y-3","data-testid":"publish-app-tab",children:[t.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"publish-app-title",children:r("share.publishApp.title")}),t.jsx(le,{id:"publish-app-title",value:d,onChange:h=>l(h.target.value),placeholder:r("share.publishApp.titlePlaceholder")})]}),t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"publish-app-subtitle",children:r("share.publishApp.subtitle")}),t.jsx(le,{id:"publish-app-subtitle",value:u,onChange:h=>g(h.target.value),placeholder:r("share.publishApp.subtitlePlaceholder")})]})]}),t.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"publish-app-layout",children:r("share.publishApp.layout")}),t.jsxs(Q,{id:"publish-app-layout",value:m,onChange:h=>v(h.target.value),children:[t.jsx("option",{value:"sidebar",children:r("share.publishApp.layoutSidebar")}),t.jsx("option",{value:"split",children:r("share.publishApp.layoutSplit")}),t.jsx("option",{value:"story-dashboard",children:r("share.publishApp.layoutStoryDashboard")}),t.jsx("option",{value:"kiosk",children:r("share.publishApp.layoutKiosk")})]})]}),t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"publish-app-theme",children:r("share.publishApp.theme")}),t.jsxs(Q,{id:"publish-app-theme",value:j,onChange:h=>_(h.target.value),children:[t.jsx("option",{value:"system",children:r("share.publishApp.themeSystem")}),t.jsx("option",{value:"light",children:r("share.publishApp.themeLight")}),t.jsx("option",{value:"dark",children:r("share.publishApp.themeDark")})]})]})]}),t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"publish-app-share-url",children:r("share.publishApp.shareUrlOptional")}),t.jsx(le,{id:"publish-app-share-url",value:o,onChange:h=>b(h.target.value),placeholder:r("share.publishApp.shareUrlPlaceholder")}),t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.publishApp.offlineFallbackHint")})]}),t.jsxs("div",{className:"flex flex-wrap gap-4 text-xs",children:[t.jsxs("label",{className:"flex items-center gap-1.5",children:[t.jsx("input",{type:"checkbox",checked:z,onChange:h=>U(h.target.checked)}),r("share.publishApp.allowLayerToggle")]}),t.jsxs("label",{className:"flex items-center gap-1.5",children:[t.jsx("input",{type:"checkbox",checked:S,onChange:h=>x(h.target.checked)}),r("share.publishApp.showLegend")]}),t.jsxs("label",{className:"flex items-center gap-1.5",children:[t.jsx("input",{type:"checkbox",checked:k,onChange:h=>B(h.target.checked)}),r("share.publishApp.allowExport")]})]}),!o.trim()&&t.jsx("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.offlineDataNotice")}),F>0&&t.jsx("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.redactedNotice",{count:F})}),!o.trim()&&$.length>0&&t.jsx("p",{role:"status",className:"rounded-md border border-amber-500/40 bg-amber-500/10 p-2 text-xs text-amber-800 dark:text-amber-200",children:r("share.publishApp.unsupportedLayersWarning",{count:$.length,names:$.slice(0,3).join(", ")})}),I&&t.jsxs("div",{className:"space-y-1",children:[t.jsx("div",{className:"overflow-hidden rounded-md border",children:t.jsx("iframe",{title:r("share.publishApp.previewTitle"),srcDoc:I,sandbox:"allow-scripts",className:"h-64 w-full border-0"})}),!o.trim()&&t.jsx("p",{className:"text-[11px] text-muted-foreground",children:r("share.publishApp.previewStaticHint")})]}),R&&t.jsx("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-xs text-destructive",children:R}),t.jsxs("div",{className:"flex flex-wrap items-center justify-end gap-2 pt-1",children:[t.jsx(A,{type:"button",variant:"outline",size:"sm",onClick:i,children:r("common.cancel")}),t.jsxs(A,{type:"button",variant:"secondary",size:"sm",disabled:N,onClick:()=>{oe()},children:[I?t.jsx(br,{className:"me-1.5 h-3.5 w-3.5"}):t.jsx(xr,{className:"me-1.5 h-3.5 w-3.5"}),r(I?"share.publishApp.hidePreview":"share.publishApp.preview")]}),t.jsxs(A,{type:"button",variant:"secondary",size:"sm",disabled:N,onClick:()=>{me()},children:[C?t.jsx(Te,{className:"me-1.5 h-3.5 w-3.5"}):t.jsx(Ue,{className:"me-1.5 h-3.5 w-3.5"}),r(C?"share.publishApp.copied":"share.publishApp.copyHtml")]}),t.jsxs(A,{type:"button",size:"sm",disabled:N,onClick:()=>{he()},children:[N?t.jsx(ee,{className:"me-1.5 h-3.5 w-3.5 animate-spin"}):t.jsx(gr,{className:"me-1.5 h-3.5 w-3.5"}),r("share.publishApp.downloadHtml")]})]})]})}var Yr="https://geolibre.app/user-guide/projects/#sharing-local-data";function Gr(e=ar()){return e?`${e}/settings`:null}function Hr(e,a){return{layers:e.layers,basemapStyleUrl:e.basemapVisible?e.basemapStyleUrl:null,pluginManifestUrls:e.projectPlugins?.manifestUrls??[],embeddedLayerIds:new Set(e.layers.filter(a).map(s=>s.id))}}function Pt(e,a){return e.label?e.label:e.field==="basemapStyleUrl"?a("share.readinessBasemapLabel"):a("share.readinessPluginLabel")}function Ft(e){if(e.status==="unchecked")return{reason:"share.readinessReasonUnchecked",advice:null};switch(e.reason){case"credential-stripped":return{reason:"share.readinessReasonCredentialStripped",advice:"share.readinessAdviceCredential"};case"auth-required":return{reason:"share.readinessReasonAuthRequired",advice:"share.readinessAdviceCredential"};case"broker-cap-reached":return{reason:"share.readinessReasonBrokerCapReached",advice:"share.readinessAdviceBrokerCapReached"};case"broker-unavailable":return{reason:"share.readinessReasonBrokerUnavailable",advice:"share.readinessAdviceBrokerUnavailable"};case"cors":return{reason:"share.readinessReasonCors",advice:"share.readinessAdviceCors"};case"not-found":return{reason:"share.readinessReasonNotFound",advice:"share.readinessAdviceNotFound"};case"local-file":return{reason:"share.readinessReasonLocalFile",advice:"share.readinessAdviceLocal"};case"private-host":return{reason:"share.readinessReasonPrivateHost",advice:"share.readinessAdviceLocal"};case"no-source":return{reason:"share.readinessReasonNoSource",advice:"share.readinessAdviceLocal"};default:return{reason:"share.readinessReasonUnchecked",advice:null}}}function zt(e){return`${e.layerId??e.field}:${e.url}`}function Rt(e){return e.layerId??`${e.field}:${e.url}`}function Xr(e,a){const s=new Set(a.map(Rt)),i=r=>!Ct(r)&&!s.has(Rt(r));return{remoteProblems:e?.problems.filter(i)??[],remoteItemCount:e?.items.filter(i).length??0}}var qr={unlisted:"share.visibilityUnlistedShort",public:"share.visibilityPublicShort",private:"share.visibilityPrivateShort",organization:"share.visibilityOrganizationShort"},Wr={view:"share.roleViewShort",comment:"share.roleCommentShort",edit:"share.roleEditShort"},Kr={role:"share.role",expiry:"share.expiry",password:"share.passwordSetting"};function Zr(e,a){return e.map(s=>a(Kr[s])).join(", ")}var X={visibility:"public",role:"edit",expiresIn:"never",password:""};function Jr(e,a){return a(e)?e.trim():""}function Qr(e,a,s,i){const r=e.filter(Nr),d=r.find(l=>l.id===a)??null;return{ownerOrganizations:r,selectedOrganization:d,publicRestriction:Sr(d),publicBlocked:jr(s,d),organizationRequired:s==="organization"&&!d,showOwnerPicker:r.length>0||i,viewerOnly:!i&&e.length>0&&r.length===0}}function ea(e){return e==="publisher-required"?"share.publicPublisherRequired":"share.publicDisabledByOrgPolicy"}function ta(e,a){return e?e.defaultVisibility:a==="organization"?"unlisted":a}function ra(e,a,s){return{token:a.token,filename:a.filename,content:a.content,visibility:e.visibility,organizationId:e.selectedOrganization?.id,groupIds:e.selectedGroupIds.length>0?[...e.selectedGroupIds]:void 0,role:e.role,expiresIn:e.expiresIn!=="never"?e.expiresIn:void 0,password:e.password.trim()||void 0,signal:s}}function aa(e){return e.uploading||!e.titleValid||e.organizationRequired||e.publicBlocked}function sa(e){return e>0?"share.shareAnyway":"share.shareButton"}function na(e,a,s){if(e instanceof lr&&(e.code==="username-required"||e.code==="unauthorized"))return{kind:"code",code:e.code};const i=s(e);return i?{kind:"message",message:a(i)}:or(e)?{kind:"message",message:a("share.errorProjectTooLarge")}:{kind:"message",message:e instanceof Error?e.message:a("share.errorFallback")}}function ia(e,a,s){const i=s(e);return i?a(i):e instanceof Error?e.message:a("share.sharesErrorFallback")}function la(e,a){return e instanceof Error?e.message:a("share.revokeErrorFallback")}function He(e){return e instanceof DOMException&&e.name==="AbortError"}function pe(e){return`px-3 py-1.5 text-sm font-medium border-b-2 ${e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}var Xe=e=>e instanceof wt?er(e.code):null;function oa(){return Hr(Yt.getState(),Gt)}function It({problems:e,shareHost:a}){const{t:s}=Oe();return e.length===0?null:t.jsxs("div",{role:"alert","data-testid":"share-local-warning",className:"space-y-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm",children:[t.jsxs("p",{className:"flex items-center gap-2 font-medium",children:[t.jsx(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),s("share.localWarningTitle",{count:e.length})]}),t.jsx("p",{className:"text-xs text-muted-foreground",children:s("share.localWarningBody",{shareHost:a})}),t.jsx("ul",{className:"max-h-40 space-y-1 overflow-y-auto",children:e.map(i=>t.jsxs("li",{className:"space-y-0.5",children:[t.jsx("p",{className:"truncate font-medium",title:i.url||void 0,children:Pt(i,s)}),t.jsx("p",{className:"text-xs text-muted-foreground",children:s(Ft(i).reason)})]},zt(i)))}),t.jsxs("p",{className:"text-xs text-muted-foreground",children:[s("share.localWarningAdvice")," ",t.jsx("button",{type:"button",className:"underline underline-offset-2 hover:text-foreground",onClick:()=>{de(Yr)},children:s("share.localWarningLearnMore")})]})]})}function ca({open:e,onOpenChange:a,currentTitle:s,getProject:i}){const{t:r,i18n:d}=Oe(),l=Gr(),u=sr(),g=Kt(n=>n.desktopSettings.shareToken),m=Jt(),v=yt(n=>n.issuer),j=yt(n=>n.pending),_=m&&v!==null,[z,U]=c.useState(null),[S,x]=c.useState("create"),[k,B]=c.useState(""),[o,b]=c.useState(X.visibility),[N,E]=c.useState(X.role),[R,P]=c.useState(X.expiresIn),[I,Y]=c.useState(X.password),[$,q]=c.useState("idle"),[F,O]=c.useState(null),[C,L]=c.useState(null),[w,V]=c.useState(null),[W,K]=c.useState(null),[te,re]=c.useState(0),[oe,he]=c.useState(null),[me,h]=c.useState("idle"),[M,ae]=c.useState([]),[se,Z]=c.useState([]),[be,ne]=c.useState(!1),[ye,ve]=c.useState(null),[qe,we]=c.useState(null),[je,Se]=c.useState(null),[We,ke]=c.useState(null),ie=c.useRef(null),G=c.useRef(null),H=c.useRef(null),[Vt,Ne]=c.useState([]),[Ke,Ae]=c.useState([]),[Ee,Ce]=c.useState(!1),[Le,$e]=c.useState(!1),[Ze,Je]=c.useState(null),[Qe,et]=c.useState([]),tt=c.useRef(null),Me=c.useRef(null),ce=c.useRef(null),J=_||g.trim().length>0,rt=jt(k),{remoteProblems:at,remoteItemCount:st}=Xr(oe,M),{ownerOrganizations:Pe,selectedOrganization:Tt,publicRestriction:Fe,publicBlocked:nt,organizationRequired:ze,showOwnerPicker:Ut,viewerOnly:Bt}=Qr(Vt,Ze,o,Ee),Re=c.useCallback(async()=>{if(m)try{const n=await vt();if(n)return n}catch(n){if(!g.trim())throw n}return g},[m,g]),it=c.useCallback(async()=>{G.current?.abort();const n=new AbortController;G.current=n,ne(!0),ve(null),we(null);try{const p=await Re(),y=await rr({token:p,signal:n.signal});if(G.current!==n)return;Z(y)}catch(p){if(He(p)||G.current!==n)return;if(Z([]),p instanceof nr){we(p.host);return}ve(ia(p,r,Xe))}finally{G.current===n&&(G.current=null,ne(!1))}},[Re,r]);c.useEffect(()=>{e?(B(Jr(s,jt)),b(X.visibility),E(X.role),P(X.expiresIn),Y(X.password),q("idle"),O(null),L(null),V(null),K(null),re(0),U(null),x("create"),ke(null),ve(null),we(null),Z([]),ne(!1),Je(null),et([])):(ie.current?.abort(),ie.current=null,G.current?.abort(),G.current=null,ne(!1),H.current?.abort(),H.current=null,Se(null))},[e,s]),c.useEffect(()=>{e&&J&&it()},[e,J,it]),c.useEffect(()=>{Ne([]),Ae([]);const n=e&&J;if(Ce(n),$e(n),!n)return;const p=new AbortController,y=Zt(g).then(D=>{if(!D)throw new Error("no share credential");return{token:D,signal:p.signal}});return y.then(kr).then(D=>{p.signal.aborted||(Ne(D),Ce(!1))}).catch(()=>{p.signal.aborted||(Ne([]),Ce(!1))}),y.then(Ar).then(D=>{p.signal.aborted||(Ae(D),$e(!1))}).catch(()=>{p.signal.aborted||(Ae([]),$e(!1))}),()=>p.abort()},[e,J,g]),c.useEffect(()=>{if(!e){ae([]);return}const n=oa();if(ae(Rr(n)),!J)return;const p=new AbortController;return h("checking"),he(null),Ir(n,{signal:p.signal}).then(y=>{p.signal.aborted||(he(y),h("idle"))}).catch(()=>{p.signal.aborted||h("failed")}),()=>p.abort()},[e,J]),c.useEffect(()=>()=>{ce.current!==null&&window.clearTimeout(ce.current)},[]);const lt=()=>{U(null),Qt().then(()=>{L(n=>n==="unauthorized"?null:n)}).catch(n=>{U(r(Xe(n)??"share.oauthFailed"))})},Ot=async()=>{if(ie.current||ze||nt)return;O(null),L(null),q("uploading");const n=new AbortController;ie.current=n;try{let p=null;if(m)try{p=await vt()}catch(Ve){if(!(Ve instanceof wt)||Ve.code!=="refresh-unavailable"||!g.trim())throw Ve}if(m&&!p&&!g.trim()){L("unauthorized"),O(null);return}const{content:y,filename:D,redactedCount:Ie=0}=await i(k.trim()),_t=await tr(ra({visibility:o,selectedOrganization:Tt,selectedGroupIds:Qe,role:N,expiresIn:R,password:I},{token:p??g,filename:D,content:y},n.signal));re(Ie),V(_t)}catch(p){if(He(p))return;const y=na(p,r,Xe);y.kind==="code"?(L(y.code),O(null)):O(y.message)}finally{ie.current===n&&(ie.current=null,q("idle"))}},Dt=async n=>{if(!window.confirm(r("share.revokeConfirm"))||H.current)return;const p=new AbortController;H.current=p,Se(n),ke(null);try{const y=await Re();if(await ir({token:y,shareId:n,signal:p.signal}),H.current!==p)return;Z(D=>D.filter(Ie=>Ie.id!==n))}catch(y){if(He(y)||H.current!==p)return;ke(la(y,r))}finally{H.current===p&&(H.current=null,Se(null))}},ot=()=>{a(!1),Nt("environment",{focus:"shareToken"})},ct=(n,p)=>{const y=p||w?.projectUrl;y&&navigator.clipboard.writeText(y).then(()=>{ce.current!==null&&window.clearTimeout(ce.current),K(n),ce.current=window.setTimeout(()=>K(null),2e3)}).catch(()=>{})};return l?t.jsx(ft,{open:e,onOpenChange:a,children:t.jsxs(ht,{className:"sm:max-w-lg",onOpenAutoFocus:n=>{const p=tt.current??Me.current;p&&(n.preventDefault(),p.focus())},children:[t.jsxs(pt,{children:[t.jsxs(ut,{className:"flex items-center gap-2",children:[t.jsx(Be,{className:"h-4 w-4"}),r("share.title")]}),t.jsx(mt,{children:r("share.description",{shareHost:u})})]}),J?w?t.jsxs("div",{className:"space-y-3",children:[te>0?t.jsx("p",{className:"rounded-md bg-muted p-2 text-sm text-muted-foreground",children:r("share.credentialsRemoved",{count:te})}):null,w.unconfirmedSettings.length>0?t.jsx("p",{role:"alert",className:"rounded-md border border-amber-500/50 bg-amber-500/10 p-2 text-sm",children:r("share.settingsNotApplied",{shareHost:u,settings:Zr(w.unconfirmedSettings,r)})}):null,t.jsx("p",{className:"text-sm text-muted-foreground",children:r("share.liveAt")}),t.jsxs("div",{className:"flex gap-2",children:[t.jsx(le,{readOnly:!0,value:w.projectUrl,className:"text-xs"}),t.jsx(A,{type:"button",variant:"secondary","aria-label":r("share.copyLink"),onClick:()=>ct("result"),children:W==="result"?t.jsx(Te,{className:"h-3.5 w-3.5"}):t.jsx(Ue,{className:"h-3.5 w-3.5"})})]}),t.jsxs("div",{className:"flex justify-end gap-2",children:[t.jsxs(A,{type:"button",variant:"outline",onClick:()=>{de(w.projectUrl)},children:[t.jsx(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.open")]}),t.jsx(A,{type:"button",onClick:()=>a(!1),children:r("share.done")})]})]}):t.jsxs("div",{className:"space-y-4",children:[t.jsx(It,{problems:M,shareHost:u}),t.jsxs("div",{className:"flex border-b border-border",children:[t.jsx("button",{type:"button",className:pe(S==="create"),onClick:()=>x("create"),children:r("share.createShare")}),t.jsxs("button",{type:"button",className:pe(S==="manage"),onClick:()=>x("manage"),children:[r("share.activeShares","Active shares"),se.length>0&&t.jsx("span",{className:"ms-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-xs",children:se.length})]}),t.jsx("button",{type:"button",className:pe(S==="publish"),onClick:()=>x("publish"),children:r("share.publishApp.tabLabel")})]}),S==="publish"?t.jsx(Mt,{initialTitle:k||s,getProject:i,onClose:()=>a(!1)}):S==="create"?t.jsxs("div",{className:"space-y-4",children:[t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-title",children:r("share.projectTitle")}),t.jsx(le,{ref:tt,id:"share-title",value:k,onChange:n=>B(n.target.value),placeholder:r("share.titlePlaceholder"),maxLength:100,disabled:$==="uploading"}),!rt&&t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.titleRequired")})]}),t.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-visibility",children:r("share.visibility")}),t.jsxs(Q,{id:"share-visibility",value:o,onChange:n=>b(n.target.value),disabled:$==="uploading",children:[t.jsx("option",{value:"unlisted",children:r("share.visibilityUnlisted")}),t.jsx("option",{value:"public",disabled:Fe!==null,children:r("share.visibilityPublic")}),t.jsx("option",{value:"private",children:r("share.visibilityPrivate")}),t.jsx("option",{value:"organization",disabled:Pe.length===0,children:r("share.visibilityOrganization")})]}),Fe&&t.jsx("p",{className:"text-xs text-destructive",children:r(ea(Fe))}),Bt&&t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.organizationViewerOnly")})]}),t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-role",children:r("share.role","Access role")}),t.jsxs(Q,{id:"share-role",value:N,onChange:n=>E(n.target.value),disabled:$==="uploading",children:[t.jsx("option",{value:"edit",children:r("share.roleEdit","Edit (full app)")}),t.jsx("option",{value:"comment",children:r("share.roleComment","Comment (view & comments)")}),t.jsx("option",{value:"view",children:r("share.roleView","View (read-only)")})]})]})]}),t.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-expiry",children:r("share.expiry","Link expiry")}),t.jsxs(Q,{id:"share-expiry",value:R,onChange:n=>P(n.target.value),disabled:$==="uploading",children:[t.jsx("option",{value:"never",children:r("share.expiryNever","Never")}),t.jsx("option",{value:"24h",children:r("share.expiry24h","24 hours")}),t.jsx("option",{value:"7d",children:r("share.expiry7d","7 days")}),t.jsx("option",{value:"30d",children:r("share.expiry30d","30 days")})]})]}),t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-password",children:r("share.password","Password")}),t.jsx(le,{id:"share-password",type:"password",value:I,onChange:n=>Y(n.target.value),placeholder:r("share.passwordPlaceholder","Optional password"),disabled:$==="uploading"})]})]}),Ut?t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-organization",children:r("share.owner")}),t.jsxs(Q,{id:"share-organization",value:Ze||"",onChange:n=>{const p=Pe.find(y=>y.id===n.target.value)??null;Je(p?.id??null),b(ta(p,o))},disabled:$==="uploading"||Ee,children:[t.jsx("option",{value:"",children:r("share.personalAccount")}),Pe.map(n=>t.jsxs("option",{value:n.id,children:[n.name," (",n.slug,")"]},n.id))]}),Ee?t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.loadingOrganizations")}):null,ze?t.jsx("p",{className:"text-xs text-destructive",children:r("share.organizationRequired")}):null]}):null,Ke.length>0||Le?t.jsxs("div",{className:"space-y-1.5",children:[t.jsx(T,{htmlFor:"share-groups",children:r("share.groups")}),t.jsx(Q,{id:"share-groups",multiple:!0,value:Qe,onChange:n=>{const p=Array.from(n.target.selectedOptions).map(y=>y.value);et(p)},disabled:$==="uploading"||Le,className:"h-auto min-h-[80px]",children:Ke.map(n=>t.jsxs("option",{value:n.id,children:[n.name," ",n.sharedUpdate&&`(${r("share.sharedUpdate")})`]},n.id))}),Le?t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.loadingGroups")}):null,t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.groupsHint")})]}):null,me==="checking"?t.jsxs("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[t.jsx(ee,{className:"h-3.5 w-3.5 animate-spin"}),r("share.readinessChecking")]}):me==="failed"?t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.readinessUnavailable")}):at.length>0?t.jsxs("div",{role:"status",className:"space-y-2 rounded-md border p-3 text-sm",children:[t.jsxs("p",{className:"flex items-center gap-2 font-medium",children:[t.jsx(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),r("share.readinessTitle")]}),t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.readinessNote")}),t.jsx("ul",{className:"max-h-48 space-y-2 overflow-y-auto",children:at.map(n=>{const p=Ft(n);return t.jsxs("li",{className:"space-y-0.5",children:[t.jsx("p",{className:"truncate font-medium",title:n.url||void 0,children:Pt(n,r)}),t.jsxs("p",{className:"text-xs text-muted-foreground",children:[r(p.reason),p.advice?` ${r(p.advice)}`:""]}),n.status==="credentialed"?t.jsx("button",{type:"button",className:"text-xs underline underline-offset-2 text-primary hover:text-primary/80",onClick:()=>{a(!1),Nt("environment")},children:r("share.readinessManageBroker")}):null]},zt(n))})}),oe?.truncated?t.jsx("p",{className:"text-xs text-muted-foreground",children:r("share.readinessTruncated",{count:oe?.probeCount??0})}):null]}):st>0?t.jsxs("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[t.jsx(Ht,{className:"h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"}),r("share.readinessAllReachable",{count:st})]}):null,C==="unauthorized"?t.jsxs("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[t.jsx("p",{children:r(m?"share.reauthBody":"share.errorUnauthorized",{shareHost:u})}),m?t.jsxs(t.Fragment,{children:[t.jsxs(A,{type:"button",variant:"outline",size:"sm",onClick:lt,disabled:j,children:[j?t.jsx(ee,{className:"me-2 h-3.5 w-3.5 animate-spin"}):t.jsx(xt,{className:"me-2 h-3.5 w-3.5"}),r("share.reauthSignIn")]}),z?t.jsx("p",{role:"alert",className:"text-xs text-destructive",children:z}):null]}):t.jsxs(A,{type:"button",variant:"outline",size:"sm",onClick:ot,children:[t.jsx(gt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]}):C==="username-required"?t.jsxs("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[t.jsx("p",{children:r("share.usernameRequired",{shareHost:u})}),t.jsxs(A,{type:"button",variant:"outline",size:"sm",onClick:()=>{de(l)},children:[t.jsx(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.openAccountSettings")]})]}):F?t.jsx("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:F}):null,t.jsxs("div",{className:"flex justify-end gap-2",children:[t.jsx(A,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")}),t.jsx(A,{type:"button",onClick:()=>{Ot()},disabled:aa({uploading:$==="uploading",titleValid:rt,organizationRequired:ze,publicBlocked:nt}),children:$==="uploading"?t.jsxs(t.Fragment,{children:[t.jsx(ee,{className:"me-2 h-3.5 w-3.5 animate-spin"}),r("share.sharing")]}):t.jsxs(t.Fragment,{children:[t.jsx(Be,{className:"me-2 h-3.5 w-3.5"}),r(sa(M.length))]})})]})]}):t.jsxs("div",{className:"space-y-3",children:[We&&t.jsx("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:We}),ye&&t.jsx("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:ye}),be?t.jsx("div",{className:"flex items-center justify-center py-6",children:t.jsx(ee,{className:"h-5 w-5 animate-spin text-muted-foreground"})}):qe?t.jsx("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.sharesUnsupported",{shareHost:qe})}):se.length===0?ye?null:t.jsx("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.noActiveShares")}):t.jsx("div",{className:"max-h-60 space-y-2 overflow-y-auto pe-1",children:se.map(n=>t.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-md border p-2.5 text-xs",children:[t.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[t.jsx("p",{className:"truncate font-medium",children:n.title||n.projectSlug}),t.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 text-muted-foreground",children:[t.jsx("span",{children:r(qr[n.visibility])}),t.jsx("span",{children:"•"}),t.jsx("span",{children:r(Wr[n.role])}),n.hasPassword&&t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"•"}),t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx(Xt,{className:"h-3 w-3"}),r("share.passwordProtected")]})]}),n.expiresAt&&t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"•"}),t.jsxs("span",{children:[r("share.expires")," ",new Date(n.expiresAt).toLocaleDateString(d.language)]})]})]})]}),t.jsxs("div",{className:"flex items-center gap-1",children:[t.jsx(A,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.copyLink"),title:r("share.copyLink"),onClick:()=>ct(n.id,n.projectUrl),children:W===n.id?t.jsx(Te,{className:"h-3.5 w-3.5"}):t.jsx(Ue,{className:"h-3.5 w-3.5"})}),t.jsx(A,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.open"),title:r("share.open"),onClick:()=>{de(n.projectUrl)},children:t.jsx(fe,{className:"h-3.5 w-3.5"})}),t.jsx(A,{type:"button",variant:"destructive",size:"sm","aria-label":je===n.id?r("share.revoking"):r("share.revoke"),title:r("share.revoke"),disabled:je!==null,onClick:()=>{Dt(n.id)},children:je===n.id?t.jsx(ee,{className:"h-3.5 w-3.5 animate-spin"}):t.jsx(qt,{className:"h-3.5 w-3.5"})})]})]},n.id))}),t.jsx("div",{className:"flex justify-end pt-2",children:t.jsx(A,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")})})]})]}):t.jsxs("div",{className:"space-y-4 text-sm",children:[t.jsxs("div",{className:"flex border-b border-border",children:[t.jsx("button",{type:"button",className:pe(S!=="publish"),onClick:()=>x("create"),children:r("share.createShare")}),t.jsx("button",{type:"button",className:pe(S==="publish"),onClick:()=>x("publish"),children:r("share.publishApp.tabLabel")})]}),S==="publish"?t.jsx(Mt,{initialTitle:k||s,getProject:i,onClose:()=>a(!1)}):t.jsxs(t.Fragment,{children:[t.jsx(It,{problems:M,shareHost:u}),m?t.jsxs("div",{className:"space-y-2 rounded-md border p-3",children:[t.jsx("p",{className:"font-medium",children:r("share.oauthTitle")}),t.jsx("p",{className:"text-muted-foreground",children:r("share.oauthSetupDescription",{shareHost:u})}),t.jsxs(A,{ref:m?Me:void 0,type:"button",onClick:lt,disabled:j,children:[j?t.jsx(ee,{className:"me-2 h-3.5 w-3.5 animate-spin"}):t.jsx(xt,{className:"me-2 h-3.5 w-3.5"}),j?r("share.oauthSigningIn"):r("share.oauthSignIn",{shareHost:u})]}),z?t.jsx("p",{role:"alert",className:"text-xs text-destructive",children:z}):null]}):null,t.jsx("p",{className:"text-muted-foreground",children:r("share.setupIntro",{shareHost:u})}),t.jsxs("ol",{className:"space-y-3",children:[t.jsxs("li",{className:"space-y-2 rounded-md border p-3",children:[t.jsx("p",{className:"font-medium",children:r("share.step1Title")}),t.jsx("p",{className:"text-muted-foreground",children:r("share.step1Description",{shareHost:u})}),t.jsxs(A,{ref:m?void 0:Me,type:"button",variant:"outline",onClick:()=>{de(l)},children:[t.jsx(fe,{className:"me-2 h-3.5 w-3.5"}),r("share.getToken")]})]}),t.jsxs("li",{className:"space-y-2 rounded-md border p-3",children:[t.jsx("p",{className:"font-medium",children:r("share.step2Title")}),t.jsx("p",{className:"text-muted-foreground",children:r("share.step2Description")}),t.jsxs(A,{type:"button",onClick:ot,children:[t.jsx(gt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]})]})]})]})]})}):t.jsx(ft,{open:e,onOpenChange:a,children:t.jsx(ht,{className:"sm:max-w-lg",children:t.jsxs(pt,{children:[t.jsxs(ut,{className:"flex items-center gap-2",children:[t.jsx(Be,{className:"h-4 w-4"}),r("share.title")]}),t.jsx(mt,{children:r("gallery.errorNotConfigured")})]})})})}export{ca as ShareProjectDialog};
