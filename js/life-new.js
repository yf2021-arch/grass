import {branchPairs} from './life-branches.js'
import {directionPairs} from './life-direction.js'
import {countPairs,spanPairs} from './life-count.js'
import {treePairs} from './life-tree.js'
// Each cue describes an observable contrast. Keep the target verb out of the picture.
export const newScenes=[
 {
  id:'arch',where:'運河沿い · 08:12',
  en:'Your friend asks which way you cycled. Describe the route.',
  zh:'朋友问你骑车走的哪条路。说说你刚才经过了哪里。',
  description:'从骑车人的背后看，桥上的行人横向走。骑车人沿着水边的小路驶入桥洞，穿过阴影，从远端亮处骑了出来。',
  hint:'「自転車で、あの橋を…」',
  reading:'くぐる',topic:'橋をくぐる',
  note:'桥在头顶，从桥洞这头穿到另一头，用「橋をくぐる」。如果骑上桥面到对岸，就说「橋を渡る」。',
  contrast:'「橋の下を通る」也很自然，重点是经过了桥下。强调从另一头出来，还可以说「橋の下をくぐり抜けました」。'
 },
 {
  id:'filter',where:'検索画面 · 09:30',
  en:'Your teammate expected all orders. Describe the two filters and the result.',
  zh:'同事以为会显示所有订单。解释你设了哪两个条件，结果剩几条。',
  description:'只选 A 店和未发货。四笔订单里，只有第一笔同时满足这两个条件。',
  hint:'「店舗と発送状況…」后面接上如何缩小范围。',
  reading:'で しぼりこむ',topic:'条件で絞り込む',
  note:'要说用什么条件筛选，可以直接说「店舗と発送状況で」。动词「絞り込む」表示逐步缩小范围。',
  contrast:'如果同事关心的是哪些订单被留下，就把订单当主语，说明它符合两项条件。'
 },
 {
  id:'relay',where:'日程の連絡 · 11:40',
  en:'Did you tell the client yourself? Explain who passed on the new meeting time.',
  zh:'客户是你直接通知的吗？说清楚谁帮你转告了新的开会时间。',
  description:'左边是你。你把 15 点开会的消息交给中间的负责人，负责人再把同一条消息传给右边的客户。',
  hint:'「会議の時間が変わったことは、リーダー…」',
  reading:'を とおして',topic:'人を通して伝える',
  note:'中间的人负责传话。「リーダーを通して」点明经谁转达。这里也可以说「リーダーを通じて」。',
  contrast:'第二句把镜头转向帮忙的人。「～てもらう」强调请对方代办。'
 },
 {
  id:'clay',where:'陶芸教室 · 14:00',
  en:'Compare your first bowl with today’s. What have you learned in class?',
  zh:'看看第一次做的碗和今天做的碗。跟朋友说说上陶艺课有什么收获。',
  description:'同一个人先后做了三只碗。起初碗口歪斜，后来越来越圆，今天终于能把形状做匀了。',
  hint:'「陶芸教室での練習…」最后接「コツをつかみました」。',
  reading:'を つうじて',topic:'経験を通じて学ぶ',
  note:'把练习的过程和获得的心得连起来。「～を通して」在这里也自然。随口说自己的进步时，可以试试下面的说法。',
  contrast:'「～うちに」表现持续练习中逐渐发生的变化。说的是慢慢学会了什么。'
 },
 {
  id:'gateway',where:'データ連携 · 15:10',
  en:'Where did the three orders come from? Explain how they reached this screen.',
  zh:'画面上的三笔订单从哪里来？给同事讲讲传输路径。',
  description:'左边的外部系统存有三笔订单，三笔订单经过中间的 API，到达右边的应用画面。',
  hint:'「外部システムから、API…」接上取得订单数据的方式。',
  reading:'けいゆで',topic:'API経由で取得する',
  note:'「から」标出来源，「経由で」标出经过的渠道。可以把「API経由で取得する」整块说出来。',
  contrast:'强调程序做了什么时，直接说调用 API。若要说筛选条件，就换成「条件で絞り込む」。'
 },
 {
  id:'approval',where:'経費申請 · 16:45',
  en:'Your colleague asks whether the expense request is still pending. Give an update.',
  zh:'同事问报销申请是不是还在等审批。告诉他现在的结果。',
  description:'同一份报销申请从等待审核变成了盖有批准印章的文件。审核已经完成。',
  hint:'「経費の申請が、ようやく…」',
  reading:'とおる',topic:'申請が通る',
  note:'申请是接受审核的对象，用「が」。「申請しました」只说明已经提交，还不知道结果。',
  contrast:'向上司正式汇报时，「承認されました」会更明确。两句都只说明审批结果，还不能据此判断款项已经到账。'
 }
]
import {reviewPairs} from './life-review.js'
export const contrasts=[
 ...reviewPairs, ...countPairs, ...spanPairs, ...treePairs, ...directionPairs, ...branchPairs,
 {ids:['arch','approval'],title:'说桥下的路线和申请的结果',
  labels:['橋の下を通る','申請が通る'],text:'说路线，想“经过哪里”。说审核结果，想“什么获批了”。前一句的主角是骑车的人，后一句的主角是申请。'},
 {ids:['relay','clay'],title:'经谁转达，从中学到什么',
  labels:['リーダーを通して','練習を通じて'],text:'这两种形式在这两句里都能互换。区别在于这幅图讲的是中间人，还是带来收获的经历。'},
 {ids:['gateway','filter'],title:'同样是取数，问题不同',
  labels:['API経由で取得する','条件で絞り込む'],text:'先交代数据怎么来，再说明留下哪些。连起来说「API経由で注文データを取得し、店舗と発送状況で絞り込みます。」'}
]

