const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./duckdb-processing-BPXz3Dol.js","./duckdb-processing-vF1Bv21C.js","./duckdb-geometry-CgQUom6T.js","./geometry-wkb-C__fTHR_.js","./preload-helper-CpbbYwza.js"])))=>i.map(i=>d[i]);
import{Lt as zt,Sn as Nt,_n as Ot,at as S,dn as _t,fr as Ft,hn as ue,hr as $t,mn as jt,mr as Gt,pn as Vt,un as Bt,vn as Dt,xn as pe,zt as Ut}from"./src-CaEVWsM1.js";import{$r as Ht,Bi as Wt,Fr as Yt,Ga as me,Gr as qt,Hr as K,It as X,Ki as Jt,Kr as Kt,Lr as Xt,Mr as Zt,Nr as fe,Nt as ge,Ot as Qt,Pr as er,Pt as tr,S as rr,Tn as he,Ui as ye,Vi as or,Vr as nr,Xn as ir,Xr as be,ai as ve,di as we,fi as ar,ii as sr,li as lr,ni as cr,no as b,oi as xe,pi as dr,rr as N,si as ur,sr as pr,ti as Se,ui as Le,w as mr,zr as fr}from"./datum-shift-Be_2mlpZ.js";import{At as gr,Dt as hr,E as yr,Fa as Ee,M as br,N as vr,Pt as wr,Zi as xr,ga as Sr,j as Lr,k as Er,ks as kr}from"./src-eHMGRdU8.js";import"./geo-editor-state-DLtx5Ey0.js";import{o as ke}from"./label-number-format-NE2Oh4ML.js";import{r as Cr}from"./layer-filters-_iKPkoDY.js";import{n as Ir,t as Tr}from"./visibility-CXILtvq6.js";import{M as Mr,t as Ce}from"./maplibre-raster-BX3j879V.js";import{t as Rr}from"./binary-output-CVM0TAsG.js";import{t as Ie}from"./processing-history-BzHUS0gY.js";import{_n as Pr,gn as Ar}from"./src--XgVTrOf.js";import{n as zr}from"./map-capture-Fyvliw1V.js";import{r as Te}from"./whitebox-param-kind-BYeSmsDt.js";import{n as Nr,t as Or}from"./whitebox-layer-inputs-cqFgYh0S.js";import{ct as _r,s as O,st as Fr}from"./usePlugins-yODc4rff.js";import{T as $r}from"./sidecar-client-D7TKLnFK.js";import{t as jr}from"./model-tool-catalog-o3DxqoMP.js";import{t as Me}from"./mapbox-style-export-BstGyeNk.js";import{l as Re}from"./xyz-url-CG6RIXGR.js";import{t as Gr}from"./colormap-colors-yzqcnZqY.js";import{a as G}from"./i18n-Bu5DBuhJ.js";import{n as Vr}from"./derived-geometry-CjqmdISu.js";import{n as Br,t as Pe}from"./csv-CNyXUx9B.js";import{u as Dr}from"./maplibre-vector-DJKbX2i6.js";import{t as Ur}from"./preload-helper-CpbbYwza.js";function Hr(e){return e.map(t=>t.geojson&&Qt(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function Ae(e){return Hr(_r(e,await Dr(e)))}var Wr=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),ze=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]),V="#94a3b8",Ne=6,Yr={centroid:"Centroids","bounding-box":"Bounding boxes","convex-hull":"Convex hulls",buffer:"Buffers"};function qr(e,t={}){const o=[];for(const r of[...e].reverse()){if(!r.visible)continue;const n=Oe(r,t);n.length!==0&&o.push({id:r.id,name:r.name,swatches:n})}return o}function Oe(e,t={}){if(ze.has(e.type))return[];if(Fe(e)){const o=_e(e,t),r=f=>{if(!o)return f;const p=f.map(g=>g.label===void 0?{...g,label:e.name}:g),d=o.swatches.map(g=>({...g,label:o.fieldLabel?`${o.label} (${o.fieldLabel}): ${g.label??""}`:o.label}));return[...p,...d]},n=b(e.style,"vectorStyleMode"),i=b(e.style,"vectorStyleStops"),a=Be(e),s=oo(e)?be(e.style):null,l=s&&Ue(e)!=="line"?B(e.style)?.marker??void 0:void 0;if((n==="graduated"||n==="categorized")&&Array.isArray(i)&&i.length>0){const f=n==="categorized"?i.slice(0,100).map((y,m)=>m):We(i.map((y,m)=>m),Math.min(i.length,Ne)),p=f.map(y=>i[y]),d=De(ro(p,n),f),g=b(e.style,"vectorStyleProperty");return s&&n==="graduated"&&s.property===g?r([...no(d,p,s,l),...a]):r([...d,...s?ee(s,He(d,e.style),l):[],...a])}if(n==="rule-based"){const f=to(e);if(f.length>0)return r([...f,...s?ee(s,He(f,e.style),l):[],...a])}return r(s?[...ee(s,b(e.style,"fillColor")||V,l),...a]:[B(e.style)??{color:b(e.style,"fillColor")},...a])}return[{color:V}]}function _e(e,t={}){const o=b(e.style,"geometryGenerator"),r=Array.isArray(e.timeFilter)&&e.timeFilter.length>0||Array.isArray(e.embedFilter)&&e.embedFilter.length>0||Cr(e)!==null||Ht(e.style)!==null,n=Array.isArray(e.metadata.nativeLayerIds)&&e.metadata.nativeLayerIds.length>0,i=e.metadata.sourceKind==="maplibre-gl-vector"&&typeof e.metadata.customLayerType=="string";if(o==="none"||e.type!=="geojson"||!e.geojson||e.metadata.externalDeckLayer===!0||n||i||e.style.extrusionEnabled||r)return null;const a=Vr(e.geojson,o,b(e.style,"geometryGeneratorBufferDistance"),b(e.style,"geometryGeneratorBufferProperty"));if(!a||a.features.length===0)return null;const s=t.labels?.[o]??Yr[o],l=b(e.style,"geometryGeneratorFillColor")||V;if(o!=="centroid")return{label:s,shape:"square",swatches:[{color:l,label:s}]};const f=fr(e.style);if(!f)return{label:s,shape:"circle",swatches:[{color:l,label:s,size:Math.max(1,b(e.style,"geometryGeneratorCircleRadius"))}]};const p=t.formatValue??D;return{label:s,shape:"circle",fieldLabel:f.property,swatches:[0,.5,1].map(d=>({color:l,label:p(_(f.minValue,f.maxValue,d)),size:_(f.minRadius,f.maxRadius,d)}))}}function Fe(e){return Wr.has(e.type)||e.type==="mbtiles"&&e.metadata.tileType!=="raster"&&e.source.type!=="raster"}function B(e){if(b(e,"markerEnabled")!==!0||b(e,"pointRenderer")!=="single")return null;const t=b(e,"markerShape"),o=ye(b(e,"markerColor"))??"#3b82f6";if(t==="custom"){const r=b(e,"markerSvg").trim();return r?{color:o,marker:{shape:t,color:o,svg:r}}:null}return{color:o,marker:{shape:t,color:o}}}function $e(e,t){return`${e}::${t}`}function Jr(e,t){return`${e}::p:${t}`}function je(e,t,o){const r=t.label??"";return t.panelRowIndex===void 0||o.customEntries?.[e]?r:Z(o.overrides[Jr(e,t.panelRowIndex)]?.label,r)}function Z(e,t){const o=e?.trim();return o||t}function Q(e){return e!==void 0&&e.trim()!==""}function Ge(e,t){if(t.length===0)return e;const o=new Map(e.map(i=>[i.id,i])),r=new Set,n=[];for(const i of t){const a=o.get(i);a&&!r.has(i)&&(n.push(a),r.add(i))}for(const i of e)r.has(i.id)||n.push(i);return n}function Kr(e,t){const o=Ge(e,t.order),r=[];for(const n of o){const i=t.overrides[n.id];if(i?.hidden)continue;const a=Z(i?.label,n.name);if(n.swatches.length<=1){r.push({id:n.id,name:a,swatches:n.swatches});continue}const s=[];n.swatches.forEach((l,f)=>{const p=t.overrides[$e(n.id,f)];if(p?.hidden)return;const d=je(n.id,l,t);s.push({color:l.color,label:Q(p?.label)?Z(p?.label,d):l.label===void 0&&d===""?void 0:d,marker:l.marker,size:l.size})}),s.length!==0&&r.push({id:n.id,name:a,swatches:s})}return r}function Ve(e,t,o){const r={...e.overrides};return o.label===void 0&&!o.hidden?delete r[t]:r[t]=o,{...e,overrides:r}}function Xr(e,t,o,r){const n=e.overrides[t]??{},i=o.trim(),a=i===""||i===r.trim()?void 0:o;return Ve(e,t,{...n,label:a})}function Zr(e,t){const o=e.overrides[t]??{},r=!o.hidden;return Ve(e,t,{label:o.label,hidden:r?!0:void 0})}function Qr(e,t,o,r){const n=[...t],i=n.indexOf(o);if(i<0)return e;const a=r==="up"?i-1:i+1;return a<0||a>=n.length?e:([n[i],n[a]]=[n[a],n[i]],{...e,order:n})}function eo(e,t){const o=Ge(e,t.order),r=[];for(const n of o){const i=t.overrides[n.id],a=n.swatches.length<=1;r.push({key:n.id,layerId:n.id,kind:"entry",color:a?n.swatches[0]?.color:void 0,marker:a?n.swatches[0]?.marker:void 0,defaultLabel:n.name,label:Q(i?.label)?i?.label:n.name,hidden:!!i?.hidden,reorderable:!0}),!a&&n.swatches.forEach((s,l)=>{const f=$e(n.id,l),p=t.overrides[f],d=je(n.id,s,t);r.push({key:f,layerId:n.id,kind:"class",color:s.color,marker:s.marker,defaultLabel:d,label:Q(p?.label)?p?.label:d,hidden:!!p?.hidden,reorderable:!1})})}return r}function Be(e){return!e.geojson||e.type==="deckgl-viz"||e.metadata.externalDeckLayer===!0||b(e.style,"diagramType")==="none"||Ft(e.geojson,e.style)?[]:b(e.style,"diagramFields").filter(t=>t.property!=="").map(t=>({color:t.color,label:t.property}))}function to(e){const{rules:t,elseRule:o}=fe(e.style),r=We(t.map((i,a)=>a),Math.min(t.length,Ne)),n=De(r.map(i=>({color:t[i].color,label:t[i].label||JSON.stringify(t[i].filter)})),r);return o&&K(o.color)&&n.push({color:o.color,label:o.label||"Other",panelRowIndex:Math.min(t.length,100)}),n}function De(e,t){return e.map((o,r)=>{const n=t[r];return n!==void 0&&n<100?{...o,panelRowIndex:n}:o})}function ro(e,t){return e.map(o=>({color:o.color,label:o.label?.trim()||(t==="graduated"?`≥ ${D(o.value)}`:D(o.value))}))}function Ue(e){const t=typeof e.metadata?.geometryType=="string"?e.metadata.geometryType:null;if(t==="point"||t==="line"||t==="polygon")return t;const o=e.geojson?.features;if(!o||o.length===0)return null;for(const r of o.slice(0,200)){const n=r.geometry?.type??"";if(n==="Point"||n==="MultiPoint")return"point";if(n==="LineString"||n==="MultiLineString")return"line";if(n==="Polygon"||n==="MultiPolygon")return"polygon"}return null}function oo(e){return Ue(e)!=="polygon"}function _(e,t,o){return e+(t-e)*o}function ee(e,t,o){return[0,.5,1].map(r=>({color:t,label:D(_(e.minValue,e.maxValue,r)),size:_(e.minRadius,e.maxRadius,r),...o?{marker:o}:{}}))}function no(e,t,o,r){return e.map((n,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;if(!Number.isFinite(l))return n;const f=(l-o.minValue)/(o.maxValue-o.minValue);return{...n,size:_(o.minRadius,o.maxRadius,Math.min(1,Math.max(0,f))),...r?{marker:r}:{}}})}function He(e,t){return e.length>0?e[Math.floor(e.length/2)].color:b(t,"fillColor")||V}function We(e,t){if(e.length<=t||t<=1)return e.slice(0,t);const o=[];for(let r=0;r<t;r++)o.push(e[Math.round(r*(e.length-1)/(t-1))]);return o}function D(e){return typeof e=="number"?Number.isInteger(e)?String(e):e.toFixed(2):String(e??"")}var io=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),ao=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]);function Ye(e){return io.has(e.type)||ao.has(e.type)?!1:e.type==="mbtiles"?e.metadata.tileType==="raster"||e.source.type==="raster":!0}var so="#94a3b8";function lo(e){return typeof e=="string"?e:null}function qe(e){if(Ye(e))return"raster";const t=lo(e.metadata?.geometryType);if(t==="point")return"circle";if(t==="line")return"line";if(t==="polygon")return"square";const o=e.geojson?.features;if(o&&o.length>0){let n=!1,i=!1,a=!1;for(const s of o.slice(0,500)){const l=s.geometry?.type??"";l.includes("Polygon")?n=!0:l.includes("LineString")?i=!0:l.includes("Point")&&(a=!0)}if(n)return"square";if(i)return"line";if(a)return"circle"}const r=pr(e);if(r){const n=ir(r.geometryType);return n==="point"?"circle":n==="line"?"line":"square"}return"square"}function co(e){return{color:Oe(e)[0]?.color??so,shape:qe(e)}}var uo=1024,Je="viridis";function po(e,t,o=uo){const r=new Map;for(let n=0;n<e.length;n++){const i=e[n];if(Number.isNaN(i)||t!==null&&i===t)continue;const a=r.get(i);if(a===void 0){if(r.size>=o)return null;r.set(i,1)}else r.set(i,a+1)}return r}function mo(e){try{const t=new URL(e);return t.pathname+=".aux.xml",t.toString()}catch{return null}}function fo(e){return e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,"&")}function U(e,t){return e.match(new RegExp(`<${t}(?:\\s[^>]*)?>[\\s\\S]*?</${t}>`,"g"))??[]}function te(e,t){const o=new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(e);return o?fo(o[1]).trim():""}function H(e,t){const o=new RegExp(`^<[^>]*\\b${t}="([^"]*)"`).exec(e);if(!o)return null;const r=Number(o[1]);return Number.isFinite(r)?r:null}var go=1,ho=2,yo=3,bo=5,vo=6,wo=7,xo=8,So=new Set(["value"]),Lo=new Set(["count","histogram","pixelcount"]),Eo=new Set(["label","name","class_name","classname"]);function ko(e,t=1){const o=U(e,"PAMRasterBand").find(c=>(H(c,"band")??1)===t)??null;if(!o)return null;const r=U(o,"GDALRasterAttributeTable")[0];if(!r)return null;let n=null,i=null,a=null,s=null,l=null,f=null;for(const c of U(r,"FieldDefn")){const u=H(c,"index");if(u===null)continue;const h=Number(te(c,"Usage")),v=te(c,"Name").toLowerCase();h===bo||h===yo?n??=u:h===go?i??=u:h===ho?a??=u:h===vo?s??=u:h===wo?l??=u:h===xo?f??=u:So.has(v)?n??=u:Lo.has(v)?i??=u:Eo.has(v)&&(a??=u)}const p=H(r,"Row0Min"),d=H(r,"BinSize");if(n===null&&!(p!==null&&d!==null&&d>0))return null;const g=(c,u)=>{if(u===null)return null;const h=Number(c[u]);return Number.isFinite(h)?Math.max(0,Math.min(255,Math.round(h))):null},y=c=>(c.match(/<F(?:\s[^>]*)?\/>|<F(?:\s[^>]*)?>[\s\S]*?<\/F>/g)??[]).map(u=>u.endsWith("/>")?"":te(u,"F")),m=[];for(const[c,u]of U(r,"Row").entries()){const h=y(u),v=n===null?p+c*d:Number(h[n]);if(!Number.isFinite(v))continue;const L={value:v};if(i!==null){const x=Number(h[i]);Number.isFinite(x)&&x>=0&&(L.count=x)}a!==null&&h[a]&&(L.label=h[a]);const I=g(h,s),T=g(h,l),w=g(h,f);I!==null&&T!==null&&w!==null&&(L.color=Jt({r:I,g:T,b:w})),m.push(L)}return m.length===0?null:m.sort((c,u)=>c.value-u.value)}var Co=1,Io=2,To=9001,Mo=111132,Ro=111320;function Po(e){const t=Number(e.geoKeys.GTModelTypeGeoKey);if(t===Co){const o=e.geoKeys.ProjLinearUnitsGeoKey;return o!==void 0&&Number(o)!==To?null:Math.abs(e.resX*e.resY)}if(t===Io){const o=e.height*e.resY/2,r=e.flipY?e.originY+o:e.originY-o;if(!Number.isFinite(r)||Math.abs(r)>90)return null;const n=Ro*Math.cos(r*Math.PI/180);return Math.abs(e.resX*n*e.resY*Mo)}return null}function Ao(e,t={}){const o=[...e.keys()].sort((i,a)=>i-a),r=new Map((t.rat??[]).map(i=>[i.value,i])),n=or(Wt(Je).colors,o.length);return o.map((i,a)=>{const s=r.get(i);return{value:i,count:e.get(i)??0,label:s?.label??String(i),color:s?.color??t.palette?.get(i)??n[a]??"#808080"}})}function Ke(e){const t=e.metadata.rasterAttributeTable;if(!t||typeof t!="object"||Array.isArray(t))return null;const o=t,r=typeof o.band=="number"&&Number.isInteger(o.band)&&o.band>=1?o.band:null;if(r===null||!Array.isArray(o.rows))return null;const n=[];for(const i of o.rows){if(!i||typeof i!="object"||Array.isArray(i))continue;const a=i;if(typeof a.value!="number"||!Number.isFinite(a.value)||typeof a.count!="number"||!Number.isFinite(a.count)||a.count<0)continue;const s=typeof a.color=="string"?ye(a.color):null;s&&n.push({value:a.value,count:a.count,label:typeof a.label=="string"?a.label:String(a.value),color:s})}return n.length===0||n.length>1024?null:(n.sort((i,a)=>i.value-a.value),{band:r,rows:n,pixelAreaM2:typeof o.pixelAreaM2=="number"&&Number.isFinite(o.pixelAreaM2)&&o.pixelAreaM2>0?o.pixelAreaM2:null})}function zo(e){let t=.5;for(let r=1;r<e.length;r++)t=Math.min(t,(e[r]-e[r-1])/2);t>0||(t=.5);const o=[e[0]-t];for(let r=1;r<e.length;r++)o.push((e[r-1]+e[r])/2);return o.push(e[e.length-1]+t),o}function No(e){if(e.length===0||e.length>256)return null;let t=e.map(n=>n.value),o=e.map(n=>n.color);e.length===1&&(t=[t[0]-.25,t[0]+.25],o=[o[0],o[0]]);const r=zo(t);return{symbology:{classified:!0,ramp:Je,customColors:o,method:"manual",classCount:t.length,breaks:r},rescale:[[r[0],r[r.length-1]]]}}function Oo(e,t){const o=e.reduce((i,a)=>i+a.count,0),r=["value","count","percent"];t!==null&&r.push("area_m2"),r.push("color","label");const n=[r.map(Pe).join(",")];for(const i of e){const a=[i.value,i.count,o>0?(i.count/o*100).toFixed(2):"0.00"];t!==null&&a.push((i.count*t).toFixed(1)),a.push(i.color,Br(i.label)),n.push(a.map(Pe).join(","))}return n.join(`
`)}var A="#94a3b8",_o=6,Xe="custom:";function Fo(e,t){return`${e}::p:${t}`}function E(e,t){const o=Math.abs(e),r=Math.round(o/100)/10,n={minimumFractionDigits:1,maximumFractionDigits:1};return r>=1e3?`${(e/1e6).toLocaleString(t,n)}M`:o>=1e4?`${(e/1e3).toLocaleString(t,n)}K`:Number.isInteger(e)?e.toLocaleString(t):e.toLocaleString(t,{maximumFractionDigits:2})}function Ze(e,t,o){const r=E(e[t],o);return t>=e.length-1?`≥ ${r}`:`${r} – ${E(e[t+1],o)}`}function Qe(e,t){const o=e?.label?.trim();return o||t}function re(e,t,o){return e+(t-e)*o}function $o(e,t,o,r){const n=e.slice(0,100);if(t==="categorized")return n.map(a=>({label:a.label?.trim()||String(a.value??""),color:a.color||A,shape:o}));const i=n.map(a=>Number(a.value));return n.map((a,s)=>({label:a.label?.trim()||Ze(i,s,r),color:a.color||A,shape:o}))}function jo(e,t){const{rules:o,elseRule:r}=fe(e.style),n=o.slice(0,100).map(i=>({label:i.label||JSON.stringify(i.filter),color:i.color,shape:t}));return r&&K(r.color)&&n.push({label:r.label||"Other",color:r.color,shape:t}),n}function oe(e){if(!Array.isArray(e)||e.length!==3)return null;const[t,o,r]=e;if(typeof t!="string"||!["<","<=",">",">=","==","!="].includes(t))return null;const n=l=>Array.isArray(l)&&l[0]==="get"&&typeof l[1]=="string"?l[1]:null,i=l=>typeof l=="number"||typeof l=="string"?l:null,a=n(o)??n(r),s=i(r)??i(o);return a===null||s===null?null:{op:n(o)===null?{"<":">","<=":">=",">":"<",">=":"<="}[t]??t:t,property:a,value:s}}function F(e,t){return typeof e=="number"?E(e,t):e}function Go(e,t){if(Array.isArray(e)&&e[0]==="all"&&e.length===3){const n=oe(e[1]),i=oe(e[2]);if(n&&i&&n.property===i.property){const a=n.op.startsWith(">")?n:i.op.startsWith(">")?i:null,s=n.op.startsWith("<")?n:i.op.startsWith("<")?i:null;if(a&&s)return`${F(a.value,t)} – ${F(s.value,t)}`}}const o=oe(e);if(!o)return null;const r=F(o.value,t);return o.op==="=="?r:`${{"<":"<","<=":"≤",">":">",">=":"≥","!=":"≠"}[o.op]} ${r}`}function $(e){if(Array.isArray(e)){if(e[0]==="get"&&typeof e[1]=="string")return e[1];for(const t of e){const o=$(t);if(o)return o}}}function et(e,t,o){if(!Array.isArray(e))return null;const r=Vo(e,t,o);if(r)return r;for(const n of e){const i=et(n,t,o);if(i)return i}return null}function Vo(e,t,o){const r=e[0];if(r==="step"&&e.length>=5&&typeof e[2]=="string"){const n=e[2],i=[],a=[];for(let s=3;s+1<e.length;s+=2){const l=e[s],f=e[s+1];if(typeof l!="number"||typeof f!="string")return null;i.push(l),a.push(f)}return{rows:[{label:`< ${E(i[0],o)}`,color:n,shape:t},...a.map((s,l)=>({label:l+1<i.length?`${E(i[l],o)} – ${E(i[l+1],o)}`:`≥ ${E(i[l],o)}`,color:s,shape:t}))].slice(0,100),gradient:null,fieldLabel:$(e[1])}}if(r==="match"&&e.length>=5){const n=[];for(let a=2;a+1<e.length-1;a+=2){const s=e[a],l=e[a+1];if(typeof l!="string")return null;const f=Array.isArray(s)?s.map(p=>F(p,o)).join(", "):F(s,o);n.push({label:f,color:l,shape:t})}const i=e[e.length-1];return n.length===0?null:(typeof i=="string"&&n.push({label:"Other",color:i,shape:t}),{rows:n.slice(0,100),gradient:null,fieldLabel:$(e[1])})}if(r==="case"&&e.length>=4){const n=[];let i;for(let s=1;s+1<e.length;s+=2){const l=e[s],f=e[s+1];if(typeof f!="string")return null;n.push({label:Go(l,o)??JSON.stringify(l),color:f,shape:t}),i??=$(l)}const a=e[e.length-1];return n.length===0?null:(typeof a=="string"&&n.push({label:"Other",color:a,shape:t}),{rows:n.slice(0,100),gradient:null,fieldLabel:i})}if(r==="interpolate"&&e.length>=7){const n=[],i=[];for(let a=3;a+1<e.length;a+=2){const s=e[a],l=e[a+1];if(typeof s!="number"||typeof l!="string")return null;n.push(s),i.push(l)}return i.length<2?null:{rows:[],gradient:{colors:i,minLabel:E(n[0],o),maxLabel:E(n[n.length-1],o)},fieldLabel:$(e[2])}}return null}function Bo(e,t,o){const r=e.trim();if(!r)return null;let n;try{n=JSON.parse(r)}catch{return null}return et(n,t,o)}function W(e,t,o,r,n,i){const a=o==="line"?"line":"circle";return[0,.5,1].map((s,l)=>({label:E(re(e.minValue,e.maxValue,s),r),color:t,shape:a,size:re(e.minRadius,e.maxRadius,s),...i?{marker:i}:{},...l===0&&n?{caption:n}:{}}))}function Do(e,t){const o=(t-e.minValue)/(e.maxValue-e.minValue);return re(e.minRadius,e.maxRadius,Math.min(1,Math.max(0,o)))}function Uo(e,t,o,r){return e.map((n,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;return Number.isFinite(l)?{...n,size:Do(o,l),...r?{marker:r}:{}}:n})}function ne(e,t){return e.length>0?e[Math.floor(e.length/2)].color:b(t,"fillColor")||A}var Ho=["#1f2937","#9ca3af","#f9fafb"];function tt(e,t,o,r){const n=e?.customColors,i=[...n&&n.length>=2?n:r(e?.ramp??t)??Ho];return o?i.reverse():i}function rt(e,t){if(e.length===0)return[];if(t<=1)return t===1?[e[0]]:[];if(e.length===1)return Array(t).fill(e[0]);const o=[];for(let r=0;r<t;r++)o.push(e[Math.round(r*(e.length-1)/(t-1))]);return o}var Wo=new Set(["wms","wmts","xyz","arcgis","mbtiles"]);function ot(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Yo(e){const t=ot(e.metadata.rasterState)?e.metadata.rasterState:{},o=Array.isArray(t.rescale)?t.rescale[0]:null,r=Array.isArray(o)&&o.length===2&&typeof o[0]=="number"&&typeof o[1]=="number"?[o[0],o[1]]:null;return{mode:t.mode==="rgb"?"rgb":t.mode==="index"?"index":"single",colormap:typeof t.colormap=="string"?t.colormap:"",reversed:t.reversed===!0,rescale:r}}function qo(e,t,o){const r=Mr(e);if(Wo.has(e.type)&&!ot(e.metadata.rasterState)&&!r)return{rows:[],gradient:null};const n=Yo(e);if(r?.classified){const i=Ke(e),a=tt(r,n.colormap,n.reversed,o),s=Math.max(1,r.classCount),l=rt(a,s);if(i&&i.rows.length===s)return{rows:i.rows.slice(0,100).map((p,d)=>({label:p.label,color:p.color||l[d]||A,shape:"square"})),gradient:null};const f=r.breaks.slice(0,-1);return{rows:l.slice(0,100).map((p,d)=>({label:d<s-1?Ze(f,d,t):`${E(r.breaks[d],t)} – ${E(r.breaks[s],t)}`,color:p,shape:"square"})),gradient:null}}if(n.mode==="single"&&n.colormap!=="palette"||n.mode==="index"){const i=tt(r,n.colormap,n.reversed,o),a=n.rescale??(n.mode==="index"?[-1,1]:null);return{rows:[],gradient:{colors:rt(i,_o),minLabel:a?E(a[0],t):null,maxLabel:a?E(a[1],t):null}}}return{rows:[],gradient:null}}function Jo(e,t,o,r){const n=e.style,i=b(n,"vectorStyleMode"),a=b(n,"vectorStyleStops"),s=Be(e).map(u=>({label:u.label,color:u.color,shape:"square"})),l=_e(e,{labels:r,formatValue:u=>E(u,o)}),f=l?l.swatches.map((u,h)=>({label:l.fieldLabel?u.label??"":l.label,color:u.color,shape:l.shape,...u.size!==void 0?{size:u.size}:{},...h===0&&l.fieldLabel?{caption:`${l.label} · ${l.fieldLabel}`}:{}})):[];if(t==="circle"&&b(n,"pointRenderer")==="heatmap"){const u=nr(n);return{rows:[...s,...f],gradient:{colors:["rgba(0,0,0,0)",...u],minLabel:null,maxLabel:null},headerSwatch:null}}const p=t==="circle"||t==="line"?be(n):null,d=t==="circle"?B(n)?.marker:void 0;if((i==="graduated"||i==="categorized")&&a.length>0){const u=b(n,"vectorStyleProperty"),h=$o(a,i,t,o),v=p!==null&&i==="graduated"&&p.property===u;return{rows:[...v&&p?Uo(h,a,p,d):h,...p&&!v?W(p,ne(h,n),t,o,p.property===u?void 0:p.property,d):[],...s,...f],gradient:null,headerSwatch:null,fieldLabel:u||void 0,...i==="graduated"?{classification:{scheme:b(n,"vectorStyleClassificationScheme"),classCount:a.length}}:{}}}if(i==="rule-based"){const u=jo(e,t);if(u.length>0)return{rows:[...u,...p?W(p,ne(u,n),t,o,p.property,d):[],...s,...f],gradient:null,headerSwatch:null}}if(i==="expression"){const u=Bo(b(n,"vectorStyleExpression"),t,o);if(u)return{rows:[...u.rows,...p?W(p,ne(u.rows,n),t,o,p.property===u.fieldLabel?void 0:p.property,d):[],...s,...f],gradient:u.gradient,headerSwatch:null,fieldLabel:u.fieldLabel}}const g=p?W(p,b(n,"fillColor")||A,t,o,void 0,d):[],y=B(n),m=y?{color:y.color,marker:y.marker}:{color:b(n,"fillColor")||A},c=p?p.property:void 0;return{rows:[...g,...s,...f],gradient:null,headerSwatch:m,fieldLabel:c}}function nt(e){return e.items.slice(0,100).map(t=>({label:t.label,color:t.color,shape:t.shape??"square",...typeof t.size=="number"&&Number.isFinite(t.size)?{size:t.size}:{}}))}function Ko(e){const t=typeof e.opacity=="number"?e.opacity:1,o=Fe(e)?b(e.style,"fillOpacity"):1,r=t*(typeof o=="number"?o:1);return Math.min(1,Math.max(.15,r))}function Xo(e,t){if(t.length===0)return e;const o=new Map(e.map(i=>[i.id,i])),r=new Set,n=[];for(const i of t){const a=o.get(i);a&&!r.has(i)&&(n.push(a),r.add(i))}for(const i of e)r.has(i.id)||n.push(i);return n}function it(e,t,o={}){const{locale:r}=o,n=o.resolveColormapColors??(()=>null),i=t.customEntries??{},a=[];for(const l of[...e].reverse()){if(!l.visible)continue;const f=i[l.id];if(!f&&ze.has(l.type))continue;const p=qe(l);let d,g=null,y=null,m,c,u=l.name;if(f)d=nt(f),u=f.title?.trim()||l.name;else if(Ye(l)){const h=qo(l,r,n);d=h.rows,g=h.gradient,m=h.fieldLabel}else{const h=Jo(l,p,r,o.geometryGeneratorLabels);d=h.rows,g=h.gradient,y=h.headerSwatch,m=h.fieldLabel,c=h.classification}a.push(at(l.id,u,p,y,m,d,g,{config:t,custom:!!f,standalone:!1,opacity:f?1:Ko(l),classification:c}))}const s=new Set(e.map(l=>l.id));for(const[l,f]of Object.entries(i))s.has(l)||a.push(at(l,f.title?.trim()||"Legend","square",null,void 0,nt(f),null,{config:t,custom:!0,standalone:!0,opacity:1}));return Xo(a,t.order)}function at(e,t,o,r,n,i,a,s){const{config:l}=s,f=l.overrides[e];return{id:e,name:Qe(f,t),defaultName:t,shape:o,headerSwatch:r,...n?{fieldLabel:n}:{},...s.classification?{classification:s.classification}:{},rows:i.map((p,d)=>{const g=Fo(e,d),y=l.overrides[g];return{key:g,...p.caption?{caption:p.caption}:{},label:Qe(y,p.label),defaultLabel:p.label,color:p.color,shape:p.shape,...p.marker?{marker:p.marker}:{},...p.size!==void 0?{size:p.size}:{},hidden:!!y?.hidden}}),gradient:a,opacity:s.opacity,custom:s.custom,standalone:s.standalone,hidden:!!f?.hidden}}function Zo(e,t,o){return{...e,customEntries:{...e.customEntries,[t]:o}}}function Qo(e,t){const o={...e.customEntries};delete o[t];const r={},n=`${t}::`;for(const[a,s]of Object.entries(e.overrides))a===t||a.startsWith(n)||(r[a]=s);const i={...e,overrides:r,order:e.order.filter(a=>a!==t),customEntries:o};return Object.keys(o).length===0&&delete i.customEntries,i}function en(e,t){const o={title:t,entries:e.filter(r=>!r.hidden).map(r=>({title:r.name,...r.fieldLabel?{field:r.fieldLabel}:{},...r.headerSwatch?{color:r.headerSwatch.color,shape:r.shape}:{},items:r.rows.filter(n=>!n.hidden).map(n=>({label:n.label,color:n.color,shape:n.shape,...n.size!==void 0?{size:n.size}:{}})),...r.gradient?{gradient:{colors:r.gradient.colors,...r.gradient.minLabel!==null?{min:r.gradient.minLabel}:{},...r.gradient.maxLabel!==null?{max:r.gradient.maxLabel}:{}}}:{}}))};return JSON.stringify(o,null,2)}function tn(e){const t=e.trim();if(!t)return null;if(t.startsWith("{"))try{const r=JSON.parse(t);if(!r||typeof r!="object"||Array.isArray(r))return null;const n=[];for(const[i,a]of Object.entries(r)){if(typeof a!="string"||!i.trim()||!a.trim())return null;n.push({label:i,color:a.trim()})}return n.length>0?n:null}catch{return null}const o=[];for(const r of t.split(/\r?\n/)){const n=r.trim();if(!n)continue;const i=n.lastIndexOf(":"),a=n.lastIndexOf(","),s=i>=0?i:a;if(s<=0||s===n.length-1)return null;const l=n.slice(0,s).trim(),f=n.slice(s+1).trim();if(!l||!f)return null;o.push({label:l,color:f})}return o.length>0?o:null}function rn(e){const t=new Set(Object.keys(e.customEntries??{}));let o=1;for(;t.has(`${Xe}${o}`);)o+=1;return`${Xe}${o}`}var st="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",lt="__story_start__",ct="__story_end__";function on(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var dt={center:[0,20],zoom:.6,pitch:0,bearing:0},ut={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function nn(e){const{storymap:t,basemapStyleUrl:o,projection:r="globe",layers:n,navToggleLabel:i="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const a=new Map;for(const c of t.chapters[0].onChapterEnter)a.set(c.layerId,c.opacity);const s=e.markerImages??{},l=[],f={},p={zoom:t.chapters[0].location.zoom,locale:ke()};for(const c of mt(t,n)){if(c.capabilities?.export===!1)continue;const u=pt({...c,source:ge(c.source),metadata:ge(c.metadata),...c.sourcePath!==void 0?{sourcePath:X(c.sourcePath)}:{}}),h=ht(u,s[u.id]);if(!h)continue;const v=ft(u,p);v&&(f[u.id]=v,h.source.generateId=!0),l.push({id:u.id,source:h.source,layerSpec:h.layerSpec,...h.labelSpec?{labelSpec:h.labelSpec}:{},layerOpacity:u.visible?u.opacity:0,chapterZeroOpacity:a.get(u.id)})}const d=new Set(l.map(c=>c.id)),g={};for(const c of l){const u=s[c.id];c.layerSpec.type==="symbol"&&u&&(g[ie(c.id)]={url:u.dataUrl,pixelRatio:u.pixelRatio})}const y=l.some(c=>typeof c.source.url=="string"&&c.source.url.startsWith("cog://")),m=c=>c.filter(u=>d.has(u.layerId)).map(u=>({layer:u.layerId,opacity:u.opacity,...u.duration!==void 0?{duration:u.duration}:{}}));return gn({style:o?X(o):ut,projection:r,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:st,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:dt,startStepId:lt,endStepId:ct,navToggleLabel:i,labelLayerSuffix:ae,fadeBase:ln(l),labelGlyphs:gt,markerImages:g,popups:f,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:Re(t.footer),chapters:t.chapters.map(c=>({id:c.id,alignment:c.alignment,hidden:c.hidden,title:c.title,image:c.image?X(c.image):"",description:Re(c.description),location:{center:c.location.center,zoom:c.location.zoom,pitch:c.location.pitch,bearing:c.location.bearing},mapAnimation:c.mapAnimation,rotateAnimation:c.rotateAnimation,callback:"",onChapterEnter:m(c.onChapterEnter),onChapterExit:m(c.onChapterExit)}))},l.map(c=>{const u=`${c.id}-source`,h={...c.layerSpec,id:c.id,source:u,paint:j(c.layerSpec.paint,Y(c.layerSpec.type),c)},v=[`    map.addSource(${C(u)}, ${C(c.source)});`,`    map.addLayer(${C(h)});`];if(c.labelSpec){const L={...c.labelSpec,id:`${c.id}${ae}`,source:u,paint:j(c.labelSpec.paint,["text-opacity"],c)};v.push(`    addLabelLayer(${C(L)});`)}return v.join(`
`)}).join(`
`),y)}function pt(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(r=>r==="excluded"))return e;const t=N(e);if(!t)return e;const o=Tr(t,e.fieldVisibility);return o===e.geojson?e:{...e,geojson:o,datasetId:void 0,geoarrow:void 0}}function mt(e,t){const o=new Set;for(const r of e.chapters){for(const n of r.onChapterEnter)o.add(n.layerId);for(const n of r.onChapterExit)o.add(n.layerId)}return t.filter(r=>r.visible||o.has(r.id))}function ie(e){return`geolibre-story-marker-${e}`}function an(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&ue(e.value,!0)||e.kind==="auto"&&_t(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&ue(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function ft(e,t){const{popup:o,geojson:r}=e;if(e.type!=="geojson"||!r||!o)return null;const n=Vt(o),i=jt(o);if(!n&&!i)return null;const a=e.fieldVisibility;return r.features.map(s=>{const l=s.properties??{},f={feature:s,fieldVisibility:a,zoom:t.zoom},{locale:p}=t,d={};if(n){d.t=Nt(e.name,l,o,f);const g=Dt(l,o,f);g!==null?d.b=g:d.r=pe(l,{popup:o,fieldVisibility:a,locale:p}).filter(y=>!(y.kind==="auto"&&Bt(y.value))).map(an)}if(i){const g=pe(l,{popup:o,fieldVisibility:a,hover:!0,locale:p}),y=Ot(l,o,f);(g.length>0||y!==null)&&(d.ht=y??e.name,d.hr=g.map(m=>({l:m.label,k:"text",v:m.text})))}return d})}function C(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var ae="::label",gt="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function j(e,t,o){const r={...e},n=o.chapterZeroOpacity??o.layerOpacity;for(const i of t)r[i]=sn(r[i],n);return r}function sn(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:Kt(e,o=>typeof o=="number"?o*t:["*",o,t])}function ln(e){const t={},o=(r,n,i)=>{const a={};for(const s of i){const l=n?.[s];l!==void 0&&(a[s]=l)}Object.keys(a).length>0&&(t[r]=a)};for(const r of e)o(r.id,r.layerSpec.paint,Y(r.layerSpec.type)),r.labelSpec&&o(`${r.id}${ae}`,r.labelSpec.paint,["text-opacity"]);return t}function cn(e){const t=we(e),o=xe(e);if(o>=1||typeof t!="string"||!K(t))return t;const r=t.trim().slice(1),[n,i,a]=[0,2,4].map(s=>Number.parseInt(r.slice(s,s+2),16));return`rgba(${n}, ${i}, ${a}, ${o})`}function Y(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function ht(e,t){if(e.type==="geojson"){const r=N(e);if(r){const n=e.geojson?e:{...e,geojson:r},i=mn(n,t);if(!i)return null;const a=fn(n);return{source:{type:"geojson",data:r},layerSpec:i,...a?{labelSpec:a}:{}}}}const o=dn(e)??un(e);return o?{source:o,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":b(e.style,"rasterBrightnessMin"),"raster-brightness-max":b(e.style,"rasterBrightnessMax"),"raster-saturation":b(e.style,"rasterSaturation"),"raster-contrast":b(e.style,"rasterContrast"),"raster-hue-rotate":b(e.style,"rasterHueRotate")}}}:null}function dn(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),o=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let r=o,n=e.source.scheme==="tms"?"tms":"xyz";if(o.length>0)try{const s=$t(e,o);r=s.tiles,n=s.scheme}catch(s){if(!Gt(s))throw s;return null}const i=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(r.length===0&&!i)return null;const a={type:"raster",...r.length>0?{tiles:r}:{url:i},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(a.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(a.maxzoom=e.source.maxzoom),n==="tms"&&(a.scheme="tms"),typeof e.source.attribution=="string"&&(a.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(a.bounds=e.source.bounds),a}function un(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(o=>typeof o=="string"&&/^https?:\/\//i.test(o.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function pn(e){const t={polygon:0,line:0,point:0};for(const r of e.features){const n=yt(r.geometry);n&&t[n]++}let o=null;for(const r of["polygon","line","point"])t[r]>0&&(o===null||t[r]>t[o])&&(o=r);return o}function yt(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const o=yt(t);if(o)return o}return null;default:return null}}function mn(e,t){if(!e.geojson)return null;const o=pn(e.geojson);if(!o)return null;if(o==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":Yt(e.style),"fill-extrusion-opacity":b(e.style,"extrusionOpacity"),"fill-extrusion-height":Xt(e.style),"fill-extrusion-base":er(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":lr(e.style),"fill-opacity":Le(e.style,Se(e.style,"fill-opacity",b(e.style,"fillOpacity"))),...xe(e.style)>0?{"fill-outline-color":cn(e.style)}:{}}};if(o==="line"){const r=sr(e.style);return{type:"line",paint:{"line-color":we(e.style),"line-width":qt(e.style),"line-opacity":ve(e.style),...r?{"line-dasharray":r}:{},"line-blur":cr(e.style)}}}return t&&b(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":ie(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":ur(e.style),"circle-radius":Zt(e.style),"circle-stroke-color":ar(e.style),"circle-stroke-width":dr(e.style,b(e.style,"strokeWidth")),"circle-opacity":Le(e.style,Se(e.style,"marker-opacity",b(e.style,"fillOpacity"))),"circle-stroke-opacity":ve(e.style)}}}function fn(e){if(!e.style.labels?.enabled)return null;const{style:t}=Me({...e,opacity:1,visible:!0},e.geojson??null),o=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!o)return null;const{id:r,source:n,...i}=o,a={...i.layout};return delete a["text-font"],delete a.visibility,{...i,layout:a}}var bt="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",vt=`        // Labels borrow a font the basemap style already serves glyphs for (as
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
`,wt=`        // Feature popups and hover tooltips, from content resolved at export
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
`,xt=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function gn(e,t,o){const r=o?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${bt}' crossorigin='anonymous'><\/script>`:"",n=C(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${St(String(e.title||"Story Map"))}</title>
    <meta name='viewport' content='initial-scale=1,maximum-scale=1,user-scalable=no' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />
    <script src="https://unpkg.com/scrollama@3.2.0/build/scrollama.js" integrity="sha384-cQr5Cx9W8UDNyE09swPH4QMork1pq5sHUzY32DbxJ/WpWFSpr2MG8FGs/3pMjp2S" crossorigin="anonymous"><\/script>${r}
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
${xt}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
    </style>
</head>

<body>
    <div id="map"></div>
    <div id="story"></div>

    <script>
        var config = ${n};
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
${vt}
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

${wt}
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
`}function St(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var hn="::label";function Lt(e,t=[]){return he(e,t).filter(o=>o.visible)}function yn(e,t){const o=mr({identify:t})?.identify;return o===void 0?e:{...e,interaction:{...e.interaction,identify:o}}}function bn(e,t,o){return e.filter(r=>!r.hidden&&(r.standalone||t.has(r.id))).map(r=>({name:r.name,shape:r.shape,color:r.rows.length===0&&!r.gradient?r.headerSwatch?.color??null:null,...r.fieldLabel?{caption:r.fieldLabel}:{},rows:r.rows.filter(n=>!n.hidden).map(n=>({label:n.label,color:n.color,shape:n.shape,...n.size!==void 0?{size:n.size}:{}})),gradient:r.gradient?{colors:r.gradient.colors,min:r.gradient.minLabel??o.low,max:r.gradient.maxLabel??o.high}:null,opacity:r.opacity}))}function vn(e){const t=tr(Ir(e.project)),o=e.markerImages??{},r=t.mapView,n={zoom:r.zoom,locale:ke()},i=[],a=[],s={},l={},f={},p=[];let d=!1;const g=new Set;for(const m of Lt(t.layers,t.layerGroups??[])){const c=pt(m),u=ht(c,o[c.id]);if(!u){i.push(c.name);continue}g.add(c.id);const h=ft(xn(c,t.interaction?.identify),n);h&&(s[c.id]=h,u.source.generateId=!0),typeof u.source.url=="string"&&u.source.url.startsWith("cog://")&&(d=!0);const v=o[c.id];u.layerSpec.type==="symbol"&&v&&(f[ie(c.id)]={url:v.dataUrl,pixelRatio:v.pixelRatio});const L={layerOpacity:c.opacity},I=`${c.id}-source`;p.push(`            map.addSource(${C(I)}, ${C(u.source)});`);const T=wn(c,u,v);if(T.unclustered&&a.push(c.name),T.specs.forEach((w,x)=>{const k=x===0?c.id:`${c.id}::${w.type}`;x>0&&h&&(l[k]=c.id);const M={...w,id:k,source:I};p.push(`            addProjectLayer(${C(M)}, ${C(c.beforeId??null)});`)}),u.labelSpec){const w={...u.labelSpec,id:`${c.id}${hn}`,source:I,paint:j(u.labelSpec.paint,["text-opacity"],L)};p.push(`            addLabelLayer(${C(w)});`)}}const y=t.preferences?.map?.projection??"globe";return{html:kn({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:ut,projection:y,view:{center:r.center,zoom:r.zoom,bearing:r.bearing,pitch:r.pitch},labelGlyphs:gt,markerImages:f,popups:s,popupLayers:l,legend:Sn(e.legend,g)},p.join(`
`),{title:e.title,lang:e.lang,usesCog:d}),skippedLayers:i,unclusteredLayers:a}}function wn(e,t,o){const r={layerOpacity:e.opacity},n=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!n)return{specs:[{...t.layerSpec,...Ln(e),paint:j(t.layerSpec.paint,Y(t.layerSpec.type),r)}],unclustered:!1};const{style:i}=Me({...e,visible:!0},n),a=[];for(const s of i.layers){const{id:l,source:f,layout:p,...d}=s,{visibility:g,...y}=p??{};if(!(d.type==="symbol"&&y["text-field"]!==void 0)){if(d.type==="circle"&&t.layerSpec.type==="symbol"&&o){a.push({...t.layerSpec,...d.minzoom!==void 0?{minzoom:d.minzoom}:{},...d.maxzoom!==void 0?{maxzoom:d.maxzoom}:{},...d.filter!==void 0?{filter:d.filter}:{},paint:j(t.layerSpec.paint,Y("symbol"),r)});continue}a.push(Object.keys(y).length>0?{...d,layout:y}:d)}}return{specs:a,unclustered:b(e.style,"pointRenderer")==="cluster"&&a.length>0&&a.every(s=>s.type==="circle"||s.type==="symbol")}}function xn(e,t){const o=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),r=e.popup??{};return{...e,popup:o?r:{...r,click:!1}}}function Sn(e,t){if(!e)return null;const o=bn(e.entries,t,e);return o.length>0?{title:e.title,entries:o}:null}function Ln(e){const t=(i,a)=>Number.isFinite(i)?Math.min(24,Math.max(0,i)):a,o=t(b(e.style,"minZoom"),0),r=t(b(e.style,"maxZoom"),24),n={};return Math.min(o,r)>0&&(n.minzoom=Math.min(o,r)),Math.max(o,r)<24&&(n.maxzoom=Math.max(o,r)),n}function En(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function kn(e,t,o){const r=o.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${bt}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${En(o.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${St(o.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${r}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${xt}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
        var config = ${C(e,4)};
    <\/script>
    <script>
${vt}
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
${wt}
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
`}async function Et(e){const t={};return await Promise.all(e.map(async o=>{if(!(o.type!=="geojson"||!b(o.style,"markerEnabled")))try{const r=await Pr(o.style);if(!r)return;t[o.id]={dataUrl:r.canvas.toDataURL("image/png"),pixelRatio:r.pixelRatio,iconSize:Ar(o.style)}}catch{}})),t}async function kt(e,t){const o=e.layerGroups??[],r=it(he(e.layers,o),e.legend??me,{locale:G.language,resolveColormapColors:Gr});return vn({project:e,title:t,lang:G.language,markerImages:await Et(Lt(e.layers,o)),legend:{title:e.legend?.title||me.title,entries:r,low:G.t("legendPanel.low"),high:G.t("legendPanel.high")}})}var Ct=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],It=["bookmark","search","measure","minimap","print"],Tt="geolibre-script-map-control",q=new Map;function Cn(e,t){q.set(e,t)}function In(){return[...q]}function Tn(e){se(e)&&q.delete(e)}function Mn(){q.clear()}function se(e){return Ct.includes(e)}function Mt(e){return It.includes(e)}function Rn(e){const t=S.getState();if(e==null)return t.setIdentifyLayer(null),null;const o=Array.isArray(e)?e:[e];if(o.length===0||o.some(n=>typeof n!="string"||!n))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(zt),"all";const r=o.find(n=>!t.layers.some(i=>i.id===n));if(r!==void 0)throw new Error(`No layer with id "${r}"`);return t.setIdentifyState(Ut(o,t.layers.map(n=>n.id))),Rt()}function Rt(){const{identifyLayerId:e,identifyLayerIds:t}=S.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function Pn(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;return Object.keys(t).length>0?t:null}function Pt(e,t){if(typeof t!="string"||!/^https?:\/\//i.test(t))throw new Error(`${e}: url must be an http(s) URL string`);return t}function An(e){let t;try{t=atob(e)}catch{throw new Error("addRasterBytes: data is not valid base64")}return Uint8Array.from(t,o=>o.charCodeAt(0))}function At(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,o={};typeof t.bands=="string"&&(o.bands=t.bands),typeof t.colormap=="string"&&(o.colormap=t.colormap),typeof t.zoomTo=="boolean"&&(o.zoomTo=t.zoomTo),typeof t.beforeLayerId=="string"&&(o.beforeLayerId=t.beforeLayerId),(t.engine==="auto"||t.engine==="maplibre-gl-raster"||t.engine==="cog-tiler-wasm"||t.engine==="titiler")&&(o.engine=t.engine);for(const r of["rescaleMin","rescaleMax","nodata","opacity"]){const n=t[r];typeof n=="number"&&Number.isFinite(n)&&(o[r]=n)}return o}function zn(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,o={};typeof t.attribution=="string"&&(o.attribution=t.attribution),typeof t.visible=="boolean"&&(o.visible=t.visible),(t.scheme==="xyz"||t.scheme==="tms")&&(o.scheme=t.scheme),typeof t.beforeLayerId=="string"&&(o.beforeLayerId=t.beforeLayerId),t.metadata&&typeof t.metadata=="object"&&!Array.isArray(t.metadata)&&(o.metadata=t.metadata);for(const n of["tileSize","minzoom","maxzoom","opacity"]){const i=t[n];typeof i=="number"&&Number.isFinite(i)&&(o[n]=i)}const r=t.bounds;return Array.isArray(r)&&r.length===4&&r.every(n=>typeof n=="number"&&Number.isFinite(n))&&(o.bounds=r),o}function z(e){return{get current(){return e()}}}function Nn(e,t,o,r){const n=new File([t],r,{type:"image/tiff"});return Ce(O(z(e)),n,{name:o})}function le(e){return e.display_name||e.id.replace(/_/g," ")}async function ce(){const[e,t]=await Promise.allSettled([$r(),hr()]);e.status==="rejected"&&console.warn("[GeoLibre] Could not load Whitebox catalog snapshot:",e.reason),t.status==="rejected"&&console.warn("[GeoLibre] Could not enumerate WASM tool manifests:",t.reason);const o=e.status==="fulfilled"?e.value.filter(n=>!n.locked):[],r=t.status==="fulfilled"?t.value:[];return gr(o,r)}function de(){return[...kr,...Ee,...Sr]}function R(e){const t=e.layerId;if(typeof t!="string"||!t)throw new Error("layerId must be a non-empty string");return t}function On(e){const{getController:t}=e,o={getView:()=>t()?.readView()??null,getCenter:()=>t()?.readView().center??null,getBounds:()=>t()?.readView().bbox??null,flyTo:r=>(t()?.flyTo(r),null),fitBounds:r=>(t()?.fitBounds(r.bounds),null),setView:r=>(S.getState().setMapView(r),null),identify:r=>{const n=r.lngLat,i=typeof r.layerId=="string"?r.layerId:void 0;return t()?.identifyFeatures(n,i)??[]},getLayerFeatures:r=>{const n=R(r),i=S.getState().layers.find(a=>a.id===n);if(!i)throw new Error(`No layer with id "${n}"`);return N(i)?.features??[]},getSelectedFeatures:()=>{const r=S.getState(),{selectedLayerId:n,selectedFeatureId:i}=r;if(!n||!i)return[];const a=r.layers.find(l=>l.id===n),s=(N(a)?.features??[]).find((l,f)=>String(l.id??f)===i);return s?[s]:[]},getDrawnFeatures:()=>{const r=[];for(const n of S.getState().layers)n.metadata.sourceKind==="geoeditor-sketches"&&r.push(...n.geojson?.features??[]);return r},listLayers:()=>S.getState().layers.map(r=>({id:r.id,name:r.name,type:r.type,visible:r.visible,opacity:r.opacity})),addGeoJsonLayer:r=>{const n=String(r.name??"GeoJSON"),i=r.geojson,a=S.getState().addGeoJsonLayer(n,i),s=Pn(r.style);return s&&S.getState().setLayerStyle(a,s),a},addTileLayer:r=>{const n=Pt("addTileLayer",r.url),i=O(z(t));if(!i.addTileLayer)throw new Error("addTileLayer: not available in this app");return i.addTileLayer(String(r.name??"Tile layer"),n,zn(r.options))},addCogLayer:async r=>{const n=Pt("addCogLayer",r.url),i=O(z(t));if(!i.addCogLayer)throw new Error("addCogLayer: not available in this app");return i.addCogLayer(String(r.name??"COG"),n,At(r.options))},addRasterBytes:async r=>{if(typeof r.data!="string"||!r.data)throw new Error("addRasterBytes: data must be a base64-encoded GeoTIFF");const n=String(r.name??"Raster"),i=new File([An(r.data)],`${n}.tif`,{type:"image/tiff"}),{colormap:a,rescaleMin:s,rescaleMax:l,nodata:f,opacity:p,beforeLayerId:d,zoomTo:g}=At(r.options);return Ce(O(z(t)),i,{name:n,...d?{beforeId:d}:{},...g!==void 0?{zoomTo:g}:{},state:{...a!==void 0?{colormap:a}:{},...s!==void 0&&l!==void 0?{rescale:[[s,l]]}:{},...f!==void 0?{nodata:f}:{},...p!==void 0?{opacity:p}:{}}})},removeLayer:r=>(S.getState().removeLayer(R(r)),null),setVisibility:r=>(S.getState().setLayerVisibility(R(r),!!r.visible),null),setOpacity:r=>{const n=R(r),i=Number(r.opacity);if(!Number.isFinite(i))throw new Error("setOpacity: opacity must be a finite number");return S.getState().setLayerOpacity(n,Math.min(1,Math.max(0,i))),null},setStyle:r=>(S.getState().setLayerStyle(R(r),r.style),null),setLabels:r=>{const n=R(r),i=S.getState().layers.find(l=>l.id===n);if(!i)throw new Error(`No layer with id "${n}"`);const a=r.labels;if(!a||typeof a!="object"||Array.isArray(a))throw new Error("setLabels: labels must be an object");const s={...i.style.labels,...a};if(typeof s.minZoom=="number"&&typeof s.maxZoom=="number"&&s.minZoom>s.maxZoom)throw new Error(`setLabels: merged minZoom (${s.minZoom}) must be <= maxZoom (${s.maxZoom})`);return S.getState().setLayerStyle(n,{labels:s}),s},setFilter:r=>{const n=R(r);if(!S.getState().layers.find(a=>a.id===n))throw new Error(`No layer with id "${n}"`);let i=r.expression;if(typeof i=="string"){const a=i.trim();if(!a)i=null;else try{i=JSON.parse(a)}catch{throw new Error("setFilter: expression string is not valid JSON")}}if(i==null)return S.getState().setLayerFilterExpression(n,null),null;if(!Array.isArray(i))throw new Error("setFilter: expression must be a MapLibre expression array or null");if(i.length===0)return S.getState().setLayerFilterExpression(n,null),null;if(typeof i[0]!="string"||!i[0].trim())throw new Error("setFilter: expression must start with an operator string");return S.getState().setLayerFilterExpression(n,i),i},setRenderer:r=>{const n=r.renderer;if(n!=="maplibre"&&n!=="cesium"&&n!=="mapbox"&&n!=="arcgis")throw new Error(`setRenderer: renderer must be "maplibre", "cesium", "mapbox", or "arcgis", got ${JSON.stringify(n)}`);return S.getState().setPrimaryRenderer(n),n},setBasemap:r=>{const n=r.url;if(typeof n!="string"||!/^https?:\/\//i.test(n)&&!n.startsWith("/"))throw new Error("setBasemap: url must be an http(s) or root-relative URL string");return S.getState().setBasemapStyleUrl(n),null},setIdentify:r=>Rn(r.layerId),getIdentify:()=>Rt(),setControlVisible:r=>{const n=r.control,i=!!r.visible,a=r.options;if(a!==void 0&&(a===null||typeof a!="object"||Array.isArray(a)))throw new Error("setControlVisible: options must be an object");if(Mt(n)){const s=O(z(t));return i?a===void 0?s.openControlPanel(n):s.openControlPanel(n,a):s.closeControlPanel(n),i}if(a!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(se(n))return Cn(n,i),t()?.setBuiltInControlVisible(n,i),window.dispatchEvent(new CustomEvent(Tt,{detail:{control:n,visible:i}})),i;throw new Error(`setControlVisible: unknown control ${JSON.stringify(n)}; expected one of ${[...It,...Ct].join(", ")}`)},zoomToLayer:r=>{const n=R(r),i=S.getState().layers.find(a=>a.id===n);if(!i)throw new Error(`No layer with id "${n}"`);return t()?.fitLayer(i),null},listAlgorithms:()=>de().map(r=>({id:r.id,name:r.name,group:r.group,description:r.description,parameters:r.parameters})),runAlgorithm:async r=>{const n=r.id,i=de().find(p=>p.id===n);if(!i)throw new Error(`Unknown algorithm "${n}"`);const a=[],s=[],l=Ie({kind:"algorithm",toolId:i.id,toolName:i.name,engine:"client",parameters:r.params??{}});let f=null;try{const{createDuckDbCapability:p}=await Ur(async()=>{const{createDuckDbCapability:g}=await import("./duckdb-processing-BPXz3Dol.js");return{createDuckDbCapability:g}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),d={layers:S.getState().layers,parameters:r.params??{},log:g=>{g.startsWith("Error:")&&(f=g.slice(6).trim()),a.push(g)},fitBounds:g=>t()?.fitBounds(g),addResultLayer:(g,y)=>{if(!y.features.length){a.push(`No features produced for "${g}"`);return}const m=S.getState().addGeoJsonLayer(g,y);l.addOutputLayer(g),s.push(m);const c=S.getState().layers.find(u=>u.id===m);c&&t()?.fitLayer(c)},duckdb:p(),viewportBounds:()=>t()?.readView()?.bbox??null};await xr(i,d)}catch(p){throw l.finish("error",p instanceof Error?p.message:String(p)),p}return f?l.finish("error",f):l.finish("success"),{logs:a,resultLayerIds:s}},listWhiteboxTools:async()=>(await ce()).map(r=>({id:r.id,name:le(r),category:r.category??r.taxonomy_category??"General",description:r.summary??"",parameters:r.params??[]})),runWhiteboxTool:async r=>{const n=String(r.id??""),i=(await ce()).find(d=>d.id===n);if(!i)throw new Error(`Unknown Whitebox tool "${n}"`);const a=r.params??{},s={...a},l={},f=S.getState().layers;for(const d of i.params??[]){const g=Te(d);if(!g.endsWith("_in"))continue;const y=a[d.name],m=(Array.isArray(y)?y:[y]).map(h=>typeof h=="string"?f.find(v=>v.id===h):void 0);if(m.every(h=>!h))continue;if(m.some(h=>!h))throw new Error(`Not every layer supplied for "${d.name}" could be resolved`);const c=m.filter(h=>h!==void 0),u=[];for(const h of c){if(!Or(h,d))throw new Error(`Layer "${h.name}" (${h.type}) cannot be used as ${g} for "${d.name}"`);if(g==="vector_in"){const v=N(h);if(!v)throw new Error(`Layer "${h.name}" has no in-memory GeoJSON for "${d.name}"`);u.push({name:h.name,kind:g,geojson:v})}else{const v=await Nr(h);if(!v)throw new Error(`Layer "${h.name}" is not fetchable for "${d.name}"`);u.push({name:h.name,kind:g,bytes:v})}}delete s[d.name],l[d.name]=u.length===1?u[0]:u}const p=Ie({kind:"whitebox",toolId:i.id,toolName:le(i),engine:"wasm",parameters:a});try{const d=await wr({tool_id:i.id,parameters:s,tool:i,layer_inputs:l,include_pro:!1,tier:"open"});if(d.status!=="succeeded")throw new Error(d.error||d.messages.join(`
`)||`Whitebox tool ${n} failed`);const g=[],y=[];for(const[m,c]of Object.entries(d.outputs)){const u=`${le(i)} ${m.replace(/_/g," ")}`;if(c&&typeof c=="object"&&c.type==="FeatureCollection"){const h=S.getState().addGeoJsonLayer(u,c);g.push(h),p.addOutputLayer(u)}else if(c instanceof Uint8Array){const h=i.params?.find(L=>L.name===m),v=h?Te(h):"";if((v==="file_out"||v==="vector_out")&&!Rr(c))y.push(`Output "${m}" (${v}, ${c.length} bytes) is a file, not a map layer; run this tool from Processing to download it.`);else{const L=await Nn(t,c,u,`${i.id}_${m}.tif`);g.push(L),p.addOutputLayer(u)}}}return p.finish("success"),{logs:[...d.messages,...y],resultLayerIds:g}}catch(d){const g=d instanceof Error?d.message:String(d);throw p.finish("error",g),d}},runModelBuilder:async r=>{const n=rr(r.graph);if(!n)throw new Error("runModelBuilder: graph is invalid");const i=jr(Ee,await ce()),a=new Map(i.map(m=>[m.key,m])),s=(m,c)=>m&&c?a.get(`${m}:${c}`):void 0;for(const m of n.nodes)if(m.kind==="iterate-features"||m.kind==="iterate-rasters"||m.kind==="collect-results")throw new Error(`runModelBuilder: Iteration nodes ("${m.kind}") are not supported via scripting API execution; run this model in Model Builder to execute iterators.`);const l=vr(n,s);if(l.length)throw new Error(l.map(m=>m.message).join(`
`));const f=br(n);if(!f)throw new Error("The model contains a loop.");const p=new Map;for(const m of n.edges){const c=p.get(m.to)??[];c.push(m),p.set(m.to,c)}const d="__SKIPPED__",g=new Map,y=[];for(const m of f){const c=p.get(m.id)??[];let u=!1,h=!1,v=c.length>0;for(const w of c){const x=g.get(w.from)?.get(w.fromPort);x===d?h=!0:(x!==void 0&&(u=!0),v=!1)}if(m.kind==="conditional-merge"?u&&(v=!1):h&&(v=!0),v){const w=m.kind==="tool"?s(m.provider,m.toolId):void 0,x=Er(m,w),k=new Map;for(const M of x.outputs)k.set(M.id,d);g.set(m.id,k);continue}if(m.kind==="input"){const w=m.layerId??"";if(!S.getState().layers.some(x=>x.id===w))throw new Error(`No layer with id "${w}"`);g.set(m.id,new Map([["out",w]]));continue}if(m.kind==="output"){const w=p.get(m.id)?.[0],x=w?g.get(w.from)?.get(w.fromPort):void 0;if(x===d)continue;if(!x)throw new Error(`No result reached output "${m.name??m.id}"`);m.name?.trim()&&S.getState().updateLayer(x,{name:m.name}),y.push(x);continue}if(m.kind==="conditional-switch"){const w=p.get(m.id)?.find(P=>P.toPort==="input")??p.get(m.id)?.[0],x=w?g.get(w.from)?.get(w.fromPort):Lr(m);if(!x||x===d){g.set(m.id,new Map([["true",d],["false",d]]));continue}const k=S.getState().layers.find(P=>P.id===x),M=k?.type==="geojson"&&k.geojson;yr({inputValue:M?{kind:"vector",geojson:k.geojson}:k?{kind:"raster",bytes:new Uint8Array,name:k.name}:void 0,parameters:m.parameters})?g.set(m.id,new Map([["true",x],["false",d]])):g.set(m.id,new Map([["true",d],["false",x]]));continue}if(m.kind==="conditional-merge"){const w=p.get(m.id)?.find(J=>J.toPort==="true"),x=p.get(m.id)?.find(J=>J.toPort==="false"),k=w?g.get(w.from)?.get(w.fromPort):void 0,M=x?g.get(x.from)?.get(x.fromPort):void 0,P=k&&k!==d?k:M&&M!==d?M:void 0;P?g.set(m.id,new Map([["out",P]])):g.set(m.id,new Map([["out",d]]));continue}const L=s(m.provider,m.toolId);if(!L||!m.provider||!m.toolId)throw new Error(`Unknown Model Builder tool "${m.toolId??""}"`);const I={...m.parameters??{}};for(const w of p.get(m.id)??[]){const x=g.get(w.from)?.get(w.fromPort);if(!x)throw new Error(`No result reached "${L.name}"`);I[w.toPort]=x}const T=(await(m.provider==="whitebox"?o.runWhiteboxTool:o.runAlgorithm)({id:m.toolId,params:I}))?.resultLayerIds;if(!Array.isArray(T)||T.length<L.outputs.length)throw new Error(`"${L.name}" did not produce its expected map outputs.`);g.set(m.id,new Map(L.outputs.map((w,x)=>[w.id,String(T[x])])))}return{outputLayerIds:y}},toImage:async()=>{const r=t();if(!r)throw new Error("The map is not ready yet");return zr(await r.captureImage())},toLightweightHtml:async r=>{const n=await Ae(S.getState().layers),i=yn(Fr(z(t),{layers:n}),r.identify);return kt(i,typeof r.title=="string"&&r.title.trim()?r.title:i.name)}};return o}export{Oo as A,Ae as B,en as C,mo as D,po as E,qr as F,eo as I,Qr as L,Ao as M,co as N,ko as O,Kr as P,Xr as R,Qo as S,No as T,on as _,Tn as a,rn as b,Mt as c,nn as d,mt as f,lt as g,st as h,Mn as i,Ke as j,Po as k,kt as l,dt as m,On as n,In as o,ct as p,Tt as r,se as s,de as t,Et as u,it as v,Zo as w,tn as x,E as y,Zr as z};
