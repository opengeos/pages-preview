import{a as h}from"./i18n-foNkqZdK.js";import{V as D,y as Y,yn as z}from"./project-C-t3hmtf.js";import{c as C}from"./style-DIFKI2eo.js";import{V as H,i as S,z as J}from"./store-0FOWm-BM.js";import{o as X}from"./label-number-format-NE2Oh4ML.js";import{l as M}from"./vector-dataset-store-CcLxX9tA.js";import{t as O}from"./layer-groups-Ck3fLNz_.js";import{i as K}from"./credentials-BYq94pSK.js";import{n as Z}from"./visibility-CG0Li-zT.js";import{t as Q}from"./auto-legend-D-HAx6gA.js";import{u as W}from"./raster-project-data-ClfwLQmL.js";import{t as q}from"./mapbox-style-export-Nm3glU3f.js";import{t as ee}from"./colormap-colors-BTrKy4MI.js";import{ct as te,s as oe}from"./usePlugins-D-zzRpuY.js";import{u as ne}from"./maplibre-vector-CD8vGKZQ.js";import{_ as ae,a as ie,c as re,d as se,f as m,h as E,i as le,l as ce,m as j,n as pe,o as de,p as me,r as ge,s as ue,t as fe}from"./storymap-marker-images-BBSGa7kc.js";function he(e){return e.map(t=>t.geojson&&D(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function R(e,t){const n=new Map(t),o=t?e.filter(i=>!t.has(i.id)):e;if(o.length>0)for(const[i,a]of await ne(o))n.set(i,a);return te(e,n)}async function ye(e){return he(await R(e.map(W)))}var be="::label";function T(e,t=[]){return O(e,t).filter(n=>n.visible)}function xe(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function we(e,t){const n=new Map(t.map(a=>[a.id,a]));let o=!1;const i=e.layers.map(a=>{if(a.type!=="geojson"||M(a,{cache:!0}))return a;const s=a.metadata?.embeddedGeoJSON,c=xe(s)?s:M(n.get(a.id));return c?(o=!0,{...a,geojson:c}):a});return o?{...e,layers:i}:e}function ve(e,t){const n=Y({identify:t})?.identify;return n===void 0?e:{...e,interaction:{...e.interaction,identify:n}}}function Le(e,t,n){return e.filter(o=>!o.hidden&&(o.standalone||t.has(o.id))).map(o=>{const i=o.rows.filter(a=>!a.generated);return{name:o.name,shape:o.shape,color:i.length===0&&!o.gradient?o.headerSwatch?.color??null:null,...o.fieldLabel?{caption:o.fieldLabel}:{},rows:i.filter(a=>!a.hidden).map(a=>({label:a.label,color:a.color,shape:a.shape,...a.size!==void 0?{size:a.size}:{}})),gradient:o.gradient?{colors:o.gradient.colors,min:o.gradient.minLabel??n.low,max:o.gradient.maxLabel??n.high}:null,opacity:o.opacity}})}function Ce(e){const t=K(Z(e.project)),n=e.markerImages??{},o=t.mapView,i={zoom:o.zoom,locale:X()},a=[],s=[],c={},b={},x={},d=[];let l=!1;const w=new Set;for(const V of T(t.layers,t.layerGroups??[])){const r=ae(V),p=re(r,n[r.id]);if(!p){a.push(r.name);continue}w.add(r.id);const v=ce(Ee(r,t.interaction?.identify),i);v&&(c[r.id]=v,p.source.generateId=!0),typeof p.source.url=="string"&&p.source.url.startsWith("cog://")&&(l=!0);const u=n[r.id];p.layerSpec.type==="symbol"&&u&&(x[me(r.id)]={url:u.dataUrl,pixelRatio:u.pixelRatio});const U={layerOpacity:r.opacity},L=`${r.id}-source`;d.push(`            map.addSource(${m(L)}, ${m(p.source)});`);const I=Se(r,p,u);if(I.unclustered&&s.push(r.name),I.specs.forEach((f,_)=>{const k=_===0?r.id:`${r.id}::${f.type}`;_>0&&v&&(b[k]=r.id);const B={...f,id:k,source:L};d.push(`            addProjectLayer(${m(B)}, ${m(r.beforeId??null)});`)}),p.labelSpec){const f={...p.labelSpec,id:`${r.id}${be}`,source:L,paint:E(p.labelSpec.paint,["text-opacity"],U)};d.push(`            addLabelLayer(${m(f)});`)}}const g=t.preferences?.map?.projection??"globe";return{html:ke({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:pe,projection:g,view:{center:o.center,zoom:o.zoom,bearing:o.bearing,pitch:o.pitch},labelGlyphs:ue,markerImages:x,popups:c,popupLayers:b,legend:Pe(e.legend,w)},d.join(`
`),{title:e.title,lang:e.lang,usesCog:l}),skippedLayers:a,unclusteredLayers:s}}function Se(e,t,n){const o={layerOpacity:e.opacity},i=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!i)return{specs:[{...t.layerSpec,...Ie(e),paint:E(t.layerSpec.paint,j(t.layerSpec.type),o)}],unclustered:!1};const{style:a}=q({...e,visible:!0},i),s=[];for(const c of a.layers){const{id:b,source:x,layout:d,...l}=c,{visibility:w,...g}=d??{};if(!(l.type==="symbol"&&g["text-field"]!==void 0)){if(l.type==="circle"&&t.layerSpec.type==="symbol"&&n){s.push({...t.layerSpec,...l.minzoom!==void 0?{minzoom:l.minzoom}:{},...l.maxzoom!==void 0?{maxzoom:l.maxzoom}:{},...l.filter!==void 0?{filter:l.filter}:{},paint:E(t.layerSpec.paint,j("symbol"),o)});continue}s.push(Object.keys(g).length>0?{...l,layout:g}:l)}}return{specs:s,unclustered:C(e.style,"pointRenderer")==="cluster"&&s.length>0&&s.every(c=>c.type==="circle"||c.type==="symbol")}}function Ee(e,t){const n=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),o=e.popup??{};return{...e,popup:n?o:{...o,click:!1}}}function Pe(e,t){if(!e)return null;const n=Le(e.entries,t,e);return n.length>0?{title:e.title,entries:n}:null}function Ie(e){const t=(a,s)=>Number.isFinite(a)?Math.min(24,Math.max(0,a)):s,n=t(C(e.style,"minZoom"),0),o=t(C(e.style,"maxZoom"),24),i={};return Math.min(n,o)>0&&(i.minzoom=Math.min(n,o)),Math.max(n,o)<24&&(i.maxzoom=Math.max(n,o)),i}function _e(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function ke(e,t,n){const o=n.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${ge}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${_e(n.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${se(n.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${o}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${ie}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
${le}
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
${de}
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
`}async function ze(e,t,n=S.getState().layers){const o=we(e,n),i=o.layerGroups??[],a=Q(O(o.layers,i),o.legend??z,{locale:h.language,resolveColormapColors:ee});return Ce({project:o,title:t,lang:h.language,markerImages:await fe(T(o.layers,i)),legend:{title:o.legend?.title||z.title,entries:a,low:h.t("legendPanel.low"),high:h.t("legendPanel.high")}})}var N=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],A=["bookmark","search","measure","minimap","print"],$="geolibre-script-map-control",y=new Map;function Me(e,t){y.set(e,t)}function Oe(){return[...y]}function je(e){P(e)&&y.delete(e)}function Re(){y.clear()}function P(e){return N.includes(e)}function G(e){return A.includes(e)}function Te(e){const t=S.getState();if(e==null)return t.setIdentifyLayer(null),null;const n=Array.isArray(e)?e:[e];if(n.length===0||n.some(i=>typeof i!="string"||!i))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(J),"all";const o=n.find(i=>!t.layers.some(a=>a.id===i));if(o!==void 0)throw new Error(`No layer with id "${o}"`);return t.setIdentifyState(H(n,t.layers.map(i=>i.id))),F()}function F(){const{identifyLayerId:e,identifyLayerIds:t}=S.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function Ne(e,t){const n=t.control,o=!!t.visible,i=t.options;if(i!==void 0&&(i===null||typeof i!="object"||Array.isArray(i)))throw new Error("setControlVisible: options must be an object");if(G(n)){const a=oe(e);return o?i===void 0?a.openControlPanel(n):a.openControlPanel(n,i):a.closeControlPanel(n),o}if(i!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(P(n))return Me(n,o),e.current?.setBuiltInControlVisible(n,o),window.dispatchEvent(new CustomEvent($,{detail:{control:n,visible:o}})),o;throw new Error(`setControlVisible: unknown control ${JSON.stringify(n)}; expected one of ${[...A,...N].join(", ")}`)}export{F as a,G as c,ve as d,R as f,je as i,Te as l,$ as n,Oe as o,ye as p,Re as r,P as s,Ne as t,ze as u};
