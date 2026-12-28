import {initial,tick,snapshot,checkpoint,experiment} from './flow-model.js'
import {labLines,LESSON_ID} from './essence-lessons.js?v=1.45.0'
import {createLessonVoice} from './essence-audio.js'
import {ink,teal,red,gold,paper,pale,sea,rect,txt,path,many,dot} from './scene-ink.js'

const prompts={
 steady:'Is the service keeping up?',
 idle:'Is anything arriving or waiting?',
 growing:'Why is the queue growing?',
 held:'Work is moving. Why is the queue not shrinking?',
 stopped:'What stopped? What keeps growing?',
 frozen:'No new arrivals. Why is work still waiting?',
 closed:'Describe the stopped service and empty queue.',
 draining:'How will the backlog change at this rate?',
 recovered:'Report that the backlog is gone and normal service has resumed.',
 cleared:'The last item is done. Are new requests coming in?'
}
const steps=[['負荷を上げる','Overload'],['処理を止める','Block'],['同じ速さで再開','Match input'],['能力を上げる','Boost'],['4秒進める','Skip 4 s']]
function diagram(s,running){
 const {output}=snapshot(s)
 const live=running?'live':''
 const pipe=(x,rate)=>path('M'+x+' 44h54',pale,6)+
  (rate?`<g class="stream ${live}" style="--speed:${1.25-rate/170}s">${path('M'+x+' 44h50',teal,4)}</g>`:'')+
  path('M'+(x+48)+' 38l7 6-7 6',rate?teal:pale,2)
 const fill=s.queue?Math.min(18,Math.ceil(s.queue/10)):0
 const peak=Math.max(10,...s.history)
 const trend=s.history.map((n,i)=>(i?'L':'M')+(14+11.4*(30-s.history.length+i))+' '+(118-30*n/peak)).join(' ')
 return txt(32,19,'IN',teal,12)+txt(160,19,'WAITING',ink,12)+txt(323,19,'OUT',teal,12)+
  txt(32,51,s.input,ink,20)+pipe(61,s.input)+rect(120,28,80,33,ink,9)+txt(160,50,s.queue,paper,s.queue>99999?13:19)+
  many(18,i=>rect(123+i*4.2,66,3,8,i<fill?gold:pale,1))+
  rect(212,26,32,36,s.blocked?red:teal,7)+
  (s.blocked?rect(220,41,16,6,paper):path('M220 44h15m-6-6 6 6-6 6',paper,2))+
  pipe(249,output)+txt(327,51,output,ink,20)+
  path('M14 118H345','#bdcec5',1)+path(trend,s.queue?red:teal,2.5)+dot(344.6,118-30*s.queue/peak,3,ink)+
  txt(14,135,'QUEUE · 30 s',ink,10,'start')+txt(344,135,'MAX '+Math.max(...s.history),ink,10,'end')
}
export function mountLab({root,state,t,ready,audio,save,autoSpeak}){
 const lab=state.lab??={s:initial(),step:-1,shown:false}
 let playing=false,timer=null
 const find=id=>root.querySelector('#'+id)
 const control=(key,name,min)=>`<label for="${key}"><span>${name}</span><input type="range" id="${key}" min="${min}" max="150" step="10"><output for="${key}" id="${key}Value"></output></label>`
 root.innerHTML=`<section class="lab">
  <div class="row"><strong>${t('処理キュー','Processing queue')}</strong><small id="clock"></small></div>
  <svg id="pipeline" viewBox="0 0 360 143" role="img"></svg>
  <div class="row labStats"><b id="delta"></b><small id="eta"></small></div>
  ${control('input',t('流入','In'),0)}${control('capacity',t('処理能力','Capacity'),10)}
  <div class="labActions"><button id="block"></button><button id="run"></button><button id="step">+1 s</button><button id="reset">${t('初期化','Reset')}</button></div>
  <div class="tour"><span id="stage"></span><button id="guide"></button></div>
  <h2 lang="en" id="prompt"></h2>
  <button id="tell" class="primary wide" aria-controls="report"></button>
  <article id="report" hidden><p class="sample"></p><button id="say">▶ Listen</button><p id="problem" role="status" hidden></p></article>
  <p class="note">${t('スライダーで条件を変え、再生または＋1秒で進めます。入出力は現在の条件で次の1秒に流れる件数です。ガイドは各段階を再現して一時停止します。','Set the rates, then play or step forward. IN and OUT show the next second at these settings. The guide recreates each checkpoint and pauses.')}</p>
 </section>`
 const voice=createLessonVoice(async text=>{await ready;return audio.url(LESSON_ID,text)},find('say'),find('problem'))
 function pause(){
  clearInterval(timer);playing=false
 }
 function hide(){
  lab.shown=false
  voice.stop()
 }
 function paint(){
  const s=lab.s, stats=snapshot(s)
  const {delta,phase,eta,output}=stats
  const unit=t('件/秒','/s')
  find('pipeline').innerHTML=diagram(s,playing)
  find('pipeline').setAttribute('aria-label',t('流入 '+s.input+'、待ち '+s.queue+'、完了見込み '+output,'Input '+s.input+', waiting '+s.queue+', expected output '+output))
  find('clock').textContent=playing?t('再生中','Running'):t('一時停止中','Paused')
  find('delta').textContent=t('待ち件数の増減 ','Queue change ')+(delta>0?'+':'')+delta+' '+unit
  find('eta').textContent=s.blocked?t('停止中','Blocked'):eta?t('解消まで約 ','Clear in ')+eta+' s':t('経過 ','Elapsed ')+s.elapsed+' s'
  for(const key of ['input','capacity']){
   find(key).value=s[key]
   find(key+'Value').textContent=s[key]+' '+unit
  }
  find('block').textContent=s.blocked?t('解除','Unblock'):t('遮断','Block')
  find('block').setAttribute('aria-pressed',String(s.blocked))
  find('run').textContent=playing?t('一時停止','Pause'):t('再生','Play')
  find('stage').textContent=lab.step<0?t('5段階ガイド','5-step guide'):(lab.step+1)+' / '+steps.length
  const next=(lab.step+1)%experiment.length
  find('guide').textContent=(lab.step===4?'↻ ':'→ ')+t(...steps[next])
  find('prompt').textContent=prompts[phase]
  find('tell').textContent=lab.shown?t('例を隠す','Hide sample'):t('日本語で報告する　›','Reveal Japanese report')
  find('tell').setAttribute('aria-expanded',String(lab.shown))
  find('report').hidden=!lab.shown
  root.querySelector('.sample').textContent=lab.shown?labLines[phase]:''
  save()
 }
 function advance(){
  lab.s=tick(lab.s);paint()
 }
 for(const key of ['input','capacity'])find(key).oninput=e=>{
  hide();lab.step=-1;lab.s[key]=Number(e.target.value);paint()
 }
 find('block').onclick=()=>{hide();lab.step=-1;lab.s.blocked=!lab.s.blocked;paint()}
 find('step').onclick=()=>{pause();hide();lab.step=-1;advance()}
 find('reset').onclick=()=>{pause();hide();lab.s=initial();lab.step=-1;paint()}
 find('run').onclick=()=>{
  hide()
  if(playing)pause()
  else{lab.step=-1;playing=true;timer=setInterval(advance,1000)}
  paint()
 }
 find('guide').onclick=()=>{
  pause();hide();lab.step=(lab.step+1)%experiment.length
  lab.s=checkpoint(lab.step);paint()
 }
 find('tell').onclick=()=>{
  pause()
  if(lab.shown)hide()
  else lab.shown=true
  paint()
  if(lab.shown){
   if(autoSpeak())find('say').click()
   find('report').scrollIntoView({block:'nearest'})
  }
 }
 find('say').onclick=()=>voice.busy()?voice.stop():voice.speak(labLines[snapshot(lab.s).phase])
 paint()
 return ()=>{pause();voice.stop();paint()}
}
