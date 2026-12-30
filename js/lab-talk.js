import {talkScenes,LESSON_ID} from './essence-lessons.js?v=1.56.0'
import {createLessonVoice} from './essence-audio.js'
import {createCardAudio} from './cardaudio.js'
import * as store from './store.js'
import {face,prop} from './lab-art.js'

const $=id=>document.getElementById(id)
const nav=document.querySelector('nav'), stage=$('stage'), listen=$('listen')
const cache=createCardAudio({store})
let ready=cache.load().catch(()=>{})
const voice=createLessonVoice(async text=>{
 await ready
 return cache.url(LESSON_ID,text).catch(()=>null)
},listen,$('status'))
const topics=['けど','受け身','使役']
const pictures=['🎫','🍻','☕','🗓️','🍜','☔','💻','🚃','👏','🍳','🎹','🕚','📖','📎','📝']
const art=i=>[3,6,8,9,11,12,14,15,16].includes(i)?prop(({3:'clock',6:'paper',8:'star',9:'pan',11:'clock',12:'book',14:'paper',15:'clock',16:'paper'})[i]):'<svg aria-hidden="true" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#eaf2e9"/><text x="30" y="41" font-size="30" text-anchor="middle">'+pictures[i===17?10:i]+'</text></svg>'
let topic=topics[0],row,group,ears=false,role=0,revealed=false,options=false,order=[],queue=0
function stop(){
 queue++
 voice.stop()
 stage.querySelector('.playing')?.classList.remove('playing')
}
function play(ids){
 stop()
 const run=queue
 function step(){
  if(run!==queue || !ids.length)return
  const i=ids.shift(), button=stage.querySelector('[data-line="'+i+'"]')
  button?.classList.add('playing')
  voice.speak(row[i],()=>{
   button?.classList.remove('playing')
   if(ids.length)setTimeout(step,320)
  },(i===4||i===6)?1:0)
 }
 step()
}
function turn(i){
 const who=i%2===0?1:0
 const caption=ears&&!revealed?'音声 '+(i-2):row[i]
 return '<div class="line '+(who?'alt':'')+'">'+face(who)+'<button data-line="'+i+'" aria-label="'+(who?'B':'A')+' · '+caption+'">'+caption+'</button></div>'
}
function draw(){
 stop()
 const index=group.indexOf(row)
 const peer=group.find(r=>r!==row&&r[1]===row[1])
 nav.innerHTML=topics.map(t=>'<button aria-pressed="'+(t===topic)+'">'+t+'</button>').join('')
 $('scene').innerHTML=group.map((r,i)=>'<option value="'+i+'" '+(r===row?'selected':'')+'> '+r[1]+(group.some(x=>x!==r&&x[1]===r[1])?' · '+r[2]:'')+'</option>').join('')
 $('num').textContent=(index+1)+' / '+group.length
 $('ears').setAttribute('aria-pressed',String(ears))
 $('ears').textContent=ears?'字幕を表示':'耳だけ'
 const lines=revealed?[3,4,5,6]:role?[3,4,5]:[3,4]
 stage.innerHTML='<div class="scene">'+art(talkScenes.indexOf(row))+'<div><small>'+row[2]+'</small><b>'+row[1]+' · あなたは '+(role?'B':'A')+'</b></div></div>'+
 (peer?'<button class="peer" data-do="peer">⇄ '+peer[2]+'で試す</button>':'')+
 lines.map(turn).join('')+(revealed?
 '<div class="insight" lang="zh">'+row[9]+'</div><small>A の別の言い方</small><button class="compare" data-line="10">▶ '+row[10]+'</button><button class="compare" data-do="again">もう一度練習する</button>':
 '<div class="cue"><strong>'+(role?'B':'A')+' · どう返す？</strong><span lang="zh">'+(role?'接住对方刚才的话，试着自然回应。':row[8])+'</span></div>'+
 (options?order.map((t,i)=>'<button class="option" data-opt="'+i+'">'+t+'</button>').join('')+'<small id="feedback" role="status"></small>':
 '<div class="tools">'+(role?'':'<button data-do="choices">三択で試す</button>')+'<button class="primary" data-do="answer">会話例を見る</button></div>'))
}
function start(next){
 row=next;revealed=false;options=false;draw()
 if(ears)play(role?[3,4,5]:[3,4])
}
function change(t){
 topic=t;group=talkScenes.filter(r=>r[0]===topic);start(group[0])
}
nav.onclick=e=>{if(e.target.matches('button'))change(e.target.textContent)}
$('scene').onchange=e=>start(group[Number(e.target.value)])
$('next').onclick=()=>start(group[(group.indexOf(row)+1)%group.length])
$('role').onclick=()=>{role=1-role;start(row)}
$('ears').onclick=()=>{ears=!ears;start(row)}
listen.onclick=()=>voice.busy()?stop():play(revealed?[3,4,5,6]:role?[3,4,5]:[3,4])
stage.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {line,opt,do:action}=b.dataset
 if(line)return play([Number(line)])
 if(action==='peer')return start(group.find(r=>r!==row&&r[1]===row[1]))
 if(action==='again')return start(row)
 if(action==='choices'){
  options=true;order=[...row[7]]
  order.splice(Math.floor(Math.random()*3),0,row[5])
  return draw()
 }
 if(opt!==undefined&&order[Number(opt)]!==row[5]){
  b.disabled=true;b.classList.add('miss')
  $('feedback').textContent='今回の状況にもっと合う返事を探してみよう。'
  return
 }
 revealed=true;draw();play(role?[6]:[5,6])
}
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ready=cache.load().catch(()=>{})})
change(topic)
