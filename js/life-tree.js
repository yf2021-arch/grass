import {lifeLines,plainLine,treeLabLines} from './essence-lessons.js?v=1.54.0'
// Child counts always come from the data, including collapsed branches.
export const treeScenes=[
 {
  id:'tips',where:'ツリー図 · 01',topic:'葉ノード',reading:'はノード・リーフノード',
  en:'Why does F get a leaf even though it sits higher than D and E?',
  zh:'F 比 D 和 E 高一层。为什么它也长出了一片叶子？',
  description:'A 下有 B、C 和 F。B 下有 D 和 E，C 下有 G。D、E、G 和高一层的 F 都长出叶片。',
  hint:'「子を持たないノードを…」',
  note:'沿每一条路径往下看，走到没有子节点的地方就是叶子。各条路径可以长短不同。「葉」单独读作「は」。',
  contrast:'说「末端のノード」也很直观。「最下層のノード」只指最深那一层，在这张图里会漏掉 F。'
 },
 {
  id:'innerNode',where:'ツリー図 · 02',topic:'内部ノード',reading:'ないぶノード',
  en:'C has only one child. Does it belong with B or with the leaves?',
  zh:'B 有两个孩子，C 只有一个。看图说明它们为什么属于同一类。',
  description:'A、B 和 C 被圈出。A 下有三条线，B 下两条，C 下面只连着一个 G。它们都有直接子节点。',
  hint:'「子ノードを一つでも持つノードを…」',
  note:'这组按有无孩子分类。有一个就算内部节点。有孩子的根节点 A 也属于这一类。「親ノード」则从它与某个孩子的关系来说。',
  contrast:'同一个 C 既是 A 的子节点，又是 G 的父节点。只想说“有下级的组织”时，用「下位組織を持つ組織」就很清楚。'
 },
 {
  id:'treeEdge',where:'ツリー図 · 03',topic:'枝・辺',reading:'えだ・へん・エッジ',
  en:'Describe the highlighted line between B and D. What are its endpoints?',
  zh:'同事指着 B 和 D 中间的线。用日语说出这条线和两端的关系。',
  description:'B 和 D 是两个圆点。一点亮光从 B 沿曲线移到 D，最后只有这段连线加粗变色。',
  hint:'「BとDを結ぶ線を…」',
  note:'图里的圆点叫「ノード」或「節点」。连接两个节点的线叫「枝」「辺」或「エッジ」。听到“树枝”时，先看对方在指点还是指线。',
  contrast:'描述具体关系更简单。主语选 D，就往上一层找它的父节点 B。'
 },
 {
  id:'forkNode',where:'ツリー図 · 04',topic:'枝分かれする',reading:'えだわかれする',
  en:'Trace the path from B. Where does it split and where do the paths lead?',
  zh:'从 B 出发，路径怎么分开？顺便说明旁边的 C 为什么不一样。',
  description:'两道亮光同时从 B 出发，一路向左到 D，另一路向右到 E。旁边的 C 只有一条路到 G。',
  hint:'「Bのところで、二つに…」',
  note:'「枝分かれする」强调一条路径分成几条。「分岐点」指发生分叉的位置。C 有一个孩子，属于内部节点，但在 C 这里没有分叉。',
  contrast:'用「直下」限定只看紧挨着的下一层。想说所有后代时可以说「子孫ノード」。'
 },
 {
  id:'treeRoot',where:'ツリー図 · 05',topic:'根・ルートノード',reading:'ね・ルートノード',
  en:'Follow the path from E up to the node with no parent.',
  zh:'从 E 沿着父节点往回找。走到哪儿就到头了？',
  description:'小光点从 E 上行经过 B，最后停在没有父节点的 A。沿途两条边被点亮。',
  hint:'「親を持たないAが…」',
  note:'没有父节点的是根。「ルート」在这里是英语 root。图中 A 同时有子节点，所以它也是内部节点。',
  contrast:'汇报查找过程时可以用你熟悉的「たどる」或「さかのぼる」。如果整棵树只有 A 一个点，它就同时是根和叶子。'
 },
 {
  id:'foldNode',where:'ツリー表示 · 06',topic:'折りたたむ',reading:'おりたたむ',
  en:'The children disappeared when B was collapsed. Were they deleted?',
  zh:'把树收起来后，B 下面看不到 D 和 E 了。向同事说明数据有没有变。',
  description:'展开时 B 下有 D 和 E。折叠后箭头转向右，画面只剩 B，旁边的数据栏仍列着 D 和 E。',
  hint:'「Bを折りたたんでも、…」',
  note:'「折りたたむ」是收起，「展開する」是展开。屏幕上暂时看不到孩子，不代表数据里没有孩子。懒加载时还要确认数据是否已取得。',
  contrast:'规格讨论中可以追问「子ノードがない場合だけ、選択できる想定ですか」。把决定可选性的条件说出来，比只报术语更清楚。'
 }
]
export const treePairs=[
 {ids:['tips','innerNode'],title:'看高度，还是看孩子？',labels:['子なしの F','子が一つの C'],text:'F 和 C 在同一层。F 没有孩子，是叶子。C 下接 G，是内部节点。'},
 {ids:['treeEdge','forkNode'],title:'手指停在连线上，还是分叉的点上？',labels:['B と D を結ぶ枝','B で枝分かれする'],text:'线是「枝」。在 B 点分出两条路径，可以说「ここが分岐点です」。'},
 {ids:['treeRoot','foldNode'],title:'没有父节点，还是只是把孩子藏起来了？',labels:['親を持たない A','折りたたんだ B'],text:'根看有没有父节点，叶看有没有子节点。展开和收起都不改变这些关系。'}
]
export const treeCases=[
 ['展开 B','DE',false,plainLine(lifeLines.forkNode[1]),'B 有两个孩子，是内部节点，也是分叉点。'],
 ['折叠 B','DE',true,plainLine(lifeLines.foldNode[0]),'数据里 D 和 E 都还在。折叠只改变可见性。'],
 ['只留 D','D',false,treeLabLines[0],'只有一条向下的线。B 仍是内部节点，路径不再分叉。'],
 ['移除 D、E','',false,treeLabLines[1],'这次数据变了。对比折叠那一幕，B 下面确实没有孩子了。'],
 ['仅剩 A','',false,treeLabLines[2],'既没有父节点，也没有子节点。这两种身份可以同时成立。',true]
]
export function treeState(index){
 const [label,children,folded,ja,reason,solo=false]=treeCases[index]
 return {label,children,folded,visible:folded?'':children,ja,reason,node:solo?'A':'B',solo}
}

