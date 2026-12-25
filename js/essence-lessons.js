// Shared by the lesson UI and the local audio kit. No DOM or card data here.
const cards=[
['Release','April 12 is a candidate. Nobody has promised it.','4月12日は【あくまで】候補日です。','The boundary separates a proposal from a commitment.'],
['Opinion','One colleague speaks for herself.','これは【あくまで】私個人の意見です。','The opinion belongs to one person. The team may disagree.'],
['Cost','The customer sees an estimate. The final bill may change.','この金額は【あくまで】概算です。','The number stays the same. Its status is limited.'],
['Lamp','As long as the lamp is on, I can read here.','ランプがついている【うちは】、ここで本が読めます。','The light defines the period when reading is possible.'],
['Tea','While the tea is hot, steam rises.','お茶が熱い【うちは】、湯気が立ちます。','The steam lasts through the hot period. Compare 熱いうちに飲む, to drink it while it’s hot.'],
['Access','While my pass is valid, I can enter the building.','入館証が有効な【うちは】、このビルに入れます。','The pass creates a window of access.'],
['Rain','Choose a canopy size to suit the rain.','雨の強さ【に応じて】、傘の大きさを【決めます】。','More rain leads to a larger canopy in this example.'],
['Room','Pick a room to fit the group.','参加人数【に応じて】、会場の広さを【決めます】。','The number of people guides the choice of room.'],
['Batch','Select a processing method based on record count.','データ件数【に応じて】、処理方法を【決めます】。','These processing choices illustrate a dependency. They are not performance recommendations.']]
const tests=[
 ["You’re sharing a possible cause in a bug review. Make clear it is only a hypothesis.", "これは【あくまで】仮説です。", "仮説 keeps the proposed cause tentative until someone verifies it."],
 ["You give a sample implementation. Avoid implying that everyone must follow it.", "これは【あくまで】実装例の一つです。", "一つ leaves room for other implementations. あくまで sets the limit on the example."],
 ["As long as human judgment is needed, you’ll do the final check yourself.", "人の判断が必要な【うちは】、最後の確認は自分でします。", "必要な marks a state. The speaker promises to check throughout the period of need."],
 ["Tell the team to hold off on retrying while the cause remains unknown.", "原因が分からない【うちは】、再実行は控えましょう。", "分からない describes the continuing uncertainty. 控えましょう recommends restraint while it lasts."],
 ["Decide the order of fixes according to the impact of each bug.", "不具合の影響度【に応じて】、対応の順番を【決めます】。", "影響度 is the input. The order of fixes is what changes."],
 ["Choose the length of a lesson to suit the learner’s concentration.", "学習者の集中力【に応じて】、授業の長さを【決めます】。", "The lesson length adapts to the learner. に応じて identifies what guides that choice."]
]

