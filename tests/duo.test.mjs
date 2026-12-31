import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {scenes,spoken} from '../js/duo/dialogues.js'
import {picture} from '../js/duo/pictures.js'
import {talkScenes,lessonJobs,LESSON_ID} from '../js/essence-lessons.js'
const source=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
execFileSync(process.execPath,[fileURLToPath(new URL('../tools/duo-audio.mjs',import.meta.url)),'--check'])
assert.equal(LESSON_ID,'ES-atlas')
const jobs=new Set(lessonJobs().map(j=>j.key))
const rows=source('js/essence-lessons.js').split('\n').filter(l=>l.startsWith(' ["Duo",')).map(l=>JSON.parse(l.trim().slice(0,-1)))
assert.equal(rows.length,scenes.length)
assert(scenes.every(s=>['work','life'].includes(s.set)&&Number.isInteger(s.batch)))
assert(!talkScenes.some(r=>r[0]==='Duo'))
const slots=[[3,5,10],[4,6]]
const roles=slots.map(indices=>new Set([...talkScenes,...rows].flatMap(r=>indices.map(i=>r[i].replace(/[【】]/g,'').trim()))))
for(const [index,s] of scenes.entries()){
 assert.equal(rows[index][1],s.title)
 for(const [turn,row] of s.lines.entries()){
  const key=spoken(row),role=((s.first||0)+turn)%2
  assert(jobs.has(key)&&roles[role].has(key)&&!roles[1-role].has(key),key)
  const [,drawing,start,end]=row
  for(const t of [start,(start+end)/2,end]){
   const svg=picture(drawing,t)
   assert(svg.startsWith('<svg')&&!/NaN|Infinity|="undefined"/.test(svg),key)
  }
 }
}
const shell=source('sw.js')
const seen=new Set()
function check(path){
 if(seen.has(path))return
 seen.add(path)
 assert(shell.includes("'./"+path+"'"),path)
 for(const [,name] of source(path).matchAll(/from ['"](\.\.?\/[^'"]+)['"]/g)){
  check(new URL(name,'https://example.org/'+path).href.split('.org/')[1])
 }
}
check('js/duo/player.js')
console.log(scenes.length,'Duo episodes · A/B',roles.map(r=>r.size),'·',seen.size,'offline modules')
