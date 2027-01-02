// 生の日本語（v1.10.0）：本物の素材（公式教材・YouTube など）の短い場面で、聞く → 確かめる
//   #/raw        … 素材の一覧
//   #/raw/<ID>   … 1つの場面：初めて聞く → 要点と理解度（初回は1回だけ記録）→ 確認（表現・文化メモ・話す）
//
// 素材（data/raw/clips.json）にはリンクと私たちのメモだけ。動画・音声は複製しない。
//   embed: 'youtube' … 公式の YouTube プレーヤーで、startSec〜endSec だけを流す（押したときに読み込む）
//   embed: 'none'    … 埋め込みできないサイト。公式サイトを開いて、時間を見て再生する
// 個人の記録（meta の rawLog・このスマホだけ）：{ [ID]: { draft, subs, first:{gist,score,subs,at}, check:{score,note,at}, opens, replays } }
//   初回の要点と理解度は、最初に「記録」した時点で固定。聞き直しや確認では変わらない。未記入は null。
//   公式サイトを開いただけでは「聞いた」にしない。字幕を見てしまったら、その条件も記録する。

// 自分で追加した YouTube の場面（候補）に出す、どの場面にも使える問い
import { call as gasCall } from './sync.js';
import { compactTitle, youtubeUrl } from './source.js';
const GENERIC_QS = ['だれが、だれに話していますか。', '何について話していますか。', 'いちばん大事だと思った一言は何でしたか。'];
const CAPTION_KIND = { manual: '字幕（人が作成）', auto: '自動字幕・未確認', unknown: '種類不明・未確認' };

/** YouTube の URL（共有された文の中にあってもよい）から、動画 ID と開始秒を取り出す */
export function parseYouTube(text) {
  const s = String(text || '');
  const m = s.match(/https?:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?[^\s]*?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})[^\s]*/);
  if (!m) return null;
  const url = m[0];
  let start = 0;
  const t = url.match(/[?&](?:t|start)=([0-9hms]+)/);
  if (t) {
    const v = t[1];
    if (/^\d+$/.test(v)) start = Number(v);
    else {
      const h = v.match(/(\d+)h/); const mi = v.match(/(\d+)m/); const se = v.match(/(\d+)s/);
      start = (h ? Number(h[1]) * 3600 : 0) + (mi ? Number(mi[1]) * 60 : 0) + (se ? Number(se[1]) : 0);
    }
  }
  return { videoId: m[1], start, url: `https://www.youtube.com/watch?v=${m[1]}` };
}

/** "1:23"・"83"・"01:02:03" → 秒 */
const toSec = v => {
  const p = String(v || '').trim().split(':').map(Number);
  if (!p.length || p.some(n => !Number.isFinite(n) || n < 0)) return null;
  return p.reduce((a, n) => a * 60 + n, 0);
};

const SCORES = [
  [0, 'ほとんど分からない'],
  [1, '少し分かった'],
  [2, 'だいたい分かった'],
  [3, 'ほぼ全部分かった'],
];

