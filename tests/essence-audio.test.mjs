import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createLessonVoice } from '../js/essence-audio.js'
import { diaries,talkScenes,seatLines,seatOrder,grammarScenes,grammarTurn,stanceLines, lifeLines, flowLines, labLines, verbLines, fitLines, orgReview, orgExamples, rehearsals, imagination, additions, cards, map, prompts, LESSON_ID, plainLine, lessonJobs } from '../js/essence-lessons.js'

import {forms,deck} from '../js/lab-model.js'
import {scenes,spoken as duoText} from '../js/duo/dialogues.js'
const jobs = lessonJobs()
const exporter = fileURLToPath(new URL('../tools/export_pack_drill.mjs', import.meta.url))
const pack = JSON.parse(execFileSync(process.execPath, [exporter], { input: '[]' }))
assert.deepEqual(pack.filter(job => job.id === LESSON_ID), jobs)
assert(pack.some(job => job.id.startsWith('KT-')))
const lines = [...cards.map(r=>r[2]), ...map.map(r=>r[4]), ...prompts.map(r=>r[2]), ...additions.filter(s=>s.other).map(s=>s.other[2])]
assert.equal(lines.length, cards.length+map.length+prompts.length+additions.filter(s=>s.other).length)
lines.push(...Object.values(imagination).flatMap(star=>star.scenes.map(s=>s[3])))
lines.push(...[...forms,...deck].map(x=>x.line),...diaries.map(x=>x.lines.join('')))
lines.push(...scenes.flatMap(s=>s.lines.map(duoText)))
for(const row of talkScenes)lines.push(...row.slice(3,7),row[10])
for(const text of seatLines.flat())lines.push(seatOrder(text),seatOrder(text,true))
for(const scene of grammarScenes)for(const past of [true,false])for(const explain of [true,false]){
 const {question,answer}=grammarTurn(scene,past,explain)
 lines.push(question,answer)
}
lines.push(...Object.values(rehearsals).flat().map(row=>row[2]))
lines.push(...orgReview.flat(), ...orgExamples, ...Object.values(fitLines).flat(), ...Object.values(verbLines).flat(), ...Object.values(flowLines).flat(), ...Object.values(labLines), ...Object.values(lifeLines).flat(), ...Object.values(stanceLines))
assert.equal(jobs.length, new Set(lines.map(plainLine)).size)
for (const line of lines) {
  assert(jobs.some(job => job.key === plainLine(line) && job.key === job.text && !/[【】]/.test(job.text)))
}
const button = {}, status = {}, played = [], released = []
let resume
globalThis.window = {}
globalThis.Audio = class {
  constructor(url) { this.url = url }
  play() { played.push(this) }
  pause() { this.paused = true }
}
URL.revokeObjectURL = url => released.push(url)
const voice = createLessonVoice(text => text === 'slow' ? new Promise(r => { resume=r }) : text, button, status)
const late = voice.speak('slow')
await voice.speak('new')
resume('old')
await late
assert.deepEqual(played.map(a=>a.url), ['new'])
assert.deepEqual(released, ['old'])
voice.stop()
assert(played[0].paused)
assert.deepEqual(released, ['old','new'])
await voice.speak('done')
played.at(-1).onended()
assert(!voice.busy())
assert.equal(released.at(-1), 'done')
const spoken = []
let voices = [{lang:'ja-JP',localService:false}]
window.speechSynthesis = {getVoices:()=>voices, speak:u=>spoken.push(u),cancel(){}}
globalThis.SpeechSynthesisUtterance = class {constructor(text){this.text=text}}
const fallback = createLessonVoice(()=>null,button,status)
await fallback.speak('例文')
assert(!status.hidden)
assert.equal(spoken.length,0)
voices.push({lang:'ja-JP',localService:true})
await fallback.speak('例文')
assert.equal(spoken[0].text,'例文')
assert(spoken[0].voice.localService)
spoken[0].onend()
assert(!fallback.busy())
console.log(lines.length,'examples,',jobs.length,'unique recordings, playback and cancellation OK')