const map=[
 [
  "限定",
  "Scope",
  "Draw a line around what you can claim.",
  "This is only my personal view.",
  "これは【あくまで】私個人の意見です。"
 ],
 [
  "状態の持続",
  "Continuity",
  "Keep reading while the lamp is lit.",
  "As long as the light is on, I can read.",
  "明かりがついている【うちは】、本が読めます。"
 ],
 [
  "条件への対応",
  "Adaptation",
  "Change the input and watch the choice follow.",
  "Choose the method based on the record count.",
  "件数【に応じて】処理方法を決めます。"
 ],
 [
  "境界・基準",
  "Threshold",
  "Yesterday was 70. Today is higher. Does that mean we met the target?",
  "Actual performance was below target.",
  "実績が目標を【下回りました】。"
 ],
 [
  "可能性・予測",
  "Possibility",
  "Trace one path that could happen.",
  "That can happen in production too.",
  "本番でも【あり得ます】。"
 ],
 [
  "焦点",
  "Focus",
  "Light up the one detail that matters.",
  "The SQL itself is fine.",
  "SQL【自体】には問題ありません。"
 ],
 [
  "対比・並存",
  "Contrast",
  "The concern stays in place. Does the work stop?",
  "Despite some concerns, work is progressing.",
  "懸念は【ありつつも】、作業は進んでいます。"
 ],
 [
  "移転・継承",
  "Handover",
  "Who has the task at the end?",
  "I’ll take over the investigation.",
  "調査は私が【引き継ぎます】。"
 ],
 [
  "集約",
  "Gathering",
  "Bring separate parts together.",
  "Bundle the loose cables.",
  "ケーブルを一本に【束ねます】。"
 ],
 [
  "分離・区別",
  "Distinction",
  "Give each part its own space.",
  "Isolate the cause of the failure.",
  "障害の原因を【切り分けます】。"
 ],
 [
  "選別",
  "Selection",
  "Keep the items that pass the test.",
  "Narrow the results by date.",
  "日付で【絞り込み】をかけます。"
 ],
 [
  "位置・配置",
  "Position",
  "The top bar stays in place. Watch the start of the lower one.",
  "Move the meeting 30 minutes later.",
  "会議を30分後ろに【ずらします】。"
 ],
 [
  "結果・影響",
  "Impact",
  "One coin leaves the wallet. What has actually changed?",
  "Has anyone suffered actual harm?",
  "利用者に【実害】は出ていますか。"
 ],
 [
  "言い直し",
  "Rephrasing",
  "Replace the first phrasing with a closer one.",
  "It’s slow. Actually, it’s frozen.",
  "遅い【っていうか】、画面が固まっています。"
 ],
 [
  "感覚・印象",
  "Perception",
  "Notice the texture or impression that remains.",
  "This coffee has depth.",
  "深い【味わい】のコーヒーです。"
 ],
 [
  "数量・程度",
  "Scale",
  "Look at the size of the difference against the whole scale.",
  "The difference is minor.",
  "差は【軽微】です。"
 ],
 [
  "時間・順序",
  "Timing",
  "Follow the release date from the 14th to the 7th.",
  "Bring the release forward by a week.",
  "公開を一週間【前倒し】します。"
 ],
 [
  "つながり",
  "Connection",
  "A came first. Did it cause B?",
  "Are these events causally linked?",
  "この二つに【因果関係】はありますか。"
 ],
 [
  "一致・照合",
  "Matching",
  "Which field fails to line up?",
  "Reconcile the records against the ledger.",
  "台帳とデータを【照合します】。"
 ],
 [
  "移動・経路",
  "Path",
  "Start with the latest log and work backward.",
  "Trace the logs back to the source.",
  "ログを【遡って】原因を探します。"
 ],
 [
  "接触・力",
  "Contact",
  "Watch the plug under the desk. What stops moving when you pull?",
  "The cable got caught on the desk.",
  "ケーブルが机に【引っかかりました】。"
 ],
 [
  "状態変化",
  "Change",
  "The display changes without anyone flipping a switch.",
  "The screen changes automatically.",
  "画面が自動で【切り替わります】。"
 ],
 [
  "構造・役割",
  "Structure",
  "How many pieces make up the whole?",
  "The system consists of three parts.",
  "このシステムは三つの部分【からなります】。"
 ],
 [
  "条件・前提",
  "Preconditions",
  "What must happen before the dot can pass?",
  "We assume that the data is correct.",
  "データが正しいこと【を前提にします】。"
 ],
 [
  "意図・判断",
  "Intention",
  "Pause at a choice and name the reason.",
  "What is the aim of this change?",
  "この変更の【狙い】は何ですか。"
 ],
 [
  "理解・推論",
  "Reasoning",
  "Which piece makes the sequence clear?",
  "We finally found a clue.",
  "ようやく【手がかり】が見つかりました。"
 ],
 [
  "伝達・対話",
  "Communication",
  "What does B need to hear from A?",
  "Please let the team know that.",
  "チームに【その旨】を伝えてください。"
 ],
 [
  "操作・実行",
  "Action",
  "One switch starts the job.",
  "Run the batch tonight.",
  "今夜、【バッチを走らせます】。"
 ],
 [
  "評価・態度",
  "Evaluation",
  "Watch the one line the artisan keeps adjusting.",
  "The artisan cares about every detail.",
  "細部に職人の【こだわり】を感じます。"
 ],
 [
  "抑制・防止",
  "Restraint",
  "Watch where the second attempt stops.",
  "Prevent duplicate submissions.",
  "二重送信を【防ぎます】。"
 ],
 [
  "取得・喪失",
  "Gain and loss",
  "The object is still there. Can you keep it in sight?",
  "I lost sight of the goal.",
  "目的を【見失いました】。"
 ],
 [
  "表現の使い分け",
  "Usage",
  "Count the point separately from the incoming messages.",
  "We raised one point and received two inquiries.",
  "指摘は一【点】、問い合わせは二【件】です。"
 ],
 [
  "出力・表示",
  "Output",
  "Watch a hidden result become visible.",
  "The search results appeared.",
  "検索結果が【出ました】。"
 ],
 [
  "反復",
  "Repetition",
  "Each arrival calls for another check.",
  "Please check each time.",
  "【その都度】確認してください。"
 ],
 [
  "通過・承認",
  "Passage",
  "Follow a request through a checkpoint.",
  "The request passed review.",
  "申請が【通りました】。"
 ],
 ["経過", "Elapsed time", "Three years of sunlight pass over the same station.", "Three years have passed since our last dinner together.", "前にみんなで食事をしてから、三年が【経ちました】。"],
 ["通り道", "Passage along a route", "Watch the train enter the tunnel and emerge on the other side.", "Our train went through a tunnel on the way to dinner.", "店に向かう途中、電車がトンネルを【通りました】。"],
 ["途中の段階", "Intermediate stages", "Follow the stops in order. Each is a step on the way.", "We finally held the year-end party after several rounds of scheduling.", "何度かの日程調整を【経て】、ようやく忘年会が開かれました。"],
 ["到達点", "Endpoint", "Follow the route to the last station. Its windows light up.", "After talking it over, we came to the conclusion that we should book this restaurant.", "話し合いの結果、この店を予約するという結論に【至りました】。"],
 ["間を置いて再び", "Again after a gap", "The same lantern glows twice, three years apart.", "I had Peking duck for the first time in three years.", "三年【ぶりに】北京ダックを食べました。"]
]


