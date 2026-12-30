import { skipLead } from './lead.js';
// カードの音声（v1.4.0）：このスマホの中だけに置く
//   PC の tools/make_card_audio.py が作った「音声パック」（.pack）を、設定から読み込む。
//   音声は Cache Storage の grass-audio-cards に入れ、ネットには出さない（公開リポジトリにも置かない）。
//
// パックの形：'GRASSPK1'（8バイト）＋ ヘッダ長（4バイト・リトルエンディアン）＋ ヘッダ JSON ＋ 音声データ
//   ヘッダ.files：{ "カードID:キー": { name, text, off, len } }
//   キー：w（表現）・ex（自分の例文）・okN（合わない使い方の正しい言い方）・cN（よく合う組み合わせ）

const CACHE = 'grass-audio-cards';
const PREFIX = 'local-audio/';
const MAGIC = 'GRASSPK1';

export function createCardAudio({ store }) {
  const A = { header: null };
  let player = null;
  let playerUrl = null;

  let revision = 0, loaded = false, refreshing;
  function setHeader(header) {
    revision++;
    A.header = header;
    loaded = true;
  }
  function load() {
    const before = revision;
    if (refreshing) return refreshing;
    refreshing = store.get('meta', 'cardAudio').then(header => {
      if (revision === before) setHeader(header || null);
    }).finally(() => { refreshing = null; });
    return refreshing;
  }
  function refresh() {
    if (loaded && !refreshing) load().catch(() => {});
  }
  // The Today screen does not read the index. Already-open drills pick up
  // newly imported recordings when returning from the settings tab.
  globalThis.document?.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  globalThis.window?.addEventListener?.('pageshow', e => { if (e.persisted) refresh(); });
  function exclusive(job) {
    return globalThis.navigator?.locks?.request
      ? navigator.locks.request('grass-audio-import', job) : job();
  }

  const has = (id, key) => !!A.header?.files?.[`${id}:${key}`];
  const count = () => Object.keys(A.header?.files || {}).length;
  const info = () => A.header;

  const clipURL = name => new URL(PREFIX + encodeURIComponent(name), location.href).href;
  async function cachedURLs(cache) {
    return new Set((await cache.keys()).map(req => req.url));
  }
  // Scan only cache keys, never read the audio bodies during reconciliation.
  async function inspect() {
    const urls = await cachedURLs(await caches.open(CACHE));
    const names = new Set(Object.values(A.header?.files || {}).map(f => f.name));
    let missing = 0;
    for (const name of names) if (!urls.has(clipURL(name))) missing++;
    return {total:names.size, missing, saved:urls.size};
  }
  async function complete() {
    const {total, missing} = await inspect();
    return total > 0 && !missing;
  }

  // Keep the range reader sequential. Write a small batch in parallel, and
  // never publish the new manifest until every clip has been stored.
  async function importPack(file, onProgress = () => {}) {
    return exclusive(() => install(file, onProgress));
  }
  async function install(file, onProgress) {
    if (!('caches' in window)) throw new Error('このブラウザでは音声を保存できません');
    const read = file.read || ((at, len) => file.slice(at, at + len).arrayBuffer());
    const prefix = await read(0, 12);
    if (prefix.byteLength !== 12 || new TextDecoder().decode(prefix.slice(0,8)) !== MAGIC)
      throw Error('Grass の音声パックではありません');
    const hlen = new DataView(prefix).getUint32(8, true);
    const base = 12 + hlen;
    if (base >= file.size || hlen > 32 * 1024 * 1024) throw Error('音声パックのヘッダーが不正です');
    const header = JSON.parse(new TextDecoder().decode(await read(12, hlen)));
    const entries = Object.entries(header.files || {});
    if (!entries.length) throw Error('音声パックが空です。');
    const unique = new Map();
    for (const [,f] of entries) {
      if (!f || typeof f.name !== 'string' || !f.name || f.name==='.' || f.name==='..' ||
          !Number.isSafeInteger(f.off) || !Number.isSafeInteger(f.len) ||
          f.off < 0 || f.len < 1 || base + f.off + f.len > file.size)
        throw Error('音声パックが空か、途中で切れています。');
      if (!unique.has(f.name)) unique.set(f.name, f);
    }
    const type = header.type || 'audio/mpeg';
    const cache = await caches.open(CACHE);
    const existing = await cachedURLs(cache);
    const pending = [];
    for (const f of unique.values()) {
      const url = clipURL(f.name);
      if (!existing.delete(url)) pending.push({...f,url});
    }
    pending.sort((a,b) => a.off - b.off);
    const reused = unique.size - pending.length;
    let n = 0;
    onProgress(n, pending.length, reused);
    while (n < pending.length) {
      // Coalesce consecutive clips in a single file read. Never bridge a
      // gap containing previously stored recordings.
      const first = pending[n].off;
      let size = 0, end = n;
      while (end < pending.length && end - n < 8) {
        const f = pending[end];
        if (end > n && (f.off !== first + size || size + f.len > 1024 * 1024)) break;
        size += f.len;
        end++;
      }
      const data = await read(base + first, size);
      if (data.byteLength !== size) throw Error('音声が途中で切れています。');
      const results = await Promise.allSettled(pending.slice(n,end).map(async f => {
        const clip = new Uint8Array(data, f.off - first, f.len);
        await cache.put(f.url, new Response(clip, {headers:{'Content-Type':type}}));
      }));
      const failed = results.find(r => r.status === 'rejected');
      if (failed) throw failed.reason;
      n = end;
      onProgress(n, pending.length, reused);
    }
    await file.verify?.();
    const slim = { ...header, driveVersion: file.driveVersion || null,
      files: Object.fromEntries(entries.map(([key, f]) => [key, {name:f.name}])),
      lastImport:{written:n,reused}, loadedAt:Date.now() };
    await store.put('meta', slim, 'cardAudio');
    setHeader(slim);
    // A failed install leaves the last working index and its recordings intact.
    const stale = Array.from(existing);
    for (let i=0; i<stale.length; i+=8)
      await Promise.allSettled(stale.slice(i,i+8).map(url => cache.delete(url)));
    try { await navigator.storage?.persist?.(); } catch { /* optional */ }
    return entries.length;
  }

  async function clear() {
    return exclusive(async () => {
      if ('caches' in window) await caches.delete(CACHE);
      await store.put('meta', null, 'cardAudio');
      setHeader(null);
    });
  }

  /** 鳴らす。成功したら true */
  async function play(id, key) {
    if (refreshing) await refreshing.catch(() => {});
    const f = A.header?.files?.[`${id}:${key}`];
    if (!f || !('caches' in window)) return false;
    try {
      const cache = await caches.open(CACHE);
      const res = await cache.match(PREFIX + encodeURIComponent(f.name));
      if (!res) return false;
      const blob = await res.blob();
      if (player) player.pause();
      if (playerUrl) URL.revokeObjectURL(playerUrl);
      playerUrl = URL.createObjectURL(blob);
      player = new Audio(playerUrl);
      skipLead(player);                    // 頭の無音を短くする（v1.19.0）
      await player.play();
      return true;
    } catch (e) {
      return false;
    }
  }

  /** 散歩モード用：音声の一時 URL（使い終わったら呼び出し側で revoke する）。なければ null */
  async function url(id, key) {
    if (refreshing) await refreshing.catch(() => {});
    const f = A.header?.files?.[`${id}:${key}`];
    if (!f || !('caches' in window)) return null;
    try {
      const res = await (await caches.open(CACHE)).match(PREFIX + encodeURIComponent(f.name));
      return res ? URL.createObjectURL(await res.blob()) : null;
    } catch (e) {
      return null;
    }
  }

  function installCloud(prepare) {
    return exclusive(async () => {
      const previous=await store.get('meta','cardAudio');
      const cache=await caches.open(CACHE);
      const result=await prepare({previous,cache,clipURL});
      if (!result) return null;
      await store.put('meta',result.header,'cardAudio');
      setHeader(result.header);
      const stale=[...result.stale];
      for (let i=0;i<stale.length;i+=8)
        await Promise.allSettled(stale.slice(i,i+8).map(url=>cache.delete(url)));
      return result.header;
    });
  }

  return { installCloud, load, has, count, info, inspect, complete, importPack, clear, play, url };
}
