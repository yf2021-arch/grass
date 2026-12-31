// Grass — 画面と操作
// 画面：#/today 今日・#/review 復習・#/done 完了・#/inbox 受信箱・#/speak 話す・#/drill 話す練習・#/search 検索・#/card/ID 詳細・#/family/名前 語の家族・#/settings 設定

import * as store from './store.js';
import * as srs from './srs.js';
import { syncNow, testConnection, cleanUrl, cleanToken } from './sync.js';
import { sourceHtml } from './source.js';
import { createCardAudio } from './cardaudio.js';
import { parseFuri, furiHtml, furiToggle, initFuri } from './furi.js';
import { LEAD_CHOICES, leadKeep, setLeadKeep } from './lead.js';

const app = document.getElementById('app');

const DEFAULT_SETTINGS = { apiUrl: '', token: '', newPerDay: 5, rootFirst: true, listenFirst: false, demo: false };

const S = {
  cards: [],
  visuals: {},          // data/visuals.json（イメージ図列がまだ空の既存カード用）
  settings: { ...DEFAULT_SETTINGS },
  intervals: srs.DEFAULT_INTERVALS,
  sync: null,
  syncing: false,
  outbox: 0,
  log: [],
  daily: { date: srs.todayStr(), newDone: 0 },
  session: null,
  ui: {
    inboxTab: 'todo',
    skipped: [],
    search: { q: '', kind: 'すべて', status: 'すべて', tag: null, moreTags: false },
    detailPanels: {},
    connMsg: null,
  },
};

/* ============================== 小さな道具 ============================== */

const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const val = (card, key) => String(card?.[key] ?? '').trim();
const items = s => String(s ?? '').split('｜').map(x => x.trim()).filter(Boolean);
const byId = id => S.cards.find(c => c.ID === id);
const configured = () => !!(S.settings.apiUrl && S.settings.token);
/** カードの「ふりがな」列（親友=しんゆう、…）。文はエスケープしてから、読みのある語にルビを付ける */
const furiOf = card => parseFuri(card?.['ふりがな']);
const fx = (card, text) => furiHtml(text, furiOf(card), card?.ID || '');
const furiBtn = card => (furiOf(card).length ? furiToggle() : '');
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];

/** カードのイメージ図：シートの「イメージ図」列（AC）が優先。空なら同梱の data/visuals.json */
function visualOf(card) {
  const fromSheet = parseVisual(card?.['イメージ図']);
  const bundled = parseVisual(S.visuals[card?.ID]);
  // 同梱の絵のほうが新しい版（rev）なら、シートに反映される前でもそちらを使う
  if (fromSheet && bundled && (Number(bundled.rev) || 1) > (Number(fromSheet.rev) || 1)) return bundled;
  return fromSheet || bundled;
}

/** 語の家族：関連タグの「家族:〇〇」、なければイメージ図の family */
function familyOf(card) {
  const tag = val(card, '関連タグ').split(/[,、]\s*/).map(t => t.trim()).find(t => /^家族[:：]/.test(t));
  if (tag) return tag.replace(/^家族[:：]\s*/, '');
  const raw = parseVisual(card?.['イメージ図']) || S.visuals[card?.ID];
  return raw?.family ? String(raw.family) : '';
}

const familyMembers = name => (name ? S.cards.filter(c => familyOf(c) === name) : []);

async function loadVisuals() {
  try {
    const res = await fetch('data/visuals.json', { cache: 'no-cache' });
    if (res.ok) S.visuals = (await res.json()).cards || {};
  } catch (e) { /* オフラインで未キャッシュなら、絵なしで続ける */ }
}

