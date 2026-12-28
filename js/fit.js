import { round, current, rate } from './recall-round.js'
import { flowLines, verbLines, fitLines, plainLine, LESSON_ID } from './essence-lessons.js?v=1.49.0'
import { createLessonVoice } from './essence-audio.js'
import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

// Only load the selected collection. The pages share recall, playback and navigation.
const verbs=document.body.dataset.deck==='verbs'
const flow=document.body.dataset.deck==='flow'
const [{deck,clusters,all,starter,slugs},{draw},labModule]=await Promise.all(flow
 ? [import('./flow-deck.js'),import('./flow-scenes.js'),import('./flow-lab.js')]
 : verbs
 ? [import('./verbs-deck.js'),import('./verbs-scenes.js')]
 : [import('./fit-deck.js'),import('./fit-scenes.js')])
let pauseLab
const lines=flow?flowLines:verbs?verbLines:fitLines
const quick=()=>typeof starter==="function"?starter():starter
const $=id=>document.getElementById(id)
const view=$('view')
const nav=document.querySelector('nav')
const audio=createCardAudio({store})
const ready=audio.load().catch(()=>{})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let voice, pairVoice, animation, ja=true, autoSpeak=false
async function preference(){
 try{autoSpeak=(await store.get('meta','walkSettings'))?.card!==false}catch{autoSpeak=false}
}
preference()
window.addEventListener('pageshow',e=>{if(e.persisted)preference()})
try{ja=localStorage.grassNav!=='en'}catch{}
const t=(jp,en)=>ja?jp:en
const groupSlug=new URLSearchParams(location.search).get('group')
const selected=flow?slugs.indexOf(groupSlug):verbs?['drift','missing','handoff','limits','links'].indexOf(groupSlug):-1
const state=history.state?.fit || {
 mode:selected>=0?3:flow?(groupSlug==="stars"?2:4):verbs?2:0,group:Math.max(0,selected),word:null,extra:0,
 round:round(selected>=0?clusters[selected][3]:quick())
}
const save=()=>{try{history.replaceState({fit:state},'')}catch{}}
const modes=flow?[['混合6問','Mix 6'],['全20問','All 20'],['星座','Stars']]:[[verbs?'混合5問':'5場面',verbs?'Mix 5':'First five'],['全'+all.length+'問','All '+all.length],['星座を見る','Explore']]
const key=()=>state.mode===2?state.word:current(state.round)
const button=(id,label,kind='')=>`<button id="${id}" class="${kind}">${label}</button>`
const mark=s=>s.replace(/【(.+?)】/g,'<mark>$1</mark>')
function stop(){
 pauseLab?.()
 cancelAnimationFrame(animation)
 voice?.stop()
 pairVoice?.stop()
}
function play(){
 cancelAnimationFrame(animation)
 const frame=$('frame')
 if(!frame)return
 const id=key()
 if(reduced.matches){frame.innerHTML=draw(id,1);return}
 const start=performance.now()
 let last=-100
 function step(now){
  const time=Math.min(1,(now-start)/2800)
  if(time>=1 || now-last>=40){
   frame.innerHTML=draw(id,time)
   last=now
  }
  if(time<1)animation=requestAnimationFrame(step)
 }
 step(start)
}
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  stop()
  if($('frame'))$('frame').innerHTML=draw(key(),1)
 }
})
reduced.addEventListener('change',()=>render())
function begin(mode,keys){
 state.mode=mode
 state.summary=false
 state.extra=0
 state.word=null
 if(mode!==2 && mode!==4)state.round=round(keys || (mode===0?quick():all))
 render()
}
function explore(){
 const points=flow?[[50,16],[18,31],[18,70],[50,84],[82,70],[82,31]]:[[51,22],[17,41],[29,82],[71,82],[83,41]]
 const group=clusters[state.group]
 view.innerHTML=`<div class="sky">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
   <path d="${flow?'M50 16Q30 16 18 31Q6 50 18 70Q30 84 50 84Q70 84 82 70Q94 50 82 31Q70 16 50 16 M50 16Q42 50 50 84M18 31Q57 37 82 70M18 70Q57 63 82 31':'M51 22Q26 22 17 41Q10 64 29 82Q50 94 71 82Q90 64 83 41Q76 22 51 22M51 22Q60 44 50 53T17 41M29 82Q31 54 50 53T71 82M50 53Q71 60 83 41'}" fill="none" stroke="#739991" stroke-width=".65" stroke-dasharray="1.2 1.6"/>
  </svg>
  <div class="core">${flow?'流':verbs?'動':'合'}</div>
  ${clusters.map(([icon,name,en],i)=>`<button style="left:${points[i][0]}%;top:${points[i][1]}%" aria-pressed="${state.group===i}" data-group="${i}"><b>${icon}</b>${t(name,en)}</button>`).join('')}
 </div>
 <div class="choices">${group[3].map(k=>`<button data-word="${k}">${deck[k].term} <small>${deck[k].reading}</small><span>→</span></button>`).join('')}</div>
 ${button('practice',t('この'+group[3].length+'語で練習','Practice these '+group[3].length),'primary wide')}`
 view.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{
  state.group=Number(b.dataset.group)
  render('[data-group="'+state.group+'"]')
 })
 view.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{
  state.word=b.dataset.word
  state.extra=0
  render()
 })
 $('practice').onclick=()=>begin(3,group[3])
}
function finish(){
 const r=state.round
 view.innerHTML=`<div class="done"><span>✦</span><h2>${t(r.order.length+'場面を練習しました','Completed '+r.order.length+' scenes')}</h2></div>
 <div class="choices">${r.order.map(k=>`<button data-done="${k}">${deck[k].term}<small>${r.again.includes(k)?t('もう一度','Retry'):''}</small><span>↗</span></button>`).join('')}</div>
 ${r.again.length?button('retry',t('もう一度の','Retry ')+r.again.length+t('問だけ練習',' scenes'),'primary wide'):''}
 ${button('reset',t('同じセットをシャッフル','Shuffle this set'),'wide')}`
 if($('retry'))$('retry').onclick=()=>begin(3,r.again)
 $('reset').onclick=()=>begin(state.mode,r.order)
 view.querySelectorAll('[data-done]').forEach(b=>b.onclick=()=>{
  state.word=b.dataset.done
  state.group=clusters.findIndex(c=>c[3].includes(state.word))
  state.mode=2
  state.extra=0
  state.summary=true
  render()
 })
}
function lesson(){
 const id=key(), d=deck[id], r=state.round
 const study=state.mode===2, show=study||r.shown
 const other=state.extra>0
 const line=lines[id][state.extra===2?1:0]
 const count=String(r.index+1).padStart(2,'0')+' / '+String(r.order.length).padStart(2,'0')
 view.innerHTML=`
 <div class="row info">
  ${study?button('return',state.summary?t('‹ 結果','‹ Results'):t('‹ 星座','‹ Explore'),'plain'):`<b>${count}</b>`}
  <small>${other?t('別の場面で使う','Transfer'):show?t('使い分け','In context'):t('日本語で言ってみよう','Say it in Japanese')}</small>
  ${!other&&!reduced.matches?button('replay',t('↻ 再生','↻ Replay'),'plain'):''}
 </div>
 ${other?'':'<svg id="frame" viewBox="0 0 360 202" role="img" aria-labelledby="prompt"></svg>'}
 <h2 lang="en" id="prompt">${other?d.transfer:d.prompt}</h2>
 ${!show?button('reveal',t('日本語を見る','Reveal Japanese'),'primary wide'):
  `<article>
   <div class="row"><strong>${d.term}</strong><small>${d.reading}</small></div>
   ${state.extra===1?button('more',t('応用例を見る','Reveal example'),'primary wide'):
    `<p class="sample">${mark(line)}</p>
    <div class="row">${button('listen','▶ Listen')}${!other?button('transfer',t('別の場面へ →','Try another context →'),'plain'):''}</div>`}
   ${other?button('original',t('‹ 最初の場面','‹ Original scene'),'plain'):''}
  </article>
  ${!study?`<div class="row decision">${button('again',t('もう一度','Practice again'))}${button('got',t('言えた　→','Got it →'),'primary')}</div>`:''}
  <p class="note">${d.note}</p>
  ${d.pair && state.extra!==1?button('compare',t('見比べる　','Compare · ')+deck[d.pair].term,'compare wide')+'<div id="other" hidden></div>':''}
  <div class="row"><a href="./essence.html#concept=${encodeURIComponent(d.concept)}">✦ ${d.concept} ↗</a>
  ${id==='scope'?'<a href="./org.html">組織選択 ↗</a>':''}<span id="local"></span></div>`}
 `
 play()
 if($('return'))$('return').onclick=()=>{
  if(state.summary){state.mode=state.summaryMode;state.summary=false}
  state.word=null;state.extra=0;render()
 }
 if($('replay'))$('replay').onclick=play
 function reveal(){
  render('#listen')
  if(autoSpeak)$('listen').click()
 }
 if(!show){
  $('reveal').onclick=()=>{r.shown=true;reveal()}
  return
 }
 if($('listen')){
  voice=createLessonVoice(async text=>{await ready;return audio.url(LESSON_ID,text)},$('listen'),$('status'))
  $('listen').onclick=()=>{pairVoice?.stop();if(voice.busy())voice.stop();else voice.speak(plainLine(line))}
 }
 for(const [name,n] of [['transfer',1],['more',2],['original',0]]){
  if($(name))$(name).onclick=()=>{state.extra=n;if(n===2)reveal();else render()}
 }
 function advance(retry){
  state.round=rate(r,retry)
  state.extra=0
  if(!current(state.round))state.summaryMode=state.mode
  render()
 }
 if(!study){
  $('again').onclick=()=>advance(true)
  $('got').onclick=()=>advance(false)
 }
 if($('compare')){
  const pair=d.pair
  const compare=$('compare'), otherView=$('other')
  compare.setAttribute('aria-controls','other')
  compare.setAttribute('aria-expanded','false')
  compare.onclick=()=>{
   voice?.stop()
   pairVoice?.stop()
   otherView.hidden=!otherView.hidden
   compare.setAttribute('aria-expanded',String(!otherView.hidden))
   if(otherView.hidden){otherView.replaceChildren();return}
   otherView.innerHTML=`<div class="twins">${[id,pair].map(k=>
    `<div><svg viewBox="0 0 360 202" role="img" aria-label="${deck[k].term}">${draw(k,1)}</svg>
     <b>${deck[k].term}</b><small>${deck[k].reading}</small></div>`).join('')}</div>
    <p>${mark(lines[pair][0])}</p><p class="note">${deck[pair].note}</p>
    ${button('hearPair','▶ Listen')}`
   const second=createLessonVoice(async text=>{await ready;return audio.url(LESSON_ID,text)},$('hearPair'),$('status'))
   pairVoice=second
   $('hearPair').onclick=()=>{
    voice?.stop()
    if(second.busy())second.stop()
    else second.speak(plainLine(lines[pair][0]))
   }
   otherView.scrollIntoView({block:'nearest'})
  }
 }
 const holder=$('local')
 store.getAll('cards').then(cards=>{
  const card=cards.find(c=>c.表現===d.term)
  if(!holder.isConnected||!card?.ID)return
  const link=document.createElement('a')
  link.href='./index.html?from=atlas#/card/'+encodeURIComponent(card.ID)
  link.textContent=t('カード ↗','Card ↗')
  holder.append(link)
 }).catch(()=>{})
}
function render(focus){
 stop()
 $('back').textContent=t('‹ 星図','‹ Atlas')
 $('lang').textContent=t('EN','日本語')
 pauseLab=null
 const items=flow?[4,2,0,1]:[0,1,2]
 nav.innerHTML=items.map(i=>`<button aria-pressed="${state.mode===i}">${i===4?t('実験','Lab'):t(...modes[i])}</button>`).join('')
 Array.from(nav.children).forEach((b,i)=>b.onclick=()=>{
  const mode=items[i]
  if(mode!==state.mode || mode===2)begin(mode)
 })
 if(flow && state.mode===4)pauseLab=labModule.mountLab({root:view,state,t,ready,audio,save,autoSpeak:()=>autoSpeak})
 else if(key())lesson()
 else if(state.mode===2)explore()
 else finish()
 save()
 if(focus)document.querySelector(focus)?.focus({preventScroll:true})
 else{view.focus({preventScroll:true});window.scrollTo(0,0)}
 if(focus==='#listen')$('listen').scrollIntoView({block:'nearest'})
}
$('lang').onclick=()=>{ja=!ja;render('#lang')}
render()
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
