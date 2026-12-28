import { children, byId, path, scope, quizzes, compare } from './org-model.js'
import { deck, scene } from './org-scenes.js'
import { orgReview, orgExamples, LESSON_ID, plainLine } from './essence-lessons.js?v=1.44.0'
import { createLessonVoice } from './essence-audio.js'
import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

const $ = id => document.getElementById(id)
const panel = $('panel')
const tabs = [['範囲指定','Scope'],['範囲クイズ','Tree quiz'],['仕様レビュー','Role play'],['表現','Phrases']]
const state = {tab:0, id:'A', mode:'all', submitted:false, q:0, step:0, word:0, revealed:false, answered:false}
let ja=true
try {
 ja=localStorage.grassNav!=='en'
 const saved=history.state?.org
 if(saved) Object.assign(state,saved)
} catch {}
const t=(a,b)=>ja?a:b
let picks=new Set(history.state?.picks||[])
const save=()=>{try{history.replaceState({org:state,picks:[...picks]},'')}catch{ /* Nonessential resume state. */ }}
const audio=createCardAudio({store})
const ready=audio.load().catch(()=>{})
let voice
function play(button,line) {
 if(voice?.busy() && button.dataset.playing==='1') { stop(); return }
 stop()
 button.dataset.playing='1'
 voice=createLessonVoice(async text=>{await ready;return audio.url(LESSON_ID,text)},button,$('status'))
 voice.speak(plainLine(line))
}
function stop(){
 voice?.stop()
 document.querySelectorAll('[data-playing]').forEach(el=>delete el.dataset.playing)
}
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
const marked=line=>line.replace(/【(.+?)】/g,'<mark>$1</mark>')
const listen=id=>`<button id="${id}" class="listen">▶ Listen</button>`
const concept=name=>`<a class="star" href="./essence.html#concept=${encodeURIComponent(name)}">✦ ${name} ↗</a>`
const names=items=>items.map(n=>n.name).join('、')
const stepLabel=(n,total)=>`<b class="count">${String(n+1).padStart(2,'0')} / ${total}</b>`
const action=(id,label,primary=false)=>`<button id="${id}" class="${primary?'primary':''}">${label}</button>`
const prev=()=>action('prev',t('← 前へ','← Back'))
const next=(last=false)=>action('next',last?t('もう一度 ↻','Repeat ↻'):t('次へ →','Next →'),true)
// Resolve links from the learner's local card set. No private IDs in the public lesson.
const related=[
 ['たどる','遡る'],['切り替わる','絞り込み','～に応じて決める'],
 ['～だけで判定できる'],['～があれば～を決められる'],['～で一意に決まる']
]
async function localLinks(target,terms) {
 try {
  const cards=await store.getAll('cards')
  if(!target.isConnected)return
  for(const term of terms) {
   const card=cards.find(c=>c.表現?.replace?.('〜','～')===term)
   if(!card?.ID)continue
   const link=document.createElement('a')
   link.href='./index.html?from=atlas#/card/'+encodeURIComponent(card.ID)
   link.textContent=term+' ↗'
   target.append(link)
  }
 }catch{ /* Practice also works before the first sync. */ }
}
const levels=['事業部','本部','部']

