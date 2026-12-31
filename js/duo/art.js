// Every drawing is a pure function of the current line's playback position.
export const ink='#143c45', teal='#147269', coral='#d64839', gold='#ffd17e', mint='#a5ead1', paper='#fff8e9'
export const range=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)))
export const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
export const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export const path=(d,c,w=0)=>`<path d="${d}" fill="${w?'none':c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`
export const text=(x,y,s,n=24,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${n}" font-weight="700" font-family="system-ui,sans-serif">${s}</text>`
export const group=(x,y,body,opacity=1,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">${body}</g>`
export const bg=c=>box(0,0,480,300,c)
export const tick=(x,y)=>dot(x,y,18,teal)+path(`M${x-9} ${y}l6 6 12-14`,paper,4)
