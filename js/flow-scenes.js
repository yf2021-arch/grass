import {ink,teal,sea,mint,paper,red,gold,pale,ramp,ease,many,g,dot,rect,path,txt,check,sparks} from './scene-ink.js'
const blue='#368ba4',water='#8acbd5',wood='#ad6539',plum='#775779'
const dash=(d,c=ink,w=2)=>`<g stroke-dasharray="6 6">${path(d,c,w)}</g>`
const arrow=(x,y,c=teal)=>g(path('M-10 -7L0 0 -10 7',c,3),x,y)
const leaf=(x,y,r,c=gold)=>g(path('M-14 0Q-2 -17 14 0Q-2 15 -14 0Z',c,1,c)+path('M-15 0H9',wood,1),x,y,r)
const car=(x,y,c,r=0)=>g(rect(-20,-11,40,22,c,6)+rect(-11,-9,22,18,paper,4)+rect(-6,-9,11,18,c,2)+dot(17,6,2,gold)+dot(17,-6,2,gold),x,y,r)
const file=(x,y,c=paper)=>g(rect(-14,-17,28,34,c,3)+many(3,i=>rect(-8,-10+i*7,16,3,sea,1)),x,y)
const art={
 clog(t){
  const v=ease(t,.05,.82)
  return rect(14,62,331,78,paper)+rect(15,65,182,72,water)+
   rect(197,99-33*(1-v),146,Math.max(1,67*(1-v)),water)+
   path('M14 61H345M14 140H345',ink,7)+
   many(6,i=>g(path('M0 0h15',paper,3),28+(i*29+t*160)%139,81+i%3*20))+
   many(9,i=>leaf(30+i*9+(139+i%3*10-i*9)*ease(t,i*.055,.48+i*.055),78+23*Math.floor(i/3),i*53,i%2?wood:teal))+
   path('M185 67V134M199 67V134',ink,3)+many(5,i=>path('M185 '+(69+15*i)+'h14',ink,2))+
   g(sparks(190,48)+txt(267,116,'×',red,40),0,0,0,v)
 },
 pack(t){
  const colors=[red,teal,plum,ink,gold]
  return path('M85 111L48 83H307L275 111Z',wood,2,'#d3a46d')+
   many(5,i=>{
    const y=80-13*(i%3),v=ease(t,i*.145,i*.145+.36)
    return g(rect(0,0,31,150-y,colors[i])+rect(4,7,23,4,paper)+rect(4,15,23,3,paper),95+i*35,y-130*(1-v))
   })+rect(84,111,193,67,'#cb9053',2)+path('M84 111L51 145H90M277 111L307 145H274',wood,2,'#e9be86')+
   rect(148,126,64,36,paper)+txt(180,149,'BOOKS',ink,14)
 },
 filter(t){
  return rect(145,20,72,162,ink,10)+many(6,i=>many(3,j=>{
   const v=ease(t,(5-i)*.11+j*.08,(5-i)*.11+j*.08+.25)
   return g(rect(0,0,16,18,mint,2)+(i===2?'':g(dot(6,6,6,wood)+dot(9,12,6,red),0,0,0,v)),151+j*22,29+i*25)
  }))+many(6,i=>{
   const y=38+i*25
   return g(path('M-72 0H0',blue,3)+arrow(0,0,blue),112+12*Math.sin(t*12+i),y)+
    g(path('M239 '+y+'h65',blue,3)+arrow(304,y,blue),0,0,0,i===2?1:1-ease(t,(5-i)*.11+.15,(5-i)*.11+.45))
  })
 },
 blocked(t){
  const v=ease(t,.06,.78)
  return rect(0,68,360,88,ink,0)+dash('M0 112H360',paper,3)+
   g(path('M0 0V-127M0 -51L-27 -81M1 -84L32 -114',wood,11)+dot(0,-134,32,teal)+dot(-23,-99,22,sea)+dot(24,-111,24,teal),205,35,-85-94*v)+
   car(27+107*ease(t,0,.9),132,gold)+car(329-61*v,91,red,180)
 },
 seal(t){
  const v=ease(t,.19,.79)
  return rect(85,34,194,117,teal,10)+rect(100,53,161,16,sea)+dot(182,113,15,ink)+
   many(3,i=>g(dot(0,0,4,blue),182,120+65*((i/3+t*2)%1),0,1-v))+
   g(rect(-52,-18,104,36,'#f4d791',1)+many(6,i=>path('M'+(-39+15*i)+' -13v26','#d5aa56',1)),54+128*v,60+53*v,-17)+g(check(290,154),0,0,0,v)
 },
 interrupt(t){
  const v=ease(t,.05,.92)
  return dot(188,78,35,gold)+many(12,i=>g(path('M0 -44V-60',gold,4),188,78,i*30))+
   g(path('M168 99L81 184H274L208 99Z','#f1cf83',1,'#f1cf83'),0,0,0,1-v)+
   rect(36,181,291,6,teal)+g(rect(-97,0,194,40,blue,18)+dot(-54,0,29,blue)+dot(-4,-10,46,blue)+dot(46,1,34,blue),-40+228*v,112)
 },
 snag(t){
  const v=ease(t,0,.88)
  return rect(273,0,48,202,wood)+path('M271 81H232V71M230 70h12',ink,7)+
   path(`M232 73Q224 ${117+v*42} ${204-v*81} 122`,red,3)+
   g(rect(-30,66,232,77,red,18)+rect(146,69,57,71,'#dc8264',8)+
     many(5,i=>path('M'+(155+i*9)+' 78v52',red,3))+
     many(5,i=>path('M8 '+(76+14*i)+'h105','#de8562',2)),14-85*v,0)+
   g(sparks(230,60),0,0,0,v)
 },
 wedge(t){
  const v=ease(t,.08,.82)
  return rect(123,22,114,156,mint)+path('M118 184V19H242V184',ink,10)+
   dash('M118 42H242',teal)+
   g(rect(-98,-36,196,70,teal,17)+rect(-85,-26,83,40,sea,8)+rect(2,-26,83,40,sea,8)+
    rect(-114,3,228,45,teal,12)+rect(-89,9,178,24,mint)+path('M-97 49v9M97 49v9',wood,8),180,160-52*v,6*(1-v))+
   g(sparks(117,69)+sparks(243,69),0,0,0,v)
 },
 pinch(t){
  const v=ease(t,.03,.78)
  return rect(30,18,300,171,ink)+rect(36,24,140-76*(1-v),157,sea,0)+rect(184+76*(1-v),24,140-76*(1-v),157,sea,0)+
   path('M98 138Q177 164 180 108V75',gold,9)+rect(66,99,72,83,red,15)+rect(76,137,52,32,'#d87956',8)+
   g(sparks(180,68),0,0,0,v)
 },
 stall(t){
  const v=ease(t,.03,.55)
  return path('M62 99H290',sea,5)+arrow(290,99)+
   ['TEAM','HEAD','DONE'].map((s,i)=>rect(20+i*114,54,92,91,i===1?ink:pale,12)+txt(66+i*114,165,s,ink,13)).join('')+
   g(file(0,0),66+114*v,100)+g(dot(210,61,21,gold)+path('M210 46V61L222 67',ink,3)+
   g(path('M0 0V-17',red,2),210,61,720*t),0,0,0,v)+g(dash('M278 83h30v34h-30Z',teal),0,0,0,v)
 },
 pile(t){
  const h=21+72*ease(t,0,1)
  return path('M38 20H110V41',ink,17)+path('M110 52V149',water,14)+rect(71,159-h,189,h,water,0)+
   path('M68 50V162H262V50',ink,6)+
   many(4,i=>path('M237 '+(77+22*i)+'h21',ink,2))+path('M261 149H298V167',ink,9)+path('M298 172v21',blue,3)+
   dash('M76 138H230',blue)+g(path('M0 0V-44M-7 -37L0 -44 7 -37',teal,4),195,134,0,ease(t,.22,.65))
 },
 traffic(t){
  const v=ease(t,0,.9)
  return path('M0 37H360V105H227L108 202H11L127 105H0Z',ink,1,ink)+
   dash('M5 71H353',paper,2)+many(5,i=>car(244-i*50-(1-v)*(15+i*16),88,i%2?gold:red))+
   many(2,i=>car(155-49*i-45*(1-v),126+40*i+32*(1-v),paper,-38))+car(283+52*v,53,sea)
 },
 lag(t){
  const n=Math.floor(10*ease(t,0,.83))
  return txt(26,39,'IN',ink,14,'start')+txt(26,123,'DONE',teal,14,'start')+
   many(10,i=>rect(27+i*31,52,24,35,i<n?ink:pale,4)+rect(27+i*31,136,24,35,i<Math.floor(n*.4)?teal:pale,4))+
   g(path('M151 108H329M151 102V114M329 102V114',red)+txt(240,127,'+6',red,14),0,0,0,ease(t,.8,1))
 },
 impasse(t){
  const u=ease(t,0,.88)*3
  const x=36+99*ramp(u,0,1)+84*ramp(u,2,3),y=154-77*ramp(u,1,2)
  return path('M24 129H91V29H331V180H24M72 29H24V93M175 29V49M248 30V110H179V148H281V67',ink,9)+
   path(`M36 154H${Math.min(x,135)}V${y}H${x}`,gold,6)+dot(x,y,12,red)+
   g(sparks(220,65),0,0,0,ease(t,.82,1))
 },
 options(t){
  return rect(46,13,266,178,teal,13)+many(3,i=>{
   const x=102+78*i
   return rect(x-31,36,62,90,paper,6)+txt(x,83,'ABC'[i],ink,23)+
    g(path('M-21 -26L21 26M-21 26L21 -26',red,6),x,81,0,ease(t,.1+i*.23,.37+i*.23))
  })+g(txt(180,163,'0 MOVES',paper,18),0,0,0,ease(t,.74,1))
 },
 stranded(t){
  const x=180+5*Math.sin(23*t)*(1-t)
  return rect(0,0,360,202,'#cfdee4')+many(22,i=>dot((i*79+12)%360,(i*67+90*t)%189,3,paper))+
   path('M0 110Q50 46 122 136L225 145Q297 53 360 109V202H0Z',paper,1,paper)+
   g(path('M-58 -1L-32 -35H23L49 -1Z',ink,5,sea)+rect(-78,-5,156,40,red,9)+
    [-48,48].map(dx=>g(dot(0,0,18,ink)+path('M-9 0h18M0 -9V9',pale,3),dx,34,1050*t)).join(''),x,112)+
   path('M0 147Q72 110 135 160Q197 186 252 139L360 149V202H0Z',paper,1,paper)
 },
 resolve(t){
  const v=ease(t,.08,.92)
  return rect(0,47,360,105,ink,0)+dash('M0 99H360',paper,2)+
   many(4,i=>car(33+i*48+(11+i*43)*v,124,[gold,red,sea,paper][i]))+
   car(235+48*v,121-98*ease(t,0,.4),plum,23-23*v)+
   g(check(322,24)+arrow(319,74,paper)+arrow(277,74,paper),0,0,0,v)
 },
 remove(t){
  const v=ease(t,.09,.87)
  return rect(61,60,156,123,ink,13)+many(7,i=>rect(76+19*i,71,10,101,sea))+
   g(many(10,i=>leaf(100+(i*47)%92,87+(i*29)%65,i*67,i%2?gold:wood))+
    path('M109 91L202 31 177 118',teal,7),128*v,-66*v)+g(check(138,46),0,0,0,v)
 },
 breakthrough(t){
  const v=ease(t,.13,.58),x=76+212*ease(t,.42,.95)
  return rect(142,0,77,202,ink,1)+many(6,i=>rect(146,4+33*i,69,28,teal,2))+
   rect(142,68,77,66,paper,1)+rect(145,68-66*v,71,66,red,2)+
   dash('M44 101H139',gold,4)+g(path('M142 101H312',gold,5)+arrow(313,101,gold),0,0,0,v)+dot(x,101,13,ink)+
   g(sparks(284,73),0,0,0,ease(t,.74,1))
 },
 overcome(t){
  const v=ease(t,0,.97),h=Math.sin(v*Math.PI),x=44+263*v,y=113-74*h
  return path('M15 185H345',teal,3)+path('M145 182H183V110',ink,6)+rect(167,101,32,12,red,2)+
   g(dash('M50 110Q180 -31 292 109',gold,3),0,0,0,ease(t,.62,.97))+
   g(dot(9,-19,10,ink)+path('M6 -5L-3 23',teal,16)+
    path(`M4 1L-17 8 -24 23M6 0L23 9 35 -2`,wood,6)+
    path(`M-3 24L${-16-10*h} 48 ${-36-9*h} ${69-32*h}M-2 26L${20+8*h} ${43-15*h} ${30+22*h} ${69-28*h}`,ink,8),x,y)
 }
}
export function draw(key,time){
 return art[key](Math.min(1,Math.max(0,time)))
}
