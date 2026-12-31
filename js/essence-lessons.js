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
// Each additional star owns its local-card spellings, two exercises and contrasts.
// A second point of view has its own English cue, meaning and spoken line.
const additions = [
 {
  phrase: "取る・取れる",
  terms: ["取ってくる", "値が取れる", "取る・取れるの使い分け", "バックアップを取る", "連絡が取れる", "ボタンが取れる", "疲れが取れる"],
  core: ["値の取得", "Retrieve a value", "Use the key to fetch a value from the database.", "I retrieve the value using this key.", "このキーで設定値【を取ります】。"],
  study: ["取る・取れる（とる・とれる）", "Can you get the value?", "Here 取れる expresses possibility. ボタンが取れる is different. A button comes off.", "Say that you finally managed to contact the person in charge.", "ようやく担当者と連絡が【取れました】。", "連絡が取れる means you can reach someone. ボタンが取れる means a button comes off."],
  compare: [["かける・かかる", "Apply a lock or describe the lock you find.", null, ["かける・かかるの使い分け"]], ["出す・出る", "Cause an output or notice that it appears.", null, ["出す・出るの使い分け"]]],
  other: ["The value is available with this key.", "I can retrieve the value using this key.", "このキーで設定値【が取れます】。"]
 },
 {
  phrase: "かける・かかる",
  terms: ["かける・かかるの使い分け", "ロックをかける・ロックがかかる", "時間をかける・時間がかかる", "負荷をかける・負荷がかかる", "電話をかける・電話がかかってくる"],
  core: ["ロックの状態", "Lock a record", "Apply a lock to the highlighted row.", "We lock this row before updating it.", "更新前にこの行にロック【をかけます】。"],
  study: ["かける・かかる", "Who put the lock there?", "をかける describes applying the lock. がかかっている describes the state you find.", "Say that the query puts a heavy load on the database.", "このクエリを実行すると、データベースに大きな負荷が【かかります】。", "The load falls on the database. 負荷をかける would put the action in focus."],
  compare: [["付ける・付く", "A mark can remain after the action ends.", null, ["つける・つくの使い分け"]], ["取る・取れる", "取れる can express possibility as well as a change of state.", null, ["取ってくる"]]],
  other: ["The row is already locked.", "The row is already locked.", "この行にはすでにロック【がかかっています】。"]
 },
 {
  phrase: "出す・出る",
  terms: ["出す・出るの使い分け", "エラーを出す・エラーが出る", "ログを出す・ログが出る", "検索結果を出す・検索結果が出る", "結論を出す・結論が出る"],
  core: ["エラーの表示", "Display an error", "The system flags an empty field.", "The system displays an error here.", "ここでシステムがエラー【を出します】。"],
  study: ["出す・出る（だす・でる）", "What appeared on screen?", "出す puts the system in charge of the output. 出る tells the user what appears.", "Tell the team that only the first log entry appears.", "最初のログしか【出ていません】。", "しか takes a negative form. The visible output is what matters."],
  compare: [["付ける・付く", "Check whether the effect of an earlier action persists.", null, ["つける・つくの使い分け"]], ["通す・通る", "Describe whether a check succeeded.", null, ["通す・通るの使い分け"]]],
  other: ["An error appears here.", "An error appears here.", "ここでエラー【が出ます】。"]
 },
 {
  phrase: "付ける・付く",
  terms: ["つける・つくの使い分け", "チェックを付ける・チェックが付く", "印を付ける・印が付く", "区別をつける・区別がつく", "身につける・身につく"],
  core: ["印の有無", "Mark a checkbox", "Tick the box before leaving the screen.", "I ticked the box on the previous screen.", "前の画面でチェック【を付けました】。"],
  study: ["付ける・付く（つける・つく）", "Did the check mark stay?", "The action happened, but the result did not persist. If the check was still there, you could say 戻ってもチェックが付いています。", "Say that you are gradually acquiring the habit of checking.", "確認する習慣が少しずつ【身についてきました】。", "身につける describes deliberate practice. 身につく describes the skill or habit becoming yours."],
  compare: [["かける・かかる", "A lock, like a check mark, can stay in place.", null, ["かける・かかるの使い分け"]], ["出す・出る", "Distinguish the action from its visible output.", null, ["出す・出るの使い分け"]]],
  other: ["After returning, the check mark is gone.", "When I return, the check mark is gone.", "戻ってみると、チェック【が付いていません】。"]
 },
 {
  phrase: "通す・通る",
  terms: ["通す・通るの使い分け", "入力チェックを通す・入力チェックを通る", "テストを通す・テストが通る", "処理を通す・処理が通る", "申請を通す・申請が通る"],
  core: ["テストの成否", "Pass a test", "Get the test through the gate.", "I fixed the code to get the test to pass.", "テスト【を通す】ためにコードを修正しました。"],
  study: ["通す・通る（とおす・とおる）", "Did it pass?", "通す focuses on getting something through a check. 通る reports the outcome.", "Tell a colleague that the application was approved yesterday.", "昨日、申請が【通りました】。", "The request made it through review. 申請を通す describes getting it approved."],
  compare: [["筋が通る", "A line of reasoning can also hold together.", null, ["筋が通る"]], ["筋を通す", "Choose to follow proper procedure.", null, ["筋を通す"]]],
  other: ["The test finally passes.", "The test finally passed.", "ようやくテスト【が通りました】。"]
 },
 {
  phrase: "要は",
  terms: ["要は、～"],
  core: ["要約", "Sum it up", "Many details converge on a single conclusion.", "Sum up why the check disappears.", "【要は】、チェックの状態が保存されていないんです。"],
  study: ["要は", "What does it all come down to?", "Gather several details into a single conclusion. After 要は, listen for the condensed point.", "Sum up the issue as a difference in processing order.", "【要は】、処理の順番が違うということです。", "A long explanation becomes one short diagnosis."],
  compare: [["ここがポイントです", "Point to a specific detail.", null, ["ここがポイントです"]], ["一番大事なのは", "Rank one concern above the others.", null, ["一番大事なのは、～"]]]
 },
 {
  phrase: "ここがポイントです",
  terms: ["ここがポイントです"],
  core: ["指し示す", "Point back", "Look back at the highlighted line.", "Tell the team that saving before leaving the screen is the key.", "画面を移動する前に状態を保存すること、【ここがポイントです】。"],
  study: ["ここがポイントです", "Which detail was the point?", "ここ can point back to what was just said. Hold that phrase in memory.", "Point out that the check must happen before saving.", "保存する前に確認する。【ここがポイントです】。", "ここ points back to the timing you just mentioned."],
  compare: [["要は", "Condense several details into one conclusion.", null, ["要は、～"]], ["ここで押さえておきたいのは", "Tell listeners what to retain next.", null, ["ここで押さえておきたいのは、～"]]]
 },
 {
  phrase: "一番大事なのは",
  terms: ["一番大事なのは、～"],
  core: ["最優先", "Rank priorities", "One priority stands above the others.", "Say that keeping the user’s input is the top priority.", "【一番大事なのは】、入力内容を失わないことです。"],
  study: ["一番大事なのは", "What matters most?", "The speaker ranks concerns. Listen for what comes after は.", "Tell the team that keeping existing features working matters most.", "【一番大事なのは】、既存の機能に影響を与えないことです。", "The phrase after は carries the highest priority."],
  compare: [["〜が肝になります", "Identify what the outcome depends on.", null, ["～が肝になります"]], ["ここで押さえておきたいのは", "Select a point to remember.", null, ["ここで押さえておきたいのは、～"]]]
 },
 {
  phrase: "〜が肝になります",
  terms: ["～が肝になります"],
  core: ["決め手", "Find the key", "One stone holds the arch together.", "Explain what makes the fix work. Focus on when to restore the state.", "チェックの状態を復元するタイミング【が肝になります】。"],
  study: ["〜が肝になります", "What holds everything together?", "The noun phrase before が is the crucial part. Imagine the piece holding an arch together.", "Say that keeping the data consistent is critical to this migration.", "今回の移行では、データの整合性を保つこと【が肝になります】。", "The phrase before が names the critical condition for success."],
  compare: [["一番大事なのは", "State the highest priority.", null, ["一番大事なのは、～"]], ["ここがポイントです", "Direct attention to the point you just made.", null, ["ここがポイントです"]]]
 },
 {
  phrase: "ここで押さえておきたいのは",
  terms: ["ここで押さえておきたいのは、～"],
  core: ["押さえる点", "Keep in mind", "Mark the line you want to remember.", "Tell the team to remember what happens when the user returns.", "【ここで押さえておきたいのは】、元の画面に戻ったときの動きです。"],
  study: ["ここで押さえておきたいのは", "What should we remember?", "The speaker is selecting something to retain. Wait for the specific point after は.", "Ask the team to remember what happens if the input is blank.", "【ここで押さえておきたいのは】、入力が空欄の場合の動きです。", "The phrase flags a point to retain during the next part of the discussion."],
  compare: [["ここがポイントです", "Point back to something already said.", null, ["ここがポイントです"]], ["要は", "Restate the gist of the discussion.", null, ["要は、～"]]]
 },
 {
  phrase: "一意に決まる",
  terms: ["～で一意に決まる"],
  core: ["一意性", "Unique result", "Two inputs lead to exactly one result.", "Explain that company code and fiscal year uniquely determine the rate.", "会社コードと年度で、適用する料率が【一意に決まります】。"],
  study: ["一意に決まる", "Could there be a second answer?", "The inputs leave exactly one result. 決まる puts the result in focus.", "Explain that the combination uniquely determines the processing type.", "この組み合わせで、処理区分が【一意に決まります】。", "Exactly one result follows from the combination."],
  compare: [["〜に応じて決める", "Select an option based on a condition.", null, ["～に応じて決める"]], ["〜だけで判定できる", "Check whether the evidence is sufficient.", null, ["～だけで判定できる"]]]
 },
 {
  phrase: "〜に応じて決める",
  terms: ["～に応じて決める"],
  core: ["条件別の選択", "Choose by condition", "The selected input determines which path to take.", "Choose a rate based on the contract type.", "契約の種類【に応じて】、適用する料率を【決めます】。"],
  study: ["〜に応じて決める", "What changes the choice?", "The selected input guides the choice. 決める puts the decision maker in focus.", "Choose a venue according to the number of people attending.", "参加人数【に応じて】会場を【決めます】。", "A different number of people can lead to a different choice."],
  compare: [["一意に決まる", "Only one outcome fits the inputs.", null, ["～で一意に決まる"]], ["〜があれば決められる", "Check whether a decision is possible.", null, ["～があれば～を決められる"]]]
 },
 {
  phrase: "〜があれば決められる",
  terms: ["～があれば～を決められる"],
  core: ["判断の可否", "Can we decide?", "Do the available inputs let us decide?", "Ask whether company code and fiscal year would let you determine the rate.", "会社コードと年度【があれば】、料率を【決められますか】。"],
  study: ["〜があれば決められる", "Can we make a decision?", "Ask whether we can decide given these inputs. It leaves open how we decide.", "Ask whether a screenshot would let us decide on a fix.", "スクリーンショット【があれば】、修正方針を【決められますか】。", "The question asks whether a decision becomes possible with this evidence."],
  compare: [["〜だけで判定できる", "Add だけ to rule out extra inputs.", null, ["～だけで判定できる"]], ["〜できるんじゃないですか", "Suggest that a decision is already possible.", null, ["～できるんじゃないですか"]]]
 },
 {
  phrase: "〜だけで判定できる",
  terms: ["～だけで判定できる"],
  core: ["情報の十分さ", "Is it enough?", "Remove the third field. Are the first two enough?", "Ask whether those two fields alone are enough to identify the applicable rate.", "会社コードと年度【だけで】、どの料率を適用するか【判定できますか】。"],
  study: ["〜だけで判定できる", "Do we need a third field?", "だけで isolates the available information. Would you need a third field?", "Ask whether the log alone tells us if processing succeeded.", "このログ【だけで】処理が成功したかどうか【判定できますか】。", "だけで excludes other evidence from the decision."],
  compare: [["〜があれば決められる", "Ask what becomes possible with the inputs.", null, ["～があれば～を決められる"]], ["〜できるんじゃないですか", "Offer a tentative conclusion.", null, ["～できるんじゃないですか"]]]
 },
 {
  phrase: "〜できるんじゃないですか",
  terms: ["～できるんじゃないですか"],
  core: ["控えめな提案", "Suggest a solution", "You think two fields will do. Invite a response.", "Suggest that the two fields alone might be enough to identify the rate.", "会社コードと年度だけで、どの料率を適用するか【判定できるんじゃないですか】。"],
  study: ["〜できるんじゃないですか", "How would you float an idea?", "You are leaning toward yes. Depending on your tone, this can sound like a challenge.", "Suggest that changing the setting alone might solve the problem.", "設定を変えるだけで解決【できるんじゃないですか】。", "You are offering a possible solution. A gentle tone helps invite disagreement."],
  compare: [["〜だけで判定できる", "Ask neutrally whether the fields suffice.", null, ["～だけで判定できる"]], ["一意に決まる", "State that there is exactly one result.", null, ["～で一意に決まる"]]]
 },
 {
  phrase: "目を通す",
  terms: ["～に目を通す"],
  core: ["ひととおり読む", "Read through", "Let your eyes travel over the document.", "Ask someone to skim the test results before the review.", "レビューの前に、テスト結果に【目を通して】おいてもらえますか。"],
  study: ["目を通す", "How closely should I read?", "Imagine your eyes travelling over the document. The expression suggests a read-through.", "Ask a colleague to look over the changes before the meeting.", "会議の前に、変更箇所に【目を通して】おいていただけますか。", "A quick read-through is enough unless a more detailed review is requested."],
  compare: [["話を通す", "Get someone on board ahead of time.", null, ["～に話を通す"]], ["〜を通して伝える", "Send a message via an intermediary.", null, ["～を通して伝える"]]]
 },
 {
  phrase: "話を通す",
  terms: ["～に話を通す"],
  core: ["事前の相談", "Consult first", "Get the lead on board before making a change.", "Tell your colleague you’ll consult the lead before changing the deadline.", "期限を変更する前に、リーダーに【話を通して】おきます。"],
  study: ["話を通す", "Who needs to know first?", "Make sure the right person knows about the plan or is on board before proceeding.", "Tell your colleague you will consult the manager before changing the plan.", "計画を変更する前に、部長に【話を通して】おきます。", "The manager should hear about the plan before it goes ahead."],
  compare: [["〜を通して伝える", "The person passes the message along.", null, ["～を通して伝える"]], ["筋を通す", "Respect the proper order of consultation.", null, ["筋を通す"]]]
 },
 {
  phrase: "〜を通して伝える",
  terms: ["～を通して伝える"],
  core: ["仲介", "Go through someone", "A message reaches the client through the lead.", "Say that you sent the test results to the client through your lead.", "テスト結果は、【リーダーを通して】お客様に伝えました。"],
  study: ["〜を通して伝える", "Who carries the message?", "Here the team lead is the route the message takes.", "Ask someone to send feedback through the contact person.", "担当者【を通して】ご意見をお伝えください。", "The contact person carries the message onward."],
  compare: [["話を通す", "Consult someone in advance.", null, ["～に話を通す"]], ["目を通す", "Let your eyes pass over a document.", null, ["～に目を通す"]]]
 },
 {
  phrase: "筋が通る",
  terms: ["筋が通る"],
  core: ["論理の一貫性", "Logical consistency", "Trace an unbroken line from cause to result.", "Say that the missing check makes sense if the screen is reset.", "画面が初期化されるのなら、チェックが消えるのも【筋が通ります】ね。"],
  study: ["筋が通る", "Does the explanation hold together?", "The reasoning forms a continuous path from cause to result.", "Say that the new explanation makes sense.", "今の説明なら【筋が通ります】。", "The explanation is coherent from beginning to end."],
  compare: [["筋を通す", "A person acts on a principle.", null, ["筋を通す"]], ["通す・通る", "A test or request passes a checkpoint.", null, ["通す・通るの使い分け"]]]
 },
 {
  phrase: "筋を通す",
  terms: ["筋を通す"],
  core: ["手順と筋道", "Proper procedure", "Consult the right people in the right order.", "Explain why you consulted the person in charge before reporting to the lead.", "【筋を通す】ために、リーダーに報告する前に担当者に相談しました。"],
  study: ["筋を通す", "Whom should we consult first?", "You deliberately follow a principle or the proper procedure. Here it means respecting the order of consultation.", "Explain why you want to speak to the person involved first.", "【筋を通す】ために、まず本人に話しておきたいです。", "You choose to do what is proper, even when a shortcut is possible."],
  compare: [["筋が通る", "An explanation holds together logically.", null, ["筋が通る"]], ["話を通す", "Consult someone before acting.", null, ["～に話を通す"]]]
 },
 {
  phrase: "囲う",
  terms: ["囲う"],
  core: ["周囲の区切り", "Fence in", "Draw a boundary around the garden. The sky stays open.", "Put up a fence around the garden.", "庭を柵で【囲いました】。"],
  study: ["囲う（かこう）", "Where is the boundary?", "柵で names the barrier. The fence separates inside from outside while leaving the top open.", "Say that the work area was fenced off with rope.", "作業場所をロープで【囲いました】。", "The rope defines the perimeter. People can still see into the area."],
  compare: [["覆う", "Cover the surface.", null, ["覆う"]], ["包む", "Bring an outer layer around the contents.", null, ["包む"]]]
 },
 {
  phrase: "覆う",
  terms: ["覆う"],
  core: ["表面を覆う", "Cover", "Lay a cloth across the top of a dish.", "Cover the plate with a cloth.", "皿を布で【覆いました】。"],
  study: ["覆う（おおう）", "What disappears from sight?", "Focus on the surface that disappears beneath the cloth. The same image works for snow covering a roof.", "Report that a dialog covers the entire screen.", "ダイアログが画面全体を【覆っています】。", "The dialog spreads across the surface and hides what is underneath."],
  compare: [["囲う", "Mark out the perimeter.", null, ["囲う"]], ["包む", "Bring the edges around the contents.", null, ["包む"]]]
 },
 {
  phrase: "包む",
  terms: ["包む"],
  core: ["包み込む", "Enclose", "Fold a thin pancake around the duck, cucumber and scallions.", "I wrapped the Peking duck and vegetables in a thin pancake and ate them.", "北京ダックと野菜を薄い皮で【包んで】食べました。"],
  study: ["包む（つつむ）", "What ends up inside?", "中身を皮で包む puts the filling inside. With 〜に包まれる, imagine being inside the surrounding atmosphere.", "Describe the room filling with laughter at the year-end party.", "忘年会の会場は笑い声に【包まれました】。", "Imagine sitting inside the laughter. What surrounds the room takes に."],
  compare: [["覆う", "The top surface is hidden.", null, ["覆う"]], ["巻く", "Follow the turning motion.", null, ["巻く"]], ["挟む", "Hold the filling between two sides.", null, ["挟む"]]]
 },
 {
  phrase: "巻く",
  terms: ["巻く"],
  core: ["巻き付ける", "Wind around", "Follow a scarf as it winds around a neck.", "I wrapped a scarf around my neck.", "首にマフラーを【巻きました】。"],
  study: ["巻く（まく）", "What does the strip turn around?", "首に names the center. Your attention follows the long strip as it turns around that center.", "Tell someone to wind tape around the cable.", "ケーブルにテープを【巻いて】ください。", "The cable is the center and the tape turns around it."],
  compare: [["包む", "Focus on what ends up inside.", null, ["包む"]], ["挟む", "Press from two sides.", null, ["挟む"]]]
 },
 {
  phrase: "挟む",
  terms: ["挟む"],
  core: ["両側から挟む", "Sandwich", "Bring two slices of bread together around the filling.", "Put ham between two slices of bread.", "パンにハムを【挟みました】。"],
  study: ["挟む（はさむ）", "What lies between the two sides?", "Two sides hold something between them. You can also insert a break between two parts of a meeting.", "Suggest taking a short break before continuing.", "少し休憩を【挟んで】から、続きを話しましょう。", "The break sits between two stretches of conversation."],
  compare: [["包む", "Fold the edges around the contents.", null, ["包む"]], ["囲う", "Set a boundary around an area.", null, ["囲う"]]]
 },
 {
  phrase: "とどめる", motif: "limit", terms: ["とどめる","留める（とどめる）","にとどめる","〜にとどめる"],
  core: ["範囲内に収める","Keep within","Draw a boundary around the work you intend to do.","Keep the changes to a minimum.","修正は必要最小限に【とどめます】。"],
  study: ["とどめる","Where will you draw the line?","A person sets the limit in 被害を最小限にとどめる. Compare 被害が小規模にとどまる, which describes the outcome.","Tell the team you’ll only investigate the cause today.","今日は原因の調査に【とどめます】。","に marks the point you choose to stop at."],
  compare: [["とどまる","The impact stays local: 影響は一部にとどまった。"],["とどめる","Someone contains it: 影響を一部にとどめた。"]]
 },
 {
  phrase: "滞る", motif: "queue", terms: ["滞る","とどこおる"],
  core: ["流れの停滞","Stalled flow","Watch the queue build up at one narrow passage.","Approvals are piling up.","承認作業が【滞っています】。"],
  study: ["滞る（とどこおる）","Where does the flow slow down?","A process that should move along smoothly gets held up. Work may still be getting through.","Explain that testing is held up because the data is late.","データの到着が遅れて、テストが【滞っています】。","が marks the process that is falling behind."],
  compare: [["遅れる","Something runs late against a schedule."],["滞る","Progress is held up along the way."]]
 },
 {
  phrase: "せっかく", motif: "memory", terms: ["せっかく","折角","せっかくの","せっかくだし","せっかく〜のに"],
  core: ["機会を生かす","A precious chance","You made the trip. What would make it worthwhile?","We came all this way. Let’s take a photo.","【せっかく】ここまで来たんだし、写真でも撮ろう。"],
  study: ["せっかく","What would you hate to waste?","A rare opportunity, someone’s effort or a kindness matters to you. The ending tells us how things turn out.","Decline a kind invitation because you already have plans.","【せっかく】誘ってくれたのに、その日は予定があるんだ。","のに lets the other person hear your regret."],
  compare: [["せっかく","Value the opportunity or effort."],["どうせなら","Given that we’re doing it anyway, choose the better option."]]
 },
{
  "phrase": "付く",
  "motif": "markInk",
  "terms": [
    "付く",
    "つく"
  ],
  "core": [
    "付く",
    "Leave a mark",
    "Watch the wet seal lift from the paper.",
    "A red mark was left on the paper.",
    "紙に赤い印が【付きました】。"
  ],
  "study": [
    "付く（つく）",
    "What remains when the stamp lifts?",
    "印が付く describes the result. 印を付ける names the action.",
    "You marked the rows that need review.",
    "確認が必要な行に印を【付けました】。",
    "Use を for the mark you added."
  ],
  "compare": [
    [
      "付ける",
      "Someone adds the mark.",
      null,
      [
        "付ける"
      ]
    ],
    [
      "付く",
      "Watch the wet seal lift from the paper.",
      null,
      [
        "付く"
      ]
    ]
  ]
},
{
  "phrase": "くっつく",
  "motif": "magnetPair",
  "terms": [
    "くっつく",
    "くっ付く"
  ],
  "core": [
    "くっつく",
    "Stick together",
    "Two magnets close the gap and move as a pair.",
    "The two magnets stuck together.",
    "二つの磁石が【くっつきました】。"
  ],
  "study": [
    "くっつく",
    "Do they stay together?",
    "触れる can be a moment of contact. くっつく suggests close contact that lasts.",
    "Two buttons are touching. Ask for a little space.",
    "ボタンが【くっついている】ので、少し間隔を空けてもらえますか。",
    "Buttons can be too close even without glue."
  ],
  "compare": [
    [
      "触れる",
      "Touch, even briefly.",
      null,
      [
        "触れる"
      ]
    ],
    [
      "くっつく",
      "Two magnets close the gap and move as a pair.",
      null,
      [
        "くっつく"
      ]
    ]
  ]
},
{
  "phrase": "食いつく",
  "motif": "riverBite",
  "terms": [
    "食いつく",
    "食い付く"
  ],
  "core": [
    "食いつく",
    "Take the bait",
    "A fish lunges for a drifting insect.",
    "A fish took the bait.",
    "魚が餌に【食いつきました】。"
  ],
  "study": [
    "食いつく（くいつく）",
    "What caught their interest?",
    "In casual conversation, an eager response can feel like a fish taking bait.",
    "A teammate immediately showed interest in your idea.",
    "同僚がその案にすぐ【食いつきました】。",
    "案に names what drew the response. Use 興味を示す in a formal report."
  ],
  "compare": [
    [
      "くっつく",
      "Stay close after contact.",
      null,
      [
        "くっつく"
      ]
    ],
    [
      "食いつく",
      "A fish lunges for a drifting insect.",
      null,
      [
        "食いつく"
      ]
    ]
  ]
},
{
  "phrase": "気づく",
  "motif": "spotGap",
  "terms": [
    "気づく",
    "気付く",
    "気が付く",
    "気がつく"
  ],
  "core": [
    "気づく",
    "Notice",
    "Look down the ID column. Which number is missing?",
    "I noticed a gap in the numbering.",
    "番号の抜けに【気づきました】。"
  ],
  "study": [
    "気づく（きづく）",
    "Was the clue already there?",
    "The gap existed before you noticed it. に marks the discovery.",
    "You noticed a duplicate while checking the logs.",
    "ログを確認していて、データの重複に【気づきました】。",
    "The duplicate was already there."
  ],
  "compare": [
    [
      "思いつく",
      "A new idea comes to mind.",
      null,
      [
        "思いつく"
      ]
    ],
    [
      "気づく",
      "Look down the ID column. Which number is missing?",
      null,
      [
        "気づく"
      ]
    ]
  ]
},
{
  "phrase": "思いつく",
  "motif": "newBridge",
  "terms": [
    "思いつく",
    "思い付く"
  ],
  "core": [
    "思いつく",
    "Think of a way",
    "A new footbridge would save a long walk along the river.",
    "I thought of a shortcut.",
    "近道を【思いつきました】。"
  ],
  "study": [
    "思いつく（おもいつく）",
    "What new possibility came to mind?",
    "方法を思いつく presents a new idea. 方法を思い出す retrieves one you knew.",
    "Tell the team you thought of a way to reduce database calls.",
    "データベースへのアクセス回数を減らす方法を【思いつきました】。",
    "Use を for the solution you came up with."
  ],
  "compare": [
    [
      "気づく",
      "Notice an existing clue.",
      null,
      [
        "気づく"
      ]
    ],
    [
      "思いつく",
      "A new footbridge would save a long walk along the river.",
      null,
      [
        "思いつく"
      ]
    ]
  ]
}
]
const firstAddition = map.length
for (const star of additions) {
 map.push(star.core)
 study.push(star.study)
}
const prompts=study.map((d,i)=>[i,d[3],d[4],d[5]]).concat(tests.map(([q,a,why],i)=>[Math.floor(i/2),q,a,why]))

