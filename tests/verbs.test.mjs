import assert from 'node:assert/strict'
import { all, starter, deck, clusters } from '../js/verbs-deck.js'
import { verbLines, lessonJobs, map, plainLine } from '../js/essence-lessons.js'
import { draw } from '../js/verbs-scenes.js'
import { round, current, rate } from '../js/recall-round.js'

assert.deepEqual(clusters.map(group=>group[0]),['偏','欠','継','限','結'])
assert.equal(all.length,25)
assert.equal(new Set(all).size,25)
assert.deepEqual(Object.keys(verbLines).sort(),all.slice().sort())
assert.deepEqual(Object.keys(deck).sort(),all.slice().sort())
const jobs=new Set(lessonJobs().map(job=>job.key))
const stills=new Set()
for(const group of clusters){
 const keys=group[3]
 assert.equal(keys.length,5)
 for(const id of keys){
  const item=deck[id]
  assert(keys.includes(item.pair) && id!==item.pair)
  assert(item.prompt && item.transfer && item.term && item.reading && item.note)
  assert(map.some(row=>row[0]===item.concept))
  assert.equal(verbLines[id].length,2)
  for(const line of verbLines[id]){
   assert.match(line,/【[^】]+】/)
   assert(jobs.has(plainLine(line)))
  }
  const frames=Array.from({length:31},(_,i)=>draw(id,i/30))
  frames.forEach(frame=>assert.doesNotMatch(frame,/NaN|undefined|Infinity/))
  assert.notEqual(frames[0],frames.at(-1))
  stills.add(frames.at(-1))
 }
}
assert.equal(stills.size,25)
for(let i=0;i<50;i++){
 const mix=starter()
 for(const group of clusters)assert.equal(mix.filter(k=>group[3].includes(k)).length,1)
 let r=round(mix)
 const first=current(r)
 while(current(r))r=rate({...r,shown:true},current(r)===first)
 assert.deepEqual(r.again,[first])
}
console.log('25 verbs, 50 spoken examples, 775 frames, 25 contrast links and mixed rounds OK')
