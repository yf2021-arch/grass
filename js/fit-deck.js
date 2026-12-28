// Group by the relationship being described. These are not etymological families.
export const clusters = [
 ['対','対と対応','Pairs & links',['braces','mapping','device']],
 ['照','照合と条件','Conditions',['equal','criteria','scope']],
 ['適','形と動き','Physical fit',['pipe','puzzle','gears']],
 ['衡','価値と均衡','Fair value',['pay','balance','effort']],
 ['縁','人と相性','Compatibility',['scarf','taste','custom']]
]
export const starter=['braces','scope','device','pipe','pay']
export const all=clusters.flatMap(group=>group[3])
// The second prompt asks for the same expression in a new context, without art.
function cue(term,reading,prompt,transfer,note,concept){
 return {term,reading,prompt,transfer,note,concept}
}
export const deck={
 braces:cue('対になる','ついになる','Explain why this method needs one more closing brace.','You found one shoe. What are you missing?','二つで一組なら「対になる」。どの開き括弧を閉じるかに注目するなら「対応する」。','つながり'),
 mapping:cue('対応する','たいおうする','Ask which database column goes with this field.','You have a key. Ask which locker it opens.','名前や形が違っても、どれとどれが結び付くかを示せます。','つながり'),
 device:cue('ペアリングする','ぺありんぐする','Set up new earbuds with your phone for the first time.','The devices remember each other, but no sound is coming through. Explain the status.','ペアリングは相手を登録すること。今つながっているかは「接続」で表します。','操作・実行'),
 equal:cue('一致する','いっちする','Confirm that the entered code and the saved code are identical.','Two witnesses told the same story. Report that finding.','値どうしを比べます。「入力値と登録値が一致する」「入力値が登録値と一致する」。','一致・照合'),
 criteria:cue('合致する','がっちする','Keep only the rows that meet both the amount and status requirements.','Tell the agent this apartment meets your requirements.','条件に合うことを強調します。条件を満たす金額は一つとは限りません。','一致・照合'),
 scope:cue('該当する','がいとうする','Retrieve only the records within the selected scope.','Ask someone to check every item that applies to them.','その範囲に入るかに注目します。「範囲に含まれる」も自然です。','選別'),
 pipe:cue('合う','あう','Ask a store clerk for a drainpipe that fits this outlet.','Tell a friend that this way of studying works for you.','「径が同じ」は数値の一致。「サイズが合う」は取り付けに適した寸法です。','一致・照合'),
 puzzle:cue('はまる','はまる','The last piece just slipped neatly into place. Describe it.','Warn someone that the lid is not seated properly.','「サイズが合う」は寸法の話。「はまる」はくぼみなどに収まることです。','位置・配置'),
 gears:cue('噛み合う','かみあう','The gear teeth finally engage and turn together. What happened?','The reply misses the point of the question. Say so gently.','互いの動きが合って働きます。話が通じないときも「話が噛み合わない」と言えます。','つながり'),
 pay:cue('見合う','みあう','Ask for compensation that reflects your responsibilities.','The results justified the time and effort. Tell your team.','「責任に見合った報酬」のように、「に」の前に評価の基準を置きます。','評価・態度'),
 balance:cue('釣り合う','つりあう','Describe the moment the two sides balance.','Explain that your workload and pay feel out of balance.','「仕事量と給料が釣り合う」のように、両方を並べてバランスを見ます。','対比・並存'),
 effort:cue('割に合わない','わりにあわない','All those deliveries for one coin. Complain to a friend.','A whole day of preparation for a tiny return. Decline politely.','手間に対して得るものが少ないという判断です。待遇の交渉では「責任に見合った報酬」が穏やかです。','評価・態度'),
 scarf:cue('似合う','にあう','Compliment someone on how that scarf looks on them.','Compliment a friend on their new haircut.','「その人に似合う」は見た目の印象。「サイズが合う」は大きさの話です。','感覚・印象'),
 taste:cue('相性がいい','あいしょうがいい','Explain why honey and cheese are good together.','Recommend a tool that works well with your existing system.','一緒に使ったときの良さです。「ＡとＢは」「ＡはＢと」の両方が使えます。','つながり'),
 custom:cue('おあつらえ向き','おあつらえむき','A friend loves solving mysteries. Tease them about their new debugging assignment.','It is calm and sunny. Tell a friend the weather is perfect for a stroll.','まるで注文して作ったようにぴったり。親しい相手なら「こういうの、大好物でしょ？」とも言えます。','評価・態度')
}