export const moreScenes=[
 {
  id:'stems',transfer:true,where:'花屋 · 08:30',
  en:'What did the florist do with the loose stems and the ribbon?',
  zh:'花店店员拿丝带对散开的花做了什么？',
  description:'几枝花原先分散摆放。花茎靠在一起，店员在交会处系上一条丝带，做成一束。',
  hint:'「花をリボンで…」',
  topic:'束ねる',reading:'たばねる',
  note:'花茎原本各自分开，丝带把它们固定成一束。注意「花を」「リボンで」各自的作用。',
  contrast:'也能用在带团队上。「束ねる」在这里强调把不同的人组织起来。'
 },
 {
  id:'shift',where:'印刷プレビュー · 09:20',
  en:'Compare the proof with the print. What moved, in which direction?',
  zh:'对比打印预览和实际成品。什么往哪边偏了？',
  description:'虚线框一直在正中央。打印出来的照片却在它右边，左侧空出了一条缝。',
  hint:'「写真の位置が少し右に…」',
  topic:'ずれる',reading:'ずれる',
  note:'「写真の位置がずれる」说的是发生了偏移。你只是在报告现象，无需知道谁动了它。',
  contrast:'让别人主动移回去，就换成「写真をずらす」。照片偏右，修正时要往左移。'
 },
 {
  id:'handover',where:'交代の時間 · 13:00',
  en:'It is your turn at the counter. What did you take over, and from whom?',
  zh:'现在轮到你值班。说清楚你从谁手里接过了什么工作。',
  description:'早班同事把值班册交给你，随后下班了。现在换你戴着耳机接电话，继续同一份工作。',
  hint:'「午前の担当者から、電話対応を…」',
  topic:'引き継ぐ',reading:'ひきつぐ',
  note:'「人から仕事を引き継ぐ」是从别人手里接手。这里要说的是接听电话这份工作，交接本只是线索。',
  contrast:'换成早班同事的视角，「人に仕事を引き継ぐ」表达把工作交给谁。留意「から」和「に」。'
 },
 {
  id:'isolate',where:'動作確認 · 14:10',
  en:'The monitor is blank. You changed only the cable. Explain what you were testing.',
  zh:'显示器没有画面。你只换了线，电脑和显示器都没变。为什么这样试？',
  description:'上方用线 A，显示器没信号。下方还是同一台电脑和显示器，只换成线 B，画面就出现了。你在缩小排查范围。',
  hint:'「原因を…ために、ケーブルだけ交換しました」。',
  topic:'切り分ける',reading:'きりわける',
  note:'只变一个因素，就能把可能的原因分开调查。「原因を切り分ける」着眼于排查过程。',
  contrast:'把观察结果告诉同事时，可以保留推测语气。换线后恢复也可能和重新插接有关。'
 },
 {
  id:'replace',transfer:true,where:'配布資料 · 15:35',
  en:'What happened to the old timetable on the noticeboard?',
  zh:'公告栏原来贴的时刻表怎么处理了？',
  description:'先把旧时刻表从公告栏取下来，再把新时刻表贴到同一处。旧表留在旁边，没有同时张贴。',
  hint:'「古い時刻表を新しいものに…」',
  topic:'差し替える',reading:'さしかえる',
  note:'关键是原来的位置现在放了新内容。「AをBに差し替える」里，A 是旧的，B 是新的。',
  contrast:'开会前请同事替换附件也能用。若只是把原文件再发一次，可以说「再送する」。'
 },
 {
  id:'each',where:'受付 · 16:00',
  en:'Three visitors arrived at different times. When did the receptionist make each entry?',
  zh:'三位访客先后来到前台。接待员是在什么时候做登记的？',
  description:'第一人到就记一笔，第二人到又记一笔，第三人到再记一笔。每次记录的时间都和这位访客到达的时间相同。',
  hint:'「来客があるたびに」也可以换成「来客があれば、…」。',
  topic:'その都度',reading:'そのつど',
  note:'三个时间点，每次来人就记录一次。「その都度」指每次发生那件事的时候。',
  contrast:'同样是三条记录，改为下班前统一录入，就可以说「まとめて」。这句是在改变做法。'
 }
]


