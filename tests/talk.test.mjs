import assert from 'node:assert/strict'
import {talkScenes,lessonJobs,labCases} from '../js/essence-lessons.js'
const lines=new Set(lessonJobs().map(j=>j.key))
assert(talkScenes.length>=18)
for(const row of talkScenes){
 assert.equal(row.length,11)
 assert.equal(new Set([row[5],...row[7]]).size,3)
 for(const i of [3,4,5,6,10]) assert(lines.has(row[i]),row[i])
}
for(const c of labCases()){
 assert(!c.line.startsWith('私は'))
 assert(lines.has(c.line))
}
console.log(talkScenes.length,'dialogues,',lines.size,'recording keys')
