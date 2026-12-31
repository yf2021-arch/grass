import {notebook} from './life-notebook.js'
import { setupLab } from './life-lab.js'
import { contrasts } from './life-new.js'
import { scenes, groups, choices, shuffled } from './life-deck.js'
import { drawings, gradients } from './life-scenes.js'
import { walkDiary, lifeLines, plainLine, LESSON_ID } from './essence-lessons.js?v=1.56.0'
import { createLessonVoice } from './essence-audio.js'

import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

const $=id=>document.getElementById(id)
const root=$('root')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const order=scenes.map(s=>s.id)
const deck=Object.fromEntries(scenes.map(s=>[s.id,s]))
const params=new URLSearchParams(location.search)
const first=params.get('scene')
const initialLab=params.get('lab')
const fromScene=groups.findIndex(a=>a.includes(first))
const valid=new Set(choices.map(([key])=>key))
$('packs').innerHTML=choices.map(([key,name])=>`<button data-set="${key}">${name}</button>`).join('')
let activeSet=fromScene>=0?String(fromScene+1):valid.has(params.get('set'))?params.get('set'):initialLab==='values'?'8':initialLab==='spec'?'7':initialLab==='tree'?'12':initialLab==='check'?'14':initialLab==='direction'?'13':'16'
let preferredLanguage=null
function setLanguage(){
 $('language').value=preferredLanguage??(activeSet==='16'?'en':'pic')
}
setLanguage()
function makeRound(key){
 if(key==='all')return shuffled(order)
 if(key==='mix')return shuffled(order).slice(0,6)
 return groups[Number(key)-1].slice()
}
const initial=makeRound(activeSet)
const offset=Math.max(0,initial.indexOf(first))
let run=initial.slice(offset).concat(initial.slice(0,offset)),results=[]
const suspended=new Map()
let parentRound=null
const parents=[]
let translated=false
let shown=false,hint=false,guide=false,seen=false,anim,voice,active
const current=()=>run[results.length]
const mark=s=>s.replace(/【(.+?)】/g,'<mark>$1</mark>')
const icon='<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M3 9a7 7 0 1 1 1 5M3 3v6h6"/></svg>'
const graphic=id=>`<svg viewBox="0 0 480 300" role="img" aria-label="${deck[id].description}"><g class="art">${drawings[id](1)}</g></svg>`
const audio=createCardAudio({store})
const ready=audio.load().catch(()=>{})
async function recording(text){await ready;return audio.url(LESSON_ID,text)}

