// The stream descends to the right. Leaves and foam drift with the water.
// The salmon swims left and briefly clears the ledge. t=1 is a standalone cue.
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,fill,stroke='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const group=(x,y,body,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`
const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
const spray='#f5fff0',dark='#173e45'
const stone=(x,y,s,moss=false)=>group(x,y,
 path('M-35 3 Q-39-7-23-17 C-6-34 19-25 32-7 Q45 9 20 12 Q-29 16-35 3Z','#4c6d68')+
 path('M-34-2 Q-18-31 5-24 Q20-20 26-10 Q14-15-7-2 Q-24 7-34-2',moss?'#93b969':'#a9b296')+
 path('M-26-9Q-12-21 0-20','none',moss?'#d1d982':'#d6cda3',3),0,s)
const grass=(x,y,r)=>group(x,y,many(5,i=>group(0,0,
 path('M0 0Q-13-19 0-37 Q8-20 0 0Z',i%2?'#93b94f':'#4e934e'),i*30-60,.7+i%3*.16)),r)
function salmon(t){
 const bend=9*Math.sin(49*t)
 return group(46,0,path(`M-5-6 Q10 ${bend-7} 32 ${bend-20} Q21 ${bend} 32 ${bend+20} Q6 ${bend+7}-5 6Z`,'#a3472f',dark,2))+
 path('M-10-13 Q-5-31 13-30 L22-10 M9 13 Q18 29 26 25 L24 9','#d9603f',dark,2)+
 path('M-67 0 C-47-30 4-28 44-7 Q57 0 44 7 C8 24-46 34-67 0Z','#ec7546',dark,2.7)+
 path('M-65 3Q-28 22 44 5 Q-23 34-65 3','#fee4a8')+
 path('M-63-3 Q-28-40 43-6 Q-4-20-63-3','#974833')+
 many(10,i=>oval(-27+i*6,-11+i%3*2,1.7,1.2,dark))+
 path('M-39-15 Q-26-4-39 15 M-65 1 q9 4 14 1','none',dark,2)+
 group(-29,3,path('M0 0 Q12-4 25 9 Q7 16 0 0Z','#b05035',dark,1.4),bend)+
 oval(-51,-5,5.6,5.6,spray)+oval(-50,-5,3.7,3.7,dark)
}
export function creek(t){
 const v=Math.max(0,Math.min(1,(t-.33)/.38)),arc=4*v*(1-v)
 const x=398-303*t, y=229-79*v-110*arc+3*Math.sin(t*25)
 const slope=24*Math.exp(-((t-.33)**2)/.006)+30*Math.cos(Math.PI*v)*arc+6
 const level=x=>142+78/(1+Math.exp(-(x-234)/17))
 const woods=path('M0 0H480V300H0Z','#cde2b0')+
  many(17,i=>group(i*33-12,0,path('M0-10Q17 45 1 127H24Q19 77 25-10Z',i%3?'#91b78a':'#649686'),i%2?6:-8))+
  path('M0 104Q85 52 169 93T318 104Q398 56 480 81V250H0Z','#578b6b')+
  many(16,i=>oval(i*34,82+i*37%53,44,26,['#366e59','#6a994f','#81ac57'][i%3]))+
  path('M0 123Q140 98 222 125T480 159V300H0Z','#215e51')+
  many(12,i=>stone(i*46,118+Math.round(level(i*46)-142)*.9,.76+(i*9%5)/10,true))+
  grass(23,112,20)+grass(149,100,-17)+grass(449,164,10)+grass(332,163,-8)
 const water=path('M0 124 C81 136 151 111 206 136 S224 203 304 208 Q396 199 480 197 V300H0Z','#469d98')+
  path('M0 153Q137 135 202 160C241 173 211 240 313 236Q395 218 480 225V300H0Z','#267b85')+
  many(36,i=>{const a=(i*79)%490;return oval(a,level(a)+28+(i*23%53),8+i%5*2,4+i%4,['#539994','#81aba0','#3f908a'][i%3])})+
  path('M0 134 C79 145 172 112 208 143 S231 218 308 213 Q387 203 480 211','none','#a4e3c8',7)+
  many(19,i=>{
   const a=(i*67+350*t)%540-50,b=level(a)+i%4*11-10
   return path(`M${a} ${b} Q${a+13} ${b+1} ${a+27} ${level(a+27)+i%4*11-11}`,'none',i%3?'#a7e5d0':spray,2)
  })+many(3,i=>{
   const a=(55+i*173+t*337)%530-25
   return group(a,level(a)-6,path('M-12 0Q0-13 12 0Q3 9-12 0','#ffbe55')+path('M-14 2L8-1','none','#925035',1.6),6+Math.sin(20*t+i)*10)
  })
 const front=stone(47,223,1.28)+stone(4,197,.87,true)+stone(162,223,.67)+stone(213,239,1.44,true)+
  stone(454,278,1.56)+stone(393,284,.8)+stone(266,281,.64)+
  path('M0 213Q40 203 95 242T187 254Q210 245 243 291Q298 310 480 282V310H0','#194e4a')+
  grass(32,255,5)+grass(137,280,36)+grass(433,295,-21)+grass(467,283,18)+
  many(13,i=>oval(i*42,-2+i*11%22,37,17,i%3?'#367254':'#255b4e'))
 const foam=many(17,i=>{
  const a=220+(i*23+70*t)%82
  return oval(a,level(a)+5+Math.sin(26*t+i)*7,3+i%5,2+i%3,spray)
 })
 const wake=many(8,i=>oval(x+53+i*6,y+Math.sin(26*t+i*3)*7+4,1+i%3,1+i%3,spray))
 const jump=arc>0?many(9,i=>oval(304-83*v+i*6,222-56*v-arc*(38+i%4*12),2,3,spray)):''
 return woods+water+foam+jump+wake+group(x,y,salmon(t),slope,.88)+front
}
