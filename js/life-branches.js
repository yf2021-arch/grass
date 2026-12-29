// Each pair changes the subject or the point of view.
export const branchScenes=[
 ['riverFork','河口 · 06:40','枝分かれする','えだわかれする','Follow the two leaves downstream.','两片叶子一起出发，怎么到了不同的地方？','一条河在小岛前分成两股，两片落叶分别漂向左右。','「川がここで二つに…」','说出像树枝一样分开的形状。主语是川，用「二つに」说分成几股。','日常说「分かれる」也够了。视线顺着水流往下走。'],
 ['statusRoute','処理フロー · 承認','分岐する','ぶんきする','What determines which step runs next?','同样按下提交，为什么下一步不同？','已批准和未批准的申请在同一判断点走向发送和等待。','「承認状況によって…」','「処理が分岐する」描述流程本身。说明设计时也可以说「処理を分ける」。','说给业务同事听，直接说两种结果往往更清楚。'],
 ['traceUp','組織図 · 上へ','たどる','たどる','Start at E. How do you find its division?','手里只有 E 部，怎样找到它所属的事业部？','从 E 部沿连线向上经过 B 本部，最后到达 A 事业部。','「E部から親を一つずつ…」','沿着已有的联系一步步找，用「親をたどる」。往上这个方向由「親」给出。','强调逆着层级往上查，也可以用「さかのぼる」。'],
 ['traceDown','組織図 · 下へ','たどる','たどる','Which path from A ends at E?','从 A 事业部出发，请带新人找到 E 部。','从 A 事业部沿 B 本部这条路径向下，在 D、E 两个部里走到 E 部。','「A事業部から、B本部を経由して…」','「たどる」也能向下走。这次只走通往 E 的路径，不遍历其他分支。','「直下」只算紧挨着的下一层。E 在 B 的正下方，在 A 的下两层。'],
 ['spinOff','デザイン室 · 派生','派生する','はせいする','Where did the two new designs come from?','两个新设计都从哪一版发展而来？','原来的蓝色水杯保留着，旁边出现带把手和带盖子的两种新款。','「元のデザインから…」','「AからBが派生する」重在 B 的来源，原型 A 依然存在。','「もとにして作る」把视角移到设计者的动作。'],
 ['prune','果樹園 · 手入れ','切り落とす','きりおとす','What happened to the dry branch?','告诉朋友园丁刚刚把哪一枝剪掉了。','剪刀合拢，右边的枯枝落在草上，左边的绿枝留在树上。','「枯れた枝を…」','「切り落とす」把剪断后脱离的结果也说出来了。','「剪定する」指为了树木生长或形状而修剪，未必只剪掉这一枝。']
].map(([id,where,topic,reading,en,zh,description,hint,note,contrast])=>({id,where,topic,reading,en,zh,description,hint,note,contrast}))

export const branchPairs=[
 {ids:['riverFork','statusRoute'],title:'看形状，还是看判断条件？',labels:['川が枝分かれする','処理が分岐する'],text:'河流强调一分为二的形状，流程强调决定下一步的条件。两者也都可以用「分かれる」来讲。'},
 {ids:['traceUp','traceDown'],title:'同一条路径，倒过来怎么说？',labels:['親をたどる','下へたどる'],text:'「たどる」只说沿线找。起点、终点和方向由句子里的其他词来补。'},
 {ids:['spinOff','prune'],title:'从原型长出来，还是从树上剪下去？',labels:['原型から派生する','枝を切り落とす'],text:'前者说明由来，后者说明动作及其结果。可以再试一句「この機能は既存の機能から派生しました」。'}
]

