// REPRO 01 · Observations first. Later evidence is a simulated investigation.
import { createVoice, micSupported } from './voice.js';
import { decodeForWhisper } from './whisper.js';

const scenes = [
  ['The blank second screen','現象','取引先選択で、どんな不具合が起きているんですか？',
   'The first search works. When I open the picker again, it opens completely blank.',
   ['First time','Open again','Nothing appears'],['初回は','開き直すと','何も表示されない'],
   '初回は問題なく検索できます。ただ、もう一度開くと、サブ画面は開くんですが、中身が何も表示されません。','開く（ひらく）・表示される（ひょうじされる）','「開かない」と「開くけど中身が空」を区別する。'],
  ['Follow the selection','確認','選んだ取引先は、メイン画面に反映されていますか？',
   'Yes. The selected partners appear on the main screen. The problem starts when I try to add another one.',
   ['Select','Show on main','Add one more'],['選択した取引先','反映されています','追加しようとすると'],
   'はい。選択した取引先はメイン画面に反映されています。別の取引先を追加しようとすると、問題が起きます。','反映（はんえい）・追加（ついか）','「～ようとすると」で次の操作を伝える。'],
  ['Make it happen again','再現','こちらでも試したいので、再現手順を教えてもらえますか？',
   'Click Select, search, confirm a partner, then click the same button again. We haven’t checked the cancel path yet.',
   ['Search','Confirm','Reopen'],['検索して','確定してから','再度押す'],
   '取引先選択を押して検索します。取引先を選んで確定してから、同じボタンをもう一度押してください。キャンセルした場合はまだ確認していません。','再現（さいげん）・確定（かくてい）','確認できた手順と、まだ試していない条件を分ける。'],
  ['Read the trace','切り分け','二回目もサーバーにリクエストが届いていますか？',
   'The dialog opens, but the second search-form request never goes out. I’ll check the browser-side handler first.',
   ['Dialog opens','No request','Check handler'],['画面は開きますが','送信されていません','まず確認します'],
   '画面は開きますが、二回目は検索フォームの取得リクエストが送信されていません。まずブラウザ側のイベント処理を確認します。','取得（しゅとく）・送信（そうしん）','「送信されない」と「応答がない」は別の現象。'],
  ['Explain a hypothesis','仮説','ダイアログは開くのに、なぜ読み込みだけ動かないんでしょうか？',
   'The trigger was replaced after confirmation. Its direct click listener may have been lost. The dialog uses a separate handler.',
   ['Trigger replaced','Listener lost?','Separate handler'],['入れ替わったので','引き継がれなかったかもしれません','別の処理です'],
   '確定後にボタンが入れ替わったので、読み込み用のリスナーが引き継がれなかったかもしれません。画面を開く処理は別です。','入れ替わる（いれかわる）・引き継ぐ（ひきつぐ）','「かもしれません」の前は普通形。仮説として伝える。'],
  ['Offer two fixes','提案','ボタンが入れ替わっても動くようにするには、どうしますか？',
   'We could reattach the listener after each replacement, or handle clicks on a parent that stays in place.',
   ['One option','Register again','Another option'],['一つは','登録し直す','もう一つは親要素で受ける'],
   '方法は二つあります。一つは、ボタンを入れ替えるたびにリスナーを登録し直す方法です。もう一つは、入れ替わらない親要素でクリックを受ける方法です。','登録し直す（とうろくしなおす）・親要素（おやようそ）','「一つは…」「もう一つは…」で文を短くする。'],
  ['Defend your choice','判断','保守のことも考えると、どちらがよさそうですか？',
   'I’d delegate the click to the stable parent. We won’t need to register it every time. Only handle the Select button.',
   ['Prefer delegation','No rebinding','Only Select'],['イベント委譲','必要がなくなります','対象を絞ります'],
   '保守性を考えると、親要素へのイベント委譲がいいと思います。毎回登録し直す必要がなくなります。対象は取引先選択ボタンだけに絞ります。','保守性（ほしゅせい）・委譲（いじょう）・絞る（しぼる）','「～を考えると」で推薦の根拠を示す。'],
  ['Close the ticket?','再テスト','修正後の確認はどこまで終わっていますか？',
   'Single and multiple selections now work on reopening. One request per click. I’ll test cancellation before closing the ticket.',
   ['Both passed','One per click','Cancel pending'],['単一選択も複数選択も','一回だけ','確認してから'],
   '一件でも複数件でも、開き直したときに検索フォームが表示されました。リクエストもクリックごとに一回だけです。キャンセル時の動作を確認してからチケットを閉じます。','複数件（ふくすうけん）・動作（どうさ）','未確認の条件を残したまま、完了と言い切らない。']
];
const paths = {
  mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1 M12 19v3',
  play:'M7 4l12 8-12 8z', stop:'M5 5h14v14H5z', back:'M14 5l-7 7 7 7',
  arrow:'M4 12h16m-6-6 6 6-6 6', redo:'M4 11a8 8 0 1 1 2 7M4 5v6h6'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const btn=(id,label,cls='')=>`<button type="button" data-rp="${id}" class="${cls}">${label}</button>`;
const key='grass.repro.bp.v1';
const diagram = i => {
  const windowBox = (title,inner)=>`<div class="rp-window"><b>${title}<i>×</i></b>${inner}</div>`;
  const search='<div class="rp-search">取引先名 <em>検索</em></div><div class="rp-list">☑ 青葉商事<br>□ 星野工業</div>';
  const flow = (...nodes)=>nodes.map(node=>`<span>${node}</span>`).join(icon('arrow'));
  const visuals=[
    windowBox('取引先検索',search)+icon('arrow')+windowBox('取引先検索','<div class="rp-empty"></div>'),
    windowBox('取引先検索',search)+icon('arrow')+windowBox('メイン画面','<div class="rp-list">✓ 青葉商事</div><div class="rp-search"><em>＋ 取引先選択</em></div>'),
    flow('取引先選択<br>検索','青葉商事<br>確定','再度開く<br>空白'),
    '<div class="rp-log"><b>NETWORK　 /　GET search-form</b><br>01　 ▰▰▰▰▰　200 OK<br>02　 ┄┄┄┄┄　No request</div>',
    flow('Old button<br>＋ listener','DOM<br>swap','New button<br>listener ?'),
    '<div class="rp-log">A　New button → bind again<br>B　Stable parent → listen once</div>',
    flow('Select<br>click ↑','Parent<br>match ?','Load<br>form'),
    '<div class="rp-log">✓　Single　 ✓　Multiple<br>✓　1 click → 1 request<br>…　Cancel　 /　pending</div>'
  ];
  return `<div class="rp-board"><div class="rp-label">${i<2?'01　FIRST OPEN':'取引先選択　/　BP'}<span>${i===0?'02　REOPEN':i===1?'MAIN SCREEN':i===2?'STEPS':'SIMULATION'}</span></div><div class="rp-art">${visuals[i]}</div></div>`;
};
const patterns=[
 [/ましたかもしれ|ますかもしれ/,'仮説 → 普通形＋かもしれません（消えたかもしれません）'],
 [/戻ってきとき|戻って来とき/,'戻ってきたとき · when you came back'],
 [/開く前で/,'開く前に · before opening'],
 [/リスナーが.*登録し直す/,'Check the particle · リスナーを登録し直す'],
 [/もう一度を登録/,'もう一度登録する · omit を after もう一度']
];

export function createRepro({app,speak,esc}) {
  const voice=createVoice();
  let state={at:0,marks:[]},saved=true,root,token=0,take,url,abort,pending=false;
  let hint=0,report='',heard='',notice='',phase='ready',rush=false;
  try {
    const s=JSON.parse(localStorage.getItem(key));
    if(s && Number.isInteger(s.at) && s.at>=0 && s.at<=8 && Array.isArray(s.marks))state=s;
  } catch {saved=false;}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{saved=false;}};
  function clean(){
    token++;abort?.abort();abort=null;voice.release();take=null;
    speak.stopClip();root?.querySelector('audio')?.pause();
    if(url)URL.revokeObjectURL(url);
    url=null;report=heard=notice='';phase='ready';
  }
  function leave(){if(root){clean();root=null;hint=0;}}
  function go(at){clean();hint=0;state.at=at;save();draw();root.scrollTop=0;}
  function render(){
    if(root?.isConnected)return;
    app.innerHTML='<div class="screen"><main class="scroll rp"></main></div>';
    root=app.querySelector('.rp');root.addEventListener('click',tap);draw();
  }
  const top=()=>`<header><a href="#/katsuyo" aria-label="Back to drills">${icon('back')}</a><b>GRASS　/　REPRO</b>${btn('map','Case 01　☰')}</header>
    <div class="rp-strip">${scenes.map((s,n)=>`<i class="${n===state.at?'now':state.marks[n]?'rp-done':''}"></i>`).join('')}</div>`;
  function map(){
    clean();
    root.innerHTML=top()+`<h1>The empty subpage</h1><p>Choose a scene. Stages 4–8 explore a fictional diagnosis and fix. Marks are your own assessment.</p>
    ${scenes.map(([name],n)=>btn('visit'+n,`0${n+1}　${name}<b>${state.marks[n]==='ok'?'✓':state.marks[n]==='retry'?'Retry':'→'}</b>`,'rp-row')).join('')}
    <p>${saved?'Progress stays on this device.':'Storage unavailable. Progress is temporary.'}</p>`;
    root.scrollTop=0;
  }
  function draw(){
    if(!root)return;
    const i=state.at, s=scenes[i];
    if(!s){
      const count=state.marks.filter(x=>x==='ok').length;
      root.innerHTML=top()+`<div class="rp-eyebrow">DEBRIEF　/　01</div><h1>${count} of 8 recalled</h1>
      <p>${count===8?'Now try giving the whole incident report in Japanese.':'Revisit a turn or retell the full incident without the cues.'}</p>
      ${btn('map','Review scenes','rp-main')}${btn('restart','Replay from stage 1')}
      <p>Replay keeps your latest rating for each scene.</p>`;return;
    }
    root.innerHTML=top()+`<div class="rp-eyebrow">0${i+1} / 08　 ·　${s[1]}${i>2?'　 ·　SIMULATED':''}</div>
      <h1>${s[0]}</h1>${diagram(i)}
      <section class="rp-question"><div class="rp-who"><b>田中</b> TANAKA　·　QA ${btn('listen',icon('play')+' Listen')}</div>
      <p lang="ja">${s[2]}</p></section>
      <div class="rp-intent"><div class="rp-label">YOUR TURN　/　日本語で${btn('hide',rush?'Show English':'Hide English')}</div>
      ${rush?'':`<p lang="en">${s[3]}</p>`}
      ${hint?`<div class="rp-flow">${s[hint===1?4:5].map(x=>`<span>${x}</span>`).join(icon('arrow'))}</div>`:''}
      ${btn('hint',['＋ Thought map','＋ Japanese cues','− Hide cues'][hint])}</div>
      <div class="rp-controls"></div>
      <details><summary>Offline voice &amp; privacy</summary>Record up to 25 seconds. Tap Stop when done. Audio stays in memory until you retry or leave. Only progress and ratings are saved. Prepare Moonshine Tiny JA under <a href="#/speak">話す</a> online first. Listening needs a Japanese device voice. Powered by Moonshine AI.</details>
      ${saved?'':'<p>Progress is temporary. Device storage is unavailable.</p>'}`;
    controls();
  }
  function controls(){
    const box=root?.querySelector('.rp-controls');if(!box)return;
    const s=scenes[state.at];
    const feedback=patterns.filter(([re])=>re.test(heard.replace(/\s/g,''))).map(([,x])=>x);
    const busy=['opening','recording','decoding'].includes(phase);
    root.querySelectorAll('[data-rp="listen"],[data-rp="hint"],[data-rp="hide"]').forEach(b=>b.disabled=busy);
    let ui='';
    if(phase==='ready')ui=`<div class="rp-actions">${micSupported()?btn('rec',icon('mic')+' Record reply','rp-main'):''}${btn('answer','Self-check')}</div>`;
    if(phase==='opening')ui='Allow microphone access to begin.';
    if(phase==='recording')ui=`<meter min="0" max="1" value="0" aria-label="Microphone level"></meter>${btn('stop',icon('stop')+' Stop recording','rp-main')}`;
    if(phase==='decoding')ui='Checking on this device…'+btn('skip','Skip transcription');
    if(phase==='checked'||phase==='answer'){
      ui=`${report?`<small>${report}</small>`:''}${url?'<audio controls></audio>':''}
      ${heard?`<p><small>Moonshine · may mishear</small><br>${esc(heard)}</p>`:''}
      ${feedback.length?`<p class="rp-caution">Check what you said<br>${feedback.join('<br>')}</p>`:''}`;
      if(phase==='checked') ui+=`<div class="rp-actions">${btn('retry','Retry')}${btn('answer','Show example','rp-main')}</div>`;
      else ui+=`<section lang="ja"><div class="rp-label">ONE WAY TO SAY IT${btn('hear',icon('play')+' Listen')}</div><p>${s[6]}</p><small>${s[7]}</small><p class="rp-tip">${s[8]}</p></section>
        <small>Did you convey the idea in your own words?</small>
        <div class="rp-actions">${btn('retry','Retry')}${btn('again','Save for later')}${btn('ok','Got it '+icon('arrow'),'rp-main')}</div>`;
    }
    box.innerHTML=`<div role="status">${esc(notice)}</div>${ui}`;
    const audio=box.querySelector('audio');if(audio){audio.src=url;audio.onplay=()=>speak.stopClip();}
  }
  async function finish(a,id){
    if(id!==token){if(a.url)URL.revokeObjectURL(a.url);return;}
    take=null;url=a.url;
    report=a.onsetAt==null?'No clear speech onset':('First sound · '+(Math.max(0,a.onsetAt-a.startAt)/1000).toFixed(1)+'s after recording started');
    if(a.reason==='max')report+=' · 25s limit';
    phase='decoding';controls();
    abort=new AbortController();
    try{
      if(!a.blob||a.reason==='error')throw Error();
      const text=await speak.reproText(a.blob,abort.signal);
      if(id!==token)return;
      heard=text||'';
      if(!heard)notice=text===null?'Moonshine isn’t cached. Set it up in 話す or review by ear.':'No text detected. Try again or review by ear.';
    }catch{if(id!==token)return;notice='Transcription unavailable. Try again or self-check.';}
    phase='checked';controls();
  }
  async function record(){
    if(pending||phase!=='ready')return;
    clean();pending=true;const id=token;
    phase='opening';controls();
    try{
      voice.prepare();
      const t=await voice.record({autoStopSilence:false,maxTakeMs:25000,
        onLevel:v=>{const m=root?.querySelector('meter');if(m&&id===token)m.value=v;},
        onEnd:a=>finish(a,id)});
      if(id!==token || document.hidden){t.cancel();voice.release();return;}
      take=t;phase='recording';controls();
    }catch{
      voice.release();
      if(id===token){phase='ready';notice='Microphone unavailable. Check permissions or use Self-check.';controls();}
    }finally{pending=false;}
  }
  function tap(e){
    const cmd=e.target.closest('[data-rp]')?.dataset.rp;
    if(!cmd)return;
    if(cmd==='map')return map();
    if(cmd.startsWith('visit'))return go(Number(cmd.slice(5)));
    if(cmd==='restart')return go(0);
    if(cmd==='rec')return record();
    if(cmd==='stop'){take?.stop();return;}
    if(cmd==='skip'){token++;abort?.abort();phase='checked';}
    if(cmd==='listen'||cmd==='hear'){
      root.querySelector('audio')?.pause();
      if(!speak.say(scenes[state.at][cmd==='listen'?2:6])){
        const b=e.target.closest('button');b.textContent='No JA voice';
      }
      return;
    }
    if(cmd==='hide'||cmd==='hint'){
      if(cmd==='hide')rush=!rush;else hint=(hint+1)%3;
      draw();return;
    }
    if(cmd==='retry'){clean();}
    if(cmd==='answer')phase='answer';
    if(cmd==='ok'||cmd==='again'){
      state.marks[state.at]=cmd==='ok'?'ok':'retry';
      return go(state.at+1);
    }
    controls();
    if(cmd==='answer'||cmd==='skip')root.querySelector('.rp-controls').scrollIntoView({block:'nearest'});
  }
  function suspend(){
    if(!root)return;
    if(phase==='opening'||phase==='recording'||phase==='decoding'){
      clean();notice='Recording stopped. Tap to try again.';controls();
    }
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
  window.addEventListener('pagehide',suspend);
  return {render,leave};
}
