(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.ColorLab=factory()})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  function normalize(color){let s=String(color).trim().replace(/^#/,""); if(/^[0-9a-f]{3}$/i.test(s))s=[...s].map(v=>v+v).join("");if(!/^[0-9a-f]{6}$/i.test(s))return null;return "#"+s.toLowerCase()}
  function rgb(color){const hex=normalize(color);if(!hex)throw Error("Use a valid 3- or 6-digit hex color");return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
  function hex(values){return "#"+values.map(c=>Math.round(Math.max(0,Math.min(255,c))).toString(16).padStart(2,"0")).join("")}
  function luminance(color){const [r,g,b]=rgb(color).map(c=>{const v=c/255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
  function ratio(a,b){let l=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (l[0]+.05)/(l[1]+.05)}
  function adjustment(color,anchor,target){if(ratio(color,anchor)>=target)return normalize(color);
    const c=rgb(color), options=[];
    for(const end of [0,255]){for(let i=1;i<=255;i++){const next=hex(c.map(v=>v+(end-v)*i/255));if(ratio(next,anchor)>=target){const n=rgb(next);options.push({next,d:c.reduce((total,x,j)=>total+(x-n[j])**2,0)});break}}}
    options.sort((a,b)=>a.d-b.d);return options[0]?.next||null}
  function slug(value){return String(value).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"color"}
  function css(palette,fg,bg){const used=new Set(["foreground","background"]);let lines=palette.map(({name,color})=>{const base=slug(name);let key=base,i=2;while(used.has(key))key=base+"-"+i++;used.add(key);return "  --"+key+": "+normalize(color)+";"});return [":root {","  --foreground: "+normalize(fg)+";","  --background: "+normalize(bg)+";",...lines,"}"].join("\n")}
  return {normalize,rgb,hex,luminance,ratio,adjustment,css}
});
