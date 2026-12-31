import {face} from '../lab-art.js'
import {phrases,cuts,weight} from '../theater-cues.js'
import {picture} from './pictures.js'
const $=id=>document.getElementById(id)
import {createCardAudio} from '../cardaudio.js'
import * as store from '../store.js'
import {skipLead,LEAD_SEC} from '../lead.js'
import {scenes as data,spoken} from './dialogues.js'
const audio={}
const media=new Audio(),synth=window.speechSynthesis,show=$('show'),line=$('line'),art=$('art')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const names=['ユイ','ソウタ']
const pad=x=>String(x+1).padStart(2,'0')
const cache=createCardAudio({store})
const lesson='ES-atlas'
const latest=Math.max(...data.map(s=>s.batch))
const matches=(s,set)=>set==='all'||(set==='new'?s.batch===latest:s.set===set)
for(const option of $('set').options){
 const label={all:'全',new:'新着 ',life:'日常の',work:'仕事の'}[option.value]
 option.textContent=label+data.filter(s=>matches(s,option.value)).length+'話'
}
$('termCount').textContent=new Set(data.flatMap(s=>s.terms)).size
const cues=data.flatMap(s=>s.lines.map(spoken))
const ready=cache.load().catch(()=>{})
const local=()=>synth?.getVoices().filter(v=>v.localService&&/^ja(-|_|$)/i.test(v.lang))||[]
const voices=()=>{
 const list=local()
 const synced=cues.filter(key=>cache.has(lesson,key)).length
 const parts=[]
 if(audio.clips)parts.push('AivisSpeech '+audio.clips.length+'話')
 if(synced)parts.push('同期音声 '+synced+' / '+cues.length)
 if(synced<cues.length&&audio.clips?.length!==data.length)parts.push(list.length>=2?'端末の日本語音声　·　2人':list.length?'端末の日本語音声　·　1人分を調整':'日本語音声なし　·　字幕で再生')
 $('sound').textContent=parts.join('　·　')
}
$('yui').innerHTML=face(0)+names[0]
$('sota').innerHTML=face(1)+names[1]
// Read only JSON from the local generator. Never render or execute the selected HTML.
$('pack').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 try{
  if(file.size>64000000)throw Error()
  const html=await file.text()
  function read(id){
   const start='<script id="'+id+'" type="application/json">'
   const index=html.indexOf(start)
   if(index<0)throw Error()
   return JSON.parse(html.slice(index+start.length).split('</script>',1)[0])
  }
  const rows=read('episodesData'),{clips}=read('soundData')
  if(!Array.isArray(rows)||!Array.isArray(clips)||clips.length!==rows.length||!clips.length||clips.length>data.length)throw Error()
  data.slice(0,clips.length).forEach((s,i)=>{
   if(s.first!==rows[i].first||rows[i].lines.length!==s.lines.length||!Array.isArray(clips[i])||clips[i].length!==s.lines.length)throw Error()
   s.lines.forEach(([text],n)=>{
    const url=clips[i][n]
    if(text!==rows[i].lines[n][0]||typeof url!=='string'||!/^data:audio\/wav;base64,UklGR[A-Za-z0-9+/]+=*$/.test(url))throw Error()
   })
  })
  audio.clips=clips
  voices()
  $('message').textContent='この画面を閉じるまで端末の音声を使います。'
 }catch{$('message').textContent='対応する Grass-Duo-Voiced.html を選んでください。'}
 e.target.value=''
}
voices()
ready.then(voices)
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)cache.load().then(voices).catch(()=>{})
})
synth?.addEventListener?.('voiceschanged',voices)
const selected=Number(location.hash.match(/^#episode-(\d+)$/)?.[1])-1
if(data[selected])$('set').add(new Option(data[selected].title,'selected',true,true))
const selection=()=>$('set').value==='selected'?[selected]:
 data.map((_,i)=>i).filter(i=>matches(data[i],$('set').value))
function poster(){
 const set=$('set').value
 const scene=data[selection()[0]]
 const single=set==='selected'
 $('begin').textContent=single?'▶　'+scene.title:'▶　続けて聞く'
 $('desc').textContent=single?scene.terms.join(' · '):'川辺の散歩から、職場のやりとりまで。'
 $('poster').innerHTML=set==='work'?picture('observed',1):
  picture(scene.lines[0][1],scene.poster??(set==='new' ? .82 : .52))
}
function scriptFor(scene){
 const script=document.createElement('div')
 script.className='script'
 scene.lines.forEach(([line],n)=>{
  const role=((scene.first||0)+n)%2
  const row=document.createElement('p'),who=document.createElement('b'),words=document.createElement('span')
  row.dataset.role=role
  who.textContent=names[role]
  line.split(/[【】]/).forEach((chunk,i)=>{
   if(i%2===0){words.append(chunk);return}
   const focus=document.createElement('mark')
   focus.textContent=chunk
   words.append(focus)
  })
  row.append(who,words)
  script.append(row)
 })
 return script
}
function episodes(){
 $('episodes').replaceChildren(...selection().map(i=>{
  const s=data[i],article=document.createElement('article')
  const b=document.createElement('button')
  b.className='episode'
  const n=document.createElement('strong'),box=document.createElement('span'),title=document.createElement('b'),hint=document.createElement('small'),icon=document.createElement('i')
  title.textContent=s.title
  hint.textContent=s.terms.join(' · ')
  n.textContent=pad(i)
  icon.textContent='▶'
  box.append(title,hint)
  b.append(n,box,icon)
  b.onclick=()=>begin([i])
  article.append(b)
  if($('script').checked)article.append(scriptFor(s))
  return article
 }))
}
function refresh(){poster();episodes()}
$('set').onchange=refresh
$('script').onchange=episodes
refresh()
let list=[],pos=0,turn=0,job,paused=true,lock,hide,rate=1
const active=()=>!show.hidden&&!paused
function fit(){
 if(show.hidden)return
 const height=$('words').clientHeight-7
 let lo=9,hi=Math.min(108,Math.floor(line.clientWidth/4))
 while(lo<hi){
  const n=Math.ceil((lo+hi)/2)
  line.style.fontSize=n+'px'
  if(line.scrollHeight>height||line.scrollWidth>line.clientWidth)hi=n-1
  else lo=n
 }
 line.style.fontSize=lo+'px'
}
new ResizeObserver(fit).observe($('words'))
function caption(text){
 const parts=phrases(text)
 line.replaceChildren(...parts.map(t=>{
  const e=document.createElement('span')
  e.textContent=t
  return e
 }))
 fit()
 return cuts(parts)
}
function visible(){
 clearTimeout(hide)
 show.classList.remove('quiet')
 if(active())hide=setTimeout(()=>show.classList.add('quiet'),2700)
}
async function wake(){
 if(!active()||lock)return
 try{
  const token=await navigator.wakeLock.request('screen')
  if(lock||!active()){token.release();return}
  lock=token
  token.addEventListener('release',()=>{if(lock===token)lock=null})
 }catch{}
}
function state(p){
 paused=p
 $('pause').textContent=p?'▶':'Ⅱ'
 $('pause').setAttribute('aria-label',p?'再生':'一時停止')
 if(p){lock?.release().catch(()=>{});lock=null}
 else wake()
 visible()
}
function clear(){
 const j=job
 job=null
 if(!j)return
 clearTimeout(j.timer)
 cancelAnimationFrame(j.frame)
 media.onended=media.onerror=null
 media.pause()
 if(j.url)URL.revokeObjectURL(j.url)
 if(j.voice)synth.cancel()
}
function later(j,fn,ms){
 clearTimeout(j.timer)
 j.timer=setTimeout(()=>{if(job===j&&active())fn()},ms)
}
function frame(j,p){
 const [,key,start,end]=j.row
 if(!j.drawn||(!reduced.matches&&start!==end)){
  const f=reduced.matches?1:Math.min(1,Math.max(0,p*1.07))
  art.innerHTML=picture(key,start+(end-start)*f)
  j.drawn=true
 }
 const index=j.edges.findIndex(x=>x>p)-1
 if(j.last!==index){
  line.children[j.last]?.classList.remove('lit')
  line.children[index]?.classList.add('lit')
  j.last=index
 }
}
function animate(j){
 if(job!==j||!active()||j.finished)return
 const now=performance.now()
 if(now-j.lastTime>44){
  const lead=j.url?LEAD_SEC:.18
  const pos=j.file?(media.currentTime-lead)/Math.max(.15,(media.duration||1)-lead-.14):
    (now-j.start)/j.estimate+(j.offset||0)
  frame(j,Math.max(0,Math.min(.999,pos)))
  j.lastTime=now
 }
 j.frame=requestAnimationFrame(()=>animate(j))
}
function end(j){
 if(job!==j||j.finished||!active())return
 j.finished=true
 cancelAnimationFrame(j.frame)
 frame(j,1)
 later(j,()=>move(1,true),turn===j.scene.lines.length-1?1550:500)
}
function fallback(j,silent=false){
 if(job!==j||!active())return
 cancelAnimationFrame(j.frame)
 media.onended=media.onerror=null
 media.pause()
 j.file=false
 const all=local(),voice=!silent&&(all[j.person]||all[0])
 const text=spoken(j.row)
 j.start=performance.now()
 j.offset=0
 j.estimate=Math.max(1900,weight(text)*150)/rate
 animate(j)
 if(!voice){
  $('info').textContent='字幕のみ'
  later(j,()=>end(j),j.estimate)
  return
 }
 const u=j.voice=new SpeechSynthesisUtterance(text)
 u.lang=voice.lang
 u.voice=voice
 u.rate=rate
 if(all.length===1)u.pitch=j.person?.87:1.12
 u.onstart=()=>{j.start=performance.now()}
 u.onboundary=e=>{
  if(e.name==='word'&&e.charIndex>0){
   j.start=performance.now()
   j.offset=weight(text.slice(0,e.charIndex))/weight(text)
  }
 }
 u.onend=()=>{if(j.voice===u){j.voice=null;end(j)}}
 u.onerror=()=>{
  if(job===j&&j.voice===u&&active()){
   j.voice=null
   synth.cancel()
   fallback(j,true)
  }
 }
 later(j,u.onerror,j.estimate*2.1+4000)
 try{synth.speak(u)}catch{u.onerror()}
}
function runFile(j){
 const fail=()=>{if(job===j&&active()&&j.file)fallback(j)}
 media.playbackRate=rate
 media.onended=()=>end(j)
 media.onerror=fail
 later(j,fail,5500)
 media.play().then(()=>{
  if(job!==j||!active()||!j.file||j.finished)return
  clearTimeout(j.timer)
  animate(j)
 },fail)
}
function play(offer=false){
 clear()
 const i=list[pos],scene=data[i],person=((scene.first||0)+turn)%2
 const j=job={person,scene,row:scene.lines[turn],lastTime:0}
 show.dataset.person=person
 $('title').textContent=pad(i)+'　'+scene.place
 $('counter').textContent=(turn+1)+' / '+scene.lines.length
 $('info').textContent=scene.title
 const speak=async()=>{
  j.waiting=false
  $('info').textContent=scene.title
  j.edges=caption(j.row[0])
  frame(j,-1)
  fit()
  let file=audio.clips?.[i]?.[turn]
  if(!file){
   await ready
   if(job!==j||!active())return
   file=await cache.url(lesson,spoken(j.row)).catch(()=>null)
   if(job!==j||!active()){
    if(file)URL.revokeObjectURL(file)
    return
   }
   j.url=file
  }
  if(!file){fallback(j);return}
  j.file=true
  media.src=file
  if(j.url)skipLead(media)
  runFile(j)
 }
 if(offer&&turn%2===1&&$('wait').checked){
  j.waiting=true
  j.left=4
  $('info').textContent='自分の言葉で返してみよう'
  const countdown=()=>{
   if(!j.left){speak();return}
   caption(names[person]+'なら？　'+j.left--)
   later(j,countdown,1000)
  }
  countdown()
 }else speak()
}
function move(delta,automatic=false){
 if(paused)state(false)
 turn+=delta
 if(turn<0){
  pos=(pos+list.length-1)%list.length
  turn=data[list[pos]].lines.length-1
 }else if(turn===data[list[pos]].lines.length){
  turn=0
  if(++pos===list.length){
   if(automatic){exit();return}
   pos=0
  }
 }
 play(automatic)
}
function toggle(){
 if(active()){
  state(true)
  clearTimeout(job.timer)
  cancelAnimationFrame(job.frame)
  media.pause()
  if(job.voice){job.voice=null;synth.cancel()}
 }else{
  state(false)
  if(job.finished)later(job,()=>move(1,true),450)
  else if(job.file&&!media.ended)runFile(job)
  else play(job.waiting)
 }
}
async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await show.requestFullscreen()
 }catch{}
}
function exit(){
 clear()
 state(true)
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 media.removeAttribute('src')
 media.load()
 show.hidden=true
 art.replaceChildren()
 $('home').hidden=false
 poster()
}
function begin(ids){
 list=ids
 pos=turn=0
 rate=Number($('rate').value)
 $('poster').replaceChildren()
 $('home').hidden=true
 show.hidden=false
 fullscreen()
 state(false)
 play()
}
$('begin').onclick=()=>begin(selection())
$('exit').onclick=exit
$('pause').onclick=toggle
$('again').onclick=()=>{turn=0;state(false);play()}
$('previous').onclick=()=>move(-1)
$('next').onclick=()=>move(1)
$('expand').onclick=fullscreen
if(!show.requestFullscreen)$('expand').hidden=true
show.addEventListener('click',visible)
document.addEventListener('keydown',e=>{
 if(show.hidden)return
 if(e.key==='ArrowRight')move(1)
 if(e.key==='ArrowLeft')move(-1)
 if(e.key===' '){e.preventDefault();toggle()}
 if(e.key==='Escape'&&!document.fullscreenElement)exit()
 visible()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active())toggle()})
window.addEventListener('pagehide',()=>{if(!show.hidden)exit()})