// The sentence itself is the key. A corrected line can never play an older recording.
const LESSON_ID = 'ES-atlas'
const plainLine = line => line.replace(/[【】]/g, '').trim()
// A prompt gives the speaker a job. The image and the reply belong to this situation only.
export const rehearsals = {
 '遡る': [
  ['trace','A batch failed at 02:17. Tell your teammate you’ll trace the logs back to the first warning.','最初の警告が出たところまでログを【遡って】確認してみます。','Follow the record backwards from the failure to its first clue.'],
  ['spring','You found a spring on a hike. Tell a friend how you got there by following the stream.','沢を【遡って】いったら、湧き水を見つけたんです。','You went against the current, toward its source.']
 ],
 'とどめる': [
  ['patch','It’s release day. A teammate wants to refactor too. Suggest fixing only the bug.','今回は不具合の修正だけに【とどめましょう】。','Draw a boundary around the agreed work. Everything else can wait.'],
  ['notebook','A familiar station will soon be torn down. Explain why you’re sketching it.','この駅の姿を記憶に【とどめて】おきたくて、絵を描いているんです。','Keep an image from fading even after the building is gone.']
 ],
 '滞る': [
  ['inbox','Expense claims keep coming in. Explain what’s happening while the approver is away.','承認者が不在で、経費の精算が【滞っています】。','Requests are arriving faster than they can move on.'],
  ['port','Ships are waiting outside the harbor. Report the impact of the crane failure.','クレーンの故障で、荷揚げが【滞っています】。','The cargo is there, but its movement ashore has stalled.']
 ],
 '包む': [
  ['duck','A friend is trying Peking duck for the first time. Show them how to eat it.','皮とネギをこの薄い生地で【包んで】食べるんだよ。','The pancake folds around the crisp skin and scallions.'],
  ['ovation','The concert just ended. Describe what filled the hall as the final note faded.','最後の音が消えると、会場は大きな拍手に【包まれました】。','The applause surrounded everyone in the hall.']
 ],
 'せっかく': [
  ['sunset','You climbed all the way to the lookout. Your friend wants to leave just before sunset. Persuade them to stay.','【せっかく】ここまで登ったんだし、夕日を見ていこうよ。','The effort you’ve already made is a reason to enjoy this chance.'],
  ['snowman','You spent all morning building a snowman. Complain to a friend about the afternoon rain.','【せっかく】作った雪だるまが、雨で溶けちゃった。','The care you put in makes the loss sting.']
 ],
 'あくまで': [
  ['mockup','A client assumes the screen you showed is final. Clarify what the drawing represents.','これは【あくまで】画面のイメージで、まだ確定していません。','Limit what the client should infer from the sketch.'],
  ['runner','The pack sped up halfway through the race. Explain how you stuck to your own pace.','周りがペースを上げても、私は【あくまで】自分のペースで走りました。','Your own pace remained the rule despite pressure to change.']
 ],
 'その都度': [
  ['alerts','A new tester plans to wait until Friday. Ask them to log each bug as soon as they find it.','不具合を見つけたら、【その都度】チケットを切ってください。','Each discovery triggers its own ticket.'],
  ['coffee','A customer asks why the coffee smells so fresh. Explain when you grind the beans.','ご注文が入ると、【その都度】豆をひいています。','Every new order starts a fresh grind.']
 ],
 '束ねる': [
  ['papers','It’s recycling day. Ask a family member to tie the loose newspapers together.','そこの新聞をひもで【束ねて】くれる？','The string turns separate sheets into one bundle you can carry.'],
  ['orchestra','A friend asks what impressed you about the conductor. Describe her ability to bring eighty musicians together.','八十人もの演奏家を【束ねる】力に驚きました。','Many individual players follow one musical direction.']
 ]
}
// One entry per existing star, independent of its position in the sky.
// [English cue, visual motif, situation, marked answer, note after reveal]
export const imagination = {
 '遡る': {
  title:'Against the current',
  scenes:[
   ['Salmon','river','Follow a salmon back toward its spawning grounds.','サケが産卵のために川を【遡ります】。','さかのぼる · 川を marks the path. The fish is a memory cue.'],
   ['Logs','logs','The error is older than today’s batch. Tell your lead what you’ll check.','先週までログを【遡って】確認してみます。','まで gives the oldest point you plan to check.'],
   ['Origin','timeline','The festival began four centuries ago. Trace its roots.','この祭りの起源は四百年前に【遡ります】。','に points to the origin itself.'],
   ['Flashback','timeline','Take your listener back to the night before the release.','話はリリース前夜に【遡ります】。','話は…に遡る opens a flashback.'],
   ['First sign','warning','Ask a teammate to go back as far as the first warning.','最初の警告が出た時点まで【遡って】みてください。','A point in a sequence works just as well as a date.']
  ]
 },
 'とどめる': {
  title:'Set a limit, keep a memory',
  scenes:[
   ['Damage','fire','A small fire breaks out. Describe how the team limited the damage.','初期消火で被害を最小限に【とどめました】。','Think of a firebreak. The team deliberately limited the spread.'],
   ['Patch','limit','Suggest keeping this release to a temporary fix.','今回は暫定対応に【とどめましょう】。','The temporary fix sets the limit. A permanent fix can follow later.'],
   ['Memory','memory','You want to keep this view long after you leave.','この景色を記憶に【とどめて】おきたい。','Here, what you keep is a memory. The image of a boundary becomes a way of retaining it.'],
   ['Advice','memoryNote','A mentor shares a lesson you want to carry with you.','先生の言葉を心に【とどめて】おきます。','心に suggests taking the words to heart.'],
   ['Meeting','note','There’s one minute left. Say you’ll just give an overview.','今日は概要の説明に【とどめます】。','に marks how far the explanation will go.']
  ]
 },
 '滞る': {
  title:'A flow gets held up',
  scenes:[
   ['Water','queue','Fallen leaves collect in a channel. The water barely moves.','落ち葉で水の流れが【滞っています】。','とどこおる · Picture something that should be moving.'],
   ['Review','logs','Three changes are waiting. Explain why the release is late.','レビューが【滞っていて】、リリースが遅れています。','The review process stalls. The release misses its date.'],
   ['Supplies','queue','Heavy snow cuts off deliveries to the village.','大雪で物資の輸送が【滞りました】。','The interrupted flow can be goods in transit.'],
   ['Rent','rent','The landlord hasn’t received the rent for two months.','家賃の支払いが二か月も【滞っています】。','Regular payments can fall into arrears.'],
   ['All clear','pulse','Report that the migration went smoothly.','移行作業は【滞りなく】完了しました。','滞りなく（とどこおりなく）is a useful formal way to report smooth completion.']
  ]
 },
 '包む': {
  title:'What surrounds you?',
  scenes:[
   ['Gift','gift','Wrap a birthday gift in blue paper.','誕生日のプレゼントを青い紙で【包みました】。','つつむ · The gift takes を. The material takes で.'],
   ['Fog','town','At dawn, the whole town disappears into mist.','夜明けの町は霧に【包まれていました】。','From inside the scene, the mist surrounds you.'],
   ['Silence','night','The last train leaves. Silence settles over the station.','終電が出ると、駅は静寂に【包まれました】。','Even the absence of sound can fill a space.'],
   ['Mystery','lake','No one can explain how this lake formed.','この湖の成り立ちは謎に【包まれています】。','The mystery hides the facts like fog hides the town.'],
   ['Tact','pill','Ask a friend to soften a blunt remark.','もう少しオブラートに【包んで】言ってくれない？','Imagine wrapping bitter medicine in a thin edible film. This is a casual request.']
  ]
 },
 'せっかく': {
  title:'A chance worth taking',
  scenes:[
   ['The trip','spa','You came all this way. Suggest a dip in the hot spring.','【せっかく】ここまで来たんだし、温泉にでも入ろうよ。','Close to 来都来了. でも makes this an easygoing suggestion.'],
   ['Fog','fog','You finally made it to the viewpoint. Fuji is nowhere in sight.','【せっかく】来たのに、富士山が全然見えない。','のに turns the effort into disappointment.'],
   ['Punchline','camera','“Let’s take a picture anyway.” “Of what?” Wait a beat…','「【せっかく】だし、写真でも撮ろうよ」「何を？」「霧を。」','The pause sets up a mountain photo. The fog that ruined it becomes the subject.'],
   ['Invitation','note','Politely decline an offer you appreciate.','【せっかく】のお誘いですが、今回は失礼します。','Acknowledge the kindness before declining.'],
   ['Review','logs','You already built a test environment. Suggest trying a failure case too.','【せっかく】テスト環境を作ったんだから、異常系も試してみよう。','んだから turns earlier effort into a reason to act.']
  ]
 },
 'あくまで': {
  title:'Draw the line',
  scenes:[
   ['Estimate','limit','A client takes the rough estimate as the final bill. Clarify.','この金額は【あくまで】概算です。','Limit the status of the figure. The amount itself stays the same.'],
   ['Cause','logs','The logs suggest a cause. It still needs verification.','これは【あくまで】仮説です。','The claim goes no further than a hypothesis.'],
   ['Opinion','note','Give your view without speaking for the whole team.','これは【あくまで】私個人の意見です。','The boundary is who you represent.'],
   ['Example','limit','Show a sample implementation without making it mandatory.','【あくまで】実装例の一つです。','Leave room for alternatives.'],
   ['Resolve','resolve','Despite the objections, she stood by her plan.','彼女は【あくまで】自分の案を貫きました。','Here the line holds firm. With 貫く, the emphasis shifts to persistence.']
  ]
 },
 'その都度': {
  title:'Each time it happens',
  scenes:[
   ['Bell','bell','Whenever the bell rings, the dog runs to the door.','ベルが鳴ると、犬は【その都度】玄関に走っていきます。','そのつど · Pair each ring with one response.'],
   ['Issues','pulse','Ask a new teammate to report problems as they arise.','問題が見つかったら、【その都度】報告してください。','This rules out waiting to send one final summary.'],
   ['Expenses','receipt','Do you need a receipt for each purchase?','買い物をしたら、【その都度】領収書をもらう必要がありますか。','Each purchase is a fresh occasion to ask for a receipt.'],
   ['Lookup','pulse','You look up unfamiliar words as you encounter them.','知らない言葉が出てきたら、【その都度】調べています。','No fixed interval. An unfamiliar word triggers the lookup.'],
   ['Batch','bundle','Suggest sending a single daily summary instead.','【その都度】送らずに、一日分をまとめて送りましょう。','The negative breaks the one-event, one-response pattern.']
  ]
 },
 '束ねる': {
  title:'Many become one',
  scenes:[
   ['Stems','flowers','Tie the flowers together with a ribbon.','花をリボンで【束ねました】。','たばねる · Separate stems become a single bunch.'],
   ['Cables','cables','Ask someone to tidy the cables under the desk.','机の下のケーブルを【束ねて】もらえますか。','The individual cables stay distinct inside the bundle.'],
   ['Hair','bundle','Before cooking, she ties her hair back.','料理を始める前に、髪を後ろで【束ねました】。','The strands gather at one point.'],
   ['Requests','note','Group similar requests into one proposal.','似た要望を【束ねて】、一つの案にまとめました。','First gather the requests, then shape a proposal.'],
   ['Team','bundle','Describe a leader who brings three teams together.','彼は三つの開発チームを【束ねています】。','The tie becomes leadership. The teams still have their own identities.']
  ]
 }
}

