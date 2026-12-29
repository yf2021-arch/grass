import {routes,suggestedStars,intentions,cardIndex,key,conceptLink,cardLink,scenesForTerm} from './life-links.js'
import {localDay,queue,record} from './life-memory.js'
import * as store from './store.js'

const $=id=>document.getElementById(id)
function el(tag,text,css){
 const node=document.createElement(tag)
 if(text)node.textContent=text
 if(css)node.className=css
 return node
}
function link(label,url){
 const a=el('a',label)
 a.href=url
 return a
}
function details(label,...items){
 const d=el('details')
 d.append(el('summary',label),...items)
 return d
}
function button(label,click,css){
 const btn=el('button',label,css)
 btn.onclick=click
 return btn
}
const line=text=>el('p',text,'muted')
function chips(...items){
 const node=el('div','','relate')
 node.append(...items)
 return node
}
const cardChip=c=>link(c.表現,cardLink(c.ID))
const dayLabel=n=>n<=0?'今天可练':n===1?'明天':n+' 天后'
export function notebook({deck,stop,resume,practice,graphic}){
 const ids=Object.keys(deck),panel=$('notebook'),content=$('pages')
 let history={},revision=0,failed=false,write=Promise.resolve()
 const due=()=>queue(history,ids,localDay())
 function refresh(){
  const n=due().length
  $('due').textContent=n?'今天再说 · '+n:'提取记录'
 }
 async function load(){
  const n=++revision
  try{
   const rows=await store.get('meta','lifeRecall1')
   if(n===revision&&!failed)history=rows||{}
  }catch{$('saveNotice').textContent='无法读取本机记录，仍可练习。'}
  refresh()
 }
 function remember(attempt){
  const day=localDay(), id=attempt.id
  const apply=row=>record(row,attempt,day)
  const n=++revision
  history[id]=apply(history[id])
  refresh()
  write=write.then(async()=>{
   try{
    const rows=await store.updateLife(id,apply)
    if(n===revision&&!failed)history=rows
   }catch{
    failed=true
    $('saveNotice').textContent='有记录未能保存，关闭页面前仍可回顾。'
   }
   refresh()
  })
 }
 function start(list){
  if(panel.open)panel.close()
  practice(list)
 }
 function stat(id){
  const r=history[id]
  if(!r)return '尚未练习'
  return [r.days+' 天中有 '+r.independent+' 天首次独立说出',r.first===r.last?'最近 · '+r.last:'当天首次 · '+r.first+'，最近 · '+r.last,dayLabel(r.due-localDay())].join(' · ')
 }
 function showHistory(){
  content.replaceChildren()
  const list=ids.filter(k=>history[k]).sort((a,b)=>history[b].day-history[a].day)
  const pending=due(), done=list.filter(id=>history[id].independent)
  const words=new Set(done.map(id=>routes[id].word))
  const transfer=[...words].filter(word=>done.filter(id=>routes[id].word===word).length>1)
  content.append(el('h3',pending.length?'今天再说 '+pending.length+' 幕':list.length?'今天没有到期的场景':'从一幅图开始'),
   line(list.length?'练过 '+list.length+' 幕 · '+done.length+' 幕曾独立说出 · '+transfer.length+' 个表达在多幕中说出':'看图说一句，揭晓后选最符合你的情况。明天回来，再试同一幕。'))
  if(pending.length)content.append(button('只看图再说 · '+Math.min(6,pending.length)+' 幕',()=>start(pending.slice(0,6)),'primary wide'))
  if(!list.length)content.append(button('试试两幕 · 数据与补贴',()=>start(['data','permit']),'primary wide'))
  content.append(details('怎么算独立说出？',
   line('按设备日期，每幕用当天第一次自评安排复习。只看图、未点提示或收起重说，且选了重点表达，就记一次独立说出。连续成功后间隔为 1、3、7、14、30 天。其他情况隔天再练。换说法也算说清了。'),
   line('只在这台设备上保存自评统计，不录音，不写入表格。清除站点数据会丢失这些记录。')))
  if(transfer.length){
   const group=details('换场景也说出过')
   for(const word of transfer)group.append(el('b',word),line(done.filter(id=>routes[id].word===word).map(id=>deck[id].where).join(' · ')))
   content.append(group)
  }
  for(const id of [...new Set([...pending,...list])]){
   const r=history[id], row=el('div','','memoryRow'), caption=el('div')
   const text=details(deck[id].topic+' · '+deck[id].where,line('共 '+r.attempts+' 次 · 读图 '+r.guide+' · 半句 '+r.hint+' · 看后重说 '+r.seen+' · 换说法 '+r.other))
   caption.append(text,line(stat(id)))
   row.append(caption,button('重说',()=>start([id])))
   content.append(row)
  }
 }
 async function showAudit(){
  content.replaceChildren(line('正在检查本机卡片…'))
  let cards
  try{cards=await store.getAll('cards')}catch{content.replaceChildren(line('无法读取卡片。请在原来的浏览器中重试。'));return}
  if(!$('audit').matches('[aria-pressed=true]'))return
  if(!cards.length){
   content.replaceChildren(el('h3','还没有本地卡片'),line('先在「今日」同步私人卡片。没有连接表格时，仍可使用全部场景和星图。'),link('打开今日 ↗','./index.html#/today'))
   return
  }
  const {unmapped,families,singles,duplicates,missing,concepts}=cardIndex(cards)
  content.replaceChildren(el('h3',cards.length+' 张卡片 · '+concepts.size+' 个概念'),line('本机快照 · '+families.size+' 个家族。只供核对，不会修改 MASTER。'))
  const free=details('未标概念的日语卡片 · '+unmapped.length)
  for(const card of unmapped){
   const row=chips(cardChip(card)),matches=scenesForTerm(card.表現)
   for(const star of new Set(suggestedStars[card.表現]?[suggestedStars[card.表現]]:matches.map(k=>routes[k].star)))row.append(link('参考 · '+star,conceptLink(star)))
   free.append(row)
  }
  const alone=details('只有一张卡的家族 · '+singles.length)
  for(const [name,[card]] of singles){
   const row=chips(line(name),cardChip(card))
   for(const id of scenesForTerm(card.表現).slice(0,3))row.append(button(deck[id].where,()=>start([id])))
   alone.append(row)
  }
  const repeated=details('表记相同，核对用法 · '+duplicates.length)
  for(const [,group] of duplicates)repeated.append(chips(...group.map(c=>link(c.表現+' · '+c.ID,cardLink(c.ID)))))
  const candidates=details('未匹配到独立卡的场景词 · '+missing.length,line('按表记比对，忽略空格、大小写及波浪号。复合词或例句可能已包含它，先试说再决定是否收录。'))
  for(const word of missing){
   const matches=ids.filter(id=>routes[id].word===word)
   candidates.append(chips(button(word+' · '+matches.length+' 幕',()=>start(matches)),link(routes[matches[0]].star,conceptLink(routes[matches[0]].star))))
  }
  content.append(free,alone,repeated,candidates)
 }
 function open(audit){
  stop()
  if(!panel.open)panel.showModal()
  $('audit').setAttribute('aria-pressed',String(audit))
  $('review').setAttribute('aria-pressed',String(!audit))
  if(audit)showAudit()
  else showHistory()
  panel.scrollTop=0
 }
 function connect(id,box){
  const {word,star,near,speak}=routes[id]
  const peers=ids.filter(other=>other!==id&&routes[other].word===word)
  const neighbours=ids.filter(other=>other!==id&&!peers.includes(other)&&near.some(t=>key(t)===key(routes[other].word)))
  const row=chips(link('星图 · '+star+' ↗',conceptLink(star)))
  if(speak.length)row.append(link('話す · '+speak.length+' 句 ↗','./index.html#/speak/life/'+id))
  box.append(row)
  if(intentions[id]){
   const choices=details('想说的是动作、条件，还是处理对象？')
   const gloss=['筛选的动作','哪些记录符合条件','逐项要求是否满足','哪些算作处理对象']
   intentions[id].forEach((term,i)=>choices.append(el('b',term),line(gloss[i])))
   box.append(choices)
  }
  if(peers.length){
   box.append(line('同一个表达 · 换一幕试试'))
   const cards=el('div','','siblings')
   for(const other of peers){
    const btn=button('',()=>start([other]))
    btn.innerHTML=graphic(other)
    btn.append(el('small',deck[other].where))
    cards.append(btn)
   }
   box.append(cards)
  }
  if(neighbours.length){
   const group=chips()
   for(const other of neighbours.slice(0,4))group.append(button(deck[other].topic,()=>start([other])))
   box.append(line('相关说法'),group)
  }
  const more=details('我的卡片与记录')
  more.ontoggle=async()=>{
   if(!more.open)return
   more.replaceChildren(more.firstChild,line(stat(id)))
   let index
   try{index=cardIndex(await store.getAll('cards'))}catch{more.append(line('无法读取本地卡片。'));return}
   if(!more.open||!more.isConnected)return
   const related=chips(),seen=new Set()
   for(const term of [word,...near])for(const c of index.words.get(key(term))||[]){
    if(!seen.has(c.ID))related.append(cardChip(c))
    seen.add(c.ID)
   }
   if(!index.words.has(key(word)))more.append(line(index.words.size?'本地没有同名卡片 · '+word:'还没同步卡片，可以先看星图。'))
   more.append(related,button('查看词库体检',()=>open(true),'quiet'))
  }
  box.append(more)
 }
 $('due').onclick=()=>open(false)
 $('health').onclick=()=>open(true)
 $('review').onclick=()=>open(false)
 $('audit').onclick=()=>open(true)
 panel.onclose=resume
 load().then(()=>{if(location.hash==='#audit')open(true);if(location.hash==='#review')open(false)})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)write.then(load).then(()=>{
  if(panel.open&&$('review').matches('[aria-pressed=true]'))showHistory()
 })})
 return {remember,connect}
}
