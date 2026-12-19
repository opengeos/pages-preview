const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./duckdb-processing-B2eVYale.js","./duckdb-processing-BrzidAym.js","./duckdb-geometry-CgQUom6T.js","./geometry-wkb-C__fTHR_.js","./preload-helper-CpbbYwza.js"])))=>i.map(i=>d[i]);
import{l as N,n as Ut,p as Wt}from"./vector-dataset-store-CP-4Hu8-.js";import{V as Ht,cn as ge,g as Yt,y as qt}from"./project-Bv9K53qC.js";import{I as Xt,R as Jt,i as E,nt as Kt,tt as Zt}from"./store-pYYiD4Nt.js";import{E as Qt,M as er,N as tr,Ni as rr,Qi as he,Qt as nr,Yt as or,fn as ir,j as ar,k as sr,mi as lr,nn as cr,ns as dr}from"./src-Ba2Q7Uvj.js";import"./geo-editor-state-D7euMgMX.js";import{M as ur,t as ye}from"./maplibre-raster-DAyNLk9Z.js";import{en as pr,nn as be,tn as fr}from"./src-CQoHrS-S.js";import{t as mr}from"./binary-output-CVM0TAsG.js";import{t as ve}from"./processing-history-CxUet7Ga.js";import{r as we}from"./whitebox-param-kind-BYeSmsDt.js";import{n as gr,t as hr}from"./whitebox-layer-inputs-C4ET3mgE.js";import{ft as yr,pt as br,s as $}from"./usePlugins-C3siv3Iv.js";import{t as vr}from"./model-tool-catalog-o3DxqoMP.js";import{t as xe}from"./mapbox-style-export-CcmYJaYo.js";import{t as Se}from"./layer-groups-Ck3fLNz_.js";import{o as Le}from"./label-number-format-NE2Oh4ML.js";import{Rt as wr,Vt as xr}from"./headless-DMBbKHaw.js";import{n as Sr,t as Lr}from"./visibility-d8B_QWLO.js";import{i as Er,o as Q,r as Ee}from"./credentials-C51kAMMP.js";import{n as kr}from"./map-capture-Fyvliw1V.js";import{c as w}from"./style-a9OJz1SU.js";import{A as ke,C as Cr,E as Mr,F as Ce,H as Tr,I as Ir,L as Ar,N as Pr,O as Rr,P as Me,T as Te,V as Nr,W as Ie,b as Ae,c as zr,d as Fr,f as ee,g as Or,h as _r,i as $r,j as jr,k as Pe,n as Re,o as Br,q as Vr,r as Gr,t as Dr}from"./vector-color-DnO-v2fx.js";import{_ as Ur,a as Wr,c as Hr,f as Yr,g as Ne,l as qr,o as Xr,p as Jr,u as ze}from"./popup-DgCNiDhr.js";import{T as Kr}from"./sidecar-client-D7TKLnFK.js";import{u as Fe}from"./xyz-url-n_t9NwTU.js";import{t as Zr}from"./colormap-colors-DJv0HxZH.js";import{a as D}from"./i18n-GkG0eaMU.js";import{i as Qr}from"./diagram-DF8FtGuk.js";import{r as en}from"./layer-filters-C4K-BRJY.js";import{n as tn}from"./derived-geometry-BHVn_xNH.js";import{n as rn,t as Oe}from"./csv-CNyXUx9B.js";import{u as nn}from"./maplibre-vector-tXoL8mQC.js";import{t as on}from"./preload-helper-CpbbYwza.js";var _e={"stevens-pink-blue":[["#e8e8e8","#ace4e4","#5ac8c8"],["#dfb0d6","#a5add3","#5698b9"],["#be64ac","#8c62aa","#3b4994"]],"joshua-purple-teal":[["#f3f3f3","#b4d3e1","#509dc2"],["#f3e6b3","#b3b3b3","#376387"],["#f3b300","#b36600","#000000"]],"brown-blue":[["#e8e8e8","#b5c0da","#6c83b5"],["#b8d6be","#90b2b3","#567994"],["#73ae80","#5a9178","#2a5a5b"]],"viridian-gold":[["#f2f2f2","#c8e0c5","#4c9b6b"],["#f0d599","#b3b689","#3b7660"],["#e09f3e","#9e6b2e","#264653"]]},an=[["#e8e8e8","#c8e4e6","#87c9d2","#3ca2b8"],["#e3c4dc","#bcc0d8","#7da3c4","#367ca9"],["#d28bc4","#a985be","#6d6da8","#2f538f"],["#ad4e9f","#8a4696","#583482","#242264"]];function z(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(e==null||typeof e=="boolean")return null;if(typeof e=="string"){if(e.trim()==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}return null}function $e(e,t,n){if(e.length===0)return Array.from({length:t-1},(s,l)=>(l+1)/t);const o=[...e].sort((s,l)=>s-l),r=o[0],i=o[o.length-1];if(r===i)return Array.from({length:t-1},()=>r);const a=[];if(n==="equal-interval"){const s=(i-r)/t;for(let l=1;l<t;l++)a.push(r+s*l);return a}for(let s=1;s<t;s++){const l=s/t*(o.length-1),u=Math.floor(l),p=Math.min(o.length-1,Math.ceil(l)),d=l-u;a.push(o[u]+(o[p]-o[u])*d)}return a}function je(e,t){for(let n=0;n<t.length;n++)if(e<=t[n])return n;return t.length}function sn(e,t){const n=t.gridSize??3,o=t.method??"quantile",r=t.missingColor??"#cbd5e1",i=n===4?an:_e[t.palette??"stevens-pink-blue"],a=[],s=[];for(const L of e){const M=z(L.properties?.[t.xField]),k=z(L.properties?.[t.yField]);M!==null&&a.push(M),k!==null&&s.push(k)}const l=$e(a,n,o),u=$e(s,n,o),p=e.map((L,M)=>{const k=z(L.properties?.[t.xField]),v=z(L.properties?.[t.yField]);if(k===null||v===null)return{index:M,row:-1,col:-1,color:r,valid:!1};const x=je(k,l),C=je(v,u);return{index:M,row:C,col:x,color:i[C][x],valid:!0}}),d=["get",t.xField],f=["get",t.yField],m=L=>["any",...["0","1","2","3","4","5","6","7","8","9"].map(M=>["in",M,L])],b=["any",["all",["==",["typeof",d],"number"],["==",["-",d,d],0]],["all",["==",["typeof",d],"string"],m(d),["==",["to-number",d,0],["to-number",d,1]],["==",["-",["to-number",d,0],["to-number",d,0]],0]]],c=["any",["all",["==",["typeof",f],"number"],["==",["-",f,f],0]],["all",["==",["typeof",f],"string"],m(f),["==",["to-number",f,0],["to-number",f,1]],["==",["-",["to-number",f,0],["to-number",f,0]],0]]],g=["to-number",d,0],h=["to-number",f,0],y=["all",["has",t.xField],["has",t.yField],b,c],S=["case"];for(let L=0;L<n;L++)for(let M=0;M<n;M++){const k=[y];M>0&&k.push([">",g,l[M-1]]),M<n-1&&k.push(["<=",g,l[M]]),L>0&&k.push([">",h,u[L-1]]),L<n-1&&k.push(["<=",h,u[L]]),S.push(["all",...k],i[L][M])}return S.push(r),{gridSize:n,xBreaks:l,yBreaks:u,matrix:i,features:p,colorExpression:S}}function te(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Be(e,t){const n=e.length,o=Math.max(12,Math.min(64,t?.cellSize??24)),r=26,i=n*o,a=i+r+12,s=i+r+12,l=[];for(let d=0;d<n;d++)for(let f=0;f<n;f++){const m=8+(n-1-d)*o,b=r+f*o,c=te(e[d][f]);l.push(`<rect x="${b}" y="${m}" width="${o}" height="${o}" fill="${c}" stroke="#ffffff" stroke-width="0.75" />`)}const u=te(t?.xLabel??"X ->"),p=te(t?.yLabel??"Y ->");return[`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${s}" viewBox="0 0 ${a} ${s}" role="img" aria-label="Bivariate legend">`,...l,`<text x="${r+i/2}" y="${8+i+16}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor">${u}</text>`,`<text x="12" y="${8+i/2}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor" transform="rotate(-90 12 ${8+i/2})">${p}</text>`,"</svg>"].join("")}function ln(e,t,n,o){const r=Math.max(0,Math.min(1,o?.minOpacity??.12)),i=Math.max(r,Math.min(1,o?.maxOpacity??.95)),a=Math.max(0,Math.min(1,o?.missingOpacity??.08));let s=1/0,l=-1/0;for(const p of e){const d=z(p.properties?.[n]);d!==null&&(d<s&&(s=d),d>l&&(l=d))}(!Number.isFinite(s)||!Number.isFinite(l))&&(s=0,l=1);const u=l-s;return e.map((p,d)=>{const f=z(p.properties?.[t]),m=z(p.properties?.[n]);if(m===null)return{index:d,value:f,alphaWeight:null,opacity:a};const b=u>0?Math.max(0,Math.min(1,(m-s)/u)):1;return{index:d,value:f,alphaWeight:m,opacity:r+(i-r)*b}})}function cn(e,t,n){return n.map((o,r)=>{const i=`${e}__stack_${r}_${o.kind}`;switch(o.kind){case"glow":return{id:i,source:t,type:"line",paint:{"line-color":o.color,"line-width":o.width,"line-blur":o.blur,"line-opacity":o.opacity??.45}};case"casing":return{id:i,source:t,type:"line",paint:{"line-color":o.color,"line-width":o.width,"line-opacity":o.opacity??1}};case"stroke":return{id:i,source:t,type:"line",paint:{"line-color":o.color,"line-width":o.width,"line-opacity":o.opacity??1,...o.dasharray&&o.dasharray.length>0?{"line-dasharray":[...o.dasharray]}:{}}};case"fill":return{id:i,source:t,type:"fill",paint:{"fill-color":o.color,"fill-opacity":o.opacity??.85}};case"hatch":return{id:i,source:t,type:"fill",paint:{"fill-pattern":o.patternId,"fill-opacity":o.opacity??.65}}}})}function dn(e,t){const n=Math.max(4,Math.min(64,Math.round(t?.segments??24))),o=t?.curvature??.25,r=t?.minWidth??1,i=Math.max(r,t?.maxWidth??8);let a=1/0,s=-1/0;for(const p of e)Number.isFinite(p.weight)&&(p.weight<a&&(a=p.weight),p.weight>s&&(s=p.weight));(!Number.isFinite(a)||!Number.isFinite(s))&&(a=0,s=1);const l=s-a,u=[];for(let p=0;p<e.length;p++){const d=e[p],[f,m]=d.origin,[b,c]=d.destination;if(!Number.isFinite(f)||!Number.isFinite(m)||!Number.isFinite(b)||!Number.isFinite(c))continue;const g=b-f,h=c-m,y=(f+b)/2,S=(m+c)/2,L=y-h*o,M=Math.max(-90,Math.min(90,S+g*o)),k=[];for(let C=0;C<=n;C++){if(C===0){k.push([f,m]);continue}if(C===n){k.push([b,c]);continue}const I=C/n,A=1-I,_=A*A*f+2*A*I*L+I*I*b,Dt=Math.max(-90,Math.min(90,A*A*m+2*A*I*M+I*I*c));k.push([_,Dt])}const v=Number.isFinite(d.weight)&&l>0?Math.max(0,Math.min(1,(d.weight-a)/l)):.5,x=r+(i-r)*v;u.push({type:"Feature",id:d.id??`flow-${p}`,geometry:{type:"LineString",coordinates:k},properties:{...d.properties??{},weight:d.weight,strokeWidth:x}})}return{type:"FeatureCollection",features:u}}function un(e){return e.map(t=>t.geojson&&Ht(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function Ve(e,t){const n=new Map(t),o=t?e.filter(r=>!t.has(r.id)):e;if(o.length>0)for(const[r,i]of await nn(o))n.set(r,i);return br(e,n)}async function Ge(e){return un(await Ve(e))}var pn=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),De=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]),U="#94a3b8",Ue=6,fn={centroid:"Centroids","bounding-box":"Bounding boxes","convex-hull":"Convex hulls",buffer:"Buffers"};function mn(e,t={}){const n=[];for(const o of[...e].reverse()){if(!o.visible)continue;const r=We(o,t);r.length!==0&&n.push({id:o.id,name:o.name,swatches:r})}return n}function We(e,t={}){if(De.has(e.type))return[];if(Ye(e)){const n=He(e,t),o=u=>{if(!n)return u;const p=u.map(f=>f.label===void 0?{...f,label:e.name}:f),d=n.swatches.map(f=>({...f,label:n.fieldLabel?`${n.label} (${n.fieldLabel}): ${f.label??""}`:n.label}));return[...p,...d]},r=w(e.style,"vectorStyleMode"),i=w(e.style,"vectorStyleStops"),a=Ze(e),s=Ln(e)?Ae(e.style):null,l=s&&et(e)!=="line"?W(e.style)?.marker??void 0:void 0;if((r==="graduated"||r==="categorized")&&Array.isArray(i)&&i.length>0){const u=r==="categorized"?i.slice(0,100).map((m,b)=>b):rt(i.map((m,b)=>b),Math.min(i.length,Ue)),p=u.map(m=>i[m]),d=Qe(Sn(p,r),u),f=w(e.style,"vectorStyleProperty");return s&&r==="graduated"&&s.property===f?o([...En(d,p,s,l),...a]):o([...d,...s?oe(s,tt(d,e.style),l):[],...a])}if(r==="rule-based"){const u=xn(e);if(u.length>0)return o([...u,...s?oe(s,tt(u,e.style),l):[],...a])}return o(s?[...oe(s,w(e.style,"fillColor")||U,l),...a]:[W(e.style)??{color:w(e.style,"fillColor")},...a])}return[{color:U}]}function He(e,t={}){const n=w(e.style,"geometryGenerator"),o=Array.isArray(e.timeFilter)&&e.timeFilter.length>0||Array.isArray(e.embedFilter)&&e.embedFilter.length>0||en(e)!==null||Cr(e.style)!==null,r=Array.isArray(e.metadata.nativeLayerIds)&&e.metadata.nativeLayerIds.length>0,i=e.metadata.sourceKind==="maplibre-gl-vector"&&typeof e.metadata.customLayerType=="string";if(n==="none"||e.type!=="geojson"||!e.geojson||e.metadata.externalDeckLayer===!0||r||i||e.style.extrusionEnabled||o)return null;const a=tn(e.geojson,n,w(e.style,"geometryGeneratorBufferDistance"),w(e.style,"geometryGeneratorBufferProperty"));if(!a||a.features.length===0)return null;const s=t.labels?.[n]??fn[n],l=w(e.style,"geometryGeneratorFillColor")||U;if(n!=="centroid")return{label:s,shape:"square",swatches:[{color:l,label:s}]};const u=zr(e.style);if(!u)return{label:s,shape:"circle",swatches:[{color:l,label:s,size:Math.max(1,w(e.style,"geometryGeneratorCircleRadius"))}]};const p=t.formatValue??H;return{label:s,shape:"circle",fieldLabel:u.property,swatches:[0,.5,1].map(d=>({color:l,label:p(j(u.minValue,u.maxValue,d)),size:j(u.minRadius,u.maxRadius,d)}))}}function Ye(e){return pn.has(e.type)||e.type==="mbtiles"&&e.metadata.tileType!=="raster"&&e.source.type!=="raster"}function W(e){if(w(e,"markerEnabled")!==!0||w(e,"pointRenderer")!=="single")return null;const t=w(e,"markerShape"),n=Ie(w(e,"markerColor"))??"#3b82f6";if(t==="custom"){const o=w(e,"markerSvg").trim();return o?{color:n,marker:{shape:t,color:n,svg:o}}:null}return{color:n,marker:{shape:t,color:n}}}function qe(e,t){return`${e}::${t}`}function gn(e,t){return`${e}::p:${t}`}function Xe(e,t,n){const o=t.label??"";return t.panelRowIndex===void 0||n.customEntries?.[e]?o:re(n.overrides[gn(e,t.panelRowIndex)]?.label,o)}function re(e,t){const n=e?.trim();return n||t}function ne(e){return e!==void 0&&e.trim()!==""}function Je(e,t){if(t.length===0)return e;const n=new Map(e.map(i=>[i.id,i])),o=new Set,r=[];for(const i of t){const a=n.get(i);a&&!o.has(i)&&(r.push(a),o.add(i))}for(const i of e)o.has(i.id)||r.push(i);return r}function hn(e,t){const n=Je(e,t.order),o=[];for(const r of n){const i=t.overrides[r.id];if(i?.hidden)continue;const a=re(i?.label,r.name);if(r.swatches.length<=1){o.push({id:r.id,name:a,swatches:r.swatches});continue}const s=[];r.swatches.forEach((l,u)=>{const p=t.overrides[qe(r.id,u)];if(p?.hidden)return;const d=Xe(r.id,l,t);s.push({color:l.color,label:ne(p?.label)?re(p?.label,d):l.label===void 0&&d===""?void 0:d,marker:l.marker,size:l.size})}),s.length!==0&&o.push({id:r.id,name:a,swatches:s})}return o}function Ke(e,t,n){const o={...e.overrides};return n.label===void 0&&!n.hidden?delete o[t]:o[t]=n,{...e,overrides:o}}function yn(e,t,n,o){const r=e.overrides[t]??{},i=n.trim(),a=i===""||i===o.trim()?void 0:n;return Ke(e,t,{...r,label:a})}function bn(e,t){const n=e.overrides[t]??{},o=!n.hidden;return Ke(e,t,{label:n.label,hidden:o?!0:void 0})}function vn(e,t,n,o){const r=[...t],i=r.indexOf(n);if(i<0)return e;const a=o==="up"?i-1:i+1;return a<0||a>=r.length?e:([r[i],r[a]]=[r[a],r[i]],{...e,order:r})}function wn(e,t){const n=Je(e,t.order),o=[];for(const r of n){const i=t.overrides[r.id],a=r.swatches.length<=1;o.push({key:r.id,layerId:r.id,kind:"entry",color:a?r.swatches[0]?.color:void 0,marker:a?r.swatches[0]?.marker:void 0,defaultLabel:r.name,label:ne(i?.label)?i?.label:r.name,hidden:!!i?.hidden,reorderable:!0}),!a&&r.swatches.forEach((s,l)=>{const u=qe(r.id,l),p=t.overrides[u],d=Xe(r.id,s,t);o.push({key:u,layerId:r.id,kind:"class",color:s.color,marker:s.marker,defaultLabel:d,label:ne(p?.label)?p?.label:d,hidden:!!p?.hidden,reorderable:!1})})}return o}function Ze(e){return!e.geojson||e.type==="deckgl-viz"||e.metadata.externalDeckLayer===!0||w(e.style,"diagramType")==="none"||Qr(e.geojson,e.style)?[]:w(e.style,"diagramFields").filter(t=>t.property!=="").map(t=>({color:t.color,label:t.property}))}function xn(e){const{rules:t,elseRule:n}=Re(e.style),o=rt(t.map((i,a)=>a),Math.min(t.length,Ue)),r=Qe(o.map(i=>({color:t[i].color,label:t[i].label||JSON.stringify(t[i].filter)})),o);return n&&ee(n.color)&&r.push({color:n.color,label:n.label||"Other",panelRowIndex:Math.min(t.length,100)}),r}function Qe(e,t){return e.map((n,o)=>{const r=t[o];return r!==void 0&&r<100?{...n,panelRowIndex:r}:n})}function Sn(e,t){return e.map(n=>({color:n.color,label:n.label?.trim()||(t==="graduated"?`≥ ${H(n.value)}`:H(n.value))}))}function et(e){const t=typeof e.metadata?.geometryType=="string"?e.metadata.geometryType:null;if(t==="point"||t==="line"||t==="polygon")return t;const n=e.geojson?.features;if(!n||n.length===0)return null;for(const o of n.slice(0,200)){const r=o.geometry?.type??"";if(r==="Point"||r==="MultiPoint")return"point";if(r==="LineString"||r==="MultiLineString")return"line";if(r==="Polygon"||r==="MultiPolygon")return"polygon"}return null}function Ln(e){return et(e)!=="polygon"}function j(e,t,n){return e+(t-e)*n}function oe(e,t,n){return[0,.5,1].map(o=>({color:t,label:H(j(e.minValue,e.maxValue,o)),size:j(e.minRadius,e.maxRadius,o),...n?{marker:n}:{}}))}function En(e,t,n,o){return e.map((r,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;if(!Number.isFinite(l))return r;const u=(l-n.minValue)/(n.maxValue-n.minValue);return{...r,size:j(n.minRadius,n.maxRadius,Math.min(1,Math.max(0,u))),...o?{marker:o}:{}}})}function tt(e,t){return e.length>0?e[Math.floor(e.length/2)].color:w(t,"fillColor")||U}function rt(e,t){if(e.length<=t||t<=1)return e.slice(0,t);const n=[];for(let o=0;o<t;o++)n.push(e[Math.round(o*(e.length-1)/(t-1))]);return n}function H(e){return typeof e=="number"?Number.isInteger(e)?String(e):e.toFixed(2):String(e??"")}var kn=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),Cn=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]);function nt(e){return kn.has(e.type)||Cn.has(e.type)?!1:e.type==="mbtiles"?e.metadata.tileType==="raster"||e.source.type==="raster":!0}var Mn="#94a3b8";function Tn(e){return typeof e=="string"?e:null}function ot(e){if(nt(e))return"raster";const t=Tn(e.metadata?.geometryType);if(t==="point")return"circle";if(t==="line")return"line";if(t==="polygon")return"square";const n=e.geojson?.features;if(n&&n.length>0){let r=!1,i=!1,a=!1;for(const s of n.slice(0,500)){const l=s.geometry?.type??"";l.includes("Polygon")?r=!0:l.includes("LineString")?i=!0:l.includes("Point")&&(a=!0)}if(r)return"square";if(i)return"line";if(a)return"circle"}const o=Wt(e);if(o){const r=Ut(o.geometryType);return r==="point"?"circle":r==="line"?"line":"square"}return"square"}function In(e){return{color:We(e)[0]?.color??Mn,shape:ot(e)}}var An=1024,it="viridis";function Pn(e,t,n=An){const o=new Map;for(let r=0;r<e.length;r++){const i=e[r];if(Number.isNaN(i)||t!==null&&i===t)continue;const a=o.get(i);if(a===void 0){if(o.size>=n)return null;o.set(i,1)}else o.set(i,a+1)}return o}function Rn(e){try{const t=new URL(e);return t.pathname+=".aux.xml",t.toString()}catch{return null}}function Nn(e){return e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,"&")}function Y(e,t){return e.match(new RegExp(`<${t}(?:\\s[^>]*)?>[\\s\\S]*?</${t}>`,"g"))??[]}function ie(e,t){const n=new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(e);return n?Nn(n[1]).trim():""}function q(e,t){const n=new RegExp(`^<[^>]*\\b${t}="([^"]*)"`).exec(e);if(!n)return null;const o=Number(n[1]);return Number.isFinite(o)?o:null}var zn=1,Fn=2,On=3,_n=5,$n=6,jn=7,Bn=8,Vn=new Set(["value"]),Gn=new Set(["count","histogram","pixelcount"]),Dn=new Set(["label","name","class_name","classname"]);function Un(e,t=1){const n=Y(e,"PAMRasterBand").find(c=>(q(c,"band")??1)===t)??null;if(!n)return null;const o=Y(n,"GDALRasterAttributeTable")[0];if(!o)return null;let r=null,i=null,a=null,s=null,l=null,u=null;for(const c of Y(o,"FieldDefn")){const g=q(c,"index");if(g===null)continue;const h=Number(ie(c,"Usage")),y=ie(c,"Name").toLowerCase();h===_n||h===On?r??=g:h===zn?i??=g:h===Fn?a??=g:h===$n?s??=g:h===jn?l??=g:h===Bn?u??=g:Vn.has(y)?r??=g:Gn.has(y)?i??=g:Dn.has(y)&&(a??=g)}const p=q(o,"Row0Min"),d=q(o,"BinSize");if(r===null&&!(p!==null&&d!==null&&d>0))return null;const f=(c,g)=>{if(g===null)return null;const h=Number(c[g]);return Number.isFinite(h)?Math.max(0,Math.min(255,Math.round(h))):null},m=c=>(c.match(/<F(?:\s[^>]*)?\/>|<F(?:\s[^>]*)?>[\s\S]*?<\/F>/g)??[]).map(g=>g.endsWith("/>")?"":ie(g,"F")),b=[];for(const[c,g]of Y(o,"Row").entries()){const h=m(g),y=r===null?p+c*d:Number(h[r]);if(!Number.isFinite(y))continue;const S={value:y};if(i!==null){const v=Number(h[i]);Number.isFinite(v)&&v>=0&&(S.count=v)}a!==null&&h[a]&&(S.label=h[a]);const L=f(h,s),M=f(h,l),k=f(h,u);L!==null&&M!==null&&k!==null&&(S.color=Vr({r:L,g:M,b:k})),b.push(S)}return b.length===0?null:b.sort((c,g)=>c.value-g.value)}var Wn=1,Hn=2,Yn=9001,qn=111132,Xn=111320;function Jn(e){const t=Number(e.geoKeys.GTModelTypeGeoKey);if(t===Wn){const n=e.geoKeys.ProjLinearUnitsGeoKey;return n!==void 0&&Number(n)!==Yn?null:Math.abs(e.resX*e.resY)}if(t===Hn){const n=e.height*e.resY/2,o=e.flipY?e.originY+n:e.originY-n;if(!Number.isFinite(o)||Math.abs(o)>90)return null;const r=Xn*Math.cos(o*Math.PI/180);return Math.abs(e.resX*r*e.resY*qn)}return null}function Kn(e,t={}){const n=[...e.keys()].sort((i,a)=>i-a),o=new Map((t.rat??[]).map(i=>[i.value,i])),r=Tr(Nr(it).colors,n.length);return n.map((i,a)=>{const s=o.get(i);return{value:i,count:e.get(i)??0,label:s?.label??String(i),color:s?.color??t.palette?.get(i)??r[a]??"#808080"}})}function at(e){const t=e.metadata.rasterAttributeTable;if(!t||typeof t!="object"||Array.isArray(t))return null;const n=t,o=typeof n.band=="number"&&Number.isInteger(n.band)&&n.band>=1?n.band:null;if(o===null||!Array.isArray(n.rows))return null;const r=[];for(const i of n.rows){if(!i||typeof i!="object"||Array.isArray(i))continue;const a=i;if(typeof a.value!="number"||!Number.isFinite(a.value)||typeof a.count!="number"||!Number.isFinite(a.count)||a.count<0)continue;const s=typeof a.color=="string"?Ie(a.color):null;s&&r.push({value:a.value,count:a.count,label:typeof a.label=="string"?a.label:String(a.value),color:s})}return r.length===0||r.length>1024?null:(r.sort((i,a)=>i.value-a.value),{band:o,rows:r,pixelAreaM2:typeof n.pixelAreaM2=="number"&&Number.isFinite(n.pixelAreaM2)&&n.pixelAreaM2>0?n.pixelAreaM2:null})}function Zn(e){let t=.5;for(let o=1;o<e.length;o++)t=Math.min(t,(e[o]-e[o-1])/2);t>0||(t=.5);const n=[e[0]-t];for(let o=1;o<e.length;o++)n.push((e[o-1]+e[o])/2);return n.push(e[e.length-1]+t),n}function Qn(e){if(e.length===0||e.length>256)return null;let t=e.map(r=>r.value),n=e.map(r=>r.color);e.length===1&&(t=[t[0]-.25,t[0]+.25],n=[n[0],n[0]]);const o=Zn(t);return{symbology:{classified:!0,ramp:it,customColors:n,method:"manual",classCount:t.length,breaks:o},rescale:[[o[0],o[o.length-1]]]}}function eo(e,t){const n=e.reduce((i,a)=>i+a.count,0),o=["value","count","percent"];t!==null&&o.push("area_m2"),o.push("color","label");const r=[o.map(Oe).join(",")];for(const i of e){const a=[i.value,i.count,n>0?(i.count/n*100).toFixed(2):"0.00"];t!==null&&a.push((i.count*t).toFixed(1)),a.push(i.color,rn(i.label)),r.push(a.map(Oe).join(","))}return r.join(`
`)}var F="#94a3b8",to=6,st="custom:";function ro(e,t){return`${e}::p:${t}`}function T(e,t){const n=Math.abs(e),o=Math.round(n/100)/10,r={minimumFractionDigits:1,maximumFractionDigits:1};return o>=1e3?`${(e/1e6).toLocaleString(t,r)}M`:n>=1e4?`${(e/1e3).toLocaleString(t,r)}K`:Number.isInteger(e)?e.toLocaleString(t):e.toLocaleString(t,{maximumFractionDigits:2})}function lt(e,t,n){const o=T(e[t],n);return t>=e.length-1?`≥ ${o}`:`${o} – ${T(e[t+1],n)}`}function ct(e,t){const n=e?.label?.trim();return n||t}function ae(e,t,n){return e+(t-e)*n}function no(e,t,n,o){const r=e.slice(0,100);if(t==="categorized")return r.map(a=>({label:a.label?.trim()||String(a.value??""),color:a.color||F,shape:n}));const i=r.map(a=>Number(a.value));return r.map((a,s)=>({label:a.label?.trim()||lt(i,s,o),color:a.color||F,shape:n}))}function oo(e,t){const{rules:n,elseRule:o}=Re(e.style),r=n.slice(0,100).map(i=>({label:i.label||JSON.stringify(i.filter),color:i.color,shape:t}));return o&&ee(o.color)&&r.push({label:o.label||"Other",color:o.color,shape:t}),r}function se(e){if(!Array.isArray(e)||e.length!==3)return null;const[t,n,o]=e;if(typeof t!="string"||!["<","<=",">",">=","==","!="].includes(t))return null;const r=l=>Array.isArray(l)&&l[0]==="get"&&typeof l[1]=="string"?l[1]:null,i=l=>typeof l=="number"||typeof l=="string"?l:null,a=r(n)??r(o),s=i(o)??i(n);return a===null||s===null?null:{op:r(n)===null?{"<":">","<=":">=",">":"<",">=":"<="}[t]??t:t,property:a,value:s}}function B(e,t){return typeof e=="number"?T(e,t):e}function io(e,t){if(Array.isArray(e)&&e[0]==="all"&&e.length===3){const r=se(e[1]),i=se(e[2]);if(r&&i&&r.property===i.property){const a=r.op.startsWith(">")?r:i.op.startsWith(">")?i:null,s=r.op.startsWith("<")?r:i.op.startsWith("<")?i:null;if(a&&s)return`${B(a.value,t)} – ${B(s.value,t)}`}}const n=se(e);if(!n)return null;const o=B(n.value,t);return n.op==="=="?o:`${{"<":"<","<=":"≤",">":">",">=":"≥","!=":"≠"}[n.op]} ${o}`}function V(e){if(Array.isArray(e)){if(e[0]==="get"&&typeof e[1]=="string")return e[1];for(const t of e){const n=V(t);if(n)return n}}}function dt(e,t,n){if(!Array.isArray(e))return null;const o=ao(e,t,n);if(o)return o;for(const r of e){const i=dt(r,t,n);if(i)return i}return null}function ao(e,t,n){const o=e[0];if(o==="step"&&e.length>=5&&typeof e[2]=="string"){const r=e[2],i=[],a=[];for(let s=3;s+1<e.length;s+=2){const l=e[s],u=e[s+1];if(typeof l!="number"||typeof u!="string")return null;i.push(l),a.push(u)}return{rows:[{label:`< ${T(i[0],n)}`,color:r,shape:t},...a.map((s,l)=>({label:l+1<i.length?`${T(i[l],n)} – ${T(i[l+1],n)}`:`≥ ${T(i[l],n)}`,color:s,shape:t}))].slice(0,100),gradient:null,fieldLabel:V(e[1])}}if(o==="match"&&e.length>=5){const r=[];for(let a=2;a+1<e.length-1;a+=2){const s=e[a],l=e[a+1];if(typeof l!="string")return null;const u=Array.isArray(s)?s.map(p=>B(p,n)).join(", "):B(s,n);r.push({label:u,color:l,shape:t})}const i=e[e.length-1];return r.length===0?null:(typeof i=="string"&&r.push({label:"Other",color:i,shape:t}),{rows:r.slice(0,100),gradient:null,fieldLabel:V(e[1])})}if(o==="case"&&e.length>=4){const r=[];let i;for(let s=1;s+1<e.length;s+=2){const l=e[s],u=e[s+1];if(typeof u!="string")return null;r.push({label:io(l,n)??JSON.stringify(l),color:u,shape:t}),i??=V(l)}const a=e[e.length-1];return r.length===0?null:(typeof a=="string"&&r.push({label:"Other",color:a,shape:t}),{rows:r.slice(0,100),gradient:null,fieldLabel:i})}if(o==="interpolate"&&e.length>=7){const r=[],i=[];for(let a=3;a+1<e.length;a+=2){const s=e[a],l=e[a+1];if(typeof s!="number"||typeof l!="string")return null;r.push(s),i.push(l)}return i.length<2?null:{rows:[],gradient:{colors:i,minLabel:T(r[0],n),maxLabel:T(r[r.length-1],n)},fieldLabel:V(e[2])}}return null}function so(e,t,n){const o=e.trim();if(!o)return null;let r;try{r=JSON.parse(o)}catch{return null}return dt(r,t,n)}function X(e,t,n,o,r,i){const a=n==="line"?"line":"circle";return[0,.5,1].map((s,l)=>({label:T(ae(e.minValue,e.maxValue,s),o),color:t,shape:a,size:ae(e.minRadius,e.maxRadius,s),...i?{marker:i}:{},...l===0&&r?{caption:r}:{}}))}function lo(e,t){const n=(t-e.minValue)/(e.maxValue-e.minValue);return ae(e.minRadius,e.maxRadius,Math.min(1,Math.max(0,n)))}function co(e,t,n,o){return e.map((r,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;return Number.isFinite(l)?{...r,size:lo(n,l),...o?{marker:o}:{}}:r})}function le(e,t){return e.length>0?e[Math.floor(e.length/2)].color:w(t,"fillColor")||F}var uo=["#1f2937","#9ca3af","#f9fafb"];function ut(e,t,n,o){const r=e?.customColors,i=[...r&&r.length>=2?r:o(e?.ramp??t)??uo];return n?i.reverse():i}function pt(e,t){if(e.length===0)return[];if(t<=1)return t===1?[e[0]]:[];if(e.length===1)return Array(t).fill(e[0]);const n=[];for(let o=0;o<t;o++)n.push(e[Math.round(o*(e.length-1)/(t-1))]);return n}var po=new Set(["wms","wmts","xyz","arcgis","mbtiles"]);function ft(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function fo(e){const t=ft(e.metadata.rasterState)?e.metadata.rasterState:{},n=Array.isArray(t.rescale)?t.rescale[0]:null,o=Array.isArray(n)&&n.length===2&&typeof n[0]=="number"&&typeof n[1]=="number"?[n[0],n[1]]:null;return{mode:t.mode==="rgb"?"rgb":t.mode==="index"?"index":"single",colormap:typeof t.colormap=="string"?t.colormap:"",reversed:t.reversed===!0,rescale:o}}function mo(e,t,n){const o=ur(e);if(po.has(e.type)&&!ft(e.metadata.rasterState)&&!o)return{rows:[],gradient:null};const r=fo(e);if(o?.classified){const i=at(e),a=ut(o,r.colormap,r.reversed,n),s=Math.max(1,o.classCount),l=pt(a,s);if(i&&i.rows.length===s)return{rows:i.rows.slice(0,100).map((p,d)=>({label:p.label,color:p.color||l[d]||F,shape:"square"})),gradient:null};const u=o.breaks.slice(0,-1);return{rows:l.slice(0,100).map((p,d)=>({label:d<s-1?lt(u,d,t):`${T(o.breaks[d],t)} – ${T(o.breaks[s],t)}`,color:p,shape:"square"})),gradient:null}}if(r.mode==="single"&&r.colormap!=="palette"||r.mode==="index"){const i=ut(o,r.colormap,r.reversed,n),a=r.rescale??(r.mode==="index"?[-1,1]:null);return{rows:[],gradient:{colors:pt(i,to),minLabel:a?T(a[0],t):null,maxLabel:a?T(a[1],t):null}}}return{rows:[],gradient:null}}function go(e,t,n,o){const r=e.style,i=w(r,"vectorStyleMode"),a=w(r,"vectorStyleStops"),s=Ze(e).map(h=>({label:h.label,color:h.color,shape:"square"})),l=He(e,{labels:o,formatValue:h=>T(h,n)}),u=l?l.swatches.map((h,y)=>({label:l.fieldLabel?h.label??"":l.label,color:h.color,shape:l.shape,...h.size!==void 0?{size:h.size}:{},...y===0&&l.fieldLabel?{caption:`${l.label} · ${l.fieldLabel}`}:{}})):[];if(t==="circle"&&w(r,"pointRenderer")==="heatmap"){const h=Fr(r);return{rows:[...s,...u],gradient:{colors:["rgba(0,0,0,0)",...h],minLabel:null,maxLabel:null},headerSwatch:null}}const p=t==="circle"||t==="line"?Ae(r):null,d=t==="circle"?W(r)?.marker:void 0;if((i==="graduated"||i==="categorized")&&a.length>0){const h=w(r,"vectorStyleProperty"),y=no(a,i,t,n),S=p!==null&&i==="graduated"&&p.property===h;return{rows:[...S&&p?co(y,a,p,d):y,...p&&!S?X(p,le(y,r),t,n,p.property===h?void 0:p.property,d):[],...s,...u],gradient:null,headerSwatch:null,fieldLabel:h||void 0,...i==="graduated"?{classification:{scheme:w(r,"vectorStyleClassificationScheme"),classCount:a.length}}:{}}}if(i==="rule-based"){const h=oo(e,t);if(h.length>0)return{rows:[...h,...p?X(p,le(h,r),t,n,p.property,d):[],...s,...u],gradient:null,headerSwatch:null}}if(i==="expression"){const h=so(w(r,"vectorStyleExpression"),t,n);if(h){const y=[...p?X(p,le(h.rows,r),t,n,p.property===h.fieldLabel?void 0:p.property,d):[],...s,...u];return{rows:[...h.rows,...y],supplementalRows:y,gradient:h.gradient,headerSwatch:null,fieldLabel:h.fieldLabel}}}const f=p?X(p,w(r,"fillColor")||F,t,n,void 0,d):[],m=W(r),b=m?{color:m.color,marker:m.marker}:{color:w(r,"fillColor")||F},c=p?p.property:void 0,g=[...f,...s,...u];return{rows:g,supplementalRows:g,gradient:null,headerSwatch:b,fieldLabel:c}}function mt(e){return e.items.slice(0,100).map(t=>({label:t.label,color:t.color,shape:t.shape??"square",...typeof t.size=="number"&&Number.isFinite(t.size)?{size:t.size}:{}}))}function ho(e){const t=typeof e.opacity=="number"?e.opacity:1,n=Ye(e)?w(e.style,"fillOpacity"):1,o=t*(typeof n=="number"?n:1);return Math.min(1,Math.max(.15,o))}function yo(e,t){if(t.length===0)return e;const n=new Map(e.map(i=>[i.id,i])),o=new Set,r=[];for(const i of t){const a=n.get(i);a&&!o.has(i)&&(r.push(a),o.add(i))}for(const i of e)o.has(i.id)||r.push(i);return r}function gt(e,t,n={}){const{locale:o}=n,r=n.resolveColormapColors??(()=>null),i=t.customEntries??{},a=[];for(const l of[...e].reverse()){if(!l.visible)continue;const u=i[l.id];if(!u&&De.has(l.type))continue;const p=ot(l);let d,f=null,m=null,b,c,g,h=l.name;if(u)d=mt(u),h=u.title?.trim()||l.name;else if(nt(l)){const y=mo(l,o,r);d=y.rows,f=y.gradient,b=y.fieldLabel}else{const y=l.metadata?.bivariateChoropleth,S=y&&Array.isArray(y.matrix)&&(y.matrix.length===3||y.matrix.length===4)&&y.matrix.every(x=>Array.isArray(x)&&x.length===y.matrix.length&&x.every(C=>typeof C=="string"&&C.trim().length>0))?y.matrix:null,L=w(l.style,"vectorStyleExpression"),M=!y||typeof y.expression!="string"||y.expression===L,k=p==="circle"&&w(l.style,"pointRenderer")==="heatmap",v=go(l,p,o,n.geometryGeneratorLabels);if(!k&&w(l.style,"vectorStyleMode")==="expression"&&S&&M){d=v.supplementalRows??[],f=null,m=null;const x=typeof y?.xLabel=="string"&&y.xLabel||typeof y?.xField=="string"&&y.xField||"X",C=typeof y?.yLabel=="string"&&y.yLabel||typeof y?.yField=="string"&&y.yField||"Y";b=`${x} × ${C}`,g=Be(S,{xLabel:x,yLabel:C,cellSize:S.length>=4?18:22})}else d=v.rows,f=v.gradient,m=v.headerSwatch,b=v.fieldLabel,c=v.classification}a.push(ht(l.id,h,p,m,b,d,f,{config:t,custom:!!u,standalone:!1,opacity:u?1:ho(l),classification:c,bivariateLegendSvg:g}))}const s=new Set(e.map(l=>l.id));for(const[l,u]of Object.entries(i))s.has(l)||a.push(ht(l,u.title?.trim()||"Legend","square",null,void 0,mt(u),null,{config:t,custom:!0,standalone:!0,opacity:1}));return yo(a,t.order)}function ht(e,t,n,o,r,i,a,s){const{config:l}=s,u=l.overrides[e];return{id:e,name:ct(u,t),defaultName:t,shape:n,headerSwatch:o,...r?{fieldLabel:r}:{},...s.classification?{classification:s.classification}:{},...s.bivariateLegendSvg?{bivariateLegendSvg:s.bivariateLegendSvg}:{},rows:i.map((p,d)=>{const f=ro(e,d),m=l.overrides[f];return{key:f,...p.caption?{caption:p.caption}:{},label:ct(m,p.label),defaultLabel:p.label,color:p.color,shape:p.shape,...p.marker?{marker:p.marker}:{},...p.size!==void 0?{size:p.size}:{},hidden:!!m?.hidden}}),gradient:a,opacity:s.opacity,custom:s.custom,standalone:s.standalone,hidden:!!u?.hidden}}function bo(e,t,n){return{...e,customEntries:{...e.customEntries,[t]:n}}}function vo(e,t){const n={...e.customEntries};delete n[t];const o={},r=`${t}::`;for(const[a,s]of Object.entries(e.overrides))a===t||a.startsWith(r)||(o[a]=s);const i={...e,overrides:o,order:e.order.filter(a=>a!==t),customEntries:n};return Object.keys(n).length===0&&delete i.customEntries,i}function wo(e,t){const n={title:t,entries:e.filter(o=>!o.hidden).map(o=>({title:o.name,...o.fieldLabel?{field:o.fieldLabel}:{},...o.headerSwatch?{color:o.headerSwatch.color,shape:o.shape}:{},items:o.rows.filter(r=>!r.hidden).map(r=>({label:r.label,color:r.color,shape:r.shape,...r.size!==void 0?{size:r.size}:{}})),...o.gradient?{gradient:{colors:o.gradient.colors,...o.gradient.minLabel!==null?{min:o.gradient.minLabel}:{},...o.gradient.maxLabel!==null?{max:o.gradient.maxLabel}:{}}}:{},...o.bivariateLegendSvg?{bivariateLegendSvg:o.bivariateLegendSvg}:{}}))};return JSON.stringify(n,null,2)}function xo(e){const t=e.trim();if(!t)return null;if(t.startsWith("{"))try{const o=JSON.parse(t);if(!o||typeof o!="object"||Array.isArray(o))return null;const r=[];for(const[i,a]of Object.entries(o)){if(typeof a!="string"||!i.trim()||!a.trim())return null;r.push({label:i,color:a.trim()})}return r.length>0?r:null}catch{return null}const n=[];for(const o of t.split(/\r?\n/)){const r=o.trim();if(!r)continue;const i=r.lastIndexOf(":"),a=r.lastIndexOf(","),s=i>=0?i:a;if(s<=0||s===r.length-1)return null;const l=r.slice(0,s).trim(),u=r.slice(s+1).trim();if(!l||!u)return null;n.push({label:l,color:u})}return n.length>0?n:null}function So(e){const t=new Set(Object.keys(e.customEntries??{}));let n=1;for(;t.has(`${st}${n}`);)n+=1;return`${st}${n}`}var yt="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",bt="__story_start__",vt="__story_end__";function Lo(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var wt={center:[0,20],zoom:.6,pitch:0,bearing:0},xt={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function Eo(e){const{storymap:t,basemapStyleUrl:n,projection:o="globe",layers:r,navToggleLabel:i="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const a=new Map;for(const c of t.chapters[0].onChapterEnter)a.set(c.layerId,c.opacity);const s=e.markerImages??{},l=[],u={},p={zoom:t.chapters[0].location.zoom,locale:Le()};for(const c of Lt(t,r)){if(c.capabilities?.export===!1)continue;const g=St({...c,source:Ee(c.source),metadata:Ee(c.metadata),...c.sourcePath!==void 0?{sourcePath:Q(c.sourcePath)}:{}}),h=Ct(g,s[g.id]);if(!h)continue;const y=Et(g,p);y&&(u[g.id]=y,h.source.generateId=!0),l.push({id:g.id,source:h.source,layerSpec:h.layerSpec,...h.labelSpec?{labelSpec:h.labelSpec}:{},layerOpacity:g.visible?g.opacity:0,chapterZeroOpacity:a.get(g.id)})}const d=new Set(l.map(c=>c.id)),f={};for(const c of l){const g=s[c.id];c.layerSpec.type==="symbol"&&g&&(f[ce(c.id)]={url:g.dataUrl,pixelRatio:g.pixelRatio})}const m=l.some(c=>typeof c.source.url=="string"&&c.source.url.startsWith("cog://")),b=c=>c.filter(g=>d.has(g.layerId)).map(g=>({layer:g.layerId,opacity:g.opacity,...g.duration!==void 0?{duration:g.duration}:{}}));return zo({style:n?Q(n):xt,projection:o,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:yt,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:wt,startStepId:bt,endStepId:vt,navToggleLabel:i,labelLayerSuffix:de,fadeBase:Mo(l),labelGlyphs:kt,markerImages:f,popups:u,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:Fe(t.footer),chapters:t.chapters.map(c=>({id:c.id,alignment:c.alignment,hidden:c.hidden,title:c.title,image:c.image?Q(c.image):"",description:Fe(c.description),location:{center:c.location.center,zoom:c.location.zoom,pitch:c.location.pitch,bearing:c.location.bearing},mapAnimation:c.mapAnimation,rotateAnimation:c.rotateAnimation,callback:"",onChapterEnter:b(c.onChapterEnter),onChapterExit:b(c.onChapterExit)}))},l.map(c=>{const g=`${c.id}-source`,h={...c.layerSpec,id:c.id,source:g,paint:G(c.layerSpec.paint,J(c.layerSpec.type),c)},y=[`    map.addSource(${P(g)}, ${P(c.source)});`,`    map.addLayer(${P(h)});`];if(c.labelSpec){const S={...c.labelSpec,id:`${c.id}${de}`,source:g,paint:G(c.labelSpec.paint,["text-opacity"],c)};y.push(`    addLabelLayer(${P(S)});`)}return y.join(`
`)}).join(`
`),m)}function St(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(o=>o==="excluded"))return e;const t=N(e);if(!t)return e;const n=Lr(t,e.fieldVisibility);return n===e.geojson?e:{...e,geojson:n,datasetId:void 0,geoarrow:void 0}}function Lt(e,t){const n=new Set;for(const o of e.chapters){for(const r of o.onChapterEnter)n.add(r.layerId);for(const r of o.onChapterExit)n.add(r.layerId)}return t.filter(o=>o.visible||n.has(o.id))}function ce(e){return`geolibre-story-marker-${e}`}function ko(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&ze(e.value,!0)||e.kind==="auto"&&Xr(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&ze(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function Et(e,t){const{popup:n,geojson:o}=e;if(e.type!=="geojson"||!o||!n)return null;const r=Hr(n),i=qr(n);if(!r&&!i)return null;const a=e.fieldVisibility;return o.features.map(s=>{const l=s.properties??{},u={feature:s,fieldVisibility:a,zoom:t.zoom},{locale:p}=t,d={};if(r){d.t=Ur(e.name,l,n,u);const f=Jr(l,n,u);f!==null?d.b=f:d.r=Ne(l,{popup:n,fieldVisibility:a,locale:p}).filter(m=>!(m.kind==="auto"&&Wr(m.value))).map(ko)}if(i){const f=Ne(l,{popup:n,fieldVisibility:a,hover:!0,locale:p}),m=Yr(l,n,u);(f.length>0||m!==null)&&(d.ht=m??e.name,d.hr=f.map(b=>({l:b.label,k:"text",v:b.text})))}return d})}function P(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var de="::label",kt="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function G(e,t,n){const o={...e},r=n.chapterZeroOpacity??n.layerOpacity;for(const i of t)o[i]=Co(o[i],r);return o}function Co(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:Or(e,n=>typeof n=="number"?n*t:["*",n,t])}function Mo(e){const t={},n=(o,r,i)=>{const a={};for(const s of i){const l=r?.[s];l!==void 0&&(a[s]=l)}Object.keys(a).length>0&&(t[o]=a)};for(const o of e)n(o.id,o.layerSpec.paint,J(o.layerSpec.type)),o.labelSpec&&n(`${o.id}${de}`,o.labelSpec.paint,["text-opacity"]);return t}function To(e){const t=Ce(e),n=ke(e);if(n>=1||typeof t!="string"||!ee(t))return t;const o=t.trim().slice(1),[r,i,a]=[0,2,4].map(s=>Number.parseInt(o.slice(s,s+2),16));return`rgba(${r}, ${i}, ${a}, ${n})`}function J(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function Ct(e,t){if(e.type==="geojson"){const o=N(e);if(o){const r=e.geojson?e:{...e,geojson:o},i=Ro(r,t);if(!i)return null;const a=No(r);return{source:{type:"geojson",data:o},layerSpec:i,...a?{labelSpec:a}:{}}}}const n=Io(e)??Ao(e);return n?{source:n,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":w(e.style,"rasterBrightnessMin"),"raster-brightness-max":w(e.style,"rasterBrightnessMax"),"raster-saturation":w(e.style,"rasterSaturation"),"raster-contrast":w(e.style,"rasterContrast"),"raster-hue-rotate":w(e.style,"rasterHueRotate")}}}:null}function Io(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),n=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let o=n,r=e.source.scheme==="tms"?"tms":"xyz";if(n.length>0)try{const s=Kt(e,n);o=s.tiles,r=s.scheme}catch(s){if(!Zt(s))throw s;return null}const i=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(o.length===0&&!i)return null;const a={type:"raster",...o.length>0?{tiles:o}:{url:i},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(a.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(a.maxzoom=e.source.maxzoom),r==="tms"&&(a.scheme="tms"),typeof e.source.attribution=="string"&&(a.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(a.bounds=e.source.bounds),a}function Ao(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(n=>typeof n=="string"&&/^https?:\/\//i.test(n.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function Po(e){const t={polygon:0,line:0,point:0};for(const o of e.features){const r=Mt(o.geometry);r&&t[r]++}let n=null;for(const o of["polygon","line","point"])t[o]>0&&(n===null||t[o]>t[n])&&(n=o);return n}function Mt(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const n=Mt(t);if(n)return n}return null;default:return null}}function Ro(e,t){if(!e.geojson)return null;const n=Po(e.geojson);if(!n)return null;if(n==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":$r(e.style),"fill-extrusion-opacity":w(e.style,"extrusionOpacity"),"fill-extrusion-height":Br(e.style),"fill-extrusion-base":Gr(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":Pr(e.style),"fill-opacity":Me(e.style,Te(e.style,"fill-opacity",w(e.style,"fillOpacity"))),...ke(e.style)>0?{"fill-outline-color":To(e.style)}:{}}};if(n==="line"){const o=Rr(e.style);return{type:"line",paint:{"line-color":Ce(e.style),"line-width":_r(e.style),"line-opacity":Pe(e.style),...o?{"line-dasharray":o}:{},"line-blur":Mr(e.style)}}}return t&&w(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":ce(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":jr(e.style),"circle-radius":Dr(e.style),"circle-stroke-color":Ir(e.style),"circle-stroke-width":Ar(e.style,w(e.style,"strokeWidth")),"circle-opacity":Me(e.style,Te(e.style,"marker-opacity",w(e.style,"fillOpacity"))),"circle-stroke-opacity":Pe(e.style)}}}function No(e){if(!e.style.labels?.enabled)return null;const{style:t}=xe({...e,opacity:1,visible:!0},e.geojson??null),n=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!n)return null;const{id:o,source:r,...i}=n,a={...i.layout};return delete a["text-font"],delete a.visibility,{...i,layout:a}}var Tt="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",It=`        // Labels borrow a font the basemap style already serves glyphs for (as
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
`,At=`        // Feature popups and hover tooltips, from content resolved at export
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
`,Pt=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function zo(e,t,n){const o=n?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${Tt}' crossorigin='anonymous'><\/script>`:"",r=P(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${Rt(String(e.title||"Story Map"))}</title>
    <meta name='viewport' content='initial-scale=1,maximum-scale=1,user-scalable=no' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />
    <script src="https://unpkg.com/scrollama@3.2.0/build/scrollama.js" integrity="sha384-cQr5Cx9W8UDNyE09swPH4QMork1pq5sHUzY32DbxJ/WpWFSpr2MG8FGs/3pMjp2S" crossorigin="anonymous"><\/script>${o}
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
${Pt}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
    </style>
</head>

<body>
    <div id="map"></div>
    <div id="story"></div>

    <script>
        var config = ${r};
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
${It}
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

${At}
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
`}function Rt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Fo="::label";function Nt(e,t=[]){return Se(e,t).filter(n=>n.visible)}function Oo(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function _o(e,t){const n=new Map(t.map(i=>[i.id,i]));let o=!1;const r=e.layers.map(i=>{if(i.type!=="geojson"||N(i,{cache:!0}))return i;const a=i.metadata?.embeddedGeoJSON,s=Oo(a)?a:N(n.get(i.id));return s?(o=!0,{...i,geojson:s}):i});return o?{...e,layers:r}:e}function $o(e,t){const n=qt({identify:t})?.identify;return n===void 0?e:{...e,interaction:{...e.interaction,identify:n}}}function jo(e,t,n){return e.filter(o=>!o.hidden&&(o.standalone||t.has(o.id))).map(o=>({name:o.name,shape:o.shape,color:o.rows.length===0&&!o.gradient?o.headerSwatch?.color??null:null,...o.fieldLabel?{caption:o.fieldLabel}:{},rows:o.rows.filter(r=>!r.hidden).map(r=>({label:r.label,color:r.color,shape:r.shape,...r.size!==void 0?{size:r.size}:{}})),gradient:o.gradient?{colors:o.gradient.colors,min:o.gradient.minLabel??n.low,max:o.gradient.maxLabel??n.high}:null,opacity:o.opacity}))}function Bo(e){const t=Er(Sr(e.project)),n=e.markerImages??{},o=t.mapView,r={zoom:o.zoom,locale:Le()},i=[],a=[],s={},l={},u={},p=[];let d=!1;const f=new Set;for(const b of Nt(t.layers,t.layerGroups??[])){const c=St(b),g=Ct(c,n[c.id]);if(!g){i.push(c.name);continue}f.add(c.id);const h=Et(Go(c,t.interaction?.identify),r);h&&(s[c.id]=h,g.source.generateId=!0),typeof g.source.url=="string"&&g.source.url.startsWith("cog://")&&(d=!0);const y=n[c.id];g.layerSpec.type==="symbol"&&y&&(u[ce(c.id)]={url:y.dataUrl,pixelRatio:y.pixelRatio});const S={layerOpacity:c.opacity},L=`${c.id}-source`;p.push(`            map.addSource(${P(L)}, ${P(g.source)});`);const M=Vo(c,g,y);if(M.unclustered&&a.push(c.name),M.specs.forEach((k,v)=>{const x=v===0?c.id:`${c.id}::${k.type}`;v>0&&h&&(l[x]=c.id);const C={...k,id:x,source:L};p.push(`            addProjectLayer(${P(C)}, ${P(c.beforeId??null)});`)}),g.labelSpec){const k={...g.labelSpec,id:`${c.id}${Fo}`,source:L,paint:G(g.labelSpec.paint,["text-opacity"],S)};p.push(`            addLabelLayer(${P(k)});`)}}const m=t.preferences?.map?.projection??"globe";return{html:Ho({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:xt,projection:m,view:{center:o.center,zoom:o.zoom,bearing:o.bearing,pitch:o.pitch},labelGlyphs:kt,markerImages:u,popups:s,popupLayers:l,legend:Do(e.legend,f)},p.join(`
`),{title:e.title,lang:e.lang,usesCog:d}),skippedLayers:i,unclusteredLayers:a}}function Vo(e,t,n){const o={layerOpacity:e.opacity},r=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!r)return{specs:[{...t.layerSpec,...Uo(e),paint:G(t.layerSpec.paint,J(t.layerSpec.type),o)}],unclustered:!1};const{style:i}=xe({...e,visible:!0},r),a=[];for(const s of i.layers){const{id:l,source:u,layout:p,...d}=s,{visibility:f,...m}=p??{};if(!(d.type==="symbol"&&m["text-field"]!==void 0)){if(d.type==="circle"&&t.layerSpec.type==="symbol"&&n){a.push({...t.layerSpec,...d.minzoom!==void 0?{minzoom:d.minzoom}:{},...d.maxzoom!==void 0?{maxzoom:d.maxzoom}:{},...d.filter!==void 0?{filter:d.filter}:{},paint:G(t.layerSpec.paint,J("symbol"),o)});continue}a.push(Object.keys(m).length>0?{...d,layout:m}:d)}}return{specs:a,unclustered:w(e.style,"pointRenderer")==="cluster"&&a.length>0&&a.every(s=>s.type==="circle"||s.type==="symbol")}}function Go(e,t){const n=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),o=e.popup??{};return{...e,popup:n?o:{...o,click:!1}}}function Do(e,t){if(!e)return null;const n=jo(e.entries,t,e);return n.length>0?{title:e.title,entries:n}:null}function Uo(e){const t=(i,a)=>Number.isFinite(i)?Math.min(24,Math.max(0,i)):a,n=t(w(e.style,"minZoom"),0),o=t(w(e.style,"maxZoom"),24),r={};return Math.min(n,o)>0&&(r.minzoom=Math.min(n,o)),Math.max(n,o)<24&&(r.maxzoom=Math.max(n,o)),r}function Wo(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function Ho(e,t,n){const o=n.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${Tt}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${Wo(n.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${Rt(n.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${o}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${Pt}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
        var config = ${P(e,4)};
    <\/script>
    <script>
${It}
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
${At}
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
`}async function zt(e){const t={};return await Promise.all(e.map(async n=>{if(!(n.type!=="geojson"||!w(n.style,"markerEnabled")))try{const o=await xr(n.style);if(!o)return;t[n.id]={dataUrl:o.canvas.toDataURL("image/png"),pixelRatio:o.pixelRatio,iconSize:wr(n.style)}}catch{}})),t}async function Ft(e,t,n=E.getState().layers){const o=_o(e,n),r=o.layerGroups??[],i=gt(Se(o.layers,r),o.legend??ge,{locale:D.language,resolveColormapColors:Zr});return Bo({project:o,title:t,lang:D.language,markerImages:await zt(Nt(o.layers,r)),legend:{title:o.legend?.title||ge.title,entries:i,low:D.t("legendPanel.low"),high:D.t("legendPanel.high")}})}var Ot=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],_t=["bookmark","search","measure","minimap","print"],$t="geolibre-script-map-control",K=new Map;function Yo(e,t){K.set(e,t)}function qo(){return[...K]}function Xo(e){ue(e)&&K.delete(e)}function Jo(){K.clear()}function ue(e){return Ot.includes(e)}function jt(e){return _t.includes(e)}function Ko(e){const t=E.getState();if(e==null)return t.setIdentifyLayer(null),null;const n=Array.isArray(e)?e:[e];if(n.length===0||n.some(r=>typeof r!="string"||!r))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(Xt),"all";const o=n.find(r=>!t.layers.some(i=>i.id===r));if(o!==void 0)throw new Error(`No layer with id "${o}"`);return t.setIdentifyState(Jt(n,t.layers.map(r=>r.id))),Bt()}function Bt(){const{identifyLayerId:e,identifyLayerIds:t}=E.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function Zo(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;return Object.keys(t).length>0?t:null}function Vt(e,t){if(typeof t!="string"||!/^https?:\/\//i.test(t))throw new Error(`${e}: url must be an http(s) URL string`);return t}function Qo(e){let t;try{t=atob(e)}catch{throw new Error("addRasterBytes: data is not valid base64")}return Uint8Array.from(t,n=>n.charCodeAt(0))}function Gt(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,n={};typeof t.bands=="string"&&(n.bands=t.bands),typeof t.colormap=="string"&&(n.colormap=t.colormap),typeof t.zoomTo=="boolean"&&(n.zoomTo=t.zoomTo),typeof t.beforeLayerId=="string"&&(n.beforeLayerId=t.beforeLayerId),(t.engine==="auto"||t.engine==="maplibre-gl-raster"||t.engine==="cog-tiler-wasm"||t.engine==="titiler")&&(n.engine=t.engine);for(const o of["rescaleMin","rescaleMax","nodata","opacity"]){const r=t[o];typeof r=="number"&&Number.isFinite(r)&&(n[o]=r)}return n}function ei(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,n={};typeof t.attribution=="string"&&(n.attribution=t.attribution),typeof t.visible=="boolean"&&(n.visible=t.visible),(t.scheme==="xyz"||t.scheme==="tms")&&(n.scheme=t.scheme),typeof t.beforeLayerId=="string"&&(n.beforeLayerId=t.beforeLayerId),t.metadata&&typeof t.metadata=="object"&&!Array.isArray(t.metadata)&&(n.metadata=t.metadata);for(const r of["tileSize","minzoom","maxzoom","opacity"]){const i=t[r];typeof i=="number"&&Number.isFinite(i)&&(n[r]=i)}const o=t.bounds;return Array.isArray(o)&&o.length===4&&o.every(r=>typeof r=="number"&&Number.isFinite(r))&&(n.bounds=o),n}function O(e){return{get current(){return e()}}}function ti(e,t,n,o){const r=new File([t],o,{type:"image/tiff"});return ye($(O(e)),r,{name:n})}function pe(e){return e.display_name||e.id.replace(/_/g," ")}async function fe(){const[e,t]=await Promise.allSettled([Kr(),or()]);e.status==="rejected"&&console.warn("[GeoLibre] Could not load Whitebox catalog snapshot:",e.reason),t.status==="rejected"&&console.warn("[GeoLibre] Could not enumerate WASM tool manifests:",t.reason);const n=e.status==="fulfilled"?e.value.filter(r=>!r.locked):[],o=t.status==="fulfilled"?t.value:[];return nr(n,o)}function me(){return[...dr,...he,...rr]}function R(e){const t=e.layerId;if(typeof t!="string"||!t)throw new Error("layerId must be a non-empty string");return t}function Z(e){if(!e||typeof e!="object")return null;const t=e;if(t.type==="FeatureCollection"&&Array.isArray(t.features))return t.features.length>0?Z(t.features[0]):null;if(t.type==="Feature")return Z(t.geometry);if(t.type==="Point"&&Array.isArray(t.coordinates)&&t.coordinates.length>=2&&Number.isFinite(t.coordinates[0])&&Number.isFinite(t.coordinates[1]))return{type:"Point",coordinates:[Number(t.coordinates[0]),Number(t.coordinates[1])]};if(t.type==="Polygon"&&Array.isArray(t.coordinates)&&t.coordinates.length>0){for(const n of t.coordinates){if(!Array.isArray(n)||n.length<4||!n.every(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1])&&Math.abs(r[0])<=180&&Math.abs(r[1])<=90))return null;const o=n.at(-1);if(n[0][0]!==o[0]||n[0][1]!==o[1])return null}return t}if(t.type==="MultiPolygon"&&Array.isArray(t.coordinates)&&t.coordinates.length>0){const n=t.coordinates[0];if(Array.isArray(n)&&n.length>0)return Z({type:"Polygon",coordinates:n})}return null}function ri(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const i of e.coordinates){if(!Array.isArray(i)||i.length<4)return null;for(const a of i){if(!Array.isArray(a))return null;const[s,l]=a;if(!Number.isFinite(s)||!Number.isFinite(l))return null;s<t&&(t=s),l<n&&(n=l),s>o&&(o=s),l>r&&(r=l)}}return!Number.isFinite(t)||!Number.isFinite(n)?null:be([t,n,o,r])}function ni(e){const{getController:t}=e;let n=null;const o={getView:()=>t()?.readView()??null,getCenter:()=>t()?.readView().center??null,getBounds:()=>t()?.readView().bbox??null,flyTo:r=>(t()?.flyTo(r),null),fitBounds:r=>(t()?.fitBounds(r.bounds),null),setView:r=>(E.getState().setMapView(r),null),focusLocation:r=>{if(r.clear===!0)return n?.(),n=null,{cleared:!0};const i=t();let a=typeof r.lat=="number"&&Number.isFinite(r.lat)?r.lat:null,s=typeof r.lon=="number"&&Number.isFinite(r.lon)?r.lon:null,l=be(r.bbox);const u=Z(r.geojson),p=typeof r.label=="string"?r.label:void 0;if(u?.type==="Polygon"){const d=ri(u);if(!d)throw new Error("Invalid focusLocation polygon");l??=d}if(u?.type==="Point"?[s,a]=u.coordinates:l&&(a===null||s===null)&&([s,a]=pr(l)),a===null||s===null||Math.abs(a)>90||Math.abs(s)>180)throw new Error("focusLocation requires valid coordinates, bbox, or geojson");return n?.(),n=fr(i,[s,a],l,u?.type==="Polygon"?u:void 0,typeof r.zoom=="number"?r.zoom:void 0,13,typeof r.pitch=="number"?r.pitch:void 0),{focused:!0,...p?{label:p}:{},center:[s,a],...l?{bbox:l}:{}}},identify:r=>{const i=r.lngLat,a=typeof r.layerId=="string"?r.layerId:void 0;return t()?.identifyFeatures(i,a)??[]},getLayerFeatures:r=>{const i=R(r),a=E.getState().layers.find(s=>s.id===i);if(!a)throw new Error(`No layer with id "${i}"`);return N(a)?.features??[]},getSelectedFeatures:()=>{const r=E.getState(),{selectedLayerId:i,selectedFeatureId:a}=r;if(!i||!a)return[];const s=r.layers.find(u=>u.id===i),l=(N(s)?.features??[]).find((u,p)=>String(u.id??p)===a);return l?[l]:[]},getDrawnFeatures:()=>{const r=[];for(const i of E.getState().layers)i.metadata.sourceKind==="geoeditor-sketches"&&r.push(...i.geojson?.features??[]);return r},listLayers:()=>E.getState().layers.map(r=>({id:r.id,name:r.name,type:r.type,visible:r.visible,opacity:r.opacity})),addGeoJsonLayer:r=>{const i=String(r.name??"GeoJSON"),a=r.geojson,s=E.getState().addGeoJsonLayer(i,a),l=Zo(r.style);return l&&E.getState().setLayerStyle(s,l),s},addTileLayer:r=>{const i=Vt("addTileLayer",r.url),a=$(O(t));if(!a.addTileLayer)throw new Error("addTileLayer: not available in this app");return a.addTileLayer(String(r.name??"Tile layer"),i,ei(r.options))},addCogLayer:async r=>{const i=Vt("addCogLayer",r.url),a=$(O(t));if(!a.addCogLayer)throw new Error("addCogLayer: not available in this app");return a.addCogLayer(String(r.name??"COG"),i,Gt(r.options))},addRasterBytes:async r=>{if(typeof r.data!="string"||!r.data)throw new Error("addRasterBytes: data must be a base64-encoded GeoTIFF");const i=String(r.name??"Raster"),a=new File([Qo(r.data)],`${i}.tif`,{type:"image/tiff"}),{colormap:s,rescaleMin:l,rescaleMax:u,nodata:p,opacity:d,beforeLayerId:f,zoomTo:m}=Gt(r.options);return ye($(O(t)),a,{name:i,...f?{beforeId:f}:{},...m!==void 0?{zoomTo:m}:{},state:{...s!==void 0?{colormap:s}:{},...l!==void 0&&u!==void 0?{rescale:[[l,u]]}:{},...p!==void 0?{nodata:p}:{},...d!==void 0?{opacity:d}:{}}})},removeLayer:r=>(E.getState().removeLayer(R(r)),null),setVisibility:r=>(E.getState().setLayerVisibility(R(r),!!r.visible),null),setOpacity:r=>{const i=R(r),a=Number(r.opacity);if(!Number.isFinite(a))throw new Error("setOpacity: opacity must be a finite number");return E.getState().setLayerOpacity(i,Math.min(1,Math.max(0,a))),null},setStyle:r=>(E.getState().setLayerStyle(R(r),r.style),null),setLabels:r=>{const i=R(r),a=E.getState().layers.find(u=>u.id===i);if(!a)throw new Error(`No layer with id "${i}"`);const s=r.labels;if(!s||typeof s!="object"||Array.isArray(s))throw new Error("setLabels: labels must be an object");const l={...a.style.labels,...s};if(typeof l.minZoom=="number"&&typeof l.maxZoom=="number"&&l.minZoom>l.maxZoom)throw new Error(`setLabels: merged minZoom (${l.minZoom}) must be <= maxZoom (${l.maxZoom})`);return E.getState().setLayerStyle(i,{labels:l}),l},setFilter:r=>{const i=R(r);if(!E.getState().layers.find(s=>s.id===i))throw new Error(`No layer with id "${i}"`);let a=r.expression;if(typeof a=="string"){const s=a.trim();if(!s)a=null;else try{a=JSON.parse(s)}catch{throw new Error("setFilter: expression string is not valid JSON")}}if(a==null)return E.getState().setLayerFilterExpression(i,null),null;if(!Array.isArray(a))throw new Error("setFilter: expression must be a MapLibre expression array or null");if(a.length===0)return E.getState().setLayerFilterExpression(i,null),null;if(typeof a[0]!="string"||!a[0].trim())throw new Error("setFilter: expression must start with an operator string");return E.getState().setLayerFilterExpression(i,a),a},setRenderer:r=>{const i=r.renderer;if(i!=="maplibre"&&i!=="cesium"&&i!=="mapbox"&&i!=="arcgis")throw new Error(`setRenderer: renderer must be "maplibre", "cesium", "mapbox", or "arcgis", got ${JSON.stringify(i)}`);return E.getState().setPrimaryRenderer(i),i},setBasemap:r=>{const i=r.url;if(typeof i!="string"||!/^https?:\/\//i.test(i)&&!i.startsWith("/"))throw new Error("setBasemap: url must be an http(s) or root-relative URL string");return E.getState().setBasemapStyleUrl(i),null},setIdentify:r=>Ko(r.layerId),getIdentify:()=>Bt(),setControlVisible:r=>{const i=r.control,a=!!r.visible,s=r.options;if(s!==void 0&&(s===null||typeof s!="object"||Array.isArray(s)))throw new Error("setControlVisible: options must be an object");if(jt(i)){const l=$(O(t));return a?s===void 0?l.openControlPanel(i):l.openControlPanel(i,s):l.closeControlPanel(i),a}if(s!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(ue(i))return Yo(i,a),t()?.setBuiltInControlVisible(i,a),window.dispatchEvent(new CustomEvent($t,{detail:{control:i,visible:a}})),a;throw new Error(`setControlVisible: unknown control ${JSON.stringify(i)}; expected one of ${[..._t,...Ot].join(", ")}`)},zoomToLayer:r=>{const i=R(r),a=E.getState().layers.find(s=>s.id===i);if(!a)throw new Error(`No layer with id "${i}"`);return t()?.fitLayer(a),null},listAlgorithms:()=>me().map(r=>({id:r.id,name:r.name,group:r.group,description:r.description,parameters:r.parameters})),runAlgorithm:async r=>{const i=r.id,a=me().find(d=>d.id===i);if(!a)throw new Error(`Unknown algorithm "${i}"`);const s=[],l=[],u=ve({kind:"algorithm",toolId:a.id,toolName:a.name,engine:"client",parameters:r.params??{}});let p=null;try{const{createDuckDbCapability:d}=await on(async()=>{const{createDuckDbCapability:m}=await import("./duckdb-processing-B2eVYale.js");return{createDuckDbCapability:m}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),f={layers:E.getState().layers,parameters:r.params??{},log:m=>{m.startsWith("Error:")&&(p=m.slice(6).trim()),s.push(m)},fitBounds:m=>t()?.fitBounds(m),addResultLayer:(m,b)=>{if(!b.features.length){s.push(`No features produced for "${m}"`);return}const c=E.getState().addGeoJsonLayer(m,b);u.addOutputLayer(m),l.push(c);const g=E.getState().layers.find(h=>h.id===c);g&&t()?.fitLayer(g)},duckdb:d(),viewportBounds:()=>t()?.readView()?.bbox??null};await lr(a,f)}catch(d){throw u.finish("error",d instanceof Error?d.message:String(d)),d}return p?u.finish("error",p):u.finish("success"),{logs:s,resultLayerIds:l}},listWhiteboxTools:async()=>(await fe()).map(r=>({id:r.id,name:pe(r),category:r.category??r.taxonomy_category??"General",description:r.summary??"",parameters:r.params??[]})),runWhiteboxTool:async r=>{const i=String(r.id??""),a=(await fe()).find(f=>f.id===i);if(!a)throw new Error(`Unknown Whitebox tool "${i}"`);const s=r.params??{},l={...s},u={},p=E.getState().layers;for(const f of a.params??[]){const m=we(f);if(!m.endsWith("_in"))continue;const b=s[f.name],c=(Array.isArray(b)?b:[b]).map(y=>typeof y=="string"?p.find(S=>S.id===y):void 0);if(c.every(y=>!y))continue;if(c.some(y=>!y))throw new Error(`Not every layer supplied for "${f.name}" could be resolved`);const g=c.filter(y=>y!==void 0),h=[];for(const y of g){if(!hr(y,f))throw new Error(`Layer "${y.name}" (${y.type}) cannot be used as ${m} for "${f.name}"`);if(m==="vector_in"){const S=N(y);if(!S)throw new Error(`Layer "${y.name}" has no in-memory GeoJSON for "${f.name}"`);h.push({name:y.name,kind:m,geojson:S})}else{const S=await gr(y,{maxBytes:ir(m==="raster_in"||m==="lidar_in"?m:"file_in"),inputName:f.name});if(!S)throw new Error(`Layer "${y.name}" is not fetchable for "${f.name}"`);h.push({name:y.name,kind:m,bytes:S})}}delete l[f.name],u[f.name]=h.length===1?h[0]:h}const d=ve({kind:"whitebox",toolId:a.id,toolName:pe(a),engine:"wasm",parameters:s});try{const f=await cr({tool_id:a.id,parameters:l,tool:a,layer_inputs:u,include_pro:!1,tier:"open"});if(f.status!=="succeeded")throw new Error(f.error||f.messages.join(`
`)||`Whitebox tool ${i} failed`);const m=[],b=[];for(const[c,g]of Object.entries(f.outputs)){const h=`${pe(a)} ${c.replace(/_/g," ")}`;if(g&&typeof g=="object"&&g.type==="FeatureCollection"){const y=E.getState().addGeoJsonLayer(h,g);m.push(y),d.addOutputLayer(h)}else if(g instanceof Uint8Array){const y=a.params?.find(L=>L.name===c),S=y?we(y):"";if((S==="file_out"||S==="vector_out")&&!mr(g))b.push(`Output "${c}" (${S}, ${g.length} bytes) is a file, not a map layer; run this tool from Processing to download it.`);else{const L=await ti(t,g,h,`${a.id}_${c}.tif`);m.push(L),d.addOutputLayer(h)}}}return d.finish("success"),{logs:[...f.messages,...b],resultLayerIds:m}}catch(f){const m=f instanceof Error?f.message:String(f);throw d.finish("error",m),f}},runModelBuilder:async r=>{const i=Yt(r.graph);if(!i)throw new Error("runModelBuilder: graph is invalid");const a=vr(he,await fe()),s=new Map(a.map(c=>[c.key,c])),l=(c,g)=>c&&g?s.get(`${c}:${g}`):void 0;for(const c of i.nodes)if(c.kind==="iterate-features"||c.kind==="iterate-rasters"||c.kind==="collect-results")throw new Error(`runModelBuilder: Iteration nodes ("${c.kind}") are not supported via scripting API execution; run this model in Model Builder to execute iterators.`);const u=tr(i,l);if(u.length)throw new Error(u.map(c=>c.message).join(`
`));const p=er(i);if(!p)throw new Error("The model contains a loop.");const d=new Map;for(const c of i.edges){const g=d.get(c.to)??[];g.push(c),d.set(c.to,g)}const f="__SKIPPED__",m=new Map,b=[];for(const c of p){const g=d.get(c.id)??[];let h=!1,y=!1,S=g.length>0;for(const v of g){const x=m.get(v.from)?.get(v.fromPort);x===f?y=!0:(x!==void 0&&(h=!0),S=!1)}if(c.kind==="conditional-merge"?h&&(S=!1):y&&(S=!0),S){const v=c.kind==="tool"?l(c.provider,c.toolId):void 0,x=sr(c,v),C=new Map;for(const I of x.outputs)C.set(I.id,f);m.set(c.id,C);continue}if(c.kind==="input"){const v=c.layerId??"";if(!E.getState().layers.some(x=>x.id===v))throw new Error(`No layer with id "${v}"`);m.set(c.id,new Map([["out",v]]));continue}if(c.kind==="output"){const v=d.get(c.id)?.[0],x=v?m.get(v.from)?.get(v.fromPort):void 0;if(x===f)continue;if(!x)throw new Error(`No result reached output "${c.name??c.id}"`);c.name?.trim()&&E.getState().updateLayer(x,{name:c.name}),b.push(x);continue}if(c.kind==="conditional-switch"){const v=d.get(c.id)?.find(A=>A.toPort==="input")??d.get(c.id)?.[0],x=v?m.get(v.from)?.get(v.fromPort):ar(c);if(!x||x===f){m.set(c.id,new Map([["true",f],["false",f]]));continue}const C=E.getState().layers.find(A=>A.id===x),I=C?.type==="geojson"&&C.geojson;Qt({inputValue:I?{kind:"vector",geojson:C.geojson}:C?{kind:"raster",bytes:new Uint8Array,name:C.name}:void 0,parameters:c.parameters})?m.set(c.id,new Map([["true",x],["false",f]])):m.set(c.id,new Map([["true",f],["false",x]]));continue}if(c.kind==="conditional-merge"){const v=d.get(c.id)?.find(_=>_.toPort==="true"),x=d.get(c.id)?.find(_=>_.toPort==="false"),C=v?m.get(v.from)?.get(v.fromPort):void 0,I=x?m.get(x.from)?.get(x.fromPort):void 0,A=C&&C!==f?C:I&&I!==f?I:void 0;A?m.set(c.id,new Map([["out",A]])):m.set(c.id,new Map([["out",f]]));continue}const L=l(c.provider,c.toolId);if(!L||!c.provider||!c.toolId)throw new Error(`Unknown Model Builder tool "${c.toolId??""}"`);const M={...c.parameters??{}};for(const v of d.get(c.id)??[]){const x=m.get(v.from)?.get(v.fromPort);if(!x)throw new Error(`No result reached "${L.name}"`);M[v.toPort]=x}const k=(await(c.provider==="whitebox"?o.runWhiteboxTool:o.runAlgorithm)({id:c.toolId,params:M}))?.resultLayerIds;if(!Array.isArray(k)||k.length<L.outputs.length)throw new Error(`"${L.name}" did not produce its expected map outputs.`);m.set(c.id,new Map(L.outputs.map((v,x)=>[v.id,String(k[x])])))}return{outputLayerIds:b}},toImage:async()=>{const r=t();if(!r)throw new Error("The map is not ready yet");return kr(await r.captureImage())},toLightweightHtml:async r=>{const{layers:i,projectGeneration:a}=E.getState(),s=await Ge(i);if(E.getState().projectGeneration!==a)throw new Error("The project changed while the page was being built; export again.");const l=$o(yr(O(t),{layers:s}),r.identify);return Ft(l,typeof r.title=="string"&&r.title.trim()?r.title:l.name,i)}};return o}export{eo as A,Ve as B,wo as C,Rn as D,Pn as E,mn as F,cn as G,_e as H,wn as I,ln as K,vn as L,Kn as M,In as N,Un as O,hn as P,yn as R,vo as S,Qn as T,dn as U,Ge as V,sn as W,Lo as _,Xo as a,So as b,jt as c,Eo as d,Lt as f,bt as g,yt as h,Jo as i,at as j,Jn as k,Ft as l,wt as m,ni as n,qo as o,vt as p,Be as q,$t as r,ue as s,me as t,zt as u,gt as v,bo as w,xo as x,T as y,bn as z};
