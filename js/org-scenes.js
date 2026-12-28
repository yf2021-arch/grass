// Visual prompts. Each scene ends in a still that also works with reduced motion.
export const deck = [
 ['～の配下にある','はいか','Follow every branch below me.','構造・役割','配下の範囲が曖昧なら、起点を含むか確認します。'],
 ['～の直下にある','ちょっか','Stop after one step down.','構造・役割','一つ下の階層に限ります。'],
 ['～に属する','ぞくする','Which group does this member belong to?','構造・役割','所属先には「に」を使います。'],
 ['～に連動して','れんどうして','Turn one wheel and the other follows.','つながり','二つの動きのつながりに注目します。'],
 ['～の組み合わせによって','くみあわせによって','Change either input and see the result change.','条件への対応','二つ以上の条件を一緒に見ます。'],
 ['～を起点として','きてんとして','Start here and follow the route.','移動・経路','出発点を示します。終点は別に指定します。'],
 ['～までを対象とする','たいしょうとする','Include this level. Stop before the next.','限定','「まで」はここでは終点を含みます。'],
 ['～自体も含める','じたいもふくめる','Bring the starting point inside the boundary too.','限定','「も」で、ほかの対象に起点を加えます。'],
 ['ぶら下がる','ぶらさがる','Hang from a parent.','構造・役割','開発者同士の会話で使えます。設計書では「配下にある」が自然です。'],
 ['枝分かれする','えだわかれする','One stream splits into two.','分離・区別','一つの流れが複数の方向へ分かれます。'],
 ['～に伴い','ともない','One change brings another with it.','結果・影響','変化に付随して別の変化が起こることを表します。'],
 ['～に基づいて','もとづいて','What evidence supports the decision?','条件・前提','判定の根拠となる情報を示します。'],
 ['～に絞り込む','しぼりこむ','Only the matching candidates pass.','選別','残す候補を「に」で示します。'],
 ['一意に特定する','いちいにとくていする','Two constraints leave exactly one match.','一意性','候補が一つに定まることを確認します。']
]
const ink='#285854', teal='#188574', tan='#c7d6ca', gold='#eba94f', red='#b45035', white='#fffef6'
const dot=(x,y,r,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(d,c=ink,w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const box=(x,y,w,h,c=white)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="8"/>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const motion=(content,kind='appear',delay=0)=>`<g class="${kind}" style="animation-delay:${delay}s">${content}</g>`
const gear=(x,dir)=>`<g transform="translate(${x} 72)">${motion(
 many(10,i=>`<g transform="rotate(${i*36})">${box(-7,-46,14,23,dir==='spin'?teal:ink)}</g>`)+
 dot(0,0,37,dir==='spin'?teal:ink)+dot(0,0,19,white)+dot(0,-27,5,gold),dir)}</g>`
const twig=line('M180 28 V45 H102 V68 M180 45 H258 V68 M102 77 V95 H63 V117 M102 95 H141 V117 M258 77 V95 H219 V117 M258 95 H297 V117',tan)
const middle=dot(102,70,12)+dot(258,70,12)
const leaves=c=>many(4,i=>dot(63+i*78,119,10,c))
const motifs=[
 ()=>twig+dot(180,22,11,ink)+motion(middle)+motion(leaves(teal),'appear',.45),
 ()=>twig+dot(180,22,11,ink)+leaves(tan)+motion(middle)+line('M42 88H318',red,2),
 ()=>box(33,22,127,96,'#cce7d8')+box(200,22,127,96,'#f7deba')+dot(70,54,14)+dot(117,54,14)+box(224,41,26,26,gold)+box(273,41,26,26,gold)+motion(dot(94,92,14),'join'),
 ()=>gear(138,'spin')+gear(222,'reverse'),
 ()=>many(2,i=>`<g transform="translate(0 ${i*60})">${dot(68,41,16,gold)+line('M105 41h18 M114 32v18')+(i?box(145,25,32,32,teal):dot(161,41,16,teal))+line('M202 41H243l-7-7M243 41l-7 7')+motion(i?box(269,22,38,38,ink)+dot(288,41,10,gold):dot(288,41,20,ink)+dot(288,41,10,gold),'appear',i*.5)}</g>`),
 ()=>line('M54 104Q112 0 168 65T305 37',tan,6)+motion(line('M54 104Q112 0 168 65T305 37',teal,6),'draw')+dot(54,104,20,'#f8dbaf')+dot(54,104,11,red)+dot(305,37,9,teal),
 ()=>box(76,10,208,80,'#cde6d6')+many(3,i=>box(104,19+i*39,152,23,i===2?tan:teal))+motion(line('M60 91H300',red,4),'draw'),
 ()=>twig+middle+leaves(teal)+motion(box(156,4,48,36,'#ffdfaa')+dot(180,22,12,red),'appear',.65)+line('M37 46V135H323V46M37 46H148V3H212V46H323',ink,2),
 ()=>line('M73 32Q180 12 287 32',ink,9)+[123,234].map((x,i)=>`<g transform="translate(${x} 24)">${motion(line('M0 0V73',ink,2)+dot(0,76,21,i?teal:gold),'swing',i*.18)}</g>`).join(''),
 ()=>line('M181 -5C161 44 213 51 176 75Q115 79 80 151M176 75Q224 88 294 153','#a9d6da',26)+motion(line('M181 -5C161 44 213 51 176 75Q115 79 80 151M176 75Q224 88 294 153','#317784',5),'draw'),
 ()=>box(60,18,99,108)+box(200,18,99,108)+line('M79 39h61 M219 39h61',tan,6)+motion(line('M82 75l19 18 32-36',teal,7))+motion(line('M218 74h36v22h25m-10-10 10 10-10 10',red,5),'appear',.6)+motion(line('M153 71h50l-7-7m7 7-7 7',ink),'appear',.3),
 ()=>box(88,15,112,108)+many(3,i=>line('M107 '+(40+i*27)+'h65',tan,7))+line('M107 67h65',gold,7)+motion(line('M179 67H235',ink,3)+dot(253,67,28)+line('M239 68l9 9 18-23',white,4),'appear',.46),
 ()=>many(7,i=>i%2?dot(90+30*i,25,9):box(80+30*i,15,20,20,gold))+line('M66 43H294L201 84H159Z',ink,4)+motion(many(3,i=>dot(180,95+i*19,7)),'drop'),
 ()=>many(15,i=>dot(90+i%5*45,27+Math.floor(i/5)*45,9,tan))+motion(line('M55 72H305',teal,4),'draw')+motion(line('M225 7V138',red,4),'draw',.3)+motion(dot(225,72,15,ink)+dot(225,72,8,gold),'appear',.9)
]
export function scene(i) {
 return `<svg class="scene" viewBox="0 0 360 144" role="img" aria-label="${deck[i][2]}">${motifs[i]()}</svg>`
}
