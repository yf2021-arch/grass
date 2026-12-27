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

  async function load() {
    A.header = (await store.get('meta', 'cardAudio')) || null;
  }

  const has = (id, key) => !!A.header?.files?.[`${id}:${key}`];
  const count = () => Object.keys(A.header?.files || {}).length;
  const info = () => A.header;

  const clipURL = name => new URL(PREFIX + encodeURIComponent(name), location.href).href;
  async function cachedURLs(cache) {
    return new Set((await cache.keys()).map(req => req.url));
  }
  async function complete() {
    const urls = await cachedURLs(await caches.open(CACHE));
    return count() > 0 && Object.values(A.header.files).every(f => urls.has(clipURL(f.name)));
  }

  async function importPack(file, onProgress = () => {}) {
    if (!('caches' in window)) throw new Error('このブラウザでは音声を保存できません');
    const read = file.read || ((at, len) => file.slice(at, at + len).arrayBuffer());
    const prefix = await read(0, 12);
    if (prefix.byteLength !== 12 || new TextDecoder().decode(prefix.slice(0,8)) !== MAGIC)
      throw Error('Grass の音声パックではありません');
    const hlen = new DataView(prefix).getUint32(8, true);
    const base = 12 + hlen;
    if (base >= file.size || hlen > 32 * 1024 * 1024) throw Error('音声パックのヘッダーが不正です');
    const header = JSON.parse(new TextDecoder().decode(await read(12, hlen)));
    const entries = Object.values(header.files || {});
    if (!entries.length || entries.some(f => !f || typeof f.name !== 'string' || !f.name ||
        !Number.isSafeInteger(f.off) || !Number.isSafeInteger(f.len) ||
        f.off < 0 || f.len < 1 || base + f.off + f.len > file.size))
      throw Error('音声パックが空か、途中で切れています。');
    const type = header.type || 'audio/mpeg';
    const cache = await caches.open(CACHE);
    const existing = await cachedURLs(cache);
    const want = new Set();
    let n = 0;
    for (const f of entries.sort((a,b) => a.off - b.off)) {
      const url = clipURL(f.name);
      if (!existing.has(url) && !want.has(url)) {
        onProgress(n, entries.length);
        const clip = await read(base + f.off, f.len);
        if (clip.byteLength !== f.len) throw Error('音声が途中で切れています。');
        await cache.put(url, new Response(clip, { headers: { 'Content-Type': type } }));
      }
      want.add(url);
      n++;
    }
    await file.verify?.();
    const slim = { ...header, driveVersion: file.driveVersion || null, files: Object.fromEntries(Object.entries(header.files).map(([k, v]) => [k, { name: v.name }])), loadedAt: Date.now() };
    await store.put('meta', slim, 'cardAudio');
    A.header = slim;
    // Only retire old clips after the new index has committed.
    for (const url of existing) if (!want.has(url)) await cache.delete(url).catch(() => {});
    try { await navigator.storage?.persist?.(); } catch (e) { /* 任意 */ }
    return n;
  }

  async function clear() {
    if ('caches' in window) await caches.delete(CACHE);
    await store.put('meta', null, 'cardAudio');
    A.header = null;
  }

  /** 鳴らす。成功したら true */
  async function play(id, key) {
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
    const f = A.header?.files?.[`${id}:${key}`];
    if (!f || !('caches' in window)) return null;
    try {
      const res = await (await caches.open(CACHE)).match(PREFIX + encodeURIComponent(f.name));
      return res ? URL.createObjectURL(await res.blob()) : null;
    } catch (e) {
      return null;
    }
  }

  return { load, has, count, info, complete, importPack, clear, play, url };
}
