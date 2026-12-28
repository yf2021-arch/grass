// Fictional, balanced three-level trees. Child IDs are unique across both divisions.
export const nodes = [
 ['東日本事業部','営業本部','技術本部','法人部','販売部','開発部','品質部'],
 ['西日本事業部','企画本部','管理本部','戦略部','広報部','人事部','経理部']
].flatMap((names, group) => names.map((name, i) => ({
 id: 'AB'[group] + ['', '1','2','11','12','21','22'][i],
 name, parent: i ? 'AB'[group] + (i<3 ? '' : i<5 ? '1' : '2') : ''
})))
export const byId = id => nodes.find(n => n.id === id)
export const children = id => nodes.filter(n => n.parent === id)
export function path(id) {
 const n = byId(id)
 return n ? [...path(n.parent), n] : []
}
export function scope(id, mode) {
 const n = byId(id)
 if (!n) return []
 const direct = children(id)
 switch (mode) {
  case 'single': return [n]
  case 'direct': return direct
  case 'desc': return direct.flatMap(child => scope(child.id, 'all'))
  case 'all': return [n, ...scope(id, 'desc')]
  case 'up': return path(id).slice(0,-1)
  default: return []
 }
}
export function compare(picks, expected) {
 const ids = new Set(expected.map(n => n.id))
 return { missing: expected.filter(n => !picks.has(n.id)), extra: [...picks].filter(id => !ids.has(id)).map(byId) }
}
export const quizzes = [
 ['A','direct','東日本事業部の直下にある組織だけを選んでください。','直下は一つ下の階層だけです。'],
 ['B','desc','西日本事業部の配下にある組織をすべて選んでください。事業部自体は除きます。','本部から部までたどります。起点は含めません。'],
 ['A','all','東日本事業部自体と、その配下の全組織を選んでください。','「自体」があるので起点も含みます。'],
 ['B2','single','管理本部を「単独」で指定した場合の対象を選んでください。','「単独」では管理本部だけが対象です。'],
 ['A1','all','営業本部を起点に、本部自体とその下のすべての部を選んでください。','技術本部の枝には進みません。'],
 ['B11','up','戦略部から最上位まで遡って、上位組織だけを選んでください。','親を順にたどります。戦略部は含めません。'],
 ['A22','all','品質部を「全部」で指定したときの対象を選んでください。','品質部は末端です。配下がないので「単独」と同じ範囲です。']
]
