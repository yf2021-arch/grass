// The same six relations recur in a different order, with new counters and roles.
export const dayScenes=[
 {
  id:'ducklings',where:'池のほとり · 07:15',topic:'3羽とも',reading:'さんばとも',
  en:'Three ducklings set off. Did any get left behind?',
  zh:'一开始有三只小鸭。告诉朋友有没有哪一只落在后面。',
  description:'三只黄色小鸭游向岸边，最后一只也赶到了。三只都到了大鸭身边。',
  hint:'「子ガモは、3羽…」',
  note:'「3羽」报数量，「3羽とも」说原来那三只全在里面，一只也没落下。数鸟用「羽」。',
  contrast:'「みんな」也能说全都到了。对方正担心少了一只时，带上「3羽とも」更让人放心。'
 },
 {
  id:'blooms',where:'ベランダ · 08:00',topic:'五つのうち二つ',reading:'いつつのうち ふたつ',
  en:'How many of the five buds have opened so far?',
  zh:'昨天数过花苞。今天开了多少，还有多少没开？',
  description:'原来有五个花苞。第二和第四个展开了花瓣，剩下三个还没开。',
  hint:'「つぼみが五つあって、そのうち…」',
  note:'「そのうち」在这里指刚说过的五个花苞。「五つのうち二つ」也可以一口气说出来。',
  contrast:'「まだ～しか」带着开得比期待少的感觉。只报数量时，「二つ咲きました」就够了。'
 },
 {
  id:'cafeChoice',where:'喫茶店 · 10:20',topic:'それとも',reading:'それとも',
  en:'Ask a friend to choose a hot coffee or an iced one.',
  zh:'店员在等点单。问问朋友，咖啡喝热的还是冰的。',
  description:'左边是一杯冒热气的咖啡，右边是加了冰块的咖啡。两杯中间有问号，还没有决定选哪杯。',
  hint:'「コーヒー、ホットにする？…」',
  note:'先把第一种选择问出来，稍停一下，再用「それとも」引出另一个选项。这里没有“两个都”的意思。',
  contrast:'熟人之间也可以先列出两个选项，再问「どっちにする？」。对客人可说「どちらになさいますか」。'
 },
 {
  id:'biscuits',where:'おやつの時間 · 15:00',topic:'2枚ずつ',reading:'にまいずつ',
  en:'Tell a helper how many cookies go on each plate.',
  zh:'请来帮忙的朋友把饼干分到三个盘子里。每盘放多少？',
  description:'六块饼干分到三个盘子，每个盘子都放两块。盘子有三个，分给每盘的数量相同。',
  hint:'「お皿に、クッキーを2枚…」',
  note:'「ずつ」跟在分给每一份的数量后面。这里每份是两块，所以说「2枚ずつ」。',
  contrast:'「お皿1枚につき」明确指出分配单位是一个盘子。也可以用它来说明限额。'
 },
 {
  id:'postboxes',where:'配達先 · 16:25',topic:'それぞれ',reading:'それぞれ',
  en:'Three letters have different addresses. Explain which mailbox each went into.',
  zh:'三封信的门牌号不同。告诉同事你怎么把信投进信箱的。',
  description:'三封信一开始没有按门牌号的顺序摆放。写着 103 的信去了 103，101 和 102 也分别对准了自己的信箱。',
  hint:'「3通の手紙を、それぞれ…」',
  note:'「それぞれ」把注意力放在每一封和它对应的投递地点。只说「1通ずつ」能说明数量，却没保证投对门牌。',
  contrast:'也可以突出配对依据。这里依据的是每封信上的房间号。'
 },
 {
  id:'angler',where:'夕暮れの桟橋 · 17:35',topic:'1匹も～ない',reading:'いっぴきも つれない',
  en:'Someone asks about your catch. What did you bring home?',
  zh:'朋友问今天钓得怎么样。看看鱼钩和桶，带着一点遗憾回答。',
  description:'鱼在水下游过，空钩被拉出水面。旁边的桶里一条鱼也没有，天已经快黑了。',
  hint:'「今日は、1匹も…」',
  note:'「1匹も」接否定，连一条都没钓到。「釣れなかった」说结果，和主动选择不钓的「釣らなかった」不同。',
  contrast:'熟人间也可以用「さっぱり」形容今天毫无收获。具体数量由上下文补出来。'
 }
]

