import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { grammarScenes, grammarTurn, lessonJobs, map, additions, plainLine, study } from '../js/essence-lessons.js'
import { art } from '../js/grammar-art.js'
import { sceneArt } from '../js/essence-stars.js'
const jobs=new Set(lessonJobs().map(j=>j.key))
assert.equal(grammarScenes.length,16)
assert.equal(new Set(grammarScenes.map(s=>s[0])).size,16)
for(const type of ['名詞','動詞','な形容詞','い形容詞']) for(const positive of [true,false]){
 assert.equal(grammarScenes.filter(s=>s[1]===type&&s[3]===positive).length,2)
}
for(const scene of grammarScenes) for(const past of [false,true]){
 const frame=art(scene[0],past)
 assert.ok(frame.startsWith('<svg')&&!/undefined|NaN/.test(frame))
 const turn=grammarTurn(scene,past)
 assert.equal(turn.na,['名詞','な形容詞'].includes(scene[1])&&scene[3]&&!past)
 assert.ok(turn.answer.endsWith('んです。'))
 assert.doesNotMatch(turn.answer,/だったなんです|いなんです|だんです/)
 for(const t of [turn,grammarTurn(scene,past,false)]){
  assert(jobs.has(t.answer))
  assert(jobs.has(t.question))
 }
}
assert.deepEqual(grammarScenes.slice(0,4).map(s=>[false,true].map(p=>grammarTurn(s,p).ending)),[
 ['定休日なんです','定休日だったんです'],['高いんです','高かったんです'],
 ['静かなんです','静かだったんです'],['出るんです','出たんです']
])
for(let i=68;i<=72;i++){
 for(const sentence of [map[i][4],study[i][4]])assert(jobs.has(plainLine(sentence)))
 for(const t of [0,.5,1])assert.doesNotMatch(sceneArt(additions[i-40].motif,t),/undefined|NaN/)
}

// Exercise the screen controller against the real element IDs without a browser dependency.
const html=readFileSync(new URL('../grammar.html',import.meta.url),'utf8')
function node(){
 return {children:[],setAttribute(){},scrollIntoView(){},append(b){this.children.push(b)},replaceChildren(){this.children=[]}}
}
const ui=Object.fromEntries(Array.from(html.matchAll(/ id="(.*?)"/g),m=>[m[1],node()]))
ui.kind.value='すべて'
const saved=new Map()
globalThis.localStorage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)}
globalThis.document={getElementById:k=>ui[k],createElement:node,addEventListener(){}}
globalThis.window={addEventListener(){}}
await import('../js/grammar.js')
for(const s of grammarScenes)for(const past of [false,true]){
 for(const why of [false,true]){
  const t=grammarTurn(s,past,why)
  ui[why?'why':'fact'].onclick()
  assert.equal(ui.question.textContent,t.question)
  assert(ui.solution.hidden)
  ui.choose.onclick()
  const buttons=ui.practice.children
  assert.equal(new Set(buttons.map(b=>b.textContent)).size,3)
  buttons.find(b=>b.textContent===t.ending).onclick()
  assert.equal(ui.answer.innerHTML.replace(/<\/?mark>/g,''),t.answer)
 }
 ui.next.onclick()
}
ui.choose.onclick()
ui.practice.children.find(b=>b.textContent!=='定休日なんです').onclick()
ui.reveal.onclick()
assert(ui.good.disabled)
ui.again.onclick()
assert.equal(ui.review.disabled,false)
ui.review.onclick()
assert.equal(ui.question.textContent,grammarTurn(grammarScenes[0],false).question)
ui.reveal.onclick()
ui.good.onclick()
assert.equal(ui.review.disabled,true)
ui.kind.value='動詞'
ui.kind.onchange()
ui.past.onclick()
assert.equal(ui.question.textContent,grammarTurn(grammarScenes[3],true).question)
console.log('OK: 64 dialogues, 5 stars, audio keys, practice, review and filters')

const {createKatsuyo}=await import('../js/katsuyo.js')
globalThis.location={hash:'#/katsuyo/nd'}
const app={innerHTML:'',querySelector:()=>null}
const drill=createKatsuyo({app,esc:s=>s,ICON:{},nav:()=>'',todayStr:()=>''})
drill.render('nd')
assert.match(app.innerHTML,/んです/)
assert.match(app.innerHTML,/kt-quit/)
