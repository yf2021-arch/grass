import {viewpoints,directionDay,directionWork} from './life-direction.js'
import {drawings} from './life-scenes.js'
import {treeCases,treeState,treeExperiment} from './life-tree.js'
import { lifeLines, stanceLines, plainLine } from './essence-lessons.js?v=1.50.0'

export const intentions={
 discuss:['探讨可能性','规则还没定。把“三条都会显示”作为一种可能性，请同事一起想。','给对方留下讨论余地。语气仍有倾向，但没有宣称已经确定。'],
 open:['开放提问','还没有候选答案。请对方说明预期的行为。','不先给出数字。若是在商量今后怎么做，可问「この場合、どうしましょうか」。'],
 design:['问原设计','想知道最初设计的是不是三条全显示。','「想定」问原先的设想。这里没有要求对方把程序改成这样。'],
 check:['确认理解','你把刚才听到的说明理解为三条全显示，想再核实。','说「という認識でよろしいでしょうか」是让对方校对你的理解。'],
 infer:['按理推算','规格写着无条件返回全部，三条数据都可见。还没执行，推算会有几条。','「はず」表示从依据推得的结果。若想留出核实的余地，可以接「～はずですが、念のため確認します」。'],
 verify:['核对推断','你有规格依据，想把推算结果交给同事核实。','「仕様どおりなら」限定前提。「はずですが」说出推算，再问对方你的理解是否正确。这里没有提出修改要求。'],
 soft:['一起商量','有依据，但想听听同事是否也这样判断。','「はず」保留了依据和预判。「と思うのですが」把话递给对方。如果连规则都不清楚，先问原设计。'],
 spec:['说明规格','规格已确认。向同事说明一般规则，不限于这三条测试数据。','「仕様上」交代来源。「～すると」自然地连接操作和系统反应。'],
 compare:['报告差异','已执行测试。用例写三条，实际只有两条。','「期待結果」是测试的核对基准。「実際には」后面只报观察到的事实。']
}

// Use real JS values. A missing property and a present property can read identically.
export const examples=[
 ['空字符串',{name:''},'普通文本框没填时，input.value 是长度为 0 的字符串。'],
 ['两个空格',{name:'  '},'长度是 2。是否按未输入处理由规格决定。'],
 ['全角空格',{name:'　'},'一个全角空格，长度是 1。trim() 后长度为 0。'],
 ['null',{name:null},'有 name 键，值明确为 null。'],
 ['无此键',{},'这个对象没有 name。读取它得到 undefined。'],
 ['undefined',{name:undefined},'这个 JS 对象有 name，值是 undefined。转为 JSON 时这个属性会被省略。'],
 ['数字 0',{name:0},'数值 0 可以是有效数量。它与字符串 "0" 不同。'],
 ['false',{name:false},'布尔值 false 可以表示关闭，和没有设置是两回事。'],
 ['字符 0',{name:'0'},'用户在普通文本框中输入 0，读到的是一个字符。']
]
export const checks=[
 ['v === ""',v=>v===''],
 ['v === null',v=>v===null],
 ['v === undefined',v=>v===undefined],
 ['typeof v === "string" && v.trim() === ""',v=>typeof v==='string'&&v.trim()===''],
 ['!v',v=>!v]
]
export function evaluate(obj){
 const v=obj.name
 return {own:Object.hasOwn(obj,'name'),display:typeof v==='string'?JSON.stringify(v):String(v),
  length:typeof v==='string'?v.length:null,results:checks.map(([,check])=>check(v))}
}

