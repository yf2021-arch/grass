import {fourth} from './fourth.js'
import {third} from './third.js'
import {second} from './second.js'
import {drawings,gradients} from '../life-scenes.js'
import {bridge} from '../last-seat-art.js'
import {starArt} from '../essence-stars.js?v=1.52.0'
import {rehearsalArt} from '../essence-rehearse.js?v=1.41.0'
const sketches={...second,...third,...fourth}
const frame=(w,h,body)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'
const clamp=n=>Math.max(0,Math.min(1,n))
const river=bridge().split('<path d="M310 88')[0]+'</svg>'
function crossing(t){
 const train=578-704*clamp((t-.31)/.56)
 const walker=232-207*clamp((t-.22)/.78)
 return river.replace('516px',train+'px').replace('229px',walker+'px')
  .replace('opacity="0" r="23"','opacity="'+clamp(1-Math.abs(t-.61)*7)+'" r="23"')
}
const parked=drawings.parking(1).split('<g transform="translate(0 0)"')[0]
export function picture(key,t){
 if(Object.hasOwn(sketches,key))return frame(480,300,sketches[key](t))
 if(key==='cross')return crossing(t)
 if(key==='correct'){
  const inwards=clamp((t-.22)/.73)
  return frame(480,300,parked.replace('translate(288 151)','translate('+(288-48*inwards)+' '+(151+59*Math.sin(t*Math.PI))+')')+
   '<path d="M369 141l12 12 25-32" fill="none" stroke="#9cf3d2" stroke-width="8" stroke-linecap="round" opacity="'+clamp((t-.84)/.16)+'"/>')
 }
 if(key==='check'||key==='back')return frame(720,395,starArt(3,t,key==='back','#226752').replace('After returning','戻った後'))
 if(key==='trace'||key==='coffee')return frame(360,190,rehearsalArt(key,t))
 return frame(480,300,'<defs>'+gradients+'</defs>'+drawings[key](t))
}
