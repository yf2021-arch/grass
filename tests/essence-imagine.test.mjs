import assert from 'node:assert/strict'
import { imagination, crossings, additions, map, comparisons, study, plainLine } from '../js/essence-lessons.js'
import { sceneArt } from '../js/essence-stars.js'

const words=Object.keys(imagination)
assert.equal(words.length,8)
assert.equal(map.length,study.length)
assert.equal(comparisons.length,map.length)
assert.equal(new Set(map.map(item=>item[0])).size,map.length)
const graph=new Map(words.map(word=>[word,new Set()]))
for(const [a,b,...labels] of crossings){
 assert(graph.has(a) && graph.has(b) && a!==b)
 assert(!graph.get(a).has(b))
 assert.equal(labels.length,4)
 assert(labels.every(Boolean))
 graph.get(a).add(b)
 graph.get(b).add(a)
}
const reached=new Set([words[0]])
for(const word of reached)for(const next of graph.get(word))reached.add(next)
assert.equal(reached.size,words.length)
for(const [word,star] of Object.entries(imagination)){
 const degree=graph.get(word).size
 assert(degree>=3 && degree<=5,word)
 assert.equal(star.scenes.length,5)
 assert.equal(new Set(star.scenes.map(s=>s[0])).size,5)
 for(const [label,motif,situation,answer,note] of star.scenes){
  assert(label && situation && note && plainLine(answer))
  assert.match(answer,/【[^】]+】/)
  assert(!situation.includes(word))
  for(const time of [0,.5,1]){
   const svg=sceneArt(motif,time)
   assert.doesNotMatch(svg,/NaN|undefined|Infinity/)
  }
 }
}
for(const star of additions.filter(s=>s.motif))assert(sceneArt(star.motif,1))
console.log(words.length,'stars,',crossings.length,'two-way connections, all diagrams OK')
