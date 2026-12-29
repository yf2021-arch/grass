// Show the reference point before the learner sees the Japanese sentence.
export const directionDay=[
 {
  id:'pupHere',where:'川沿い · 07:20',topic:'走ってきた',reading:'はしってきた',
  en:'You are on the right. Tell someone where the dog ran.',
  zh:'站在右边，看到小狗跑过来了。跟朋友说你刚才看到了什么。',
  description:'标着「私」的你在右边。小狗从左边沿河岸向右跑，最后停在你脚边。',
  hint:'「あっ、犬がこっちに走って…」',
  note:'先找到「私」。跑的动作是「走って」，小狗和你越来越近，就接「きた」。也可以直接说「犬がこっちに来た」。',
  contrast:'「駆け寄る」本身就带有跑近某人的意思。再加「きた」，就把镜头放在迎接小狗的这一边。'
 },
 {
  id:'pupAway',where:'川沿い · 07:20',topic:'走っていった',reading:'はしっていった',
  en:'The dog took the same route. Now you are standing on the left.',
  zh:'换到左边看同一只小狗。它从你身边跑向远处，怎么说？',
  description:'标着「私」的你在左边。小狗还是从左往右跑，跟你的距离越来越远。',
  hint:'「犬が向こうへ走って…」',
  note:'小狗的路线没有变，变的是观察位置。离开你这边时说「走っていった」。这里的「いった」也是过去发生的事。',
  contrast:'「離れていった」突出距离越来越远。想让听的人知道它是跑开的，就保留「走って」。'
 },
 {
  id:'waterReturn',where:'公園のベンチ · 10:10',topic:'買ってくる',reading:'かってくる',
  en:'Your friend will wait on the bench while you get water and come back.',
  zh:'朋友坐在长椅上等你。告诉他你去买瓶水就回来。',
  description:'你从长椅出发，走到自动售货机买水，再带着水沿下方的路线回到朋友身边。',
  hint:'「ここで待ってて。ちょっと水を…」',
  note:'离开之前也能用「くる」。你把朋友等你的长椅当作返回点，整趟动作是去、买、回来。',
  contrast:'「買いに行く」说出门的目的。「買ってくる」还让听者知道你会回到这里。熟人间的「待ってて」是「待っていて」的口语说法。'
 },
 {
  id:'waterOnward',where:'山道の入口 · 10:10',topic:'買っていく',reading:'かっていく',
  en:'Stop for water before continuing up the trail. Suggest this to a friend.',
  zh:'你们准备上山，路过最后一台自动售货机。提议买了水再往前走。',
  description:'从步道入口出发，途中经过自动售货机。买好水后继续往前，朝山顶走，没有折回入口。',
  hint:'「この先、自販機がないから、ここで水を…」',
  note:'「買っていく」把买水放在去下一个地点的路上。和上一幕一样都买了水，区别在于买完接着往哪里走。',
  contrast:'「買ってから」只交代先后。后面加「登ろう」说清下一步是上山。'
 },
 {
  id:'chillTea',where:'来客の準備 · 13:00',topic:'冷やしておく',reading:'ひやしておく',
  en:'Guests arrive at three. It is one now. What will you do with the tea?',
  zh:'下午三点客人要来，现在一点。告诉家人你先为待客做什么准备。',
  description:'一点钟，把装茶的玻璃壶放进冰箱。三点钟有客人来，桌上已经可以倒凉茶了。',
  hint:'「お客さんが来る前に、お茶を…」',
  note:'「冷やす」是把茶弄凉。「冷やしておく」让人听出现在做这件事，是为了到时候能喝到凉茶。',
  contrast:'熟人间「～ておく」常缩成「～とく」，例如「冷やしとくね」。对应的「～でおく」会变成「～どく」，例如「読んどくね」。'
 },
 {
  id:'airWindow',where:'換気中 · 15:30',topic:'開けておく',reading:'あけておく',
  en:'Someone is about to shut the open window. You still want fresh air.',
  zh:'窗户已经开着，家人想关。请他先留着这条通风的缝。',
  description:'风正从开着的窗户吹进来。有人想把窗扇推上，你示意先停一下。窗户仍旧开着。',
  hint:'「まだ換気したいから、窓はそのまま…」',
  note:'窗户已经开着，「そのまま開けておいて」要求维持这个状态。说「開けてください」一般是在请人把窗打开。',
  contrast:'「開いている（あいている）」描述窗户的状态。「開けておく（あけておく）」表示有人有意让它保持打开。'
 }
]
export const directionWork=[
 {
  id:'riseToNow',where:'問い合わせ · 実績',topic:'増えてきた',reading:'ふえてきた',
  en:'It is March. Report the change from January through today.',
  zh:'现在是三月。看着一月至今的实际件数，向同事说说趋势。',
  description:'实线连着一月 8 件、二月 12 件、三月 18 件。三月标着「今」，数据到这里为止。',
  hint:'「ここ数か月で、問い合わせがだんだん…」',
  note:'把「今」当作你站的位置。沿着已经发生的变化走到今天，就可以说「増えてきました」。',
  contrast:'只想报数值变化时，用「8件から18件に増えました」。加上「てきた」，更容易听出你在回顾一路的变化。'
 },
 {
  id:'riseAhead',where:'問い合わせ · 見通し',topic:'増えていく',reading:'ふえていく',
  en:'It is still March. Explain the forecast for April and May.',
  zh:'还是三月。这次要说明未来两个月的预测，注意别把预测说成实绩。',
  description:'三月的实际件数是 18 件。虚线从「今」延伸到四月 24 件和五月 32 件，后面两个点都是预测值。',
  hint:'「今後も問い合わせは…見込みです。」',
  note:'从现在起往后看，用「増えていく」。把判断依据放在预测上时，句尾可接「見込みです」。',
  contrast:'「～そうです」在这里表示根据眼前的迹象做判断。「～ていく」说明变化往后延续，预测有多确定还要看句尾。'
 },
 {
  id:'causeAppears',where:'調査中 · 手がかり',topic:'見えてきた',reading:'みえてきた',
  en:'Only the second attempt fails in every test. Share the pattern without claiming the cause is known.',
  zh:'三种环境下，第一次都正常，第二次都失败。你刚看出了规律，原因还没确定。怎么汇报？',
  description:'三组测试结果逐行出现，第一列全部成功，第二列全部失败。第二列被框起来，原因栏仍是问号。',
  hint:'「失敗するケースの共通点が…」',
  note:'「見えてきた」还可以表示原先不清楚的东西逐渐能看出来。这里看出来的是共同点，问题的原因还有待调查。',
  contrast:'第二句直接报告观察到的规律，再用「ようです」给后续验证留出余地。'
 },
 {
  id:'checkReturn',where:'打ち合わせ · 席を外す',topic:'確認してくる',reading:'かくにんしてくる',
  en:'Step out to ask the person in charge, then come back to the meeting.',
  zh:'会上有个问题，负责人就在隔壁。告诉大家你暂时离席，问清楚就回来。',
  description:'你从会议室去隔壁找负责人核实。拿到答复后沿回程箭头回到原来的会议桌。',
  hint:'「ちょっと隣の部屋で、担当者に…」',
  note:'「確認してきます」在这里带着离席、确认、再回来的含义。单说「確認します」也可以，听者少了一点你接下来去向的信息。',
  contrast:'把「戻ります」明说出来，听的人会更清楚你接下来要回到会议室。'
 },
 {
  id:'checkInOrder',where:'レビュー開始 · 3項目',topic:'確認していく',reading:'かくにんしていく',
  en:'Open a review with three items. Explain how the review will proceed.',
  zh:'评审刚开始。请大家看清单，说明接下来会怎样逐项核对。',
  description:'一张评审清单列出输入、判断、输出三个项目。指针由上往下移动，每次只核对一项。',
  hint:'「では、上から順に、一つずつ…」',
  note:'这里所有人都坐在原位。「～ていきます」把视线带到接下来会逐步展开的过程。「順に」或「一つずつ」才明确表示按顺序、逐个做。',
  contrast:'只说「確認します」也自然。加「まず」「次に」列出顺序，是主持评审时很容易接下去的说法。'
 },
 {
  id:'checkBefore',where:'会議の前日 · 準備',topic:'確認しておく',reading:'かくにんしておく',
  en:'Tomorrow’s meeting needs the latest figures. Promise to check them today.',
  zh:'明天开会要用这组数。告诉同事你今天会先核对好。',
  description:'今天的报表上两处数字核对一致，打勾。右边日历写着明天开会，同一份报表放上了会议桌。',
  hint:'「明日の会議までに、数字を…」',
  note:'「確認しておきます」强调为后面的事先做好准备。用「今日中に」或「会議までに」可以把时间约定说得更具体。',
  contrast:'「確認しておきます」本身没有承诺把结果发给对方。需要回信时可以再加「確認でき次第、ご連絡します」。'
 }
]
export const directionPairs=[
 {ids:['pupHere','pupAway'],title:'狗始终往右跑，谁换了位置？',labels:['走ってきた','走っていった'],text:'把自己放到「私」的位置。跑近还是跑远，由小狗和你的距离决定。'},
 {ids:['waterReturn','waterOnward'],title:'买完水，下一站在哪儿？',labels:['買ってくる','買っていく'],text:'回到等你的朋友那里用「くる」。买好继续往山上走用「いく」。'},
 {ids:['chillTea','airWindow'],title:'准备好，还是就这样留着？',labels:['冷やしておく','開けておく'],text:'都在考虑稍后的需要。茶要提前冰好，窗户要留着通风。'},
 {ids:['riseToNow','riseAhead'],title:'站在三月，回顾还是展望？',labels:['増えてきた','増えていく'],text:'实线走到三月，虚线从三月出发。「今」把时间上的两种观察方向分开了。'},
 {ids:['causeAppears','checkInOrder'],title:'看出规律了，还是要往下核对？',labels:['共通点が見えてきた','順に確認していく'],text:'「てきた」可以把刚刚察觉的变化带到眼前。「ていく」也能引出接下来的工作过程。'},
 {ids:['checkReturn','checkBefore'],title:'去问了就回来，还是开会前准备好？',labels:['確認してきます','確認しておきます'],text:'听听对方需要知道什么。大家在等你回来，还是明天要用核实好的数字？'}
]

export const viewpoints=[
 {name:'小狗跑过',cue:'小狗一直从左往右跑。换个位置，看它离你更近还是更远。',options:[['我在右边','pupHere'],['我在左边','pupAway']]},
 {name:'件数上升',cue:'同样站在三月，换一段时间来讲。',options:[['回顾实绩','riseToNow'],['展望趋势','riseAhead']]},
 {name:'確認する',cue:'动词保持「確認する」。同事听完，会期待你接下来做什么？',options:[['问完回来','checkReturn'],['逐项往下','checkInOrder'],['会前备好','checkBefore']]}
]
