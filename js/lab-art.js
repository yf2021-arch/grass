// Fixed SVG vocabulary. No card or user input is interpolated into the artwork.
const ink='#203f46', milk='#fff9e9', coral='#bf5341', gold='#f4bc58', jade='#307a71'
const path=(d,f='none',s=ink,w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const svg=(size,body)=>'<svg aria-hidden="true" viewBox="0 0 '+size+'">'+body+'</svg>'
export function face(i){
 const skin=i?'#d89b71':'#ffcb9c',shirt=i?'#465e8a':'#ad5138'
 return svg('140 130',circle(70,66,60,i?'#d9dee9':'#f4dbbe')+
  path('M19 124Q20 93 54 89H86Q120 93 121 124Z',shirt,shirt)+
  path('M51 91L70 110 90 91',milk,milk)+
  rect(61,74,18,24,skin)+circle(37,61,8,skin)+circle(103,61,8,skin)+
  rect(37,22,66,68,skin,30)+
  (i?path('M34 56C17 9 88 -10 96 22Q114 27 105 53L94 36Q72 26 34 56',ink):
    path('M35 55Q24 19 46 17Q60 3 77 16Q108 6 112 37L104 53 91 35 85 44 64 36 44 44Z',ink))+
  circle(56,57,3,ink)+circle(84,57,3,ink)+path('M64 72q6 6 12 0','none',ink,2.5)+
  (i?path('M43 52h23v8q-9 13-23 0ZM74 52h23v8q-9 13-23 0ZM66 55h8','none',ink,2.5):'')+
  path('M37 120v-11m66 11v11','none',milk,2))
}
const props={
 clock:()=>circle(60,58,49,ink)+circle(60,58,43,milk)+path('M60 23V58L34 73','none',coral,6)+circle(60,58,5,ink)+
  path('M25 58h6M89 58h6M60 88v6','none',ink,4),
 paper:()=>rect(24,14,76,99,jade)+rect(18,8,76,99,milk)+path('M31 28h39M31 43h49M31 58h40M31 73h19')+
  path('M60 77l10 10 28 -35','none',coral,7),
 camera:()=>rect(39,21,42,24,ink)+rect(8,33,104,69,ink,12)+circle(60,67,29,milk)+circle(60,67,23,jade)+circle(67,59,7,milk)+rect(16,42,13,6,gold),
 pan:()=>path('M11 56h98M22 55v29q0 16 15 16h46q15 0 15 -16V55Z',coral)+
  path('M22 55Q60 26 98 55Z',milk)+circle(60,37,7,ink)+path('M32 33q-10 -6 1 -18M85 33q-11 -9 0 -20','none',jade),
 book:()=>rect(6,24,108,80,jade)+path('M60 99Q36 83 11 93V18Q34 8 60 23Q86 8 109 18V93Q84 83 60 99Z',milk)+
  path('M60 23v75M22 36l24 3m-24 13 24 3m26 -16 25 -3M72 55l25 -3','none',jade),
 stage:()=>rect(6,12,108,75,ink)+rect(11,17,98,65,milk)+rect(23,50,16,25,coral)+rect(50,40,16,35,gold)+rect(77,27,16,48,jade)+path('M60 87v18M34 106h52','none',ink,6),
 star:()=>path('M60 6L75 42 114 43 83 69 94 109 60 86 26 109 37 69 6 43 45 42Z',gold)+path('M44 61Q60 84 76 61','none',ink,4)
}
export function prop(id){return svg('120 120',props[id]())}

const pictures=['🎫','🍻','☕','🗓️','🍜','☔','💻','🚃','👏','🍳','🎹','🕚','📖','📎','📝']
export const talkArt=i=>[3,6,8,9,11,12,14,15,16].includes(i)?prop(({3:'clock',6:'paper',8:'star',9:'pan',11:'clock',12:'book',14:'paper',15:'clock',16:'paper'})[i]):'<svg aria-hidden="true" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#eaf2e9"/><text x="30" y="41" font-size="30" text-anchor="middle">'+(pictures[i===17?10:i]??'💬')+'</text></svg>'
