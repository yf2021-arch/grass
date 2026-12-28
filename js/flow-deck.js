export const slugs=['clog','block','catch','backlog','impasse','recovery']
export const clusters=[
 ['詰','詰まり','Clogs',['clog','pack','filter']],
 ['塞','遮断','Obstruction',['blocked','seal','interrupt']],
 ['掛','引っかかり','Catches',['snag','wedge','pinch']],
 ['滞','滞り','Backlogs',['stall','pile','traffic','lag']],
 ['壁','行き詰まり','Impasses',['impasse','options','stranded']],
 ['解','解決','Recovery',['resolve','remove','breakthrough','overcome']]
]
export const all=clusters.flatMap(c=>c[3])
export const starter=()=>clusters.map(c=>c[3][Math.floor(Math.random()*c[3].length)])
function cue(term,reading,prompt,transfer,note,concept,pair){
 return {term,reading,prompt,transfer,note,concept,pair}
}
export const deck={
 clog:cue('詰まる','つまる','Debris is stopping water inside the drainpipe. What happened?','Tell a colleague you encouraged the new hire to ask whenever they get stuck.','管の中に物がたまり、通りにくくなります。作業が先に進まないときにも使えます。','流れの停滞','blocked'),
 pack:cue('詰める','つめる','You packed books into a box. Describe your action.','Suggest settling the details before starting implementation.','本を箱に詰めるのは人の操作。「仕様を詰める」は曖昧な部分を減らして具体化することです。','操作・実行','clog'),
 filter:cue('目詰まりする','めづまりする','Why has the airflow through this filter become weak?','The printer leaves gaps. Suggest what may be wrong with the nozzles.','網の目やノズルのような細かい通り道が詰まります。','流れの停滞','clog'),
 blocked:cue('塞がる','ふさがる','A fallen tree has blocked the road. Warn the driver.','You have your hands full. Tell a newcomer you will get back to them.','「道が塞がる」は通れない状態。「手が塞がる」の反対は「手が空く」です。','状態変化','seal'),
 seal:cue('塞ぐ','ふさぐ','Explain how you sealed a hole with tape to stop a leak.','Ask someone to move the boxes so the passage stays clear.','「穴を塞ぐ」は誰かが開口部を閉じる動作。「穴が塞がる」はその結果です。','操作・実行','blocked'),
 interrupt:cue('遮る','さえぎる','A cloud moved in front of the sun. What happened to the sunlight?','Apologize for interrupting someone mid-sentence.','光や声、話の流れを途中で断ちます。「話を遮る」は相手が話し終わる前に割り込むことです。','つながり','seal'),
 snag:cue('引っかかる','ひっかかる','Your sleeve caught on a nail. Describe the snag.','Explain why validation prevented you from saving the record.','一部分が何かに掛かります。「チェックに引っかかる」は条件に該当して先に進めないことです。','接触・力','wedge'),
 wedge:cue('つかえる','つかえる','The sofa will not get through the doorway. Explain why.','Describe stumbling several times while explaining something in Japanese.','進もうとして途中で止まります。話すときの「つかえる」は言葉が滑らかに続かないことです。','流れの停滞','pinch'),
 pinch:cue('挟まる','はさまる','Your backpack strap got caught between the elevator doors.','Tell the audience there will be a break partway through the presentation.','二つの面の間に入ります。片側に掛かるだけなら「引っかかる」が自然です。','位置・配置','snag'),
 stall:cue('滞る','とどこおる','An approval has been sitting with the department head. Report the delay.','Plan for the work to continue smoothly even when the owner is away.','流れや進み具合に注目します。完全に止まっていなくても使えます。','流れの停滞','pile'),
 pile:cue('溜まる','たまる','The outlet is too slow. Describe the rising water level.','Report the unprocessed data sitting in the queue.','「溜まる」は量に注目します。「溜まってきた」は増えてきた変化、「溜まっている」は今の状態です。','数量・程度','stall'),
 traffic:cue('渋滞する','じゅうたいする','Traffic is backing up just before the merge.','Explain why you will take the train after an accident on the expressway.','車が集中して進みにくくなります。事務処理なら「処理が滞る」が一般的です。','流れの停滞','resolve'),
 lag:cue('追いつかない','おいつかない','The server finishes fewer requests than it receives. Report the cause of the backlog.','You hear the Japanese words but cannot process their meaning fast enough.','二つの速さを比べます。処理自体は進んでいても入力のペースに届きません。','数量・程度','pile'),
 impasse:cue('行き詰まる','いきづまる','You have hit a dead end in the maze. Tell your partner.','The investigation has stalled. Suggest a fresh angle.','今の方法では先へ進めない状態。「手詰まり」は次の一手がないことを強調します。','流れの停滞','options'),
 options:cue('手詰まり','てづまり','Every available move has been ruled out. Describe the situation.','Report that you have exhausted every idea you could think of.','使える手段が尽きています。「手詰まりになる」「手詰まりだ」の形で使います。','可能性・予測','impasse'),
 stranded:cue('立ち往生する','たちおうじょうする','A car is stranded in the snow. Report its condition.','You got stuck during a presentation because you did not have the material.','身動きが取れない状態。人前でどうしていいか分からなくなったときにも使えます。','流れの停滞','impasse'),
 resolve:cue('解消する','かいしょうする','Traffic is flowing again after the damaged car was moved. Report the result.','Explain that changing the settings cleared the connection problem.','「渋滞を解消する」は問題をなくすこと。「渋滞が解消された」は改善した結果です。','状態変化','remove'),
 remove:cue('取り除く','とりのぞく','You lifted the fallen leaves off the drain. Describe the action.','Explain what you do with duplicate rows before aggregation.','障害の原因や不要なものを除きます。「落ち葉を取り除く」と「詰まりが解消される」は原因への操作と結果です。','分離・区別','resolve'),
 breakthrough:cue('打開する','だかいする','You found a hidden exit and broke the impasse. Explain how.','You offered another proposal to break a negotiation deadlock.','「状況を打開する」は新たな進み方を見つけること。問題のすべてが解消したとは限りません。','意図・判断','impasse'),
 overcome:cue('乗り越える','のりこえる','The runner cleared the final hurdle. Describe it.','The whole team pulled together through a difficult period.','障害の向こう側へ進みます。「困難を乗り越える」「局面を打開する」と組み合わせます。','移動・経路','breakthrough')
}
