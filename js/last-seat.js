import {frame,lengths,titles} from './last-seat-deck.js'
import {bridge,position,seat} from './last-seat-art.js'
import {LESSON_ID,plainLine} from './essence-lessons.js?v=1.55.0'
import {createCardAudio} from './cardaudio.js'
import {createLessonVoice} from './essence-audio.js'
import * as store from './store.js'

const root=document.getElementById('g-lastseat')
const el=s=>root.querySelector(s)
const buttons=[...root.querySelectorAll('.modes button')]
const art=el('.art')
const cache=createCardAudio({store})
let ready
const voice=createLessonVoice(async text=>{
 await(ready ||= cache.load().catch(()=>{}))
 return cache.url(LESSON_ID,text).catch(()=>null)
},el('.listen'),el('.status'))
window.addEventListener('pagehide',voice.stop)

let m=0,k=0,flip=false,current
const solved=new Set()
const stepId=()=>[m,k,flip].join('-')
function reveal(show){
 el('#answer').hidden=!show
 el('.reveal').setAttribute('aria-expanded',String(show))
 el('.reveal').textContent=show?'Hide Japanese':'Show Japanese'
}
function predict(q){
 const box=el('.question')
 box.hidden=!q
 el('.next').disabled=false
 el('.challenge').replaceChildren()
 el('.result').textContent=''
 if(!q)return
 const [prompt,options,correct,feedback]=q
 el('.ask').textContent=prompt
 const key=stepId()
 const solvedBefore=solved.has(key)
 el('.next').disabled=!solvedBefore
 options.forEach((choice,index)=>{
  const b=document.createElement('button')
  b.textContent=choice
  if(solvedBefore){
   b.disabled=true
   b.setAttribute('aria-pressed',String(index===correct))
  }
  b.onclick=()=>{
   if(index!==correct){
    b.disabled=true
    el('.result').textContent=feedback
    return
   }
   solved.add(key)
   predict(q)
   el('.result').textContent='Correct. '+feedback
  }
  el('.challenge').append(b)
 })
}
function draw(){
 voice.stop()
 current=frame(m,k,flip)
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===m)))
 el('.swap').hidden=m!==2&&m!==4
 el('.swap').textContent='Let '+(flip?'A':'B')+' go first'
 if(m===0){
  if(!art.querySelector('.train'))art.innerHTML=bridge()
  position(art,k)
 }else art.innerHTML=seat(current.open,current.status)
 el('.strips').innerHTML=current.lanes.map(({state,track},i)=>{
  const bars=track.map(symbol=>'<i class="'+({'+':'run','~':'hold'}[symbol]||'')+'"></i>').join('')
  const name=m===0?['Train','Walk'][i]:['A','B'][i]
  return '<div class="lane"><span class="id">'+name+'</span><div>'+state+'<div aria-hidden="true" class="track" style="--n:'+track.length+'">'+bars+'</div></div></div>'
 }).join('')+'<div class="legend">'+(m===2||m===3?'Stripes = waiting　':'')+'Time →</div>'
 el('.topic').textContent=titles[m]
 el('code').textContent=current.code
 el('.cue').textContent=current.cue
 el('#answer').innerHTML=current.line.replaceAll('【','<b>').replaceAll('】','</b>')
 reveal(false)
 el('details').open=false
 el('details div').textContent=current.hint
 el('.meter').textContent=(k+1)+' / '+lengths[m]
 el('.prev').disabled=m===0&&k===0
 el('.next').textContent=k+1<lengths[m]?'Next ›':m===4?'Start over':'Next scene ›'
 predict(current.question)
}
function go(mode,step){
 if(m!==mode)flip=false
 m=mode;k=step;draw()
}
buttons.forEach((b,i)=>b.onclick=()=>{flip=false;go(i,0)})
el('.prev').onclick=()=>{if(k)go(m,k-1);else if(m)go(m-1,lengths[m-1]-1)}
el('.next').onclick=()=>{
 if(k+1<lengths[m])return go(m,k+1)
 if(m===4)solved.clear()
 go((m+1)%lengths.length,0)
}
el('.swap').onclick=()=>{flip=!flip;go(m,0)}
el('.reveal').onclick=()=>reveal(el('#answer').hidden)
el('.listen').onclick=()=>voice.busy()?voice.stop():voice.speak(plainLine(current.line))
draw()