// Crossings use phrase keys, so a link never depends on a second copy of a lesson.
// [source, destination, kind in Japanese / English, reason in Japanese / English]
export const crossings = [
 ['遡る','滞る','イメージ','Image','流れに逆らう・流れが鈍る','Go upstream or get held up'],
 ['遡る','とどめる','調査','Work','どこまで調べ、どこで止める？','How far back? Where to stop?'],
 ['遡る','その都度','時間','Time','後から追う・その場で対応','Look back or act each time'],
 ['滞る','とどめる','対比','Contrast','進まない・意図的に抑える','A delay or a deliberate limit'],
 ['滞る','束ねる','仕事','Work','滞った依頼を一つに','Group pending requests'],
 ['とどめる','あくまで','限定','Scope','行動の限度・発言の範囲','Limit an action or a claim'],
 ['とどめる','包む','イメージ','Image','内に保つ・外から囲む','Keep in or surround'],
 ['あくまで','せっかく','会話','Dialogue','範囲を守る・機会を生かす','Stick to scope or do more'],
 ['あくまで','遡る','調査','Work','仮説から過去の記録へ','Check a hypothesis against old logs'],
 ['せっかく','包む','場面','Scene','霧の中の景色','Views in the mist'],
 ['せっかく','その都度','機会','Occasion','貴重な一度・毎回','A special chance or every time'],
 ['その都度','束ねる','対比','Contrast','一件ずつ・一つにまとめる','One by one or as a group'],
 ['束ねる','包む','動作','Action','花束を作って紙で包む','Tie the stems, then wrap them']
]

