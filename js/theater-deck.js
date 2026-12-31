// Only built-in material. A group stays together even when a playlist is shuffled.
// Each clip has one existing lesson audio key, and one or more captioned shots.
import {map,cards,additions,firstAddition,imagination,rehearsals,plainLine,lifeLines,
 diaries,fitLines,flowLines,verbLines,grammarScenes,grammarTurn,talkScenes,orgExamples} from './essence-lessons.js?v=1.56.0'
import {conceptArt,sceneArt,phrases} from './atlas-art.js'
import {rehearsalArt} from './essence-rehearse.js?v=1.41.0'
import {scenes} from './life-deck.js'
import {drawings,gradients} from './life-scenes.js'
import {deck,forms,roles} from './lab-model.js'
import {face,prop,talkArt} from './lab-art.js'
import {art} from './grammar-art.js'
import {all as fit} from './fit-deck.js'
import {all as flow} from './flow-deck.js'
import {all as verbs} from './verbs-deck.js'
import {draw as drawFit} from './fit-scenes.js'
import {draw as drawFlow} from './flow-scenes.js'
import {draw as drawVerb} from './verbs-scenes.js'
import {scene} from './org-scenes.js'
import {lengths,frame,titles} from './last-seat-deck.js'
import {bridge,seat,position} from './last-seat-art.js'

const svg=(size,body)=>'<svg viewBox="0 0 '+size+'">'+body+'</svg>'
const shot=(line,draw,still=false)=>({text:plainLine(line),line,draw,still})
const clip=(shots,title='',speaker=0)=>({shots,title,speaker,text:shots.map(s=>s.text).join('')})
const single=(line,draw,title='',still=false,speaker=0)=>clip([shot(line,draw,still)],title,speaker)
const lifeShot=(id,line)=>shot(line,t=>svg('480 300','<defs>'+gradients+'</defs>'+drawings[id](t)))

function starGroups(){
 const star=(line,draw,title)=>single(line,t=>svg('720 395',draw(t)),title)
 return [
  ...Object.entries(imagination).flatMap(([name,item])=>item.scenes.map(([,key,,line])=>
   [star(line,t=>sceneArt(key,t),name)])),
  ...map.map((row,i)=>{
   const pair=[star(row[4],t=>conceptArt(i,t),phrases[i])]
   const other=additions[i-firstAddition]?.other
   if(other)pair.push(star(other[2],t=>conceptArt(i,t,true),phrases[i]))
   return pair
  }),
  ...cards.map((row,i)=>[star(row[2],t=>conceptArt(Math.floor(i/3),t,false,i),phrases[Math.floor(i/3)])]),
  ...Object.entries(rehearsals).flatMap(([name,rows])=>rows.map(([key,,line])=>
   [single(line,t=>svg('360 190',rehearsalArt(key,t)),name)]))
 ]
}
function pair(left,right,focus,object){
 const person=(i,label)=>'<div class="'+(i===focus?'focus':'')+'">'+face(i)+label+'</div>'
 return '<div class="pair">'+person(0,left)+'<div>'+object+'</div>'+person(1,right)+'</div>'
}
function mission(m,k){
 const step=frame(m,k)
 const item=single(step.line,()=>m?seat(step.open,step.status)+'<div class="lanes">'+
  step.lanes.map(({state},i)=>'<span>'+(i?'B':'A')+' · '+state+'</span>').join('')+'</div>':bridge(),titles[m],true)
 if(!m)item.shots[0].mount=node=>{
  position(node,Math.max(0,k-1))
  node.getBoundingClientRect()
  position(node,k)
 }
 return item
}
// The second prompt in the contrast decks is a transfer to a different, unillustrated setting.
const contrast=(ids,lines,draw)=>ids.map(id=>[single(lines[id][0],t=>svg('360 202',draw(id,t)))])
export const programs={
 life:{name:'From Life',groups:scenes.map(({id,where})=>[clip([lifeShot(id,lifeLines[id][0])],where)])},
 stars:{name:'星図 · Stars',groups:starGroups()},
 diary:{name:'散歩日記',groups:diaries.map(({title,lines,scenes})=>
  [clip(lines.map((line,i)=>lifeShot(scenes[i],line)),title)])},
 lab:{name:'Grammar Lab · 人物',groups:deck.map(x=>[single(x.line,()=>pair(...x.people,x.actor,prop(x.id)),
  roles[x.type][0]+' · '+x.verb+'人は'+x.people[x.actor],true)])},
 talk:{name:'Grammar Lab · 会話',groups:talkScenes.map((row,i)=>row.slice(3,7).map((line,n)=>
  single(line,()=>pair('A','B',n%2,talkArt(i)),row[1],true,n%2)))},
 grammar:{name:'ことばの場面',groups:grammarScenes.flatMap(s=>[false,true].flatMap(past=>[true,false].map(explain=>{
  const turn=grammarTurn(s,past,explain)
  return [turn.question,turn.answer].map((line,n)=>single(line,()=>art(s[0],past),turn.time+' · '+(n?'答え':'質問'),true,n))
 })))},
 forms:{name:'Grammar Lab · 活用',groups:forms.map(x=>[single(x.line,()=>{
  const base=x.steps.length>1?x.steps.at(-2):x.word[0]
  return '<div class="change"><span>'+base+'</span>'+(base===x.value?'':'↓<b>'+x.value+'</b>')+'</div>'
 },x.word[0],true)])},
 fit:{name:'Fit & Match',groups:contrast(fit,fitLines,drawFit)},
 flow:{name:'Flow',groups:contrast(flow,flowLines,drawFlow)},
 verbs:{name:'Verbs',groups:contrast(verbs,verbLines,drawVerb)},
 org:{name:'組織選択',groups:orgExamples.map((line,i)=>[single(line,()=>scene(i),'',true)])},
 seat:{name:'最後の一席',groups:lengths.map((n,m)=>Array.from({length:n},(_,k)=>mission(m,k)))}
}
function shuffle(list){
 const out=list.slice()
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
export function playlist(source,random){
 const keys=source==='mix'?Object.keys(programs):[source]
 const pools=keys.map(key=>{
  const groups=programs[key].groups
  return (random?shuffle(groups):groups).map(group=>group.map((item,i)=>({
   ...item,source:key,last:i===group.length-1
  })))
 })
 const lines=[]
 // Alternate collections by scene, never in the middle of a conversation.
 for(let i=0;pools.some(p=>p[i]);i++){
  for(const pool of pools)if(pool[i])lines.push(...pool[i])
 }
 return lines
}
