import{a as f}from"./i18n-foNkqZdK.js";import{V as _,y as G,yn as k}from"./project-C-t3hmtf.js";import{c as v}from"./style-DIFKI2eo.js";import{i as $}from"./store-0FOWm-BM.js";import{o as F}from"./label-number-format-NE2Oh4ML.js";import{l as z}from"./vector-dataset-store-CcLxX9tA.js";import{t as I}from"./layer-groups-Ck3fLNz_.js";import{i as A}from"./credentials-BYq94pSK.js";import{n as U}from"./visibility-CG0Li-zT.js";import{t as H}from"./auto-legend-D-HAx6gA.js";import{u as D}from"./raster-project-data-ClfwLQmL.js";import{t as Y}from"./mapbox-style-export-Nm3glU3f.js";import{t as V}from"./colormap-colors-BTrKy4MI.js";import{ct as B}from"./usePlugins-BWBEKHKK.js";import{u as X}from"./maplibre-vector-CD8vGKZQ.js";import{_ as J,a as K,c as Z,d as Q,f as m,h as C,i as W,l as q,m as j,n as ee,o as te,p as oe,r as ae,s as ne,t as ie}from"./storymap-marker-images-BBSGa7kc.js";function re(e){return e.map(t=>t.geojson&&_(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function O(e,t){const a=new Map(t),o=t?e.filter(i=>!t.has(i.id)):e;if(o.length>0)for(const[i,n]of await X(o))a.set(i,n);return B(e,a)}async function se(e){return re(await O(e.map(D)))}var le="::label";function M(e,t=[]){return I(e,t).filter(a=>a.visible)}function ce(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function de(e,t){const a=new Map(t.map(n=>[n.id,n]));let o=!1;const i=e.layers.map(n=>{if(n.type!=="geojson"||z(n,{cache:!0}))return n;const s=n.metadata?.embeddedGeoJSON,c=ce(s)?s:z(a.get(n.id));return c?(o=!0,{...n,geojson:c}):n});return o?{...e,layers:i}:e}function pe(e,t){const a=G({identify:t})?.identify;return a===void 0?e:{...e,interaction:{...e.interaction,identify:a}}}function me(e,t,a){return e.filter(o=>!o.hidden&&(o.standalone||t.has(o.id))).map(o=>{const i=o.rows.filter(n=>!n.generated);return{name:o.name,shape:o.shape,color:i.length===0&&!o.gradient?o.headerSwatch?.color??null:null,...o.fieldLabel?{caption:o.fieldLabel}:{},rows:i.filter(n=>!n.hidden).map(n=>({label:n.label,color:n.color,shape:n.shape,...n.size!==void 0?{size:n.size}:{}})),gradient:o.gradient?{colors:o.gradient.colors,min:o.gradient.minLabel??a.low,max:o.gradient.maxLabel??a.high}:null,opacity:o.opacity}})}function ge(e){const t=A(U(e.project)),a=e.markerImages??{},o=t.mapView,i={zoom:o.zoom,locale:F()},n=[],s=[],c={},y={},b={},p=[];let l=!1;const x=new Set;for(const R of M(t.layers,t.layerGroups??[])){const r=J(R),d=Z(r,a[r.id]);if(!d){n.push(r.name);continue}x.add(r.id);const w=q(he(r,t.interaction?.identify),i);w&&(c[r.id]=w,d.source.generateId=!0),typeof d.source.url=="string"&&d.source.url.startsWith("cog://")&&(l=!0);const u=a[r.id];d.layerSpec.type==="symbol"&&u&&(b[oe(r.id)]={url:u.dataUrl,pixelRatio:u.pixelRatio});const T={layerOpacity:r.opacity},L=`${r.id}-source`;p.push(`            map.addSource(${m(L)}, ${m(d.source)});`);const P=ue(r,d,u);if(P.unclustered&&s.push(r.name),P.specs.forEach((h,S)=>{const E=S===0?r.id:`${r.id}::${h.type}`;S>0&&w&&(y[E]=r.id);const N={...h,id:E,source:L};p.push(`            addProjectLayer(${m(N)}, ${m(r.beforeId??null)});`)}),d.labelSpec){const h={...d.labelSpec,id:`${r.id}${le}`,source:L,paint:C(d.labelSpec.paint,["text-opacity"],T)};p.push(`            addLabelLayer(${m(h)});`)}}const g=t.preferences?.map?.projection??"globe";return{html:xe({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:ee,projection:g,view:{center:o.center,zoom:o.zoom,bearing:o.bearing,pitch:o.pitch},labelGlyphs:ne,markerImages:b,popups:c,popupLayers:y,legend:fe(e.legend,x)},p.join(`
`),{title:e.title,lang:e.lang,usesCog:l}),skippedLayers:n,unclusteredLayers:s}}function ue(e,t,a){const o={layerOpacity:e.opacity},i=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!i)return{specs:[{...t.layerSpec,...ye(e),paint:C(t.layerSpec.paint,j(t.layerSpec.type),o)}],unclustered:!1};const{style:n}=Y({...e,visible:!0},i),s=[];for(const c of n.layers){const{id:y,source:b,layout:p,...l}=c,{visibility:x,...g}=p??{};if(!(l.type==="symbol"&&g["text-field"]!==void 0)){if(l.type==="circle"&&t.layerSpec.type==="symbol"&&a){s.push({...t.layerSpec,...l.minzoom!==void 0?{minzoom:l.minzoom}:{},...l.maxzoom!==void 0?{maxzoom:l.maxzoom}:{},...l.filter!==void 0?{filter:l.filter}:{},paint:C(t.layerSpec.paint,j("symbol"),o)});continue}s.push(Object.keys(g).length>0?{...l,layout:g}:l)}}return{specs:s,unclustered:v(e.style,"pointRenderer")==="cluster"&&s.length>0&&s.every(c=>c.type==="circle"||c.type==="symbol")}}function he(e,t){const a=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),o=e.popup??{};return{...e,popup:a?o:{...o,click:!1}}}function fe(e,t){if(!e)return null;const a=me(e.entries,t,e);return a.length>0?{title:e.title,entries:a}:null}function ye(e){const t=(n,s)=>Number.isFinite(n)?Math.min(24,Math.max(0,n)):s,a=t(v(e.style,"minZoom"),0),o=t(v(e.style,"maxZoom"),24),i={};return Math.min(a,o)>0&&(i.minzoom=Math.min(a,o)),Math.max(a,o)<24&&(i.maxzoom=Math.max(a,o)),i}function be(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function xe(e,t,a){const o=a.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${ae}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${be(a.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${Q(a.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${o}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${K}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
${W}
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
${te}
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
`}async function we(e,t,a=$.getState().layers){const o=de(e,a),i=o.layerGroups??[],n=H(I(o.layers,i),o.legend??k,{locale:f.language,resolveColormapColors:V});return ge({project:o,title:t,lang:f.language,markerImages:await ie(M(o.layers,i)),legend:{title:o.legend?.title||k.title,entries:n,low:f.t("legendPanel.low"),high:f.t("legendPanel.high")}})}export{se as i,pe as n,O as r,we as t};
