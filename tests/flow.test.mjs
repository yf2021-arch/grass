import assert from 'node:assert/strict'
import { all, starter, deck, clusters, slugs } from '../js/flow-deck.js'
import { flowLines, labLines, lessonJobs, map, plainLine } from '../js/essence-lessons.js'
import { draw } from '../js/flow-scenes.js'
import { initial, snapshot, tick, checkpoint, experiment } from '../js/flow-model.js'

assert.deepEqual(clusters.map(group=>group[0]),['詰','塞','掛','滞','壁','解'])
assert.equal(new Set(slugs).size,clusters.length)
assert.equal(all.length,20)
assert.equal(new Set(all).size,20)
for(const table of [deck,flowLines])assert.deepEqual(Object.keys(table).sort(),all.slice().sort())
const jobs=new Set(lessonJobs().map(job=>job.key))
const stills=new Set()
for(const id of all){
 const item=deck[id]
 assert(all.includes(item.pair) && id!==item.pair)
 assert(item.prompt && item.transfer && item.term && item.reading && item.note)
 assert(map.some(row=>row[0]===item.concept),item.concept)
 assert.equal(flowLines[id].length,2)
 for(const line of flowLines[id]){
  assert.match(line,/【[^】]+】/)
  assert(jobs.has(plainLine(line)))
 }
 const frames=Array.from({length:31},(_,i)=>draw(id,i/30))
 frames.forEach(frame=>assert.doesNotMatch(frame,/NaN|undefined|Infinity/))
 assert.notEqual(frames[0],frames.at(-1))
 stills.add(frames.at(-1))
}
assert.equal(stills.size,20)
const mix=starter()
for(const group of clusters)assert.equal(mix.filter(k=>group[3].includes(k)).length,1)

assert.deepEqual(experiment.map((_,i)=>{
 const s=checkpoint(i)
 const {phase,eta}=snapshot(s)
 return [s.elapsed,s.queue,phase,eta]
}),[[2,140,'growing',null],[3,240,'stopped',null],[4,240,'held',null],
    [5,190,'draining',4],[9,0,'recovered',null]])
const phases=new Set()
for(const start of [initial(),checkpoint(3),checkpoint(4)]){
 for(const blocked of [false,true]){
  for(let input=0;input<=150;input+=10){
   for(let capacity=10;capacity<=150;capacity+=10){
    let s={...start,blocked,input,capacity}
    const {phase,output,eta}=snapshot(s)
    phases.add(phase)
    assert.equal(output,blocked?0:Math.min(capacity,s.queue+input))
    assert.equal(tick(s).queue,s.queue+input-output)
    if(eta!==null){
     for(let n=0;n<eta;n++){
      assert(s.queue>0)
      s=tick(s)
     }
     assert.equal(s.queue,0)
    }
   }
  }
 }
}
assert.deepEqual([...phases].sort(),Object.keys(labLines).sort())
for(const line of Object.values(labLines))assert(jobs.has(line))
let s={...initial(),blocked:true,input:150}
for(let n=0;n<100;n++)s=tick(s)
assert.equal(s.queue,15000)
assert.equal(s.history.length,30)
assert.equal(s.history.at(-1),s.queue)
console.log('20 scenes, 620 frames, 50 spoken examples, 10 queue states and 5 checkpoints OK')