function stop(){
 cancelAnimationFrame(anim)
 voice?.stop()
 voice=active=null
}
const openLab=setupLab($('lab'),stop,listen)
$('lab').addEventListener('close',()=>{
 if(current()&&!shown&&!document.hidden)play()
})
$('labEntry').addEventListener('click',e=>{
 const kind=e.target.closest('button')?.dataset.lab
 if(kind)openLab(kind)
})
function listen(btn,status,text){
 const cancel=active===btn&&voice?.busy()
 stop()
 if(cancel)return
 active=btn
 voice=createLessonVoice(recording,btn,status)
 voice.speak(text)
}
function play(){
 cancelAnimationFrame(anim)
 const id=current(),art=root.querySelector('.art')
 if(!id||!art||shown)return
 const duration={lawnLap:6600,lostInKiss:5200,secondLap:7300,rail:4400,incident:4700,listen:4100,creek:5200,each:6300,arch:5100,regatta:4600,passing:4300,retreat:5200,detour:4900,forgotten:5300,reroute:4600,backlog:5000,clay:4900,relay:4600,gateway:4700,waterReturn:5100,waterOnward:5000,checkReturn:4900,checkInOrder:4500}[id]||3800
 const start=performance.now()
 let last=-100
 function step(now){
  const t=reduced.matches?1:Math.min(1,(now-start)/duration)
  if(t===1||now-last>=40){art.innerHTML=drawings[id](t);last=now}
  if(t<1)anim=requestAnimationFrame(step)
 }
 step(start)
}
function diaryView(open=false){
 return `<details ${open?'open':''}><summary>${open?'':'<span lang="ja">二周目の散歩</span> · '}整篇朗读</summary>
 <div class="row"><span class="tag" lang="ja">周りが見えない二人</span><a href="./theater.html#diary" style="color:inherit">▶ シアター</a><button class="quiet" data-diary>▶ Listen</button></div>
 <div id="diaryStatus" role="status" class="muted"></div>
 <div lang="ja" class="jp">${walkDiary.map(s=>'<p>'+s+'</p>').join('')}</div></details>`
}
function answer(d){
 const [one,two]=lifeLines[d.id]
 return `<section class="enter" id="answer">
 <div class="row"><span class="tag">一种说法</span><button class="quiet" data-line="0">▶ Listen</button></div>
 <div class="line"><p class="jp" lang="ja">${mark(one)}</p><p class="muted accent" lang="ja">${d.reading}</p><p class="explain">${d.note}</p></div>
 <details><summary>${d.transfer?'换个场景':'换一种说法'}</summary><p class="jp" lang="ja">${mark(two)}</p><p class="explain">${d.contrast}</p><button class="quiet" data-line="1">▶ Listen</button></details>
 ${d.id==='arch'?`<details class="duo"><summary>桥上和桥下，怎么区分？</summary>
 <div class="stills"><div>${graphic('rail')}<b lang="ja">橋を渡る</b></div><div>${graphic('arch')}<b lang="ja">橋をくぐる</b></div></div>
 <p class="explain">电车沿桥面去对岸。自行车在桥下穿行，仍在同一岸。</p></details>`:''}
 <div id="info" role="status" class="muted"></div>
 <p class="question">${seen?'收起例句后，你说得怎么样？':hint?'看过提示后，你说得怎么样？':'看到例句前，你说得怎么样？'}</p>
 <div class="ratings">${['用到了第一句的重点表达','换了说法，也说清了','还没说清，想再试'].map((s,i)=>'<button data-rate="'+i+'">'+s+'</button>').join('')}</div>
 <p class="muted">选完进入${results.length+1===run.length?'回顾':'下一幕'} · 自评保存在本机</p>
 ${d.id==='secondLap'?diaryView():''}
 <section class="beyond"><div class="cap">换个角度 · ${d.topic}</div><div id="connections"></div></section></section>`
}
function prompt(d){
 const mode=$('language').value
 if(mode!=='pic')translated=true
 return `<h1 class="${mode==='en'?'':'zh'}" lang="${mode==='en'?'en':'zh'}">${mode==='pic'?'这一幕，你会怎么说？':d[mode]}</h1>
 <p class="lead">用日语说一句。说清意思就好。</p>
 ${guide?'<div class="hint guide">'+d.description+'</div>':''}
 ${hint?'<div class="hint">'+d.hint+'</div>':''}
 <div class="actions"><button class="primary" id="reveal">看看日语怎么说</button>
 <div class="opts">${guide?'':'<button id="guide">帮我读图</button>'}${hint?'':'<button id="hint">给我半句日语</button>'}</div></div>
 <p class="muted center" style="margin-top:12px">${parentRound?'<button class="quiet" id="previous">回到整组回顾</button>':'不限时 · 不录音 · 不打分'}</p>`
}
function render(restart=true){
 stop()
 for(const b of $('packs').children)b.setAttribute('aria-pressed',String(b.dataset.set===activeSet))
 const entry=$('labEntry')
 entry.hidden=!!parents.length||!!parentRound||!['7','8','12','13','14'].includes(activeSet)
 entry.innerHTML=activeSet==='13'?'<button data-lab="direction">换个位置 · 小狗还是向右跑 ↗</button>':activeSet==='14'?'<button data-lab="check">同一个「確認する」，换三种说法 ↗</button>':activeSet==='12'?'<button data-lab="tree">动手试 · 折叠和删除有何不同？ ↗</button>':activeSet==='7'?'<button data-lab="spec">同一操作，换个说法 ↗</button>':'<button data-lab="values">试一试 · JavaScript 空值判断 ↗</button>'
 const d=deck[current()]
 if(!d){summary();return}
 root.innerHTML=`<div class="layout ${shown?'revealed':''}"><figure>${graphic(d.id)}
 <figcaption><span lang="ja">${d.where}</span>${shown||reduced.matches?'':'<button class="quiet" id="replay">'+icon+'重看</button>'}</figcaption></figure>
 <div class="respond"><div class="row"><span class="cap">SCENE　${String(results.length+1).padStart(2,'0')} / ${String(run.length).padStart(2,'0')}</span>${shown?'<button class="quiet" id="again">收起再说</button>':''}</div>
 ${parents.length&&!parentRound?'<button class="quiet" id="returnScene">← 回到原来的练习</button>':''}
 ${shown?answer(d):prompt(d)}</div></div>`
 if(shown)book.connect(d.id,$('connections'))
 if(restart&&!shown&&!$('notebook').open)play()
 if(restart||shown)window.scrollTo(0,0)
}
function start(ids){
 run=ids;results=[]
 shown=hint=guide=seen=translated=false
 render()
}
function practice(ids){
 if(current()){
  if(parents.length>=12)parents.splice(1,1)
  parents.push({run,results,shown,hint,guide,seen,translated,parentRound})
  parentRound=null
  start(ids)
  return
 }
 if(!parentRound)parentRound={run,results}
 start(ids)
}
function returnToReview(){
 if(!parentRound&&parents.length){
  ;({run,results,shown,hint,guide,seen,translated,parentRound}=parents.pop())
  render()
  return
 }
 if(!parentRound)return
 ;({run,results}=parentRound)
 parentRound=null
 shown=hint=guide=seen=translated=false
 render()
}
$('packs').addEventListener('click',event=>switchSet(event.target.closest('button')?.dataset.set))
function switchSet(next){
 if(!valid.has(next)||next===activeSet)return
 suspended.set(activeSet,{run,results,shown,hint,guide,seen,translated,parentRound,parents:parents.splice(0)})
 activeSet=next
 setLanguage()
 if(suspended.has(next)){
  ;({run,results,shown,hint,guide,seen,translated,parentRound}=suspended.get(next))
  parents.push(...suspended.get(next).parents)
  suspended.delete(next)
  render()
 }else{
  parentRound=null
  start(makeRound(next))
 }
}
function comparisons(){
 return contrasts.map(({ids,title,labels,text},i)=>{
  if(!ids.every(k=>run.includes(k)))return ''
  return `<details class="duo">
   <summary>${title}</summary>
   <div class="stills">${ids.map((k,j)=>`<div>${graphic(k)}<b lang="ja">${labels[j]}</b></div>`).join('')}</div>
   <p class="explain">${text}</p>
   <button class="quiet" data-pair="${i}">收起文字，重说这${ids.length}幕</button></details>`
 }).join('')
}
function revisit(){return results.filter(r=>r.value!==0||r.hint||r.seen||r.guide||r.translated).map(r=>r.id)}
function summary(){
 const retry=revisit()
 const linked=!parents.length&&!parentRound&&({'5':'6','6':'5','7':'8','8':'7','9':'10','10':'9','11':'12','12':'11','13':'14','14':'13'})[activeSet]
 const next=linked&&suspended.get(linked)
 const action=!next?(linked==='13'?'回到河边看方向':linked==='14'?'换到开发现场':linked==='11'?'试试跨范围表达':linked==='12'?'继续练树结构':linked==='8'?'继续练空值':linked==='7'?'继续练规格讨论':'换个场景，再说 6 幕'):next.results.length===next.run.length?'查看另一组回顾':'继续另一组练习'
 const pairs=comparisons()
 const stroll=run.length===3&&['lawnLap','lostInKiss','secondLap'].every(id=>run.includes(id))
 const both=['data','permit'].every(id=>run.includes(id))
 root.innerHTML=`<div class="tally enter"><p class="tag">回顾这一轮</p><h1 class="zh">${stroll?'二周目の散歩':pairs?'放在一起，再看一次':both?'七条记录和两位同事':'刚才你是怎么说的？'}</h1>
 <p style="margin-bottom:16px">${stroll?'听听两处「周り」各指什么。最后，到底是谁更在意别人的目光？':pairs?'点开对照，看看画面里哪些细节会影响选词。':both?'「該当する」在两幕里都用得上。说到补贴时，你是自然想到了它，还是说了「対象になる」？两种都能把意思说清楚。':'换一种说法也能完成沟通。还想练的场景，点右侧单独重说。'}</p>
 ${parentRound||parents.length?'<button class="wide" id="previous">'+(parentRound?'回到整组回顾':'回到原来的练习')+'</button>':''}
 ${linked?`<button class="primary wide" data-linked="${linked}">${action} · ${linked.padStart(2,'0')} →</button>`:''}
 ${pairs}
 ${stroll?diaryView(true):''}
 ${results.map(r=>`<div class="item">${graphic(r.id)}<div><b lang="ja">${deck[r.id].topic}</b><small>${[r.translated&&'情境提示',r.guide&&'读图',r.hint&&'半句提示',r.seen&&'看后重说',['想起了','换了说法','还想再试'][r.value]].filter(Boolean).join(' · ')}</small></div><button data-scene="${r.id}">重说</button></div>`).join('')}
 ${retry.length?'<button class="primary wide" id="retry">再练这 '+retry.length+' 幕</button>':''}
 <button class="wide" style="margin-top:8px" id="shuffle">${activeSet==='mix'&&!parentRound?'再抽 6 幕':'本组打乱，再来一轮'}</button>
 <p class="muted center" style="margin-top:20px">自评已纳入本机提取记录 · 明天再来试试</p></div>`
 window.scrollTo(0,0)
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {rate,scene,line,pair}=b.dataset
 if(b.dataset.linked)return switchSet(b.dataset.linked)
 if(b.hasAttribute('data-diary'))return listen(b,$('diaryStatus'),walkDiary.join(''))
 if(line!==undefined)return listen(b,$('info'),plainLine(lifeLines[current()][Number(line)]))
 if(scene)return practice([scene])
 if(pair!==undefined)return practice(shuffled(contrasts[Number(pair)].ids))
 if(rate!==undefined){
  const attempt={id:current(),hint,guide,seen,translated,value:Number(rate)}
  book.remember(attempt)
  results.push(attempt)
  shown=hint=guide=seen=translated=false
  render()
  return
 }
 switch(b.id){
  case 'replay':play();break
  case 'reveal':shown=true;render();break
  case 'again':shown=false;seen=true;render();break
  case 'hint':hint=true;render(false);break
  case 'guide':guide=true;render(false);break
  case 'returnScene':case 'previous':returnToReview();break
  case 'retry':practice(revisit());break
  case 'shuffle':start(activeSet==='mix'&&!parentRound?makeRound('mix'):shuffled(run));break
 }
})
$('language').onchange=()=>{preferredLanguage=$('language').value;if(!shown&&current())render(false)}
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+gradients+'</defs></svg>')
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)return
 stop()
 if(current()&&!shown)root.querySelector('.art').innerHTML=drawings[current()](1)
})
window.addEventListener('pagehide',stop)
reduced.addEventListener('change',()=>render())
const book=notebook({deck,stop,graphic,resume:()=>{if(!shown&&current())play()},practice:ids=>{
 $('language').value='pic'
 practice(ids)
}})
window.speechSynthesis?.getVoices()
render()
if(['spec','values','tree','direction','check'].includes(initialLab))openLab(initialLab)
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
