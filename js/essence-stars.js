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
