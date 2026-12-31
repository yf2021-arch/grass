// Every drawing is a pure function of the current line's playback position.
const ink='#143c45', teal='#147269', coral='#d64839', gold='#ffd17e', mint='#a5ead1', paper='#fff8e9'
const range=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)))
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const path=(d,c,w=0)=>`<path d="${d}" fill="${w?'none':c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`
const text=(x,y,s,n=24,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${n}" font-weight="700" font-family="system-ui,sans-serif">${s}</text>`
const group=(x,y,body,opacity=1,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">${body}</g>`
const bg=c=>box(0,0,480,300,c)
const tick=(x,y)=>dot(x,y,18,teal)+path(`M${x-9} ${y}l6 6 12-14`,paper,4)
function meet(t){
 const walk=range(t,0,.77),turn=range(t,.77,1)
 const tree=(x,y)=>dot(x+3,y+4,19,'#8abdad')+dot(x,y,18,'#54a080')+dot(x-4,y-5,10,'#79c39a')
 return bg('#c9e6cd')+box(148,0,98,300,paper)+box(0,145,480,71,paper)
  +many(2,i=>box(22,14+218*i,105,54,'#8bb9b4',8)+box(20,10+218*i,105,49,'#ecac83',8))
  +box(304,232,167,51,'#8bb9b4',9)+box(302,227,167,50,'#e4aa82',9)
  +many(3,i=>tree(40+i*38,108))+tree(443,104)+tree(401,104)+tree(276,254)
  +box(135,12,121,61,ink,10)+text(195,54,'駅',32,paper)+many(6,i=>box(153+16*i,131,9,22,'#b6c6c3',1))
  +dot(294,102,39+5*Math.sin(t*25),'#ffe3a3')+box(290,118,9,27,ink)+box(267,73,54,53,coral,8)
  +box(275,81,38,7,ink,3)+text(294,117,'〒',24,paper)
  +path(`M196 293V${278-97*walk}h${225*turn}`,teal,6)
  +dot(196+225*turn,278-97*walk,17,ink)+dot(196+225*turn,278-97*walk,10,mint)
}
function rain(t){
 const close=range(t,.43,.61),wet=1-range(t,.11,.26)+range(t,.61,.64)
 const r=104-95*close,y=86+92*close,x=173+range(t,.1,.41)*66
 const drops=many(62,i=>path(`M${i*83%508} ${(i*37+t*1730)%343-35}l-6 19`,'#b9eeff',3))
 return bg('#b3ded9')+group(0,0,bg('#537d91'),wet)
  +many(7,i=>box(i*76,126+i%3*22,65,145,'#6c9fa5',6)+box(i*76+9,144+i%3*22,15,18,gold))
  +box(0,250,480,50,ink)+group(0,0,drops,wet)
  +group(x,0,path('M-10 206l-8 49M10 206l13 49',ink,12)+box(-23,149,46,69,'#ffb064',16)
   +dot(0,130,24,'#ffdab6')+path('M-24 131Q-26 98 3 104Q25 105 24 124L2 117L-6 126Z',ink)
   +dot(11,132,3,ink)+path('M2 165l41 15',paper,11)+path(`M45 ${y-67}V190q0 17-12 8`,ink,5)
   +path(`M${45-r} ${y}q${r} -123 ${2*r} 0q-${r/2} -12 -${r} 0q-${r/2} -12 -${r} 0`,coral)
   +path(`M45 ${y-60}q-${r*.48} 10 -${r*.48} 56`,'#ffb8a3',4))
  +group(316,64,text(0,0,'！',49,gold),range(t,.61,.67))
}
function ribbon(t){
 const zoom=range(t,.52,.83)
 return bg('#d4e7df')+group(-240*zoom*.55,-95*zoom*.55,
  box(28,220,424,33,teal,8)+many(5,i=>group(64+88*i,10,
   path('M0 110V38q0-33-24-20q-8 5-7 18',ink,9)+path('M-19 68L0 230L19 68L0 78Z',ink)
    +path('M-6 83L0 192','#42717b',4)))+box(28,159,424,15,teal,6)
   +group(240,112,path('M-5 0l-14 34M5 0l14 34','#195cb7',8)
    +path('M0 0Q-41-30-33 8Q-34 26 0 0Q41 26 33-11Q31-26 0 0','#2377ee')+dot(0,0,8,'#70e0ff')),1,1+.55*zoom)
  +group(290,54,tick(0,0),zoom)
}
function menu(t){
 const up=range(t,.2,.48),keep=range(t,.7,.94)
 return bg('#e4b78c')+box(18,16,444,268,ink,16)+text(218,61,'今月',22,paper)+text(370,61,'来月',22,paper)
  +path('M44 154H436','#568083',2)+box(64,97,70,39,gold,4)+box(64,111,70,8,paper)
  +path('M64 97L111 72L134 97Z',paper)+dot(108,79,10,coral)
  +path('M130 201q35-4 17 18l-20 4',paper,6)+box(62,190,71,46,paper,13)+box(69,194,56,9,'#995734',5)+box(50,239,97,5,paper,2)
  +text(218,126,'¥450',31,paper)+text(218,223,'¥400',31,paper)
  +group(0,0,path('M274 120l32-25m-15 0h15v16',gold,5)+text(370,126-20*up,'¥500',31,gold),up)
  +group(0,0,path('M274 212h32l-11-10m11 10l-11 10',mint,5)+text(370,223,'¥400',31,mint),keep)
}
function failure(t){
 const run=range(t,.26,.69),halt=t>=.69
 return bg('#d4e7df')+box(20,31,440,236,paper,16)
  +box(44,56,110,50,ink,12)+text(99,90,'▶ 実行',22,paper)
  +text(302,93,t<.26?'すぐ停止？':halt?'途中で停止':'実行中',27,halt?coral:teal)
  +many(2,i=>text(109,163+64*i,['読み込み','書き込み'][i],23)+box(181,141+64*i,245,26,'#dbe2db',8))
  +box(181,141,122*run,26,teal,8)+group(303,154,dot(0,0,18,coral)+box(-10,-3,20,6,paper,2),halt?1:0)
  +text(383,163,Math.round(run*50)+'%',22)
}
function limit(t){
 const stay=range(t,.25,.45),test=range(t,.72,.95)
 return bg('#d9e8e2')+box(21,20,438,260,paper,15)+text(116,62,'取り込み上限',23)
  +group(0,0,text(376,65,'1,000 件',25,coral)+path('M57 84H426',coral,3)
   +path('M133 137V98l-11 12m11-12 11 12',coral,5),1-.83*stay)
  +many(5,i=>box(60+i*36,155,27,94,teal,5))+path('M52 147H425',ink,4)+text(347,134,'500 件',31)
  +group(258,189,tick(0,0),stay)
  +group(350,227,path('M-65-15h24l11-24 17 47 16-33 12 10h49',teal,4)+text(0,34,'負荷テスト',20),test)
}
function meeting(t){
 const move=range(t,.69,.92)
 return bg('#cee5dd')+box(19,33,442,229,paper,14)
  +many(4,i=>text(62+118*i,84,['13:00','13:30','14:00','14:30'][i],22)+path(`M${62+118*i} 98V230`,'#bfd2c9',2))
  +box(180,126,236,64,'#c1d8d0',10)
  +group(180-118*move,126,box(0,0,236,64,teal,10)+text(118,43,'会議',29,paper))
  +group(298,98,path('M0 0V112',coral,4)+dot(0,0,6,coral)+text(0,137,'14:00 まで',21,coral),range(t,.42,.54))
  +group(65,111,path('M102 0H0l10-8M0 0l10 8',teal,4),range(t,.58,.68))
}
function review(t){
 const mark=range(t,.23,.54),both=range(t,.6,.78)
 return bg('#d4e7df')+box(34,13,412,274,paper,16)+many(5,i=>{
  const flagged=i===1||i===3
  return group(90,48+i*51,
   (flagged?group(0,0,box(-9,-22,341,44,'#ffe4ae',7),both)+group(-33,0,path('M-9-13L11 0L-9 13Z',coral),mark):'')
    +text(16,8,'0'+(i+1),21)+box(53,-7,95+i*13,14,ink,6)+box(217,-7,49,14,'#81b5ae',6)
    +(flagged?group(302,0,tick(0,0),range(t,.82,.98)):''))
 })
}
export const second={meet,rain,ribbon,menu,failure,limit,meeting,review}