// Keep the spoken lines here so the standalone PC exporter still uses one file.
export const orgReview = [
 ['この画面の組織構成を説明していただけますか。',
  '事業部を頂点に、本部、部の順に【枝分かれする】三階層のツリー構造になっています。'],
 ['本部と部を選んだ後で、事業部を変更するとどうなりますか。',
  '事業部の変更に【連動して】本部の候補が切り替わります。選択済みの本部と部はいったんクリアされます。'],
 ['事業部を選んで「全部」にすると、どこまでが対象になりますか。',
  '選択した事業部【自体に加えて】、その配下にあるすべての本部と部が対象になります。'],
 ['選択した組織の配下のデータを取得してください。',
  '念のため確認させてください。選択した組織【自体も含めますか】。また、直下だけでなく、さらに下の階層も対象でしょうか。'],
 ['送信時に対象範囲をどうやって確定しますか。',
  '組織コードで組織を一意に特定できるのであれば、送信時点の組織コードと対象区分の【組み合わせに基づいて】、サーバー側で対象組織を取得するのがよいと思います。']
]
export const orgExamples = [
 '事業部の【配下にある】本部と部をすべて取得します。',
 '事業部の【直下にある】本部だけを表示します。',
 'この部はどの本部に【属していますか】。',
 '上位組織の選択に【連動して】、下位の候補が切り替わります。',
 '組織と対象区分の【組み合わせによって】、検索範囲が変わります。',
 '選択した本部を【起点として】、下位組織をたどります。',
 '今回は本部【までを対象とし】、部は除外します。',
 '下位組織に加えて、選択した組織【自体も含めます】。',
 'この親ノードの下に、子ノードが二つ【ぶら下がっています】。',
 'ここから二つの経路に【枝分かれします】。',
 '組織の再編【に伴い】、承認ルートも変わります。',
 '送信時点の選択内容【に基づいて】、対象範囲を確定します。',
 '候補を、選択した本部に属する部【に絞り込みます】。',
 'このコードだけで組織を【一意に特定できますか】。'
]

// Stable keys let scenes and the standalone audio pack share exact spoken lines.
export const fitLines = {
 braces: ['開き波括弧と閉じ波括弧は【対になっています】。閉じ波括弧が一つ足りません。','この靴と【対になる】もう片方が見つかりません。'],
 mapping: ['この画面項目に【対応する】のは、どのカラムですか。','この鍵に【対応する】ロッカーはどれですか。'],
 device: ['スマホとイヤホンを【ペアリングします】。','【ペアリング】は済んでいますが、まだ接続されていません。'],
 equal: ['入力されたコードと登録済みのコードが【一致しています】。','二人の証言が【一致しました】。'],
 criteria: ['金額と状態の両方の条件に【合致する】レコードを抽出します。','この物件は希望の条件に【合致しています】。'],
 scope: ['選択した範囲に【該当する】レコードだけを取得します。','次の項目のうち、ご自身に【該当する】ものを選んでください。'],
 pipe: ['この排水口に【合う】サイズの排水管はありますか。','この勉強法は自分に【合っています】。'],
 puzzle: ['最後のピースがぴったり【はまりました】。','このふたは、ちゃんと【はまっていません】。'],
 gears: ['二つの歯車がようやく【噛み合いました】。','どうも質問と回答が【噛み合っていません】ね。'],
 pay: ['担っている責任に【見合った】報酬を希望しています。','時間と労力に【見合う】成果が得られました。'],
 balance: ['左右の重さがちょうど【釣り合っています】。','仕事量と給料が【釣り合っていない】と感じます。'],
 effort: ['これだけ運んで報酬がこれだけじゃ、【割に合わない】よ。','準備に丸一日かかるなら、ちょっと【割に合いません】ね。'],
 scarf: ['そのマフラー、よく【似合っています】ね。','その髪型、すごく【似合う】ね。'],
 taste: ['チーズとはちみつは【相性がいい】ですね。','このツールは既存のシステムと【相性がいい】です。'],
 custom: ['謎解きが大好きな君には、【おあつらえ向き】の仕事だね。','今日は風もなくて、散歩には【おあつらえ向き】の天気ですね。']
}


// Meaning in Motion. The offline pack exporter imports this file directly on PC.
export const verbLines = {
 offset:['印刷すると、文字の位置が少し右に【ずれます】。','リリースの日程が一週間後ろに【ずれました】。'],
 detach:['シャツのボタンが一つ【外れています】。','この案件の担当から【外れる】ことになりました。'],
 stray:['船が予定の航路から【逸れました】。','少し話が本題から【逸れました】ね。'],
 conflict:['会議の開始時刻について、二人の認識が【食い違っています】。','設計書の記載と実際の動作が【食い違っています】。'],
 diverge:['予算と実績が次第に【乖離しています】。','現場の実態と運用ルールが大きく【乖離しています】。'],
 chip:['カップの縁が少し【欠けています】。','この案は具体性に【欠けています】。'],
 skip:['三ページの次が五ページで、四ページが【抜けています】。','手順書から、バックアップを取る手順が【抜けています】。'],
 leak:['パイプの継ぎ目から水が【漏れています】。','一部の取引先が集計対象から【漏れていました】。'],
 short:['四人いるのに、椅子が一脚【足りません】。','原因を特定するには、この情報だけでは【足りません】。'],
 shortage:['倉庫の在庫が【不足しています】。','テスト環境の空き容量が【不足しています】。'],
 receive:['相手のサーブを両腕で【受けました】。','先ほど、利用者から問い合わせを【受けました】。'],
 accept:['今回のレビューは私が【引き受けます】。','その条件では、ちょっと【引き受けられません】。'],
 inherit:['祖父から時計作りの技を【受け継ぎました】。','この製品は前のモデルの使いやすさを【受け継いでいます】。'],
 handover:['前の担当者から夜間の監視業務を【引き継ぎました】。','画面を開き直しても、前回の検索条件を【引き継ぎます】。'],
 basis:['負荷試験の結果を【踏まえて】、同時接続数の上限を見直します。','先日のご指摘を【踏まえて】、説明の順番を変えました。'],
 only:['入場できるのは会員に【限ります】。','今回の修正は、検索画面に【限ります】。'],
 narrow:['候補を二つに【絞りました】。','まず、調査対象を昨日のログに【絞りましょう】。'],
 curb:['夜なので、音量を少し【抑えました】。','メモリの使用量を【抑える】ために、分割して処理します。'],
 contain:['防火扉のおかげで、火災の被害を一室だけに【とどめる】ことができました。','今日は概要の説明に【とどめて】おきます。'],
 restrict:['ロープの長さが、犬の動ける範囲を【制約しています】。','既存の仕様が、設計の自由度を【制約しています】。'],
 join:['ケーブルでパソコンとモニターを【つなぎます】。','担当者に電話を【つないで】いただけますか。'],
 link:['この橋は川の両岸を【結んでいます】。','新しい取引先と契約を【結びました】。'],
 tangle:['二本の凧糸が【絡んで】しまいました。','複数の要因が【絡んでいる】ので、切り分けが必要です。'],
 involved:['この家の建設には多くの人が【関わっています】。','この変更は、予算の計算にも【関わってきます】。'],
 associate:['一つの組織に複数の社員番号が【紐付いています】。','この注文はどの会員に【紐付いていますか】。']
}


// Flow & Blockage. Keep these lines accessible to the standalone PC exporter.
export const flowLines = {
 clog:['排水管にごみが【詰まって】、水が流れません。','新人には、作業で【詰まったら】いつでも聞いてくださいと伝えました。'],
 pack:['箱に本を【詰めました】。','実装に入る前に、仕様の細かいところを【詰めて】おきましょう。'],
 filter:['フィルターが【目詰まりして】、風が弱くなっています。','プリンターのノズルが【目詰まりしている】ようです。'],
 blocked:['倒木で道が【塞がっています】。','今ちょっと手が【塞がっている】ので、後でこちらから声をかけますね。'],
 seal:['漏れないように、テープで穴を【塞ぎました】。','通路を【塞がない】ように、荷物を端に寄せてください。'],
 interrupt:['雲が日差しを【遮りました】。','お話を【遮って】しまって、すみません。'],
 snag:['セーターの袖が釘に【引っかかりました】。','入力チェックに【引っかかって】、登録できませんでした。'],
 wedge:['ソファがドアのところで【つかえて】、中に入りません。','途中で何度も【つかえながら】、日本語で説明しました。'],
 pinch:['リュックのひもがエレベーターのドアに【挟まりました】。','説明の途中に休憩が【挟まります】。'],
 stall:['部長のところで承認が【滞っています】。','担当者が不在でも、業務が【滞らない】ようにしておきたいです。'],
 pile:['排水が追いつかず、水が【溜まってきました】。','未処理のデータがキューに【溜まっています】。'],
 traffic:['合流地点の手前で車が【渋滞しています】。','事故の影響で高速道路が【渋滞している】ので、電車で行きます。'],
 lag:['リクエストが多すぎて、処理が【追いついていません】。','聞き取れてはいるんですが、意味の理解が【追いつかない】んです。'],
 impasse:['迷路の中で【行き詰まって】しまいました。','原因の調査に【行き詰まった】ので、別の角度から見直します。'],
 options:['どの手も使えなくなり、【手詰まり】です。','思いつく方法はすべて試しましたが、今のところ【手詰まり】です。'],
 stranded:['車が雪にはまって【立ち往生しています】。','必要な資料が手元になくて、説明の途中で【立ち往生して】しまいました。'],
 resolve:['事故車の移動が終わり、渋滞が【解消されました】。','設定を見直したところ、接続の問題が【解消されました】。'],
 remove:['排水口から落ち葉を【取り除きました】。','集計の前に、重複した行を【取り除きます】。'],
 breakthrough:['別の出口を見つけて、状況を【打開しました】。','交渉の行き詰まりを【打開する】ために、別の案を出しました。'],
 overcome:['選手が最後のハードルを【乗り越えました】。','チーム全員で協力して、この難局を【乗り越えました】。']
}
export const labLines = {
 steady:'入力されたデータは、滞りなく処理されています。',
 idle:'現在、入力はなく、処理待ちのデータもありません。',
 growing:'後続処理がボトルネックになっています。このままでは処理が追いつかず、未処理のデータが溜まっていきます。',
 held:'処理は進んでいますが、流入量と処理量が同じなので、滞留件数は減っていません。',
 stopped:'処理が止まっています。入力は続いているので、未処理のデータが増えていきます。',
 frozen:'処理が止まっていて、未処理のデータが残っています。',
 closed:'処理を停止しています。現在、処理待ちのデータはありません。',
 draining:'処理能力に余裕ができたので、このペースなら滞留分を徐々に減らせます。',
 recovered:'滞留していたデータの処理が終わり、通常の状態に戻りました。',
 cleared:'滞留していたデータはすべて処理されました。現在、新しい入力はありません。'
}


