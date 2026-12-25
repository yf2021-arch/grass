
const $=id=>document.getElementById(id),data=[
['Scope','限定','Keep the claim inside the boundary.','あくまで','JP-0113','The red line encloses what the speaker commits to. Anything stronger stays outside.','Compare 〜限りでは (JP-0252). ログを見た限りでは limits the evidence. あくまで仮説です limits the status of the claim. Here we practice the restrictive sense. あくまで貫く expresses persistence.'],
['Condition','状態の持続','While this holds, so does that.','〜うちは','JP-0255','The light marks the span of a continuing state. Outside it, the statement makes no promise.','Compare 〜限り (JP-0252). うちは highlights the time a state lasts. 限り can emphasize a requirement. うちに places an action within a window.'],
['Dependence','条件への対応','Change the input. Adjust the choice.','〜に応じて決める','JP-0333','The blue thread links a changing input to a choice. Follow it from left to right.','Compare 〜うちは. A condition can keep something true over time, or guide what you choose. に応じて highlights how you adapt the choice.']]
const cards=[
['Release','April 12 is a candidate. Nobody has promised it.','4月12日は【あくまで】候補日です。','The boundary separates a proposal from a commitment.'],
['Opinion','One colleague speaks for herself.','これは【あくまで】私個人の意見です。','The opinion belongs to one person. The team may disagree.'],
['Cost','The customer sees an estimate. The final bill may change.','この金額は【あくまで】概算です。','The number stays the same. Its status is limited.'],
['Lamp','As long as the lamp is on, I can read here.','ランプがついている【うちは】、ここで本が読めます。','The light defines the period when reading is possible.'],
['Tea','While the tea is hot, steam rises.','お茶が熱い【うちは】、湯気が立ちます。','The steam lasts through the hot period. Compare 熱いうちに飲む, to drink it while it’s hot.'],
['Access','While my pass is valid, I can enter the building.','入館証が有効な【うちは】、このビルに入れます。','The pass creates a window of access.'],
['Rain','Choose a canopy size to suit the rain.','雨の強さ【に応じて】、傘の大きさを【決めます】。','More rain leads to a larger canopy in this example.'],
['Room','Pick a room to fit the group.','参加人数【に応じて】、会場の広さを【決めます】。','The number of people guides the choice of room.'],
['Batch','Select a processing method based on record count.','データ件数【に応じて】、処理方法を【決めます】。','These processing choices illustrate a dependency. They are not performance recommendations.']]
const tests=[
['You’re sharing a possible cause in a bug review. Make clear it is only a hypothesis.','これは【あくまで】仮説です。'],
['You give a sample implementation. Avoid implying that everyone must follow it.','これは【あくまで】実装例の一つです。'],
['As long as human judgment is needed, you’ll do the final check yourself.','人の判断が必要な【うちは】、最後の確認は自分でします。'],
['Tell the team to hold off on retrying while the cause remains unknown.','原因が分からない【うちは】、再実行は控えましょう。'],
['Decide the order of fixes according to the impact of each bug.','不具合の影響度【に応じて】、対応の順番を【決めます】。'],
['Choose the length of a lesson to suit the learner’s concentration.','学習者の集中力【に応じて】、授業の長さを【決めます】。']]
const ink='#304b44',red='#b45131',gold='#dfaa50',blue='#41768b',pale='#d8e2db',paper='#fffdf7'
const C=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',R=(x,y,w,h,c,r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',P=(d,c,w=3,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linecap="round"/>',T=(x,y,t,c=ink,n=23)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" font-family="Georgia,serif">'+t+'</text>',N=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join(''),G=(s,a)=>'<g opacity="'+a+'">'+s+'</g>'
const base="<defs>\n<linearGradient id=\"glaze\"><stop stop-color=\"#777e76\"/><stop offset=\".14\" stop-color=\"#a7ada0\"/><stop offset=\".39\" stop-color=\"#d5d7cb\"/><stop offset=\".68\" stop-color=\"#b7beb2\"/><stop offset=\"1\" stop-color=\"#68776f\"/></linearGradient>\n<linearGradient id=\"tea\" x2=\".2\" y2=\"1\"><stop stop-color=\"#834729\"/><stop offset=\"1\" stop-color=\"#d89741\"/></linearGradient>\n<linearGradient id=\"mist\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f8f6ef\"/><stop offset=\".55\" stop-color=\"#f8f6ef\" stop-opacity=\".07\"/><stop offset=\"1\" stop-color=\"#f8f6ef\"/></linearGradient>\n<radialGradient id=\"shadow\"><stop stop-color=\"#28332d\" stop-opacity=\".26\"/><stop offset=\"1\" stop-color=\"#28332d\" stop-opacity=\"0\"/></radialGradient>\n<clipPath id=\"window\"><circle cx=\"360\" cy=\"171\" r=\"155\"/></clipPath>\n<clipPath id=\"clay\"><path d=\"M245 236 Q250 325 304 339 Q360 352 416 339 Q470 325 475 236Z\"/></clipPath>\n<filter id=\"soft\"><feGaussianBlur stdDeviation=\"3\"/></filter>\n</defs><defs><radialGradient id=\"lit\"><stop stop-color=\"#ffda8f\"/><stop offset=\"1\" stop-color=\"#ffd593\" stop-opacity=\"0\"/></radialGradient></defs>",lamp="<g id=\"lamp\">\n<circle cx=\"360\" cy=\"194\" r=\"183\" fill=\"#344347\"/>\n<g id=\"glow\"><circle cx=\"353\" cy=\"213\" r=\"174\" fill=\"url(#lit)\"/></g>\n<g fill=\"#223333\"><path d=\"M283 231L278 117H268L293 86H347L372 117H362L357 231Z\"/><rect x=\"272\" y=\"228\" width=\"97\" height=\"10\" rx=\"4\"/></g>\n<path d=\"M303 85C289 44 351 44 337 85\" fill=\"none\" stroke=\"#223333\" stroke-width=\"5\"/>\n<path id=\"glass\" fill=\"#ffd388\" d=\"M287 124H353L348 220H292Z\"/>\n<path id=\"flame\" fill=\"#fffad4\" d=\"M320 212Q299 209 322 162Q344 209 320 212\"/>\n<path d=\"M287 147H353M290 199H350M320 122V221\" stroke=\"#283636\" stroke-width=\"3\" opacity=\".6\"/>\n<g transform=\"translate(0 10)\"><path d=\"M278 294L310 240Q355 227 398 251Q430 229 477 241L510 295Q450 289 398 312Q344 288 278 294\" fill=\"#242f33\"/>\n<path id=\"page\" d=\"M278 286L310 235Q355 222 398 246Q430 224 477 236L510 287Q450 280 398 304Q344 280 278 286\" fill=\"#f4e6c4\"/>\n<path d=\"M398 246V304\" stroke=\"#6e6755\"/>\n<g id=\"ink\" stroke=\"#887857\" fill=\"none\" stroke-width=\"3\"><path d=\"M315 246Q353 239 385 256M310 258Q350 251 385 268M303 270Q350 263 380 279M411 255Q446 240 473 246M411 267Q443 254 481 258M411 279Q440 267 462 269\"/></g></g></g>\n",tea="<g id=\"mountains\" clip-path=\"url(#window)\">\n<rect width=\"720\" height=\"360\" fill=\"#eaeae1\"/>\n<circle cx=\"444\" cy=\"98\" r=\"23\" fill=\"#e2caaf\"/>\n<path fill=\"#c9d0c8\" d=\"M160 196L229 132 262 141 316 91 340 98 361 82 455 160 514 128 562 170V330H160Z\"/>\n<path fill=\"#a7b6ad\" d=\"M177 118Q217 115 289 173L332 160 383 175 460 138 545 185V330H177Z\"/>\n<path fill=\"#788e85\" d=\"M190 235Q238 160 340 202Q412 212 533 159V350H190Z\"/>\n<rect width=\"720\" height=\"340\" fill=\"url(#mist)\"/></g>\n<ellipse cx=\"370\" cy=\"351\" rx=\"248\" ry=\"23\" fill=\"url(#shadow)\"/>\n<g id=\"cup\"><ellipse cx=\"360\" cy=\"349\" rx=\"66\" ry=\"7\" fill=\"#43504a\" opacity=\".4\"/>\n<rect x=\"308\" y=\"330\" width=\"104\" height=\"21\" rx=\"8\" fill=\"#66746a\"/>\n<g clip-path=\"url(#clay)\"><rect x=\"240\" y=\"225\" width=\"240\" height=\"128\" fill=\"url(#glaze)\"/>\n<g id=\"grain\" fill=\"#383a2b\" opacity=\".25\"></g>\n<path d=\"M235 248Q335 285 481 250 M240 252Q335 289 481 254 M240 301Q340 335 474 300\" fill=\"none\" stroke=\"#fff\" opacity=\".19\"/>\n<path visibility=\"hidden\" d=\"M238 248Q351 285 482 248\" stroke=\"#a24a27\" fill=\"none\"/>\n</g>\n<ellipse cx=\"360\" cy=\"236\" rx=\"115\" ry=\"19\" fill=\"#e4e4d5\" stroke=\"#839084\"/>\n<ellipse cx=\"360\" cy=\"236\" rx=\"108\" ry=\"15\" fill=\"#778176\"/>\n<g id=\"drink\"><ellipse cx=\"360\" cy=\"239\" rx=\"105\" ry=\"12\" fill=\"url(#tea)\"/><path d=\"M278 239Q297 244 337 245\" fill=\"none\" stroke=\"#fff4cd\" stroke-width=\"2\"/></g></g>\n"
function art(j,e,u){
let z=Math.floor(j/3),s='',q=Math.min(2,Math.floor(3*u)),a=1-u
if(z===0){
let h=e?['Claim','Assumption']:[['Candidate','Promise'],['My view','Team policy'],['Estimate','Final bill']][j]
let x=252,y=175
s=P('M118 175H602','#d1d5c9',1)+G(C(495,y,84,'#e8e8de')+(e?C(495,y,19,'#81918a'):j===1?N(3,k=>C(456+39*k,152,12,ink)+R(441+39*k,169,30,42,ink)):T(495,187,['✓','','¥80,000'][j],ink,31)),1-.74*u)
s+=C(x,y,96,paper)+(e?C(x,y,24,red):j===0?R(188,123,128,101,pale)+R(188,123,128,20,ink)+T(x,198,'Apr 12',ink,32):j===1?C(x,150,22,ink)+P('M207 219 Q208 178 252 178T297 219Z',ink,1,ink):R(178,126,148,98,'#efede1')+T(x,186,'¥80,000',ink,29))
s+='<ellipse cx="'+(360-108*u)+'" cy="175" rx="'+(266-149*u)+'" ry="119" fill="none" stroke="'+red+'" stroke-width="4"/>'+T(x,340,h[0],red,26)+T(495,340,h[1],'#74847f',25)
}else if(z===1){
const light=1-u*u*(3-2*u),blend=(d,h)=>'rgb('+d.map((v,k)=>Math.round(v+(h[k]-v)*light)).join(',')+')'
if(e)s=C(360,190,164,'#354448')+G(C(360,190,163,'url(#lit)'),light)+G(T(360,201,'Possible',ink,34),light)+G(T(360,201,'?',paper,34),1-light)
else if(j===3)s=lamp.replace('id="glow"','opacity="'+light+'"').replace('#ffd388',blend([70,82,78],[255,211,136])).replace('id="flame"','opacity="'+light+'"').replace('#f4e6c4',blend([64,78,79],[244,230,196])).replace('id="ink"','opacity="'+light+'"').replace('<g id="ink"',G('<ellipse cx="389" cy="258" rx="119" ry="49" fill="url(#lit)"/>',light*.48)+'<g id="ink"')
else if(j===4)s=tea+G(P('M353 227 Q306 176 355 138 T350 '+(50+u*105),'white',8)+P('M380 227 Q408 180 374 149 T386 '+(94+u*81),'white',4),a)
else s=C(360,190,167,'#dce2d8')+R(350,71,121,222,ink)+R(364,86,93,207,'#596a65')+G(R(364,86,93,207,'#ffe1a4')+P('M364 293H457L510 346H292Z','none',0,'#f6d48d'),a)+R(203,151,128,87,paper)+C(235,184,12,ink)+R(217,199,36,20,ink)+R(265,180,48,5,pale)+R(265,196,34,5,pale)+C(309,220,8,blend([145,155,148],[223,170,80]))
}else{
let r=64+q*30
s=C(192,182,102,'#e6ece8')+P('M267 181 C339 '+(95+u*155)+' 385 '+(270-u*160)+' 459 181',blue,4)+C(268,181,7,blue)+C(460,181,7,blue)
if(e)s+=N(q+1,k=>C(161+k*30,183,11,blue))+C(530,182,30+25*q,blue)
else if(j===6)s+=C(160,138,25,'#8ca4aa')+C(194,121,36,'#8ca4aa')+R(137,134,112,27,'#8ca4aa',14)+N(4+q*6,k=>P('M'+(152+k*23%95)+' '+(170+(k*31+u*125)%62)+'l-5 13',blue,3))+P('M531 134V241q0 26 21 10',ink,6)+P('M'+(531-r)+' 170q'+r+' -'+(105+q*22)+' '+2*r+' 0Z',ink,2,'#708f81')
else if(j===7)s+=N(2+q*2,k=>C(148+39*(k%3),143+55*Math.floor(k/3),11,ink)+R(133+39*(k%3),157+55*Math.floor(k/3),30,25,ink))+R(531-r/1.65,182-r/1.65,r*1.21,r*1.21,ink)+R(537-r/1.65,188-r/1.65,r*1.21-12,r*1.21-12,paper)+N(2+q*2,k=>C(514+k%2*34,182-15*q+30*Math.floor(k/2),10,blue))
else s+=N(3+q*3,k=>R(148,237-k*14,88,10,blue))+R(463,127,155,108,ink)+T(540,191,['Single','Batch','Split batch'][q],paper,23)
s+=T(192,333,e?'Input':['Rainfall','Group size','Records'][j-6],blue,26)+T(531,333,e?'Choice':['Canopy','Room','Method'][j-6],ink,26)}
return base+s}
// Abstract cues use normalized time. They never interpret text from stored cards as markup.
function diagram(key,u){
 const x=160+400*u, y=295-200*u, a=1-u
 const dot=(x,y,r=17,col=ink)=>C(x,y,r,col)
 const trail=(x1,y1,x2,y2,col=pale,w=5)=>P('M'+x1+' '+y1+'L'+x2+' '+y2,col,w)
 const rail=trail(132,198,588,198)
 const mark=trail(360,74,360,318,red,4)
 const group=(n,fn)=>N(n,i=>fn(i,i-(n-1)/2))
 const tile=(x,y,color=blue)=>R(x-27,y-27,54,54,color)
 const node=(x,y,label)=>C(x,y,46,pale)+T(x,y+9,label,ink,28)
 const fade=(s)=>G(s,Math.max(0,Math.min(1,u*3-1)))
 switch(key){
 case '境界・基準':return rail+mark+dot(x,198,26,x<360?ink:red)
 case '可能性・予測':return trail(150,198,300,198)+group(3,(i,d)=>trail(300,198,545,198+d*102,i===0?blue:pale)+dot(545,198+d*102,16,i===0?blue:pale))+dot(x,198-Math.max(0,x-300)*.41)
 case '焦点':return group(5,(i,d)=>G(dot(360+95*d,198,26,i===2?red:ink),d?1-.91*u:1))
 case '対比・並存':return trail(156,160,564,160)+trail(156,248,564,248)+dot(x,160,23,blue)+dot(720-x,248,23,red)
 case '移転・継承':return node(156,248,'A')+node(564,248,'B')+R(x-12,155-88*Math.sin(Math.PI*u),24,68,red)
 case '集約':return group(6,(i,d)=>R(352+d*(19+58*a),116+a*45*Math.sin(i*5),16,164,ink))+G(R(293,189,134,19,red),u**4)
 case '分離・区別':return group(3,(i,d)=>R(310+d*(100+56*u),125,100,146,[ink,blue,gold][i],4))
 case '選別':return N(24,i=>G(dot(220+i%6*56,113+Math.floor(i/6)*56,15,i%5?ink:red),i%5?1-u:1))
 case '位置・配置':return R(187,110,230,74,ink)+R(252+170*u,198,230,74,gold)+trail(417,84,417,303,red,2)
 case '結果・影響':return R(183,120,275,150,ink)+N(5,i=>dot(225+i*48+(i===4?145*u:0),196+(i===4?100*u*u:0),19,gold))
 case '言い直し':return node(220,190,'A')+trail(172,226,172+96*Math.min(1,u*2),226-73*Math.min(1,u*2),red)+fade(T(360,202,'→',ink,40)+node(500,190,'B'))
 case '感覚・印象':return N(3,i=>{let r=12+125*u-i*26;return r>0?G('<circle cx="360" cy="198" r="'+r+'" fill="none" stroke="'+blue+'" stroke-width="6"/>',1-.85*u+i*.1):''})
 case '数量・程度':return R(145,172,430,52,pale)+R(145,172,40+390*u,52,blue)
 case '時間・順序':return rail+mark+group(3,(i,d)=>node(360+d*165,195,String(i+1)))+dot(x,273,12,red)
 case 'つながり':return dot(190,190,31)+dot(530,190,31)+P('M220 190Q360 '+(420-230*u)+' 500 190',blue,5)
 case '一致・照合':return N(4,i=>tile(225+90*i,130)+G(tile(225+90*i+(i===2?24*u:0),265-135*u,i===2?red:blue),.75))
 case '移動・経路':return P('M160 275Q360 -62 560 275',pale,8)+dot(x,275-674*u*a,23)
 case '接触・力':return dot(175+Math.min(u,.5)*290,198,40)+dot(400+Math.max(0,u-.5)*290,198,40,blue)
 case '状態変化':return R(255,93,210,210,u<.5?blue:ink,105*u)
 case '構造・役割':return group(3,(i,d)=>R(301+d*62*a,172+d*(56+41*a),118,52,[ink,blue,gold][i]))
 case '条件・前提':return mark+rail+dot(Math.min(x,326)+Math.max(0,u-.65)*600,198,20,blue)+G(R(350,160,20,76,'#f8f6ef',0),u>.6?1:0)
 case '意図・判断':return group(2,(i,d)=>G(node(508,198+d*178,i?'B':'A'),i?a+.12:1))+trail(173,198,173+280*u,198-75*u,blue)
 case '理解・推論':return node(180,198,'1')+node(540,198,'3')+G(node(360,198,'?'),a)+G(node(360,198,'2'),u)
 case '伝達・対話':return node(136,198,'A')+node(584,198,'B')+R(175+304*u,134-52*Math.sin(u*Math.PI),66,43,blue)+trail(178+304*u,137-52*Math.sin(u*Math.PI),208+304*u,159-52*Math.sin(u*Math.PI),paper,2)+trail(238+304*u,137-52*Math.sin(u*Math.PI),208+304*u,159-52*Math.sin(u*Math.PI),paper,2)
 case '操作・実行':return R(232,142,256,112,u>.5?ink:pale,56)+dot(290+140*u,198,46,paper)
 case '評価・態度':return group(4,(i,d)=>trail(184,128+i*47,536,128+i*47,i===2?red:ink,i===2?20-17*u:4))
 case '抑制・防止':return mark+dot(150+180*(1-a*a),198,27,blue)
 case '取得・喪失':return R(232,130,256,136,pale)+dot(x,198,22,ink)
 case '表現の使い分け':return node(223,193,'A')+node(497,193,'B')+dot(223+274*u,276,11,red)
 case '出力・表示':return R(202,86,316,218,ink)+N(5,i=>R(240,128+i*32,Math.max(0,Math.min(1,u*5-i))*(230-18*i),10,paper))
 case '反復':return group(5,(i,d)=>dot(360+d*100,198,16,x>=360+d*100?blue:pale))+dot(x,142-46*Math.abs(Math.sin(4*Math.PI*u)),15,red)
 case '通過・承認':return R(345,70,30,84,ink)+R(345,242,30,84,ink)+dot(x,198,27,blue)+fade(T(493,123,'✓',ink,40))
 default:throw Error('Unknown concept')
 }
}

const map=[
 [
  "限定",
  "Scope",
  "Draw a line around what you can claim.",
  "This is only my personal view.",
  "これは【あくまで】私個人の意見です。"
 ],
 [
  "状態の持続",
  "Continuity",
  "Keep reading while the lamp is lit.",
  "As long as the light is on, I can read.",
  "明かりがついている【うちは】、本が読めます。"
 ],
 [
  "条件への対応",
  "Adaptation",
  "Change the input and watch the choice follow.",
  "Choose the method based on the record count.",
  "件数【に応じて】処理方法を決めます。"
 ],
 [
  "境界・基準",
  "Threshold",
  "Watch a value cross a fixed mark.",
  "The value fell below the target.",
  "実績が目標を【下回りました】。"
 ],
 [
  "可能性・予測",
  "Possibility",
  "Trace one path that could happen.",
  "That can happen in production too.",
  "本番でも【あり得ます】。"
 ],
 [
  "焦点",
  "Focus",
  "Light up the one detail that matters.",
  "The SQL itself is fine.",
  "SQL【自体】には問題ありません。"
 ],
 [
  "対比・並存",
  "Contrast",
  "Hold two facts in view at once.",
  "Despite some concerns, work is progressing.",
  "懸念は【ありつつ】も、作業は進んでいます。"
 ],
 [
  "移転・継承",
  "Handover",
  "Follow the same object into new hands.",
  "I’ll take over the investigation.",
  "調査は私が【引き継ぎます】。"
 ],
 [
  "集約",
  "Gathering",
  "Bring separate parts together.",
  "Bundle the loose cables.",
  "ケーブルを一本に【束ねます】。"
 ],
 [
  "分離・区別",
  "Distinction",
  "Give each part its own space.",
  "Isolate the cause of the failure.",
  "障害の原因を【切り分けます】。"
 ],
 [
  "選別",
  "Selection",
  "Keep the items that pass the test.",
  "Narrow the results by date.",
  "日付で【絞り込み】をかけます。"
 ],
 [
  "位置・配置",
  "Position",
  "Move a marker against a fixed background.",
  "Move the meeting back half an hour.",
  "会議を30分後ろに【ずらします】。"
 ],
 [
  "結果・影響",
  "Impact",
  "Look for the change left behind.",
  "Has anyone suffered actual harm?",
  "利用者に【実害】は出ていますか。"
 ],
 [
  "言い直し",
  "Rephrasing",
  "Replace the first phrasing with a closer one.",
  "It’s slow. Actually, it’s frozen.",
  "遅い【っていうか】、画面が固まっています。"
 ],
 [
  "感覚・印象",
  "Perception",
  "Notice the texture or impression that remains.",
  "This coffee has depth.",
  "深い【味わい】のコーヒーです。"
 ],
 [
  "数量・程度",
  "Scale",
  "Turn the dial and watch the amount change.",
  "The difference is minor.",
  "差は【軽微】です。"
 ],
 [
  "時間・順序",
  "Timing",
  "Place the event before or after a turning point.",
  "Bring the release forward by a week.",
  "公開を一週間【前倒し】します。"
 ],
 [
  "つながり",
  "Connection",
  "Trace a thread between two things.",
  "Are these events causally linked?",
  "この二つに【因果関係】はありますか。"
 ],
 [
  "一致・照合",
  "Matching",
  "Overlay two records and spot the difference.",
  "Reconcile the records against the ledger.",
  "台帳とデータを【照合します】。"
 ],
 [
  "移動・経路",
  "Path",
  "Follow an object along its route.",
  "Trace the logs back to the source.",
  "ログを【遡って】原因を探します。"
 ],
 [
  "接触・力",
  "Contact",
  "Watch what happens when surfaces meet.",
  "The cable caught on the desk.",
  "ケーブルが机に【引っかかりました】。"
 ],
 [
  "状態変化",
  "Change",
  "Compare the same thing before and after.",
  "The screen changes automatically.",
  "画面が自動で【切り替わります】。"
 ],
 [
  "構造・役割",
  "Structure",
  "See how a part fits into the whole.",
  "The system consists of three parts.",
  "このシステムは三つの部分【からなります】。"
 ],
 [
  "条件・前提",
  "Preconditions",
  "Identify what must hold first.",
  "We assume that the data is correct.",
  "データが正しいこと【を前提にします】。"
 ],
 [
  "意図・判断",
  "Intention",
  "Pause at a choice and name the reason.",
  "What is the aim of this change?",
  "この変更の【狙い】は何ですか。"
 ],
 [
  "理解・推論",
  "Reasoning",
  "Use a clue to fill in a missing step.",
  "We finally found a clue.",
  "ようやく【手がかり】が見つかりました。"
 ],
 [
  "伝達・対話",
  "Communication",
  "Follow a message from speaker to listener.",
  "Please let the team know that.",
  "チームに【その旨】を伝えてください。"
 ],
 [
  "操作・実行",
  "Action",
  "Picture the step that gets the job done.",
  "Run the batch tonight.",
  "今夜、【バッチを走らせます】。"
 ],
 [
  "評価・態度",
  "Evaluation",
  "Notice the standard behind a judgment.",
  "The artisan cares about every detail.",
  "細部に職人の【こだわり】を感じます。"
 ],
 [
  "抑制・防止",
  "Restraint",
  "Stop an action before it goes too far.",
  "Prevent duplicate submissions.",
  "二重送信を【防ぎます】。"
 ],
 [
  "取得・喪失",
  "Gain and loss",
  "See what enters or leaves your hands.",
  "I lost sight of the goal.",
  "目的を【見失いました】。"
 ],
 [
  "表現の使い分け",
  "Usage",
  "Swap the wording and notice the nuance.",
  "We raised one point and received two inquiries.",
  "指摘は一【点】、問い合わせは二【件】です。"
 ],
 [
  "出力・表示",
  "Output",
  "Watch a hidden result become visible.",
  "The search results appeared.",
  "検索結果が【出ました】。"
 ],
 [
  "反復",
  "Repetition",
  "Repeat the action each time the event occurs.",
  "Please check each time.",
  "【その都度】確認してください。"
 ],
 [
  "通過・承認",
  "Passage",
  "Follow a request through a checkpoint.",
  "The request passed review.",
  "【申請が通りました】。"
 ]
]

// Curated by communicative intent. Indices refer to the built-in concept map.
// Each node has a stable address, an example phrase and three study links.
const sectors=[
 ['話の要点を伝える','Frame a point',[0,5,13,6,26]],
 ['条件を説明する','Explain conditions',[1,23,2,4,3]],
 ['問題を調べる','Investigate',[25,17,18,12,29]],
 ['情報を整理する','Organize information',[22,8,9,10,32]],
 ['変化を描く','Describe change',[11,19,20,21,30]],
 ['仕事を進める','Coordinate work',[16,33,27,7,34]],
 ['考えや感覚を表す','Express a judgment',[24,28,14,15,31]]
]
const phrases=['あくまで','〜うちは','〜に応じて','下回る','あり得る','自体','ありつつ','引き継ぐ','束ねる','切り分ける','絞り込み','ずらす','実害','っていうか','味わい','軽微','前倒し','因果関係','照合する','遡る','引っかかる','切り替わる','〜からなる','〜を前提に','狙い','手がかり','その旨','バッチを走らせる','こだわり','防ぐ','見失う','点・件','結果が出る','その都度','申請が通る']
const neighbors=[
 [5,13,3],[23,2,16],[1,23,15],[0,15,18],[23,25,12],
 [0,13,6],[5,1,13],[26,1,30],[9,22,10],[8,10,25],
 [9,0,32],[19,16,21],[17,29,15],[5,0,26],[28,15,20],
 [3,2,14],[1,11,33],[25,12,4],[9,3,25],[11,25,20],
 [19,29,21],[11,30,2],[8,9,17],[1,2,4],[28,27,12],
 [17,18,9],[13,7,5],[16,32,34],[24,14,15],[12,23,27],
 [7,21,25],[13,15,18],[10,27,12],[16,1,27],[27,26,23]
]
const sky=$('sky')
let trail=[],home=null,quizStart=null,view='near'
const nameOf=n=>map[n][ja?0:1]
const copy=(jp,en)=>ja?jp:en
const state=()=>({c,j,m,u,idx,open:!$('answer').hidden,deck:$('deck').open,compare:$('compare').open})
function restore(s){
 c=s.c;j=s.j;m=s.m;idx=s.idx;mix=false;render();pauseScene()
 if(m!==2)draw(s.u)
 if(s.open)answer()
 $('deck').open=s.deck;$('compare').open=s.compare
}
function navLabels(){
 if(mix)return
 $('overview').textContent=copy('星図','Map')
 $('near').textContent=cues[c]+' · '+nameOf(c)
 $('near').title=copy('近くの概念','Nearby concepts')
 $('backOne').textContent=copy('← 戻る','← Back')
 $('backOne').disabled=!trail.length
 $('homeStar').textContent='⌂ '+copy('拠点','Base')
 $('homeStar').title=atStop(wordHome?.id)?.['表現']||nameOf(home?.c??c)
 $('homeStar').setAttribute('aria-label',copy('拠点に戻る ','Return to base ')+$('homeStar').title)
}
function visit(n){
 if(sky.open)sky.close()
 if(n===c)return
 const last=state()
 if(c===home.c)home=last
 trail.push(last)
 if(trail.length>60)trail.shift()
 concept(n)
 window.scrollTo(0,0)
}
function goBack(to=trail.length-1){
 if(!trail.length)return
 if(c===home.c)home=state()
 restore(trail.splice(to)[0])
}
function goHome(){
 if(sky.open)sky.close()
 if(home.c===c){returnWord();return}
 trail.push(state())
 if(trail.length>60)trail.shift()
 restore(home)
 window.scrollTo(0,0)
 returnWord()
}
function pin(){
 wordHome=null
 home=state()
 navLabels()
 paintSky()
}
function openSky(v){
 view=v
 pauseScene()
 paintSky()
 sky.showModal()
 sky.scrollTop=0
}
function skyMode(v){
 view=v;paintSky();sky.scrollTop=0
}
function star(n,detail=false){
 const b=document.createElement('button')
 b.className='star'+(n===c?' here':'')+(n===home.c?' pinned':'')
 const title=document.createElement('strong'),line=document.createElement('span')
 title.textContent=cues[n]+' · '+nameOf(n)
 const size=library.filter(r=>tagged(r,n)).length
 line.textContent=phrases[n]+(size?' · '+size:'')
 b.append(title,line)
 if(detail){
  const hint=document.createElement('em')
  hint.textContent=map[n][3]
  b.append(hint)
 }
 b.onclick=()=>visit(n)
 b.title=map[n][2]
 b.setAttribute('aria-label',[nameOf(n),phrases[n],n===c?'Current':'',n===home.c?'Base':'',detail?map[n][3]:''].join(' '))
 return b
}
// Five points per group. The same positions identify each concept in both views.
// One stable Japanese mnemonic per concept, including when the UI is English.
const cues=Array.from('限続応境可焦対渡集分選位果換感量時結合動触変組条意解伝作評防得使出反通')
const figures=[
 ['#984326','1,3 1.5,1 4.5,1 5,3 3,3'],
 ['#27616c','1,3 2,1 3,3 4,1 5,3'],
 ['#655285','1,3 1,1 3,3 5,3 4,1'],
 ['#506935','1,1 2,3 3,1 4,3 5,1'],
 ['#8a5314','1,3 3,3 2,1 4.5,1 5,3'],
 ['#35578b','1,1 3,1 3,3 5,3 5,1'],
 ['#873d59','1,3 1,1 5,1 5,3 3,3']
]
function flyTo(id,button){
 const origin=button.getBoundingClientRect()
 const tone=figures[sectors.findIndex(s=>s[2].includes(id))][0]
 visit(id)
 const target=$('near')
 target.focus({preventScroll:true})
 if(matchMedia('(prefers-reduced-motion: reduce)').matches || !target.animate)return
 const end=target.getBoundingClientRect()
 const token=document.createElement('span')
 token.className='flyingCue'
 token.textContent=cues[id]
 token.style.color=tone
 token.style.left=origin.left+origin.width/2-18+'px'
 token.style.top=origin.top+origin.height/2-18+'px'
 document.body.append(token)
 const x=end.left+end.width/2-origin.left-origin.width/2
 const y=end.top+end.height/2-origin.top-origin.height/2
 const flight=token.animate([{transform:'scale(1)'},{transform:'translate('+x+'px,'+y+'px) scale(.7)',opacity:0}],{duration:390,easing:'cubic-bezier(.2,.65,.35,1)'})
 flight.onfinish=flight.oncancel=()=>token.remove()
}
function glyph(k){
 const [color,points]=figures[k]
 const symbols=points.split(' ').map((xy,i)=>{
  const [x,y]=xy.split(',')
  const id=sectors[k][2][i]
  return '<circle cx="'+x+'" cy="'+y+'" r="'+(id===c?'.31':'.17')+'" fill="'+color+'"/>'
 }).join('')
 return '<svg aria-hidden="true" viewBox="0 0 6 4"><polyline fill="none" stroke="'+color+'" stroke-width=".05" points="'+points+'"/>'+symbols+'</svg>'
}
function chooseSector(k){
 view=k
 paintSky()
 sky.scrollTop=0
 $('allTab').focus({preventScroll:true})
}
function cluster(k){
 const [jp,en,ids]=sectors[k]
 const [color,points]=figures[k]
 const tile=document.createElement('section')
 tile.className='cluster'+(ids.includes(c)?' selected':'')
 tile.style.setProperty('--tone',color)
 const field=document.createElement('div')
 field.className='starfield'
 field.innerHTML='<svg aria-hidden="true" viewBox="0 0 6 4" preserveAspectRatio="none"><polyline fill="none" stroke="'+color+'" stroke-width=".045" opacity=".5" points="'+points+'"/></svg>'
 points.split(' ').forEach((xy,i)=>{
  const [x,y]=xy.split(',').map(Number), id=ids[i]
  const b=document.createElement('button')
  b.className='cue'+(id===c?' activeCue':'')+(id===home.c?' baseCue':'')
  b.style.left=(x/6*100)+'%'
  b.style.top=(y/4*100)+'%'
  b.style.setProperty('--roll',[-5,2,-2,4,-3][i]+'deg')
  b.title=nameOf(id)+' · '+phrases[id]
  b.setAttribute('aria-label',cues[id]+' · '+b.title+(id===home.c?' · '+copy('拠点','Base'):''))
  if(id===c)b.setAttribute('aria-current','true')
  b.lang='ja'
  const mark=document.createElement('span')
  mark.textContent=cues[id]
  b.append(mark)
  b.onclick=()=>flyTo(id,b)
  field.append(b)
 })
 const label=document.createElement('button')
 label.className='sectorName'
 label.textContent=copy(jp,en)+' ›'
 label.onclick=()=>chooseSector(k)
 tile.append(field,label)
 return tile
}
function paintSky(){
 const board=$('board'),all=view==='all',nearby=view==='near'
 board.replaceChildren()
 board.className=all?'atlas':nearby?'around':'inside'
 $('allTab').textContent=(all?'':'‹ ')+copy('星座 · 7','Groups · 7')
 $('nearTab').textContent=copy('近くの概念','Nearby')
 $('allTab').setAttribute('aria-pressed',all)
 $('nearTab').setAttribute('aria-pressed',nearby)
 $('skyTitle').textContent=copy('意味の星図','Meaning atlas')
 $('returnBase').textContent='⌂ '+(atStop(wordHome?.id)?.['表現']||nameOf(home.c))
 $('pin').hidden=!nearby
 $('pin').textContent=c===home.c?copy('現在の拠点','Current base'):copy('ここを拠点に','Set as base')
 $('pin').disabled=c===home.c
 if(all){
  sectors.forEach((_,k)=>board.append(cluster(k)))
  return
 }
 if(nearby){
  const hub=document.createElement('div')
  hub.className='hub';hub.append(star(c))
  const routes=document.createElement('div')
  routes.className='routes'
  for(const n of neighbors[c])routes.append(star(n,true))
  board.append(hub,routes)
  return
 }
 const [jp,en,ids]=sectors[view]
 const heading=document.createElement('h3')
 heading.textContent=copy(jp,en)
 const icon=document.createElement('div')
 icon.className='emblem'
 icon.innerHTML=glyph(view)
 board.style.setProperty('--tone',figures[view][0])
 board.append(icon,heading)
 ids.forEach(n=>board.append(star(n)))
}
let library=[],c=1,j=3,m=0,u=0,frame=0,idx=0,mix=false,queue=[],scores=[],ja=true
try{ja=localStorage.grassNav!=='en'}catch{}
const prompts=map.map((d,i)=>[i,d[3],d[4]]).concat(tests.map(([q,a],i)=>[Math.floor(i/2),q,a]))
const tagged=(r,k)=>String(r['関連タグ']||'').split(/[,、]/).some(t=>t.trim().replace(/^概念：/,'概念:')==='概念:'+map[k][0])
// Family exploration is read-only. Keep only card IDs and UI state in browser history.
const dock=$('dock')
let positions=[], stops=[], budget=80, wordHome=null
function familyNames(card){
 const tags=String(card['関連タグ']||'').split(/[,、]/).map(t=>t.trim())
 const found=tags.filter(t=>/^家族[:：]/.test(t)).map(t=>t.slice(3).trim()).filter(Boolean)
 if(found.length)return [...new Set(found)]
 try{
  const v=JSON.parse(card['イメージ図']||'{}')
  return typeof v?.family==='string'&&v.family.trim()?[v.family.trim()]:[]
 }catch{return []}
}
function atStop(id){return library.find(r=>r.ID===id)}
function cardButton(card){
 const b=document.createElement('button')
 b.textContent=card['表現']
 b.onclick=()=>openWord(card.ID)
 return b
}
function openWord(id){
 if(!atStop(id))return
 if(!dock.open){
  pauseScene()
  stops=[]
  positions=[]
  budget=80
 }
 if(stops.at(-1)===id)return
 if(stops.length)positions.push({value:budget,expanded:$('pair').open,scroll:dock.scrollTop})
 stops.push(id)
 positions=positions.slice(-59)
 stops=stops.slice(-60)
 paintWord()
 if(!dock.open)dock.showModal()
}
function wordBack(index=stops.length-2){
 if(stops.length<2){dock.close();return}
 const saved=positions[index]
 stops.length=index+1
 positions.length=index
 paintWord()
 if(saved){
  changeBudget(saved.value)
  $('pair').open=saved.expanded
  dock.scrollTop=saved.scroll
 }
}
function paintWord(){
 const card=atStop(stops.at(-1))
 if(!card){dock.close();return}
 $('wordBack').textContent=stops.length>1?'← '+atStop(stops.at(-2))['表現']:copy('← 場面','← Lesson')
 $('wordBase').textContent=copy('⌂ 拠点','⌂ Base')
 $('pinWord').textContent=wordHome?.id===card.ID?copy('拠点を解除','Unpin card'):copy('ここを拠点に','Pin card')
 $('pinWord').onclick=()=>{
  if(wordHome?.id===card.ID)wordHome=null
  else{
   home=state()
   wordHome={id:card.ID,value:budget,expanded:$('pair').open}
  }
  navLabels()
  const expanded=$('pair').open, value=budget
  paintWord()
  changeBudget(value)
  $('pair').open=expanded
 }
 $('wordId').textContent=card.ID
 $('wordTitle').textContent=card['表現']
 $('reading').textContent=card['読み']||''
 $('gloss').textContent=card['英語の意味']||card['英語の近似表現']||''
 $('definition').textContent=card['日本語の意味']||''
 $('example').textContent=card['自分の例文']||''
 const box=$('relatives')
 box.replaceChildren()
 const names=familyNames(card)
 for(const name of names){
  const h=document.createElement('h3')
  h.textContent=copy('家族 · ','Family · ')+name
  const group=document.createElement('div')
  const others=library.filter(r=>r.ID!==card.ID&&familyNames(r).includes(name))
  others.sort((a,b)=>Number(isPair(b))-Number(isPair(a)))
  for(const other of others)group.append(cardButton(other))
  if(!others.length)group.textContent=copy('ほかの家族カードは未登録です。','No other local family cards.')
  box.append(h,group)
 }
 if(!names.length)box.textContent=copy('家族タグなし','No family tag yet')
 $('fullWord').href='./index.html?from=atlas#/card/'+encodeURIComponent(card.ID)
 $('fullWord').textContent=copy('カードを開く ↗','Full card ↗')
 $('fullWord').onclick=saveFlight
 $('pair').hidden=!isPair(card)
 $('pair').open=false
 $('pairLabel').textContent=copy('比較する','Compare')+' · 下回る / 上回る'
 const dest=map.findIndex((_,i)=>tagged(card,i))
 $('jumpWord').hidden=dest<0||dest===c
 if(dest>=0){
  $('jumpWord').textContent=nameOf(dest)+' →'
  $('jumpWord').onclick=()=>{dock.close();visit(dest)}
 }
 changeBudget(card['表現']==='上回る'?120:card['表現']==='下回る'?80:budget)
 dock.scrollTop=0
}
function isPair(r){return ['下回る','上回る'].includes(r['表現'])}
function changeBudget(v){
 budget=Math.max(50,Math.min(150,Math.round(Number(v))))
 const verb=budget<100?'下回る':budget>100?'上回る':'一致する'
 $('money').value=budget
 $('expense').style.left=(budget-50)+'%'
 $('expense').style.background=budget>100?'#ad5139':'#236d63'
 $('yen').textContent='¥'+(budget*10000).toLocaleString('en-US')
 $('result').textContent='支出は予算'+(budget===100?'と':'を')+verb+'。'
 $('sense').textContent=budget<100?'Below budget':budget>100?'Above budget':'Exactly on budget'
}
$('money').oninput=e=>changeBudget(e.target.value)
$('wordBase').onclick=()=>{dock.close();goHome()}
function startPair(){
 const first=library.find(r=>r['表現']==='下回る')||library.find(isPair)
 if(first){
  openWord(first.ID)
  $('pair').open=true
  $('pair').scrollIntoView({block:'nearest'})
 }
}
function returnWord(){
 if(!wordHome||!atStop(wordHome.id))return
 openWord(wordHome.id)
 changeBudget(wordHome.value)
 $('pair').open=wordHome.expanded
}
function saveFlight(){
 const current=mix?quizStart:state()
 const word=dock.open?{ids:stops,positions,value:budget,expanded:$('pair').open,scroll:dock.scrollTop}:null
 history.replaceState({atlas:2,current,home,trail,word,wordHome},'')
}
function resumeWord(word){
 if(!word||dock.open||!Array.isArray(word.ids))return
 stops=word.ids.filter(id=>atStop(id))
 if(stops.length!==word.ids.length||!stops.length)return
 positions=word.positions||[]
 budget=word.value
 paintWord()
 changeBudget(word.value)
 $('pair').open=word.expanded
 dock.showModal()
 dock.scrollTop=word.scroll
}

function links(){
 const box=$('local')
 box.replaceChildren()
 const list=library.filter(r=>tagged(r,c))
 $('count').textContent=ja?'関連カード · '+list.length:'My cards · '+list.length
 if(!list.length)box.textContent=ja?'「今日」で同期すると、概念タグの付いたカードがここに表示されます。':'Sync on Today to see cards tagged with this concept.'
 for(const r of list)box.append(cardButton(r))
 $('practicePair').hidden=c!==3||!library.some(isPair)
}
function toggleLang(){ja=!ja;try{localStorage.grassNav=ja?'ja':'en'}catch{}labels()}
function buttons(key,names,active,fn){
 const el=$(key)
 el.replaceChildren()
 names.forEach((name,i)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.setAttribute('aria-pressed',active===i)
  b.onclick=()=>fn(i)
  el.append(b)
 })
}
function labels(){
 $('lang').textContent=ja?'EN':'日本語'
 $('mix').textContent=mix?(ja?'戻る':'Exit'):(ja?'ランダム練習':'Shuffle recall')
 navLabels()
 $('core').textContent=mix?'Recall · '+(scores.length+1)+' / 6':(ja?map[c][1]:map[c][0])
 if(mix)return
 const names=ja?['場面','核となる意味','応用']:['Scene','Essence','Transfer']
 buttons('modes',c<3?names:names.slice(1),c<3?m:m-1,i=>mode(i+(c<3?0:1)))
 if(c<3)buttons('places',ja?[['日程','意見','費用'],['灯り','お茶','入館証'],['雨','会場','処理']][c]:cards.slice(c*3,c*3+3).map(x=>x[0]),j%3,place)
 $('advance').textContent=(ja?['次の場面 →','応用へ →','近くへ →']:['Next scene →','Transfer →','Nearby →'])[m]
 links()
}
function draw(x){u=Math.max(0,Math.min(1,x));$('pic').innerHTML=c<3?art(j,m===1,u):diagram(map[c][0],u)}
function pauseScene(){cancelAnimationFrame(frame);frame=0;$('play').textContent='↻ Replay'}
function play(){
 if(frame){pauseScene();return}
 const start=performance.now()
 $('play').textContent='Pause'
 function tick(t){
  const f=Math.min(1,Math.max(0,(t-start)/(c===1?8500:4500)))
  draw(.5-.5*Math.cos(Math.PI*f))
  if(f<1)frame=requestAnimationFrame(tick)
  else pauseScene()
 }
 frame=requestAnimationFrame(tick)
}
function concept(n){c=n;j=n*3;m=c<3?0:1;idx=c;mix=false;render()}
function mode(n){m=n;idx=c<3&&n===2?map.length+c*2+(j%2):c;render()}
function place(n){j=c*3+n;render()}
function render(){
 pauseScene()
 $('lesson').hidden=false
 $('finish').hidden=true
 $('navigation').hidden=$('modes').hidden=$('compare').hidden=$('deck').hidden=mix
 $('head').textContent=mix?'Say it in Japanese.':c<3?data[c][2]:map[c][2]
 $('places').hidden=m!==0
 $('answer').hidden=true
 $('reveal').textContent='Reveal Japanese'
 $('play').hidden=$('pic').hidden=m===2
 $('caption').textContent=m===2?prompts[idx][1]:m===0?cards[j][1]:c<3?data[c][5]:''
 $('caption').hidden=!$('caption').textContent

 $('rating').hidden=!mix
 $('advance').hidden=mix
 $('compare').hidden=mix||c>=3
 $('compare').open=$('deck').open=false
 $('related').textContent=c<3?data[c][6]:''
 $('practicePair').hidden=true
 labels()
 if(m!==2){draw(c===0?1:0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()}
}
function answer(){
 const box=$('answer')
 box.hidden=!box.hidden
 $('reveal').textContent=box.hidden?'Reveal Japanese':'Hide Japanese'
 const line=m===0?cards[j][2]:prompts[idx][2]
 $('ref').textContent=map[c][0]+' · '+map[c][1]
 $('word').textContent=c<3?data[c][3]:''
 $('sentence').innerHTML=line.replaceAll('【','<mark>').replaceAll('】','</mark>')
 $('meaning').textContent=m===0?cards[j][3]:m===1?prompts[idx][1]:map[c][2]
 if(!box.hidden)box.scrollIntoView({block:'nearest'})
}
function advance(){if(m===0)place((j+1)%3);else if(m===1)mode(2);else openSky('near')}
function quiz(){
 if(mix){restore(quizStart);return}
 quizStart=state()
 mix=true;scores=[]
 const pool=map.map((_,i)=>i)
 queue=Array.from({length:6},()=>{
  const key=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  const opts=prompts.map((p,i)=>p[0]===key?i:-1).filter(i=>i>=0)
  return opts[Math.floor(Math.random()*opts.length)]
 })
 ask()
}
function ask(){idx=queue[scores.length];c=prompts[idx][0];m=2;render()}
function rate(n){
 scores.push(n)
 if(scores.length<6){ask();return}
 $('lesson').hidden=true
 $('finish').hidden=false
 $('finish').innerHTML='<h1>'+scores.filter(v=>v===2).length+' / 6 unaided</h1><p>Revisit a concept</p>'
 queue.forEach((q,i)=>{
  const key=prompts[q][0],b=document.createElement('button')
  b.textContent=map[key][ja?0:1]+' · '+['Again','With help','Unaided'][scores[i]]
  b.onclick=()=>{restore(quizStart);visit(key)}
  $('finish').append(b)
 })
}

let svg=$('pic'),x0,v0
svg.onpointerdown=e=>{pauseScene();x0=e.clientX;v0=u;svg.setPointerCapture(e.pointerId)}
svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))draw(v0+2*(e.clientX-x0)/svg.getBoundingClientRect().width)}
svg.onpointerup=e=>{if(Math.abs(e.clientX-x0)<5)draw(v0<.5?1:0)}
svg.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();pauseScene();draw(e.key==='ArrowLeft'?0:e.key==='ArrowRight'?1:u<.5?1:0)}}

const initial=map.findIndex(d=>d[0]===new URLSearchParams(location.hash.slice(1)).get('concept'))
concept(initial<0?1:initial)
home=state()
navLabels()
// Restore only navigation state on browser Back from a card. No vocabulary is persisted.
window.addEventListener('pagehide',saveFlight)
const savedWord=history.state?.word
if([1,2].includes(history.state?.atlas)){
 wordHome=history.state.wordHome||null
 home=history.state.home
 trail=history.state.trail
 restore(history.state.current)
}
// No card content leaves the device. The built-in exercises work without a sync.
import('./store.js').then(store=>store.getAll('cards')).then(rows=>{
 library=rows
 if(!mix){labels();if(sky.open)paintSky();resumeWord(savedWord)}
}).catch(()=>{ $('local').textContent='Local cards unavailable.' })
