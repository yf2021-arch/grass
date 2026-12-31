// Draw each turn from playback position so pausing, replaying and skipping stay in sync.
import {ink,teal,coral,gold,mint,paper,range,many,box,dot,path,text,group,bg,tick} from './art.js'
const sea='#c8e8df',sky='#c1e2ef',wood='#bd764a',cream='#f7edd8',blue='#417494',muted='#89aead',brown='#773d2c'
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const panel=()=>bg(sea)+box(16,15,448,270,paper,18)
const tag=(x,y,w,s,c=teal,fg=paper)=>box(x-w/2,y-21,w,42,c,11)+text(x,y+8,s,22,fg)
const arrow=(x,y,w,c=teal)=>path(`M${x} ${y}h${w}l-10-9m10 9l-10 9`,c,5)
const shine=(x,y)=>path(`M${x} ${y-20}l5 15 13 5-13 5-5 15-5-15-13-5 13-5Z`,paper)
function catBox(t){
 const approach=range(t,.2,.52),leap=range(t,.52,.69),drop=range(t,0,.16)
 const bounce=Math.sin(leap*Math.PI),stride=Math.sin(approach*Math.PI*6)
 const fur='#ee9347'
 const kitten=path('M-25 17Q-76 24-66-25',fur,14)+oval(-14,16,40,27,fur)
  +many(2,i=>box(-39+i*43+stride*(i?5:-5),25,16,23,paper,7))
  +group(15-14*leap,-8,path('M-37-2L-35-46L-13-31Q0-36 13-31L35-46L37-2Q38 33 0 33T-37-2Z',fur)
   +many(3,i=>path(`M${i*10-10}-26v9`,wood,4))
   +dot(-16,-1,4,ink)+dot(16,-1,4,ink)+oval(0,13,15,12,paper)+path('M-6 7H6L0 14Z',ink)
   +path('M-8 16q4 4 8-2q4 6 8 2M21 11l23-5M21 16l23 5M-21 11l-23-5M-21 16l-23 5',brown,2))
 return bg('#f5e9cf')+box(0,174,480,126,'#e6bd93')+box(0,168,480,9,wood)
  +group(85,58,box(-50,-42,100,100,paper,6)+box(-42,-34,84,82,sky,5)+dot(23,-16,12,gold)+box(-42,25,84,23,teal))
  +group(117,238,oval(0,0,93,37,teal)+oval(0,-10,93,35,'#5fa89b')+oval(0,-9,73,23,sea))
  +group(352,-137+drop*137,box(-79,140,158,84,brown)+path('M-79 140l-32-25h222l-32 25Z','#d69d64'))
  +group(85+135*approach+132*leap,129+31*approach-14*leap-96*bounce,kitten)
  +group(352,-137+drop*137,box(-79,166,158,106,wood,4)+box(-77,166,154,104,'#e1a464',4)+box(-14,166,28,104,'#f3cc8e')
   +path('M-79 166l-30 24H-25l25-24 25 24h84l-30-24Z','#f2bf82'))
  +group(0,0,tag(117,242,111,'¥3,000',ink),range(t,.79,.94))
}
function paint(t){
 const mix=range(t,.25,.52),wash=range(t,.73,.96)
 const red='#eb5465'
 const hue=`rgb(${51+Math.round(85*mix)},${126-Math.round(34*mix)},${204-Math.round(35*mix)})`
 return bg('#e4c29b')+box(155,20,305,261,paper,6)+box(170,35,275,230,'#83bcdd')
  +'<defs><linearGradient id="duo-evening" x2="0" y2="1"><stop stop-color="#614f94"/><stop offset=".73" stop-color="#996fba"/><stop offset="1" stop-color="#83bcdd"/></linearGradient></defs>'
  +group(0,0,box(170,35,275,133,'url(#duo-evening)'),wash)
  +dot(358,153,27,'#ffe39d')+path('M170 265V198L232 141L335 243L415 174L445 201V265Z',blue)
  +path('M170 265V225L268 180L354 230L445 195V265Z',ink)
  +box(16,19,124,262,paper,62)+dot(78,76,34,red)+dot(78,208,45,hue)
  +group(78+18*Math.sin(mix*Math.PI*4)+291*wash,76+128*range(t,.2,.36)-127*wash,
   path('M6-9L66-64',wood,12)+path('M-18 14Q-10-19 10-15L15-8Q11 10-18 14Z',mix<.3?red:hue))
}
function tower(t){
 const red=range(t,.23,.36),egg=range(t,.36,.48),zoom=1-.23*range(t,.5,.73)
 const bread=y=>box(-91,y,182,28,wood,12)+box(-85,y+3,170,19,'#ffe0a4',10)
 return bg('#ffedc7')+box(0,252,480,48,'#c88659')+oval(240,262,168,22,paper)
  +group(240,260,bread(-28)+many(3,i=>group((i%2)*10,-28-i*48,
    box(-88,-16,176,16,brown,7)+path('M-93-21Q-80-41-56-24T-16-24T24-24T64-24T94-24',teal,12)
    +box(-93,-48,186,15,gold,5)))
   +group(0,-224+30*red,box(-87,0,174,22,coral,11),red)
   +group(0,-271+49*egg,oval(0,16,90,15,paper)+oval(12,6,34,17,'#ffae2b')+bread(-30),egg),1,zoom)
  +group(0,0,path('M352 67h16v191h-16M368 112h-12M368 162h-12M368 212h-12',ink,4)
   +text(403,176,'？',47,coral),range(t,.76,.93))
}
function alarm(t){
 const move=range(t,.64,.94),snooze=range(t,.2,.42)
 const clock=dot(-18,-23,11,coral)+dot(18,-23,11,coral)+dot(0,0,27,coral)+dot(0,0,21,paper)+path('M0-15V0L-10 7',ink,4)
 return bg(sky)+box(0,241,480,59,'#d7ad87')+box(27,149,252,81,wood,7)
  +box(27,124,16,136,brown,5)+box(262,186,17,74,brown,5)
  +box(45,162,110,32,paper,13)+dot(90,145,29,'#edb280')+path('M63 150Q52 100 111 118L81 134L76 150Z',ink)
  +path('M97 144q5 5 10-1',ink,3)+box(119,128,143,76,blue,21)+box(132,128,24,76,sea,9)
  +many(3,i=>group(105+25*i,103-20*i,text(0,0,'z',24+5*i),snooze*(1-move)))
  +many(2,i=>group(310+i*116,181,box(-38,0,76,75,teal,7)+box(-30,10,60,25,sea,4)+dot(0,21,4,ink)))
  +group(310+116*move,152-64*Math.sin(move*Math.PI),clock)
  +group(0,0,arrow(267,75,157),move)
}
function canal(t){
 const photo=range(t,.18,.37)-range(t,.45,.6),road=range(t,.47,.67)-range(t,.74,.94)
 function landscape(street){
  return bg(street?sky:'#fae3b8')+dot(350,60,33,street?paper:gold)
    +many(7,i=>group(i*79-9,136,box(0,-57-i%3*14,69,62+i%3*14,street?muted:wood)
     +path(`M-5 ${-55-i%3*14}l39-28 39 28Z`,street?ink:brown)+box(18,-43,31,22,paper)))
    +box(0,137,480,163,street?sea:'#95bd81')
    +path('M218 137H262L448 300H32Z',street?'#536475':'#56a6bb')
    +(street?many(3,i=>box(238-i,150+i*i*23,5+i*2,11+i*7,paper))+group(316,229,box(-40,-25,80,44,coral,8)+box(-28,-42,56,30,coral,7)+box(-20,-36,40,20,sky)+dot(-24,4,6,paper)+dot(24,4,6,paper)):
      many(7,i=>path(`M${211+i%2*31-i*6} ${152+i*21}q12 6 26 0t26 0`,sky,4)))
 }
 return landscape(false)+group(0,0,landscape(true),road)
  +group(22,27,box(-6,-6,180,136,paper,3)+group(0,0,landscape(false),1,.35)+text(82,124,'昔の写真',17),photo)
  +group(0,0,tag(240,260,137,'今の街',ink),road)
}
function model(t){
 const brace=range(t,.46,.58)-range(t,.65,.75),lean=33*Math.sin(range(t,.75,1)*Math.PI*3)
 const build=range(t,.18,.43)
 const side=path(`M0 0L${lean}-142H${188+lean}L188 0`,wood,12)+path('M0 0H188',brown,12)
 return bg('#efedd4')+box(0,230,480,70,'#e4bf92')+box(71,244,342,16,brown,4)
  +group(140,242,group(56,-42,side,build)
   +many(2,i=>path(`M${188*i} 0l56-42M${188*i+lean}-142l56-42`,wood,10))
   +side+group(0,0,path('M0 0L188-142',teal,12)+dot(0,0,6,ink)+dot(188,-142,6,ink),brace))
  +group(0,0,arrow(49,100,60,coral),range(t,.74,.83))
}
function exam(t){
 const clean=range(t,.47,.78),day=Math.floor(6*range(t,0,.27))
 const curtains=path('M214 18H294L252 118L272 213H214ZM455 18H375L417 118L397 213H455Z',teal)
 return bg(cream)+box(214,18,241,195,blue,8)+box(223,26,223,178,sky)+dot(389,81,27,gold)
  +path('M334 20V209M220 119H449',paper,8)+group(0,0,curtains,1-clean)
  +many(3,i=>group(266+66*i,69+i%2*85,shine(0,0),clean))
  +box(27,28,161,156,paper,10)+box(27,28,161,44,coral,9)+text(108,59,'試験まで',22,paper)
  +text(108,140,(7-day)+' 日',44)
  +box(0,230,480,70,wood)+box(45,216,142,53,ink,6)+box(46,212,141,47,teal,6)
  +text(115,243,'問題集',21,paper)+group(0,0,tag(335,253,184,'0 ページ…',brown),range(t,.8,.97))
}
function discount(t){
 const at=range(t,.23,.42),result=range(t,.46,.68),below=range(t,.76,.96)
 return panel()+tag(240,61,356,'3,000 円以上で 10% OFF',ink)
  +many(2,i=>group(0,137+i*80,box(41,-31,398,62,i?cream:sea,13)
   +text(126,10,i?'¥2,999':'¥3,000',31)+group(0,0,arrow(200,0,65,i?wood:teal)
    +text(350,10,i?'¥2,999':'¥2,700',31,i?brown:teal),i?below:result),i?below:at))
}
function saveSide(t){
 const swap=range(t,.74,.97)
 return bg(sky)+many(2,i=>group(18+235*i,37,box(0,0,209,224,paper,13)
  +text(104,41,i?'編集画面':'登録画面',25)+many(2,k=>box(20,69+37*k,168,21,sea,5))
  +group(0,0,tag(58+93*(i?1:swap),175,84,'保存')
    +tag(151-93*(i?1:swap),175,84,'戻る',cream,ink),i?1:Math.abs(2*swap-1))
  +group(151,222,tick(0,0),swap),i?range(t,.23,.43):1))
  +group(0,0,path('M78 241v29h326v-29',coral,4)+dot(241,270,19,coral)+text(241,278,'?',25,paper),range(t,.5,.67)-swap)
}
function arrayStart(t){
 const fix=range(t,.69,.88)
 const row=(i)=>group(143+112*i,109,text(0,-41,'['+i+']',26)+box(-43,-30,86,60,i||fix===1?teal:coral,8)
   +text(0,12,'ABC'[i],32,paper)+group(0,0,path('M0 38V70l-8-10m8 10l8-10',teal,4)
   +box(-43,82,86,57,sea,8)+text(0,121,'ABC'[i],32),i?1:fix))
 return panel()+text(54,117,'配列',20)+text(54,228,'表示',20)+many(3,row)
  +group(143+112*(1-fix),36,box(-45,-18,90,26,ink,6)+text(0,2,fix>.5?'i = 0':'i = 1',18,mint),range(t,.22,.39))
  +group(143,222,text(0,6,'?',32,coral),1-fix)
}
function retry(t){
 const person=range(t,.72,.94)
 const cross=dot(0,0,15,coral)+path('M-6-6L6 6M-6 6L6-6',paper,4)
 return panel()+text(240,57,'自動再送',26)+many(3,i=>group(86+154*i,120,
   tag(0,0,114,['送信','再送 1','再送 2'][i],blue)+(i<2?arrow(61,0,29,muted):'')
   +group(0,33,cross,range(t,[0,.31,.55][i],[.16,.37,.68][i])),range(t,[0,.22,.4][i],[.05,.31,.51][i])))
  +group(0,0,path('M394 179v52H266l12-10m-12 10l12 10',teal,5)+dot(89,213,18,teal)
    +path('M59 256q0-44 30-29q30-15 30 29Z',teal)+text(184,239,'原因調査',26),person)
}
function draft(t){
 const offline=range(t,.08,.23)-range(t,.75,.88)
 const device=(x,y)=>box(x,y,127,158,paper,10)+box(x+16,y+18,94,10,muted,4)
  +many(3,i=>box(x+16,y+52+i*28,85-i*13,13,teal,6))
 return bg(sky)+device(34,66)+text(96,49,'下書き',25)
  +group(0,0,device(318,66),range(t,.8,.97))
  +text(382,49,'サーバー',23)
  +group(388,139,dot(0,0,52,blue)+dot(-32,10,34,blue)+dot(31,15,28,blue)+box(-37,10,78,40,blue),1-range(t,.75,.85))
  +group(0,0,arrow(179,148,117),1-offline)
  +group(0,0,path('M177 148h30m57 0h30',ink,6)+path('M219 132l33 32m-33 0l33-32',coral,7),offline)
  +group(0,0,tag(237,258,130,'切断中',coral),offline)
  +group(0,0,tick(145,216)+tick(429,216)+tag(237,258,152,'再接続'),range(t,.86,.99))
}
function latency(t){
 const sampled=range(t,.73,.98),after=range(t,.18,.41)
 return panel()+text(240,58,'検索時間',26)
  +many(2,i=>group(0,107+i*61,text(96,9,i?'修正後':'修正前',23)
    +box(154,-16,i?69:207,32,i?teal:blue,6)+text(i?264:402,10,i?'1 秒':'3 秒',25),i?after:1))
  +group(0,0,tag(240,237,170,'まだ 1 回',coral),range(t,.45,.65)-sampled)
  +group(0,0,many(100,i=>box(51+11*(i%25),214+11*Math.floor(i/25),8,8,i<Math.round(100*sampled)?teal:sea,2))
    +text(382,243,'100 回',23),range(t,.7,.78))
}
function outline(t){
 const aside=range(t,.2,.48),focus=range(t,.8,.97)
 return panel()+group(240-143*aside,147+83*aside,box(-85,-62,170,124,cream,18)+dot(-38,-9,31,blue)
   +dot(38,-9,31,teal)+text(0,48,'配色',25),1-.45*aside,1-.42*aside)
  +many(3,i=>group(274,65+i*85,box(-126,-29,252,58,i?sea:teal,12)
   +group(0,0,text(-83,9,String(i+1),25,i?teal:mint)
     +text(12,10,['結論','理由','具体例'][i],27,i?ink:paper),range(t,.53+i*.08,.61+i*.08))
   +(i<2?path('M0 34v16l-7-7m7 7l7-7',teal,3):''),range(t,.37,.53)))
  +group(0,0,arrow(56,64,75),focus)
}
export const fourth={catBox,paint,tower,alarm,canal,model,exam,discount,saveSide,arrayStart,retry,draft,latency,outline}
