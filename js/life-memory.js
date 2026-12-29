// Integer local dates avoid DST jumps, including sessions spanning midnight.
export function localDay(d=new Date()){
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
export function grade(r){
 return r.value===2?'再试':r.seen?'看后重说':r.hint?'半句提示':r.value===1?'换了说法':r.guide?'读图后说出':r.translated?'情境提示':'独立说出'
}
export function record(old,r,day){
 const direct=r.value===0&&!r.hint&&!r.guide&&!r.seen&&!r.translated
 const row=old||{}
 // A retry cannot shorten the time to mastery or hide a difficult first attempt.
 const first=row.day!==day
 const streak=first?(direct?(row.streak||0)+1:0):row.streak
 const due=first?day+[1,1,3,7,14,30][Math.min(streak,5)]:row.due
 return {day,due,streak,attempts:(row.attempts||0)+1,days:(row.days||0)+Number(first),
  independent:(row.independent||0)+Number(first&&direct),last:grade(r),
  first:first?grade(r):row.first,guide:(row.guide||0)+Number(r.guide),
  hint:(row.hint||0)+Number(r.hint),seen:(row.seen||0)+Number(r.seen),
  other:(row.other||0)+Number(r.value===1)}
}
export function queue(history,ids,day){
 return ids.filter(id=>history[id]?.due<=day).sort((a,b)=>
  history[a].due-history[b].due||history[a].streak-history[b].streak)
}