export const walkDiary = [
 '夕暮れ時、公園を散歩していた。',
 '芝生の周りを歩いていると、あずまやの脇に自転車が止めてあった。',
 'そのそばで、一組のカップルが夢中でキスをしていた。',
 '僕は芝生の周りを歩いていた。',
 '二人には、もう周りが見えていなかった。',
 '人目を気にしていたのは、なぜか僕のほうだった。',
 '二周目は、少し遠回りした。'
]
// One audio key per diary. Each sentence points to an existing From Life drawing.
export const diaries = [{
 title:'周りが見えない二人', lines:walkDiary,
 scenes:['lawnLap','lawnLap','lostInKiss','lawnLap','lostInKiss','lostInKiss','secondLap']
}]
export const lifeLines = {
 lawnLap:['僕は芝生の【周りを歩いていた】。','芝生の周りを【一周した】。'],
 lostInKiss:['二人には、もう【周りが見えていなかった】。','すっかり【二人の世界に入っていた】。'],
 secondLap:['二周目は、少し【遠回りした】。','二周目は、あずまやの前を【通らないようにした】。'],
 riverFork: ["川がここで二つに【枝分かれしています】。","この先で川が左右に【分かれます】。"],
 statusRoute: ["承認状況によって処理が【分岐します】。","承認済みなら送信し、未承認なら【保留にします】。"],
 traceUp: ["E部から親を一つずつ【たどる】と、A事業部に行き着きます。","E部からB本部を経て、A事業部まで【さかのぼります】。"],
 traceDown: ["A事業部からB本部を経由して、E部まで組織図を【たどっていきます】。","E部はB本部の【直下にあります】。"],
 spinOff: ["元のデザインから二つの新しいデザインが【派生しました】。","このカップを【もとにして】、取っ手付きとふた付きの二種類を作りました。"],
 prune: ["庭師が枯れた枝を【切り落としました】。","庭師が果樹を【剪定しています】。"],
 rail: ["電車が鉄橋を【渡ってる】よ。", "今、電車が鉄橋を【通っている】ところです。"],
 data: ["今回処理するのは、指定した条件に【該当する】7件だけです。", "指定した条件を【満たす】レコードは7件しかありません。"],
 listen: ["聞き取れてはいるんですが、理解が【追いつかない】んです。", "聞こえてはいるんですが、意味を理解するのに【少し時間がかかる】んです。"],
 incident: ["今回の障害対応【を通じて】、ログを残すことの大切さを実感しました。", "ログがあった【おかげで】、IDの重複が原因だと分かりました。"],
 permit: ["5キロ以上という条件に【該当する】のは、BさんとCさんです。", "5キロちょうどでも【対象になる】ので、BさんとCさんがもらえます。"],
 creek: ["落ち葉は流されているのに、サケは川を【遡って】います。", "サケが流れに【逆らって】泳いでいます。"],
 arch: ["自転車であの橋を【くぐりました】。", "自転車であの橋の下を【通りました】。"],
 filter: ["店舗と発送状況【で絞り込む】と、1件だけ残ります。", "両方の条件に【該当する】のは、A店の未発送の注文だけです。"],
 relay: ["会議の時間が変わったことは、リーダー【を通して】お客様に伝えました。", "リーダーに、新しい会議の時間をお客様に【伝えてもらいました】。"],
 clay: ["陶芸教室での練習【を通じて】、器の形を整えるコツをつかみました。", "何度も作っている【うちに】、きれいな形の器が作れるようになりました。"],
 gateway: ["外部システムから、API【経由で】注文データを3件取得しました。", "外部システムのAPIを【呼び出して】、注文データを3件取得しました。"],
 approval: ["経費の申請がようやく【通りました】。", "経費の申請はすでに【承認されました】。"],
 stems: ["花をリボンで【束ねました】。", "彼女は個性の強いメンバーをうまく【束ねています】。"],
 shift: ["写真の位置が少し右に【ずれています】。", "写真をもう少し左に【ずらして】もらえますか。"],
 handover: ["午前の担当者から電話対応を【引き継ぎました】。", "午後の担当者に電話対応を【引き継いで】から、退勤しました。"],
 isolate: ["原因を【切り分ける】ために、ケーブルだけ交換しました。", "別のケーブルでは映るので、ケーブルに【問題がありそうです】。"],
 replace: ["古い時刻表を新しいものに【差し替えました】。", "添付ファイルを最新版に【差し替えて】ください。"],
 each: ["来客があれば、【その都度】、受付簿に記入します。", "一日の終わりに【まとめて】入力します。"],
 overflow: ["お湯を出しっぱなしにしていたら、浴槽からお湯が【あふれて】しまいました。", "駅前はお祭りに来た人で【あふれて】いました。"],
 parking: ["車が白線から少し【はみ出しています】。", "文字がボタンの枠から【はみ出しています】。"],
 leak: ["ホースの途中から水が【漏れています】。", "私の名前が参加者リストから【漏れていました】。"],
 tilt: ["荷物が左側に【偏っている】ので、船が傾いています。", "一部のメンバーに負担が【偏っています】。"],
 spill: ["すみません、コーヒーを【こぼしちゃいました】。", "カップが倒れて、コーヒーが【こぼれました】。"],
 collapse: ["せっかく作った積み木の塔が【崩れて】しまいました。", "仕様変更で、設計の前提が【崩れました】。"],
 runners: ["オレンジの選手が前の選手に【追いつきました】。", "今、二人が【横に並びました】。"],
 crossing: ["目の前を鹿が【横切った】んです。", "鹿が道路を【走って渡って】いきました。"],
 detour: ["工事中の区間を【迂回しました】。", "この先が通れなくて、ちょっと【遠回りした】んだ。"],
 regatta: ["2号艇が1号艇を【追い越しました】。", "ここで2号艇が【先頭に立ちました】。"],
 passing: ["ちょうど目の前で電車が2本【すれ違いました】。", "今、反対方向の電車と【すれ違った】よ。"],
 retreat: ["落石で先に進めなかったので、そこで【引き返しました】。", "仕方がないから、【来た道を戻った】よ。"],
 webcam: ["今、うちの猫が画面を【横切っちゃいました】。", "すみません、猫が【映り込んじゃいました】ね。"],
 backlog: ["ようやく注文の処理が【追いつきました】。", "未処理の注文は【ゼロになりました】。"],
 forgotten: ["駅の手前で定期券を忘れたことに気づいて、家に【引き返しました】。", "定期を忘れて、家まで【取りに戻った】んです。"],
 mismatch: ["私は納期の話をしていたんですが、どうも話が【すれ違っていた】ようです。", "少し話が【かみ合っていない】ようなので、納期についてもう一度確認させてください。"],
 sales: ["4月に累計販売台数でBがAを【追い越しました】。", "4月末時点で、Bの累計販売台数はAを30台【上回りました】。"],
 reroute: ["障害が発生した中継点Aを【迂回して】、B経由でデータを送りました。", "B経由のルートに【切り替えました】。"],
 fixture: ["下書きが1件、承認済みの申請が2件、すでに登録されている【とします】。","この3件が登録されている【ことを前提に】、検索の動作を確認します。"],
 locked: ["申請が【承認済みであれば】、編集ボタンは押せない仕様です。","ステータスが承認済み【の場合は】、編集ボタンが無効になります。"],
 expected: ["条件を指定せずに検索した場合、【期待結果】は3件すべてが表示されることです。","検索条件を指定せずに検索すると、3件すべてが【表示されること】。"],
 inference: ["この条件だと、3件とも【表示されるんじゃないでしょうか】。","この場合、3件とも【表示される想定でしょうか】。"],
 observed: ["期待結果は3件ですが、【実際には】2件しか表示されません。","条件を指定せずに検索すると、下書きの1件【だけが表示されません】。"],
 request: ["お客様から、検索条件が未指定の場合はエラーを表示してほしい【との要望がありました】。","お客様はエラー表示を【ご希望です】が、現行の仕様を変更するということでよろしいでしょうか。"],
 carton: ["箱の中、もう【空っぽ】だよ。","この箱はもう【空】です。"],
 unfilled: ["取引先名が【未入力の状態で】、検索ボタンを押しました。","取引先名を【空欄のまま】にして検索しました。"],
 spaces: ["上は【空文字列】ですが、下にはスペースが2つ入っています。","スペースだけの場合も、【未入力として扱う】のでしょうか。"],
 property: ["一つ目には名前の項目がなく、二つ目には【明示的にヌルが設定されています】。","項目自体が【返ってきていない】のか、値がヌルなのかを確認します。"],
 falsy: ["この判定だと、ゼロやフォールス【まで未入力とみなされてしまいます】。","どの値を【未入力として扱う】か、確認させてください。"],
 column: ["備考列の値が【ヌルのレコード】だけを抽出します。","備考がヌルなのは、【先頭の1件だけ】です。"],
 ducklings: ["子ガモは【3羽とも】親ガモのところに着いたよ。","ほら、【みんな】ちゃんとついてきたよ。"],
 blooms: ["つぼみが五つあって、【そのうち二つ】が咲きました。","まだ【二つしか】咲いていません。"],
 cafeChoice: ["コーヒー、ホットにする？【それとも】アイスにする？","ホットとアイス、【どっちにする】？"],
 biscuits: ["お皿にクッキーを【2枚ずつ】のせてね。","お皿【1枚につき】、クッキーは2枚でお願い。"],
 postboxes: ["3通の手紙を【それぞれの宛先】のポストに入れました。","部屋番号を確認して、【該当するポスト】に手紙を入れました。"],
 angler: ["今日は【1匹も】釣れなかったよ。","今日は【さっぱり】釣れなかったなあ。"],
 csvChoice: ["1件でもエラーがあれば全件取り消す想定ですか。【それとも】正常なデータだけ登録する想定ですか。","全件取り消しと正常分だけの登録、【どちらの仕様でしょうか】。"],
 threeHits: ["指定したデータは【3件とも】表示されました。","指定した3件は【漏れなく】表示されています。"],
 dispatch: ["売上表と経費表を【それぞれ】営業部と経理部に送ってください。","【売上表は営業部に、経費表は経理部に】送ってください。"],
 noHits: ["この条件に該当するデータは【1件もありません】。","検索結果は【0件】でした。"],
 chunks: ["6件のデータを【2件ずつ】送信します。","【1回に2件】、合計3回に分けて送信します。"],
 twoErrors: ["【5件のうち2件】で取り込みに失敗しました。","取り込みに失敗したのは、【2番と4番だけ】です。"],
 borderLake: ["この湖は二つの県に【またがっています】。","県境が湖の中を【通っています】。"],
 monthEnd: ["このバッチは【月をまたいで】実行されます。","3月31日の夜に始まって、【翌月の1日】に終わります。"],
 manyDepts: ["同じ本部内で、【複数の部を同時に選択できます】。","同じ本部の中で、【二つの部を一緒に】選べました。"],
 acrossDepts: ["【本部をまたいで】複数の部を選択できる想定ですか。","【所属する本部が違っても】、一緒に選べるという認識で合っていますか。"],
 orderJoin: ["必要なデータは【複数のテーブルにまたがっています】。","注文テーブルと明細テーブルを注文番号で【結合して】取得します。"],
 wideHeading: ["この見出しは【3列にまたがっています】。","上の段の【三つのセルを結合して】、見出しを一つにしています。"],
 tips: ["子を持たないノードを【葉ノード】と呼びます。","Fも、ここで枝が終わるので、【末端のノード】です。"],
 innerNode: ["子ノードを一つでも持つノードを【内部ノード】と呼びます。","CはAの【子ノード】で、Gの【親ノード】です。"],
 treeEdge: ["BとDを結ぶ線を【枝】、または【エッジ】と呼びます。","Dの【親ノード】はBです。"],
 forkNode: ["Bのところで二つに【枝分かれしています】。","Bの【直下】には、DとEの二つの子ノードがあります。"],
 treeRoot: ["親を持たないAが【ルートノード】です。","Eから親を【たどっていくと】、Bを経てAに着きます。"],
 foldNode: ["Bを【折りたたんでも】、子ノードは残っています。","Bをもう一度【展開すると】、DとEが表示されます。"],
 pupHere: ["あっ、犬がこっちに【走ってきた】！","犬が私のところに【駆け寄ってきた】よ。"],
 pupAway: ["犬が向こうへ【走っていった】よ。","犬がどんどん【離れていった】ね。"],
 waterReturn: ["ここで待ってて。ちょっと水を【買ってくる】ね。","水を【買ったらすぐ戻る】よ。"],
 waterOnward: ["この先、自販機がないから、ここで水を【買っていこう】。","ここで水を【買ってから】登ろう。"],
 chillTea: ["お客さんが来る前に、お茶を【冷やしておく】ね。","お茶、先に【冷やしとく】ね。"],
 airWindow: ["まだ換気したいから、窓はそのまま【開けておいて】。","もう少し、窓を【開けたままにして】くれる？"],
 riseToNow: ["ここ数か月で、問い合わせがだんだん【増えてきました】。","問い合わせの件数は、1月の8件から3月には【18件に増えました】。"],
 riseAhead: ["今後も問い合わせは【増えていく】見込みです。","この調子だと、来月はさらに【増えそうです】。"],
 causeAppears: ["失敗するケースの共通点が【見えてきました】。","どの環境でも、2回目に【エラーが出るようです】。"],
 checkReturn: ["ちょっと隣の部屋で、担当者に【確認してきます】。","担当者に【確認してから戻ります】。"],
 checkInOrder: ["では、上から順に一つずつ【確認していきます】。","【まず】入力、【次に】判定、最後に出力を確認します。"],
 checkBefore: ["明日の会議までに、数字を【確認しておきます】。","明日の会議で使う数字は、【今日中に確認します】。"]
}

// Speaker intention changes while the three visible, searchable records stay the same.
// The desktop 1.49.1 literal reader takes all From Life lab text from here.
export const stanceLines={
 treeSingle:'子が一つでも、Bは内部ノードです。',
 treeLeaf:'子がなくなったので、Bは葉ノードになりました。',
 treeSolo:'Aはルートノードであり、葉ノードでもあります。',
 verify:'仕様どおりなら、3件とも【表示されるはずですが】、この認識で合っていますか。',
 soft:'3件とも【表示されるはずだと思うのですが】、いかがでしょうか。',
 discuss:'この条件だと、3件とも【表示されるんじゃないでしょうか】。',
 open:'条件を指定せずに検索した場合、【どのような動作を想定していますか】。',
 design:'この場合、3件とも【表示される想定でしょうか】。',
 check:'3件とも表示される【という認識でよろしいでしょうか】。',
 infer:'条件を何も指定していないので、3件とも【表示されるはずです】。',
 spec:'仕様上、条件を指定せずに検索すると、【全件表示されます】。',
 compare:'【期待結果は3件ですが】、実際には2件しか表示されません。'
}

export const treeLabLines=[stanceLines.treeSingle, stanceLines.treeLeaf, stanceLines.treeSolo]