// Lessons follow map order. Keep the visual example separate from production practice.
// [expression, core image, usage, new situation, model answer, why it works]
const study=[
 ["あくまで", "Limit how far a claim goes.", "Here the speaker sets a boundary on the claim. 私個人の意見 names whose view it is. あくまで blocks the inference that everyone agrees.", "Tell the team that the sample data is for testing only.", "このデータは【あくまで】テスト用です。", "テスト用 limits the intended use. あくまで heads off the assumption that the data is suitable for production."],
 ["〜うちは", "While this state lasts, the statement holds.", "A continuing state defines the window. 明るいうちは読める describes an ability that lasts. 明るいうちに読む places one action inside that window.", "You can still make changes while the form is a draft.", "下書きの【うちは】、まだ修正できます。", "下書き is a noun, so it takes の before うちは. The chance to edit lasts as long as the draft state does."],
 ["〜に応じて決める", "A different input leads to a different choice.", "The noun before に is the factor you respond to. The choice comes before を決める. Ask yourself which one changes first.", "Choose how much detail to give based on the listener’s experience.", "相手の経験【に応じて】、どこまで説明するかを【決めます】。", "相手の経験 is the input. どこまで説明するか is the decision, expressed as an embedded question."],
 ["下回る（したまわる）", "The result stays below a reference point.", "In A が B を下回る, compare A with B. 下がる describes a decrease over time. Here 80 is higher than yesterday’s 70, yet still 20 short of the target.", "The goal was 2 seconds. The response took just 1.5 seconds. Report the good news using the goal as your reference.", "応答時間は1.5秒で、目標の2秒を【下回りました】。", "The comparison is 1.5 < 2. A shorter response time is good here. The benchmark alone tells you which verb to use."],
 ["あり得る（ありえる・ありうる）", "One possible path is enough.", "あり得る leaves a possibility open. It says nothing about how likely it is. In polite speech use あり得ます（ありえます）.", "A teammate thinks duplicate submissions are impossible. Explain that they can happen if the connection is unstable.", "通信が不安定な場合は、二重送信も【あり得ます】。", "も adds duplicate submission to the possible outcomes. あり得ます leaves the actual probability open."],
 ["自体（じたい）", "Focus on the thing itself.", "Attach 自体 to the noun you are isolating. は can contrast that one component with its surroundings.", "The file itself is fine. The problem is how we read it.", "ファイル【自体】には問題ありません。読み込み方に問題があります。", "自体 isolates the file. には contrasts it with the way it is read."],
 ["ありつつも", "Two facts coexist despite a tension.", "The first fact remains true. も signals that the second fact runs against what someone might expect from the first.", "You had some doubts but still decided to accept the role.", "迷いは【ありつつも】、引き受けることにしました。", "The doubts were still there at the moment of acceptance. ありつつも keeps both facts in the sentence."],
 ["引き継ぐ（ひきつぐ）", "The work stays the same as responsibility changes hands.", "Use から for the person you take over from, に for the next owner. 引き続き tells us the work continues without specifying a handover.", "Tell a colleague you took over monthly reporting from your predecessor.", "前任者から月次報告の業務を【引き継ぎました】。", "前任者から gives the source. The subject is the new owner of the work."],
 ["束ねる（たばねる）", "Many things held together as one.", "束ねる suggests something holding the parts together. 集める only brings them to one place. A leader can hold a team together too.", "Say that she leads a team of ten engineers.", "彼女は10人のエンジニアを【束ねています】。", "The engineers form one team under her leadership. The image of a bundle carries over to people."],
 ["切り分ける（きりわける）", "Separate possibilities so you can test them independently.", "In debugging, identify which side to investigate. You can start 切り分け before you know the cause or its fix.", "Suggest isolating whether the fault is in the screen or the server.", "画面側の問題か、サーバー側の問題か、まず【切り分けましょう】。", "The two か phrases give alternatives to test. ましょう invites your teammate to start investigating with you."],
 ["絞り込み（しぼりこみ）", "Apply a condition to narrow the candidates.", "絞り込み is the noun. With 絞り込む, use で for the filter and に for the number of items left.", "Tell the team you narrowed the candidates down to three.", "候補を3件に【絞り込みました】。", "に marks the size of the remaining set. 3件に means down to three, while 3件を would identify three items to filter."],
 ["ずらす", "Move something relative to its original position.", "A person intentionally moves the object, so use をずらす. When reporting that the positions are off, say 位置がずれる.", "Ask someone to move the chart slightly to the left.", "グラフを少し左に【ずらしてください】。", "左に gives the direction. を marks the chart as the object you want the other person to move."],
 ["実害（じつがい）", "Check what was actually lost.", "An error may create risk. 実害 asks whether harm has already occurred. 実害はない rules out harm. 実害は未確認 leaves room for later evidence.", "Only the amount displayed was wrong. No actual loss has been confirmed so far.", "金額の表示に誤りがありましたが、現時点では【実害】は確認されていません。", "現時点では limits the report to what you know now. 確認されていません leaves the investigation open."],
 ["っていうか", "Replace your first wording with a closer one.", "In AっていうかB, keep A provisional and listen for B. なんというか can come before any wording when you are still searching.", "You called a task difficult. Correct yourself and say it is time-consuming.", "難しい【っていうか】、時間がかかるんです。", "The second description corrects the first. In a formal report, 難しいというより、時間がかかります would sound more natural."],
 ["味わい（あじわい）", "Several impressions form one distinctive character.", "味わい is the quality you appreciate as impressions build up. 余韻 is what lingers afterward.", "Say that a handwritten letter has a special charm.", "手書きの手紙には独特の【味わい】があります。", "手書き gives the letter its distinctive quality. 味わい works here even without a physical taste."],
 ["軽微（けいび）", "A small effect on a much larger scale.", "軽微 is a formal judgment that the extent is slight. It still allows for some impact.", "Report that the delay had only a minor effect on operations.", "遅延による業務への影響は【軽微】でした。", "業務への影響 names what you measured. 軽微でした makes a restrained assessment of its size."],
 ["前倒し（まえだおし）", "Shift the same event to an earlier time.", "Move the event left on a timeline. 早める is general. 前倒し implies an existing plan. 後ろ倒し moves it later.", "Ask whether the review can move from Friday to Wednesday.", "レビューを金曜から水曜に【前倒し】できますか。", "金曜から is the original slot. 水曜に is the new one. The event itself stays the same."],
 ["因果関係（いんがかんけい）", "Does one event actually cause the other?", "相関 means two things vary together. 因果関係 requires a causal link. One event happening first is insufficient.", "Explain that a causal link between the release and the outage has yet to be established.", "リリースと障害の【因果関係】はまだ確認できていません。", "まだ確認できていません leaves causation open. Saying 関係ありません would rule out a connection."],
 ["照合する（しょうごうする）", "Compare records to find matches and differences.", "A と B を照合する describes the checking process. 一致する describes a possible result of that check.", "Ask a colleague to check the invoice against the order.", "請求書と注文書を【照合してください】。", "The two documents are the inputs to the check. This request leaves the outcome open."],
 ["遡る（さかのぼる）", "Trace a path back toward its source.", "Start at the newest point and move backward. まで marks how far you go. This works for both time and physical routes.", "Say you checked records going back three months.", "3か月前まで【遡って】記録を確認しました。", "Start from now and follow the records backward. 3か月前まで sets the limit of the search."],
 ["引っかかる（ひっかかる）", "Something catches and interrupts smooth movement.", "A が B に引っかかる. が marks what gets caught. に marks the obstacle. 触れる describes contact alone. Here the plug stays caught as you pull.", "The figures match, but one detail in the explanation still bothers you. Say so in a meeting.", "数字は合っていますが、説明の中で一点だけ【引っかかる】ところがあります。", "Think of the plug stopping the cable. One detail stops you from fully accepting the explanation. 一点だけ softens the objection by narrowing it to one issue."],
 ["切り替わる（きりかわる）", "One state gives way to another.", "In 画面が切り替わる, the screen changes. When you perform the switch yourself, use を切り替える.", "Tell a user that the display will automatically switch to English.", "表示が自動的に英語に【切り替わります】。", "表示が puts the display in focus. 自動的に makes clear that no user action is required."],
 ["〜からなる", "Name the parts that make up a whole.", "Start with the whole. The list before から names its components. In a noun phrase, 三章からなる報告書 means a report consisting of three chapters.", "Describe a committee made up of representatives from four departments.", "四つの部署の代表者【からなる】委員会です。", "The phrase ending in からなる modifies 委員会. The representatives are its members."],
 ["〜を前提にする", "A plan rests on an assumption.", "The assumption is what the plan relies on. It may still need confirmation. Compare に応じて, where a change calls for a different choice.", "Explain that your estimate assumes the current API will stay unchanged.", "現行のAPIを変更しないこと【を前提に】見積もりました。", "こと turns the unchanged API into an assumption. を前提に connects it to the estimate."],
 ["狙い（ねらい）", "Identify the intended effect.", "狙い asks what the person wants to achieve. 結果 is what actually happens. They may differ.", "Explain that the change aims to prevent typing mistakes.", "今回の変更の【狙い】は入力ミスを防ぐことです。", "The change is the means. 入力ミスを防ぐこと names the intended outcome."],
 ["手がかり（てがかり）", "Use one clue to fill in a missing step.", "A 手がかり gives you somewhere to start. It may suggest an explanation without proving it.", "Say you used a timestamp as a clue to investigate the cause.", "タイムスタンプを【手がかり】に原因を調べました。", "The timestamp directs your search. を手がかりに explains how you used it."],
 ["その旨（そのむね）", "Pass along the point just mentioned.", "その旨 compresses a message you have already stated. Listeners need a clear antecedent. It is common in formal requests.", "The delivery date changed. Tell the customer that you already informed accounting of that fact.", "納期が変更になりましたので、経理部にも【その旨】を伝えました。", "その旨 points back to the change in delivery date. The listener can recover the whole message from that short phrase."],
 ["バッチを走らせる", "Start a process and let it run.", "The operator starts the job with を走らせる. バッチが走っている describes the job while it is running.", "Ask the team to run the batch again after correcting the data.", "データを修正した後、もう一度【バッチを走らせてください】。", "修正した後 sets the order of operations. もう一度 asks for a rerun."],
 ["こだわり", "A personal standard directs attention to a detail.", "The same attention can express pride or become excessive. Listen for whether the speaker values the result or worries about the cost.", "Say that insisting too much on details delayed the release.", "細部への【こだわり】が強すぎて、公開が遅れました。", "強すぎて turns attention to detail into a criticism and connects it to the delay."],
 ["防ぐ（ふせぐ）", "Stop an unwanted outcome before it occurs.", "The unwanted event takes を. If it already happened, use 再発を防ぐ for preventing it from happening again.", "Explain why you added the check after the incident.", "再発を【防ぐ】ために、チェックを追加しました。", "再発 names the future event you want to prevent. ために connects that purpose to the new check."],
 ["見失う（みうしなう）", "Lose sight of something you were tracking.", "The object still exists. You lose track of it. A goal or the main point of an explanation can disappear from attention too.", "Say that focusing on details made you lose sight of the main issue.", "細かい点に気を取られて、論点を【見失いました】。", "The details took over your attention. 論点 is the thing you had been following."],
 ["点（てん）と件（けん）", "What kind of thing are you counting?", "Use 点 for individual points and 件 for separate cases or requests. The same email can count as one inquiry and contain several points.", "One inquiry contains three points to confirm. Report both counts.", "一【件】の問い合わせに、確認事項が三【点】あります。", "Count the incoming message once with 件. Count the separate items inside it with 点."],
 ["出る（でる）", "A result becomes visible.", "結果が出る describes a result appearing. 結果を出す emphasizes achieving a result.", "Tell a coworker that an error appears only on the second attempt.", "二回目だけエラーが【出ます】。", "エラー is what appears, so it takes が. だけ restricts the symptom to the second attempt."],
 ["その都度（そのつど）", "A fresh response each time the event occurs.", "毎回 counts repeated occasions. その都度 connects an action to each occurrence as it arises.", "Say that the team updates the document whenever the specification changes.", "仕様が変わったら、【その都度】資料を更新します。", "The change is the trigger. その都度 asks for a separate update whenever it happens."],
 ["通る（とおる）", "Pass through a gate or satisfy a check.", "申請が通る describes successful approval. 申請する only tells us it was submitted. テストが通る works similarly.", "Tell your lead that all the tests finally passed.", "ようやくすべてのテストが【通りました】。", "すべてのテストが names what passed. ようやく conveys the effort or wait before success."],
 ["経つ（たつ）", "How long has it been?", "Time itself takes が. You can say 三年が経った even if you never meet again.", "Tell a colleague that six months have passed since the release.", "リリースから半年が【経ちました】。", "から sets the starting point. 半年 is the time that has passed."],
 ["通る（とおる）", "Which way did we go?", "トンネルを names the space crossed. With 申請が通る, the checkpoint is a review.", "Explain that the program skips this branch when the field is empty.", "空欄の場合は、この分岐を【通りません】。", "The branch is a point on the execution path. を marks the route."],
 ["経る（へる）", "What did it take to get here?", "を経て looks back at stages already completed. It also works for a stopover or a period of time.", "Explain that a change went live after review and testing.", "レビューとテストを【経て】、変更を本番に反映しました。", "The review and tests are steps leading to release. を経て fits a formal update."],
 ["至る（いたる）", "Where did it all lead?", "に marks the endpoint. 結論に至る emphasizes the conclusion reached after some thought.", "Report that despite the investigation, you still could not identify the cause.", "調査しましたが、原因の特定には【至りませんでした】。", "には marks the goal that remained out of reach. This wording suits a written report."],
 ["〜ぶり", "When was the last time?", "三年ぶりに means this happened before, then again after a three-year gap. Compare 三年後に, which only places an event three years later. 仕事ぶり describes how someone works.", "Say that you saw a colleague again after six months.", "半年【ぶりに】同僚に会いました。", "半年ぶりに会う means you met again. 半年ぶりの再会 puts the same interval before a noun."]
]
const prompts=study.map((d,i)=>[i,d[3],d[4],d[5]]).concat(tests.map(([q,a,why],i)=>[Math.floor(i/2),q,a,why]))

