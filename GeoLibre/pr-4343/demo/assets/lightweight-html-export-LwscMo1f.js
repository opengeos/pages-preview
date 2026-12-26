import{t as j}from"./mapbox-style-export-CAn139dD.js";import{t as M}from"./layer-groups-Ck3fLNz_.js";import{o as T}from"./label-number-format-NE2Oh4ML.js";import{n as N}from"./visibility-CG0Li-zT.js";import{l as E}from"./vector-dataset-store-CcLxX9tA.js";import{y as $}from"./project-1SHK_xpF.js";import{i as _}from"./credentials-BYq94pSK.js";import{c as v}from"./style-DIFKI2eo.js";import{a as G,c as F,d as m,f as U,g as A,i as H,m as L,n as Y,o as B,p as z,r as D,s as X,t as V,u as J}from"./storymap-export-doXJE6Mv.js";var K="::label";function I(e,t=[]){return M(e,t).filter(o=>o.visible)}function Z(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function Q(e,t){const o=new Map(t.map(n=>[n.id,n]));let a=!1;const r=e.layers.map(n=>{if(n.type!=="geojson"||E(n,{cache:!0}))return n;const s=n.metadata?.embeddedGeoJSON,c=Z(s)?s:E(o.get(n.id));return c?(a=!0,{...n,geojson:c}):n});return a?{...e,layers:r}:e}function W(e,t){const o=$({identify:t})?.identify;return o===void 0?e:{...e,interaction:{...e.interaction,identify:o}}}function q(e,t,o){return e.filter(a=>!a.hidden&&(a.standalone||t.has(a.id))).map(a=>{const r=a.rows.filter(n=>!n.generated);return{name:a.name,shape:a.shape,color:r.length===0&&!a.gradient?a.headerSwatch?.color??null:null,...a.fieldLabel?{caption:a.fieldLabel}:{},rows:r.filter(n=>!n.hidden).map(n=>({label:n.label,color:n.color,shape:n.shape,...n.size!==void 0?{size:n.size}:{}})),gradient:a.gradient?{colors:a.gradient.colors,min:a.gradient.minLabel??o.low,max:a.gradient.maxLabel??o.high}:null,opacity:a.opacity}})}function ee(e){const t=_(N(e.project)),o=e.markerImages??{},a=t.mapView,r={zoom:a.zoom,locale:T()},n=[],s=[],c={},y={},f={},d=[];let l=!1;const b=new Set;for(const k of I(t.layers,t.layerGroups??[])){const i=A(k),p=X(i,o[i.id]);if(!p){n.push(i.name);continue}b.add(i.id);const x=F(ae(i,t.interaction?.identify),r);x&&(c[i.id]=x,p.source.generateId=!0),typeof p.source.url=="string"&&p.source.url.startsWith("cog://")&&(l=!0);const u=o[i.id];p.layerSpec.type==="symbol"&&u&&(f[U(i.id)]={url:u.dataUrl,pixelRatio:u.pixelRatio});const O={layerOpacity:i.opacity},w=`${i.id}-source`;d.push(`            map.addSource(${m(w)}, ${m(p.source)});`);const C=te(i,p,u);if(C.unclustered&&s.push(i.name),C.specs.forEach((h,S)=>{const P=S===0?i.id:`${i.id}::${h.type}`;S>0&&x&&(y[P]=i.id);const R={...h,id:P,source:w};d.push(`            addProjectLayer(${m(R)}, ${m(i.beforeId??null)});`)}),p.labelSpec){const h={...p.labelSpec,id:`${i.id}${K}`,source:w,paint:L(p.labelSpec.paint,["text-opacity"],O)};d.push(`            addLabelLayer(${m(h)});`)}}const g=t.preferences?.map?.projection??"globe";return{html:re({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:V,projection:g,view:{center:a.center,zoom:a.zoom,bearing:a.bearing,pitch:a.pitch},labelGlyphs:B,markerImages:f,popups:c,popupLayers:y,legend:oe(e.legend,b)},d.join(`
`),{title:e.title,lang:e.lang,usesCog:l}),skippedLayers:n,unclusteredLayers:s}}function te(e,t,o){const a={layerOpacity:e.opacity},r=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!r)return{specs:[{...t.layerSpec,...ne(e),paint:L(t.layerSpec.paint,z(t.layerSpec.type),a)}],unclustered:!1};const{style:n}=j({...e,visible:!0},r),s=[];for(const c of n.layers){const{id:y,source:f,layout:d,...l}=c,{visibility:b,...g}=d??{};if(!(l.type==="symbol"&&g["text-field"]!==void 0)){if(l.type==="circle"&&t.layerSpec.type==="symbol"&&o){s.push({...t.layerSpec,...l.minzoom!==void 0?{minzoom:l.minzoom}:{},...l.maxzoom!==void 0?{maxzoom:l.maxzoom}:{},...l.filter!==void 0?{filter:l.filter}:{},paint:L(t.layerSpec.paint,z("symbol"),a)});continue}s.push(Object.keys(g).length>0?{...l,layout:g}:l)}}return{specs:s,unclustered:v(e.style,"pointRenderer")==="cluster"&&s.length>0&&s.every(c=>c.type==="circle"||c.type==="symbol")}}function ae(e,t){const o=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),a=e.popup??{};return{...e,popup:o?a:{...a,click:!1}}}function oe(e,t){if(!e)return null;const o=q(e.entries,t,e);return o.length>0?{title:e.title,entries:o}:null}function ne(e){const t=(n,s)=>Number.isFinite(n)?Math.min(24,Math.max(0,n)):s,o=t(v(e.style,"minZoom"),0),a=t(v(e.style,"maxZoom"),24),r={};return Math.min(o,a)>0&&(r.minzoom=Math.min(o,a)),Math.max(o,a)<24&&(r.maxzoom=Math.max(o,a)),r}function ie(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function re(e,t,o){const a=o.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${Y}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${ie(o.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${J(o.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${a}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${H}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
        .gl-legend summary { cursor: pointer; padding: 8px 10px; font-weight: 600; font-size: 13px; }
        .gl-legend-body { padding: 0 10px 8px; }
        .gl-legend-entry { margin-top: 6px; }
        .gl-legend-name, .gl-legend-row { display: flex; align-items: center; gap: 6px; }
        .gl-legend-name { font-weight: 600; }
        .gl-legend-caption { color: #666; margin: 2px 0; }
        .gl-legend-row { padding: 1px 0 1px 4px; }
        .gl-swatch { flex: 0 0 auto; display: inline-block; width: 14px; height: 14px; border-radius: 2px; }
        .gl-swatch.circle { border-radius: 50%; }
        .gl-swatch.line { height: 3px; border-radius: 1px; }
        .gl-gradient { height: 10px; border-radius: 2px; margin-top: 4px; }
        .gl-gradient-ends { display: flex; justify-content: space-between; color: #666; }
    </style>
</head>

<body>
    <div id="map"></div>

    <script>
        var config = ${m(e,4)};
    <\/script>
    <script>
${D}
        // Layers keep the app's order: each goes on top of the last, or just
        // below its beforeId basemap layer (e.g. under the place labels).
        function addProjectLayer(spec, beforeId) {
            map.addLayer(spec, beforeId && map.getLayer(beforeId) ? beforeId : undefined);
        }
        // Legend: built with DOM nodes and textContent, never innerHTML, so
        // layer and class names are shown as text.
        function swatch(shape, color, opacity, size) {
            var el = document.createElement('span');
            el.className = 'gl-swatch ' + (shape || 'square');
            el.style.background = color;
            el.style.opacity = opacity;
            if (shape === 'circle' && size) { el.style.width = el.style.height = Math.min(28, Math.max(4, size * 2)) + 'px'; }
            if (shape === 'line' && size) { el.style.height = Math.min(10, Math.max(1, size)) + 'px'; }
            return el;
        }
        function buildLegend(legend) {
            var root = document.createElement('details');
            root.className = 'gl-legend';
            // Open on wide screens; a phone starts with the map uncovered.
            if (window.matchMedia('(min-width: 600px)').matches) root.open = true;
            var summary = document.createElement('summary');
            summary.textContent = legend.title;
            root.appendChild(summary);
            var body = document.createElement('div');
            body.className = 'gl-legend-body';
            legend.entries.forEach(function (entry) {
                var block = document.createElement('div');
                block.className = 'gl-legend-entry';
                var name = document.createElement('div');
                name.className = 'gl-legend-name';
                if (entry.color) name.appendChild(swatch(entry.shape, entry.color, entry.opacity));
                name.appendChild(document.createTextNode(entry.name));
                block.appendChild(name);
                if (entry.caption) {
                    var caption = document.createElement('div');
                    caption.className = 'gl-legend-caption';
                    caption.textContent = entry.caption;
                    block.appendChild(caption);
                }
                entry.rows.forEach(function (row) {
                    var line = document.createElement('div');
                    line.className = 'gl-legend-row';
                    line.appendChild(swatch(row.shape, row.color, entry.opacity, row.size));
                    line.appendChild(document.createTextNode(row.label));
                    block.appendChild(line);
                });
                if (entry.gradient) {
                    var bar = document.createElement('div');
                    bar.className = 'gl-gradient';
                    bar.style.background = 'linear-gradient(to right, ' + entry.gradient.colors.join(', ') + ')';
                    bar.style.opacity = entry.opacity;
                    block.appendChild(bar);
                    var ends = document.createElement('div');
                    ends.className = 'gl-gradient-ends';
                    var min = document.createElement('span'); min.textContent = entry.gradient.min;
                    var max = document.createElement('span'); max.textContent = entry.gradient.max;
                    ends.appendChild(min); ends.appendChild(max);
                    block.appendChild(ends);
                }
                body.appendChild(block);
            });
            root.appendChild(body);
            document.body.appendChild(root);
        }

        // Shape right-to-left scripts in basemap labels; loaded only when needed.
        if (maplibregl.getRTLTextPluginStatus?.() === 'unavailable') {
            maplibregl.setRTLTextPlugin('https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.4.0/dist/mapbox-gl-rtl-text.js', true).catch(function (e) { console.error('[GeoLibre] RTL plugin failed', e); });
        }
        // Read Cloud Optimized GeoTIFF layers straight from their URL.
        if (typeof MaplibreCOGProtocol !== 'undefined') {
            maplibregl.addProtocol('cog', MaplibreCOGProtocol.cogProtocol);
        }

        var map = new maplibregl.Map({
            container: 'map',
            style: config.style,
            center: config.view.center,
            zoom: config.view.zoom,
            bearing: config.view.bearing,
            pitch: config.view.pitch
        });
        map.addControl(new maplibregl.NavigationControl(), 'top-right');
        map.addControl(new maplibregl.ScaleControl(), 'bottom-right');
${G}
        map.once('load', function () {
            try {
                map.setProjection({ type: config.projection || 'globe' });
            } catch (e) {
                console.error('[GeoLibre] projection failed', e);
            }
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
        });
        if (config.legend) buildLegend(config.legend);
    <\/script>
</body>

</html>
`}export{W as i,I as n,Q as r,ee as t};
