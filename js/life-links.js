// Only the first term is the recall target. Related terms never earn transfer credit.
// [headword, concept, other card spellings or related words, optional SPEAK prompts]
export const routes={}
function route(ids,word,star,near='',speak=''){
 for(const id of ids.split(' '))routes[id]={word,star,near:near?near.split(' '):[],speak:speak?speak.split(' '):[]}
}
const path='移動・経路', change='状態変化', qty='数量・程度', tree='構造・役割', time='時間・順序', select='選別',edge='境界・基準',act='操作・実行'
route('lawnLap','周りを歩く',path,'周り 一周する 遠回りする')
route('lostInKiss','周りが見えない','感覚・印象','周り 夢中になる 人目を気にする')
route('secondLap','遠回りする',path,'遠回り 迂回する 一周する')
route('rail','渡る','通り道','通る くぐる')
route('arch','くぐる',path,'通る 渡る')
route('data','該当する',select,'条件を満たす 満たす 絞り込み 絞り込む 対象になる','dbms-23 dbms-24')
route('permit','該当する',edge,'対象になる 条件を満たす')
route('filter','絞り込む',select,'絞り込み 該当する','dk-14 dbms-23')
route('runners','追いつく',path,'追いつかない 追い越す')
route('listen','追いつく','理解・推論','追いつかない 聞き取る')
route('backlog','追いつく','流れの停滞','追いつかない 滞る')
route('incident clay','〜を通じて','途中の段階','通じて を通して 経る')
route('creek','遡る',path,'逆らう たどる')
route('relay','〜を通して','仲介','通す を通して伝える')
route('gateway','経由で','途中の段階','経由 取得する')
route('approval','申請が通る','テストの成否','通る 申請を通す・申請が通る')
route('stems','束ねる','集約','まとめる')
route('shift','ずれる','位置・配置','ずらす')
route('handover','引き継ぐ','移転・継承','継ぐ')
route('isolate','切り分ける','分離・区別','切り分け 見直す','dbms-13')
route('replace','差し替える',act,'置き換える')
route('each','その都度','反復','たびに')
route('overflow','溢れる',edge,'あふれる こぼす')
route('parking','はみ出す',edge,'超える')
route('leak','漏れる',change,'漏れ')
route('tilt','偏る',qty,'偏り')
route('spill','こぼす',change,'こぼれる')
route('collapse','崩れる',change,'崩す')
route('crossing webcam','横切る',path,'通る')
route('detour reroute','迂回する',path,'迂回')
route('regatta sales','追い越す',path,'追いつく')
route('passing mismatch','すれ違う','つながり','すれ違い')
route('retreat forgotten','引き返す',path,'戻る')
route('fixture','〜とする','条件・前提','〜とします 〜を前提に')
route('locked','〜であれば','条件・前提','〜を前提に')
route('expected','期待結果','結果・影響','想定 〜はず')
route('inference','〜んじゃないでしょうか','可能性・予測','〜はず 見直す','dbms-29')
route('observed','実際には','対比・並存','実際 期待結果','dk-13')
route('request','要望','伝達・対話','要望がある')
route('carton','空っぽ','状態の持続','空')
route('unfilled','未入力','条件・前提','空欄 空')
route('spaces','空文字列','分離・区別','空白 空')
route('property','ヌル','印の有無','null 未定義')
route('falsy','〜まで含まれる','判断の可否','見なす')
route('column','ヌル',select,'null 空欄','dbms-23')
route('ducklings threeHits','〜とも',qty,'とも')
route('cafeChoice csvChoice','それとも',select,'あるいは')
route('biscuits chunks','〜ずつ',qty,'ずつ')
route('postboxes dispatch','それぞれ','分離・区別','該当する')
route('angler noHits','一〜も〜ない',qty,'一件も〜ない')
route('blooms twoErrors','〜のうち',qty,'そのうち')
route('borderLake orderJoin wideHeading','またがる',edge,'跨る にまたがる またぐ','dk-02')
route('monthEnd acrossDepts','またぐ',edge,'またがる 跨ぐ')
route('manyDepts','複数選択',select,'複数 またがる','dbms-10')
route('tips','葉ノード',tree,'葉 枝 リーフノード 末端','dbms-05')
route('innerNode','内部ノード',tree,'親ノード 枝','dbms-04')
route('treeEdge','枝',tree,'辺 エッジ 枝分かれする','dbms-06')
route('forkNode riverFork','枝分かれする',tree,'枝 分岐する 分岐')
route('treeRoot','ルートノード',tree,'根 根ノード 枝','dbms-07')
route('foldNode','折りたたむ',act,'折り畳む 展開する 枝','dbms-05')
route('pupHere waterReturn checkReturn','〜てくる',path,'取ってくる 確認してくる')
route('pupAway waterOnward','〜ていく',path,'持っていく')
route('riseToNow causeAppears','〜てくる',change,'見えてくる')
route('riseAhead checkInOrder','〜ていく',time,'確認していく','dbms-17')
route('chillTea checkBefore','〜ておく',time,'確認しておく','rm-02')
route('airWindow','〜ておく','状態の持続','開けておく')
route('statusRoute','分岐する','条件への対応','分岐 枝分かれする 枝')
route('traceUp traceDown','たどる',tree,'辿る 遡る 枝','dbms-08 dbms-04')
route('spinOff','派生する','つながり','派生 枝')
route('prune','切り落とす','分離・区別','枝 剪定する')
// Use the scene as a hint only for the meaning being practised.
export const suggestedStars={'見直す':'反復','該当する':'選別','枝':'構造・役割','展開する':'操作・実行','折りたたむ':'操作・実行'}
const conditions=['条件で絞り込む','条件に該当する','条件を満たす','対象になる']
export const intentions={data:conditions,filter:conditions,permit:conditions}
export const key=t=>String(t||'').normalize('NFKC').replace(/[〜~\s]/g,'').toLowerCase()
export function scenesForTerm(t){
 const word=key(t)
 return Object.keys(routes).filter(id=>[routes[id].word,...routes[id].near].some(s=>key(s)===word))
  .sort((a,b)=>Number(key(routes[b].word)===word)-Number(key(routes[a].word)===word))
}
export function sceneLink(id){return './life.html?scene='+id}
export function conceptLink(star){return './essence.html#concept='+encodeURIComponent(star)}
export const cardLink=id=>'./index.html?from=life#/card/'+encodeURIComponent(id)
export function practiceLinks(ids, label){
 const group=document.createElement('div')
 group.className='pictureLinks'
 for(const id of ids){
  const a=document.createElement('a')
  a.href=sceneLink(id)
  a.textContent=label(id)
  group.append(a)
 }
 return group
}
export function cardIndex(cards){
 const words=new Map(),families=new Map(),unmapped=[],concepts=new Set()
 for(const card of cards){
  const t=key(card.表現)
  if(!words.has(t))words.set(t,[])
  words.get(t).push(card)
  const tags=String(card.関連タグ||'').split(/[,、;；]/).map(x=>x.trim().replace('：',':'))
  const names=new Set(tags.filter(x=>/^家族:.+/.test(x)).map(x=>x.slice(3).trim()))
  if(!names.size){
   try{const f=JSON.parse(card.イメージ図||'{}')?.family
    if(typeof f==='string'&&f.trim())names.add(f.trim())}catch{}
  }
  for(const name of names){
   if(!families.has(name))families.set(name,[])
   families.get(name).push(card)
  }
  const stars=tags.filter(x=>/^概念:.+/.test(x))
  for(const star of stars)concepts.add(star.slice(3).trim())
  if(!stars.length&&!['en','英語'].includes(card.言語)&&!tags.includes('英語')&&/[ぁ-ヿ一-龯]/.test(t))unmapped.push(card)
 }
 const singles=[...families].filter(([,rows])=>rows.length===1)
 const missing=[...new Set(Object.values(routes).map(x=>x.word))].filter(w=>!words.has(key(w)))
 const duplicates=[...words].filter(([k,v])=>k&&v.length>1)
 return {words,unmapped,families,singles,missing,duplicates,concepts}
}