export const physicalScenes=[
 {
  id:'overflow',transfer:true,where:'浴室 · 19:25',
  en:'You left the tap on. What happened when the bathtub filled up?',
  zh:'水龙头一直开着。浴缸满了以后发生了什么？',
  description:'浴缸没有破，水位一直升到边沿，接着水从上沿流到了地面。',
  hint:'「お湯を出しっぱなしにしていたら、浴槽から…」',
  topic:'溢れる',reading:'あふれる',
  note:'水超过了容器的容量，从边沿涌出来。这个词常写成平假名「あふれる」。',
  contrast:'人多到场地装不下时也能这么说。注意「人であふれる」里用「で」标出挤满场地的东西。'
 },
 {
  id:'parking',transfer:true,where:'駐車場 · 12:05',
  en:'Why does the driver need to park again?',
  zh:'车已经停下，为什么还得重新停一次？',
  description:'俯视停车位，车身大部分都在车位里，右侧却越过了白线，伸进了旁边的车位。',
  hint:'「車が白線から少し…」',
  topic:'はみ出す',reading:'はみだす',
  note:'东西的一部分伸出了边界。观察右侧车轮和白线的相对位置。',
  contrast:'界面上文字超出按钮边界，也可以直接用「はみ出す」。'
 },
 {
  id:'leak',transfer:true,where:'庭の水やり · 07:15',
  en:'The hose still works, but where else is water coming out?',
  zh:'花园里的水管还能浇花，但还有哪里在出水？',
  description:'水从喷头正常洒出，同时也从软管中段的小裂口往下滴，裂口下方积了一个小水洼。',
  hint:'「ホースの途中から、水が…」',
  topic:'漏れる',reading:'もれる',
  note:'注意水跑出来的位置。它从不该出水的裂口出来，和水满到漫过容器边缘不同。',
  contrast:'该出现在名单上的人没列进去，也能说「リストから漏れる」。'
 },
 {
  id:'tilt',transfer:true,where:'出発前 · 10:20',
  en:'Describe the distribution of the cargo. Why is the boat leaning?',
  zh:'为什么小船向一侧倾斜？说说船上的货物怎么摆的。',
  description:'五个箱子都堆在船的左半边，右半边空着，船身向左倾斜。',
  hint:'「荷物が左側に…ので、船が傾いています」。',
  topic:'偏る',reading:'かたよる',
  note:'「偏る」描述分布不均，「傾く」描述船身歪斜。一个是原因，一个是结果。',
  contrast:'工作负担也可能集中在少数人身上。开会时可以直接把「荷物」换成「負担」。'
 },
 {
  id:'spill',where:'机の上 · 15:00',
  en:'Your elbow hit the cup. Apologize and explain what you did.',
  zh:'胳膊肘碰到了杯子。向同事道歉并说明发生了什么。',
  description:'杯子本来只装了半杯咖啡。胳膊肘碰倒杯子后，咖啡洒到了桌上。',
  hint:'「すみません、コーヒーを…」',
  topic:'こぼす',reading:'こぼす',
  note:'「私がコーヒーをこぼす」说自己不小心洒了咖啡。这里用「ちゃいました」表示发生了不希望的事。',
  contrast:'只描述咖啡洒出来的现象，用自动词「こぼれる」。留意「を」和「が」。'
 },
 {
  id:'collapse',transfer:true,where:'積み木遊び · 16:30',
  en:'What happened to the tower that had just been built?',
  zh:'刚搭好的积木塔怎么了？',
  description:'积木原本一层一层叠成高塔，上面几层失去平衡，散落下来，原来的塔形消失了。',
  hint:'「せっかく作った積み木の塔が…」',
  topic:'崩れる',reading:'くずれる',
  note:'「崩れる」表示原本成形的结构散了。说「崩す」则会把注意力放在是谁弄倒的。',
  contrast:'工作上，作为设计基础的前提不再成立，也可以用「前提が崩れる」。'
 }
]
contrasts.push(
 {ids:['stems','handover'],title:'把人组织起来，接手一份工作',labels:['花を束ねる','仕事を引き継ぐ'],text:'从花束想到团队。试着把两幕连起来说「前任者から仕事を引き継ぎ、今はチームを束ねています。」'},
 {ids:['shift','replace'],title:'位置变了，还是内容换了？',labels:['位置がずれる','表を差し替える'],text:'照片还是同一张，变的是位置。公告栏位置没变，换的是时刻表。'},
 {ids:['isolate','each'],title:'一次只改一项，每次都留记录',labels:['原因を切り分ける','その都度記録する'],text:'把两种做法合起来说「原因を切り分けるために、設定を一つずつ変えて、その都度結果を記録します。」'},
 {ids:['overflow','leak','spill'],title:'液体是怎么流出来的？',labels:['縁からあふれる','穴から漏れる','コーヒーをこぼす'],text:'看三个线索。容器满了，管子有裂口，还是人碰倒了杯子？最后一幕只描述液体时也能说「こぼれる」。'},
 {ids:['parking','tilt','collapse'],title:'越过边界、偏向一侧，还是散了架？',labels:['枠からはみ出す','左側に偏る','塔が崩れる'],text:'分别看边界、分布和整体结构。说到工作时，可以换成文字越框、任务分配不均和设计前提不再成立。'}
)

