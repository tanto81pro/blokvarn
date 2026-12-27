import {STUB,units,need,names,free,want,run,why} from './dilim.mjs'; import fs from 'fs'; import esbuild from 'esbuild';
// Veriyi tamamlayan satırlar da alınır
const EK=[/^Object\.assign\(Gc\.prototype/,/^for \(let i = 1; i <= SZN/,/^\{\s*let mk = \(W, B/,/^chD\.forEach/];
for(const u of units)if(u.kind=='s'&&EK.some(r=>r.test(u.code))){need.add(u);for(const f of free(u.n))want(f,'ek')}
run();
const L=[...need].sort((a,b)=>a.pos-b.pos);
const stub=[...STUB].filter(i=>why['*'+i]);
const dis=Object.keys(why).filter(k=>k[0]=='?').map(k=>k.slice(1)).filter(i=>!(i in globalThis));
fs.writeFileSync('oda.gen.js',`// Kendiliğinden üretildi: game.js'in oda mantığı
const __y=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:__y,apply:()=>__y,construct:()=>__y,set:()=>true,has:()=>true});
var localStorage={getItem(){return null},setItem(){}},location={search:'?lang=tr',protocol:'https:',pathname:'/',hash:''},navigator={language:'tr-TR',languages:['tr-TR']},matchMedia=()=>({matches:false}),document=__y,window=globalThis;
${stub.map(i=>`var ${i}=__y;`).join('')}
${L.map(u=>u.code+(u.kind=='s'&&!/;$/.test(u.code)?';':'')).join('\n')}
export function dil(l){LG=l=='en'?'en':'tr'}
export {${process.env.ROOTS||'Gc,Vm,Wf,ue'}};
`);
console.log('birim',L.length,'dış',dis.join(' '),'| boş',stub.join(' '));
if(fs.existsSync('sunucu.js')){const r=await esbuild.build({entryPoints:['sunucu.js'],bundle:true,format:'esm',minify:true,external:['cloudflare:workers'],outfile:'worker.js',legalComments:'none',logLevel:'error'});console.log('worker.js',(fs.statSync('worker.js').size/1024|0)+' KB')}
