import {routes as lifeRoutes, scenesForTerm, practiceLinks} from './life-links.js'
import {scenes as lifeScenes} from './life-deck.js'
import { starArt, sceneArt } from './essence-stars.js?v=1.52.0'
import { journeyArt } from './essence-journey.js'
import { rehearsalArt } from './essence-rehearse.js?v=1.41.0'
import { rehearsals, imagination, crossings, additions, firstAddition, cards, map, study, prompts, comparisons, LESSON_ID, plainLine } from './essence-lessons.js?v=1.56.0'
import { createLessonVoice } from './essence-audio.js'
import { createCardAudio } from './cardaudio.js'
import * as store from './store.js'

const cardAudio = createCardAudio({store})
let audioReady = cardAudio.load().catch(() => {})
// Read the same option as 散歩モード → 単語. Do not change the walking queue here.
let autoSpeak = false
async function loadPlaybackPreference(){
 autoSpeak=false
 try{
  const walk=await store.get('meta','walkSettings')
  autoSpeak=walk?.card!==false
 }catch{ /* Manual playback is always available. */ }
}
loadPlaybackPreference()
window.addEventListener('pageshow',event=>{
 if(event.persisted){
  loadPlaybackPreference()
  // createCardAudio refreshes its index on pageshow.
 }
})
async function lessonURL(text) {
 await audioReady
 return cardAudio.url(LESSON_ID, text)
}


