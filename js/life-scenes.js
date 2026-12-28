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
export const gradients=grad('sunset','#90c8cf','#ffd293')+grad('water','#669f9d','#236376')
export const drawings={rail,data,listen,incident,permit,creek}