// Keep the order different on the second encounter. Recall the relation, not its position.
export const motionScenes=[
 {
  id:'runners',where:'陸上競技場 · 07:10',topic:'追いつく',reading:'おいつく',
  en:'Watch the runner in orange. Where is the runner in green at the end?',
  zh:'看穿橙色衣服的跑者。最后他和绿衣跑者的位置有什么变化？',
  description:'两人都在往右跑。橙衣跑者原来落后，后来跑到了和绿衣跑者并排的位置。',
  hint:'「オレンジの選手が、前の選手に…」',
  note:'两人之间的距离缩到零。追上的对象用「に」，这句话还没有说谁跑到了前面。',
  contrast:'解说比赛时，看到两人已经并排，可以直接说「並びました」。'
 },
 {
  id:'crossing',where:'森の中 · 20:45',topic:'横切る',reading:'よこぎる',
  en:'You stopped the car. Tell your passenger what the deer did.',
  zh:'你把车停了下来。跟乘客说说刚才那只鹿是怎么走的。',
  description:'你在车里往前看。一只鹿从左侧树林里跑出来，经过车头前方，到了道路右边。',
  hint:'「目の前を、鹿が…」',
  note:'「目の前を横切る」让听的人站在你的视角，看见有什么从眼前横着过去。',
  contrast:'把视角移到路边。用「道路を渡る」说鹿到了马路另一边，添上「走って」就是跑过去的。'
 },
 {
  id:'detour',where:'ドライブ · 11:20',topic:'迂回する',reading:'うかいする',
  en:'The road ahead was closed. How did you get past the roadworks?',
  zh:'前面在施工，你是怎么开到施工路段另一头的？',
  description:'黄车从左边驶来，在路障前拐上弧形支路，绕过工地，又回到原来的路上继续向右开。',
  hint:'「工事中の区間を…」',
  note:'「迂回する」说的是绕开走不了的那一段。可以用「を」标出绕开的区域。',
  contrast:'跟朋友聊路况时，用「遠回りする」就很自然。这句更强调多走了一段路。'
 },
 {
  id:'regatta',where:'ヨットレース · 14:30',topic:'追い越す',reading:'おいこす',
  en:'Both boats are heading right. Describe the change in the lead.',
  zh:'两艘帆船都往右航行。说说原先谁在前面，后来呢？',
  description:'绿色的 1 号艇原本在前。橙色的 2 号艇从后面赶上，最后跑到了它前面。',
  hint:'「2号艇が、1号艇を…」',
  note:'从落后到领先。追上的对象用「に」，超过的对象用「を」。连起来说就是「追いついて、追い越した」。',
  contrast:'也可以只报新的领先者。「先頭に立つ」把注意力放在此刻谁领跑。'
 },
 {
  id:'passing',where:'線路沿い · 16:22',topic:'すれ違う',reading:'すれちがう',
  en:'Were the trains going the same way? Describe the moment they met.',
  zh:'两列电车各往哪边开？说说两车相遇的那一刻。',
  description:'画面上方的电车往右，下方的电车往左。它们短暂并排，接着分别驶向相反方向。',
  hint:'「ちょうど目の前で、電車が2本…」',
  note:'两列车迎面相遇，擦身而过。两边一起做主语可以说「電車が2本すれ違った」。',
  contrast:'坐在其中一列车上，另一列就是相遇的对象，用「と」。「今」在这里指刚刚。'
 },
 {
  id:'retreat',where:'登山道 · 15:40',topic:'引き返す',reading:'ひきかえす',
  en:'The trail is blocked by rocks. Tell a friend what you decided to do.',
  zh:'前方的山路被落石挡住。告诉朋友你后来是怎么走的。',
  description:'登山者到了落石附近，停下，转身沿刚才走过的路往回走。',
  hint:'「落石で先に進めなかったので、そこで…」',
  note:'还没到目的地，就从途中折回。「そこで」指出改变方向的地点。',
  contrast:'「来た道を戻る」点明沿原路返回。放在对话里很容易说出口。'
 }
]

