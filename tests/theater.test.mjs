import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {playlist,programs} from '../js/theater-deck.js'
import {cuts,phrases,quietPoints} from '../js/theater-cues.js'
import {scenes} from '../js/life-deck.js'
import {deck,forms} from '../js/lab-model.js'
import {map,imagination,cards,additions,rehearsals,diaries,talkScenes,grammarScenes,lessonJobs,LESSON_ID} from '../js/essence-lessons.js'
import {deck as org} from '../js/org-scenes.js'
import {deck as fit} from '../js/fit-deck.js'
import {deck as flow} from '../js/flow-deck.js'
import {deck as verbs} from '../js/verbs-deck.js'
import {lengths} from '../js/last-seat-deck.js'

const expected={life:scenes.length,lab:deck.length,forms:forms.length,diary:diaries.length,
 stars:map.length+cards.length+additions.filter(s=>s.other).length+
  Object.values(imagination).flatMap(s=>s.scenes).length+Object.values(rehearsals).flat().length,
 talk:talkScenes.length*4,grammar:grammarScenes.length*8,org:org.length,
 seat:lengths.reduce((n,x)=>n+x,0),fit:Object.keys(fit).length,flow:Object.keys(flow).length,verbs:Object.keys(verbs).length}
for(const [id,n] of Object.entries(expected))assert.equal(playlist(id,false).length,n,id)
for(const d of diaries)assert.equal(d.scenes.length,d.lines.length)
const keys=new Set(lessonJobs().filter(j=>j.id===LESSON_ID).map(j=>j.key))
const items=playlist('mix',false)
assert.equal(items.length,Object.values(expected).reduce((a,b)=>a+b,0))
for(const item of items){
 assert(keys.has(item.text),item.text)
 assert.equal(item.text,item.shots.map(x=>x.text).join(''))
 for(const s of item.shots){
  assert(s.text && !/[【】]/.test(s.text))
  const chunks=phrases(s.line)
  assert.equal(chunks.join(''),s.text)
  const edges=cuts(chunks)
  assert.equal(edges[0],0)
  assert.equal(edges.at(-1),1)
  assert(edges.slice(1).every((x,i)=>x>edges[i]))
  for(const t of [0,.5,1]){
   const frame=s.draw(t)
   assert(frame.length>15 && !/NaN|Infinity|="undefined"/.test(frame),s.text)
  }
 }
}
const shuffled=playlist('mix',true)
assert.deepEqual(shuffled.map(x=>x.text).sort(),items.map(x=>x.text).sort())
for(const {groups} of Object.values(programs))for(const group of groups){
 if(group.length>1)assert(shuffled.some((_,i)=>group.every((x,n)=>shuffled[i+n]?.text===x.text)))
}
assert.deepEqual(phrases('電車が鉄橋を【渡ってる】よ。'),['電車が','鉄橋を','渡ってるよ。'])
const samples=new Float32Array(1000).fill(.2)
samples.fill(0,400,640)
assert.deepEqual(quietPoints(samples,1000),[.52])
assert.deepEqual(cuts(['一','二'],[.52]),[0,.52,1])
const shell=readFileSync(new URL('../sw.js',import.meta.url),'utf8')
const seen=new Set()
function cached(path){
 if(seen.has(path))return
 seen.add(path)
 assert(shell.includes("'./"+path+"'"),path)
 const body=readFileSync(new URL('../'+path,import.meta.url),'utf8')
 if(path.endsWith('.html')){
  for(const [,name] of body.matchAll(/(?:href|src)="\.\/((?:css|js)\/[^"]+)"/g))cached(name)
 }else if(path.startsWith('js/')){
  for(const [,name] of body.matchAll(/from ['"]\.\/([^'"]+)['"]/g))cached('js/'+name)
 }
}
cached('theater.html')
console.log(Object.keys(programs).length,'programs,',items.length,'clips,',seen.size,'offline dependencies OK')
