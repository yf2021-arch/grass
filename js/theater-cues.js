// The local pack has no word timestamps. Estimate phrase lengths, favoring
// audible pauses for diary cuts and speech boundary events when provided.
const segmenter=globalThis.Intl?.Segmenter && new Intl.Segmenter('ja',{granularity:'word'})
const punctuation=/^[、。！？…「」『』（）\s]+$/
const particle=/^(は|を|も|や|が|に|の|で|へ|から|まで|ね|よ|と|には|では|って)$/
const suffix=/^(を|は|が|の|に|で|へ|や|から|まで|も|と|です|ます|た|て|よ|ね|ん|し|した|して|だった|だ|か|けど|いる|あっ|ない|なる|てい|ら|れ|さ|って|なか|っ|ま|せん|られ|れる|り|る)$/
export function phrases(marked){
 const out=[]
 function split(text){
  const parts=segmenter?Array.from(segmenter.segment(text),x=>x.segment):Array.from(text)
  let part='',prev=''
  for(const word of parts){
   if(part && !punctuation.test(word) && (
    /[、。！？…]$/.test(part) ||
    (part.length>=2 && particle.test(prev) && !suffix.test(word)) ||
    (part.length>=3 && /[一-龯ァ-ヶ]/.test(word) && word.length>1) ||
    (part.length+word.length>8 && part.length>=4))){
    out.push(part)
    part=''
   }
   part+=word
   prev=word
  }
  if(part)out.push(part)
 }
 // Brackets in the original examples delimit the expression being taught.
 for(const [i,text] of marked.trim().split(/[【】]/).entries()){
  if(!text)continue
  if(i%2&&text.length<=8)out.push(text)
  else if(out.length&&/^[。、！？…ねよったですますかん]+$/.test(text)&&text.length<=4)out[out.length-1]+=text
  else split(text)
 }
 return out.reduce((a,word)=>{
  if(a.length&&/(^\s*[、。！？…」』]+$)|(^か。$)/.test(word))a[a.length-1]+=word
  else a.push(word)
  return a
 },[])
}
export const weight=text=>Array.from(text).reduce((n,c)=>n+(
 /[一-龯々]/.test(c)?1.85:/[。！？]/.test(c)?3:/[、…]/.test(c)?1.65:/[\sゃゅょ「」]/.test(c)?.2:1),0)
export function cuts(texts,pauses=[]){
 const weights=texts.map(weight),sum=weights.reduce((a,b)=>a+b,0)
 let pos=0
 const edges=[0]
 for(let i=0;i<texts.length-1;i++){
  pos+=weights[i]
  const goal=pos/sum
  let distance=Math.min(.055,.45*Math.min(weights[i],weights[i+1])/sum)
  let best=goal
  for(const point of pauses){
   if(Math.abs(point-goal)<distance){
    best=point
    distance=Math.abs(point-goal)
   }
  }
  edges.push(best)
 }
 return [...edges,1]
}
export function quietPoints(samples,rate){
 const hop=Math.max(1,Math.floor(rate/50)),out=[]
 let start=0
 for(let i=0;i<samples.length;i+=hop){
  let sum=0
  for(let j=i;j<Math.min(samples.length,i+hop);j++)sum+=samples[j]**2
  if(sum/hop>.000025){
   if(start && i-start>=rate*.18)out.push((start+i)/2/samples.length)
   start=i+hop
  }
 }
 return out
}
