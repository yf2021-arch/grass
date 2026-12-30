// IndexedDB：スマホの中にカード・未送信の評価・設定・復習ログを保存する
//   cards  … シートのカード（キー：ID）
//   outbox … まだシートに送っていない進捗（自動採番）
//   meta   … 設定や同期時刻など（キー：名前）
//   log    … 復習の記録（今週のグラフ用）

const DB_NAME = 'grass';
const DB_VERSION = 1;
let dbPromise;

function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('cards')) db.createObjectStore('cards', { keyPath: 'ID' });
      if (!db.objectStoreNames.contains('outbox')) db.createObjectStore('outbox', { autoIncrement: true });
      if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
      if (!db.objectStoreNames.contains('log')) db.createObjectStore('log', { autoIncrement: true });
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onclose = () => { dbPromise = null; };
      db.onversionchange = () => { db.close(); dbPromise = null; };
      resolve(db);
    };
    req.onerror = () => { dbPromise = null; reject(req.error); };
  });
  return dbPromise;
}

function done(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function result(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getAll(store) {
  const db = await open();
  return result(db.transaction(store).objectStore(store).getAll());
}

export async function getAllWithKeys(store) {
  const db = await open();
  const os = db.transaction(store).objectStore(store);
  const [keys, values] = await Promise.all([result(os.getAllKeys()), result(os.getAll())]);
  return keys.map((key, i) => ({ key, value: values[i] }));
}

export async function get(store, key) {
  const db = await open();
  return result(db.transaction(store).objectStore(store).get(key));
}

export async function put(store, value, key) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).put(value, key);
  return done(tx);
}

export async function add(store, value) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).add(value);
  return done(tx);
}

export async function deleteKeys(store, keys) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  keys.forEach(k => os.delete(k));
  return done(tx);
}

// The log is append-only with auto-increment keys. Keep a small rolling projection
// without a DB version change (older open tabs can continue using version 1).
export async function recentLog(since) {
  const db = await open();
  const tx = db.transaction(['log','meta'], 'readwrite');
  const log = tx.objectStore('log'), meta = tx.objectStore('meta');
  const [snapshot, count] = await Promise.all([result(meta.get('recentLog')), result(log.count())]);
  const cached = snapshot && snapshot.since <= since && snapshot.count <= count ? snapshot : null;
  if (cached && cached.count === count && cached.since === since) return cached.rows;
  const range = cached?.last ? IDBKeyRange.lowerBound(cached.last, true) : undefined;
  let [added, tail] = await Promise.all([result(log.getAll(range)), result(log.openKeyCursor(null,'prev'))]);
  let prior = cached?.rows || [];
  if (cached && cached.count + added.length !== count) {
    prior = [];
    added = await result(log.getAll());
  }
  const rows = prior.concat(added).filter(e => e.date >= since).map(({date,used}) => ({date,used}));
  meta.put({since, count, last:tail?.key, rows}, 'recentLog');
  await done(tx);
  return rows;
}

export async function clear(store) {
  const db = await open();
  const tx = db.transaction(store === 'log' ? ['log','meta'] : store, 'readwrite');
  if (store === 'log') tx.objectStore('meta').delete('recentLog');
  tx.objectStore(store).clear();
  return done(tx);
}

/** カードを丸ごと入れ替える（同期のとき） */
export async function replaceCards(cards) {
  const db = await open();
  const tx = db.transaction('cards', 'readwrite');
  const os = tx.objectStore('cards');
  os.clear();
  cards.forEach(c => os.put(c));
  return done(tx);
}

/** カードの進捗を保存し、同じトランザクションで送信待ちに積む（デモ中は積まない） */
export async function saveProgress(card, progress, { queue = true } = {}) {
  const db = await open();
  const tx = db.transaction(['cards', 'outbox'], 'readwrite');
  tx.objectStore('cards').put({ ...card, ...progress });
  if (queue) tx.objectStore('outbox').add({ ID: card.ID, ...progress, at: Date.now() });
  return done(tx);
}

export async function count(store) {
  const db = await open();
  return result(db.transaction(store).objectStore(store).count());
}
// A stale page may change a preference after another page connected. Read and
// patch in one transaction. Only saveConnection supplies a new credential pair.
let connectionState = 'unknown';
export function connectionStatus() { return connectionState; }
export async function settings(patch) {
  const db = await open();
  const tx = db.transaction('meta', patch ? 'readwrite' : 'readonly');
  const meta = tx.objectStore('meta');
  const [current, connection] = await Promise.all([
    result(meta.get('settings')), result(meta.get('sheetConnection'))
  ]);
  const next = { ...current };
  const valid = v => typeof v?.apiUrl === 'string' && !!v.apiUrl.trim() &&
    typeof v.token === 'string' && !!v.token.trim();
  const primary = valid(current), backup = valid(connection);
  // Never splice credentials from different deployments. A surviving field
  // must match the backup, and recovery always takes both fields together.
  const recover = !primary && backup &&
    (!next.apiUrl || next.apiUrl === connection.apiUrl) &&
    (!next.token || next.token === connection.token);
  if (recover) Object.assign(next,{apiUrl:connection.apiUrl,token:connection.token});
  connectionState = recover ? 'recovered' : primary ? (backup ? 'both' : 'primary') :
    (next.apiUrl || next.token || connection?.apiUrl || connection?.token) ? 'partial' : 'missing';
  const missingBackup = primary && (!backup || current.apiUrl !== connection.apiUrl || current.token !== connection.token);
  if (patch && (recover || missingBackup || Object.keys(patch).length)) {
    if (('apiUrl' in patch || 'token' in patch) && !(patch.apiUrl && patch.token))
      throw Error('接続情報が不足しています');
    Object.assign(next, patch);
    if (valid(next) && (missingBackup || 'apiUrl' in patch))
      meta.put({apiUrl:next.apiUrl, token:next.token}, 'sheetConnection');
    meta.put(next, 'settings');
    await done(tx);
    if (valid(next)) connectionState = 'both';
  }
  return next;
}

// Update only this local exercise. A second tab cannot overwrite a newer attempt.
export async function updateLife(id, update) {
  const db = await open();
  const tx = db.transaction('meta', 'readwrite');
  const meta = tx.objectStore('meta');
  const req = meta.get('lifeRecall1');
  let history;
  req.onsuccess = () => {
    history = req.result || {};
    history[id] = update(history[id]);
    meta.put(history, 'lifeRecall1');
  };
  await done(tx);
  return history;
}
