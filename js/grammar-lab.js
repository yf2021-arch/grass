import {labWords,LESSON_ID} from './essence-lessons.js?v=1.55.0'
import {roles,questions,flags,makeForm,deck,forms,choices,splitChange,record} from './lab-model.js'
import {face,prop} from './lab-art.js'
import {createLessonVoice} from './essence-audio.js'
import {createCardAudio} from './cardaudio.js'
import * as store from './store.js'

const $=id=>document.getElementById(id)
const lab=$('lab')
const cache=createCardAudio({store})
let ready
const voice=createLessonVoice(async text=>{
 await(ready ||= cache.load().catch(()=>{}))
 return cache.url(LESSON_ID,text).catch(()=>null)
},$('listen'),$('voiceStatus'))
window.addEventListener('pagehide',voice.stop)
const topics={clock:'残業',paper:'設計書',camera:'写真',pan:'夕食',book:'読書',stage:'発表',star:'ほめる'}
const labels=['願望','肯定・否定','時間','背景']
const settings=[['普通','〜たい'],['肯定','否定'],['非過去','過去'],['普通形','〜んです']]
const storage='grass.lab.v1'
let history={},persistent=true
try{
 const saved=JSON.parse(localStorage.getItem(storage))
 for(const item of [...forms,...deck]){
  const row=saved?.[item.key]
  if(Number.isFinite(row?.due)&&Number.isInteger(row.level)&&row.level>=-1&&row.level<5)history[item.key]=row
 }
}catch{persistent=false}
let mode, pool, item, predict=false, ears=false, review=false, finished=false, errors=[], phase=0, options=[], lastForm=''
const due=()=>pool.filter(x=>history[x.key]?.due<=Date.now()).sort((a,b)=>history[a.key].due-history[b.key].due)
const random=a=>a[Math.floor(Math.random()*a.length)]
function count(msg=''){
 const n=due().length
 $('review').textContent='復習 '+n
 $('review').disabled=!n
 const position=mode==='form'&&!predict?(item.index+1)+' / '+labWords.length:(pool.findIndex(x=>x.key===item.key)+1)+' / '+pool.length
 $('progress').textContent=persistent?(msg||(review?'復習中':position)):'保存できません'
}
function score(error){
 const entry=record(history[item.key],error)
 history[item.key]=entry
 try{localStorage.setItem(storage,JSON.stringify(history))}catch{persistent=false}
 count(error?'復習に追加 · '+error:Math.max(1,Math.round((entry.due-Date.now())/86400000))+'日後に復習')
}
function start(next,compare=false){
 voice.stop()
 lastForm=compare&&item?.mode==='form'?item.value:''
 item=next
 phase=0;errors=[];finished=false
 if(mode==='form')options=choices(item)
 $('topic').value=mode==='form'?String(item.index):item.id
 count()
 render()
}
function activate(){
 mode=['act','give'].includes(location.hash.slice(1))?location.hash.slice(1):'form'
 review=false
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+mode)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 pool=mode==='form'?forms:deck.filter(x=>x.mode===mode)
 const entries=mode==='form'?labWords.map((word,i)=>[i,word[0]]):[...new Set(pool.map(x=>x.id))].map(id=>[id,topics[id]])
 $('topic').innerHTML=entries.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')
 start(mode==='form'?makeForm(0,4):pool[0])
}
function advance(shuffle=false){
 if(review&&!shuffle){
  const next=due().find(x=>x.key!==item.key)
  if(next)return start(next)
  review=false
  if(!due().length){count('今回の復習は完了');return}
 }
 review=false
 if(shuffle)return start(random(pool.filter(x=>x.key!==item.key)))
 if(mode==='form'&&!predict)return start(makeForm((item.index+1)%labWords.length,item.bits))
 const i=pool.findIndex(x=>x.key===item.key)
 start(pool[(i+1)%pool.length])
}
const btn=(action,text,extra='')=>'<button data-action="'+action+'" '+extra+'>'+text+'</button>'
function highlighted(before,after){
 const [fixed,change]=splitChange(before,after)
 return fixed+'<mark>'+change+'</mark>'
}
function formView(){
 const {word,steps,value}=item
 const hidden=predict&&!finished
 const controls=flags.map((key,i)=>{
  const on=item.settings[key],off=i===0&&!word[2]
  return btn('bit'+i,'<span>'+['願望','肯否','時間','背景'][i]+'</span>'+(off?'対象外':settings[i][+on]),'aria-pressed="'+on+'" '+(off||predict?'disabled':''))
 }).join('')
 const path=steps.map((s,i)=>'<span>'+(i?highlighted(steps[i-1],s):s)+'</span>').join('<i>→</i>')
 const cues=flags.map((k,i)=>i===0&&!word[2]?'':settings[i][+item.settings[k]]).filter(Boolean).join('・')
 const hint=item.settings.negative&&item.settings.past?'「ない」の最後の「い」を「かった」に。':
  item.settings.want?'「たい」の後は、い形容詞と同じ変化。行きたい → 行きたかった。':
  word[0]==='いい'?'「いい」は「よくない」「よかった」に変わります。':
  !word[2]?'最後の「い」を「かった」か「くない」に置き換えます。':'「〜たい」は、ます形から「ます」を取って付けます。'
 const prev=lastForm||steps.at(-2)||word[0]
 const changed=prev!==value?highlighted(prev,value):value
 return '<div class="summary"><h2>'+word[0]+'</h2>'+btn('predict',predict?'自由に変える':'予測する')+'</div>'+
 '<div class="sub">'+(word[2]?'動詞':'い形容詞')+' · '+word[5]+'</div>'+
 '<div class="board"><div>'+word[1]+'</div><div class="word" aria-live="polite">'+(hidden?'＿＿＿':changed)+'</div></div>'+
 (predict?'<p class="prompt">'+cues+'</p>':'<div class="switch">'+controls+'</div>'+
  (word[2]?'':btn('wantExample','同じ形で「行きたい」を試す ›','class="transfer"')))+
 (hidden?'<p class="sub">声に出してから、形を選びましょう。</p><div class="choices">'+options.map((x,i)=>btn('pick'+i,x.value)).join('')+'</div>':
 '<div class="stepper">'+path+'</div><p class="explain">'+hint+'</p>')+
 '<div class="feedback" role="status">'+(finished?(errors.length?'復習に追加しました。':'正解！'):'')+'</div>'
}
function roleView(){
 const {people,type,line,actor,id}=item
 const tasks=questions(item)
 const [name,,,color]=roles[type]
 const tags=tasks.map((t,i)=>'<span class="'+(!i?'green':i===2?'yellow':color)+'">'+t.role+' · '+people[t.correct]+'</span>').join('')
 const person=i=>btn('person'+i,face(i)+people[i],'aria-label="'+people[i]+'" class="person'+(finished&&actor===i?' actor':'')+'" '+(finished?'disabled':''))
 const others=deck.filter(x=>x.id===id&&x.key!==item.key)
 const isDirection=['force','cause','allow'].includes(type)
 const from=isDirection?1-actor:actor
 const relation=type==='active'?'': '<div class="flow '+(isDirection?'blue':'yellow')+'">'+people[from]+'<span>→ '+({
  help:'手助け',favor:'手助け',kind:'手助け',allow:'許可',cause:'使役',force:'指示',direct:'ほめる',passive:'撮影',affected:'影響'
 }[type])+' →</span>'+people[1-from]+'</div>'
 const caption=ears&&!finished?'▶ Listen で文を聞こう':line
 const prompt=finished?name:tasks[phase].prompt
 return '<div class="summary"><span class="sub">'+topics[id]+' · '+(finished?'答え':(phase+1)+' / '+tasks.length)+'</span>'+
 btn('ears',ears?'字幕を表示':'耳だけ','aria-pressed="'+ears+'"')+'</div>'+
 '<p class="sentence">'+caption+'</p>'+
 '<div class="pair">'+person(0)+'<div class="object '+(finished?'done':'')+'" style="--actor:'+(actor?'65%':'-65%')+'">'+prop(id)+'</div>'+person(1)+'</div>'+
 '<p class="prompt" aria-live="polite">'+prompt+'</p>'+
 (finished?relation+'<div class="relations">'+tags+'</div><p class="explain">'+item.note+'</p>':
 '<div class="feedback" role="status">'+(phase?'次の役割も選んでください。':'人物をタップしてください。')+'</div>')+
 (finished?'<p class="sub">'+(errors.length?'復習 · '+[...new Set(errors)].join('・'):'正解！')+'</p>'+
 '<details><summary>同じ場面で比べる</summary>'+others.map(x=>btn('compare:'+x.key,x.line)).join('')+'</details>':'')
}
function render(){
 lab.innerHTML=mode==='form'?formView():roleView()
 $('listen').disabled=mode==='form'&&predict&&!finished
 $('listen').textContent=voice.busy()?'■ Stop':'▶ Listen'
}
function check(correct,role,button){
 if(correct)return true
 errors.push(role);score(role)
 button.disabled=true
 button.classList.add('miss')
 lab.querySelector('.feedback').textContent=role+'をもう一度。'+(mode==='form'?'条件を一つずつ見よう。':'文末まで聞いてみよう。')
 return false
}
lab.addEventListener('click',event=>{
 const b=event.target.closest('button')
 if(!b||b.disabled)return
 const a=b.dataset.action
 if(a==='wantExample')return start(makeForm(1,item.bits|1))
 if(a==='predict'){
  predict=!predict;review=false
  return start(predict?random(forms.filter(x=>x.index===item.index&&x.key!==item.key)):item)
 }
 if(a==='ears'){
  ears=!ears
  if(!finished){voice.stop();render();if(ears)voice.speak(item.line)}
  else render()
  return
 }
 if(a.startsWith('bit'))return start(makeForm(item.index,item.bits^(1<<Number(a.slice(3)))),true)
 if(a.startsWith('compare:')){
  review=false
  const target=deck.find(x=>x.key===a.slice(8))
  if(target.mode!==mode){
   window.history.replaceState(null,'','#'+target.mode)
   activate()
  }
  return start(target)
 }
 if(finished)return
 if(a.startsWith('pick')){
  const selected=options[Number(a.slice(4))]
  const mismatch=flags.findIndex(k=>item.settings[k]!==selected.settings[k])
  if(!check(item.key===selected.key,labels[mismatch],b))return
 }else if(a.startsWith('person')){
  const tasks=questions(item), task=tasks[phase]
  if(!check(Number(a.slice(6))===task.correct,task.role,b))return
  if(++phase<tasks.length){render();return}
 }else return
 finished=true
 if(!errors.length)score(null)
 render()
})
$('topic').onchange=()=>{
 review=false
 const id=$('topic').value
 start(mode==='form'?makeForm(Number(id),item.bits):pool.find(x=>x.id===id))
}
$('listen').onclick=()=>voice.busy()?voice.stop():voice.speak(item.line)
$('next').onclick=()=>advance()
$('shuffle').onclick=()=>advance(true)
$('review').onclick=()=>{
 if(!due().length)return
 review=true
 if(mode==='form')predict=true
 start(due()[0])
}
window.addEventListener('hashchange',activate)
activate()