export const countWorkScenes=[
 {
  id:'csvChoice',where:'取込仕様 · 09:15',topic:'それとも',reading:'それとも',
  en:'One CSV row is invalid. Ask which of the two proposed outcomes is intended.',
  zh:'三行中有一行报错。请负责人在两种处理方式之间明确规格。',
  description:'第 02 行有错。方案 A 一行都不登记，方案 B 只登记正常的 01 和 03。两种方案之间有问号，尚未决定。',
  hint:'「1件でもエラーがあれば、全件取り消す想定ですか。…」',
  note:'先摆出 A，再用「それとも」询问 B。这里是在核对两种可能的规则，尚未做出选择。',
  contrast:'也可以列出两种处理，最后统一问「どちらの仕様でしょうか」。不需要先表达个人偏好。'
 },
 {
  id:'threeHits',where:'検索テスト · 10:00',topic:'3件とも',reading:'さんけんとも',
  en:'Compare the three selected IDs with the search results. Was any record missed?',
  zh:'同事担心漏查了一条。逐个对照编号后告诉他结果。',
  description:'左边勾选了 12、27、41 三个编号。右边的搜索结果中，同样的三个编号逐个出现，全部对上了。',
  hint:'「指定した3件は、…」或「指定したデータは、3件…」',
  note:'「3件表示された」只报数量。「指定したデータは3件とも表示された」还确认选中的三条全都在。若还需排除多余记录，要再核对总件数。',
  contrast:'「漏れなく」从有没有遗漏的角度汇报。确定只显示这三条时，也能补一句「ほかのデータは表示されていません」。'
 },
 {
  id:'dispatch',where:'帳票配信 · 11:10',topic:'それぞれ',reading:'それぞれ',
  en:'Two reports have different recipients. Tell the operator which goes where.',
  zh:'两份报表不能发错部门。向操作人员说明文件和发送对象的对应关系。',
  description:'销售报表沿上方线路发到营业部，费用报表沿另一条线路发到财务部。两个部门各自收到自己需要的文件。',
  hint:'「売上表と経費表を、それぞれ…」',
  note:'「AとBを、それぞれXとYに」按列举顺序配对。听众要同时记住两组对象，顺序不能反。',
  contrast:'对方需要照着操作时，分别说清「売上表は営業部に、経費表は経理部に」更容易跟上。'
 },
 {
  id:'noHits',where:'絞り込み · 13:30',topic:'1件も～ない',reading:'いっけんも ない',
  en:'The search completed successfully. Explain why the list is empty.',
  zh:'搜索正常结束了，但同事看到空列表。说明符合条件的记录有多少。',
  description:'现有三条金额都是 1000 日元以下。条件改为 2000 日元以上，三条都不符合，结果是零条。搜索本身正常结束。',
  hint:'「この条件に該当するデータは、1件も…」',
  note:'「1件もありません」说满足条件的记录一条也没有。「1件も表示されません」只说屏幕上的现象，还不知道原因。',
  contrast:'报告测试结果可以直接说「検索結果は0件でした」。不用把空结果说成系统故障。'
 },
 {
  id:'chunks',where:'バッチ処理 · 14:25',topic:'2件ずつ',reading:'にけんずつ',
  en:'Six rows were sent in three requests. Explain the batch size.',
  zh:'六条数据，分三次发送。向同事说明每次发几条。',
  description:'01 和 02 装进第一批，03 和 04 装进第二批，05 和 06 装进第三批。每一批发两条。',
  hint:'「6件のデータを、2件…」',
  note:'「2件ずつ」说明每批两条。「2回に分けて」是分两次，在这里会把批次和条数说反。',
  contrast:'怕听众弄混时，用「1回に2件、合計3回」把每次的量和总次数都报清楚。'
 },
 {
  id:'twoErrors',where:'結果報告 · 16:00',topic:'5件のうち2件',reading:'ごけんのうち にけん',
  en:'Report how many of the five imports failed and identify the affected rows.',
  zh:'五条导入结果已经出来。汇报失败的比例和具体编号。',
  description:'总共导入五条。02 和 04 失败，另外三条成功。需要报告的是其中两条失败。',
  hint:'「5件のうち、…」',
  note:'先说母数，再用「のうち」切到其中一部分。说「5件中2件」也可以，读作「ごけんちゅう にけん」。',
  contrast:'如果接下来要重试，可以直接报编号，并明确「だけ」的范围。'
 }
]
export const countPairs=[
 {ids:['ducklings','cafeChoice'],title:'全都到了，还是在问选哪一个？',labels:['3羽とも','それとも'],text:'数量后接「とも」说这一组全都如此。「それとも」用在问句里连接备选项。'},
 {ids:['blooms','angler'],title:'开了两朵，一条也没钓到',labels:['五つのうち二つ','1匹も釣れない'],text:'先说总数再取部分，或者用最小数量配上否定把结果说到零。'},
 {ids:['biscuits','postboxes'],title:'每份多少，还是各归各处？',labels:['2枚ずつ','それぞれの宛先'],text:'分饼干看各份数量，投信看地址是否对应。'},
 {ids:['csvChoice','threeHits'],title:'听到「とも」时，前面是什么？',labels:['それとも、正常分だけ？','指定した3件とも'],text:'一个在等待决定，另一个已经核对完结果。说「それとも」时，前面通常刚问完第一个问题。'},
 {ids:['dispatch','chunks'],title:'怎么发？先看收件人还是每批数量？',labels:['それぞれの部署へ','2件ずつ送る'],text:'两个对象各自有去向，用「それぞれ」。每次发送的数量固定，用「ずつ」。'},
 {ids:['noHits','twoErrors'],title:'一条都没有，还是只有一部分？',labels:['1件も該当しない','5件のうち2件'],text:'说一条也没有时留意否定句尾。说其中两件时，先让对方听见总数。'}
]

