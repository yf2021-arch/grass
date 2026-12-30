// The same patch of grass, first seen as a route, then from the path.
export const walkScenes=[
 {
  id:'lawnLap',where:'夕暮れ · 芝生',topic:'周りを歩く',reading:'まわりをあるく',
  en:'Where did you walk as the sun went down?',zh:'太阳快下山了，你沿着哪里散步？',
  description:'一条小路绕着草坪。穿黄外套的人沿着小路走，前面有一座亭子。',
  hint:'「芝生の周りを…」',
  note:'「芝生の周り」是草坪四周的地方。「を」标出走过的路线。说这句话时，可能还没走完一圈。',
  contrast:'「一周した」说的是走完了一整圈。'
 },{
  id:'lostInKiss',where:'あずまやのそば',topic:'周りが見えない',reading:'まわりがみえない',
  en:'Did the couple even notice you walking by?',zh:'你从旁边走过，那两个人注意到你了吗？',
  description:'自行车停在亭子旁。两个人正忘情地接吻，路过的人悄悄把脸转向一边。',
  hint:'「二人には、もう周りが…」',
  note:'这次「周り」指身边的人和事。「二人には」把视角移到两人身上，「見えていなかった」说的是当时没留意周遭。',
  contrast:'「二人の世界に入っていた」更俏皮，仿佛世界只剩他们两个。'
 },{
  id:'secondLap',where:'二周目 · 分かれ道',topic:'遠回りする',reading:'とおまわりする',
  en:'On your second lap, how did you avoid walking past them again?',zh:'第二圈，你怎么避开再次从他们身边经过？',
  description:'第一圈的小路从亭子旁经过。第二圈，散步的人提前拐上了更远的外侧小路。',
  hint:'「二周目は、少し…」',
  note:'「遠回りした」是绕了点远路。「二周目（にしゅうめ）」交代这是第二圈。',
  contrast:'「遠回りする」说路走得更远。「あずまやの前を通らないようにした」直接说刻意避开了哪里。'
 }
]

export function walkArt({R,C,P,G,oval,ease,ink,jade,paper}){
 const rose='#d9514e',dusk='#553f52'
 const scaled=(x,y,k,body)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
 const heart=P('M0 4C-17-6-6-15 0-8C7-15 16-6 0 4',rose)
 const sky=R(0,0,480,300,'url(#walkDusk)',0)+C(92,58,34,'#fff1b0')+
  P('M0 72Q60 53 139 76T300 64T480 72V300H0Z','#9c867c')+
  P('M0 80Q90 58 215 89T480 65V300H0Z','#547468')
 const tree=(x,y,k)=>scaled(x,y,k,oval(8,0,25,4,'#345954')+P('M0 0V-56M0-21L-14-39','none',dusk,5)+
  C(4,-54,21,'#285958')+C(-13,-43,15,'#397662')+C(-7,-59,14,'#71945c')+C(-15,-62,7,'#aab568'))
 const gazebo=P('M-91 0H91L79-12H-79Z','#a16f58')+
  P('M-69-10V-141H69V-10M-68-105L-31-141M68-105L31-141','none',dusk,10)+
  P('M-103-131Q-44-149 0-191Q44-149 103-131Z',ink)+P('M-103-131Q-44-149 0-191L-32-131Z',jade)+
  P('M-102-131H102','none','#df9666',6)+C(0,-194,5,dusk)
 const bike=G(0,0,`<g fill="none" stroke="${ink}" stroke-width="4"><circle cx="-27" cy="-17" r="17"/><circle cx="27" cy="-17" r="17"/></g>`+
  P('M-27-17L-10-44L0-17H-27M0-17L18-39H-9M27-17L14-52H24M-16-44H-5','none',ink,3))
 function walker(t,lookAway=false){
  const step=9*Math.sin(t*48)
  return oval(0,0,15,3,'#34483f55')+P(`M${-step} 0L0-18L${step} 0`,'none',ink,5)+
   R(-9,-36,18,22,'#f6a73a',6)+
   C(0,-43,8,'#edb181')+P('M-9-41Q-10-55 3-52L9-46L-2-45L-5-38Z',ink)+R(-8,-37,15,4,paper)+
   (lookAway?P('M-2-29L8-23L13-38','none','#b35930',5)+C(12,-40,4,'#f6c796'):P(`M-2-29L${step}-17`,'none','#b35930',4))
 }
 function couple(t){
  const gap=21-8*ease(t,.05,.39)
  const person=(side,color)=>`<g transform="scale(${side} 1)">`+
   P('M-32 0L-25-48L-16 0','none',ink,9)+P('M-25-42L-20-77','none',color,27)+
   C(-gap,-99,14,'#f4b286')+P(`M${-gap+11}-105q-6-21-25-8q-12 11 2 30l8-4v-14Z`,dusk)+
   P('M-28-72L-17-54L13-60','none',color,10)+C(14,-60,5,'#efab79')+'</g>'
  return person(1,'#246269')+person(-1,'#b7464d')+G(0,-122,heart,ease(t,.23,.5))
 }
 function lostInKiss(t){
  const x=30+389*ease(t,.05,.99)
  return sky+tree(37,154,1.5)+tree(197,143,1.1)+tree(460,165,1.8)+
   P('M0 178Q260 127 480 188V300H0Z','#87995f')+P('M0 259Q260 193 480 235V300H0Z','#efca91')+
   oval(307,207,144,13,'#425d4c')+G(300,207,gazebo)+G(300,199,couple(t))+G(418,218,bike)+
   scaled(x,284,1.44,walker(t,t>.46))+
   G(x,204,P('M-12 0L-18-9M-3-3V-16M6-3L11-11','none',paper,3),ease(t,.43,.55))
 }
 // Take the outer fork only on the pavilion side. Both laps share a starting point.
 const point=(i,outer)=>{
  const a=i*Math.PI/60,x=Math.cos(a),y=Math.sin(a)
  return [Math.round(198+137*x+(outer?105*Math.max(0,x)**3:0)),Math.round(172+88*y)]
 }
 const routes=[false,true].map(outer=>Array.from({length:121},(_,i)=>point(i+30,outer)))
 const path=points=>'M'+points.join('L')
 function lap(t,outer){
  const points=routes[+outer],progress=120*t,i=Math.floor(progress)
  const [x,y]=point(30+progress,outer)
  return sky+P('M0 97Q120 60 480 95V300H0Z','#96ac71')+
   tree(26,99,.94)+tree(407,97,.78)+tree(460,92,1.2)+tree(16,191,.73)+
   oval(198,172,128,79,'#639a64')+oval(187,164,112,62,'#77a963')+
   P(path(routes[0]),'none','#f5deb1',23)+P(path(routes[1].slice(60)),'none','#f5deb1',20)+
   `<path d="${path(routes[0])}" fill="none" stroke="#836345" stroke-width="3" stroke-dasharray="4 7"/>`+
   P(path([...points.slice(0,i+1),[x,y]]),'none','#be4a26',5)+
   scaled(367,184,.30,gazebo)+scaled(367,181,.30,couple(1))+scaled(396,191,.32,bike)+
   tree(45,278,.9)+tree(466,291,1.06)+C(198,260,6,ink)+C(198,260,3,paper)+
   scaled(x,y,.79,walker(t))
 }
 return {lawnLap:t=>lap(t,false),lostInKiss,secondLap:t=>lap(t,true)}
}
