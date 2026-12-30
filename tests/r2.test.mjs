import {pull} from '../js/audio-r2.js';
import {createCardAudio} from '../js/cardaudio.js';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const hash=b=>createHash('sha256').update(b).digest('hex');
const db=new Map(),server=new Map();
globalThis.location={href:'https://yf2021-arch.github.io/grass/'};
globalThis.caches={open:async()=>({
  keys:async()=>Array.from(db.keys(),url=>({url})),
  match:async k=>db.get(k)?.clone(),
  put:async(k,v)=>db.set(k,v),
  delete:async k=>db.delete(k)
})};
const original=location.href+'local-audio/a';
db.set(original,new Response('old'));
let previous={files:{id:{name:'a'}}},downloads=0;
const audio=createCardAudio({store:{get:async()=>previous,put:async(_,v)=>{previous=v;}}});
globalThis.fetch=async url=>{
  if(url.includes('objects/')) downloads++;
  return new Response(server.get(url));
};
function release(data) {
  const sha=hash(data);
  const raw=JSON.stringify({files:{id:{source:'a',hash:sha}},type:'audio/mpeg'});
  server.set('/latest',hash(raw));
  server.set('/index/'+hash(raw),raw);
  server.set('/objects/'+sha,data);
}
const sync=()=>pull({url:''},audio,false,()=>{},new AbortController().signal);
release('old');
await sync();
assert.equal(downloads,0);
assert.equal(await sync(),null);
release('new');
server.set('/objects/'+hash('new'),'bad');
await assert.rejects(sync());
assert.equal(previous.files.id.name,'a');
assert(db.has(original));
release('new');
await sync();
assert.equal(previous.files.id.name,hash('new'));
assert(!db.has(original));
console.log('OK: migrate, unchanged, rejected corruption, same-name repair');
