const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./duckdb-processing-CcULykYI.js","./duckdb-processing-BshOn2ZK.js","./duckdb-geometry-CgQUom6T.js","./geometry-wkb-C__fTHR_.js","./preload-helper-CpbbYwza.js"])))=>i.map(i=>d[i]);
import{r as St}from"./antimeridian-CMpjP3Rx.js";import{l as z,n as Lt,p as Et}from"./vector-dataset-store-CcLxX9tA.js";import{V as kt,g as Ct,y as Mt,yn as ce}from"./project-D3o0eA1_.js";import{V as Tt,at as It,i as E,it as At,z as Pt}from"./store-D-m0btYU.js";import{Di as Nt,E as Rt,Ki as de,M as zt,N as Ft,Qt as Ot,Xo as _t,ci as jt,gn as $t,j as Bt,k as Vt,on as Gt,tn as Dt}from"./src-Jnnm6TJh.js";import"./geo-editor-state-D7euMgMX.js";import{F as Ut,t as ue}from"./maplibre-raster-CY9xj2Gd.js";import{en as Wt,nn as pe,tn as Ht}from"./src-B_AOcB8y.js";import{t as Yt}from"./binary-output-CVM0TAsG.js";import{t as fe}from"./processing-history-B53AUN8o.js";import{r as me}from"./whitebox-param-kind-BYeSmsDt.js";import{n as qt,t as Xt}from"./whitebox-layer-inputs-D853llvW.js";import{ct as Jt,s as $,st as Kt}from"./usePlugins-BraIWoPV.js";import{t as Zt}from"./model-tool-catalog-o3DxqoMP.js";import{t as ge}from"./mapbox-style-export-OUYhPo-I.js";import{t as he}from"./layer-groups-Ck3fLNz_.js";import{Ht as Qt,zt as er}from"./headless-Dtzagx-a.js";import{o as ye}from"./label-number-format-NE2Oh4ML.js";import{n as tr}from"./map-capture-Fyvliw1V.js";import{n as rr,t as or}from"./visibility-CG0Li-zT.js";import{i as nr,o as J,r as be}from"./credentials-CXTl4Vbo.js";import{c as C}from"./style-CMl6-MrN.js";import{T as ir}from"./sidecar-client-D7TKLnFK.js";import{A as ve,E as ar,F as we,H as sr,I as lr,L as cr,N as dr,O as ur,P as xe,T as Se,V as pr,W as fr,b as mr,d as gr,f as Le,g as hr,h as yr,i as br,j as vr,k as Ee,n as wr,o as xr,q as Sr,r as Lr,t as Er}from"./vector-color-BZsHzeTQ.js";import{a as kr,b as Cr,c as Mr,g as Tr,h as Ir,l as Ar,o as Pr,u as ke,y as Ce}from"./popup-CLA79OcM.js";import{u as Me}from"./xyz-url-BGeh0pFa.js";import{t as Nr}from"./colormap-colors-C3ZHW-tM.js";import{a as D}from"./i18n-DoxO-kHf.js";import{a as Rr,c as zr,i as Fr,l as Te,o as Or,t as _r}from"./print-legend-CDc5yusX.js";import{n as jr,t as Ie}from"./csv-CNyXUx9B.js";import{u as $r}from"./maplibre-vector-D1tD6Aiy.js";import{u as Br}from"./raster-project-data-ClfwLQmL.js";import{t as Vr}from"./preload-helper-CpbbYwza.js";var Ae={"stevens-pink-blue":[["#e8e8e8","#ace4e4","#5ac8c8"],["#dfb0d6","#a5add3","#5698b9"],["#be64ac","#8c62aa","#3b4994"]],"joshua-purple-teal":[["#f3f3f3","#b4d3e1","#509dc2"],["#f3e6b3","#b3b3b3","#376387"],["#f3b300","#b36600","#000000"]],"brown-blue":[["#e8e8e8","#b5c0da","#6c83b5"],["#b8d6be","#90b2b3","#567994"],["#73ae80","#5a9178","#2a5a5b"]],"viridian-gold":[["#f2f2f2","#c8e0c5","#4c9b6b"],["#f0d599","#b3b689","#3b7660"],["#e09f3e","#9e6b2e","#264653"]]},Gr=[["#e8e8e8","#c8e4e6","#87c9d2","#3ca2b8"],["#e3c4dc","#bcc0d8","#7da3c4","#367ca9"],["#d28bc4","#a985be","#6d6da8","#2f538f"],["#ad4e9f","#8a4696","#583482","#242264"]];function F(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(e==null||typeof e=="boolean")return null;if(typeof e=="string"){if(e.trim()==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}return null}function Pe(e,t,r){if(e.length===0)return Array.from({length:t-1},(s,l)=>(l+1)/t);const n=[...e].sort((s,l)=>s-l),i=n[0],o=n[n.length-1];if(i===o)return Array.from({length:t-1},()=>i);const a=[];if(r==="equal-interval"){const s=(o-i)/t;for(let l=1;l<t;l++)a.push(i+s*l);return a}for(let s=1;s<t;s++){const l=s/t*(n.length-1),p=Math.floor(l),u=Math.min(n.length-1,Math.ceil(l)),f=l-p;a.push(n[p]+(n[u]-n[p])*f)}return a}function Ne(e,t){for(let r=0;r<t.length;r++)if(e<=t[r])return r;return t.length}function Dr(e,t){const r=t.gridSize??3,n=t.method??"quantile",i=t.missingColor??"#cbd5e1",o=r===4?Gr:Ae[t.palette??"stevens-pink-blue"],a=[],s=[];for(const w of e){const L=F(w.properties?.[t.xField]),k=F(w.properties?.[t.yField]);L!==null&&a.push(L),k!==null&&s.push(k)}const l=Pe(a,r,n),p=Pe(s,r,n),u=e.map((w,L)=>{const k=F(w.properties?.[t.xField]),M=F(w.properties?.[t.yField]);if(k===null||M===null)return{index:L,row:-1,col:-1,color:i,valid:!1};const S=Ne(k,l),x=Ne(M,p);return{index:L,row:x,col:S,color:o[x][S],valid:!0}}),f=["get",t.xField],h=["get",t.yField],g=w=>["any",...["0","1","2","3","4","5","6","7","8","9"].map(L=>["in",L,w])],y=["any",["all",["==",["typeof",f],"number"],["==",["-",f,f],0]],["all",["==",["typeof",f],"string"],g(f),["==",["to-number",f,0],["to-number",f,1]],["==",["-",["to-number",f,0],["to-number",f,0]],0]]],d=["any",["all",["==",["typeof",h],"number"],["==",["-",h,h],0]],["all",["==",["typeof",h],"string"],g(h),["==",["to-number",h,0],["to-number",h,1]],["==",["-",["to-number",h,0],["to-number",h,0]],0]]],c=["to-number",f,0],m=["to-number",h,0],b=["all",["has",t.xField],["has",t.yField],y,d],v=["case"];for(let w=0;w<r;w++)for(let L=0;L<r;L++){const k=[b];L>0&&k.push([">",c,l[L-1]]),L<r-1&&k.push(["<=",c,l[L]]),w>0&&k.push([">",m,p[w-1]]),w<r-1&&k.push(["<=",m,p[w]]),v.push(["all",...k],o[w][L])}return v.push(i),{gridSize:r,xBreaks:l,yBreaks:p,matrix:o,features:u,colorExpression:v}}function K(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Re(e,t){const r=e.length,n=Math.max(12,Math.min(64,t?.cellSize??24)),i=26,o=r*n,a=o+i+12,s=o+i+12,l=[];for(let f=0;f<r;f++)for(let h=0;h<r;h++){const g=8+(r-1-f)*n,y=i+h*n,d=K(e[f][h]);l.push(`<rect x="${y}" y="${g}" width="${n}" height="${n}" fill="${d}" stroke="#ffffff" stroke-width="0.75" />`)}const p=K(t?.xLabel??"X ->"),u=K(t?.yLabel??"Y ->");return[`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${s}" viewBox="0 0 ${a} ${s}" role="img" aria-label="Bivariate legend">`,...l,`<text x="${i+o/2}" y="${8+o+16}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor">${p}</text>`,`<text x="12" y="${8+o/2}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor" transform="rotate(-90 12 ${8+o/2})">${u}</text>`,"</svg>"].join("")}function Ur(e,t,r,n){const i=Math.max(0,Math.min(1,n?.minOpacity??.12)),o=Math.max(i,Math.min(1,n?.maxOpacity??.95)),a=Math.max(0,Math.min(1,n?.missingOpacity??.08));let s=1/0,l=-1/0;for(const u of e){const f=F(u.properties?.[r]);f!==null&&(f<s&&(s=f),f>l&&(l=f))}(!Number.isFinite(s)||!Number.isFinite(l))&&(s=0,l=1);const p=l-s;return e.map((u,f)=>{const h=F(u.properties?.[t]),g=F(u.properties?.[r]);if(g===null)return{index:f,value:h,alphaWeight:null,opacity:a};const y=p>0?Math.max(0,Math.min(1,(g-s)/p)):1;return{index:f,value:h,alphaWeight:g,opacity:i+(o-i)*y}})}function Wr(e,t,r){return r.map((n,i)=>{const o=`${e}__stack_${i}_${n.kind}`;switch(n.kind){case"glow":return{id:o,source:t,type:"line",paint:{"line-color":n.color,"line-width":n.width,"line-blur":n.blur,"line-opacity":n.opacity??.45}};case"casing":return{id:o,source:t,type:"line",paint:{"line-color":n.color,"line-width":n.width,"line-opacity":n.opacity??1}};case"stroke":return{id:o,source:t,type:"line",paint:{"line-color":n.color,"line-width":n.width,"line-opacity":n.opacity??1,...n.dasharray&&n.dasharray.length>0?{"line-dasharray":[...n.dasharray]}:{}}};case"fill":return{id:o,source:t,type:"fill",paint:{"fill-color":n.color,"fill-opacity":n.opacity??.85}};case"hatch":return{id:o,source:t,type:"fill",paint:{"fill-pattern":n.patternId,"fill-opacity":n.opacity??.65}}}})}function Hr(e,t){const r=Math.max(4,Math.min(64,Math.round(t?.segments??24))),n=t?.curvature??.25,i=t?.minWidth??1,o=Math.max(i,t?.maxWidth??8);let a=1/0,s=-1/0;for(const u of e)Number.isFinite(u.weight)&&(u.weight<a&&(a=u.weight),u.weight>s&&(s=u.weight));(!Number.isFinite(a)||!Number.isFinite(s))&&(a=0,s=1);const l=s-a,p=[];for(let u=0;u<e.length;u++){const f=e[u],[h,g]=f.origin,[y,d]=f.destination;if(!Number.isFinite(h)||!Number.isFinite(g)||!Number.isFinite(y)||!Number.isFinite(d))continue;const c=y-h,m=d-g,b=(h+y)/2,v=(g+d)/2,w=b-m*n,L=Math.max(-90,Math.min(90,v+c*n)),k=[];for(let x=0;x<=r;x++){if(x===0){k.push([h,g]);continue}if(x===r){k.push([y,d]);continue}const T=x/r,A=1-T,N=A*A*h+2*A*T*w+T*T*y,j=Math.max(-90,Math.min(90,A*A*g+2*A*T*L+T*T*d));k.push([N,j])}const M=Number.isFinite(f.weight)&&l>0?Math.max(0,Math.min(1,(f.weight-a)/l)):.5,S=i+(o-i)*M;p.push({type:"Feature",id:f.id??`flow-${u}`,geometry:{type:"LineString",coordinates:k},properties:{...f.properties??{},weight:f.weight,strokeWidth:S}})}return{type:"FeatureCollection",features:p}}function Yr(e){return e.map(t=>t.geojson&&kt(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function ze(e,t){const r=new Map(t),n=t?e.filter(i=>!t.has(i.id)):e;if(n.length>0)for(const[i,o]of await $r(n))r.set(i,o);return Jt(e,r)}async function Fe(e){return Yr(await ze(e.map(Br)))}var qr=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),Xr=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]);function Oe(e){return qr.has(e.type)||Xr.has(e.type)?!1:e.type==="mbtiles"?e.metadata.tileType==="raster"||e.source.type==="raster":!0}var Jr="#94a3b8";function Kr(e){return typeof e=="string"?e:null}function _e(e){if(Oe(e))return"raster";const t=Kr(e.metadata?.geometryType);if(t==="point")return"circle";if(t==="line")return"line";if(t==="polygon")return"square";const r=e.geojson?.features;if(r&&r.length>0){let i=!1,o=!1,a=!1;for(const s of r.slice(0,500)){const l=s.geometry?.type??"";l.includes("Polygon")?i=!0:l.includes("LineString")?o=!0:l.includes("Point")&&(a=!0)}if(i)return"square";if(o)return"line";if(a)return"circle"}const n=Et(e);if(n){const i=Lt(n.geometryType);return i==="point"?"circle":i==="line"?"line":"square"}return"square"}function Zr(e){return{color:zr(e)[0]?.color??Jr,shape:_e(e)}}var Qr=1024,je="viridis";function eo(e,t,r=Qr){const n=new Map;for(let i=0;i<e.length;i++){const o=e[i];if(Number.isNaN(o)||t!==null&&o===t)continue;const a=n.get(o);if(a===void 0){if(n.size>=r)return null;n.set(o,1)}else n.set(o,a+1)}return n}function to(e){try{const t=new URL(e);return t.pathname+=".aux.xml",t.toString()}catch{return null}}function ro(e){return e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,"&")}function U(e,t){return e.match(new RegExp(`<${t}(?:\\s[^>]*)?>[\\s\\S]*?</${t}>`,"g"))??[]}function Z(e,t){const r=new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(e);return r?ro(r[1]).trim():""}function W(e,t){const r=new RegExp(`^<[^>]*\\b${t}="([^"]*)"`).exec(e);if(!r)return null;const n=Number(r[1]);return Number.isFinite(n)?n:null}var oo=1,no=2,io=3,ao=5,so=6,lo=7,co=8,uo=new Set(["value"]),po=new Set(["count","histogram","pixelcount"]),fo=new Set(["label","name","class_name","classname"]);function mo(e,t=1){const r=U(e,"PAMRasterBand").find(d=>(W(d,"band")??1)===t)??null;if(!r)return null;const n=U(r,"GDALRasterAttributeTable")[0];if(!n)return null;let i=null,o=null,a=null,s=null,l=null,p=null;for(const d of U(n,"FieldDefn")){const c=W(d,"index");if(c===null)continue;const m=Number(Z(d,"Usage")),b=Z(d,"Name").toLowerCase();m===ao||m===io?i??=c:m===oo?o??=c:m===no?a??=c:m===so?s??=c:m===lo?l??=c:m===co?p??=c:uo.has(b)?i??=c:po.has(b)?o??=c:fo.has(b)&&(a??=c)}const u=W(n,"Row0Min"),f=W(n,"BinSize");if(i===null&&!(u!==null&&f!==null&&f>0))return null;const h=(d,c)=>{if(c===null)return null;const m=Number(d[c]);return Number.isFinite(m)?Math.max(0,Math.min(255,Math.round(m))):null},g=d=>(d.match(/<F(?:\s[^>]*)?\/>|<F(?:\s[^>]*)?>[\s\S]*?<\/F>/g)??[]).map(c=>c.endsWith("/>")?"":Z(c,"F")),y=[];for(const[d,c]of U(n,"Row").entries()){const m=g(c),b=i===null?u+d*f:Number(m[i]);if(!Number.isFinite(b))continue;const v={value:b};if(o!==null){const M=Number(m[o]);Number.isFinite(M)&&M>=0&&(v.count=M)}a!==null&&m[a]&&(v.label=m[a]);const w=h(m,s),L=h(m,l),k=h(m,p);w!==null&&L!==null&&k!==null&&(v.color=Sr({r:w,g:L,b:k})),y.push(v)}return y.length===0?null:y.sort((d,c)=>d.value-c.value)}var go=1,ho=2,yo=9001,bo=111132,vo=111320;function wo(e){const t=Number(e.geoKeys.GTModelTypeGeoKey);if(t===go){const r=e.geoKeys.ProjLinearUnitsGeoKey;return r!==void 0&&Number(r)!==yo?null:Math.abs(e.resX*e.resY)}if(t===ho){const r=e.height*e.resY/2,n=e.flipY?e.originY+r:e.originY-r;if(!Number.isFinite(n)||Math.abs(n)>90)return null;const i=vo*Math.cos(n*Math.PI/180);return Math.abs(e.resX*i*e.resY*bo)}return null}function xo(e,t={}){const r=[...e.keys()].sort((o,a)=>o-a),n=new Map((t.rat??[]).map(o=>[o.value,o])),i=sr(pr(je).colors,r.length);return r.map((o,a)=>{const s=n.get(o);return{value:o,count:e.get(o)??0,label:s?.label??String(o),color:s?.color??t.palette?.get(o)??i[a]??"#808080"}})}function $e(e){const t=e.metadata.rasterAttributeTable;if(!t||typeof t!="object"||Array.isArray(t))return null;const r=t,n=typeof r.band=="number"&&Number.isInteger(r.band)&&r.band>=1?r.band:null;if(n===null||!Array.isArray(r.rows))return null;const i=[];for(const o of r.rows){if(!o||typeof o!="object"||Array.isArray(o))continue;const a=o;if(typeof a.value!="number"||!Number.isFinite(a.value)||typeof a.count!="number"||!Number.isFinite(a.count)||a.count<0)continue;const s=typeof a.color=="string"?fr(a.color):null;s&&i.push({value:a.value,count:a.count,label:typeof a.label=="string"?a.label:String(a.value),color:s})}return i.length===0||i.length>1024?null:(i.sort((o,a)=>o.value-a.value),{band:n,rows:i,pixelAreaM2:typeof r.pixelAreaM2=="number"&&Number.isFinite(r.pixelAreaM2)&&r.pixelAreaM2>0?r.pixelAreaM2:null})}function So(e){let t=.5;for(let n=1;n<e.length;n++)t=Math.min(t,(e[n]-e[n-1])/2);t>0||(t=.5);const r=[e[0]-t];for(let n=1;n<e.length;n++)r.push((e[n-1]+e[n])/2);return r.push(e[e.length-1]+t),r}function Lo(e){if(e.length===0||e.length>256)return null;let t=e.map(i=>i.value),r=e.map(i=>i.color);e.length===1&&(t=[t[0]-.25,t[0]+.25],r=[r[0],r[0]]);const n=So(t);return{symbology:{classified:!0,ramp:je,customColors:r,method:"manual",classCount:t.length,breaks:n},rescale:[[n[0],n[n.length-1]]]}}function Eo(e,t){const r=e.reduce((o,a)=>o+a.count,0),n=["value","count","percent"];t!==null&&n.push("area_m2"),n.push("color","label");const i=[n.map(Ie).join(",")];for(const o of e){const a=[o.value,o.count,r>0?(o.count/r*100).toFixed(2):"0.00"];t!==null&&a.push((o.count*t).toFixed(1)),a.push(o.color,jr(o.label)),i.push(a.map(Ie).join(","))}return i.join(`
`)}var O="#94a3b8",ko=6,Be="custom:";function Co(e,t){return`${e}::p:${t}`}function I(e,t){const r=Math.abs(e),n=Math.round(r/100)/10,i={minimumFractionDigits:1,maximumFractionDigits:1};return n>=1e3?`${(e/1e6).toLocaleString(t,i)}M`:r>=1e4?`${(e/1e3).toLocaleString(t,i)}K`:Number.isInteger(e)?e.toLocaleString(t):e.toLocaleString(t,{maximumFractionDigits:2})}function Ve(e,t,r){const n=I(e[t],r);return t>=e.length-1?`≥ ${n}`:`${n} – ${I(e[t+1],r)}`}function Ge(e,t){const r=e?.label?.trim();return r||t}function Q(e,t,r){return e+(t-e)*r}function Mo(e,t,r,n){const i=e.slice(0,100);if(t==="categorized")return i.map(a=>({label:a.label?.trim()||String(a.value??""),color:a.color||O,shape:r}));const o=i.map(a=>Number(a.value));return i.map((a,s)=>({label:a.label?.trim()||Ve(o,s,n),color:a.color||O,shape:r}))}function To(e,t){const{rules:r,elseRule:n}=wr(e.style),i=r.slice(0,100).map(o=>({label:o.label||JSON.stringify(o.filter),color:o.color,shape:t}));return n&&Le(n.color)&&i.push({label:n.label||"Other",color:n.color,shape:t}),i}function ee(e){if(!Array.isArray(e)||e.length!==3)return null;const[t,r,n]=e;if(typeof t!="string"||!["<","<=",">",">=","==","!="].includes(t))return null;const i=l=>Array.isArray(l)&&l[0]==="get"&&typeof l[1]=="string"?l[1]:null,o=l=>typeof l=="number"||typeof l=="string"?l:null,a=i(r)??i(n),s=o(n)??o(r);return a===null||s===null?null:{op:i(r)===null?{"<":">","<=":">=",">":"<",">=":"<="}[t]??t:t,property:a,value:s}}function B(e,t){return typeof e=="number"?I(e,t):e}function Io(e,t){if(Array.isArray(e)&&e[0]==="all"&&e.length===3){const i=ee(e[1]),o=ee(e[2]);if(i&&o&&i.property===o.property){const a=i.op.startsWith(">")?i:o.op.startsWith(">")?o:null,s=i.op.startsWith("<")?i:o.op.startsWith("<")?o:null;if(a&&s)return`${B(a.value,t)} – ${B(s.value,t)}`}}const r=ee(e);if(!r)return null;const n=B(r.value,t);return r.op==="=="?n:`${{"<":"<","<=":"≤",">":">",">=":"≥","!=":"≠"}[r.op]} ${n}`}function V(e){if(Array.isArray(e)){if(e[0]==="get"&&typeof e[1]=="string")return e[1];for(const t of e){const r=V(t);if(r)return r}}}function De(e,t,r){if(!Array.isArray(e))return null;const n=Ao(e,t,r);if(n)return n;for(const i of e){const o=De(i,t,r);if(o)return o}return null}function Ao(e,t,r){const n=e[0];if(n==="step"&&e.length>=5&&typeof e[2]=="string"){const i=e[2],o=[],a=[];for(let s=3;s+1<e.length;s+=2){const l=e[s],p=e[s+1];if(typeof l!="number"||typeof p!="string")return null;o.push(l),a.push(p)}return{rows:[{label:`< ${I(o[0],r)}`,color:i,shape:t},...a.map((s,l)=>({label:l+1<o.length?`${I(o[l],r)} – ${I(o[l+1],r)}`:`≥ ${I(o[l],r)}`,color:s,shape:t}))].slice(0,100),gradient:null,fieldLabel:V(e[1])}}if(n==="match"&&e.length>=5){const i=[];for(let a=2;a+1<e.length-1;a+=2){const s=e[a],l=e[a+1];if(typeof l!="string")return null;const p=Array.isArray(s)?s.map(u=>B(u,r)).join(", "):B(s,r);i.push({label:p,color:l,shape:t})}const o=e[e.length-1];return i.length===0?null:(typeof o=="string"&&i.push({label:"Other",color:o,shape:t}),{rows:i.slice(0,100),gradient:null,fieldLabel:V(e[1])})}if(n==="case"&&e.length>=4){const i=[];let o;for(let s=1;s+1<e.length;s+=2){const l=e[s],p=e[s+1];if(typeof p!="string")return null;i.push({label:Io(l,r)??JSON.stringify(l),color:p,shape:t}),o??=V(l)}const a=e[e.length-1];return i.length===0?null:(typeof a=="string"&&i.push({label:"Other",color:a,shape:t}),{rows:i.slice(0,100),gradient:null,fieldLabel:o})}if(n==="interpolate"&&e.length>=7){const i=[],o=[];for(let a=3;a+1<e.length;a+=2){const s=e[a],l=e[a+1];if(typeof s!="number"||typeof l!="string")return null;i.push(s),o.push(l)}return o.length<2?null:{rows:[],gradient:{colors:o,minLabel:I(i[0],r),maxLabel:I(i[i.length-1],r)},fieldLabel:V(e[2])}}return null}function Po(e,t,r){const n=e.trim();if(!n)return null;let i;try{i=JSON.parse(n)}catch{return null}return De(i,t,r)}function H(e,t,r,n,i,o){const a=r==="line"?"line":"circle";return[0,.5,1].map((s,l)=>({label:I(Q(e.minValue,e.maxValue,s),n),color:t,shape:a,size:Q(e.minRadius,e.maxRadius,s),...o?{marker:o}:{},...l===0&&i?{caption:i}:{}}))}function No(e,t){const r=(t-e.minValue)/(e.maxValue-e.minValue);return Q(e.minRadius,e.maxRadius,Math.min(1,Math.max(0,r)))}function Ro(e,t,r,n){return e.map((i,o)=>{const a=Number(t[o]?.value),s=Number(t[o+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;return Number.isFinite(l)?{...i,size:No(r,l),...n?{marker:n}:{}}:i})}function te(e,t){return e.length>0?e[Math.floor(e.length/2)].color:C(t,"fillColor")||O}var zo=["#1f2937","#9ca3af","#f9fafb"];function Ue(e,t,r,n){const i=e?.customColors,o=[...i&&i.length>=2?i:n(e?.ramp??t)??zo];return r?o.reverse():o}function We(e,t){if(e.length===0)return[];if(t<=1)return t===1?[e[0]]:[];if(e.length===1)return Array(t).fill(e[0]);const r=[];for(let n=0;n<t;n++)r.push(e[Math.round(n*(e.length-1)/(t-1))]);return r}var Fo=new Set(["wms","wmts","xyz","arcgis","mbtiles"]);function He(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Oo(e){const t=He(e.metadata.rasterState)?e.metadata.rasterState:{},r=Array.isArray(t.rescale)?t.rescale[0]:null,n=Array.isArray(r)&&r.length===2&&typeof r[0]=="number"&&typeof r[1]=="number"?[r[0],r[1]]:null;return{mode:t.mode==="rgb"?"rgb":t.mode==="index"?"index":"single",colormap:typeof t.colormap=="string"?t.colormap:"",reversed:t.reversed===!0,rescale:n}}function _o(e,t,r){const n=Ut(e);if(Fo.has(e.type)&&!He(e.metadata.rasterState)&&!n)return{rows:[],gradient:null};const i=Oo(e);if(n?.classified){const o=$e(e),a=Ue(n,i.colormap,i.reversed,r),s=Math.max(1,n.classCount),l=We(a,s);if(o&&o.rows.length===s)return{rows:o.rows.slice(0,100).map((u,f)=>({label:u.label,color:u.color||l[f]||O,shape:"square"})),gradient:null};const p=n.breaks.slice(0,-1);return{rows:l.slice(0,100).map((u,f)=>({label:f<s-1?Ve(p,f,t):`${I(n.breaks[f],t)} – ${I(n.breaks[s],t)}`,color:u,shape:"square"})),gradient:null}}if(i.mode==="single"&&i.colormap!=="palette"||i.mode==="index"){const o=Ue(n,i.colormap,i.reversed,r),a=i.rescale??(i.mode==="index"?[-1,1]:null);return{rows:[],gradient:{colors:We(o,ko),minLabel:a?I(a[0],t):null,maxLabel:a?I(a[1],t):null}}}return{rows:[],gradient:null}}function jo(e,t,r,n){const i=e.style,o=C(i,"vectorStyleMode"),a=C(i,"vectorStyleStops"),s=Fr(e).map(m=>({label:m.label,color:m.color,shape:"square"})),l=Rr(e,{labels:n,formatValue:m=>I(m,r)}),p=l?l.swatches.map((m,b)=>({label:l.fieldLabel?m.label??"":l.label,color:m.color,shape:l.shape,...m.size!==void 0?{size:m.size}:{},...b===0&&l.fieldLabel?{caption:`${l.label} · ${l.fieldLabel}`}:{}})):[];if(t==="circle"&&C(i,"pointRenderer")==="heatmap"){const m=gr(i);return{rows:[...s,...p],gradient:{colors:["rgba(0,0,0,0)",...m],minLabel:null,maxLabel:null},headerSwatch:null}}const u=t==="circle"||t==="line"?mr(i):null,f=t==="circle"?Te(i)?.marker:void 0;if((o==="graduated"||o==="categorized")&&a.length>0){const m=C(i,"vectorStyleProperty"),b=Mo(a,o,t,r),v=u!==null&&o==="graduated"&&u.property===m;return{rows:[...v&&u?Ro(b,a,u,f):b,...u&&!v?H(u,te(b,i),t,r,u.property===m?void 0:u.property,f):[],...s,...p],gradient:null,headerSwatch:null,fieldLabel:m||void 0,...o==="graduated"?{classification:{scheme:C(i,"vectorStyleClassificationScheme"),classCount:a.length}}:{}}}if(o==="rule-based"){const m=To(e,t);if(m.length>0)return{rows:[...m,...u?H(u,te(m,i),t,r,u.property,f):[],...s,...p],gradient:null,headerSwatch:null}}if(o==="expression"){const m=Po(C(i,"vectorStyleExpression"),t,r);if(m){const b=[...u?H(u,te(m.rows,i),t,r,u.property===m.fieldLabel?void 0:u.property,f):[],...s,...p];return{rows:[...m.rows,...b],supplementalRows:b,gradient:m.gradient,headerSwatch:null,fieldLabel:m.fieldLabel}}}const h=u?H(u,C(i,"fillColor")||O,t,r,void 0,f):[],g=Te(i),y=g?{color:g.color,marker:g.marker}:{color:C(i,"fillColor")||O},d=u?u.property:void 0,c=[...h,...s,...p];return{rows:c,supplementalRows:c,gradient:null,headerSwatch:y,fieldLabel:d}}function Ye(e){return e.items.slice(0,100).map(t=>({label:t.label,color:t.color,shape:t.shape??"square",...typeof t.size=="number"&&Number.isFinite(t.size)?{size:t.size}:{}}))}function $o(e){const t=typeof e.opacity=="number"?e.opacity:1,r=Or(e)?C(e.style,"fillOpacity"):1,n=t*(typeof r=="number"?r:1);return Math.min(1,Math.max(.15,n))}function Bo(e,t){if(t.length===0)return e;const r=new Map(e.map(o=>[o.id,o])),n=new Set,i=[];for(const o of t){const a=r.get(o);a&&!n.has(o)&&(i.push(a),n.add(o))}for(const o of e)n.has(o.id)||i.push(o);return i}function qe(e,t,r={}){const{locale:n}=r,i=r.resolveColormapColors??(()=>null),o=t.customEntries??{},a=[];for(const l of[...e].reverse()){if(!l.visible)continue;const p=o[l.id];if(!p&&_r.has(l.type))continue;const u=_e(l);let f,h=null,g=null,y,d,c,m=l.name;if(p)f=Ye(p),m=p.title?.trim()||l.name;else if(Oe(l)){const b=_o(l,n,i);f=b.rows,h=b.gradient,y=b.fieldLabel}else{const b=l.metadata?.bivariateChoropleth,v=b&&Array.isArray(b.matrix)&&(b.matrix.length===3||b.matrix.length===4)&&b.matrix.every(S=>Array.isArray(S)&&S.length===b.matrix.length&&S.every(x=>typeof x=="string"&&x.trim().length>0))?b.matrix:null,w=C(l.style,"vectorStyleExpression"),L=!b||typeof b.expression!="string"||b.expression===w,k=u==="circle"&&C(l.style,"pointRenderer")==="heatmap",M=jo(l,u,n,r.geometryGeneratorLabels);if(!k&&C(l.style,"vectorStyleMode")==="expression"&&v&&L){f=M.supplementalRows??[],h=null,g=null;const S=typeof b?.xLabel=="string"&&b.xLabel||typeof b?.xField=="string"&&b.xField||"X",x=typeof b?.yLabel=="string"&&b.yLabel||typeof b?.yField=="string"&&b.yField||"Y";y=`${S} × ${x}`,c=Re(v,{xLabel:S,yLabel:x,cellSize:v.length>=4?18:22})}else f=M.rows,h=M.gradient,g=M.headerSwatch,y=M.fieldLabel,d=M.classification}a.push(Xe(l.id,m,u,g,y,f,h,{config:t,custom:!!p,standalone:!1,opacity:p?1:$o(l),classification:d,bivariateLegendSvg:c}))}const s=new Set(e.map(l=>l.id));for(const[l,p]of Object.entries(o))s.has(l)||a.push(Xe(l,p.title?.trim()||"Legend","square",null,void 0,Ye(p),null,{config:t,custom:!0,standalone:!0,opacity:1}));return Bo(a,t.order)}function Xe(e,t,r,n,i,o,a,s){const{config:l}=s,p=l.overrides[e];return{id:e,name:Ge(p,t),defaultName:t,shape:r,headerSwatch:n,...i?{fieldLabel:i}:{},...s.classification?{classification:s.classification}:{},...s.bivariateLegendSvg?{bivariateLegendSvg:s.bivariateLegendSvg}:{},rows:o.map((u,f)=>{const h=Co(e,f),g=l.overrides[h];return{key:h,...u.caption?{caption:u.caption}:{},label:Ge(g,u.label),defaultLabel:u.label,color:u.color,shape:u.shape,...u.marker?{marker:u.marker}:{},...u.size!==void 0?{size:u.size}:{},hidden:!!g?.hidden}}),gradient:a,opacity:s.opacity,custom:s.custom,standalone:s.standalone,hidden:!!p?.hidden}}function Vo(e,t,r){return{...e,customEntries:{...e.customEntries,[t]:r}}}function Go(e,t){const r={...e.customEntries};delete r[t];const n={},i=`${t}::`;for(const[a,s]of Object.entries(e.overrides))a===t||a.startsWith(i)||(n[a]=s);const o={...e,overrides:n,order:e.order.filter(a=>a!==t),customEntries:r};return Object.keys(r).length===0&&delete o.customEntries,o}function Do(e,t){const r={title:t,entries:e.filter(n=>!n.hidden).map(n=>({title:n.name,...n.fieldLabel?{field:n.fieldLabel}:{},...n.headerSwatch?{color:n.headerSwatch.color,shape:n.shape}:{},items:n.rows.filter(i=>!i.hidden).map(i=>({label:i.label,color:i.color,shape:i.shape,...i.size!==void 0?{size:i.size}:{}})),...n.gradient?{gradient:{colors:n.gradient.colors,...n.gradient.minLabel!==null?{min:n.gradient.minLabel}:{},...n.gradient.maxLabel!==null?{max:n.gradient.maxLabel}:{}}}:{},...n.bivariateLegendSvg?{bivariateLegendSvg:n.bivariateLegendSvg}:{}}))};return JSON.stringify(r,null,2)}function Uo(e){const t=e.trim();if(!t)return null;if(t.startsWith("{"))try{const n=JSON.parse(t);if(!n||typeof n!="object"||Array.isArray(n))return null;const i=[];for(const[o,a]of Object.entries(n)){if(typeof a!="string"||!o.trim()||!a.trim())return null;i.push({label:o,color:a.trim()})}return i.length>0?i:null}catch{return null}const r=[];for(const n of t.split(/\r?\n/)){const i=n.trim();if(!i)continue;const o=i.lastIndexOf(":"),a=i.lastIndexOf(","),s=o>=0?o:a;if(s<=0||s===i.length-1)return null;const l=i.slice(0,s).trim(),p=i.slice(s+1).trim();if(!l||!p)return null;r.push({label:l,color:p})}return r.length>0?r:null}function Wo(e){const t=new Set(Object.keys(e.customEntries??{}));let r=1;for(;t.has(`${Be}${r}`);)r+=1;return`${Be}${r}`}var Je="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",Ke="__story_start__",Ze="__story_end__";function Ho(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var Qe={center:[0,20],zoom:.6,pitch:0,bearing:0},et={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function Yo(e){const{storymap:t,basemapStyleUrl:r,projection:n="globe",layers:i,navToggleLabel:o="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const a=new Map;for(const d of t.chapters[0].onChapterEnter)a.set(d.layerId,d.opacity);const s=e.markerImages??{},l=[],p={},u={zoom:t.chapters[0].location.zoom,locale:ye()};for(const d of rt(t,i)){if(d.capabilities?.export===!1)continue;const c=tt({...d,source:be(d.source),metadata:be(d.metadata),...d.sourcePath!==void 0?{sourcePath:J(d.sourcePath)}:{}}),m=it(c,s[c.id]);if(!m)continue;const b=ot(c,u);b&&(p[c.id]=b,m.source.generateId=!0),l.push({id:c.id,source:m.source,layerSpec:m.layerSpec,...m.labelSpec?{labelSpec:m.labelSpec}:{},layerOpacity:c.visible?c.opacity:0,chapterZeroOpacity:a.get(c.id)})}const f=new Set(l.map(d=>d.id)),h={};for(const d of l){const c=s[d.id];d.layerSpec.type==="symbol"&&c&&(h[re(d.id)]={url:c.dataUrl,pixelRatio:c.pixelRatio})}const g=l.some(d=>typeof d.source.url=="string"&&d.source.url.startsWith("cog://")),y=d=>d.filter(c=>f.has(c.layerId)).map(c=>({layer:c.layerId,opacity:c.opacity,...c.duration!==void 0?{duration:c.duration}:{}}));return on({style:r?J(r):et,projection:n,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:Je,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:Qe,startStepId:Ke,endStepId:Ze,navToggleLabel:o,labelLayerSuffix:oe,fadeBase:Jo(l),labelGlyphs:nt,markerImages:h,popups:p,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:Me(t.footer),chapters:t.chapters.map(d=>({id:d.id,alignment:d.alignment,hidden:d.hidden,title:d.title,image:d.image?J(d.image):"",description:Me(d.description),location:{center:d.location.center,zoom:d.location.zoom,pitch:d.location.pitch,bearing:d.location.bearing},mapAnimation:d.mapAnimation,rotateAnimation:d.rotateAnimation,callback:"",onChapterEnter:y(d.onChapterEnter),onChapterExit:y(d.onChapterExit)}))},l.map(d=>{const c=`${d.id}-source`,m={...d.layerSpec,id:d.id,source:c,paint:G(d.layerSpec.paint,Y(d.layerSpec.type),d)},b=[`    map.addSource(${P(c)}, ${P(d.source)});`,`    map.addLayer(${P(m)});`];if(d.labelSpec){const v={...d.labelSpec,id:`${d.id}${oe}`,source:c,paint:G(d.labelSpec.paint,["text-opacity"],d)};b.push(`    addLabelLayer(${P(v)});`)}return b.join(`
`)}).join(`
`),g)}function tt(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(n=>n==="excluded"))return e;const t=z(e);if(!t)return e;const r=or(t,e.fieldVisibility);return r===e.geojson?e:{...e,geojson:r,datasetId:void 0,geoarrow:void 0}}function rt(e,t){const r=new Set;for(const n of e.chapters){for(const i of n.onChapterEnter)r.add(i.layerId);for(const i of n.onChapterExit)r.add(i.layerId)}return t.filter(n=>n.visible||r.has(n.id))}function re(e){return`geolibre-story-marker-${e}`}function qo(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&ke(e.value,!0)||e.kind==="auto"&&Pr(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&ke(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function ot(e,t){const{popup:r,geojson:n}=e;if(e.type!=="geojson"||!n||!r)return null;const i=Mr(r),o=Ar(r);if(!i&&!o)return null;const a=e.fieldVisibility;return n.features.map(s=>{const l=s.properties??{},p={feature:s,fieldVisibility:a,zoom:t.zoom},{locale:u}=t,f={};if(i){f.t=Cr(e.name,l,r,p);const h=Tr(l,r,p);h!==null?f.b=h:f.r=Ce(l,{popup:r,fieldVisibility:a,locale:u}).filter(g=>!(g.kind==="auto"&&kr(g.value))).map(qo)}if(o){const h=Ce(l,{popup:r,fieldVisibility:a,hover:!0,locale:u}),g=Ir(l,r,p);(h.length>0||g!==null)&&(f.ht=g??e.name,f.hr=h.map(y=>({l:y.label,k:"text",v:y.text})))}return f})}function P(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var oe="::label",nt="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function G(e,t,r){const n={...e},i=r.chapterZeroOpacity??r.layerOpacity;for(const o of t)n[o]=Xo(n[o],i);return n}function Xo(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:hr(e,r=>typeof r=="number"?r*t:["*",r,t])}function Jo(e){const t={},r=(n,i,o)=>{const a={};for(const s of o){const l=i?.[s];l!==void 0&&(a[s]=l)}Object.keys(a).length>0&&(t[n]=a)};for(const n of e)r(n.id,n.layerSpec.paint,Y(n.layerSpec.type)),n.labelSpec&&r(`${n.id}${oe}`,n.labelSpec.paint,["text-opacity"]);return t}function Ko(e){const t=we(e),r=ve(e);if(r>=1||typeof t!="string"||!Le(t))return t;const n=t.trim().slice(1),[i,o,a]=[0,2,4].map(s=>Number.parseInt(n.slice(s,s+2),16));return`rgba(${i}, ${o}, ${a}, ${r})`}function Y(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function it(e,t){if(e.type==="geojson"){const n=z(e);if(n){const i=e.geojson?e:{...e,geojson:n},o=tn(i,t);if(!o)return null;const a=rn(i);return{source:{type:"geojson",data:n},layerSpec:o,...a?{labelSpec:a}:{}}}}const r=Zo(e)??Qo(e);return r?{source:r,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":C(e.style,"rasterBrightnessMin"),"raster-brightness-max":C(e.style,"rasterBrightnessMax"),"raster-saturation":C(e.style,"rasterSaturation"),"raster-contrast":C(e.style,"rasterContrast"),"raster-hue-rotate":C(e.style,"rasterHueRotate")}}}:null}function Zo(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),r=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let n=r,i=e.source.scheme==="tms"?"tms":"xyz";if(r.length>0)try{const s=It(e,r);n=s.tiles,i=s.scheme}catch(s){if(!At(s))throw s;return null}const o=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(n.length===0&&!o)return null;const a={type:"raster",...n.length>0?{tiles:n}:{url:o},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(a.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(a.maxzoom=e.source.maxzoom),i==="tms"&&(a.scheme="tms"),typeof e.source.attribution=="string"&&(a.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(a.bounds=e.source.bounds),a}function Qo(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(r=>typeof r=="string"&&/^https?:\/\//i.test(r.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function en(e){const t={polygon:0,line:0,point:0};for(const n of e.features){const i=at(n.geometry);i&&t[i]++}let r=null;for(const n of["polygon","line","point"])t[n]>0&&(r===null||t[n]>t[r])&&(r=n);return r}function at(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const r=at(t);if(r)return r}return null;default:return null}}function tn(e,t){if(!e.geojson)return null;const r=en(e.geojson);if(!r)return null;if(r==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":br(e.style),"fill-extrusion-opacity":C(e.style,"extrusionOpacity"),"fill-extrusion-height":xr(e.style),"fill-extrusion-base":Lr(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":dr(e.style),"fill-opacity":xe(e.style,Se(e.style,"fill-opacity",C(e.style,"fillOpacity"))),...ve(e.style)>0?{"fill-outline-color":Ko(e.style)}:{}}};if(r==="line"){const n=ur(e.style);return{type:"line",paint:{"line-color":we(e.style),"line-width":yr(e.style),"line-opacity":Ee(e.style),...n?{"line-dasharray":n}:{},"line-blur":ar(e.style)}}}return t&&C(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":re(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":vr(e.style),"circle-radius":Er(e.style),"circle-stroke-color":lr(e.style),"circle-stroke-width":cr(e.style,C(e.style,"strokeWidth")),"circle-opacity":xe(e.style,Se(e.style,"marker-opacity",C(e.style,"fillOpacity"))),"circle-stroke-opacity":Ee(e.style)}}}function rn(e){if(!e.style.labels?.enabled)return null;const{style:t}=ge({...e,opacity:1,visible:!0},e.geojson??null),r=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!r)return null;const{id:n,source:i,...o}=r,a={...o.layout};return delete a["text-font"],delete a.visibility,{...o,layout:a}}var st="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",lt=`        // Labels borrow a font the basemap style already serves glyphs for (as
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
`,ct=`        // Feature popups and hover tooltips, from content resolved at export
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
`,dt=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function on(e,t,r){const n=r?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${st}' crossorigin='anonymous'><\/script>`:"",i=P(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${ut(String(e.title||"Story Map"))}</title>
    <meta name='viewport' content='initial-scale=1,maximum-scale=1,user-scalable=no' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />
    <script src="https://unpkg.com/scrollama@3.2.0/build/scrollama.js" integrity="sha384-cQr5Cx9W8UDNyE09swPH4QMork1pq5sHUzY32DbxJ/WpWFSpr2MG8FGs/3pMjp2S" crossorigin="anonymous"><\/script>${n}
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
${dt}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
    </style>
</head>

<body>
    <div id="map"></div>
    <div id="story"></div>

    <script>
        var config = ${i};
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
${lt}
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

${ct}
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
`}function ut(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var nn="::label";function pt(e,t=[]){return he(e,t).filter(r=>r.visible)}function an(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function sn(e,t){const r=new Map(t.map(o=>[o.id,o]));let n=!1;const i=e.layers.map(o=>{if(o.type!=="geojson"||z(o,{cache:!0}))return o;const a=o.metadata?.embeddedGeoJSON,s=an(a)?a:z(r.get(o.id));return s?(n=!0,{...o,geojson:s}):o});return n?{...e,layers:i}:e}function ln(e,t){const r=Mt({identify:t})?.identify;return r===void 0?e:{...e,interaction:{...e.interaction,identify:r}}}function cn(e,t,r){return e.filter(n=>!n.hidden&&(n.standalone||t.has(n.id))).map(n=>({name:n.name,shape:n.shape,color:n.rows.length===0&&!n.gradient?n.headerSwatch?.color??null:null,...n.fieldLabel?{caption:n.fieldLabel}:{},rows:n.rows.filter(i=>!i.hidden).map(i=>({label:i.label,color:i.color,shape:i.shape,...i.size!==void 0?{size:i.size}:{}})),gradient:n.gradient?{colors:n.gradient.colors,min:n.gradient.minLabel??r.low,max:n.gradient.maxLabel??r.high}:null,opacity:n.opacity}))}function dn(e){const t=nr(rr(e.project)),r=e.markerImages??{},n=t.mapView,i={zoom:n.zoom,locale:ye()},o=[],a=[],s={},l={},p={},u=[];let f=!1;const h=new Set;for(const y of pt(t.layers,t.layerGroups??[])){const d=tt(y),c=it(d,r[d.id]);if(!c){o.push(d.name);continue}h.add(d.id);const m=ot(pn(d,t.interaction?.identify),i);m&&(s[d.id]=m,c.source.generateId=!0),typeof c.source.url=="string"&&c.source.url.startsWith("cog://")&&(f=!0);const b=r[d.id];c.layerSpec.type==="symbol"&&b&&(p[re(d.id)]={url:b.dataUrl,pixelRatio:b.pixelRatio});const v={layerOpacity:d.opacity},w=`${d.id}-source`;u.push(`            map.addSource(${P(w)}, ${P(c.source)});`);const L=un(d,c,b);if(L.unclustered&&a.push(d.name),L.specs.forEach((k,M)=>{const S=M===0?d.id:`${d.id}::${k.type}`;M>0&&m&&(l[S]=d.id);const x={...k,id:S,source:w};u.push(`            addProjectLayer(${P(x)}, ${P(d.beforeId??null)});`)}),c.labelSpec){const k={...c.labelSpec,id:`${d.id}${nn}`,source:w,paint:G(c.labelSpec.paint,["text-opacity"],v)};u.push(`            addLabelLayer(${P(k)});`)}}const g=t.preferences?.map?.projection??"globe";return{html:hn({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:et,projection:g,view:{center:n.center,zoom:n.zoom,bearing:n.bearing,pitch:n.pitch},labelGlyphs:nt,markerImages:p,popups:s,popupLayers:l,legend:fn(e.legend,h)},u.join(`
`),{title:e.title,lang:e.lang,usesCog:f}),skippedLayers:o,unclusteredLayers:a}}function un(e,t,r){const n={layerOpacity:e.opacity},i=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!i)return{specs:[{...t.layerSpec,...mn(e),paint:G(t.layerSpec.paint,Y(t.layerSpec.type),n)}],unclustered:!1};const{style:o}=ge({...e,visible:!0},i),a=[];for(const s of o.layers){const{id:l,source:p,layout:u,...f}=s,{visibility:h,...g}=u??{};if(!(f.type==="symbol"&&g["text-field"]!==void 0)){if(f.type==="circle"&&t.layerSpec.type==="symbol"&&r){a.push({...t.layerSpec,...f.minzoom!==void 0?{minzoom:f.minzoom}:{},...f.maxzoom!==void 0?{maxzoom:f.maxzoom}:{},...f.filter!==void 0?{filter:f.filter}:{},paint:G(t.layerSpec.paint,Y("symbol"),n)});continue}a.push(Object.keys(g).length>0?{...f,layout:g}:f)}}return{specs:a,unclustered:C(e.style,"pointRenderer")==="cluster"&&a.length>0&&a.every(s=>s.type==="circle"||s.type==="symbol")}}function pn(e,t){const r=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),n=e.popup??{};return{...e,popup:r?n:{...n,click:!1}}}function fn(e,t){if(!e)return null;const r=cn(e.entries,t,e);return r.length>0?{title:e.title,entries:r}:null}function mn(e){const t=(o,a)=>Number.isFinite(o)?Math.min(24,Math.max(0,o)):a,r=t(C(e.style,"minZoom"),0),n=t(C(e.style,"maxZoom"),24),i={};return Math.min(r,n)>0&&(i.minzoom=Math.min(r,n)),Math.max(r,n)<24&&(i.maxzoom=Math.max(r,n)),i}function gn(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function hn(e,t,r){const n=r.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${st}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${gn(r.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${ut(r.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${n}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${dt}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
${lt}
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
${ct}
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
`}async function ft(e){const t={};return await Promise.all(e.map(async r=>{if(!(r.type!=="geojson"||!C(r.style,"markerEnabled")))try{const n=await Qt(r.style);if(!n)return;t[r.id]={dataUrl:n.canvas.toDataURL("image/png"),pixelRatio:n.pixelRatio,iconSize:er(r.style)}}catch{}})),t}async function mt(e,t,r=E.getState().layers){const n=sn(e,r),i=n.layerGroups??[],o=qe(he(n.layers,i),n.legend??ce,{locale:D.language,resolveColormapColors:Nr});return dn({project:n,title:t,lang:D.language,markerImages:await ft(pt(n.layers,i)),legend:{title:n.legend?.title||ce.title,entries:o,low:D.t("legendPanel.low"),high:D.t("legendPanel.high")}})}var gt=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],ht=["bookmark","search","measure","minimap","print"],yt="geolibre-script-map-control",q=new Map;function yn(e,t){q.set(e,t)}function bn(){return[...q]}function vn(e){ne(e)&&q.delete(e)}function wn(){q.clear()}function ne(e){return gt.includes(e)}function bt(e){return ht.includes(e)}function xn(e){const t=E.getState();if(e==null)return t.setIdentifyLayer(null),null;const r=Array.isArray(e)?e:[e];if(r.length===0||r.some(i=>typeof i!="string"||!i))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(Pt),"all";const n=r.find(i=>!t.layers.some(o=>o.id===i));if(n!==void 0)throw new Error(`No layer with id "${n}"`);return t.setIdentifyState(Tt(r,t.layers.map(i=>i.id))),vt()}function vt(){const{identifyLayerId:e,identifyLayerIds:t}=E.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function Sn(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;return Object.keys(t).length>0?t:null}function wt(e,t){if(typeof t!="string"||!/^https?:\/\//i.test(t))throw new Error(`${e}: url must be an http(s) URL string`);return t}function Ln(e){let t;try{t=atob(e)}catch{throw new Error("addRasterBytes: data is not valid base64")}return Uint8Array.from(t,r=>r.charCodeAt(0))}function xt(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,r={};typeof t.bands=="string"&&(r.bands=t.bands),typeof t.colormap=="string"&&(r.colormap=t.colormap),typeof t.zoomTo=="boolean"&&(r.zoomTo=t.zoomTo),typeof t.beforeLayerId=="string"&&(r.beforeLayerId=t.beforeLayerId),(t.engine==="auto"||t.engine==="maplibre-gl-raster"||t.engine==="cog-tiler-wasm"||t.engine==="titiler")&&(r.engine=t.engine);for(const n of["rescaleMin","rescaleMax","nodata","opacity"]){const i=t[n];typeof i=="number"&&Number.isFinite(i)&&(r[n]=i)}return r}function En(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t=e,r={};typeof t.attribution=="string"&&(r.attribution=t.attribution),typeof t.visible=="boolean"&&(r.visible=t.visible),(t.scheme==="xyz"||t.scheme==="tms")&&(r.scheme=t.scheme),typeof t.beforeLayerId=="string"&&(r.beforeLayerId=t.beforeLayerId),t.metadata&&typeof t.metadata=="object"&&!Array.isArray(t.metadata)&&(r.metadata=t.metadata);for(const i of["tileSize","minzoom","maxzoom","opacity"]){const o=t[i];typeof o=="number"&&Number.isFinite(o)&&(r[i]=o)}const n=t.bounds;return Array.isArray(n)&&n.length===4&&n.every(i=>typeof i=="number"&&Number.isFinite(i))&&(r.bounds=n),r}function _(e){return{get current(){return e()}}}function kn(e,t,r,n){const i=new File([t],n,{type:"image/tiff"});return ue($(_(e)),i,{name:r})}function ie(e){return e.display_name||e.id.replace(/_/g," ")}async function ae(){const[e,t]=await Promise.allSettled([ir(),Ot()]);e.status==="rejected"&&console.warn("[GeoLibre] Could not load Whitebox catalog snapshot:",e.reason),t.status==="rejected"&&console.warn("[GeoLibre] Could not enumerate WASM tool manifests:",t.reason);const r=e.status==="fulfilled"?e.value.filter(i=>!i.locked):[],n=t.status==="fulfilled"?t.value:[];return Dt(r,n)}function se(){return[..._t,...de,...Nt]}function R(e){const t=e.layerId;if(typeof t!="string"||!t)throw new Error("layerId must be a non-empty string");return t}function X(e){if(!e||typeof e!="object")return null;const t=e;if(t.type==="FeatureCollection"&&Array.isArray(t.features))return t.features.length>0?X(t.features[0]):null;if(t.type==="Feature")return X(t.geometry);if(t.type==="Point"&&Array.isArray(t.coordinates)&&t.coordinates.length>=2&&Number.isFinite(t.coordinates[0])&&Number.isFinite(t.coordinates[1]))return{type:"Point",coordinates:[Number(t.coordinates[0]),Number(t.coordinates[1])]};if(t.type==="Polygon"&&Array.isArray(t.coordinates)&&t.coordinates.length>0){for(const r of t.coordinates){if(!Array.isArray(r)||r.length<4||!r.every(i=>Array.isArray(i)&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=180&&Math.abs(i[1])<=90))return null;const n=r.at(-1);if(r[0][0]!==n[0]||r[0][1]!==n[1])return null}return t}if(t.type==="MultiPolygon"&&Array.isArray(t.coordinates)&&t.coordinates.length>0){const r=t.coordinates[0];if(Array.isArray(r)&&r.length>0)return X({type:"Polygon",coordinates:r})}return null}function Cn(e){const t=St(e);if(t.invalid||t.count===0)return null;const r=t.maxLon>180&&t.maxLon-t.minLon<360?t.maxLon-360:t.maxLon;return pe([t.minLon,t.minLat,r,t.maxLat])}var le=new WeakMap;function Mn(e){const{getController:t}=e;let r=null;const n=o=>{const a=o?le.get(o):void 0;o&&le.delete(o),a?.(),r&&r!==a&&r(),r=null},i={getView:()=>t()?.readView()??null,getCenter:()=>t()?.readView().center??null,getBounds:()=>t()?.readView().bbox??null,flyTo:o=>(t()?.flyTo(o),null),fitBounds:o=>(t()?.fitBounds(o.bounds),null),setView:o=>(E.getState().setMapView(o),null),focusLocation:o=>{if(o.clear===!0)return n(t()),{cleared:!0};const a=t();let s=typeof o.lat=="number"&&Number.isFinite(o.lat)?o.lat:null,l=typeof o.lon=="number"&&Number.isFinite(o.lon)?o.lon:null,p=pe(o.bbox);const u=X(o.geojson),f=typeof o.label=="string"?o.label:void 0;if(u?.type==="Polygon"){const d=Cn(u);if(!d)throw new Error("Invalid focusLocation polygon");p??=d}if(u?.type==="Point")[l,s]=u.coordinates;else if(p&&(s===null||l===null)){const[d,c]=Wt(p);l??=d,s??=c}if(s===null||l===null||Math.abs(s)>90||Math.abs(l)>180)throw new Error("focusLocation requires valid coordinates, bbox, or geojson");n(a);const h=Ht(a,[l,s],p,u?.type==="Polygon"?u:void 0,typeof o.zoom=="number"?o.zoom:void 0,13,typeof o.pitch=="number"?o.pitch:void 0);let g=!1;const y=h?()=>{g||(g=!0,h())}:null;return r=y,a&&y&&le.set(a,y),{focused:!0,...f?{label:f}:{},center:[l,s],...p?{bbox:p}:{}}},identify:o=>{const a=o.lngLat,s=typeof o.layerId=="string"?o.layerId:void 0;return t()?.identifyFeatures(a,s)??[]},getLayerFeatures:o=>{const a=R(o),s=E.getState().layers.find(l=>l.id===a);if(!s)throw new Error(`No layer with id "${a}"`);return z(s)?.features??[]},getSelectedFeatures:()=>{const o=E.getState(),{selectedLayerId:a,selectedFeatureId:s}=o;if(!a||!s)return[];const l=o.layers.find(u=>u.id===a),p=(z(l)?.features??[]).find((u,f)=>String(u.id??f)===s);return p?[p]:[]},getDrawnFeatures:()=>{const o=[];for(const a of E.getState().layers)a.metadata.sourceKind==="geoeditor-sketches"&&o.push(...a.geojson?.features??[]);return o},listLayers:()=>E.getState().layers.map(o=>({id:o.id,name:o.name,type:o.type,visible:o.visible,opacity:o.opacity})),addGeoJsonLayer:o=>{const a=String(o.name??"GeoJSON"),s=o.geojson,l=E.getState().addGeoJsonLayer(a,s),p=Sn(o.style);return p&&E.getState().setLayerStyle(l,p),l},addTileLayer:o=>{const a=wt("addTileLayer",o.url),s=$(_(t));if(!s.addTileLayer)throw new Error("addTileLayer: not available in this app");return s.addTileLayer(String(o.name??"Tile layer"),a,En(o.options))},addCogLayer:async o=>{const a=wt("addCogLayer",o.url),s=$(_(t));if(!s.addCogLayer)throw new Error("addCogLayer: not available in this app");return s.addCogLayer(String(o.name??"COG"),a,xt(o.options))},addRasterBytes:async o=>{if(typeof o.data!="string"||!o.data)throw new Error("addRasterBytes: data must be a base64-encoded GeoTIFF");const a=String(o.name??"Raster"),s=new File([Ln(o.data)],`${a}.tif`,{type:"image/tiff"}),{colormap:l,rescaleMin:p,rescaleMax:u,nodata:f,opacity:h,beforeLayerId:g,zoomTo:y}=xt(o.options);return ue($(_(t)),s,{name:a,...g?{beforeId:g}:{},...y!==void 0?{zoomTo:y}:{},state:{...l!==void 0?{colormap:l}:{},...p!==void 0&&u!==void 0?{rescale:[[p,u]]}:{},...f!==void 0?{nodata:f}:{},...h!==void 0?{opacity:h}:{}}})},removeLayer:o=>(E.getState().removeLayer(R(o)),null),setVisibility:o=>(E.getState().setLayerVisibility(R(o),!!o.visible),null),setOpacity:o=>{const a=R(o),s=Number(o.opacity);if(!Number.isFinite(s))throw new Error("setOpacity: opacity must be a finite number");return E.getState().setLayerOpacity(a,Math.min(1,Math.max(0,s))),null},setStyle:o=>(E.getState().setLayerStyle(R(o),o.style),null),setLabels:o=>{const a=R(o),s=E.getState().layers.find(u=>u.id===a);if(!s)throw new Error(`No layer with id "${a}"`);const l=o.labels;if(!l||typeof l!="object"||Array.isArray(l))throw new Error("setLabels: labels must be an object");const p={...s.style.labels,...l};if(typeof p.minZoom=="number"&&typeof p.maxZoom=="number"&&p.minZoom>p.maxZoom)throw new Error(`setLabels: merged minZoom (${p.minZoom}) must be <= maxZoom (${p.maxZoom})`);return E.getState().setLayerStyle(a,{labels:p}),p},setFilter:o=>{const a=R(o);if(!E.getState().layers.find(l=>l.id===a))throw new Error(`No layer with id "${a}"`);let s=o.expression;if(typeof s=="string"){const l=s.trim();if(!l)s=null;else try{s=JSON.parse(l)}catch{throw new Error("setFilter: expression string is not valid JSON")}}if(s==null)return E.getState().setLayerFilterExpression(a,null),null;if(!Array.isArray(s))throw new Error("setFilter: expression must be a MapLibre expression array or null");if(s.length===0)return E.getState().setLayerFilterExpression(a,null),null;if(typeof s[0]!="string"||!s[0].trim())throw new Error("setFilter: expression must start with an operator string");return E.getState().setLayerFilterExpression(a,s),s},setRenderer:o=>{const a=o.renderer;if(a!=="maplibre"&&a!=="cesium"&&a!=="mapbox"&&a!=="arcgis")throw new Error(`setRenderer: renderer must be "maplibre", "cesium", "mapbox", or "arcgis", got ${JSON.stringify(a)}`);return E.getState().setPrimaryRenderer(a),a},setBasemap:o=>{const a=o.url;if(typeof a!="string"||!/^https?:\/\//i.test(a)&&!a.startsWith("/"))throw new Error("setBasemap: url must be an http(s) or root-relative URL string");return E.getState().setBasemapStyleUrl(a),null},setIdentify:o=>xn(o.layerId),getIdentify:()=>vt(),setControlVisible:o=>{const a=o.control,s=!!o.visible,l=o.options;if(l!==void 0&&(l===null||typeof l!="object"||Array.isArray(l)))throw new Error("setControlVisible: options must be an object");if(bt(a)){const p=$(_(t));return s?l===void 0?p.openControlPanel(a):p.openControlPanel(a,l):p.closeControlPanel(a),s}if(l!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(ne(a))return yn(a,s),t()?.setBuiltInControlVisible(a,s),window.dispatchEvent(new CustomEvent(yt,{detail:{control:a,visible:s}})),s;throw new Error(`setControlVisible: unknown control ${JSON.stringify(a)}; expected one of ${[...ht,...gt].join(", ")}`)},zoomToLayer:o=>{const a=R(o),s=E.getState().layers.find(l=>l.id===a);if(!s)throw new Error(`No layer with id "${a}"`);return t()?.fitLayer(s),null},listAlgorithms:()=>se().map(o=>({id:o.id,name:o.name,group:o.group,description:o.description,parameters:o.parameters})),runAlgorithm:async o=>{const a=o.id,s=se().find(h=>h.id===a);if(!s)throw new Error(`Unknown algorithm "${a}"`);const l=[],p=[],u=fe({kind:"algorithm",toolId:s.id,toolName:s.name,engine:"client",parameters:o.params??{}});let f=null;try{const{createDuckDbCapability:h}=await Vr(async()=>{const{createDuckDbCapability:y}=await import("./duckdb-processing-CcULykYI.js");return{createDuckDbCapability:y}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),g={layers:E.getState().layers,parameters:o.params??{},log:y=>{y.startsWith("Error:")&&(f=y.slice(6).trim()),l.push(y)},fitBounds:y=>t()?.fitBounds(y),addResultLayer:(y,d)=>{if(!d.features.length){l.push(`No features produced for "${y}"`);return}const c=E.getState().addGeoJsonLayer(y,d);u.addOutputLayer(y),p.push(c);const m=E.getState().layers.find(b=>b.id===c);m&&t()?.fitLayer(m)},duckdb:h(),viewportBounds:()=>t()?.readView()?.bbox??null};await jt(s,g)}catch(h){throw u.finish("error",h instanceof Error?h.message:String(h)),h}return f?u.finish("error",f):u.finish("success"),{logs:l,resultLayerIds:p}},listWhiteboxTools:async()=>(await ae()).map(o=>({id:o.id,name:ie(o),category:o.category??o.taxonomy_category??"General",description:o.summary??"",parameters:o.params??[]})),runWhiteboxTool:async o=>{const a=String(o.id??""),s=(await ae()).find(g=>g.id===a);if(!s)throw new Error(`Unknown Whitebox tool "${a}"`);const l=o.params??{},p={...l},u={},f=E.getState().layers;for(const g of s.params??[]){const y=me(g);if(!y.endsWith("_in"))continue;const d=l[g.name],c=(Array.isArray(d)?d:[d]).map(v=>typeof v=="string"?f.find(w=>w.id===v):void 0);if(c.every(v=>!v))continue;if(c.some(v=>!v))throw new Error(`Not every layer supplied for "${g.name}" could be resolved`);const m=c.filter(v=>v!==void 0),b=[];for(const v of m){if(!Xt(v,g))throw new Error(`Layer "${v.name}" (${v.type}) cannot be used as ${y} for "${g.name}"`);if(y==="vector_in"){const w=z(v);if(!w)throw new Error(`Layer "${v.name}" has no in-memory GeoJSON for "${g.name}"`);b.push({name:v.name,kind:y,geojson:w})}else{const w=await qt(v,{maxBytes:$t(y==="raster_in"||y==="lidar_in"?y:"file_in"),inputName:g.name});if(!w)throw new Error(`Layer "${v.name}" is not fetchable for "${g.name}"`);b.push({name:v.name,kind:y,bytes:w})}}delete p[g.name],u[g.name]=b.length===1?b[0]:b}const h=fe({kind:"whitebox",toolId:s.id,toolName:ie(s),engine:"wasm",parameters:l});try{const g=await Gt({tool_id:s.id,parameters:p,tool:s,layer_inputs:u,include_pro:!1,tier:"open"});if(g.status!=="succeeded")throw new Error(g.error||g.messages.join(`
`)||`Whitebox tool ${a} failed`);const y=[],d=[];for(const[c,m]of Object.entries(g.outputs)){const b=`${ie(s)} ${c.replace(/_/g," ")}`;if(m&&typeof m=="object"&&m.type==="FeatureCollection"){const v=E.getState().addGeoJsonLayer(b,m);y.push(v),h.addOutputLayer(b)}else if(m instanceof Uint8Array){const v=s.params?.find(L=>L.name===c),w=v?me(v):"";if((w==="file_out"||w==="vector_out")&&!Yt(m))d.push(`Output "${c}" (${w}, ${m.length} bytes) is a file, not a map layer; run this tool from Processing to download it.`);else{const L=await kn(t,m,b,`${s.id}_${c}.tif`);y.push(L),h.addOutputLayer(b)}}}return h.finish("success"),{logs:[...g.messages,...d],resultLayerIds:y}}catch(g){const y=g instanceof Error?g.message:String(g);throw h.finish("error",y),g}},runModelBuilder:async o=>{const a=Ct(o.graph);if(!a)throw new Error("runModelBuilder: graph is invalid");const s=Zt(de,await ae()),l=new Map(s.map(c=>[c.key,c])),p=(c,m)=>c&&m?l.get(`${c}:${m}`):void 0;for(const c of a.nodes)if(c.kind==="iterate-features"||c.kind==="iterate-rasters"||c.kind==="collect-results")throw new Error(`runModelBuilder: Iteration nodes ("${c.kind}") are not supported via scripting API execution; run this model in Model Builder to execute iterators.`);const u=Ft(a,p);if(u.length)throw new Error(u.map(c=>c.message).join(`
`));const f=zt(a);if(!f)throw new Error("The model contains a loop.");const h=new Map;for(const c of a.edges){const m=h.get(c.to)??[];m.push(c),h.set(c.to,m)}const g="__SKIPPED__",y=new Map,d=[];for(const c of f){const m=h.get(c.id)??[];let b=!1,v=!1,w=m.length>0;for(const S of m){const x=y.get(S.from)?.get(S.fromPort);x===g?v=!0:(x!==void 0&&(b=!0),w=!1)}if(c.kind==="conditional-merge"?b&&(w=!1):v&&(w=!0),w){const S=c.kind==="tool"?p(c.provider,c.toolId):void 0,x=Vt(c,S),T=new Map;for(const A of x.outputs)T.set(A.id,g);y.set(c.id,T);continue}if(c.kind==="input"){const S=c.layerId??"";if(!E.getState().layers.some(x=>x.id===S))throw new Error(`No layer with id "${S}"`);y.set(c.id,new Map([["out",S]]));continue}if(c.kind==="output"){const S=h.get(c.id)?.[0],x=S?y.get(S.from)?.get(S.fromPort):void 0;if(x===g)continue;if(!x)throw new Error(`No result reached output "${c.name??c.id}"`);c.name?.trim()&&E.getState().updateLayer(x,{name:c.name}),d.push(x);continue}if(c.kind==="conditional-switch"){const S=h.get(c.id)?.find(N=>N.toPort==="input")??h.get(c.id)?.[0],x=S?y.get(S.from)?.get(S.fromPort):Bt(c);if(!x||x===g){y.set(c.id,new Map([["true",g],["false",g]]));continue}const T=E.getState().layers.find(N=>N.id===x),A=T?.type==="geojson"&&T.geojson;Rt({inputValue:A?{kind:"vector",geojson:T.geojson}:T?{kind:"raster",bytes:new Uint8Array,name:T.name}:void 0,parameters:c.parameters})?y.set(c.id,new Map([["true",x],["false",g]])):y.set(c.id,new Map([["true",g],["false",x]]));continue}if(c.kind==="conditional-merge"){const S=h.get(c.id)?.find(j=>j.toPort==="true"),x=h.get(c.id)?.find(j=>j.toPort==="false"),T=S?y.get(S.from)?.get(S.fromPort):void 0,A=x?y.get(x.from)?.get(x.fromPort):void 0,N=T&&T!==g?T:A&&A!==g?A:void 0;N?y.set(c.id,new Map([["out",N]])):y.set(c.id,new Map([["out",g]]));continue}const L=p(c.provider,c.toolId);if(!L||!c.provider||!c.toolId)throw new Error(`Unknown Model Builder tool "${c.toolId??""}"`);const k={...c.parameters??{}};for(const S of h.get(c.id)??[]){const x=y.get(S.from)?.get(S.fromPort);if(!x)throw new Error(`No result reached "${L.name}"`);k[S.toPort]=x}const M=(await(c.provider==="whitebox"?i.runWhiteboxTool:i.runAlgorithm)({id:c.toolId,params:k}))?.resultLayerIds;if(!Array.isArray(M)||M.length<L.outputs.length)throw new Error(`"${L.name}" did not produce its expected map outputs.`);y.set(c.id,new Map(L.outputs.map((S,x)=>[S.id,String(M[x])])))}return{outputLayerIds:d}},toImage:async()=>{const o=t();if(!o)throw new Error("The map is not ready yet");return tr(await o.captureImage())},toLightweightHtml:async o=>{const{layers:a,projectGeneration:s}=E.getState(),l=await Fe(a);if(E.getState().projectGeneration!==s)throw new Error("The project changed while the page was being built; export again.");const p=ln(Kt(_(t),{layers:l}),o.identify);return mt(p,typeof o.title=="string"&&o.title.trim()?o.title:p.name,a)}};return i}export{Eo as A,Ur as B,Do as C,to as D,eo as E,Fe as F,Ae as I,Hr as L,xo as M,Zr as N,mo as O,ze as P,Dr as R,Go as S,Lo as T,Re as V,Ho as _,vn as a,Wo as b,bt as c,Yo as d,rt as f,Ke as g,Je as h,wn as i,$e as j,wo as k,mt as l,Qe as m,Mn as n,bn as o,Ze as p,yt as r,ne as s,se as t,ft as u,qe as v,Vo as w,Uo as x,I as y,Wr as z};