function tree(root,chosen,anchor,quiz=false) {
 const group=children(root)
 const rows=[[byId(root)],group,group.flatMap(n=>children(n.id))]
 return `<div class="tree" role="group" aria-label="組織図">${rows.map((items,i)=>
  `<div class="level">${items.map(n=>`<button type="button" data-id="${n.id}"
    aria-pressed="${chosen.has(n.id)}" class="${anchor===n.id?'origin':''}"
    aria-label="${n.name}${anchor===n.id?' 起点':''}"><small>${n.id}</small>${n.name}</button>`).join('')}</div>`+
  (i===2?'':`<div class="branches">${items.map(()=>'<i></i>').join('')}</div>`)
 ).join('')}<div class="legend">${quiz?t('タップで選択・解除','Tap to toggle nodes'):t('枠 ＝ 起点　✓ ＝ 対象','Outline = start · ✓ = included')}</div></div>`
}
function renderScope() {
 const {id,mode,submitted}=state
 const route=path(id)
 const current=route.at(-1)
 const result=scope(id,mode)
 const options=levels.map((level,i)=>{
  const available=i===0?children(''):route[i-1]?children(route[i-1].id):[]
  return `<label>${level}<select data-level="${i}" ${available.length?'':'disabled'}>
   ${i?'<option value="">未選択</option>':''}
   ${available.map(n=>`<option value="${n.id}" ${route[i]===n?'selected':''}>${n.name}</option>`).join('')}
   </select></label>`
 }).join('')
 const leaf=route.length===3
 const description=leaf?'最下位の部なので、「単独」と「全部」の対象は同じです。':
  mode==='single'?'選択した組織だけが対象です。':'選択した組織自体と、配下の全組織が対象です。'
 panel.innerHTML=`<p class="hint">${t('プルダウンか組織図で起点を選び、範囲を切り替えます。','Choose a starting point in the menus or tree. Switch the scope.')}</p>
 <div class="selects">${options}</div>
 <fieldset><legend>対象区分</legend>${[['single','単独'],['all','全部']].map(([key,label])=>
  `<label><input name="mode" type="radio" value="${key}" ${mode===key?'checked':''}>${label}</label>`).join('')}</fieldset>
 ${tree(route[0].id,new Set(result.map(n=>n.id)),id)}
 <div class="row"><strong>${current.name} · ${result.length}組織</strong>${action('submit',t('送信して確認','Simulate submit'),true)}</div>
 <div role="status" id="result">${submitted?`<div class="note"><b>送信時点の対象範囲</b><br>${id} ／ ${mode==='single'?'単独':'全部'}<br>${names(result)}<br>${description}</div>`:''}</div>
 <p class="hint">${t('選択済みの最下層が起点です。上位を変えると下位の選択は解除されます。架空の組織を使い、端末内で判定します。','The deepest selection sets the starting point. Changing a parent clears lower levels. Fictional data stays on this device.')}</p>
 <div class="row">${action('drill',t('組織図で練習 →','Try the quiz →'))}${concept('条件への対応')}</div>`
 panel.querySelectorAll('select').forEach((el,i)=>el.onchange=()=>select(el.value||route[i-1].id,'select[data-level="'+i+'"]'))
 panel.querySelectorAll('input').forEach(el=>el.onchange=()=>{
  state.mode=el.value
  select(id,'input:checked')
 })
 panel.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>select(el.dataset.id,'[data-id="'+el.dataset.id+'"]'))
 $('submit').onclick=()=>{state.submitted=true;render('#submit');$('result').scrollIntoView({block:'nearest'})}
 $('drill').onclick=()=>go(1)
}
function select(id,focus){
 state.id=id
 state.submitted=false
 render(focus)
}
function quiz(){
 const [id,mode,prompt,note]=quizzes[state.q]
 const expected=scope(id,mode)
 const {missing,extra}=compare(picks,expected)
 const correct=!missing.length&&!extra.length
 const feedback=correct?(state.solution?'解答例　':'正解！ ')+note:
  [missing.length?'選び足りない組織が'+missing.length+'件あります。':'',extra.length?'対象外の組織が'+extra.length+'件あります。':''].join('')
 panel.innerHTML=`<div class="row">${stepLabel(state.q,quizzes.length)}<b>範囲を読み取る</b></div>
 <h2>${prompt}</h2>
 ${tree(id[0],picks,null,true)}
 <div class="row">${prev()}${action('clear',t('クリア','Clear'))}
 ${state.answered&&correct?next(state.q===quizzes.length-1):action('check',t('答え合わせ','Check'),true)}</div>
 <div role="status">${state.answered?`<p class="note">${feedback}</p>`:''}</div>
 ${state.answered&&!correct?action('solution',t('正解を見る','Show solution')):''}
 <div class="links">${mode==='up'?'<a class="star" href="./essence.html#imagine=遡る">✦ 遡る ↗</a>':concept(mode==='direct'?'構造・役割':'限定')}</div>`
 panel.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{
  const key=el.dataset.id
  if(picks.has(key)) picks.delete(key)
  else picks.add(key)
  state.solution=false;state.answered=false
  render('[data-id="'+key+'"]')
 })
 const move=d=>{picks.clear();state.q=(state.q+d+quizzes.length)%quizzes.length;state.solution=false;state.answered=false;render('#panel')}
 $('prev').onclick=()=>move(-1)
 $('clear').onclick=()=>move(0)
 if($('next')) $('next').onclick=()=>move(1)
 if($('check')) $('check').onclick=()=>{state.answered=true;render(correct?'#next':'#check')}
 if($('solution')) $('solution').onclick=()=>{
  state.solution=true
  picks=new Set(expected.map(n=>n.id))
  render('#next')
 }
}

