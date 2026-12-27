// game.js'ten yalnız oda mantığını ve onun kullandıklarını ayıklar
import * as acorn from 'acorn'; import fs from 'fs';
const src=fs.readFileSync('/home/claude/tools/game.js','utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script'});
let body=ast.body;
// ana sarmalayıcı işlevin içi
const dig=n=>{ if(n.type=='ExpressionStatement'){let e=n.expression; if(e.type=='UnaryExpression')e=e.argument; if(e.type=='CallExpression'&&/Function/.test(e.callee.type))return e.callee.body.body} return null};
for(const n of body){const b=dig(n); if(b&&n.end-n.start>src.length*.6){body=b;break}}
const names=new Map(),units=[];
const pat=(p,o=[])=>{if(!p)return o;if(p.type=='Identifier')o.push(p.name);else if(p.type=='ObjectPattern')p.properties.forEach(q=>pat(q.value||q.argument,o));else if(p.type=='ArrayPattern')p.elements.forEach(q=>pat(q,o));else if(p.type=='AssignmentPattern')pat(p.left,o);else if(p.type=='RestElement')pat(p.argument,o);return o};
const add=(n,kind,ids,code,init)=>{const u={n,kind,ids,code,pos:n.start};units.push(u);ids.forEach(i=>{names.has(i)||names.set(i,[]);names.get(i).push(u)})};
for(const n of body){
  if(n.type=='FunctionDeclaration'||n.type=='ClassDeclaration')add(n,'d',[n.id.name],src.slice(n.start,n.end));
  else if(n.type=='VariableDeclaration')for(const d of n.declarations)add(d,'v',pat(d.id),(n.kind=='const'?'var':n.kind=='let'?'var':'var')+' '+src.slice(d.start,d.end)+';');
  else units.push({n,kind:'s',ids:[],code:src.slice(n.start,n.end),pos:n.start});
}
// serbest değişkenler
const SKIP=new Set(['type','start','end','loc']);
function free(node){const out=new Set();const walk=(n,sc)=>{if(!n||typeof n!='object')return;if(Array.isArray(n)){n.forEach(q=>walk(q,sc));return}
 switch(n.type){
 case 'Identifier': if(!sc.some(s=>s.has(n.name)))out.add(n.name);return;
 case 'MemberExpression': walk(n.object,sc);if(n.computed)walk(n.property,sc);return;
 case 'Property': if(n.computed)walk(n.key,sc);walk(n.value,sc);return;
 case 'MethodDefinition': case 'PropertyDefinition': if(n.computed)walk(n.key,sc);walk(n.value,sc);return;
 case 'LabeledStatement': walk(n.body,sc);return; case 'BreakStatement': case 'ContinueStatement': return;
 case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': {const s=new Set();n.params.forEach(p=>pat(p).forEach(i=>s.add(i)));if(n.id)s.add(n.id.name);s.add('arguments');hoist(n.body,s);const z=[...sc,s];n.params.forEach(p=>dflt(p,z));walk(n.body,z);return}
 case 'ClassExpression': case 'ClassDeclaration': {const s=new Set();n.id&&s.add(n.id.name);walk(n.superClass,sc);walk(n.body,[...sc,s]);return}
 case 'BlockStatement': case 'Program': {const s=new Set();n.body.forEach(q=>decl(q,s));const z=[...sc,s];n.body.forEach(q=>walk(q,z));return}
 case 'SwitchStatement': {walk(n.discriminant,sc);const s=new Set();n.cases.forEach(c=>c.consequent.forEach(q=>decl(q,s)));walk(n.cases,[...sc,s]);return}
 case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {const s=new Set();decl(n.init||n.left,s);const z=[...sc,s];for(const k of ['init','left','right','test','update','body'])walk(n[k],z);return}
 case 'CatchClause': {const s=new Set(pat(n.param));walk(n.body,[...sc,s]);return}
 case 'VariableDeclarator': dflt(n.id,sc);walk(n.init,sc);return;
 }
 for(const k in n)if(!SKIP.has(k)&&n[k]&&typeof n[k]=='object')walk(n[k],sc)};
 const dflt=(p,sc)=>{if(!p)return;if(p.type=='AssignmentPattern'){walk(p.right,sc);dflt(p.left,sc)}else if(p.type=='ObjectPattern')p.properties.forEach(q=>{q.computed&&walk(q.key,sc);dflt(q.value||q.argument,sc)});else if(p.type=='ArrayPattern')p.elements.forEach(q=>dflt(q,sc))};
 const decl=(q,s)=>{if(!q)return;if(q.type=='VariableDeclaration')q.declarations.forEach(d=>pat(d.id).forEach(i=>s.add(i)));else if(q.type=='FunctionDeclaration'||q.type=='ClassDeclaration')s.add(q.id.name)};
 const hoist=(n,s)=>{if(!n||typeof n!='object')return;if(Array.isArray(n)){n.forEach(q=>hoist(q,s));return}if(/Function|Class/.test(n.type||'')){n.type=='FunctionDeclaration'&&s.add(n.id.name);return}if(n.type=='VariableDeclaration'&&n.kind=='var')decl(n,s);for(const k in n)if(!SKIP.has(k)&&n[k]&&typeof n[k]=='object')hoist(n[k],s)};
 walk(node,[]);return out}
const STUB=new Set((process.env.STUB||'ie,kt,Ve,Ts,uoMat,uoMk,cn,Zr,H,ct,kSet,KA,uyMat,Tn,vn,Sr,Wn,tpKnife,kfO,N,chMk').split(',').filter(Boolean));
const need=new Set(),why={},q=[];
const want=(i,w)=>{if(STUB.has(i)){why['*'+i]=w;return}for(const u of names.get(i)||[])if(!need.has(u)){need.add(u);why[i]=w;q.push([u,i])}if(!names.has(i)&&!why['?'+i])why['?'+i]=w};
for(const r of (process.env.ROOTS||'Gc,Vm,Wf,ue').split(','))want(r,'kök');
const run=()=>{while(q.length){const [u,i]=q.shift();const nd=u.kind=='v'?{type:'VariableDeclarator',id:u.n.id,init:u.n.init}:u.n;for(const f of free(nd))want(f,i)}};run();
export {units,need,why,names,free,want,run,src,STUB};
if(process.argv[2]=='liste'){let t=0;const L=[...need].sort((a,b)=>b.code.length-a.code.length);L.forEach(u=>t+=u.code.length);console.log('birim',need.size,'boyut',(t/1024|0)+' KB');console.log(L.slice(0,60).map(u=>u.ids[0]+':'+(u.code.length/1024).toFixed(1)+'<'+why[u.ids[0]]).join('  '));
console.log('dış:',Object.keys(why).filter(k=>k[0]=='?').map(k=>k.slice(1)+'<'+why[k]).join('  '))}
