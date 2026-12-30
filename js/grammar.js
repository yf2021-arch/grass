import { grammarScenes as scenes, grammarTurn, LESSON_ID } from './essence-lessons.js?v=1.56.0'
import { art } from './grammar-art.js'
import { createLessonVoice } from './essence-audio.js'
import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

const $ = id => document.getElementById(id)
const cache = createCardAudio({store})
let ready
async function url(text) {
 await (ready ||= cache.load().catch(()=>{}))
 return cache.url(LESSON_ID,text).catch(()=>null)
}
const listen = createLessonVoice(url,$('listen'),$('voiceStatus'))
const hear = createLessonVoice(url,document.createElement('button'),$('voiceStatus'))
function stop(){ listen.stop(); hear.stop() }
function play(player,line){
 const busy=player.busy()
 stop()
 if(!busy) player.speak(line)
}
window.addEventListener('pagehide',stop)
const storageKey='grass.dialogue.nd.1'
const day=86400000
const intervals=[1,3,7,14,30]
const all=scenes.flatMap(scene=>[false,true].map(past=>({scene,past,key:scene[0]+Number(past)})))
let progress={}, persistent=true
try {
 const saved=JSON.parse(localStorage.getItem(storageKey))
 for(const {key} of all) if(Number.isFinite(saved?.[key]?.due) && Number.isInteger(saved[key].level)) progress[key]=saved[key]
} catch { persistent=false }
let current=all[0], explain=true, turn, missed=false, reviewing=false
const eligible=()=>all.filter(x=>$('kind').value==='すべて'||x.scene[1]===$('kind').value)
const due=()=>eligible().filter(x=>progress[x.key]?.due<=Date.now()).sort((a,b)=>progress[a.key].due-progress[b.key].due)
function counts(){
 const n=due().length
 $('review').textContent='復習 '+n
 $('review').disabled=!n
}
function move(offset){
 const pool=eligible()
 const i=pool.indexOf(current)
 return pool[(i+offset+pool.length)%pool.length]
}
function open(item, message=''){
 stop()
 current=item
 const {scene,past}=item
 turn=grammarTurn(scene,past,explain)
 missed=false
 $('count').textContent=(reviewing?'復習 · ':'')+(eligible().indexOf(item)+1)+' / '+eligible().length
 for(const [id,active] of [['why',explain],['fact',!explain],['now',!past],['past',past]]) $(id).setAttribute('aria-pressed',String(active))
 $('now').textContent=scene[6][0]+' · 非過去'
 $('past').textContent=scene[7][0]+' · 過去'
 $('illustration').innerHTML=art(scene[0],past)
 $('question').textContent=turn.question
 $('instruction').textContent=explain?'事情を一言で説明してみよう。':'聞かれたことに、です・ますで答えよう。'
 $('clue').textContent=scene[4]+'　/　'+scene[2]+(scene[3]?'':'（否定）')
 $('hint').setAttribute('aria-expanded','false')
 $('solution').hidden=$('practice').hidden=$('clue').hidden=true
 $('prompt').hidden=false
 $('practice').replaceChildren()
 $('schedule').textContent=persistent?message:'保存できません · 今回のみ'
 counts()
 if(window.scrollY>0)window.scrollTo(0,0)
}
function reveal(){
 stop()
 const {scene,past}=current
 $('solution').hidden=false
 $('prompt').hidden=$('practice').hidden=true
 $('answer').innerHTML=scene[5]+'<mark>'+turn.ending+'</mark>。'
 const tag=scene[1]+'（基本形：'+scene[2]+'） · '+(past?'過去':'非過去')+' · '+(scene[3]?'肯定':'否定')
 const path=[scene[2],turn.plain,...(explain&&turn.na?[turn.stem]:[]),turn.ending]
 $('rule').innerHTML=tag+'<br>'+[...new Set(path)].join(' → ')
 const pair=grammarTurn(scene,past,!explain)
 const note=!explain?'事実をそのまま伝えます。':turn.na?'名詞・な形容詞の肯定・非過去は「だ」を「な」に。':'普通形にそのまま「んです」を付けます。'
 $('note').textContent=note+'　'+(explain?'事実だけなら':'事情を説明するなら')+'「'+pair.answer+'」'
 $('good').disabled=missed
 if(missed) $('note').textContent+='　復習に追加しました。'
 $('again').textContent=missed?'次へ →':'もう一度'
 $('solution').scrollIntoView({block:'nearest'})
}
function choose(){
 const {scene,past}=current
 const wrongTense=grammarTurn(scene,!past,explain).ending
 const trap=explain ? (turn.na?turn.plain+'んです':turn.plain+'なんです') : grammarTurn(scene,past,true).ending
 const choices=[turn.ending,wrongTense,trap]
 for(let i=choices.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[choices[i],choices[j]]=[choices[j],choices[i]]
 }
 $('prompt').hidden=true
 $('practice').hidden=false
 $('instruction').textContent=scene[5]+'＿＿。　'+scene[2]+'・'+(scene[3]?'肯定':'否定')
 for(const option of choices){
  const button=document.createElement('button')
  button.textContent=option
  button.onclick=()=>{
   if(option===turn.ending){ reveal(); return }
   missed=true
   saveLevel(-1)
   counts()
   button.disabled=true
   button.className='miss'
   $('schedule').textContent=option===wrongTense?'時間を確認しよう':explain?'つなぎ方を確認しよう':'今回は説明を加えずに答えよう'
   $('instruction').textContent=turn.time+' · '+scene[1]+'　'+scene[5]+'＿＿。'
  }
  $('practice').append(button)
 }
 $('practice').scrollIntoView({block:'nearest'})
}
function saveLevel(level){
 progress[current.key]={level,due:level<0?Date.now():Date.now()+day*intervals[level]}
 try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{persistent=false}
}
function rate(ok){
 if(ok&&!explain&&progress[current.key]?.level===-1){explain=true;open(current,'今度は事情を説明しよう');return}
 const old=progress[current.key]
 const level=ok?Math.min(4,Math.max(0,(old?.level??-1)+(old?.due>Date.now()?0:1))):-1
 saveLevel(level)
 const next=reviewing && due().find(i=>i!==current)
 const done=reviewing&&!next&&ok
 if(!next) reviewing=false
 if(next||!ok) explain=true
 if(done) open(move(1),'今回の復習は完了')
 else open(next||move(1),ok?intervals[level]+'日後に復習':'復習に追加しました')
}
$('kind').onchange=()=>{reviewing=false;open(eligible()[0])}
$('review').onclick=()=>{if(due().length){reviewing=true;explain=true;open(due()[0])}}
$('mixed').onclick=()=>{
 reviewing=false
 const pool=eligible().filter(x=>x.scene!==current.scene)
 explain=Math.random()<.7
 open(pool[Math.floor(Math.random()*pool.length)])
}
$('why').onclick=()=>{explain=true;open(current)}
$('fact').onclick=()=>{explain=false;open(current)}
$('now').onclick=()=>open(all.find(x=>x.scene===current.scene&&!x.past))
$('past').onclick=()=>open(all.find(x=>x.scene===current.scene&&x.past))
$('prev').onclick=()=>{reviewing=false;open(move(-1))}
$('next').onclick=()=>{reviewing=false;open(move(1))}
$('hear').onclick=()=>play(hear,turn.question)
$('listen').onclick=()=>play(listen,turn.answer)
$('hint').onclick=()=>{
 $('clue').hidden=!$('clue').hidden
 $('hint').setAttribute('aria-expanded',String(!$('clue').hidden))
}
$('choose').onclick=choose
$('reveal').onclick=reveal
$('again').onclick=()=>rate(false)
$('good').onclick=()=>rate(true)
$('forms').innerHTML=scenes.slice(0,8).map(s=>'<tr><td>'+s[2]+(s[3]?'':' (−)')+'</td>'+[false,true].map(p=>'<td>'+grammarTurn(s,p).stem+'<mark>んです</mark></td>').join('')+'</tr>').join('')
window.addEventListener('pageshow',counts)
open(due()[0]||eligible().find(x=>!progress[x.key])||all[0])
