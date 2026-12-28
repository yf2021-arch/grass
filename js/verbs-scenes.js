import { ink,teal,sea,mint,paper,red,gold,pale,ramp,ease,many,g,dot,rect,path,txt,check,sparks } from './scene-ink.js'

// Pure frames: every scene also needs to tell its story without motion.
const blue='#447e9a', peach='#e7a47e', shadow='#c4d3cd'
const dash=(d,color=teal,w=2)=>`<g stroke-dasharray="5 5">${path(d,color,w)}</g>`
const arrow=(x,y,angle=0,c=red)=>g(path('M-8 -6L0 0 -8 6',c,3),x,y,angle)
const head=(x,y,c=teal)=>g(path('M-25 30Q-23 5 0 5T25 30Z',c,1,c)+dot(0,-5,15,peach)+path('M-15 -6Q-13 -29 4 -21Q16 -20 16 -6L7 -14Q-3 -7 -15 -6Z',ink,1,ink),x,y)
const wheel=(x,y,r,angle,c)=>g(many(12,i=>g(rect(-2,-r-4,5,10,c,1),0,0,i*30))+dot(0,0,r,c)+dot(0,0,r*.65,paper)+dot(0,0,5,c),x,y,angle)
const art={
 offset(t){
  const dx=ease(t,.13,.74)*33
  return rect(63,16,236,172,shadow)+rect(58,11,236,172,paper)+
   many(3,i=>g(rect(85,49+i*42,176,28,mint)+rect(85,49+i*42,5,28,teal)+
    txt(105+dx,68+i*42,['DATE','QTY','TOTAL'][i],ink,15,'start')))+
   dash('M105 26V169',red,1.5)+g(path('M105 34H138',red,2)+arrow(138,34)+dash('M138 33V167',red,1),0,0,0,dx/33)
 },
 detach(t){
  const v=ease(t,.14,.81)
  const button=dot(0,0,13,gold)+dot(-4,0,2,ink)+dot(4,0,2,ink)
  return path('M117 18H242L295 51 265 103 246 92V188H112V92L92 103 62 51Z',teal,2,teal)+
   path('M127 18L179 49 150 74 112 22M233 18L179 49 211 74 246 22',mint,2,mint)+
   path('M179 51V187',paper,3)+g(button,179,83)+g(button,179,164)+
   path(`M178 102L${178-34*v} 124 178 145  ${178+33*v} 124Z`,paper,1,paper)+
   g(rect(-12,-3,24,6,ink),179+43*v,124)+g(button,179-43*v,124,32*v)+
   g(sparks(224,111),0,0,0,v)
 },
 stray(t){
  const v=ease(t,.03,.95),x=49+232*v,y=140-87*Math.pow(ramp(v,.38,1),2)
  return many(5,i=>many(6,j=>g(path('M0 0q7 6 14 0t14 0',shadow,2),26+j*57,26+i*38)))+
   dash('M42 140H321',blue,3)+dot(42,140,6,blue)+arrow(321,140,0,blue)+
   '<polyline points="'+many(41,i=>{const u=v*i/40;return (49+232*u)+','+(140-87*Math.pow(ramp(u,.38,1),2))+' '})+'" stroke="'+red+'" stroke-width="4" fill="none"/>'+
   g(path('M-23 -12Q13 -17 29 0Q13 17 -23 12Z',ink,2,paper)+rect(-11,-8,17,16,red)+dot(14,0,3,teal),x,y,-51*ramp(v,.38,1))
 },
 conflict(t){
  const bubble=(hour,c)=>rect(-60,-28,120,53,c,15)+path('M-20 23l14 17 7-17',c,2,c)+txt(0,6,hour,paper,22)
  return head(88,139)+head(272,139,red)+g(bubble('10:00',teal),88,59)+
   g(bubble('11:00',red),272,59,0,ease(t,.12,.55))+g(txt(180,71,'≠',red,32),0,0,0,ease(t,.56,.9))
 },
 diverge(t){
  const u=ease(t,0,.92), x=44+253*u,a=143-37*u,b=a-79*u*u
  return rect(18,14,324,174,paper,13)+many(4,i=>path('M44 '+(53+i*33)+'h268',pale,1))+
   path('M43 36V161H321',ink,2)+txt(87,36,'ACTUAL',red,12)+txt(87,53,'BUDGET',teal,12)+
   dash('M44 143L297 106',teal,3)+path(`M44 143Q${44+126.5*u} ${143-18.5*u} ${x} ${b}`,red,4)+
   path(`M${x} ${a}V${b}`,ink,1.7)+dot(x,a,4,teal)+dot(x,b,5,red)+
   g(arrow(297,38,-90,ink)+arrow(297,97,90,ink),0,0,0,ease(t,.84,1))
 },
 chip(t){
  const v=ease(t,.2,.75)
  return rect(50,165,260,8,shadow)+path('M224 71C312 33 304 154 219 131',teal,14)+
   path('M92 49H150L163 70 181 49H236V125Q235 165 196 165H135Q92 165 92 125Z',teal,2,teal)+
   path('M94 53H149L163 74 182 53H233',gold,5)+
   many(5,i=>dot(120+i*22,112,5,paper))+
   g(path('M-14 -6H14L-2 13Z',teal,2,teal)+path('M-12 -4H12',gold,4),165-102*v,56-49*v+142*v*v,121*v)+
   g(sparks(164,39),0,0,0,v)
 },
 skip(t){
  const v=ease(t,.1,.85)
  return many(5,i=>{
   const x=24+i*64
   const page=rect(0,0,54,82,paper)+txt(27,25,i+1,ink,18)+many(4,j=>rect(9,38+j*9,35,3,pale,1))
   return i===3?dash('M216 60h54v82h-54Z',red)+txt(243,109,'?',red,24)+g(page,x,60-97*v,16*v,1-v):g(page,x,60)
  })+g(path('M179 157Q238 198 307 156',red,2)+arrow(307,156,-30),0,0,0,v)
 },
 leak(t){
  return rect(18,43,156,44,teal)+rect(186,43,156,44,teal)+rect(152,35,23,60,ink)+rect(185,35,23,60,ink)+
   path('M28 51h112M218 51h113',sea,4)+rect(175,45,10,42,blue,0)+
   many(3,i=>{const u=(.1+t*1.9+i/3)%1;return g(path('M0 -11Q-14 8 0 9Q14 8 0 -11',blue,1,blue),180,91+76*u*u)})+
   '<ellipse cx="180" cy="177" rx="'+(18+40*t)+'" ry="7" fill="#89bdc7"/>'
 },
 short(t){
  const chair=rect(-19,-3,38,31,teal)+rect(-23,32,46,8,ink)+path('M-16 40l-3 19M16 40l3 19',ink,5)
  return many(4,i=>g(head(0,39,i===3?red:teal),66+i*76,10,0,i===3?ease(t,.13,.59):1))+
   many(3,i=>g(chair,66+i*76,103))+g(dash('M272 100h44v63h-44Z',red)+txt(294,140,'?',red,24),0,0,0,ease(t,.46,.85))
 },
 shortage(t){
  return rect(43,22,270,158,ink)+many(3,i=>g(rect(0,0,246,40,pale,2)+many(5,j=>{
   const k=i*5+j, v=k>=12?1:1-ease(t,k*.05,k*.05+.28)
   return g(rect(0,0,40,32,'#c88249',2)+rect(14,0,10,32,'#ffda94',0),6+j*48,4,0,v)
  }),55,32+i*49))+g(rect(116,61,126,37,red)+txt(179,86,'3 / 15',paper,19),0,0,0,ease(t,.75,1))
 },

 receive(t){
  const v=ease(t,.03,.76), x=48+110*v, y=35+68*v**2
  const ball=dot(0,0,20,paper)+path('M-17 -10Q1 -6 2 2T2 19M1 0Q10 -11 18 -6M-8 -17Q-8 -7 -14 8M8 14Q9 0 19 1',blue,4)
  return dash('M47 35Q102 35 158 103',teal,2)+
   path('M297 190L274 124Q266 86 232 97L203 133 213 190',teal,3,teal)+
   dot(225,73,23,peach)+path('M202 72Q197 48 220 44Q254 42 249 87L232 78V62Z',ink,2,ink)+dot(213,73,2,ink)+
   path('M234 116L197 145 132 122M249 121L206 155 135 132',peach,13)+
   g(ball,x,y,-123*v)+g(sparks(136,97),0,0,-37,ease(t,.7,.9))
 },
 accept(t){
  const v=ease(t,.15,.84)
  return head(73,134,sea)+head(180,134)+head(287,134,sea)+
   path('M159 150L139 138V'+(150-69*v),teal,12)+dot(139,150-73*v,8,peach)+
   g(rect(-52,-19,104,38,ink)+txt(0,5,'REVIEW',paper,15),67+113*v,39+7*v)+
   g(dot(246,52,13,teal)+check(246,52,paper),0,0,0,v)
 },
 inherit(t){
  const watch=rect(-9,-37,18,74,'#99633e')+dot(0,0,23,gold)+dot(0,0,19,paper)+path('M-9 -6L0 0V-14',ink,3)
  const v=ease(t,.08,.95)
  return head(62,69,ink)+path('M47 63q2-23 26-11',pale,6)+dot(56,66,6,paper)+dot(70,66,6,paper)+
   head(296,69)+g(watch,62,143)+g(watch,296,143,0,v)+
   path('M99 79H258',teal,2)+arrow(258,79,0,teal)+
   g(wheel(0,0,16,180*v,red),115+117*v,79-30*Math.sin(Math.PI*v))+
   txt(177,145,'CRAFT',ink,12)
 },
 handover(t){
  const v=ease(t,.17,.85)
  return rect(14,13,332,176,ink,18)+dot(179,43,19,gold)+dot(188,36,17,ink)+
   rect(42,47,71,54,teal)+path('M48 75H62L71 57 84 88 95 73H107',paper,3)+
   head(78,136,sea)+head(283,136,gold)+
   path('M110 133H249',paper,2)+arrow(249,133,0,paper)+
   g(rect(-19,-25,38,50,paper)+rect(-10,-30,20,10,sea)+many(3,i=>rect(-12,-10+i*10,24,3,teal)),123+120*v,99-28*Math.sin(Math.PI*v),-12+23*v)+
   txt(182,164,'22:00',paper,14)
 },
 basis(t){
  const v=ease(t,.34,.9)
  return rect(24,22,147,156,paper)+txt(98,48,'LOAD TEST',ink,13)+
   many(5,i=>rect(38+i*25,148-[14,25,45,75,91][i],16,[14,25,45,75,91][i],i>2?red:teal,2))+
   txt(48,166,'20',ink,11)+txt(95,166,'60',ink,11)+txt(147,166,'100',ink,11)+dash('M37 89H159',red)+
   g(path('M179 102H205',ink,3)+arrow(205,102,0,ink),0,0,0,v)+
   rect(214,49,120,104,ink,9)+txt(274,75,'LIMIT',mint,12)+txt(274,106,Math.round(100-40*v),gold,25)+
   rect(228,126,90,4,sea)+dot(318-36*v,128,8,paper)
 },
 only(t){
  const v=ease(t,.14,.7)
  return rect(169,24,16,153,ink)+rect(186,24,138,153,mint)+txt(255,51,'MEMBERS',teal,14)+
   rect(166,62,23,70,mint,0)+path('M178 63l'+(51*v)+' '+(65*(1-v)),teal,6)+
   head(79,139,red)+g(head(0,0)+rect(-8,13,16,12,paper,1)+check(0,19),76+189*v,88)+
   dot(120,142,12,red)+path('M114 142h12',paper,3)
 },
 narrow(t){
  const v=ease(t,.19,.86)
  return many(6,i=>{
   const keep=i===1||i===4
   return g(head(0,0,keep?teal:ink)+g(txt(0,52,String.fromCharCode(65+i),ink,14),0,0,0,keep?1:1-v),43+i*55+(keep?(i===1?38:-38)*v:0),62+(keep?61*v:0),0,keep?1:1-.76*v)
  })+g(check(136,87)+check(225,87),0,0,0,v)
 },
 curb(t){
  const v=ease(t,.18,.85)
  return rect(25,26,310,147,ink,17)+dot(292,57,19,gold)+dot(301,50,18,ink)+
   path('M64 72H80L102 55V111L80 94H64Z',paper,2,paper)+
   many(3,i=>g(path('M0 -15Q14 0 0 15',sea,4),116+i*18,83,0,i===0?1:1-v))+
   rect(59,134,239,6,sea)+rect(59,134,202-157*v,6,gold)+dot(261-157*v,137,11,paper)+txt(228,95,Math.round(85-66*v)+'%',paper,24)
 },
 contain(t){
  const v=ease(t,.09,.49)
  const flame=path('M0 0Q-47 -9 -23 -47L-10 -29Q7 -42 -1 -77Q47 -34 27 -8Q18 4 0 0Z',red,2,red)+path('M0 0Q-23 -4 0 -40Q22 -8 8 0Z',gold,1,gold)
  return rect(28,46,304,123,paper)+path('M28 168V45H332V168ZM128 45V85M230 45V168',ink,5)+
   g(flame,79,155,3*Math.sin(t*9))+rect(121,84,14,84*v,teal,1)+
   g(check(178,113)+check(283,113),0,0,0,ease(t,.6,.9))+txt(178,31,'FIRE DOOR',ink,12)
 },
 restrict(t){
  const a=-.50+.96*ease(t,.04,.95), x=148+117*Math.cos(a),y=114+117*Math.sin(a)
  const dog=path('M-16 -5Q-37 -22 -27 -25M-13 2V21M14 2V21',ink,6)+rect(-22,-10,46,24,'#bf7136',10)+
   dot(20,-16,15,'#bf7136')+dot(28,-18,2,ink)+dot(35,-13,4,ink)+rect(6,-29,10,21,ink)+path('M11 -6l13 3',red,4)
  return dash('M265 52A117 117 0 0 1 265 164',teal)+
   rect(153,90,18,58,ink)+dot(162,91,12,ink)+path(`M162 108L${x+14} ${y-6}`,red,3)+g(dog,x,y)+
   g(dot(328,118,11,red)+path('M321 115l14 6',gold,3),0,0,0,ease(t,.4,.8))
 },
 join(t){
  const v=ease(t,.09,.75)
  return rect(21,79,119,81,ink,7)+rect(28,86,105,65,paper)+rect(12,153,137,13,ink)+
   rect(237,116,19,38,teal)+rect(209,149,76,8,ink)+rect(172,28,157,100,ink)+rect(180,36,141,84,v>.97?mint:teal)+
   path(`M145 159C166 202 286 202 286 ${172-32*v}`,red,5)+rect(279,151-23*v,14,24,red)+
   g(check(249,75),0,0,0,v)+many(3,i=>rect(41,97+i*16,70-i*12,6,sea))
 },
 link(t){
  const v=ease(t,.12,.87)
  return rect(0,0,360,202,sea,0)+path('M0 0H104Q74 88 110 202H0Z',mint,1,mint)+
   path('M360 0H240Q284 90 248 202H360Z',mint,1,mint)+
   many(4,i=>path('M149 '+(24+47*i)+'l25 -6 32 6',mint,2))+
   rect(0,89,95,24,ink,0)+rect(264,89,96,24,ink,0)+rect(94,83,171*v,36,'#ae7244',1)+
   many(17,i=>g(rect(96+i*10,87,7,28,gold,1),0,0,0,i/17<v?1:0))+
   g(rect(-15,-9,30,18,red)+rect(0,-7,8,14,paper),51+243*ease(t,.62,1),101)
 },
 tangle(t){
  const v=ease(t,.04,.89),k=ease(t,.2,.77)
  const kite=(x,y,c)=>g(path('M0 -28L26 -7 0 29 -26 -7Z',c,2,c)+path('M0 -27V27M-25 -7H25',paper,1.5),x,y)
  return path(`M69 177Q${82+90*k} 158 ${85+90*k} 118C${88+20*k} 81 ${88+160*k} ${110-43*k} ${88+95*k} 109L${87+183*v} 66`,red,3)+
   path(`M292 177Q${280-69*k} 155 ${272-89*k} 106C${270-9*k} 68 ${276-170*k} 83 ${272-94*k} ${87+38*k}L${272-185*v} 66`,teal,3)+
   kite(87+183*v,43,red)+kite(272-185*v,43,teal)+
   g(sparks(182,81),0,0,0,v)
 },
 involved(t){
  return rect(124,92,112,76,paper)+rect(165,121,28,47,ink)+path('M111 93L180 41 249 93Z',teal,3,teal)+
   [[61,59],[300,59],[64,146],[297,146]].map(([x,y],i)=>
    g(dash(`M${x} ${y}L${i%2?230:130} ${i<2?88:126}`,ink)+head(x,y,[teal,red,blue,ink][i])+rect(x-19,y-16,38,5,gold),0,0,0,ease(t,.15*i,.15*i+.4))).join('')
 },
 associate(t){
  return rect(20,63,101,76,ink,11)+txt(70,93,'ORG',sea)+txt(70,119,'D03',paper,18)+
   many(3,i=>{
    const y=42+59*i,v=ease(t,i*.18,i*.18+.43)
    return g(path(`M121 101C176 101 175 ${y} 225 ${y}`,teal,3)+dot(225,y,5,red),0,0,0,v)+
     rect(229,y-20,111,40,paper)+txt(286,y+5,'EMP-0'+(17+i),ink,15)
   })+dot(121,101,6,gold)
 }
}
export function draw(key,time){
 return art[key](Math.min(1,Math.max(0,time)))
}
