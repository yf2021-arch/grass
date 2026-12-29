import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {record,queue,localDay,grade} from '../js/life-memory.js'
import {cardIndex,scenesForTerm,routes,cardLink,suggestedStars} from '../js/life-links.js'
import {scenes} from '../js/life-deck.js'
import {map} from '../js/essence-lessons.js'

const deck=scenes.map(s=>s.id)
const chunks=['chunks','dbms-meeting'].flatMap(name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url))).chunks)
assert.deepEqual(new Set(Object.keys(routes)),new Set(deck))
for(const [id,r] of Object.entries(routes)){
 assert(map.some(x=>x[0]===r.star),id)
 assert(scenesForTerm(r.word).includes(id))
 for(const ref of r.speak)assert(chunks.some(c=>c.id===ref),ref)
}
assert(Object.values(suggestedStars).every(star=>map.some(x=>x[0]===star)))
assert(scenesForTerm('～ておく').includes('checkBefore'))
assert(scenesForTerm('展開する').includes('foldNode'))
assert(scenesForTerm('枝').includes('prune'))
assert(!scenesForTerm('横展開').includes('foldNode'))
assert.equal(routes.data.word,routes.permit.word)
assert.notEqual(routes.filter.word,routes.data.word)
const cards=[
 {ID:'a',表現:'折りたたむ',関連タグ:'家族:開閉, 概念:操作・実行'},
 {ID:'b',表現:'展開する',関連タグ:'ツリー、家族：開閉, 概念：操作・実行'},
 {ID:'c',表現:'見直す',イメージ図:'{"family":"直す"}'},
 {ID:'d',表現:'a',関連タグ:'英語'},
 {ID:'e',表現:'A',イメージ図:'{'},
 {ID:'f',表現:'～とも',関連タグ:'概念:数量・程度'}]
const before=JSON.stringify(cards)
const audit=cardIndex(cards)
assert.equal(JSON.stringify(cards),before)
assert.equal(audit.concepts.size,2)
assert.deepEqual(audit.unmapped,[cards[2]])
assert.deepEqual(audit.singles.map(([name])=>name),['直す'])
assert.equal(audit.duplicates.length,1)
assert(!audit.missing.includes('〜とも')&&audit.missing.includes('該当する'))
assert.equal(cardLink('a/b#<x>'),'./index.html?from=life#/card/a%2Fb%23%3Cx%3E')
const d=localDay(new Date(2026,11,31,23,59))
assert.equal(d+1,localDay(new Date(2027,0,1,0,1)))
const hit={value:0,hint:false,seen:false,guide:false}
for(const partial of [{hint:true},{guide:true},{translated:true},{seen:true},{value:1},{value:2}]){
 const a=record(null,{...hit,...partial},d)
 assert.equal(a.independent,0)
 const retry=record(a,hit,d)
 assert.equal(retry.first,grade({...hit,...partial}))
 assert.equal(retry.independent,0)
 assert.equal(retry.attempts,2)
 assert.equal(retry.due,d+1)
}
let r=record(null,hit,d)
assert.equal(r.independent,1)
for(const interval of [3,7,14,30,30]){
 const next=record(r,hit,r.due)
 assert.equal(next.due,r.due+interval)
 r=next
}
const slip=record(r,{...hit,value:2},r.due)
assert.equal(slip.streak,0)
assert.equal(slip.due,slip.day+1)
const rows={data:record(null,hit,d),permit:record(null,{...hit,hint:true},d),other:{due:0}}
assert.deepEqual(queue(rows,deck,d),[])
assert.deepEqual(queue(rows,deck,d+1),['permit','data'])
console.log(deck.length,'scene routes,',new Set(Object.values(routes).map(r=>r.star)).size,'stars,',Object.values(routes).filter(x=>x.speak.length).length,'SPEAK links, card checks and calendar review pass')
