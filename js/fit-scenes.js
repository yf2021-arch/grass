// Each drawing is a function of normalized time. t=1 is also the reduced-motion cue.
const ink='#203f48', teal='#19756b', sea='#86bfae', mint='#cde5da', paper='#fffdf4', red='#b64e32', gold='#efb454', pale='#d2ded9'
const ramp=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)))
const ease=(t,a,b)=>{const v=ramp(t,a,b);return v*v*(3-2*v)}
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const g=(body,x=0,y=0,r=0,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${r})" opacity="${opacity}">${body}</g>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const path=(d,c=ink,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`
const txt=(x,y,s,c=ink,size=14,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-family="monospace" font-weight="bold" fill="${c}">${s}</text>`
const check=(x,y,c=teal)=>g(path('M-6 0l4 5 9-11',c,3),x,y)
const sparks=(x,y)=>g(many(3,i=>g(path('M0 -8V-17',red,2),0,0,55*i-55)),x,y)
const art={
 braces(t){
  const show=ease(t,.4,.85)
  return rect(23,18,314,168,ink,13)+many(3,i=>dot(44+i*13,34,3,[red,gold,sea][i]))+
   many(4,i=>txt(46,67+i*32,i+1,sea,11))+
   txt(70,67,'void run()',paper,17,'start')+txt(185,67,'{',gold,22)+
   txt(91,99,'load();',mint,16,'start')+txt(91,131,'save();',mint,16,'start')+
   path('M72 145h17v24H72Z',red,2)+txt(80,163,'?',paper,15)+
   g(path('M200 61H296V157H102m9-6-9 6 9 6',gold,2)+txt(273,118,'}',gold,36),0,0,0,show)
 },
 mapping(t){
  return rect(16,25,118,150,paper,12)+rect(224,25,120,150,ink,12)+
   txt(75,47,'FORM',teal,12)+txt(285,47,'DB',sea,12)+
   ['Name','Team','Date'].map((n,i)=>{
    const y=72+i*39, z=[111,150,72][i], c=i===1?red:teal
    return rect(26,y-14,98,27,i===1?'#f9debd':mint)+txt(75,y+5,n,c)+
     txt(282,z+5,['full_nm','org_id','day'][i],i===1?gold:paper,14)+
     g(path(`M124 ${y}C170 ${y} 196 ${z} 224 ${z}`,c,i===1?4:2)+dot(124,y,4,c)+dot(224,z,4,c),0,0,0,ease(t,i*.22,i*.22+.3))
   }).join('')
 },
 device(t){
  const link=ease(t,.52,.85)
  const bud=rect(-7,-3,15,51,paper,7)+dot(-4,-4,18,paper)+dot(-13,-4,9,ink)+dot(0,-4,3,pale)
  return rect(40,18,90,166,ink,15)+rect(46,25,78,152,paper,11)+rect(70,29,30,5,ink)+
   dot(85,83,26,teal)+path('M76 74L94 92 84 100V66L94 74 76 92',paper,2)+
   rect(56,125,58,24,link>.5?mint:pale)+g(check(85,137),0,0,0,link)+
   many(4,i=>dot(148+i*17,100,3+link,i/5<t?teal:pale))+
   rect(222,48,101,104,teal,28)+g(bud,251,81,-14)+g(bud,294,81,16)+
   rect(222,113,101,48,ink,20)+dot(273,133,4,link>.5?gold:sea)+g(sparks(273,39),0,0,0,link)
 },
 equal(t){
  const v=ease(t,.1,.77)
  const tag=c=>rect(-58,-24,116,48,c,9)+txt(0,7,'AB-204',paper,20)
  return g(tag(ink),79+101*v,68+33*v)+g(tag(teal),281-101*v,134-33*v,0,1-.22*v)+
   g(txt(180,55,'AB-204 = AB-204',ink,15)+dot(180,151,14,teal)+check(180,151,paper),0,0,0,ease(t,.7,1))
 },
 criteria(t){
  return rect(39,16,282,170,paper,12)+txt(101,44,'≥ 100')+txt(209,44,'OPEN')+
   [[90,true],[120,true],[150,false],[200,true]].map(([n,open],i)=>{
    const pass=n>=100&&open, y=69+i*31,v=ease(t,i*.16,i*.16+.33)
    return rect(49,y-16,262,27,pass&&v>.5?mint:'#edf0ea')+txt(98,y+3,n,n<100?red:ink)+
     txt(205,y+3,open?'OPEN':'CLOSED',open?teal:red,13)+
     g(pass?check(283,y-2):txt(283,y+4,'×',red,19),0,0,0,v)
   }).join('')
 },
 scope(t){
  return rect(19,25,120,149,ink,13)+txt(79,52,'SCOPE',paper,12)+
   ['A','B','C'].map((n,i)=>rect(34,64+i*34,90,27,i===1?gold:ink)+txt(79,83+i*34,n,i===1?ink:paper)).join('')+
   path('M140 111H174l-8-7m8 7-8 7',teal)+
   ['A1','B1','C1','B2','B3'].map((n,i)=>{
    const keep=n[0]==='B', v=ease(t,.1+i*.08,.6+i*.08)
    return g(rect(0,0,119,25,keep&&v>.5?teal:paper)+txt(26,17,n,keep&&v>.5?paper:ink)+
      rect(51,10,41,4,pale)+ (keep&&v>.5?check(105,13,paper):''),193+(keep?0:15*v),26+i*31,0,keep?1:1-.77*v)
   }).join('')
 },
 pipe(t){
  const v=ease(t,.35,.85)
  const tube=(x,w,y,c)=>g(rect(-w/2,0,w,64,c,2)+rect(-w/2-4,0,w+8,13,c,3)+rect(-w/2+5,15,5,46,paper,2),x,y)
  return path('M61 25H299M76 25Q77 70 108 70H252Q283 70 284 25',ink,5,mint)+
   rect(153,70,54,22,ink,3)+rect(149,86,62,9,teal,2)+
   tube(70,27,121,sea)+tube(288,79,121,sea)+
   tube(180,54,121-26*v,teal)+
   g(txt(70,111,'×',red,20)+txt(288,111,'×',red,20),0,0,0,ease(t,0,.3))+
   g(dot(226,94,12,gold)+check(226,94,ink),0,0,0,v)
 },
 puzzle(t){
  const d='M0 0h27c-18-32 40-32 22 0h27v27c-32-18-32 40 0 22v27H49c18 32-40 32-22 0H0V49c32 18 32-40 0-22Z'
  const v=ease(t,.08,.83)
  return rect(22,20,193,162,teal,14)+g(path(d,ink,2,paper),80,63)+
   g(path(d,ink,2,gold),269-189*v,43+20*v,24*(1-v))+g(sparks(120,41),0,0,0,ease(t,.76,1))
 },
 gears(t){
  const wheel=(c)=>many(12,i=>g(rect(-6,-55,12,17,c,2),0,0,30*i))+dot(0,0,44,c)+
   many(4,i=>g(dot(0,29,7,mint),0,0,90*i))+dot(0,0,13,ink)+dot(0,0,6,paper)
  const turn=ease(t,.45,1)*90
  return g(wheel(teal),130,102,turn)+g(wheel(ink),260-30*ease(t,.17,.45),102,15*ease(t,0,.17)-turn)+
   g(sparks(180,55),0,0,0,ease(t,.36,.5))
 },
 pay(t){
  const v=ease(t,.05,.4), w=ease(t,.5,.93)
  return txt(104,179,'ROLE')+txt(258,179,'PAY')+
   many(4,i=>g(rect(53,129-i*28,102,23,teal,4)+txt(104,145-i*28,['CODE','REVIEW','TRAIN','LEAD'][i],paper,12),0,0,0,i===0?1:ramp(v,(i-1)/3,i/3)))+
   many(4,i=>g(rect(216,129-i*28,84,23,gold,9)+txt(258,146-i*28,'¥',ink,17),0,0,0,i===0?1:ramp(w,(i-1)/3,i/3)))+
   path('M50 38H310',ink,2)+g(check(181,25),0,0,0,w)
 },
 balance(t){
  const tilt=15*(1-ease(t,.22,.89)), h=Math.sin(tilt*Math.PI/180)*99
  const pan=(x,y,body)=>g(path('M-46 52L0 0 46 52',ink,1.6)+path('M-46 52Q0 91 46 52Z',teal,2,teal)+body,x,y)
  return path('M145 177L180 62 215 177Z',ink,2,ink)+rect(130,174,100,7,ink)+g(rect(-104,-4,208,8,teal),180,63,tilt)+
   pan(81,63-h,rect(-23,34,46,18,red)+g(rect(-23,14,46,18,red),0,-60*(1-ease(t,0,.3))))+
   pan(279,63+h,dot(0,32,20,gold))+dot(180,63,7,gold)
 },
 effort(t){
  return path('M30 165H330',ink,2)+many(6,i=>g(rect(0,0,48,39,'#cf8854',2)+rect(19,0,10,39,'#f8d599',0)+
   path('M7 30h7',ink,2),35+i%3*51,123-Math.floor(i/3)*42-96*(1-ease(t,i*.08,i*.08+.2))))+
   g(dot(273,147,16,red)+dot(273,147,13,gold)+txt(273,152,'¥',ink,16),0,-116*(1-ease(t,.63,.9)),0,ramp(t,.59,.67))+
   g(txt(273,107,'…',ink,23),0,0,0,ramp(t,.88,1))
 },
 scarf(t){
  const v=ease(t,.1,.78)
  return dot(180,99,84,'#f6dfb5')+path('M101 192Q111 135 180 135T259 192Z',ink,2,ink)+
   rect(163,105,34,50,'#d59367')+dot(180,75,50,ink)+rect(142,47,76,82,'#edb689',33)+
   path('M138 82Q185 72 190 45Q199 71 223 78Q226 20 177 27Q133 23 138 82',ink,2,ink)+
   dot(165,85,3,ink)+dot(195,85,3,ink)+path('M172 107q8 7 16 0',red,2)+
   g(rect(191,139,27,58,red)+path('M191 179h27m-27 8h27',gold,4)+path('M139 129Q181 150 221 129',red,19)+
    path('M139 130Q181 151 221 130',gold,3),-123*(1-v),0,0,v)+g(sparks(260,81),0,0,0,v)
 },
 taste(t){
  const v=ease(t,.1,.66)
  return rect(49,153,258,12,ink)+path('M82 99L185 77 264 109 154 130Z',gold,2,'#ffdc89')+
   path('M82 99L154 130 264 109V153H82Z',gold,2,gold)+dot(118,132,8,'#bf773d')+dot(184,142,6,'#bf773d')+
   g(rect(-13,-17,26,44,red,11)+rect(-6,-65,12,56,red)+many(4,i=>rect(-16,-10+8*i,32,4,gold)),193,38,58)+
   path('M173 54v'+(50*v),'#ce771c',5)+g(path('M151 103q27 9 43-2m-30 8v24','#ce771c',7),0,0,0,ramp(t,.6,.78))+
   g(sparks(103,75),0,0,0,ramp(t,.74,1))
 },
 custom(t){
  const v=ease(t,.15,.85)
  return rect(43,30,201,142,ink,10)+many(5,i=>rect(62+12*(i%2),51+i*23,i===2?106:65+15*(i%3),6,i===2?gold:sea))+
   g(txt(176,113,'?',red,41),0,0,0,1-v)+
   g(path('M30 30L74 74',ink,14)+dot(0,0,47,teal)+dot(0,0,41,paper)+
     g(dot(0,0,15,red)+path('M0 -14v27M-13 -10l-11-6M13 -10l11-6M-14 1h-13M14 1h13M-11 12l-9 9M11 12l9 9',ink,3)+dot(0,-16,7,ink),0,0,0,v),270-94*v,61+39*v)+
   g(sparks(242,74),0,0,0,v)
 }
}
export function draw(key,time){
 return art[key](Math.min(1,Math.max(0,time)))
}
