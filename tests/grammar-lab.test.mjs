import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lessonJobs} from '../js/essence-lessons.js'
import {forms,deck,makeForm,choices,questions,record,splitChange,roles} from '../js/lab-model.js'
import {prop,face} from '../js/lab-art.js'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const jobs=new Set(lessonJobs().map(x=>x.text))
assert.equal(forms.length,128)
assert.equal(deck.length,35)
assert.equal(new Set([...forms,...deck].map(x=>x.key)).size,163)
for(const x of [...forms,...deck]){
 assert(jobs.has(x.line),x.line)
 assert(!/undefined|NaN/.test(x.line))
}
for(const f of forms){
 const options=choices(f)
 assert.equal(new Set(options.map(o=>o.value)).size,3)
 assert.equal(options.filter(x=>x.key===f.key).length,1)
 assert.deepEqual(f.steps.at(-1),f.value)
}
assert.deepEqual(makeForm(1,15).steps,['行く','行きたい','行きたくない','行きたくなかった','行きたくなかったんです'])
assert.deepEqual([0,1,2,3,4,5,6,7,8,9].map(i=>makeForm(i,4).value),['高かった','行った','食べた','よかった','買った','書いた','見た','した','読みやすかった','使いにくかった'])
assert.equal(makeForm(3,6).value,'よくなかった')
assert.equal(makeForm(7,5).value,'したかった')
assert.equal(makeForm(2,7).value,'食べたくなかった')
assert.deepEqual(splitChange('高い','高かった'),['高','かった'])
for(const item of deck){
 assert(roles[item.type])
 assert.equal(questions(item)[0].correct,item.actor)
 assert(!/undefined|NaN/.test(prop(item.id)+face(item.actor)))
}
const answers=line=>{
 const x=deck.find(d=>d.line===line)
 return questions(x).map(q=>x.people[q.correct])
}
assert.deepEqual(answers('私は課長に残業してもらった。'),['課長','私'])
assert.deepEqual(answers('課長は私に残業してもらった。'),['私','課長'])
assert.deepEqual(answers('私は課長に残業させてもらった。'),['私','課長','私'])
assert.deepEqual(answers('私は課長に設計書を直された。'),['課長','私'])
assert.deepEqual(answers('私は課長に設計書を直させられた。'),['私','課長'])
const miss=record(null,'実行者',0)
assert.equal(miss.due,0)
const first=record(miss,null,100)
assert.equal(first.due,86400100)
assert.deepEqual(record(first,null,200),first)
assert.equal(record(first,null,first.due).due,first.due+3*86400000)
const sw=read('sw.js')
for(const file of ['grammar-lab.html','css/grammar-lab.css','js/grammar-lab.js','js/lab-model.js','js/lab-art.js','js/essence-lessons.js?v=1.55.0']){
 assert(sw.includes("'./"+file+"'"),file)
}
const nodes=Object.fromEntries([...read('grammar-lab.html').matchAll(/ id="(.*?)"/g)].map(m=>[m[1],{
 addEventListener(event,fn){this[event]=fn},
 querySelector(){return {}}
}]))
const handlers={}
globalThis.location={hash:'#form'}
globalThis.window={history:{replaceState(_a,_b,hash){location.hash=hash}},addEventListener(event,fn){handlers[event]=fn}}
globalThis.document={getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener(){}}
const saved=new Map()
globalThis.localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
await import('../js/grammar-lab.js')
const html=()=>nodes.lab.innerHTML
function click(action){
 assert(html().includes('data-action="'+action+'"'),action)
 nodes.lab.click({target:{closest:()=>({dataset:{action},classList:{add(){}}})}})
}
assert.match(html(),/高<mark>かった/)
click('wantExample')
assert.match(html(),/行きた<mark>かった/)
click('bit1')
assert.match(html(),/行きた<mark>くなかった/)
click('predict')
assert(nodes.listen.disabled)
for(const mode of ['act','give']){
 location.hash='#'+mode
 handlers.hashchange()
 for(const x of deck.filter(x=>x.mode===mode)){
  assert(html().includes(x.line))
  for(const q of questions(x)){
   assert(html().includes(q.prompt))
   click('person'+q.correct)
  }
  assert(html().includes('実行者 · '+x.people[x.actor]))
  assert(html().includes(x.note))
  nodes.next.onclick()
 }
}
click('person0')
assert(!nodes.review.disabled)
nodes.review.onclick()
click('person1');click('person0')
assert(nodes.review.disabled)
click('compare:clock-3')
assert.equal(location.hash,'#act')
assert(html().includes('私は課長に残業させられた。'))
console.log('OK · 128 transformations, 35 role prompts, role swaps, offline shell, audio and review')
