// オフラインでも開けるように、アプリ本体をキャッシュする。
// アプリを更新したら VERSION を上げる（古いキャッシュは自動で消える）。

const VERSION = 'grass-v1.63.0';
self.addEventListener('message', event => {
  if (event.data === 'grass:get-version') {
    event.source?.postMessage({ type: 'grass:version', version: VERSION.slice('grass-'.length) });
  }
});

const SHELL = [
  './',
  './index.html',
  './duo.html', './css/duo.css', './js/duo/player.js', './js/duo/pictures.js', './js/duo/art.js', './js/duo/second.js', './js/duo/third.js', './js/duo/fourth.js', './js/duo/dialogues.js',
  './theater.html', './css/theater.css', './js/theater.js',
  './js/theater-deck.js', './js/theater-cues.js', './js/atlas-art.js',
  './essence.html',
  './grammar.html',
  './grammar-lab.html',
  './lab-talk.html', './js/lab-talk.js', './css/lab-talk.css',
  './css/grammar-lab.css',
  './js/grammar-lab.js',
  './js/lab-model.js',
  './js/lab-art.js',
  './css/grammar.css',
  './js/grammar.js',
  './js/grammar-art.js',
  './life.html',
  './css/life.css',
  './js/life.js',
  './js/life-branches.js',
  './js/life-links.js',
  './js/life-notebook.js',
  './js/life-memory.js',
  './js/life-deck.js',
  './js/life-walk.js',
  './js/life-new.js',
  './js/life-review.js',
  './js/life-count.js',
  './js/life-tree.js',
  './js/life-direction.js',
  './js/life-direction-art.js',
  './js/life-lab.js',
  './js/life-scenes.js',
  './js/creek.js',
  './flow.html',
  './js/flow-model.js',
  './js/flow-lab.js',
  './js/flow-deck.js',
  './js/flow-scenes.js',
  './css/flow.css',
  './verbs.html',
  './js/verbs-deck.js',
  './js/verbs-scenes.js',
  './js/scene-ink.js',
  './fit.html',
  './css/fit.css',
  './js/fit.js',
  './js/fit-scenes.js',
  './js/fit-deck.js',
  './js/recall-round.js',
  './last-seat.html',
  './css/last-seat.css',
  './js/last-seat.js',
  './js/last-seat-deck.js',
  './js/last-seat-art.js',
  './org.html',
  './css/org.css',
  './js/org.js',
  './js/org-model.js',
  './js/org-scenes.js',
  './js/essence.js?v=1.58.0',
  './js/essence-journey.js',
  './js/essence-stars.js?v=1.52.0',
  './js/essence-rehearse.js?v=1.41.0',
  './js/essence-lessons.js?v=1.56.0',
  './js/essence-audio.js',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/repro.js',
  './js/store.js',
  './js/srs.js',
  './js/sync.js',
  './js/demo.js',
  './js/visual.js',
  './js/speak.js',
  './js/voice.js',
  './js/whisper.js',
  './js/whisper-worker.js',
  './js/bjt.js',
  './js/bjt-learn.js',
  './js/bjt-j2-priority.js',
  './js/bjt-readings.js',
  './js/bjt-explanation-ruby.js',
  './js/bjt-yamato.js',
  './js/bjt-core-grammar.js',
  './js/bjt-core-vocab-1.js',
  './js/bjt-core-vocab-2.js',
  './js/bjt-core-vocab-3.js',
  './js/bjt-core-vocab-4.js',
  './js/bjt-core-vocab-5.js',
  './js/bjt-core-colloc-1.js',
  './js/bjt-core-colloc-2.js',
  './js/bjt-core-keigo.js',
  './js/katsuyo.js',
  './js/katsuyo-audio.js',
  './js/quiz.js',
  './js/walk.js',
  './js/raw.js',
  './js/source.js',
  './data/raw/clips.json',
  './js/cardaudio.js',
  './js/audio-drive.js',
  './js/audio-r2.js',
  './js/furi.js',
  './js/lead.js',
  './data/visuals.json',
  './data/chunks.json',
  './data/dbms-meeting.json',
  './data/quiz/bjt.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];
const FONT_CACHE = 'grass-fonts';
const AUDIO_CACHE = 'grass-audio';
const CARD_AUDIO_CACHE = 'grass-audio-cards';
const KATSUYO_AUDIO_CACHE = 'grass-audio-katsuyo';   // 活用ドリルの音声（data/katsuyo-audio）
const LIB_CACHE = 'grass-lib';                  // Whisper のライブラリ（jsDelivr・版の付いたファイルなので、取り直さない）
const MODEL_CACHE = 'transformers-cache';       // Whisper のモデル（Transformers.js が入れる）。アプリを更新しても消さない   // カードの音声（スマホに読み込んだもの）。絶対に消さない   // 話す練習の音声。アプリを更新しても残す（古いファイルはアプリ側が片付ける）

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(path => new Request(path, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => ![VERSION, FONT_CACHE, AUDIO_CACHE, CARD_AUDIO_CACHE, KATSUYO_AUDIO_CACHE, LIB_CACHE, MODEL_CACHE].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// A release is populated before activation. Never mix module versions on a cache hit.
const shellPaths = new Set(SHELL.map(path => new URL(path, self.location.href).href));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;                 // シートとの通信（POST）は触らない
  const url = new URL(req.url);

  // Google Fonts：一度読んだら保存しておく
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async cache => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Whisper のライブラリ（jsDelivr・版を固定した URL）は、キャッシュ優先
  // （ONNX Runtime の .wasm 本体 27MB は Transformers.js が transformers-cache に入れるので、ここでは .mjs と .js だけ。二重に持たない）
  const lib = url.hostname === 'cdn.jsdelivr.net'
    && (url.pathname.startsWith('/npm/@huggingface/transformers@') || url.pathname.startsWith('/npm/onnxruntime-web@'))
    && /\.m?js$/.test(url.pathname);
  if (lib) {
    event.respondWith(
      caches.open(LIB_CACHE).then(async cache => {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok && res.status === 200) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 音声：キャッシュ優先。ファイル名に文の記号が入っているので、一度取ったら取り直さない
  const audioDir = url.pathname.match(/\/data\/(audio|katsuyo-audio)\/[^/]+\.(mp3|wav)$/);
  if (audioDir) {
    event.respondWith(
      caches.open(audioDir[1] === 'audio' ? AUDIO_CACHE : KATSUYO_AUDIO_CACHE).then(async cache => {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok && res.status === 200) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Only immutable release files use cache-first. Query strings on navigation
  // carry share/card state, which the app reads from the original address.
  const asset = new URL(req.url);
  if (req.mode === 'navigate') { asset.search = ''; asset.hash = ''; }
  if (shellPaths.has(asset.href)) {
    event.respondWith(caches.open(VERSION).then(async cache => {
      const hit = await cache.match(asset.href);
      if (hit) return hit;
      const response = await fetch(req);
      if (response.ok) await cache.put(asset.href, response.clone()).catch(() => {});
      return response;
    }));
    return;
  }

  // Other local resources retain network-first semantics.
  event.respondWith(
    caches.open(VERSION).then(async cache => {
      try {
        const res = await fetch(req, { cache: 'no-cache' });
        if (res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        if (req.mode === 'navigate') return (await cache.match('./index.html')) || new Response('', { status: 504 });
        return new Response('', { status: 504 });
      }
    }),
  );
});