export const spanScenes=[
 {
  id:'borderLake',where:'湖の地図 · 08:10',topic:'～にまたがる',reading:'に またがる',
  en:'One lake, two prefectures. Where is the lake?',
  zh:'游客问这座湖在哪个县。看清县界，把两边的情况都告诉他。',
  description:'地图上的青叶县和若叶县之间有一条虚线。它从同一片湖水中间穿过，两岸分属不同的县。',
  hint:'「この湖は、二つの県に…」',
  note:'先看同一个湖，再找它覆盖了哪两个范围。说「二つの県にまたがる湖」时，「またがる」直接修饰后面的「湖」。',
  contrast:'换个主语也能说清楚。以湖为主语说它横跨两县，以县界为主语说它经过湖中。'
 },
 {
  id:'monthEnd',where:'夜間バッチ · 23:50',topic:'月をまたぐ',reading:'つきを またぐ',
  en:'The job took just twenty minutes. Why is it on two monthly calendars?',
  zh:'任务只跑了二十分钟。向同事解释为什么它出现在两个月的日历上。',
  description:'同一条运行线从三月三十一日深夜十一点五十分越过零点，延续到四月一日凌晨零点十分。',
  hint:'「このバッチは、月を…」',
  note:'「3月と4月にまたがる」看覆盖的范围。「月をまたぐ」看越过月末这道界线。跨过午夜也常说「日付をまたぐ」。',
  contrast:'「20分間にわたって」强调持续时间。跨月也可能只用了20分钟，说「2か月間」会把时长说错。'
 },
 {
  id:'manyDepts',where:'組織選択 · テスト A',topic:'複数選択',reading:'ふくすうせんたく',
  en:'Both checks are under the same parent. What capability does this test prove?',
  zh:'这次测试能证明选择框支持什么操作？只说已经验证过的部分。',
  description:'在同一棵组织树上，东本部下的第一部和第二部同时打勾，西本部下的两个部都没打勾。',
  hint:'「同じ本部内で、複数の部を…」',
  note:'两个勾都在东本部。「複数の部を選択できる」说明能多选。光凭这次测试，还不知道能不能跨本部选。',
  contrast:'「複数」只说数量。开会时可追问「別の本部の部も一緒に選べますか」。下一幕再换一个勾。'
 },
 {
  id:'acrossDepts',where:'組織選択 · テスト B',topic:'本部をまたいで',reading:'ほんぶを またいで',
  en:'The two selected units now have different parents. Confirm the intended scope.',
  zh:'画面上两处都能勾上。请同事确认，这种选法符合设计预期吗？',
  description:'同一事业部下面分东西两个本部。东本部下的第一部和西本部下的第三部各有一个勾，勾选总数仍然是二。',
  hint:'「本部をまたいで、複数の部を選択できる…」',
  note:'「本部をまたいで」指出跨过哪一层的界线。「複数の部」指出选中的对象。两个层级分开说，对方就知道你在问哪条规则。',
  contrast:'问设计意图用「～想定ですか」。陈述所见用「～選択できました」。如果有规格依据再作推断，可以说「仕様どおりなら、選択できるはずです」。'
 },
 {
  id:'orderJoin',where:'データ取得 · SQL',topic:'複数のテーブルにまたがる',reading:'ふくすうの テーブルに またがる',
  en:'The order date and item name live in different tables. Explain where the data is and how to get it.',
  zh:'要同时取得订单日期和商品名。向同事说明数据在哪儿，再说怎么取。',
  description:'日期在订单表，商品名在明细表。两张表中编号相同的 42 被连起来，组成一行包含日期和商品名的结果。',
  hint:'「必要なデータは、複数のテーブルに…」',
  note:'「～にまたがっている」描述数据分布的状态。「～を結合する」说明这次查询采用的做法。跨表的数据未必都得用同一种方式取得。',
  contrast:'同样的说法也可用在组织上。「複数の部署にまたがる業務」指一项业务涉及多个部门。'
 },
 {
  id:'wideHeading',where:'帳票レイアウト · 表頭',topic:'3列にまたがる',reading:'さんれつに またがる',
  en:'Describe the width of the single heading over January, February and March.',
  zh:'请描述上面那个标题的范围。下面三个月要保持分列。',
  description:'下排一月、二月、三月分三列。上排分隔线消失，一个第一季度的标题占据三列的宽度，下排不变。',
  hint:'「この見出しは、3列に…」',
  note:'「3列にまたがる見出し」描写版面。做表格时也可以从操作入手，说把上面三个单元格合并。',
  contrast:'「3列にそれぞれ見出しを付ける」是三列各有标题。图中上排只有一个总标题。'
 }
]
export const spanPairs=[
 {ids:['borderLake','monthEnd'],title:'覆盖哪些范围？越过哪条界线？',labels:['二つの県にまたがる','月をまたぐ'],text:'「にまたがる」把几个范围摆出来。「をまたぐ」把月末这样的界线点出来。也能说「3月と4月にまたがる」。'},
 {ids:['manyDepts','acrossDepts'],title:'都是两个勾，分别验证了什么？',labels:['同じ本部内で複数選択','本部をまたいで選択'],text:'总数没变，第二个勾所属的本部变了。先问「複数選択はできますか」，再追问「本部が違っても選べますか」。'},
 {ids:['orderJoin','wideHeading'],title:'哪一个整体分布在几处？',labels:['必要なデータと複数の表','一つの見出しと3列'],text:'把整体放到「は」前，把范围放到「に」前。说明怎么实现时，再说「テーブルを結合する」「セルを結合する」。'}
]
