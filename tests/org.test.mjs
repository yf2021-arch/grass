import assert from 'node:assert/strict'
import { nodes, path, children, scope, compare, quizzes } from '../js/org-model.js'
import { deck, scene } from '../js/org-scenes.js'
import { orgExamples, orgReview, lessonJobs, plainLine, map } from '../js/essence-lessons.js'

const ids = rows => rows.map(n=>n.id).sort()
assert.equal(new Set(ids(nodes)).size,14)
assert.deepEqual(ids(children('')),['A','B'])
for(const n of nodes){
 const route=path(n.id)
 assert.equal(route.length,n.id.length)
 assert.equal(route.at(-1),n)
 assert.deepEqual(ids(scope(n.id,'single')),[n.id])
 assert.deepEqual(ids(scope(n.id,'all')),ids(nodes.filter(other=>other.id.startsWith(n.id))))
 assert.deepEqual(ids(scope(n.id,'direct')),ids(children(n.id)))
 assert.deepEqual(ids(scope(n.id,'desc')),ids(nodes.filter(other=>other.id!==n.id&&other.id.startsWith(n.id))))
}
assert.deepEqual(scope('','all'),[])
const answers=['A1 A2','B1 B11 B12 B2 B21 B22','A A1 A11 A12 A2 A21 A22','B2','A1 A11 A12','B B1','A22']
assert.equal(quizzes.length,answers.length)
quizzes.forEach(([id,mode],i)=>{
 const expected=scope(id,mode)
 assert.equal(ids(expected).join(' '),answers[i])
 assert.deepEqual(compare(new Set(ids(expected)),expected),{missing:[],extra:[]})
})
const mixed=compare(new Set(['A','A1']),scope('A','direct'))
assert.deepEqual(ids(mixed.extra),['A'])
assert.deepEqual(ids(mixed.missing),['A2'])
assert.equal(orgReview.length,5)
assert.equal(deck.length,14)
assert.equal(new Set(deck.map((_,i)=>scene(i))).size,14)
assert.equal(orgExamples.length,deck.length)
deck.forEach(([, , ,concept],i)=>{
 assert(map.some(row=>row[0]===concept),concept)
 assert.doesNotMatch(scene(i),/undefined|NaN|Infinity/)
})
const keys=new Set(lessonJobs().map(j=>j.key))
for(const line of [...orgReview.flat(),...orgExamples]) assert(keys.has(plainLine(line)))
console.log('14 organizations, 7 drills, 5 turns, 14 scenes and audio coverage OK')