const $=id=>document.getElementById(id)
const sceneCues=[
 {head:'Keep the claim inside the boundary.',caption:'The red line encloses what the speaker commits to. Anything stronger stays outside.'},
 {head:'While this holds, so does that.',caption:'The light marks the span of a continuing state. Outside it, the statement makes no promise.'},
 {head:'Change the input. Adjust the choice.',caption:'The blue thread links a changing input to a choice. Follow it from left to right.'}
]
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
 case '境界・基準':{
  // A change over time and a comparison against a target are independent.
  const value=70+Math.round(10*u),top=305-2*value
  return trail(108,305,607,305,'#b9c7bf',3)+trail(108,105,607,105,red,4)+T(360,84,'Target  100',red,29)
   +R(186,165,114,140,pale,4)+T(243,209,'70',ink,32)+T(243,346,'Yesterday',ink,26)
   +R(420,top,114,305-top,blue,4)+T(477,top+44,String(value),paper,32)+T(477,346,'Today',ink,26)
   +P('M556 107V'+top+'m-7 0h14m-14 '+(105-top)+'h14',red,3)+T(593,(top+105)/2+9,String(100-value),red,26)
 }
 case '可能性・予測':return trail(150,198,300,198)+group(3,(i,d)=>trail(300,198,545,198+d*102,i===0?blue:pale)+dot(545,198+d*102,16,i===0?blue:pale))+dot(x,198-Math.max(0,x-300)*.41)
 case '焦点':return group(5,(i,d)=>G(dot(360+95*d,198,26,i===2?red:ink),d?1-.91*u:1))
 case '対比・並存':return T(360,99,'Concern',red,29)+P('M360 125l-25 45h50Z',red,4)+T(360,164,'!',red,26)+rail+dot(x,198,15,blue)+T(360,268,'Work continues',ink,27)
 case '移転・継承':return node(156,248,'A')+node(564,248,'B')+R(x-51,151-88*Math.sin(Math.PI*u),102,46,blue)+T(x,182-88*Math.sin(Math.PI*u),'Task',paper)
 case '集約':return group(6,(i,d)=>R(352+d*(19+58*a),116+a*45*Math.sin(i*5),16,164,ink))+G(R(293,189,134,19,red),u**4)
 case '分離・区別':return group(3,(i,d)=>R(310+d*(100+56*u),125,100,146,[ink,blue,gold][i],4))
 case '選別':return N(24,i=>G(dot(220+i%6*56,113+Math.floor(i/6)*56,15,i%5?ink:red),i%5?1-u:1))
 case '位置・配置':return R(152,110,230,74,ink)+T(267,158,'14:00',paper,31)+R(152+176*u,198,230,74,blue)+T(267+176*u,246,u<.5?'14:00':'14:30',paper,31)+trail(152,84,152,303,red,2)
 case '結果・影響':return R(183,120,275,150,ink)+N(5,i=>dot(225+i*48+(i===4?145*u:0),196+(i===4?100*u*u:0),19,gold))
 case '言い直し':return node(220,190,'A')+trail(172,226,172+96*Math.min(1,u*2),226-73*Math.min(1,u*2),red)+fade(T(360,202,'→',ink,40)+node(500,190,'B'))
 case '感覚・印象':return N(3,i=>{let r=12+125*u-i*26;return r>0?G('<circle cx="360" cy="198" r="'+r+'" fill="none" stroke="'+blue+'" stroke-width="6"/>',1-.85*u+i*.1):''})
 case '数量・程度':return R(145,172,430,52,pale)+R(145,172,12+23*u,52,blue)+T(159,269,'Small')+T(553,269,'Large')
 case '時間・順序':return trail(212,212,508,212)+node(212,212,'7')+node(508,212,'14')+T(360,311,'Day of the month')+R(449-296*u,90,118,56,blue)+T(508-296*u,127,'Release',paper,26)
 case 'つながり':return node(168,198,'A')+node(552,198,'B')+trail(224,198,224+262*u,198,blue)+fade(P('M467 183l21 15 -21 15',blue,4)+T(360,151,'Cause?',ink,32))
 case '一致・照合':return N(4,i=>tile(225+90*i,130)+G(tile(225+90*i+(i===2?24*u:0),265-135*u,i===2?red:blue),.75))
 case '移動・経路':return P('M160 275Q360 -62 560 275',pale,8)+N(5,i=>dot(160+100*i,275-674*i/4*(1-i/4),10,pale))+dot(720-x,275-674*u*a,23)+T(160,335,'First log')+T(560,335,'Latest log')
 case '接触・力':{
  // The lead fits through the cable hole. The plug stops against the underside.
  const lift=Math.min(1,u/.62),pull=Math.max(0,(u-.62)/.38)
  const tip=304-111*lift,slack=1-pull,left=195-80*lift-56*pull
  const wire='M'+left+' 69 C'+(left+73)+' '+(69+83*slack)+' 320 '+(69-44*slack)+' 338 131 V'+tip
  return R(188,190,26,156,'#bf9e7d',4)+R(521,190,26,156,'#bf9e7d',4)
   +R(151,151,173,42,'#d3ac82',4)+R(352,151,242,42,'#d3ac82',4)
   +P('M155 157H320M356 157H590','#efd1ac',7)
   +R(403,55,138,85,ink,6)+R(410,62,124,71,'#d8e3e0',3)+R(384,140,175,11,'#82928d',4)
   +P('M430 86h27m-27 14h70m-70 14h46','#90aead',5)
   +P(wire,ink,12)+P('M'+(left+25)+' 42h-42l12 -10m-12 10l12 10',blue,4)
   +R(309,tip,58,44,ink,6)+R(318,tip+44,40,30,'#9caaa9',2)
   +R(324,tip+54,8,6,ink,1)+R(344,tip+54,8,6,ink,1)+R(316,tip+28,44,6,blue,2)
   +G(P('M288 204l-13 7m18 7l-9 12m106 -26l13 7m-18 7l9 12',red,4),pull)
 }
 case '状態変化':return R(196,82,328,209,ink)+R(208,94,304,185,paper)+R(350,289,20,31,ink)+R(284,316,152,9,ink)+G(T(360,197,'Screen A',blue,34),a)+G(T(360,197,'Screen B',ink,34),u)
 case '構造・役割':return group(3,(i,d)=>R(301+d*62*a,172+d*(56+41*a),118,52,[ink,blue,gold][i]))
 case '条件・前提':return mark+rail+dot(Math.min(x,326)+Math.max(0,u-.65)*600,198,20,blue)+G(R(350,160,20,76,'#f8f6ef',0),u>.6?1:0)
 case '意図・判断':return group(2,(i,d)=>G(node(508,198+d*178,i?'B':'A'),i?a+.12:1))+trail(173,198,173+280*u,198-75*u,blue)
 case '理解・推論':return node(180,198,'1')+node(540,198,'3')+G(node(360,198,'?'),a)+G(node(360,198,'2'),u)
 case '伝達・対話':return node(136,198,'A')+node(584,198,'B')+R(175+304*u,134-52*Math.sin(u*Math.PI),66,43,blue)+trail(178+304*u,137-52*Math.sin(u*Math.PI),208+304*u,159-52*Math.sin(u*Math.PI),paper,2)+trail(238+304*u,137-52*Math.sin(u*Math.PI),208+304*u,159-52*Math.sin(u*Math.PI),paper,2)
 case '操作・実行':return R(232,142,256,112,u>.5?ink:pale,56)+dot(290+140*u,198,46,paper)+T(360,307,u>.5?'Running':'Ready',ink,28)
 case '評価・態度':return N(4,i=>{
  const y=128+i*47
  return trail(184,y,536+(i===2?45*a:0),y,i===2?red:ink,i===2?6:4)
 })+trail(536,100,536,306,pale,2)
 case '抑制・防止':return mark+dot(486,198,27,pale)+T(486,274,'First')+T(239,274,'Duplicate')+dot(150+180*(1-a*a),198,27,blue)
 case '取得・喪失':return dot(206+194*u,198,20,red)+N(5,i=>R(300+i*40,126+(i%3)*20,43,158,pale,6))+P('M112 198Q145 152 178 198Q145 244 112 198Z',ink,4)+dot(143+8*u,198,10)
 case '表現の使い分け':return T(193,103,'One point',ink,28)+R(124,144,138,132,pale)+dot(193,210,16,blue)+T(477,103,'Two inquiries',ink,28)+N(2,i=>G(R(348+144*i,157,116,100,blue)+P('M'+(360+144*i)+' 170l46 37 46 -37',paper,4),Math.min(1,.22+Math.max(0,2*u-i))))
 case '出力・表示':return R(202,86,316,218,ink)+N(5,i=>R(240,128+i*32,Math.max(0,Math.min(1,u*5-i))*(230-18*i),10,paper))
 case '反復':return group(5,(i,d)=>dot(360+d*100,198,16,x>=360+d*100?blue:pale))+dot(x,142-46*Math.abs(Math.sin(4*Math.PI*u)),15,red)+N(5,i=>G(P('M'+(146+i*100)+' 254l10 10 20 -22',blue,5),u>=i/4?1:0))
 case '通過・承認':return R(345,70,30,84,ink)+R(345,242,30,84,ink)+dot(x,198,27,blue)+fade(T(493,123,'✓',ink,40))
 default:throw Error('Unknown concept')
 }
}

