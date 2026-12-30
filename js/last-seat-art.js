const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const svg=(h,label,body)=>'<svg class="scene" viewBox="0 0 480 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>'

// Ground coordinates in the overhead view. The footpath stays on the left
// bank. The bridge deck is drawn over the walker and under the train.
export const pathX=129,railY=130
export const crossing=[
 {train:516,walker:229},
 {train:429,walker:185},
 {train:pathX,walker:railY},
 {train:-55,walker:35}
]
function tree(x,y,r){
 return `<g transform="translate(${x} ${y})"><circle cx="4" cy="7" r="${r}" fill="#172e2f" opacity=".12"/>
 <circle r="${r}" fill="#48856b"/><circle cx="-4" cy="-3" r="${r*.77}" fill="#79a477"/>
 <circle cx="-5" cy="-5" r="${r*.42}" fill="#a2bf82"/></g>`
}
export function bridge(){
 const water=repeat(23,i=>`<path d="M${224+(i*73)%158} ${i*11-5}q-4 9 0 18" fill="none" stroke="#ebfffb" stroke-width="${1+i%2}" opacity=".48"/>`)
 const trees=[[30,19,19],[55,40,13],[30,63,17],[75,9,15],[14,225,22],[53,213,16],[65,238,20],[458,32,17],[482,66,22],[469,227,18],[457,200,13]]
 const cars=repeat(3,i=>`<g transform="translate(${i*65} 0)">
 <rect x="-95" y="-15" width="63" height="30" rx="${i===0?8:4}" class="coach"/>
 <rect x="-94" y="-11" width="60" height="4" rx="2" class="trainBand"/>
 <rect x="-94" y="7" width="60" height="4" rx="2" class="trainBand"/>
 <rect x="-82" y="-5" width="36" height="10" rx="3" fill="#aebcba"/>
 <path d="M-77 -4v8m6 -8v8m6 -8v8m6 -8v8m6 -8v8" stroke="#829b9d"/>
 </g>`)
 return svg(260,'Overhead view. The train travels left across the river. The walker heads up the near bank, under the railway.',`
 <rect width="480" height="260" class="bank"/>
 <path d="M0 0H72L47 260H0Z" class="sky"/>
 <path d="M203 0Q216 68 202 146L195 260H428Q400 110 423 0Z" fill="#88ae9f"/>
 <path d="M212 0Q224 68 211 146L204 260H419Q391 110 414 0Z" class="water"/>
 ${water}
 <path d="M175 0V260M447 0V260" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>
 <rect x="110" width="38" height="260" class="trail"/>
 <path d="M129 247V12m-7 10 7-10 7 10" class="walkLine"/>
 ${trees.map(a=>tree(...a)).join('')}
 <g class="travel walker" style="transform:translate(129px,229px)">
 <path d="M-4 -5v-9M4 4v9" stroke="#233e43" stroke-width="6" stroke-linecap="round"/>
 <rect x="-14" y="-7" width="28" height="15" rx="7" class="coat"/>
 <circle cy="-4" r="8" fill="#243d40"/><path d="M-6 -7Q0 -16 6 -7" fill="#ffca8e"/>
 <rect x="-7" y="2" width="14" height="9" rx="3" fill="#984525"/>
 </g>
 <path d="M0 144H480V166H0Z" fill="#142e38" opacity=".19"/>
 <rect y="104" width="480" height="52" class="steel"/>
 <path d="M0 108H480M0 152H480" stroke="#a8c6c2" stroke-width="4"/>
 ${repeat(48,i=>`<path d="M${i*10} 114v32" stroke="#829c9f" stroke-width="4"/>`)}
 <path d="M0 120H480M0 140H480" stroke="#dbded7" stroke-width="3"/>
 <g class="travel train" style="transform:translate(516px,130px)">
 ${cars}
 <path d="M-90 -8Q-94 0 -90 8" stroke="#285360" stroke-width="4" fill="none"/>
 </g>
 <g transform="translate(129 130)"><circle class="marker" opacity="0" r="23" stroke-dasharray="4 4" stroke-width="3" stroke="#ff9d45" fill="none"/></g>
 <path d="M310 88H227l10 -7m-10 7 10 7" fill="none" stroke="currentColor" stroke-width="2"/>
 <text x="278" y="74">Train</text><text x="55" y="187">Walker</text>
 <path d="M58 195H100" stroke="currentColor" stroke-width="1.5"/>
 `)
}
export function position(art,k){
 const point=crossing[k]
 art.querySelector('.train').style.transform='translate('+point.train+'px,'+railY+'px)'
 art.querySelector('.walker').style.transform='translate('+pathX+'px,'+point.walker+'px)'
 art.querySelector('.marker').setAttribute('opacity',k===2?'1':'0')
}
export function seat(open,status){
 const chairs=repeat(5,i=>{
  const x=37+i*88
  return `<g transform="translate(${x} 58)">
   <rect class="${i===2?(open?'shade':'hot'):'dark'}" opacity="${i===2?1:.19}" width="54" height="52" rx="12"/>
   <rect class="light" x="5" y="32" width="44" height="5" rx="2" opacity=".7"/>
   <path class="rail" d="M7 51v8m40 -8v8"/>
   ${i===2?'<text x="27" y="25" style="fill:var(--paper)">03</text>':''}</g>`
 })
 const windows=repeat(5,i=>'<rect class="light" x="'+(30+i*88)+'" y="12" width="68" height="33" rx="7"/>')
 const left=open?'1 seat left':'Full'
 return svg(172,left+' · '+status,'<rect class="sky" width="480" height="172"/>'+windows+chairs+'<text x="90" y="151">'+left+'</text><text class="signal" x="325" y="151">'+status+'</text>')
}
