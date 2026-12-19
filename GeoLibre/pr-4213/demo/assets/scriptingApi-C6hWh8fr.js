const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./duckdb-processing-B2eVYale.js","./duckdb-processing-BrzidAym.js","./duckdb-geometry-CgQUom6T.js","./geometry-wkb-C__fTHR_.js","./preload-helper-CpbbYwza.js"])))=>i.map(i=>d[i]);
import{l as N,n as Gt,p as Dt}from"./vector-dataset-store-CP-4Hu8-.js";import{V as Ut,cn as fe,g as Wt,y as Ht}from"./project-Bv9K53qC.js";import{I as Yt,R as qt,i as S,nt as Xt,tt as Jt}from"./store-pYYiD4Nt.js";import{E as Kt,M as Zt,N as Qt,Ni as er,Qi as me,Qt as tr,Yt as rr,fn as nr,j as or,k as ir,mi as ar,nn as sr,ns as lr}from"./src-BMPb22HD.js";import"./geo-editor-state-D7euMgMX.js";import{M as cr,t as ge}from"./maplibre-raster-DAyNLk9Z.js";import{t as dr}from"./binary-output-CVM0TAsG.js";import{t as he}from"./processing-history-CxUet7Ga.js";import"./src-CXHVdeUI.js";import{r as ye}from"./whitebox-param-kind-BYeSmsDt.js";import{n as ur,t as pr}from"./whitebox-layer-inputs-CUwykWXs.js";import{ft as fr,pt as mr,s as F}from"./usePlugins-OujF-Zey.js";import{t as gr}from"./model-tool-catalog-o3DxqoMP.js";import{t as be}from"./mapbox-style-export-CcmYJaYo.js";import{t as ve}from"./layer-groups-Ck3fLNz_.js";import{o as we}from"./label-number-format-NE2Oh4ML.js";import{Rt as hr,Vt as yr}from"./headless-DMBbKHaw.js";import{n as br,t as vr}from"./visibility-d8B_QWLO.js";import{i as wr,o as K,r as xe}from"./credentials-C51kAMMP.js";import{n as xr}from"./map-capture-Fyvliw1V.js";import{c as x}from"./style-a9OJz1SU.js";import{A as Se,C as Sr,E as Lr,F as Le,H as Er,I as kr,L as Cr,N as Mr,O as Tr,P as Ee,T as ke,V as Ir,W as Ce,b as Me,c as Rr,d as Ar,f as Z,g as Pr,h as Nr,i as zr,j as Or,k as Te,n as Ie,o as _r,q as Fr,r as $r,t as jr}from"./vector-color-DnO-v2fx.js";import{_ as Vr,a as Br,c as Gr,f as Dr,g as Re,l as Ur,o as Wr,p as Hr,u as Ae}from"./popup-DgCNiDhr.js";import{T as Yr}from"./sidecar-client-D7TKLnFK.js";import{u as Pe}from"./xyz-url-VoicvfTs.js";import{t as qr}from"./colormap-colors-DJv0HxZH.js";import{a as G}from"./i18n-BwvuycMi.js";import{i as Xr}from"./diagram-DF8FtGuk.js";import{r as Jr}from"./layer-filters-C4K-BRJY.js";import{n as Kr}from"./derived-geometry-BHVn_xNH.js";import{n as Zr,t as Ne}from"./csv-CNyXUx9B.js";import{u as Qr}from"./maplibre-vector-tXoL8mQC.js";import{t as en}from"./preload-helper-CpbbYwza.js";var ze={"stevens-pink-blue":[["#e8e8e8","#ace4e4","#5ac8c8"],["#dfb0d6","#a5add3","#5698b9"],["#be64ac","#8c62aa","#3b4994"]],"joshua-purple-teal":[["#f3f3f3","#b4d3e1","#509dc2"],["#f3e6b3","#b3b3b3","#376387"],["#f3b300","#b36600","#000000"]],"brown-blue":[["#e8e8e8","#b5c0da","#6c83b5"],["#b8d6be","#90b2b3","#567994"],["#73ae80","#5a9178","#2a5a5b"]],"viridian-gold":[["#f2f2f2","#c8e0c5","#4c9b6b"],["#f0d599","#b3b689","#3b7660"],["#e09f3e","#9e6b2e","#264653"]]},tn=[["#e8e8e8","#c8e4e6","#87c9d2","#3ca2b8"],["#e3c4dc","#bcc0d8","#7da3c4","#367ca9"],["#d28bc4","#a985be","#6d6da8","#2f538f"],["#ad4e9f","#8a4696","#583482","#242264"]];function z(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(e==null||typeof e=="boolean")return null;if(typeof e=="string"){if(e.trim()==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}return null}function Oe(e,t,n){if(e.length===0)return Array.from({length:t-1},(s,l)=>(l+1)/t);const r=[...e].sort((s,l)=>s-l),o=r[0],i=r[r.length-1];if(o===i)return Array.from({length:t-1},()=>o);const a=[];if(n==="equal-interval"){const s=(i-o)/t;for(let l=1;l<t;l++)a.push(o+s*l);return a}for(let s=1;s<t;s++){const l=s/t*(r.length-1),m=Math.floor(l),d=Math.min(r.length-1,Math.ceil(l)),c=l-m;a.push(r[m]+(r[d]-r[m])*c)}return a}function _e(e,t){for(let n=0;n<t.length;n++)if(e<=t[n])return n;return t.length}function rn(e,t){const n=t.gridSize??3,r=t.method??"quantile",o=t.missingColor??"#cbd5e1",i=n===4?tn:ze[t.palette??"stevens-pink-blue"],a=[],s=[];for(const E of e){const k=z(E.properties?.[t.xField]),v=z(E.properties?.[t.yField]);k!==null&&a.push(k),v!==null&&s.push(v)}const l=Oe(a,n,r),m=Oe(s,n,r),d=e.map((E,k)=>{const v=z(E.properties?.[t.xField]),w=z(E.properties?.[t.yField]);if(v===null||w===null)return{index:k,row:-1,col:-1,color:o,valid:!1};const C=_e(v,l),M=_e(w,m);return{index:k,row:M,col:C,color:i[M][C],valid:!0}}),c=["get",t.xField],p=["get",t.yField],b=E=>["any",...["0","1","2","3","4","5","6","7","8","9"].map(k=>["in",k,E])],f=["any",["all",["==",["typeof",c],"number"],["==",["-",c,c],0]],["all",["==",["typeof",c],"string"],b(c),["==",["to-number",c,0],["to-number",c,1]],["==",["-",["to-number",c,0],["to-number",c,0]],0]]],u=["any",["all",["==",["typeof",p],"number"],["==",["-",p,p],0]],["all",["==",["typeof",p],"string"],b(p),["==",["to-number",p,0],["to-number",p,1]],["==",["-",["to-number",p,0],["to-number",p,0]],0]]],h=["to-number",c,0],g=["to-number",p,0],y=["all",["has",t.xField],["has",t.yField],f,u],L=["case"];for(let E=0;E<n;E++)for(let k=0;k<n;k++){const v=[y];k>0&&v.push([">",h,l[k-1]]),k<n-1&&v.push(["<=",h,l[k]]),E>0&&v.push([">",g,m[E-1]]),E<n-1&&v.push(["<=",g,m[E]]),L.push(["all",...v],i[E][k])}return L.push(o),{gridSize:n,xBreaks:l,yBreaks:m,matrix:i,features:d,colorExpression:L}}function Q(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fe(e,t){const n=e.length,r=Math.max(12,Math.min(64,t?.cellSize??24)),o=26,i=n*r,a=i+o+12,s=i+o+12,l=[];for(let c=0;c<n;c++)for(let p=0;p<n;p++){const b=8+(n-1-c)*r,f=o+p*r,u=Q(e[c][p]);l.push(`<rect x="${f}" y="${b}" width="${r}" height="${r}" fill="${u}" stroke="#ffffff" stroke-width="0.75" />`)}const m=Q(t?.xLabel??"X ->"),d=Q(t?.yLabel??"Y ->");return[`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${s}" viewBox="0 0 ${a} ${s}" role="img" aria-label="Bivariate legend">`,...l,`<text x="${o+i/2}" y="${8+i+16}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor">${m}</text>`,`<text x="12" y="${8+i/2}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor" transform="rotate(-90 12 ${8+i/2})">${d}</text>`,"</svg>"].join("")}function nn(e,t,n,r){const o=Math.max(0,Math.min(1,r?.minOpacity??.12)),i=Math.max(o,Math.min(1,r?.maxOpacity??.95)),a=Math.max(0,Math.min(1,r?.missingOpacity??.08));let s=1/0,l=-1/0;for(const d of e){const c=z(d.properties?.[n]);c!==null&&(c<s&&(s=c),c>l&&(l=c))}(!Number.isFinite(s)||!Number.isFinite(l))&&(s=0,l=1);const m=l-s;return e.map((d,c)=>{const p=z(d.properties?.[t]),b=z(d.properties?.[n]);if(b===null)return{index:c,value:p,alphaWeight:null,opacity:a};const f=m>0?Math.max(0,Math.min(1,(b-s)/m)):1;return{index:c,value:p,alphaWeight:b,opacity:o+(i-o)*f}})}function on(e,t,n){return n.map((r,o)=>{const i=`${e}__stack_${o}_${r.kind}`;switch(r.kind){case"glow":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-blur":r.blur,"line-opacity":r.opacity??.45}};case"casing":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-opacity":r.opacity??1}};case"stroke":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-opacity":r.opacity??1,...r.dasharray&&r.dasharray.length>0?{"line-dasharray":[...r.dasharray]}:{}}};case"fill":return{id:i,source:t,type:"fill",paint:{"fill-color":r.color,"fill-opacity":r.opacity??.85}};case"hatch":return{id:i,source:t,type:"fill",paint:{"fill-pattern":r.patternId,"fill-opacity":r.opacity??.65}}}})}function an(e,t){const n=Math.max(4,Math.min(64,Math.round(t?.segments??24))),r=t?.curvature??.25,o=t?.minWidth??1,i=Math.max(o,t?.maxWidth??8);let a=1/0,s=-1/0;for(const d of e)Number.isFinite(d.weight)&&(d.weight<a&&(a=d.weight),d.weight>s&&(s=d.weight));(!Number.isFinite(a)||!Number.isFinite(s))&&(a=0,s=1);const l=s-a,m=[];for(let d=0;d<e.length;d++){const c=e[d],[p,b]=c.origin,[f,u]=c.destination;if(!Number.isFinite(p)||!Number.isFinite(b)||!Number.isFinite(f)||!Number.isFinite(u))continue;const h=f-p,g=u-b,y=(p+f)/2,L=(b+u)/2,E=y-g*r,k=Math.max(-90,Math.min(90,L+h*r)),v=[];for(let M=0;M<=n;M++){if(M===0){v.push([p,b]);continue}if(M===n){v.push([f,u]);continue}const I=M/n,A=1-I,Vt=A*A*p+2*A*I*E+I*I*f,Bt=Math.max(-90,Math.min(90,A*A*b+2*A*I*k+I*I*u));v.push([Vt,Bt])}const w=Number.isFinite(c.weight)&&l>0?Math.max(0,Math.min(1,(c.weight-a)/l)):.5,C=o+(i-o)*w;m.push({type:"Feature",id:c.id??`flow-${d}`,geometry:{type:"LineString",coordinates:v},properties:{...c.properties??{},weight:c.weight,strokeWidth:C}})}return{type:"FeatureCollection",features:m}}function sn(e){return e.map(t=>t.geojson&&Ut(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function $e(e,t){const n=new Map(t),r=t?e.filter(o=>!t.has(o.id)):e;if(r.length>0)for(const[o,i]of await Qr(r))n.set(o,i);return mr(e,n)}async function je(e){return sn(await $e(e))}var ln=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),Ve=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]),D="#94a3b8",Be=6,cn={centroid:"Centroids","bounding-box":"Bounding boxes","convex-hull":"Convex hulls",buffer:"Buffers"};function dn(e,t={}){const n=[];for(const r of[...e].reverse()){if(!r.visible)continue;const o=Ge(r,t);o.length!==0&&n.push({id:r.id,name:r.name,swatches:o})}return n}function Ge(e,t={}){if(Ve.has(e.type))return[];if(Ue(e)){const n=De(e,t),r=m=>{if(!n)return m;const d=m.map(p=>p.label===void 0?{...p,label:e.name}:p),c=n.swatches.map(p=>({...p,label:n.fieldLabel?`${n.label} (${n.fieldLabel}): ${p.label??""}`:n.label}));return[...d,...c]},o=x(e.style,"vectorStyleMode"),i=x(e.style,"vectorStyleStops"),a=Xe(e),s=vn(e)?Me(e.style):null,l=s&&Ke(e)!=="line"?U(e.style)?.marker??void 0:void 0;if((o==="graduated"||o==="categorized")&&Array.isArray(i)&&i.length>0){const m=o==="categorized"?i.slice(0,100).map((b,f)=>f):Qe(i.map((b,f)=>f),Math.min(i.length,Be)),d=m.map(b=>i[b]),c=Je(bn(d,o),m),p=x(e.style,"vectorStyleProperty");return s&&o==="graduated"&&s.property===p?r([...wn(c,d,s,l),...a]):r([...c,...s?re(s,Ze(c,e.style),l):[],...a])}if(o==="rule-based"){const m=yn(e);if(m.length>0)return r([...m,...s?re(s,Ze(m,e.style),l):[],...a])}return r(s?[...re(s,x(e.style,"fillColor")||D,l),...a]:[U(e.style)??{color:x(e.style,"fillColor")},...a])}return[{color:D}]}function De(e,t={}){const n=x(e.style,"geometryGenerator"),r=Array.isArray(e.timeFilter)&&e.timeFilter.length>0||Array.isArray(e.embedFilter)&&e.embedFilter.length>0||Jr(e)!==null||Sr(e.style)!==null,o=Array.isArray(e.metadata.nativeLayerIds)&&e.metadata.nativeLayerIds.length>0,i=e.metadata.sourceKind==="maplibre-gl-vector"&&typeof e.metadata.customLayerType=="string";if(n==="none"||e.type!=="geojson"||!e.geojson||e.metadata.externalDeckLayer===!0||o||i||e.style.extrusionEnabled||r)return null;const a=Kr(e.geojson,n,x(e.style,"geometryGeneratorBufferDistance"),x(e.style,"geometryGeneratorBufferProperty"));if(!a||a.features.length===0)return null;const s=t.labels?.[n]??cn[n],l=x(e.style,"geometryGeneratorFillColor")||D;if(n!=="centroid")return{label:s,shape:"square",swatches:[{color:l,label:s}]};const m=Rr(e.style);if(!m)return{label:s,shape:"circle",swatches:[{color:l,label:s,size:Math.max(1,x(e.style,"geometryGeneratorCircleRadius"))}]};const d=t.formatValue??W;return{label:s,shape:"circle",fieldLabel:m.property,swatches:[0,.5,1].map(c=>({color:l,label:d($(m.minValue,m.maxValue,c)),size:$(m.minRadius,m.maxRadius,c)}))}}function Ue(e){return ln.has(e.type)||e.type==="mbtiles"&&e.metadata.tileType!=="raster"&&e.source.type!=="raster"}function U(e){if(x(e,"markerEnabled")!==!0||x(e,"pointRenderer")!=="single")return null;const t=x(e,"markerShape"),n=Ce(x(e,"markerColor"))??"#3b82f6";if(t==="custom"){const r=x(e,"markerSvg").trim();return r?{color:n,marker:{shape:t,color:n,svg:r}}:null}return{color:n,marker:{shape:t,color:n}}}function We(e,t){return`${e}::${t}`}function un(e,t){return`${e}::p:${t}`}function He(e,t,n){const r=t.label??"";return t.panelRowIndex===void 0||n.customEntries?.[e]?r:ee(n.overrides[un(e,t.panelRowIndex)]?.label,r)}function ee(e,t){const n=e?.trim();return n||t}function te(e){return e!==void 0&&e.trim()!==""}function Ye(e,t){if(t.length===0)return e;const n=new Map(e.map(i=>[i.id,i])),r=new Set,o=[];for(const i of t){const a=n.get(i);a&&!r.has(i)&&(o.push(a),r.add(i))}for(const i of e)r.has(i.id)||o.push(i);return o}function pn(e,t){const n=Ye(e,t.order),r=[];for(const o of n){const i=t.overrides[o.id];if(i?.hidden)continue;const a=ee(i?.label,o.name);if(o.swatches.length<=1){r.push({id:o.id,name:a,swatches:o.swatches});continue}const s=[];o.swatches.forEach((l,m)=>{const d=t.overrides[We(o.id,m)];if(d?.hidden)return;const c=He(o.id,l,t);s.push({color:l.color,label:te(d?.label)?ee(d?.label,c):l.label===void 0&&c===""?void 0:c,marker:l.marker,size:l.size})}),s.length!==0&&r.push({id:o.id,name:a,swatches:s})}return r}function qe(e,t,n){const r={...e.overrides};return n.label===void 0&&!n.hidden?delete r[t]:r[t]=n,{...e,overrides:r}}function fn(e,t,n,r){const o=e.overrides[t]??{},i=n.trim(),a=i===""||i===r.trim()?void 0:n;return qe(e,t,{...o,label:a})}function mn(e,t){const n=e.overrides[t]??{},r=!n.hidden;return qe(e,t,{label:n.label,hidden:r?!0:void 0})}function gn(e,t,n,r){const o=[...t],i=o.indexOf(n);if(i<0)return e;const a=r==="up"?i-1:i+1;return a<0||a>=o.length?e:([o[i],o[a]]=[o[a],o[i]],{...e,order:o})}function hn(e,t){const n=Ye(e,t.order),r=[];for(const o of n){const i=t.overrides[o.id],a=o.swatches.length<=1;r.push({key:o.id,layerId:o.id,kind:"entry",color:a?o.swatches[0]?.color:void 0,marker:a?o.swatches[0]?.marker:void 0,defaultLabel:o.name,label:te(i?.label)?i?.label:o.name,hidden:!!i?.hidden,reorderable:!0}),!a&&o.swatches.forEach((s,l)=>{const m=We(o.id,l),d=t.overrides[m],c=He(o.id,s,t);r.push({key:m,layerId:o.id,kind:"class",color:s.color,marker:s.marker,defaultLabel:c,label:te(d?.label)?d?.label:c,hidden:!!d?.hidden,reorderable:!1})})}return r}function Xe(e){return!e.geojson||e.type==="deckgl-viz"||e.metadata.externalDeckLayer===!0||x(e.style,"diagramType")==="none"||Xr(e.geojson,e.style)?[]:x(e.style,"diagramFields").filter(t=>t.property!=="").map(t=>({color:t.color,label:t.property}))}function yn(e){const{rules:t,elseRule:n}=Ie(e.style),r=Qe(t.map((i,a)=>a),Math.min(t.length,Be)),o=Je(r.map(i=>({color:t[i].color,label:t[i].label||JSON.stringify(t[i].filter)})),r);return n&&Z(n.color)&&o.push({color:n.color,label:n.label||"Other",panelRowIndex:Math.min(t.length,100)}),o}function Je(e,t){return e.map((n,r)=>{const o=t[r];return o!==void 0&&o<100?{...n,panelRowIndex:o}:n})}function bn(e,t){return e.map(n=>({color:n.color,label:n.label?.trim()||(t==="graduated"?`≥ ${W(n.value)}`:W(n.value))}))}function Ke(e){const t=typeof e.metadata?.geometryType=="string"?e.metadata.geometryType:null;if(t==="point"||t==="line"||t==="polygon")return t;const n=e.geojson?.features;if(!n||n.length===0)return null;for(const r of n.slice(0,200)){const o=r.geometry?.type??"";if(o==="Point"||o==="MultiPoint")return"point";if(o==="LineString"||o==="MultiLineString")return"line";if(o==="Polygon"||o==="MultiPolygon")return"polygon"}return null}function vn(e){return Ke(e)!=="polygon"}function $(e,t,n){return e+(t-e)*n}function re(e,t,n){return[0,.5,1].map(r=>({color:t,label:W($(e.minValue,e.maxValue,r)),size:$(e.minRadius,e.maxRadius,r),...n?{marker:n}:{}}))}function wn(e,t,n,r){return e.map((o,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;if(!Number.isFinite(l))return o;const m=(l-n.minValue)/(n.maxValue-n.minValue);return{...o,size:$(n.minRadius,n.maxRadius,Math.min(1,Math.max(0,m))),...r?{marker:r}:{}}})}function Ze(e,t){return e.length>0?e[Math.floor(e.length/2)].color:x(t,"fillColor")||D}function Qe(e,t){if(e.length<=t||t<=1)return e.slice(0,t);const n=[];for(let r=0;r<t;r++)n.push(e[Math.round(r*(e.length-1)/(t-1))]);return n}function W(e){return typeof e=="number"?Number.isInteger(e)?String(e):e.toFixed(2):String(e??"")}var xn=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),Sn=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]);function et(e){return xn.has(e.type)||Sn.has(e.type)?!1:e.type==="mbtiles"?e.metadata.tileType==="raster"||e.source.type==="raster":!0}var Ln="#94a3b8";function En(e){return typeof e=="string"?e:null}function tt(e){if(et(e))return"raster";const t=En(e.metadata?.geometryType);if(t==="point")return"circle";if(t==="line")return"line";if(t==="polygon")return"square";const n=e.geojson?.features;if(n&&n.length>0){let o=!1,i=!1,a=!1;for(const s of n.slice(0,500)){const l=s.geometry?.type??"";l.includes("Polygon")?o=!0:l.includes("LineString")?i=!0:l.includes("Point")&&(a=!0)}if(o)return"square";if(i)return"line";if(a)return"circle"}const r=Dt(e);if(r){const o=Gt(r.geometryType);return o==="point"?"circle":o==="line"?"line":"square"}return"square"}function kn(e){return{color:Ge(e)[0]?.color??Ln,shape:tt(e)}}var Cn=1024,rt="viridis";function Mn(e,t,n=Cn){const r=new Map;for(let o=0;o<e.length;o++){const i=e[o];if(Number.isNaN(i)||t!==null&&i===t)continue;const a=r.get(i);if(a===void 0){if(r.size>=n)return null;r.set(i,1)}else r.set(i,a+1)}return r}function Tn(e){try{const t=new URL(e);return t.pathname+=".aux.xml",t.toString()}catch{return null}}function In(e){return e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,"&")}function H(e,t){return e.match(new RegExp(`<${t}(?:\\s[^>]*)?>[\\s\\S]*?</${t}>`,"g"))??[]}function ne(e,t){const n=new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(e);return n?In(n[1]).trim():""}function Y(e,t){const n=new RegExp(`^<[^>]*\\b${t}="([^"]*)"`).exec(e);if(!n)return null;const r=Number(n[1]);return Number.isFinite(r)?r:null}var Rn=1,An=2,Pn=3,Nn=5,zn=6,On=7,_n=8,Fn=new Set(["value"]),$n=new Set(["count","histogram","pixelcount"]),jn=new Set(["label","name","class_name","classname"]);function Vn(e,t=1){const n=H(e,"PAMRasterBand").find(u=>(Y(u,"band")??1)===t)??null;if(!n)return null;const r=H(n,"GDALRasterAttributeTable")[0];if(!r)return null;let o=null,i=null,a=null,s=null,l=null,m=null;for(const u of H(r,"FieldDefn")){const h=Y(u,"index");if(h===null)continue;const g=Number(ne(u,"Usage")),y=ne(u,"Name").toLowerCase();g===Nn||g===Pn?o??=h:g===Rn?i??=h:g===An?a??=h:g===zn?s??=h:g===On?l??=h:g===_n?m??=h:Fn.has(y)?o??=h:$n.has(y)?i??=h:jn.has(y)&&(a??=h)}const d=Y(r,"Row0Min"),c=Y(r,"BinSize");if(o===null&&!(d!==null&&c!==null&&c>0))return null;const p=(u,h)=>{if(h===null)return null;const g=Number(u[h]);return Number.isFinite(g)?Math.max(0,Math.min(255,Math.round(g))):null},b=u=>(u.match(/<F(?:\s[^>]*)?\/>|<F(?:\s[^>]*)?>[\s\S]*?<\/F>/g)??[]).map(h=>h.endsWith("/>")?"":ne(h,"F")),f=[];for(const[u,h]of H(r,"Row").entries()){const g=b(h),y=o===null?d+u*c:Number(g[o]);if(!Number.isFinite(y))continue;const L={value:y};if(i!==null){const w=Number(g[i]);Number.isFinite(w)&&w>=0&&(L.count=w)}a!==null&&g[a]&&(L.label=g[a]);const E=p(g,s),k=p(g,l),v=p(g,m);E!==null&&k!==null&&v!==null&&(L.color=Fr({r:E,g:k,b:v})),f.push(L)}return f.length===0?null:f.sort((u,h)=>u.value-h.value)}var Bn=1,Gn=2,Dn=9001,Un=111132,Wn=111320;function Hn(e){const t=Number(e.geoKeys.GTModelTypeGeoKey);if(t===Bn){const n=e.geoKeys.ProjLinearUnitsGeoKey;return n!==void 0&&Number(n)!==Dn?null:Math.abs(e.resX*e.resY)}if(t===Gn){const n=e.height*e.resY/2,r=e.flipY?e.originY+n:e.originY-n;if(!Number.isFinite(r)||Math.abs(r)>90)return null;const o=Wn*Math.cos(r*Math.PI/180);return Math.abs(e.resX*o*e.resY*Un)}return null}function Yn(e,t={}){const n=[...e.keys()].sort((i,a)=>i-a),r=new Map((t.rat??[]).map(i=>[i.value,i])),o=Er(Ir(rt).colors,n.length);return n.map((i,a)=>{const s=r.get(i);return{value:i,count:e.get(i)??0,label:s?.label??String(i),color:s?.color??t.palette?.get(i)??o[a]??"#808080"}})}function nt(e){const t=e.metadata.rasterAttributeTable;if(!t||typeof t!="object"||Array.isArray(t))return null;const n=t,r=typeof n.band=="number"&&Number.isInteger(n.band)&&n.band>=1?n.band:null;if(r===null||!Array.isArray(n.rows))return null;const o=[];for(const i of n.rows){if(!i||typeof i!="object"||Array.isArray(i))continue;const a=i;if(typeof a.value!="number"||!Number.isFinite(a.value)||typeof a.count!="number"||!Number.isFinite(a.count)||a.count<0)continue;const s=typeof a.color=="string"?Ce(a.color):null;s&&o.push({value:a.value,count:a.count,label:typeof a.label=="string"?a.label:String(a.value),color:s})}return o.length===0||o.length>1024?null:(o.sort((i,a)=>i.value-a.value),{band:r,rows:o,pixelAreaM2:typeof n.pixelAreaM2=="number"&&Number.isFinite(n.pixelAreaM2)&&n.pixelAreaM2>0?n.pixelAreaM2:null})}function qn(e){let t=.5;for(let r=1;r<e.length;r++)t=Math.min(t,(e[r]-e[r-1])/2);t>0||(t=.5);const n=[e[0]-t];for(let r=1;r<e.length;r++)n.push((e[r-1]+e[r])/2);return n.push(e[e.length-1]+t),n}function Xn(e){if(e.length===0||e.length>256)return null;let t=e.map(o=>o.value),n=e.map(o=>o.color);e.length===1&&(t=[t[0]-.25,t[0]+.25],n=[n[0],n[0]]);const r=qn(t);return{symbology:{classified:!0,ramp:rt,customColors:n,method:"manual",classCount:t.length,breaks:r},rescale:[[r[0],r[r.length-1]]]}}function Jn(e,t){const n=e.reduce((i,a)=>i+a.count,0),r=["value","count","percent"];t!==null&&r.push("area_m2"),r.push("color","label");const o=[r.map(Ne).join(",")];for(const i of e){const a=[i.value,i.count,n>0?(i.count/n*100).toFixed(2):"0.00"];t!==null&&a.push((i.count*t).toFixed(1)),a.push(i.color,Zr(i.label)),o.push(a.map(Ne).join(","))}return o.join(`
`)}var O="#94a3b8",Kn=6,ot="custom:";function Zn(e,t){return`${e}::p:${t}`}function T(e,t){const n=Math.abs(e),r=Math.round(n/100)/10,o={minimumFractionDigits:1,maximumFractionDigits:1};return r>=1e3?`${(e/1e6).toLocaleString(t,o)}M`:n>=1e4?`${(e/1e3).toLocaleString(t,o)}K`:Number.isInteger(e)?e.toLocaleString(t):e.toLocaleString(t,{maximumFractionDigits:2})}function it(e,t,n){const r=T(e[t],n);return t>=e.length-1?`≥ ${r}`:`${r} – ${T(e[t+1],n)}`}function at(e,t){const n=e?.label?.trim();return n||t}function oe(e,t,n){return e+(t-e)*n}function Qn(e,t,n,r){const o=e.slice(0,100);if(t==="categorized")return o.map(a=>({label:a.label?.trim()||String(a.value??""),color:a.color||O,shape:n}));const i=o.map(a=>Number(a.value));return o.map((a,s)=>({label:a.label?.trim()||it(i,s,r),color:a.color||O,shape:n}))}function eo(e,t){const{rules:n,elseRule:r}=Ie(e.style),o=n.slice(0,100).map(i=>({label:i.label||JSON.stringify(i.filter),color:i.color,shape:t}));return r&&Z(r.color)&&o.push({label:r.label||"Other",color:r.color,shape:t}),o}function ie(e){if(!Array.isArray(e)||e.length!==3)return null;const[t,n,r]=e;if(typeof t!="string"||!["<","<=",">",">=","==","!="].includes(t))return null;const o=l=>Array.isArray(l)&&l[0]==="get"&&typeof l[1]=="string"?l[1]:null,i=l=>typeof l=="number"||typeof l=="string"?l:null,a=o(n)??o(r),s=i(r)??i(n);return a===null||s===null?null:{op:o(n)===null?{"<":">","<=":">=",">":"<",">=":"<="}[t]??t:t,property:a,value:s}}function j(e,t){return typeof e=="number"?T(e,t):e}function to(e,t){if(Array.isArray(e)&&e[0]==="all"&&e.length===3){const o=ie(e[1]),i=ie(e[2]);if(o&&i&&o.property===i.property){const a=o.op.startsWith(">")?o:i.op.startsWith(">")?i:null,s=o.op.startsWith("<")?o:i.op.startsWith("<")?i:null;if(a&&s)return`${j(a.value,t)} – ${j(s.value,t)}`}}const n=ie(e);if(!n)return null;const r=j(n.value,t);return n.op==="=="?r:`${{"<":"<","<=":"≤",">":">",">=":"≥","!=":"≠"}[n.op]} ${r}`}function V(e){if(Array.isArray(e)){if(e[0]==="get"&&typeof e[1]=="string")return e[1];for(const t of e){const n=V(t);if(n)return n}}}function st(e,t,n){if(!Array.isArray(e))return null;const r=ro(e,t,n);if(r)return r;for(const o of e){const i=st(o,t,n);if(i)return i}return null}function ro(e,t,n){const r=e[0];if(r==="step"&&e.length>=5&&typeof e[2]=="string"){const o=e[2],i=[],a=[];for(let s=3;s+1<e.length;s+=2){const l=e[s],m=e[s+1];if(typeof l!="number"||typeof m!="string")return null;i.push(l),a.push(m)}return{rows:[{label:`< ${T(i[0],n)}`,color:o,shape:t},...a.map((s,l)=>({label:l+1<i.length?`${T(i[l],n)} – ${T(i[l+1],n)}`:`≥ ${T(i[l],n)}`,color:s,shape:t}))].slice(0,100),gradient:null,fieldLabel:V(e[1])}}if(r==="match"&&e.length>=5){const o=[];for(let a=2;a+1<e.length-1;a+=2){const s=e[a],l=e[a+1];if(typeof l!="string")return null;const m=Array.isArray(s)?s.map(d=>j(d,n)).join(", "):j(s,n);o.push({label:m,color:l,shape:t})}const i=e[e.length-1];return o.length===0?null:(typeof i=="string"&&o.push({label:"Other",color:i,shape:t}),{rows:o.slice(0,100),gradient:null,fieldLabel:V(e[1])})}if(r==="case"&&e.length>=4){const o=[];let i;for(let s=1;s+1<e.length;s+=2){const l=e[s],m=e[s+1];if(typeof m!="string")return null;o.push({label:to(l,n)??JSON.stringify(l),color:m,shape:t}),i??=V(l)}const a=e[e.length-1];return o.length===0?null:(typeof a=="string"&&o.push({label:"Other",color:a,shape:t}),{rows:o.slice(0,100),gradient:null,fieldLabel:i})}if(r==="interpolate"&&e.length>=7){const o=[],i=[];for(let a=3;a+1<e.length;a+=2){const s=e[a],l=e[a+1];if(typeof s!="number"||typeof l!="string")return null;o.push(s),i.push(l)}return i.length<2?null:{rows:[],gradient:{colors:i,minLabel:T(o[0],n),maxLabel:T(o[o.length-1],n)},fieldLabel:V(e[2])}}return null}function no(e,t,n){const r=e.trim();if(!r)return null;let o;try{o=JSON.parse(r)}catch{return null}return st(o,t,n)}function q(e,t,n,r,o,i){const a=n==="line"?"line":"circle";return[0,.5,1].map((s,l)=>({label:T(oe(e.minValue,e.maxValue,s),r),color:t,shape:a,size:oe(e.minRadius,e.maxRadius,s),...i?{marker:i}:{},...l===0&&o?{caption:o}:{}}))}function oo(e,t){const n=(t-e.minValue)/(e.maxValue-e.minValue);return oe(e.minRadius,e.maxRadius,Math.min(1,Math.max(0,n)))}function io(e,t,n,r){return e.map((o,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;return Number.isFinite(l)?{...o,size:oo(n,l),...r?{marker:r}:{}}:o})}function ae(e,t){return e.length>0?e[Math.floor(e.length/2)].color:x(t,"fillColor")||O}var ao=["#1f2937","#9ca3af","#f9fafb"];function lt(e,t,n,r){const o=e?.customColors,i=[...o&&o.length>=2?o:r(e?.ramp??t)??ao];return n?i.reverse():i}function ct(e,t){if(e.length===0)return[];if(t<=1)return t===1?[e[0]]:[];if(e.length===1)return Array(t).fill(e[0]);const n=[];for(let r=0;r<t;r++)n.push(e[Math.round(r*(e.length-1)/(t-1))]);return n}var so=new Set(["wms","wmts","xyz","arcgis","mbtiles"]);function dt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function lo(e){const t=dt(e.metadata.rasterState)?e.metadata.rasterState:{},n=Array.isArray(t.rescale)?t.rescale[0]:null,r=Array.isArray(n)&&n.length===2&&typeof n[0]=="number"&&typeof n[1]=="number"?[n[0],n[1]]:null;return{mode:t.mode==="rgb"?"rgb":t.mode==="index"?"index":"single",colormap:typeof t.colormap=="string"?t.colormap:"",reversed:t.reversed===!0,rescale:r}}function co(e,t,n){const r=cr(e);if(so.has(e.type)&&!dt(e.metadata.rasterState)&&!r)return{rows:[],gradient:null};const o=lo(e);if(r?.classified){const i=nt(e),a=lt(r,o.colormap,o.reversed,n),s=Math.max(1,r.classCount),l=ct(a,s);if(i&&i.rows.length===s)return{rows:i.rows.slice(0,100).map((d,c)=>({label:d.label,color:d.color||l[c]||O,shape:"square"})),gradient:null};const m=r.breaks.slice(0,-1);return{rows:l.slice(0,100).map((d,c)=>({label:c<s-1?it(m,c,t):`${T(r.breaks[c],t)} – ${T(r.breaks[s],t)}`,color:d,shape:"square"})),gradient:null}}if(o.mode==="single"&&o.colormap!=="palette"||o.mode==="index"){const i=lt(r,o.colormap,o.reversed,n),a=o.rescale??(o.mode==="index"?[-1,1]:null);return{rows:[],gradient:{colors:ct(i,Kn),minLabel:a?T(a[0],t):null,maxLabel:a?T(a[1],t):null}}}return{rows:[],gradient:null}}function uo(e,t,n,r){const o=e.style,i=x(o,"vectorStyleMode"),a=x(o,"vectorStyleStops"),s=Xe(e).map(g=>({label:g.label,color:g.color,shape:"square"})),l=De(e,{labels:r,formatValue:g=>T(g,n)}),m=l?l.swatches.map((g,y)=>({label:l.fieldLabel?g.label??"":l.label,color:g.color,shape:l.shape,...g.size!==void 0?{size:g.size}:{},...y===0&&l.fieldLabel?{caption:`${l.label} · ${l.fieldLabel}`}:{}})):[];if(t==="circle"&&x(o,"pointRenderer")==="heatmap"){const g=Ar(o);return{rows:[...s,...m],gradient:{colors:["rgba(0,0,0,0)",...g],minLabel:null,maxLabel:null},headerSwatch:null}}const d=t==="circle"||t==="line"?Me(o):null,c=t==="circle"?U(o)?.marker:void 0;if((i==="graduated"||i==="categorized")&&a.length>0){const g=x(o,"vectorStyleProperty"),y=Qn(a,i,t,n),L=d!==null&&i==="graduated"&&d.property===g;return{rows:[...L&&d?io(y,a,d,c):y,...d&&!L?q(d,ae(y,o),t,n,d.property===g?void 0:d.property,c):[],...s,...m],gradient:null,headerSwatch:null,fieldLabel:g||void 0,...i==="graduated"?{classification:{scheme:x(o,"vectorStyleClassificationScheme"),classCount:a.length}}:{}}}if(i==="rule-based"){const g=eo(e,t);if(g.length>0)return{rows:[...g,...d?q(d,ae(g,o),t,n,d.property,c):[],...s,...m],gradient:null,headerSwatch:null}}if(i==="expression"){const g=no(x(o,"vectorStyleExpression"),t,n);if(g){const y=[...d?q(d,ae(g.rows,o),t,n,d.property===g.fieldLabel?void 0:d.property,c):[],...s,...m];return{rows:[...g.rows,...y],supplementalRows:y,gradient:g.gradient,headerSwatch:null,fieldLabel:g.fieldLabel}}}const p=d?q(d,x(o,"fillColor")||O,t,n,void 0,c):[],b=U(o),f=b?{color:b.color,marker:b.marker}:{color:x(o,"fillColor")||O},u=d?d.property:void 0,h=[...p,...s,...m];return{rows:h,supplementalRows:h,gradient:null,headerSwatch:f,fieldLabel:u}}function ut(e){return e.items.slice(0,100).map(t=>({label:t.label,color:t.color,shape:t.shape??"square",...typeof t.size=="number"&&Number.isFinite(t.size)?{size:t.size}:{}}))}function po(e){const t=typeof e.opacity=="number"?e.opacity:1,n=Ue(e)?x(e.style,"fillOpacity"):1,r=t*(typeof n=="number"?n:1);return Math.min(1,Math.max(.15,r))}function fo(e,t){if(t.length===0)return e;const n=new Map(e.map(i=>[i.id,i])),r=new Set,o=[];for(const i of t){const a=n.get(i);a&&!r.has(i)&&(o.push(a),r.add(i))}for(const i of e)r.has(i.id)||o.push(i);return o}function pt(e,t,n={}){const{locale:r}=n,o=n.resolveColormapColors??(()=>null),i=t.customEntries??{},a=[];for(const l of[...e].reverse()){if(!l.visible)continue;const m=i[l.id];if(!m&&Ve.has(l.type))continue;const d=tt(l);let c,p=null,b=null,f,u,h,g=l.name;if(m)c=ut(m),g=m.title?.trim()||l.name;else if(et(l)){const y=co(l,r,o);c=y.rows,p=y.gradient,f=y.fieldLabel}else{const y=l.metadata?.bivariateChoropleth,L=y&&Array.isArray(y.matrix)&&(y.matrix.length===3||y.matrix.length===4)&&y.matrix.every(C=>Array.isArray(C)&&C.length===y.matrix.length&&C.every(M=>typeof M=="string"&&M.trim().length>0))?y.matrix:null,E=x(l.style,"vectorStyleExpression"),k=!y||typeof y.expression!="string"||y.expression===E,v=d==="circle"&&x(l.style,"pointRenderer")==="heatmap",w=uo(l,d,r,n.geometryGeneratorLabels);if(!v&&x(l.style,"vectorStyleMode")==="expression"&&L&&k){c=w.supplementalRows??[],p=null,b=null;const C=typeof y?.xLabel=="string"&&y.xLabel||typeof y?.xField=="string"&&y.xField||"X",M=typeof y?.yLabel=="string"&&y.yLabel||typeof y?.yField=="string"&&y.yField||"Y";f=`${C} × ${M}`,h=Fe(L,{xLabel:C,yLabel:M,cellSize:L.length>=4?18:22})}else c=w.rows,p=w.gradient,b=w.headerSwatch,f=w.fieldLabel,u=w.classification}a.push(ft(l.id,g,d,b,f,c,p,{config:t,custom:!!m,standalone:!1,opacity:m?1:po(l),classification:u,bivariateLegendSvg:h}))}const s=new Set(e.map(l=>l.id));for(const[l,m]of Object.entries(i))s.has(l)||a.push(ft(l,m.title?.trim()||"Legend","square",null,void 0,ut(m),null,{config:t,custom:!0,standalone:!0,opacity:1}));return fo(a,t.order)}function ft(e,t,n,r,o,i,a,s){const{config:l}=s,m=l.overrides[e];return{id:e,name:at(m,t),defaultName:t,shape:n,headerSwatch:r,...o?{fieldLabel:o}:{},...s.classification?{classification:s.classification}:{},...s.bivariateLegendSvg?{bivariateLegendSvg:s.bivariateLegendSvg}:{},rows:i.map((d,c)=>{const p=Zn(e,c),b=l.overrides[p];return{key:p,...d.caption?{caption:d.caption}:{},label:at(b,d.label),defaultLabel:d.label,color:d.color,shape:d.shape,...d.marker?{marker:d.marker}:{},...d.size!==void 0?{size:d.size}:{},hidden:!!b?.hidden}}),gradient:a,opacity:s.opacity,custom:s.custom,standalone:s.standalone,hidden:!!m?.hidden}}function mo(e,t,n){return{...e,customEntries:{...e.customEntries,[t]:n}}}function go(e,t){const n={...e.customEntries};delete n[t];const r={},o=`${t}::`;for(const[a,s]of Object.entries(e.overrides))a===t||a.startsWith(o)||(r[a]=s);const i={...e,overrides:r,order:e.order.filter(a=>a!==t),customEntries:n};return Object.keys(n).length===0&&delete i.customEntries,i}function ho(e,t){const n={title:t,entries:e.filter(r=>!r.hidden).map(r=>({title:r.name,...r.fieldLabel?{field:r.fieldLabel}:{},...r.headerSwatch?{color:r.headerSwatch.color,shape:r.shape}:{},items:r.rows.filter(o=>!o.hidden).map(o=>({label:o.label,color:o.color,shape:o.shape,...o.size!==void 0?{size:o.size}:{}})),...r.gradient?{gradient:{colors:r.gradient.colors,...r.gradient.minLabel!==null?{min:r.gradient.minLabel}:{},...r.gradient.maxLabel!==null?{max:r.gradient.maxLabel}:{}}}:{},...r.bivariateLegendSvg?{bivariateLegendSvg:r.bivariateLegendSvg}:{}}))};return JSON.stringify(n,null,2)}function yo(e){const t=e.trim();if(!t)return null;if(t.startsWith("{"))try{const r=JSON.parse(t);if(!r||typeof r!="object"||Array.isArray(r))return null;const o=[];for(const[i,a]of Object.entries(r)){if(typeof a!="string"||!i.trim()||!a.trim())return null;o.push({label:i,color:a.trim()})}return o.length>0?o:null}catch{return null}const n=[];for(const r of t.split(/\r?\n/)){const o=r.trim();if(!o)continue;const i=o.lastIndexOf(":"),a=o.lastIndexOf(","),s=i>=0?i:a;if(s<=0||s===o.length-1)return null;const l=o.slice(0,s).trim(),m=o.slice(s+1).trim();if(!l||!m)return null;n.push({label:l,color:m})}return n.length>0?n:null}function bo(e){const t=new Set(Object.keys(e.customEntries??{}));let n=1;for(;t.has(`${ot}${n}`);)n+=1;return`${ot}${n}`}var mt="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",gt="__story_start__",ht="__story_end__";function vo(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var yt={center:[0,20],zoom:.6,pitch:0,bearing:0},bt={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function wo(e){const{storymap:t,basemapStyleUrl:n,projection:r="globe",layers:o,navToggleLabel:i="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const a=new Map;for(const u of t.chapters[0].onChapterEnter)a.set(u.layerId,u.opacity);const s=e.markerImages??{},l=[],m={},d={zoom:t.chapters[0].location.zoom,locale:we()};for(const u of wt(t,o)){if(u.capabilities?.export===!1)continue;const h=vt({...u,source:xe(u.source),metadata:xe(u.metadata),...u.sourcePath!==void 0?{sourcePath:K(u.sourcePath)}:{}}),g=Lt(h,s[h.id]);if(!g)continue;const y=xt(h,d);y&&(m[h.id]=y,g.source.generateId=!0),l.push({id:h.id,source:g.source,layerSpec:g.layerSpec,...g.labelSpec?{labelSpec:g.labelSpec}:{},layerOpacity:h.visible?h.opacity:0,chapterZeroOpacity:a.get(h.id)})}const c=new Set(l.map(u=>u.id)),p={};for(const u of l){const h=s[u.id];u.layerSpec.type==="symbol"&&h&&(p[se(u.id)]={url:h.dataUrl,pixelRatio:h.pixelRatio})}const b=l.some(u=>typeof u.source.url=="string"&&u.source.url.startsWith("cog://")),f=u=>u.filter(h=>c.has(h.layerId)).map(h=>({layer:h.layerId,opacity:h.opacity,...h.duration!==void 0?{duration:h.duration}:{}}));return Ro({style:n?K(n):bt,projection:r,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:mt,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:yt,startStepId:gt,endStepId:ht,navToggleLabel:i,labelLayerSuffix:le,fadeBase:Lo(l),labelGlyphs:St,markerImages:p,popups:m,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:Pe(t.footer),chapters:t.chapters.map(u=>({id:u.id,alignment:u.alignment,hidden:u.hidden,title:u.title,image:u.image?K(u.image):"",description:Pe(u.description),location:{center:u.location.center,zoom:u.location.zoom,pitch:u.location.pitch,bearing:u.location.bearing},mapAnimation:u.mapAnimation,rotateAnimation:u.rotateAnimation,callback:"",onChapterEnter:f(u.onChapterEnter),onChapterExit:f(u.onChapterExit)}))},l.map(u=>{const h=`${u.id}-source`,g={...u.layerSpec,id:u.id,source:h,paint:B(u.layerSpec.paint,X(u.layerSpec.type),u)},y=[`    map.addSource(${R(h)}, ${R(u.source)});`,`    map.addLayer(${R(g)});`];if(u.labelSpec){const L={...u.labelSpec,id:`${u.id}${le}`,source:h,paint:B(u.labelSpec.paint,["text-opacity"],u)};y.push(`    addLabelLayer(${R(L)});`)}return y.join(`
`)}).join(`
`),b)}function vt(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(r=>r==="excluded"))return e;const t=N(e);if(!t)return e;const n=vr(t,e.fieldVisibility);return n===e.geojson?e:{...e,geojson:n,datasetId:void 0,geoarrow:void 0}}function wt(e,t){const n=new Set;for(const r of e.chapters){for(const o of r.onChapterEnter)n.add(o.layerId);for(const o of r.onChapterExit)n.add(o.layerId)}return t.filter(r=>r.visible||n.has(r.id))}function se(e){return`geolibre-story-marker-${e}`}function xo(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&Ae(e.value,!0)||e.kind==="auto"&&Wr(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&Ae(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function xt(e,t){const{popup:n,geojson:r}=e;if(e.type!=="geojson"||!r||!n)return null;const o=Gr(n),i=Ur(n);if(!o&&!i)return null;const a=e.fieldVisibility;return r.features.map(s=>{const l=s.properties??{},m={feature:s,fieldVisibility:a,zoom:t.zoom},{locale:d}=t,c={};if(o){c.t=Vr(e.name,l,n,m);const p=Hr(l,n,m);p!==null?c.b=p:c.r=Re(l,{popup:n,fieldVisibility:a,locale:d}).filter(b=>!(b.kind==="auto"&&Br(b.value))).map(xo)}if(i){const p=Re(l,{popup:n,fieldVisibility:a,hover:!0,locale:d}),b=Dr(l,n,m);(p.length>0||b!==null)&&(c.ht=b??e.name,c.hr=p.map(f=>({l:f.label,k:"text",v:f.text})))}return c})}function R(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var le="::label",St="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function B(e,t,n){const r={...e},o=n.chapterZeroOpacity??n.layerOpacity;for(const i of t)r[i]=So(r[i],o);return r}function So(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:Pr(e,n=>typeof n=="number"?n*t:["*",n,t])}function Lo(e){const t={},n=(r,o,i)=>{const a={};for(const s of i){const l=o?.[s];l!==void 0&&(a[s]=l)}Object.keys(a).length>0&&(t[r]=a)};for(const r of e)n(r.id,r.layerSpec.paint,X(r.layerSpec.type)),r.labelSpec&&n(`${r.id}${le}`,r.labelSpec.paint,["text-opacity"]);return t}function Eo(e){const t=Le(e),n=Se(e);if(n>=1||typeof t!="string"||!Z(t))return t;const r=t.trim().slice(1),[o,i,a]=[0,2,4].map(s=>Number.parseInt(r.slice(s,s+2),16));return`rgba(${o}, ${i}, ${a}, ${n})`}function X(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function Lt(e,t){if(e.type==="geojson"){const r=N(e);if(r){const o=e.geojson?e:{...e,geojson:r},i=To(o,t);if(!i)return null;const a=Io(o);return{source:{type:"geojson",data:r},layerSpec:i,...a?{labelSpec:a}:{}}}}const n=ko(e)??Co(e);return n?{source:n,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":x(e.style,"rasterBrightnessMin"),"raster-brightness-max":x(e.style,"rasterBrightnessMax"),"raster-saturation":x(e.style,"rasterSaturation"),"raster-contrast":x(e.style,"rasterContrast"),"raster-hue-rotate":x(e.style,"rasterHueRotate")}}}:null}function ko(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),n=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let r=n,o=e.source.scheme==="tms"?"tms":"xyz";if(n.length>0)try{const s=Xt(e,n);r=s.tiles,o=s.scheme}catch(s){if(!Jt(s))throw s;return null}const i=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(r.length===0&&!i)return null;const a={type:"raster",...r.length>0?{tiles:r}:{url:i},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(a.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(a.maxzoom=e.source.maxzoom),o==="tms"&&(a.scheme="tms"),typeof e.source.attribution=="string"&&(a.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(a.bounds=e.source.bounds),a}function Co(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(n=>typeof n=="string"&&/^https?:\/\//i.test(n.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function Mo(e){const t={polygon:0,line:0,point:0};for(const r of e.features){const o=Et(r.geometry);o&&t[o]++}let n=null;for(const r of["polygon","line","point"])t[r]>0&&(n===null||t[r]>t[n])&&(n=r);return n}function Et(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const n=Et(t);if(n)return n}return null;default:return null}}function To(e,t){if(!e.geojson)return null;const n=Mo(e.geojson);if(!n)return null;if(n==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":zr(e.style),"fill-extrusion-opacity":x(e.style,"extrusionOpacity"),"fill-extrusion-height":_r(e.style),"fill-extrusion-base":$r(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":Mr(e.style),"fill-opacity":Ee(e.style,ke(e.style,"fill-opacity",x(e.style,"fillOpacity"))),...Se(e.style)>0?{"fill-outline-color":Eo(e.style)}:{}}};if(n==="line"){const r=Tr(e.style);return{type:"line",paint:{"line-color":Le(e.style),"line-width":Nr(e.style),"line-opacity":Te(e.style),...r?{"line-dasharray":r}:{},"line-blur":Lr(e.style)}}}return t&&x(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":se(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":Or(e.style),"circle-radius":jr(e.style),"circle-stroke-color":kr(e.style),"circle-stroke-width":Cr(e.style,x(e.style,"strokeWidth")),"circle-opacity":Ee(e.style,ke(e.style,"marker-opacity",x(e.style,"fillOpacity"))),"circle-stroke-opacity":Te(e.style)}}}function Io(e){if(!e.style.labels?.enabled)return null;const{style:t}=be({...e,opacity:1,visible:!0},e.geojson??null),n=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!n)return null;const{id:r,source:o,...i}=n,a={...i.layout};return delete a["text-font"],delete a.visibility,{...i,layout:a}}var kt="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",Ct=`        // Labels borrow a font the basemap style already serves glyphs for (as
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
`,Mt=`        // Feature popups and hover tooltips, from content resolved at export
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
`,Tt=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function Ro(e,t,n){const r=n?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${kt}' crossorigin='anonymous'><\/script>`:"",o=R(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${It(String(e.title||"Story Map"))}</title>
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
${Tt}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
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
${Ct}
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

${Mt}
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
`}function It(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Ao="::label";function Rt(e,t=[]){return ve(e,t).filter(n=>n.visible)}function Po(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function No(e,t){const n=new Map(t.map(i=>[i.id,i]));let r=!1;const o=e.layers.map(i=>{if(i.type!=="geojson"||N(i,{cache:!0}))return i;const a=i.metadata?.embeddedGeoJSON,s=Po(a)?a:N(n.get(i.id));return s?(r=!0,{...i,geojson:s}):i});return r?{...e,layers:o}:e}function zo(e,t){const n=Ht({identify:t})?.identify;return n===void 0?e:{...e,interaction:{...e.interaction,identify:n}}}function Oo(e,t,n){return e.filter(r=>!r.hidden&&(r.standalone||t.has(r.id))).map(r=>({name:r.name,shape:r.shape,color:r.rows.length===0&&!r.gradient?r.headerSwatch?.color??null:null,...r.fieldLabel?{caption:r.fieldLabel}:{},rows:r.rows.filter(o=>!o.hidden).map(o=>({label:o.label,color:o.color,shape:o.shape,...o.size!==void 0?{size:o.size}:{}})),gradient:r.gradient?{colors:r.gradient.colors,min:r.gradient.minLabel??n.low,max:r.gradient.maxLabel??n.high}:null,opacity:r.opacity}))}function _o(e){const t=wr(br(e.project)),n=e.markerImages??{},r=t.mapView,o={zoom:r.zoom,locale:we()},i=[],a=[],s={},l={},m={},d=[];let c=!1;const p=new Set;for(const f of Rt(t.layers,t.layerGroups??[])){const u=vt(f),h=Lt(u,n[u.id]);if(!h){i.push(u.name);continue}p.add(u.id);const g=xt($o(u,t.interaction?.identify),o);g&&(s[u.id]=g,h.source.generateId=!0),typeof h.source.url=="string"&&h.source.url.startsWith("cog://")&&(c=!0);const y=n[u.id];h.layerSpec.type==="symbol"&&y&&(m[se(u.id)]={url:y.dataUrl,pixelRatio:y.pixelRatio});const L={layerOpacity:u.opacity},E=`${u.id}-source`;d.push(`            map.addSource(${R(E)}, ${R(h.source)});`);const k=Fo(u,h,y);if(k.unclustered&&a.push(u.name),k.specs.forEach((v,w)=>{const C=w===0?u.id:`${u.id}::${v.type}`;w>0&&g&&(l[C]=u.id);const M={...v,id:C,source:E};d.push(`            addProjectLayer(${R(M)}, ${R(u.beforeId??null)});`)}),h.labelSpec){const v={...h.labelSpec,id:`${u.id}${Ao}`,source:E,paint:B(h.labelSpec.paint,["text-opacity"],L)};d.push(`            addLabelLayer(${R(v)});`)}}const b=t.preferences?.map?.projection??"globe";return{html:Go({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:bt,projection:b,view:{center:r.center,zoom:r.zoom,bearing:r.bearing,pitch:r.pitch},labelGlyphs:St,markerImages:m,popups:s,popupLayers:l,legend:jo(e.legend,p)},d.join(`
`),{title:e.title,lang:e.lang,usesCog:c}),skippedLayers:i,unclusteredLayers:a}}function Fo(e,t,n){const r={layerOpacity:e.opacity},o=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!o)return{specs:[{...t.layerSpec,...Vo(e),paint:B(t.layerSpec.paint,X(t.layerSpec.type),r)}],unclustered:!1};const{style:i}=be({...e,visible:!0},o),a=[];for(const s of i.layers){const{id:l,source:m,layout:d,...c}=s,{visibility:p,...b}=d??{};if(!(c.type==="symbol"&&b["text-field"]!==void 0)){if(c.type==="circle"&&t.layerSpec.type==="symbol"&&n){a.push({...t.layerSpec,...c.minzoom!==void 0?{minzoom:c.minzoom}:{},...c.maxzoom!==void 0?{maxzoom:c.maxzoom}:{},...c.filter!==void 0?{filter:c.filter}:{},paint:B(t.layerSpec.paint,X("symbol"),r)});continue}a.push(Object.keys(b).length>0?{...c,layout:b}:c)}}return{specs:a,unclustered:x(e.style,"pointRenderer")==="cluster"&&a.length>0&&a.every(s=>s.type==="circle"||s.type==="symbol")}}function $o(e,t){const n=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),r=e.popup??{};return{...e,popup:n?r:{...r,click:!1}}}function jo(e,t){if(!e)return null;const n=Oo(e.entries,t,e);return n.length>0?{title:e.title,entries:n}:null}function Vo(e){const t=(i,a)=>Number.isFinite(i)?Math.min(24,Math.max(0,i)):a,n=t(x(e.style,"minZoom"),0),r=t(x(e.style,"maxZoom"),24),o={};return Math.min(n,r)>0&&(o.minzoom=Math.min(n,r)),Math.max(n,r)<24&&(o.maxzoom=Math.max(n,r)),o}function Bo(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function Go(e,t,n){const r=n.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${kt}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${Bo(n.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${It(n.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${r}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${Tt}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
        var config = ${R(e,4)};
    <\/script>
    <script>
${Ct}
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
${Mt}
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
`}async function At(e){const t={};return await Promise.all(e.map(async n=>{if(!(n.type!=="geojson"||!x(n.style,"markerEnabled")))try{const r=await yr(n.style);if(!r)return;t[n.id]={dataUrl:r.canvas.toDataURL("image/png"),pixelRatio:r.pixelRatio,iconSize:hr(n.style)}}catch{}})),t}async function Pt(e,t,n=S.getState().layers){const r=No(e,n),o=r.layerGroups??[],i=pt(ve(r.layers,o),r.legend??fe,{locale:G.language,resolveColormapColors:qr});return _o({project:r,title:t,lang:G.language,markerImages:await At(Rt(r.layers,o)),legend:{title:r.legend?.title||fe.title,entries:i,low:G.t("legendPanel.low"),high:G.t("legendPanel.high")}})}var Nt=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],zt=["bookmark","search","measure","minimap","print"],Ot="geolibre-script-map-control",J=new Map;function Do(e,t){J.set(e,t)}function Uo(){return[...J]}function Wo(e){ce(e)&&J.delete(e)}function Ho(){J.clear()}function ce(e){return Nt.includes(e)}function _t(e){return zt.includes(e)}function Yo(e){const t=S.getState();if(e==null)return t.setIdentifyLayer(null),null;const n=Array.isArray(e)?e:[e];if(n.length===0||n.some(o=>typeof o!="string"||!o))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(Yt),"all";const r=n.find(o=>!t.layers.some(i=>i.id===o));if(r!==void 0)throw new Error(`No layer with id "${r}"`);return t.setIdentifyState(qt(n,t.layers.map(o=>o.id))),Ft()}function Ft(){const{identifyLayerId:e,identifyLayerIds:t}=S.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function qo(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;return Object.keys(t).length>0?t:null}function $t(e,t){if(typeof t!="string"||!/^https?:\/\//i.test(t))throw new Error(`${e}: url must be an http(s) URL string`);return t}function Xo(e){let t;try{t=atob(e)}catch{throw new Error("addRasterBytes: data is not valid base64")}return Uint8Array.from(t,n=>n.charCodeAt(0))}function jt(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,n={};typeof t.bands=="string"&&(n.bands=t.bands),typeof t.colormap=="string"&&(n.colormap=t.colormap),typeof t.zoomTo=="boolean"&&(n.zoomTo=t.zoomTo),typeof t.beforeLayerId=="string"&&(n.beforeLayerId=t.beforeLayerId),(t.engine==="auto"||t.engine==="maplibre-gl-raster"||t.engine==="cog-tiler-wasm"||t.engine==="titiler")&&(n.engine=t.engine);for(const r of["rescaleMin","rescaleMax","nodata","opacity"]){const o=t[r];typeof o=="number"&&Number.isFinite(o)&&(n[r]=o)}return n}function Jo(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,n={};typeof t.attribution=="string"&&(n.attribution=t.attribution),typeof t.visible=="boolean"&&(n.visible=t.visible),(t.scheme==="xyz"||t.scheme==="tms")&&(n.scheme=t.scheme),typeof t.beforeLayerId=="string"&&(n.beforeLayerId=t.beforeLayerId),t.metadata&&typeof t.metadata=="object"&&!Array.isArray(t.metadata)&&(n.metadata=t.metadata);for(const o of["tileSize","minzoom","maxzoom","opacity"]){const i=t[o];typeof i=="number"&&Number.isFinite(i)&&(n[o]=i)}const r=t.bounds;return Array.isArray(r)&&r.length===4&&r.every(o=>typeof o=="number"&&Number.isFinite(o))&&(n.bounds=r),n}function _(e){return{get current(){return e()}}}function Ko(e,t,n,r){const o=new File([t],r,{type:"image/tiff"});return ge(F(_(e)),o,{name:n})}function de(e){return e.display_name||e.id.replace(/_/g," ")}async function ue(){const[e,t]=await Promise.allSettled([Yr(),rr()]);e.status==="rejected"&&console.warn("[GeoLibre] Could not load Whitebox catalog snapshot:",e.reason),t.status==="rejected"&&console.warn("[GeoLibre] Could not enumerate WASM tool manifests:",t.reason);const n=e.status==="fulfilled"?e.value.filter(o=>!o.locked):[],r=t.status==="fulfilled"?t.value:[];return tr(n,r)}function pe(){return[...lr,...me,...er]}function P(e){const t=e.layerId;if(typeof t!="string"||!t)throw new Error("layerId must be a non-empty string");return t}function Zo(e){const{getController:t}=e,n={getView:()=>t()?.readView()??null,getCenter:()=>t()?.readView().center??null,getBounds:()=>t()?.readView().bbox??null,flyTo:r=>(t()?.flyTo(r),null),fitBounds:r=>(t()?.fitBounds(r.bounds),null),setView:r=>(S.getState().setMapView(r),null),identify:r=>{const o=r.lngLat,i=typeof r.layerId=="string"?r.layerId:void 0;return t()?.identifyFeatures(o,i)??[]},getLayerFeatures:r=>{const o=P(r),i=S.getState().layers.find(a=>a.id===o);if(!i)throw new Error(`No layer with id "${o}"`);return N(i)?.features??[]},getSelectedFeatures:()=>{const r=S.getState(),{selectedLayerId:o,selectedFeatureId:i}=r;if(!o||!i)return[];const a=r.layers.find(l=>l.id===o),s=(N(a)?.features??[]).find((l,m)=>String(l.id??m)===i);return s?[s]:[]},getDrawnFeatures:()=>{const r=[];for(const o of S.getState().layers)o.metadata.sourceKind==="geoeditor-sketches"&&r.push(...o.geojson?.features??[]);return r},listLayers:()=>S.getState().layers.map(r=>({id:r.id,name:r.name,type:r.type,visible:r.visible,opacity:r.opacity})),addGeoJsonLayer:r=>{const o=String(r.name??"GeoJSON"),i=r.geojson,a=S.getState().addGeoJsonLayer(o,i),s=qo(r.style);return s&&S.getState().setLayerStyle(a,s),a},addTileLayer:r=>{const o=$t("addTileLayer",r.url),i=F(_(t));if(!i.addTileLayer)throw new Error("addTileLayer: not available in this app");return i.addTileLayer(String(r.name??"Tile layer"),o,Jo(r.options))},addCogLayer:async r=>{const o=$t("addCogLayer",r.url),i=F(_(t));if(!i.addCogLayer)throw new Error("addCogLayer: not available in this app");return i.addCogLayer(String(r.name??"COG"),o,jt(r.options))},addRasterBytes:async r=>{if(typeof r.data!="string"||!r.data)throw new Error("addRasterBytes: data must be a base64-encoded GeoTIFF");const o=String(r.name??"Raster"),i=new File([Xo(r.data)],`${o}.tif`,{type:"image/tiff"}),{colormap:a,rescaleMin:s,rescaleMax:l,nodata:m,opacity:d,beforeLayerId:c,zoomTo:p}=jt(r.options);return ge(F(_(t)),i,{name:o,...c?{beforeId:c}:{},...p!==void 0?{zoomTo:p}:{},state:{...a!==void 0?{colormap:a}:{},...s!==void 0&&l!==void 0?{rescale:[[s,l]]}:{},...m!==void 0?{nodata:m}:{},...d!==void 0?{opacity:d}:{}}})},removeLayer:r=>(S.getState().removeLayer(P(r)),null),setVisibility:r=>(S.getState().setLayerVisibility(P(r),!!r.visible),null),setOpacity:r=>{const o=P(r),i=Number(r.opacity);if(!Number.isFinite(i))throw new Error("setOpacity: opacity must be a finite number");return S.getState().setLayerOpacity(o,Math.min(1,Math.max(0,i))),null},setStyle:r=>(S.getState().setLayerStyle(P(r),r.style),null),setLabels:r=>{const o=P(r),i=S.getState().layers.find(l=>l.id===o);if(!i)throw new Error(`No layer with id "${o}"`);const a=r.labels;if(!a||typeof a!="object"||Array.isArray(a))throw new Error("setLabels: labels must be an object");const s={...i.style.labels,...a};if(typeof s.minZoom=="number"&&typeof s.maxZoom=="number"&&s.minZoom>s.maxZoom)throw new Error(`setLabels: merged minZoom (${s.minZoom}) must be <= maxZoom (${s.maxZoom})`);return S.getState().setLayerStyle(o,{labels:s}),s},setFilter:r=>{const o=P(r);if(!S.getState().layers.find(a=>a.id===o))throw new Error(`No layer with id "${o}"`);let i=r.expression;if(typeof i=="string"){const a=i.trim();if(!a)i=null;else try{i=JSON.parse(a)}catch{throw new Error("setFilter: expression string is not valid JSON")}}if(i==null)return S.getState().setLayerFilterExpression(o,null),null;if(!Array.isArray(i))throw new Error("setFilter: expression must be a MapLibre expression array or null");if(i.length===0)return S.getState().setLayerFilterExpression(o,null),null;if(typeof i[0]!="string"||!i[0].trim())throw new Error("setFilter: expression must start with an operator string");return S.getState().setLayerFilterExpression(o,i),i},setRenderer:r=>{const o=r.renderer;if(o!=="maplibre"&&o!=="cesium"&&o!=="mapbox"&&o!=="arcgis")throw new Error(`setRenderer: renderer must be "maplibre", "cesium", "mapbox", or "arcgis", got ${JSON.stringify(o)}`);return S.getState().setPrimaryRenderer(o),o},setBasemap:r=>{const o=r.url;if(typeof o!="string"||!/^https?:\/\//i.test(o)&&!o.startsWith("/"))throw new Error("setBasemap: url must be an http(s) or root-relative URL string");return S.getState().setBasemapStyleUrl(o),null},setIdentify:r=>Yo(r.layerId),getIdentify:()=>Ft(),setControlVisible:r=>{const o=r.control,i=!!r.visible,a=r.options;if(a!==void 0&&(a===null||typeof a!="object"||Array.isArray(a)))throw new Error("setControlVisible: options must be an object");if(_t(o)){const s=F(_(t));return i?a===void 0?s.openControlPanel(o):s.openControlPanel(o,a):s.closeControlPanel(o),i}if(a!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(ce(o))return Do(o,i),t()?.setBuiltInControlVisible(o,i),window.dispatchEvent(new CustomEvent(Ot,{detail:{control:o,visible:i}})),i;throw new Error(`setControlVisible: unknown control ${JSON.stringify(o)}; expected one of ${[...zt,...Nt].join(", ")}`)},zoomToLayer:r=>{const o=P(r),i=S.getState().layers.find(a=>a.id===o);if(!i)throw new Error(`No layer with id "${o}"`);return t()?.fitLayer(i),null},listAlgorithms:()=>pe().map(r=>({id:r.id,name:r.name,group:r.group,description:r.description,parameters:r.parameters})),runAlgorithm:async r=>{const o=r.id,i=pe().find(d=>d.id===o);if(!i)throw new Error(`Unknown algorithm "${o}"`);const a=[],s=[],l=he({kind:"algorithm",toolId:i.id,toolName:i.name,engine:"client",parameters:r.params??{}});let m=null;try{const{createDuckDbCapability:d}=await en(async()=>{const{createDuckDbCapability:p}=await import("./duckdb-processing-B2eVYale.js");return{createDuckDbCapability:p}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),c={layers:S.getState().layers,parameters:r.params??{},log:p=>{p.startsWith("Error:")&&(m=p.slice(6).trim()),a.push(p)},fitBounds:p=>t()?.fitBounds(p),addResultLayer:(p,b)=>{if(!b.features.length){a.push(`No features produced for "${p}"`);return}const f=S.getState().addGeoJsonLayer(p,b);l.addOutputLayer(p),s.push(f);const u=S.getState().layers.find(h=>h.id===f);u&&t()?.fitLayer(u)},duckdb:d(),viewportBounds:()=>t()?.readView()?.bbox??null};await ar(i,c)}catch(d){throw l.finish("error",d instanceof Error?d.message:String(d)),d}return m?l.finish("error",m):l.finish("success"),{logs:a,resultLayerIds:s}},listWhiteboxTools:async()=>(await ue()).map(r=>({id:r.id,name:de(r),category:r.category??r.taxonomy_category??"General",description:r.summary??"",parameters:r.params??[]})),runWhiteboxTool:async r=>{const o=String(r.id??""),i=(await ue()).find(c=>c.id===o);if(!i)throw new Error(`Unknown Whitebox tool "${o}"`);const a=r.params??{},s={...a},l={},m=S.getState().layers;for(const c of i.params??[]){const p=ye(c);if(!p.endsWith("_in"))continue;const b=a[c.name],f=(Array.isArray(b)?b:[b]).map(g=>typeof g=="string"?m.find(y=>y.id===g):void 0);if(f.every(g=>!g))continue;if(f.some(g=>!g))throw new Error(`Not every layer supplied for "${c.name}" could be resolved`);const u=f.filter(g=>g!==void 0),h=[];for(const g of u){if(!pr(g,c))throw new Error(`Layer "${g.name}" (${g.type}) cannot be used as ${p} for "${c.name}"`);if(p==="vector_in"){const y=N(g);if(!y)throw new Error(`Layer "${g.name}" has no in-memory GeoJSON for "${c.name}"`);h.push({name:g.name,kind:p,geojson:y})}else{const y=await ur(g,{maxBytes:nr(p==="raster_in"||p==="lidar_in"?p:"file_in"),inputName:c.name});if(!y)throw new Error(`Layer "${g.name}" is not fetchable for "${c.name}"`);h.push({name:g.name,kind:p,bytes:y})}}delete s[c.name],l[c.name]=h.length===1?h[0]:h}const d=he({kind:"whitebox",toolId:i.id,toolName:de(i),engine:"wasm",parameters:a});try{const c=await sr({tool_id:i.id,parameters:s,tool:i,layer_inputs:l,include_pro:!1,tier:"open"});if(c.status!=="succeeded")throw new Error(c.error||c.messages.join(`
`)||`Whitebox tool ${o} failed`);const p=[],b=[];for(const[f,u]of Object.entries(c.outputs)){const h=`${de(i)} ${f.replace(/_/g," ")}`;if(u&&typeof u=="object"&&u.type==="FeatureCollection"){const g=S.getState().addGeoJsonLayer(h,u);p.push(g),d.addOutputLayer(h)}else if(u instanceof Uint8Array){const g=i.params?.find(L=>L.name===f),y=g?ye(g):"";if((y==="file_out"||y==="vector_out")&&!dr(u))b.push(`Output "${f}" (${y}, ${u.length} bytes) is a file, not a map layer; run this tool from Processing to download it.`);else{const L=await Ko(t,u,h,`${i.id}_${f}.tif`);p.push(L),d.addOutputLayer(h)}}}return d.finish("success"),{logs:[...c.messages,...b],resultLayerIds:p}}catch(c){const p=c instanceof Error?c.message:String(c);throw d.finish("error",p),c}},runModelBuilder:async r=>{const o=Wt(r.graph);if(!o)throw new Error("runModelBuilder: graph is invalid");const i=gr(me,await ue()),a=new Map(i.map(f=>[f.key,f])),s=(f,u)=>f&&u?a.get(`${f}:${u}`):void 0;for(const f of o.nodes)if(f.kind==="iterate-features"||f.kind==="iterate-rasters"||f.kind==="collect-results")throw new Error(`runModelBuilder: Iteration nodes ("${f.kind}") are not supported via scripting API execution; run this model in Model Builder to execute iterators.`);const l=Qt(o,s);if(l.length)throw new Error(l.map(f=>f.message).join(`
`));const m=Zt(o);if(!m)throw new Error("The model contains a loop.");const d=new Map;for(const f of o.edges){const u=d.get(f.to)??[];u.push(f),d.set(f.to,u)}const c="__SKIPPED__",p=new Map,b=[];for(const f of m){const u=d.get(f.id)??[];let h=!1,g=!1,y=u.length>0;for(const v of u){const w=p.get(v.from)?.get(v.fromPort);w===c?g=!0:(w!==void 0&&(h=!0),y=!1)}if(f.kind==="conditional-merge"?h&&(y=!1):g&&(y=!0),y){const v=f.kind==="tool"?s(f.provider,f.toolId):void 0,w=ir(f,v),C=new Map;for(const M of w.outputs)C.set(M.id,c);p.set(f.id,C);continue}if(f.kind==="input"){const v=f.layerId??"";if(!S.getState().layers.some(w=>w.id===v))throw new Error(`No layer with id "${v}"`);p.set(f.id,new Map([["out",v]]));continue}if(f.kind==="output"){const v=d.get(f.id)?.[0],w=v?p.get(v.from)?.get(v.fromPort):void 0;if(w===c)continue;if(!w)throw new Error(`No result reached output "${f.name??f.id}"`);f.name?.trim()&&S.getState().updateLayer(w,{name:f.name}),b.push(w);continue}if(f.kind==="conditional-switch"){const v=d.get(f.id)?.find(I=>I.toPort==="input")??d.get(f.id)?.[0],w=v?p.get(v.from)?.get(v.fromPort):or(f);if(!w||w===c){p.set(f.id,new Map([["true",c],["false",c]]));continue}const C=S.getState().layers.find(I=>I.id===w),M=C?.type==="geojson"&&C.geojson;Kt({inputValue:M?{kind:"vector",geojson:C.geojson}:C?{kind:"raster",bytes:new Uint8Array,name:C.name}:void 0,parameters:f.parameters})?p.set(f.id,new Map([["true",w],["false",c]])):p.set(f.id,new Map([["true",c],["false",w]]));continue}if(f.kind==="conditional-merge"){const v=d.get(f.id)?.find(A=>A.toPort==="true"),w=d.get(f.id)?.find(A=>A.toPort==="false"),C=v?p.get(v.from)?.get(v.fromPort):void 0,M=w?p.get(w.from)?.get(w.fromPort):void 0,I=C&&C!==c?C:M&&M!==c?M:void 0;I?p.set(f.id,new Map([["out",I]])):p.set(f.id,new Map([["out",c]]));continue}const L=s(f.provider,f.toolId);if(!L||!f.provider||!f.toolId)throw new Error(`Unknown Model Builder tool "${f.toolId??""}"`);const E={...f.parameters??{}};for(const v of d.get(f.id)??[]){const w=p.get(v.from)?.get(v.fromPort);if(!w)throw new Error(`No result reached "${L.name}"`);E[v.toPort]=w}const k=(await(f.provider==="whitebox"?n.runWhiteboxTool:n.runAlgorithm)({id:f.toolId,params:E}))?.resultLayerIds;if(!Array.isArray(k)||k.length<L.outputs.length)throw new Error(`"${L.name}" did not produce its expected map outputs.`);p.set(f.id,new Map(L.outputs.map((v,w)=>[v.id,String(k[w])])))}return{outputLayerIds:b}},toImage:async()=>{const r=t();if(!r)throw new Error("The map is not ready yet");return xr(await r.captureImage())},toLightweightHtml:async r=>{const{layers:o,projectGeneration:i}=S.getState(),a=await je(o);if(S.getState().projectGeneration!==i)throw new Error("The project changed while the page was being built; export again.");const s=zo(fr(_(t),{layers:a}),r.identify);return Pt(s,typeof r.title=="string"&&r.title.trim()?r.title:s.name,o)}};return n}export{Jn as A,$e as B,ho as C,Tn as D,Mn as E,dn as F,on as G,ze as H,hn as I,nn as K,gn as L,Yn as M,kn as N,Vn as O,pn as P,fn as R,go as S,Xn as T,an as U,je as V,rn as W,vo as _,Wo as a,bo as b,_t as c,wo as d,wt as f,gt as g,mt as h,Ho as i,nt as j,Hn as k,Pt as l,yt as m,Zo as n,Uo as o,ht as p,Fe as q,Ot as r,ce as s,pe as t,At as u,pt as v,mo as w,yo as x,T as y,mn as z};
