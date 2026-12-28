import { scenes } from './life-deck.js'
import { drawings, gradients } from './life-scenes.js'
import { lifeLines, plainLine, LESSON_ID } from './essence-lessons.js?v=1.46.0'
import { createLessonVoice } from './essence-audio.js'
import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

const $=id=>document.getElementById(id)
const root=$('root')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const order=scenes.map(s=>s.id)
const deck=Object.fromEntries(scenes.map(s=>[s.id,s]))
const first=new URLSearchParams(location.search).get('scene')
const offset=Math.max(0,order.indexOf(first))
let run=order.slice(offset).concat(order.slice(0,offset)),results=[]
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
function say(btn){
 const cancel=active===btn&&voice?.busy()
 stop()
 if(cancel)return
 active=btn
 voice=createLessonVoice(recording,btn,$('info'))
 voice.speak(plainLine(lifeLines[current()][Number(btn.dataset.line)]))
}
function play(){
 cancelAnimationFrame(anim)
 const id=current(),art=root.querySelector('.art')
 if(!id||!art||shown)return
 const duration={rail:4400,incident:4700,listen:4100,creek:5200}[id]||2600
 const start=performance.now()
 let last=-100
 function step(now){
  const t=reduced.matches?1:Math.min(1,(now-start)/duration)
  if(t===1||now-last>=40){art.innerHTML=drawings[id](t);last=now}
  if(t<1)anim=requestAnimationFrame(step)
 }
 step(start)
}
function answer(d){
 const [one,two]=lifeLines[d.id]
 return `<section class="enter" id="answer">
 <div class="row"><span class="tag">一种说法</span><button class="quiet" data-line="0">▶ Listen</button></div>
 <div class="line"><p class="jp" lang="ja">${mark(one)}</p><p class="muted accent" lang="ja">${d.reading}</p><p class="explain">${d.note}</p></div>
 <details><summary>换一种说法</summary><p class="jp" lang="ja">${mark(two)}</p><p class="explain">${d.contrast}</p><button class="quiet" data-line="1">▶ Listen</button></details>
 <div id="info" role="status" class="muted"></div>
 <p class="question">${seen?'收起例句后，你说得怎么样？':hint?'看过提示后，你说得怎么样？':'看到例句前，你说得怎么样？'}</p>
 <div class="ratings">${['用到了第一句的重点表达','换了说法，也说清了','还没说清，想再试'].map((s,i)=>'<button data-rate="'+i+'">'+s+'</button>').join('')}</div>
 <p class="muted">选完进入${results.length+1===run.length?'回顾':'下一幕'} · 只记录本轮感受</p></section>`
}
function prompt(d){
 const mode=$('language').value
 return `<h1 class="${mode==='en'?'':'zh'}" lang="${mode==='en'?'en':'zh'}">${mode==='pic'?'这一幕，你会怎么说？':d[mode]}</h1>
 <p class="lead">用日语说一句。说清意思就好。</p>
 ${guide?'<div class="hint guide">'+d.description+'</div>':''}
 ${hint?'<div class="hint">'+d.hint+'</div>':''}
 <div class="actions"><button class="primary" id="reveal">看看日语怎么说</button>
 <div class="opts">${guide?'':'<button id="guide">帮我读图</button>'}${hint?'':'<button id="hint">给我半句日语</button>'}</div></div>
 <p class="muted center" style="margin-top:12px">不限时 · 不录音 · 不打分</p>`
}
function render(restart=true){
 stop()
 const d=deck[current()]
 if(!d){summary();return}
 root.innerHTML=`<div class="layout ${shown?'revealed':''}"><figure>${graphic(d.id)}
 <figcaption><span lang="ja">${d.where}</span>${shown||reduced.matches?'':'<button class="quiet" id="replay">'+icon+'重看</button>'}</figcaption></figure>
 <div class="respond"><div class="row"><span class="cap">SCENE　${String(results.length+1).padStart(2,'0')} / ${String(run.length).padStart(2,'0')}</span>${shown?'<button class="quiet" id="again">收起再说</button>':''}</div>
 ${shown?answer(d):prompt(d)}</div></div>`
 if(restart&&!shown)play()
 if(restart||shown)window.scrollTo(0,0)
}
function start(ids){
 run=ids;results=[]
 shown=hint=guide=seen=false
 render()
}
function shuffle(){
 const a=[...order]
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 start(a)
}
function revisit(){return results.filter(r=>r.value!==0||r.hint||r.seen||r.guide).map(r=>r.id)}
function summary(){
 const retry=revisit()
 const both=['data','permit'].every(id=>run.includes(id))
 root.innerHTML=`<div class="tally enter"><p class="tag">回顾这一轮</p><h1 class="zh">${both?'七条记录和两位同事':'刚才你是怎么说的？'}</h1>
 <p style="margin-bottom:16px">${both?'「該当する」在两幕里都用得上。说到补贴时，你是自然想到了它，还是说了「対象になる」？两种都能把意思说清楚。':'换一种说法也能完成沟通。还想练的场景，点右侧单独重说。'}</p>
 ${results.map(r=>`<div class="item">${graphic(r.id)}<div><b lang="ja">${deck[r.id].topic}</b><small>${[r.guide&&'读图',r.hint&&'半句提示',r.seen&&'看后重说',['想起了','换了说法','还想再试'][r.value]].filter(Boolean).join(' · ')}</small></div><button data-scene="${r.id}">重说</button></div>`).join('')}
 ${retry.length?'<button class="primary wide" id="retry">再练这 '+retry.length+' 幕</button>':''}
 <button class="wide" style="margin-top:8px" id="shuffle">打乱全部，再来一轮</button>
 <p class="muted center" style="margin-top:20px">关闭或刷新后清空记录</p></div>`
 window.scrollTo(0,0)
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {rate,scene,line}=b.dataset
 if(line!==undefined)return say(b)
 if(scene)return start([scene])
 if(rate!==undefined){
  results.push({id:current(),hint,guide,seen,value:Number(rate)})
  shown=hint=guide=seen=false
  render()
  return
 }
 switch(b.id){
  case 'replay':play();break
  case 'reveal':shown=true;render();break
  case 'again':shown=false;seen=true;render();break
  case 'hint':hint=true;render(false);break
  case 'guide':guide=true;render(false);break
  case 'retry':start(revisit());break
  case 'shuffle':shuffle();break
 }
})
$('language').onchange=()=>{if(!shown&&current())render(false)}
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+gradients+'</defs></svg>')
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)return
 stop()
 if(current()&&!shown)root.querySelector('.art').innerHTML=drawings[current()](1)
})
window.addEventListener('pagehide',stop)
reduced.addEventListener('change',()=>render())
window.speechSynthesis?.getVoices()
render()
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
