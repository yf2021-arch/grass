import assert from 'node:assert/strict'
import { createCardAudio } from '../js/cardaudio.js'
import { syncAudio } from '../js/audio-drive.js'

// No Drive, API token or recorded speech needed. Each name identifies one
// immutable clip, just like the desktop kit after a single-line repair.
const origin='https://example.org/grass/'
globalThis.location={href:origin+'#/settings'}
globalThis.window=new EventTarget()
const clips=new Map(), meta=new Map()
let writes=0, active=0, peak=0, broken=''
window.caches=globalThis.caches={open:async()=>({
 keys:async()=>Array.from(clips.keys(),url=>({url})),
 put:async(url,res)=>{
  active++
  peak=Math.max(peak,active)
  try {
   const bytes=await res.arrayBuffer()
   if (broken && url.endsWith(broken)) throw Error('quota')
   clips.set(url,bytes)
   writes++
  }finally{ active-- }
 },
 match:async url=>{
  const bytes=clips.get(new URL(url,origin).href)
  return bytes && new Response(bytes)
 },
 delete:async url=>clips.delete(url)
})}
const store={get:async(_,k)=>meta.get(k),put:async(_,v,k)=>meta.set(k,v)}
const audio=createCardAudio({store})
const size=512
function pack(n,redo=false){
 const files={}
 for(let i=0;i<n;i++)files['JP-'+i+':ex']={name:(redo&&i===17?'repaired':i)+'.mp3',off:i*size,len:size}
 files['ES-atlas:読み直し']=files['JP-17:ex']
 const header=Buffer.from(JSON.stringify({files})),prefix=Buffer.alloc(12)
 prefix.write('GRASSPK1')
 prefix.writeUInt32LE(header.length,8)
 const bytes=Buffer.alloc(n*size,1)
 if(redo)bytes[17*size]=7
 return Buffer.concat([prefix,header,bytes])
}
let version='one', data=pack(5000), ranges=[], progress=[]
const send=async(_,{offset,version:expected})=>{
 if(offset===undefined)return {version,size:data.length}
 assert.equal(version,expected)
 ranges.push(offset)
 return {offset,version,data:data.subarray(offset,offset+2097152).toString('base64')}
}
async function run(){
 writes=0
 progress=[]
 ranges=[]
 return syncAudio({},audio,(...args)=>progress.push(args),send)
}
assert.equal(await run(),5001)
assert.equal(writes,5000)
assert(peak>1 && peak<=8)
const drill=createCardAudio({store})
await drill.load()
assert.equal(await run(),null)
assert.equal(writes,0)
assert.equal(ranges.length,0)
version='two'
data=pack(5004)
await run()
assert.deepEqual(progress.at(-1),[4,4,5000])
assert.equal(writes,4)
assert.equal(ranges.length,2)
version='three'
data=pack(5004,true)
await run()
assert.equal(writes,1)
assert.deepEqual(audio.info().lastImport,{written:1,reused:5003})
assert.equal(ranges.length,1)
assert(!clips.has(origin+'local-audio/17.mp3'))
window.dispatchEvent(Object.assign(new Event('pageshow'),{persisted:true}))
const url=await drill.url('ES-atlas','読み直し')
assert(url)
URL.revokeObjectURL(url)
assert.equal(drill.info().files['ES-atlas:読み直し'].name,'repaired.mp3')
// The index alone cannot prove a recording is still saved.
clips.delete(origin+'local-audio/11.mp3')
assert.equal((await audio.inspect()).missing,1)
await run()
assert.equal(writes,1)
assert.equal(await audio.complete(),true)
const prev=audio.info()
broken='5005.mp3'
version='four'
data=pack(5012,true)
await assert.rejects(run(),/quota/)
assert.equal(active,0)
assert.equal(audio.info(),prev)
assert.equal(meta.get('cardAudio'),prev)
broken=''
await run()
assert.equal(writes,1)
assert.equal(clips.size,5012)
writes=0
await audio.importPack(new Blob([data]))
assert.equal(writes,0)
assert.equal(audio.info().driveVersion,null)
console.log('5000 recordings + 4 additions + 1 replacement, missing clip, cached page, quota retry and manual reuse OK')
