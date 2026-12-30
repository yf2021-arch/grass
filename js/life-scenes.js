import {walkArt} from './life-walk.js'
import {branchArt} from './life-branches.js'
import {directionArt} from './life-direction-art.js'
import { creek } from './creek.js'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("")
const ink='#193e46',jade='#136657',mint='#9bcfbd',paper='#fff9e8',orange='#c65330',gold='#ffc065',blue='#2c7b8c'
const R=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
const P=(d,f='none',s='none',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const T=(x,y,t,c=ink,n=17,a="middle")=>`<text x="${x}" y="${y}" fill="${c}" font-size="${n}" font-family="system-ui,sans-serif" font-weight="650" text-anchor="${a}">${t}</text>`
const G=(x,y,body,o=1)=>`<g transform="translate(${x} ${y})" opacity="${o}">${body}</g>`
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const light=(x,y,n)=>P('M'+x+' '+y+'h'+n,'none','#fff4c4',2)
const check=(x,y,c=paper)=>G(x,y,P('M-7 0l5 5 10-11','none',c,3.6))
function rail(t){
 const sky=R(0,0,480,300,'url(#sunset)')+C(360,83,44,'#fff6ce')+
 G(-t*16,0,P('M0 74Q20 64 39 66Q60 40 90 62Q113 58 126 71L194 75Z M206 34Q238 23 253 30Q265 19 284 29L311 34Z',paper),.65)+
 P('M0 157 Q49 102 99 129 T183 111 Q201 94 229 108 T300 121 Q328 119 385 131 T480 100 V197H0','#b4c1b3')+
 seq(23,i=>R(i*23,163-i*37%43,18+i%4,66,'#839d9a',0))+
 G(76,80,P('M-12 77L0 3 12 77M-6 34H6M-9 55H9','none',blue,2)+R(-7,21,14,7,blue))+
 R(0,188,480,112,'url(#water)',0)+seq(34,i=>G(0,0,light(i*103%460,197+i*37%99,12+i%4*9),.4))+
 seq(15,i=>light(342+i*11%23,189+6*i,9+i%5*7))
 const pillars=[45,231,417].map(x=>G(x,161,P('M-12 0H12L16 60H-16Z','#495e5b')+R(-21,1,42,8,ink)+R(-18,58,36,8,ink)+G(0,67,P('M-16 0H16L8 32H-8Z',ink),.28))).join('')
 const bridge=R(0,151,480,11,ink,0)+R(0,162,480,6,'#ab4429',0)+seq(9,i=>G(i*62-17,168,P('M0 0L31 19 62 0','none','#aa482d',5)))+R(0,184,480,5,'#9f4329',0)
 const car=R(0,0,114,33,paper,6)+R(0,19,114,6,orange,0)+R(0,29,114,4,'#668688',1)+seq(6,i=>R(5+18*i,5,14,11,ink,2))+R(29,-3,53,3,'#668688')+C(18,34,4,ink)+C(95,34,4,ink)
 const train=G(-315+379*t,114,seq(3,i=>G(i*117,0,car))+G(347,0,P('M0 0H7Q13 0 18 17V28L12 33H0Z',paper)+P('M4 4H11L16 16H4Z',ink)+R(0,19,17,6,orange)+C(14,22,2,paper)))
 const cables=seq(4,i=>G(i*173-25,79,P('M0 76V0H24M0 17L18 0M0 11Q86 21 173 11','none','#425559',2)))
 const bank=P('M0 274Q77 260 135 300H0 M480 236Q421 240 373 300H480Z',ink)+seq(19,i=>C(i%2?i*4:477-i*4,279-(i*23%32)+i*1.6,12+i%4*5,i%3?jade:'#397f6e'))
 return sky+pillars+bridge+cables+train+bank+P('M153 51q6-1 10 4q2-7 8-8 M186 62q5 0 9 4q1-6 7-6','none',ink,2)
}
function data(t){
 const ids=[6,23,32,44,57,71,82]
 return R(0,0,480,300,'#dceae4')+R(29,23,422,254,paper,19)+T(55,58,'12 / 28',ink,18,'start')+T(188,58,'A 部',ink,18)+T(423,58,'100',ink,18,'end')+P('M49 75H431','none','#cddad2',2)+
 seq(100,i=>{let k=ids.indexOf(i),on=k>=0&&t>=k*.09;return R(53+i%10*18,91+Math.floor(i/10)*17,14,13,on?jade:'#cfdcd6')})+
 G(242,110,P('M6 0H58 Q65 0 60 7 L44 25 Q40 30 40 38 V58 Q40 62 36 64 L28 68 Q24 70 24 65 V38 Q24 30 20 25 L4 7 Q-1 0 6 0Z','#eab35a')+P('M33 77 Q33 93 50 93 H70 M62 85L71 93 62 101','none',orange,3))+
 R(321,91,105,165,ink,12)+seq(7,i=>G(335,106+16*i,R(0,0,76,10,jade)+R(0,0,76,10,mint),t>=i*.09?1:.15))+T(373,240,ids.filter((_,i)=>t>=i*.09).length+' 件',paper,21)
}
function permit(t){
 return R(0,0,480,300,'#e6e6d4')+R(28,22,424,256,paper,18)+T(53,59,'交通費補助',ink,21,'start')+R(289,35,139,34,ink,17)+T(358,58,'5 km 以上',paper)+P('M50 78H429','none','#d5e1dc',2)+
 [2,5,8].map((n,i)=>G(65,115+i*58,C(0,0,18,'#d3e5e2')+T(0,6,'ABC'[i])+R(34,-9,225,18,'#e9ece2')+R(34,-9,Math.max(0,n*26*t),18,n*t>=5?jade:'#92afa5')+T(267,6,n+' km',ink,16,'start')+G(338,0,C(0,0,15,i?jade:'#d8ddd3')+(i?check(0,0):P('M-6 0h12','none',ink)),t>.88?1:0))).join('')+
 P('M229 87V264','none',orange,2)
}

const clamp=t=>Math.max(0,Math.min(1,t))
function listen(t){
 // Both meters belong to the listener. Only the colleague has a speech bubble.
 const person=(speaker)=>{
  const face=speaker?'#cc8c5b':'#ffbf86',coat=speaker?jade:blue
  return G(speaker?67:410,103,
   P('M-60 57Q-56 22-9 23H9Q54 22 60 57Z',coat)+
   R(-11,8,22,31,face,8)+C(0,-8,32,face)+
   (speaker?P('M-29 2Q-45-45-6-45Q27-48 32-30L1-22-12-5-22 13Z',ink):
    P('M26 10Q51-21 19-40Q-16-54-32-24Q-4-28 11-6L16 15Z',ink))+
   C(speaker?-22:22,-3,7,face)+C(speaker?15:-16,-12,3,ink)+
   (speaker?R(13,1,12,4+5*Math.abs(Math.sin(38*t)),ink,4):
    P('M-26-20l12-6M-22 7Q-17 2-8 6','none',ink,3)+
    G(39,-10,P('M0-8Q-10 4 0 8Q10 4 0-8Z',blue))))
 }
 const row=(y,name,n,col)=>T(42,y+7,name,ink,19,'start')+
  seq(10,i=>R(156+28*i,y-11,23,23,i<n?col:'#d7e2dc',7))
 return R(0,0,480,300,'#e6eeea')+
  R(13,12,108,33,jade,16)+T(67,35,'同僚',paper,19)+
  R(355,12,110,33,blue,16)+T(410,35,'あなた',paper,19)+
  person(true)+person(false)+R(134,35,180,76,paper,24)+
  P('M137 77Q129 98 104 102Q129 107 161 99Z',paper)+
  seq(19,i=>{let h=8+Math.abs(Math.sin(12*i+22*t))*34
   return R(150+i*8,72-h/2,4.6,h,jade)})+
  seq(3,i=>G(324+13*i,85,P('M0-20Q16 0 0 20','none',blue,4),.45+.55*Math.abs(Math.sin(i-17*t))))+
  P('M369 181L392 143 416 180Z',paper)+R(16,170,448,119,paper,21)+
  row(205,'聞こえた',Math.min(10,1+Math.floor(t*10)),blue)+
  row(254,'理解した',Math.min(5,Math.floor(t*5.7)),orange)
}
function incident(t){
 // Compare two investigations of the same failure. Preserve both outcomes in the still.
 const phase=clamp((t-.32)*2.4)
 const panel=(x,logged)=>G(x,19,
  R(0,0,208,203,paper,18)+T(104,32,logged?'ログあり':'ログなし',logged?jade:ink,21)+
  R(15,47,178,96,ink,10)+C(38,69,11,'#e0734c')+T(38,75,'!',paper,16)+T(56,75,'処理失敗',paper,17,'start')+
  (logged?
   G(0,0,R(29,88,149,40,'#30655f',6)+T(103,115,'ID 重複',gold,21),phase):
   P('M93 108h22','none','#abc4bc',4))+
  G(0,0,C(45,171,15,logged?jade:orange)+(logged?check(45,171):T(45,178,'?',paper,20))+
   T(70,178,logged?'原因特定':'原因不明',logged?jade:orange,21,'start'),logged?clamp(4*t-2.35):clamp(5*t)),logged ? .21+.79*phase : 1)
 const bulb=C(0,0,23,'#f9bd53')+P('M-7-4L0 4 7-4M0 4V20','none',ink,3)+
  R(-9,17,18,9,ink,4)+seq(5,i=>`<g transform="rotate(${(i-2)*44})">${P('M0-29v-6','none',orange,3)}</g>`)
 return R(0,0,480,300,'#d7ebe5')+panel(16,false)+panel(256,true)+
  seq(13,i=>C(240,50+i*12,1.8,'#7aaba3'))+
  G(0,0,P('M109 228Q119 257 193 257 M365 228Q355 257 287 257','none','#639b8c',3)+G(240,257,bulb),clamp(t*5-3.8))
}
export const gradients=grad('walkDusk','#bb8797','#ffd18c')+grad('sunset','#90c8cf','#ffd293')+grad('water','#669f9d','#236376')
export const drawings={rail,data,listen,incident,permit,creek}

// All sets use the same 480 × 300 drawing surface as the original set.
const ease=(t,a=0,b=1)=>{const n=clamp((t-a)/(b-a));return n*n*(3-2*n)}
const turn=(x,y,r,body,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const stroke=(d,c=ink,w=3)=>P(d,'none',c,w)
const dots=(d,c,w=3)=>`<g stroke-dasharray="5 7">${stroke(d,c,w)}</g>`
const label=(x,y,w,text,c=ink)=>G(x,y,R(-w/2,-17,w,34,c,17)+T(0,7,text,paper,19))
const leaf=(x,y,r,s=1,col=jade)=>turn(x,y,r,P('M0 0Q-23-19 0-46Q23-19 0 0Z',col)+stroke('M0 0V-32',mint,1.6),s)
const ok=(x,y)=>C(x,y,14,jade)+check(x,y)
// The bridge spans the frame. The path recedes through two arches towards daylight.
function arch(t){
 const v=ease(t,.02,.94),y=276-126*v,x=242+34*(1-v)**2-8*v
 const s=1.08-.68*v, pedal=Math.sin(t*39)
 const rider=oval(0,0,24,5,'#93755d')+R(-5,-44,10,44,ink,5)+R(-1,-35,2,31,'#84aaa6')+
  stroke('M-24-59H24M0-56V-30',ink,4)+
  seq(2,i=>{
   const a=i?1:-1,h=-19+a*pedal*11
   return stroke(`M${a*8}-45L${a*16} ${h-14} ${a*11} ${h}`,ink,10)+
    stroke(`M${a*8} ${h}h${a*8}`,paper,5)
  })+stroke('M-11-78L-23-67 -23-58M11-78L23-67 23-58','#e58939',9)+
  P('M-13-42Q-24-80-11-84Q0-90 11-84Q24-80 13-42Z','#ee612e')+
  R(-11,-78,22,28,gold,7)+R(-9,-65,18,10,'#b84825',4)+
  C(0,-94,12,ink)+P('M-15-95Q-13-114 0-111Q13-114 15-95Z',gold)+
  stroke('M0-109V-100',orange,3)+R(-9,-44,18,6,ink)+C(0,-36,4,'#fe4626')
 const trail=`M276 276Q${276-38*v} ${276-63*v} ${x} ${y}`
 return R(0,0,480,300,'url(#sunset)')+C(262,103,21,'#fff4b9')+
  P('M0 128Q145 67 237 125Q330 57 480 119V280H0','#76ad99')+
  seq(5,i=>G(154+i*36,117-(i*31%21),R(0,0,31,36,paper)+P('M-4 0L15-16 35 0Z','#b76641')+R(12,10,8,20,jade)))+
  R(0,136,480,164,'#6fa47d')+P('M0 300L208 136H262L451 300Z','#f7d497')+
  P('M0 300L142 188L302 136H480V300Z','url(#water)')+
  P('M0 300L207 136H267L407 300Z','#f4d398')+
  P('M37 234L151 179L302 178L353 234Z','#b19c80')+
  P('M0 45H480V242H370L315 175V138C315 48 160 48 160 138V175L90 242H0Z','#405d60')+
  stroke('M160 176V138C160 48 315 48 315 138V176','#274b51',8)+
  P('M0 42H480V245H376V158C376 16 104 16 104 158V245H0Z','#ad7151')+
  seq(6,i=>stroke(`M0 ${79+i*29}H91M389 ${79+i*29}H480`,'#cd9369',3))+
  stroke('M104 237V158C104 16 376 16 376 158V237','#f4c791',16)+
  R(0,37,480,16,ink)+seq(21,i=>R(24*i,8,4,29,ink))+R(0,6,480,5,ink)+
  G(312-127*v,0,C(0,7,5,ink)+R(-5,12,10,13,orange)+stroke('M-3 24L-8 36M3 24L8 36',ink,4))+
  seq(8,i=>light(413+i*29%58,251+i*29%48,11+i%5*4))+
  stroke('M405 300L302 178',paper,4)+
  dots(trail,'#a54a26',4)+G(0,0,stroke('M237 222L244 204 257 218','#a54a26',4),ease(v,.58,.72))+
  turn(x,y,1.2*Math.sin(t*26),rider,s)+
  leaf(14,300,-15,1.7)+leaf(20,300,43,1.5)+leaf(479,300,-29,1.3)
}
function filter(t){
 const a=ease(t,.07,.4),b=ease(t,.46,.79)
 const chip=(x,text,v)=>G(x,41,R(-86,-20,172,40,v>.5?jade:'#bbd1c8',12)+T(0,7,text,v>.5?paper:ink,19))
 return R(0,0,480,300,'#d7e8e0')+chip(118,'店舗　A 店',a)+T(220,48,'＋',ink,21)+chip(323,'未発送',b)+
 R(27,76,426,203,paper,18)+T(76,105,'注文')+T(171,105,'店舗')+T(280,105,'状態')+
 seq(4,i=>{
  const shop=i%2===0,ready=i<2,on=shop&&ready
  const discard=shop?(!ready?b:0):a
  return G(0,131+38*i,R(39,-17,402,35,on&&b>.5?'#bbe6c7':i%2?'#eeeade':'#f9f6ed',8)+
   G(0,0,T(78,6,'#0'+(i+1))+T(170,6,shop?'A 店':'B 店',shop&&a>.5?jade:ink,18)+
    T(280,6,ready?'未発送':'発送済',ready&&b>.5?jade:ink,18),1-.56*discard)+
   (on&&b>.5?ok(404,0):discard>.5?stroke('M395 0h18','#a16553',3):''))
 })+T(400,105,(b>.5?1:a>.5?2:4)+' 件',jade,18)
}
const head=(x,y,n)=>G(x,y,
 P('M-49 54Q-46 8 0 14Q47 8 49 54Z',[blue,jade,'#875a68'][n])+
 C(0,-7,32,['#efad74','#b9724e','#f5b782'][n])+
 P(['M-33-2Q-38-49 3-44Q28-44 36-21Q4-27-33-2','M-32-8Q-38-53 10-42Q40-38 31-7Q0-22-25-13Z','M-33 8Q-45-30-16-42Q41-59 34 27L20 19L10-24Q-6-7-33-7'][n],ink)+
 C(-11,-6,2.8,ink)+C(11,-6,2.8,ink)+stroke('M-7 7Q0 14 7 7',ink,2.6)+
 (n===1?stroke('M-23-13H-4V0H-23ZM4-13H23V0H4ZM-4-9H4',ink,2):''))
function relay(t){
 const a=ease(t,.04,.42),b=ease(t,.58,.96),x=69+171*(a+b)
 const msg=R(-52,-26,104,52,orange,12)+T(0,8,'15:00',paper,24)+P('M-10 24L0 35 10 24Z',orange)
 return R(0,0,480,300,'#f3e3ca')+C(240,157,79,'#cde4d5')+
 seq(3,i=>head(69+171*i,152,i)+label(69+171*i,241,124,['あなた','リーダー','お客様'][i],i===1?jade:ink))+
 seq(2,i=>G(123+171*i,147,dots('M0 0Q29-25 60 0',jade,3)+stroke('M56-11L63 1 50 2',jade)))+
 G(69,64,msg,.26*a)+G(240,64,msg,.32*b)+G(x,64-21*Math.sin((a+b)*Math.PI),msg)+G(454,100,ok(0,0),b)
}
function clay(t){
 const pot=(i,v)=>{
  const paint=['#be7553','#de9862','#18776c'][i],tilt=[-13,7,0][i]
  return G(0,0,oval(0,8,64,12,'#8f604a')+oval(0,3,64,12,'#dfab78')+
   `<g transform="scale(1 ${.18+.82*v})">`+R(-23,-12,46,13,paint)+
   P(['M-54-36Q-48-7-18-6H20Q59-14 47-70Q8-40-54-36','M-55-79Q-58-28-20-6H20Q50-12 55-66Z','M-59-77Q-56-17-21-6H21Q56-17 59-77Z'][i],paint)+
   turn(i===0?-3:0,[-53,-72,-77][i],tilt,oval(0,0,54+i*2,13,'#ffe2b1')+oval(0,0,48+i*2,9,i===2?jade:'#8c503e'))+
   (i===2?stroke('M-52-51Q0-27 52-51M-50-43Q0-19 50-43',paper,3):'')+'</g>')
 }
 return R(0,0,480,300,'#eadfc7')+R(0,179,480,121,'#b2754e')+
  seq(7,i=>stroke('M0 '+(198+16*i)+'q150 -10 280 0t241 0','#ca8a56',2))+
  seq(3,i=>G(82+158*i,212,pot(i,ease(t,.24*i,.27+.24*i))+T(0,57,['初日','2週目','今日'][i],paper,21)))+
  seq(2,i=>G(159+i*158,144,stroke('M-5-8Q10 0 -5 8','#966144',4)))+
  G(240,44,label(0,0,144,'陶芸教室'))+G(419,100,stroke('M-8 0H8M0-10V10M21 9v11M15 15H27',orange,4),ease(t,.72,.94))
}
function gateway(t){
 const v=ease(t)
 return R(0,0,480,300,'#dcece8')+R(18,54,127,174,ink,14)+
  seq(3,i=>G(31,73+i*47,R(0,0,101,37,'#496c74',7)+C(13,18,4,mint)+T(62,25,'#0'+(i+1),paper,18)))+
  R(326,29,137,210,ink,18)+R(335,40,119,183,paper,12)+R(376,45,40,6,ink)+T(394,78,'注文',ink,19)+
  stroke('M149 138C173 90 290 90 317 138',jade,5)+stroke('M299 134L318 140 316 121',jade,5)+
  R(200,68,69,101,blue,18)+T(235,128,'API',paper,25)+
  seq(3,i=>{
   const p=ease(v,.18*i,.62+.18*i)
   return G(85+p*309,92+i*47-68*Math.sin(p*Math.PI)+p*(17-i*10),
    R(-37,-15,74,30,gold,7)+T(0,6,'#0'+(i+1),ink,18),clamp(12*p))
  })+T(82,266,'外部システム',ink,18)+T(394,266,'アプリ',ink,18)+
  G(235,207,T(0,0,'3 件',jade,24),ease(v,.77,.98))
}
function approval(t){
 const v=ease(t,.26,.63)
 const form=(x,passed)=>G(x,56,R(-83,4,166,197,'#c6bca6',10)+R(-86,0,166,195,paper,9)+
  T(-3,33,'経費申請',ink,21)+T(-3,60,'No. 032',blue,17)+R(-65,76,125,4,'#d7dcca')+
  seq(4,i=>R(-65,95+i*19,116-i%2*24,6,'#b4c6bd'))+
  (passed?G(29,145,turn(0,0,-14,C(0,0,42,orange)+C(0,0,37,paper)+C(0,0,34,orange)+C(0,0,31,paper)+T(0,8,'承認',orange,23)),v):
  G(17,143,C(0,0,30,ink)+C(0,0,26,'#ffe4a7')+stroke('M0-19V0L16 6',ink,4))))
 return R(0,0,480,300,'#e9dec7')+T(119,35,'審査中',ink,19)+form(119,false)+
  stroke('M220 151H255M244 140L256 151 244 162',jade,4)+form(365,true)+
  G(393,199-250*Math.abs(2*ease(t,.14,.91)-1),R(-49,-17,98,20,'#94432b')+R(-18,-83,36,72,ink,15)+C(0,-94,33,ink),1-ease(t,.55,.86))+
  G(365,35,T(0,0,'審査完了',jade,19),ease(t,.7,.9))
}

function stems(t){
 const v=ease(t,0,.62),tie=ease(t,.56,.92)
 const stem=i=>{
  const x=240+(i-3)*60*(1-v),r=(i-3)*10*v,y=186
  const a=-115+14*(i%3),col=['#e57a47','#f5aa38','#ea9789'][i%3]
  return turn(x,y,r,stroke('M0 65V'+a,jade,5)+leaf(0,-32,i%2?49:-47,.89,i%2?'#44885a':'#759e44')+
    G(0,a,seq(7,k=>turn(0,0,360*k/7,oval(0,-14,9,15,col)))+C(0,0,11,'#994125')+C(-2,-2,6,gold)))
 }
 return R(0,0,480,300,'#f4e7cf')+C(240,148,144,paper)+
  seq(7,i=>stem([6,0,5,1,4,2,3][i]))+
  G(240,189,stroke('M0 1Q-35-34-55-15C-84 14-34 25 0 0 Q38-32 54-13C74 17 34 26 0 1M0 0Q-43 34-43 60M0 0Q45 33 46 60','#a33d37',12)+R(-15,-12,30,25,'#da6240',6),tie)+
  G(240,277,P('M-167 0Q-102-33-20-3T170-10','none','#af4938',10),1-ease(t,.25,.57))
}
function shift(t){
 const x=76+49*ease(t,.15,.78)
 return R(0,0,480,300,'#e2e8db')+R(31,16,418,268,paper,10)+
  G(x,54,R(0,0,297,183,'#add5e4',4)+C(224,47,29,'#ffe193')+
   P('M0 83Q59 41 151 93T297 76V183H0Z','#468b8c')+P('M0 114Q147 77 297 127V183H0Z','#276572')+
   R(75,69,32,60,paper)+R(75,86,32,18,orange)+R(72,56,38,15,ink)+R(81,41,21,16,gold)+P('M69 41L91 22 113 41Z',orange)+
   P('M0 103Q42 97 63 111Q111 91 151 158L201 182H0Z','#275949')+
   seq(12,i=>light(160+i*64%121,120+i*23%50,12)))+
  dots('M76 54H373V237H76Z',ink,3)+
  G(0,0,stroke('M76 244V260M125 244V260M77 253H124M113 246L124 253 113 260',orange,3)+
   stroke('M373 30V45M422 30V45M373 37H422M411 30L422 37 411 44',orange,3),ease(t,.62,.95))
}
const notebook=R(-27,-33,54,66,'#bc6b30',5)+R(-20,-33,5,66,gold)+R(-8,-19,28,21,paper,3)+stroke('M-3-12h16M-3-6h14',ink,2)
function handover(t){
 const v=ease(t,.18,.75),x=111+251*v
 const headset=stroke('M-35-4C-39-66 38-66 35-4V8Q35 23 17 20',ink,6)+R(-39,-13,12,28,ink,5)+R(28,-13,12,28,ink,5)+C(15,20,5,orange)
 return R(0,0,480,300,'#f0e5d3')+R(0,199,480,101,'#c9a172')+
  G(0,0,head(111,137,1)+label(111,36,133,'午前の担当'),1-.55*v)+head(362,137,0)+label(362,36,154,'あなた・午後',blue)+
  dots('M171 146Q238 80 305 146',jade,4)+stroke('M287 145L305 146 305 128',jade,4)+
  G(x,137-44*Math.sin(v*Math.PI),headset)+
  G(x,225-24*Math.sin(v*Math.PI),notebook)+
  G(236,242,R(-50,-21,100,43,ink,7)+seq(9,i=>R(-28+i%3*19,-12+Math.floor(i/3)*10,12,5,paper))+
   stroke('M-50-20Q-66-62-28-54T24-54Q66-57 50-20',ink,13))+
  G(411,131,stroke('M0-6q11 7 0 14M8-14q23 15 0 30M18-23q31 22 0 46',orange,4),v)
}
function isolate(t){
 const test=(y,n,live)=>G(0,y,R(19,-57,442,115,paper,15)+
  R(39,-38,63,76,ink,9)+R(48,-26,44,6,blue)+R(48,-11,44,6,blue)+C(80,21,6,mint)+
  stroke('M104 9C169-44 177 56 255 4',n?jade:orange,7)+R(98,-1,14,19,ink)+R(248,-6,15,19,ink)+
  label(181,-23,66,n?'B':'A',n?jade:orange)+
  R(263,-41,168,76,ink,8)+R(339,31,15,12,ink)+R(309,41,74,6,ink)+
  (n?G(0,0,R(272,-32,150,58,'#89c7c1')+C(390,-15,10,gold)+P('M272 0Q300-21 345 4T422-2V26H272Z',jade)+ok(414,20),live):T(346,5,'信号なし',paper,19)))
 return R(0,0,480,300,'#c9e0da')+test(72,0,1)+G(0,0,test(226,1,ease(t,.64,.84)),.22+.78*ease(t,.24,.6))+
  G(181,149,stroke('M0-13V11M-9 3L0 12 9 3',ink,4),ease(t,.2,.4))
}
function replace(t){
 const a=ease(t,.08,.41),b=ease(t,.52,.94)
 const sheet=(isNew)=>R(-67,-85,134,170,paper,6)+R(-67,-85,134,43,isNew?jade:'#9c6451')+
  T(0,-56,isNew?'新時刻表':'旧時刻表',paper,21)+seq(3,i=>T(0,-12+35*i,(8+i)+':'+(isNew?'30':'00'),ink,22))
 return R(0,0,480,300,'#dce6da')+R(168,18,285,265,'#835d46',14)+R(179,30,263,241,'#ce9c61',11)+
  dots('M240 61H380V239H240Z',ink,2)+
  turn(310-226*a,150+12*a,-10*a,sheet(false))+turn(310+310*(1-b),150,10*(1-b),sheet(true))+
  C(310,75-32*Math.sin(Math.PI*a)-28*Math.sin(Math.PI*b),9,orange)+
  G(195,150,stroke('M-23 0H22M10-11L22 0 10 11',ink,5),a)+G(376,233,ok(0,0),b)
}
function each(t){
 const time=['09:05','10:20','11:45']
 return R(0,0,480,300,'#d5e6df')+
  seq(3,i=>{
   const came=ease(t,i*.31,.14+i*.31),wrote=ease(t,.14+i*.31,.3+i*.31)
   return G(83+157*i,0,R(-71,15,142,269,paper,14)+G(0,0,label(0,43,108,time[i])+
    turn(0,107,0,head(0,0,i),.81)+P('M-68 150H67V166H-68Z','#bd8e5b'),.14+.86*came)+
    G(0,0,stroke('M0 169V190M-6 184L0 192 6 184',jade,3),came)+
    R(-59,199,118,70,'#dce6dc',7)+T(0,220,'受付簿',ink,16)+G(0,0,T(-12,249,time[i],jade,18)+check(39,242,jade),wrote))
  })
}

const drop=(x,y,s=1)=>turn(x,y,0,P('M0-12C-5-3-14 8 0 11C13 10 7-4 0-12','#3697b3'),s)
const spray=(x,y,t)=>seq(5,i=>{const v=(t*3+i/5)%1;return drop(x+16*Math.sin(i*32),y+v*42,.44)})
function overflow(t){
 const v=ease(t,0,.66),o=ease(t,.58,.92)
 return R(0,0,480,300,'#bee0dc')+seq(6,i=>stroke('M'+(39+i*82)+' 0V238','#e1f2ec',2))+
  seq(3,i=>stroke('M0 '+(51+79*i)+'H480','#e1f2ec',2))+R(0,238,480,62,'#94bebd')+
  R(64,38,28,93,ink,9)+stroke('M77 47H132Q147 47 147 69',ink,15)+R(133,64,28,14,blue)+
  R(140,78,14,108,'#42a6c4')+R(113,218,26,42,ink)+R(341,218,26,42,ink)+
  P('M46 119H434L406 201Q392 237 352 237H125Q88 237 75 200Z',paper)+
  R(54,106,372,34,paper,17)+R(83,148,307,66,'#cfe9e7',25)+
  R(83,185-v*73,307,29+73*v,'#419fbc',18)+
  G(0,0,oval(329,264,122*o,15,'#61b2ca')+
   P('M70 117Q135 105 195 114T340 112Q380 105 398 125C416 163 384 209 366 184S365 132 342 136C313 142 350 235 314 239C287 245 316 123 275 134Q145 143 70 125Z','#48a7c5')+
   spray(378,193,t)+spray(312,222,t)+stroke('M302 125Q321 130 315 179','#a9e4df',4),o)+
  G(0,0,seq(7,i=>C(119+i*10,108+7*Math.sin(22*t+i),3+i%5,paper)),v)
}
function parking(t){
 const x=249+39*ease(t),y=351-200*ease(t,0,.78)
 return R(0,0,480,300,'#526b72')+seq(3,i=>R(0,49+82*i,480,2,'#607980'))+
  stroke('M20 260V26H460V260 M165 26V260M315 26V260',paper,6)+
  seq(3,i=>T(95+145*i,153,17+i,'#81979b',38))+
  G(x,y,R(-63,-68,126,30,ink,4)+R(-63,40,126,30,ink,4)+R(-56,-99,112,198,'#f4ac47',28)+
   P('M-47-41Q0-65 47-41L38-12H-38ZM-36 46H36L46 70Q0 82-46 70Z',ink)+
   R(-37,-6,74,47,'#ffd480',12)+R(-43,-88,27,10,paper)+R(16,-88,27,10,paper)+R(-43,82,24,10,orange)+R(19,82,24,10,orange))+
  G(0,0,dots('M315 39V254',paper,4)+R(317,75,30,154,'#b7362677')+
   stroke('M316 263V278M346 263V278M316 271H346',gold,4),ease(t,.71,.98))
}
function leak(t){
 const v=ease(t,.29,.75)
 return R(0,0,480,300,'#dbecd3')+C(404,46,56,'#ffe1a6')+
  P('M0 179Q67 102 194 157T480 152V300H0','#96bd73')+
  R(0,73,77,76,'#b67952',8)+R(49,88,50,43,ink,6)+
  stroke('M95 108C160 30 216 155 294 86',jade,20)+stroke('M95 105C160 27 216 152 294 83','#8fc9a2',5)+
  turn(296,87,-18,R(-15,-16,45,32,ink,6)+R(18,-24,16,48,blue))+
  seq(5,i=>dots(`M330 77Q${366+i*21} 56 ${358+i*29} 157`,'#2985a6',3))+
  seq(3,i=>G(356+53*i,206+i%2*17,leaf(-4,0,-44,.86)+leaf(5,0,31,.86)+
   stroke('M0 0V-40',jade,4)+seq(6,j=>turn(0,-40,j*60,oval(0,-13,9,14,i===0?orange:paper)))+C(0,-40,9,gold)))+
  R(329,221,151,16,'#94603b')+R(337,235,140,39,'#bd8156')+
  stroke('M193 91l7 8-6 4 7 10',ink,4)+
  oval(201,259,82*v,15*v,'#4c99b2')+
  seq(3,i=>{const a=(t*3+i/3)%1;return G(0,0,drop(199,118+a*a*138,.59+a*.36),clamp((t-.06-i*.06)*10))})+
  G(0,0,stroke('M177 245l-9-8m45 8 9-8M192 253h14',paper,3),v)
}
function tilt(t){
 const v=ease(t,.13,.92)
 const boxes=seq(5,i=>G(-142+i%3*51+77*(1-v),-52-49*Math.floor(i/3),
  R(0,0,48,48,'#bb6845',4)+R(4,4,40,40,'#e9a65d',3)+stroke('M6 6L42 42M42 6L6 42','#a95b38',4)))
 return R(0,0,480,300,'#c8e7e1')+C(378,65,40,'#ffd28e')+
  P('M0 112Q76 55 171 133T334 127Q398 73 480 121V203H0','#8cb7a8')+
  R(0,164,480,136,'#428e9a')+turn(240,166,-11*v,boxes+
  P('M-205-5H204L145 58Q131 65 109 65H-125Q-175 61-205-5Z',ink)+
  stroke('M-202 0H200',orange,11)+seq(7,i=>C(-127+i*42,26,7,paper)))+
  P('M0 220Q44 211 92 226T204 225T363 217T480 225V300H0','#286c7b')+
  seq(15,i=>light((i*77+53*t)%510-20,236+i*33%64,12+i%5*6))+
  G(0,0,dots('M18 164H462',paper,2.5),v)
}
function spill(t){
 const v=ease(t,.17,.58),o=ease(t,.42,.91)
 return R(0,0,480,300,'#c8dfda')+R(0,167,480,133,'#d6a06c')+
  P('M0 300V240H480V300','#b87f51')+turn(382,213,9,R(-70,-40,140,80,paper,5)+seq(5,i=>R(-50,-25+i*11,85+i%2*16,4,'#958879')))+
  G(260,218,oval(0,0,122*o,31*o,'#81422c')+oval(59,13,90*o,26*o,'#81422c')+
   seq(7,i=>oval(116+i*11,-10+i%3*17,3+i%4,3,'#7a4128')),o)+
  turn(176+37*v,219-42*v,88*v,
   stroke('M-36-87Q-99-94-74-47Q-67-33-40-32',jade,14)+R(-45,-113,90,113,jade,14)+
   R(-34,-98,68,86,'#dbebde',8)+R(-34,-53,68,41,'#77442d',7)+
   R(-49,-119,98,14,jade,4)+stroke('M-23-83v45',paper,6))+
  G(0,0,P('M323 157Q374 174 345 213L293 217Q333 202 323 157Z','#81422c'),o)+
  G(112*ease(t,0,.28)-68*ease(t,.35,.83),0,stroke('M-62 35L33 113 88 2',ink,64)+stroke('M-62 30L33 105 88-4',blue,57))+
  G(0,0,stroke('M103 92L91 74M123 86L124 68M91 114L70 109',orange,5),Math.sin(v*Math.PI))
}
function collapse(t){
 const v=ease(t,.17,.92)
 const blocks=seq(12,i=>{
  const row=Math.floor(i/2),start=214+52*(i%2)
  const a=ease(t,.12+(5-row)*.06,.65+(5-row)*.058)
  const end=[214,266,155,313,94,392,61,353,163,224,324,412][i]
  return turn(start+(end-start)*a,247-row*39*(1-a)-[0,0,0,0,0,0,32,0,38,39,38,41][i]*a-19*Math.sin(a*Math.PI),
   [0,0,-4,3,-6,11,-39,-7,14,-4,37,21][i]*a,R(-25,-18,50,36,[blue,orange,'#e4ac50',jade,'#a2706b'][i%5],4)+R(-20,-14,40,5,'#ffffff50'))
 })
 return R(0,0,480,300,'#f3e8d6')+C(92,70,31,'#ffce77')+
 P('M0 194Q85 121 188 184T363 174Q421 138 480 153V266H0','#a2caba')+R(0,265,480,35,'#c29463')+
 G(0,0,dots('M188 251V33H292V251','#927253',2.5),v)+blocks+
 G(0,0,stroke('M46 185l-17-15M78 165l-8-17M414 156l7-18M442 175l20-7',orange,4),v)
}
Object.assign(drawings,{arch,filter,relay,clay,gateway,approval,stems,shift,handover,isolate,replace,each,overflow,parking,leak,tilt,spill,collapse})

// Paths and relative motion. Trails preserve the starting positions in stills.
const arrowTip=(x,y,r,c=ink)=>turn(x,y,r,stroke('M-10-7L0 0 -10 7',c,4))
const pine=(x,y,s,c)=>turn(x,y,0,R(-4,-43,8,43,'#735640')+P('M0-98L-26-49H-17L-34-16H34L17-49H26Z',c),s)
function runners(t){
 const v=ease(t,.08,.82),phase=t*41
 const run=(x,y,color,angle,s)=>{
  const a=Math.sin(angle),h=Math.abs(a)*4
  return oval(x,y,40*s,5,'#b07049')+turn(x,y-h,0,
   seq(2,i=>{
    const d=(i?1:-1)*a
    return stroke(`M-3-48L${15*d}-29L${32*d-11} ${-8+8*d}`,i?ink:'#406270',10)+
     stroke(`M${32*d-12} ${-7+8*d}l11 1`,paper,6)+
     stroke(`M5-72L${-16*d}-62L${-24*d+9}-73`,'#914d34',8)
   })+stroke('M-4-48L6-73',color,21)+R(-2,-67,12,10,paper)+C(11,-91,12,'#b66942')+
   P('M-3-90Q-4-105 11-105Q23-104 24-96L10-96 5-86Z',ink)+stroke('M1-96H29',color,5),s)
 }
 const x=55+274*t,lead=x+134*(1-v)
 return R(0,0,480,300,'url(#sunset)')+C(381,64,35,'#ffecb0')+
  P('M0 96Q54 55 150 95T341 88T480 71V164H0','#77a895')+
  seq(12,i=>pine(43*i-10,158,.65+(i*17%6)/10,i%2?jade:'#417e68'))+
  R(0,149,480,151,'#cb784d')+seq(3,i=>stroke('M0 '+(157+i*68)+'H480','#ffd799',3))+
  seq(8,i=>stroke('M'+((i*71+84-92*t)%568)+' 224l-18 67','#de9467',2))+
  dots(`M55 282H${x}`,paper,3)+dots(`M189 187H${lead}`,paper,3)+
  G(0,0,stroke(`M${x} 46H${lead}`,ink,3)+C(x,46,6,orange)+C(lead,46,6,jade),1-v)+
  G(x,0,dots('M0 46V285',paper,3)+stroke('M-18 42H18',ink,4),v)+
  run(lead,187,jade,phase*.75,.77)+run(x,282,'#f05525',phase,.83)
}
function regatta(t){
 const v=ease(t,.06,.94)
 const yacht=(x,y,c,n)=>G(x,y,oval(0,6,56,6,'#277787')+
  P('M-47-5H51L32 10H-34Z',paper)+stroke('M-41 1H40',c,5)+stroke('M-6-5V-94',ink,4)+
  P('M-11-89Q-46-44-38-13H-11Z',c)+P('M-1-80L38-13H-1Z',paper)+
  T(10,-24,n,c,17)+P('M-7-96H-33L-7-85Z',c))
 const fast=63+350*v,slow=220+48*v
 return R(0,0,480,300,'#f7dca5')+C(368,46,29,paper)+
  P('M0 83Q60 24 150 84T329 79T480 54V116H0','#a2bfab')+R(0,100,480,200,'url(#water)')+
  seq(42,i=>light((i*107+50-44*t)%475,115+i*69%179,6+i*13%24))+
  G(0,0,yacht(63,263,orange,'2')+yacht(220,140,jade,'1'),.23*v)+
  stroke(`M220 143H${slow} M63 267H${fast}`,paper,3)+
  seq(7,i=>G(i*72+23,194,C(0,0,6,gold)+R(-8,4,16,3,ink)))+
  yacht(slow,140+2*Math.sin(t*20),jade,'1')+yacht(fast,263+2*Math.sin(t*24),orange,'2')+
  G(0,0,arrowTip(slow-54,143,0,paper)+arrowTip(fast-79,268,0,paper),ease(t,.78,.94))
}
function crossing(t){
 const v=ease(t,.05,.96),x=50+372*v
 const deer=G(x,190,
  seq(4,i=>{const d=(i%2?1:-1)*Math.sin(t*32),u=i<2?-21:20
   return stroke(`M${u}-10L${u+6*d} 12L${u+18*d} 37`,i%2?'#e8a465':'#915137',5)})+
  oval(0,-18,34,19,'#ca7240')+P('M-26-25Q-48-29-40-40Z',paper)+
  stroke('M23-22L36-52','#ca7240',17)+oval(40,-56,14,10,'#d9844b')+
  C(53,-54,4,ink)+C(43,-59,2,ink)+P('M35-59Q18-66 25-75Q39-70 35-59','#a45633')+
  seq(4,i=>C(-20+i*8,-21+i%2*5,2.8,paper)))
 return R(0,0,480,300,'#325361')+C(374,52,31,'#ffecab')+
  seq(19,i=>C(i*71%470,i*37%88,1.6,paper))+R(0,108,480,192,'#326059')+
  seq(12,i=>pine(i<6?i*29:332+(i-6)*30,155,i%3*.35+.84,ink))+
  P('M190 108H290L428 300H52Z','#46525a')+
  stroke('M190 108L52 300M290 108L428 300',paper,3)+
  P('M238 121H242L244 142H236ZM235 166H245L249 203H231ZM230 245H250L255 300H225Z',gold)+
  G(0,0,P('M83 300L166 115H306L391 300Z','#ffe79c'),.29)+
  dots(`M44 230H${x}`,gold,3)+G(x-66,230,arrowTip(0,0,0,gold),ease(v,.34,.5))+
  deer+P('M0 290Q240 244 480 290V300H0Z',ink)+stroke('M91 277Q240 258 389 277','#698088',4)
}
function passing(t){
 const v=ease(t,.02,.98)
 const train=(x,y,dir,c)=>G(x,y,`<g transform="scale(${dir} 1)">`+
  P('M-105 0V-59H58Q82-59 103-17L99 0Z',paper)+R(-104,-21,201,10,c)+
  P('M69-51L76-48 92-25H69Z',ink)+seq(5,i=>R(i*33-97,-50,24,21,ink,4))+
  C(96,-12,4,gold)+seq(4,i=>C(i*54-86,3,7,ink))+stroke('M-48-61L-29-77 -12-61',ink,3)+'</g>')
 return R(0,0,480,300,'#c4e6df')+C(230,61,35,'#fffae4')+
  seq(15,i=>R(i*35,97-i*27%54,32,151,i%2?'#84b9ae':'#99c6b9'))+
  R(0,127,480,173,'#d1b497')+
  seq(2,i=>G(0,132+i*131,seq(19,j=>R(j*27,0,13,22,'#a47553'))+R(0,7,480,7,ink)))+
  train(85+297*v,130,1,orange)+train(395-297*v,261,-1,jade)+
  stroke('M168 160H311',orange,5)+arrowTip(311,160,0,orange)+
  stroke('M311 177H168',jade,5)+arrowTip(168,177,180,jade)
}

const barrier=(x,y)=>G(x,y,stroke('M-18 12V-16M18 12V-16',ink,5)+R(-28,-21,56,22,paper)+
 seq(3,i=>P(`M${-27+i*18} 1l8-22h9l-8 22Z`,orange)))
// Keep the same segment parameter for the guide and the moving object.
function journey(points,v,color){
 const f=v*(points.length-1),i=Math.min(Math.floor(f),points.length-2)
 const [a,b]=points[i],[c,d]=points[i+1],x=a+(c-a)*(f-i),y=b+(d-b)*(f-i)
 const path=p=>'M'+p.map(pair=>pair.join(' ')).join('L')
 return {x,y,r:Math.atan2(d-b,c-a)*180/Math.PI,
  route:path(points),trail:stroke(path([...points.slice(0,i+1),[x,y]]),color,5)}
}
function detour(t){
 const v=ease(t,.03,.97),u=Math.max(0,(v-.19)/.81)
 const pts=[[30,192],[83,192],[136,192],...Array.from({length:29},(_,i)=>{
  const a=Math.PI*(i+1)/29
  return [240-104*Math.cos(a),192-111*Math.sin(a)]
 }),[397,192],[451,192]]
 const j=journey(pts,v<.19?v/.19*2/33:u<.84?(2+29*u/.84)/33:(31+2*(u-.84)/.16)/33,orange)
 return R(0,0,480,300,'#a9cfab')+
  seq(25,i=>G(i*107%480,i*49%294,C(0,4,16,'#69a27c')+C(-3,-2,14,'#478b69')+C(-6,-6,7,'#63a778')))+
  stroke('M0 192H480','#fff4d5',53)+stroke(j.route,'#fff4d5',51)+
  stroke('M0 192H480','#858a7d',40)+stroke(j.route,'#858a7d',39)+
  dots('M0 192H480',paper,2)+
  R(194,166,92,54,'#b78553',8)+seq(6,i=>stroke(`M${197+i*14} 206l12-27`,'#754831',6))+
  barrier(201,204)+barrier(278,204)+label(240,254,106,'工事中')+
  j.trail+G(0,0,arrowTip(241,81,0,orange)+arrowTip(344,180,86,orange),ease(v,.88,.96))+
  turn(j.x,j.y,j.r,R(-26,-14,52,28,ink,7)+R(-24,-12,48,24,gold,6)+R(10,-11,8,22,ink)+R(-18,-10,6,20,ink)+R(-8,-8,14,16,paper))
}
function retreat(t){
 const v=ease(t,.04,.46)-ease(t,.58,.96)*.96,back=ease(t,.49,.54)
 const x=66+286*v,y=235-65*v-26*Math.sin(v*Math.PI)+19*back
 const hiker=stroke('M-6-34L-10-16 -15 0M0-33L9-18 14 0',ink,7)+
  R(-12,-59,24,32,orange,8)+R(-20,-57,11,29,jade,4)+C(2,-67,11,'#b46d46')+
  P('M-11-72Q1-96 14-72Z',gold)+stroke('M-13-72H19',ink,4)+
  stroke('M0-50L9-38 21-45','#ba6635',6)+stroke('M22-47L27 0',ink,3)
 return R(0,0,480,300,'url(#sunset)')+P('M0 171L99 35 203 108 290 20 480 164V300H0','#548889')+
  P('M243 68L290 20 344 61 298 49 274 65 271 48Z',paper)+
  P('M0 182Q145 158 260 145T480 106V300H0','#88a975')+
  seq(6,i=>pine(23+i*38,171-i*3,.68+(i%2)*.35,jade))+
  stroke('M-5 284Q110 191 204 188T488 156','#efcf97',56)+
  G(413,149,P('M-40 18L-27-16 9-24 33 13Z','#6b6050')+C(35,19,18,'#937e5d')+barrier(-7,47))+
  dots('M56 234Q153 177 244 180T352 167','#946745',3)+arrowTip(313,174,-6,'#946745')+
  G(0,0,stroke('M331 171C386 154 381 194 333 196Q195 194 122 240',orange,5)+arrowTip(122,240,150,orange),back)+
  G(x,y,`<g transform="scale(${back>.5?-1:1} 1)">`+hiker+'</g>')+
  leaf(470,300,-26,1.7)+leaf(451,300,13,1.3)
}
Object.assign(drawings,{runners,regatta,crossing,passing,detour,retreat})


// A second encounter with each relation, in a different setting.
function backlog(t){
 const v=ease(t,.16,.88),received=10+Math.floor(5*v),done=received-Math.round(6*(1-v))
 const row=(y,n,name,c)=>G(24,y,T(0,0,name,ink,20,'start')+T(415,0,n+' 件',c,22,'end')+
  seq(15,i=>R(i*28,12,23,28,i<n?c:'#d6e0dc',4)))
 return R(0,0,480,300,'#d6e7df')+R(10,10,460,280,paper,16)+
  T(28,45,'本日の注文',ink,21,'start')+label(374,37,150,'未処理 '+(received-done)+' 件',done===received?jade:orange)+
  row(81,received,'受付済み',blue)+row(163,done,'処理済み',jade)+
  stroke('M31 220H445','#c7d7cd',2)+T(31,258,'未処理',ink,17,'start')+
  seq(7,i=>G(124+49*i,252,C(0,0,15,i<=done-received+6?jade:'#d6e0dc')+T(0,6,6-i,paper,18)))+
  G(0,0,ok(450,252),ease(v,.96,1))
}
function webcam(t){
 const v=ease(t,.04,.94),x=-85+464*v
 const cat=stroke(`M-37-49C-71-47-96-88-73-114Q-62-126-54 ${-115+7*Math.sin(t*10)}`,'#502e2c',14)+
  seq(4,i=>{const a=Math.sin(t*39+Math.PI*i)
   return stroke(`M${i<2?-32:28}-47l${a*10} 42h9`,i%2?'#502e2c':'#754533',11)})+
  oval(-4,-50,52,24,'#502e2c')+P('M23-68L15-101 37-89 61-107 66-73Z','#502e2c')+
  C(43,-71,27,'#502e2c')+oval(61,-64,11,7,'#f8e4b8')+C(54,-77,5,gold)+C(56,-77,2,ink)+
  stroke('M56-64L79-67M56-60L78-55',paper,2)
 return R(0,0,480,300,ink)+R(11,10,458,236,'#d9e4d7',12)+
  R(34,43,105,118,paper,6)+C(67,80,18,gold)+P('M41 140L86 89 132 140Z',mint)+
  turn(231,145,0,head(0,0,2),1.74)+R(11,222,458,24,'#ad774f')+
  R(355,23,102,87,blue,8)+turn(406,67,0,head(0,0,1),.74)+
  dots(`M27 224H${x}`,paper,3)+G(231,224,arrowTip(0,0,0,paper),ease(v,.73,.9))+
  G(x,220+2*Math.sin(t*39),cat)+R(0,245,480,55,ink,0)+
  C(201,272,18,jade)+R(192,266,13,12,paper)+P('M205 272L213 265V279Z',paper)+
  R(237,254,63,36,orange,18)+stroke('M255 275Q268 263 282 275',paper,6)
}
function reroute(t){
 const outage=ease(t,.1,.27),v=ease(t,.33,.95)
 const node=(x,y,name,c)=>G(x,y,R(-46,-32,92,65,c,12)+
  seq(2,i=>R(-31,-21+i*23,63,17,paper,4)+C(-20,-13+i*23,4,c)+R(-10,-16+i*23,32,6,mint))+
  T(0,56,name,ink,19))
 const j=journey([[56,119],[115,119],[167,201],[240,201],[313,201],[365,119],[424,119]],v,jade)
 return R(0,0,480,300,'#d2e6df')+R(12,12,456,276,paper,15)+
  stroke('M56 119L167 66H313L424 119','#a6b9b5',6)+stroke(j.route,'#a6b9b5',6)+j.trail+
  G(0,0,C(56+136*(1-outage),119-53*(1-outage),8,orange),1-outage)+
  node(240,65,'中継 A',outage>.5?orange:blue)+node(240,201,'中継 B',jade)+
  G(306,55,C(0,0,18,orange)+stroke('M-7-7L7 7M7-7L-7 7',paper,4),outage)+
  R(23,95,65,46,ink,5)+R(29,100,53,33,mint)+R(44,140,23,6,ink)+T(56,173,'端末',ink,18)+
  R(395,88,60,62,blue,8)+seq(3,i=>R(403,97+i*17,44,11,paper))+T(424,173,'サーバー',ink,16)+
  G(j.x,j.y,R(-15,-11,30,22,gold,4)+stroke('M-12-7L0 2 12-7',ink,2),outage)+G(424,66,ok(0,0),ease(v,.92,1))
}
function sales(t){
 const v=ease(t,.07,.92)
 const plot=(values,c,name)=>{
  const a=journey(values.map((y,i)=>[61+105*i,235-y*1.5]),v,c)
  const n=Math.round((235-a.y)/1.5)
  return a.trail+C(a.x,a.y,7,c)+T(a.x+12,a.y+(v>.8?(name==='A'?20:-8):(name==='A'?-8:20)),name+' '+n,c,18,'start')
 }
 return R(0,0,480,300,'#f3e9d8')+R(12,12,456,276,'#fffdf4',15)+
  T(38,46,'累計販売数（台）',ink,20,'start')+
  seq(4,i=>stroke('M55 '+(235-i*54)+'H444','#d7dfd9',2)+T(61+i*105,267,(i+1)+'月',ink,17))+
  plot([52,64,75,85],jade,'A')+plot([13,41,66,115],orange,'B')
}
function mismatch(t){
 const ask=ease(t,.03,.33),reply=ease(t,.45,.79)
 const bubble=(x,c,s,icon)=>G(x,30,R(-102,0,204,97,c,17)+P('M-21 94L-4 111 7 94Z',c)+icon+T(0,78,s,paper,20))
 return R(0,0,480,300,'#f4e5ca')+R(0,242,480,58,'#ba8560')+
  head(118,190,0)+head(362,190,1)+label(118,265,112,'あなた')+label(362,265,112,'同僚')+
  G(0,0,bubble(118,blue,'納期はいつ？',R(-24,13,48,38,paper,5)+R(-24,13,48,11,orange)+T(0,45,'?',ink,21)),ask)+
  G(0,0,bubble(362,jade,'費用は10万円です',C(0,32,21,gold)+T(0,41,'¥',ink,24)),reply)+
  G(238,186,T(0,14,'？',orange,44),reply)
}
function forgotten(t){
 const a=ease(t,.02,.45),b=ease(t,.6,.98),x=133+239*(a-b)
 const pass=R(-20,-13,40,26,jade,4)+R(-20,-7,40,6,paper)+C(11,5,4,gold)
 const commuter=R(-15,-54,30,37,ink,8)+stroke('M-8-23L-12 0M6-23L12 0',ink,8)+
  C(0,-67,13,'#ce8557')+P('M-14-65Q-16-91 14-74V-69L-6-70Z',ink)+R(4,-38,26,22,'#b75c36',4)+stroke('M10-38V-43H23V-38',ink,3)
 return R(0,0,480,300,'#d6e9e5')+R(0,189,480,111,'#ebd6aa')+
  R(15,94,139,103,paper)+P('M3 99L81 50 168 99Z',orange)+R(103,125,39,72,'#965434')+
  R(25,113,61,60,'#fdd490')+R(26,149,59,7,ink)+G(56,135,pass)+
  R(362,90,118,108,blue)+R(384,123,84,75,ink)+R(352,71,128,42,paper)+T(417,100,'駅',ink,23)+
  dots('M139 211H368','#826143',3)+arrowTip(340,211,0,'#826143')+
  G(0,0,stroke('M373 213Q399 258 338 258H162',orange,5)+arrowTip(162,258,180,orange),b)+
  G(x,210+40*b,`<g transform="scale(${a>.98?-1:1} 1)">`+commuter+'</g>')+
  G(248,70,C(0,0,47,paper)+turn(0,0,0,pass,1.4)+stroke('M-30 23L30-23',orange,6)+
   C((x-248)*.52,37,8,paper)+C((x-248)*.79,52,5,paper),ease(t,.39,.53))
}
Object.assign(drawings,{backlog,webcam,reroute,sales,mismatch,forgotten})

// A single fictional test fixture links the design, prediction and observation.
const parchment='#f1e8d4',foam='#d5e9df',coral='#f6d4bc'
const applicationSheet=(n,stamp)=>R(-56,-77,112,154,paper,9)+R(-39,-30,82,5,'#b2c7bd')+
 R(-39,-14,67,5,'#b2c7bd')+T(0,-44,'#0'+n,ink,23)+
 (n===1?G(0,35,R(-43,-18,86,36,'#d3e6db',7)+T(0,7,'下書き',jade,19)):
 turn(3,30,-12,stroke('M-43-20H43V20H-43Z',orange,3)+T(0,8,'承認済',orange,21),stamp))
function fixture(t){
 return R(0,0,480,300,parchment)+R(0,210,480,90,'#d0a073')+
  seq(3,i=>{
   const v=ease(t,i*.14,i*.14+.33)
   return G(87+i*153,118+68*(1-v),R(-51,-70,112,154,'#bb926c',9)+applicationSheet(i+1,1),v)
  })+G(0,0,stroke('M41 222Q37 234 55 234H425Q442 234 439 222',ink,3)+label(240,258,114,'計 3 件'),ease(t,.66,.85))
}
const padlock=(x,y,locked)=>G(x,y,stroke(locked?'M-13-5V-18A13 13 0 0 1 13-18V-5':'M-13-5V-18A13 13 0 0 1 13-18',ink,6)+R(-22,-7,44,36,locked?orange:jade,6)+C(0,7,5,paper)+R(-2,7,4,13,paper))
function locked(t){
 const v=ease(t,.28,.72)
 return R(0,0,480,300,'#adcbbf')+R(14,38,452,241,jade,16)+
  P('M22 26Q127 13 240 32Q336 12 458 26V263Q330 250 240 267Q130 248 22 263Z',paper)+
  stroke('M240 33V265','#c4d5c9',4)+label(240,31,153,'設計書  v2')+
  seq(2,i=>G(130+218*i,80,T(0,0,i?'承認済み':'下書き',ink,22)+padlock(0,54,i&&v>.5)+
   R(-74,103,148,48,i&&v>.5?'#d7ddd9':jade,11)+T(0,135,'編集',i&&v>.5?'#687a77':paper,22)))+
  G(349,207,stroke('M-60 20L60-19',orange,5),v)
}
const cursorIcon=P('M0 0L8 35 16 25 28 40 36 34 24 19 38 15Z',ink,paper,2)
const searchForm=R(0,0,188,184,'#e4ede7',14)+T(16,28,'取引先名',ink,17,'start')+
 R(15,36,158,32,'white',6)+T(16,94,'状態',ink,17,'start')+T(124,94,'指定なし',ink,17)+
 R(15,115,158,52,jade,8)+T(94,148,'検索',paper,21)
function expected(t){
 const v=ease(t,.18,.49)
 return R(0,0,480,300,parchment)+R(11,10,458,280,paper,18)+
  T(32,47,'TEST  07',ink,21,'start')+T(444,47,'実行前',orange,19,'end')+
  G(27,72,searchForm)+G(235,164,stroke('M-8 0H17',ink,3)+arrowTip(17,0,0),v)+
  G(272,72,R(0,0,173,184,foam,11)+T(87,29,'確認リスト',jade,20)+
   seq(3,i=>G(16,48+42*i,R(0,0,24,24,paper,4)+T(47,20,'#0'+(i+1),ink,22,'start'),ease(t,.4+i*.12,.63+i*.12))))
}
function inference(t){
 const v=ease(t,.22,.7)
 return R(0,0,480,300,'#d2e8e1')+R(0,240,480,60,'#bd895e')+
  head(67,184,0)+head(417,184,1)+label(67,267,100,'あなた')+label(417,267,100,'同僚')+
  G(240,221,seq(3,i=>G(i*57-57,0,R(-25,-22,50,44,paper,7)+T(0,7,'0'+(i+1),ink,20))))+
  P('M101 121L73 147 78 110Z',paper)+R(29,17,422,108,paper,21)+
  T(135,79,'条件なし',ink,21)+stroke('M198 71H242',jade,4)+arrowTip(242,71,0,jade)+
  G(321,71,R(-59,-31,118,62,foam,14)+T(0,10,'3 件',jade,27),v)+T(408,85,'?',orange,42)
}
function observed(t){
 const v=ease(t,.29,.73)
 return R(0,0,480,300,'#d9e4df')+label(240,31,203,'条件なし　検索')+
  seq(2,i=>G(20+i*229,61,R(0,0,211,223,paper,14)+T(64,35,i?'画面':'テスト表',ink,20)+
   T(164,35,i?'2件':'3件',i?orange:jade,22)+seq(3,k=>{
    const miss=i&&k===0
    return G(14,50+k*55,(miss?dots('M0 0H183V44H0Z',orange,2.7)+T(93,31,'?',orange,26):
     R(0,0,183,44,k?foam:coral,6)+T(39,29,'#0'+(k+1),ink,20)+T(118,29,k?'承認済み':'下書き',ink,18)),i?v:1)
   })))+G(232,132,stroke('M-24 0H26',orange,4)+arrowTip(26,0,0,orange),v)
}
function request(t){
 const v=ease(t,.15,.67)
 return R(0,0,480,300,parchment)+R(16,18,186,264,paper,13)+
  T(109,59,'現行  v2',ink,22)+T(109,102,'条件なし',ink,20)+arrowTip(109,138,90,jade)+
  R(37,158,145,93,foam,12)+T(109,188,'全件',jade,21)+seq(3,i=>R(59,201+15*i,98,7,jade,3))+
  G(0,40*(1-v),R(228,19,235,212,paper,14)+R(246,36,41,29,blue)+stroke('M249 40L266 54 284 40',paper,3)+
   T(367,58,'お客様より',ink,20)+T(345,108,'条件なし',ink,19)+arrowTip(345,135,90,orange)+
   R(250,150,190,59,coral,10)+C(282,180,16,orange)+T(282,187,'!',paper,20)+T(362,186,'エラー',orange,21)+
   label(344,258,186,'変更する？'),v)
}

function carton(t){
 const v=ease(t,.09,.86)
 return R(0,0,480,300,'#cce1d9')+R(0,210,480,90,'#95bdae')+oval(224,253,174,18,'#71a99b')+
  P('M91 136L125 64H308L345 136Z','#815336')+
  P('M125 64L97 29H329L308 64Z','#e9b475')+
  P('M91 136L125 64 63 55 24 120Z M345 136L308 64 358 45 414 117Z','#ebb87c')+
  P('M91 136L125 64V114L91 146Z M345 136L308 64V114L345 146Z','#b27b49')+
  P('M91 136L125 114H308L345 136Z','#d89754')+
  G(214+217*v,113-72*Math.sin(v*Math.PI)+78*v,C(0,0,36,'#ee7c2c')+C(-12,-11,12,'#fca64f')+leaf(0,-31,52,.64))+
  P('M91 136H345L329 249H107Z','#c98f54')+
  P('M91 136H345L331 181H105Z','#f6cb8d')+R(145,191,144,43,paper,5)+
  T(217,220,'みかん',jade,21)+G(0,0,stroke('M178 82L164 67 M217 81V61 M254 82L268 66',gold,4),v)
}
function unfilled(t){
 const v=ease(t,.08,.61),p=ease(t,.64,.75)-ease(t,.81,.92)
 return R(0,0,480,300,'#d9ebea')+R(24,26,432,245,paper,14)+T(52,71,'取引先検索',ink,23,'start')+
  stroke('M50 88H430','#bed8ce',2)+T(52,135,'取引先名',ink,19,'start')+
  R(169,105,258,50,'#b1c9be',8)+R(172,108,252,44,'white',6)+
  G(0,0,stroke('M188 116V144',jade,2),1-v)+
  G(0,p*5,R(265,176,162,58,p>.5?ink:jade,10)+T(346,212,'検索',paper,21))+
  G(191+174*v,144+65*v+37*Math.sin(Math.PI*v),cursorIcon)+
  G(364,210,stroke('M-24 2H-38 M0-26V-40 M16-19L27-31',gold,4),p)
}
function spaces(t){
 const v=ease(t,.18,.76)
 return R(0,0,480,300,'#d7e6df')+R(18,18,444,264,paper,14)+
  T(175,58,'input.value',ink,22)+T(386,58,'length',ink,20)+
  seq(2,i=>G(54,109+i*102,T(0,7,i?'B':'A',ink,22)+R(31,-31,223,62,'#adcbc2',8)+R(34,-28,217,56,'white',5)+
   G(332,0,C(0,0,30,i?orange:jade)+T(0,9,i?'2':'0',paper,26),v)))+
  G(0,0,C(153,210,52,'#b0d9d6')+C(153,210,46,paper)+stroke('M191 249L212 269',blue,12)+
   seq(2,i=>G(122+37*i,206,stroke('M0 0V10H25V0',orange,4))),v)
}
function property(t){
 const v=ease(t,.15,.65)
 return R(0,0,480,300,'#dfebe5')+
  seq(2,i=>G(16,17+i*141,R(0,0,448,123,paper,13)+C(28,29,17,i?blue:jade)+T(28,36,i?'B':'A',paper,19)+
   T(61,36,i?'{ "id": 2, "name": null }':'{ "id": 1 }',ink,21,'start')+
   R(15,59,418,51,ink,8)+T(90,92,'obj.name',paper,20)+stroke('M159 85H204',gold,3)+arrowTip(204,85,0,gold)+
   G(312,91,T(0,0,i?'null':'undefined',gold,22),v)))
}
function falsy(t){
 const v=ease(t,.15,.8)
 return R(0,0,480,300,'#f5e6cf')+label(240,36,193,'if (!value)')+
  R(15,179,450,100,'#edc0a7',16)+T(240,259,'入力エラー',ink,21)+
  seq(3,i=>{
   const p=ease(t,.08+.16*i,.53+.16*i),x=94+i*146
   return G(x,91,R(-57,-23,114,46,i?jade:blue,12)+T(0,8,['""','0','false'][i],paper,23)+
    G(0,0,stroke('M0 31V82',orange,4)+arrowTip(0,82,90,orange),p)+
    G(0,118,C(0,0,19,orange)+T(0,8,'!',paper,23),p))
  })+G(0,0,T(438,260,'?',orange,30),v)
}
function column(t){
 const v=ease(t,.15,.7)
 return R(0,0,480,300,'#c7deda')+R(23,20,434,260,paper,17)+
  T(47,58,'ID',ink,19,'start')+T(155,58,'備考',ink,20)+T(331,58,'VARCHAR2',blue,18)+
  seq(3,i=>G(39,75+54*i,R(0,0,402,46,i?'#e1e6e1':foam,6)+T(27,30,'0'+(i+1),ink,20)+
   T(117,30,['NULL','" "', '済'][i],ink,20)+T(280,30,['—','1 文字','1 文字'][i],ink,18)+
   G(0,0,i?stroke('M360 23H380',ink,3):ok(370,23),v),i?1-.5*v:1))+
  G(0,0,T(245,263,'1 / 3',jade,21),v)
}
Object.assign(drawings,{fixture,locked,expected,inference,observed,request,carton,unfilled,spaces,property,falsy,column})

// 11. A single continuous subject across a boundary.
function borderLake(t){
 const edge='M262 -8 Q210 46 249 95 T236 195 Q202 241 233 309'
 const lake='M92 176C59 151 82 112 127 124S161 54 221 84S264 130 321 101S418 132 401 164S364 177 338 209S273 205 230 194S144 244 120 204Z'
 const pine=(x,y)=>G(x,y,R(-2,-10,4,15,ink)+P('M0-34L-12-6H12Z',jade)+P('M0-25L-14 0H14Z','#38836e'))
 return R(0,0,480,300,'#e2e9be')+P(edge+'H490V-8Z','#ffe6ba')+
 seq(7,i=>G(-i*13,i*12,stroke('M0 40Q99 54 94-90','#adc895',2)+stroke('M520 171Q404 200 420 330','#ebbc92',2)))+
 [[53,114],[75,91],[163,73],[367,72],[405,99],[58,229],[80,252],[363,258],[385,241]].map(p=>pine(...p)).join('')+
 P(lake,'url(#water)',paper,6)+seq(11,i=>G(0,0,light(122+i*41%240+7*t,140+i*17%42,16),.44))+
 G(0,0,dots(edge,orange,4)+label(238,259,80,'県境',orange),ease(t,.18,.66))+
 label(117,42,92,'青葉県')+label(353,42,92,'若葉県')+
 G(158+t*25,162,P('M-15 0H15L9 7H-10Z',gold)+P('M0-28L-13-3H0ZM3-20V-3H13Z',paper))+
 T(306,174,'湖',paper,24)
}
function monthEnd(t){
 const n=ease(t,.06,.88),x=84+312*n
 return R(0,0,480,300,ink)+seq(2,i=>G(20+i*224,34,R(0,0,216,228,paper,15)+R(0,0,216,52,i?blue:jade,12)+seq(2,j=>R(38+j*126,-11,11,23,mint,5))+T(108,36,i?'4月1日':'3月31日',paper,26)+T(i?152:64,102,i?'00:10':'23:50',ink,23)))+
 dots('M240 96V215',orange)+label(240,236,80,'0:00',orange)+
 stroke('M84 173H396','#c9d8cf',14)+stroke('M84 173H'+x,jade,14)+C(84,173,11,jade)+C(x,173,14,gold)+C(x,173,6,ink)+
 T(84,220,'開始',jade,19)+G(0,0,T(396,220,'終了',jade,19)+T(240,289,'20 min',paper,20),ease(t,.78,1))
}
function orgTest(t,cross){
 const ids=cross?[0,2]:[0,1]
 const branches=seq(2,i=>G(124+232*i,101,
 R(-109,-31,218,167,i?'#ffdfb5':'#cbe8db',18)+stroke('M0-29Q0-49 '+(i?-116:116)+'-49',ink)+
 stroke('M0 7C0 46-52 20-52 59M0 7C0 46 52 20 52 59',i?orange:jade)+label(0,1,113,i?'西本部':'東本部',i?orange:jade)))
 const positions=[72,176,304,408]
 return R(0,0,480,300,paper)+branches+label(240,33,138,'青空事業部')+dots('M240 71V241',orange)+
 seq(4,i=>{
  const k=ids.indexOf(i),on=k>=0&&t>k*.4+.1
  return G(positions[i],193,R(-46,-38,92,75,on?ink:'#fffdf4',10)+T(0,-10,'第'+'一二三四'[i]+'部',on?paper:ink,19)+R(-12,1,24,24,on?gold:'#ccd7d0',5)+(on?check(0,13,ink):''))
 })+G(0,0,stroke(`M72 231C72 280 ${positions[ids[1]]} 280 ${positions[ids[1]]} 231`,jade,4)+label((72+positions[ids[1]])/2,267,83,'2 件'),ease(t,.51,.79))
}
const manyDepts=t=>orgTest(t,false),acrossDepts=t=>orgTest(t,true)
function orderJoin(t){
 const k=ease(t,.14,.63)
 return R(0,0,480,300,'#dbeae5')+seq(2,i=>G(20+234*i,16,R(0,0,206,162,paper,14)+R(0,0,206,40,i?blue:jade,10)+T(103,28,i?'明細':'注文',paper,21)+T(48,66,i?'番号':'注文日')+T(155,66,i?'商品名':'番号')+
 seq(2,j=>G(0,94+42*j,R(6,-18,194,37,i===j?'#e0e9df':'#ffe1ab',6)+T(48,7,i?(j?'45':'42'):(j?'3/31':'3/30'),ink,20)+T(155,7,i?(j?'ノート':'ペン'):(j?'42':'41'),ink,20)))))+
 G(0,0,stroke('M197 152C252 152 214 110 277 110',orange,4)+stroke('M239 133Q232 198 240 219',orange,4)+arrowTip(240,219,90,orange),k)+
 G(0,16*(1-k),R(63,230,354,52,ink,12)+T(124,263,'3/31',paper,22)+T(240,263,'42',gold,22)+T(352,263,'ペン',paper,22),ease(t,.5,.9))
}
function wideHeading(t){
 const k=ease(t,.12,.7)
 return R(0,0,480,300,'#dbe5da')+R(21,23,438,254,paper,17)+seq(3,i=>T(108+132*i,55,'ABC'[i],blue,19)+R(43+132*i,144,130,52,'#b5dcd1')+T(108+i*132,178,(i+1)+'月',ink,21)+T(108+i*132,235,[120,160,140][i],ink,22))+
 R(42,68,396,73,jade,6)+seq(2,i=>R(172+132*i,68,4,73*(1-k),paper,0)+R(173+132*i,197,2,56,mint))+
 G(0,0,T(240,114,'第1四半期',paper,25)+stroke('M54 129H426',gold,3)+arrowTip(54,129,180,gold)+arrowTip(426,129,0,gold),ease(t,.55,.95))
}
Object.assign(drawings,{borderLake,monthEnd,manyDepts,acrossDepts,orderJoin,wideHeading})

// 12. Change only the relation being inspected on the same asymmetric tree.
const treePoints={A:[240,46],B:[117,146],C:[273,146],F:[401,146],D:[53,245],E:[181,245],G:[273,245]}
function treeDiagram(t,mode){
 const selected={tips:'DEGF',innerNode:'ABC',treeEdge:'',forkNode:'B',treeRoot:'A'}[mode]
 const routes={treeEdge:['BD'],forkNode:['BD','BE'],treeRoot:['EB','BA']}[mode]||[]
 const links=['AB','AC','AF','BD','BE','CG']
 const line=([p,q],k=0)=>{
  const [x,y]=treePoints[p],[u,v]=treePoints[q],m=(y+v)/2
  return stroke(`M${x} ${y}C${x} ${m} ${u} ${m} ${u} ${v}`,k?orange:'#94b4a8',k?10:5)
 }
 const motion=routes.map((route,i)=>{
  const k=mode==='treeRoot'?ease(t,i*.4,i*.4+.45):ease(t,.1,.86)
  const [x,y]=treePoints[route[0]],[u,v]=treePoints[route[1]]
  return G(0,0,line(route,1),k)+C(x+(u-x)*ease(k),y+(v-y)*(1.5*k-1.5*k*k+k*k*k),9,gold)
 }).join('')
 return R(0,0,480,300,'#e3ecdf')+links.map(l=>line(l)).join('')+motion+
 Object.entries(treePoints).map(([id,[x,y]])=>{
  const index=selected.indexOf(id),k=index<0?0:ease(t,(mode==='treeRoot' ? .63 : index*.13),mode==='treeRoot' ? .96 : .4+index*.13)
  const ring=mode==='tips'?leaf(18,-14,41,.82*k):mode==='innerNode'&&index>=0?label(56,0,44,({A:3,B:2,C:1})[id]+'',jade):''
  return G(x,y,C(0,0,28,paper)+G(0,0,C(0,0,32,gold)+C(0,0,27,jade)+ring,k)+T(0,9,id,k>.65?paper:ink,25))
 }).join('')+(mode==='innerNode'?G(0,0,T(408,47,'子の数',jade,19),t):'')
}
const tips=t=>treeDiagram(t,'tips'),innerNode=t=>treeDiagram(t,'innerNode'),treeEdge=t=>treeDiagram(t,'treeEdge'),forkNode=t=>treeDiagram(t,'forkNode'),treeRoot=t=>treeDiagram(t,'treeRoot')
function foldNode(t){
 const k=ease(t,.28,.75)
 return R(0,0,480,300,foam)+seq(2,i=>G(18+i*234,20,R(0,0,210,260,paper,16)+T(105,38,i?'データ':'画面',ink,21)+R(16,60,178,47,jade,10)+T(91,92,'B',paper,24)+
 (i?T(155,90,'2 件',paper,19):turn(40,83,-90*k,P('M-10-6H10L0 8Z',gold)))+
 G(0,i?0:-15*k,stroke('M40 115V187Q40 210 65 210M40 131Q40 150 65 150',mint,4)+seq(2,j=>label(112,150+60*j,90,'DE'[j],blue)),i?1:1-k)))
}
Object.assign(drawings,{tips,innerNode,treeEdge,forkNode,treeRoot,foldNode})

// 09. Observe the total, a subset, a choice or individual recipients.
function ducklings(t){
 const bird=(x,y,s,c)=>turn(x,y,0,oval(0,17,40,8,'#b1d9c9')+P('M-34-9Q-20 0 11-10Q36-12 25 8Q-8 31-34-9Z',c)+C(19,-15,16,c)+P('M32-18L46-12L32-9Z',orange)+C(22,-19,2.6,ink)+oval(-7,4,15,7,'#edab50'),s)
 return R(0,0,480,300,'url(#sunset)')+C(338,55,35,paper)+P('M0 78Q80 33 157 72T340 67Q430 34 480 65V102H0Z','#85a88b')+R(0,88,480,212,'url(#water)')+
 seq(25,i=>G(0,0,light(i*71%444,96+i*31%197,21),.47))+P('M480 123Q393 141 398 190Q349 199 335 300H480Z','#b7c987')+
 seq(8,i=>leaf(389+i*14,231+i%3*15,i*13-50,1.2))+
 bird(377,127,1.34,paper)+seq(3,i=>bird(141-i*57+(157-i*9)*ease(t,i*.18,.52+i*.21),144+37*i+4*Math.sin(i+9*t),.81,gold))
}
function blooms(t){
 return R(0,0,480,300,'url(#sunset)')+C(402,54,32,paper)+seq(11,i=>R(i*47,155+i*17%40,42,110,'#8aaea4'))+R(0,251,480,49,ink)+
 seq(5,i=>{
  const k=i%2?ease(t,i*.1,.5+i*.15):0,y=86+i%3*18
  return G(60+90*i,y,stroke('M0 135Q-8 75 0 0',jade,6)+leaf(-4,82,-49,.95)+leaf(-3,64,49,.83,'#42855b')+
   oval(0,-3,14,23,jade)+seq(8,j=>turn(0,-8,45*j,oval(0,-23,13,20,i===1?paper:'#ff9269'),k))+C(0,-8,13*k,gold))
 })+P('M35 206H445L425 277H55Z','#ab5037')+R(24,199,432,19,'#de7751',6)+seq(6,i=>light(70+60*i,235,41))
}
function cafeChoice(t){
 return R(0,0,480,300,'#e7e2cb')+R(0,195,480,105,'#c99369')+oval(122,235,89,14,'#9e6951')+oval(355,236,72,12,'#9e6951')+
 C(181,169,32,paper)+C(181,169,19,'#e7e2cb')+oval(113,224,90,14,foam)+P('M45 131H181Q181 225 113 225T45 131Z',paper)+oval(113,131,68,16,paper)+oval(113,133,59,12,'#743e2c')+
 seq(3,i=>G(85+28*i,103-18*t,stroke('M0 0C-23-21 20-32 0-55',paper,6)))+
 stroke('M345 176L389 38L426 23',jade,8)+P('M293 76H423L407 230H309Z','#c6e1dd',paper,4)+P('M302 113H414L402 223H314Z','#754130')+
 seq(5,i=>turn(328+i%2*51+8*Math.sin(t*5+i),123+19*i,19*i,R(-17,-16,34,32,'#d9f3ed',7),.92))+T(239,105,'?',ink,44+4*t)
}
function biscuits(t){
 return R(0,0,480,300,'#dcc09a')+seq(14,i=>stroke('M0 '+(i*24)+'h480','#dbaf87',3))+
 R(76,21,328,61,ink,12)+seq(3,i=>G(88+i*152,191,C(0,4,69,blue)+C(0,0,69,paper)+C(0,0,57,foam)))+
 seq(6,i=>{const k=ease(t,i*.115,.36+i*.115),x=111+i*52
 return G(x+(65+152*Math.floor(i/2)+i%2*46-x)*k,51+k*(127+i%2*26),C(0,2,23,'#a65333')+C(0,0,22,gold)+seq(5,j=>turn(0,0,j*72,C(0,-13,3.4,'#7f452c')))+C(1,0,3,orange))})
}
function postboxes(t){
 return R(0,0,480,300,foam)+seq(3,i=>G(88+152*i,195,R(-10,58,20,59,ink)+R(-64,-44,128,110,[jade,blue,orange][i],16)+R(-52,-26,104,18,ink,6)+T(0,39,101+i,paper,24)))+
 seq(3,i=>{const k=ease(t,i*.23,.45+i*.23),j=[2,0,1][i]
 return G(88+152*(j+(i-j)*k),42+65*k,R(-45,-28,90,56,paper,4)+P('M-45-28L0 1L45-28Z','#e1c49b')+T(0,20,101+i,ink,20)+G(0,0,stroke('M0 32V55',jade,3)+arrowTip(0,55,90,jade),ease(k,.91,1)))})+
 seq(3,i=>G(88+152*i,45,ok(0,0),ease(t,.91,.99)))
}
function angler(t){
 const y=231-112*ease(t,.17,.89)
 return R(0,0,480,300,'url(#sunset)')+C(360,124,47,'#fff2be')+R(0,157,480,143,'url(#water)')+
 seq(16,i=>light(340+i*23%60,160+i*9,21))+seq(3,i=>R(21+74*i,126,20,162,'#74493d'))+R(0,122,209,28,'#9d5d3e')+
 stroke('M2 82Q170-12 289 39',ink,8)+stroke('M289 39V'+y,ink,2)+G(289,y,stroke('M0 0v18a12 12 0 0 1-24 0v-5l6 5',ink,4))+
 P('M75 62H165L155 122H85Z',orange)+oval(120,62,45,14,paper)+oval(120,62,39,10,ink)+T(120,108,'0',paper,24)+
 seq(3,i=>G(85+i*85+87*t,205+i*32,oval(0,0,24,10,mint)+P('M-19 0L-35-10V10Z',mint)+C(12,-2,2,ink)))
}
Object.assign(drawings,{ducklings,blooms,cafeChoice,biscuits,postboxes,angler})

// 10. Transfer the same distinctions to software.
function csvChoice(t){
 return R(0,0,480,300,foam)+label(87,52,112,'CSV')+
 seq(3,i=>G(87,108+i*53,R(-60,-21,120,42,i===1?orange:paper,9)+T(-23,8,'0'+(i+1),i===1?paper:ink,22)+(i===1?T(29,8,'×',paper,25):ok(29,0))))+
 stroke('M153 160C224 160 209 75 283 75M153 160C224 160 209 225 283 225',ink,3)+C(215,150,26,ink)+T(215,159,'?',paper,26)+
 seq(2,i=>G(355,75+i*150,R(-81,-55,162,110,paper,14)+T(0,-22,'AB'[i]+' · 登録',ink,18)+G(0,0,i?label(-33,17,57,'01',jade)+label(33,17,57,'03',jade):T(0,25,'0 件',orange,24),ease(t,.13,.6))))
}
function threeHits(t){
 return R(0,0,480,300,parchment)+seq(2,i=>label(121+239*i,49,142,i?'検索結果':'指定 ID'))+
 [12,27,41].map((id,i)=>G(121,112+i*61,R(-81,-24,162,48,paper,8)+ok(-47,0)+T(10,8,id,ink,25)+G(0,0,stroke('M88 0h60',jade)+arrowTip(148,0,0,jade)+R(159,-24,162,48,jade,8)+T(240,8,id,paper,25),ease(t,.04+i*.27,.35+i*.27)))).join('')
}
function dispatch(t){
 return R(0,0,480,300,foam)+seq(2,i=>{
  const k=ease(t,i*.32,.59+i*.32),color=i?blue:jade
  return G(0,79+142*i,stroke('M138 0Q200-37 290 0',color,4)+arrowTip(290,0,19,color)+R(300,-50,156,100,color,13)+T(378,8,i?'経理部':'営業部',paper,24)+
  R(26,-50,109,100,paper,9)+T(81,10,i?'経費表':'売上表',ink,23)+G(155+113*k,-13-11*Math.sin(k*3.14),R(-23,-17,46,34,gold,4)+stroke('M-22-15L0 2 22-15',ink,2),1-ease(k,.89,1))+G(245,-11,ok(0,0),ease(k,.94,1)))
 })
}
function noHits(t){
 return R(0,0,480,300,foam)+label(240,47,216,'金額 ≥ ¥2,000')+
 [500,750,950].map((v,i)=>G(93,116+i*58,R(-71,-23,142,46,paper,9)+T(-12,8,'¥'+v,ink,22)+G(48,0,T(0,9,'×',orange,26),ease(t,i*.2,.27+i*.2)))).join('')+
 P('M176 112H288L249 169V217L218 230V169Z',gold)+stroke('M261 184h43',ink)+arrowTip(304,184,0)+R(315,91,142,174,paper,12)+
 G(386,177,T(0,-42,'検索完了',jade,19)+ok(0,-11)+T(0,58,'0 件',ink,31),ease(t,.68,.95))
}
function chunks(t){
 return R(0,0,480,300,foam)+seq(6,i=>G(52+75*i,57,label(0,0,61,'0'+(i+1),ink)))+
 seq(3,i=>{const k=ease(t,i*.28,.39+i*.28)
 return G(89+i*150,184,R(-70,-24,140,117,paper,13)+T(0,73,(i+1)+' 回目',ink,20)+G(0,-86+110*k,label(-32,0,59,'0'+(2*i+1),jade)+label(32,0,59,'0'+(2*i+2),jade),k)+stroke('M0-96V-45',blue)+arrowTip(0,-45,90,blue))})
}
function twoErrors(t){
 return R(0,0,480,300,ink)+T(240,50,'CSV · 取込結果',paper,22)+seq(5,i=>G(60+i*90,140,R(-39,-52,78,104,paper,10)+T(0,-10,'0'+(i+1),ink,21)+G(0,22,i%2?C(0,0,16,orange)+T(0,8,'×',paper,23):ok(0,0),ease(t,i*.13,.24+i*.13))))+
 G(0,0,T(155,253,'成功   3',mint,23)+T(325,253,'失敗   2',gold,23),ease(t,.73,.99))
}
Object.assign(drawings,{csvChoice,threeHits,dispatch,noHits,chunks,twoErrors})

Object.assign(drawings,directionArt({R,C,P,T,G,seq,stroke,oval,turn,leaf,ok,check,label,arrowTip,dots,ease,ink,blue,jade,gold,orange,mint,paper,foam}))
Object.assign(drawings,branchArt({R,C,P,T,G,seq,stroke,oval,turn,leaf,ok,check,label,arrowTip,dots,ease,ink,blue,jade,gold,orange,mint,paper,foam}))

Object.assign(drawings,walkArt({R,C,P,G,oval,ease,ink,jade,paper}))
