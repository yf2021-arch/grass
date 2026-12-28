export const clusters=[
 ['偏','ずれ・隔たり','Deviation',['offset','detach','stray','conflict','diverge']],
 ['欠','欠け・不足','Missing',['chip','skip','leak','short','shortage']],
 ['継','受ける・継ぐ','Taking over',['receive','accept','inherit','handover','basis']],
 ['限','範囲・制限','Limits',['only','narrow','curb','contain','restrict']],
 ['結','つながり','Connections',['join','link','tangle','involved','associate']]
]
export const all=clusters.flatMap(g=>g[3])
export const starter=()=>clusters.map(group=>group[3][Math.floor(Math.random()*group[3].length)])
function cue(term,reading,prompt,transfer,note,concept,pair){
 return {term,reading,prompt,transfer,note,concept,pair}
}
export const deck={
 offset:cue('ずれる','ずれる','The printed text is a bit too far to the right. Report it.','Tell the team the release slipped by one week.','基準の位置や時間から少し動くのが「ずれる」。枠や役割から離れると「外れる」。','位置・配置','detach'),
 detach:cue('外れる','はずれる','One shirt button has come undone. Tell a friend.','Explain that you are coming off a project.','留まっていたものが離れます。ボタン自体が服から落ちたら「取れる」とも言います。','分離・区別','offset'),
 stray:cue('逸れる','それる','The boat has veered off its planned route.','Gently bring a discussion back on topic.','進んでいた方向から離れます。話なら「本題から逸れる」。位置の差には「ずれる」が便利です。','移動・経路','offset'),
 conflict:cue('食い違う','くいちがう','Two people remember different meeting times. Explain the problem.','The design document and the actual behavior contradict each other.','二つの説明や認識が一致しません。差が小さくても使えます。','一致・照合','diverge'),
 diverge:cue('乖離する','かいりする','Actual spending is drifting further from the budget. Report the trend.','The operating rules are far removed from day-to-day reality.','基準と実態の隔たりに注目する硬い表現。意見の不一致なら「食い違う」も自然です。','境界・基準','conflict'),
 chip:cue('欠ける','かける','Part of the rim of a cup has chipped off.','The proposal lacks concrete detail. Give feedback.','全体の一部がない状態。「具体性に欠ける」のように必要な性質にも使えます。','取得・喪失','skip'),
 skip:cue('抜ける','ぬける','Page five follows page three. Point out the missing page.','A backup step is missing from the procedure.','並びの途中にあるはずのものが見当たりません。対象から取りこぼしたときは「漏れる」も使えます。','取得・喪失','leak'),
 leak:cue('漏れる','もれる','Water is escaping through a pipe joint.','A few business partners were left out of the totals. Report it.','すき間から外に出るイメージ。集計なら「対象から漏れる」、手順の空白なら「手順が抜ける」。','移動・経路','skip'),
 short:cue('足りない','たりない','Four people need seats. How many more chairs do you need?','You need more information to identify the cause.','必要な数や量に届きません。会話では「あと一つ足りない」と言えます。','数量・程度','shortage'),
 shortage:cue('不足する','ふそくする','Report low stock at the warehouse.','Report a shortage of free disk space in the test environment.','「足りない」と重なります。「在庫が不足しています」は業務報告に向いた言い方です。','数量・程度','short'),
 receive:cue('受ける','うける','Describe receiving a volleyball serve with both arms.','Tell the team you just received a user inquiry.','相手から来たものを受けます。問い合わせを受けても、作業を引き受けたとは限りません。','移転・継承','accept'),
 accept:cue('引き受ける','ひきうける','Volunteer to take responsibility for a review.','Politely decline a task under the proposed conditions.','自分がやると決めて責任を負います。前任者がいる必要はありません。','意図・判断','handover'),
 inherit:cue('受け継ぐ','うけつぐ','Explain how you learned the family craft of watchmaking from your grandfather.','A new product retains the ease of use of the old model.','世代を越えて技や特長が残ります。担当交代なら「引き継ぐ」が自然です。','移転・継承','handover'),
 handover:cue('引き継ぐ','ひきつぐ','You took over night monitoring from the previous operator.','Explain that reopening the screen keeps the previous search filters.','仕事や状態を次の担当者や画面に渡します。「前任者から」受け取り、「後任者に」渡します。','移転・継承','inherit'),
 basis:cue('踏まえる','ふまえる','Use the load test results to reconsider the connection limit.','You changed the order of the explanation after feedback.','結果や指摘を判断の土台にします。「引き継ぐ」のように仕事自体を受け取る意味はありません。','条件・前提','handover'),
 only:cue('限る','かぎる','Tell visitors only members may enter.','Only the search screen is in scope for this fix.','対象の境界を決めます。「候補を絞る」は元の数から減らすことに注目します。','限定','narrow'),
 narrow:cue('絞る','しぼる','You have narrowed the shortlist to two candidates.','Suggest starting the investigation with yesterday’s logs only.','多くの候補から少数を残します。「二つに絞る」は選ぶ過程、「二つに限る」は上限や条件に注目します。','選別','only'),
 curb:cue('抑える','おさえる','It is late. Explain why you lowered the volume.','Process data in chunks to keep memory use down.','量や勢いを小さくします。どこまでにするかを言いたいときは「～にとどめる」も使えます。','抑制・防止','contain'),
 contain:cue('とどめる','とどめる','The fire door kept the damage to a single room.','Say you will cover only the overview today.','それ以上は広げません。「被害を抑える」に対して「被害を一室にとどめる」は範囲が明確です。','限定','curb'),
 restrict:cue('制約する','せいやくする','Describe how the length of the leash restricts the dog’s movement.','The existing specifications restrict your design choices.','「ロープの長さが」のように、自由を狭める条件を主語にできます。','境界・基準','only'),
 join:cue('つなぐ','つなぐ','Connect the computer to the monitor with a cable.','Ask to be put through to the person in charge.','離れたものの間に接点を作ります。経路の両端に注目するときは「結ぶ」も使えます。','つながり','link'),
 link:cue('結ぶ','むすぶ','Describe the bridge that links the two riverbanks.','You signed a contract with a new business partner.','二つの地点や人の間に関係ができます。「契約を結ぶ」は決まった言い方です。','つながり','join'),
 tangle:cue('絡む','からむ','Two kite strings have become tangled.','Several factors are intertwined. Suggest isolating them.','糸や要因が複雑に関係します。単に参加しているだけなら「関わる」。','つながり','involved'),
 involved:cue('関わる','かかわる','Many people are involved in building this house.','Mention that the change also affects budget calculations.','人の参加や影響の及ぶ先を示します。「絡む」ほど複雑さを強調しません。','つながり','tangle'),
 associate:cue('紐付く','ひもづく','Several employee IDs are linked to one organization. Describe the data model.','Ask which member account this order belongs to.','データの関連を表します。「社員番号が組織に紐付く」は状態、「社員番号を組織に紐付ける」は操作です。','つながり','join')
}
