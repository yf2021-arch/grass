import {programs,playlist} from './theater-deck.js'
import {phrases,weight,cuts,quietPoints} from './theater-cues.js'
import {LESSON_ID} from './essence-lessons.js?v=1.56.0'
import {createCardAudio} from './cardaudio.js'
import {skipLead,LEAD_SEC} from './lead.js'
import * as store from './store.js'

const $=id=>document.getElementById(id)
const player=$('player'),drawing=$('drawing'),caption=$('caption'),source=$('source')
const cache=createCardAudio({store}),media=new Audio(),synth=window.speechSynthesis
const ready=cache.load().catch(()=>{})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const localVoices=()=>synth?.getVoices().filter(v=>v.localService&&/^ja(-|_|$)/i.test(v.lang))||[]
localVoices()
let queue=[],index=0,repeat=false,rate,limit,elapsed,started,job,paused=true,lock,hideTimer
const active=()=>!player.hidden&&!paused
const spent=()=>elapsed+(paused?0:performance.now()-started)
const preview=()=>{
 const items=playlist(source.value,false)
 const item=items[0],shot=item.shots[0]
 $('poster').className=item.source
 $('poster').innerHTML=shot.draw(.58)
 $('summary').textContent=source.value==='diary'?item.title+' · '+item.shots.length+'文':
  items.length+' 本の朗読　·　絵と字幕で聞く'
}
for(const [id,p] of Object.entries(programs))source.add(new Option(p.name,id))
const options=['source','duration','rate','random','twice']
function preferences(save){
 try{
  const key='grass.theater.v1'
  const values=save?{}:JSON.parse(localStorage.getItem(key)||'{}')
  for(const id of options){
   const node=$(id),check=node.type==='checkbox'
   if(save)values[id]=check?node.checked:node.value
   else if(check&&typeof values[id]==='boolean')node.checked=values[id]
   else if(!check&&Array.from(node.options).some(o=>o.value===values[id]))node.value=values[id]
  }
  if(save)localStorage.setItem(key,JSON.stringify(values))
 }catch{}
}
preferences(false)
const from=location.hash.slice(1)
if(Object.hasOwn(programs,from))source.value=from
if(from==='diary')$('duration').value='0'
source.onchange=()=>{
 if(source.value==='diary')$('duration').value='0'
 preview()
}
preview()
$('start').disabled=false
const hint='画面をタップすると操作できます'
$('hint').textContent=hint