export const transferScenes=[
 {
  id:'webcam',where:'オンライン会議 · 09:10',topic:'画面を横切る',reading:'よこぎる',
  en:'Your colleague laughs during a video call. What did the cat just do?',
  zh:'视频会议中，同事忽然笑了。说说刚才猫干了什么。',
  description:'大画面里的人正在开会。猫从左边走进镜头，挡了一下她的脸，继续往右走。',
  hint:'「今、うちの猫が画面を…」',
  note:'道路换成了屏幕，动作方向没变。句尾的「ちゃいました」带一点没料到会这样的口气。',
  contrast:'只想说猫意外入镜，可以用「映り込む」。它没说猫是怎么走的。'
 },
 {
  id:'backlog',where:'受注モニター · 10:05',topic:'処理が追いつく',reading:'おいつく',
  en:'New orders kept arriving. Report what happened to the six pending orders.',
  zh:'新的订单一直进来。向同事汇报，最初积压的六单现在怎么样了？',
  description:'起初收到 10 单，只处理了 4 单。新订单还在进来，最后累计收到 15 单，也处理完了 15 单，待处理变为零。',
  hint:'「ようやく注文の処理が…」',
  note:'原先处理落在接单后面，差距现在消失了。反过来说「処理が追いつきません」，就是处理赶不上了。',
  contrast:'汇报时如果对方只关心积压量，直接报数字更清楚。'
 },
 {
  id:'forgotten',where:'駅の手前 · 08:15',topic:'家に引き返す',reading:'ひきかえす',
  en:'You almost reached the station. Explain why you went home again.',
  zh:'眼看就快到车站了。解释一下你为什么又往家走。',
  description:'通勤卡还放在家里。快到车站时，你才发现身上没带卡，于是掉头往家走。',
  hint:'「定期券を忘れたことに気づいて、家に…」',
  note:'「駅の手前で」是发现忘带东西的位置，「家に」是折回去的方向。',
  contrast:'告诉同事自己为什么迟到时，说「取りに戻った」还交代了回去的目的。'
 },
 {
  id:'mismatch',where:'打ち合わせ · 11:30',topic:'話がすれ違う',reading:'すれちがう',
  en:'You asked about delivery. What did your colleague answer? Describe the exchange.',
  zh:'你问交期，同事却答费用。会后，你会怎么形容刚才那段对话？',
  description:'左边的你问什么时候交付。右边的同事说费用是十万日元。两个人说的根本不是同一件事。',
  hint:'「私は納期の話をしていたんですが、どうも話が…」',
  note:'两个话题就像相向而行的列车，碰了一下就各走各的。这里说的是对话没对上。',
  contrast:'会议上可以用「話がかみ合っていない」委婉指出问题，再把话题带回交期。'
 },
 {
  id:'sales',where:'月次報告 · 13:15',topic:'販売台数で追い越す',reading:'おいこす',
  en:'In which month did the lead change? Report the cumulative sales figures.',
  zh:'哪一个月领先的产品换了？在例会上说说 A 和 B 的累计销量。',
  description:'前三个月，产品 B 的累计销量都低于 A。到四月，B 累计卖了 115 台，A 是 85 台。',
  hint:'「4月に、累計販売台数で、BがAを…」',
  note:'看两条线相交之前和之后。B 从后面赶上来，超过了 A。这个变化可以用「追い越す」。',
  contrast:'报表里更常用「上回る」说明数值高出多少。「30台」直接放在动词前。'
 },
 {
  id:'reroute',where:'通信経路 · 17:20',topic:'障害箇所を迂回する',reading:'うかいする',
  en:'Relay A failed. Explain how the message still reached the server.',
  zh:'中继节点 A 出了故障。解释一下消息最后是怎么到达服务器的。',
  description:'上面的 A 出现故障。消息从左边出发，沿下方线路经过 B，到达右边的服务器。',
  hint:'「障害が発生した中継点Aを…」',
  note:'绕开的地方用「Aを迂回する」，实际经过的地方用「Bを経由する」。两者都能交代这次路径变化。',
  contrast:'只想报告切换到了哪条线路，可以直接说「B経由のルートに切り替えました」。'
 }
]

