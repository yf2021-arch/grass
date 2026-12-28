import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { scenes, groups, choices, shuffled } from '../js/life-deck.js'
import { contrasts } from '../js/life-new.js'
import { drawings } from '../js/life-scenes.js'
import { sceneArt } from '../js/essence-stars.js'
import { lifeLines, lessonJobs, plainLine } from '../js/essence-lessons.js'

const jobs=new Set(lessonJobs().map(job=>job.key))
const stills=new Set()
assert.equal(scenes.length,36)
assert.deepEqual(groups.map(g=>g.length),[6,6,6,6,6,6])
const ids=scenes.map(s=>s.id)
assert.equal(new Set(ids).size,36)
assert.deepEqual(groups.flat(),ids)
assert.deepEqual(new Set(Object.keys(lifeLines)),new Set(ids))
const mixed=shuffled(ids,()=>0)
assert.notDeepEqual(mixed,ids)
assert.deepEqual(new Set(mixed),new Set(ids))
assert.deepEqual(ids,groups.flat())
assert.equal(contrasts.length,14)
for(const pair of contrasts){
 assert(pair.title && pair.text)
 assert.equal(pair.ids.length,pair.labels.length)
 assert(groups.some(g=>pair.ids.every(id=>g.includes(id))))
}
assert.deepEqual(contrasts.flatMap(pair=>pair.ids).sort(),groups.slice(1).flat().sort())
for(const scene of scenes){
 const {id,description,hint,en,zh}=scene
 assert(description && hint && en && zh)
 assert.equal(lifeLines[id].length,2)
 for(const line of lifeLines[id]){
  assert.match(line,/【[^】]+】/)
  assert(jobs.has(plainLine(line)))
 }
 for(let i=0;i<=60;i++){
  const frame=drawings[id](i/60)
  assert.doesNotMatch(frame,/NaN|undefined|Infinity/)
  if(id==='creek')assert(sceneArt('river',i/60).includes(frame))
 }
 const end=drawings[id](1)
 assert.notEqual(end,drawings[id](0))
 stills.add(end)
}
assert.equal(stills.size,36)
assert.match(lifeLines.arch[0],/橋を【くぐりました】/)
assert.match(lifeLines.arch[1],/橋の下を【通りました】/)
assert.deepEqual(groups[4].map(id=>scenes.find(s=>s.id===id).reading).sort(),
 groups[5].map(id=>scenes.find(s=>s.id===id).reading).sort())
for(const id of groups.slice(4).flat()){
 assert(!drawings[id](1).includes(scenes.find(s=>s.id===id).topic))
}
assert(drawings.backlog(0).includes('未処理 6 件'))
assert(drawings.backlog(1).includes('未処理 0 件'))
assert(drawings.sales(1).includes('B 115'))
assert(drawings.sales(1).includes('A 85'))
for(const word of ['同僚','あなた','聞こえた','理解した'])assert(drawings.listen(1).includes(word))
for(const word of ['ログなし','ログあり','ID 重複','原因特定','原因不明'])assert(drawings.incident(1).includes(word))
assert(!drawings.incident(1).includes('残す'))
const views=['town','lake','spa','fog','night','memory','camera','resolve']
assert.equal(new Set(views.map(k=>sceneArt(k,1))).size,views.length)

// Exercise the real service worker with an in-memory cache and no network fallback.
const root=new URL('../',import.meta.url)
const read=p=>readFileSync(new URL(p,root),'utf8')
const origin='https://example.org/grass/'
const listeners={}, files=new Map()
class Request{
 constructor(path){this.url=new URL(path,origin).href;this.method='GET'}
}
const cache={
 async addAll(reqs){
  for(const req of reqs){
   const name=req.url.slice(origin.length)||'index.html'
   files.set(req.url,read(name))
  }
 },
 async match(key){return files.get(key.url||key)}
}
runInNewContext(read('sw.js'),{
 URL,Request,caches:{open:async()=>cache},
 self:{location:new URL('sw.js',origin),skipWaiting(){},addEventListener:(name,handler)=>listeners[name]=handler}
})
let install
listeners.install({waitUntil:p=>install=p})
await install
async function offline(path,navigate=false){
 let response
 const request=new Request(path)
 if(navigate)request.mode='navigate'
 listeners.fetch({request,respondWith:p=>response=p})
 const text=await response
 assert(text,path)
 return text
}
const visited=new Set()
async function check(path){
 if(visited.has(path))return
 visited.add(path)
 const body=await offline(path)
 for(const [,file] of body.matchAll(/(?:from |import\(|src=|href=)["'](\.\/[^"']+\.(?:js|css)(?:\?v=[\d.]+)?)["']/g)){
  await check(new URL(file,new URL(path,origin)).href)
 }
}
for(const {id} of scenes)assert.equal(await offline('life.html?scene='+id,true),read('life.html'))
assert.deepEqual(choices.map(([key])=>key),['1','2','3','4','5','6','mix','all'])
assert.equal(choices.at(-1)[1],'全部 36')
for(const [key] of choices){
 assert.equal(await offline('life.html?set='+key,true),read('life.html'))
}
for(const page of ['life','essence','fit','org','verbs','flow'])await check(page+'.html')
console.log('36 scenes, 2196 frames, 72 voice lines, 44 offline entry links and',visited.size,'cached resources OK')