export function treeExperiment(index){
 const {children,folded,visible,ja,reason,node,solo}=treeState(index)
 const n=(x,y,name,active=false)=>`<circle cx="${x}" cy="${y}" r="21" fill="${active?'#166351':'#fdf9ea'}"/><text text-anchor="middle" x="${x}" y="${y+7}" font-size="21" font-weight="700" fill="${active?'white':'#193e46'}">${name}</text>`
 const lines=Array.from(visible,(child,i)=>{
  const x=visible.length===1?106:52+108*i
  return `<path d="M106 88 C106 125 ${x} 111 ${x} 156" stroke="#638d83" fill="none" stroke-width="4"/>`+n(x,156,child)
 }).join('')
 return `<svg viewBox="0 0 380 190" width="100%" role="img" aria-label="${node} 有 ${children.length} 个子节点，显示 ${visible.length} 个">
 <rect width="380" height="190" rx="16" fill="#e2ece1"/>
 ${solo?n(106,91,'A',true):'<path d="M106 25V92" stroke="#638d83" stroke-width="4"/>'+lines+n(106,27,'A')+n(106,90,'B',true)}
 ${folded?'<path d="M67 81l12 9-12 9Z" fill="#c65330"/>':''}
 <rect x="209" y="18" width="155" height="154" rx="14" fill="#193e46"/>
 <g fill="white" text-anchor="middle" font-size="18"><text x="287" y="52">${node} 的直接下级</text>
 <text x="287" y="96">画面　${visible.length} 个</text><text x="287" y="135" fill="#ffd182">数据　${children.length} 个</text></g></svg>
 <details><summary>先判断 ${node} 的身份，再看日语</summary><p class="jp" lang="ja">${ja}</p><p class="explain">${reason}</p>
 <button class="quiet" data-listen>▶ Listen</button><span class="muted" role="status"></span></details>`
}
