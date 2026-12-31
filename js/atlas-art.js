import { starArt, sceneArt } from './essence-stars.js?v=1.52.0'
import { journeyArt } from './essence-journey.js'
import {additions,map,firstAddition} from './essence-lessons.js?v=1.56.0'

// The atlas and theater share the exact same frame for a given concept.
export {sceneArt,journeyIds,groups,phrases}
export function conceptArt(c,u,other=false,place=null){
 const i=c-firstAddition, star=additions[i]
 if(star?.motif)return sceneArt(star.motif,u)
 if(star)return starArt(i,u,other,groups[Math.floor(i/5)][4])
 const point=journeyIds.indexOf(c)
 if(point>=0)return journeyArt(point,u)
 return c<3?art(place??c*3,place===null,u):diagram(map[c][0],u)
}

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
const phrases=['あくまで','〜うちは','〜に応じて','下回る','あり得る','自体','ありつつ','引き継ぐ','束ねる','切り分ける','絞り込み','ずらす','実害','っていうか','味わい','軽微','前倒し','因果関係','照合する','遡る','引っかかる','切り替わる','〜からなる','〜を前提に','狙い','手がかり','その旨','バッチを走らせる','こだわり','防ぐ','見失う','点・件','結果が出る','その都度','申請が通る',...journeyTerms,...additions.map(s=>s.phrase)]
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
