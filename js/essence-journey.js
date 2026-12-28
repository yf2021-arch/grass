// One landscape for 道のり. Derive every frame from u so scrubbing, Back and
// reduced motion all retain the important evidence, including at the last frame.
const range = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('')
const step = x => Math.max(0,Math.min(1,x))
const night = '#284849', jade = '#467572', clay = '#b55030', light = '#ffd683'
const disk = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const line = (d,color,width=3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
const text = (x,y,value) => `<text x="${x}" y="${y}" fill="${night}" font-family="Georgia,serif" font-size="26" text-anchor="middle">${value}</text>`

function train(x) {
 return `<g transform="translate(${x-82} 221)">
  <path d="M0 0H61Q74 0 82 22H0Z" fill="${clay}"/>
  <path d="M0 3H61Q69 3 73 12H0Z" fill="#fff7de"/>
  ${range(5,i=>`<rect x="${4+i*12}" y="5" width="8" height="7" rx="1" fill="${night}"/>`)}
  ${disk(12,23,4,night)+disk(65,23,4,night)+disk(75,17,2,light)}
 </g>`
}

function inn(lit) {
 return `<path fill="${jade}" d="M554 196H645V246H554Z"/>
 <path fill="${night}" d="M535 200Q553 196 575 174H622Q641 195 661 200L654 205H541Z"/>
 <g fill="#f4ebd3">${range(4,i=>`<rect x="${562+20*i}" y="211" width="14" height="32"/>`)}</g>
 <g opacity="${lit}">
  ${disk(600,222,108,'url(#journeyGlow)')}
  ${range(4,i=>`<rect x="${562+20*i}" y="211" width="14" height="32" fill="${light}"/>`)}
  ${line('M596 212V246M556 225H642',clay,2)}
 </g>`
}

function lantern(x,opacity) {
 return `<g transform="translate(${x} 92)" opacity="${opacity}">
  ${disk(0,0,76,'url(#journeyGlow)')}
  ${line('M0 -58V-30M0 30V49',night)}
  <rect x="-12" y="-38" width="24" height="76" rx="3" fill="${night}"/>
  <ellipse rx="26" ry="33" fill="${clay}"/>
  <ellipse rx="18" ry="32" fill="#ee884c"/>
  <ellipse rx="8" ry="31" fill="${light}"/>
  ${line('M-22 -16H22M-26 0H26M-22 16H22','#b55331',1.5)}
 </g>`
}

function seasons(u) {
 // Three completed arcs stay visible as a record of time, even with motion off.
 return range(3,i=>{
  const t=step(u*3-i), x=104+i*178
  return `<g opacity="${.17+.83*t}">
    ${line('M'+x+' 138q78 -160 156 0','#b78251',2)}
    ${text(x+78,111,'Year '+(i+1))}
   </g>` + (t>0 ? disk(x+156*t,138-320*t*(1-t),15,'#df8d44') : '')
 })
}

export function journeyArt(point,u) {
 const [time,cross,stages,arrive,again]=[0,1,2,3,4].map(n=>point===n)
 const last=step((u-.75)*4)
 // Dwell at two waypoints on the way to the inn.
 const run=stages ? .26*step(u*5)+.5*step(u*5-2)+.24*step(u*5-4) : u
 const x=159+395*run
 const ride=cross||stages||arrive
 const stop=(cx,t)=>`<g opacity="${.25+.75*step((u-t)*14)}">
   ${line('M'+cx+' 214v-42',night,3)}
   ${disk(cx,165,19,night)+disk(cx,165,10,light)}
 </g>`
 return `<defs>
 <clipPath id="journeyFrame"><rect x="14" y="9" width="692" height="366" rx="54"/></clipPath>
 <radialGradient id="journeyGlow"><stop stop-color="#ffd687"/><stop offset="1" stop-color="#ffd687" stop-opacity="0"/></radialGradient>
 <linearGradient id="journeySky" x2="0" y2="1"><stop stop-color="#dae8e6"/><stop offset="1" stop-color="#fdf4da"/></linearGradient>
 </defs>
 <g clip-path="url(#journeyFrame)">
 <rect width="720" height="395" fill="url(#journeySky)"/>
 ${time?seasons(u):again?'':disk(502,100,33,'#f2c686')}
 <path d="M0 186Q84 89 149 152C247 241 304 54 405 128S525 164 594 146Q662 117 720 173V295H0Z" fill="#b6cecb"/>
 <path d="M0 137Q82 206 157 189T313 215C419 241 416 134 521 192Q596 241 720 132V279H0Z" fill="#8dafaa"/>
 <path d="M0 263H720V395H0Z" fill="#c9dfdc"/>
 ${range(5,i=>line('M'+(62+127*i)+' '+(303+(i%3)*15)+'h73','#f9f4df',4))}
 <path d="M0 251H720V282Q574 295 450 274Q322 256 213 281Q87 304 0 270Z" fill="${jade}"/>
 ${line('M24 251H685',night,7)}
 ${inn(arrive?last:again?step((u-.58)*3):stages?last:0)}
 ${ride?train(x):''}
 <path d="M282 254V219Q289 202 318 197L340 162Q355 139 383 168L422 199Q452 210 450 254Z" fill="${cross?night:'#527f79'}"/>
 <path d="M285 254V226Q285 207 296 207Q307 207 307 226V254ZM425 254V226Q425 207 436 207Q447 207 447 226V254Z" fill="#213c40"/>
 ${cross?line('M248 236H'+Math.max(248,Math.min(463,x-36)),light,4):''}
 ${stages?stop(259,.18)+stop(460,.58)+stop(542,.95):''}
 ${arrive?`<g opacity="${last}">${lantern(598,1)}</g>`:''}
 ${again?lantern(122,1-.54*step(u*2))+lantern(598,step((u-.58)*3))+
  `<g opacity="${step(u*3)}">${text(360,87,'3 years')}${range(3,i=>disk(320+40*i,104,4,night))}</g>`:''}
 <path d="M0 309Q76 323 129 367Q235 342 352 374Q541 396 720 296V395H0Z" fill="#608784"/>
 <path d="M0 341Q170 397 270 379Q509 339 720 367V395H0Z" fill="${night}"/>
 </g>`
}