// The sentence itself is the key. A corrected line can never play an older recording.
const LESSON_ID = 'ES-atlas'
const plainLine = line => line.replace(/[【】]/g, '').trim()
function lessonJobs() {
 const lines = [...cards.map(row => row[2]), ...map.map(row => row[4]), ...prompts.map(row => row[2])]
 return [...new Set(lines.map(plainLine))].map(text => ({id: LESSON_ID, key: text, text, yomi: ''}))
}

// Each comparison follows map order. IDs are lookup hints only and stay out of the UI.
// [visible term, distinction, optional card ID, optional alternate spellings]
const comparisons = [
 [
  ['あくまで', 'あくまで仮説です limits how much you claim. あくまで貫く has a different sense, persistence.', 'JP-0113'],
  ['〜限りでは', 'ログを見た限りでは limits the evidence behind your claim.', 'JP-0252', ['〜限り']]
 ],
 [
  ['〜うちは', '明るいうちは読める describes what stays possible while it is light.', 'JP-0255'],
  ['〜うちに', '明るいうちに読む puts the action inside that window.'],
  ['〜限り', '許可がある限り highlights the condition that must hold.', 'JP-0252']
 ],
 [
  ['〜に応じて', 'When the number of requests changes, adjust staffing to match.', 'JP-0333', ['〜に応じて決める']],
  ['〜うちは', 'While the queue stays short, one person can handle it.', 'JP-0255']
 ],
 [
  ['下回る', '80 is below the target of 100.'],
  ['上回る', 'The very same 80 is above yesterday’s 70. Only the reference changed.']
 ],
 [
  ['あり得る', 'That failure is possible, even if it is rare.', null, ['ありえる']],
  ['起こりやすい', 'The failure happens easily under these conditions.']
 ],
 [
  ['自体', 'コード自体 isolates the code from its environment.'],
  ['そのもの', 'コードそのもの points straight at the very code in question.']
 ],
 [
  ['ありつつも', '不安はありつつも進めた keeps the doubts present during the decision.', null, ['ありつつ']],
  ['それでも', '不安だった。それでも進めた gives the decision its own emphatic sentence.']
 ],
 [
  ['引き継ぐ', 'You take responsibility for a task from someone else.'],
  ['引き続き', 'You keep working on it. The person in charge may stay the same.', null, ['引続き']]
 ],
 [
  ['集める', 'Gather the cables on one desk.'],
  ['束ねる', 'Tie them together so they behave like a single cable.']
 ],
 [
  ['切り分ける', 'Test the browser and server separately to narrow the search.'],
  ['特定する', 'Identify the exact failing request.']
 ],
 [
  ['絞り込み', 'Keep only the rows that meet your filter.', null, ['絞り込む']],
  ['並べ替え', 'Change the order of the rows while keeping all of them.', null, ['並べ替える']]
 ],
 [
  ['ずらす', '会議をずらす means someone moves the meeting.'],
  ['ずれる', '予定がずれる describes the schedule slipping.']
 ],
 [
  ['実害', 'A customer actually paid twice.'],
  ['おそれ', '二重請求のおそれ flags the risk before any loss is confirmed.', null, ['恐れ','〜おそれがある']]
 ],
 [
  ['なんというか', 'Pause while looking for the first words.', null, ['何というか']],
  ['っていうか', 'Go back and replace what you just said with a better description.', null, ['というか']]
 ],
 [
  ['味わい', 'The depth and character you enjoy in the coffee.'],
  ['余韻', 'The impression that stays with you after the last sip.']
 ],
 [
  ['軽微', 'The impact is small. Some users may still be affected.'],
  ['影響なし', 'The report rules out an impact altogether.', null, ['影響がない']]
 ],
 [
  ['前倒し', 'Move a Friday release to Wednesday.', null, ['前倒しする']],
  ['後ろ倒し', 'Move it to the following Monday.', null, ['後ろ倒しする']]
 ],
 [
  ['相関関係', 'Two measurements rise together.', null, ['相関']],
  ['因果関係', 'A change in one produces a change in the other.']
 ],
 [
  ['照合する', 'Check the invoice against the purchase order.', null, ['照合']],
  ['一致する', 'The amounts match. That is one possible result of the check.', null, ['一致']]
 ],
 [
  ['遡る', 'Start at the error and work back toward the first event.', null, ['さかのぼる']],
  ['たどる', 'Follow the sequence. The context sets the direction.', null, ['辿る']]
 ],
 [
  ['触れる', 'The cable brushes the desk and keeps moving.'],
  ['引っかかる', 'The desk catches the plug. A troubling detail can interrupt your thinking the same way.', null, ['引っ掛かる']]
 ],
 [
  ['切り替わる', '画面が切り替わる describes the screen changing.'],
  ['切り替える', '画面を切り替える puts the person or system making the change in focus.']
 ],
 [
  ['〜からなる', 'Start with the whole and describe its parts.'],
  ['構成する', 'Start with the parts and say what they form.', null, ['〜を構成する']]
 ],
 [
  ['〜を前提に', 'Build the estimate on the assumption that the API stays the same.', null, ['〜を前提にする']],
  ['〜に応じて', 'Adjust the estimate as the API changes.', 'JP-0333', ['〜に応じて決める']]
 ],
 [
  ['狙い', 'What did we intend the change to achieve?'],
  ['結果', 'What actually happened after the change?']
 ],
 [
  ['手がかり', 'A timestamp tells you where to start looking.', null, ['手掛かり']],
  ['証拠', 'A recorded transaction supports the claim that a payment went through.']
 ],
 [
  ['その旨', 'Pass on the specific message just mentioned.'],
  ['その件', 'Refer back to the broader matter under discussion.']
 ],
 [
  ['バッチを走らせる', 'Someone starts the job.'],
  ['バッチが走る', 'The job runs. The speaker can leave the operator out.']
 ],
 [
  ['こだわり', '配色へのこだわり names a particular standard or preference.'],
  ['こだわる', '配色にこだわる describes the attention someone gives to the colors.']
 ],
 [
  ['防ぐ', 'Prevent a duplicate submission before it happens.'],
  ['対処する', 'Handle a duplicate submission once it has occurred.', null, ['対処']]
 ],
 [
  ['見失う', 'You were following the discussion and lost the thread.'],
  ['見落とす', 'A detail was there, but you missed it.']
 ],
 [
  ['件', 'Count a single incoming inquiry as 一件.'],
  ['点', 'Count the three separate questions inside it as 三点.']
 ],
 [
  ['結果が出る', 'The results become available.', null, ['出る']],
  ['結果を出す', 'A person or team delivers results.']
 ],
 [
  ['その都度', 'Respond separately as each new request arrives.'],
  ['まとめて', 'Wait and handle several requests together.']
 ],
 [
  ['申請する', 'Submit the request. A decision may still be pending.', null, ['申請']],
  ['申請が通る', 'The request has been approved.', null, ['通る']]
 ],
 [["経る", "三年を経て looks back over the interval on the way to a result.", "JP-0291"], ["〜ぶり", "三年ぶりに brings an earlier event back into view.", "JP-0293"]],
 [["経る", "京都を経て大阪へ gives Kyoto as a stop on a longer itinerary.", "JP-0291"], ["至る", "目的地に至る puts the destination in focus.", "JP-0292"]],
 [["経つ", "三年が経つ measures the passage of time.", "JP-0289"], ["通る", "橋を通る names the path across the bridge.", "JP-0290"], ["至る", "結論に至る gives the outcome of the process.", "JP-0292"]],
 [["経る", "協議を経て names the discussions along the way.", "JP-0291"], ["通る", "駅前を通る describes passing a point on the route.", "JP-0290"]],
 [["経つ", "三年が経った tells you how much time passed. Will it happen again?", "JP-0289"], ["経る", "三年を経て leads into an outcome. It can be a first occurrence.", "JP-0291"]]
]

export { cards, map, study, prompts, comparisons, LESSON_ID, plainLine, lessonJobs }
