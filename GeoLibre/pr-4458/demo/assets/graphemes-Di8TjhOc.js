function t(e){if(typeof Intl.Segmenter!="function")return Array.from(e);const r=new Intl.Segmenter(void 0,{granularity:"grapheme"});return Array.from(r.segment(e),n=>n.segment)}export{t};