// Each scene has two points in time. Keep all spoken lines here for the standalone audio exporter.
// id, class, dictionary form, polarity, English cue, sentence lead, then two takes:
// [time, request for background, ordinary question, plain predicate, polite predicate].
export const grammarScenes = [
 ['bakery','名詞','定休日',true,'The bakery closes every Tuesday.','あの店は',
  ['今日','どうして隣のパン屋さんまで行くんですか。','今日、パン屋さんは営業日ですか。','定休日だ','定休日です'],
  ['昨日','どうしてパンを買わずに帰ったんですか。','昨日、パン屋さんは営業日でしたか。','定休日だった','定休日でした']],
 ['price','い形容詞','高い',true,'The price is higher than you expected.','思ったより',
  ['今','そのコート、買わないんですか。','値段はどうですか。','高い','高いです'],
  ['昨日','あのコート、結局買わなかったんですか。','値段はどうでしたか。','高かった','高かったです']],
 ['room','な形容詞','静か',true,'You can concentrate here, away from the traffic.','この部屋は',
  ['今','どうしてここで勉強するんですか。','この部屋はどうですか。','静かだ','静かです'],
  ['昨日','昨日はずいぶん仕事が進みましたね。','昨日、この部屋はどうでしたか。','静かだった','静かでした']],
 ['bus','動詞','出る',true,'Your bus leaves at seven.','バスは七時に',
  ['明日','明日はどうしてそんなに早く起きるんですか。','明日のバスは何時に出ますか。','出る','出ます'],
  ['今朝','今朝はどうして早く家を出たんですか。','今朝のバスは何時に出ましたか。','出た','出ました']],
 ['ticket','名詞','指定席',false,'Seats are first come, first served.','この席は',
  ['今日','なぜ早くから並ぶんですか。','今日は指定席ですか。','指定席じゃない','指定席じゃないです'],
  ['昨日','どうして昨日は立っていたんですか。','昨日は指定席でしたか。','指定席じゃなかった','指定席じゃなかったです']],
 ['soup','い形容詞','辛い',false,'The curry looks fiery, but it is mild.','見た目ほど',
  ['今','子どもも食べられるんですか。','このカレーは辛いですか。','辛くない','辛くないです'],
  ['さっき','辛い物が苦手なのに、全部食べたんですか。','カレーは辛かったですか。','辛くなかった','辛くなかったです']],
 ['map','な形容詞','便利',false,'There is only one train an hour.','ここは交通があまり',
  ['今','どうして車が必要なんですか。','駅までの交通は便利ですか。','便利じゃない','便利じゃないです'],
  ['当時','なぜあの町から引っ越したんですか。','当時、交通は便利でしたか。','便利じゃなかった','便利じゃなかったです']],
 ['mail','動詞','届く',false,'The verification email is missing.','確認メールが',
  ['今','登録はどこで止まっているんですか。','確認メールは届きますか。','届かない','届きません'],
  ['昨日','昨日、登録できなかったのはなぜですか。','昨日、確認メールは届きましたか。','届かなかった','届きませんでした']],
 ['shift','名詞','当番',true,'It is your turn to lock up.','戸締まりの',
  ['今日','今日は最後まで残るんですか。','今日は何の当番ですか。','当番だ','当番です'],
  ['昨日','昨日はどうして帰りが遅くなったんですか。','昨日は何の当番でしたか。','当番だった','当番でした']],
 ['wind','い形容詞','強い',true,'The wind makes cycling difficult.','風が',
  ['今','今日は自転車で行かないんですか。','外の風はどうですか。','強い','強いです'],
  ['今朝','今朝はどうして歩いてきたんですか。','今朝の風はどうでしたか。','強かった','強かったです']],
 ['case','な形容詞','大切',true,'This watch has sentimental value.','この時計はとても',
  ['今','古いのに修理して使うんですか。','この時計は大切ですか。','大切だ','大切です'],
  ['子どもの頃','子どもの頃、どうして毎晩枕元に置いていたんですか。','子どもの頃もこの時計は大切でしたか。','大切だった','大切でした']],
 ['rain','動詞','降る',true,'Rain explains the umbrella or the puddles.','雨が',
  ['今夜','晴れているのに、傘を持っていくんですか。','今夜の天気はどうですか。','降る','降ります'],
  ['昨夜','どうして道がぬれているんですか。','昨夜はどんな天気でしたか。','降った','降りました']],
 ['glass','名詞','ガラス',false,'The cup is made of clear plastic.','このコップは',
  ['今','落としても割れにくいんですか。','このコップはガラスですか。','ガラスじゃない','ガラスじゃないです'],
  ['さっき','あれだけ派手に落として、割れなかったんですか。','さっきのコップはガラスでしたか。','ガラスじゃなかった','ガラスじゃなかったです']],
 ['bag','い形容詞','重い',false,'The large parcel is almost empty.','見た目ほど',
  ['今','一人で運べるんですか。','その荷物は重いですか。','重くない','重くないです'],
  ['昨日','あの大きな箱を一人で運んだんですか。','荷物は重かったですか。','重くなかった','重くなかったです']],
 ['puzzle','な形容詞','簡単',false,'The last puzzle takes several tries.','最後の問題は',
  ['今','まだ考えているんですか。','最後の問題は簡単ですか。','簡単じゃない','簡単じゃないです'],
  ['昨日','昨日はどうして時間が足りなかったんですか。','最後の問題は簡単でしたか。','簡単じゃなかった','簡単じゃなかったです']],
 ['gate','動詞','開く',false,'The automatic door stays shut.','自動ドアが',
  ['今','入口でどうしたんですか。','自動ドアは開きますか。','開かない','開きません'],
  ['さっき','どうして裏口から入ったんですか。','さっき、自動ドアは開きましたか。','開かなかった','開きませんでした']]
]
export function grammarTurn(scene, past, explain = true) {
 const [time,why,ask,plain,polite] = scene[past ? 7 : 6]
 const na = plain.endsWith('だ') && (scene[1] === '名詞' || scene[1] === 'な形容詞')
 const stem = na ? plain.slice(0,-1)+'な' : plain
 const ending = explain ? stem+'んです' : polite
 return {time, question:explain ? why : ask, plain, stem, na, ending, answer:scene[5]+ending+'。'}
}

// Keep the lab inventory here so the standalone audio kit can enumerate every line.
// [dictionary form, context, stem before たい, negative, past, English cue]
// A missing verb stem selects the い-adjective path.
export const labWords = [
 ['高い','このコートは','','','','coat price'],
 ['行く','山に','行き','行かない','行った','go to the mountains'],
 ['食べる','カレーを','食べ','食べない','食べた','eat curry'],
 ['いい','天気が','','','','good weather'],
 ['買う','切符を','買い','買わない','買った','buy a ticket'],
 ['書く','手紙を','書き','書かない','書いた','write a letter'],
 ['見る','映画を','見','見ない','見た','watch a movie'],
 ['する','練習を','し','しない','した','practice'],
 ['読みやすい','この本は','','','','easy to read'],
 ['使いにくい','この道具は','','','','hard to use']
]
export function labForm(word,{want=false,negative=false,past=false,explain=false}={}){
 const [base,lead,stem,neg,ta]=word
 const steps=[base]
 let value=base
 const adjectiveStem=s=>s==='いい'?'よ':s.slice(0,-1)
 const change=s=>{ steps.push(s); value=s }
 if(stem && want) change(stem+'たい')
 const adjective=!stem||want
 if(negative) change(adjective?adjectiveStem(value)+'くない':neg)
 if(past) change(adjective||negative?adjectiveStem(value)+'かった':ta)
 if(explain) change(value+'んです')
 return {steps,value,line:lead+value+'。'}
}
// Each event specifies the performer, plus the role of the second person.
// The tuple order of the two names is fixed within one scene, independent of sentence order.
export const labEvents = [
 ['clock','残業した','私','課長',[
  ['give','help',1,'課長に残業してもらった。','課長が残業。私はその助けを受けた。'],
  ['give','help',0,'課長は私に残業してもらった。','私が残業。助かったのは課長。'],
  ['give','allow',0,'課長に残業させてもらった。','私は希望して残業。課長が許可した。'],
  ['act','force',0,'また課長に残業させられてさ。','課長の指示で私が残業。自分の意に反する響きがある。'],
  ['act','cause',0,'課長が私に残業させたんだよ。','課長が指示を出し、残業したのは私。'],
  ['act','active',1,'課長が残業した。','「が」の前が残業した人。']
 ]],
 ['paper','設計書を直した','課長','私',[
  ['act','affected',0,'課長に設計書を直された。','課長が私の設計書を直した。私はその影響を受けた。'],
  ['act','cause',1,'課長が私に設計書を直させたんだ。','修正を指示したのは課長。手を動かしたのは私。'],
  ['act','force',1,'課長に設計書を直させられた。','私が修正を指示された。「直された」とは実行者が逆。'],
  ['give','help',0,'課長に設計書を直してもらった。','課長が修正したことを、私が助けとして受け取る。'],
  ['give','allow',1,'課長に設計書を直させてもらった。','課長の許可を得て私が修正した。'],
  ['give','kind',0,'課長が私のために設計書を直してくれた。','修正した課長を主語にして、私への助けを伝える。']
 ]],
 ['camera','写真を撮った','私','友達',[
  ['act','passive',1,'友達に写真を撮られちゃった。','カメラを持っていたのは友達。私は写真に写った。'],
  ['act','active',0,'友達の写真を撮った。','私がシャッターを押した。'],
  ['give','help',1,'友達に写真を撮ってもらった。','友達が私のために撮影した。'],
  ['give','favor',0,'友達のために写真を撮ってあげた。','撮影したのは私。友達のためにしたこと。'],
  ['give','kind',1,'友達が私のために写真を撮ってくれた。','「くれた」は私の側に届いた好意を表す。'],
  ['give','allow',0,'友達に写真を撮らせてもらった。','許可をもらい、私が撮影した。']
 ]],
 ['pan','夕食を作った','兄','私',[
  ['act','cause',0,'昨日は兄に夕食を作らせたよ。','兄に料理をさせたのは私。鍋を持ったのは兄。'],
  ['act','force',1,'兄に夕食を作らされた。','「作らされた」は「作らせられた」の短い形。私が作った。'],
  ['give','help',1,'兄は私に夕食を作ってもらった。','兄が受け取ったのは私の手助け。'],
  ['give','kind',0,'兄が私に夕食を作ってくれた。','料理をしたのは兄で、私は食べる側。'],
  ['give','favor',1,'兄に夕食を作ってあげた。','私が料理をして兄を助けた。']
 ]],
 ['book','本を読んだ','子ども','父',[
  ['act','active',1,'父が本を読んだ。','「父が」で読む人を示している。'],
  ['act','cause',0,'父は子どもに本を読ませた。','子どもが読んだ。使役は文脈によって許可にもなる。'],
  ['act','force',0,'子どもは父に本を読まされた。','「読まされた」は「読ませられた」の短い形。子どもが読んだ。'],
  ['give','help',1,'子どもは父に本を読んでもらった。','父が読み、子どもが聞いている。'],
  ['give','favor',1,'父は子どもに本を読んであげた。','父が子どものために読んだ。同じ場面を父の側から表す。']
 ]],
 ['stage','発表した','先生','私',[
  ['act','cause',1,'先生が私に発表させたんだ。','先生が私に発表するよう指示した。'],
  ['act','force',1,'急に先生に発表させられちゃって。','発表したのは私。先生に言われて仕方なく引き受けた。'],
  ['give','allow',1,'先生に発表させてもらった。','先生が機会をくれた。発表できたことをありがたく感じている。'],
  ['give','help',0,'私の代わりに先生に発表してもらった。','代役を引き受けたのは先生。私は助かった。']
 ]],
 ['star','ほめた','先生','生徒',[
  ['act','direct',0,'生徒は先生にほめられた。','先生がほめ、生徒はほめられた。受け身でもうれしいことがある。'],
  ['act','active',0,'先生が生徒をほめた。','先生がほめた。同じ出来事を先生の側から表す。'],
  ['act','direct',1,'先生は生徒にほめられた。','今度は生徒が先生をほめた。']
 ]]
]
export function labCases(){
 return labEvents.flatMap(([id,verb,a,b,rows])=>rows.map(([mode,type,actor,line,note],i)=>
  ({id,key:id+'-'+i,verb,people:[a,b],mode,type,actor,line,note})))
}

// Last Seat: only dialogue goes into the portable audio data. Slots refer to the
// thread that entered first (X) and its competitor (Y), not fixed speaker names.
export const seatLines=[
 [
  '川沿いの道を歩いていると、鉄橋が【見えてきた】。',
  'もうすぐ橋の下を【くぐる】ところで、都心に向かう電車が鉄橋に【差しかかった】。',
  '電車が鉄橋を【渡っている間に】、私はその下を【くぐった】。',
  '電車は橋の上を、私はその下を。ほんの一瞬、私と電車の進路が【交差した】。'
 ],
 [
  '二件の予約リクエストが【ほぼ同時に】届いた。',
  'どちらも、まだ一席【空いている】と判断した。',
  'A が【先に】予約を確定した。',
  '一席しかないのに、予約が二件【通ってしまった】。'
 ],
 [
  'X が先にロックを【取得した】。',
  'X が処理している【間】、Y はロックが解放されるのを待つ。',
  'X は予約を確定し、ロックを【解放した】。',
  'Y が確認した【時点で】、すでに満席だった。'
 ],
 [
  'A は席が空く【まで】待つ。',
  'A はロックを【手放して】、待機に入った。',
  'キャンセルが出て、一席【空いた】。',
  'A は通知で【起こされた】が、B がまだロックを持っているため、処理を再開できない。',
  'B が同期メソッドを【抜けた】。',
  'A はロックを【取り直し】、空席を再確認した。',
  'A はようやく席を【確保できた】。'
 ],
 [
  'どちらも、残り一席の場合に【限り】、残席数をゼロにする。',
  'X が【一足先に】最後の一席を確保した。',
  '期待値と現在値が【一致しなかった】ため、Y は更新できなかった。'
 ]
]
export const seatOrder=(s,flip=false)=>s.replace(/\b[XY]\b/g,t=>(t==='X')!==flip?'A':'B')

