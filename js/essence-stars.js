import { creek } from './creek.js'
// Built-in illustrations only. Neither saved cards nor typed text enter this SVG.
const ink='#253e3a',paper='#fffefa',fog='#cbd6d2',rust='#ad5030'
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const path=(d,c,w=4,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`
const label=(x,y,t,c=ink,n=22)=>`<text x="${x}" y="${y}" fill="${c}" font-family="Georgia,serif" font-size="${n}" text-anchor="middle">${t}</text>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const fade=(u,s)=>`<g opacity="${u}">${s}</g>`
const move=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
const step=x=>Math.max(0,Math.min(1,x))
const trace=(d,color,w,u)=>`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-u}"/>`

// Each fold clips away the old outer edge and brings the reverse side across
// the filling. The open top keeps the cucumber, scallion and duck recognizable.
function pancake(u){
 const bottom=step(u*3.5), left=step((u-.22)*2.4), right=step((u-.58)*2.4)
 const x=153+83*left, end=427-83*right, base=235-56*bottom
 const filling=many(4,k=>move(253+k*14,54+k*19,
   path('M0 0q17 -9 38 5l-7 21q-22 3 -36 -9Z','#823b23',2,'#aa502c')+
   path('M0 2q15 -6 33 5','#e79754',5)))+
   path('M272 147L249 32','#4d7749',12)+path('M272 147L249 32','#a4c36e',6)+
   path('M309 146L326 30','#759949',11)+path('M309 146L326 30','#c8dc89',6)+
   path('M286 140L276 26M294 144L307 41','#fcf7dc',6)+path('M276 26L273 9M307 41L310 18','#a7b369',5)
 return `<defs>
 <radialGradient id="dough"><stop stop-color="#fff7db"/><stop offset="1" stop-color="#f1d6a0"/></radialGradient>
 <clipPath id="edges">${rect(x,-50,end-x,base+50,ink,6)}</clipPath>
 <clipPath id="round">${dot(290,98,136,ink)}</clipPath>
 </defs>
 ${dot(290,98,154,'#e2e6dc')+dot(290,98,149,'#fffdf7')+dot(290,98,143,'#eeeae0')+dot(290,98,141,'#fffcf3')}
 <g clip-path="url(#edges)"><g clip-path="url(#round)">
 ${dot(290,98,136,'url(#dough)')}
 ${many(18,k=>dot(181+(67*k)%215,3+(k*49)%201,1.5+k%3,'#e6bd83'))}
 ${filling}
 ${path('M180 '+base+' Q290 '+(base-bottom*114)+' 400 '+base+'V248H180Z','#c79d65',2,'#f5dfb3')}
 ${path('M'+x+' 4 Q'+(x+173*left)+' 83 '+x+' 218H120V-24Z','#cca676',2,'#fae7bc')}
 ${path('M'+end+' 8 Q'+(end-184*right)+' 100 '+end+' 214H450V-12Z','#bd935d',2,'#f9e3b4')}
 </g></g>`
}

function image(i,u,other,tone,wash){
 const arrow=(x,y,w)=>path('M'+x+' '+y+'h'+w+'m-9 -8l9 8 -9 8',tone)
 const mark=(x,y,t=1)=>trace('M'+x+' '+y+'l12 12 23 -30',tone,7,t)
 const box=(x,y,t,c=tone)=>rect(x-48,y-25,96,50,c)+label(x,y+7,t,paper,21)
 const pointer=(x,y)=>path('M'+x+' '+y+'l8 36 7 -11 10 15 8 -6 -11 -14 13 -2Z',paper,2,ink)
 const rows=many(3,k=>rect(156,41+40*k,268,32,k===1?wash:'#eaebe4')+rect(175,54+40*k,112+25*k,6,k===1?tone:fog))
 const route=names=>many(3,k=>{
  const t=step(u*3-k)
  return box(126+164*k,96,names[k],k===1?tone:ink)+(k<2?arrow(185+164*k,96,46):'')+
    fade(t,dot(126+164*k,142,7,tone))+(k<2?trace('M'+(126+164*k)+' 142h164',tone,3,t):'')
 })
 const end=step((u-.5)*2)
 switch(i){
 case 0:return box(155,95,'Key')+arrow(218,95,46)+rect(285,46,105,96,ink)+
   many(3,k=>rect(298,59+26*k,79,18,k===1?tone:paper,4))+
   (other?fade(u,arrow(402,95,34)+box(493,95,'Value')):pointer(229-47*u,135-29*u))
 case 1:return rows+path('M367 89v-14a15 15 0 0 1 30 0v'+(other?16:16*u),tone,6)+
   rect(357,87,50,35,tone)+dot(382,103,4,paper)+(other?mark(441,96,u):pointer(414-27*u,136-31*u))
 case 2:return rect(157,36,265,124,wash)+rect(177,56,225,84,paper)+rect(191,69,138,12,fog)+
   (other?fade(u,dot(207,112,14,rust)+label(207,119,'!',paper)+label(301,119,'Required',rust)):
    rect(190,96,148,31,ink)+label(264,118,'Validate',paper)+pointer(356-50*u,141-30*u))
 case 3:return rect(130,45,320,104,wash,16)+rect(154,67,60,60,paper)+rect(241,78,166,12,ink)+rect(241,105,114,9,fog)+
   (other?fade(1-end,mark(166,97))+fade(end,label(290,179,'After returning')):mark(166,97,end)+pointer(218-30*u,130-29*u))
 case 4:return rect(300,26,18,44,ink)+rect(300,124,18,28,ink)+
   box(other?319+101*u:146+68*u,98,'Test')+(other?mark(403,53,end):arrow(79,98,56))+label(308,178,'Check')
 case 5:return many(4,k=>trace('M130 '+(38+40*k)+' Q265 '+(38+40*k)+' 336 98',tone,4,step(u*1.6)))+
   fade(end,arrow(336,98,65)+dot(430,98,21,tone))
 case 6:return rows+pointer(414-69*u,47+51*u)
 case 7:return many(5,k=>rect(102+82*k,k===2?94-u*58:94,48,k===2?63+u*58:63,k===2?tone:fog))+fade(end,label(290,25,'1',tone))
 case 8:return rect(114,117,70,48,fog)+rect(398,117,70,48,fog)+path('M148 113Q290 -5 432 113',ink,24)+
   move(0,-70*(1-u),path('M261 38L319 38 309 83 271 83Z',tone,3,tone))
 case 9:return rows+move(0,70*(u-1),path('M374 26h28v80l-14 -14 -14 14Z',tone,2,tone))
 case 10:return box(125,96,'A + B')+arrow(190,96,122)+many(3,k=>fade(k===1?1:1-.75*u,dot(370,45+51*k,17,k===1?tone:fog)))+
   fade(end,label(442,103,'Only',tone))
 case 11:return many(3,k=>{
   const active=k===Math.min(2,Math.floor(3*u))
   return box(148,41+57*k,['Low','Mid','High'][k],active?tone:'#81938e')+
    path('M207 '+(41+57*k)+'H363',active?tone:fog,active?6:2)+dot(413,41+57*k,10+8*k,active?tone:fog)
 })
 case 12:return box(102+44*u,96,'A + B')+arrow(212,96,78)+rect(306,33,28,46,ink)+rect(306,114,28,46,ink)+fade(u,label(410,112,'?',tone,52))
 case 13:return box(125,96,'A')+box(244,96,'B')+box(363,96,'C','#86968f')+trace('M329 123l68 -54',rust,6,u)+fade(end,label(466,105,'Enough?',tone,23))
 case 14:return dot(125,122,24,ink)+fade(u,rect(172,32,237,76,wash,22)+path('M188 99l-15 25 45 -21',wash,4,wash)+
   label(290,79,'A + B ?',tone,29))+dot(455,122,24,tone)
 case 15:return rect(214,14,152,168,wash)+many(5,k=>rect(232,40+23*k,94+(k%2)*20,6,fog))+
   move(0,91*u-42,path('M180 81Q269 66 399 90',tone,3)+path('M149 85Q178 55 206 85Q178 115 149 85Z',ink,3,paper)+dot(179,85,9,tone))
 case 16:return box(136,95,'You',ink)+arrow(202,95,42)+box(309,95,'Lead')+mark(292,46,u)+path('M379 95h38',fog)+fade(.28+.72*end,box(479,95,'Change','#647770'))
 case 17:return route(['You','Lead','Client'])
 case 18:return route(['Cause','Reason','Result'])
 case 19:return many(3,k=>fade(.2+.8*step(3*u-k),rect(103+129*k,133-44*k,124,42+44*k,k===1?tone:wash,4)+
   label(165+129*k,121-44*k,['Consult','Agree','Share'][k],ink,22)))
 case 20:return rect(164,13,252,172,'#e3e9da',14)+many(6,k=>dot(226+k%3*64,72+Math.floor(k/3)*51,18,'#779363'))+
   trace('M164 13H416V185H164Z',tone,8,u)
 case 21:return dot(290,98,140,'#e3e7df')+dot(290,98,130,paper)+many(4,k=>dot(251+70*(k%2),61+Math.floor(k/2)*66,29,k%2?'#96aa66':rust))+
   move(0,-240*(1-u),rect(180,-7,220,211,wash,22)+path('M191 4V193H389V4Z',tone,2))
 case 22:return pancake(u)
 case 23:return path('M248 -25v136Q245 142 161 180M332 -25v136Q335 142 419 180',ink,6)+
   trace('M200 210Q249 145 227 67C202 15 362 120 356 51C350 3 244 110 220 47Q218 90 335 95L386 214',tone,27,u)
 case 24:return rect(175,94,230,12,'#a55439')+path('M174 89q20 -12 39 0t38 0t38 0t38 0t38 0t38 0','#719054',11)+
   rect(166,68-66*(1-u),248,18,'#c69250')+rect(166,109+66*(1-u),248,18,'#c69250')
 }
}

export function starArt(index,u,other,tone){
 const wash=['#dcece5','#f2e3d4','#e5e6f3','#eee6d2','#f0dfc8'][Math.floor(index/5)]
 return '<svg x="0" y="0" width="720" height="395" viewBox="0 -64 580 324">'+image(index,u,other,tone,wash)+'</svg>'
}

// Interactive concept diagrams for Imagine. Only built-in keys select artwork.
export function sceneArt(key,u){
 const ink='#234e50', warm='#bd5636', teal='#478681', white='#fffaf0', sun='#eeb660'
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const dot=(x,y,r,col)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`
 const box=(x,y,w,h,col,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" rx="${r}"/>`
 const line=(d,color,width=4,fill='none')=>`<path d="${d}" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}" fill="${fill}"/>`
 const place=(x,y,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${art}</g>`
 const gradient='<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#c1deda"/><stop offset="1" stop-color="#ffdfb2"/></linearGradient><clipPath id="panorama"><rect x="8" y="6" width="704" height="382" rx="42"/></clipPath></defs>'
 const night=key==='night'
 const sky=box(0,0,720,395,night?'#244756':'url(#dusk)')+dot(night?418:537,94,49,night?white:'#ffcd7d')
 const hills=line('M0 180Q94 88 192 147C303 210 330 62 456 121S620 111 720 106V395H0Z','none',0,'#90b8ad')
 const fuji=line('M90 253Q226 202 321 68H399Q485 204 640 253Z','none',0,'#597c8c')+
   line('M260 146Q292 111 321 68H399L456 146L395 119L407 145L361 115L333 145L330 118Z','none',0,white)
 const water=box(0,247,720,154,'#629797')+seq(16,i=>box((i*113+u*60)%780-65,263+i%5*26,52,4,'#b7d8c9'))
 const card=box(55,42,610,311,white,26)
 const check=(x,y)=>place(x,y,line('M-18 0l13 14 26 -33',teal,8))
 function picture(){
  switch(key){
   case 'markInk':{
    const lift=step((u-.42)*2.3)
    return card+box(130,268,460,14,ink)+box(150,249,420,19,'#ddd5bf')+
     fade(lift,line('M309 244h102',warm,9))+
     place(360,242-128*lift,box(-62,-37,124,35,ink)+box(-54,-8,108,9,warm)+dot(0,-54,30,teal))
   }
   case 'magnetPair':{
    const gap=127*(1-step(u*1.45)**3), drift=48*step((u-.7)*4)
    return card+seq(2,i=>place(330+drift+(i?gap:-gap)+(i?0:-144),161,
     box(0,0,144,72,teal,3)+box(72,0,72,72,warm,3)+label(36,46,'S',white,28)+label(108,46,'N',white,28)))
   }
   case 'riverBite':{
    const bite=step(u*1.38), pull=step((u-.74)*4)
    return sky+hills+box(0,163,720,240,'#72b8ba')+seq(6,i=>line('M'+(i*128)+' 177q35 -10 74 0',white,3))+
     place(115+286*bite-68*pull,271-62*bite+42*pull,
      line('M-62 0l-52 -35v70Z',ink,3,ink)+line('M-76 0Q0 -81 85 -7L'+(50+34*bite)+' 0 85 7Q0 81 -76 0Z',ink,3,teal)+dot(45,-14,9,white)+dot(48,-14,5,ink))+
     dot(485-68*pull,209+42*pull,9,sun)
   }
   case 'spotGap':return card+seq(4,i=>place(204,89+i*70,label(0,9,[101,102,104,105][i],ink,30)+box(80,-10,210-i*17,18,'#c6ded8')))+
    fade(step(2*u-.7),line('M152 194h367',warm,4)+label(566,204,'103?',warm,29))
   case 'newBridge':return box(0,0,720,395,'#dbe7cc')+
    line('M340 -30Q417 136 323 433','#75b9bd',115)+
    line('M154 259V74H553V259',white,20)+line('M154 259V74H553V259',teal,4)+
    dot(154,259,13,ink)+dot(553,259,13,warm)+fade(step(u*2-.6),
     line('M174 259H534',sun,15)+box(278,237,163,44,'#976542',2)+seq(12,i=>box(282+i*13,239,10,40,'#f5cd89',1)))

   case 'river':
    return '<svg width="720" height="395" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">'+creek(u)+'</svg>'
   case 'town': {
    const street=seq(8,i=>place(12+i*97,220+29*Math.sin(i*3.7),
     box(0,0,85,117,i%2?'#a3543b':'#e5ae75')+line('M-8 0L42-52 94 0Z','none',0,ink)+
     box(14,25,19,31,white)+box(50,25,19,31,white)))
    return sky+hills+street+seq(5,i=>fade(.2+.7*u,place(-200+u*167*(i%2?1:-1),125+i*55,
      line('M-200 0 Q0-26 203 0 T610 0 T1200 0','white',67))))
   }
   case 'night': {
    const train=seq(4,i=>place(i*194,129,box(0,0,189,95,white,12)+box(0,66,189,14,warm)+
      seq(5,k=>box(10+k*36,13,27,40,sun))))
    return sky+seq(15,i=>dot(i*57,45+i*47%90,2,white))+
     box(0,216,720,180,'#172f3f')+line('M0 240H720M0 265H720','#88a6a4',6)+
     place(-85+837*u,0,train)+box(0,287,720,120,'#45696d')+line('M0 296H720',sun,5)+
     place(169,324,line('M-58 0v-36h115V0 M-68-36H64 M-64-65H56',ink,12)+line('M-64-65H56M-68-36H64','#d4a97f',9))+
     line('M604 347V100Q604 59 563 82',ink,12)+dot(561,85,17,sun)+
     line('M543 89L438 358H668L578 89Z','none',0,'#ffde9240')
   }
   case 'lake':
    return sky+hills+water+line('M0 147Q171 149 225 257Q93 288 0 380ZM720 121Q626 157 508 255Q634 275 720 368Z','none',0,ink)+
     place(356,190+Math.sin(u*6)*7,'<text font-size="112" text-anchor="middle" fill="#295758">?</text>')+
     seq(3,i=>`<ellipse cx="360" cy="291" rx="${41+i*39+u*27}" ry="${9+i*7+u*4}" stroke="${white}" stroke-width="3" fill="none"/>`)
   case 'spa':
    return sky+hills+line('M0 255Q193 173 372 235T720 206V395H0Z','none',0,teal)+
     seq(9,i=>place(86*i,258+41*Math.sin(i),dot(0,0,39,'#527472')+dot(-10,-10,19,'#829889')))+
     line('M165 288q127-21 242 13t240 4M82 333q96-20 198 8t240 4',white)+
     place(360,219,seq(3,i=>place(i*56-56,-12*Math.sin(7*u+i),line('M0 0C-48-58 43-87 0-141',white,15))))
   case 'resolve':
    return card+seq(3,i=>place(151+190*i,99,box(-63,-33,126,63,'#ecd4c0',25)+
     line('M-10-10l20 20m0-20-20 20',warm,7)+line('M0 34v29',warm,5)))+
     line('M106 246C225 225 369 267 594 239',teal,7)+place(113+447*u,242-7*Math.sin(2*u*Math.PI),
     box(-42,-46,84,92,ink,10)+line('M-18 0l13 14 26 -33',white,8))
   case 'fog':
    return sky+fuji+water+seq(7,i=>fade(.13+.87*u,place(-190+u*160*(i%2?1:-1),50+34*i,
     line('M-300 0 Q0-21 207 0 T623 0 T1200 0','#f8f6ef',60))))+
     line('M0 273Q134 304 274 395H0ZM720 294Q580 305 439 395H720Z','none',0,ink)
   case 'gift':
    return sky+box(226,136,268,180,'#61919e')+box(209,125,302,40,'#386779')+
     box(346,125,28,191,'#f9c379')+place(360,124,line('M0 0C-130 -86 -88 -113 0 0C89 -116 124 -81 0 0',warm,13),25*(1-u))+
     line('M40 328H680',ink,3)
   case 'warning':case 'logs':case 'note':case 'rent':case 'receipt':case 'memoryNote': {
    const reverse=key==='logs'||key==='warning'
    const row=Math.round(4*(reverse?1-u:u))
    const sheet=card+seq(5,i=>box(84,62+55*i,552,51,i===row?'#ffdfb2':'#e7efe8')+
      dot(121,87+i*55,9,i===row?warm:teal)+box(155,81+i*55,129+i*53%190,12,ink)+
      (i===row?check(593,87+i*55):box(507,81+i*55,86,12,'#a0b9ae')))
    if(key==='memoryNote')return sheet+line('M460 42v142l41 -38 41 38V42Z','none',0,warm)
    if(key==='logs'||key==='note')return sheet
    return sheet+dot(542,267,57,ink)+`<text x="542" y="292" text-anchor="middle" font-size="72" fill="${white}">${key==='warning'?'!':key==='rent'?'…':'¥'}</text>`
   }
   case 'fire':return sky+line('M0 316H720',ink,8)+seq(4,i=>place(106+i*92,312,
    line('M0 0Q-61 -41 -19 -96L-10 -71Q24 -95 4 -173Q97 -52 0 0Z',warm,4,'#d46d43')+
    line('M0 0Q-31 -26 5 -82Q42 -23 0 0Z',sun,3,sun),6*Math.sin(u*8+i)))+
    box(448,242-180*u,20,76+180*u,ink)+place(566,317,line('M-62 0V-83H62V0Z',ink,4,white)+line('M-76 -83L0 -146L76 -83Z',ink,5,teal)+box(-14,-54,28,54,ink))
   case 'flowers':return sky+seq(5,i=>place(360,254,line('M0 103V-134',teal,7)+
    seq(6,k=>place(0,-136,dot(0,-24,18,i%2?white:'#c66751'),k*60))+dot(0,-136,17,sun),(i-2)*(25-8*u)))+
    box(326,245,68,23,warm)
   case 'memory':case 'camera':return sky+hills+water+
    line('M0 227Q101 199 206 251Q138 277 97 320Q66 358 0 351ZM720 189Q563 194 515 258Q639 294 720 370Z','none',0,ink)+
    place(389+39*u,302,line('M-52 0Q-34 54 60 0Z','none',0,warm)+line('M0-3V-114L-48-11Z','none',0,white))+
    (key==='camera'?box(0,0,720,395,'rgba(248,246,239,'+(.3+.61*u)+')'):'')+
    place(360,196,seq(4,i=>place(i%2?167:-167,i<2?-132:132,line(`M${i%2?-45:45} 0H0V${i<2?45:-45}`,ink,8)))+
      (key==='camera'?dot(0,0,45,teal)+dot(0,0,39,white)+dot(0,0,7,warm):''),key==='memory'?9*(1-u):0)
   case 'bell':return sky+place(360,191,dot(0,-113,20,ink)+dot(0,94,26,warm)+
    line('M-107 94C-48 70 -127 -97 0 -97C127 -97 48 70 107 94Z',ink,7,sun),Math.sin(4*Math.PI*u)*14)+
    seq(3,i=>line(`M${502+32*i} 124q49 63 0 126`,teal,7))
   case 'pill':return sky+place(360,194,box(-111,-47,222,94,white,48)+
    line('M0 -47H-65A47 47 0 0 0 -65 47H0Z','none',0,warm)+
    box(-223+56*u,-126+44*u,446-112*u,252-88*u,'#ffffff80',52)+
    line('M-139 0H139',white,4),-20)
   case 'timeline':return card+line('M115 197H607',teal)+seq(6,i=>dot(115+i*98,197,11,ink))+
    place(605-490*u,197,dot(0,0,24,warm)+line('M0 -42v-40m-61 0H0m-61 0 18 -15m-18 15 18 15',warm,7))
   case 'limit':return card+seq(5,i=>box(96,89+i*46,Math.min(468-i*34,234+290*(1-u)),24,i?teal:ink))+
    line('M330 66V327',warm,6)+dot(330,67,10,warm)
   case 'queue':return card+line('M87 128H397C506 128 464 170 574 170H640M87 269H397C506 269 464 227 574 227H640',ink,7)+
    seq(8,i=>dot(103+i*39+u*66,176+i%2*44,22,i===7?warm:teal))+dot(545+60*u,198,18,sun)
   case 'pulse':return card+seq(4,i=>place(156+i*136,172,dot(0,-43,27,ink)+line('M0 0v32',teal)+
     (u*4>=i?dot(0,90,28,'#d1e6d6')+check(0,90):dot(0,90,10,'#d3dfd8'))))
   case 'cables':case 'bundle':return card+seq(5,i=>line(`M113 ${89+54*i}C295 ${89+54*i} 323 ${197+(i-2)*9} 435 ${197+(i-2)*9}H613`,[ink,teal,warm,sun,ink][i],8))+
    box(419,140+26*u,28,114-52*u,'#9a4d37')+(key==='cables'?box(583,154,43,86,ink)+box(626,178,28,39,teal):'')
   default:throw Error('Missing concept diagram: '+key)
  }
 }
 return gradient+'<g clip-path="url(#panorama)">'+picture()+'</g>'
}
