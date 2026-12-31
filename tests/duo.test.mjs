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
const batch=scenes.filter(s=>s.batch===3)
assert.equal(batch.length,18)
const terms=new Set(batch.flatMap(s=>s.terms))
for(const key of ['さえ','ですら','区別をつける','区別がつく','取ってくる','ああいう','立ち上がる','～につき','～にあたって','累積','洗い出す','改める','必要以上','いくつもの','みなす','をもって','塊','軒並み','～に縛られる','～に通じる','～つつ']){
 assert(terms.has(key),key)
}
const fourth=scenes.filter(s=>s.batch===4)
const targets=['当てはめる','～をもとに','もはや','一貫性','要素','近づく','置く','骨格','混ぜる','失われる','～ホイホイ','～がち','あえて','効く','介入']
assert.deepEqual(new Set(fourth.flatMap(s=>s.terms)),new Set(targets))
assert.equal(new Set(fourth.flatMap(s=>s.lines.map(spoken))).size,56)
assert.equal(new Set(fourth.map(s=>s.lines[0][1])).size,14)
for(const set of ['life','work'])assert.equal(fourth.filter(s=>s.set===set).length,7)
assert(!talkScenes.some(r=>r[0]==='Duo'))
const slots=[[3,5,10],[4,6]]
const roles=slots.map(indices=>new Set([...talkScenes,...rows].flatMap(r=>indices.map(i=>r[i].replace(/[【】]/g,'').trim()))))
for(const [index,s] of scenes.entries()){
 assert.equal(rows[index][1],s.title)
 for(const [turn,row] of s.lines.entries()){
  const key=spoken(row),role=((s.first||0)+turn)%2
  assert(jobs.has(key)&&roles[role].has(key)&&!roles[1-role].has(key),key)
  assert.equal(rows[index][slots[role][Math.floor(turn/2)]],key)
  const [,drawing,start,end]=row
  assert(0<=start&&start<=1&&0<=end&&end<=1,key)
  if(s.batch>=3){
   assert.equal(start,turn?s.lines[turn-1][3]:0)
   assert.equal(s.lines.at(-1)[3],1)
  }
  for(const t of [start,(start+end)/2,end]){
   const svg=picture(drawing,t)
   for(const [,r] of svg.matchAll(/<circle [^>]*?\br="([^"]*)"/g))assert(Number(r)>=0,key)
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
