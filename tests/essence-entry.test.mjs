// Exercise the real lesson module against simulated DOM, IndexedDB and pack clips.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const source = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const today = source('../js/app.js').split('function renderToday() {')[1].split('function startSession(')[0]
assert.match(today, /class="primary atlas-launch" href="\.\/essence\.html#map"/)
assert.match(today, /\$\{startBlock\}\s+\$\{atlasLaunch\}\s+<\/section>/)
assert.doesNotMatch(today, /data-act="start-writing"/)
assert.equal(today.match(/essence\.html#map/g)?.length, 1)
assert.doesNotMatch(source('../essence.html'), /id=autoSpeak|type=["']?file/)
const preview = source('../essence.html').split('<dialog id="dock"')[1].split('</dialog>')[0]
assert.equal(preview.match(/id="fullWord"/g)?.length,1)
assert(preview.trimEnd().endsWith('<a id="fullWord"></a>'))
const rows = ['下回る','上回る','目安'].map((表現,i) => ({
  ID:'JP-'+i, 表現, 関連タグ:'概念:境界・基準,家族:基準線', 自分の例文:['予算を下回りました。','予算を上回りました。',''][i]
}))
rows.push(
  {ID:'JP-0252', 表現:'～限りでは', 自分の例文:'ログを見た限りでは、問題ありません。'},
  {ID:'custom', 表現:'～うちに'},
  {ID:'a', 表現:'触れる'}, {ID:'b', 表現:'触れる'}
)
const journeyTerms=['経つ','通る','経る','至る','～ぶり']
rows.push(...journeyTerms.map((表現,i)=>({
  ID:'JP-0'+(289+i),表現,自分の例文:'例文です。',
  関連タグ:'家族:道のり, 概念:'+['時間・順序','通過・承認','時間・順序','移動・経路','時間・順序'][i]+(i===1?', 家族:通す':'')
})))
const meta = {cardAudio:{files:{'JP-0252:ex':{name:'evidence'},'JP-0:ex':{name:'below'}, 'JP-1:ex':{name:'above'},
  'ES-atlas:実績が目標を下回りました。':{name:'core'}}}}
meta.cardAudio.files['ES-atlas:三年ぶりに北京ダックを食べました。']={name:'duck'}
meta.cardAudio.files['JP-0289:ex']={name:'elapsed'}
const els={}, events={}, played=[]
function node(){
  return {
    children:[], classList:{toggle(){}}, style:{setProperty(){}}, setAttribute(){}, scrollIntoView(){}, focus(){},
    getBoundingClientRect(){return {}}, append(...children){this.children.push(...children)},
    replaceChildren(){this.children=[]}, showModal(){this.open=true},
    close(){this.open=false; this.onclose?.()}
  }
}
function read(result){
  const request={result}
  queueMicrotask(()=>request.onsuccess())
  return request
}
const objectStore = () => ({get:key=>read(meta[key]),getAll:()=>read(rows)})
const flush = () => new Promise(resolve=>setImmediate(resolve))
globalThis.window=globalThis
Object.assign(globalThis, {
  getComputedStyle:()=>({}),location:{hash:'#map'},history:{state:null,replaceState(state){this.state=state}},scrollTo(){},cancelAnimationFrame(){},
  matchMedia:()=>({matches:true}),addEventListener:(key,fn)=>{const prev=events[key];events[key]=e=>{prev?.(e);fn(e)}},
  document:{addEventListener(){},getElementById:key=>els[key]??=node(),createElement:node},
  indexedDB:{open:()=>read({transaction:()=>({objectStore})})},
  caches:{open:async()=>({match:async key=>({blob:async()=>key})})},
  Audio:class {constructor(url){this.url=url} play(){played.push(this)} pause(){this.paused=true}}
})
URL.createObjectURL=value=>value
URL.revokeObjectURL=()=>{}
await import('../js/essence.js')
await flush()
assert(els.sky.open)
const star=label=>els.board.children.flatMap(group=>group.children[0]?.children??[]).findLast(b=>b.title.includes(label))
star('下回る').onclick()
assert(!els.sky.open && els.backOne.disabled)
assert.equal(els.homeStar.title,'境界・基準')
openSky('all')
star('引っかかる').onclick()
goHome()
assert.equal(els.local.children.length,3)
assert.equal(played.length,0)
assert(!els.compare.open && !els.deck.open)
answer()
assert(els.compare.open && els.deck.open)
const compareTerms=()=>els.related.children.map(row=>row.children[0])
assert.deepEqual(compareTerms().map(term=>term.textContent),['下回る','上回る'])
await flush()
assert.equal(played[0].url,'local-audio/core')
compareTerms()[0].onclick()
await flush()
assert(played[0].paused)
assert.equal(played[1].url,'local-audio/below')
els.relatives.children[1].children[0].onclick()
await flush()
assert(played[1].paused)
assert.equal(played[2].url,'local-audio/above')
assert.equal(els.fullWord.textContent,'JP-1')
assert.equal(els.fullWord.href,'./index.html?from=atlas#/card/JP-1')
els.dock.scrollTop=240
els.fullWord.onclick()
assert.deepEqual(history.state.word.ids,['JP-0','JP-1'])
assert(history.state.current.open && history.state.current.deck && history.state.current.compare)
// A fresh load after Back should restore the same card without replaying it.
els.dock.close()
await import('../js/essence.js?restore')
await flush()
assert(els.dock.open && els.deck.open && els.compare.open)
assert.equal(els.dock.scrollTop,240)
assert.equal(els.fullWord.textContent,'JP-1')
assert.equal(els.wordTitle.textContent,'上回る')
wordBack()
await flush()
assert(played[2].paused)
assert.equal(played.length,3)
assert.equal(els.wordTitle.textContent,'下回る')
assert.equal(els.fullWord.textContent,'JP-0')
assert(els.fullWord.href.endsWith('/JP-0'))
els.dock.close()
els.local.children[2].onclick()
assert(els.exampleBlock.hidden)
assert.equal(els.fullWord.textContent,'JP-2')
els.dock.close()
meta.walkSettings={card:false,speak:true}
events.pageshow({persisted:true})
await flush()
mode(1)
answer()
els.local.children[1].onclick()
await flush()
assert.equal(played.length,3)
els.listenExample.onclick()
await flush()
assert.equal(played[3].url,'local-audio/above')
els.dock.close()
assert(played[3].paused)
meta.walkSettings.card=true
events.pageshow({persisted:true})
await flush()
els.local.children[0].onclick()
els.relatives.children[1].children[0].onclick()
await flush()
assert.equal(played.length,5)
assert.equal(played.at(-1).url,'local-audio/above')
events.pagehide()
assert(played.at(-1).paused)
els.dock.close()
answer()
assert(!els.compare.open && !els.deck.open)
openSky('all')
star('あくまで').onclick()
answer()
assert(els.compare.open && els.deck.open)
assert(!compareTerms()[0].onclick) // no saved card for あくまで
assert.equal(compareTerms()[1].textContent,'〜限りでは')
assert(!JSON.stringify(els.related.children).includes('JP-'))
compareTerms()[1].onclick()
await flush()
assert.equal(els.wordTitle.textContent,'～限りでは')
assert.equal(played.at(-1).url,'local-audio/evidence')
assert.equal(els.fullWord.textContent,'JP-0252')
assert(els.fullWord.href.endsWith('/JP-0252'))
wordBack()
assert(els.compare.open && els.deck.open)
mode(2)
assert(!els.compare.open && !els.deck.open)
answer()
assert(els.compare.open && els.deck.open)
quiz()
answer()
assert(els.compare.hidden && els.deck.hidden)
quiz()
assert(els.compare.open && els.deck.open && !els.answer.hidden)
openSky('all')
star('〜うちは').onclick()
answer()
compareTerms()[1].onclick()
assert.equal(els.wordTitle.textContent,'～うちに')
els.dock.close()
openSky('all')
star('引っかかる').onclick()
answer()
assert(!compareTerms()[0].onclick) // ambiguous duplicate titles
goBack()
assert(els.deck.open && els.compare.open)
mode(1)
assert(!els.deck.open && !els.compare.open)
els.deck.open=true
answer()
mode(2)
assert(els.deck.open && !els.compare.open) // manual expansion survives
const stars=()=>[...new Map(els.board.children.flatMap(group=>group.children[0]?.children??[]).map(b=>[b.title,b])).values()]
for(let i=0;i<68;i++){
  openSky('all')
  stars()[i].onclick()
  mode(1)
  answer()
  assert(els.compare.open && els.deck.open && !els.compare.hidden && !els.deck.hidden)
  assert(compareTerms().length>=2)
  for(const row of els.related.children)assert(row.children.every(item=>item.textContent))
  answer()
  assert(!els.compare.open && !els.deck.open)
}
console.log('All 68 comparisons, direct links, saved IDs, missing cards, aliases and restore passed')
console.log('Today, map entry, related and family examples, manual mode, rapid switching and cleanup passed')

// Direct entry, local cards and jumps between the original concept and the journey.
history.state=null
location.hash='#journey'
await import('../js/essence.js?journey')
await flush()
assert(els.sky.open && els.nearTab.hidden)
assert.equal(els.board.children[1].textContent,'道のり')
els.board.children.at(-1).onclick()
assert.equal(els.homeStar.title,'間を置いて再び')
assert.equal(els.route.children.map(b=>b.textContent).join(''),'時通経至再')
answer()
await flush()
assert.equal(played.at(-1).url,'local-audio/duck')
assert.equal(els.local.children.length,1)
assert.equal(els.local.children[0].textContent,'～ぶり')
compareTerms()[0].onclick()
await flush()
assert.equal(played.at(-1).url,'local-audio/elapsed')
assert.equal(els.relatives.children[1].children.length,4)
els.jumpWord.onclick()
assert(played.at(-1).paused)
assert.equal(els.near.textContent,'時 · 経過')
goBack()
assert(!els.answer.hidden && els.sentence.innerHTML.includes('北京ダック'))
const frames=new Set()
for(let i=0;i<5;i++){
  els.route.children[i].onclick()
  assert(!els.route.hidden)
  assert.equal(els.local.children[0].textContent,journeyTerms[i])
  assert(els.pic.innerHTML.includes('journeyFrame'))
  frames.add(els.pic.innerHTML)
  answer()
  const example=els.sentence.innerHTML
  mode(2)
  answer()
  assert.notEqual(els.sentence.innerHTML,example)
  assert(els.pic.hidden)
}
assert.equal(frames.size,5)
quiz()
assert(els.route.hidden)
quiz()
assert(!els.route.hidden)
els.route.children[1].onclick()
els.local.children[0].onclick()
assert.equal(els.jumpWord.textContent,'通過・承認 →')
els.jumpWord.onclick()
assert(els.route.hidden)
goHome()
assert.equal(els.near.textContent,'再 · 間を置いて再び')
console.log('Journey links, view changes, family, Back, base, transfer and playback passed')


const {additions, firstAddition, map, prompts, comparisons, plainLine}=await import('../js/essence-lessons.js')
const {starArt,sceneArt}=await import('../js/essence-stars.js')
const version=source('../essence.html').match(/essence[.]js[?]v=([0-9.]+)/)[1]
for(const name of ['essence','essence-stars','essence-lessons','essence-rehearse']){
 const path=name+'.js?v='+version
 assert(source('../sw.js').includes(path))
 if(name!=='essence')assert(source('../js/essence.js').includes(path))
}
assert.equal(map.length,68)
assert.equal(comparisons.length,map.length)
assert.equal(additions.length,28)
assert.equal(new Set(additions.slice(0,20).flatMap(s=>s.terms)).size,42)
for(const [i,starData] of additions.entries()){
 const id=firstAddition+i
 assert.notEqual(plainLine(map[id][4]),plainLine(prompts[id][2]))
 for(const other of starData.other?[false,true]:[false]){
  const frames=new Set()
  for(const u of [0,.25,.5,.75,1]){
   const svg=starData.motif?sceneArt(starData.motif,u):starArt(i,u,other,'#266259')
   assert(!/NaN|undefined|Infinity/.test(svg))
   frames.add(svg)
  }
  assert(frames.size>1,starData.phrase)
 }
}
// Simulate a synced deck with both the old concept and the new exact spellings.
for(const [k,term] of additions.slice(0,20).flatMap(s=>s.terms).entries()){
 rows.push({ID:'term-'+k,表現:term,関連タグ:'概念:操作・実行'})
}
rows.push({ID:'JP-0185',表現:'包む',関連タグ:'家族:枠, 概念:境界・基準'},
          {ID:'JP-0182',表現:'覆う',関連タグ:'家族:枠, 概念:境界・基準'})
meta.cardAudio.files['ES-atlas:戻ってみると、チェックが付いていません。']={name:'lost-check'}
const slugs=['perspective','focus','decision','through','inside']
const symbols=['取掛出付通','要指最肝押','唯応可足案','目話介理筋','囲覆包巻挟']
for(const [g,slug] of slugs.entries()){
 history.state=null
 location.hash='#'+slug
 await import('../js/essence.js?test='+slug)
 await flush()
 assert(els.sky.open)
 els.board.children[2].onclick()
 assert.equal(els.route.children.map(b=>b.textContent).join(''),symbols[g])
 for(let k=0;k<5;k++){
  els.route.children[k].onclick()
  const item=additions[g*5+k]
  assert.equal(els.near.textContent,symbols[g][k]+' · '+item.core[0])
  if(g!==4)assert.deepEqual(els.local.children.map(b=>b.textContent),item.terms)
  if(g!==0){assert(els.switchView.hidden);continue}
  assert(!els.switchView.hidden)
  answer()
  const first=els.sentence.innerHTML
  els.switchView.onclick()
  assert(!els.answer.hidden)
  assert.notEqual(els.sentence.innerHTML,first)
  await flush()
  if(k===3){
   assert.equal(played.at(-1).url,'local-audio/lost-check')
   els.route.children[2].onclick()
   goBack()
   assert(els.sentence.innerHTML.includes('付いていません'))
  }
  mode(2)
  assert(els.switchView.hidden&&els.answer.hidden)
  mode(1)
 }
}
history.state=null
location.hash='#wrap'
await import('../js/essence.js?test=wrap')
await flush()
assert.equal(els.near.textContent,'包 · 包み込む')
assert(els.pic.innerHTML.includes('dough'))
answer()
assert(els.sentence.innerHTML.includes('北京ダック'))
els.local.children[0].onclick()
assert.equal(els.fullWord.textContent,'JP-0185')
els.relatives.children[1].children[0].onclick()
assert.equal(els.jumpWord.textContent,'表面を覆う →')
els.jumpWord.onclick()
goBack()
mode(2)
answer()
assert(els.sentence.innerHTML.includes('笑い声'))
openSky('all')
assert.equal(els.board.children.length,19)
assert.equal(stars().length,68)
assert.equal(els.board.children[6].children[1].textContent,'視点を切り替える ›')
console.log('Five group links, 42 card matches, variation audio, 150 frames and wrap transfer passed')

for(const [i,slug] of slugs.entries()){
 location.hash='#'+slug
 events.hashchange({})
 assert(els.sky.open)
 els.board.children[2].onclick()
 assert.equal(els.route.children.map(b=>b.textContent).join(''),symbols[i])
}
location.hash='#wrap'
events.hashchange({})
assert(!els.sky.open&&els.backOne.disabled)
assert.equal(els.near.textContent,'包 · 包み込む')
console.log('Versioned offline assets and same-tab links passed')

// Exercise all rehearsal replies through the real view, voice and navigation handlers.
const {rehearsals,imagination,lessonJobs}=await import('../js/essence-lessons.js')
const {rehearsalArt}=await import('../js/essence-rehearse.js')
const gallery=new Set(),encoded=new Set(lessonJobs().map(job=>job.text))
assert.deepEqual(Object.keys(rehearsals).sort(),Object.keys(imagination).sort())
for(const [word,pair] of Object.entries(rehearsals)){
 location.hash='#imagine='+encodeURIComponent(word)
 events.hashchange({})
 await flush()
 assert(!els.rehearseStart.hidden)
 els.scenes.children[2].onclick()
 answer()
 const saved=els.sentence.innerHTML
 els.rehearseStart.onclick()
 assert(els.studio.open)
 assert.equal(pair.length,2)
 for(const [motif,prompt,reply,reason] of pair){
  assert(els.studioTitle.textContent.includes(word))
  assert.equal(els.situation.textContent,prompt)
  assert(els.sample.hidden)
  assert.equal(els.stage.innerHTML,rehearsalArt(motif,1))
  assert(!gallery.has(els.stage.innerHTML))
  gallery.add(els.stage.innerHTML)
  const frames=[0,.25,.5,.75,1].map(t=>rehearsalArt(motif,t))
  assert.equal(new Set(frames).size,5)
  assert(!/undefined|Infinity|NaN/.test(frames.join('')))
  const text=plainLine(reply)
  assert(encoded.has(text))
  meta.cardAudio.files['ES-atlas:'+text]={name:motif}
  els.showSample.onclick()
  await flush()
  assert(!els.sample.hidden)
  assert.equal(els.reply.innerHTML.replace(/<\/?mark>/g,''),text)
  assert.equal(els.reason.textContent,reason)
  assert.equal(played.at(-1).url,'local-audio/'+motif)
  els.nextScene.onclick()
  assert(played.at(-1).paused)
 }
 assert(!els.studio.open && !els.answer.hidden)
 assert.equal(els.sentence.innerHTML,saved)
}
assert.equal(gallery.size,16)
openSky('all')
els.recallStart.onclick()
const round=new Set()
for(let i=0;i<8;i++){
 assert(els.studio.open && els.sample.hidden)
 assert.equal(els.studioTitle.textContent,'What would you say?')
 assert.equal(els.seeStar.textContent,'')
 assert(!/[ぁ-龯]/u.test(els.situation.textContent))
 els.showSample.onclick()
 round.add(els.seeStar.textContent)
 els.nextScene.onclick()
}
assert.equal(round.size,8)
assert(els.sky.open && !els.studio.open)
els.recallStart.onclick()
els.showSample.onclick()
const destination=els.seeStar.textContent.slice(2,-2)
els.seeStar.onclick()
assert(!els.sky.open && !els.studio.open)
assert.equal(els.head.textContent,imagination[destination].title)
console.log('16 distinct rehearsal animations, pack audio, return, blind recall and star navigation passed')