// A role-play turn can be heard before reading it. Keep the sample hidden until requested.
const rounds=[
 ['構造','Explain how the three levels branch out.',9,'構造・役割','頂点（ちょうてん）・三階層（さんかいそう）'],
 ['連動','What changes? What gets cleared?',3,'条件への対応','候補（こうほ）・選択済み（せんたくずみ）'],
 ['対象範囲','Include the starting point and both levels below.',7,'限定','自体（じたい）・配下（はいか）'],
 ['仕様確認','Ask two questions. Include the root? How far down?',1,'伝達・対話','直下（ちょっか）・下位（かい）'],
 ['設計提案','Propose a server-side lookup and state its precondition.',4,'一意性','一意（いちい）・対象区分（たいしょうくぶん）']
]
function rolePlay(){
 const {step,revealed}=state
 const [title,hint,index,star,reading]=rounds[step]
 const [question,answer]=orgReview[step]
 panel.innerHTML=`<div class="row">${stepLabel(step,rounds.length)}<strong>${title}</strong>${action('blind',state.blind?t('文字を表示','Show text'):t('耳だけで','Listen first'))}</div>
 <div class="question"><div class="row"><b>PM</b>${listen('hear')}</div>
 <h2>${state.blind&&!revealed?t('質問を聞いて答えてください。','Listen to the PM and respond.'):question}</h2></div>
 ${!state.blind||revealed?scene(index)+`<p class="hint" lang="en">${hint}</p>`:''}
 ${revealed?`<div class="note"><b>回答例</b><p>${marked(answer)}</p><small>${reading}</small>
 <div class="row">${listen('sample')}${concept(star)}</div><div id="related"></div></div>`:`<p>${t('まず自分の言葉で答えてみましょう。','Say your answer aloud before revealing a sample.')}</p>`}
 <div class="row">${prev()}${revealed?action('phrase',t('表現を見る','Phrase')):action('reveal',t('回答例を見る','Reveal'),true)}${next(step===rounds.length-1)}</div>
 <p class="hint">${t('録音・採点はありません。','No recording or scoring.')}</p>`
 $('blind').onclick=()=>{state.blind=!state.blind;state.revealed=false;render('#blind')}
 $('hear').onclick=()=>play($('hear'),question)
 if(revealed){
  localLinks($('related'),related[step])
  $('sample').onclick=()=>play($('sample'),answer)
  $('phrase').onclick=()=>{state.word=index;state.tab=3;state.fromRole=true;render('#panel')}
 } else $('reveal').onclick=()=>{state.revealed=true;render('#sample');$('sample').scrollIntoView({block:'nearest'})}
 function move(d){
  state.step=(step+d+rounds.length)%rounds.length
  state.revealed=false
  render('#panel')
 }
 $('prev').onclick=()=>move(-1)
 $('next').onclick=()=>move(1)
}
function phrases() {
 const {word,revealed}=state
 const [term,yomi,hint,star,note]=deck[word]
 const example=orgExamples[word]
 panel.innerHTML=`${state.fromRole?action('resume',t('← 仕様レビューに戻る','← Resume role play')):''}<div class="row">${stepLabel(word,deck.length)}
 <select id="words" aria-label="表現を選択"><option value="">${t('表現一覧','Choose a phrase')}</option>${deck.map(([term],i)=>`<option value="${i}">${term}</option>`).join('')}</select></div>
 ${scene(word)}<h2 lang="en">${hint}</h2>
 <div class="row">${prev()}${revealed?listen('example'):action('reveal',t('日本語を見る','Reveal'),true)}${next(word===deck.length-1)}</div>
 ${revealed?`<div class="note"><strong>${term}</strong>　<small>${yomi}</small><p>${marked(example)}</p><small>${note}</small></div>
 <div class="row">${action('hide',t('もう一度','Hide'))}${concept(star)}</div>`:''}`
 if($('resume')) $('resume').onclick=()=>{state.tab=2;state.fromRole=false;state.revealed=true;render('#panel')}
 function change(n,show=false){state.word=(n+deck.length)%deck.length;state.revealed=show;render(show?'#example':'#panel')}
 $('words').onchange=e=>{if(e.target.value)change(Number(e.target.value),true)}
 $('prev').onclick=()=>change(word-1)
 $('next').onclick=()=>change(word+1)
 if(revealed){
  $('example').onclick=()=>play($('example'),example)
  $('hide').onclick=()=>change(word)
 }else $('reveal').onclick=()=>change(word,true)
}
function go(i) {
 state.fromRole=false
 state.tab=i
 state.revealed=false
 render('#panel')
}
function render(focus) {
 stop()
 $('back').textContent=t('‹ 星図','‹ Atlas')
 $('lang').textContent=t('EN','日本語')
 const nav=document.querySelector('nav')
 nav.innerHTML=tabs.map((labels,i)=>`<button aria-pressed="${state.tab===i}">${t(...labels)}</button>`).join('')
 Array.from(nav.children).forEach((el,i)=>el.onclick=()=>go(i))
 ;[renderScope,quiz,rolePlay,phrases][state.tab]()
 save()
 if(focus) {
  document.querySelector(focus)?.focus({preventScroll:true})
  if(focus==='#panel')window.scrollTo(0,0)
 }
}
panel.tabIndex=-1
$('lang').onclick=()=>{ja=!ja;render('#lang')}
render()
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{})

