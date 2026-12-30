// Static scene inventory. No learner input is inserted into SVG.
const ink='#20454b', clay='#b85035', gold='#f6be63', teal='#398784', pale='#fff8e5', mist='#c4ddd4'
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const line=(d,c=ink,w=4,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,t,c=ink,n=24)=>`<text x="${x}" y="${y}" font-size="${n}" text-anchor="middle" font-weight="700" fill="${c}">${t}</text>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const group=(x,y,s,cls='')=>`<g transform="translate(${x} ${y})"><g class="${cls}">${s}</g></g>`
const road=box(0,194,600,60,'#90b8aa',0)+line('M0 215H600',pale,3)
const hills=line('M0 178Q102 63 237 141T600 106V251H0Z',mist,0,mist)
const city=repeat(10,i=>box(i*65,90+(i*47)%86,58,135,'#aecbc5',2))+road
const wheel=x=>dot(x,0,18,ink)+dot(x,0,8,pale)
const lamp=dot(0,0,39,gold)+line('M0 0V-25M0 0l-16 10',ink,5)+dot(0,0,4,ink)
const signs=(s,w=150)=>box(-w/2,-24,w,48,ink)+label(0,9,s,pale)
const wind=line('M0 0h130q26 0 19 -16t-21 -4M-30 20H88q28 1 20 16t-21 1',pale,6)
export function art(id,past) {
 const backdrop=box(0,0,600,250,past?'#f4e3cd':'#d9ebe7',0)+dot(past?101:502,53,32,past?'#f4b076':'#fff4ce')
 function draw(){
  switch(id){
   case 'bakery':return city+box(138,40,324,163,pale)+box(165,73,270,129,teal)+
    repeat(7,i=>line('M170 '+(91+16*i)+'h260',ink,2))+
    repeat(9,i=>box(120+i*40,37,40,45,i%2?pale:clay,9))+
    group(300,138,signs('火曜休業',170),'drop')
   case 'price':return line('M150 24H475M278 24v19l-70 28h140L278 43')+
    line('M245 57l-47 20 -37 100 36 14 26 -58 -8 92h126l-8 -92 26 58 36 -14 -37 -100 -47 -20Z',ink,4,teal)+
    line('M245 57l33 55 33 -55M278 112v111',pale)+repeat(3,i=>dot(291,131+i*31,5,gold))+
    group(430,128,line('M-120 -68L-60 -17')+box(-80,-24,164,54,pale)+label(0,13,'¥ 48,000',clay,30),'drop')
   case 'room':return city+box(0,0,95,250,pale,0)+box(324,0,300,250,pale,0)+
    group(130,182,box(-20,-28,105,30,clay)+wheel(0)+wheel(63),'drive')+
    line('M90 0v245M325 0v245M92 32h230M212 31v206',ink,10)+
    box(0,188,600,66,'#c6a07c',0)+line('M404 198l-55 -10v-48l55 11 55 -11v48Z',teal,4,pale)+
    line('M404 151v46')+box(486,152,44,46,teal)+line('M493 140q10 -8 2 -21',mist,5)
   case 'bus':return city+group(135,83,lamp)+label(135,153,'7:00')+
    group(342,192,box(-112,-107,224,107,teal,14)+repeat(4,i=>box(-101+i*54,-94,47,46,pale))+
     box(-112,-37,224,10,gold)+wheel(-70)+wheel(70),'drive')
   case 'ticket':return box(65,42,470,176,ink,21)+repeat(5,i=>group(122+89*i,139,
    box(-35,-75,70,100,i===2?gold:mist,16)+box(-36,9,72,32,pale,9)))+group(300,184,signs('自由席'),'drop')
   case 'soup':return dot(282,126,113,teal)+dot(282,126,103,pale)+dot(249,123,70,'#bc652b')+
    repeat(6,i=>box(203+(i*41)%91,80+(i*17)%95,22,19,i%2?gold:clay))+
    line('M419 84l24 125',ink,9)+dot(416,74,23,ink)+group(277,60,signs('甘口',99),'drop')
   case 'map':return hills+line('M0 202H600',ink,9)+repeat(22,i=>box(i*30,210,14,6,ink))+
    box(202,21,196,168,ink)+label(300,57,'時刻表',gold)+
    repeat(3,i=>group(300,86+i*37,label(0,0,(8+i)+'  │  05',pale),i===1?'drop':''))
   case 'mail':return box(105,25,390,200,pale,15)+box(105,25,390,53,ink)+label(300,61,'受信トレイ  0',pale)+
    group(300,145,box(-57,-33,114,66,mist)+line('M-55 -30L0 7 55 -30',teal),'drop')+
    dot(350,166,19,clay)+line('M340 166h20',pale)
   case 'shift':return box(140,18,320,224,teal)+box(163,42,274,184,ink)+dot(395,140,10,gold)+
    group(271,142,dot(0,0,45,gold)+dot(0,0,26,ink)+line('M42 0H155v22M127 0v17',gold,15),'slide')+group(300,56,signs('戸締まり',146))
   case 'wind':return hills+road+line('M298 203V32',ink,7)+line('M299 32L477 56 416 74 299 67Z',clay,3,clay)+
    group(129,90,wind,'drive')+group(361,137,wind,'slide')+group(125,174,wind,'slide')
   case 'case':return box(145,20,310,210,ink,38)+box(162,36,276,178,teal,25)+
    box(273,26,54,197,'#a56d49')+group(300,125,dot(0,0,64,gold)+dot(0,0,54,pale)+lamp,'drop')+
    line('M416 57l6 18 18 6 -18 6 -6 18 -6 -18 -18 -6 18 -6Z',gold,2,gold)
   case 'rain':return hills+box(0,0,600,250,'#395573',0)+dot(481,47,28,pale)+dot(469,39,27,'#395573')+
    line('M0 194H600V250H0Z',ink,0,ink)+
    (past?repeat(4,i=>box(90+i*103,193+i%2*22,94,9,mist)):
     group(300,112,line('M0 -46V84q0 33 24 13',pale,6)+line('M-108 7Q0 -146 108 7Z',gold,3,gold)))+
    group(0,0,repeat(35,i=>line('M'+(i*97%600)+' '+(i*41%165)+'l-6 14',mist,3)),'rain')
   case 'glass':return line('M78 211H522',teal,6)+group(300,207,line('M-79 -177h158L52 0H-52Z',ink,5,pale)+
    line('M-75 -155H74M-65 -118H65',mist,6)+label(0,-65,'PP',teal,33)+label(0,-31,'プラ',ink,20),'drop')
   case 'bag':return box(156,186,288,38,teal)+group(300,110,box(-117,-79,234,154,'#ca925a')+
    box(-19,-79,38,154,gold,1)+line('M-117 -79l44 -24H73L117 -79Z',ink,2,'#edc082'),'drop')+group(300,203,signs('0.4 kg',114))
   case 'puzzle':return box(178,18,244,214,pale)+repeat(9,i=>i===8?'':box(195+72*(i%3),30+65*Math.floor(i/3),65,60,i%2?teal:ink,8))+
    group(390,184,box(-23,-23,59,55,clay)+label(6,15,'?',pale,30),'slide')
   case 'gate':return box(109,16,382,211,ink)+repeat(2,i=>box(122+i*182,29,173,185,'#9ac4c6',1)+
    line('M'+(147+i*182)+' 120l88 -66m-52 78 55 -41',mist,7))+
    group(226,167,line('M28 0h-65l21 -21m-21 21 21 21',ink,7),'slide')+
    group(374,167,line('M-28 0h65l-21 -21m21 21 -21 21',ink,7),'drive')+group(300,77,signs('故障中',130))
   default:throw Error('Unknown grammar scene '+id)
  }
 }
 return '<svg viewBox="0 0 600 250" aria-hidden="true">'+backdrop+draw()+'</svg>'
}
