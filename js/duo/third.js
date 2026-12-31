import {ink,teal,coral,gold,mint,paper,range,many,box,dot,path,text,group,bg,tick} from './art.js'
const sea='#c8e8df',sky='#c1e2ef',wood='#c98657',cream='#f7edd8',blue='#417494',muted='#89aead',brown='#773d2c'
const halo=(x,y,r,k,c=coral)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5" opacity="${k}"/>`
const people=(x,y,color=teal)=>dot(x,y-19,14,color)+path(`M${x-22} ${y+19}q0-32 22-32t22 32Z`,color)
const board=()=>bg(sea)+box(16,15,448,270,paper,18)
const arrow=(x,y,w,c=teal)=>path(`M${x} ${y}h${w}l-11 -10m11 10l-11 10`,c,5)
const rule=(x,y,w,c=muted)=>box(x,y,w,7,c,4)
const label=(x,y,w,s,c=teal,fg=paper)=>box(x-w/2,y-22,w,44,c,12)+text(x,y+8,s,22,fg)
function cats(t){
 const back=t>=.59,turn=Math.abs(2*range(t,.54,.64)-1)
 function cat(momo){
  const fur='#efa554'
  const head=path('M-66 1L-60-66L-25-47Q0-54 25-47L60-66 66 1Q69 53 0 53T-66 1Z',fur)
    +many(3,i=>path(`M${-19+19*i} -41v${i===1?20:13}`,wood,7))
  const face=dot(-30,4,7,ink)+dot(30,4,7,ink)+dot(0,23,23,paper)+path('M-9 14H9L0 24Z',momo?ink:'#ed8c84')
    +path('M0 24q-5 9-12 3M0 24q5 9 12 3',ink,2)
    +many(2,i=>path(`M32 ${20+i*8}l40 ${i*11-6}M-32 ${20+i*8}l-40 ${i*11-6}`,brown,2))
  const tail=momo?'M0 110q32 11 46-8':'M0 110Q90 143 86 47'
  return `<g transform="scale(${.12+.88*turn} 1)">`+box(-51,20,102,106,fur,40)+head+
    (back?path(tail,wood,21)+dot(momo?46:86,momo?102:47,10,paper):face+box(-34,72,27,54,paper,14)+box(7,72,27,54,paper,14))+'</g>'
 }
 return bg(sea)+box(0,216,480,84,'#e2c695')+many(2,i=>group(122+i*225,110,cat(i===0)))
  +halo(122,128,21,range(t,.28,.39)-range(t,.47,.54))
  +halo(155,215,32,range(t,.73,.89))+group(0,0,label(122,271,85,'モモ'),range(t,.36,.46)-range(t,.48,.54)+range(t,.82,.94))
}
function spoon(t){
 const pick=range(t,.24,.44),drop=range(t,.63,.79)
 const glass=path('M-30-47H30L22 44H-22Z',paper)+path('M-24-20H24L18 38H-18Z','#72bfda')+dot(7,17,5,sky)
 const bowl=dot(0,0,68,paper)+dot(0,0,53,'#fabc54')+many(7,i=>dot(33*Math.cos(i*1.8),34*Math.sin(i*1.8),8,i%2?coral:teal))
 const utensil=box(-6,-9,12,83,muted,6)+box(-15,-43,30,52,muted,16)
 return bg('#e7be8d')+box(17,104,446,175,teal,19)
  +group(136,193,bowl)+group(332,193,bowl)+group(47,179,utensil)
  +group(236,48,glass,1-drop,.83)+group(235,48+138*drop,glass,drop,.83)
  +group(318,44,utensil,1,.66)+group(319,44,halo(0,0,41,pick*(1-drop),teal))
  +group(430,195,text(0,0,'?',38,gold)+halo(0,-12,25,1,gold),range(t,.84,.95))
}
function door(t){
 const step=range(t,.2,.57),next=range(t,.73,.99)
 const person=(color,arm)=>dot(0,-42,18,'#ebaa78')+path('M-18-44q0-37 37 0Z',ink)
  +path('M-8 11l-10 48M8 11l12 48',ink,11)+box(-21,-23,42,55,color,15)
  +(arm?path('M-12-10l-40-16',color,12):'')
 return bg(sky)+box(0,225,480,75,sea)+box(236,22,207,212,ink,6)+box(250,36,178,198,paper)
  +path('M250 36L154 66V264L250 234Z',teal)+path('M235 56L169 77V179L235 159Z','#6fbbb3')+dot(176,201,7,gold)
  +group(228+next*217,227,person(coral,true),1-next)
  +group(55+step*326+next*104,166,person(blue,false),1-next)
  +group(-40+next*268,227,person(blue,next>.92))
  +group(-108+next*180,210,person('#d78c36',false))
}
function boot(t){
 const up=range(t,.43,.61),on=range(t,.52,.63)
 return bg(cream)+box(0,256,480,44,'#dfb586')+box(43,194,98,15,blue,5)+box(43,113,13,93,blue,4)
  +path('M56 205v53M126 205v53',ink,7)
  +path(`M110 ${190-45*up}l${52-41*up} ${5+37*up}L145 250`,ink,21)
  +group(105,139-up*48,dot(0,-44,29,'#ecae84')+path('M-28-38Q-42-84 20-73L31-59L-10-57L-18-36Z',ink)
    +dot(15,-45,3,ink)+box(-24,-13,54,75,teal,16)+path('M15 5l28 27 19-6',teal,13))
  +box(205,172,251,18,wood,5)+box(228,189,14,74,wood)+box(424,189,14,74,wood)
  +box(231,54,195,112,ink,10)+box(221,162,215,10,muted,5)
  +group(0,0,box(266,104,124,12,blue,6)+box(266,104,120*range(t,0,.55),12,mint,6),1-on)
  +group(0,0,box(242,65,173,88,sky,4)+dot(373,90,16,gold)+path('M242 153L305 90L368 153Z',teal)+box(242,141,173,12,blue),on)
  +group(0,0,text(179,68,'？',42,coral)+text(325,45,'？',40,coral),range(t,.75,.95))
}
function pudding(t){
 const extra=range(t,.5,.71),undo=range(t,.82,.96)
 const sweet=path('M-28-24H28L40 25Q0 36-40 25Z',gold)+box(-30,-31,60,14,brown,6)+dot(0,-40,11,coral)
 return bg(cream)+box(28,20,424,60,ink,14)+text(240,60,'お一人様につき 2 個まで',28,paper)
  +group(0,0,rule(188,68,75,gold),range(t,.18,.36))
  +many(2,i=>group(130+220*i,130,people(0,0,i?blue:teal)+box(-104,37,208,106,i?sky:sea,15),i?extra:1))
  +many(4,i=>group(79+102*i+(i>1?16:0),228,sweet,i===3?extra*(1-undo):1))
}
function street(t){
 const lit=range(t,.81,.95)
 return bg('#15324b')+dot(393,44,26,'#ffeca9')+dot(383,37,24,'#15324b')
  +many(16,i=>dot(14+i*29,10+(i*59)%61,1.8,paper))
  +path('M0 232L300 151H359L480 280V300H0Z','#46637c')
  +many(3,i=>group(103+99*i,203-i*20,
   box(-80,-118,154,154,'#325069',6)+box(-71,-104,136,25,i===0?wood:blue)
   +box(-66,-67,127,100,'#869ba3')+many(8,k=>box(-64,-63+k*12,123,4,'#566774'))
   +group(-2,-23,label(0,0,88,'休業',coral),range(t,i*.14,i*.14+.1)),1,1-i*.22))
  +group(410,139,box(-46,-47,92,78,blue)+box(-41,-19,82,43,ink)+group(0,0,box(-41,-19,82,43,gold)+path('M-20-17V24M16-17V24',wood,4)+path('M-41 24H41L63 72H-65Z','#d7aa62'),lit)
   +text(0,-25,'駅前',20,paper))
  +group(0,0,path('M201 279L367 183L339 186M367 183L356 208',mint,7),range(t,.5,.76))
}
function curry(t){
 const split=range(t,.77,.96),lift=range(t,.04,.21)
 return bg('#e2b989')+group(240,149,`<ellipse rx="214" ry="125" fill="${paper}"/><ellipse rx="189" ry="103" fill="#9c502a"/>`
  +many(32,i=>dot(-124+37*Math.cos(i*2.14)+i%5*8,54*Math.sin(i*2.14),21,'#fffef3'))
  +many(5,i=>box(-32+i*37,65-i%3*15,25,18,i%2?teal:'#ec863b',8))
  +group(50,-15,group(-split*18,0,path('M-47-18L-34-42L2-37V35L-48 24Z',brown)+path('M-33-34L-3-31V28L-29 18Z',gold),split)
    +group(split*18,0,path('M-2-37L42-31L49 21L-2 35Z',brown)+path('M4-29L36-21L32 16L4 26Z',gold),split)
    +group(0,0,path('M-47-18L-34-42L42-31L49 21L2 35L-48 24Z',brown)+path('M-47-18L-34-42L42-31L25-11Z','#bd7547'),1-split),1,1+.32*lift))
}
function trip(t){
 const free=range(t,.75,.98)
 return board()+group(0,-96*free,many(4,i=>group(0,58+48*i,
    text(98,8,['9:00','9:45','9:50','10:20'][i],24)+label(294,0,266,['美術館','自由時間　5 分','庭園','お寺'][i],i===1?coral:blue),1-free)))
  +group(0,0,text(238,105,'自由時間',35,teal)+path('M96 161q40-76 87-11t86-5t107 4',muted,5),free)
  +text(98,261,'18:30',24)+label(294,253,266,'帰りの電車')
}
function maze(t){
 const lost=range(t,.7,.96)
 return bg('#e3eed1')+path('M30 80V27H450V220M450 270H30V135M30 135H92V80H150V183H88V223H206V132H265V75H205M150 183H206M150 27V49M264 270V184H322V77H392V132H450M322 184H400V223H350M206 223V244M322 132H360',teal,14)
  +path('M10 108H120V158H60V246H235V157H294V102',wood,5)
  +dot(294,102,12,coral)+group(294,102,dot(0,0,39,gold)+text(0,15,'?',46,ink),lost)
  +many(3,i=>group([69,179,423][i],[170,75,192][i],text(0,12,'?',35,coral),lost))
}
function impact(t){
 const reveal=range(t,.53,.72)
 return board()+label(116,148,149,'本番移行',ink)
  +many(3,i=>group(0,62+i*86,path(`M191 ${86-i*86}H217V0H261`,muted,5)
   +label(348,0,180,['検索画面','登録画面','夜間バッチ'][i],i===2?blue:teal)
   +group(251,0,tick(0,0),range(t,[.24,.37,.76][i],[.35,.48,.9][i])),i===2?reveal:1))
}
function query(t){
 const small=range(t,.72,.91),load=range(t,.2,.44)
 const rows=many(10,i=>rule(347,98+i*12,77,teal))
 return board()+label(85,63,93,'DB',ink)+label(385,63,109,'画面',ink)
  +box(43,96,84,118,blue,9)+many(6,i=>rule(54,108+i*17,62,sky))
  +box(334,89,102,137,sea,10)+rows+text(385,257,'10 件',23)
  +group(0,0,many(9,i=>many(7,j=>box(151+19*i,106+16*j,13,9,coral,2))),load*(1-small))
  +group(0,0,arrow(150,153,165),small)
  +group(238,59,text(0,9,'10,000 件',25,coral),load*(1-small))
  +group(238,59,text(0,9,'10 件',25,teal),small)
  +group(240,248,label(0,0,144,'絞り込み',teal),small)
}
function total(t){
 const split=range(t,.23,.43),today=range(t,.72,.94)
 return board()+text(240,64,split>.45?'今月の累積　100 件':'100 件',31)
  +many(100,i=>box(45+i%20*20,91+Math.floor(i/20)*21,15,15,i<97||split<.5?teal:coral,4))
  +group(0,0,label(144,236,202,'昨日まで 97 件'),today)
  +group(0,0,label(362,236,150,'今日 3 件',coral),today)
}
function method(t){
 const apart=range(t,.52,.74),pass=range(t,.76,.96)
 return bg(ink)+text(126,54,'save()',27,mint)+box(30,71,218,210,'#28525b',14)
  +many(3,i=>group(43+(i===0?225*apart:0),86+i*63,box(0,0,191,53,[gold,mint,sky][i],9)
    +text(96,35,['入力チェック','金額計算','登録'][i],22),i===0?1:.5+.5*range(t,.23,.43)))
  +group(0,0,text(363,54,'validate()',25,gold),apart)
  +group(363,197,tick(0,0)+text(0,53,'テスト OK',22,mint),pass)
}
function wording(t){
 const edit=range(t,.5,.73)
 return board()+text(106,62,'お知らせ',26)+rule(43,78,394,sea)
  +group(0,0,text(239,132,'すぐに対応します。',30)+path('M99 144H163',coral,5),1-edit)
  +group(0,0,text(239,132,'3 営業日以内に対応します。',27)+path('M73 144H237',teal,5),edit)
  +many(3,i=>group(108+132*i,213,box(-48,-34,96,73,sea,12)+box(-48,-34,96,18,blue,6)+text(0,21,['月','火','水'][i],25),range(t,.25+i*.055,.34+i*.055)))
  +group(402,230,tick(0,0),range(t,.84,.96))
}
function receipt(t){
 const sent=range(t,.24,.5),received=range(t,.72,.84),reply=range(t,.83,.96)
 const pc=(x,s)=>group(x,138,box(-60,-51,120,88,ink,9)+box(-50,-41,100,68,sky,4)
   +box(-11,37,22,15,ink)+box(-41,51,82,8,ink,4)+text(0,99,s,24))
 return board()+pc(100,'送信側')+pc(380,'受信側')
  +group(100+sent*157+received*123,123,box(-20,-25,40,50,teal,4)+many(3,i=>rule(-13,-16+i*12,26,paper)))
  +group(293,134,text(0,0,'?',42,coral),range(t,.49,.61)-received)
  +group(380-280*reply,151,tick(0,0),received)
  +label(240,54,149,reply===1?'完了':'完了？',reply===1?teal:blue)
}
function rollout(t){
 const n=Math.floor(1+range(t,.68,1)*4)
 return board()+many(10,i=>group(83+i%5*78,71+66*Math.floor(i/5),people(0,0,i<n?teal:muted)))
  +label(110,220,133,n*10+' %')+text(320,201,'エラー率',22)
  +path('M215 249H429',muted,3)
  +group(0,0,path('M215 235l22 4 21-9 34 5 41-5 33 8 19-4 44 2',teal,5),range(t,.55,.69))
}
function interview(t){
 const match=range(t,.46,.71)
 return board()+group(0,0,box(58,51,119,80,ink,8)+box(68,61,99,60,sky,3)
   +text(118,104,'!',38,coral)+box(42,129,151,10,ink,5)+text(117,178,'不具合',25))
  +group(360,92,dot(0,0,49,sea)+box(-12,-33,24,66,teal,3)+box(-33,-12,66,24,teal,3)+text(0,86,'問診',25),match)
  +group(0,0,path('M202 91H281m-10-10 10 10-10 10M212 81l-10 10 10 10',teal,5),match)
  +many(3,i=>group(0,0,label(94+i*146,232,134,['いつから','直前の行動','変化'][i],i===1?teal:blue),range(t,[.74,.23,.88][i],[.83,.43,.98][i])))
}
function decline(t){
 const down=range(t,.18,.51),second=1-range(t,.55,.74)+range(t,.78,.9)
 return board()+text(171,61,'問い合わせ件数',24)+many(6,i=>{
  const h=135-i*19*down
  return box(51+43*i,221-h,31,h,teal,6)
 })+rule(43,220,273,ink)+text(82,261,'先週',21)+text(276,261,'今週',21)
  +group(0,0,people(359,131,teal)+group(414,131,people(0,0,blue),second),range(t,.49,.63))
  +group(0,0,label(385,201,126,'もう1週',blue),range(t,.8,.98))
}
export const third={cats,spoon,door,boot,pudding,street,curry,trip,maze,impact,query,total,method,wording,receipt,rollout,interview,decline}
