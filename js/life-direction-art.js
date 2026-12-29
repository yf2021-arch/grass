// Paired stories hold the route or the reference month fixed.
export function directionArt({R,C,P,T,G,seq,stroke,oval,turn,leaf,ok,check,label,arrowTip,dots,ease,ink,blue,jade,gold,orange,mint,paper,foam}){
 const peach='#ffcd99',sky='#c4e5e4',grass='#adc995',tan='#dc833c'
 const hills=P('M0 112Q52 71 96 89T201 80Q260 55 319 93T480 67V164H0Z','#84aea1')+
  P('M0 100Q58 138 157 107T335 110T480 104V162H0Z','#518c7b')
 function witness(x,y,dir,coat=jade){
  return G(x,y,oval(0,2,25,6,'#876c5038')+
   stroke('M-8-39L-12-4h-5M7-39L11-4h6',ink,10)+R(-18,-77,36,44,coat,13)+
   stroke('M-12-63L-22-43M12-63L22-43',coat,9)+C(22,-41,5,peach)+C(-22,-41,5,peach)+
   C(0,-92,18,peach)+C(dir*16,-89,4,peach)+C(dir*8,-94,2.3,ink)+
   P('M-19-94Q-21-119 1-117Q21-116 19-96Q1-109-19-94Z',ink)+stroke('M-20-100h40',gold,6)+
   R(-16,-78,32,8,orange,4))
 }
 function riverside(t,near){
  const k=ease(t,.07,.87),x=115+244*k,swing=Math.sin(k*12*Math.PI),jump=Math.abs(swing)*7
  const dog=G(x,201-jump,
   turn(-21,-9,12*swing,stroke('M0 0Q-28-10-15-24Q-6-32-3-20','#b9662a',9))+
   seq(4,i=>turn(i%2?15:-16,0,(i<2?-1:1)*(i%2?-1:1)*swing*46,stroke('M0 0L0 17L6 17',i<2?'#a25828':tan,8)))+
   oval(0,-6,29,17,tan)+oval(10,0,14,10,paper)+stroke('M14-22L29-13',orange,6)+
   G(26,-23,P('M-14-8L-8-27L2-14L13-23L16-2Z',tan)+C(1,-3,17,tan)+oval(13,3,13,8,paper)+C(23,1,4,ink)+C(8,-8,2.5,ink)+stroke('M9 5q6 5 11 0',ink,1.6)))
  const me=near?425:55
  return R(0,0,480,300,'url(#sunset)')+C(296,47,30,'#fff5cb')+hills+
   stroke('M133 43q7-3 13 4q3-8 12-8M173 53q6-2 10 4q4-6 9-6',ink,2)+
   R(0,125,480,50,'url(#water)')+seq(19,i=>G(i*89%450-5*t,132+i*17%38,stroke('M0 0h22',paper,2),.52))+
   P('M0 164Q160 181 480 162V300H0Z',grass)+P('M0 202Q222 188 480 199V261Q203 288 0 256Z','#fee0a7')+
   seq(21,i=>G(i*77%481,276+i*23%25,leaf(0,0,i%2?34:-33,.24)+C(0,-7,3,i%2?paper:gold)))+
   witness(me,218,near?-1:1)+label(me,62,64,'私')+G(me,78,P('M-8 0h16L0 10Z',ink))+
   oval(x,219,31-jump,5,'#876c503d')+dog+
   C(110,241,6,jade)+dots('M111 241Q228 260 353 241',jade,4)+arrowTip(355,241,-9,jade)
 }
 const bottle=G(0,0,R(-4,-22,8,8,ink)+R(-9,-16,18,33,'#a6e1ea',6)+R(-9,-10,18,16,blue)+T(0,3,'水',paper,12))
 const vending=G(0,0,R(-42,-104,84,108,orange,8)+R(-34,-96,68,60,paper,5)+
  seq(3,i=>turn(-21+i*21,-64,0,bottle,.8))+R(-19,-22,38,14,ink)+C(26,-26,5,gold))
 function waterReturn(t){
  const k=ease(t,.02,.45),m=ease(t,.54,.98)
  const px=147+201*(k-m),py=m?164+69*Math.sin(m*Math.PI):164-65*Math.sin(k*Math.PI)
  return R(0,0,480,300,'#e8efd9')+seq(6,i=>G(26+i*87,0,R(-6,0,12,68,'#896244')+C(0,4,50,i%2?'#719f70':'#96b881')))+
   G(80,179,seq(2,i=>R(-45+i*82,2,8,35,ink))+R(-53,-27,106,23,tan)+R(-53,4,106,10,tan)+
   C(-17,-59,15,peach)+R(-33,-47,32,48,blue,12)+stroke('M-25-4v27M-9-4v27',ink,8)+R(-33,-71,33,10,ink))+
   label(63,246,80,'友だち')+G(403,191,vending)+
   stroke('M148 164Q248 34 348 164',blue,4)+arrowTip(348,164,49,blue)+
   stroke('M348 168Q251 298 148 168',jade,4)+arrowTip(199,217,-148,jade)+
   label(248,63,56,'1',blue)+label(248,267,56,'2',jade)+
   label(px,py,53,'私')+G(px+26,py-24,bottle,ease(t,.43,.55))
 }
 function waterOnward(t){
  const k=ease(t,.01,.37),m=ease(t,.5,.94)
  return R(0,0,480,300,'url(#sunset)')+C(330,46,29,paper)+hills+
   P('M0 168Q144 205 240 148Q345 84 410 50L480 85V300H0Z','#648e6d')+
   P('M0 156Q217 180 270 243T480 201V300H0Z','#99b873')+
   stroke('M0 246Q162 251 212 226Q320 184 398 80','#ffe2ae',42)+
   seq(7,i=>G(266+i*33,260-i*8,P('M-14 0L0-48L14 0Z',jade)+R(-3,0,6,11,ink)))+
   G(194,201,vending)+G(410,65,stroke('M0 0V-51',ink)+P('M2-50L36-39L2-28Z',orange))+
   label(427,160,84,'山頂')+label(55,196,78,'入口')+
   stroke('M56 244Q142 249 204 228Q320 187 388 91',jade,4)+arrowTip(139,242,-10,jade)+arrowTip(355,132,-47,jade)+
   G(54+150*k+180*m,245-15*k-80*m-53*m*m,label(0,0,54,'私')+G(-30,-19,bottle,ease(t,.38,.49)))
 }
 const jug=R(-24,-35,48,68,'#e2f4ed',9)+R(-19,-16,38,44,'#b4642b',5)+R(-26,-38,52,10,jade,4)+stroke('M22-21Q54-22 41 5Q34 16 23 12',blue,5)
 const frost=seq(3,i=>turn(0,0,i*60,stroke('M0-14V14M-4-11L0-7L4-11M-4 11L0 7L4 11',blue,2)))
 function chillTea(t){
  const k=ease(t,.02,.43)
  return R(0,0,480,300,foam)+R(247,0,233,300,'#f4ddbc',0)+
   label(116,36,107,'13:00')+label(360,36,149,'15:00 来客',orange)+
   R(33,69,166,208,ink,16)+R(44,81,144,145,sky,10)+R(44,236,144,30,blue,7)+R(83,241,66,6,mint)+
   G(116-57*(1-k),171+65*(1-k),jug)+G(72,111,frost,k)+G(166,128,frost,k)+
   C(235,162,23,jade)+stroke('M223 162h23',paper)+arrowTip(247,162,0,paper)+
   G(0,0,seq(2,i=>G(316+94*i,148,R(-29,-5,58,57,i?jade:blue,19)+C(0,-24,23,peach)+P('M-23-23Q-28-54 0-52Q25-54 23-18Q8-37-23-23Z',ink)+C(-8,-23,2,ink)+C(8,-23,2,ink)+stroke('M-5-14q5 5 10 0',ink,2)))+
   R(263,190,203,78,'#bd7b51',13)+turn(361,209,0,jug,.73)+seq(2,i=>G(301+i*125,218,R(-15,-13,30,34,paper,5)+oval(0,-12,15,5,tan))),.28+.72*ease(t,.49,.93))
 }
 function airWindow(t){
  const k=ease(t,.12,.43)-ease(t,.55,.87),end=166+40*k
  return R(0,0,480,300,'#f9dfb4')+R(31,29,416,215,ink,10)+R(42,39,394,190,sky)+
   G(79,209,seq(5,i=>leaf(39*i,19,i*13-25,1.3,i%2?jade:'#67a07a')))+
   R(42,39,end-42,190,'#8fc4ca')+R(end,39,10,195,ink)+R(243,39,193,190,'#99c8ce')+R(235,35,12,202,ink)+
   seq(2,i=>stroke('M'+(302+i*23)+' 128l55-55',foam,7))+R(19,237,442,15,'#9b5538',4)+
   seq(3,i=>G(186+16*t,103+i*38,stroke('M0 0Q39-17 78 0T164-8',paper,6)+arrowTip(166,-8,-20,paper)))+
   G(110,78,stroke('M0 0h42',orange,5)+arrowTip(42,0,0,orange))+
   G(210,78,C(0,0,21,orange)+R(-12,-3,24,6,paper),ease(t,.34,.47))+
   label(342,271,139,'換気中',jade)
 }


 function trend(t,ahead){
  const points=ahead?[[18,150],[24,120],[32,80]]:[[8,200],[12,180],[18,150]]
  const axis=ahead?81:399
  const line=`M81 ${points[0][1]}L240 ${points[1][1]} 399 ${points[2][1]}`
  return R(0,0,480,300,foam)+R(18,14,444,272,paper,18)+
   T(42,51,'問い合わせ',ink,19,'start')+label(277,43,99,ahead?'予測':'実績',ahead?orange:jade)+
   seq(3,i=>stroke('M42 '+(92+i*55)+'H438','#dce5d7',2))+stroke('M42 240H438',ink,2)+
   R(axis-5,71,10,172,'#ffdb93')+G(0,0,ahead?dots(line,orange,4):stroke(line,jade,4),ease(t,0,.76))+
   points.map(([n,y],i)=>G(81+i*159,0,T(0,269,(i+(ahead?3:1))+'月',ink,19)+
    G(0,y,C(0,0,10,ahead&&i?orange:jade)+(i&&ahead?C(0,0,5,paper):'')+
     T(0,-18,n+' 件',ink,21),i?ease(t,.28*i,.28*i+.28):1))).join('')+
   label(axis,ahead?92:197,52,'今')
 }
 function causeAppears(t){
  return R(0,0,480,300,foam)+R(26,19,428,260,paper,15)+
   ['環境','1回目','2回目'].map((s,i)=>T(95+i*143,58,s,ink,21)).join('')+
   seq(3,i=>G(0,94+i*49,R(47,-20,384,40,'#e6ece1',8)+T(95,7,'ABC'[i],ink,22)+
    G(0,0,ok(238,0)+C(381,0,15,orange)+T(381,8,'×',paper,24),ease(t,i*.23,i*.23+.24))))+
   G(0,0,stroke('M343 66H419Q432 66 432 79V209Q432 221 419 221H343Q330 221 330 209V79Q330 66 343 66Z',orange,4)+label(238,247,123,'原因 ？'),ease(t,.71,1))
 }
 const roundTable=oval(0,0,64,36,'#a56446')+oval(0,-7,64,36,'#deac78')+
   R(-26,-25,52,33,paper)+stroke('M-17-15h34M-17-6h22',mint)
 function checkReturn(t){
  const k=ease(t,.04,.42),m=ease(t,.55,.94)
  return R(0,0,480,300,'#f4e5c6')+R(246,0,234,300,foam,0)+
   label(114,37,112,'会議室')+label(374,37,114,'担当者',blue)+
   R(233,0,13,101,ink)+R(233,216,13,84,ink)+
   turn(98,176,0,witness(0,0,1,blue),.81)+G(91,196,roundTable)+
   turn(391,182,0,witness(0,0,-1,blue),.98)+R(333,174,119,50,'#976047',8)+R(355,129,74,48,ink,5)+
   stroke('M157 159Q242 77 321 159',blue,4)+arrowTip(321,159,42,blue)+
   stroke('M321 169Q241 252 157 169',jade,4)+arrowTip(196,199,-153,jade)+
   G(155+(k-m)*166,m?169+41*Math.sin(m*Math.PI):159-41*Math.sin(k*Math.PI),label(0,0,56,'私')+
    G(0,-39,C(0,0,15,orange)+T(0,7,'?',paper,21),1-ease(t,.44,.51))+G(0,-39,ok(0,0),ease(t,.44,.51)))
 }
 function checkInOrder(t){
  const stage=ease(t,.08,.91)*2
  return R(0,0,480,300,'#d3e6e0')+R(74,16,350,269,ink,17)+R(85,32,328,241,paper,10)+
   R(198,10,102,30,jade,10)+T(248,74,'レビュー',ink,21)+
   ['入力','判定','出力'].map((s,i)=>G(0,111+i*61,
    R(106,-23,285,48,'#e6eddf',10)+C(140,0,17,ink)+T(140,7,i+1,paper,18)+T(233,8,s,ink,23)+
    R(324,-14,28,28,'#c3d4c9',5)+G(338,0,ok(0,0),ease(t,[.12,.48,.85][i],[.26,.63,.99][i])))).join('')+
   G(53,111+61*stage,stroke('M-16 0h41',orange,6)+arrowTip(26,0,0,orange))
 }
 function checkBefore(t){
  const k=ease(t,.25,.59)
  const report=R(-53,-33,106,66,paper,6)+T(0,-5,'合計')+T(0,21,'120 件',jade,22)
  return R(0,0,480,300,foam)+R(253,0,227,300,'#f8dfb9',0)+
   label(118,40,110,'今日')+label(364,40,152,'明日 · 会議',orange)+
   G(119,118,report)+G(119,218,report)+stroke('M118 151V185',ink)+
   G(119,168,C(0,0,19,jade)+check(0,0),k)+G(190,148,stroke('M0 0Q51-53 101-7',jade,4)+arrowTip(101,-7,45,jade),k)+
   G(363,195,turn(0,-23,0,witness(0,0,-1),.8)+roundTable+G(0,0,report+ok(48,29),ease(t,.62,.93)))
 }
 return {pupHere:t=>riverside(t,true),pupAway:t=>riverside(t,false),waterReturn,waterOnward,chillTea,airWindow,
  riseToNow:t=>trend(t,false),riseAhead:t=>trend(t,true),causeAppears,checkReturn,checkInOrder,checkBefore}
}
