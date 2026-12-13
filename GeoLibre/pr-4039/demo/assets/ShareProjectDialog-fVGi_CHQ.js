import{o as ot}from"./rolldown-runtime-BOZwL7Z0.js";import{Un as Vt,rt as _t}from"./src-CKtZMaCC.js";import{a as Dt}from"./vector-layer-sync-Czxr2dvv.js";import{Bt as Yt,It as Gt,O as Xt,Vt as Ht}from"./datum-shift-D4mdp3Ba.js";import{k as qt}from"./vector-loader-B13rpZue.js";import{a as Kt}from"./three-d-tiles-CrZxAmc_.js";import{J as q,K as Ie,T as V,Y as b,d as ct,f as dt,m as ut,p as pt,u as ht,w as N}from"./context-Be9geVaH.js";import{t as Wt}from"./circle-check-CTTQhKnS.js";import{t as Pe}from"./copy-QO6gOdUx.js";import{t as ie}from"./external-link-BaxRkDYU.js";import{U as mt,l as gt,n as ft}from"./SettingsDialog-w80KribH.js";import{t as _}from"./loader-circle-CX3lYqiV.js";import{i as Jt,n as Zt,r as Qt,t as xt}from"./log-in-D-R8ijgg.js";import{t as Fe}from"./share-2-u6wA6oDs.js";import{t as er}from"./trash-DI_5cVsS.js";import{t as bt}from"./triangle-exclamation-point-CFBQo7uT.js";import{t as tr}from"./react-DpVz-kin.js";import{n as Te}from"./useTranslation-CbQqklcO.js";import{_ as rr}from"./useDesktopSettings-BHiGksMh.js";import{t as Z}from"./open-external-DoMyAtNX.js";import{b as ar,g as sr,p as nr,s as vt,t as yt,v as ir,x as jt}from"./share-oauth-BYn7480_.js";import{_ as lr,c as or,d as cr,m as dr,o as ur,p as pr,s as hr,u as wt,y as mr}from"./share-fetch-BdFtuJK6.js";import{t as St}from"./fetch-error-CDE3z9rh.js";import{t as gr}from"./download-DGlp5JRH.js";import{O as fr}from"./tauri-io-Cck5KRZ_.js";import{t as xr}from"./jsx-runtime-Bvb06gZY.js";import{_ as br,b as vr,d as yr,r as jr,u as wr}from"./share-gallery-C38y4hgG.js";var l=ot(tr(),1),le={local:5,credentialed:4,missing:3,blocked:2,unchecked:1,reachable:0};function Re(t){return typeof t=="string"&&t.trim()!==""}function Ue(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)}function Sr(t){return typeof t=="string"?t.trim()!=="":Array.isArray(t)?t.length>0:Ue(t)?Object.keys(t).length>0:t!=null}function oe(t,a=0){if(a>=12)return!1;if(Array.isArray(t))return t.some(s=>oe(s,a+1));if(!Ue(t))return!1;for(const[s,i]of Object.entries(t))if(Gt(s)&&Sr(i)||oe(i,a+1))return!0;return!1}function kr(t){return/\{[a-z0-9_-]+(?::[a-z0-9_-]+)?\}/i.test(t)}function Nr(t){const a=t.replace(/\{([a-z0-9_-]+(?::[a-z0-9_-]+)?)\}/gi,(i,r)=>{const p=r.toLowerCase();if(p==="z"||p==="x"||p==="y"||p==="-y")return"0";const u=/^date:(.+)$/i.exec(r)?.[1];return u?u.replace(/YYYY/g,"2000").replace(/YY/g,"00").replace(/MM/g,"01").replace(/DD/g,"01").replace(/HH/g,"00").replace(/mm/g,"00").replace(/ss/g,"00"):"0"});let s;try{s=new URL(a)}catch{return null}return s.protocol!=="http:"&&s.protocol!=="https:"?null:s.toString()}function Me(t){const a=t.trim();if(a===""||a.startsWith("data:")||/^\/broker\/[A-Za-z0-9_-]+(?:\/|$|[?#])/.test(a))return null;if(a.startsWith("blob:"))return{status:"local",reason:"local-file",probeUrl:null};if(a.startsWith("file://")||/^[\\/]{2}/.test(a)||Vt(a))return{status:"local",reason:"local-file",probeUrl:null};if(!/^https?:\/\//i.test(a))return null;let s;try{s=new URL(a)}catch{return null}return qt(s.hostname)?{status:"local",reason:"private-host",probeUrl:null}:Ht(a)!==a?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:Kt(a)?{status:"credentialed",reason:"credential-stripped",probeUrl:null}:{status:"unchecked",reason:"ok",probeUrl:Nr(a)}}function Ar(t){const a=t.source??{},s=t.metadata??{},i=[],r=(u,o)=>{Re(o)&&i.push({field:u,url:o.trim()})};r("source.url",a.url),r("source.data",a.data),r("source.baseUrl",a.baseUrl),r("source.arcgisQueryUrl",a.arcgisQueryUrl),Array.isArray(a.tiles)&&a.tiles.forEach((u,o)=>r(`source.tiles[${o}]`,u)),Array.isArray(a.urls)&&a.urls.forEach((u,o)=>r(`source.urls[${o}]`,u)),r("metadata.originalUrl",s.originalUrl),r("metadata.tileUrl",s.tileUrl),r("metadata.localFilePath",s.localFilePath),r("metadata.localBytesUrl",s.localBytesUrl),r("layer.sourcePath",t.sourcePath);const p=new Set;return i.filter(u=>p.has(u.url)?!1:(p.add(u.url),!0))}function Er(t,a){if(a?.has(t.id)||t.geojson||t.datasetId||t.geoarrow||(t.metadata??{}).embeddedGeoJSON)return!0;const s=(t.source??{}).data;return Ue(s)||Array.isArray(s)}function kt(t){const a=[];for(const s of t.layers){const i=Er(s,t.embeddedLayerIds),r=Ar(s);if(i)continue;if(r.length===0){a.push({layerId:s.id,label:s.name,field:"source",url:"",probeUrl:null,status:"local",reason:"no-source"});continue}const p=oe(s.source)||oe(s.metadata);for(const u of r){let o=Me(u.url);o&&(o.status==="local"&&(u.field==="metadata.localFilePath"||u.field==="metadata.localBytesUrl")&&(o={...o,reason:"local-file"}),a.push({layerId:s.id,label:s.name,field:u.field,url:u.url,...p&&o.status==="unchecked"?{probeUrl:null,status:"credentialed",reason:"credential-stripped"}:o}))}}if(Re(t.basemapStyleUrl)){const s=Me(t.basemapStyleUrl);s&&a.push({layerId:null,label:"",field:"basemapStyleUrl",url:t.basemapStyleUrl.trim(),...s})}for(const[s,i]of(t.pluginManifestUrls??[]).entries()){if(!Re(i)||!/^https?:\/\//i.test(i))continue;const r=Me(i);r&&a.push({layerId:null,label:"",field:`plugins.manifestUrls[${s}]`,url:i.trim(),...r})}return a}var Cr=new Set([400,403,405,501]);function $e(t,a){const s=gt(a);return s==="cap-reached"?{status:"credentialed",reason:"broker-cap-reached"}:s==="expired"||s==="revoked"||s==="origin-denied"?{status:"credentialed",reason:"broker-unavailable"}:t===401||t===403||t===407?{status:"credentialed",reason:"auth-required"}:t===404||t===410?{status:"missing",reason:"not-found"}:t>=500||t===429?{status:"unchecked",reason:"ok"}:{status:"reachable",reason:"ok"}}async function Lr(t,a,s,i){const r=AbortSignal.timeout(s),p=i?AbortSignal.any([i,r]):r,u=async o=>a(t,{method:o,credentials:"omit",cache:"no-store",redirect:"follow",...o==="GET"?{headers:{Range:"bytes=0-0"}}:{},signal:p});try{const o=await u("HEAD"),m=o.headers?.get("x-geolibre-broker-status")??null,h=gt(m);if(h==="cap-reached"||h==="expired"||h==="revoked"||h==="origin-denied"||!Cr.has(o.status))return $e(o.status,m);try{const v=await u("GET");return $e(v.status,v.headers?.get("x-geolibre-broker-status")??null)}catch(v){const y=St(v);return y.kind==="abort"?{status:"unchecked",reason:"aborted"}:y.kind==="timeout"?{status:"unchecked",reason:"timeout"}:$e(o.status,m)}}catch(o){const m=St(o);return m.kind==="abort"?{status:"unchecked",reason:"aborted"}:m.kind==="timeout"?{status:"unchecked",reason:"timeout"}:m.kind==="network"?{status:"blocked",reason:"cors"}:{status:"unchecked",reason:"ok"}}}async function zr(t,a={}){const s=a.fetchImpl??globalThis.fetch,i=a.timeoutMs??6e3,r=a.maxProbes??16,p=new Set;for(const h of t)h.status!=="unchecked"||!h.probeUrl||p.add(h.probeUrl);const u=[...p].slice(0,r),o=p.size>u.length,m=new Map;if(typeof s=="function"){const h=await Promise.all(u.map(v=>Lr(v,s,i,a.signal)));u.forEach((v,y)=>m.set(v,h[y]))}return{refs:t.map(h=>{if(h.status!=="unchecked"||!h.probeUrl)return h;const v=m.get(h.probeUrl);return v?v.status==="missing"&&kr(h.url)?{...h,status:"reachable",reason:"ok"}:{...h,...v}:{...h,reason:"probe-budget"}}),probeCount:m.size,truncated:o}}function Nt(t){const a=new Map;for(const s of t){const i=s.layerId??`${s.field}:${s.url}`,r=a.get(i),p={layerId:s.layerId,label:s.label,field:s.field,status:s.status,reason:s.reason,url:s.url};(!r||le[p.status]>le[r.status])&&a.set(i,p)}return[...a.values()]}function At(t){return t.status==="local"&&t.reason!=="private-host"}function Ir(t){return Nt(kt(t).filter(At))}async function Pr(t,a={}){const{refs:s,probeCount:i,truncated:r}=await zr(kt(t),a),p=Nt(s);return{items:p,problems:p.filter(u=>u.status!=="reachable").sort((u,o)=>le[o.status]-le[u.status]),probeCount:i,truncated:r}}function Fr(t,a={}){const s=Yt(t).project,i=s.appParameters??[],r=s.widgets??[],p=s.storymap?.chapters??[],u=p.length>0&&r.length>0?"story-dashboard":r.length>0?"split":i.length>0?"sidebar":"kiosk";return{version:1,title:a.title?.trim()||s.name||"GeoLibre Map App",subtitle:a.subtitle?.trim()||"",layout:a.layout??u,theme:a.theme??"system",allowLayerToggle:a.allowLayerToggle??!0,allowExport:a.allowExport??!1,showLegend:a.showLegend??!0,parameters:i,widgets:r,storyChapters:p,...a.shareUrl?{shareUrl:a.shareUrl}:{},projectSnapshot:s}}function f(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Tr(t){return JSON.stringify(t).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function Rr(t){if(!t)return null;try{const a=new URL(t);if(a.protocol==="https:"||a.protocol==="http:")return a.toString()}catch{}return null}var Ur=`(function(){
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

  var matchesFilter = function(feature, query) {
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
    render();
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
    render();
  }, { passive: false });

  // Live AppParameter controls: keep spec.parameters & project.appParameters
  // synchronized so user edits update exported state and active parameter filters.
  var paramValues = Object.create(null);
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
      render();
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
      render();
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

  window.addEventListener("resize", render);
  if (initialBounds) fitData();
  else render();
})();`;function Mr(t){const a=f(t.id),s=f(t.label),i=f(t.type);if(t.type==="boolean")return`<label class="gl-param"><span class="gl-param-label">${s}</span><input type="checkbox" data-param-id="${a}"${t.value?" checked":""} /><span class="gl-param-type">${i}</span></label>`;if(t.type==="number"){const p=typeof t.min=="number"?` min="${f(String(t.min))}"`:"",u=typeof t.max=="number"?` max="${f(String(t.max))}"`:"",o=Number.isFinite(t.value)?t.value:0;return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="number" data-param-id="${a}"${p}${u}${` value="${f(String(o))}"`} /><span class="gl-param-type">${i}</span></div>`}const r=t.value??t.defaultValue??"";return`<div class="gl-param"><span class="gl-param-label">${s}</span><input class="gl-input-inline" type="text" data-param-id="${a}"${` value="${f(String(r))}"`} /><span class="gl-param-type">${i}</span></div>`}function $r(t){const a=f(t.title),s=f(t.subtitle),i=Rr(t.shareUrl),r=t.parameters.map(Mr).join(""),p=t.storyChapters.map((x,j)=>`<article class="gl-chapter" data-gl-chapter-idx="${j}" tabindex="0"><h3>${j+1}. ${f(x.title||`Chapter ${j+1}`)}</h3>${x.description?`<p>${f(x.description)}</p>`:""}</article>`).join(""),u=t.widgets.map(x=>`<div class="gl-widget"><div class="gl-widget-title">${f(x.title||x.type)}</div><div class="gl-widget-meta">${f(x.type)}</div></div>`).join(""),o=["#2563eb","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"],m=t.projectSnapshot.layers.map((x,j)=>{const R=f(x.id||`layer-${j}`),w=f(x.name),A=f(x.type),S=x.style?.fillColor,U=typeof S=="string"&&/^#[0-9a-fA-F]{3,8}$/.test(S.trim())?f(S.trim()):o[j%o.length],E=x.visible!==!1?" checked":"";return t.allowLayerToggle?`<li class="gl-layer-item"><label class="gl-layer-toggle"><input type="checkbox" data-gl-layer-toggle="${R}"${E} /><span class="gl-swatch" style="background:${U}"></span><span>${w}</span></label><span class="gl-widget-meta">${A}</span></li>`:`<li class="gl-layer-item"><span class="gl-layer-toggle"><span class="gl-swatch" style="background:${U}"></span><span>${w}</span></span><span class="gl-widget-meta">${A}</span></li>`}).join(""),h=t.showLegend&&t.projectSnapshot.layers.length>0?`<div class="gl-legend" aria-label="Map legend"><div class="gl-section-label">Legend</div><ul class="gl-layer-list">${m}</ul></div>`:"",v=i?`<iframe class="gl-map-frame" src="${f(i)}" title="${a}" loading="lazy" allowfullscreen></iframe>`:`<div class="gl-map-stage" id="geolibre-map-stage" data-center="${f(t.projectSnapshot.mapView.center.join(","))}" data-zoom="${f(String(t.projectSnapshot.mapView.zoom))}">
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
    ${y?`<aside>${r}${p}${i?"":h}${!r&&!p&&!h?'<p class="gl-widget-meta">Interactive controls</p>':""}</aside>`:""}
    <div class="gl-stage">
      ${v}
      ${u?`<section class="gl-widgets">${u}</section>`:""}
    </div>
  </main>
  <script id="geolibre-app-spec" type="application/json">${Tr({version:t.version,title:t.title,layout:t.layout,theme:t.theme,allowLayerToggle:t.allowLayerToggle,allowExport:t.allowExport,showLegend:t.showLegend,parameters:t.parameters,widgets:t.widgets,storyChapters:t.storyChapters,project:i?void 0:t.projectSnapshot})}<\/script>
  ${i?"":`<script>${Ur}<\/script>`}
</body>
</html>`}var e=ot(xr(),1);function Et({initialTitle:t,initialShareUrl:a="",getProject:s,onClose:i}){const{t:r}=Te(),[p,u]=(0,l.useState)(t||"GeoLibre Map App"),[o,m]=(0,l.useState)(""),[h,v]=(0,l.useState)("sidebar"),[y,x]=(0,l.useState)("system"),[j,R]=(0,l.useState)(!0),[w,A]=(0,l.useState)(!0),[S,U]=(0,l.useState)(!1),[E,D]=(0,l.useState)(a),[M,L]=(0,l.useState)(!1),[K,z]=(0,l.useState)(null),[I,W]=(0,l.useState)(null),[k,Y]=(0,l.useState)(!1);(0,l.useEffect)(()=>{a&&D(a)},[a]);const G=async()=>{const d=p.trim()||"GeoLibre Map App",{content:X}=await s(d);return{html:$r(Fr(Xt(X),{title:d,subtitle:o,layout:h,theme:y,allowLayerToggle:j,showLegend:w,allowExport:S,...E.trim()?{shareUrl:E.trim()}:{}})),filename:`${d.replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"geolibre-app"}.html`}},$=async()=>{if(I){W(null);return}L(!0),z(null);try{const{html:d}=await G();W(d)}catch(d){z(d instanceof Error?d.message:String(d))}finally{L(!1)}},ee=async()=>{L(!0),z(null);try{const{html:d,filename:X}=await G(),te=new TextEncoder().encode(d);await fr(te,{defaultName:X,mimeType:"text/html",filters:[{name:"HTML",extensions:["html"]}],browserTypes:[{description:"HTML",accept:{"text/html":[".html"]}}]})}catch(d){z(d instanceof Error?d.message:String(d))}finally{L(!1)}},B=async()=>{L(!0),z(null);try{const{html:d}=await G();await navigator.clipboard.writeText(d),Y(!0),window.setTimeout(()=>Y(!1),1800)}catch(d){z(d instanceof Error?d.message:String(d))}finally{L(!1)}};return(0,e.jsxs)("div",{className:"space-y-3","data-testid":"publish-app-tab",children:[(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-title",children:r("share.publishApp.title")}),(0,e.jsx)(q,{id:"publish-app-title",value:p,onChange:d=>u(d.target.value),placeholder:r("share.publishApp.titlePlaceholder")})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-subtitle",children:r("share.publishApp.subtitle")}),(0,e.jsx)(q,{id:"publish-app-subtitle",value:o,onChange:d=>m(d.target.value),placeholder:r("share.publishApp.subtitlePlaceholder")})]})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-layout",children:r("share.publishApp.layout")}),(0,e.jsxs)(V,{id:"publish-app-layout",value:h,onChange:d=>v(d.target.value),children:[(0,e.jsx)("option",{value:"sidebar",children:r("share.publishApp.layoutSidebar")}),(0,e.jsx)("option",{value:"split",children:r("share.publishApp.layoutSplit")}),(0,e.jsx)("option",{value:"story-dashboard",children:r("share.publishApp.layoutStoryDashboard")}),(0,e.jsx)("option",{value:"kiosk",children:r("share.publishApp.layoutKiosk")})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-theme",children:r("share.publishApp.theme")}),(0,e.jsxs)(V,{id:"publish-app-theme",value:y,onChange:d=>x(d.target.value),children:[(0,e.jsx)("option",{value:"system",children:r("share.publishApp.themeSystem")}),(0,e.jsx)("option",{value:"light",children:r("share.publishApp.themeLight")}),(0,e.jsx)("option",{value:"dark",children:r("share.publishApp.themeDark")})]})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"publish-app-share-url",children:r("share.publishApp.shareUrlOptional")}),(0,e.jsx)(q,{id:"publish-app-share-url",value:E,onChange:d=>D(d.target.value),placeholder:r("share.publishApp.shareUrlPlaceholder")}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.publishApp.offlineFallbackHint")})]}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-4 text-xs",children:[(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:j,onChange:d=>R(d.target.checked)}),r("share.publishApp.allowLayerToggle")]}),(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:w,onChange:d=>A(d.target.checked)}),r("share.publishApp.showLegend")]}),(0,e.jsxs)("label",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("input",{type:"checkbox",checked:S,onChange:d=>U(d.target.checked)}),r("share.publishApp.allowExport")]})]}),I&&(0,e.jsx)("div",{className:"overflow-hidden rounded-md border",children:(0,e.jsx)("iframe",{title:r("share.publishApp.previewTitle"),srcDoc:I,sandbox:"allow-scripts",className:"h-64 w-full border-0"})}),K&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-xs text-destructive",children:K}),(0,e.jsxs)("div",{className:"flex flex-wrap items-center justify-end gap-2 pt-1",children:[(0,e.jsx)(b,{type:"button",variant:"outline",size:"sm",onClick:i,children:r("common.cancel")}),(0,e.jsxs)(b,{type:"button",variant:"secondary",size:"sm",disabled:M,onClick:()=>{$()},children:[I?(0,e.jsx)(Jt,{className:"me-1.5 h-3.5 w-3.5"}):(0,e.jsx)(Qt,{className:"me-1.5 h-3.5 w-3.5"}),r(I?"share.publishApp.hidePreview":"share.publishApp.preview")]}),(0,e.jsxs)(b,{type:"button",variant:"secondary",size:"sm",disabled:M,onClick:()=>{B()},children:[k?(0,e.jsx)(Ie,{className:"me-1.5 h-3.5 w-3.5"}):(0,e.jsx)(Pe,{className:"me-1.5 h-3.5 w-3.5"}),r(k?"share.publishApp.copied":"share.publishApp.copyHtml")]}),(0,e.jsxs)(b,{type:"button",size:"sm",disabled:M,onClick:()=>{ee()},children:[M?(0,e.jsx)(_,{className:"me-1.5 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(gr,{className:"me-1.5 h-3.5 w-3.5"}),r("share.publishApp.downloadHtml")]})]})]})}var Br="https://geolibre.app/user-guide/projects/#sharing-local-data";function Or(t=cr()){return t?`${t}/settings`:null}function Vr(t,a){return{layers:t.layers,basemapStyleUrl:t.basemapVisible?t.basemapStyleUrl:null,pluginManifestUrls:t.projectPlugins?.manifestUrls??[],embeddedLayerIds:new Set(t.layers.filter(a).map(s=>s.id))}}function Ct(t,a){return t.label?t.label:t.field==="basemapStyleUrl"?a("share.readinessBasemapLabel"):a("share.readinessPluginLabel")}function Lt(t){if(t.status==="unchecked")return{reason:"share.readinessReasonUnchecked",advice:null};switch(t.reason){case"credential-stripped":return{reason:"share.readinessReasonCredentialStripped",advice:"share.readinessAdviceCredential"};case"auth-required":return{reason:"share.readinessReasonAuthRequired",advice:"share.readinessAdviceCredential"};case"broker-cap-reached":return{reason:"share.readinessReasonBrokerCapReached",advice:"share.readinessAdviceBrokerCapReached"};case"broker-unavailable":return{reason:"share.readinessReasonBrokerUnavailable",advice:"share.readinessAdviceBrokerUnavailable"};case"cors":return{reason:"share.readinessReasonCors",advice:"share.readinessAdviceCors"};case"not-found":return{reason:"share.readinessReasonNotFound",advice:"share.readinessAdviceNotFound"};case"local-file":return{reason:"share.readinessReasonLocalFile",advice:"share.readinessAdviceLocal"};case"private-host":return{reason:"share.readinessReasonPrivateHost",advice:"share.readinessAdviceLocal"};case"no-source":return{reason:"share.readinessReasonNoSource",advice:"share.readinessAdviceLocal"};default:return{reason:"share.readinessReasonUnchecked",advice:null}}}function zt(t){return`${t.layerId??t.field}:${t.url}`}function It(t){return t.layerId??`${t.field}:${t.url}`}function _r(t,a){const s=new Set(a.map(It)),i=r=>!At(r)&&!s.has(It(r));return{remoteProblems:t?.problems.filter(i)??[],remoteItemCount:t?.items.filter(i).length??0}}var Dr={unlisted:"share.visibilityUnlistedShort",public:"share.visibilityPublicShort",private:"share.visibilityPrivateShort",organization:"share.visibilityOrganizationShort"},Yr={view:"share.roleViewShort",comment:"share.roleCommentShort",edit:"share.roleEditShort"},Gr={role:"share.role",expiry:"share.expiry",password:"share.passwordSetting"};function Xr(t,a){return t.map(s=>a(Gr[s])).join(", ")}var T={visibility:"public",role:"edit",expiresIn:"never",password:""};function Hr(t,a){return a(t)?t.trim():""}function qr(t,a,s,i){const r=t.filter(jr),p=r.find(u=>u.id===a)??null;return{ownerOrganizations:r,selectedOrganization:p,publicRestriction:vr(p),publicBlocked:br(s,p),organizationRequired:s==="organization"&&!p,showOwnerPicker:r.length>0||i,viewerOnly:!i&&t.length>0&&r.length===0}}function Kr(t){return t==="publisher-required"?"share.publicPublisherRequired":"share.publicDisabledByOrgPolicy"}function Wr(t,a){return t?t.defaultVisibility:a==="organization"?"unlisted":a}function Jr(t,a,s){return{token:a.token,filename:a.filename,content:a.content,visibility:t.visibility,organizationId:t.selectedOrganization?.id,groupIds:t.selectedGroupIds.length>0?[...t.selectedGroupIds]:void 0,role:t.role,expiresIn:t.expiresIn!=="never"?t.expiresIn:void 0,password:t.password.trim()||void 0,signal:s}}function Zr(t){return t.uploading||!t.titleValid||t.organizationRequired||t.publicBlocked}function Qr(t){return t>0?"share.shareAnyway":"share.shareButton"}function ea(t,a,s){if(t instanceof hr&&(t.code==="username-required"||t.code==="unauthorized"))return{kind:"code",code:t.code};const i=s(t);return i?{kind:"message",message:a(i)}:mr(t)?{kind:"message",message:a("share.errorProjectTooLarge")}:{kind:"message",message:t instanceof Error?t.message:a("share.errorFallback")}}function ta(t,a,s){const i=s(t);return i?a(i):t instanceof Error?t.message:a("share.sharesErrorFallback")}function ra(t,a){return t instanceof Error?t.message:a("share.revokeErrorFallback")}function Be(t){return t instanceof DOMException&&t.name==="AbortError"}function Q(t){return`px-3 py-1.5 text-sm font-medium border-b-2 ${t?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}var Oe=t=>t instanceof yt?sr(t.code):null;function aa(){return Vr(_t.getState(),Dt)}function Pt({problems:t,shareHost:a}){const{t:s}=Te();return t.length===0?null:(0,e.jsxs)("div",{role:"alert","data-testid":"share-local-warning",className:"space-y-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm",children:[(0,e.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,e.jsx)(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),s("share.localWarningTitle",{count:t.length})]}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:s("share.localWarningBody",{shareHost:a})}),(0,e.jsx)("ul",{className:"max-h-40 space-y-1 overflow-y-auto",children:t.map(i=>(0,e.jsxs)("li",{className:"space-y-0.5",children:[(0,e.jsx)("p",{className:"truncate font-medium",title:i.url||void 0,children:Ct(i,s)}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:s(Lt(i).reason)})]},zt(i)))}),(0,e.jsxs)("p",{className:"text-xs text-muted-foreground",children:[s("share.localWarningAdvice")," ",(0,e.jsx)("button",{type:"button",className:"underline underline-offset-2 hover:text-foreground",onClick:()=>{Z(Br)},children:s("share.localWarningLearnMore")})]})]})}function sa({open:t,onOpenChange:a,currentTitle:s,getProject:i}){const{t:r,i18n:p}=Te(),u=Or(),o=dr(),m=rr(n=>n.desktopSettings.shareToken),h=ar(),v=jt(n=>n.issuer),y=jt(n=>n.pending),x=h&&v!==null,[j,R]=(0,l.useState)(null),[w,A]=(0,l.useState)("create"),[S,U]=(0,l.useState)(""),[E,D]=(0,l.useState)(T.visibility),[M,L]=(0,l.useState)(T.role),[K,z]=(0,l.useState)(T.expiresIn),[I,W]=(0,l.useState)(T.password),[k,Y]=(0,l.useState)("idle"),[G,$]=(0,l.useState)(null),[ee,B]=(0,l.useState)(null),[d,X]=(0,l.useState)(null),[te,ce]=(0,l.useState)(null),[Ve,_e]=(0,l.useState)(0),[de,De]=(0,l.useState)(null),[Ye,ue]=(0,l.useState)("idle"),[re,Ge]=(0,l.useState)([]),[ae,se]=(0,l.useState)([]),[Ft,ne]=(0,l.useState)(!1),[pe,he]=(0,l.useState)(null),[Xe,me]=(0,l.useState)(null),[ge,fe]=(0,l.useState)(null),[He,xe]=(0,l.useState)(null),H=(0,l.useRef)(null),P=(0,l.useRef)(null),F=(0,l.useRef)(null),[Tt,be]=(0,l.useState)([]),[qe,ve]=(0,l.useState)([]),[ye,je]=(0,l.useState)(!1),[we,Se]=(0,l.useState)(!1),[Ke,We]=(0,l.useState)(null),[Je,Ze]=(0,l.useState)([]),Qe=(0,l.useRef)(null),ke=(0,l.useRef)(null),J=(0,l.useRef)(null),O=x||m.trim().length>0,et=wt(S),{remoteProblems:tt,remoteItemCount:rt}=_r(de,re),{ownerOrganizations:Ne,selectedOrganization:Rt,publicRestriction:Ae,publicBlocked:at,organizationRequired:Ee,showOwnerPicker:Ut,viewerOnly:Mt}=qr(Tt,Ke,E,ye),Ce=(0,l.useCallback)(async()=>{if(h)try{const n=await vt();if(n)return n}catch(n){if(!m.trim())throw n}return m},[h,m]),st=(0,l.useCallback)(async()=>{P.current?.abort();const n=new AbortController;P.current=n,ne(!0),he(null),me(null);try{const c=await Ce(),g=await or({token:c,signal:n.signal});if(P.current!==n)return;se(g)}catch(c){if(Be(c)||P.current!==n)return;if(se([]),c instanceof ur){me(c.host);return}he(ta(c,r,Oe))}finally{P.current===n&&(P.current=null,ne(!1))}},[Ce,r]);(0,l.useEffect)(()=>{t?(U(Hr(s,wt)),D(T.visibility),L(T.role),z(T.expiresIn),W(T.password),Y("idle"),$(null),B(null),X(null),ce(null),_e(0),R(null),A("create"),xe(null),he(null),me(null),se([]),ne(!1),We(null),Ze([])):(H.current?.abort(),H.current=null,P.current?.abort(),P.current=null,ne(!1),F.current?.abort(),F.current=null,fe(null))},[t,s]),(0,l.useEffect)(()=>{t&&O&&st()},[t,O,st]),(0,l.useEffect)(()=>{be([]),ve([]);const n=t&&O;if(je(n),Se(n),!n)return;const c=new AbortController,g=nr(m).then(C=>{if(!C)throw new Error("no share credential");return{token:C,signal:c.signal}});return g.then(yr).then(C=>{c.signal.aborted||(be(C),je(!1))}).catch(()=>{c.signal.aborted||(be([]),je(!1))}),g.then(wr).then(C=>{c.signal.aborted||(ve(C),Se(!1))}).catch(()=>{c.signal.aborted||(ve([]),Se(!1))}),()=>c.abort()},[t,O,m]),(0,l.useEffect)(()=>{if(!t){Ge([]);return}const n=aa();if(Ge(Ir(n)),!O)return;const c=new AbortController;return ue("checking"),De(null),Pr(n,{signal:c.signal}).then(g=>{c.signal.aborted||(De(g),ue("idle"))}).catch(()=>{c.signal.aborted||ue("failed")}),()=>c.abort()},[t,O]),(0,l.useEffect)(()=>()=>{J.current!==null&&window.clearTimeout(J.current)},[]);const nt=()=>{R(null),ir().then(()=>{B(n=>n==="unauthorized"?null:n)}).catch(n=>{R(r(Oe(n)??"share.oauthFailed"))})},$t=async()=>{if(H.current||Ee||at)return;$(null),B(null),Y("uploading");const n=new AbortController;H.current=n;try{let c=null;if(h)try{c=await vt()}catch(ze){if(!(ze instanceof yt)||ze.code!=="refresh-unavailable"||!m.trim())throw ze}if(h&&!c&&!m.trim()){B("unauthorized"),$(null);return}const{content:g,filename:C,redactedCount:Le=0}=await i(S.trim()),Ot=await lr(Jr({visibility:E,selectedOrganization:Rt,selectedGroupIds:Je,role:M,expiresIn:K,password:I},{token:c??m,filename:C,content:g},n.signal));_e(Le),X(Ot)}catch(c){if(Be(c))return;const g=ea(c,r,Oe);g.kind==="code"?(B(g.code),$(null)):$(g.message)}finally{H.current===n&&(H.current=null,Y("idle"))}},Bt=async n=>{if(!window.confirm(r("share.revokeConfirm"))||F.current)return;const c=new AbortController;F.current=c,fe(n),xe(null);try{const g=await Ce();if(await pr({token:g,shareId:n,signal:c.signal}),F.current!==c)return;se(C=>C.filter(Le=>Le.id!==n))}catch(g){if(Be(g)||F.current!==c)return;xe(ra(g,r))}finally{F.current===c&&(F.current=null,fe(null))}},it=()=>{a(!1),ft("environment",{focus:"shareToken"})},lt=(n,c)=>{const g=c||d?.projectUrl;g&&navigator.clipboard.writeText(g).then(()=>{J.current!==null&&window.clearTimeout(J.current),ce(n),J.current=window.setTimeout(()=>ce(null),2e3)}).catch(()=>{})};return u?(0,e.jsx)(ht,{open:t,onOpenChange:a,children:(0,e.jsxs)(ct,{className:"sm:max-w-lg",onOpenAutoFocus:n=>{const c=Qe.current??ke.current;c&&(n.preventDefault(),c.focus())},children:[(0,e.jsxs)(pt,{children:[(0,e.jsxs)(ut,{className:"flex items-center gap-2",children:[(0,e.jsx)(Fe,{className:"h-4 w-4"}),r("share.title")]}),(0,e.jsx)(dt,{children:r("share.description",{shareHost:o})})]}),O?d?(0,e.jsxs)("div",{className:"space-y-3",children:[Ve>0?(0,e.jsx)("p",{className:"rounded-md bg-muted p-2 text-sm text-muted-foreground",children:r("share.credentialsRemoved",{count:Ve})}):null,d.unconfirmedSettings.length>0?(0,e.jsx)("p",{role:"alert",className:"rounded-md border border-amber-500/50 bg-amber-500/10 p-2 text-sm",children:r("share.settingsNotApplied",{shareHost:o,settings:Xr(d.unconfirmedSettings,r)})}):null,(0,e.jsx)("p",{className:"text-sm text-muted-foreground",children:r("share.liveAt")}),(0,e.jsxs)("div",{className:"flex gap-2",children:[(0,e.jsx)(q,{readOnly:!0,value:d.projectUrl,className:"text-xs"}),(0,e.jsx)(b,{type:"button",variant:"secondary","aria-label":r("share.copyLink"),onClick:()=>lt("result"),children:te==="result"?(0,e.jsx)(Ie,{className:"h-3.5 w-3.5"}):(0,e.jsx)(Pe,{className:"h-3.5 w-3.5"})})]}),(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsxs)(b,{type:"button",variant:"outline",onClick:()=>{Z(d.projectUrl)},children:[(0,e.jsx)(ie,{className:"me-2 h-3.5 w-3.5"}),r("share.open")]}),(0,e.jsx)(b,{type:"button",onClick:()=>a(!1),children:r("share.done")})]})]}):(0,e.jsxs)("div",{className:"space-y-4",children:[(0,e.jsx)(Pt,{problems:re,shareHost:o}),(0,e.jsxs)("div",{className:"flex border-b border-border",children:[(0,e.jsx)("button",{type:"button",className:Q(w==="create"),onClick:()=>A("create"),children:r("share.createShare","New share")}),(0,e.jsxs)("button",{type:"button",className:Q(w==="manage"),onClick:()=>A("manage"),children:[r("share.activeShares","Active shares"),ae.length>0&&(0,e.jsx)("span",{className:"ms-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-xs",children:ae.length})]}),(0,e.jsx)("button",{type:"button",className:Q(w==="publish"),onClick:()=>A("publish"),children:r("share.publishApp.tabLabel")})]}),w==="publish"?(0,e.jsx)(Et,{initialTitle:S||s,getProject:i,onClose:()=>a(!1)}):w==="create"?(0,e.jsxs)("div",{className:"space-y-4",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-title",children:r("share.projectTitle")}),(0,e.jsx)(q,{ref:Qe,id:"share-title",value:S,onChange:n=>U(n.target.value),placeholder:r("share.titlePlaceholder"),maxLength:100,disabled:k==="uploading"}),!et&&(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.titleRequired")})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-visibility",children:r("share.visibility")}),(0,e.jsxs)(V,{id:"share-visibility",value:E,onChange:n=>D(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"unlisted",children:r("share.visibilityUnlisted")}),(0,e.jsx)("option",{value:"public",disabled:Ae!==null,children:r("share.visibilityPublic")}),(0,e.jsx)("option",{value:"private",children:r("share.visibilityPrivate")}),(0,e.jsx)("option",{value:"organization",disabled:Ne.length===0,children:r("share.visibilityOrganization")})]}),Ae&&(0,e.jsx)("p",{className:"text-xs text-destructive",children:r(Kr(Ae))}),Mt&&(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.organizationViewerOnly")})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-role",children:r("share.role","Access role")}),(0,e.jsxs)(V,{id:"share-role",value:M,onChange:n=>L(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"edit",children:r("share.roleEdit","Edit (full app)")}),(0,e.jsx)("option",{value:"comment",children:r("share.roleComment","Comment (view & comments)")}),(0,e.jsx)("option",{value:"view",children:r("share.roleView","View (read-only)")})]})]})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-expiry",children:r("share.expiry","Link expiry")}),(0,e.jsxs)(V,{id:"share-expiry",value:K,onChange:n=>z(n.target.value),disabled:k==="uploading",children:[(0,e.jsx)("option",{value:"never",children:r("share.expiryNever","Never")}),(0,e.jsx)("option",{value:"24h",children:r("share.expiry24h","24 hours")}),(0,e.jsx)("option",{value:"7d",children:r("share.expiry7d","7 days")}),(0,e.jsx)("option",{value:"30d",children:r("share.expiry30d","30 days")})]})]}),(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-password",children:r("share.password","Password")}),(0,e.jsx)(q,{id:"share-password",type:"password",value:I,onChange:n=>W(n.target.value),placeholder:r("share.passwordPlaceholder","Optional password"),disabled:k==="uploading"})]})]}),Ut?(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-organization",children:r("share.owner")}),(0,e.jsxs)(V,{id:"share-organization",value:Ke||"",onChange:n=>{const c=Ne.find(g=>g.id===n.target.value)??null;We(c?.id??null),D(Wr(c,E))},disabled:k==="uploading"||ye,children:[(0,e.jsx)("option",{value:"",children:r("share.personalAccount")}),Ne.map(n=>(0,e.jsxs)("option",{value:n.id,children:[n.name," (",n.slug,")"]},n.id))]}),ye?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingOrganizations")}):null,Ee?(0,e.jsx)("p",{className:"text-xs text-destructive",children:r("share.organizationRequired")}):null]}):null,qe.length>0||we?(0,e.jsxs)("div",{className:"space-y-1.5",children:[(0,e.jsx)(N,{htmlFor:"share-groups",children:r("share.groups")}),(0,e.jsx)(V,{id:"share-groups",multiple:!0,value:Je,onChange:n=>{const c=Array.from(n.target.selectedOptions).map(g=>g.value);Ze(c)},disabled:k==="uploading"||we,className:"h-auto min-h-[80px]",children:qe.map(n=>(0,e.jsxs)("option",{value:n.id,children:[n.name," ",n.sharedUpdate&&`(${r("share.sharedUpdate")})`]},n.id))}),we?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.loadingGroups")}):null,(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.groupsHint")})]}):null,Ye==="checking"?(0,e.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,e.jsx)(_,{className:"h-3.5 w-3.5 animate-spin"}),r("share.readinessChecking")]}):Ye==="failed"?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessUnavailable")}):tt.length>0?(0,e.jsxs)("div",{role:"status",className:"space-y-2 rounded-md border p-3 text-sm",children:[(0,e.jsxs)("p",{className:"flex items-center gap-2 font-medium",children:[(0,e.jsx)(bt,{className:"h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"}),r("share.readinessTitle")]}),(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessNote")}),(0,e.jsx)("ul",{className:"max-h-48 space-y-2 overflow-y-auto",children:tt.map(n=>{const c=Lt(n);return(0,e.jsxs)("li",{className:"space-y-0.5",children:[(0,e.jsx)("p",{className:"truncate font-medium",title:n.url||void 0,children:Ct(n,r)}),(0,e.jsxs)("p",{className:"text-xs text-muted-foreground",children:[r(c.reason),c.advice?` ${r(c.advice)}`:""]}),n.status==="credentialed"?(0,e.jsx)("button",{type:"button",className:"text-xs underline underline-offset-2 text-primary hover:text-primary/80",onClick:()=>{a(!1),ft("environment")},children:r("share.readinessManageBroker")}):null]},zt(n))})}),de?.truncated?(0,e.jsx)("p",{className:"text-xs text-muted-foreground",children:r("share.readinessTruncated",{count:de?.probeCount??0})}):null]}):rt>0?(0,e.jsxs)("p",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,e.jsx)(Wt,{className:"h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"}),r("share.readinessAllReachable",{count:rt})]}):null,ee==="unauthorized"?(0,e.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,e.jsx)("p",{children:r(h?"share.reauthBody":"share.errorUnauthorized",{shareHost:o})}),h?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:nt,disabled:y,children:[y?(0,e.jsx)(_,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(xt,{className:"me-2 h-3.5 w-3.5"}),r("share.reauthSignIn")]}),j?(0,e.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:j}):null]}):(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:it,children:[(0,e.jsx)(mt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]}):ee==="username-required"?(0,e.jsxs)("div",{role:"alert",className:"space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive",children:[(0,e.jsx)("p",{children:r("share.usernameRequired",{shareHost:o})}),(0,e.jsxs)(b,{type:"button",variant:"outline",size:"sm",onClick:()=>{Z(u)},children:[(0,e.jsx)(ie,{className:"me-2 h-3.5 w-3.5"}),r("share.openAccountSettings")]})]}):G?(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:G}):null,(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsx)(b,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")}),(0,e.jsx)(b,{type:"button",onClick:()=>{$t()},disabled:Zr({uploading:k==="uploading",titleValid:et,organizationRequired:Ee,publicBlocked:at}),children:k==="uploading"?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(_,{className:"me-2 h-3.5 w-3.5 animate-spin"}),r("share.sharing")]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(Fe,{className:"me-2 h-3.5 w-3.5"}),r(Qr(re.length))]})})]})]}):(0,e.jsxs)("div",{className:"space-y-3",children:[He&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:He}),pe&&(0,e.jsx)("p",{role:"alert",className:"rounded-md bg-destructive/10 p-2 text-sm text-destructive",children:pe}),Ft?(0,e.jsx)("div",{className:"flex items-center justify-center py-6",children:(0,e.jsx)(_,{className:"h-5 w-5 animate-spin text-muted-foreground"})}):Xe?(0,e.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.sharesUnsupported",{shareHost:Xe})}):ae.length===0?pe?null:(0,e.jsx)("p",{className:"py-6 text-center text-sm text-muted-foreground",children:r("share.noActiveShares")}):(0,e.jsx)("div",{className:"max-h-60 space-y-2 overflow-y-auto pe-1",children:ae.map(n=>(0,e.jsxs)("div",{className:"flex items-center justify-between gap-2 rounded-md border p-2.5 text-xs",children:[(0,e.jsxs)("div",{className:"min-w-0 flex-1 space-y-1",children:[(0,e.jsx)("p",{className:"truncate font-medium",children:n.title||n.projectSlug}),(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-1.5 text-muted-foreground",children:[(0,e.jsx)("span",{children:r(Dr[n.visibility])}),(0,e.jsx)("span",{children:"•"}),(0,e.jsx)("span",{children:r(Yr[n.role])}),n.hasPassword&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{children:"•"}),(0,e.jsxs)("span",{className:"flex items-center gap-1",children:[(0,e.jsx)(Zt,{className:"h-3 w-3"}),r("share.passwordProtected")]})]}),n.expiresAt&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{children:"•"}),(0,e.jsxs)("span",{children:[r("share.expires")," ",new Date(n.expiresAt).toLocaleDateString(p.language)]})]})]})]}),(0,e.jsxs)("div",{className:"flex items-center gap-1",children:[(0,e.jsx)(b,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.copyLink"),title:r("share.copyLink"),onClick:()=>lt(n.id,n.projectUrl),children:te===n.id?(0,e.jsx)(Ie,{className:"h-3.5 w-3.5"}):(0,e.jsx)(Pe,{className:"h-3.5 w-3.5"})}),(0,e.jsx)(b,{type:"button",variant:"secondary",size:"sm","aria-label":r("share.open"),title:r("share.open"),onClick:()=>{Z(n.projectUrl)},children:(0,e.jsx)(ie,{className:"h-3.5 w-3.5"})}),(0,e.jsx)(b,{type:"button",variant:"destructive",size:"sm","aria-label":ge===n.id?r("share.revoking"):r("share.revoke"),title:r("share.revoke"),disabled:ge!==null,onClick:()=>{Bt(n.id)},children:ge===n.id?(0,e.jsx)(_,{className:"h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(er,{className:"h-3.5 w-3.5"})})]})]},n.id))}),(0,e.jsx)("div",{className:"flex justify-end pt-2",children:(0,e.jsx)(b,{type:"button",variant:"outline",onClick:()=>a(!1),children:r("common.cancel")})})]})]}):(0,e.jsxs)("div",{className:"space-y-4 text-sm",children:[(0,e.jsxs)("div",{className:"flex border-b border-border",children:[(0,e.jsx)("button",{type:"button",className:Q(w!=="publish"),onClick:()=>A("create"),children:r("share.createShare","New share")}),(0,e.jsx)("button",{type:"button",className:Q(w==="publish"),onClick:()=>A("publish"),children:r("share.publishApp.tabLabel")})]}),w==="publish"?(0,e.jsx)(Et,{initialTitle:S||s,getProject:i,onClose:()=>a(!1)}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(Pt,{problems:re,shareHost:o}),h?(0,e.jsxs)("div",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.oauthTitle")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.oauthSetupDescription",{shareHost:o})}),(0,e.jsxs)(b,{ref:h?ke:void 0,type:"button",onClick:nt,disabled:y,children:[y?(0,e.jsx)(_,{className:"me-2 h-3.5 w-3.5 animate-spin"}):(0,e.jsx)(xt,{className:"me-2 h-3.5 w-3.5"}),y?r("share.oauthSigningIn"):r("share.oauthSignIn",{shareHost:o})]}),j?(0,e.jsx)("p",{role:"alert",className:"text-xs text-destructive",children:j}):null]}):null,(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.setupIntro",{shareHost:o})}),(0,e.jsxs)("ol",{className:"space-y-3",children:[(0,e.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.step1Title")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.step1Description",{shareHost:o})}),(0,e.jsxs)(b,{ref:h?void 0:ke,type:"button",variant:"outline",onClick:()=>{Z(u)},children:[(0,e.jsx)(ie,{className:"me-2 h-3.5 w-3.5"}),r("share.getToken")]})]}),(0,e.jsxs)("li",{className:"space-y-2 rounded-md border p-3",children:[(0,e.jsx)("p",{className:"font-medium",children:r("share.step2Title")}),(0,e.jsx)("p",{className:"text-muted-foreground",children:r("share.step2Description")}),(0,e.jsxs)(b,{type:"button",onClick:it,children:[(0,e.jsx)(mt,{className:"me-2 h-3.5 w-3.5"}),r("share.configureToken")]})]})]})]})]})]})}):(0,e.jsx)(ht,{open:t,onOpenChange:a,children:(0,e.jsx)(ct,{className:"sm:max-w-lg",children:(0,e.jsxs)(pt,{children:[(0,e.jsxs)(ut,{className:"flex items-center gap-2",children:[(0,e.jsx)(Fe,{className:"h-4 w-4"}),r("share.title")]}),(0,e.jsx)(dt,{children:r("gallery.errorNotConfigured")})]})})})}export{sa as ShareProjectDialog};
