// A fictional list of applications. All three records are in the user's scope.
export const reviewScenes=[
 {
  id:'fixture',where:'テスト準備 · 09:00',topic:'～とします',reading:'ぜんてい · ～とします',
  en:'Set up the test. How many records are already in each state?',
  zh:'开始讲操作前，先交代库里已经有什么数据。',
  description:'桌上共三份申请。第一份是草稿，后两份都盖了批准章。先把这三份作为本次测试的起点。',
  hint:'「下書きが1件、承認済みの申請が2件、すでに…」',
  note:'「～とします」请对方暂时接受这个设定。说真实环境时，去掉「とします」，直接报告「登録されています」。',
  contrast:'「～を前提に」把已说清的条件当作接下来讨论的基础。这里的三条数据不代表真实环境。'
 },
 {
  id:'locked',where:'設計書 · 09:15',topic:'～であれば',reading:'しょうにんずみ · しよう',
  en:'The design is approved. Explain when the Edit button is unavailable.',
  zh:'设计书已定稿。向同事说明什么状态下不能编辑。',
  description:'设计书左页的草稿能点编辑，右页已经批准，编辑键变灰并上锁。请说明这条已定规则。',
  hint:'「申請が承認済みであれば、編集ボタンは…」',
  note:'「であれば」接状态，「～仕様です」交代规则已有依据。「ば」本身并不表示希望。',
  contrast:'「～の場合は」把注意力放在一个分支上。在说明多个状态的处理时尤其顺口。'
 },
 {
  id:'expected',where:'テストケース · 10:00',topic:'期待結果',reading:'きたいけっか',
  en:'No filters are set. State the expected result before running the test.',
  zh:'还没点搜索，所有条件都没指定。告诉测试人员应该看到什么。',
  description:'测试用例写明不填名称、不选状态，按下搜索键后，列表要有 01、02、03 三条。还没有执行。',
  hint:'「条件を指定せずに検索した場合、期待結果は…」',
  note:'「期待結果」是用来核对的具体结果。把编号和数量都说出来，核对时就更容易发现遗漏。',
  contrast:'「～こと」常用在测试表的预期结果栏。开会时用完整句子更方便听的人跟上。'
 },
 {
  id:'inference',where:'動作確認 · 10:20',topic:'～んじゃないでしょうか',reading:'ひょうじ · そうてい',
  en:'No rule has been confirmed. Float a possible outcome or ask what was intended.',
  zh:'先不假定规格已经确定。和同事探讨一种可能的结果，或者问原来是怎么设想的。',
  description:'你们正在讨论，桌上有三条申请，没有指定搜索条件。对话框里是三条记录和问号，这个结果还没确定。',
  hint:'「この条件だと、3件とも…」',
  note:'「～んじゃないでしょうか」把可能的结果摆出来讨论。已有规格或数据支持，推断更有把握时才用「～はずです」。',
  contrast:'「想定でしょうか」问原先设想的行为。如果连候选答案也不想先说，问「どのような動作を想定していますか」。'
 },
 {
  id:'observed',where:'テスト報告 · 10:35',topic:'実際には',reading:'じっさいには',
  en:'Report the difference between the test case and the screen, without guessing the cause.',
  zh:'没有指定任何条件。对照测试用例和实测结果，只报告差异。',
  description:'左边测试用例列了 01、02、03。右边实际画面只有 02 和 03，01 所在的位置是虚线空框。',
  hint:'「期待結果は3件ですが、実際には…」',
  note:'「～ですが、実際には…」把依据和观察分开。少的恰好是草稿，但还不知道原因。',
  contrast:'「～だけが表示されません」能指出缺了哪一条。先说明可复现的事实，后面再排查。'
 },
 {
  id:'request',where:'お客様からの連絡 · 11:00',topic:'～との要望がありました',reading:'ようぼう · げんこうしよう',
  en:'The client requested a change. Relay it and ask whether to change the current rule.',
  zh:'客户发来一条和现行规格不同的要求。转述来源，请负责人确认是否变更。',
  description:'左边现行规则是没设条件时显示全部。右边客户来信要求这种情况显示错误。负责人还没有批准变更。',
  hint:'「お客様から、条件が未指定の場合は…」',
  note:'「お客様から～との要望がありました」明确是谁提出的。收到要求和决定修改是两件事。这里的「ほしい」属于客户的原话。',
  contrast:'「希望」也能用来转述对方意愿。「ご希望です」的主体是客户。没有明确来源时，直接问「この場合、どのような動作が正しいでしょうか」。'
 }
]
export const emptyScenes=[
 {
  id:'carton',where:'倉庫 · 08:20',topic:'空っぽ',reading:'からっぽ · から',
  en:'Someone asks what is left in the box. Answer casually.',
  zh:'同事问箱子里还剩什么。随口回答。',
  description:'最后一个橙子被拿走，敞开的箱子里什么也没有了。',
  hint:'「箱の中、もう…」',
  note:'「からっぽ」中间有小「っ」，在「ぽ」前停一拍。说容器里一点东西也没有，很口语。',
  contrast:'「箱は空です」的「空」读「から」。说字段「この項目は空です」也通，但排查问题时最好继续说清楚是哪种值。'
 },
 {
  id:'unfilled',where:'入力画面 · 09:00',topic:'未入力・空欄',reading:'みにゅうりょく · くうらん',
  en:'A user clicked Search without typing a name. Describe the action.',
  zh:'用户直接按下搜索。说清楚他没有填写哪一项。',
  description:'取引先名的输入框一直没有内容。光标跳过输入框，按下了搜索按钮。',
  hint:'「取引先名が…状態で、検索ボタンを押しました」。',
  note:'「未入力」说用户没有填。「空欄」说画面上的格子是空的。只看最后的画面，无法判断是否曾经填过又清空。',
  contrast:'「空欄のまま」把留空的状态和下一步操作连起来。看起来空白，还不能断定数据库里是 NULL。'
 },
 {
  id:'spaces',where:'入力チェック · 09:30',topic:'空文字列・空白',reading:'からもじれつ · くうはく',
  en:'Both text fields look empty. Explain why their lengths differ and ask about validation.',
  zh:'两格看着一样，长度却不同。说清差异，确认校验规则。',
  description:'A 的长度是 0。B 的放大镜里能看到两个空格标记，长度为 2。标记只用来显示位置。',
  hint:'「上は長さがゼロの…」「スペースだけの場合も…」',
  note:'普通文本框不填时，读到的 .value 是空字符串。两个空格依旧是字符。「空文字」常读「からもじ」。',
  contrast:'「～として扱う」说业务上归到哪一类。空格算不算未输入，要向规格确认。'
 },
 {
  id:'property',where:'レスポンス · 10:10',topic:'項目なし・明示的なヌル',reading:'こうもく · めいじてき · ヌル',
  en:'Compare two response objects. Is the name property present in each?',
  zh:'两个响应对象都拿不到名字。说明键有没有返回，读出来各是什么值。',
  description:'A 的响应只有 id。B 除了 id 还返回了 name，值明确写成 null。两边都尝试读取 name。',
  hint:'「Aにはnameという項目がなく、Bには…」',
  note:'这里 A 是普通对象，读取不存在的属性得到 undefined。B 有属性，值为 null。JSON 本身没有 undefined 这种值。',
  contrast:'仅看读取结果是 undefined 不能倒推出键不存在。JavaScript 对象也可以有值为 undefined 的自有属性。可用 Object.hasOwn(obj, "name") 核对。'
 },
 {
  id:'falsy',where:'コードレビュー · 10:40',topic:'～まで含まれる',reading:'はんてい · ふくまれる',
  en:'Zero and false are valid here. Explain why this check rejects both.',
  zh:'数量 0 和开关 false 都合法。指出这段判断还会拦下什么。',
  description:'三个待检查的值经过同一个 !value 判断。空字符串被拦下了，合法的数值 0 和布尔值 false 也被拦下了。',
  hint:'「この判定だと、ゼロや false まで…」',
  note:'「まで」点出连这些也算进去了。!value 会把几种不同的值分到同一边，却不会拦下只含空格的非空字符串。',
  contrast:'用问句确认哪些值算未输入，比先选一种宽泛的写法更清楚。'
 },
 {
  id:'column',where:'Oracle · 11:30',topic:'列の値がヌル',reading:'れつ · あたい · ヌル',
  en:'Which rows have a NULL note, and which predicate finds them?',
  zh:'筛出备注列为 NULL 的记录。说明哪条符合，如何判断。',
  description:'表里有三行。01 的备注为数据库的 NULL，02 是一个半角空格，03 是文字。筛选后只剩 01。',
  hint:'「備考列の値が…レコードだけを…」',
  note:'Oracle 的 VARCHAR2 中，长度为零的字符串按 NULL 处理，一个空格仍有长度。其他数据库可能区分空字符串和 NULL。',
  contrast:'SQL 用 IS NULL 判断，不能靠 = NULL 筛选。表里有一列为 NULL，和整张表一行数据都没有，是两种情况。'
 }
]
export const reviewPairs=[
 {ids:['fixture','locked'],title:'测试前提和已定规则',labels:['～とします','～であれば'],text:'先交代准备了什么数据，再说明状态决定的行为。'},
 {ids:['expected','observed'],title:'测试前写什么，测完报什么？',labels:['期待結果','実際には'],text:'写预期时要固定条件。对照差异时，用例和实际必须是同一组条件。这里两次都没有指定搜索条件。'},
 {ids:['inference','request'],title:'这是推断，还是客户已提出的要求？',labels:['～んじゃないでしょうか','お客様からのご要望'],text:'提出可能性时留出讨论空间。收到变更要求也要等负责人确认，不能把它叫作现行规格。'},
 {ids:['carton','unfilled'],title:'箱子里没东西，表单里没填字',labels:['空っぽ（からっぽ）','空欄（くうらん）'],text:'「空」单说没有内容时读「から」。复合词的读音要随搭配一起记。'},
 {ids:['spaces','column'],title:'输入框与数据库里的空',labels:['空文字列','列の値がヌル'],text:'前端的空字符串和 SQL 的 NULL 是不同层面的说法。看绑定值和存储类型，不能从画面猜数据库。'},
 {ids:['property','falsy'],title:'键存在吗？值怎么判断？',labels:['項目の有無','判定の対象'],text:'先问是否有这个键，再判断值是否符合业务条件。数字 0 和 false 也可能是有效数据。'}
]