// Curated by communicative intent. Indices refer to the built-in concept map.
// Each node has a stable address, an example phrase and three study links.
// Journey views reuse the original cards without replacing their concept tags.
const journeyTerms = ['経つ','通る','経る','至る','〜ぶり']
const journeyIds = journeyTerms.map((_, i) => 35 + i)
// Keep the prior indices stable for saved flights. Each group also has a direct URL.
const groups = [
 ['視点を切り替える','Shift perspective','取掛出付通','perspective','#266259','1,3 2,1 3,3 4,1 5,3'],
 ['要点をつかむ','Hear the main point','要指最肝押','focus','#8b482b','1,1 3,1 5,1 4,3 2,3'],
 ['判断を伝える','Explain a decision','唯応可足案','decision','#52598c','1,1 1,3 3,1 5,3 5,1'],
 ['「通」をたどる','Follow a path','目話介理筋','through','#6d5731','1,3 3,3 2,1 4,1 5,3'],
 ['内と外','Inside and outside','囲覆包巻挟','inside','#945324','1,1 1,3 3,1 5,1 5,3']
]
// Independent routes, shared lessons. Append new stars after the original 65.
const routes = [
 ['流れを追う','Follow the flow',[19,66,65,33],'flow','#206768','1,3 2.4,1 3.6,3 5,1'],
 ['範囲とまとまり','Limits & groups',[0,65,8,62],'bounds','#874d32','1,1 1.8,3 4.2,3 5,1'],
 ['時と機会','Time & chances',[19,33,67],'chances','#5b537f','1,3 3,1 5,3'],
 ['障害対応','Incident response',[33,19,0,65],'incident','#425e87','1,3 1.6,1 4.4,1 5,3'],
]
const contactRoute =['「付く」をたどる','From contact to ideas',[68,69,70,71,72],'tsuku','#266779','1,3 2,1 3,3 4,1 5,3']
const sectors=[
 ['話の要点を伝える','Frame a point',[0,5,13,6,26]],
 ['条件を説明する','Explain conditions',[1,23,2,4,3]],
 ['問題を調べる','Investigate',[25,17,18,12,29]],
 ['情報を整理する','Organize information',[22,8,9,10,32]],
 ['変化を描く','Describe change',[11,19,20,21,30]],
 ['仕事を進める','Coordinate work',[16,33,27,7,34]],
 ['考えや感覚を表す','Express a judgment',[24,28,14,15,31]],
 ['道のり','The journey',journeyIds,'journey'],
 ...groups.map(([jp,en,glyphs,slug],k)=>[jp,en,Array.from(glyphs,(_,i)=>firstAddition+k*5+i),slug]),
 ...routes, contactRoute
]
const phrases=['あくまで','〜うちは','〜に応じて','下回る','あり得る','自体','ありつつ','引き継ぐ','束ねる','切り分ける','絞り込み','ずらす','実害','っていうか','味わい','軽微','前倒し','因果関係','照合する','遡る','引っかかる','切り替わる','〜からなる','〜を前提に','狙い','手がかり','その旨','バッチを走らせる','こだわり','防ぐ','見失う','点・件','結果が出る','その都度','申請が通る',...journeyTerms,...additions.map(s=>s.phrase)]
const neighbors=[
 [5,13,3],[23,2,16],[1,23,15],[0,15,18],[23,25,12],
 [0,13,6],[5,1,13],[26,1,30],[9,22,10],[8,10,25],
 [9,0,32],[19,16,21],[17,29,15],[5,0,26],[28,15,20],
 [3,2,14],[1,35,33],[25,12,4],[9,3,25],[11,36,20],
 [19,29,21],[11,30,2],[8,9,17],[1,2,4],[28,27,12],
 [17,18,9],[13,7,5],[16,32,34],[24,14,15],[12,23,27],
 [7,21,25],[13,15,18],[10,27,12],[16,1,27],[27,36,23],
 [39,37,16],[37,38,34],[35,36,38],[37,36,19],[35,37,33],
 [41,42,30],[43,40,20],[43,44,32],[41,42,21],[34,58,59],
 [46,47,5],[45,49,48],[48,49,45],[47,46,49],[46,45,47],
 [51,53,52],[50,52,2],[53,54,50],[52,54,50],[53,50,13],
 [56,57,26],[57,59,55],[56,55,7],[59,44,17],[58,56,44],
 [61,62,3],[60,62,64],[61,63,64],[62,64,60],[62,60,61],
 [0,66,19],[19,65,8],[33,62,0],
 [69,43,72],[68,70,20],[69,71,20],[72,68,30],[71,25,68]
]
const sky=$('sky')
let trail=[],home=null,quizStart=null,view='near'
const nameOf=n=>map[n][ja?0:1]
const copy=(jp,en)=>ja?jp:en
// A manually expanded list can stay open across modes. An automatic reveal must not
// carry the answer into the next recall prompt.
let autoDeck=false
$('deck').ontoggle=()=>{if(!$('deck').open)autoDeck=false}
let otherView=false
const extra=()=>additions[c-firstAddition]
const alternate=()=>m===1&&otherView?extra()?.other:null
const IMAGINE=3
let scene=0
const journey=()=>imagination[phrases[c]]
const vignette=()=>journey().scenes[scene]
const state=()=>({c,j,m,u,idx,scene,otherView,autoDeck,open:!$('answer').hidden,deck:$('deck').open,compare:$('compare').open})
function restore(s){
 scene=s.scene??0
 c=s.c;j=s.j;m=s.m;mix=false;otherView=!!s.otherView
 // Extra transfer prompts follow the map and can shift when new stars are added.
 idx=m===2?transferIndex():c
 render();pauseScene()
 if(m!==2)draw(s.u)
 if(s.open)answer(false)
 $('deck').open=s.deck;$('compare').open=s.compare
 autoDeck=!!s.autoDeck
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
// When entering from Today the first chosen star is the base, with no phantom back step.
let choosingBase=false
function visit(n,imagine=false){
 if(choosingBase){
  choosingBase=false
  sky.close()
  concept(n,imagine)
  home=state()
  navLabels()
  window.scrollTo(0,0)
  return
 }
 if(sky.open)sky.close()
 if(n===c){if(imagine && m!==IMAGINE)mode(IMAGINE);return}
 const last=state()
 if(c===home.c)home=last
 trail.push(last)
 if(trail.length>60)trail.shift()
 concept(n,imagine)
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
 voice.stop()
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
 b.className='star'+(!choosingBase&&n===c?' here':'')+(!choosingBase&&n===home.c?' pinned':'')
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
 b.onclick=()=>visit(n,routes.includes(sectors[view]))
 b.title=map[n][2]
 b.setAttribute('aria-label',[nameOf(n),phrases[n],!choosingBase&&n===c?'Current':'',!choosingBase&&n===home.c?'Base':'',detail?map[n][3]:''].join(' '))
 return b
}
// Three to five points per group. The same positions identify each concept in both views.
// One stable Japanese mnemonic per concept, including when the UI is English.
const cues=Array.from('限続応境可焦対渡集分選位果換感量時結合動触変組条意解伝作評防得使出反通時通経至再'+groups.map(g=>g[2]).join('')+'留滞機付密食気思')
for(const [id,cue] of [[19,'遡'],[8,'束'],[33,'都']])cues[id]=cue
const figures=[
 ['#984326','1,3 1.5,1 4.5,1 5,3 3,3'],
 ['#27616c','1,3 2,1 3,3 4,1 5,3'],
 ['#655285','1,3 1,1 3,3 5,3 4,1'],
 ['#506935','1,1 2,3 3,1 4,3 5,1'],
 ['#8a5314','1,3 3,3 2,1 4.5,1 5,3'],
 ['#35578b','1,1 3,1 3,3 5,3 5,1'],
 ['#873d59','1,3 1,1 5,1 5,3 3,3'],
 ['#22655d','1,1 1,3 3,3 3,1 5,1'],
 ...groups.map(g=>g.slice(4)), ...routes.map(g=>g.slice(4)), contactRoute.slice(4)
]
function flyTo(id,button,imagine){
 const origin=button.getBoundingClientRect()
 const tone=getComputedStyle(button).color
 visit(id,imagine)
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
// Interpolate through the actual star centers, keeping the hit areas fixed.
function orbit(points){
 const pts=points.split(' ').map(p=>p.split(',').map(Number))
 let d='M'+pts[0]
 for(let i=1;i<pts.length;i++){
  const a=pts[i-2]||pts[0], b=pts[i-1], c=pts[i], z=pts[i+1]||c
  const q=b.map((v,k)=>v+(c[k]-a[k])/6)
  const r=c.map((v,k)=>v-(z[k]-b[k])/6)
  d+='C'+q+' '+r+' '+c
 }
 return d
}
function glyph(k){
 const [color,points]=figures[k]
 const symbols=points.split(' ').map((xy,i)=>{
  const [x,y]=xy.split(',')
  const id=sectors[k][2][i]
  return '<circle cx="'+x+'" cy="'+y+'" r="'+(id===c?'.31':'.17')+'" fill="'+color+'"/>'
 }).join('')
 return '<svg aria-hidden="true" viewBox="0 0 6 4"><path fill="none" stroke="'+color+'" stroke-width=".05" d="'+orbit(points)+'"/>'+symbols+'</svg>'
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
 tile.className='cluster'+(!choosingBase&&ids.includes(c)?' selected':'')
 tile.style.setProperty('--tone',color)
 const field=document.createElement('div')
 field.className='starfield'
 field.innerHTML='<svg aria-hidden="true" viewBox="0 0 6 4" preserveAspectRatio="none"><path fill="none" stroke="'+color+'" stroke-width=".045" opacity=".5" d="'+orbit(points)+'"/></svg>'
 points.split(' ').forEach((xy,i)=>{
  const [x,y]=xy.split(',').map(Number), id=ids[i]
  const b=document.createElement('button')
  b.className='cue'+(!choosingBase&&id===c?' activeCue':'')+(!choosingBase&&id===home.c?' baseCue':'')
  b.style.left=(x/6*100)+'%'
  b.style.top=(y/4*100)+'%'
  b.style.setProperty('--roll',[-5,2,-2,4,-3][i]+'deg')
  b.title=nameOf(id)+' · '+phrases[id]
  b.setAttribute('aria-label',cues[id]+' · '+b.title+(!choosingBase&&id===home.c?' · '+copy('拠点','Base'):''))
  if(!choosingBase&&id===c)b.setAttribute('aria-current','true')
  b.lang='ja'
  const mark=document.createElement('span')
  mark.textContent=cues[id]
  b.append(mark)
  b.onclick=()=>flyTo(id,b,routes.includes(sectors[k]))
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
 $('lifeLabel').textContent=copy('絵を見て自分の言葉で','Describe what you see')
 $('flowLabel').textContent=copy('流れと詰まりの実験','Flow & Blockage')
 $('verbLabel').textContent=copy('偏・欠・継・限・結　動詞の星座','Meaning in Motion')
 $('fitLabel').textContent=copy('「合う」を使い分ける','Practice across scenes')
 $('seatLabel').textContent=copy('鉄橋から、最後の一席へ','The last seat · Concurrency')
 $('orgLabel').textContent=copy('組織選択の仕様レビュー','Review organization scope')
 $('recallStart').textContent=copy('実践練習','Recall')
 $('allTab').textContent=(all?'':'‹ ')+copy('星座','Groups')+' · '+sectors.length
 $('nearTab').textContent=copy('近くの概念','Nearby')
 $('allTab').setAttribute('aria-pressed',all)
 $('nearTab').setAttribute('aria-pressed',nearby)
 $('skyTitle').textContent=copy('意味の星図','Meaning atlas')
 $('returnBase').hidden=$('nearTab').hidden=choosingBase
 $('returnBase').textContent='⌂ '+(atStop(wordHome?.id)?.['表現']||nameOf(home.c))
 $('pin').hidden=!nearby
 $('pin').textContent=c===home.c?copy('現在の拠点','Current base'):copy('ここを拠点に','Set as base')
 $('pin').disabled=c===home.c
 if(all){
  // Show the new modules together, then 道のり and the original atlas.
  const contact=sectors.indexOf(contactRoute)
  const boundary=contact-routes.length
  const first=boundary-groups.length
  const label=document.createElement('div')
  label.className='skyLabel'
  label.textContent='✦  IMAGINE'
  board.append(label)
  for(let k=boundary;k<contact;k++)board.append(cluster(k))
  const other=document.createElement('div')
  other.className='skyLabel'
  other.textContent=copy('星座をめぐる','Constellations')
  board.append(other,cluster(contact))
  for(let k=first;k<boundary;k++)board.append(cluster(k))
  board.append(cluster(first-1))
  for(let k=0;k<first-1;k++)board.append(cluster(k))
  return
 }
 if(nearby){
  const hub=document.createElement('div')
  hub.className='hub';hub.append(star(c))
  const routeList=document.createElement('div')
  routeList.className='routes'
  for(const n of neighbors[c])routeList.append(star(n,true))
  board.append(hub,routeList)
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
const termKey=s=>String(s||'').normalize('NFKC').replace(/\s+/g,'').replace(/^[〜~]+/,'')
const studyByTerm=new Map(journeyIds.map(n=>[termKey(phrases[n]),n]))
additions.forEach((star,i)=>{
 for(const term of star.terms)studyByTerm.set(termKey(term),firstAddition+i)
})
for(const word of Object.keys(imagination))studyByTerm.set(termKey(word),phrases.indexOf(word))
const specificStar=card=>studyByTerm.get(termKey(card['表現']))
const tagged=(r,k)=>(k>=firstAddition||journeyIds.includes(k)) ? specificStar(r)===k : specificStar(r)===k || String(r['関連タグ']||'').split(/[,、]/).some(t=>t.trim().replace(/^概念：/,'概念:')==='概念:'+map[k][0])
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
 b.onclick=()=>openWord(card.ID,true)
 return b
}
function openWord(id,fromCardLink=false){
 voice.stop()
 exampleVoice.stop()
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
 if(fromCardLink && autoSpeak)listenExample()
}
function wordBack(index=stops.length-2){
 exampleVoice.stop()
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
 $('wordTitle').textContent=card['表現']
 $('reading').textContent=card['読み']||''
 $('gloss').textContent=card['英語の意味']||card['英語の近似表現']||''
 $('definition').textContent=card['日本語の意味']||''
 $('example').textContent=String(card['自分の例文']||'').trim()
 $('exampleBlock').hidden=!$('example').textContent
 $('listenExample').hidden=['en','英語'].includes(card['言語'])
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
 const sceneIds=scenesForTerm(card['表現'])
 if(sceneIds.length)box.append(pictureGroup(sceneIds))
 $('fullWord').href='./index.html?from=atlas#/card/'+encodeURIComponent(card.ID)
 $('fullWord').textContent=card.ID
 $('fullWord').setAttribute('aria-label',copy(card.ID+' のカードを開く','Open full card '+card.ID))
 $('fullWord').onclick=saveFlight
 $('pair').hidden=!isPair(card)
 $('pair').open=false
 $('pairLabel').textContent=copy('比較する','Compare')+' · 下回る / 上回る'
 const specific=specificStar(card)
 const dest=specific!=null && specific!==c ? specific : map.findIndex((_,i)=>tagged(card,i))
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

// Match whole expressions, never a substring such as 点 in 手直しの点.
function relatedCard(term,id,aliases=[]){
 const known=id && atStop(id)
 if(known)return known
 for(const spelling of [term,...aliases]){
  const key=termKey(spelling)
  const matches=library.filter(row=>row.ID && termKey(row['表現'])===key)
  if(matches.length===1)return matches[0]
  if(matches.length>1){
   const here=matches.filter(row=>tagged(row,c))
   return here.length===1?here[0]:null
  }
 }
 return null
}
function showComparisons(){
 const box=$('related')
 box.replaceChildren()
 for(const [term,explanation,id,aliases] of comparisons[c]){
  const card=relatedCard(term,id,aliases)
  const row=document.createElement('div')
  const label=card?cardButton(card):document.createElement('strong')
  label.lang='ja'
  label.textContent=term
  if(card)label.setAttribute('aria-label',copy(term+' のカードを開く','Open card for '+term))
  const note=document.createElement('span')
  note.textContent=explanation
  row.append(label,note)
  box.append(row)
 }
}
function pictureGroup(ids){
 return practiceLinks(ids,id=>{
  const d=lifeScenes.find(s=>s.id===id)
  return d.topic+' · '+d.where
 })
}
function links(){
 const scenes=Object.keys(lifeRoutes).filter(id=>lifeRoutes[id].star===map[c][0])
 $('pictureDeck').hidden=!scenes.length
 $('pictureCount').textContent=copy('絵を見て話す','From Life')+' · '+scenes.length
 $('pictures').replaceChildren(pictureGroup(scenes))
 showComparisons()
 const box=$('local')
 box.replaceChildren()
 const list=library.filter(r=>tagged(r,c))
 $('count').textContent=ja?'関連カード · '+list.length:'Related cards · '+list.length
 if(!list.length && extra())box.textContent=copy('同期したカードにこの表現があれば、ここに表示されます。','When you sync a matching card it will appear here.')
 else if(!list.length)box.textContent=ja?'「今日」で同期すると、概念タグの付いたカードがここに表示されます。':'Sync on Today to see cards tagged with this concept.'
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
function sceneLabels(){
 const on=m===IMAGINE
 $('rehearseStart').hidden=!on
 $('rehearseStart').textContent=copy('声に出す · Rehearse','Rehearse this star')
 $('scenes').hidden=$('connect').hidden=!on
 if(!on)return
 buttons('scenes',journey().scenes.map(s=>s[0]),scene,pickScene)
 const links=$('connections')
 links.replaceChildren()
 const word=phrases[c]
 for(const [a,b,jp,en,noteJP,noteEN] of crossings){
  if(a!==word && b!==word)continue
  const target=phrases.indexOf(a===word?b:a)
  const button=document.createElement('button')
  const cue=document.createElement('strong')
  cue.textContent=cues[target]
  cue.lang='ja'
  const text=document.createElement('span')
  const title=document.createElement('b')
  title.textContent=copy(jp,en)+' · '+(ja?phrases[target]:map[target][1])+' ›'
  text.append(title,copy(noteJP,noteEN))
  button.append(cue,text)
  button.onclick=()=>{visit(target,true);$('near').focus({preventScroll:true})}
  links.append(button)
 }
}
function pickScene(n){
 scene=n
 render(true)
 $('scenes').children[n].focus({preventScroll:true})
 $('scenes').scrollIntoView({block:'nearest'})
}
function labels(){
 $('lang').textContent=ja?'EN':'日本語'
 $('mix').textContent=mix?(ja?'戻る':'Exit'):(ja?'ランダム練習':'Shuffle recall')
 navLabels()
 $('core').textContent=mix?'Recall · '+(scores.length+1)+' / 6':(ja?map[c][1]:map[c][0])
 sceneLabels()
 if(mix)return
 const names=ja?['場面','核となる意味','応用']:['Scene','Essence','Transfer']
 if(journey())names.push('✦ Imagine')
 buttons('modes',c<3?names:names.slice(1),c<3?m:m-1,i=>mode(i+(c<3?0:1)))
 const group=m!==IMAGINE && sectors.find(row=>row[3]&&!routes.includes(row)&&row[2].includes(c))
 $('route').hidden=!group
 if(group){
  const ids=group[2]
  $('route').setAttribute('aria-label',group[0])
  $('route').style.setProperty('--group',figures[sectors.indexOf(group)][0])
  buttons('route',ids.map(n=>cues[n]),ids.indexOf(c),i=>visit(ids[i]))
  Array.from($('route').children).forEach((b,i)=>{
   b.setAttribute('aria-label',cues[ids[i]]+' · '+nameOf(ids[i]))
  })
 }
 $('switchView').hidden=m!==1||!extra()?.other
 $('switchView').textContent=otherView ? copy('動作を見る','View action') :
  c===firstAddition ? copy('可能性を見る','View possibility') : copy('結果を見る','View result')
 if(c<3)buttons('places',ja?[['日程','意見','費用'],['灯り','お茶','入館証'],['雨','会場','処理']][c]:cards.slice(c*3,c*3+3).map(x=>x[0]),j%3,place)
 $('advance').textContent=m===IMAGINE?copy('次へ →','Next →'):(ja?['次の場面 →','応用へ →','近くへ →']:['Next scene →','Transfer →','Nearby →'])[m]
 links()
}
function draw(x){
 u=Math.max(0,Math.min(1,x))
 if(m===IMAGINE || extra()?.motif){
  const motif=m===IMAGINE?vignette()[1]:extra().motif
  $('pic').innerHTML=sceneArt(motif,u)
  return
 }
 const point=journeyIds.indexOf(c)
 if(extra()){
  const i=c-firstAddition
  $('pic').innerHTML=starArt(i,u,otherView,groups[Math.floor(i/5)][4])
  return
 }
 $('pic').innerHTML=point>=0?journeyArt(point,u):c<3?art(j,m===1,u):diagram(map[c][0],u)
}
function pauseScene(){cancelAnimationFrame(frame);frame=0;$('play').textContent='↻ Replay'}
$('switchView').onclick=()=>{
 const open=!$('answer').hidden
 otherView=!otherView
 render(true)
 if(open)answer()
}
function play(){
 if(frame){pauseScene();voice.stop();return}
 if(!$('answer').hidden && autoSpeak)listen()
 const start=performance.now()
 $('play').textContent='Pause'
 function tick(t){
  const f=Math.min(1,Math.max(0,(t-start)/(c===1?8500:journeyIds.includes(c)?6200:4500)))
  draw(.5-.5*Math.cos(Math.PI*f))
  if(f<1)frame=requestAnimationFrame(tick)
  else pauseScene()
 }
 frame=requestAnimationFrame(tick)
}
function concept(n,imagine=false){scene=0;otherView=false;c=n;j=n*3;m=imagine&&journey()?IMAGINE:c<3?0:1;idx=c;mix=false;render()}
function transferIndex(){return c<3&&j%3!==0 ? map.length+c*2+(j%3)-1 : c}
function mode(n){
 m=n
 // With three scene choices, give each one a different transfer problem.
 idx=m===2?transferIndex():c
 render(true)
}
function place(n){j=c*3+n;render(true)}
function render(sameConcept=false){
 voice.stop()
 pauseScene()
 $('lesson').hidden=false
 $('finish').hidden=true
 $('switchView').hidden=$('route').hidden=true
 $('navigation').hidden=$('modes').hidden=$('compare').hidden=$('deck').hidden=mix
 $('lesson').classList.toggle('imagining',m===IMAGINE)
 $('head').textContent=m===IMAGINE?journey().title:m===2?'Say it in Japanese.':m===0?sceneCues[c].head:study[c][1]
 $('places').hidden=m!==0
 $('answer').hidden=true
 $('reveal').textContent='Reveal Japanese'
 $('play').hidden=$('pic').hidden=m===2
 $('caption').textContent=m===IMAGINE?vignette()[2]:m===2?prompts[idx][1]:m===0?cards[j][1]:c<3?sceneCues[c].caption:alternate()?.[0]??map[c][2]
 $('caption').hidden=!$('caption').textContent

 $('rating').hidden=!mix
 $('advance').hidden=mix
 $('compare').open=false
 if(m===IMAGINE || !sameConcept || autoDeck)$('deck').open=false
 autoDeck=false
 $('practicePair').hidden=true
 labels()
 if(m!==2){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  $('pic').setAttribute('aria-label',$('caption').textContent+' Use left and right to compare the two ends.')
  draw(still && c!==1 ? 1 : 0)
  if(!still)play()
 }
}
function currentLine(){
 return m===IMAGINE?vignette()[3]:m===0?cards[j][2]:m===1?alternate()?.[2]??map[c][4]:prompts[idx][2]
}
function listen(){
 voice.speak(plainLine(currentLine()))
}
function answer(userAction=true){
 const box=$('answer')
 box.hidden=!box.hidden
 $('reveal').textContent=box.hidden?'Reveal Japanese':'Hide Japanese'
 const line=currentLine()
 $('ref').textContent=map[c][0]+' · '+map[c][1]
 $('word').textContent=study[c][0]
 $('sentence').innerHTML=line.replaceAll('【','<mark>').replaceAll('】','</mark>')
 $('meaning').textContent=m===IMAGINE?vignette()[4]:m===0?cards[j][3]:m===1?alternate()?.[1]??map[c][3]:prompts[idx][3]
 $('nuance').hidden=m!==1
 $('nuance').textContent=m===1?study[c][2]:''
 if(box.hidden){
  voice.stop()
  $('compare').open=false
  $('deck').open=false
  autoDeck=false
  return
 }
 if(userAction && !mix && m!==IMAGINE){
  autoDeck=!$('deck').open
  $('deck').open=$('compare').open=true
 }
 if(userAction && autoSpeak){
  // Restart a finished image with the voice, without imposing motion on still mode.
  if(m!==2 && !frame && !matchMedia('(prefers-reduced-motion: reduce)').matches)play()
  else listen()
 }
 // Keep the Japanese example above the comparisons, even for a long vocabulary list.
 if(userAction){
  const detail=mix||m===IMAGINE?box:$('studyDetail')
  detail.scrollIntoView({block:'nearest'})
 }
}
function advance(){if(m===IMAGINE)pickScene((scene+1)%journey().scenes.length);else if(m===0)place((j+1)%3);else if(m===1)mode(2);else openSky('near')}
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
 voice.stop()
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

const voice=createLessonVoice(lessonURL, $('listen'), $('voiceStatus'))
$('listen').onclick=()=>voice.busy()?voice.stop():listen()
// Read the selected card's own example, even when several words share one concept.
// Capture the ID before the asynchronous pack lookup so rapid hops cannot redirect it.
const exampleVoice=createLessonVoice(async ()=>{
 const id=stops.at(-1)
 await audioReady
 return cardAudio.url(id,'ex')
},$('listenExample'),$('exampleStatus'))
function listenExample(){
 if(!dock.open || $('exampleBlock').hidden || $('listenExample').hidden)return
 exampleVoice.speak($('example').textContent)
}
$('listenExample').onclick=()=>exampleVoice.busy()?exampleVoice.stop():listenExample()
dock.onclose=()=>{if(!dock.open)exampleVoice.stop()}
// The modal leaves the current scene, scroll position and navigation trail intact.
const studio=$('studio')
const studioVoice=createLessonVoice(lessonURL,$('studioListen'),$('studioStatus'))
let practice=[],turn=0,studioFrame=0,blind=false
function stopStudio(){
 cancelAnimationFrame(studioFrame)
 studioFrame=0
 studioVoice.stop()
}
function animateStage(){
 cancelAnimationFrame(studioFrame)
 const id=practice[turn][1]
 const draw=t=>{$('stage').innerHTML=rehearsalArt(id,t)}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(1);return}
 const start=performance.now()
 function tick(now){
  const f=Math.min(1,Math.max(0,(now-start)/3800))
  draw(f*f*(3-2*f))
  studioFrame=f<1?requestAnimationFrame(tick):0
 }
 tick(start)
}
function showTurn(){
 stopStudio()
 const [word,,prompt]=practice[turn]
 $('studioMode').textContent=(blind?'Recall':'Explore')+' · '+(turn+1)+' / '+practice.length
 $('studioTitle').textContent=blind?'What would you say?':'Try saying it with '+word
 $('situation').textContent=prompt
 $('sample').hidden=true
 $('showSample').textContent='Reveal Japanese'
 $('showSample').setAttribute('aria-expanded','false')
 $('reply').textContent=$('reason').textContent=$('seeStar').textContent=''
 $('nextScene').textContent=turn+1===practice.length?'Done ✓':'Next →'
 studio.scrollTop=0
 animateStage()
}
function startStudio(word){
 stopAudio()
 pauseScene()
 blind=!word
 practice=Object.entries(rehearsals).flatMap(([w,rows])=>{
  if(blind)return [[w,...rows[Math.floor(Math.random()*rows.length)]]]
  return w===word?rows.map(row=>[w,...row]):[]
 })
 if(blind){
  for(let i=practice.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[practice[i],practice[j]]=[practice[j],practice[i]]
  }
 }
 turn=0
 showTurn()
 studio.showModal()
}
$('recallStart').onclick=()=>startStudio()
$('rehearseStart').onclick=()=>startStudio(phrases[c])
$('replayScene').onclick=animateStage
$('studioClose').onclick=()=>studio.close()
studio.onclose=()=>{if(!studio.open)stopStudio()}
$('nextScene').onclick=()=>{
 if(turn+1===practice.length){studio.close();return}
 turn++
 showTurn()
}
const speakSample=()=>studioVoice.speak(plainLine(practice[turn][3]))
$('studioListen').onclick=()=>studioVoice.busy()?studioVoice.stop():speakSample()
$('showSample').onclick=()=>{
 const sample=$('sample')
 sample.hidden=!sample.hidden
 $('showSample').setAttribute('aria-expanded',String(!sample.hidden))
 $('showSample').textContent=sample.hidden?'Reveal Japanese':'Hide Japanese'
 if(sample.hidden){studioVoice.stop();return}
 const [word,,,reply,note]=practice[turn]
 $('reply').innerHTML=reply.replaceAll('【','<mark>').replaceAll('】','</mark>')
 $('reason').textContent=note
 $('seeStar').textContent='✦ '+word+' ›'
 if(autoSpeak)speakSample()
 sample.scrollIntoView({block:'nearest'})
}
$('seeStar').onclick=()=>{
 const target=phrases.indexOf(practice[turn][0])
 stopStudio()
 studio.close()
 visit(target,true)
}
function stopAudio(){voice.stop();exampleVoice.stop();stopStudio()}
window.addEventListener('pagehide',stopAudio)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio()})
// Existing inline controls use these entry points.
Object.assign(window,{toggleLang,quiz,goBack,openSky,goHome,skyMode,pin,mode,play,answer,advance,rate,startPair,wordBack,changeBudget})

// A direct link must also work when the atlas is already open in the same tab.
function startFromLink(){
 const groupLink=sectors.findIndex(group=>group[3]&&location.hash==='#'+group[3])
 const key=new URLSearchParams(location.hash.slice(1)).get('concept')
 const imagineKey=new URLSearchParams(location.hash.slice(1)).get('imagine')
 const chosen=imagineKey==null?-1:phrases.findIndex(word=>word===imagineKey&&Object.hasOwn(imagination,word))
 const initial=chosen>=0?chosen:location.hash==='#wrap'?specificStar({表現:'包む'}):map.findIndex(d=>d[0]===key)
 stopAudio()
 choosingBase=false
 if(studio.open)studio.close()
 if(dock.open)dock.close()
 if(sky.open)sky.close()
 trail=[]
 wordHome=null
 concept(initial<0?1:initial,chosen>=0)
 home=state()
 navLabels()
 window.scrollTo(0,0)
 if(location.hash==='#map'||groupLink>=0){
  choosingBase=true
  openSky(groupLink>=0?groupLink:'all')
 }
}
sky.onclose=()=>{
 if(sky.open||!choosingBase)return
 choosingBase=false
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
}
// Preserve the drill and card stack on browser Back. Explicit reloads of a
// shared link should start at its destination, even after a cached old release.
window.addEventListener('pagehide',saveFlight)
let savedWord=null
window.addEventListener('hashchange',()=>{savedWord=null;startFromLink()})
const reloadingLink=location.hash && performance.getEntriesByType('navigation')[0]?.type==='reload'
if(!reloadingLink && [1,2].includes(history.state?.atlas)){
 savedWord=history.state.word
 wordHome=history.state.wordHome||null
 home=history.state.home
 trail=history.state.trail
 restore(history.state.current)
}else startFromLink()
// No card content leaves the device. The built-in exercises work without a sync.
store.getAll('cards').then(rows=>{
 library=rows
 if(!mix){labels();if(sky.open)paintSky();resumeWord(savedWord)}
}).catch(()=>{ $('local').textContent='Local cards unavailable.' })
