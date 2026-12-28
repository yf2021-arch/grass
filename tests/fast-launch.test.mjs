import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const events = {}, frames = [], requests = [], reads = [], meta = new Map(), log = [];
const app = {innerHTML:'', addEventListener(){}, querySelector:()=>null, querySelectorAll:()=>[]};
function read(result) {
  const req = {result};
  queueMicrotask(()=>req.onsuccess?.());
  return req;
}
const db = {transaction(){
  const tx = {objectStore:name=>({
    get:key=>read(meta.get(key)), put:(v,k)=>meta.set(k,v),
    count:()=>read(log.length),
    getAll:range=>{reads.push([name,range]);return read(name==='log'?log.slice(range):name==='cards'?[{ID:'JP-0001','状態':'受信箱','表現':'試す'}]:[])},
    openKeyCursor:()=>read({key:log.length}),
  })};
  setImmediate(()=>tx.oncomplete?.());
  return tx;
}};
Object.assign(globalThis,{
  window:globalThis, indexedDB:{open:()=>read(db)}, IDBKeyRange:{lowerBound:key=>key},
  history:{pushState(){},replaceState(){}}, location:{hash:'#/today',search:'',protocol:'https:'},
  document:{...app,getElementById:k=>k==='app'?app:null,documentElement:{classList:{toggle(){}}}},
  addEventListener:(k,f)=>events[k]=f, requestAnimationFrame:f=>frames.push(f),
  localStorage:{getItem:()=>null,setItem(){}},scrollTo(){},matchMedia:()=>({matches:false}),
  fetch:async url=>{requests.push(url);return new Response('[]')},
});
await import('../js/app.js');
await new Promise(setImmediate);
assert.match(app.innerHTML,/概念で覚える/);
assert.deepEqual(requests,[]);
assert.ok(!reads.some(([name])=>name==='log'));
assert.equal(performance.getEntriesByName('grass-screen-ready').length,1);
function go(route) { location.hash='#/'+route;return events.hashchange() }
const previous = go('family/test');
await go('today');
await previous;
assert.match(app.innerHTML,/概念で覚える/);
await go('settings');
assert.match(app.innerHTML,/初期画面 \d+ ms/);
assert.match(app.innerHTML,/Drive から同期/);
for(const mode of ["card/JP-0001","search","inbox","raw","speak","walk","katsuyo","bjt"]){await go(mode);assert.doesNotMatch(app.innerHTML,/retry-screen/)}
const {recentLog} = await import('../js/store.js');
log.push({date:'2026-12-01'},{date:'2026-12-22',used:true});
const since='2026-12-20';
assert.equal((await recentLog(since)).length,1);
const n=reads.length;
await recentLog(since);
assert.equal(reads.length,n);
log.push({date:'2026-12-26'});
assert.equal((await recentLog(since)).length,2);
assert.deepEqual(reads.at(-1),['log',2]);
assert.equal((await recentLog('2026-12-23')).length,1);

const origin='https://example.org', base=origin+'/grass/';
const sw={location:{origin,href:base+'sw.js'},addEventListener:(k,f)=>events[k]=f};
let network=0;
vm.runInNewContext(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),{
  self:sw,URL,Response,Request,caches:{open:async()=>({match:async key=>new Response(String(key))})},
  fetch:async()=>{network++;throw Error('offline')},
});
const version=readFileSync(new URL('../essence.html',import.meta.url),'utf8').match(/essence[.]js[?]v=([0-9.]+)/)[1];
for(const path of ['','index.html?from=atlas','css/app.css','js/app.js','js/essence.js?v='+version,'js/essence-rehearse.js?v='+version]){
  let response;
  events.fetch({request:{url:base+path,method:'GET',mode:path.includes('.js')?'cors':'navigate'},respondWith:p=>response=p});
  assert.equal(await (await response).text(),base+path.replace('?from=atlas',''));
}
assert.equal(network,0);
console.log('Local Today, navigation race, timing, rolling history and offline shell passed');