// [topic, scene, relationship, A, B, reply, closing line, alternatives, cue, explanation, contrast]
const talkScenes = [
 ['けど','駅の改札で','乗客と駅員','すみません、ちょっといいですか。','はい、どうされました？','切符をなくしちゃったんですけど……。','どちらの駅から乗られましたか。',['切符をなくしてもいいですか。','切符を買っておきました。'],'车票弄丢了，想请站务员帮忙。','〜んですけど 把困难说出来，留给对方追问的空间。','切符をなくしてしまいました。どうすればいいですか。'],
 ['けど','今夜の誘い','友達','今日、帰りに一杯どう？','今日かあ。何時ごろ？','六時からなんだけど、来られそう？','今日はちょっと……。明日なら行けるよ。',['六時まで飲んだんだけどね。','六時に帰ってもいい？'],'告诉朋友六点开始，再问他能不能来。','这里的 けど 先交代时间，再自然地引出问题。对方用「今日はちょっと」婉拒。','六時からだよ。来られそう？'],
 ['けど','注文したコーヒー','客と店員','すみません。','はい、お待たせしました。','アイスを頼んだんですけど……。','失礼しました。すぐにお取り替えします。',['アイスにしてもらってもいいですか。','ホットでお願いします。'],'点了冰咖啡，端来的是热的。想提醒店员原来的订单。','「頼んだ」强调已经点过。说出预期，店员就能推断哪里不对。「アイスにしてもらってもいいですか」也能沟通，但没说明原订单。','これ、ホットですよね。アイスをお願いしたんですが。'],
 ['けど','締め切りの相談','同僚','金曜までに出せそうですか。','金曜の何時までですか。','午前中だと助かるんですけど、どうでしょう。','午後なら間に合いそうです。',['午前中で決まりました。','金曜は休みなんです。'],'希望上午交，但想听听对方的意见。','助かるんですけど 用自己的需要提出希望。どうでしょう 给对方协商的余地。','午前中に出してください。'],
 ['けど','店を出て','友達','ここのラーメン、どうだった？','スープはおいしかったよ。','スープは？　じゃあ、麺は？','おいしかったけど、ちょっと硬かったかな。',['スープのおかわり、頼もうか。','麺も好きなんだけどね。'],'听出「スープは」可能有对比，顺势问面怎么样。','这里真正引出转折的是最后一句的 けど。上一句的 は 已经给了线索。','味はよかったんだけどね。'],
 ['受け身','突然の雨','友達','うわ、びしょびしょじゃん。','駅を出たときは晴れてたんだよ。','途中で雨に降られたの？','そう。あと五分で着くところだったのに。',['駅まで送ってくれたの？','雨がやんで助かったね。'],'看朋友一身湿，问他是不是路上淋雨了。','雨が降った 讲天气。雨に降られた 讲人在途中受了影响。','途中で雨が降ってきたの？'],
 ['受け身','レビューのあと','同僚','あれ、まだ帰らないの？','うん、もうちょっとだけ。','また何か指摘された？','うん。直したつもりだったんだけどね。',['また何か指摘した？','もう直してくれたの？'],'想问同事是否又被指出了问题。','指摘した 是提出问题的人。指摘された 是收到反馈的人。这里没必要说出双方的名字。','田中さんにまたバグを指摘されたの？'],
 ['受け身','電車の中','友達','電車で少し寝られた？','それが、全然。','また隣の人に大声で電話されたの？','うん。さすがに席を移ったよ。',['隣の人に電話したの？','電話に出られなかったの？'],'邻座上次打电话很吵。问这次是不是又遇到了。','電話された 在这个语境表示旁人的行为影响到自己。隣の人に 指出是谁在打电话。','また隣の人が大声で電話してたの？'],
 ['受け身','発表が終わって','友達','今日の発表、どうだった？','終わってから先生に呼ばれてさ。','えっ、何か言われたの？','それが、すごくほめられたんだよ。',['先生に何か言ったの？','先生を呼んだの？'],'问老师对朋友说了什么。','呼ばれる、言われる、ほめられる 都从接受动作的一方来讲。受身也能表达好事。','先生、何て言ってた？'],
 ['使役','夕飯当番','きょうだい','昨日、結局誰が作ったの？','お兄ちゃんだよ。','へえ、どうやって作らせたの？','洗い物はこっちでやるって言ったら、やってくれたよ。',['誰に作らされたの？','自分で作ったの？'],'哥哥平时不下厨。带点玩笑地问对方怎么让他动手的。','作らせた 关注促使哥哥做饭的人。作ってくれた 则把同一件事当作帮忙。','どうやって頼んだの？'],
 ['使役','放課後のピアノ','友達','昨日、音楽室にいたよね。','うん、先生が鍵を開けてくれて。','もしかして、ピアノ弾かせてもらえたの？','うん。ずっと弾いてみたかったんだ。',['先生に弾かされたの？','先生に弾いてもらったの？'],'朋友一直想弹那架琴。问他是否终于获准弹了。','弾かせてもらう 是自己获准弹。弾いてもらう 是请别人弹。弾かされる 是被要求弹。','先生がピアノを弾かせてくれたの？'],
 ['使役','締め切り前','同僚','昨日も遅かったんだって？','うん、終電ぎりぎりだった。','また課長に残業させられたの？','そう。もう帰ろうと思ってたんだけどね。',['また課長に残業してもらったの？','また課長に残業させてもらったの？'],'同事本来打算回家。问是不是又被要求加班。','残業させられた 带有不情愿。残業させてもらった 表示自己想加班，得到了许可。','また課長に残ってくれって言われたの？'],
 ['使役','絵本の時間','保護者同士','最近、寝る前はどうしてる？','前は毎晩読み聞かせてたんだけどね。','今は自分で読ませてるの？','うん。好きな本を選ばせると、けっこう読むよ。',['今も毎晩読んであげてるの？','今は誰に読まされてるの？'],'问对方现在是不是让孩子自己读了。','读书的是孩子。読ませる 可能是安排练习，也可能是给孩子自主尝试的机会。','今は子どもが自分で読んでるの？'],
 ['けど','ファイルの確認','職場','すみません、さっきのファイルなんですけど……。','はい、何かありましたか。','開こうとすると、エラーが出るんです。','別の形式で送り直しましょうか。',['もう送り直していただきました。','ファイルは明日送ります。'],'对方已经接住了话题。说明打开文件时的具体问题。','名词＋なんですけど 先点出话题。对方问「何かありましたか」之后，再讲具体情况。','さっきのファイル、開けないんですけど……。'],
 ['受け身','席を外した間に','同僚','あれ、ここの数字、変わってない？','うん。さっき見たら変わってた。','誰かに書き換えられたのかな。','履歴を見てみようか。',['誰かに書き換えさせたの？','自分で書き換えておいたよ。'],'两人都不清楚原因。猜测有人改过数字。','変わってた 只说发现了变化。書き換えられた 引入了可能的操作者。','誰かが書き換えたのかな。'],
 ['けど','締め切りの相談','親しい同僚','金曜までに出せそう？','金曜の何時まで？','午前中だと助かるんだけど、どうかな。','午後ならいけそう。',['午前中に決めたよ。','金曜は休みだよ。'],'希望上午交，但想听听对方的意见。','同事间用 んだけど、どうかな 试探是否可行。正式商量时用 んですけど、どうでしょう。','午前中にお願いできる？'],
 ['受け身','レビューのあと','職場・丁寧','まだ残ってるんですか。','はい、もう少しだけ。','レビューで何か指摘されたんですか。','はい。直したつもりだったんですけどね。',['何か指摘したんですか。','全部直してくださったんですか。'],'礼貌地问对方是否收到了审查意见。','指摘されたんですか 询问眼前情况的缘由。指摘したんですか 则是在问对方是否提出了意见。','何か修正が必要になったんですか。'],
 ['使役','放課後のピアノ','先輩と後輩','昨日、音楽室にいらっしゃいましたよね。','うん、先生が鍵を開けてくれたんだ。','じゃあ、ピアノを弾かせてもらえたんですか。','そう。前から一度弾いてみたくてね。',['先生が弾いてくださったんですか。','先生に弾かされたんですか。'],'问学长是否获得了弹琴的机会。','向学长问话用 んですか。学长回答时仍可用普通体，两个人的礼貌程度不必对称。','じゃあ、あのピアノ、弾けたんですね。'],
 // Duo audio · generated by node tools/duo-audio.mjs
 ["Duo","橋の上？　橋の下？","川沿い","駅に向かうなら、あの橋を渡るの？","ううん、橋の下をくぐるんだよ。","あ、電車が鉄橋に差しかかった！","ほんとだ。今、真上を通ったね。",[],null,null,"駅に向かうなら、あの橋を渡るの？"],
 ["Duo","流れの向き","渓流","落ち葉を追ってみて。右でしょ？","あれ？　川って、どっちに流れてる？","うん。サケが川をさかのぼってるんだよ。","じゃあ、あの魚、逆に泳いでるの？",[],null,null,"落ち葉を追ってみて。右でしょ？"],
 ["Duo","最後の一羽","川辺","あれっ、いちわ見失っちゃった。","ほら、左のほう。今、追いついてきたよ。","あ、いた！　さんばともいるね。","うん。こっちが心配しすぎたね。",[],null,null,"あれっ、いちわ見失っちゃった。"],
 ["Duo","駐車場で","駐車場","待って。右のタイヤ、白線からはみ出してるよ。","この位置でいい？","うん、今度はちゃんと収まったよ。","じゃあ、もう少し左に寄せるね。",[],null,null,"待って。右のタイヤ、白線からはみ出してるよ。"],
 ["Duo","一杯ずつ","喫茶店","ホットにする？　それともアイス？","ホットで。あ、また豆をひいてる。","注文が入るその都度、ひいてるんだって。","へえ。お店のこだわりなんだね。",[],null,null,"ホットにする？　それともアイス？"],
 ["Duo","消えた一件","検索テスト","三件とも出るはずです。","条件なしで検索したら、何件出る想定ですか？","あ、下書きが抜けてますね。条件を確かめましょう。","でも、二件しか出ません。",[],null,null,"三件とも出るはずです。"],
 ["Duo","消えた二つの項目","ツリー表示","あれ？　下の二つ、消しちゃいました？","いえ、ここを折りたたんだだけです。","じゃあ、もう一度展開してもらえますか？","はい。この枝の先に、二つとも残ってますよ。",[],null,null,"あれ？　下の二つ、消しちゃいました？"],
 ["Duo","映らない画面","会議室","原因を切り分けたいから、ケーブルだけ替えてみて。","画面が映らない。モニター、壊れたかな。","念のため、元のに戻して確かめよう。","あ、映った！　ケーブルのせいか。",[],null,null,"原因を切り分けたいから、ケーブルだけ替えてみて。"],
 ["Duo","最初の警告","ログ調査","最後のエラーだけで、原因は分かりそうですか？","いえ、もう少しさかのぼってみます。","あ、この警告、手がかりになりませんか？","そうですね。ここから処理を見直してみます。",[],null,null,"最後のエラーだけで、原因は分かりそうですか？"],
 ["Duo","戻ると消える","画面遷移","はい。でも、戻るとチェックが付いてないんです。","ここにチェックを付けましたよね？","ええ。保存するタイミングを見直します。","要は、状態が保存されてないんですね。",[],null,null,"はい。でも、戻るとチェックが付いてないんです。"],
 ["Duo","赤いポストの前で","待ち合わせ","もう駅の近くなんだけど、何か目印ある？","赤いポスト、見える？","駅の手前にあるやつ？","そう。そこの角を右に曲がって。",[],null,null,"もう駅の近くなんだけど、何か目印ある？"],
 ["Duo","傘を閉じたら","帰り道","帰る途中で、雨がやんだと思ってさ。","なんでそんなに濡れてるの？","うん。閉じた途端に、また降ってきたの。","それで、傘を閉じたの？",[],null,null,"帰る途中で、雨がやんだと思ってさ。"],
 ["Duo","似ている傘","店の入り口","あれ、どれが私の傘だっけ？","目印に、リボンを付けてなかった？","あった！　青いリボンのやつだ。","黒い傘ばっかりだと、すぐ見失うよね。",[],null,null,"あれ、どれが私の傘だっけ？"],
 ["Duo","いつもの一杯","喫茶店","ケーキの値段は引き上げるんですが……。","来月から、コーヒーも値上げですか？","お値段は据え置きます。引き続き四百円です。","じゃあ、このブレンドは今のまま？",[],null,null,"ケーキの値段は引き上げるんですが……。"],
 ["Duo","いつ止まりましたか","障害の切り分け","実行ボタンを押した途端に止まったんですか？","いえ、最初は動いてました。","読み込み中ですか？　それとも書き込み中？","データを読み込んでいる途中で止まりました。",[],null,null,"実行ボタンを押した途端に止まったんですか？"],
 ["Duo","上限は変える？","仕様の確認","今回は五百件に据え置きましょう。","取り込みの上限、千件に引き上げますか？","負荷テストの結果が出てからにしましょう。","では、いつ見直しますか？",[],null,null,"今回は五百件に据え置きましょう。"],
 ["Duo","会議の時間","日程調整","すみません、午後の会議、途中で抜けてもいいですか？","何時までなら出られますか？","二時までです。開始を少し前倒しできませんか？","じゃあ、一時半から一時にずらしましょう。",[],null,null,"すみません、午後の会議、途中で抜けてもいいですか？"],
 ["Duo","どの行を直す？","レビュー","左の赤い三角を目印にしてください。","どの行を見直せばいいですか？","はい、二行ともお願いします。","この二行、両方ですか？",[],null,null,"左の赤い三角を目印にしてください。"],
 ["Duo","どっちがモモ？","猫カフェ","この二匹、どうやって区別をつけるの？","鼻を見て。黒いほうがモモだよ。","じゃあ、後ろからでも区別がつく？","うん。しっぽが短いほうがモモ。",[],null,null,"この二匹、どうやって区別をつけるの？"],
 ["Duo","何を取りに行ったんだっけ","フードコート","じゃあ、もう一本取ってくるね。","あれ、スプーンが一本しかないよ。","はい、お水。……あ、スプーン忘れた。","ついでに、お水もお願い！",[],null,null,"じゃあ、もう一本取ってくるね。"],
 ["Duo","後ろの人のために","お店の出口","あの人、誰か待ってるのかな？","後ろの人が通るまで、ドアを押さえてるんだよ。","ああいうさりげない気遣いって、いいね。","ほら、今度は僕らの番だよ。",[],null,null,"あの人、誰か待ってるのかな？"],
 ["Duo","立ち上がったのは誰？","朝のリビング","パソコン、まだ立ち上がらないの？","うん。コーヒーでも入れてくるよ。","あっ、今、立ち上がった！","えっ、僕が？　それともパソコンが？",[],null,null,"パソコン、まだ立ち上がらないの？"],
 ["Duo","プリンは何個まで？","洋菓子店","ここに「お一人様につき二個まで」って書いてあるよ。","プリン、三つ買って帰ろうか。","ちょっと待って。三つでよかったよね？","じゃあ、二人で四つ買えるね！",[],null,null,"ここに「お一人様につき二個まで」って書いてあるよ。"],
 ["Duo","明かりが一つ","夜の商店街","えっ、ここのパン屋も休み？","うん。この通りの店、軒並み閉まってるね。","駅前に通じるあの道、行ってみない？","あっ、向こうに一軒、明かりがついてるよ！",[],null,null,"えっ、ここのパン屋も休み？"],
 ["Duo","最後のお楽しみ","カレー屋","さっきから、なんでそれだけ残してるの？","見て、この大きな肉の塊！","それ、たぶん、じゃがいもだよ。","一番おいしいのは最後に取っとくんだ。",[],null,null,"さっきから、なんでそれだけ残してるの？"],
 ["Duo","自由時間は五分？","旅の計画","この旅行、自由時間が五分しかないよ？","せっかくだから、全部回りたくて。","でも、あんまり予定に縛られたくないな。","じゃあ、帰りの電車だけ決めとこうか。",[],null,null,"この旅行、自由時間が五分しかないよ？"],
 ["Duo","現在地はどこ？","巨大迷路","うん。でも、大人ですら迷うらしいよ。","この迷路、子ども向けだよね？","……それさえ分からない。","で、今どこにいるの？",[],null,null,"うん。でも、大人ですら迷うらしいよ。"],
 ["Duo","画面だけで大丈夫？","本番移行の準備","本番環境に移行するにあたって、何から始めますか？","まず、影響を受ける機能を洗い出しましょう。","夜間バッチも対象ですか？","はい。画面だけ見てると、そこを見落としがちなんです。",[],null,null,"本番環境に移行するにあたって、何から始めますか？"],
 ["Duo","十件のために一万件？","検索の高速化","一万件全部取ってきてから、画面で絞り込んでるんです。","十件しか表示しないのに、なんでこんなに遅いんですか？","はい。条件に合う分だけ取ってくるようにします。","それだと、必要以上にデータを取ってきてますね。",[],null,null,"一万件全部取ってきてから、画面で絞り込んでるんです。"],
 ["Duo","百件も出たのはいつ？","朝の障害報告","今日だけでエラーが百件も出たんですか？","いえ、百件は今月の累積です。","じゃあ、今日増えたのは何件ですか？","昨日までが九十七件なので、今日は三件です。",[],null,null,"今日だけでエラーが百件も出たんですか？"],
 ["Duo","長すぎるメソッド","コードレビュー","一つの塊にいくつもの処理が詰まってますね。","このメソッド、どこで区切りましょうか？","そうしましょう。そこなら単独でテストできます。","まず、入力チェックだけ切り出しますか？",[],null,null,"一つの塊にいくつもの処理が詰まってますね。"],
 ["Duo","「すぐ」っていつ？","お知らせの文面","「すぐに対応します」だと、今日中だと思いませんか？","確かに。実際は三営業日以内ですよね。","では、表現を「三営業日以内に対応します」に改めましょう。","そのほうが、期限がはっきりしますね。",[],null,null,"「すぐに対応します」だと、今日中だと思いませんか？"],
 ["Duo","送ったら完了？","ファイル連携の仕様","ファイルを送信した時点じゃだめですか？","なにをもって「完了」とみなしますか？","では、受信を確認できた時点で完了としましょう。","でも、相手が受け取れなかったらどうします？",[],null,null,"ファイルを送信した時点じゃだめですか？"],
 ["Duo","いきなり全員に？","段階的な公開","新しい画面、全員一斉に切り替えますか？","まずは利用者の一割だけにしましょう。","その後は、どう進めますか？","エラー率を見つつ、少しずつ対象を広げましょう。",[],null,null,"新しい画面、全員一斉に切り替えますか？"],
 ["Duo","バグの問診","不具合の聞き取り","「その直前に何をしましたか」ですね。","「動かない」って言われたら、まず何を聞きます？","確かに。いつから、何をしたら、どうなったか。","それ、病院の問診に通じるものがありますね。",[],null,null,"「その直前に何をしましたか」ですね。"],
 ["Duo","そろそろ一人で？","問い合わせ当番","問い合わせ、まだ多いですか？","先週から少しずつ減りつつあります。","じゃあ、そろそろ当番を一人に戻しますか？","いえ、もう一週間は二人で様子を見ましょう。",[],null,null,"問い合わせ、まだ多いですか？"],
 ["Duo","三千円のベッド","猫のいる部屋","そんなところに空き箱を置いて、どうするの？","見てて。ほら、もう近づいてきた。","あっ、入った！　これ、猫ホイホイだね。","三千円のベッドには一度も入らないのにね。",[],null,null,"そんなところに空き箱を置いて、どうするの？"],
 ["Duo","夕暮れの色","水彩画の教室","じゃあ、青に赤をちょっと混ぜてみて。","夕方の空って、青だけじゃ物足りないな。","ううん。山のすぐ上だけ、少し青を残そう。","あ、きれいな紫になった。全部この色で塗る？",[],null,null,"じゃあ、青に赤をちょっと混ぜてみて。"],
 ["Duo","ひと口でいける？","休日の朝ごはん","そのサンドイッチ、どこまで積むの？","あとトマトと卵をのせたら完成！","これ、もはやサンドイッチというより、タワーだよ。","……で、どうやって食べようか。",[],null,null,"そのサンドイッチ、どこまで積むの？"],
 ["Duo","布団から出る作戦","冬の朝","寒いと、つい二度寝しがちだよね。","今朝も目覚ましを止めて、また寝ちゃった。","目覚ましをベッドから離して置くと、結構効くよ。","何かいい方法ない？",[],null,null,"寒いと、つい二度寝しがちだよね。"],
 ["Duo","道路の下の川","小さな絵画展","この絵、想像で描いたの？","ううん、昔の写真をもとに描いたんだ。","この川、今は道路になってるよね。","そう。失われた風景を絵に残したくて。",[],null,null,"この絵、想像で描いたの？"],
 ["Duo","斜めの一本","模型作り","うん。今、家の骨格を組んでるところ。","この家、まだ壁も屋根もないんだね。","ほら、これを外すと、ぐらぐらするでしょ？","この斜めの棒も必要なの？",[],null,null,"うん。今、家の骨格を組んでるところ。"],
 ["Duo","試験前の大掃除","試験前日","試験が近づくと、なぜか掃除したくなるんだよね。","今回はどこまで掃除したの？","窓を拭いて、カーテンまで洗ったよ。","で、試験勉強のほうは？",[],null,null,"試験が近づくと、なぜか掃除したくなるんだよね。"],
 ["Duo","一円の差","割引条件のテスト","じゃあ、ちょうど三千円の場合は？","割引の条件は、三千円以上で一割引きですね。","では、一円安い二千九百九十九円でも試しましょう。","この条件に当てはめると、二千七百円になります。",[],null,null,"じゃあ、ちょうど三千円の場合は？"],
 ["Duo","保存は右？　左？","画面レビュー","あれ、この画面だけ「保存」が左にありますね。","はい。ほかの画面では右です。","それだと一貫性がなくて、押し間違えそうです。","では、どの画面でも右にそろえます。",[],null,null,"あれ、この画面だけ「保存」が左にありますね。"],
 ["Duo","最初の一つがない","配列のデバッグ","あ、ループを一から始めてました。","配列の先頭の要素だけ、表示されてませんね。","ゼロからに直したら、三つとも出ました！","そこ、つい間違えがちですよね。",[],null,null,"あ、ループを一から始めてました。"],
 ["Duo","人の出番はいつ？","自動再送の設計","送信に失敗するたびに、人が介入するんですか？","いえ、二回までは自動で再送します。","それでも届かなかったら？","そこで初めて担当者が介入して、原因を調べます。",[],null,null,"送信に失敗するたびに、人が介入するんですか？"],
 ["Duo","わざと切る理由","通信障害のテスト","入力の途中で切れたらどうなるか、確かめたいんです。","なぜ、あえて通信を切るんですか？","はい。つなぎ直しても、下書きが残ってますね。","入力した内容が失われないか、ってことですか？",[],null,null,"入力の途中で切れたらどうなるか、確かめたいんです。"],
 ["Duo","一回だけ速くても","性能改善の検証","昨日の修正、効いてますか？","はい。検索時間が三秒から一秒に縮まりました。","でも、一回だけじゃ、たまたまかもしれませんよ。","では、百回分の計測結果をもとに判断しましょう。",[],null,null,"昨日の修正、効いてますか？"],
 ["Duo","色を決める前に","発表資料の相談","色の話はいったん置いて、まず全体の骨格を固めましょう。","資料の色、青と緑、どちらがいいですか？","いいですね。最初に結論があると、話が追いやすいです。","結論、理由、具体例の順でどうでしょう？",[],null,null,"色の話はいったん置いて、まず全体の骨格を固めましょう。"],
]
// Keep the grammar lab inventory independent of the audio-only rows.
const labTalk=talkScenes.filter(row=>row[0]!=='Duo')
export {labTalk as talkScenes}