export function createRaw({ app, esc, nav, store, go, startChunks, chunkSay, getSettings = () => ({}) }) {
  const R = { clips: [], cands: [], picks: [], log: {}, ui: { score: null, checkScore: null }, add: null, yt: null, ytReady: null };

  /* 動画を見ながら字幕を追う（v1.21.0）
   *   1. プレーヤーが画面の外へ出たら、画面の上に固定する（字幕を読みながら動画が見える）
   *   2. いま話している行に印を付けて、画面の中ほどへ送る（カラオケのように。YouTube の字幕は行ごとの時刻なので、行の単位）
   *      指で動かしたあと4秒は、勝手に送らない */
  const follow = { timer: null, io: null, now: null, touched: 0 };
  ['touchstart', 'touchmove', 'wheel'].forEach(ev => app.addEventListener(ev, () => { follow.touched = Date.now(); }, { passive: true }));

  async function load() {
    const [l, cs, pk, origin] = await Promise.all([store.get('meta', 'rawLog'), store.get('meta', 'rawCands'), store.get('meta', 'rawPicks'), store.get('meta', 'rawPickOrigin')]);
    R.pickOrigin = origin || null;
    R.picks = Array.isArray(pk) ? pk : [];
    R.log = l && typeof l === 'object' ? l : {};
    R.cands = Array.isArray(cs) ? cs : [];
    try {
      const res = await fetch('data/raw/clips.json', { cache: 'no-cache' });
      if (res.ok) R.clips = ((await res.json()).clips || []).filter(c => c && c.id && c.url);
    } catch (e) { /* オフラインで未キャッシュ */ }
  }
  const save = () => store.put('meta', R.log, 'rawLog');
  const saveCands = () => store.put('meta', R.cands, 'rawCands');
  const savePicks = () => store.put('meta', R.picks, 'rawPicks');

  function rememberPlace() {
    const c = findClip(R.viewId);
    if (!c) return;
    const r = rec(c.id);
    let seconds = r.resume?.seconds ?? c.startSec;
    try { const t = R.yt?.getCurrentTime?.(); if (Number.isFinite(t)) seconds = t; } catch { /* player closed */ }
    r.resume = { seconds, top: R.scroller?.scrollTop ?? r.resume?.top ?? 0, rate: R.ui.rate || r.resume?.rate || 1 };
    save();
  }
  const rememberOrigin = id => { R.pickOrigin = id; store.put('meta', id, 'rawPickOrigin'); rememberPlace(); };
  app.addEventListener('click', e => {
    if (e.target.closest?.('a[href="#/raw/picks"]')) { rememberOrigin(R.viewId); }
  }, true);
  window.addEventListener('pagehide', rememberPlace);

  /** 候補（このスマホだけ）を、素材と同じ形にして使う */
  const fromCand = k => ({
    id: k.id, cand: true, title: k.title || 'YouTube の場面', provider: 'youtube', url: k.url, videoId: k.videoId,
    startSec: k.start, endSec: k.end, embed: 'youtube', level: '自分の候補（メモなし）',
    copyright: '動画の権利は投稿者にあります。YouTube 公式プレーヤーで再生しています。この候補はこのスマホの中だけにあります。',
    firstQs: GENERIC_QS, cues: k.cues || null, captionKind: k.captionKind || null, originalTitle: k.originalTitle,
  });
  const findClip = id => R.clips.find(x => x.id === id) || (R.cands.find(k => k.id === id) && fromCand(R.cands.find(k => k.id === id)));
  const rec = id => (R.log[id] ||= { draft: '', subs: false, first: null, check: null, opens: 0, replays: 0 });
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const span = c => `${mmss(c.startSec)}〜${mmss(c.endSec)}（${c.endSec - c.startSec}秒）`;
  const stateOf = id => (R.log[id]?.check ? '確認済み' : R.log[id]?.first ? '初回済み' : '未');
  const doneCount = () => R.clips.filter(c => R.log[c.id]?.first).length;

  /* ---------------- 一覧 ---------------- */

  function renderList() {
    const rows = R.clips.map(c => {
      const st = stateOf(c.id);
      const hide = c.transferFor && !R.log[c.id]?.first;
      return `
        <a class="row-link" href="#/raw/${encodeURIComponent(c.id)}">
          <span class="t"><b title="${hide ? '' : esc(c.title)}">${esc(c.id)} · ${hide ? 'テスト用の場面（内容は伏せています）' : esc(compactTitle(c.title))}</b>
            <span>${esc(span(c))} · ${c.embed === 'youtube' ? 'アプリ内で再生' : '公式サイトで再生'}</span></span>
          <span class="n">${esc(st)}</span>
        </a>`;
    }).join('');
    const mine = R.cands.map(k => `
        <a class="row-link" href="#/raw/${encodeURIComponent(k.id)}">
          <span class="t"><b title="${esc(k.originalTitle || k.title || '')}">${esc(compactTitle(k.title) || 'YouTube の場面')}</b>
            <span>${esc(span({ startSec: k.start, endSec: k.end }))}${k.cues ? ` · ${esc(CAPTION_KIND[k.captionKind] || CAPTION_KIND.unknown)}` : ''}</span></span>
          <span class="n">${esc(stateOf(k.id))}</span>
        </a>`).join('');
    return `
      <p class="caption" style="text-align:left;margin:0 16px 12px">本物の日本語の短い場面を、まず字幕なしで聞き、要点と理解度を記録してから確かめます。素材はリンクだけで、動画は公式のサイト・プレーヤーで見ます。</p>
      <section class="group" aria-label="素材">${rows || '<p class="small" style="padding:16px">素材を読み込めませんでした。電波のあるところで一度開いてください。</p>'}</section>
      <section class="group" aria-label="自分の候補">
        <div class="kv"><span>自分の候補（このスマホだけ）</span><b>${R.cands.length}</b></div>
        ${mine}
        ${R.picks?.length ? `<a class="row-link" href="#/raw/picks"><span class="t"><b>拾った文</b><span>単語・話す練習にする（Claude が作ります）</span></span><span class="n">${R.picks.length} ›</span></a>` : ''}
        <a class="row-link" href="#/raw/add"><span class="t"><b>＋ YouTube の場面を追加</b><span>リンクを貼る・YouTube から「共有 → Grass」・学習パックを読み込む</span></span><span class="n">›</span></a>
      </section>`;
  }

  /* ---------------- 1つの場面 ---------------- */

  function playerBox(c, r) {
    if (c.embed === 'youtube' && c.videoId) {
      return `
        <div class="raw-stage">
          <div class="raw-player" aria-label="動画"><div id="raw-yt"></div></div>
          ${c.cues?.length ? `
            <button class="outline raw-expand" data-act="raw-expand" data-id="${esc(c.id)}">⛶ 字幕で全画面</button>
            <div class="raw-lyrics"></div>
            <div class="raw-footer">
              <button data-act="raw-collapse">全画面を終了</button>
              <button data-act="raw-collect" aria-label="今の字幕を拾う" disabled>＋ 拾う</button>
            </div>` : ''}
        </div>
        <div class="grid2">
          <button class="primary" data-act="raw-yt" data-id="${esc(c.id)}">${r.resume?.seconds > c.startSec && r.resume.seconds < c.endSec ? `▶ 続きから再生（${mmss(Math.floor(r.resume.seconds))}）` : `▶ 場面を再生（${c.endSec - c.startSec}秒）`}</button>
          <button class="outline" data-act="raw-open" data-id="${esc(c.id)}">YouTube で開く</button>
        </div>
        <p class="msg err" id="raw-yt-err" hidden>プレーヤーを読み込めませんでした。「YouTube で開く」から見てください。</p>`;
    }
    return `
      <button class="primary" data-act="raw-open" data-id="${esc(c.id)}">公式サイトを開く</button>
      <p class="small" style="margin:0"><b>${esc(span(c))}</b></p>
      ${c.howto ? `<p class="small" style="margin:0">${esc(c.howto)}</p>` : ''}
      ${r.opens ? `<p class="caption" style="margin:0;text-align:left">開いた回数 ${r.opens}。書きかけの要点は保存されています。</p>` : ''}`;
  }

  function renderClip(id) {
    const c = findClip(id);
    if (!c) return `<section class="card-box"><p class="scene">この素材は見つかりません。</p><a class="text-btn" href="#/raw">一覧へ</a></section>`;
    const r = rec(id);
    const flash = R.flash;      // 学習パックを読み込んだ直後だけ出す（R.ui は場面が変わると作り直すので、その外に置く）
    R.flash = null;
    const head = `
      <section class="card-box raw-head">
        <p class="label">${esc(c.id)} · ${esc(c.level || '')}</p>
        <p class="raw-title">${c.transferFor && !r.first ? 'テスト用の場面' : esc(compactTitle(c.title))}</p>
        ${!(c.transferFor && !r.first) && (c.originalTitle || c.title) !== compactTitle(c.title) ? `<details class="raw-full-title"><summary>元のタイトル</summary><p>${esc(c.originalTitle || c.title)}</p></details>` : ''}
        <p class="small" style="margin:0">${esc(span(c))}</p>
        ${flash ? `<p class="msg ok" style="margin:0">${esc(flash)}</p>` : ''}
      </section>`;
    const copy = `<p class="caption quiz-note">${esc(c.copyright || '')}</p>`;

    if (!r.first) {
      const sc = R.ui.score;
      return `${head}
        <section class="card-box" aria-label="初めて聞く">
          <p class="label">1. 初めて聞く（字幕はオフ）</p>
          <p class="small" style="margin:0">サイトの字幕はアプリから消せません。最初は字幕をオフにして聞いてください。</p>
          ${playerBox(c, r)}
          <ol class="raw-qs">${(c.firstQs || []).map(q => `<li>${esc(q)}</li>`).join('')}</ol>
          <label class="field">要点を一行で（ひらがなでOK）<textarea data-raw="gist" data-id="${esc(c.id)}" rows="2" class="export" autocomplete="off">${esc(r.draft || '')}</textarea></label>
          <p class="small" style="margin:0">どのくらい分かりましたか</p>
          <div class="frow wrap" role="group" aria-label="理解度">${SCORES.map(([v, l]) => `<button class="chip" aria-pressed="${sc === v}" data-act="raw-score" data-v="${v}">${v} ${esc(l)}</button>`).join('')}</div>
          <button class="chip toggle" aria-pressed="${!!r.subs}" data-act="raw-subs" data-id="${esc(c.id)}">字幕を見てしまった</button>
          <button class="primary ink" data-act="raw-first" data-id="${esc(c.id)}" ${sc == null ? 'disabled' : ''}>初回の結果を記録する</button>
          <p class="caption" style="margin:0;text-align:left">記録すると、要点と理解度は固定されます。そのあとで、答え・表現・文化メモが見られます。</p>
          ${c.cand && c.cues?.length ? `<button class="text-btn" data-act="raw-skip" data-id="${esc(c.id)}">初回の記録を飛ばして、字幕を見ながら聞く（シャドーイング）</button>` : ''}
        </section>${copy}`;
    }

    const f = r.first;
    const lockedBox = `
      <section class="card-box" aria-label="初回の結果">
        <p class="label">初回の結果（固定）</p>
        ${f.skipped ? `<p class="small" style="margin:0">初回の記録は飛ばしました（字幕を見ながら聞く）· ${esc(new Date(f.at).toLocaleDateString('ja-JP'))}</p>` : `
        <p style="margin:0">${f.gist ? esc(f.gist) : '<span class="muted">（要点は空欄）</span>'}</p>
        <p class="small" style="margin:0">理解度 ${f.score}・${esc(SCORES[f.score][1])}${f.subs ? ' · 字幕あり' : ' · 字幕なし'} · ${esc(new Date(f.at).toLocaleDateString('ja-JP'))}</p>`}
      </section>`;
    const qa = (c.firstQs || []).map((q, i) => `<li><b>${esc(q)}</b><br>${esc(c.answers?.[i] || '')}</li>`).join('');
    const ex = (c.expressions || []).map(e => `<li><b>${esc(e.t)}</b><p class="small">${esc(e.note || '')}</p></li>`).join('');
    const cu = c.culture ? `
      <section class="card-box" aria-label="文化メモ">
        <p class="label">文化メモ</p>
        <p class="small" style="margin:0"><b>① 場面にある根拠</b><br>${esc(c.culture.evidence || '')}</p>
        <p class="small" style="margin:0"><b>② AI の解釈</b><br>${esc(c.culture.ai || '')}</p>
        <p class="small" style="margin:0"><b>③ ほかの可能性</b><br>${esc(c.culture.other || '')}</p>
      </section>` : '';
    const hu = c.humor ? `
      <section class="card-box" aria-label="笑い">
        <p class="label">笑いのツボ</p>
        <p class="small" style="margin:0"><b>前振り</b> ${esc(c.humor.setup || '')}<br><b>予想</b> ${esc(c.humor.expect || '')}<br><b>ずれ</b> ${esc(c.humor.gap || '')}</p>
      </section>` : '';
    const sp = (c.speakIds || []).map(sid => `<button class="row-link" data-act="raw-speak" data-v="${esc(sid)}"><span class="t"><b>${esc(chunkSay(sid) || sid)}</b><span>「話す」で言ってみる</span></span><span class="n">›</span></button>`).join('');
    const ck = r.check;
    const cs = R.ui.checkScore;
    const checkBox = ck ? `
      <section class="card-box" aria-label="確認後">
        <p class="label">確認後の理解度</p>
        <p style="margin:0">${ck.score}・${esc(SCORES[ck.score][1])}</p>
        ${ck.note ? `<p class="small" style="margin:0">${esc(ck.note)}</p>` : ''}
      </section>` : `
      <section class="card-box" aria-label="確認後">
        <p class="label">3. 字幕・スクリプトで確かめたあと</p>
        <div class="frow wrap" role="group" aria-label="確認後の理解度">${SCORES.map(([v, l]) => `<button class="chip" aria-pressed="${cs === v}" data-act="raw-cscore" data-v="${v}">${v} ${esc(l)}</button>`).join('')}</div>
        <label class="field">聞き取れなかったところ（あれば）<input data-raw="cnote" autocomplete="off" placeholder="例：「なるべく」が聞こえなかった" value="${esc(R.ui.cnote || '')}"></label>
        <button class="outline" data-act="raw-check" data-id="${esc(c.id)}" ${cs == null ? 'disabled' : ''}>確認後の理解度を記録する</button>
      </section>`;

    const kind = CAPTION_KIND[c.captionKind] || CAPTION_KIND.unknown;
    const cues = c.cues?.length ? `
      <section class="card-box" aria-label="字幕">
        <p class="label">字幕（押すとそこから再生）· ${esc(kind)}</p>
        ${c.captionKind !== 'manual' ? '<p class="caption" style="margin:0;text-align:left">自動字幕には聞き間違いがあります。文化の話として読む前に、音で確かめてください。</p>' : ''}
        <div class="frow" role="group" aria-label="速さ"><span class="small">速さ</span>${[0.75, 1].map(v => `<button class="chip" aria-pressed="${(R.ui.rate || 1) === v}" data-act="raw-rate" data-v="${v}">${v}×</button>`).join('')}</div>
        <p class="small" style="margin:0">気になった行は ＋ で拾えます。<a href="#/raw/picks" id="raw-pick-link">拾った文（${pickedOf(c).size}）›</a></p>
        <ol class="raw-cues">${c.cues.map((q, i) => `<li><button class="raw-cue" data-act="raw-cue" data-id="${esc(c.id)}" data-s="${q.s}"><span class="k">${esc(mmss(Math.floor(q.s)))}</span><span>${esc(q.t)}</span></button><button class="raw-pick" data-act="raw-pick" data-id="${esc(c.id)}" data-i="${i}" aria-label="この行を拾う" aria-pressed="${pickedOf(c).has(q.s)}">${pickedOf(c).has(q.s) ? '✓' : '＋'}</button></li>`).join('')}</ol>
      </section>` : '';
    const candBox = c.cand ? `
      <section class="card-box" aria-label="候補">
        <p class="label">この候補のメモ</p>
        <p class="small" style="margin:0">表現・文化メモはまだありません。「学習リクエストをコピー」して Slack に貼ると、Robert と Kairos がメモを作ります（字幕の全文は入りません）。</p>
        <button class="outline" data-act="raw-req" data-id="${esc(c.id)}">学習リクエストをコピー</button>
        <button class="text-btn" data-act="raw-del" data-id="${esc(c.id)}">この候補を削除</button>
        <p class="msg ok" id="raw-req-msg" hidden></p>
      </section>` : '';

    return `${head}${lockedBox}
      <section class="card-box" aria-label="聞き直す">
        <p class="label">2. 聞き直して確かめる（字幕・スクリプトを使ってよい）</p>
        ${playerBox(c, r)}
        ${c.scene ? `<p class="scene" style="margin:0">${esc(c.scene)}</p>` : ''}
        <ol class="raw-qs ans">${qa}</ol>
      </section>
      ${cues}
      ${ex ? `<section class="card-box" aria-label="表現"><p class="label">拾った表現</p><ul class="raw-ex">${ex}</ul></section>` : ''}
      ${cu}${hu}
      ${sp ? `<section class="group" aria-label="話す">${sp}</section>` : ''}
      ${candBox}${checkBox}${copy}`;
  }

  /* ---------------- 拾った文（v1.22.0） ----------------
   * 字幕の行を ＋ で拾う → このスマホに保存し、Drive の pwa/picks に送る（Apps Script の pickPut）。
   *   非同期：Claude の予定タスクが pwa/picks を読み、単語カード／話すチャンクを作ってシートに登録し、ファイルを消す。
   *   手動  ：「Claude に頼む文をコピー」→ Claude に貼る。コピーしたら待ち行列から外す（pickDone）ので、あとで二重に作られない。
   * 状態：local（未送信）→ queued（待ち）→ done（待ち行列からなくなった＝Claude が処理した）／manual（手動で頼んだ） */
  const PICK_KIND = { auto: 'おまかせ', word: '単語', speak: '話す' };
  const PICK_STATE = { local: '未送信', queued: 'Claude 待ち', manual: '手動で頼んだ', done: '処理済み' };
  const pickedOf = c => new Set(R.picks.filter(p => p.videoId === c.videoId && p.status !== 'gone').map(p => p.s));
  const hasApi = () => { const st = getSettings() || {}; return !!(st.apiUrl && st.token); };
  const pickPayload = p => ({ app: 'grass-pick', version: 1, id: p.id, kind: p.kind, text: p.text, memo: p.memo || '', before: p.before || '', after: p.after || '',
    title: compactTitle(p.title), videoId: p.videoId, url: youtubeUrl(p.videoId, p.s), s: p.s, at: p.at });

  const PICK_SETUP = 'Google 側の「拾う」機能が未更新です。Picks.gs と doPost の分岐を追加し、同じデプロイを新バージョンで公開してください。文はこのスマホに保存済みです。「コピー」で手動でも頼めます。';
  const pickError = e => {
    if (/不明な\s*action|unknown\s*action/i.test(e.message)) { R.pickApiMissing = true; return PICK_SETUP; }
    return e.message;
  };

  /** 待ち行列に送る（local と、直したあとの queued） */
  async function pushPick(p) {
    if (!hasApi() || !['local', 'queued'].includes(p.status)) return;
    if (R.pickApiMissing) { p.err = PICK_SETUP; await savePicks(); return; }
    try {
      await gasCall(getSettings(), { action: 'pickPut', pick: pickPayload(p) });
      p.status = 'queued';
      p.err = null;
    } catch (e) { p.err = pickError(e); }
    await savePicks();
  }

  /** 待ち行列の今の中身と突き合わせる：なくなっていたら「処理済み」。未送信・外しそこねたものは送り直す */
  async function syncPicks() {
    if (!hasApi()) return;
    for (const p of R.picks.filter(x => x.status === 'local')) await pushPick(p);
    if (R.pickApiMissing) throw new Error(PICK_SETUP);
    for (const p of R.picks.filter(x => x.status === 'manual' && x.undone)) {
      try { await gasCall(getSettings(), { action: 'pickDone', id: p.id }); p.undone = false; } catch (e) { /* 次に */ }
    }
    const r = await gasCall(getSettings(), { action: 'pickList' });
    if (!Array.isArray(r.ids)) throw new Error('待ち行列の応答を読めません。あとでもう一度更新してください。');
    const pending = new Set(r.ids || []);
    R.picks.forEach(p => { if (p.status === 'queued' && !pending.has(p.id)) p.status = 'done'; });
    await savePicks();
    if (R.picks.some(p => p.status === 'local' && p.err)) throw new Error('未送信の文があります。通信を確認して、もう一度「状態を更新」を押してください。');
  }

  function pickRequest(p) {
    const ja = /[\u3040-\u30ff\u4e00-\u9fff]/.test(p.text);
    const ctx = [p.before, p.text, p.after].filter(Boolean).join(' ');
    const src = `出典：${compactTitle(p.title) || 'YouTube'}（${pickPayload(p).url}）`;
    if (p.kind === 'speak') return `SPEAK: ${p.text}\n文脈：${ctx}\n${src}`;
    if (p.kind === 'word') return `${ja ? '登録' : 'REGISTER'} ${p.memo || p.text}\n文脈：${ctx}\n${src}`;
    return `EXTRACT:\n${ctx}\n${p.memo ? `気になるところ：${p.memo}\n` : ''}${src}`;
  }

  function renderPicks() {
    const d = R.ui.picks || {};
    const items = [...R.picks].reverse().map(p => `
      <section class="card-box rawpick" data-pick="${esc(p.id)}">
        <p class="label" title="${esc(p.title || '')}">${esc(compactTitle(p.title) || 'YouTube')} · ${esc(mmss(Math.floor(p.s)))} · <span class="pk-st s-${esc(p.status)}">${esc(PICK_STATE[p.status] || p.status)}</span></p>
        <p class="pk-text">${p.before ? `<i>${esc(p.before)} </i>` : ''}<b>${esc(p.text)}</b>${p.after ? `<i> ${esc(p.after)}</i>` : ''}</p>
        ${['local', 'queued'].includes(p.status) ? `
        <div class="frow" role="group" aria-label="何にするか">${Object.entries(PICK_KIND).map(([k, l]) => `<button class="chip" aria-pressed="${p.kind === k}" data-act="raw-pick-kind" data-id="${esc(p.id)}" data-v="${k}">${esc(l)}</button>`).join('')}</div>
        <label class="field">気になる語・メモ（空でも可）<input data-raw="pickmemo" data-id="${esc(p.id)}" value="${esc(p.memo || '')}" autocomplete="off" placeholder="例：見極める"></label>
        <button class="outline" data-act="raw-pick-copy" data-id="${esc(p.id)}">Claude に頼む文をコピー（すぐ作りたいとき）</button>` : ''}
        ${p.err ? `<p class="msg err" style="margin:0">送れませんでした：${esc(p.err)}</p>` : ''}
        <button class="text-btn" data-act="raw-pick-del" data-id="${esc(p.id)}">消す</button>
      </section>`).join('');
    return `
      <section class="card-box" aria-label="拾った文">
        <p class="label">拾った文（${R.picks.length}）</p>
        <p class="small" style="margin:0">${hasApi()
          ? '「Claude 待ち」の文は、Claude が数時間おきにまとめて、単語カードや話す練習にします。できたものは同期で届きます。すぐ作りたいときは「コピー」して Claude に貼ってください（待ち行列からは外れます）。'
          : '設定で Apps Script の URL とトークンを入れると、Claude が自動で単語カードや話す練習にします。いまは「コピー」して Claude に貼ってください。'}</p>
        ${hasApi() ? `<button class="outline" data-act="raw-pick-sync" ${d.busy ? 'disabled' : ''}>${d.busy ? '確かめています…' : '状態を更新'}</button>` : ''}
        ${d.msg ? `<p class="msg ${d.msg.ok ? 'ok' : 'err'}" style="margin:0">${esc(d.msg.text)}</p>` : ''}
        ${findClip(R.pickOrigin) ? `<a class="primary ink raw-return" href="#/raw/${encodeURIComponent(R.pickOrigin)}">元の字幕に戻る（${mmss(Math.floor(rec(R.pickOrigin).resume?.seconds || 0))}）</a>` : ''}
        <a class="text-btn" href="#/raw" style="display:flex;align-items:center;justify-content:center">一覧へ</a>
      </section>
      ${items || '<p class="small" style="padding:0 16px">まだありません。字幕の行の ＋ を押すと、ここに入ります。</p>'}`;
  }

  /* ---------------- 候補を追加 ---------------- */

  function renderAdd() {
    const a = R.add || {};
    const dur = a.videoId && a.end > a.start ? a.end - a.start : null;
    const warn = dur != null && (dur < 20 || dur > 120) ? `<p class="msg err" style="margin:0">いまは ${dur}秒です。30〜90秒くらいがおすすめです。</p>` : '';
    return `
      <section class="card-box" aria-label="リンク">
        <p class="label">1. YouTube のリンク</p>
        <p class="small" style="margin:0">YouTube アプリの「共有 → Grass」でも、ここに貼り付けてもかまいません。</p>
        <label class="field">リンク<input data-raw="url" value="${esc(a.raw || a.url || '')}" autocomplete="off" inputmode="url" placeholder="https://youtu.be/..."></label>
        <label class="field">名前（あとで分かるように・空でも可）<input data-raw="title" value="${esc(a.title || '')}" autocomplete="off"></label>
        <button class="outline" data-act="raw-parse">読み込む</button>
        ${a.error ? `<p class="msg err" style="margin:0">${esc(a.error)}</p>` : ''}
      </section>
      ${a.videoId ? `
      <section class="card-box" aria-label="場面">
        <p class="label">2. 場面の始まりと終わりに印を付ける</p>
        <p class="small" style="margin:0">動画を流して、始まりで「ここから」、終わりで「ここまで」。時間を直接直してもかまいません（動画は切り取りもダウンロードもしません）。</p>
        <div class="raw-player" aria-label="動画"><div id="raw-yt"></div></div>
        <button class="primary" data-act="raw-yt" data-id="add">▶ 動画を流す</button>
        <p class="msg err" id="raw-yt-err" hidden></p>
        <div class="grid2">
          <button class="outline" data-act="raw-mark" data-v="start">ここから</button>
          <button class="outline" data-act="raw-mark" data-v="end">ここまで</button>
        </div>
        <div class="grid2">
          <label class="field">始まり<input data-raw="s" value="${esc(mmss(a.start || 0))}" inputmode="numeric"></label>
          <label class="field">終わり<input data-raw="e" value="${esc(a.end ? mmss(a.end) : '')}" inputmode="numeric" placeholder="例 1:30"></label>
        </div>
        ${dur != null ? `<p class="small" style="margin:0">長さ ${dur}秒</p>` : ''}
        ${warn}
        <button class="primary ink" data-act="raw-save" ${dur ? '' : 'disabled'}>候補に入れる</button>
      </section>` : ''}
      <section class="card-box" aria-label="学習パック">
        <p class="label">学習パックを読み込む（PC の字幕助手から）</p>
        ${driveHtml()}
        <label class="field">ファイル<input type="file" data-raw="packfile" accept="application/json,.json"></label>
        <label class="field">または中身を貼り付け<textarea data-raw="pack" rows="2" class="export" placeholder='{"app":"grass-rawpack",...}'></textarea></label>
        <button class="outline" data-act="raw-pack">読み込む</button>
        ${R.ui.packMsg ? `<p class="msg ${R.ui.packMsg.ok ? 'ok' : 'err'}" style="margin:0">${esc(R.ui.packMsg.text)}</p>` : ''}
      </section>
      <p class="caption quiz-note">候補・字幕の文・メモは、このスマホの中だけに保存されます（公開されません）。</p>`;
  }

  /* Drive の pwa/transcript から読み込む（v1.20.0）：字幕助手の「Drive に保存」で置いたパックを、Apps Script 経由で一覧・取得する */
  const packKey = name => { const m = /^grass-rawpack-([A-Za-z0-9_-]{11})-(\d+)-(\d+)\.json$/.exec(name || ''); return m ? `${m[1]}|${m[2]}|${m[3]}` : null; };
  function driveHtml() {
    const d = R.ui.drive;
    const st = getSettings() || {};
    if (!st.apiUrl || !st.token) return '<p class="small" style="margin:0">Drive から読み込むには、設定で Apps Script の URL とトークンを入れてください。</p>';
    const have = new Set(R.cands.map(k => `${k.videoId}|${k.start}|${k.end}`));
    let list = '';
    if (d?.files) {
      list = d.files.length ? `<ul class="drive-list">${d.files.map(f => {
        const done = have.has(packKey(f.name));
        return `<li><span class="t"><b title="${esc(f.note || f.name)}">${esc(compactTitle(f.note || f.name))}</b><small>${esc(new Date(f.updated).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }))}${done ? ' · 読み込み済み' : ''}</small></span>
          <button class="${done ? 'outline quiet' : 'primary ink'} mini" data-act="raw-drive-get" data-id="${esc(f.id)}" ${d.busy ? 'disabled' : ''}>${done ? '読み込み直す' : '読み込む'}</button></li>`;
      }).join('')}</ul>` : '<p class="small" style="margin:0">pwa/transcript に学習パックがありません。</p>';
    }
    return `<button class="primary ink" data-act="raw-drive-list" ${d?.busy ? 'disabled' : ''}>${d?.busy ? '読み込み中…' : d?.files ? 'Drive の一覧を更新' : 'Drive（pwa/transcript）から選ぶ'}</button>
      ${list}
      ${d?.msg ? `<p class="msg ${d.msg.ok ? 'ok' : 'err'}" style="margin:0">${esc(d.msg.text)}</p>` : ''}`;
  }

  /** 読み込んだ学習パックの場面を開く（v1.20.1）。パックに YouTube の動画（videoId）が入っているので、リンクの入力は要らない */
  function openImported(r) {
    R.ui.packMsg = null;
    R.ui.drive = R.ui.drive ? { ...R.ui.drive, msg: null } : null;
    R.flash = `${r.updated ? '更新' : '追加'}しました（字幕 ${r.cues}行）`;
    stopYt();
    go(`#/raw/${encodeURIComponent(r.item.id)}`);
  }

  /** 学習パック（grass-rawpack v1）を候補にする。同じ動画・同じ範囲は1つにまとめる */
  function addPack(pack) {
    if (!pack || pack.app !== 'grass-rawpack' || !/^[A-Za-z0-9_-]{11}$/.test(pack.videoId || '')) throw new Error('学習パックの形ではありません');
    const start = Math.max(0, Math.floor(Number(pack.start) || 0));
    const end = Math.floor(Number(pack.end) || 0);
    if (!(end > start)) throw new Error('場面の時間（start・end）が正しくありません');
    const cues = (Array.isArray(pack.cues) ? pack.cues : [])
      .map(q => ({ s: Number(q.s), e: Number(q.e), t: String(q.t || '').trim() }))
      .filter(q => Number.isFinite(q.s) && q.t && q.s >= start - 1 && q.s <= end + 1)
      .slice(0, 3000);   // 字幕助手 0.3.0 で動画全部の字幕も読み込めるように（前は 200 行で切っていた）
    const key = `${pack.videoId}|${start}|${end}`;
    const have = R.cands.find(k => `${k.videoId}|${k.start}|${k.end}` === key);
    const item = {
      id: have?.id || `C-${Date.now().toString(36)}`, videoId: pack.videoId, url: `https://www.youtube.com/watch?v=${pack.videoId}`,
      title: compactTitle(pack.title), originalTitle: String(pack.title || '').slice(0, 1000), start, end, lang: pack.lang || null,
      captionKind: ['manual', 'auto'].includes(pack.captionKind) ? pack.captionKind : 'unknown',
      cues: cues.length ? cues : null, source: 'pack', at: Date.now(),
    };
    if (have) Object.assign(have, item); else R.cands.push(item);
    return { item, updated: !!have, cues: cues.length };
  }

  /** YouTube アプリの「共有 → Grass」で開かれたとき（manifest の share_target） */
  function takeShare() {
    const q = new URLSearchParams(location.search);
    if (!q.has('url') && !q.has('text') && !q.has('title')) return false;
    const all = [q.get('url'), q.get('text'), q.get('title')].filter(Boolean).join(' ');
    const y = parseYouTube(all);
    R.add = y ? { ...y, raw: y.url, title: (q.get('title') || '').slice(0, 120), end: 0 } : { raw: all, error: 'YouTube のリンクが見つかりませんでした' };
    history.replaceState(null, '', `${location.pathname}#/raw/add`);
    return true;
  }

  function render(arg) {
    rememberPlace();
    stopYt();                                          // 画面を作り直すときだけ（点数を選ぶ・字幕スイッチは作り直さない）
    const id = arg ? decodeURIComponent(arg) : '';
    if (id && R.ui.id !== id) R.ui = { id, score: null, checkScore: null, cnote: '' };
    if (findClip(id)) R.ui.rate = rec(id).resume?.rate || 1;
    if (id === 'picks' && hasApi() && Date.now() - (R.pickSyncAt || 0) > 30000) {     // 開いたときに、待ち行列と突き合わせる
      R.pickSyncAt = Date.now();
      syncPicks().then(() => { if (location.hash === '#/raw/picks') again(); }, e => {
        if (location.hash === '#/raw/picks') { R.ui.picks = { msg: { ok: false, text: pickError(e) } }; again(); }
      });
    }
    app.innerHTML = `
      <div class="screen">
        <div class="scroll">
          <header class="top"><div><p class="date">本物の素材で、聞く → 確かめる</p><h1>生の日本語</h1></div></header>
          <main class="home raw">${id === 'add' ? renderAdd() : id === 'picks' ? renderPicks() : id ? renderClip(id) : renderList()}</main>
        </div>
        ${nav('raw')}
      </div>`;
    R.viewId = findClip(id) ? id : null;
    R.scroller = app.querySelector('.scroll');
    if (R.viewId) {
      const resume = rec(id).resume;
      if (resume) { R.scroller?.scrollTo(0, resume.top || 0); R.ui.rate = resume.rate || 1; }
    }
  }

  /* ---------------- YouTube（公式の IFrame API） ---------------- */

  function loadYtApi() {
    if (window.YT?.Player) return Promise.resolve(true);
    if (R.ytReady) return R.ytReady;
    R.ytReady = new Promise(resolve => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(true); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
      setTimeout(() => resolve(!!window.YT?.Player), 10000);
    });
    return R.ytReady;
  }

  const showYtMsg = text => {
    const err = document.getElementById('raw-yt-err');
    if (err) { err.textContent = text; err.hidden = false; }
  };

  async function playYt(c, from = null) {
    const here = () => location.hash === `#/raw/${encodeURIComponent(c.id)}` && document.getElementById('raw-yt')?.isConnected;
    if (!here()) return;
    const ok = await loadYtApi();
    if (!here()) return;                                // 読み込みを待つあいだに画面を離れた
    if (!ok || !window.YT?.Player) {
      R.ytReady = null;
      showYtMsg('プレーヤーを読み込めませんでした（通信を確認してください）。「YouTube で開く」から見られます。');
      return;
    }
    const at = from ?? c.startSec;
    if (R.yt) { R.yt.seekTo(at, true); R.yt.playVideo(); return; }
    const box = document.getElementById('raw-yt');
    let started = false;
    const vars = { start: Math.floor(at), playsinline: 1, rel: 0, cc_load_policy: 0 };
    if (c.endSec && c.id !== 'add') vars.end = c.endSec;      // 候補の追加画面では最後まで流せる
    R.yt = new window.YT.Player(box, {
      videoId: c.videoId,
      playerVars: vars,
      events: {
        onReady: e => { if (from != null) e.target.seekTo(from, true); if (R.ui.rate && R.ui.rate !== 1) e.target.setPlaybackRate?.(R.ui.rate); e.target.playVideo(); },
        onStateChange: e => { if (e.data === 1) started = true; },   // 1 = 再生中
        onError: e => showYtMsg([101, 150].includes(e.data)
          ? 'この動画は、ほかのサイトでの再生が許可されていません。「YouTube で開く」から見てください。'
          : 'プレーヤーでエラーが起きました。「YouTube で開く」から見られます。'),
      },
    });
    startFollow();
    setTimeout(() => {                                  // 自動再生が止められたとき：プレーヤーの ▶ を押してもらう
      if (!started && here() && R.yt) showYtMsg('再生が始まらないときは、プレーヤーの ▶ を直接押してください。');
    }, 5000);
  }

  let karaoke = null;
  function collapse() {
    if (!karaoke) return;
    const { stage } = karaoke;
    karaoke = null;
    stage.classList.remove('expanded');
    if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
    stage.querySelector('.raw-expand').focus({ preventScroll: true });
    clearInterval(follow.timer);
    if (R.yt) follow.timer = setInterval(tickFollow, 250);
  }
  window.addEventListener('fullscreenchange', () => {
    if (karaoke && !document.fullscreenElement) collapse();
  });
  window.addEventListener('keydown', e => {
    if (karaoke && e.key === 'Escape') collapse();
  });

  function paintLyrics(t) {
    const k = karaoke;
    const { cues, endSec } = k.clip;
    let lo = 0, hi = cues.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cues[mid].s <= t) lo = mid + 1;
      else hi = mid;
    }
    const q = cues[lo - 1];
    const end = q && Math.min(q.e > q.s ? q.e : Infinity, cues[lo]?.s ?? endSec, endSec);
    const index = q && t < end ? lo - 1 : -1;
    if (index !== k.index) {
      k.index = index;
      k.line.replaceChildren();
      const saved = index >= 0 && pickedOf(k.clip).has(q.s);
      k.collect.disabled = index < 0 || saved;
      k.collect.textContent = saved ? '✓ 拾った' : '＋ 拾う';
      if (index < 0) return;
      const chars = Array.from(q.t);
      k.done = 0;
      k.nodes = chars.map(ch => {
        const node = document.createElement('span');
        node.textContent = ch;
        k.line.append(node);
        return node;
      });
      k.line.scrollTop = 0;
    }
    if (index < 0) return;
    // 字幕パックは行単位。文字の位置は再生時刻から推定する。
    const count = Math.min(k.nodes.length, 1 + Math.floor(k.nodes.length * (t - q.s) / (end - q.s)));
    if (count === k.done) return;
    while (k.done < count) k.nodes[k.done++].classList.add('lit');
    while (k.done > count) k.nodes[--k.done].classList.remove('lit');
    const active = k.nodes[count - 1];
    if (k.line.scrollHeight > k.line.clientHeight)
      k.line.scrollTop = active.offsetTop - (k.line.clientHeight - active.offsetHeight) / 2;
  }

  function stopYt() {
    collapse();
    clearInterval(follow.timer); follow.timer = null;
    follow.io?.disconnect(); follow.io = null;
    follow.now = null;
    if (R.yt) { try { R.yt.destroy(); } catch (e) { /* もう消えている */ } R.yt = null; }
  }

  function startFollow() {
    const wrap = app.querySelector('.raw-player');
    const scroller = app.querySelector('.scroll');
    if (wrap && scroller && 'IntersectionObserver' in window) {
      follow.io = new IntersectionObserver(es => { wrap.classList.toggle('pin', !es[es.length - 1].isIntersecting && !!R.yt); }, { root: scroller, threshold: 0 });
      follow.io.observe(wrap);
    }
    clearInterval(follow.timer);
    follow.timer = setInterval(tickFollow, 250);
  }

  function tickFollow() {
    if (Date.now() - (R.rememberedAt || 0) > 3000) { R.rememberedAt = Date.now(); rememberPlace(); }
    if (!R.yt?.getCurrentTime) return;

    let t;
    let playing = false;
    try { t = R.yt.getCurrentTime(); playing = R.yt.getPlayerState?.() === 1; } catch (e) { return; }
    if (!Number.isFinite(t)) return;
    if (karaoke) return paintLyrics(t);
    const els = app.querySelectorAll('.raw-cue');
    if (!els.length) return;
    let lo = 0;
    let hi = els.length - 1;
    let idx = -1;
    while (lo <= hi) {                                   // 始まりの時刻が t 以下の、最後の行
      const mid = (lo + hi) >> 1;
      if (Number(els[mid].dataset.s) <= t + 0.2) { idx = mid; lo = mid + 1; } else hi = mid - 1;
    }
    const el = idx >= 0 ? els[idx] : null;
    if (el === follow.now) return;
    follow.now?.classList.remove('now');
    follow.now = el;
    if (!el) return;
    el.classList.add('now');
    if (playing && Date.now() - follow.touched > 4000) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/raw/')) { rememberPlace(); stopYt(); R.viewId = null; } });

  /* ---------------- 操作 ---------------- */

  /** 書きかけの要点は、打つたびに保存（公式サイトへ行って戻っても、再読み込みしても続きから） */
  let saveTimer = null;
  app.addEventListener('input', e => {
    if (e.target.dataset?.raw === 'cnote') { R.ui.cnote = e.target.value; return; }
    if (e.target.dataset?.raw !== 'gist') return;
    rec(e.target.dataset.id).draft = e.target.value;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  });

  app.addEventListener('change', async e => {
    if (e.target.dataset?.raw === 'pickmemo') {
      const p = R.picks.find(x => x.id === e.target.dataset.id);
      if (!p) return;
      p.memo = e.target.value.trim().slice(0, 200);
      await savePicks();
      pushPick(p);
      return;
    }
    if (e.target.dataset?.raw !== 'packfile' || !e.target.files?.[0]) return;
    try {
      const r = addPack(JSON.parse(await e.target.files[0].text()));
      await saveCands();
      openImported(r);
      return;
    } catch (err) {
      R.ui.packMsg = { ok: false, text: err instanceof SyntaxError ? 'ファイルが JSON として読めません' : err.message };
    }
    render('add');
  });

  const keepTop = fn => {
    const top = app.querySelector('.scroll')?.scrollTop || 0;
    fn();
    app.querySelector('.scroll')?.scrollTo(0, top);
  };
  const again = () => keepTop(() => render(R.ui.id));
  const pick = (act, el, btnSel) => {
    app.querySelectorAll(`[data-act="${act}"]`).forEach(b => b.setAttribute('aria-pressed', String(b === el)));
    const btn = app.querySelector(btnSel);
    if (btn) btn.disabled = false;
  };
  const clip = id => findClip(id);
  const addClip = () => (R.add?.videoId ? { id: 'add', videoId: R.add.videoId, startSec: R.add.start || 0, endSec: 0 } : null);
  const readAddInputs = () => {
    if (!R.add) R.add = {};
    const v = k => app.querySelector(`[data-raw="${k}"]`)?.value;
    if (v('url') != null) R.add.raw = v('url');
    if (v('title') != null) R.add.title = v('title').trim().slice(0, 120);
    const s = toSec(v('s'));
    const e = toSec(v('e'));
    if (s != null && R.add.videoId) R.add.start = s;
    if (e != null && v('e') !== '' && R.add.videoId) R.add.end = e;
  };
  const copyText = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  };

  const actions = {
    'raw-open': async el => {
      const c = clip(el.dataset.id);
      if (!c) return;
      const r = rec(c.id);
      const ta = app.querySelector('[data-raw="gist"]');
      if (ta) r.draft = ta.value;
      r.opens += 1;
      if (r.first) r.replays += 1;
      await save();                                   // 外へ行く前に、書きかけと回数を保存
      const url = c.embed === 'youtube' && c.videoId ? `https://www.youtube.com/watch?v=${encodeURIComponent(c.videoId)}${c.startSec > 0 ? `&t=${c.startSec}s` : ''}` : c.url;
      window.open(url, '_blank', 'noopener');
      again();
    },
    'raw-expand': el => {
      const stage = el.closest('.raw-stage');
      if (!R.yt || karaoke) return;
      karaoke = { stage, clip: clip(el.dataset.id), line: stage.querySelector('.raw-lyrics'),
        collect: stage.querySelector('[data-act="raw-collect"]'), index: null };
      stage.classList.add('expanded');
      stage.requestFullscreen?.().catch(() => {}); // 全画面非対応でも画面いっぱいに表示
      stage.querySelector('[data-act="raw-collapse"]').focus({ preventScroll: true });
      clearInterval(follow.timer);
      follow.timer = setInterval(tickFollow, 80);
      tickFollow();
    },
    'raw-collapse': collapse,
    'raw-collect': el => {
      if (!karaoke || el.disabled) return;
      const row = app.querySelectorAll('.raw-pick')[karaoke.index];
      if (!row) return;
      el.disabled = true;
      el.textContent = '✓ 拾った';
      return actions['raw-pick'](row);
    },
    'raw-yt': async el => {
      if (el.dataset.id === 'add') { readAddInputs(); const c = addClip(); if (c) playYt(c, R.add.start || 0); return; }
      const c = clip(el.dataset.id);
      if (!c) return;
      const r = rec(c.id);
      if (r.first) { r.replays += 1; save(); }
      const seconds = r.resume?.seconds;
      playYt(c, seconds >= c.startSec && seconds < c.endSec ? seconds : null);
    },
    // 点数と字幕スイッチは、その場で表示だけ変える（画面を作り直さないので、再生中のプレーヤーも入力中の文も消えない）
    'raw-score': el => { R.ui.score = Number(el.dataset.v); pick('raw-score', el, '[data-act="raw-first"]'); },
    'raw-cscore': el => { R.ui.checkScore = Number(el.dataset.v); pick('raw-cscore', el, '[data-act="raw-check"]'); },
    'raw-subs': async el => { const r = rec(el.dataset.id); r.subs = !r.subs; el.setAttribute('aria-pressed', String(r.subs)); await save(); },
    'raw-first': async el => {
      const r = rec(el.dataset.id);
      if (r.first || R.ui.score == null) return;       // 初回は1回だけ
      const ta = app.querySelector('[data-raw="gist"]');
      const gist = String(ta ? ta.value : r.draft || '').trim();
      r.first = { gist: gist || null, score: R.ui.score, subs: !!r.subs, at: Date.now() };
      r.draft = '';
      await save();
      stopYt();
      render(R.ui.id);
      app.querySelector('.scroll')?.scrollTo(0, 0);
    },
    'raw-check': async el => {
      const r = rec(el.dataset.id);
      if (!r.first || r.check || R.ui.checkScore == null) return;
      const note = String(app.querySelector('[data-raw="cnote"]')?.value || '').trim();
      r.check = { score: R.ui.checkScore, note: note || null, at: Date.now() };
      await save();
      again();
    },
    'raw-speak': el => startChunks([el.dataset.v]),
    'raw-cue': el => {
      const c = clip(el.dataset.id);
      if (!c) return;
      const sec = Number(el.dataset.s);
      if (R.yt) { R.yt.seekTo(sec, true); R.yt.playVideo(); } else playYt(c, sec);
      follow.touched = 0;                                // 押した行から、また追いかける（動画は上に固定されるので、画面は動かさない）
    },
    'raw-skip': async el => {
      const r = rec(el.dataset.id);
      if (r.first) return;
      r.first = { gist: null, score: null, subs: true, skipped: true, at: Date.now() };
      await save();
      stopYt();
      render(R.ui.id);
      app.querySelector('.scroll')?.scrollTo(0, 0);
    },
    'raw-pick': async el => {
      const c = clip(el.dataset.id);
      const i = Number(el.dataset.i);
      const q = c?.cues?.[i];
      if (!q) return;
      const have = R.picks.find(p => p.videoId === c.videoId && p.s === q.s);
      if (have) { rememberOrigin(c.id); go('#/raw/picks'); return; }          // もう拾ってある行：一覧で直す
      const p = { id: `PK-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, videoId: c.videoId, title: compactTitle(c.title), s: q.s,
        text: q.t, before: c.cues[i - 1]?.t || '', after: c.cues[i + 1]?.t || '', kind: 'auto', memo: '', status: 'local', at: Date.now() };
      R.picks.push(p);
      await savePicks();
      el.textContent = '✓';
      el.setAttribute('aria-pressed', 'true');
      const link = document.getElementById('raw-pick-link');
      if (link) link.textContent = `拾った文（${pickedOf(c).size}）›`;
      pushPick(p);                                       // 待ち行列へ（電波がなければ、あとで送る）
    },
    'raw-pick-kind': async el => {
      const p = R.picks.find(x => x.id === el.dataset.id);
      if (!p) return;
      p.kind = el.dataset.v;
      el.parentElement.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
      await savePicks();
      pushPick(p);
    },
    'raw-pick-copy': async el => {
      const p = R.picks.find(x => x.id === el.dataset.id);
      if (!p) return;
      const memo = app.querySelector(`[data-raw="pickmemo"][data-id="${p.id}"]`);
      if (memo) p.memo = memo.value.trim().slice(0, 200);
      const ok = await copyText(pickRequest(p));
      if (!ok) { R.ui.picks = { msg: { ok: false, text: 'コピーできませんでした' } }; again(); return; }
      const wasQueued = p.status === 'queued';
      p.status = 'manual';
      p.undone = wasQueued;                              // 待ち行列から外す（失敗したら「状態を更新」でやり直す）
      await savePicks();
      R.ui.picks = { msg: { ok: true, text: 'コピーしました。Claude に貼ってください。' } };
      again();
      if (wasQueued && hasApi()) {
        try { await gasCall(getSettings(), { action: 'pickDone', id: p.id }); p.undone = false; await savePicks(); } catch (e) { /* あとで */ }
      }
    },
    'raw-pick-del': async el => {
      const p = R.picks.find(x => x.id === el.dataset.id);
      if (!p) return;
      R.picks = R.picks.filter(x => x !== p);
      await savePicks();
      again();
      if (p.status === 'queued' && hasApi()) { try { await gasCall(getSettings(), { action: 'pickDone', id: p.id }); } catch (e) { /* 残っても Claude が作るだけ */ } }
    },
    'raw-pick-sync': async () => {
      R.pickApiMissing = false;
      R.ui.picks = { busy: true };
      again();
      try { await syncPicks(); R.ui.picks = { msg: { ok: true, text: '更新しました' } }; } catch (e) { R.ui.picks = { msg: { ok: false, text: pickError(e) } }; }
      if (location.hash === '#/raw/picks') again();
    },
    'raw-rate': el => {
      R.ui.rate = Number(el.dataset.v) || 1;
      app.querySelectorAll('[data-act="raw-rate"]').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
      try { R.yt?.setPlaybackRate?.(R.ui.rate); } catch (e) { /* まだ再生していない */ }
    },
    'raw-parse': () => {
      readAddInputs();
      const y = parseYouTube(R.add.raw);
      stopYt();
      R.add = y ? { ...y, raw: R.add.raw, title: R.add.title || '', end: 0 } : { raw: R.add.raw, title: R.add.title, error: 'YouTube のリンクが見つかりませんでした（youtu.be/… または youtube.com/watch?v=…）' };
      render('add');
    },
    'raw-mark': el => {
      readAddInputs();
      if (!R.yt?.getCurrentTime) { const m = document.getElementById('raw-yt-err'); if (m) { m.textContent = '先に「▶ 動画を流す」で再生してください。'; m.hidden = false; } return; }
      const t = Math.floor(R.yt.getCurrentTime());
      if (el.dataset.v === 'start') R.add.start = t; else R.add.end = t;
      const inp = app.querySelector(`[data-raw="${el.dataset.v === 'start' ? 's' : 'e'}"]`);
      if (inp) inp.value = mmss(t);
      const btn = app.querySelector('[data-act="raw-save"]');
      if (btn) btn.disabled = !(R.add.end > (R.add.start || 0));
    },
    'raw-save': async () => {
      readAddInputs();
      const a = R.add;
      if (!a?.videoId || !(a.end > (a.start || 0))) return;
      const res = addPack({ app: 'grass-rawpack', videoId: a.videoId, title: a.title, start: a.start || 0, end: a.end, cues: [] });
      res.item.source = 'link';
      await saveCands();
      R.add = null;
      stopYt();
      go(`#/raw/${encodeURIComponent(res.item.id)}`);
    },
    'raw-drive-list': async () => {
      R.ui.drive = { ...(R.ui.drive || {}), busy: true, msg: null };
      again();
      try {
        const r = await gasCall(getSettings(), { action: 'transcriptList' });
        R.ui.drive = { files: r.files || [] };
      } catch (e) {
        R.ui.drive = { ...(R.ui.drive || {}), busy: false, msg: { ok: false, text: `一覧を出せませんでした：${e.message}` } };
      }
      again();
    },
    'raw-drive-get': async el => {
      R.ui.drive = { ...(R.ui.drive || {}), busy: true, msg: null };
      again();
      try {
        const r = await gasCall(getSettings(), { action: 'transcriptGet', id: el.dataset.id });
        const res = addPack(r.pack);
        await saveCands();
        R.ui.drive = { ...R.ui.drive, busy: false };
        openImported(res);
        return;
      } catch (e) {
        R.ui.drive = { ...(R.ui.drive || {}), busy: false, msg: { ok: false, text: `読み込めませんでした：${e.message}` } };
      }
      again();
    },
    'raw-pack': async () => {
      const text = String(app.querySelector('[data-raw="pack"]')?.value || '').trim();
      try {
        const r = addPack(JSON.parse(text));
        await saveCands();
        openImported(r);
        return;
      } catch (e) {
        R.ui.packMsg = { ok: false, text: e instanceof SyntaxError ? '貼り付けた文が JSON として読めません' : e.message };
      }
      again();
    },
    'raw-req': async el => {
      const k = R.cands.find(x => x.id === el.dataset.id);
      if (!k) return;
      const req = { app: 'grass-raw-request', version: 1, videoId: k.videoId, url: youtubeUrl(k.videoId, k.start), title: compactTitle(k.title), start: k.start, end: k.end, captionKind: k.captionKind || null, cueLines: k.cues?.length || 0 };
      const ok = await copyText(JSON.stringify(req));
      const m = document.getElementById('raw-req-msg');
      if (m) { m.textContent = ok ? 'コピーしました。Slack のスレッドに貼ってください。' : JSON.stringify(req); m.hidden = false; }
    },
    'raw-del': async el => {
      R.cands = R.cands.filter(k => k.id !== el.dataset.id);
      delete R.log[el.dataset.id];
      await Promise.all([saveCands(), save()]);
      stopYt();
      go('#/raw');
    },
  };

  const exportData = () => ({ rawLog: R.log, rawCands: R.cands, rawPicks: R.picks });
  async function importData(data) {
    let n = 0;
    for (const k of Array.isArray(data?.rawCands) ? data.rawCands : []) {
      if (k?.videoId && !R.cands.some(x => x.id === k.id)) R.cands.push(k);
    }
    await saveCands();
    for (const p of Array.isArray(data?.rawPicks) ? data.rawPicks : []) {
      if (p?.id && p.text && !R.picks.some(x => x.id === p.id)) R.picks.push(p);
    }
    await savePicks();
    for (const [id, v] of Object.entries(data?.rawLog || {})) {
      if (!R.log[id] || (!R.log[id].first && v?.first)) { R.log[id] = v; n += 1; }
    }
    await save();
    return n;
  }

  return { load, render, actions, takeShare, doneCount, count: () => R.clips.length, exportData, importData, _state: R };
}
