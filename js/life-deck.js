import {walkScenes} from './life-walk.js'
import {branchScenes} from './life-branches.js'
import {directionDay,directionWork} from './life-direction.js'
import {dayScenes,countWorkScenes,spanScenes} from './life-count.js'
import {treeScenes} from './life-tree.js'
import {newScenes, moreScenes, physicalScenes, motionScenes, transferScenes} from './life-new.js'
import {reviewScenes,emptyScenes} from './life-review.js'
const original = [
 {
  id: "rail",
  where: "川沿い · 16:42",
  en: "What do you see from the riverbank?",
  zh: "朋友在电话那头，告诉他你眼前的一幕。",
  description: "河边，一列电车正在铁桥上行驶。",
  hint: "先从「電車が鉄橋を…」说起。",
  reading: "わたる",
  note: "想说从河的一边到另一边，用「渡る」。这里的「渡ってる」是口语。",
  contrast: "关注列车经过的地方，可以用「通る」。两句都能描述这幅画。",
  topic: "渡る・通る"
 },
 {
  id: "data",
  where: "設計レビュー · 10:15",
  en: "A colleague expects 100 rows. Explain why you only process seven.",
  zh: "同事以为要处理 100 条。告诉他为什么只处理 7 条。",
  description: "按日期和部门从一百条记录里选出七条。",
  hint: "以「今回処理するのは…」开头，说明这七条有什么共同点。",
  reading: "がいとうする",
  note: "说清哪些记录属于处理对象。也可以把「条件に該当するものだけ」整块记住。",
  contrast: "换个角度，强调满足要求的只有七条。说「条件に合う」也很自然。",
  topic: "該当する"
 },
 {
  id: "listen",
  where: "打ち合わせ · 14:20",
  en: "You’re the listener on the right. Tell your colleague what you can hear and what takes longer.",
  zh: "你是右边的听者。告诉左边的同事，你听得怎么样，难在哪里。",
  description: "左边的同事在说话。右边是你。你听到了全部内容，却只来得及理解一半。",
  hint: "从「聞き取れてはいるんですが、理解が…」接下去。",
  reading: "おいつかない",
  note: "前半句先让对方知道你听得清，后半句解释为什么需要慢一点。",
  contrast: "也能这样说。想请对方放慢语速，再加一句「もう少しゆっくり話していただけますか」。",
  topic: "追いつかない"
 },
 {
  id: "incident",
  where: "振り返り · 17:30",
  en: "Same failure, two investigations. What did you learn?",
  zh: "同样一次处理失败，两种排查结果。你从中体会到了什么？",
  description: "左边没有日志，没查到原因。右边查了日志，发现 ID 重复。灯泡代表你从对照中得到的体会。",
  hint: "用「今回の障害対応…」开头，以「大切さを実感しました」收尾。",
  reading: "をつうじて",
  note: "把处理故障的经历和自己的体会连接起来。「を通して」也自然。",
  contrast: "如果你先想说为什么查得出原因，这句很合适。再补上第一句，就从事件说到了体会。",
  topic: "を通じて"
 },
 {
  id: "permit",
  where: "社内の相談 · 09:10",
  en: "Who gets the travel allowance? Explain why B is included.",
  zh: "谁能领交通补贴？说明为什么 B 也可以。",
  description: "交通补贴要求至少五公里。A、B、C 的通勤距离分别是二、五、八公里。",
  hint: "先说「5キロ以上なので…」，再说谁属于补贴对象。",
  reading: "がいとうする",
  note: "同样的表达可以筛选记录，也可以判断哪些人符合条件。两个场景都要说清谁在范围内。",
  contrast: "「以上」包含临界值。口头回答时，「Bさんも対象です」就很直接。",
  topic: "該当する・対象になる"
 },
 {
  id: "creek",
  where: "渓流 · 07:25",
  en: "Watch the leaves and the salmon. Which way is each going?",
  zh: "看看落叶和鲑鱼，它们各往哪边走？",
  description: "水和落叶向右流，鲑鱼向左游，越过溪中的小落差。",
  hint: "从「落ち葉は流されているのに、サケは…」接下去。",
  reading: "さかのぼる",
  note: "「遡る」把方向说清楚了。你也可以说「上流に向かって泳いでいます」。",
  contrast: "想强调鱼在对抗水流，可以用「流れに逆らって」。",
  topic: "遡る・逆らう"
 },
]

export const packs=[original,newScenes,moreScenes,physicalScenes,motionScenes,transferScenes,reviewScenes,emptyScenes,dayScenes,countWorkScenes,spanScenes,treeScenes,directionDay,directionWork,branchScenes,walkScenes]
export const scenes=packs.flat()
export const groups=packs.map(items=>items.map(item=>item.id))
export const choices=groups.map((_,i)=>[String(i+1),String(i+1).padStart(2,'0')])
choices.push(['mix','混练 6 幕'],['all','全部 '+scenes.length])
export function shuffled(ids,random=Math.random){
 const items=ids.slice()
 for(let i=items.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1))
  ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}