export function branchArt({R,C,P,T,G,turn,leaf,ease,stroke,oval,ink,jade,blue,mint,orange,gold,paper,foam}){
 const box=(x,y,w,text,bg=ink)=>R(x-w/2,y-22,w,44,bg,14)+T(x,y+7,text,paper,19)
 const meadow=R(0,0,480,300,'#daeee2')+C(386,52,31,'#fff2bf')+P('M0 167Q115 68 268 159T480 121V300H0Z','#accbad')+P('M0 211Q139 138 286 203T480 184V300H0Z','#84b398')
 function riverFork(t){
  const y=18+246*ease(t), delta=148*ease(y,88,258)
  const water='M239 -10Q230 65 240 98C240 171 91 170 91 314M240 98C240 171 389 170 389 314'
  return meadow+stroke(water,'#ece6c0',98)+stroke(water,'#48989e',84)+
   [-1,1].map(d=>G(240,0,
    stroke('M'+d*26+' 9Q'+d*18+' 53 '+d*28+' 96Q'+d*28+' 122 '+d*75+' 148','#afe2d8',3)+
    G(d*(delta+11),y,oval(0,6,19,7,'#337c83')+leaf(0,13,16*d,.72,d===1?gold:'#f58c53'))+
    G(d*139,212,stroke('M-10 -8L0 4 10 -8',paper,4))+
    G(d*64,235,oval(0,0,25,9,'#57876b')+leaf(0,0,d*37,.85)+leaf(0,0,-d*12,.6,'#458454')))).join('')+
   oval(65,68,42,14,'#90b39a')+C(63,46,32,jade)+C(86,54,19,'#598d68')
 }
 function statusRoute(t){
  return R(0,0,480,300,foam)+box(240,39,120,'申請')+stroke('M240 62V91',ink)+
   [-1,1].map((s,i)=>{
    const k=ease(t,i*.38,.58+i*.38),x=240+s*125
    return stroke('M240 110Q'+x+' 110 '+x+' 215',i?orange:jade,4)+
     C(240+s*125*(2*k-k*k),110+105*k*k,10,i?orange:jade)+
     T(x+s*49,177,i?'未承認':'承認済み',ink,18)+box(x,242,162,i?'保留':'送信',i?orange:jade)
   }).join('')+P('M240 63L323 110 240 157 157 110Z',ink)+T(240,117,'承認済み？',paper,17)
 }
 const trace=up=>t=>{
  const nodes=[[236,44,'A 事業部'],[147,148,'B 本部'],[353,148,'C 本部'],[74,251,'D 部'],[229,251,'E 部']]
  const path=up?[4,1,0]:[0,1,4], k=ease(t)*2
  return R(0,0,480,300,ink)+[[0,2],[1,3],[0,1],[1,4]].map(([a,b])=>{
   const [x,y]=nodes[a],[u,v]=nodes[b]
   const d='M'+x+' '+y+'C'+x+' '+(y+64)+' '+u+' '+(v-64)+' '+u+' '+v
   const n=path.indexOf(up?b:a),pass=path.includes(b)&&n>=0?Math.min(1,Math.max(0,k-n)):0
   return stroke(d,'#62868a',4)+(pass===1?stroke(d,gold,6):pass?'<path d="'+d+'" pathLength="1" stroke="'+gold+'" stroke-width="6" fill="none" stroke-dasharray="'+pass+' 1" stroke-dashoffset="'+(up?pass-1:0)+'"/>':'')+
    (pass>.5?turn((x+u)/2,(y+v)/2,Math.atan2(v-y-64,u-x)*180/Math.PI+(up?180:0),P('M10 0L-8 -9 -8 9Z',gold)):'')
  }).join('')+nodes.map(([x,y,s],i)=>{
   const n=path.indexOf(i),on=n>=0&&k>=n
   return R(x-60,y-22,120,44,on?gold:'#375b63',14)+T(x,y+7,s,on?ink:paper,19)
  }).join('')+box(374,251,145,up?'E → A  ↑':'A → E  ↓',jade)
 }
 function spinOff(t){
  const cup=(x,y,i)=>G(x,y,(i===1?stroke('M30 -14C72 -24 68 24 32 19',blue,9):'')+
   P('M-36 -31H36L29 33Q0 44 -29 33Z',blue)+oval(0,-31,36,7,ink)+
   stroke('M-32 -17Q0 -9 32 -17',gold,5)+P('M0 -6L10 9 0 24 -10 9Z',paper)+
   (i===2?R(-42,-41,84,15,jade,7)+R(-16,-50,32,13,jade,6):''))
  return R(0,0,480,300,'#f4e7cf')+cup(98,144,0)+T(98,219,'原型',ink,20)+
   [0,1].map(i=>{const y=82+i*145,k=ease(t,i*.35,.63+i*.35)
    return G(0,0,stroke('M155 145C240 145 212 '+y+' 290 '+y,jade,4)+stroke('M278 '+(y-10)+'l13 10 -13 10',jade,4)+cup(340+23*k,y,i+1),.18+.82*k)
   }).join('')
 }
 function prune(t){
  const fall=ease(t,.4,.97),angle=27*(1-ease(t,.18,.4))
  return meadow+oval(173,267,86,11,'#679774')+
   stroke('M164 265Q195 186 161 89L98 50M183 148L246 121','#775341',21)+
   stroke('M170 113L210 61M152 85L82 113','#775341',11)+
   [[95,55],[69,102],[141,79],[210,58],[166,45]].map(([x,y],i)=>C(x,y,32+i*2,i%2?jade:'#55965c')+leaf(x,y+16,35,.62,mint)).join('')+
   turn(257+39*fall,116+143*fall,16*fall,stroke('M0 0L74 -25 116 -77M73 -25L148 -37M41 -15L61 -61','#81553c',10)+leaf(147,-36,70,.59,'#b5783f'))+
   G(252,122-59*fall,[-1,1].map(d=>turn(0,0,-23+d*angle,stroke('M0 -57V40','#38545c',7)+oval(0,41,12,18,orange)+oval(0,41,6,10,paper))).join('')+C(0,0,6,gold),1-fall*.78)
 }
 return {riverFork,statusRoute,traceUp:trace(true),traceDown:trace(false),spinOff,prune}
}
