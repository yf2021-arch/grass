import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {groups,scenes} from '../js/life-deck.js'
import {drawings} from '../js/life-scenes.js'
import {routes} from '../js/life-links.js'
import {walkDiary,lifeLines,plainLine,lessonJobs} from '../js/essence-lessons.js'

const ids=['lawnLap','lostInKiss','secondLap']
assert.deepEqual(groups[15],ids)
assert.equal(new Set(scenes.map(x=>x.id)).size,scenes.length)
const jobs=lessonJobs()
const keys=[walkDiary.join('')]
for(const id of ids){
 const s=scenes.find(s=>s.id===id)
 assert.equal(s.topic,routes[id].word)
 assert.match(s.en,/^[A-Z].+\?$/)
 assert.equal(lifeLines[id].length,2)
 keys.push(...lifeLines[id].map(plainLine))
 assert.ok(walkDiary.includes(plainLine(lifeLines[id][0])))
 for(const t of [0,.25,.5,.75,1]){
  const svg=drawings[id](t)
  assert.doesNotMatch(svg,/NaN|undefined|Infinity/)
  assert.ok(svg.includes('<path'))
 }
 assert.notEqual(drawings[id](0),drawings[id](1))
}
assert.notEqual(drawings.lawnLap(1),drawings.secondLap(1))
assert.equal(new Set(keys).size,7)
for(const key of keys)assert.equal(jobs.filter(j=>j.text===key&&j.key===key).length,1)
const shell=readFileSync(new URL('../sw.js',import.meta.url),'utf8')
assert.ok(shell.includes("'./js/life-walk.js'"))
assert.doesNotMatch(walkDiary.join(''),/\d+月|\d+日|自由広場/)
console.log('From Life 16 · three linked scenes, stills, animation, audio and offline module')
