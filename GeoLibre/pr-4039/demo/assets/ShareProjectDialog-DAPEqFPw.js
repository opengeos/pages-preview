import{o as ot}from"./rolldown-runtime-BOZwL7Z0.js";import{Un as Ot,rt as Dt}from"./src-CKtZMaCC.js";import{a as _t}from"./vector-layer-sync-Czxr2dvv.js";import{Bt as Yt,It as Gt,O as Xt,Vt as qt}from"./datum-shift-D4mdp3Ba.js";import{k as Ht}from"./vector-loader-B13rpZue.js";import{a as Kt}from"./three-d-tiles-CrZxAmc_.js";import{J as K,K as ze,T as _,Y as b,d as ct,f as dt,m as ut,p as pt,u as ht,w as N}from"./context-Be9geVaH.js";import{t as Wt}from"./circle-check-CTTQhKnS.js";import{t as Ie}from"./copy-QO6gOdUx.js";import{t as le}from"./external-link-BaxRkDYU.js";import{U as mt,l as ft,n as gt}from"./SettingsDialog-i__eW9Sd.js";import{t as Y}from"./loader-circle-CX3lYqiV.js";import{i as Jt,n as Zt,r as Qt,t as xt}from"./log-in-D-R8ijgg.js";import{t as Re}from"./share-2-u6wA6oDs.js";import{t as er}from"./trash-DI_5cVsS.js";import{t as bt}from"./triangle-exclamation-point-CFBQo7uT.js";import{t as tr}from"./react-DpVz-kin.js";import{n as Fe}from"./useTranslation-CbQqklcO.js";import{_ as rr}from"./useDesktopSettings-BHiGksMh.js";import{t as ee}from"./open-external-DoMyAtNX.js";import{b as ar,g as sr,p as nr,s as vt,t as yt,v as ir,x as wt}from"./share-oauth-BYn7480_.js";import{_ as lr,c as or,d as cr,m as dr,o as ur,p as pr,s as hr,u as jt,y as mr}from"./share-fetch-BdFtuJK6.js";import{t as St}from"./fetch-error-CDE3z9rh.js";import{t as fr}from"./download-DGlp5JRH.js";import{O as gr}from"./tauri-io-Cck5KRZ_.js";import{t as xr}from"./jsx-runtime-Bvb06gZY.js";import{_ as br,b as vr,d as yr,r as wr,u as jr}from"./share-gallery-C38y4hgG.js";var l=ot(tr(),1),oe={local:5,credentialed:4,missing:3,blocked:2,unchecked:1,reachable:0};function Te(t){return typeof t=="string"&&t.trim()!==""}function $e(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)}function Sr(t){return typeof t=="string"?t.trim()!=="":Array.isArray(t)?t.length>0:$e(t)?Object.keys(t).length>0:t!=null}function ce(t,a=0){if(a>=12)return!1;if(Array.isArray(t))return t.some(s=>ce(s,a+1));if(!$e(t))return!1;for(const[s,i]of Object.entries(t))if(Gt(s)&&Sr(i)||ce(i,a+1))return!0;return!1}function kr(t){return/\{[a-z0-9_-]+(?::[a-z0-9_-]+)?\}/i.test(t)}function Nr(t){const a=t.replace(/\{([a-z0-9_-]+(?::[a-z0-9_-]+)?)\}/gi,(i,r)=>{const u=r.toLowerCase();if(u==="z"||u==="x"||u==="y"||u==="-y")return"0";const o=/^date:(.+)$/i.exec(r)?.[1];return o?o.replace(/YYYY/g,"2000").replace(/YY/g,"00").replace(/MM/g,"01").replace(/DD/g,"01").replace(/HH/g,"00").replace(/mm/g,"00").replace(/ss/g,"00"):"0"});let s;try{s=new URL(a)}catch{return null}return s.protocol!=="http:"&&s.protocol!=="https:"?null:s.toString()}function Ue(t){const a=t.trim();if(a===""||a.startsWith("data:")||/^\/broker\/[A-Za-z0-9_-]+(?:\/|$|[?#])/.test(a))return null;if(a.startsWith("blob:"))return{status:"local",reason:"local-file",probeUrl:null};if(a.startsWith("file://")||/^[\\/]{2}/.test(a)||Ot(a))return{status:"local",reason:"local-file",probeUrl:null};if(!/^https?:\/\//i.test(a))return null;let s;try{s=new URL(a)}catch{return null}return Ht(s.hostname)?{status:"local",reason:"private-host",probeUrl:null}:qt(a)!==a?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:Kt(a)?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:{status:"unchecked",reason:"ok",probeUrl:Nr(a)}}function Ar(t){const a=t.source??{},s=t.metadata??{},i=[],r=(o,c)=>{Te(c)&&i.push({field:o,url:c.trim()})};r("source.url",a.url),r("source.data",a.data),r("source.baseUrl",a.baseUrl),r("source.arcgisQueryUrl",a.arcgisQueryUrl),Array.isArray(a.tiles)&&a.tiles.forEach((o,c)=>r(`source.tiles[${c}]`,o)),Array.isArray(a.urls)&&a.urls.forEach((o,c)=>r(`source.urls[${c}]`,o)),r("metadata.originalUrl",s.originalUrl),r("metadata.tileUrl",s.tileUrl),r("metadata.localFilePath",s.localFilePath),r("metadata.localBytesUrl",s.localBytesUrl),r("layer.sourcePath",t.sourcePath);const u=new Set;return i.filter(o=>u.has(o.url)?!1:(u.add(o.url),!0))}function Er(t,a){if(a?.has(t.id)||t.geojson||t.datasetId||t.geoarrow||(t.metadata??{}).embeddedGeoJSON)return!0;const s=(t.source??{}).data;return $e(s)||Array.isArray(s)}function kt(t){const a=[];for(const s of t.layers){const i=Er(s,t.embeddedLayerIds),r=Ar(s);if(i)continue;if(r.length===0){a.push({layerId:s.id,label:s.name,field:"source",url:"",probeUrl:null,status:"local",reason:"no-source"});continue}const u=ce(s.source)||ce(s.metadata);for(const o of r){let c=Ue(o.url);c&&(c.status==="local"&&(o.field==="metadata.localFilePath"||o.field==="metadata.localBytesUrl")&&(c={...c,reason:"local-file"}),a.push({layerId:s.id,label:s.name,field:o.field,url:o.url,...u&&c.status==="unchecked"?{probeUrl:null,status:"credentialed",reason:"credential-stripped"}:c}))}}if(Te(t.basemapStyleUrl)){const s=Ue(t.basemapStyleUrl);s&&a.push({layerId:null,label:"",field:"basemapStyleUrl",url:t.basemapStyleUrl.trim(),...s})}for(const[s,i]of(t.pluginManifestUrls??[]).entries()){if(!Te(i)||!/^https?:\/\//i.test(i))continue;const r=Ue(i);r&&a.push({layerId:null,label:"",field:`plugins.manifestUrls[${s}]`,url:i.trim(),...r})}return a}var Cr=new Set([400,403,405,501]);function Me(t,a){const s=ft(a);return s==="cap-reached"?{status:"credentialed",reason:"broker-cap-reached"}:s==="expired"||s==="revoked"||s==="origin-denied"?{status:"credentialed",reason:"broker-unavailable"}:t===401||t===403||t===407?{status:"credentialed",reason:"auth-required"}:t===404||t===410?{status:"missing",reason:"not-found"}:t>=500||t===429?{status:"unchecked",reason:"ok"}:{status:"reachable",reason:"ok"}}async function Lr(t,a,s,i){const r=AbortSignal.timeout(s),u=i?AbortSignal.any([i,r]):r,o=async c=>a(t,{method:c,credentials:"omit",cache:"no-store",redirect:"follow",...c==="GET"?{headers:{Range:"bytes=0-0"}}:{},signal:u});try{const c=await o("HEAD"),m=c.headers?.get("x-geolibre-broker-status")??null,h=ft(m);if(h==="cap-reached"||h==="expired"||h==="revoked"||h==="origin-denied"||!Cr.has(c.status))return Me(c.status,m);try{const v=await o("GET");return Me(v.status,v.headers?.get("x-geolibre-broker-status")??null)}catch(v){const y=St(v);return y.kind==="abort"?{status:"unchecked",reason:"aborted"}:y.kind==="timeout"?{status:"unchecked",reason:"timeout"}:Me(c.status,m)}}catch(c){const m=St(c);return m.kind==="abort"?{status:"unchecked",reason:"aborted"}:m.kind==="timeout"?{status:"unchecked",reason:"timeout"}:m.kind==="network"?{status:"blocked",reason:"cors"}:{status:"unchecked",reason:"ok"}}}async function Pr(t,a={}){const s=a.fetchImpl??globalThis.fetch,i=a.timeoutMs??6e3,r=a.maxProbes??16,u=new Set;for(const h of t)h.status!=="unchecked"||!h.probeUrl||u.add(h.probeUrl);const o=[...u].slice(0,r),c=u.size>o.length,m=new Map;if(typeof s=="function"){const h=await Promise.all(o.map(v=>Lr(v,s,i,a.signal)));o.forEach((v,y)=>m.set(v,h[y]))}return{refs:t.map(h=>{if(h.status!=="unchecked"||!h.probeUrl)return h;const v=m.get(h.probeUrl);return v?v.status==="missing"&&kr(h.url)?{...h,status:"reachable",reason:"ok"}:{...h,...v}:{...h,reason:"probe-budget"}}),probeCount:m.size,truncated:c}}function Nt(t){const a=new Map;for(const s of t){const i=s.layerId??`${s.field}:${s.url}`,r=a.get(i),u={layerId:s.layerId,label:s.label,field:s.field,status:s.status,reason:s.reason,url:s.url};(!r||oe[u.status]>oe[r.status])&&a.set(i,u)}return[...a.values()]}function At(t){return t.status==="local"&&t.reason!=="private-host"}function zr(t){return Nt(kt(t).filter(At))}async function Ir(t,a={}){const{refs:s,probeCount:i,truncated:r}=await Pr(kt(t),a),u=Nt(s);return{items:u,problems:u.filter(o=>o.status!=="reachable").sort((o,c)=>oe[c.status]-oe[o.status]),probeCount:i,truncated:r}}function Rr(t,a={}){const s=Yt(t).project,i=s.appParameters??[],r=s.widgets??[],u=s.storymap?.chapters??[],o=u.length>0&&r.length>0?"story-dashboard":r.length>0?"split":i.length>0?"sidebar":"kiosk";return{version:1,title:a.title?.trim()||s.name||"GeoLibre Map App",subtitle:a.subtitle?.trim()||"",layout:a.layout??o,theme:a.theme??"system",allowLayerToggle:a.allowLayerToggle??!0,allowExport:a.allowExport??!1,showLegend:a.showLegend??!0,parameters:i,widgets:r,storyChapters:u,...a.shareUrl?{shareUrl:a.shareUrl}:{},projectSnapshot:s}}function f(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fr(t){return JSON.stringify(t).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function Tr(t){if(!t)return null;try{const a=new URL(t);if((a.protocol==="https:"||a.protocol==="http:")&&!a.username&&!a.password)return a.toString()}catch{}return null}var $r=`(function(){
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
      } else if (activeVal !== null && activeVal !== undefined && String(activeVal).trim() !== "") {
        var target = String(activeVal).trim().toLowerCase();
        var actual = String(propVal).toLowerCase();
        if (p.type === "select" ? actual !== target : actual.indexOf(target) === -1) return false;
      }
    }
    return true;
  };

  var matchesFilter = function(feature, query) {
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
      var fill = safeColor(style.fillColor, palette[idx % palette.length]);
      var stroke = safeColor(style.strokeColor, "#0f172a");
      var opacity = isFinite(layer.opacity) ? Math.max(0.05, Math.min(1, layer.opacity)) : 0.85;
      var fillOpacity = isFinite(style.fillOpacity) ? style.fillOpacity * opacity : 0.55 * opacity;

      var ringPath = function(ring) {
        return ring.map(function(p, k) {
          var pt = projectPt(p);
          return (k === 0 ? "M" : "L") + pt[0].toFixed(1) + "," + pt[1].toFixed(1);
        }).join(" ");
      };

      fc.features.forEach(function(feature) {
        if (!feature || !feature.geometry || !matchesFilter(feature, query)) return;
        renderedFeatures++;
        var g = feature.geometry;
        var el = null;
        if (g.type === "Point") {
          var pt = projectPt(g.coordinates);
          el = document.createElementNS(SVG_NS, "circle");
          el.setAttribute("cx", pt[0].toFixed(1));
          el.setAttribute("cy", pt[1].toFixed(1));
          el.setAttribute("r", String(isFinite(style.pointRadius) ? Math.max(3, Math.min(14, style.pointRadius)) : 5));
          el.setAttribute("fill", fill);
          el.setAttribute("fill-opacity", String(opacity));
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
          el.setAttribute("stroke", fill);
          el.setAttribute("stroke-width", String(isFinite(style.strokeWidth) ? style.strokeWidth : 2));
          el.setAttribute("stroke-opacity", String(opacity));
        } else if (g.type === "MultiLineString") {
          el = document.createElementNS(SVG_NS, "path");
          el.setAttribute("d", (g.coordinates || []).map(ringPath).join(" "));
          el.setAttribute("fill", "none");
          el.setAttribute("stroke", fill);
          el.setAttribute("stroke-width", String(isFinite(style.strokeWidth) ? style.strokeWidth : 2));
        } else if (g.type === "Polygon") {
          el = document.createElementNS(SVG_NS, "path");
          el.setAttribute("d", (g.coordinates || []).map(function(r){ return ringPath(r) + " Z"; }).join(" "));
          el.setAttribute("fill", fill);
          el.setAttribute("fill-opacity", String(fillOpacity));
          el.setAttribute("stroke", stroke);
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
          el.setAttribute("stroke", stroke);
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
      var nextVal = input.type === "checkbox" ? !!input.checked : (input.type === "number" ? Number(input.value) : input.value);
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
})();`;function Ur(t){const a=f(t.id),s=f(t.label),i=f(t.type);if(t.type==="boolean")return`<label class="gl-param"><span class="gl-param-label">${s}</span><input type="checkbox" data-param-id="${a}"${t.value?" checked":""} /><span class="gl-param-type">${i}</span></label>`;if(t.type==="number"){const u=typeof t.min=="number"?` min="${f(String(t.min))}"`:"",o=typeof t.max=="number"?` max="${f(String(t.max))}"`:"",c=Number.isFinite(t.value)?t.value:0;return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="number" data-param-id="${a}"${u}${o}${` value="${f(String(c))}"`} /><span class="gl-param-type">${i}</span></div>`}if(t.type==="select"&&Array.isArray(t.options)&&t.options.length>0){const u=t.value||t.defaultValue||"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><select class="gl-input-inline" data-param-id="${a}">${['<option value="">All</option>',...t.options.map(o=>{const c=o.value===u?" selected":"";return`<option value="${f(o.value)}"${c}>${f(o.label??o.value)}</option>`})].join("")}</select><span class="gl-param-type">${i}</span></div>`}const r=t.value??t.defaultValue??"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="text" data-param-id="${a}"${` value="${f(String(r))}"`} /><span class="gl-param-type">${i}</span></div>`}function Mr(t){const a=f(t.title),s=f(t.subtitle),i=Tr(t.shareUrl),r=t.parameters.map(Ur).join(""),u=t.storyChapters.map((x,w)=>`<article class="gl-chapter" data-gl-chapter-idx="${w}" tabindex="0"><h3>${w+1}. ${f(x.title||`Chapter ${w+1}`)}</h3>${x.description?`<p>${f(x.description)}</p>`:""}</article>`).join(""),o=t.widgets.map(x=>`<div class="gl-widget"><div class="gl-widget-title">${f(x.title||x.type)}</div><div class="gl-widget-meta">${f(x.type)}</div></div>`).join(""),c=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],m=t.projectSnapshot.layers.map((x,w)=>{const M=f(x.id||`layer-${w}`),j=f(x.name),A=f(x.type),S=x.style?.fillColor,B=typeof S=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(S.trim())?f(S.trim()):c[w%c.length],E=x.visible!==!1?" checked":"";return t.allowLayerToggle?`<li class="gl-layer-item"><label class="gl-layer-toggle"><input type="checkbox" data-gl-layer-toggle="${M}"${E} /><span class="gl-swatch" style="background:${B}"></span><span>${j}</span></label><span class="gl-widget-meta">${A}</span></li>`:`<li class="gl-layer-item"><span class="gl-layer-toggle"><span class="gl-swatch" style="background:${B}"></span><span>${j}</span></span><span class="gl-widget-meta">${A}</span></li>`}).join(""),h=t.showLegend&&t.projectSnapshot.layers.length>0?`<div class="gl-legend" aria-label="Map legend"><div class="gl-section-label">Legend</div><ul class="gl-layer-list">${m}</ul></div>`:"",v=i?`<iframe class="gl-map-frame" src="${f(i)}" title="${a}" loading="lazy" allowfullscreen></iframe>`:`<div class="gl-map-stage" id="geolibre-map-stage" data-center="${f(t.projectSnapshot.mapView.center.join(","))}" data-zoom="${f(String(t.projectSnapshot.mapView.zoom))}">
        <div class="gl-map-toolbar">
          <div class="gl-map-controls">
            <button type="button" class="gl-btn" id="gl-zoom-in" aria-label="Zoom in">+</button>
            <button type="button" class="gl-btn" id="gl-zoom-out" aria-label="Zoom out">-</button>
            <button type="button" class="gl-btn" id="gl-zoom-reset">Reset</button>
            ${t.allowExport?'<button type="button" class="gl-btn" id="gl-export-json">Export JSON</button>':""}
          </div>
          <input type="search" id="gl-quick-filter" class="gl-filter-input" placeholder="Filter features..." aria-label="Filter features" />
        </div>
        <svg id="geolibre-map-svg" class="gl-map-svg" role="img" aria-label="${a} interactive map"></svg>
        <div id="geolibre-feature-popup" class="gl-popup" hidden></div>
        <div id="geolibre-map-status" class="gl-status-bar">Center: ${f(t.projectSnapshot.mapView.center.map(x=>x.toFixed(3)).join(", "))} | Zoom ${f(String(t.projectSnapshot.mapView.zoom))}</div>
      </div>`,y=t.layout==="sidebar"||t.layout==="story-dashboard"||t.parameters.length>0||t.storyChapters.length>0||!i&&(t.allowLayerToggle||t.showLegend)&&t.projectSnapshot.layers.length>0;return`<!doctype html>
<html lang="en"${t.theme==="dark"?' data-theme="dark"':t.theme==="light"?' data-theme="light"':' data-theme="system"'}>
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
  main { flex: 1; display: grid; grid-template-columns: ${y?"320px 1fr":"1fr"}; min-height: 0; }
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
  .gl-chapter { cursor: pointer; }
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
  <main data-layout="${f(t.layout)}">
    ${y?`<aside>${r}${u}${i?"":h}${!r&&!u&&!h?'<p class="gl-widget-meta">Interactive controls</p>':""}</aside>`:""}
    <div class="gl-stage">
      ${v}
      ${o?`<section class="gl-widgets">${o}</section>`:""}
    </div>
  </main>
  <script id="geolibre-app-spec" type="application/json">${Fr({version:t.version,title:t.title,layout:t.layout,theme:t.theme,allowLayerToggle:t.allowLayerToggle,allowExport:t.allowExport,showLegend:t.showLegend,parameters:t.parameters,widgets:t.widgets,storyChapters:t.storyChapters,project:i?void 0:t.projectSnapshot})}<\/script>
  ${i?"":`<script>${$r}<\/script>`}
</body>
</html>`}var e=ot(xr(),1);function Et({initialTitle:t,initialShareUrl:a="",getProject:s,onClose:i}){const{t:r}=Fe(),[u,o]=(0,l.useState)(t||"GeoLibre Map App"),[c,m]=(0,l.useState)(""),[h,v]=(0,l.useState)("sidebar"),[y,x]=(0,l.useState)("system"),[w,M]=(0,l.useState)(!0),[j,A]=(0,l.useState)(!0),[S,B]=(0,l.useState)(!1),[E,G]=(0,l.useState)(a),[V,L]=(0,l.useState)(!1),[W,P]=(0,l.useState)(null),[R,J]=(0,l.useState)(null),[k,X]=(0,l.useState)(!1),z=(0,l.useRef)(null);(0,l.useEffect)(()=>()=>{z.current!==null&&window.clearTimeout(z.current)},[]),(0,l.useEffect)(()=>{a&&G(a)},[a]);const I=async()=>{const p=u.trim()||"GeoLibre Map App",{content:q}=await s(p);return{html:Mr(Rr(Xt(q),{title:p,subtitle:c,layout:h,theme:y,allowLayerToggle:w,showLegend:j,allowExport:S,...E.trim()?{shareUrl:E.trim()}:{}})),filename:`${p.replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"geolibre-app"}.html`}},re=async()=>{if(R){J(null);return}L(!0),P(null);try{const{html:p}=await I();J(p)}catch(p){P(p instanceof Error?p.message:String(p))}finally{L(!1)}},O=async()=>{L(!0),P(null);try{const{html:p,filename:q}=await I(),Z=new TextEncoder().encode(p);await gr(Z,{defaultName:q,mimeType:"text/html",filters:[{name:"HTML",extensions:["html"]}],browserTypes:[{description:"HTML",accept:{"text/html":[".html"]}}]})}catch(p){P(p instanceof Error?p.message:String(p))}finally{L(!1)}},F=async()=>{L(!0),P(null);try{const{html:p}=await I();await navigator.clipboard.writeText(p),X(!0),z.current!==null&&window.clearTimeout(z.current),z.current=window.setTimeout(()=>{z.current=null,X(!1)},1800)}catch(p){P(p instanceof Error?p.message:String(p))}finally{L(!1)}};return(0,e.jsxs)("div",{className:"space-y-3","data-testid":"publish-app-tab",children:[(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-title",children:r("share.publishApp.title")}),(0,e.jsx)(K,{id:"publish-app-title",value:u,onChange:p=>o(p.target.value),placeholder:r("share.publishApp.titlePlaceholder")})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-subtitle",children:r("share.publishApp.subtitle")}),(0,e.jsx)(K,{id:"publish-app-subtitle",value:c,onChange:p=>m(p.target.value),placeholder:r("share.publishApp.subtitlePlaceholder")})]})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-layout",children:r("share.publishApp.layout")}),(0,e.jsxs)(_,{id:"publish-app-layout",value:h,onChange:p=>v(p.target.value),children:[(0,e.jsx)("option",{value:"sidebar",children:r("share.publishApp.layoutSidebar")}),(0,e.jsx)("option",{value:"split",children:r("share.publishApp.layoutSplit")}),(0,e.jsx)("option",{value:"story-dashboard",children:r("share.publishApp.layoutStoryDashboard")}),(0,e.jsx)("option",{value:"kiosk",children:r("share.publishApp.layoutKiosk")})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-theme",children:r("share.publishApp.theme")}),(0,e.jsxs)(_,{id:"publish-app-theme",value:y,onChange:p=>x(p.target.value),children:[(0,e.jsx)("option",{value:"system",children:r("share.publishApp.themeSystem")}),(0,e.jsx)("option",{value:"light",children:r("share.publishApp.themeLight")}),(0,e.jsx)("option",{value:"dark",children:r("share.publishApp.themeDark")})]})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-share-url",children:r("share.publishApp.shareUrlOptional")}),(0,e.jsx)(K,{id:"publish-app-share-url",value:E,onChange:p=>G(p.target.value),placeholder:r("share.publishApp.shareUrlPlaceholder")}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.publishApp.offlineFallbackHint")})]}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-4 text-xs",children:[(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:w,onChange:p=>M(p.target.checked)}),r("share.publishApp.allowLayerToggle")]}),(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:j,onChange:p=>A(p.target.checked)}),r("share.publishApp.showLegend")]}),(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:S,onChange:p=>B(p.target.checked)}),r("share.publishApp.allowExport")]})]}),R&&(0,e.jsx)("div",{className:"overflow-hidden rounded-md border",children:(0,e.jsx)("iframe",{title:r("share.publishApp.previewTitle"),srcDoc:R,sandbox:"allow-scripts",className:"h-64 w-full border-0"})}),W&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-xs text-destructive",children:W}),(0,e.jsxs)("div",{className:"flex flex-wrap items-center justify-end gap-2 pt-1",children:[(0,e.jsx)(b,{type:"button",variant:"outline",size:"sm",onClick:i,children:r("common.cancel")}),(0,e.jsxs)(b,{type:"button",variant:"secondary",size:"sm",disabled:V,onClick:()=>{re()},children:[R?(0,e.jsx)(Jt,{className:"me-1.5 h-3.5 w-3.5"}):(0,e.jsx)(Qt,{className:"me-1.5 h-3.5 w-3.5"}),r(R?"share.publishApp.hidePreview":"share.publishApp.preview")]}),(0,e.jsxs)(b,{type:"button",variant:"secondary",size:"sm",disabled:V,onClick:()=>{F()},children:[k?(0,e.jsx)(ze,{className:"me-1.5 h-3.5 w-3.5"}):(0,e.jsx)(Ie,{className:"me-1.5 h-3.5 w-3.5"}),r(k?"share.publishApp.copied":"share.publishApp.copyHtml")]}),(0,e.jsxs)(b,{type:"button",size:"sm",disabled:V,onClick:()=>{O()},children:[V?(0,e.jsx)(Y,{className:"me-1.5 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(fr,{className:"me-1.5 h-3.5 w-3.5"}),r("share.publishApp.downloadHtml")]})]})]})}var Br="https://geolibre.app/user-guide/projects/#sharing-local-data";function Vr(t=cr()){return t?`${t}/settings`:null}function Or(t,a){return{layers:t.layers,basemapStyleUrl:t.basemapVisible?t.basemapStyleUrl:null,pluginManifestUrls:t.projectPlugins?.manifestUrls??[],embeddedLayerIds:new Set(t.layers.filter(a).map(s=>s.id))}}function Ct(t,a){return t.label?t.label:t.field==="basemapStyleUrl"?a("share.readinessBasemapLabel"):a("share.readinessPluginLabel")}function Lt(t){if(t.status==="unchecked")return{reason:"share.readinessReasonUnchecked",advice:null};switch(t.reason){case"credential-stripped":return{reason:"share.readinessReasonCredentialStripped",advice:"share.readinessAdviceCredential"};case"auth-required":return{reason:"share.readinessReasonAuthRequired",advice:"share.readinessAdviceCredential"};case"broker-cap-reached":return{reason:"share.readinessReasonBrokerCapReached",advice:"share.readinessAdviceBrokerCapReached"};case"broker-unavailable":return{reason:"share.readinessReasonBrokerUnavailable",advice:"share.readinessAdviceBrokerUnavailable"};case"cors":return{reason:"share.readinessReasonCors",advice:"share.readinessAdviceCors"};case"not-found":return{reason:"share.readinessReasonNotFound",advice:"share.readinessAdviceNotFound"};case"local-file":return{reason:"share.readinessReasonLocalFile",advice:"share.readinessAdviceLocal"};case"private-host":return{reason:"share.readinessReasonPrivateHost",advice:"share.readinessAdviceLocal"};case"no-source":return{reason:"share.readinessReasonNoSource",advice:"share.readinessAdviceLocal"};default:return{reason:"share.readinessReasonUnchecked",advice:null}}}function Pt(t){return`${t.layerId??t.field}:${t.url}`}function zt(t){return t.layerId??`${t.field}:${t.url}`}function Dr(t,a){const s=new Set(a.map(zt)),i=r=>!At(r)&&!s.has(zt(r));return{remoteProblems:t?.problems.filter(i)??[],remoteItemCount:t?.items.filter(i).length??0}}var _r={unlisted:"share.visibilityUnlistedShort",public:"share.visibilityPublicShort",private:"share.visibilityPrivateShort",organization:"share.visibilityOrganizationShort"},Yr={view:"share.roleViewShort",comment:"share.roleCommentShort",edit:"share.roleEditShort"},Gr={role:"share.role",expiry:"share.expiry",password:"share.passwordSetting"};function Xr(t,a){return t.map(s=>a(Gr[s])).join(", ")}var U={visibility:"public",role:"edit",expiresIn:"never",password:""};function qr(t,a){return a(t)?t.trim():""}function Hr(t,a,s,i){const r=t.filter(wr),u=r.find(o=>o.id===a)??null;return{ownerOrganizations:r,selectedOrganization:u,publicRestriction:vr(u),publicBlocked:br(s,u),organizationRequired:s==="organization"&&!u,showOwnerPicker:r.length>0||i,viewerOnly:!i&&t.length>0&&r.length===0}}function Kr(t){return t==="publisher-required"?"share.publicPublisherRequired":"share.publicDisabledByOrgPolicy"}function Wr(t,a){return t?t.defaultVisibility:a==="organization"?"unlisted":a}function Jr(t,a,s){return{token:a.token,filename:a.filename,content:a.content,visibility:t.visibility,organizationId:t.selectedOrganization?.id,groupIds:t.selectedGroupIds.length>0?[...t.selectedGroupIds]:void 0,role:t.role,expiresIn:t.expiresIn!=="never"?t.expiresIn:void 0,password:t.password.trim()||void 0,signal:s}}function Zr(t){return t.uploading||!t.titleValid||t.organizationRequired||t.publicBlocked}function Qr(t){return t>0?"share.shareAnyway":"share.shareButton"}function ea(t,a,s){if(t instanceof hr&&(t.code==="username-required"||t.code==="unauthorized"))return{kind:"code",code:t.code};const i=s(t);return i?{kind:"message",message:a(i)}:mr(t)?{kind:"message",message:a("share.errorProjectTooLarge")}:{kind:"message",message:t instanceof Error?t.message:a("share.errorFallback")}}function ta(t,a,s){const i=s(t);return i?a(i):t instanceof Error?t.message:a("share.sharesErrorFallback")}function ra(t,a){return t instanceof Error?t.message:a("share.revokeErrorFallback")}function Be(t){return t instanceof DOMException&&t.name==="AbortError"}function te(t){return`px-3 py-1.5 text-sm font-medium border-b-2 ${t?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}var Ve=t=>t instanceof yt?sr(t.code):null;function aa(){return Or(Dt.getState(),_t)}function It({problems:t,shareHost:a}){const{t:s}=Fe();return t.length===0?null:(0,e.jsxs)("div",{role:"alert","data-testid":"share-local-warning",className:"space-y-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm",children:[(0,e.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,e.jsx)(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),s("share.localWarningTitle",{count:t.length})]}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:s("share.localWarningBody",{shareHost:a})}),(0,e.jsx)("ul",{className:"max-h-40 space-y-1 overflow-y-auto",children:t.map(i=>(0,e.jsxs)("li",{className:"space-y-0.5",children:[(0,e.jsx)("p",{className:"truncate font-medium",title:i.url||void 0,children:Ct(i,s)}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:s(Lt(i).reason)})]},Pt(i)))}),(0,e.jsxs)("p",{className:"text-xs text-muted-foreground",children:[s("share.localWarningAdvice")," ",(0,e.jsx)("button",{type:"button",className:"underline underline-offset-2 hover:text-foreground",onClick:()=>{ee(Br)},children:s("share.localWarningLearnMore")})]})]})}function sa({open:t,onOpenChange:a,currentTitle:s,getProject:i}){const{t:r,i18n:u}=Fe(),o=Vr(),c=dr(),m=rr(n=>n.desktopSettings.shareToken),h=ar(),v=wt(n=>n.issuer),y=wt(n=>n.pending),x=h&&v!==null,[w,M]=(0,l.useState)(null),[j,A]=(0,l.useState)("create"),[S,B]=(0,l.useState)(""),[E,G]=(0,l.useState)(U.visibility),[V,L]=(0,l.useState)(U.role),[W,P]=(0,l.useState)(U.expiresIn),[R,J]=(0,l.useState)(U.password),[k,X]=(0,l.useState)("idle"),[z,I]=(0,l.useState)(null),[re,O]=(0,l.useState)(null),[F,p]=(0,l.useState)(null),[q,Z]=(0,l.useState)(null),[Oe,De]=(0,l.useState)(0),[de,_e]=(0,l.useState)(null),[Ye,ue]=(0,l.useState)("idle"),[ae,Ge]=(0,l.useState)([]),[se,ne]=(0,l.useState)([]),[Rt,ie]=(0,l.useState)(!1),[pe,he]=(0,l.useState)(null),[Xe,me]=(0,l.useState)(null),[fe,ge]=(0,l.useState)(null),[qe,xe]=(0,l.useState)(null),H=(0,l.useRef)(null),T=(0,l.useRef)(null),$=(0,l.useRef)(null),[Ft,be]=(0,l.useState)([]),[He,ve]=(0,l.useState)([]),[ye,we]=(0,l.useState)(!1),[je,Se]=(0,l.useState)(!1),[Ke,We]=(0,l.useState)(null),[Je,Ze]=(0,l.useState)([]),Qe=(0,l.useRef)(null),ke=(0,l.useRef)(null),Q=(0,l.useRef)(null),D=x||m.trim().length>0,et=jt(S),{remoteProblems:tt,remoteItemCount:rt}=Dr(de,ae),{ownerOrganizations:Ne,selectedOrganization:Tt,publicRestriction:Ae,publicBlocked:at,organizationRequired:Ee,showOwnerPicker:$t,viewerOnly:Ut}=Hr(Ft,Ke,E,ye),Ce=(0,l.useCallback)(async()=>{if(h)try{const n=await vt();if(n)return n}catch(n){if(!m.trim())throw n}return m},[h,m]),st=(0,l.useCallback)(async()=>{T.current?.abort();const n=new AbortController;T.current=n,ie(!0),he(null),me(null);try{const d=await Ce(),g=await or({token:d,signal:n.signal});if(T.current!==n)return;ne(g)}catch(d){if(Be(d)||T.current!==n)return;if(ne([]),d instanceof ur){me(d.host);return}he(ta(d,r,Ve))}finally{T.current===n&&(T.current=null,ie(!1))}},[Ce,r]);(0,l.useEffect)(()=>{t?(B(qr(s,jt)),G(U.visibility),L(U.role),P(U.expiresIn),J(U.password),X("idle"),I(null),O(null),p(null),Z(null),De(0),M(null),A("create"),xe(null),he(null),me(null),ne([]),ie(!1),We(null),Ze([])):(H.current?.abort(),H.current=null,T.current?.abort(),T.current=null,ie(!1),$.current?.abort(),$.current=null,ge(null))},[t,s]),(0,l.useEffect)(()=>{t&&D&&st()},[t,D,st]),(0,l.useEffect)(()=>{be([]),ve([]);const n=t&&D;if(we(n),Se(n),!n)return;const d=new AbortController,g=nr(m).then(C=>{if(!C)throw new Error("no share credential");return{token:C,signal:d.signal}});return g.then(yr).then(C=>{d.signal.aborted||(be(C),we(!1))}).catch(()=>{d.signal.aborted||(be([]),we(!1))}),g.then(jr).then(C=>{d.signal.aborted||(ve(C),Se(!1))}).catch(()=>{d.signal.aborted||(ve([]),Se(!1))}),()=>d.abort()},[t,D,m]),(0,l.useEffect)(()=>{if(!t){Ge([]);return}const n=aa();if(Ge(zr(n)),!D)return;const d=new AbortController;return ue("checking"),_e(null),Ir(n,{signal:d.signal}).then(g=>{d.signal.aborted||(_e(g),ue("idle"))}).catch(()=>{d.signal.aborted||ue("failed")}),()=>d.abort()},[t,D]),(0,l.useEffect)(()=>()=>{Q.current!==null&&window.clearTimeout(Q.current)},[]);const nt=()=>{M(null),ir().then(()=>{O(n=>n==="unauthorized"?null:n)}).catch(n=>{M(r(Ve(n)??"share.oauthFailed"))})},Mt=async()=>{if(H.current||Ee||at)return;I(null),O(null),X("uploading");const n=new AbortController;H.current=n;try{let d=null;if(h)try{d=await vt()}catch(Pe){if(!(Pe instanceof yt)||Pe.code!=="refresh-unavailable"||!m.trim())throw Pe}if(h&&!d&&!m.trim()){O("unauthorized"),I(null);return}const{content:g,filename:C,redactedCount:Le=0}=await i(S.trim()),Vt=await lr(Jr({visibility:E,selectedOrganization:Tt,selectedGroupIds:Je,role:V,expiresIn:W,password:R},{token:d??m,filename:C,content:g},n.signal));De(Le),p(Vt)}catch(d){if(Be(d))return;const g=ea(d,r,Ve);g.kind==="code"?(O(g.code),I(null)):I(g.message)}finally{H.current===n&&(H.current=null,X("idle"))}},Bt=async n=>{if(!window.confirm(r("share.revokeConfirm"))||$.current)return;const d=new AbortController;$.current=d,ge(n),xe(null);try{const g=await Ce();if(await pr({token:g,shareId:n,signal:d.signal}),$.current!==d)return;ne(C=>C.filter(Le=>Le.id!==n))}catch(g){if(Be(g)||$.current!==d)return;xe(ra(g,r))}finally{$.current===d&&($.current=null,ge(null))}},it=()=>{a(!1),gt("environment",{focus:"shareToken"})},lt=(n,d)=>{const g=d||F?.projectUrl;g&&navigator.clipboard.writeText(g).then(()=>{Q.current!==null&&window.clearTimeout(Q.current),Z(n),Q.current=window.setTimeout(()=>Z(null),2e3)}).catch(()=>{})};return o?(0,e.jsx)(ht,{open:t,onOpenChange:a,children:(0,e.jsxs)(ct,{className:"sm:max-w-lg",onOpenAutoFocus:n=>{const d=Qe.current??ke.current;d&&(n.preventDefault(),d.focus())},children:[(0,e.jsxs)(pt,{children:[(0,e.jsxs)(ut,{className:"flex items-center gap-2",children:[(0,e.jsx)(Re,{className:"h-4 w-4"}),r("share.title")]}),(0,e.jsx)(dt,{children:r("share.description",{shareHost:c})})]}),D?F?(0,e.jsxs)("div",{className:"space-y-3",children:[Oe>0?(0,e.jsx)("p",{className:"rounded-md bg-muted p-2 text-sm text-muted-foreground",children:r("share.credentialsRemoved",{count:Oe})}):null,F.unconfirmedSettings.length>0?(0,e.jsx)("p",{role:"alert",className:"rounded-md border border-amber-500/50 bg-amber-500/10 p-2 text-sm",children:r("share.settingsNotApplied",{shareHost:c,settings:Xr(F.unconfirmedSettings,r)})}):null,(0,e.jsx)("p",{className:"text-sm text-muted-foreground",children:r("share.liveAt")}),(0,e.jsxs)("div",{className:"flex gap-2",children:[(0,e.jsx)(K,{readOnly:!0,value:F.projectUrl,className:"text-xs"}),(0,e.jsx)(b,{type:"button",variant:"secondary","aria-label":r("share.copyLink"),onClick:()=>lt("result"),children:q==="result"?(0,e.jsx)(ze,{className:"h-3.5 w-3.5"}):(0,e.jsx)(Ie,{className:"h-3.5 w-3.5"})})]}),(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsxs)(b,{type:"button",variant:"outline",onClick:()=>{ee(F.projectUrl)},children:[(0,e.jsx)(le,{className:"me-2 h-3.5 w-3.5"}),r("share.open")]}),(0,e.jsx)(b,{type:"button",onClick:()=>a(!1),children:r("share.done")})]})]}):(0,e.jsxs)("div",{className:"space-y-4",children:[(0,e.jsx)(It,{problems:ae,shareHost:c}),(0,e.jsxs)("div",{className:"flex border-b border-border",children:[(0,e.jsx)("button",{type:"button",className:te(j==="create"),onClick:()=>A("create"),children:r("share.createShare")}),(0,e.jsxs)("button",{type:"button",className:te(j==="manage"),onClick:()=>A("manage"),children:[r("share.activeShares","Active shares"),se.length>0&&(0,e.jsx)("span",{className:"ms-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-xs",children:se.length})]}),(0,e.jsx)("button",{type:"button",className:te(j==="publish"),onClick:()=>A("publish"),children:r("share.publishApp.tabLabel")})]}),j==="publish"?(0,e.jsx)(Et,{initialTitle:S||s,getProject:i,onClose:()=>a(!1)}):j==="create"?(0,e.jsxs)("div",{className:"space-y-4",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-title",children:r("share.projectTitle")}),(0,e.jsx)(K,{ref:Qe,id:"share-title",value:S,onChange:n=>B(n.target.value),placeholder:r("share.titlePlaceholder"),maxLength:100,disabled:k==="uploading"}),!et&&(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.titleRequired")})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-visibility",children:r("share.visibility")}),(0,e.jsxs)(_,{id:"share-visibility",value:E,onChange:n=>G(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"unlisted",children:r("share.visibilityUnlisted")}),(0,e.jsx)("option",{value:"public",disabled:Ae!==null,children:r("share.visibilityPublic")}),(0,e.jsx)("option",{value:"private",children:r("share.visibilityPrivate")}),(0,e.jsx)("option",{value:"organization",disabled:Ne.length===0,children:r("share.visibilityOrganization")})]}),Ae&&(0,e.jsx)("p",{className:"text-xs text-destructive",children:r(Kr(Ae))}),Ut&&(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.organizationViewerOnly")})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-role",children:r("share.role","Access role")}),(0,e.jsxs)(_,{id:"share-role",value:V,onChange:n=>L(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"edit",children:r("share.roleEdit","Edit (full app)")}),(0,e.jsx)("option",{value:"comment",children:r("share.roleComment","Comment (view & comments)")}),(0,e.jsx)("option",{value:"view",children:r("share.roleView","View (read-only)")})]})]})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-expiry",children:r("share.expiry","Link expiry")}),(0,e.jsxs)(_,{id:"share-expiry",value:W,onChange:n=>P(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"never",children:r("share.expiryNever","Never")}),(0,e.jsx)("option",{value:"24h",children:r("share.expiry24h","24 hours")}),(0,e.jsx)("option",{value:"7d",children:r("share.expiry7d","7 days")}),(0,e.jsx)("option",{value:"30d",children:r("share.expiry30d","30 days")})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-password",children:r("share.password","Password")}),(0,e.jsx)(K,{id:"share-password",type:"password",value:R,onChange:n=>J(n.target.value),placeholder:r("share.passwordPlaceholder","Optional password"),disabled:k==="uploading"})]})]}),$t?(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-organization",children:r("share.owner")}),(0,e.jsxs)(_,{id:"share-organization",value:Ke||"",onChange:n=>{const d=Ne.find(g=>g.id===n.target.value)??null;We(d?.id??null),G(Wr(d,E))},disabled:k==="uploading"||ye,children:[(0,e.jsx)("option",{value:"",children:r("share.personalAccount")}),Ne.map(n=>(0,e.jsxs)("option",{value:n.id,children:[n.name," (",n.slug,")"]},n.id))]}),ye?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingOrganizations")}):null,Ee?(0,e.jsx)("p",{className:"text-xs text-destructive",children:r("share.organizationRequired")}):null]}):null,He.length>0||je?(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-groups",children:r("share.groups")}),(0,e.jsx)(_,{id:"share-groups",multiple:!0,value:Je,onChange:n=>{const d=Array.from(n.target.selectedOptions).map(g=>g.value);Ze(d)},disabled:k==="uploading"||je,className:"h-auto min-h-[80px]",children:He.map(n=>(0,e.jsxs)("option",{value:n.id,children:[n.name," ",n.sharedUpdate&&`(${r("share.sharedUpdate")})`]},n.id))}),je?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingGroups")}):null,(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.groupsHint")})]}):null,Ye==="checking"?(0,e.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,e.jsx)(Y,{className:"h-3.5 w-3.5 animate-spin"}),r("share.readinessChecking")]}):Ye==="failed"?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessUnavailable")}):tt.length>0?(0,e.jsxs)("div",{role:"status",className:"space-y-2 rounded-md border p-3 text-sm",children:[(0,e.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,e.jsx)(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),r("share.readinessTitle")]}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessNote")}),(0,e.jsx)("ul",{className:"max-h-48 space-y-2 overflow-y-auto",children:tt.map(n=>{const d=Lt(n);return(0,e.jsxs)("li",{className:"space-y-0.5",children:[(0,e.jsx)("p",{className:"truncate font-medium",title:n.url||void 0,children:Ct(n,r)}),(0,e.jsxs)("p",{className:"text-xs text-muted-foreground",children:[r(d.reason),d.advice?` ${r(d.advice)}`:""]}),n.status==="credentialed"?(0,e.jsx)("button",{type:"button",className:"text-xs underline underline-offset-2 text-primary hover:text-primary/80",onClick:()=>{a(!1),gt("environment")},children:r("share.readinessManageBroker")}):null]},Pt(n))})}),de?.truncated?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessTruncated",{count:de?.probeCount??0})}):null]}):rt>0?(0,e.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,e.jsx)(Wt,{className:"h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"}),r("share.readinessAllReachable",{count:rt})]}):null,re==="unauthorized"?(0,e.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,e.jsx)("p",{children:r(h?"share.reauthBody":"share.errorUnauthorized",{shareHost:c})}),h?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:nt,disabled:y,children:[y?(0,e.jsx)(Y,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(xt,{className:"me-2 h-3.5 w-3.5"}),r("share.reauthSignIn")]}),w?(0,e.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:w}):null]}):(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:it,children:[(0,e.jsx)(mt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]}):re==="username-required"?(0,e.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,e.jsx)("p",{children:r("share.usernameRequired",{shareHost:c})}),(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:()=>{ee(o)},children:[(0,e.jsx)(le,{className:"me-2 h-3.5 w-3.5"}),r("share.openAccountSettings")]})]}):z?(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:z}):null,(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsx)(b,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")}),(0,e.jsx)(b,{type:"button",onClick:()=>{Mt()},disabled:Zr({uploading:k==="uploading",titleValid:et,organizationRequired:Ee,publicBlocked:at}),children:k==="uploading"?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(Y,{className:"me-2 h-3.5 w-3.5 animate-spin"}),r("share.sharing")]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(Re,{className:"me-2 h-3.5 w-3.5"}),r(Qr(ae.length))]})})]})]}):(0,e.jsxs)("div",{className:"space-y-3",children:[qe&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:qe}),pe&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:pe}),Rt?(0,e.jsx)("div",{className:"flex items-center justify-center py-6",children:(0,e.jsx)(Y,{className:"h-5 w-5 animate-spin text-muted-foreground"})}):Xe?(0,e.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.sharesUnsupported",{shareHost:Xe})}):se.length===0?pe?null:(0,e.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.noActiveShares")}):(0,e.jsx)("div",{className:"max-h-60 space-y-2 overflow-y-auto pe-1",children:se.map(n=>(0,e.jsxs)("div",{className:"flex items-center justify-between gap-2 rounded-md border p-2.5 text-xs",children:[(0,e.jsxs)("div",{className:"min-w-0 flex-1 space-y-1",children:[(0,e.jsx)("p",{className:"truncate font-medium",children:n.title||n.projectSlug}),(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-1.5 text-muted-foreground",children:[(0,e.jsx)("span",{children:r(_r[n.visibility])}),(0,e.jsx)("span",{children:"•"}),(0,e.jsx)("span",{children:r(Yr[n.role])}),n.hasPassword&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{children:"•"}),(0,e.jsxs)("span",{className:"flex items-center gap-1",children:[(0,e.jsx)(Zt,{className:"h-3 w-3"}),r("share.passwordProtected")]})]}),n.expiresAt&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{children:"•"}),(0,e.jsxs)("span",{children:[r("share.expires")," ",new Date(n.expiresAt).toLocaleDateString(u.language)]})]})]})]}),(0,e.jsxs)("div",{className:"flex items-center gap-1",children:[(0,e.jsx)(b,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.copyLink"),title:r("share.copyLink"),onClick:()=>lt(n.id,n.projectUrl),children:q===n.id?(0,e.jsx)(ze,{className:"h-3.5 w-3.5"}):(0,e.jsx)(Ie,{className:"h-3.5 w-3.5"})}),(0,e.jsx)(b,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.open"),title:r("share.open"),onClick:()=>{ee(n.projectUrl)},children:(0,e.jsx)(le,{className:"h-3.5 w-3.5"})}),(0,e.jsx)(b,{type:"button",variant:"destructive",size:"sm","aria-label":fe===n.id?r("share.revoking"):r("share.revoke"),title:r("share.revoke"),disabled:fe!==null,onClick:()=>{Bt(n.id)},children:fe===n.id?(0,e.jsx)(Y,{className:"h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(er,{className:"h-3.5 w-3.5"})})]})]},n.id))}),(0,e.jsx)("div",{className:"flex justify-end pt-2",children:(0,e.jsx)(b,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")})})]})]}):(0,e.jsxs)("div",{className:"space-y-4 text-sm",children:[(0,e.jsxs)("div",{className:"flex border-b border-border",children:[(0,e.jsx)("button",{type:"button",className:te(j!=="publish"),onClick:()=>A("create"),children:r("share.createShare")}),(0,e.jsx)("button",{type:"button",className:te(j==="publish"),onClick:()=>A("publish"),children:r("share.publishApp.tabLabel")})]}),j==="publish"?(0,e.jsx)(Et,{initialTitle:S||s,getProject:i,onClose:()=>a(!1)}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(It,{problems:ae,shareHost:c}),h?(0,e.jsxs)("div",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.oauthTitle")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.oauthSetupDescription",{shareHost:c})}),(0,e.jsxs)(b,{ref:h?ke:void 0,type:"button",onClick:nt,disabled:y,children:[y?(0,e.jsx)(Y,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(xt,{className:"me-2 h-3.5 w-3.5"}),y?r("share.oauthSigningIn"):r("share.oauthSignIn",{shareHost:c})]}),w?(0,e.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:w}):null]}):null,(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.setupIntro",{shareHost:c})}),(0,e.jsxs)("ol",{className:"space-y-3",children:[(0,e.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.step1Title")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.step1Description",{shareHost:c})}),(0,e.jsxs)(b,{ref:h?void 0:ke,type:"button",variant:"outline",onClick:()=>{ee(o)},children:[(0,e.jsx)(le,{className:"me-2 h-3.5 w-3.5"}),r("share.getToken")]})]}),(0,e.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.step2Title")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.step2Description")}),(0,e.jsxs)(b,{type:"button",onClick:it,children:[(0,e.jsx)(mt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]})]})]})]})]})}):(0,e.jsx)(ht,{open:t,onOpenChange:a,children:(0,e.jsx)(ct,{className:"sm:max-w-lg",children:(0,e.jsxs)(pt,{children:[(0,e.jsxs)(ut,{className:"flex items-center gap-2",children:[(0,e.jsx)(Re,{className:"h-4 w-4"}),r("share.title")]}),(0,e.jsx)(dt,{children:r("gallery.errorNotConfigured")})]})})})}export{sa as ShareProjectDialog};
