import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lessonJobs,seatLines,plainLine} from '../js/essence-lessons.js'
import {frame,lengths} from '../js/last-seat-deck.js'
import {bridge,crossing,position,railY,pathX,seat} from '../js/last-seat-art.js'
const file=p=>readFileSync(new URL('../'+p, import.meta.url),'utf8')
const packed=new Set(lessonJobs().map(j=>j.key))
const lines=new Set()
assert.deepEqual(lengths,[4,4,4,7,3])
assert.deepEqual(lengths,seatLines.map(g=>g.length))
const artwork=bridge()
assert(artwork.indexOf('travel walker')<artwork.indexOf('class="steel"'))
assert(artwork.indexOf('class="steel"')<artwork.indexOf('travel train'))
const parts={'.train':{style:{}},'.walker':{style:{}},'.marker':{setAttribute(){}}}
for(let k=0;k<crossing.length;k++){
 position({querySelector:s=>parts[s]},k)
 assert.equal(parts['.walker'].style.transform,'translate('+pathX+'px,'+crossing[k].walker+'px)')
 assert.equal(parts['.train'].style.transform,'translate('+crossing[k].train+'px,'+railY+'px)')
 if(k){
  assert(crossing[k-1].train>crossing[k].train)
  assert(crossing[k-1].walker>crossing[k].walker)
 }
}
assert.equal(crossing[2].train,pathX)
assert.equal(crossing[2].walker,railY)
assert(pathX<195)
for(const flip of [true,false])for(let m=0;m<lengths.length;m++)for(let k=0;k<lengths[m];k++){
 const f=frame(m,k,flip)
 assert(packed.has(plainLine(f.line)),f.line)
 lines.add(plainLine(f.line))
 assert.doesNotMatch(JSON.stringify(f),/\b[XY]\b|undefined/)
 assert.doesNotMatch([f.cue,f.hint,f.status,f.code,...(f.question||[]),...f.lanes.map(l=>l.state)].join(' '),/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u)
 if(m)assert(!/NaN|undefined/.test(seat(f.open,f.status)))
}
assert.equal(lines.size,28)
assert.equal(frame(2,1,true).lanes[0].state,'Blocked on lock')
assert.equal(frame(2,1,true).lanes[0].track[1],'~')
assert.equal(frame(3,3).status,'B holds the lock')
assert.equal(frame(3,3).lanes[0].state,'Blocked on lock')
assert.equal(frame(3,4).status,'Lock released')
assert.equal(frame(3,5).status,'A holds the lock')
assert.equal(frame(4,2,true).code,'A: seats.compareAndSet(1, 0) → false')
assert.equal(frame(4,2,true).open,0)
const sw=file('sw.js')
for(const path of ['last-seat.html','css/last-seat.css','js/last-seat.js','js/last-seat-art.js','js/last-seat-deck.js','js/essence-lessons.js?v=1.55.0']){
 assert(sw.includes("'./"+path+"'"))
}
assert(file('essence.html').includes('href="./last-seat.html"'))
const html=file('last-seat.html')
const fake=()=>({style:{},setAttribute(){},replaceChildren(){this.kids=[]},append(x){this.kids.push(x)}})
const nodes={}
const buttons=lengths.map(fake)
function get(s){
 if(s[0]==='.')assert(html.includes(s.slice(1)),s)
 return nodes[s]??=fake()
}
get('.art').querySelector=s=>get('.art').innerHTML?parts[s]:null
globalThis.window={addEventListener(){}}
globalThis.document={addEventListener(){},getElementById:()=>({querySelector:get,querySelectorAll:()=>buttons}),createElement:fake}
await import('../js/last-seat.js')
let questions=0
for(let m=0;m<lengths.length;m++){
 for(let k=0;k<lengths[m];k++){
  const f=frame(m,k)
  assert.equal(get('.cue').textContent,f.cue)
  assert.equal(get('#answer').hidden,true)
  get('.reveal').onclick()
  assert.equal(get('#answer').innerHTML.replace(/<[^>]+>/g,''),plainLine(f.line))
  if(f.question){
   questions++
   const i=f.question[2]
   assert(get('.next').disabled)
   get('.challenge').kids[1-i].onclick()
   assert(get('.next').disabled)
   get('.challenge').kids[i].onclick()
   assert(!get('.next').disabled)
  }
  get('.next').onclick()
 }
}
assert.equal(questions,5)
buttons[2].onclick()
get('.swap').onclick()
assert.match(get('#answer').innerHTML,/B が先に/)
console.log('Passed: 22 scenes, 5 predictions, '+lines.size+' audio keys, perpendicular paths, lock ownership and reversed order.')