// Fit against actual glyphs and wrapping, including rotation and split-screen.
function fit(){
 if(player.hidden||!caption.firstChild)return
 const box=$('words'),style=getComputedStyle(box)
 const height=box.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
 let lo=10,hi=Math.min(112,Math.floor(caption.clientWidth/4.3))
 while(lo<hi){
  const n=Math.ceil((lo+hi)/2)
  caption.style.fontSize=n+'px'
  if(caption.scrollHeight>height || caption.scrollWidth>caption.clientWidth)hi=n-1
  else lo=n
 }
 caption.style.fontSize=lo+'px'
}
new ResizeObserver(fit).observe($('words'))
function paint(j,n,f){
 const shot=j.item.shots[n]
 if(j.shot!==shot){
  j.shot=shot
  j.last=-1
  const chunks=phrases(shot.line)
  j.cues=cuts(chunks)
  j.words=chunks.map(chunk=>{
   const span=document.createElement('span')
   span.textContent=chunk
   return span
  })
  caption.replaceChildren(...j.words)
  drawing.className=j.item.source
  $('count').textContent=j.item.shots.length>1?(n+1)+' / '+j.item.shots.length:(index+1)+' / '+queue.length
 }
 const u=reduced.matches?1:Math.min(1,Math.max(0,f*1.08))
 if(j.last<0||(!shot.still&&j.last!==u)){
  drawing.innerHTML=shot.draw(u)
  shot.mount?.(drawing)
  if(j.last<0)fit()
  j.last=u
 }
 const lit=f<0||f>=1?null:j.words[j.cues.findIndex(end=>end>f)-1]
 if(lit!==j.lit){
  j.lit?.classList.remove('lit')
  lit?.classList.add('lit')
  j.lit=lit
 }
}
function tick(j){
 if(job!==j||!active()||j.done)return
 const now=performance.now()
 if(now-j.drawAt>=42){
  j.drawAt=now
  if(j.mode==='file'&&Number.isFinite(media.duration)&&media.duration>0){
   const f=Math.max(0,Math.min(.999999,(media.currentTime-j.lead)/Math.max(.01,media.duration-j.lead)))
   const i=j.edges.findIndex(x=>x>f)-1
   paint(j,i,(f-j.edges[i])/(j.edges[i+1]-j.edges[i]))
  }else if(j.mode!=='file'){
   const f=Math.min(.99,(j.boundary||0)+(now-j.begin)/j.estimate)
   paint(j,j.part,f)
  }
 }
 j.raf=requestAnimationFrame(()=>tick(j))
}
function clearJob(){
 const old=job
 job=null
 if(!old)return
 clearTimeout(old.timer)
 cancelAnimationFrame(old.raf)
 media.onended=media.onerror=null
 media.pause()
 if(old.url){
  media.removeAttribute('src')
  media.load()
  URL.revokeObjectURL(old.url)
 }
 if(old.utterance)synth.cancel()
}
function later(j,fn,ms){
 clearTimeout(j.timer)
 j.timer=setTimeout(()=>{if(job===j&&active())fn()},ms)
}
function finish(j){
 if(job!==j||!active()||j.done)return
 j.done=true
 cancelAnimationFrame(j.raf)
 paint(j,j.item.shots.length-1,1)
 advanceAfterGap(j)
}
function advanceAfterGap(j){
 later(j,()=>{
  if($('twice').checked&&!repeat){repeat=true;play(index);return}
  if(limit&&spent()>=limit&&j.item.last){exit(true);return}
  if(index+1===queue.length){
   if(!limit){exit(true);return}
   queue=playlist(source.value,$('random').checked)
  }
  step(1)
 },j.item.last?1400:480)
}
function fallback(j,part=0,silent=false){
 if(job!==j||!active())return
 cancelAnimationFrame(j.raf)
 clearTimeout(j.timer)
 media.onended=media.onerror=null
 media.pause()
 j.part=part
 const {text}=j.item.shots[part]
 const voices=localVoices(),voice=!silent&&(voices[j.item.speaker]||voices[0])
 j.mode=voice?'speech':'silent'
 j.estimate=Math.max(1700,weight(text)*150)/rate
 j.begin=performance.now()
 j.boundary=null
 $('notice').textContent=voice?'端末の日本語音声':'字幕のみ · 設定で音声を同期できます'
 paint(j,part,0)
 tick(j)
 const next=()=>{
  if(job!==j||!active())return
  if(part+1<j.item.shots.length)fallback(j,part+1)
  else finish(j)
 }
 if(!voice){later(j,next,j.estimate);return}
 const u=j.utterance=new SpeechSynthesisUtterance(text)
 u.voice=voice
 u.lang=voice.lang
 u.rate=rate
 const failed=()=>{
  if(job!==j||j.utterance!==u||!active())return
  j.utterance=null
  synth.cancel()
  fallback(j,part,true)
 }
 u.onstart=()=>{j.begin=performance.now()}
 u.onboundary=e=>{
  if(e.name==='word'&&e.charIndex>0){
   j.boundary=weight(text.slice(0,e.charIndex))/weight(text)
   j.begin=performance.now()
  }
 }
 u.onend=()=>{if(j.utterance===u){j.utterance=null;next()}}
 u.onerror=failed
 later(j,failed,j.estimate*2+5000)
 try{synth.speak(u)}catch{failed()}
}
async function diaryEdges(j){
 try{
  const bytes=await (await fetch(j.url)).arrayBuffer()
  if(job!==j)return
  const decoded=await new OfflineAudioContext(1,1,16000).decodeAudioData(bytes)
  if(job===j){
   const samples=decoded.getChannelData(0).subarray(Math.floor(j.lead*decoded.sampleRate))
   j.edges=cuts(j.item.shots.map(s=>s.text),quietPoints(samples,decoded.sampleRate))
  }
 }catch{} // Duration-based cuts remain available if the codec cannot be decoded.
}
function startFile(j){
 const fail=()=>{if(job===j&&active()&&j.mode==='file')fallback(j)}
 media.onerror=fail
 media.onended=()=>finish(j)
 media.playbackRate=rate
 later(j,fail,6000)
 media.play().then(()=>{
  if(job!==j||!active()||j.mode!=='file')return
  clearTimeout(j.timer)
  cancelAnimationFrame(j.raf)
  tick(j)
 },fail)
}
async function play(i,part=0){
 clearJob()
 index=i
 const item=queue[index]
 const j=job={item,part,edges:cuts(item.shots.map(s=>s.text)),drawAt:0}
 $('label').textContent=[programs[item.source].name,item.title].filter(Boolean).join('　·　')
 $('notice').textContent=''
 paint(j,part,-1)
 await ready
 if(job!==j||!active())return
 const url=await cache.url(LESSON_ID,item.text).catch(()=>null)
 if(job!==j||!active()){if(url)URL.revokeObjectURL(url);return}
 if(!url){fallback(j,part);return}
 j.lead=LEAD_SEC
 j.mode='file'
 j.url=url
 if(item.shots.length>1)diaryEdges(j)
 media.src=url
 skipLead(media)
 startFile(j)
}
function step(delta){
 repeat=false
 if(paused)resumeClock()
 play((index+delta+queue.length)%queue.length)
}
async function wake(){
 if(lock||!active()||document.hidden)return
 try{
  const token=await navigator.wakeLock.request('screen')
  if(!active()||lock){token.release();return}
  lock=token
  token.addEventListener('release',()=>{if(lock===token)lock=null})
 }catch{}
}
function controls(){
 clearTimeout(hideTimer)
 player.classList.remove('quiet')
 if(active())hideTimer=setTimeout(()=>{
  if($('bar').contains(document.activeElement)&&!document.activeElement.matches(':focus-visible'))document.activeElement.blur()
  player.classList.add('quiet')
 },2600)
}
function setPaused(value){
 paused=value
 $('toggle').textContent=paused?'▶':'Ⅱ'
 $('toggle').setAttribute('aria-label',paused?'再生':'一時停止')
 player.classList.toggle('paused',paused)
 controls()
 if(paused){lock?.release().catch(()=>{});lock=null}
 else wake()
}
function resumeClock(){
 started=performance.now()
 setPaused(false)
}
function pause(){
 if(!active())return
 elapsed=spent()
 setPaused(true)
 media.pause()
 clearTimeout(job?.timer)
 cancelAnimationFrame(job?.raf)
 if(job?.utterance){job.utterance=null;synth.cancel()}
}
function toggle(){
 if(active()){pause();return}
 resumeClock()
 if(job?.done)advanceAfterGap(job)
 else if(job?.mode==='file'&&!media.ended)startFile(job)
 else play(index,job?.part||0)
}
async function fullscreen(){
 try{
  if(!document.fullscreenElement)await player.requestFullscreen()
  else await document.exitFullscreen()
 }catch{}
 try{screen.orientation.unlock()}catch{}
}
function exit(done=false){
 pause()
 clearJob()
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 player.hidden=true
 drawing.replaceChildren()
 $('setup').hidden=false
 preview()
 $('hint').textContent=done?'再生が終わりました':hint
}
$('start').onclick=()=>{
 preferences(true)
 queue=playlist(source.value,$('random').checked)
 rate=Number($('rate').value)
 limit=Number($('duration').value)*60000
 elapsed=0
 repeat=false
 $('poster').replaceChildren()
 $('setup').hidden=true
 player.hidden=false
 fullscreen()
 resumeClock()
 play(0)
}
$('toggle').onclick=toggle
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('exit').onclick=()=>exit()
$('full').onclick=fullscreen
if(!player.requestFullscreen)$('full').hidden=true
player.addEventListener('click',controls)
document.addEventListener('keydown',e=>{
 if(player.hidden)return
 controls()
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
 if(e.key===' '){e.preventDefault();toggle()}
 if(e.key==='Escape'&&!document.fullscreenElement)exit()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('pagehide',()=>{if(!player.hidden)exit()})
