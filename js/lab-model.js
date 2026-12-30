import {labWords,labForm,labCases} from './essence-lessons.js?v=1.54.0'

export const roles={
 active:   ['能動'],
 direct:   ['受け身','ほめられたのは？','受け手','yellow'],
 passive:  ['受け身','撮られたのは？','被写体','yellow'],
 affected: ['受け身','影響を受けたのは？','影響','yellow'],
 cause:    ['使役','させたのは？','指示・許可','blue'],
 force:    ['使役受け身','指示を出したのは？','指示','blue'],
 help:     ['〜てもらう','助けを受けたのは？','受益','yellow'],
 allow:    ['〜させてもらう','許可を出したのは？','許可','blue'],
 favor:    ['〜てあげる','助けを受けたのは？','受益','yellow'],
 kind:     ['〜てくれる','助けを受けたのは？','受益','yellow']
}
export function questions(item){
 const second=roles[item.type][1]
 const tasks=[{prompt:item.verb+'のは？',correct:item.actor,role:'実行者'}]
 if(second)tasks.push({prompt:second,correct:1-item.actor,role:roles[item.type][2]})
 if(item.type==='allow')tasks.push({prompt:'機会をもらったのは？',correct:item.actor,role:'受益'})
 return tasks
}
export const flags=['want','negative','past','explain']
export function makeForm(index,bits){
 const word=labWords[index]
 if(!word[2])bits &= ~1
 const settings=Object.fromEntries(flags.map((flag,i)=>[flag,!!(bits&(1<<i))]))
 return {mode:'form',index,word,bits,key:'form-'+index+'-'+bits,settings,...labForm(word,settings)}
}
export const deck=labCases()
export const forms=labWords.flatMap((word,i)=>Array.from({length:16},(_,b)=>makeForm(i,b)).filter((x,b)=>x.bits===b))
export function choices(item,random=Math.random){
 const distractors=[2,4,1,8].filter(bit=>bit!==1||item.word[2])
 const wrong=distractors.map(bit=>makeForm(item.index,item.bits^bit))
 function shuffle(a){
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1))
   const tmp=a[i];a[i]=a[j];a[j]=tmp
  }
  return a
 }
 return shuffle([item,...shuffle(wrong).slice(0,2)])
}
export function splitChange(before,after){
 let at=0
 while(at<before.length&&before[at]===after[at])at++
 return [after.slice(0,at),after.slice(at)]
}
export function record(old,error,now=Date.now()){
 if(error)return {due:now,level:-1,error}
 if(old?.level>=0&&old.due>now)return old
 const level=Math.min(4,(old?.level??-1)+1)
 return {level,due:now+[1,3,7,14,30][level]*86400000}
}
