// A round is serializable so browser Back can restore it without any server or profile.
export function round(keys, random=Math.random) {
 const order=[...new Set(keys)]
 if(!order.length)throw new Error('A round needs at least one prompt')
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 return {order,index:0,again:[],shown:false}
}
export function current(r){return r.order[r.index]}
export function rate(r,retry){
 if(!r.shown || !current(r))return r
 return {...r,index:r.index+1,shown:false,again:retry?[...r.again,current(r)]:r.again}
}