const directionScenes=[...directionDay,...directionWork]
const option=(id,label,on)=>`<button data-option="${id}" aria-pressed="${on}">${label}</button>`
const marked=s=>s.replace(/【(.+?)】/g,'<mark>$1</mark>')
export function setupLab(dialog,stop,listen){
 let mode,key,variant
 function showView(){
  const group=viewpoints[key]
  const id=group.options[variant][1]
  const scene=directionScenes.find(d=>d.id===id)
  const target=dialog.querySelector('#experiment')
  target.innerHTML=`<p class="muted">${group.cue}</p>
   <div class="viewOptions" role="group" aria-label="切换情境">${group.options.map(([title],i)=>`<button data-view="${i}" aria-pressed="${i===variant}">${title}</button>`).join('')}</div>
   <svg viewBox="0 0 480 300" width="100%" role="img" aria-label="${scene.description}">${drawings[id](1)}</svg>
   <details><summary>说完再看日语</summary><p class="jp" lang="ja">${marked(lifeLines[id][0])}</p>
   <p class="explain">${scene.note}</p><button class="quiet" data-listen>▶ Listen</button><span role="status" class="muted"></span></details>`
  target.querySelector('details').addEventListener('toggle',e=>{if(!e.target.open)stop()})
 }


 function render(){
  const spec=mode==='spec'
  const tree=mode==='tree'
  const view=mode==='direction'
  const title=view?'换个视角说一句':tree?'树上的节点':spec?'同一操作，换个说法':'看着空，值是什么？'
  const choices=view?viewpoints.map(({name},i)=>[String(i),name]):tree?treeCases.map(([label],i)=>[String(i),label]):spec?Object.entries(intentions).map(([k,[label]])=>[k,label]):examples.map(([label],i)=>[String(i),label])
  dialog.innerHTML=`<div class="row"><h2 id="labTitle">${title}</h2><button class="quiet" data-close>回到看图</button></div>
  ${view?'':tree?'<p class="muted">切换虚构示例，比较画面和数据里的孩子数。</p>':spec?'<p class="muted">三条申请 · 不设条件 · 点搜索</p>':'<p class="muted">切换示例，观察同一段判断的结果。</p>'}
  <div class="labOptions" role="group" aria-label="${title}">${choices.map(([k,label])=>option(k,label,key===k)).join('')}</div>
  <div id="experiment" aria-live="polite"></div>`
  update()
 }
 function update(){
  stop()
  for(const b of dialog.querySelectorAll('[data-option]'))b.setAttribute('aria-pressed',String(key===b.dataset.option))
  const target=dialog.querySelector('#experiment')
  if(mode==='direction')return showView()
  if(mode==='tree'){
   target.innerHTML=treeExperiment(key)
   target.querySelector('details').addEventListener('toggle',e=>{if(!e.target.open)stop()})
  }else if(mode==='spec'){
   const [,cue,note]=intentions[key]
   target.innerHTML=`<p class="hint guide">${cue}</p>
   <details><summary>先说一句，再看日语</summary><p class="jp" lang="ja">${marked(stanceLines[key])}</p>
   <p class="explain">${note}</p><button class="quiet" data-listen>▶ Listen</button><span class="muted" role="status"></span></details>
   <p class="muted">测试时说「期待結果」，问原先的设想用「想定」。转述客户要求时才说「お客様からのご要望」。</p>`
   target.querySelector('details').addEventListener('toggle',e=>{if(!e.target.open)stop()})
  }else{
   const [,obj,note]=examples[Number(key)]
   const {own,display,length,results}=evaluate(obj)
   target.innerHTML=`<div class="valueBox"><code>v = obj.name → ${display}</code>
   <p>自有属性 name　${own?'有':'无'}${length===null?'':'　·　长度 '+length}</p></div>
   <p class="explain">${note}</p>
   <table><caption>JavaScript 实际判断结果</caption><tbody>${checks.map(([test],i)=>`<tr><th scope="row"><code>${test.replaceAll('&','&amp;')}</code></th><td>${results[i]}</td></tr>`).join('')}</tbody></table>
   <details><summary>空怎么读？数据库怎么查？</summary>
   <p lang="ja">空（から）・空っぽ（からっぽ）<br>空欄（くうらん）・空白（くうはく）<br>空文字列（からもじれつ）・未入力（みにゅうりょく）</p>
   <p class="explain">普通文本框的 .value 是字符串。这里同时演示了 JS 对象中的其他值。Oracle 的 VARCHAR2 空字符串按 NULL 处理。查空值用 <code>WHERE note IS NULL</code>，一个空格不会命中。</p></details>`
  }
 }
 dialog.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-close'))return dialog.close()
  if(b.dataset.view!==undefined){
   variant=Number(b.dataset.view)
   update()
   dialog.querySelector('[data-view="'+variant+'"]').focus({preventScroll:true})
   return
  }
  if(b.hasAttribute('data-listen')){
   const line=mode==='direction'?lifeLines[viewpoints[key].options[variant][1]][0]:mode==='tree'?treeState(key).ja:stanceLines[key]
   return listen(b,dialog.querySelector('[role=status]'),plainLine(line))
  }
  if(b.dataset.option!==undefined){key=b.dataset.option;variant=0;update()}
 })
 dialog.addEventListener('close',stop)
 return kind=>{
  mode=kind==='check'?'direction':kind
  variant=0
  key=kind==='spec'?'infer':kind==='check'?'2':'0'
  render()
  dialog.showModal()
  dialog.scrollTop=0
 }
}
