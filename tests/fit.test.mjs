import assert from 'node:assert/strict'
import { all, starter, deck, clusters } from '../js/fit-deck.js'
import { round, current, rate } from '../js/recall-round.js'
import { fitLines, lessonJobs, map, plainLine } from '../js/essence-lessons.js'
import { draw } from '../js/fit-scenes.js'
assert.deepEqual(starter,['braces','scope','device','pipe','pay'])
assert.equal(all.length,15)
assert.equal(new Set(all).size,all.length)
assert.equal(clusters.length,5)
assert.deepEqual(Object.keys(deck).sort(),all.slice().sort())
assert.deepEqual(Object.keys(fitLines).sort(),all.slice().sort())
const jobs=new Set(lessonJobs().map(j=>j.key))
const stills=new Set()
for(const key of all){
 const item=deck[key]
 assert(map.some(row=>row[0]===item.concept))
 assert(item.term && item.reading && item.note && item.prompt && item.transfer)
 assert(!item.prompt.includes(item.term))
 assert.equal(fitLines[key].length,2)
 for(const line of fitLines[key]){
  assert.match(line,/【[^】]+】/)
  assert(jobs.has(plainLine(line)))
 }
 const frames=Array.from({length:21},(_,i)=>draw(key,i/20))
 for(const frame of frames)assert.doesNotMatch(frame,/undefined|NaN|Infinity/)
 assert.notEqual(frames[0],frames.at(-1))
 stills.add(frames.at(-1))
}
assert.equal(stills.size,15)
assert.throws(()=>round([]))
for(const set of [starter,all,...clusters.map(g=>g[3])]){
 let r=round(set,()=>0)
 assert.deepEqual(new Set(r.order),new Set(set))
 assert.notDeepEqual(r.order,set)
 assert.equal(rate(r,true),r)
 const missed=[]
 while(current(r)){
  const retry=r.index%2===0
  if(retry)missed.push(current(r))
  r=rate({...r,shown:true},retry)
  assert(!r.shown)
 }
 assert.deepEqual(r.again,missed)
 assert.deepEqual(new Set(round(r.again).order),new Set(missed))
 assert.equal(rate(r,false),r)
}
console.log('Fit & Match: all five groups, 315 frames, 30 spoken examples, reveal and retry passed')
