function t(r){return r instanceof DOMException&&r.name==="AbortError"}function e(r){const n=new ArrayBuffer(r.byteLength);return new Uint8Array(n).set(r),n}export{e as n,t};