function lessonJobs() {
 const lines = [...cards.map(row => row[2]), ...map.map(row => row[4]), ...prompts.map(row => row[2]), ...additions.flatMap(star=>star.other?[star.other[2]]:[])]
 for(const word of labWords) for(let bits=0;bits<16;bits++){
  if(!word[2] && (bits&1)) continue
  lines.push(labForm(word,{want:bits&1,negative:bits&2,past:bits&4,explain:bits&8}).line)
 }
 for(const row of talkScenes) lines.push(...row.slice(3,7),row[10])
 for(const diary of diaries) lines.push(diary.lines.join(''))
 lines.push(...labCases().map(c=>c.line))
 for(const line of seatLines.flat()) lines.push(seatOrder(line),seatOrder(line,true))
 for(const scene of grammarScenes) for(const past of [false,true]) for(const explain of [false,true]) {
  const {question,answer} = grammarTurn(scene,past,explain)
  lines.push(question,answer)
 }
 for(const star of Object.values(imagination)) lines.push(...star.scenes.map(scene=>scene[3]))
 for(const pair of Object.values(rehearsals)) lines.push(...pair.map(row=>row[2]))
 lines.push(...orgReview.flat(), ...orgExamples, ...Object.values(fitLines).flat(), ...Object.values(verbLines).flat(), ...Object.values(flowLines).flat(), ...Object.values(labLines), ...Object.values(lifeLines).flat(), ...Object.values(stanceLines))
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

comparisons.push(...additions.map(star=>star.compare))

export { additions, firstAddition, cards, map, study, prompts, comparisons, LESSON_ID, plainLine, lessonJobs }
