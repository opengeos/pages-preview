import{a as _}from"./i18n-DoxO-kHf.js";import{V as it,y as at,yn as Q}from"./project-D3o0eA1_.js";import{c as v}from"./style-CMl6-MrN.js";import{V as st,at as lt,i as D,it as ct,z as pt}from"./store-D-m0btYU.js";import"./src-B_AOcB8y.js";import{A as ee,E as dt,F as te,H as ut,I as mt,L as ft,N as gt,O as ht,P as re,T as ne,V as yt,W as bt,b as vt,d as xt,f as oe,g as wt,h as St,i as Lt,j as kt,k as ie,n as Et,o as Ct,q as Mt,r as Tt,t as zt}from"./vector-color-BZsHzeTQ.js";import{o as ae}from"./label-number-format-NE2Oh4ML.js";import{a as At,b as Rt,c as Pt,g as It,h as Nt,l as Ot,o as _t,u as se,y as le}from"./popup-CLA79OcM.js";import{l as F,n as Ft,p as jt}from"./vector-dataset-store-CcLxX9tA.js";import{t as ce}from"./layer-groups-Ck3fLNz_.js";import{i as $t,o as U,r as pe}from"./credentials-CXTl4Vbo.js";import{n as Vt,t as Gt}from"./visibility-CG0Li-zT.js";import{u as Bt}from"./raster-project-data-ClfwLQmL.js";import{Ht as Dt,zt as Ut}from"./headless-Dtzagx-a.js";import{t as de}from"./mapbox-style-export-OUYhPo-I.js";import{F as Ht}from"./maplibre-raster-CY9xj2Gd.js";import{t as Yt}from"./colormap-colors-C3ZHW-tM.js";import{ct as Wt,s as Xt}from"./usePlugins-CRoS4qjb.js";import{u as qt}from"./maplibre-vector-D1tD6Aiy.js";import{u as ue}from"./xyz-url-BGeh0pFa.js";import{n as Jt,t as me}from"./csv-CNyXUx9B.js";import{a as Kt,c as Zt,i as Qt,l as fe,o as er,t as tr}from"./print-legend-CDc5yusX.js";var ge={"stevens-pink-blue":[["#e8e8e8","#ace4e4","#5ac8c8"],["#dfb0d6","#a5add3","#5698b9"],["#be64ac","#8c62aa","#3b4994"]],"joshua-purple-teal":[["#f3f3f3","#b4d3e1","#509dc2"],["#f3e6b3","#b3b3b3","#376387"],["#f3b300","#b36600","#000000"]],"brown-blue":[["#e8e8e8","#b5c0da","#6c83b5"],["#b8d6be","#90b2b3","#567994"],["#73ae80","#5a9178","#2a5a5b"]],"viridian-gold":[["#f2f2f2","#c8e0c5","#4c9b6b"],["#f0d599","#b3b689","#3b7660"],["#e09f3e","#9e6b2e","#264653"]]},rr=[["#e8e8e8","#c8e4e6","#87c9d2","#3ca2b8"],["#e3c4dc","#bcc0d8","#7da3c4","#367ca9"],["#d28bc4","#a985be","#6d6da8","#2f538f"],["#ad4e9f","#8a4696","#583482","#242264"]];function A(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(e==null||typeof e=="boolean")return null;if(typeof e=="string"){if(e.trim()==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}return null}function he(e,t,n){if(e.length===0)return Array.from({length:t-1},(s,l)=>(l+1)/t);const r=[...e].sort((s,l)=>s-l),o=r[0],i=r[r.length-1];if(o===i)return Array.from({length:t-1},()=>o);const a=[];if(n==="equal-interval"){const s=(i-o)/t;for(let l=1;l<t;l++)a.push(o+s*l);return a}for(let s=1;s<t;s++){const l=s/t*(r.length-1),f=Math.floor(l),d=Math.min(r.length-1,Math.ceil(l)),p=l-f;a.push(r[f]+(r[d]-r[f])*p)}return a}function ye(e,t){for(let n=0;n<t.length;n++)if(e<=t[n])return n;return t.length}function nr(e,t){const n=t.gridSize??3,r=t.method??"quantile",o=t.missingColor??"#cbd5e1",i=n===4?rr:ge[t.palette??"stevens-pink-blue"],a=[],s=[];for(const x of e){const S=A(x.properties?.[t.xField]),w=A(x.properties?.[t.yField]);S!==null&&a.push(S),w!==null&&s.push(w)}const l=he(a,n,r),f=he(s,n,r),d=e.map((x,S)=>{const w=A(x.properties?.[t.xField]),k=A(x.properties?.[t.yField]);if(w===null||k===null)return{index:S,row:-1,col:-1,color:o,valid:!1};const M=ye(w,l),E=ye(k,f);return{index:S,row:E,col:M,color:i[E][M],valid:!0}}),p=["get",t.xField],h=["get",t.yField],y=x=>["any",...["0","1","2","3","4","5","6","7","8","9"].map(S=>["in",S,x])],b=["any",["all",["==",["typeof",p],"number"],["==",["-",p,p],0]],["all",["==",["typeof",p],"string"],y(p),["==",["to-number",p,0],["to-number",p,1]],["==",["-",["to-number",p,0],["to-number",p,0]],0]]],c=["any",["all",["==",["typeof",h],"number"],["==",["-",h,h],0]],["all",["==",["typeof",h],"string"],y(h),["==",["to-number",h,0],["to-number",h,1]],["==",["-",["to-number",h,0],["to-number",h,0]],0]]],u=["to-number",p,0],m=["to-number",h,0],g=["all",["has",t.xField],["has",t.yField],b,c],L=["case"];for(let x=0;x<n;x++)for(let S=0;S<n;S++){const w=[g];S>0&&w.push([">",u,l[S-1]]),S<n-1&&w.push(["<=",u,l[S]]),x>0&&w.push([">",m,f[x-1]]),x<n-1&&w.push(["<=",m,f[x]]),L.push(["all",...w],i[x][S])}return L.push(o),{gridSize:n,xBreaks:l,yBreaks:f,matrix:i,features:d,colorExpression:L}}function H(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function be(e,t){const n=e.length,r=Math.max(12,Math.min(64,t?.cellSize??24)),o=26,i=n*r,a=i+o+12,s=i+o+12,l=[];for(let p=0;p<n;p++)for(let h=0;h<n;h++){const y=8+(n-1-p)*r,b=o+h*r,c=H(e[p][h]);l.push(`<rect x="${b}" y="${y}" width="${r}" height="${r}" fill="${c}" stroke="#ffffff" stroke-width="0.75" />`)}const f=H(t?.xLabel??"X ->"),d=H(t?.yLabel??"Y ->");return[`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${s}" viewBox="0 0 ${a} ${s}" role="img" aria-label="Bivariate legend">`,...l,`<text x="${o+i/2}" y="${8+i+16}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor">${f}</text>`,`<text x="12" y="${8+i/2}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="currentColor" transform="rotate(-90 12 ${8+i/2})">${d}</text>`,"</svg>"].join("")}function or(e,t,n,r){const o=Math.max(0,Math.min(1,r?.minOpacity??.12)),i=Math.max(o,Math.min(1,r?.maxOpacity??.95)),a=Math.max(0,Math.min(1,r?.missingOpacity??.08));let s=1/0,l=-1/0;for(const d of e){const p=A(d.properties?.[n]);p!==null&&(p<s&&(s=p),p>l&&(l=p))}(!Number.isFinite(s)||!Number.isFinite(l))&&(s=0,l=1);const f=l-s;return e.map((d,p)=>{const h=A(d.properties?.[t]),y=A(d.properties?.[n]);if(y===null)return{index:p,value:h,alphaWeight:null,opacity:a};const b=f>0?Math.max(0,Math.min(1,(y-s)/f)):1;return{index:p,value:h,alphaWeight:y,opacity:o+(i-o)*b}})}function ir(e,t,n){return n.map((r,o)=>{const i=`${e}__stack_${o}_${r.kind}`;switch(r.kind){case"glow":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-blur":r.blur,"line-opacity":r.opacity??.45}};case"casing":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-opacity":r.opacity??1}};case"stroke":return{id:i,source:t,type:"line",paint:{"line-color":r.color,"line-width":r.width,"line-opacity":r.opacity??1,...r.dasharray&&r.dasharray.length>0?{"line-dasharray":[...r.dasharray]}:{}}};case"fill":return{id:i,source:t,type:"fill",paint:{"fill-color":r.color,"fill-opacity":r.opacity??.85}};case"hatch":return{id:i,source:t,type:"fill",paint:{"fill-pattern":r.patternId,"fill-opacity":r.opacity??.65}}}})}function ar(e,t){const n=Math.max(4,Math.min(64,Math.round(t?.segments??24))),r=t?.curvature??.25,o=t?.minWidth??1,i=Math.max(o,t?.maxWidth??8);let a=1/0,s=-1/0;for(const d of e)Number.isFinite(d.weight)&&(d.weight<a&&(a=d.weight),d.weight>s&&(s=d.weight));(!Number.isFinite(a)||!Number.isFinite(s))&&(a=0,s=1);const l=s-a,f=[];for(let d=0;d<e.length;d++){const p=e[d],[h,y]=p.origin,[b,c]=p.destination;if(!Number.isFinite(h)||!Number.isFinite(y)||!Number.isFinite(b)||!Number.isFinite(c))continue;const u=b-h,m=c-y,g=(h+b)/2,L=(y+c)/2,x=g-m*r,S=Math.max(-90,Math.min(90,L+u*r)),w=[];for(let E=0;E<=n;E++){if(E===0){w.push([h,y]);continue}if(E===n){w.push([b,c]);continue}const z=E/n,R=1-z,nt=R*R*h+2*R*z*x+z*z*b,ot=Math.max(-90,Math.min(90,R*R*y+2*R*z*S+z*z*c));w.push([nt,ot])}const k=Number.isFinite(p.weight)&&l>0?Math.max(0,Math.min(1,(p.weight-a)/l)):.5,M=o+(i-o)*k;f.push({type:"Feature",id:p.id??`flow-${d}`,geometry:{type:"LineString",coordinates:w},properties:{...p.properties??{},weight:p.weight,strokeWidth:M}})}return{type:"FeatureCollection",features:f}}function sr(e){return e.map(t=>t.geojson&&it(t.geojson)?{...t,geojson:{...t.geojson}}:t)}async function ve(e,t){const n=new Map(t),r=t?e.filter(o=>!t.has(o.id)):e;if(r.length>0)for(const[o,i]of await qt(r))n.set(o,i);return Wt(e,n)}async function lr(e){return sr(await ve(e.map(Bt)))}var cr=new Set(["geojson","flatgeobuf","geoparquet","vector-tiles","pmtiles","duckdb-query","deckgl-viz"]),pr=new Set(["lidar","gaussian-splat","3d-tiles","video","image"]);function xe(e){return cr.has(e.type)||pr.has(e.type)?!1:e.type==="mbtiles"?e.metadata.tileType==="raster"||e.source.type==="raster":!0}var dr="#94a3b8";function ur(e){return typeof e=="string"?e:null}function we(e){if(xe(e))return"raster";const t=ur(e.metadata?.geometryType);if(t==="point")return"circle";if(t==="line")return"line";if(t==="polygon")return"square";const n=e.geojson?.features;if(n&&n.length>0){let o=!1,i=!1,a=!1;for(const s of n.slice(0,500)){const l=s.geometry?.type??"";l.includes("Polygon")?o=!0:l.includes("LineString")?i=!0:l.includes("Point")&&(a=!0)}if(o)return"square";if(i)return"line";if(a)return"circle"}const r=jt(e);if(r){const o=Ft(r.geometryType);return o==="point"?"circle":o==="line"?"line":"square"}return"square"}function mr(e){return{color:Zt(e)[0]?.color??dr,shape:we(e)}}var fr=1024,Se="viridis";function gr(e,t,n=fr){const r=new Map;for(let o=0;o<e.length;o++){const i=e[o];if(Number.isNaN(i)||t!==null&&i===t)continue;const a=r.get(i);if(a===void 0){if(r.size>=n)return null;r.set(i,1)}else r.set(i,a+1)}return r}function hr(e){try{const t=new URL(e);return t.pathname+=".aux.xml",t.toString()}catch{return null}}function yr(e){return e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,"&")}function j(e,t){return e.match(new RegExp(`<${t}(?:\\s[^>]*)?>[\\s\\S]*?</${t}>`,"g"))??[]}function Y(e,t){const n=new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`).exec(e);return n?yr(n[1]).trim():""}function $(e,t){const n=new RegExp(`^<[^>]*\\b${t}="([^"]*)"`).exec(e);if(!n)return null;const r=Number(n[1]);return Number.isFinite(r)?r:null}var br=1,vr=2,xr=3,wr=5,Sr=6,Lr=7,kr=8,Er=new Set(["value"]),Cr=new Set(["count","histogram","pixelcount"]),Mr=new Set(["label","name","class_name","classname"]);function Tr(e,t=1){const n=j(e,"PAMRasterBand").find(c=>($(c,"band")??1)===t)??null;if(!n)return null;const r=j(n,"GDALRasterAttributeTable")[0];if(!r)return null;let o=null,i=null,a=null,s=null,l=null,f=null;for(const c of j(r,"FieldDefn")){const u=$(c,"index");if(u===null)continue;const m=Number(Y(c,"Usage")),g=Y(c,"Name").toLowerCase();m===wr||m===xr?o??=u:m===br?i??=u:m===vr?a??=u:m===Sr?s??=u:m===Lr?l??=u:m===kr?f??=u:Er.has(g)?o??=u:Cr.has(g)?i??=u:Mr.has(g)&&(a??=u)}const d=$(r,"Row0Min"),p=$(r,"BinSize");if(o===null&&!(d!==null&&p!==null&&p>0))return null;const h=(c,u)=>{if(u===null)return null;const m=Number(c[u]);return Number.isFinite(m)?Math.max(0,Math.min(255,Math.round(m))):null},y=c=>(c.match(/<F(?:\s[^>]*)?\/>|<F(?:\s[^>]*)?>[\s\S]*?<\/F>/g)??[]).map(u=>u.endsWith("/>")?"":Y(u,"F")),b=[];for(const[c,u]of j(r,"Row").entries()){const m=y(u),g=o===null?d+c*p:Number(m[o]);if(!Number.isFinite(g))continue;const L={value:g};if(i!==null){const k=Number(m[i]);Number.isFinite(k)&&k>=0&&(L.count=k)}a!==null&&m[a]&&(L.label=m[a]);const x=h(m,s),S=h(m,l),w=h(m,f);x!==null&&S!==null&&w!==null&&(L.color=Mt({r:x,g:S,b:w})),b.push(L)}return b.length===0?null:b.sort((c,u)=>c.value-u.value)}var zr=1,Ar=2,Rr=9001,Pr=111132,Ir=111320;function Nr(e){const t=Number(e.geoKeys.GTModelTypeGeoKey);if(t===zr){const n=e.geoKeys.ProjLinearUnitsGeoKey;return n!==void 0&&Number(n)!==Rr?null:Math.abs(e.resX*e.resY)}if(t===Ar){const n=e.height*e.resY/2,r=e.flipY?e.originY+n:e.originY-n;if(!Number.isFinite(r)||Math.abs(r)>90)return null;const o=Ir*Math.cos(r*Math.PI/180);return Math.abs(e.resX*o*e.resY*Pr)}return null}function Or(e,t={}){const n=[...e.keys()].sort((i,a)=>i-a),r=new Map((t.rat??[]).map(i=>[i.value,i])),o=ut(yt(Se).colors,n.length);return n.map((i,a)=>{const s=r.get(i);return{value:i,count:e.get(i)??0,label:s?.label??String(i),color:s?.color??t.palette?.get(i)??o[a]??"#808080"}})}function Le(e){const t=e.metadata.rasterAttributeTable;if(!t||typeof t!="object"||Array.isArray(t))return null;const n=t,r=typeof n.band=="number"&&Number.isInteger(n.band)&&n.band>=1?n.band:null;if(r===null||!Array.isArray(n.rows))return null;const o=[];for(const i of n.rows){if(!i||typeof i!="object"||Array.isArray(i))continue;const a=i;if(typeof a.value!="number"||!Number.isFinite(a.value)||typeof a.count!="number"||!Number.isFinite(a.count)||a.count<0)continue;const s=typeof a.color=="string"?bt(a.color):null;s&&o.push({value:a.value,count:a.count,label:typeof a.label=="string"?a.label:String(a.value),color:s})}return o.length===0||o.length>1024?null:(o.sort((i,a)=>i.value-a.value),{band:r,rows:o,pixelAreaM2:typeof n.pixelAreaM2=="number"&&Number.isFinite(n.pixelAreaM2)&&n.pixelAreaM2>0?n.pixelAreaM2:null})}function _r(e){let t=.5;for(let r=1;r<e.length;r++)t=Math.min(t,(e[r]-e[r-1])/2);t>0||(t=.5);const n=[e[0]-t];for(let r=1;r<e.length;r++)n.push((e[r-1]+e[r])/2);return n.push(e[e.length-1]+t),n}function Fr(e){if(e.length===0||e.length>256)return null;let t=e.map(o=>o.value),n=e.map(o=>o.color);e.length===1&&(t=[t[0]-.25,t[0]+.25],n=[n[0],n[0]]);const r=_r(t);return{symbology:{classified:!0,ramp:Se,customColors:n,method:"manual",classCount:t.length,breaks:r},rescale:[[r[0],r[r.length-1]]]}}function jr(e,t){const n=e.reduce((i,a)=>i+a.count,0),r=["value","count","percent"];t!==null&&r.push("area_m2"),r.push("color","label");const o=[r.map(me).join(",")];for(const i of e){const a=[i.value,i.count,n>0?(i.count/n*100).toFixed(2):"0.00"];t!==null&&a.push((i.count*t).toFixed(1)),a.push(i.color,Jt(i.label)),o.push(a.map(me).join(","))}return o.join(`
`)}var P="#94a3b8",$r=6,ke="custom:";function Vr(e,t){return`${e}::p:${t}`}function C(e,t){const n=Math.abs(e),r=Math.round(n/100)/10,o={minimumFractionDigits:1,maximumFractionDigits:1};return r>=1e3?`${(e/1e6).toLocaleString(t,o)}M`:n>=1e4?`${(e/1e3).toLocaleString(t,o)}K`:Number.isInteger(e)?e.toLocaleString(t):e.toLocaleString(t,{maximumFractionDigits:2})}function Ee(e,t,n){const r=C(e[t],n);return t>=e.length-1?`≥ ${r}`:`${r} – ${C(e[t+1],n)}`}function Ce(e,t){const n=e?.label?.trim();return n||t}function W(e,t,n){return e+(t-e)*n}function Gr(e,t,n,r){const o=e.slice(0,100);if(t==="categorized")return o.map(a=>({label:a.label?.trim()||String(a.value??""),color:a.color||P,shape:n}));const i=o.map(a=>Number(a.value));return o.map((a,s)=>({label:a.label?.trim()||Ee(i,s,r),color:a.color||P,shape:n}))}function Br(e,t){const{rules:n,elseRule:r}=Et(e.style),o=n.slice(0,100).map(i=>({label:i.label||JSON.stringify(i.filter),color:i.color,shape:t}));return r&&oe(r.color)&&o.push({label:r.label||"Other",color:r.color,shape:t}),o}function X(e){if(!Array.isArray(e)||e.length!==3)return null;const[t,n,r]=e;if(typeof t!="string"||!["<","<=",">",">=","==","!="].includes(t))return null;const o=l=>Array.isArray(l)&&l[0]==="get"&&typeof l[1]=="string"?l[1]:null,i=l=>typeof l=="number"||typeof l=="string"?l:null,a=o(n)??o(r),s=i(r)??i(n);return a===null||s===null?null:{op:o(n)===null?{"<":">","<=":">=",">":"<",">=":"<="}[t]??t:t,property:a,value:s}}function I(e,t){return typeof e=="number"?C(e,t):e}function Dr(e,t){if(Array.isArray(e)&&e[0]==="all"&&e.length===3){const o=X(e[1]),i=X(e[2]);if(o&&i&&o.property===i.property){const a=o.op.startsWith(">")?o:i.op.startsWith(">")?i:null,s=o.op.startsWith("<")?o:i.op.startsWith("<")?i:null;if(a&&s)return`${I(a.value,t)} – ${I(s.value,t)}`}}const n=X(e);if(!n)return null;const r=I(n.value,t);return n.op==="=="?r:`${{"<":"<","<=":"≤",">":">",">=":"≥","!=":"≠"}[n.op]} ${r}`}function N(e){if(Array.isArray(e)){if(e[0]==="get"&&typeof e[1]=="string")return e[1];for(const t of e){const n=N(t);if(n)return n}}}function Me(e,t,n){if(!Array.isArray(e))return null;const r=Ur(e,t,n);if(r)return r;for(const o of e){const i=Me(o,t,n);if(i)return i}return null}function Ur(e,t,n){const r=e[0];if(r==="step"&&e.length>=5&&typeof e[2]=="string"){const o=e[2],i=[],a=[];for(let s=3;s+1<e.length;s+=2){const l=e[s],f=e[s+1];if(typeof l!="number"||typeof f!="string")return null;i.push(l),a.push(f)}return{rows:[{label:`< ${C(i[0],n)}`,color:o,shape:t},...a.map((s,l)=>({label:l+1<i.length?`${C(i[l],n)} – ${C(i[l+1],n)}`:`≥ ${C(i[l],n)}`,color:s,shape:t}))].slice(0,100),gradient:null,fieldLabel:N(e[1])}}if(r==="match"&&e.length>=5){const o=[];for(let a=2;a+1<e.length-1;a+=2){const s=e[a],l=e[a+1];if(typeof l!="string")return null;const f=Array.isArray(s)?s.map(d=>I(d,n)).join(", "):I(s,n);o.push({label:f,color:l,shape:t})}const i=e[e.length-1];return o.length===0?null:(typeof i=="string"&&o.push({label:"Other",color:i,shape:t}),{rows:o.slice(0,100),gradient:null,fieldLabel:N(e[1])})}if(r==="case"&&e.length>=4){const o=[];let i;for(let s=1;s+1<e.length;s+=2){const l=e[s],f=e[s+1];if(typeof f!="string")return null;o.push({label:Dr(l,n)??JSON.stringify(l),color:f,shape:t}),i??=N(l)}const a=e[e.length-1];return o.length===0?null:(typeof a=="string"&&o.push({label:"Other",color:a,shape:t}),{rows:o.slice(0,100),gradient:null,fieldLabel:i})}if(r==="interpolate"&&e.length>=7){const o=[],i=[];for(let a=3;a+1<e.length;a+=2){const s=e[a],l=e[a+1];if(typeof s!="number"||typeof l!="string")return null;o.push(s),i.push(l)}return i.length<2?null:{rows:[],gradient:{colors:i,minLabel:C(o[0],n),maxLabel:C(o[o.length-1],n)},fieldLabel:N(e[2])}}return null}function Hr(e,t,n){const r=e.trim();if(!r)return null;let o;try{o=JSON.parse(r)}catch{return null}return Me(o,t,n)}function V(e,t,n,r,o,i){const a=n==="line"?"line":"circle";return[0,.5,1].map((s,l)=>({label:C(W(e.minValue,e.maxValue,s),r),color:t,shape:a,size:W(e.minRadius,e.maxRadius,s),...i?{marker:i}:{},...l===0&&o?{caption:o}:{}}))}function Yr(e,t){const n=(t-e.minValue)/(e.maxValue-e.minValue);return W(e.minRadius,e.maxRadius,Math.min(1,Math.max(0,n)))}function Wr(e,t,n,r){return e.map((o,i)=>{const a=Number(t[i]?.value),s=Number(t[i+1]?.value),l=Number.isFinite(s)?(a+s)/2:a;return Number.isFinite(l)?{...o,size:Yr(n,l),...r?{marker:r}:{}}:o})}function q(e,t){return e.length>0?e[Math.floor(e.length/2)].color:v(t,"fillColor")||P}var Xr=["#1f2937","#9ca3af","#f9fafb"];function Te(e,t,n,r){const o=e?.customColors,i=[...o&&o.length>=2?o:r(e?.ramp??t)??Xr];return n?i.reverse():i}function ze(e,t){if(e.length===0)return[];if(t<=1)return t===1?[e[0]]:[];if(e.length===1)return Array(t).fill(e[0]);const n=[];for(let r=0;r<t;r++)n.push(e[Math.round(r*(e.length-1)/(t-1))]);return n}var qr=new Set(["wms","wmts","xyz","arcgis","mbtiles"]);function Ae(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Jr(e){const t=Ae(e.metadata.rasterState)?e.metadata.rasterState:{},n=Array.isArray(t.rescale)?t.rescale[0]:null,r=Array.isArray(n)&&n.length===2&&typeof n[0]=="number"&&typeof n[1]=="number"?[n[0],n[1]]:null;return{mode:t.mode==="rgb"?"rgb":t.mode==="index"?"index":"single",colormap:typeof t.colormap=="string"?t.colormap:"",reversed:t.reversed===!0,rescale:r}}function Kr(e,t,n){const r=Ht(e);if(qr.has(e.type)&&!Ae(e.metadata.rasterState)&&!r)return{rows:[],gradient:null};const o=Jr(e);if(r?.classified){const i=Le(e),a=Te(r,o.colormap,o.reversed,n),s=Math.max(1,r.classCount),l=ze(a,s);if(i&&i.rows.length===s)return{rows:i.rows.slice(0,100).map((d,p)=>({label:d.label,color:d.color||l[p]||P,shape:"square"})),gradient:null};const f=r.breaks.slice(0,-1);return{rows:l.slice(0,100).map((d,p)=>({label:p<s-1?Ee(f,p,t):`${C(r.breaks[p],t)} – ${C(r.breaks[s],t)}`,color:d,shape:"square"})),gradient:null}}if(o.mode==="single"&&o.colormap!=="palette"||o.mode==="index"){const i=Te(r,o.colormap,o.reversed,n),a=o.rescale??(o.mode==="index"?[-1,1]:null);return{rows:[],gradient:{colors:ze(i,$r),minLabel:a?C(a[0],t):null,maxLabel:a?C(a[1],t):null}}}return{rows:[],gradient:null}}function Zr(e,t,n,r){const o=e.style,i=v(o,"vectorStyleMode"),a=v(o,"vectorStyleStops"),s=Qt(e).map(m=>({label:m.label,color:m.color,shape:"square"})),l=Kt(e,{labels:r,formatValue:m=>C(m,n)}),f=l?l.swatches.map((m,g)=>({label:l.fieldLabel?m.label??"":l.label,color:m.color,shape:l.shape,...m.size!==void 0?{size:m.size}:{},...g===0&&l.fieldLabel?{caption:`${l.label} · ${l.fieldLabel}`}:{}})):[];if(t==="circle"&&v(o,"pointRenderer")==="heatmap"){const m=xt(o);return{rows:[...s,...f],gradient:{colors:["rgba(0,0,0,0)",...m],minLabel:null,maxLabel:null},headerSwatch:null}}const d=t==="circle"||t==="line"?vt(o):null,p=t==="circle"?fe(o)?.marker:void 0;if((i==="graduated"||i==="categorized")&&a.length>0){const m=v(o,"vectorStyleProperty"),g=Gr(a,i,t,n),L=d!==null&&i==="graduated"&&d.property===m;return{rows:[...L&&d?Wr(g,a,d,p):g,...d&&!L?V(d,q(g,o),t,n,d.property===m?void 0:d.property,p):[],...s,...f],gradient:null,headerSwatch:null,fieldLabel:m||void 0,...i==="graduated"?{classification:{scheme:v(o,"vectorStyleClassificationScheme"),classCount:a.length}}:{}}}if(i==="rule-based"){const m=Br(e,t);if(m.length>0)return{rows:[...m,...d?V(d,q(m,o),t,n,d.property,p):[],...s,...f],gradient:null,headerSwatch:null}}if(i==="expression"){const m=Hr(v(o,"vectorStyleExpression"),t,n);if(m){const g=[...d?V(d,q(m.rows,o),t,n,d.property===m.fieldLabel?void 0:d.property,p):[],...s,...f];return{rows:[...m.rows,...g],supplementalRows:g,gradient:m.gradient,headerSwatch:null,fieldLabel:m.fieldLabel}}}const h=d?V(d,v(o,"fillColor")||P,t,n,void 0,p):[],y=fe(o),b=y?{color:y.color,marker:y.marker}:{color:v(o,"fillColor")||P},c=d?d.property:void 0,u=[...h,...s,...f];return{rows:u,supplementalRows:u,gradient:null,headerSwatch:b,fieldLabel:c}}function Re(e){return e.items.slice(0,100).map(t=>({label:t.label,color:t.color,shape:t.shape??"square",...typeof t.size=="number"&&Number.isFinite(t.size)?{size:t.size}:{}}))}function Qr(e){const t=typeof e.opacity=="number"?e.opacity:1,n=er(e)?v(e.style,"fillOpacity"):1,r=t*(typeof n=="number"?n:1);return Math.min(1,Math.max(.15,r))}function en(e,t){if(t.length===0)return e;const n=new Map(e.map(i=>[i.id,i])),r=new Set,o=[];for(const i of t){const a=n.get(i);a&&!r.has(i)&&(o.push(a),r.add(i))}for(const i of e)r.has(i.id)||o.push(i);return o}function Pe(e,t,n={}){const{locale:r}=n,o=n.resolveColormapColors??(()=>null),i=t.customEntries??{},a=[];for(const l of[...e].reverse()){if(!l.visible)continue;const f=i[l.id];if(!f&&tr.has(l.type))continue;const d=we(l);let p,h=null,y=null,b,c,u,m=l.name;if(f)p=Re(f),m=f.title?.trim()||l.name;else if(xe(l)){const g=Kr(l,r,o);p=g.rows,h=g.gradient,b=g.fieldLabel}else{const g=l.metadata?.bivariateChoropleth,L=g&&Array.isArray(g.matrix)&&(g.matrix.length===3||g.matrix.length===4)&&g.matrix.every(M=>Array.isArray(M)&&M.length===g.matrix.length&&M.every(E=>typeof E=="string"&&E.trim().length>0))?g.matrix:null,x=v(l.style,"vectorStyleExpression"),S=!g||typeof g.expression!="string"||g.expression===x,w=d==="circle"&&v(l.style,"pointRenderer")==="heatmap",k=Zr(l,d,r,n.geometryGeneratorLabels);if(!w&&v(l.style,"vectorStyleMode")==="expression"&&L&&S){p=k.supplementalRows??[],h=null,y=null;const M=typeof g?.xLabel=="string"&&g.xLabel||typeof g?.xField=="string"&&g.xField||"X",E=typeof g?.yLabel=="string"&&g.yLabel||typeof g?.yField=="string"&&g.yField||"Y";b=`${M} × ${E}`,u=be(L,{xLabel:M,yLabel:E,cellSize:L.length>=4?18:22})}else p=k.rows,h=k.gradient,y=k.headerSwatch,b=k.fieldLabel,c=k.classification}a.push(Ie(l.id,m,d,y,b,p,h,{config:t,custom:!!f,standalone:!1,opacity:f?1:Qr(l),classification:c,bivariateLegendSvg:u}))}const s=new Set(e.map(l=>l.id));for(const[l,f]of Object.entries(i))s.has(l)||a.push(Ie(l,f.title?.trim()||"Legend","square",null,void 0,Re(f),null,{config:t,custom:!0,standalone:!0,opacity:1}));return en(a,t.order)}function Ie(e,t,n,r,o,i,a,s){const{config:l}=s,f=l.overrides[e];return{id:e,name:Ce(f,t),defaultName:t,shape:n,headerSwatch:r,...o?{fieldLabel:o}:{},...s.classification?{classification:s.classification}:{},...s.bivariateLegendSvg?{bivariateLegendSvg:s.bivariateLegendSvg}:{},rows:i.map((d,p)=>{const h=Vr(e,p),y=l.overrides[h];return{key:h,...d.caption?{caption:d.caption}:{},label:Ce(y,d.label),defaultLabel:d.label,color:d.color,shape:d.shape,...d.marker?{marker:d.marker}:{},...d.size!==void 0?{size:d.size}:{},hidden:!!y?.hidden}}),gradient:a,opacity:s.opacity,custom:s.custom,standalone:s.standalone,hidden:!!f?.hidden}}function tn(e,t,n){return{...e,customEntries:{...e.customEntries,[t]:n}}}function rn(e,t){const n={...e.customEntries};delete n[t];const r={},o=`${t}::`;for(const[a,s]of Object.entries(e.overrides))a===t||a.startsWith(o)||(r[a]=s);const i={...e,overrides:r,order:e.order.filter(a=>a!==t),customEntries:n};return Object.keys(n).length===0&&delete i.customEntries,i}function nn(e,t){const n={title:t,entries:e.filter(r=>!r.hidden).map(r=>({title:r.name,...r.fieldLabel?{field:r.fieldLabel}:{},...r.headerSwatch?{color:r.headerSwatch.color,shape:r.shape}:{},items:r.rows.filter(o=>!o.hidden).map(o=>({label:o.label,color:o.color,shape:o.shape,...o.size!==void 0?{size:o.size}:{}})),...r.gradient?{gradient:{colors:r.gradient.colors,...r.gradient.minLabel!==null?{min:r.gradient.minLabel}:{},...r.gradient.maxLabel!==null?{max:r.gradient.maxLabel}:{}}}:{},...r.bivariateLegendSvg?{bivariateLegendSvg:r.bivariateLegendSvg}:{}}))};return JSON.stringify(n,null,2)}function on(e){const t=e.trim();if(!t)return null;if(t.startsWith("{"))try{const r=JSON.parse(t);if(!r||typeof r!="object"||Array.isArray(r))return null;const o=[];for(const[i,a]of Object.entries(r)){if(typeof a!="string"||!i.trim()||!a.trim())return null;o.push({label:i,color:a.trim()})}return o.length>0?o:null}catch{return null}const n=[];for(const r of t.split(/\r?\n/)){const o=r.trim();if(!o)continue;const i=o.lastIndexOf(":"),a=o.lastIndexOf(","),s=i>=0?i:a;if(s<=0||s===o.length-1)return null;const l=o.slice(0,s).trim(),f=o.slice(s+1).trim();if(!l||!f)return null;n.push({label:l,color:f})}return n.length>0?n:null}function an(e){const t=new Set(Object.keys(e.customEntries??{}));let n=1;for(;t.has(`${ke}${n}`);)n+=1;return`${ke}${n}`}var Ne="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",Oe="__story_start__",_e="__story_end__";function sn(e,t){return e==="black"?"#000000":e==="blank"?t==="light"?"#fafafa":"#444444":null}var Fe={center:[0,20],zoom:.6,pitch:0,bearing:0},je={version:8,sources:{},layers:[{id:"background",type:"background",paint:{"background-color":"#ffffff"}}]};function ln(e){const{storymap:t,basemapStyleUrl:n,projection:r="globe",layers:o,navToggleLabel:i="Toggle chapter list"}=e;if(t.chapters.length===0)throw new Error("Cannot export a story map with no chapters.");const a=new Map;for(const c of t.chapters[0].onChapterEnter)a.set(c.layerId,c.opacity);const s=e.markerImages??{},l=[],f={},d={zoom:t.chapters[0].location.zoom,locale:ae()};for(const c of Ve(t,o)){if(c.capabilities?.export===!1)continue;const u=$e({...c,source:pe(c.source),metadata:pe(c.metadata),...c.sourcePath!==void 0?{sourcePath:U(c.sourcePath)}:{}}),m=De(u,s[u.id]);if(!m)continue;const g=Ge(u,d);g&&(f[u.id]=g,m.source.generateId=!0),l.push({id:u.id,source:m.source,layerSpec:m.layerSpec,...m.labelSpec?{labelSpec:m.labelSpec}:{},layerOpacity:u.visible?u.opacity:0,chapterZeroOpacity:a.get(u.id)})}const p=new Set(l.map(c=>c.id)),h={};for(const c of l){const u=s[c.id];c.layerSpec.type==="symbol"&&u&&(h[J(c.id)]={url:u.dataUrl,pixelRatio:u.pixelRatio})}const y=l.some(c=>typeof c.source.url=="string"&&c.source.url.startsWith("cog://")),b=c=>c.filter(u=>p.has(u.layerId)).map(u=>({layer:u.layerId,opacity:u.opacity,...u.duration!==void 0?{duration:u.duration}:{}}));return bn({style:n?U(n):je,projection:r,showMarkers:t.showMarkers,markerColor:t.markerColor,inset:t.inset,insetPosition:t.insetPosition,insetStyle:Ne,insetZoom:1,theme:t.theme,auto:!1,hideChapterNav:t.hideChapterNav,startSlide:t.startSlide,endSlide:t.endSlide,globalView:Fe,startStepId:Oe,endStepId:_e,navToggleLabel:i,labelLayerSuffix:K,fadeBase:dn(l),labelGlyphs:Be,markerImages:h,popups:f,title:t.title,subtitle:t.subtitle,byline:t.byline,footer:ue(t.footer),chapters:t.chapters.map(c=>({id:c.id,alignment:c.alignment,hidden:c.hidden,title:c.title,image:c.image?U(c.image):"",description:ue(c.description),location:{center:c.location.center,zoom:c.location.zoom,pitch:c.location.pitch,bearing:c.location.bearing},mapAnimation:c.mapAnimation,rotateAnimation:c.rotateAnimation,callback:"",onChapterEnter:b(c.onChapterEnter),onChapterExit:b(c.onChapterExit)}))},l.map(c=>{const u=`${c.id}-source`,m={...c.layerSpec,id:c.id,source:u,paint:O(c.layerSpec.paint,G(c.layerSpec.type),c)},g=[`    map.addSource(${T(u)}, ${T(c.source)});`,`    map.addLayer(${T(m)});`];if(c.labelSpec){const L={...c.labelSpec,id:`${c.id}${K}`,source:u,paint:O(c.labelSpec.paint,["text-opacity"],c)};g.push(`    addLabelLayer(${T(L)});`)}return g.join(`
`)}).join(`
`),y)}function $e(e){if(!e.fieldVisibility||!Object.values(e.fieldVisibility).some(r=>r==="excluded"))return e;const t=F(e);if(!t)return e;const n=Gt(t,e.fieldVisibility);return n===e.geojson?e:{...e,geojson:n,datasetId:void 0,geoarrow:void 0}}function Ve(e,t){const n=new Set;for(const r of e.chapters){for(const o of r.onChapterEnter)n.add(o.layerId);for(const o of r.onChapterExit)n.add(o.layerId)}return t.filter(r=>r.visible||n.has(r.id))}function J(e){return`geolibre-story-marker-${e}`}function cn(e){const t=typeof e.value=="string"?e.value.trim():"";return e.kind==="image"&&se(e.value,!0)||e.kind==="auto"&&_t(e.value)?/^data:/i.test(t)?{l:e.label,k:"image",v:"",p:e.field}:{l:e.label,k:"image",v:"",u:t}:e.kind==="link"&&se(e.value)?{l:e.label,k:"link",v:e.linkLabel??e.text,u:t}:{l:e.label,k:"text",v:e.text}}function Ge(e,t){const{popup:n,geojson:r}=e;if(e.type!=="geojson"||!r||!n)return null;const o=Pt(n),i=Ot(n);if(!o&&!i)return null;const a=e.fieldVisibility;return r.features.map(s=>{const l=s.properties??{},f={feature:s,fieldVisibility:a,zoom:t.zoom},{locale:d}=t,p={};if(o){p.t=Rt(e.name,l,n,f);const h=It(l,n,f);h!==null?p.b=h:p.r=le(l,{popup:n,fieldVisibility:a,locale:d}).filter(y=>!(y.kind==="auto"&&At(y.value))).map(cn)}if(i){const h=le(l,{popup:n,fieldVisibility:a,hover:!0,locale:d}),y=Nt(l,n,f);(h.length>0||y!==null)&&(p.ht=y??e.name,p.hr=h.map(b=>({l:b.label,k:"text",v:b.text})))}return p})}function T(e,t){return JSON.stringify(e,null,t).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--")}var K="::label",Be="https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf";function O(e,t,n){const r={...e},o=n.chapterZeroOpacity??n.layerOpacity;for(const i of t)r[i]=pn(r[i],o);return r}function pn(e,t){return e==null?t:typeof e=="number"?e*t:t===1?e:wt(e,n=>typeof n=="number"?n*t:["*",n,t])}function dn(e){const t={},n=(r,o,i)=>{const a={};for(const s of i){const l=o?.[s];l!==void 0&&(a[s]=l)}Object.keys(a).length>0&&(t[r]=a)};for(const r of e)n(r.id,r.layerSpec.paint,G(r.layerSpec.type)),r.labelSpec&&n(`${r.id}${K}`,r.labelSpec.paint,["text-opacity"]);return t}function un(e){const t=te(e),n=ee(e);if(n>=1||typeof t!="string"||!oe(t))return t;const r=t.trim().slice(1),[o,i,a]=[0,2,4].map(s=>Number.parseInt(r.slice(s,s+2),16));return`rgba(${o}, ${i}, ${a}, ${n})`}function G(e){switch(e){case"fill":return["fill-opacity"];case"line":return["line-opacity"];case"circle":return["circle-opacity","circle-stroke-opacity"];case"symbol":return["icon-opacity"];case"fill-extrusion":return["fill-extrusion-opacity"];case"raster":return["raster-opacity"];default:return[]}}function De(e,t){if(e.type==="geojson"){const r=F(e);if(r){const o=e.geojson?e:{...e,geojson:r},i=hn(o,t);if(!i)return null;const a=yn(o);return{source:{type:"geojson",data:r},layerSpec:i,...a?{labelSpec:a}:{}}}}const n=mn(e)??fn(e);return n?{source:n,layerSpec:{type:"raster",paint:{"raster-opacity":1,"raster-brightness-min":v(e.style,"rasterBrightnessMin"),"raster-brightness-max":v(e.style,"rasterBrightnessMax"),"raster-saturation":v(e.style,"rasterSaturation"),"raster-contrast":v(e.style,"rasterContrast"),"raster-hue-rotate":v(e.style,"rasterHueRotate")}}}:null}function mn(e){if(e.type!=="raster"&&e.type!=="xyz"&&e.type!=="wms"&&e.type!=="wmts")return null;const t=s=>typeof s=="string"&&/^https?:\/\//i.test(s),n=Array.isArray(e.source.tiles)?e.source.tiles.filter(t):[];let r=n,o=e.source.scheme==="tms"?"tms":"xyz";if(n.length>0)try{const s=lt(e,n);r=s.tiles,o=s.scheme}catch(s){if(!ct(s))throw s;return null}const i=e.type==="raster"&&t(e.source.url)?e.source.url:null;if(r.length===0&&!i)return null;const a={type:"raster",...r.length>0?{tiles:r}:{url:i},tileSize:typeof e.source.tileSize=="number"?e.source.tileSize:256};return typeof e.source.minzoom=="number"&&(a.minzoom=e.source.minzoom),typeof e.source.maxzoom=="number"&&(a.maxzoom=e.source.maxzoom),o==="tms"&&(a.scheme="tms"),typeof e.source.attribution=="string"&&(a.attribution=e.source.attribution),Array.isArray(e.source.bounds)&&e.source.bounds.length===4&&e.source.bounds.every(s=>typeof s=="number"&&Number.isFinite(s))&&(a.bounds=e.source.bounds),a}function fn(e){if(e.type!=="cog")return null;const t=[e.source.url,e.sourcePath].find(n=>typeof n=="string"&&/^https?:\/\//i.test(n.trim()));return t?{type:"raster",url:`cog://${t.trim()}`,tileSize:256}:null}function gn(e){const t={polygon:0,line:0,point:0};for(const r of e.features){const o=Ue(r.geometry);o&&t[o]++}let n=null;for(const r of["polygon","line","point"])t[r]>0&&(n===null||t[r]>t[n])&&(n=r);return n}function Ue(e){if(!e)return null;switch(e.type){case"Polygon":case"MultiPolygon":return"polygon";case"LineString":case"MultiLineString":return"line";case"Point":case"MultiPoint":return"point";case"GeometryCollection":for(const t of e.geometries){const n=Ue(t);if(n)return n}return null;default:return null}}function hn(e,t){if(!e.geojson)return null;const n=gn(e.geojson);if(!n)return null;if(n==="polygon")return e.style.extrusionEnabled?{type:"fill-extrusion",paint:{"fill-extrusion-color":Lt(e.style),"fill-extrusion-opacity":v(e.style,"extrusionOpacity"),"fill-extrusion-height":Ct(e.style),"fill-extrusion-base":Tt(e.style),"fill-extrusion-vertical-gradient":!0}}:{type:"fill",paint:{"fill-color":gt(e.style),"fill-opacity":re(e.style,ne(e.style,"fill-opacity",v(e.style,"fillOpacity"))),...ee(e.style)>0?{"fill-outline-color":un(e.style)}:{}}};if(n==="line"){const r=ht(e.style);return{type:"line",paint:{"line-color":te(e.style),"line-width":St(e.style),"line-opacity":ie(e.style),...r?{"line-dasharray":r}:{},"line-blur":dt(e.style)}}}return t&&v(e.style,"markerEnabled")?{type:"symbol",layout:{"icon-image":J(e.id),"icon-size":t.iconSize,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"icon-opacity":1}}:{type:"circle",paint:{"circle-color":kt(e.style),"circle-radius":zt(e.style),"circle-stroke-color":mt(e.style),"circle-stroke-width":ft(e.style,v(e.style,"strokeWidth")),"circle-opacity":re(e.style,ne(e.style,"marker-opacity",v(e.style,"fillOpacity"))),"circle-stroke-opacity":ie(e.style)}}}function yn(e){if(!e.style.labels?.enabled)return null;const{style:t}=de({...e,opacity:1,visible:!0},e.geojson??null),n=t.layers.find(s=>s.type==="symbol"&&s.layout?.["text-field"]!==void 0);if(!n)return null;const{id:r,source:o,...i}=n,a={...i.layout};return delete a["text-font"],delete a.visibility,{...i,layout:a}}var He="sha384-t1PE7x+ltzMRnLBdPzuY56UPewCP9ZGEFqEuaEa579Mq61Q0psO4LM+lNUFP5WqP",Ye=`        // Labels borrow a font the basemap style already serves glyphs for (as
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
`,We=`        // Feature popups and hover tooltips, from content resolved at export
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
`,Xe=`        .sm-popup { font-size: 12px; line-height: 1.4; max-width: 300px; color: #222; }
        .sm-popup-title { font-weight: 600; margin: 0 16px 6px 0; }
        .sm-popup-body { white-space: pre-wrap; }
        .sm-popup-row { display: flex; gap: 6px; padding: 2px 0; border-top: 1px solid rgba(127,127,127,0.2); }
        .sm-popup-label { flex: 0 0 40%; color: #666; overflow-wrap: anywhere; }
        .sm-popup-value { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
        .sm-popup-value img { display: block; max-width: 100%; max-height: 200px; border-radius: 2px; }
        .sm-tooltip .maplibregl-popup-content { pointer-events: none; }
`;function bn(e,t,n){const r=n?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${He}' crossorigin='anonymous'><\/script>`:"",o=T(e,4);return`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset='utf-8' />
    <title>${qe(String(e.title||"Story Map"))}</title>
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
${Xe}        .inset-marker { width: 12px; height: 12px; background-color: #ff6b6b; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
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
${Ye}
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

${We}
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
`}function qe(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var vn="::label";function Je(e,t=[]){return ce(e,t).filter(n=>n.visible)}function xn(e){return!!e&&typeof e=="object"&&e.type==="FeatureCollection"&&Array.isArray(e.features)}function wn(e,t){const n=new Map(t.map(i=>[i.id,i]));let r=!1;const o=e.layers.map(i=>{if(i.type!=="geojson"||F(i,{cache:!0}))return i;const a=i.metadata?.embeddedGeoJSON,s=xn(a)?a:F(n.get(i.id));return s?(r=!0,{...i,geojson:s}):i});return r?{...e,layers:o}:e}function Sn(e,t){const n=at({identify:t})?.identify;return n===void 0?e:{...e,interaction:{...e.interaction,identify:n}}}function Ln(e,t,n){return e.filter(r=>!r.hidden&&(r.standalone||t.has(r.id))).map(r=>({name:r.name,shape:r.shape,color:r.rows.length===0&&!r.gradient?r.headerSwatch?.color??null:null,...r.fieldLabel?{caption:r.fieldLabel}:{},rows:r.rows.filter(o=>!o.hidden).map(o=>({label:o.label,color:o.color,shape:o.shape,...o.size!==void 0?{size:o.size}:{}})),gradient:r.gradient?{colors:r.gradient.colors,min:r.gradient.minLabel??n.low,max:r.gradient.maxLabel??n.high}:null,opacity:r.opacity}))}function kn(e){const t=$t(Vt(e.project)),n=e.markerImages??{},r=t.mapView,o={zoom:r.zoom,locale:ae()},i=[],a=[],s={},l={},f={},d=[];let p=!1;const h=new Set;for(const b of Je(t.layers,t.layerGroups??[])){const c=$e(b),u=De(c,n[c.id]);if(!u){i.push(c.name);continue}h.add(c.id);const m=Ge(Cn(c,t.interaction?.identify),o);m&&(s[c.id]=m,u.source.generateId=!0),typeof u.source.url=="string"&&u.source.url.startsWith("cog://")&&(p=!0);const g=n[c.id];u.layerSpec.type==="symbol"&&g&&(f[J(c.id)]={url:g.dataUrl,pixelRatio:g.pixelRatio});const L={layerOpacity:c.opacity},x=`${c.id}-source`;d.push(`            map.addSource(${T(x)}, ${T(u.source)});`);const S=En(c,u,g);if(S.unclustered&&a.push(c.name),S.specs.forEach((w,k)=>{const M=k===0?c.id:`${c.id}::${w.type}`;k>0&&m&&(l[M]=c.id);const E={...w,id:M,source:x};d.push(`            addProjectLayer(${T(E)}, ${T(c.beforeId??null)});`)}),u.labelSpec){const w={...u.labelSpec,id:`${c.id}${vn}`,source:x,paint:O(u.labelSpec.paint,["text-opacity"],L)};d.push(`            addLabelLayer(${T(w)});`)}}const y=t.preferences?.map?.projection??"globe";return{html:An({style:t.basemapVisible!==!1&&t.basemapStyleUrl?t.basemapStyleUrl:je,projection:y,view:{center:r.center,zoom:r.zoom,bearing:r.bearing,pitch:r.pitch},labelGlyphs:Be,markerImages:f,popups:s,popupLayers:l,legend:Mn(e.legend,h)},d.join(`
`),{title:e.title,lang:e.lang,usesCog:p}),skippedLayers:i,unclusteredLayers:a}}function En(e,t,n){const r={layerOpacity:e.opacity},o=t.source.type==="geojson"?t.source.data:null;if(e.type!=="geojson"||!o)return{specs:[{...t.layerSpec,...Tn(e),paint:O(t.layerSpec.paint,G(t.layerSpec.type),r)}],unclustered:!1};const{style:i}=de({...e,visible:!0},o),a=[];for(const s of i.layers){const{id:l,source:f,layout:d,...p}=s,{visibility:h,...y}=d??{};if(!(p.type==="symbol"&&y["text-field"]!==void 0)){if(p.type==="circle"&&t.layerSpec.type==="symbol"&&n){a.push({...t.layerSpec,...p.minzoom!==void 0?{minzoom:p.minzoom}:{},...p.maxzoom!==void 0?{maxzoom:p.maxzoom}:{},...p.filter!==void 0?{filter:p.filter}:{},paint:O(t.layerSpec.paint,G("symbol"),r)});continue}a.push(Object.keys(y).length>0?{...p,layout:y}:p)}}return{specs:a,unclustered:v(e.style,"pointRenderer")==="cluster"&&a.length>0&&a.every(s=>s.type==="circle"||s.type==="symbol")}}function Cn(e,t){const n=t===void 0||t==="all"||(Array.isArray(t)?t.includes(e.id):t===e.id),r=e.popup??{};return{...e,popup:n?r:{...r,click:!1}}}function Mn(e,t){if(!e)return null;const n=Ln(e.entries,t,e);return n.length>0?{title:e.title,entries:n}:null}function Tn(e){const t=(i,a)=>Number.isFinite(i)?Math.min(24,Math.max(0,i)):a,n=t(v(e.style,"minZoom"),0),r=t(v(e.style,"maxZoom"),24),o={};return Math.min(n,r)>0&&(o.minzoom=Math.min(n,r)),Math.max(n,r)<24&&(o.maxzoom=Math.max(n,r)),o}function zn(e){return e&&/^[a-z]{2,3}(-[a-z0-9]{1,8})*$/i.test(e)?e:"en"}function An(e,t,n){const r=n.usesCog?`
    <script src='https://unpkg.com/@geomatico/maplibre-cog-protocol@0.10.0/dist/index.js' integrity='${He}' crossorigin='anonymous'><\/script>`:"";return`<!DOCTYPE html>
<html lang="${zn(n.lang)}">

<head>
    <meta charset='utf-8' />
    <title>${qe(n.title||"Map")}</title>
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <meta name='generator' content='GeoLibre' />
    <!-- SRI hashes are pinned to the versions above; update both together. -->
    <script src='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js' integrity='sha384-5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp' crossorigin='anonymous'><\/script>
    <link href='https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css' rel='stylesheet' integrity='sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' crossorigin='anonymous' />${r}
    <style>
        html, body { margin: 0; padding: 0; height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        #map { position: absolute; inset: 0; }
${Xe}        .gl-legend { position: absolute; left: 10px; bottom: 30px; z-index: 2; max-width: min(280px, calc(100vw - 20px)); max-height: calc(100% - 60px); overflow-y: auto; background: rgba(255,255,255,0.95); color: #222; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.2); font-size: 12px; line-height: 1.35; }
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
        var config = ${T(e,4)};
    <\/script>
    <script>
${Ye}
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
${We}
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
`}async function Ke(e){const t={};return await Promise.all(e.map(async n=>{if(!(n.type!=="geojson"||!v(n.style,"markerEnabled")))try{const r=await Dt(n.style);if(!r)return;t[n.id]={dataUrl:r.canvas.toDataURL("image/png"),pixelRatio:r.pixelRatio,iconSize:Ut(n.style)}}catch{}})),t}async function Rn(e,t,n=D.getState().layers){const r=wn(e,n),o=r.layerGroups??[],i=Pe(ce(r.layers,o),r.legend??Q,{locale:_.language,resolveColormapColors:Yt});return kn({project:r,title:t,lang:_.language,markerImages:await Ke(Je(r.layers,o)),legend:{title:r.legend?.title||Q.title,entries:i,low:_.t("legendPanel.low"),high:_.t("legendPanel.high")}})}var Ze=["navigation","fullscreen","compass","geolocate","globe","scale","attribution","logo"],Qe=["bookmark","search","measure","minimap","print"],et="geolibre-script-map-control",B=new Map;function Pn(e,t){B.set(e,t)}function In(){return[...B]}function Nn(e){Z(e)&&B.delete(e)}function On(){B.clear()}function Z(e){return Ze.includes(e)}function tt(e){return Qe.includes(e)}function _n(e){const t=D.getState();if(e==null)return t.setIdentifyLayer(null),null;const n=Array.isArray(e)?e:[e];if(n.length===0||n.some(o=>typeof o!="string"||!o))throw new Error('setIdentify: layerId must be a layer id, a list of layer ids, "all", or null');if(e==="all")return t.setIdentifyLayer(pt),"all";const r=n.find(o=>!t.layers.some(i=>i.id===o));if(r!==void 0)throw new Error(`No layer with id "${r}"`);return t.setIdentifyState(st(n,t.layers.map(o=>o.id))),rt()}function rt(){const{identifyLayerId:e,identifyLayerIds:t}=D.getState();return e!=="__geolibre_identify_all_layers__"?e:t?[...t]:"all"}function Fn(e,t){const n=t.control,r=!!t.visible,o=t.options;if(o!==void 0&&(o===null||typeof o!="object"||Array.isArray(o)))throw new Error("setControlVisible: options must be an object");if(tt(n)){const i=Xt(e);return r?o===void 0?i.openControlPanel(n):i.openControlPanel(n,o):i.closeControlPanel(n),r}if(o!==void 0)throw new Error("setControlVisible: options are only supported for measure and minimap");if(Z(n))return Pn(n,r),e.current?.setBuiltInControlVisible(n,r),window.dispatchEvent(new CustomEvent(et,{detail:{control:n,visible:r}})),r;throw new Error(`setControlVisible: unknown control ${JSON.stringify(n)}; expected one of ${[...Qe,...Ze].join(", ")}`)}export{Tr as A,nr as B,on as C,Fr as D,tn as E,mr as F,or as H,ve as I,lr as L,jr as M,Le as N,gr as O,Or as P,ge as R,an as S,nn as T,be as U,ir as V,Ne as _,rt as a,Pe as b,tt as c,Ke as d,Sn as f,Fe as g,_e as h,Nn as i,Nr as j,hr as k,_n as l,Ve as m,et as n,In as o,ln as p,On as r,Z as s,Fn as t,Rn as u,Oe as v,rn as w,C as x,sn as y,ar as z};
