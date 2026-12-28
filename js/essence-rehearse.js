// Original miniature illustrations. Coordinates are in a 360 × 190 artboard.
// Each timeline ends on a readable still for reduced motion and offline replay.
const ink='#27484b',sea='#538f88',mint='#b4d5c5',fog='#dfe9dc',snow='#fffaf0',rust='#b94e32',gold='#efae57',clay='#d68a65',blue='#7298ad'
const path=(d,f='none',s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const line=(d,s=ink,w=2)=>path(d,'none',s,w)
const box=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`
const oval=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`
const dot=(x,y,r,f)=>oval(x,y,r,r,f)
const label=(x,y,str,f=ink,size=12)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${size}" font-family="sans-serif" font-weight="600">${str}</text>`
const group=(body,tr='',opacity=1)=>`<g transform="${tr}" opacity="${opacity}">${body}</g>`
const shift=(x,y,body)=>group(body,`translate(${x} ${y})`)
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const clamp=v=>Math.max(0,Math.min(1,v))
const scenes={
 trace:t=>{
  const y=135-t*90
  return box(40,16,279,158,ink,11)+many(3,i=>dot(58+11*i,29,3,[clay,gold,mint][i]))+
   box(54,y-13,247,20,'#406564')+
   ['02:01   WARN','02:06   RETRY','02:11   RETRY','02:17   FAIL'].map((s,i)=>shift(68,50+i*30,
    label(0,0,s,[gold,mint,mint,'#ffa48c'][i],14)+line('M127 -5h'+[39,67,54,29][i],sea,4))).join('')+
   line(`M285 141V${y+10}m-6 7l6 -7 6 7`,gold,3)+group(line('M65 56h92',gold),'',clamp(t*5-4))
 },
 spring:t=>{
  const d='M83 192C80 144 275 158 196 112S96 83 218 49'
  return path('M0 105Q80 5 176 54Q280 -14 360 44V190H0Z',mint)+
   path('M0 150Q58 89 136 99T360 70V190H0Z',sea)+
   many(8,i=>shift(15+i*43,40+22*Math.sin(i*3.8),path('M0 49L14 0L27 49Z',i%2?ink:'#447365')))+
   oval(228,49,34,13,ink)+line(d,'#94cdd3',27)+oval(218,49,19,7,'#94cdd3')+
   line('M143 67l-5 10 11 1M216 115l4 9 8 -7M148 145l-8 7 10 5',snow,2)+
   `<path d="${d}" fill="none"  stroke="${rust}" stroke-width="3" stroke-dasharray="${t*360} 500"/>`+
   group(line('M212 42q-8 -14 -12 -6M220 41q4 -19 11 -13M217 39v-19',snow,3),'',clamp(4*t-3))
 },
 patch:t=>box(29,24,300,142,fog,11)+box(39,35,133,120,snow,7)+
  many(3,i=>shift(53,55+39*i,line('M0 0h8m7 0h24m6 0h36M15 9h18m6 0h28',i===1?rust:mint,4)))+
  box(41,78,129,34,'#f4d8bc')+label(58,100,'− 1    →    + 1',rust,15)+
  line('M177 92h27l-6 -5m6 5 -6 5',sea)+box(216,42,99,45,ink,7)+label(231,69,'Fix',snow,16)+
  group(line('M274 64l6 6 17 -17',gold,4),'',t)+label(225,119,'Refactor',sea,14)+
  line(`M220 115h${90*t}`,rust,3)+line(`M42 78h128v34h-128v-34`,rust,1.4),
 notebook:t=>{
  const station=path('M5 43L58 9L113 43Z',ink)+box(15,43,88,54,clay,0)+
   box(47,61,24,36,ink,0)+many(2,i=>box(23+55*i,58,16,19,snow,0))+dot(59,40,10,snow)+line('M59 34v6l5 2')+line('M4 99h110M-2 106h126',ink,2)
  return oval(106,77,57,56,'#f8d8a5')+group(station,'translate(20 39)',1-.83*t)+
   group(box(0,0,153,148,'#af8051',7)+box(7,5,141,137,snow)+many(8,i=>line(`M0 ${14+i*16}h13`,ink,3))+
    group(station,'translate(25 13) scale(.93)',t)+line('M34 123h65m7 0h13',blue),'translate(167 18) rotate(-5 75 74)')+
   group(line('M0 0l41 -48',gold,7)+path('M-6 7L-2 -5L4 0Z',ink),`translate(${198+87*t} 137)`)
 },
 inbox:t=>box(20,148,322,8,sea)+box(226,66,72,67,ink,12)+line('M221 139h83M244 149v-12M285 149v-12',ink,5)+
  box(239,85,46,22,snow)+label(247,101,'OUT',rust)+
  many(6,i=>group(box(57,107-10*i,113,13,snow,1)+line(`M57 ${119-i*10}h113v-10`,sea,1.5)+
   box(144,109-10*i,13,5,i%2?gold:clay),`translate(0 ${-32*(1-clamp(t*6-i+1))})`,clamp(6*t-i+2)))+
  path('M39 120l10 26h128l10 -26Z',ink)+label(78,139,'CLAIMS',snow)+
  line('M191 88h20m-6 -6 6 6 -6 6',sea)+line('M212 73v30',rust,4),
 port:t=>box(0,141,360,49,blue,0)+many(9,i=>line(`M${7+i*39} ${160+(i%3)*8}h24`,snow,1.5))+
  box(224,131,136,22,ink,0)+line('M250 131L274 19L305 131M245 70H312M171 39H336',ink,6)+
  line('M171 39l103 -20 62 20M260 91l34 -19m-38 45 42 -21',ink)+
  line('M185 42v28m0 15q-9 13 2 13q6 -1 4 -6',ink,3)+line('M179 70l10 3 -10 6 10 3',rust,3)+
  shift(21+18*t,3*Math.sin(t*7),path('M0 124H156L135 147H21Z',ink)+box(12,91,29,33,snow)+box(6,90,40,7,sea)+
    many(6,i=>box(47+i%3*33,89+Math.floor(i/3)*17,31,16,[clay,sea,gold][i%3],1)))+
  group(path('M265 50l14 -24 14 24Z',gold)+label(277,46,'!',ink,15),'',clamp(3*t))
}
Object.assign(scenes,{
 duck:t=>{
  const w=122-81*t
  return box(0,0,360,190,'#e5c5a3')+oval(176,98,145,90,sea)+oval(176,97,139,85,snow)+
   oval(176,97,w,72,'#f8e4b7')+
   many(4,i=>group(box(159,51+23*i,39,19,i%2?rust:'#943f27',7)+line(`M163 ${56+23*i}l25 1`,clay,3),`rotate(${i*6-12} 176 95)`))+
   line('M146 45l31 99M164 37l-4 111M187 57l17 72',sea,6)+line('M151 35l21 72M195 56l-7 83',mint,5)+
   path(`M${176-w} 96Q${176-w} 170 176 169L${176+w} 110Q${176+17*t} ${210-150*t} ${176-w} 96Z`,'#efd09d','#cfaa6f',1)+
   group(path('M136 69Q178 111 216 79L210 150Q185 174 143 152Z','#ffedc4','#d4b17c',1),'',t)+
   group(line('M232 85l114 -67M238 90l113 -60',ink,4),`translate(${t*42} ${-t*20})`)
 },
 ovation:t=>box(0,0,360,190,'#283e4c')+path('M153 0H207L266 129H94Z','#715e51')+
  oval(180,126,88,10,gold)+dot(180,68,10,snow)+
  group(path('M170 78h20l6 40h-32Z',ink)+line('M171 83l-14 20m31 -20 16 20',snow,3),`rotate(${18*t} 180 119)`)+
  many(3,i=>group(line(`M${55-i*22} 75Q180 ${-5-i*17} ${305+i*22} 75`,gold), '',clamp(t*4-i)))+
  many(9,i=>shift(12+i*42,146+Math.sin(i*.7)*11,dot(0,15,12,ink)+oval(0,39,23,18,ink)+
    many(2,k=>group(box(-4,-19,8,20,i%2?clay:gold,4),`translate(${(2*k-1)*4} 0) rotate(${(k*2-1)*(10+26*Math.abs(Math.sin(14*t+i)))})`)))),
 sunset:t=>box(0,0,360,190,'#f4d2af')+dot(245,49+t*38,31,'#db673b')+line('M197 46h39m27 10h52M109 31h65',snow,3)+
  path('M0 107L67 55L131 112L194 68L250 97L312 64L360 89V190H0Z','#bd8673')+
  path('M0 145Q86 109 153 125T360 102V190H0Z','#7e7774')+
  path('M0 129L134 104L189 116L203 129L155 143L119 190H0Z',ink)+
  line('M11 184l47 -12 -7 -16 45 -9 -6 -15 35 -14',clay,4)+
  many(2,i=>shift(126+i*29,111+i*5,dot(0,-39,6,ink)+line('M-4 -10l-5 12M4 -10l5 12',ink,4)+
    box(-8,-32,16,24,i?sea:gold)+line(i?'M5 -27l16 -9':'M-4 -28l-11 9',ink,4))),
 snowman:t=>box(0,0,360,190,'#c9dce1')+
  path('M0 97L61 49L113 92V144H0Z',blue)+box(35,92,23,30,gold)+path('M0 128Q93 106 183 134T360 128V190H0Z',snow)+
  oval(193,157,42+87*t,8+12*t,blue)+
  group(line('M-20 -35l-45 -29m100 27 32 -25',ink,4)+oval(0,-32,46,37,snow)+dot(0,-87,29,snow)+
   box(-28,-114,56,9,ink)+box(-21,-134,42,24,ink)+dot(-8,-91,3,ink)+dot(9,-91,3,ink)+path('M4 -83l29 6 -30 1Z',clay)+
   line('M-24 -61q23 10 50 -1l7 23',rust,9),`translate(189 153) scale(1 ${1-.64*t})`)+
  many(26,i=>line(`M${(i*83)%361} ${(i*57+170*t)%162}l-4 11`,blue,1.6)),
 mockup:t=>group(box(0,0,165,130,snow)+line('M14 19h129v65H14ZM14 19l129 65m0 -65L14 84M16 98h78m-78 12h45',blue)+box(106,94,37,21,mint), 'translate(49 26) rotate(-5 80 65)')+
  group(box(0,0,116,56,rust,6)+box(4,4,108,48,snow)+label(20,36,'DRAFT',rust,22),`translate(${202-38*t} ${18+61*t}) rotate(9 58 28)`)+
  line('M229 158l72 -79',gold,8)+path('M221 167l5 -13 7 7Z',ink),
 runner:t=>{
  const person=(x,y,c,i)=>shift(x,y,dot(6,-24,6,ink)+line('M5 -15l-8 17',c,10)+
    line('M-4 -6l-9 -5 -9 9M4 -11l10 6 7 -10',ink,3)+
    group(line('M-3 0l16 10 -3 14M-3 0l-11 13 -12 -6',ink,4),`rotate(${Math.sin(t*25+i)*27})`))
  return box(0,0,360,190,'#ebd7bf')+many(3,i=>line(`M0 ${54+61*i}H360`,snow,3))+
   many(2,i=>person(72+i*48+t*150,31+i*58,sea,i))+person(54+t*127,148,rust,1)+
   label(9,112,'5:30',sea)+label(9,176,'5:30',rust)+label(305,99,'4:45',ink)+
   line('M85 175h18m25 0h18m25 0h18m25 0h18m25 0h18',rust,3)
 },
 alerts:t=>many(3,i=>{
  const v=clamp(3*t-i)
  return shift(24+i*108,12,box(0,0,94,164,fog,10)+label(22,22,['09:08','11:21','15:36'][i])+
   group(oval(47,48,10,12,rust)+line('M35 39l23 18m-23 0 23 -18M31 48h32',rust,3)+line('M47 42v14',snow), '',.25+.75*clamp(v*4))+
   group(line('M47 67v24l-6 -6m6 6 6 -6',sea,3)+box(9,103,76,46,ink,6)+label(25,131,'#'+(431+i),snow,15), '',clamp(2*v-.7)))
 }),
 coffee:t=>box(0,152,360,9,clay)+many(3,i=>group(shift(20+i*32,16,box(0,0,29,46,snow)+label(6,20,'0'+(i+1),ink)+line('M6 29h16m-16 6h12',sea)), '',i<=Math.floor(t*3)?1:.22))+
  path('M131 19H229L209 58H151Z',mint)+many(9,i=>oval(152+i%5*14+Math.floor(i/5)*7,30+Math.floor(i/5)*12,6,5,'#824937'))+
  box(137,55,81,33,ink,6)+box(135,74,22,79,ink)+box(203,81,34,10,sea)+
  many(10,i=>dot(209+i%4*6,92+(i*13+t*102)%34,1.9,'#80432f'))+
  box(184,124,68,28,sea,9)+line('M253 130q18 -4 12 8l-13 4',sea,6)+
  many(3,i=>group(shift(17+i*37,131,box(0,0,27,20,sea,6)+oval(14,1,13,4,'#734330')), '',clamp(t*3-i))),
 papers:t=>many(6,i=>shift(86+(1-t)*28*Math.cos(i*3),131-i*16,box(0,0,183,22,ink)+box(2,1,183,19,snow)+line('M8 8h164m-150 5h154',mint)))+
  path('M86 51l35 -29h183l-32 29Z',fog,ink)+line('M136 32h92m-103 9h134',blue,4)+
  line(`M${176-116*(1-t)} 151V52l35 -29M${178+120*(1-t)} 151V52l35 -29`,rust,4)+
  group(line('M177 81q-43 -37 -37 -10t37 10q43 -36 36 -11t-36 11l-20 20m20 -20 21 24',rust,4),'',clamp(t*5-4)),
 orchestra:t=>path('M12 75Q180 -43 348 75L332 121Q180 12 28 121Z',mint)+
  many(9,i=>{
   const x=i*39+24,y=46+48*((i-4)/4)**2
   return shift(x,y,dot(0,0,7,ink)+oval(0,18,13,12,sea)+
    group(oval(-5,15,7,10,clay)+line('M-3 13l16 -13',ink,3)+line('M-14 7l18 19',snow,2),`rotate(${(1-t)*35*Math.sin(5*i)+15*Math.sin(t*11)} 0 15)`))
  })+oval(180,182,69,7,blue)+dot(180,108,12,ink)+box(160,122,40,60,ink,10)+
  line('M169 132l-26 1 -24 -17M190 132l27 1 14 -22',ink,9)+
  group(line('M231 111l29 -46',rust,3),`rotate(${28*Math.sin(11*t)} 231 111)`)
})
export function rehearsalArt(id,t){
 return `<g stroke-linejoin="round" stroke-linecap="round">${scenes[id](t)}</g>`
}