contrasts.push(
 {ids:['runners','regatta'],title:'刚好并排，还是已经领先？',labels:['相手に追いつく','相手を追い越す'],text:'差距缩到零，用「に追いつく」。从后面跑到前面，用「を追い越す」。'},
 {ids:['crossing','passing'],title:'横穿眼前，还是迎面交错？',labels:['目の前を横切る','電車とすれ違う'],text:'鹿的路线横穿你的视野。两列电车沿各自的轨道相向而行，短暂并排后分开。'},
 {ids:['detour','retreat'],title:'绕过去，还是往回走？',labels:['工事区間を迂回する','途中で引き返す'],text:'黄车从另一条路继续前进。登山者在途中改变方向，沿原路返回。'},
 {ids:['backlog','sales'],title:'两组数字追平了，还是名次变了？',labels:['処理が追いつく','BがAを追い越す'],text:'订单的两条进度条一样长了。销量图里 B 从下方穿过 A 的线，到了上面。'},
 {ids:['webcam','mismatch'],title:'镜头前的猫和没对上的话题',labels:['画面を横切る','話がすれ違う'],text:'猫从镜头前横穿过去。问交期答费用，两句话没接上。'},
 {ids:['forgotten','reroute'],title:'方向改变后，目的地变了吗？',labels:['家に引き返す','中継点Aを迂回する'],text:'通勤的人先回家取卡。消息换了一条路，仍然送到原来的服务器。'}
)