function mdLabel(str) {
  const m = String(str).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[2])}月${Number(m[3])}日` : '';
}

function timeLabel(ms) {
  if (!ms) return '未同期';
  const d = new Date(ms);
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return srs.todayStr(d) === srs.todayStr() ? `今日 ${hm}` : `${d.getMonth() + 1}月${d.getDate()}日 ${hm}`;
}

const ICON = {
  sync: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/></svg>',
  focus: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>',
  chevron: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  back: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  close: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bulb: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/></svg>',
  bag: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/></svg>',
  check: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  lock: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  home: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
  inbox: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l2.5-8h11L20 13v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/></svg>',
  find: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  speak: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H10l-4.5 3.5V15.5H4z"/><path d="M8.5 9.5h7M8.5 12h4"/></svg>',
  speaker: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  gear: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
};

/* ============================== データの読み込み ============================== */

async function loadAll() {
  const initialSettings = S.settings;
  const [cards, settings, intervals, sync, outbox, daily] = await Promise.all([
    store.getAll('cards'),
    store.settings(),
    store.get('meta', 'intervals'),
    store.get('meta', 'sync'),
    store.count('outbox'),
    store.get('meta', 'daily'),
  ]);
  S.cards = cards;
  if (S.settings === initialSettings) S.settings = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  S.intervals = Array.isArray(intervals) && intervals.length ? intervals : srs.DEFAULT_INTERVALS;
  S.sync = sync || null;
  S.outbox = outbox;
  const today = srs.todayStr();
  S.daily = daily && daily.date === today ? daily : { date: today, newDone: 0 };
}

async function saveSettings(patch) {
  S.settings = { ...DEFAULT_SETTINGS, ...await store.settings(patch) };
}

async function bumpNewDone(n = 1) {
  const today = srs.todayStr();
  if (S.daily.date !== today) S.daily = { date: today, newDone: 0 };
  S.daily.newDone += n;
  await store.put('meta', S.daily, 'daily');
}

/** 進捗をスマホに保存（デモ中以外は送信待ちにも積む） */
async function applyProgress(card, progress) {
  await store.saveProgress(card, progress, { queue: !S.settings.demo });
  const i = S.cards.findIndex(c => c.ID === card.ID);
  if (i >= 0) S.cards[i] = { ...card, ...progress };
  if (!S.settings.demo) S.outbox += 1;
}

/* ============================== 同期 ============================== */

let syncTimer = null;
function scheduleSync(delay = 2500) {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(runSync, delay);
}

// A return from a standalone practice document creates a new JS instance.
const sheetVisit = 'grass.sheet.syncedAt';
function needsSheetSync() {
  if (S.outbox || !S.sync?.ok || !S.sync.at) return true;
  try { return sessionStorage.getItem(sheetVisit) !== String(S.sync.at); }
  catch { return Date.now() - S.sync.at > 300000; }
}
async function runSync() {
  if (!started || !configured() || S.settings.demo || S.syncing) return;
  S.syncing = true;
  refreshSyncBits();
  try {
    clearTimeout(syncTimer);
    const result = await syncNow(S.settings);
    if (result?.ok) {
      try { sessionStorage.setItem(sheetVisit, String(result.at)); } catch {}
    }
    await loadAll();
  } finally {
    S.syncing = false;
    refreshSyncBits();
  }
  if (loading.has('speak')) await ensure('speak').then(() => speak.reloadMine()).catch(console.warn);
  const r = route().name;
  if (r === 'review') refreshSyncBits();   // 復習中は画面を作り直さない
  else render();
}

function syncStatus() {
  if (S.settings.demo) return { dot: 'off', text: 'デモ中 · シートとは同期しません' };
  if (!configured()) return { dot: 'off', text: S.cards.length || S.sync?.at ? '接続情報を確認 · 設定で再読み込み' : '接続情報なし · 設定でシートとつなぐ' };
  if (S.syncing) return { dot: 'wait', text: '同期中…' };
  const unsent = `未送信 ${S.outbox}`;
  if (S.sync && S.sync.ok === false) return { dot: 'err', text: `同期できません · ${unsent}` };
  return { dot: S.outbox ? 'wait' : 'ok', text: `同期済み ${S.sync?.at ? timeLabel(S.sync.at).replace('今日 ', '') : '—'} · ${unsent}` };
}

function refreshSyncBits() {
  const st = syncStatus();
  document.querySelectorAll('[data-sync-line]').forEach(el => {
    el.innerHTML = `<span class="dot ${st.dot}" aria-hidden="true"></span>${esc(st.text)}`;
  });
  document.querySelectorAll('[data-sync-btn]').forEach(el => el.classList.toggle('spin', S.syncing));
}

/* ============================== ルーティング ============================== */

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [name, ...rest] = h.split('/');
  return { name: name || 'today', arg: decodeURIComponent(rest.join('/')) };
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function nav(current) {
  const item = (name, label, icon) =>
    `<a href="#/${name}" ${current === name ? 'aria-current="page"' : ''}>${icon}${label}</a>`;
  return `<nav class="nav" aria-label="メイン">${item('today', '今日', ICON.home)}${item('inbox', '受信箱', ICON.inbox)}${item('speak', '話す', ICON.speak)}${item('search', '検索', ICON.find)}${item('settings', '設定', ICON.gear)}</nav>`;
}

const cardAudio = createCardAudio({ store });
let cloud;
async function initCloud() {
  const {setupCloud}=await import('./audio-r2.js');
  cloud ??= setupCloud(cardAudio);
  return cloud;
}
// A cold Today launch has no dependency on any practice deck or audio index.
// One promise per module also deduplicates a quick tap during preparation.
let speak, raw, bjt, walk, katsuyo, repro, parseVisual, visualHtml, wordFromCard, conj, masuStem;
let started = false, screenRevision = 0, readyAt = 0;
const loading = new Map(), ready = new Set();
const loaders = {
  audio: () => cardAudio.load(),
  visuals: async () => {
    const [mod] = await Promise.all([import('./visual.js'), loadVisuals()]);
    ({parseVisual, visualHtml} = mod);
  },
  writing: async () => { ({wordFromCard, conj, masuStem} = await import('./katsuyo.js')); },
  speak: async () => {
    const [{ createSpeak }] = await Promise.all([import('./speak.js'), ensure('audio')]);
    speak = createSpeak({ app, esc, go, nav, store, todayStr: srs.todayStr, addDays: srs.addDays, ICON, cardAudio });
    await speak.load();
    Object.assign(actions, speak.actions);
  },
  raw: async () => {
    const { createRaw } = await import('./raw.js');
    raw = createRaw({ app, esc, nav, store, go, startChunks: ids => speak.startWith(ids), chunkSay: id => speak.chunkSay(id), getSettings: () => S.settings });
    await raw.load();
    Object.assign(actions, raw.actions);
  },
  bjt: async () => {
    const [{ createBjt }] = await Promise.all([import('./bjt.js'), ensure('speak'), ensure('raw')]);
    bjt = createBjt({ app, esc, go, nav, store, todayStr: srs.todayStr, ICON, audio: { has: speak.hasClip, play: speak.playClip, stop: speak.stopClip }, extraBackup: [raw], canStudyAudio: () => !walk?.active() });
    await bjt.load();
    Object.assign(actions, bjt.actions);
  },
  walk: async () => {
    const [{ createWalk }] = await Promise.all([import('./walk.js'), ensure('bjt')]);
    walk = createWalk({
      app, esc, nav, store, todayStr: srs.todayStr, ICON, cardAudio,
      cards: () => S.cards, isDue: c => srs.isDue(c), clipUrl: speak.clipUrl, chunks: speak.chunks, quizItems: bjt.walkItems,
    });
    await walk.load();
    Object.assign(actions, walk.actions);
  },
  katsuyo: async () => {
    const [{ createKatsuyo }] = await Promise.all([import('./katsuyo.js'), ensure('speak')]);
    katsuyo = createKatsuyo({ app, esc, nav, store, todayStr: srs.todayStr, ICON, cards: () => S.cards, say: speak.say, canSay: speak.canSay, cardAudio });
    await katsuyo.load();
    Object.assign(actions, katsuyo.actions);
  },
  repro: async () => {
    const [{ createRepro }] = await Promise.all([import('./repro.js'), ensure('speak')]);
    repro = createRepro({ app, speak, esc });

  },
};
function ensure(key) {
  if (!loading.has(key)) {
    const task = loaders[key]().then(() => ready.add(key)).catch(error => {
      loading.delete(key);
      throw error;
    });
    loading.set(key, task);
  }
  return loading.get(key);
}
const dependencies = new Map([
  ['review',['audio','visuals']], ['family',['visuals']], ['card',['audio','visuals']],
  ['settings',['audio']], ['speak',['speak']], ['drill',['speak']],
  ['walk',['walk']], ['bjt',['bjt']], ['raw',['raw','speak']],
  ['katsuyo',['katsuyo']], ['repro',['repro']],
]);
function afterPaint(fn) {
  requestAnimationFrame(() => setTimeout(fn, 0));
}

/** カードの音声ボタン（その音声がこのスマホにあるときだけ出す） */
const playBtn = (id, key, extra = '') => cardAudio.has(id, key)
  ? `<button class="mini quiet play ${extra}" data-act="ca-play" data-id="${esc(id)}" data-k="${esc(key)}" aria-label="読み上げる">${ICON.speaker}</button>`
  : '';

async function render() {
  if (!started) return;
  const revision = ++screenRevision;
  const r = route();
  if (r.name !== 'bjt') bjt?.leaveLearning();
  if (r.name !== 'drill') speak?.releaseMic();          // 練習の外ではマイクを閉じる（「戻る」で抜けたときも）
  if (r.name !== 'repro') repro?.leave();
  if (r.name === 'settings' && !configured()) {
    await reloadConnection().catch(() => false);
    if (revision !== screenRevision) return;
  }
  const needs = dependencies.get(r.name) || [];
  const pending = needs.filter(key => !ready.has(key));
  if (r.name === 'review' && S.session?.writing && !ready.has('writing')) pending.push('writing');
  if (pending.length) {
    const hint = setTimeout(() => {
      if (revision === screenRevision) app.innerHTML = '<div class="empty" role="status">準備中…</div>' + nav(r.name);
    }, 150);
    try {
      await Promise.all(pending.map(ensure));
    } catch (err) {
      if (revision === screenRevision) app.innerHTML = '<div class="empty">読み込めませんでした。<button data-act="retry-screen">再試行</button></div>' + nav(r.name);
      console.warn(err);
      return;
    } finally { clearTimeout(hint); }
    if (revision !== screenRevision || r.name !== route().name) return;
  }
  const screens = { repro: repro?.render, today: renderToday, review: renderReview, done: renderDone, inbox: renderInbox, speak: speak?.renderSpeak, drill: speak?.renderDrill, bjt: bjt?.renderBjt, katsuyo: katsuyo?.render, walk: walk?.render, raw: raw?.render, search: renderSearch, card: renderDetail, family: renderFamily, settings: renderSettings };
  (screens[r.name] || renderToday)(r.arg);
  refreshSyncBits();
  if (!readyAt) {
    readyAt = Math.round(performance.now());
    performance.mark('grass-screen-ready');
  }
}

/* ============================== 今日 ============================== */

function sessionPreview(extraNew = 0) {
  return srs.buildSession(S.cards, {
    today: srs.todayStr(),
    newPerDay: S.settings.newPerDay,
    newDoneToday: S.daily.newDone,
    extraNew,
  });
}

function weekBars() {
  const today = srs.todayStr();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = srs.addDays(today, -i);
    const n = S.log.filter(e => e.date === d).length;
    const [y, m, dd] = d.split('-').map(Number);
    days.push({ label: i === 0 ? '今日' : WEEK[new Date(y, m - 1, dd).getDay()], n });
  }
  return days;
}

function weeklyBarsHtml() {
  return weekBars().map(d => {
    const h = d.n === 0 ? 4 : Math.min(48, 8 + d.n * 3);
    return `<div class="bar-col"><div class="bar-wrap"><div class="bar ${d.n ? '' : 'zero'}" style="height:${h}px"></div></div><span>${d.label}</span></div>`;
  }).join('');

}
// Update secondary counters in place, without replacing the focused button.
async function refreshTodayStats() {
  const revision = screenRevision;
  if (route().name !== 'today') return;
  const today = srs.todayStr();
  const put = (id, text, html = false) => {
    const el = document.getElementById(id);
    if (el && revision === screenRevision) el[html ? 'innerHTML' : 'textContent'] = text;
  };
  store.recentLog(srs.addDays(today,-6)).then(rows => {
    if (revision !== screenRevision) return;
    S.log = rows;
    put('week-total', '復習 ' + rows.length + ' · 職場で使えた ' + rows.filter(e => e.used).length);
    put('week-bars', weeklyBarsHtml(), true);
  }).catch(console.warn);
  const count = (key, id, format) => store.get('meta', key).then(data => put(id, format(data || []))).catch(console.warn);
  count('stuck','stuck-count', list => {
    const n = list.filter(e => !e.sent).length;
    return n ? ' ' + n + '件' : '';
  });
  count('speakLog','speak-count',list => '今日 ' + list.filter(e => e.date === today).length + '問');
  count('walkLog','walk-count',list => {
    const n = Math.round(list.filter(e => e.date === today).reduce((s,e) => s + e.ms,0)/60000);
    return n ? '今日 ' + n + '分' : '';
  });
  count('katsuyo','katsuyo-count',data => data.days?.[today] ? '今日 ' + data.days[today] + '問' : '');
  count('bjtMistakes','bjt-count',list => {
    const n = list.filter(e => !e.reviewedAt && e.date < today).length;
    return n ? '見直し ' + n + '件' : '';
  });
  ensure('raw').then(() => put('raw-count', raw.count() ? raw.doneCount() + '/' + raw.count() : '')).catch(console.warn);
}

function renderToday() {
  const now = new Date();
  const dateLabel = `${now.getMonth() + 1}月${now.getDate()}日（${WEEK[now.getDay()]}）`;
  const inboxCount = S.cards.filter(c => c['状態'] === '受信箱').length;
  const p = sessionPreview();
  const total = p.queue.length;
  afterPaint(refreshTodayStats);

  const dialogueLaunch = `<a class="row-link" href="./grammar.html">
    <span class="t"><b>ことばの場面 · 〜んです</b><span>絵と会話で、今と過去の事情を説明する</span></span>
    <span class="n">${ICON.chevron}</span></a>
    <a class="row-link" href="./grammar-lab.html">
      <span class="t"><b>ことばの実験室</b><span>〜たい・受け身・使役・授受を、形と人物で確かめる</span></span>
      <span class="n">${ICON.chevron}</span></a>`;
  const atlasLaunch = `
    <a class="primary atlas-launch" href="./essence.html#map">
      <svg aria-hidden="true" width="32" height="24" viewBox="0 0 48 36" fill="currentColor">
        <path d="M5 26 15 7 25 21 38 12 44 28" stroke="currentColor" stroke-width="1.5" opacity=".55" fill="none"/>
        <circle cx="5" cy="26" r="2.5"/><circle cx="15" cy="7" r="3"/>
        <path d="M25 13 27 19 33 21 27 23 25 29 23 23 17 21 23 19Z"/>
        <circle cx="38" cy="12" r="3"/><circle cx="44" cy="28" r="2"/>
      </svg>
      概念で覚える
    </a>`;
  let main;
  if (!S.cards.length && !S.settings.demo) {
    main = `
      <section class="card-box" aria-label="はじめに">
        <div class="sec">
          <p class="label">はじめに</p>
          <p class="meaning" style="font-size:18px">スプレッドシートとつなぐと、カードがこのスマホに届きます。</p>
          <p class="scene" style="font-size:14px">接続前に、デモのカードで流れを試すこともできます。</p>
        </div>
        <a class="primary" href="#/settings">シートとつなぐ</a>
        <button class="text-btn" data-act="demo-on">デモデータで試す</button>
        ${atlasLaunch}
        ${dialogueLaunch}
      </section>`;
  } else {
    // 書いて復習の入口のみ一時的に外し、同じ位置から星図を開く。
    const startBlock = total
      ? `<button class="primary" data-act="start">${ICON.focus}集中して始める</button>`
      : `<p class="scene" style="text-align:center">今日の分は終わりました。</p>
         ${inboxCount ? '<button class="primary ink" data-act="start-extra">受信箱から3枚学ぶ</button>' : ''}`;
    main = `
      <section class="card-box" aria-label="今日のセッション">
        <div style="display:flex;flex-direction:column;gap:6px">
          <p class="label">今日のセッション</p>
          <p class="big"><b>${total}</b><span>枚 · 約${Math.max(1, Math.round(total * 0.5))}分</span></p>
        </div>
        <div class="tiles">
          <div class="tile"><span>復習</span><b>${p.due.length}</b></div>
          <div class="tile"><span>新しく学ぶ</span><b>${p.fresh.length}</b></div>
        </div>
        ${startBlock}
        ${atlasLaunch}
      </section>`;
  }

  app.innerHTML = `
    <div class="screen">
      <div class="scroll">
        <header class="top">
          <div><p class="date">${dateLabel}</p><h1>今日</h1></div>
          <button class="icon-btn" data-act="sync" data-sync-btn aria-label="今すぐ同期">${ICON.sync}</button>
        </header>
        <p class="sync-line" data-sync-line></p>
        ${S.sync && S.sync.ok === false && configured() && !S.settings.demo ? `<p class="banner err">${esc(S.sync.error)}。評価はスマホに保存されています。</p>` : ''}
        <main class="home">
          ${main}
          <a class="row-link" href="#/inbox">
            <span class="t"><b>受信箱</b><span>毎日${S.settings.newPerDay}枚を優先度順・古い順で追加</span></span>
            <span class="n">${inboxCount}枚 ${ICON.chevron}</span>
          </a>
          <a class="row-link" href="#/speak">
            <span class="t"><b>話す練習</b><span>場面から言う・読んで顔を上げる・詰まりメモ<span id="stuck-count"></span></span></span>
            <span class="n"><span id="speak-count"></span> ${ICON.chevron}</span>
          </a>
          <a class="row-link" href="#/raw">
            <span class="t"><b>生の日本語</b><span>本物の素材の短い場面：字幕なしで聞く → 要点 → 確かめる</span></span>
            <span class="n"><span id="raw-count"></span> ${ICON.chevron}</span>
          </a>
          <a class="row-link" href="#/walk">
            <span class="t"><b>散歩モード</b><span>画面を見ずに聞く：単語（例文→表現→例文）・話す・答えた聴解${walk?.active() ? '（再生中）' : ''}</span></span>
            <span class="n"><span id="walk-count"></span> ${ICON.chevron}</span>
          </a>
          <a class="row-link" href="./theater.html">
            <span class="t"><b>シアター · 自動再生</b><span>絵と大きな字幕で聞く · 星図、日記、会話など</span></span>
            <span class="n">${ICON.chevron}</span>
          </a>
          <a class="row-link" href="./duo.html"><span class="t"><b>ふたりの会話</b><span>日常と仕事の36話 · 返事の練習</span></span><span class="n">${ICON.chevron}</span></a>
          <a class="row-link" href="#/repro">
            <span class="t"><b>REPRO 01 · The empty subpage</b><span>田中さんと不具合調査 · 英語から日本語へ</span></span>
            <span class="n">${ICON.chevron}</span>
          </a>
          ${dialogueLaunch}
          <a class="row-link" href="#/katsuyo">
            <span class="t"><b>活用ドリル</b><span>て・た・ない形・形容詞・受け身・使役・可能形・〜んです・〜ば〜ほど を10問ずつ。図で覚えるルールつき</span></span>
            <span class="n"><span id="katsuyo-count"></span> ${ICON.chevron}</span>
          </a>
          <a class="row-link" href="#/bjt">
            <span class="t"><b>BJT 対策</b><span>J2 基礎学習・練習問題・結果の記録・間違いノート${bjt?.timerRunning() ? '（計測中）' : ''}</span></span>
            <span class="n"><span id="bjt-count"></span> ${ICON.chevron}</span>
          </a>
          <section class="week" aria-label="今週の記録">
            <div class="week-head"><h2>今週の記録</h2><span id="week-total"></span></div>
            <div id="week-bars" class="bars">${weeklyBarsHtml()}</div>
          </section>
        </main>
      </div>
      ${nav('today')}
    </div>`;
}

/* ============================== 復習 ============================== */

function startSession(extraNew = 0, writing = false) {
  const p = sessionPreview(extraNew);
  if (!p.queue.length) { go('#/today'); return; }
  S.session = {
    writing,
    ids: p.queue.map(c => c.ID),
    newIds: new Set(p.fresh.map(c => c.ID)),
    i: 0,
    flipped: false,
    hint: null,
    used: false,
    panels: null,
    startedAt: Date.now(),
    counts: { good: 0, partial: 0, again: 0 },
    mastered: 0,
    usedCount: 0,
    summary: null,
  };
  go('#/review');
}

function hintsFor(card) {
  const list = [];
  const pic = visualOf(card);
  if (pic) list.push({ label: 'イメージ図', root: true, pic, text: val(card, '根源イメージ') });
  else if (val(card, '根源イメージ')) list.push({ label: '根源イメージ', root: true, text: val(card, '根源イメージ') });
  if (val(card, '英語の意味')) list.push({ label: 'English', text: val(card, '英語の意味'), en: true });
  return list;
}

function reviewHeader(card) {
  const ss = S.session;
  const n = ss.ids.length;
  const pct = Math.round((ss.i / n) * 1000) / 10;
  const isNew = ss.newIds.has(card.ID);
  const kind = val(card, '主分類');
  const right = ss.flipped
    ? `<span class="furi-head">${furiBtn(card)}<button class="used" data-act="used" aria-pressed="${ss.used}" aria-label="職場で使えた">${ICON.bag}<span>${ss.used ? '使えた' : ''}</span></button></span>`
    : `<span style="display:flex;gap:4px;padding-right:8px;align-items:center">${isNew ? '<span class="pill new">新規</span>' : ''}${kind ? `<span class="pill">${esc(kind)}</span>` : ''}${furiBtn(card)}</span>`;
  return `
    <header class="rv-head">
      <div class="rv-bar">
        <button class="close" data-act="quit" aria-label="セッションを中断">${ICON.close}</button>
        <span class="counter">${ss.i + 1} / ${n}</span>
        ${right}
      </div>
      <div class="progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
    </header>`;
}

function writingQuestion(card) {
  const base = val(card, '表現').replace(/^[～〜~]/, '').trim();
  const forms = [base];
  const word = wordFromCard(card);
  if (word && word.w === base) {
    if (['1', '5', 's', 'k'].includes(word.g)) {
      forms.push(...['te', 'ta', 'nai', 'pass', 'caus', 'pot'].map(f => conj(word, f)));
      for (const suffix of ['いる', 'いない', 'いた', 'います', 'いません', 'いました']) {
        forms.push(conj(word, 'te') + suffix);
      }
      for (const suffix of ['ます', 'ました', 'ません', 'ませんでした']) {
        forms.push(masuStem(word) + suffix);
      }
    } else {
      forms.push(...['aneg', 'apast', 'apneg', 'ate'].map(f => conj(word, f)));
    }
  }
  const example = val(card, '自分の例文');
  for (const form of forms.filter(Boolean).sort((a, b) => b.length - a.length)) {
    const at = example.indexOf(form);
    if (at < 0) continue;
    const rest = example.slice(at + form.length);
    // 不確かな活用の途中で切らず、判断できない例文は意味から出題する。
    if (!/^(?:$|[。、！？!?」』）\s]|という|こと|ので|けど)/u.test(rest)) continue;
    const prompt = example.slice(0, at) + '＿＿＿＿' + rest;
    if (!prompt.includes(base) && !prompt.includes(form)) return { prompt, answer: form, base };
  }
  const meaning = val(card, '日本語の意味') || val(card, '英語の意味');
  return { prompt: base ? meaning.split(base).join('＿＿＿＿') : meaning, answer: base, base };
}

function renderWriting(card) {
  const ss = S.session;
  const { prompt, answer, base } = writingQuestion(card);
  app.innerHTML = `
    <div class="screen plain">
      ${reviewHeader(card)}
      <main class="scroll front"><section class="sec">
        <h2>書いて復習</h2><p class="meaning">${esc(prompt || '登録した表現を入力してください。')}</p>
        <label for="written-answer">答え</label>
        <input id="written-answer" lang="ja" autocomplete="off" spellcheck="false">
        <button class="hint-btn" type="button" id="written-hint">ヒント</button>
        <p id="written-clue" class="scene" hidden>${esc(answer === base ? (val(card, '読み') || base) : base)}</p>
      </section></main>
      <footer class="rv-foot"><button class="reveal" data-act="flip">答えを見る</button></footer>
    </div>`;
  const input = app.querySelector('#written-answer');
  app.querySelector('#written-hint').onclick = event => {
    event.currentTarget.hidden = true;
    app.querySelector('#written-clue').hidden = false;
    input.focus();
  };
  let composing = false;
  const check = event => {
    if (composing || event.isComposing || !answer || ss.busy) return;
    if (input.value.trim().normalize('NFKC') === answer.normalize('NFKC')) rate('good');
  };
  input.oncompositionstart = () => { composing = true; };
  input.oncompositionend = event => { composing = false; check(event); };
  input.oninput = check;
  input.focus();
}

function renderReview() {
  if (!S.session || S.session.summary) { S.session = null; startSession(); return; }
  const ss = S.session;
  const card = byId(ss.ids[ss.i]);
  if (!card) { nextCard(); return; }

  if (!ss.flipped && ss.writing) { renderWriting(card); return; }

  if (!ss.flipped && S.settings.listenFirst && cardAudio.has(card.ID, 'ex')) {
    ss.listen = true;
    const first = !ss.plays;
    app.innerHTML = `
      <div class="screen plain">
        ${reviewHeader(card)}
        <main class="scroll front listen">
          <section class="sec"><h2>聞いて答える</h2>
            <p class="scene">例文を聞いて、意味を言ってみる（どの言語でもかまいません）。分からなければ、何度でも聞き直してよい。</p>
          </section>
          <button class="listen-btn" data-act="ca-play" data-id="${esc(card.ID)}" data-k="ex">${ICON.speaker}<span>${first ? '例文を聞く' : 'もう一度聞く'}</span><small>${ss.plays ? `聞いた回数 ${ss.plays}` : ''}</small></button>
        </main>
        <footer class="rv-foot">
          <p>聞いて意味を言ってから、答えを見る</p>
          <button class="reveal" data-act="flip">答えを見る</button>
        </footer>
      </div>`;
    if (first && !ss.autoPlayed) {           // 前のタップの直後なので、自動で1回流す（失敗してもボタンで聞ける）
      ss.autoPlayed = true;
      cardAudio.play(card.ID, 'ex').then(ok => { if (ok && S.session === ss && !ss.flipped) { ss.plays = (ss.plays || 0) + 1; render(); } });
    }
    return;
  }

  if (!ss.flipped) {
    const hints = hintsFor(card);
    if (ss.hint === null) ss.hint = S.settings.rootFirst && hints[0]?.root ? 1 : 0;
    const shown = hints.slice(0, ss.hint).map((h, k) => h.pic ? `
      <div class="hint pic">
        <span>${ICON.bulb}ヒント ${k + 1} · ${h.label}</span>
        ${visualHtml(h.pic, { alt: h.text })}
        ${h.text ? `<p class="cap">${fx(card, h.text)}</p>` : ''}
      </div>` : `
      <div class="hint">
        <span>${k === 0 && h.root ? ICON.bulb : ''}ヒント ${k + 1} · ${h.label}</span>
        <p ${h.en ? 'lang="en"' : ''}>${h.en ? esc(h.text) : fx(card, h.text)}</p>
      </div>`).join('');
    const nextHint = hints[ss.hint];
    const hintBtn = nextHint
      ? `<button class="hint-btn ${ss.hint ? 'quiet' : ''}" data-act="hint">${ss.hint ? 'まだ出ない？ ' : ''}ヒント ${ss.hint + 1} · ${nextHint.label}${ss.hint ? '' : 'を見る'}</button>`
      : '';
    const scene = val(card, '使用場面・語感');
    app.innerHTML = `
      <div class="screen plain">
        ${reviewHeader(card)}
        <main class="scroll front">
          <section class="sec"><h2>意味</h2><p class="meaning">${val(card, '日本語の意味') ? fx(card, val(card, '日本語の意味')) : '（意味が未入力です）'}</p></section>
          ${scene ? `<section class="sec"><h2>場面</h2><p class="scene">${fx(card, scene)}</p></section>` : ''}
          <section class="hints" aria-label="ヒント">${shown}${hintBtn}</section>
        </main>
        <footer class="rv-foot">
          <p>日本語で言ってみてから、答えを見る</p>
          <button class="reveal" data-act="flip">答えを見る</button>
        </footer>
      </div>`;
    return;
  }

  if (!ss.panels) ss.panels = defaultPanels(card);
  const s = srs.stageOf(card);
  const labels = [...S.intervals.map(String), '定着'];
  const mastered = card['状態'] === '定着';
  const chips = labels.map((l, i) => {
    let cls = '';
    if (mastered) cls = i < labels.length - 1 ? 'past' : 'now';
    else if (i < s) cls = 'past';
    else if (i === s) cls = 'now';
    else if (i === s + 1) cls = 'next';
    const text = cls === 'now' && i < S.intervals.length ? `${l}日` : l;
    return `<span class="${cls}">${esc(text)}</span>`;
  }).join('');
  const now = S.intervals[Math.min(s, S.intervals.length - 1)];

  app.innerHTML = `
    <div class="screen plain">
      ${reviewHeader(card)}
      <main class="scroll back">${backBody(card, ss.panels)}</main>
      <footer class="rate-foot">
        <div class="stages" aria-label="復習の段階：今は${now}日">${chips}</div>
        <div class="rates">
          <button class="btn-again" data-act="rate" data-r="again"><b>忘れた</b><small>${srs.previewLabel(card, 'again', S.intervals)}</small></button>
          <button class="btn-mid" data-act="rate" data-r="partial"><b>あいまい</b><small>${srs.previewLabel(card, 'partial', S.intervals)}</small></button>
          <button class="btn-good" data-act="rate" data-r="good"><b>できた</b><small>${srs.previewLabel(card, 'good', S.intervals)}</small></button>
        </div>
      </footer>
    </div>`;
}

function defaultPanels(card) {
  const fresh = items(card['合わない使い方']).length > 0;
  return { misuse: !fresh, memo: false, roots: false, colloc: false };
}

function exampleHtml(card) {
  const ex = val(card, '自分の例文');
  if (!ex) return '';
  const hit = srs.findHighlight(ex, val(card, '表現'));
  const text = hit
    ? `${fx(card, ex.slice(0, hit[0]))}<mark>${fx(card, ex.slice(hit[0], hit[1]))}</mark>${fx(card, ex.slice(hit[1]))}`
    : fx(card, ex);
  const btn = playBtn(card.ID, 'ex');
  return btn ? `<div class="with-play"><p class="example">${text}</p>${btn}</div>` : `<p class="example">${text}</p>`;
}

/** よく合う組み合わせ：音声があれば1つずつボタン付き、なければ「／」でつなぐ */
function fitHtml(card, fit) {
  if (!fit.some((_, i) => cardAudio.has(card.ID, `c${i + 1}`))) return fit.map(f => fx(card, f)).join('／');
  return `<span class="fit-items">${fit.map((f, i) => `<span class="fit-item">${fx(card, f)}${playBtn(card.ID, `c${i + 1}`, 'sm')}</span>`).join('')}</span>`;
}

function panel(key, title, body, open, warn = false) {
  return `
    <section class="panel ${warn ? 'warn' : ''}">
      <button data-act="panel" data-k="${key}" aria-expanded="${open}">${title}<span class="pm" aria-hidden="true">${open ? '−' : '＋'}</span></button>
      ${open ? `<div class="body">${body}</div>` : ''}
    </section>`;
}

function misuseLines(list, card) {
  const id = card?.ID || '';
  return list.map((raw, i) => {
    const t = raw.replace(/^[✗✕×]\s*/, '');
    const [wrong, ...rest] = t.split('→');
    const right = rest.join('→').trim();
    // 音声は正しい言い方にだけ付ける（✕ の間違いは鳴らさない）
    return `<p><span class="ng-c">✕</span> ${fx(card, wrong.trim())}</p>${right ? `<p class="ok-line"><span class="ok-c">→</span> ${fx(card, right)}${id ? playBtn(id, `ok${i + 1}`, 'sm') : ''}</p>` : ''}`;
  }).join('');
}

function backBody(card, panels) {
  const reading = [val(card, '読み'), val(card, '品詞・型')].filter(Boolean).join(' · ');
  const fit = items(card['よく合う組み合わせ']);
  const ng = items(card['合わない使い方']);
  const syn = items(card['類義語との違い']);
  const memo = val(card, '誤用・発見');
  const roots = [val(card, '語源・成り立ち'), val(card, '根源イメージ')].filter(Boolean);
  const en = val(card, '英語の近似表現');
  const out = [];

  if (ng.length) {
    out.push(`
      <section class="panel fit">
        <h3>合う使い方・合わない使い方</h3>
        ${fit.length ? `<p class="fit-line"><b class="ok-c">合う</b><span>${fitHtml(card, fit)}</span></p>` : ''}
        <div class="body" style="padding:0">${misuseLines(ng, card)}</div>
      </section>`);
    if (memo) out.push(panel('memo', '発見メモ', `<p>${fx(card, memo)}</p>`, panels.memo));
  } else if (memo) {
    out.push(panel('misuse', '誤用・発見', `<p>${fx(card, memo)}</p>`, panels.misuse, true));
  }
  const pic = visualOf(card);
  if (roots.length || pic) {
    out.push(panel('roots', pic ? '語源・根源・イメージ図' : '語源・根源',
      (pic ? visualHtml(pic, { alt: val(card, '根源イメージ') }) : '') + roots.map(r => `<p>${fx(card, r)}</p>`).join(''), panels.roots));
  }
  if (syn.length || (fit.length && !ng.length) || en) {
    const parts = [];
    if (fit.length && !ng.length) parts.push(`<p>${fitHtml(card, fit)}</p>`);
    if (syn.length) {
      parts.push(`<div class="syn">${syn.map(x => {
        const k = x.search(/[：:]/);
        return k > 0 ? `<div><b>${fx(card, x.slice(0, k))}</b><span>${fx(card, x.slice(k + 1).trim())}</span></div>` : `<div><span>${fx(card, x)}</span></div>`;
      }).join('')}</div>`);
    }
    if (en) parts.push(`<p class="note" lang="en">English: ${esc(en)}</p>`);
    out.push(panel('colloc', '組み合わせ・類義語', parts.join(''), panels.colloc));
  }

  const fam = familyOf(card);
  const sibs = familyMembers(fam).filter(c => c.ID !== card.ID);
  if (sibs.length) {
    out.push(`
      <a class="fam-link" href="#/family/${encodeURIComponent(fam)}">
        <span class="t"><b>語の家族「${esc(fam)}」</b><span>${esc(sibs.map(c => val(c, '表現')).join('・'))}</span></span>
        ${ICON.chevron}
      </a>`);
  }

  const source = val(card, '出典');
  return `
    <div style="display:flex;flex-direction:column;gap:6px">
      <div class="with-play"><h1 class="word">${esc(val(card, '表現'))}</h1>${playBtn(card.ID, 'w', 'lg')}</div>
      ${reading ? `<p class="reading">${esc(reading)}</p>` : ''}
    </div>
    ${exampleHtml(card)}
    <div class="panels">${out.join('')}</div>
    ${source ? `<p class="source">出典：${sourceHtml(source, esc)}</p>` : ''}`;
}

async function rate(result) {
  const ss = S.session;
  if (!ss || ss.busy) return;           // 2回タップで1枚飛ばさないように
  const card = byId(ss.ids[ss.i]);
  if (!card) return;
  ss.busy = true;
  try {
    const wasNew = card['状態'] === '受信箱';
    const progress = srs.nextProgress(card, result, { today: srs.todayStr(), intervals: S.intervals, used: ss.used });
    await applyProgress(card, progress);
    if (wasNew) await bumpNewDone();
    const entry = { date: srs.todayStr(), id: card.ID, result, used: ss.used, at: Date.now() };
    if (ss.listen) { entry.listen = true; entry.plays = ss.plays || 0; }   // 「聞いて答える」で答えたカード
    await store.add('log', entry);
    S.log.push(entry);
    ss.counts[result] += 1;
    if (progress['状態'] === '定着' && card['状態'] !== '定着') ss.mastered += 1;
    if (ss.used) ss.usedCount += 1;
  } catch (e) {
    ss.busy = false;
    alert(`保存できませんでした：${e.message}`);
    return;
  }
  ss.busy = false;
  if (S.session !== ss || route().name !== 'review') return;
  if (ss.writing && !ss.flipped && result === 'good') toast('✓ できた', 700);
  nextCard();
}

function nextCard() {
  const ss = S.session;
  ss.i += 1;
  ss.flipped = false;
  ss.hint = null;
  ss.used = false;
  ss.panels = null;
  ss.listen = false;
  ss.plays = 0;
  ss.autoPlayed = false;
  if (ss.i >= ss.ids.length) {
    ss.summary = { ms: Date.now() - ss.startedAt };
    scheduleSync(300);
    go('#/done');
  } else {
    render();
    app.querySelector('.scroll')?.scrollTo(0, 0);
  }
}

/* ============================== 完了 ============================== */

function renderDone() {
  const ss = S.session;
  if (!ss || !ss.summary) { go('#/today'); return; }
  const total = ss.counts.good + ss.counts.partial + ss.counts.again;
  const sec = Math.round(ss.summary.ms / 1000);
  const tomorrow = srs.addDays(srs.todayStr(), 1);
  const dueTomorrow = S.cards.filter(c => srs.ACTIVE.includes(c['状態']) && c['次回復習日'] && c['次回復習日'] <= tomorrow).length;
  const inboxLeft = S.cards.filter(c => c['状態'] === '受信箱').length;
  let send;
  if (S.settings.demo) send = '<span class="dot off" aria-hidden="true"></span>デモ（送信しません）';
  else if (!configured()) send = '<span class="dot off" aria-hidden="true"></span>未接続（スマホに保存済み）';
  else if (S.syncing) send = '<span class="dot wait" aria-hidden="true"></span>送信中…';
  else if (S.outbox) send = `<span class="dot wait" aria-hidden="true"></span>未送信 ${S.outbox}件（電波が戻ったら送ります）`;
  else send = '<span class="dot ok" aria-hidden="true"></span>送信済み';

  app.innerHTML = `
    <div class="screen plain">
      <main class="done">
        <div class="done-top">
          <div class="check" aria-hidden="true">${ICON.check}</div>
          <h1>今日の分、完了</h1>
          <p>${total}枚 · ${Math.floor(sec / 60)}分${sec % 60}秒</p>
        </div>
        <div class="res3">
          <div><b style="color:var(--good)">${ss.counts.good}</b><span>できた</span></div>
          <div><b style="color:var(--mid)">${ss.counts.partial}</b><span>あいまい</span></div>
          <div><b style="color:var(--bad)">${ss.counts.again}</b><span>忘れた</span></div>
        </div>
        <ul class="facts">
          <li><span>定着になった</span><b>${ss.mastered}枚</b></li>
          <li><span>職場で使えた</span><b>${ss.usedCount ? `+${ss.usedCount} → 状態「使える」` : '0'}</b></li>
          <li><span>明日の復習</span><b>${dueTomorrow}枚</b></li>
          <li class="muted"><span>シートへの送信</span><span style="display:flex;align-items:center;gap:6px">${send}</span></li>
        </ul>
      </main>
      <footer class="done-foot">
        <button class="primary ink" data-act="home">ホームに戻る</button>
        ${inboxLeft ? '<button class="text-btn" data-act="start-extra">まだ余裕がある？ 受信箱から3枚追加</button>' : ''}
      </footer>
    </div>`;
}

/* ============================== 受信箱 ============================== */

function inboxList() {
  const status = S.ui.inboxTab === 'held' ? '保留' : '受信箱';
  const list = S.cards.filter(c => c['状態'] === status).sort(srs.inboxOrder);
  const skipped = S.ui.skipped.filter(id => list.some(c => c.ID === id));
  const rest = list.filter(c => !skipped.includes(c.ID));
  return [...rest, ...skipped.map(byId)];
}

function renderInbox() {
  const list = inboxList();
  const todo = S.cards.filter(c => c['状態'] === '受信箱').length;
  const held = S.cards.filter(c => c['状態'] === '保留').length;
  const done = S.daily.date === srs.todayStr() ? S.daily.newDone : 0;
  const limit = S.settings.newPerDay;
  const pct = limit ? Math.min(100, (done / limit) * 100) : 100;
  const card = list[0];
  const isHeld = S.ui.inboxTab === 'held';

  let body;
  if (!card) {
    body = isHeld
      ? '<div class="empty"><h2>保留はありません</h2><p>受信箱で「保留」にしたカードがここに入ります。</p></div>'
      : '<div class="empty"><h2>受信箱は空です</h2><p>Claude に EXTRACT: や REGISTER: を送ると、<br>新しいカードがここに届きます。</p></div>';
  } else {
    const kind = val(card, '主分類');
    const prio = val(card, '優先度');
    const ex = val(card, '自分の例文');
    const added = mdLabel(val(card, '登録日時'));
    body = `
      <article class="icard">
        <div class="tags">${kind ? `<span class="pill">${esc(kind)}</span>` : ''}${prio ? `<span class="prio ${esc(prio)}">優先度 ${esc(prio)}</span>` : ''}</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <h2>${esc(val(card, '表現'))}</h2>
          <p class="reading">${esc(val(card, '読み'))}</p>
        </div>
        <p class="m">${fx(card, val(card, '日本語の意味'))}</p>
        ${ex ? `<p class="ex">${fx(card, ex)}</p>` : ''}
        <div class="meta"><span>出典：${sourceHtml(val(card, '出典') || '—', esc)}</span>${added ? `<span>追加 ${added}</span>` : ''}</div>
      </article>
      <p class="hint-line">${isHeld ? '保留のカードは、自動では学習に入りません' : `判断しなくても、毎日${limit}枚が自動で「学ぶ」に入ります`}</p>`;
  }

  const buttons = card ? (isHeld
    ? `<div class="decide"><button class="skip" data-act="ib-skip">スキップ</button><button data-act="ib-unhold">受信箱に戻す</button><button class="learn" data-act="ib-learn">今日から学ぶ</button></div>`
    : `<div class="decide"><button class="skip" data-act="ib-skip">スキップ</button><button data-act="ib-hold">保留</button><button class="learn" data-act="ib-learn">今日から学ぶ</button></div>`)
    : '';

  app.innerHTML = `
    <div class="screen">
      <header class="list-head">
        <div class="title-row"><h1 class="page-title">受信箱</h1><span>優先度順 · 古い順</span></div>
        <div class="seg" role="tablist" aria-label="表示">
          <button role="tab" aria-selected="${!isHeld}" data-act="ib-tab" data-tab="todo">未判断 ${todo}</button>
          <button role="tab" aria-selected="${isHeld}" data-act="ib-tab" data-tab="held">保留 ${held}</button>
        </div>
        <div class="quota">
          <div class="quota-row"><span>今日の新規</span><b>${done} / ${limit}</b></div>
          <div class="quota-bar" aria-hidden="true"><div style="width:${pct}%"></div></div>
        </div>
      </header>
      <main class="inbox-main">${body}</main>
      ${buttons}
      ${nav('inbox')}
    </div>`;
}

async function inboxDecide(kind) {
  if (S.ui.deciding) return;            // 連打で別のカードを判断しないように
  const card = inboxList()[0];
  if (!card) return;
  S.ui.deciding = true;
  try {
    await decideCard(card, kind);
  } finally {
    S.ui.deciding = false;
  }
  if (kind !== 'skip') scheduleSync();
  render();
}

async function decideCard(card, kind) {
  S.ui.skipped = S.ui.skipped.filter(id => id !== card.ID);
  if (kind === 'skip') {
    S.ui.skipped.push(card.ID);
  } else if (kind === 'hold') {
    await applyProgress(card, { '状態': '保留' });
  } else if (kind === 'unhold') {
    await applyProgress(card, { '状態': '受信箱' });
  } else if (kind === 'learn') {
    await applyProgress(card, { '状態': '復習中', '次回復習日': srs.todayStr(), '復習段階': 0 });
    await bumpNewDone();
  }
}

/* ============================== 検索 ============================== */

function searchMatches() {
  const f = S.ui.search;
  const q = f.q.trim().toLowerCase();
  const fields = ['表現', '読み', '日本語の意味', '英語の意味', '自分の例文', '関連タグ', '使用場面・語感'];
  return S.cards.filter(c => {
    if (f.kind !== 'すべて' && val(c, '語種') !== f.kind) return false;
    if (f.status !== 'すべて' && val(c, '状態') !== f.status) return false;
    if (f.tag && !val(c, '関連タグ').split(/[,、]\s*/).map(t => t.trim()).includes(f.tag)) return false;
    if (!q) return true;
    return fields.some(k => val(c, k).toLowerCase().includes(q));
  }).sort((a, b) => String(b['登録日時']).localeCompare(String(a['登録日時'])));
}

function resultsHtml() {
  const list = searchMatches();
  const shown = list.slice(0, 200);
  const today = srs.todayStr();
  return `<p class="count">${list.length}件${list.length > shown.length ? '（先頭200件を表示）' : ''}</p>` +
    shown.map(c => `
      <a class="result" href="#/card/${encodeURIComponent(c.ID)}">
        <span class="l">
          <span class="w"><b>${esc(val(c, '表現'))}</b><span>${esc(val(c, '主分類'))}</span></span>
          <span>${esc(val(c, '日本語の意味'))}</span>
        </span>
        <span class="r"><span class="st s-${esc(val(c, '状態'))}">${esc(val(c, '状態') || '—')}</span><small>${srs.nextLabel(c, today)}</small></span>
      </a>`).join('');
}

function renderSearch() {
  const f = S.ui.search;
  const chip = (label, on, act, extra = '') =>
    `<button class="chip" aria-pressed="${on}" data-act="${act}" data-v="${esc(label)}" ${extra}>${esc(label)}</button>`;
  const kinds = ['すべて', ...new Set(S.cards.map(c => val(c, '語種')).filter(Boolean))];
  const statuses = ['すべて', '復習中', '使える', '定着', '受信箱', '保留'];
  const freq = new Map();
  S.cards.forEach(c => val(c, '関連タグ').split(/[,、]\s*/).map(t => t.trim()).filter(Boolean)
    .forEach(t => freq.set(t, (freq.get(t) || 0) + 1)));
  const tags = [...freq.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  const visibleTags = f.moreTags ? tags : tags.slice(0, 3);
  if (f.tag && !visibleTags.includes(f.tag)) visibleTags.unshift(f.tag);

  app.innerHTML = `
    <div class="screen">
      <header class="list-head">
        <h1 class="page-title">検索</h1>
        <label class="search-box">${ICON.search}<span class="sr">言葉・意味・例文を検索</span>
          <input type="search" id="q" placeholder="言葉・意味・例文" value="${esc(f.q)}" autocomplete="off" enterkeyhint="search">
        </label>
        <div class="filters">
          <div class="frow"><span>語種</span>${kinds.map(k => chip(k, f.kind === k, 'f-kind')).join('')}</div>
          <div class="frow"><span>状態</span>${statuses.map(s => chip(s, f.status === s, 'f-status')).join('')}</div>
          ${tags.length ? `<div class="frow"><span>タグ</span>${visibleTags.map(t => chip(t, f.tag === t, 'f-tag')).join('')}
            ${tags.length > 3 ? `<button class="chip more" data-act="f-more">${f.moreTags ? '閉じる' : `＋ 他${tags.length - 3}`}</button>` : ''}</div>` : ''}
        </div>
      </header>
      <main class="scroll"><div class="results" id="results">${resultsHtml()}</div></main>
      ${nav('search')}
    </div>`;
}

/* ============================== カード詳細 ============================== */

function renderDetail(id) {
  const card = byId(id);
  if (!card) { go('#/search'); return; }
  if (!S.ui.detailPanels[id]) S.ui.detailPanels[id] = { ...defaultPanels(card), roots: true, colloc: true };
  const st = val(card, '状態');
  app.innerHTML = `
    <div class="screen plain">
      <header class="detail-head">
        <button class="close" data-act="back" aria-label="戻る">${ICON.back}</button>
        <span class="furi-head"><span class="st s-${esc(st)}">${esc(st || '—')} · ${srs.nextLabel(card)}</span>${furiBtn(card)}</span>
      </header>
      <main class="scroll back">
        ${val(card, '関連タグ').split(/[,、]/).map(t => t.trim()).filter(t => /^概念[:：].+/.test(t)).map(t =>
          `<a class="row-link" href="./essence.html#concept=${encodeURIComponent(t.slice(3).trim())}"><span class="t"><b>${esc(t)}</b></span>${ICON.chevron}</a>`
        ).join('')}
        <div id="cardPictures"></div>
        ${backBody(card, S.ui.detailPanels[id])}
        <section class="sec"><h2>意味</h2><p class="scene">${fx(card, val(card, '日本語の意味'))}</p></section>
        ${val(card, '使用場面・語感') ? `<section class="sec"><h2>場面</h2><p class="scene">${fx(card, val(card, '使用場面・語感'))}</p></section>` : ''}
      </main>
    </div>`;
  const pictures=document.getElementById('cardPictures');
  import('./duo/dialogues.js').then(({scenes})=>{
    if(!pictures?.isConnected)return;
    const normalize=v=>v.normalize('NFKC').replace(/[〜~、…\s]/g,'');
    const term=normalize(val(card,'表現'));
    scenes.forEach((scene,i)=>{
      if(!term||!scene.terms.some(t=>normalize(t)===term))return;
      const a=document.createElement('a');
      a.className='row-link';
      a.href='./duo.html#episode-'+(i+1);
      a.textContent='ふたりの会話 · '+scene.title+'　▶';
      pictures.append(a);
    });
  }).catch(()=>{});
  Promise.all([import('./life-links.js'),import('./life-deck.js')]).then(([{scenesForTerm,sceneLink},{scenes}])=>{
    if(!pictures?.isConnected)return;
    const ids=scenesForTerm(card['表現']);
    for(const id of ids){
      const a=document.createElement('a');
      a.className='row-link';
      a.href=sceneLink(id);
      const scene=scenes.find(item=>item.id===id);
      a.textContent='From Life · '+scene.topic+'　'+scene.where+' ↗';
      pictures.append(a);
    }
  }).catch(()=>{});
}

/* ============================== 語の家族 ============================== */

function renderFamily(name) {
  const list = familyMembers(name);
  if (!list.length) { go('#/search'); return; }
  const fromId = S.ui.familyFrom;
  const tiles = list.map(c => {
    const pic = visualOf(c);
    const st = val(c, '状態');
    return `
      <a class="fam-tile ${c.ID === fromId ? 'here' : ''}" href="#/card/${encodeURIComponent(c.ID)}">
        ${pic ? visualHtml(pic, { mini: true, alt: val(c, '根源イメージ') }) : ''}
        <span class="w">${esc(val(c, '表現'))}</span>
        <span class="g">${esc(val(c, '根源イメージ') || val(c, '日本語の意味'))}</span>
        <span class="st s-${esc(st)}">${esc(st || '—')}</span>
      </a>`;
  }).join('');
  app.innerHTML = `
    <div class="screen plain">
      <header class="detail-head">
        <button class="close" data-act="back" aria-label="戻る">${ICON.back}</button>
      </header>
      <main class="scroll fam">
        <div class="fam-title">
          <h1>「${esc(name)}」の家族</h1>
          <p>${list.length}枚 · 絵を並べて、違いを見比べる</p>
        </div>
        <div class="fam-grid">${tiles}</div>
      </main>
    </div>`;
}

/* ============================== 設定 ============================== */

// Display the active offline shell version, even without a network connection.
function requestVersion() {
  navigator.serviceWorker?.controller?.postMessage('grass:get-version');
}

function sheetStatus() {
  const state = store.connectionStatus();
  let prior = false;
  try { prior = localStorage.getItem('grass.sheet.seen') === '1'; } catch {}
  return ({
    both:'接続情報と予備の両方を保存済み',
    primary:'接続情報あり・予備なし',
    recovered:'予備から復元しました',
    partial:'接続情報が不完全です。別の接続先の情報は使用しません。',
    missing:prior ? '以前の接続記録あり・接続情報と予備が見つかりません' : 'この環境には接続記録がありません'
  })[state] || '確認中';
}

function renderSettings() {
  const st = S.sync;
  const intervals = S.intervals.join(' → ');
  const msg = S.ui.connMsg;
  const draft = S.ui.connDraft || S.settings;
  app.innerHTML = `
    <div class="screen">
      <header class="top" style="padding:28px 20px 6px"><h1>設定</h1></header>
      <main class="scroll settings">
        <section>
          <h2>Cloudflare R2 · カードの音声</h2>
          <div class="group">
            <div id="r2-panel">準備中…</div>
          </div>
        </section>

        <section>
          <h2>学習</h2>
          <div class="group flush">
            <div class="line">
              <span class="t"><b>1日の新規カード</b><span>受信箱から優先度順・古い順</span></span>
              <span class="stepper">
                <button data-act="limit" data-d="-1" aria-label="減らす">−</button>
                <output aria-live="polite">${S.settings.newPerDay}</output>
                <button data-act="limit" data-d="1" aria-label="増やす">＋</button>
              </span>
            </div>
            <label class="line">
              <span class="t"><b>根源イメージを最初から表示</b><span>オフにすると、ヒントはボタンで開きます</span></span>
              <span class="switch"><input type="checkbox" data-act="rootFirst" ${S.settings.rootFirst ? 'checked' : ''}><span></span></span>
            </label>
            <label class="line">
              <span class="t"><b>聞いて答える</b><span>例文の音声があるカードは、文字を出さずに音声から始めます</span></span>
              <span class="switch"><input type="checkbox" data-act="listenFirst" ${S.settings.listenFirst ? 'checked' : ''}><span></span></span>
            </label>
          </div>
        </section>

        <section>
          <h2>カードの音声</h2>
          <div class="group">
            ${cardAudioStatus()}
            <input type="file" id="ca-file" class="sr" tabindex="-1" aria-hidden="true">
            <button class="outline" data-act="ca-drive" ${S.ui.caBusy || !configured() || S.settings.demo ? 'disabled' : ''}>Drive から同期</button>
            <p class="small" id="ca-progress">${S.ui.caBusy ? esc(S.ui.caBusy) : configured() && !S.settings.demo ? '変更・不足分だけを保存します。起動時の自動転送はありません。' : '先にシートに接続してください。'}</p>
            <button class="outline quiet" data-act="ca-check" ${S.ui.caBusy ? 'disabled' : ''}>端末の音声を点検</button>
            <button class="outline quiet" data-act="ca-import" ${S.ui.caBusy ? 'disabled' : ''}>音声パックを読み込む</button>
            ${cardAudio.count() && !S.ui.caBusy ? '<button class="outline quiet" data-act="ca-clear">このスマホの音声を消す</button>' : ''}
            <div class="line">
              <span class="t"><b>鳴り始めまでの無音</b><span>音声の頭の無音を短くして、すぐ鳴らします（カード・話す・散歩）。最初の言葉が切れるときは長くします</span></span>
            </div>
            <div class="chips">${LEAD_CHOICES.map(v => `<button class="chip" aria-pressed="${leadKeep() === v}" data-act="lead" data-v="${v}">${v}秒${v === 0.4 ? '（そのまま）' : ''}</button>`).join('')}</div>
          </div>
        </section>

        <section>
          <h2>復習の間隔（03_設定 より）</h2>
          <div class="group rules">
            <div><span class="ok-c">できた</span><span>${esc(intervals)}日 → 定着</span></div>
            <div><span style="color:var(--mid);font-weight:700">あいまい</span><span>3日後</span></div>
            <div><span style="color:var(--bad);font-weight:700">忘れた</span><span>明日（最初の段階に戻る）</span></div>
            <p class="small">変更はスプレッドシートの 03_設定 で行います（同期すると反映）</p>
          </div>
        </section>

        <section>
          <h2>Google シート・Drive 接続</h2>
          <div class="group">
            <div class="kv"><span>シート最終同期</span><b>${S.settings.demo ? 'デモ中' : timeLabel(st?.at)}</b></div>
            <div class="kv"><span>未送信の評価</span><b>${S.outbox}件</b></div>
            <div class="kv"><span>カード</span><b>${S.cards.length}枚</b></div>
            ${st && st.ok === false && !S.settings.demo ? `<p class="msg err">${esc(st.error)}</p>` : ''}
            <button class="outline" data-act="sync" data-sync-btn ${configured() && !S.settings.demo ? '' : 'disabled'}>${ICON.sync}${S.syncing ? '同期中…' : 'シートを同期'}</button>
          </div>
          <p class="small" id="sheet-status">${sheetStatus()} · ${matchMedia('(display-mode: standalone)').matches ? 'PWA' : 'ブラウザ'}</p>
          <form class="group" data-form="conn">
            <div class="kv"><span>この端末の接続情報</span><b>${configured() ? '保存済み' : '見つかりません'}</b></div>
            ${configured() ? '' : '<p class="small">普段のブラウザ・プロフィールで開いてください。再接続のために音声を消す必要はありません。</p><button type="button" class="outline" data-act="conn-reload">保存した接続情報を再読み込み</button>'}
            <label class="field">API URL
              <input type="url" name="apiUrl" value="${esc(draft.apiUrl)}" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off" inputmode="url">
            </label>
            <label class="field">トークン
              <input type="password" name="token" value="${esc(draft.token)}" autocomplete="off">
            </label>
            <p class="small">どちらもスプレッドシートの 10_API設定 シートにあります。</p>
            ${msg ? `<p class="msg ${msg.ok ? 'ok' : 'err'}">${esc(msg.text)}</p>` : ''}
            <button class="outline" type="submit">保存して接続</button>
            <p class="small lock">${ICON.lock}このスマホにだけ保存されます</p>
          </form>
        </section>

        <section>
          <h2>デモ</h2>
          <div class="group">
            <p class="small">${S.settings.demo ? 'デモのカードを表示しています。評価はシートに送られません。' : '接続前に、デモのカードで流れを試せます。'}</p>
            <button class="outline quiet" data-act="${S.settings.demo ? 'demo-off' : 'demo-on'}">${S.settings.demo ? 'デモを終了' : 'デモデータで試す'}</button>
          </div>
        </section>
        <p class="small" style="text-align:center">起動 → 初期画面 ${readyAt || Math.round(performance.now())} ms</p>
        <p class="small" id="grass-version" style="text-align:center">Grass</p>
      </main>
      ${nav('settings')}
    </div>`;
  requestVersion();
}

function cardAudioStatus() {
  setTimeout(async () => {
    const el=document.getElementById('r2-panel');
    if (!el) return;
    try {
      el.innerHTML=(await initCloud()).panel();
      cloud.restore();
    } catch { el.textContent='音声設定を読み込めません。アプリを開き直してください。'; }
  },0);
  const h = cardAudio.info();
  const msg = S.ui.caMsg ? `<p class="msg ${S.ui.caMsg.ok ? 'ok' : 'err'}">${esc(S.ui.caMsg.text)}</p>` : '';
  if (!h) return `<div class="kv"><span>音声</span><b>未読み込み</b></div>${msg}`;
  const allIds = [...new Set(Object.keys(h.files || {}).map(k => k.slice(0, k.lastIndexOf(':'))))];
  const ids = allIds.filter(id => !/^(SP-|KT-|ES-atlas$)/.test(id));
  const spoken = allIds.filter(id => id.startsWith('SP-')).length;
  const cards = new Map(S.cards.map(c => [c.ID, c]));
  const matched = ids.map(id => cards.get(id)).filter(Boolean);
  const missing = ids.length - matched.length;
  const when = h.loadedAt ? timeLabel(h.loadedAt) : '';
  const open = S.ui.caList;
  const list = !open ? '' : matched.map(c => `
      <a class="result" href="#/card/${encodeURIComponent(c.ID)}">
        <span class="l"><span class="w"><b>${esc(val(c, '表現'))}</b><span>${esc(val(c, '主分類'))}</span></span><span>${esc(val(c, '日本語の意味'))}</span></span>
        <span class="r"><span class="st s-${esc(val(c, '状態'))}">${esc(val(c, '状態') || '—')}</span><small>${srs.nextLabel(c)}</small></span>
      </a>`).join('');
  return `
    <div class="kv"><span>音声</span><b>${ids.length}枚・${cardAudio.count()}個</b></div>
    <div class="kv"><span>このスマホのカードと一致</span><b>${matched.length} / ${ids.length}枚</b></div>
    ${spoken ? `<div class="kv"><span>話すの自分の文</span><b>${spoken}個</b></div>` : ''}
    ${h.drill ? `<div class="kv"><span>活用ドリル</span><b>${esc(String(h.drill))}個</b></div>` : ''}
    ${h.lessons ? `<div class="kv"><span>星図の例文</span><b>${esc(String(h.lessons))}個</b></div>` : ''}
    ${missing ? `<p class="msg err">${missing}枚は、このスマホのカードに見つかりません（ID が違うか、まだ同期していないカードです）。同期してから開き直してください。</p>` : ''}
    <div class="kv"><span>声</span><b>${esc(h.speaker?.name || '—')}${h.speaker?.style ? ` / ${esc(h.speaker.style)}` : ''}</b></div>
    <div class="kv"><span>読み込み</span><b>${esc(when)}</b></div>
    ${msg}
    ${h.credit ? `<p class="small">${esc(h.credit)}</p>` : ''}
    ${matched.length ? `<button class="outline quiet" data-act="ca-list" aria-expanded="${!!open}">${open ? '一覧を閉じる' : `音声のあるカードを見る（${matched.length}枚）`}</button>` : ''}
    ${open && matched.length ? `<div class="results ca-list">${list}</div>` : ''}`;
}

async function checkLessons(summary) {
  // Do not load any study data on the Today screen.
  const {lessonJobs} = await import('./essence-lessons.js?v=1.56.0');
  const missing = lessonJobs().filter(({id,key}) => !cardAudio.has(id,key)).length;
  const tip = missing ? ` 星図・練習の未収録例文 ${missing}件。PCで「音声を更新.bat」を実行後、Drive から同期してください。`
    : ' 星図・練習の例文はすべて収録済みです。';
  S.ui.caMsg = {ok:!missing, text:summary + tip};
}

async function inspectAudio() {
  if (S.ui.caBusy) return;
  S.ui.caBusy = '端末の音声を点検中…';
  const progress = document.getElementById('ca-progress');
  if (progress) progress.textContent = S.ui.caBusy;
  try {
    await cardAudio.load();
    const {total,missing,saved} = await cardAudio.inspect();
    if (!total) {
      S.ui.caMsg = {ok:false, text:`音声の目次がありません。保存済み ${saved}件。同期またはパックの読み込みで、残っている録音を再利用できます。`};
    } else if (missing) {
      S.ui.caMsg = {ok:false, text:`${total}件のうち端末にない録音が ${missing}件あります。Drive から同期するか、同じパックを読み込んでください。`};
    } else {
      await checkLessons(`録音 ${total}件を端末で確認。`);
    }
  } catch (err) {
    S.ui.caMsg = {ok:false, text:err.message};
  } finally {
    S.ui.caBusy = null;
    if (route().name === 'settings') {
      const top = app.querySelector('.scroll')?.scrollTop || 0;
      await render();
      app.querySelector('.scroll')?.scrollTo(0, top);
    }
  }
}

async function importCardAudio(file) {
  if (S.ui.caBusy || (!file && (!configured() || S.settings.demo))) return;
  const refresh = () => {
    if (route().name !== 'settings') return;
    const top = app.querySelector('.scroll')?.scrollTop || 0;
    render();
    app.querySelector('.scroll')?.scrollTo(0, top);
  };
  S.ui.caBusy = file ? '読み込み中…' : 'Drive を確認中…';
  S.ui.caMsg = null;
  refresh();
  const progress = (k,total,reused) => {
    S.ui.caBusy = `差分を保存中… ${k} / ${total} · 再利用 ${reused}件`;
    const label = document.getElementById('ca-progress');
    if (label) label.textContent = S.ui.caBusy;
  };
  try {
    await cardAudio.load();
    const n = file ? await cardAudio.importPack(file, progress)
      : await (await import('./audio-drive.js')).syncAudio({...S.settings}, cardAudio, progress);
    const stats = cardAudio.info()?.lastImport;
    const summary = n === null ? 'Drive と同じ版です。転送 0 件。' :
      `保存 ${stats.written}件 · 再利用 ${stats.reused}件。`;
    S.ui.caMsg = { ok:true, text:summary };
    await checkLessons(summary).catch(() => {});
  } catch (e) {
    S.ui.caMsg = { ok:false, text:e.message };
  } finally {
    S.ui.caBusy = null;
    refresh();
  }
}

async function saveConnection(form) {
  const apiUrl = cleanUrl(form.apiUrl.value);
  const token = cleanToken(form.token.value);
  S.ui.connDraft = { apiUrl, token };   // 失敗しても入力を消さない
  if (!/^https:\/\/script\.google\.com\/(?:a\/[^/]+\/)?macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(apiUrl)) {
    S.ui.connMsg = { ok: false, text: 'URL は https://script.google.com/macros/s/…/exec の形で入れてください' };
    render();
    return;
  }
  if (!token) {
    S.ui.connMsg = { ok: false, text: 'トークンを入れてください' };
    render();
    return;
  }
  S.ui.connMsg = { ok: true, text: '接続を確認しています…' };
  render();
  try {
    const n = await testConnection({ apiUrl, token });
    if (S.settings.demo) {
      await Promise.all([store.clear('cards'), store.clear('outbox'), store.clear('log')]);
    }
    await saveSettings({ apiUrl, token, demo: false });
    rememberSheet();
    sheetChannel?.postMessage('saved');
    requestPersistence();
    S.ui.connDraft = null;
    S.ui.connMsg = { ok: true, text: `つながりました（${n}枚）` };
    await runSync();
  } catch (e) {
    S.ui.connMsg = { ok: false, text: e.message };
    render();
  }
}

/* ============================== 操作 ============================== */

const actions = {
  start: () => startSession(),
  'start-writing': () => startSession(0, true),
  'start-extra': () => startSession(3),
  home: () => { S.session = null; go('#/today'); },
  quit: () => { S.session = null; scheduleSync(300); go('#/today'); },
  sync: () => { if (configured() && !S.settings.demo) runSync(); else go('#/settings'); },
  hint: () => { S.session.hint += 1; render(); },
  flip: () => { S.session.flipped = true; render(); app.querySelector('.scroll')?.scrollTo(0, 0); },
  used: () => { S.session.used = !S.session.used; render(); },
  rate: el => rate(el.dataset.r),
  panel: el => {
    const k = el.dataset.k;
    const r = route();
    const panels = r.name === 'card' ? S.ui.detailPanels[r.arg] : S.session.panels;
    panels[k] = !panels[k];
    const scroller = app.querySelector('.scroll');
    const top = scroller?.scrollTop || 0;
    render();
    app.querySelector('.scroll')?.scrollTo(0, top);
  },
  'ib-tab': el => { S.ui.inboxTab = el.dataset.tab; render(); },
  'ib-skip': () => inboxDecide('skip'),
  'ib-hold': () => inboxDecide('hold'),
  'ib-unhold': () => inboxDecide('unhold'),
  'ib-learn': () => inboxDecide('learn'),
  'f-kind': el => { S.ui.search.kind = el.dataset.v; render(); },
  'f-status': el => { S.ui.search.status = el.dataset.v; render(); },
  'f-tag': el => { S.ui.search.tag = S.ui.search.tag === el.dataset.v ? null : el.dataset.v; render(); },
  'f-more': () => { S.ui.search.moreTags = !S.ui.search.moreTags; render(); },
  back: () => { if (history.length > 1) history.back(); else go('#/search'); },
  limit: async el => {
    const n = Math.max(0, Math.min(20, S.settings.newPerDay + Number(el.dataset.d)));
    await saveSettings({ newPerDay: n });
    render();
  },
  'demo-on': async () => {
    const { demoCards } = await import('./demo.js');
    await store.replaceCards(demoCards());
    await Promise.all([store.clear('outbox'), store.clear('log')]);
    await saveSettings({ demo: true });
    await store.put('meta', { date: srs.todayStr(), newDone: 0 }, 'daily');
    await loadAll();
    go('#/today');
  },
  'demo-off': async () => {
    await Promise.all([store.clear('cards'), store.clear('outbox'), store.clear('log')]);
    await saveSettings({ demo: false });
    await loadAll();
    if (configured()) runSync();
    go('#/today');
  },
};
Object.assign(actions, {
  'retry-screen': () => render(),
  'ca-play': async el => {
    const ok = await cardAudio.play(el.dataset.id, el.dataset.k);
    const ss = S.session;
    if (ok && ss && route().name === 'review' && !ss.flipped && el.dataset.k === 'ex') { ss.plays = (ss.plays || 0) + 1; render(); }
  },
  'r2-link': () => { cloud.connect(); render(); },
  'r2-mode': () => { cloud.mode(); render(); },
  'r2-off': () => { cloud.stop(); render(); },
  'r2-sync': async () => {
    await cloud.sync(true);
    if (route().name==='settings' && !app.querySelector('input:focus')) render();
  },
  'ca-drive': () => importCardAudio(null),
  'ca-check': inspectAudio,
  'conn-reload': async () => {
    try {
      await reloadConnection();
      if (configured()) S.ui.connDraft = null;
      S.ui.connMsg = configured() ? {ok:true, text:'保存済みの接続情報を読み込みました。'} :
        {ok:false, text:'この環境には接続情報がありません。いつものブラウザ・プロフィールで開くか、10_API設定から再接続してください。'};
    } catch {
      S.ui.connMsg = {ok:false,text:'端末の保存領域を開けません。データを消さずにアプリを開き直してください。'};
    }
    render();
  },
  'ca-import': () => document.getElementById('ca-file')?.click(),
  'ca-list': () => {
    S.ui.caList = !S.ui.caList;
    const top = app.querySelector('.scroll')?.scrollTop || 0;
    render();
    app.querySelector('.scroll')?.scrollTo(0, top);
  },
  lead: el => {
    setLeadKeep(Number(el.dataset.v));
    const top = app.querySelector('.scroll')?.scrollTop || 0;
    render();
    app.querySelector('.scroll')?.scrollTo(0, top);
  },
  'ca-clear': async () => {
    if (S.ui.caBusy) return;
    cloud?.stop();
    await cardAudio.clear();
    S.ui.caMsg = { ok: true, text: 'このスマホの音声を消しました' };
    render();
  },
});

initFuri();

app.addEventListener('click', e => {
  const fam = e.target.closest('a.fam-link');
  if (fam) {
    const r = route();
    S.ui.familyFrom = r.name === 'card' ? r.arg : (S.session ? S.session.ids[S.session.i] : null);
  }
  const el = e.target.closest('[data-act]');
  if (!el || el.tagName === 'INPUT') return;
  const fn = actions[el.dataset.act];
  if (fn) { e.preventDefault(); fn(el); }
});

app.addEventListener('change', async e => {
  if (['sp-voice', 'sp-sr', 'sp-wh', 'sp-over'].includes(e.target.dataset.act)) { speak.onChange(e.target); return; }
  if (e.target.dataset.act === 'bjt-part') { bjt.actions['bjt-part'](e.target); return; }
  if (e.target.id === 'ca-file') {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) importCardAudio(file);
    return;
  }
  if (e.target.dataset.act === 'listenFirst') {
    await saveSettings({ listenFirst: e.target.checked });
    return;
  }
  if (e.target.dataset.act === 'rootFirst') {
    await saveSettings({ rootFirst: e.target.checked });
  }
});

app.addEventListener('input', e => {
  if (e.target.form?.dataset.form === 'conn') {
    const fields = e.target.form.elements;
    S.ui.connDraft = {apiUrl:fields.apiUrl.value, token:fields.token.value};
    S.ui.connMsg = null;
  }
  if (e.target.id === 'q') {
    S.ui.search.q = e.target.value;
    const box = document.getElementById('results');
    if (box) box.innerHTML = resultsHtml();
  }
});

app.addEventListener('submit', e => {
  const form = e.target.closest('[data-form]');
  if (!form) return;
  e.preventDefault();
  if (form.dataset.form === 'conn') saveConnection(form);
  else if (form.dataset.form.startsWith('bjt-')) bjt.onSubmit(form);
  else speak.onSubmit(form);
});

window.addEventListener('hashchange', render);

/* ============================== 「戻る」2回で終了 ==============================
   「今日」で一度戻ったら、2 秒間は起点に留める。次の操作は端末に任せる。 */
let toastTimer = null;

function toast(text, ms = 2000) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

function setupBackToExit() {
  const start = location.hash || '#/today';
  let timer;
  function cancel() {
    if (timer) document.getElementById('toast')?.classList.remove('show');
    clearTimeout(timer);
    timer = null;
  }
  function arm() {
    cancel();
    if (history.state?.grassRoot && route().name === 'today') {
      history.pushState({ grassTrap: true }, '', '#/today');
      markHome();
    }
  }
  function markHome() {
    const nav = window.navigation;
    if (nav?.currentEntry && nav.updateCurrentEntry)
      nav.updateCurrentEntry({state:{...nav.currentEntry.getState(),grassTrap:true,grassHomeKey:nav.currentEntry.key}});
  }
  // Reuse the first Today entry across reloads and returns from practice pages.
  function homeEntry() {
    const nav = window.navigation;
    if (!nav?.currentEntry) return;
    return nav.entries().find(e => e.index <= nav.currentEntry.index &&
      e.url && new URL(e.url).pathname === location.pathname && e.getState()?.grassHomeKey === e.key);
  }
  function returnHome() {
    if (route().name !== 'today' || history.state?.grassRoot) return;
    const home = homeEntry();
    if (home && home.index < window.navigation.currentEntry.index)
      history.go(home.index - window.navigation.currentEntry.index);
    else if (!home && !history.state?.grassTrap) {
      history.replaceState({ grassRoot: true }, '', '#/today');
      arm();
    }
  }
  if (history.state?.grassTrap) markHome();
  if (history.state?.grassRoot) arm();
  else if (!history.state?.grassTrap && !homeEntry()) {
    history.replaceState({ grassRoot: true }, '', '#/today');
    arm();
    if (start !== '#/today') history.pushState(null, '', start);
  } else returnHome();
  window.addEventListener('popstate', e => {
    cancel();
    if (!e.state?.grassRoot || route().name !== 'today') return;
    toast(walk?.active() ? 'もう一度「戻る」で終了します（散歩モードも止まります）' : 'もう一度「戻る」で終了します');
    // history.back() cannot exit a standalone app at its first entry.
    timer = setTimeout(arm, 2000);
  });
  window.addEventListener('hashchange', returnHome);
  window.addEventListener('pagehide', cancel);
  window.addEventListener('pageshow', e => { if (e.persisted) arm(); });
}
function requestPersistence() {
  // Best effort, on a successful connection or after first paint, never a startup dependency.
  navigator.storage?.persisted?.().then(ok => ok || navigator.storage.persist?.()).catch(() => {});
}
function rememberSheet() {
  try { localStorage.setItem('grass.sheet.seen','1'); } catch {}
}
const sheetChannel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('grass-sheet') : null;
if (sheetChannel) sheetChannel.onmessage = e => {
  if (e.data === 'saved' && started) resumeSheet();
};
async function reloadConnection() {
  const prev = S.settings;
  const saved = await store.settings();
  if (prev !== S.settings || !saved.apiUrl || !saved.token) return false;
  const changed = saved.apiUrl !== prev.apiUrl || saved.token !== prev.token || saved.demo !== prev.demo;
  if (changed) S.settings = { ...DEFAULT_SETTINGS, ...saved };
  return changed;
}
async function resumeSheet() {
  if (!started) return;
  const changed = await reloadConnection().catch(() => false);
  if (changed) {
    if (route().name === 'review') refreshSyncBits();
    else if (route().name !== 'settings' || !app.querySelector('input:focus')) render();
  }
  const today = srs.todayStr();
  if (S.daily.date !== today) { S.daily = { date: today, newDone: 0 }; if (route().name === 'today') render(); }
  if (changed || needsSheetSync()) runSync();
}
window.addEventListener('online', () => resumeSheet());
window.addEventListener('pageshow', e => { if (e.persisted) resumeSheet(); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') resumeSheet();
});

/* ============================== 起動 ============================== */

(async function boot() {
  try {
    await loadAll();
    performance.mark('grass-local-ready');
    const query = new URLSearchParams(location.search);
    if (['url','text','title'].some(k => query.has(k))) {
      await ensure('raw');
      raw.takeShare();
    }
    started = true;
  } catch (e) {
    app.innerHTML = `<div class="empty"><h2>データを開けません</h2><p>${esc(e.message)}</p></div>`;
    return;
  }
  const r = route().name;
  if (r === 'review' || r === 'done') location.replace('#/today');
  if (r === 'drill') location.replace('#/speak');
  // 星図・場面から来たときは、戻る操作でその練習に直接戻す。
  const source = new URLSearchParams(location.search).get('from');
  const fromPractice = (r === 'card' && ['atlas','life'].includes(source))
    || (r === 'speak' && route().arg.startsWith('life/'));
  if (!fromPractice) setupBackToExit();
  await render();
  afterPaint(() => {
    setTimeout(()=>initCloud().catch(()=>{}),2000);
    const fonts = document.getElementById('grass-fonts');
    if (fonts) fonts.media = 'all';
    if (configured() && !S.settings.demo) {
      rememberSheet();
      store.settings({}).catch(() => {});
      requestPersistence();
      if (needsSheetSync()) runSync();
    }
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.addEventListener('message', e => {
      if (e.source !== navigator.serviceWorker.controller || e.data?.type !== 'grass:version') return;
      const label = document.getElementById('grass-version');
      if (label) label.textContent = 'Grass ' + e.data.version;
    });
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (document.getElementById('grass-version')) requestVersion();
      if (S.ui.connDraft) return;
      if (!hadController || reloaded || S.ui.caBusy || ['review', 'drill', 'bjt', 'katsuyo', 'repro', 'walk'].includes(route().name) || walk?.active()) return;   // 復習・練習の途中では再読み込みしない
      reloaded = true;
      location.reload();
    });
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
