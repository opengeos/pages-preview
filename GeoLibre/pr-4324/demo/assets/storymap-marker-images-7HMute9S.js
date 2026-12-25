import{c as d}from"./style-DIFKI2eo.js";import{at as Q,it as ee}from"./store-0FOWm-BM.js";import{A as C,E as te,F as T,I as ie,L as ae,N as re,O as oe,P as z,T as P,f as ne,g as se,h as le,i as ce,j as pe,k as I,o as de,r as ue,t as me}from"./vector-color-Bmi4VdSl.js";import"./src-CFqlNcUU.js";import{o as fe}from"./label-number-format-NE2Oh4ML.js";import{a as he,b as ge,c as ye,g as ve,h as be,l as xe,o as we,u as M,y as O}from"./popup-CLA79OcM.js";import{l as R}from"./vector-dataset-store-CcLxX9tA.js";import{o as w,r as j}from"./credentials-BYq94pSK.js";import{t as ke}from"./visibility-CG0Li-zT.js";import{Vt as Se,Wt as Le}from"./headless-CPWKSfmR.js";import{t as Ee}from"./mapbox-style-export-CXwFkOv6.js";import{n as A}from"./sanitize-html-BlA12HGj.js";var N="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",_="__story_start__",V="__story_end__";function Ce(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var F={center:[0,20],zoom:.6,pitch:0,bearing:0},B={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function Te(e){const{storymap:t,basemapStyleUrl:i,projection:a="globe",layers:o,navToggleLabel:c="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const n=new Map;for(const r of t.chapters[0].onChapterEnter)n.set(r.layerId,r.opacity);const s=e.markerImages??{},p=[],g={},x={zoom:t.chapters[0].location.zoom,locale:fe()};for(const r of D(t,o)){if(r.capabilities?.export===!1)continue;const l=H({...r,source:j(r.source),metadata:j(r.metadata),...r.sourcePath!==void 0?{sourcePath:w(r.sourcePath)}:{}}),f=U(l,s[l.id]);if(!f)continue;const b=G(l,x);b&&(g[l.id]=b,f.source.generateId=!0),p.push({id:l.id,source:f.source,layerSpec:f.layerSpec,...f.labelSpec?{labelSpec:f.labelSpec}:{},layerOpacity:l.visible?l.opacity:0,chapterZeroOpacity:n.get(l.id)})}const u=new Set(p.map(r=>r.id)),m={};for(const r of p){const l=s[r.id];r.layerSpec.type==="symbol"&&l&&(m[k(r.id)]={url:l.dataUrl,pixelRatio:l.pixelRatio})}const h=p.some(r=>typeof r.source.url=="string"&&r.source.url.startsWith("cog://")),v=r=>r.filter(l=>u.has(l.layerId)).map(l=>({layer:l.layerId,opacity:l.opacity,...l.duration!==void 0?{duration:l.duration}:{}}));return _e({style:i?w(i):B,projection:a,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:N,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:F,startStepId:_,endStepId:V,navToggleLabel:c,labelLayerSuffix:S,fadeBase:Ie(p),labelGlyphs:$,markerImages:m,popups:g,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:A(t.footer),chapters:t.chapters.map(r=>({id:r.id,alignment:r.alignment,hidden:r.hidden,title:r.title,image:r.image?w(r.image):"",description:A(r.description),location:{center:r.location.center,zoom:r.location.zoom,pitch:r.location.pitch,bearing:r.location.bearing},mapAnimation:r.mapAnimation,rotateAnimation:r.rotateAnimation,callback:"",onChapterEnter:v(r.onChapterEnter),onChapterExit:v(r.onChapterExit)}))},p.map(r=>{const l=`${r.id}-source`,f={...r.layerSpec,id:r.id,source:l,paint:L(r.layerSpec.paint,E(r.layerSpec.type),r)},b=[`    map.addSource(${y(l)}, ${y(r.source)});`,`    map.addLayer(${y(f)});`];if(r.labelSpec){const K={...r.labelSpec,id:`${r.id}${S}`,source:l,paint:L(r.labelSpec.paint,["text-opacity"],r)};b.push(`    addLabelLayer(${y(K)});`)}return b.join(`
`)}).join(`
`),h)}function H(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(a=>a==="excluded"))return e;const t=R(e);if(!t)return e;const i=ke(t,e.fieldVisibility);return i===e.geojson?e:{...e,geojson:i,datasetId:void 0,geoarrow:void 0}}function D(e,t){const i=new Set;for(const a of e.chapters){for(const o of a.onChapterEnter)i.add(o.layerId);for(const o of a.onChapterExit)i.add(o.layerId)}return t.filter(a=>a.visible||i.has(a.id))}function k(e){return`geolibre-story-marker-${e}`}function ze(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&M(e.value,!0)||e.kind==="auto"&&we(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&M(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function G(e,t){const{popup:i,geojson:a}=e;if(e.type!=="geojson"||!a||!i)return null;const o=ye(i),c=xe(i);if(!o&&!c)return null;const n=e.fieldVisibility;return a.features.map(s=>{const p=s.properties??{},g={feature:s,fieldVisibility:n,zoom:t.zoom},{locale:x}=t,u={};if(o){u.t=ge(e.name,p,i,g);const m=ve(p,i,g);m!==null?u.b=m:u.r=O(p,{popup:i,fieldVisibility:n,locale:x}).filter(h=>!(h.kind==="auto"&&he(h.value))).map(ze)}if(c){const m=O(p,{popup:i,fieldVisibility:n,hover:!0,locale:x}),h=be(p,i,g);(m.length>0||h!==null)&&(u.ht=h??e.name,u.hr=m.map(v=>({l:v.label,k:"text",v:v.text})))}return u})}function y(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var S="::label",$="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function L(e,t,i){const a={...e},o=i.chapterZeroOpacity??i.layerOpacity;for(const c of t)a[c]=Pe(a[c],o);return a}function Pe(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:se(e,i=>typeof i=="number"?i*t:["*",i,t])}function Ie(e){const t={},i=(a,o,c)=>{const n={};for(const s of c){const p=o?.[s];p!==void 0&&(n[s]=p)}Object.keys(n).length>0&&(t[a]=n)};for(const a of e)i(a.id,a.layerSpec.paint,E(a.layerSpec.type)),a.labelSpec&&i(`${a.id}${S}`,a.labelSpec.paint,["text-opacity"]);return t}function Me(e){const t=T(e),i=C(e);if(i>=1||typeof t!="string"||!ne(t))return t;const a=t.trim().slice(1),[o,c,n]=[0,2,4].map(s=>Number.parseInt(a.slice(s,s+2),16));return`rgba(${o}, ${c}, ${n}, ${i})`}function E(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function U(e,t){if(e.type==="geojson"){const a=R(e);if(a){const o=e.geojson?e:{...e,geojson:a},c=Ae(o,t);if(!c)return null;const n=Ne(o);return{source:{type:"geojson",data:a},layerSpec:c,...n?{labelSpec:n}:{}}}}const i=Oe(e)??Re(e);return i?{source:i,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":d(e.style,"rasterBrightnessMin"),"raster-brightness-max":d(e.style,"rasterBrightnessMax"),"raster-saturation":d(e.style,"rasterSaturation"),"raster-contrast":d(e.style,"rasterContrast"),"raster-hue-rotate":d(e.style,"rasterHueRotate")}}}:null}function Oe(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),i=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let a=i,o=e.source.scheme==="tms"?"tms":"xyz";if(i.length>0)try{const s=Q(e,i);a=s.tiles,o=s.scheme}catch(s){if(!ee(s))throw s;return null}const c=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(a.length===0&&!c)return null;const n={type:"raster",...a.length>0?{tiles:a}:{url:c},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(n.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(n.maxzoom=e.source.maxzoom),o==="tms"&&(n.scheme="tms"),typeof e.source.attribution=="string"&&(n.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(n.bounds=e.source.bounds),n}function Re(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(i=>typeof i=="string"&&/^https?:\/\//i.test(i.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function je(e){const t={polygon:0,line:0,point:0};for(const a of e.features){const o=Y(a.geometry);o&&t[o]++}let i=null;for(const a of["polygon","line","point"])t[a]>0&&(i===null||t[a]>t[i])&&(i=a);return i}function Y(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const i=Y(t);if(i)return i}return null;default:return null}}function Ae(e,t){if(!e.geojson)return null;const i=je(e.geojson);if(!i)return null;if(i==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":ce(e.style),"fill-extrusion-opacity":d(e.style,"extrusionOpacity"),"fill-extrusion-height":de(e.style),"fill-extrusion-base":ue(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":re(e.style),"fill-opacity":z(e.style,P(e.style,"fill-opacity",d(e.style,"fillOpacity"))),...C(e.style)>0?{"fill-outline-color":Me(e.style)}:{}}};if(i==="line"){const a=oe(e.style);return{type:"line",paint:{"line-color":T(e.style),"line-width":le(e.style),"line-opacity":I(e.style),...a?{"line-dasharray":a}:{},"line-blur":te(e.style)}}}return t&&d(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":k(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":pe(e.style),"circle-radius":me(e.style),"circle-stroke-color":ie(e.style),"circle-stroke-width":ae(e.style,d(e.style,"strokeWidth")),"circle-opacity":z(e.style,P(e.style,"marker-opacity",d(e.style,"fillOpacity"))),"circle-stroke-opacity":I(e.style)}}}function Ne(e){if(!e.style.labels?.enabled)return null;const{style:t}=Ee({...e,opacity:1,visible:!0},e.geojson??null),i=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!i)return null;const{id:a,source:o,...c}=i,n={...c.layout};return delete n["text-font"],delete n.visibility,{...c,layout:n}}var W="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",X=`        // Labels borrow a font the basemap style already serves glyphs for (as
        // the live map does), falling back to Noto Sans on a public glyph server
        // when the basemap has no text layers (e.g. a blank or raster basemap).
        // resolveLabelFont mirrors resolveTextFontFromStyleLayers in
        // @geolibre/map's text-font.ts; keep the two in step.
        var labelFont = null;
        function addLabelLayer(spec) {
            if (!labelFont) {
                var style = map.getStyle();
                labelFont = resolveLabelFont(style.layers) || ['Noto Sans Regular'];
                // Swap the glyphs only when no basemap label reads them (or there
                // are none), so a basemap label on a default or data-driven font
                // keeps its glyph source.
                var basemapText = (style.layers || []).some(function (layer) {
                    return layer.type === 'symbol' && layer.layout && layer.layout['text-field'];
                });
                if (!style.glyphs || !basemapText) map.setGlyphs(config.labelGlyphs);
            }
            spec.layout['text-font'] = labelFont;
            map.addLayer(spec);
        }
        function resolveLabelFont(layers) {
            var operators = ['literal', 'get', 'has', 'at', 'in', 'case', 'match', 'coalesce', 'step', 'interpolate', 'let', 'var', 'concat', 'to-string', 'string', 'array', 'format'];
            for (var i = 0; i < (layers || []).length; i++) {
                var layer = layers[i];
                if (layer.type !== 'symbol' || !layer.layout || !layer.layout['text-field']) continue;
                var font = layer.layout['text-font'];
                if (!Array.isArray(font)) continue;
                var fonts = font[0] === 'literal' && Array.isArray(font[1]) ? font[1] : font;
                if (fonts.length > 0 && fonts.every(function (f) { return typeof f === 'string'; }) && operators.indexOf(fonts[0]) === -1) return fonts;
            }
            return null;
        }
`,q=`        // Feature popups and hover tooltips, from content resolved at export
        // time (#2597). Everything is drawn as text; image and link URLs were
        // validated as http(s) or inline raster images before export.
        function popupRows(parent, rows, properties) {
            (rows || []).forEach(function (row) {
                var line = document.createElement('div'); line.className = 'sm-popup-row';
                var label = document.createElement('span'); label.className = 'sm-popup-label'; label.textContent = row.l;
                var value = document.createElement('span'); value.className = 'sm-popup-value';
                // A "p" row was validated as an inline raster image at export.
                var src = row.u || (row.p && properties && typeof properties[row.p] === 'string' ? properties[row.p].trim() : '');
                if (row.k === 'image' && src) {
                    var img = document.createElement('img'); img.src = src; img.alt = row.l; img.loading = 'lazy';
                    value.appendChild(img);
                } else if (row.k === 'link' && row.u) {
                    var a = document.createElement('a'); a.href = row.u; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = row.v;
                    value.appendChild(a);
                } else {
                    value.textContent = row.v;
                }
                line.appendChild(label); line.appendChild(value); parent.appendChild(line);
            });
        }
        function popupElement(title, body, rows, properties) {
            var root = document.createElement('div'); root.className = 'sm-popup';
            var heading = document.createElement('div'); heading.className = 'sm-popup-title'; heading.textContent = title;
            root.appendChild(heading);
            if (body) { var b = document.createElement('div'); b.className = 'sm-popup-body'; b.textContent = body; root.appendChild(b); }
            popupRows(root, rows, properties);
            return root;
        }
        // config.popupLayers (optional) maps a project layer's other MapLibre
        // layers, such as a polygon's outline, to the id its popups are under.
        function popupAt(layerId, feature) {
            var list = config.popups[layerId] || config.popups[(config.popupLayers || {})[layerId]];
            return list && feature && typeof feature.id === 'number' ? list[feature.id] : null;
        }
        function setupPopups() {
            var ids = Object.keys(config.popups || {}).concat(Object.keys(config.popupLayers || {})).filter(function (id) { return map.getLayer(id); });
            if (ids.length === 0) return;
            var tooltip = new maplibregl.Popup({ closeButton: false, closeOnClick: false, className: 'sm-tooltip', offset: 12 });
            map.on('click', function (e) {
                var hits = map.queryRenderedFeatures(e.point, { layers: ids });
                for (var i = 0; i < hits.length; i++) {
                    var entry = popupAt(hits[i].layer.id, hits[i]);
                    if (entry && entry.t !== undefined) {
                        tooltip.remove();
                        new maplibregl.Popup({ maxWidth: '320px' }).setLngLat(e.lngLat).setDOMContent(popupElement(entry.t, entry.b, entry.r, hits[i].properties)).addTo(map);
                        return;
                    }
                }
            });
            map.on('mousemove', function (e) {
                var hits = map.queryRenderedFeatures(e.point, { layers: ids });
                var entry = null;
                for (var i = 0; i < hits.length && !entry; i++) {
                    var candidate = popupAt(hits[i].layer.id, hits[i]);
                    if (candidate && (candidate.ht !== undefined || candidate.t !== undefined)) entry = candidate;
                }
                map.getCanvas().style.cursor = entry ? 'pointer' : '';
                if (entry && entry.ht !== undefined) {
                    tooltip.setLngLat(e.lngLat).setDOMContent(popupElement(entry.ht, null, entry.hr)).addTo(map);
                } else {
                    tooltip.remove();
                }
            });
            // Moving straight onto a chapter card fires no further map
            // mousemove, so clear the tooltip when the pointer leaves the map.
            map.on('mouseout', function () {
                map.getCanvas().style.cursor = '';
                tooltip.remove();
            });
        }
`,Z=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function _e(e,t,i){const a=i?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${W}' crossorigin='anonymous'><\/script>`:"",o=y(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${J(String(e.title||"Story Map"))}</title>
    <meta name='viewport' content='initial-scale=1,maximum-scale=1,user-scalable=no' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />
    <script src="https://unpkg.com/scrollama@3.2.0/build/scrollama.js" integrity="sha384-cQr5Cx9W8UDNyE09swPH4QMork1pq5sHUzY32DbxJ/WpWFSpr2MG8FGs/3pMjp2S" crossorigin="anonymous"><\/script>${a}
    <style>
        body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        a, a:hover, a:visited { color: #0071bc; }
        #map { top: 0; height: 100vh; width: 100vw; position: fixed; }
        #header { margin: auto; width: 100%; position: relative; z-index: 5; }
        #header h1, #header h2, #header p { margin: 0; padding: 2vh 2vw; text-align: center; }
        #footer { width: 100%; min-height: 5vh; padding: 2vh 0; text-align: center; line-height: 25px; font-size: 13px; position: relative; z-index: 5; }
        #features { padding-top: 10vh; padding-bottom: 10vh; }
        .hidden { visibility: hidden; }
        .centered { width: 50vw; margin: 0 auto; }
        .lefty { width: 33vw; margin-left: 5vw; }
        .righty { width: 33vw; margin-left: 62vw; }
        .fully { width: 100%; margin: auto; }
        .light { color: #444; background-color: #fafafa; }
        .dark { color: #fafafa; background-color: #444; }
        .step { padding-bottom: 50vh; opacity: 0.25; transition: opacity 0.3s; }
        .step.active { opacity: 0.95; }
        /* Start/closing slides are empty full-height scroll targets (#998). */
        .sm-slide-step { min-height: 90vh; padding-bottom: 0; }
        /* Solid cover painted over the map for a blank/black slide; below the
           nav, and pointer-events:none so the page still scrolls. */
        #slide-cover { position: fixed; inset: 0; z-index: 15; display: none; pointer-events: none; }
        /* The start slide keeps the story's title block, above its cover. */
        #header.sm-over-cover { z-index: 16; }
        .sm-card { position: relative; display: flex; flex-direction: column; max-height: 70vh; line-height: 22px; font-size: 14px; border-radius: 6px; box-shadow: 0 6px 20px rgba(0,0,0,0.25); overflow: hidden; }
        .sm-bar { display: flex; align-items: center; gap: 6px; padding: 7px 10px; cursor: move; user-select: none; touch-action: none; font-weight: 600; font-size: 13px; border-bottom: 1px solid rgba(127,127,127,0.25); }
        .sm-grip { opacity: 0.5; flex-shrink: 0; }
        .sm-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sm-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 14px 18px; }
        .sm-body p { margin: 0; }
        .sm-body img { width: 100%; max-height: 38vh; object-fit: cover; border-radius: 2px; }
        .sm-resize { position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none; }
        .sm-resize::after { content: ''; position: absolute; right: 4px; bottom: 4px; width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; opacity: 0.5; }
        #nav { position: fixed; left: 12px; top: 52px; max-height: calc(100vh - 64px); width: 220px; overflow-y: auto; z-index: 20; border-radius: 6px; padding: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.3); font-size: 13px; }
        #nav.dark { background: rgba(40,40,40,0.85); color: #fafafa; }
        #nav.light { background: rgba(250,250,250,0.92); color: #444; }
        #nav.hidden-nav { display: none; }
        /* Toggle button for the chapter list (#995). */
        #nav-toggle { position: fixed; left: 12px; top: 12px; z-index: 21; width: 32px; height: 32px; border: none; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.3); }
        #nav-toggle.dark { background: rgba(40,40,40,0.85); color: #fafafa; }
        #nav-toggle.light { background: rgba(250,250,250,0.92); color: #444; }
        .nav-item { display: flex; gap: 8px; align-items: center; padding: 7px 9px; border-radius: 4px; cursor: pointer; }
        .nav-item:hover { background: rgba(127,127,127,0.18); }
        .nav-item.active { background: rgba(63,177,206,0.22); font-weight: 600; }
        .nav-num { width: 20px; height: 20px; border-radius: 50%; background: rgba(127,127,127,0.3); display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0; }
        .nav-item.active .nav-num { background: #3fb1ce; color: #fff; }
        .nav-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        /* Keep the nav toggle reachable on small screens so the chapter list
           stays discoverable; only cap the pane width to the viewport. */
        @media (max-width: 750px) { .centered, .lefty, .righty, .fully { width: 90vw; margin: 0 auto; } #nav { width: auto; max-width: calc(100vw - 24px); } }
        /* While the chapter list is open, start left-hand and full-width cards
           past it (12px inset + 220px list + 12px gap) so the list never covers
           a card's title (#3477). Small screens keep the centered column. */
        @media (min-width: 751px) {
            body.sm-nav-open .lefty { margin-left: max(5vw, 244px); }
            body.sm-nav-open .fully { margin-left: 244px; width: calc(100% - 244px); }
        }
        .maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan,
        .maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan .maplibregl-canvas { touch-action: unset; }
        #inset-map { position: fixed; width: 180px; height: 180px; border: 2px solid rgba(255, 255, 255, 0.8); border-radius: 4px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3); z-index: 10; }
        #inset-map.top-left { top: 10px; left: 10px; }
        #inset-map.top-right { top: 10px; right: 10px; }
        #inset-map.bottom-left { bottom: 30px; left: 10px; }
        #inset-map.bottom-right { bottom: 30px; right: 10px; }
        /* The story column scrolls over the fixed map; let clicks outside the
           cards reach the map so feature popups open (#2597). Wheel and touch
           scrolling still move the page. */
        #story { pointer-events: none; }
        #header, #footer, .sm-card { pointer-events: auto; }
${Z}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
    </style>
</head>

<body>
    <div id="map"></div>
    <div id="story"></div>

    <script>
        var config = ${o};
    <\/script>
    <script>
        var layerTypes = {
            'fill': ['fill-opacity'],
            'line': ['line-opacity'],
            'circle': ['circle-opacity', 'circle-stroke-opacity'],
            'symbol': ['icon-opacity', 'text-opacity'],
            'raster': ['raster-opacity'],
            'fill-extrusion': ['fill-extrusion-opacity'],
            'heatmap': ['heatmap-opacity'],
            'hillshade': ['hillshade-exaggeration']
        };
        var alignments = { 'left': 'lefty', 'center': 'centered', 'right': 'righty', 'full': 'fully' };

        function getLayerPaintType(layer) { var sl = map.getLayer(layer); return sl ? layerTypes[sl.type] : null; }
        // Mirrors scaleStoryOpacity in storymap-export.ts; keep the two in step.
        function scaleOpacity(base, opacity) {
            if (base === undefined || base === null) return opacity;
            if (typeof base === 'number') return base * opacity;
            if (opacity === 1) return base;
            var scale = function (output) { return typeof output === 'number' ? output * opacity : ['*', output, opacity]; };
            if (Array.isArray(base) && base[0] === 'step' && Array.isArray(base[1]) && base[1][0] === 'zoom') {
                var out = ['step', base[1], scale(base[2])];
                for (var i = 3; i < base.length; i += 2) out.push(base[i], scale(base[i + 1]));
                return out;
            }
            return scale(base);
        }
        function fadeLayer(id, opacity, duration) {
            if (!map.getLayer(id)) return;
            var paintProps = getLayerPaintType(id);
            if (!paintProps) return;
            var base = (config.fadeBase && config.fadeBase[id]) || {};
            paintProps.forEach(function (prop) {
                if (duration) {
                    map.setPaintProperty(id, prop + '-transition', { duration: duration });
                }
                // Hillshade exaggeration is not an opacity the style scales.
                var value = /-opacity$/.test(prop) ? scaleOpacity(base[prop], opacity) : opacity;
                map.setPaintProperty(id, prop, value);
            });
        }
        // A layer's text labels live in a companion symbol layer that fades with it.
        function setLayerOpacity(layer) {
            fadeLayer(layer.layer, layer.opacity, layer.duration);
            fadeLayer(layer.layer + config.labelLayerSuffix, layer.opacity, layer.duration);
        }
${X}
        var story = document.getElementById('story');
        var features = document.createElement('div');
        features.setAttribute('id', 'features');
        var header = document.createElement('div');

        if (config.title) { var t = document.createElement('h1'); t.innerText = config.title; header.appendChild(t); }
        if (config.subtitle) { var s = document.createElement('h2'); s.innerText = config.subtitle; header.appendChild(s); }
        if (config.byline) { var b = document.createElement('p'); b.innerText = config.byline; header.appendChild(b); }
        if (header.children.length > 0) { header.classList.add(config.theme); header.setAttribute('id', 'header'); story.appendChild(header); }

        function makeDraggable(handle, card) {
            var dx = 0, dy = 0;
            handle.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                var sx = e.clientX, sy = e.clientY, bx = dx, by = dy;
                function move(ev) { dx = bx + (ev.clientX - sx); dy = by + (ev.clientY - sy); card.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; }
                function up() { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }
                window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
            });
            handle.addEventListener('dblclick', function () { dx = 0; dy = 0; card.style.transform = ''; });
        }
        function makeResizable(handle, card) {
            handle.addEventListener('pointerdown', function (e) {
                e.preventDefault(); e.stopPropagation();
                var sx = e.clientX, sy = e.clientY, r = card.getBoundingClientRect(), bw = r.width, bh = r.height;
                function move(ev) { card.style.width = Math.max(200, bw + (ev.clientX - sx)) + 'px'; card.style.height = Math.max(120, bh + (ev.clientY - sy)) + 'px'; }
                function up() { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }
                window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
            });
        }

        // Optional intro/outro slides are empty full-height scroll targets;
        // their treatment (cover or camera) is applied on enter (#998).
        function makeSlideStep(id) {
            var s = document.createElement('div');
            s.className = 'step sm-slide-step';
            s.setAttribute('id', id);
            return s;
        }
        if (config.startSlide && config.startSlide !== 'none') features.appendChild(makeSlideStep(config.startStepId));

        config.chapters.forEach(function (record, idx) {
            var container = document.createElement('div');
            container.setAttribute('id', record.id);
            container.classList.add('step');
            container.classList.add(alignments[record.alignment] || 'centered');
            // Don't pre-activate chapter 1 when a start slide opens the story, so
            // its active state isn't shown during the intro slide (#998 review).
            if (idx === 0 && !(config.startSlide && config.startSlide !== 'none')) container.classList.add('active');
            if (record.hidden) container.classList.add('hidden');

            var card = document.createElement('div');
            card.className = 'sm-card ' + config.theme;

            var bar = document.createElement('div');
            bar.className = 'sm-bar';
            var grip = document.createElement('span'); grip.className = 'sm-grip'; grip.textContent = '☰';
            var barTitle = document.createElement('span'); barTitle.className = 'sm-title'; barTitle.innerText = record.title || ('Chapter ' + (idx + 1));
            bar.appendChild(grip); bar.appendChild(barTitle);
            makeDraggable(bar, card);
            card.appendChild(bar);

            var body = document.createElement('div');
            body.className = 'sm-body';
            if (record.image) { var img = new Image(); img.src = record.image; body.appendChild(img); }
            if (record.description) { var p = document.createElement('p'); p.innerHTML = record.description; body.appendChild(p); }
            card.appendChild(body);

            var rz = document.createElement('div'); rz.className = 'sm-resize';
            makeResizable(rz, card);
            card.appendChild(rz);

            container.appendChild(card);
            features.appendChild(container);
        });
        if (config.endSlide && config.endSlide !== 'none') features.appendChild(makeSlideStep(config.endStepId));
        story.appendChild(features);

        // Navigation pane: list chapters and jump to one on click.
        var nav = document.createElement('div');
        nav.id = 'nav';
        nav.className = config.theme;
        config.chapters.forEach(function (record, idx) {
            var item = document.createElement('div');
            item.className = 'nav-item' + ((idx === 0 && !(config.startSlide && config.startSlide !== 'none')) ? ' active' : '');
            item.setAttribute('data-id', record.id);
            var num = document.createElement('span'); num.className = 'nav-num'; num.innerText = (idx + 1);
            var t = document.createElement('span'); t.className = 'nav-title'; t.innerText = record.title || ('Chapter ' + (idx + 1));
            item.appendChild(num); item.appendChild(t);
            item.addEventListener('click', function () {
                var c = document.getElementById(record.id);
                var card = c && c.querySelector('.sm-card');
                (card || c).scrollIntoView({ block: 'center' });
            });
            nav.appendChild(item);
        });
        document.body.appendChild(nav);
        var navItems = nav.querySelectorAll('.nav-item');

        // Toggle button so the chapter list can be opened/closed; it starts
        // collapsed for a "discoverable chapters" story (#995).
        var navToggle = document.createElement('button');
        navToggle.id = 'nav-toggle';
        navToggle.className = config.theme;
        navToggle.type = 'button';
        navToggle.title = config.navToggleLabel;
        navToggle.setAttribute('aria-label', config.navToggleLabel);
        // aria-pressed mirrors the in-app presenter so assistive tech announces
        // whether the chapter list is open (#995). It is true when the nav shows.
        navToggle.setAttribute('aria-pressed', config.hideChapterNav ? 'false' : 'true');
        navToggle.textContent = '☰';
        navToggle.addEventListener('click', function () {
            var nowHidden = nav.classList.toggle('hidden-nav');
            document.body.classList.toggle('sm-nav-open', !nowHidden);
            navToggle.setAttribute('aria-pressed', nowHidden ? 'false' : 'true');
        });
        document.body.appendChild(navToggle);
        if (config.hideChapterNav) nav.classList.add('hidden-nav');
        else document.body.classList.add('sm-nav-open');

        // Solid cover for a blank/black start or closing slide (#998).
        var cover = document.createElement('div');
        cover.id = 'slide-cover';
        document.body.appendChild(cover);
        function slideBg(mode) {
            if (mode === 'black') return '#000000';
            if (mode === 'blank') return config.theme === 'light' ? '#fafafa' : '#444444';
            return null;
        }

        var footer = document.createElement('div');
        if (config.footer) { var f = document.createElement('p'); f.innerHTML = config.footer; footer.appendChild(f); }
        if (footer.children.length > 0) { footer.classList.add(config.theme); footer.setAttribute('id', 'footer'); story.appendChild(footer); }

        // Apply the start slide's initial state during DOM construction (before
        // map load) so a slow style/tile load can't flash the story footer or an
        // uncovered map on the start slide (#998 review). The start slide is the
        // story's opening screen, so its title block stays, above the cover.
        if (config.startSlide && config.startSlide !== 'none') {
            var startHeaderEl = document.getElementById('header');
            if (startHeaderEl) startHeaderEl.classList.add('sm-over-cover');
            var startFooterEl = document.getElementById('footer');
            if (startFooterEl) startFooterEl.classList.add('hidden');
            var startBg = slideBg(config.startSlide);
            if (startBg) { cover.style.background = startBg; cover.style.display = 'block'; }
        }

        // Shape right-to-left scripts (Arabic, Hebrew, Persian, …) correctly so
        // basemap labels are not rendered reversed. Lazy-loaded, so it only
        // downloads when an RTL label is actually encountered. The URL is loaded
        // by a Web Worker via importScripts(), which (unlike a <script> tag)
        // cannot carry an SRI integrity hash; we pin the exact version instead,
        // matching the CDN trust already extended to maplibre-gl/scrollama above.
        if (maplibregl.getRTLTextPluginStatus?.() === 'unavailable') {
            // MapLibre GL v4+ signature is (url, lazy?) returning a Promise; the
            // lazy flag is the SECOND arg, and the Promise must be caught.
            maplibregl.setRTLTextPlugin('https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.4.0/dist/mapbox-gl-rtl-text.js', true).catch(function (e) { console.error('[GeoLibre] RTL plugin failed', e); });
        }

        // For a global start slide, open the map (and inset/markers) at the
        // global view rather than chapter 0, so a slow style/tile load doesn't
        // flash chapter 0's view before the load handler flies out (#998 review).
        var openLocation = config.startSlide === 'global' ? config.globalView : config.chapters[0].location;

        // Read Cloud Optimized GeoTIFF layers straight from their URL (#2597).
        if (typeof MaplibreCOGProtocol !== 'undefined') {
            maplibregl.addProtocol('cog', MaplibreCOGProtocol.cogProtocol);
        }

        var map = new maplibregl.Map({
            container: 'map',
            style: config.style,
            center: openLocation.center,
            zoom: openLocation.zoom,
            bearing: openLocation.bearing,
            pitch: openLocation.pitch,
            interactive: false
        });

        var insetMap = null, insetMarker = null;
        if (config.inset) {
            var insetContainer = document.createElement('div');
            insetContainer.id = 'inset-map';
            insetContainer.classList.add(config.insetPosition || 'bottom-left');
            document.body.appendChild(insetContainer);
            insetMap = new maplibregl.Map({ container: 'inset-map', style: config.insetStyle, center: openLocation.center, zoom: config.insetZoom || 1, interactive: false, attributionControl: false });
            var markerEl = document.createElement('div');
            markerEl.className = 'inset-marker';
            insetMarker = new maplibregl.Marker({ element: markerEl }).setLngLat(openLocation.center).addTo(insetMap);
            // The global overview shows no marker; hide it immediately.
            if (config.startSlide === 'global') insetMarker.getElement().style.visibility = 'hidden';
        }

        var marker = null;
        if (config.showMarkers) {
            marker = new maplibregl.Marker({ color: config.markerColor });
            marker.setLngLat(openLocation.center).addTo(map);
            if (config.startSlide === 'global') marker.getElement().style.visibility = 'hidden';
        }

${q}
        var scroller = scrollama();
        var cameraToken = 0;
        // Set once the start slide is initialized synchronously on load, so the
        // first (redundant) Scrollama enter for it is skipped (#998 review).
        var startSlideInitialized = false;

        map.once('load', function () {
            // Match the in-app projection (globe by default) so the exported
            // story does not silently fall back to 2D Mercator (#917).
            try {
                map.setProjection({ type: config.projection || 'globe' });
            } catch (e) {
                console.error('[GeoLibre] projection failed', e);
            }
            // Register the baked marker sprites. Symbol layers added below lay
            // out again once their image arrives, so no need to wait (#2597).
            Object.keys(config.markerImages || {}).forEach(function (id) {
                var entry = config.markerImages[id];
                var img = new Image();
                img.onload = function () {
                    if (!map.hasImage(id)) map.addImage(id, img, { pixelRatio: entry.pixelRatio });
                };
                img.src = entry.url;
            });
${t}
            setupPopups();

            // Drive a start/closing slide (#998): blank/black paint a solid
            // cover over the map; global zooms out; "adjacent" previews the
            // first chapter (start) or holds the last chapter (end) with the
            // text hidden.
            // Hide/show the map (and inset) markers. The "global" overview slide
            // is a clean world view, so its marker is hidden; chapters and the
            // adjacent preview keep theirs.
            function setMarkersVisible(visible) {
                var value = visible ? '' : 'hidden';
                if (marker) marker.getElement().style.visibility = value;
                if (insetMarker) insetMarker.getElement().style.visibility = value;
            }

            // Hide/show the story title/byline/footer chrome, matching the
            // in-app presenter. Slides carry no chapter text: the closing slide
            // hides the header and footer, while the start slide keeps the
            // title block (raised above a blank/black cover) and hides the footer.
            function setChromeHidden(hidden, keepTitle) {
                var headerEl = document.getElementById('header');
                var footerEl = document.getElementById('footer');
                if (headerEl) {
                    headerEl.classList.toggle('hidden', hidden && !keepTitle);
                    headerEl.classList.toggle('sm-over-cover', hidden && !!keepTitle);
                }
                if (footerEl) footerEl.classList.toggle('hidden', hidden);
            }

            function enterSlide(mode, isStart) {
                navItems.forEach(function (it) { it.classList.remove('active'); });
                map.stop();
                ++cameraToken;
                setChromeHidden(true, isStart);
                var bg = slideBg(mode);
                if (bg) { cover.style.background = bg; cover.style.display = 'block'; return; }
                cover.style.display = 'none';
                // The export never ships with zero chapters (buildStoryMapHtml
                // throws first), but fall back to the global view defensively so
                // an "adjacent" slide can never read an undefined location.
                var adjacent = isStart
                    ? config.chapters[0]
                    : config.chapters[config.chapters.length - 1];
                var loc = mode === 'global'
                    ? config.globalView
                    : ((adjacent && adjacent.location) || config.globalView);
                map.flyTo(loc);
                // Global overview shows no marker; adjacent preview keeps it.
                if (mode === 'global') {
                    setMarkersVisible(false);
                } else {
                    setMarkersVisible(true);
                    if (config.showMarkers && marker) marker.setLngLat(loc.center);
                    if (insetMap && insetMarker) { insetMap.setCenter(loc.center); insetMarker.setLngLat(loc.center); }
                }
            }

            scroller.setup({ step: '.step', offset: 0.5 })
                .onStepEnter(function (response) {
                    var id = response.element.id;
                    response.element.classList.add('active');
                    if (id === config.startStepId || id === config.endStepId) {
                        // Skip the redundant first enter for the start slide that
                        // was already initialized synchronously on load, so
                        // global/adjacent modes don't fly the camera twice.
                        if (id === config.startStepId && startSlideInitialized) {
                            startSlideInitialized = false;
                            return;
                        }
                        enterSlide(id === config.startStepId ? config.startSlide : config.endSlide, id === config.startStepId);
                        return;
                    }
                    cover.style.display = 'none';
                    setChromeHidden(false);
                    var idx = config.chapters.findIndex(function (c) { return c.id === id; });
                    var chapter = config.chapters[idx];
                    if (!chapter) return;
                    navItems.forEach(function (it) { it.classList.toggle('active', it.getAttribute('data-id') === id); });
                    // Cancel any in-progress move (e.g. a prior chapter's rotation)
                    // and bump the token so its pending moveend handler is ignored.
                    map.stop();
                    var token = ++cameraToken;
                    map[chapter.mapAnimation || 'flyTo'](chapter.location);
                    // Re-show the marker in case a preceding global slide hid it.
                    setMarkersVisible(true);
                    if (config.showMarkers && marker) marker.setLngLat(chapter.location.center);
                    if (insetMap && insetMarker) { insetMap.setCenter(chapter.location.center); insetMarker.setLngLat(chapter.location.center); }
                    if (chapter.onChapterEnter.length > 0) chapter.onChapterEnter.forEach(setLayerOpacity);
                    if (chapter.rotateAnimation) {
                        map.once('moveend', function () {
                            if (token !== cameraToken) return;
                            var bearing = map.getBearing();
                            map.rotateTo(bearing + 180, { duration: 30000, easing: function (t) { return t; } });
                        });
                    }
                })
                .onStepExit(function (response) {
                    response.element.classList.remove('active');
                    var chapter = config.chapters.find(function (c) { return c.id === response.element.id; });
                    if (!chapter) return;
                    if (chapter.onChapterExit.length > 0) chapter.onChapterExit.forEach(setLayerOpacity);
                });

            // Set the start slide's camera deterministically on load, mirroring
            // the in-app presenter's first step (#998). This runs synchronously
            // before Scrollama's first (async) onStepEnter fires for the in-view
            // start slide, so the flag below skips that redundant second enter
            // (which would otherwise fly the camera twice for global/adjacent).
            if (config.startSlide && config.startSlide !== 'none') {
                enterSlide(config.startSlide, true);
                startSlideInitialized = true;
            }
        });

        window.addEventListener('resize', scroller.resize);
    <\/script>
</body>

</html>
`}function J(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Ve(e){const t={};return await Promise.all(e.map(async i=>{if(!(i.type!=="geojson"||!d(i.style,"markerEnabled")))try{const a=await Le(i.style);if(!a)return;t[i.id]={dataUrl:a.canvas.toDataURL("image/png"),pixelRatio:a.pixelRatio,iconSize:Se(i.style)}}catch{}})),t}export{Ce as S,H as _,Z as a,N as b,U as c,J as d,y as f,D as g,L as h,X as i,G as l,E as m,B as n,q as o,k as p,W as r,$ as s,Ve as t,Te as u,V as v,_ as x,F as y};
