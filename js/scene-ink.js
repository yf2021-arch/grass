// Each drawing is a function of normalized time. t=1 is also the reduced-motion cue.
const ink='#203f48', teal='#19756b', sea='#86bfae', mint='#cde5da', paper='#fffdf4', red='#b64e32', gold='#efb454', pale='#d2ded9'
const ramp=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)))
const ease=(t,a,b)=>{const v=ramp(t,a,b);return v*v*(3-2*v)}
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const g=(body,x=0,y=0,r=0,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${r})" opacity="${opacity}">${body}</g>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const path=(d,c=ink,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`
const txt=(x,y,s,c=ink,size=14,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-family="monospace" font-weight="bold" fill="${c}">${s}</text>`
const check=(x,y,c=teal)=>g(path('M-6 0l4 5 9-11',c,3),x,y)
const sparks=(x,y)=>g(many(3,i=>g(path('M0 -8V-17',red,2),0,0,55*i-55)),x,y)
export { ink,teal,sea,mint,paper,red,gold,pale,ramp,ease,many,g,dot,rect,path,txt,check,sparks }
