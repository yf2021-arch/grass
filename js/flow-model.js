// One deterministic simulated second. No drops, no queue limit and no fractional work.
export function initial(){
 return {input:30,capacity:60,blocked:false,queue:0,elapsed:0,history:[0],hadQueue:false}
}
export function snapshot(s){
 const output=Math.min(s.queue+s.input,s.blocked?0:s.capacity)
 const delta=s.input-output
 const phase=s.blocked ? (s.input?'stopped':s.queue?'frozen':'closed')
  :delta>0?'growing':delta<0?'draining':s.queue?'held'
  :s.hadQueue?(s.input?'recovered':'cleared'):s.input?'steady':'idle'
 return {phase,output,delta,eta:delta<0?Math.ceil(s.queue/(s.capacity-s.input)):null}
}
export function tick(s){
 const {delta}=snapshot(s)
 const queue=s.queue+delta
 return {...s,queue,elapsed:s.elapsed+1,history:[...s.history.slice(-29),queue],hadQueue:s.hadQueue||queue>0}
}
// Five reproducible stopping points for spoken reports. Free play uses the same tick.
export const experiment=[
 {input:100,capacity:30,blocked:false,seconds:2},
 {blocked:true,seconds:1},
 {blocked:false,capacity:100,seconds:1},
 {capacity:150,seconds:1},
 {seconds:4}
]
export function checkpoint(index){
 let s=initial()
 for(const {seconds,...config} of experiment.slice(0,index+1)){
  Object.assign(s,config)
  for(let n=0;n<seconds;n++)s=tick(s)
 }
 return s
}
