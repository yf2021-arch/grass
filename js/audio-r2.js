const valid = h => /^[a-f0-9]{64}$/.test(h);
async function hash(data) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),
    x=>x.toString(16).padStart(2,'0')).join('');
}
export async function pull({url,key}, audio, manual, status, signal) {
  async function get(path) {
    const res=await fetch(url+'/'+path,{redirect:'error',cache:'no-store',credentials:'omit',
      headers:{Authorization:'Bearer '+key},signal:AbortSignal.any([signal,AbortSignal.timeout(45000)])});
    if (!res.ok) throw Error('R2 HTTP '+res.status);
    return res.arrayBuffer();
  }
  const decode=b=>new TextDecoder().decode(b);
  const rev=decode(await get('latest'));
  if (!valid(rev)) throw Error('版情報エラー');
  return audio.installCloud(async ({previous,cache,clipURL})=>{
    if (!manual && previous?.r2===rev) return null;
    const raw=await get('index/'+rev);
    if (await hash(raw)!==rev) throw Error('索引エラー');
    const header=JSON.parse(decode(raw));
    const files={}, unique=new Map(), stale=new Set((await cache.keys()).map(r=>r.url));
    const prior=new Map(Object.values(previous?.files||{}).map(f=>[f.digest,f.name]));
    for (const [id,f] of Object.entries(header.files)) {
      if (!valid(f.hash)) throw Error('音声IDエラー');
      unique.set(f.hash,f.source);
    }
    if (!unique.size) throw Error('空の索引');
    const names=new Map(), items=[...unique];
    let written=0;
    for (let i=0;i<items.length;i+=4) {
      signal.throwIfAborted();
      if (i%40===0) status('照合 '+i+' / '+items.length+' · 受信 '+written);
      await Promise.all(items.slice(i,i+4).map(async ([sha,source])=>{
        let name=prior.get(sha)||sha;
        if (!stale.has(clipURL(name))) name=sha;
        // First migration can retain the Drive clip without copying its bytes.
        if (!stale.has(clipURL(name)) && stale.has(clipURL(source))) {
          const old=await cache.match(clipURL(source));
          if (old && await hash(await old.arrayBuffer())===sha) name=source;
        }
        if (!stale.delete(clipURL(name))) {
          const bytes=await get('objects/'+sha);
          if (await hash(bytes)!==sha) throw Error('音声の検証エラー');
          await cache.put(clipURL(sha),new Response(bytes,{headers:{'Content-Type':header.type}}));
          written++;
        }
        names.set(sha,name);
      }));
    }
    signal.throwIfAborted();
    for (const [id,f] of Object.entries(header.files))
      files[id]={name:names.get(f.hash),digest:f.hash};
    return {header:{...header,files,r2:rev,loadedAt:Date.now(),
      lastImport:{written,reused:items.length-written}},stale};
  });
}

export function setupCloud(audio) {
  const slot='grass.cloud.audio.v1';
  let busy, timer;
  const checked = slot+'.checkedAt';
  const config=()=>JSON.parse(localStorage.getItem(slot)||'null');
  function buttonState() {
    const btn=document.querySelector('[data-act="r2-sync"]');
    if (btn) {
      btn.disabled=!!busy;
      btn.textContent=busy?'同期中…':'今すぐ同期';
    }
  }
  function status(msg) {
    buttonState();
    const el=document.getElementById('r2-status');
    if (el) el.textContent=msg;
    sessionStorage.setItem(slot,msg);
  }
  function schedule(delay=5000) {
    clearTimeout(timer);
    timer=setTimeout(()=>sync(false),delay);
  }
  async function sync(manual) {
    const cfg=config();
    if (busy || !cfg) return;
    if (!manual && (document.hidden || !navigator.onLine || cfg.mode==='manual')) return;
    if (!manual) {
      const remaining=600000-(Date.now()-Number(sessionStorage.getItem(checked)));
      if (remaining>0 && remaining<=600000) return schedule(remaining);
    }
    if (!manual && cfg.mode==='wifi' && navigator.connection?.type!=='wifi')
      return status('Wi-Fi 未確認 · 手動同期できます');
    busy=new AbortController();
    status('確認中…');
    try {
      const result=await pull(cfg,audio,manual,status,busy.signal);
      if (!busy.signal.aborted) sessionStorage.setItem(checked,String(Date.now()));
      status('同期済み · 受信 '+(result?.lastImport.written||0)+' 件');
    } catch (e) {
      if (!busy.signal.aborted) status('同期失敗 · '+e.message);
    } finally { busy=null; buttonState(); schedule(600000); }
  }
  function stop() {
    busy?.abort();
    sessionStorage.removeItem(checked);
    localStorage.removeItem(slot);
    status('未接続');
  }
  function connect() {
    const code=prompt('PC のペアリングコードを貼り付け');
    if (!code) return;
    const [url,key]=code.trim().split('|');
    if (!/^https:\/\/grass-private-audio\.[a-z0-9-]+\.workers\.dev$/.test(url) || !valid(key))
      return status('コードが正しくありません');
    busy?.abort();
    sessionStorage.removeItem(checked);
    localStorage.setItem(slot,JSON.stringify({url,key,mode:'manual'}));
    status('接続設定済み · 初回は手動同期');
  }
  function mode() {
    const cfg=config();
    if (!cfg) return status('未接続');
    const modes=['manual','wifi','auto'];
    cfg.mode=modes[(modes.indexOf(cfg.mode)+1)%3];
    localStorage.setItem(slot,JSON.stringify(cfg));
    if (cfg.mode==='manual') busy?.abort();
    schedule();
  }
  function panel() {
    const cfg=config();
    const label={manual:'手動',wifi:'Wi-Fi のみ',auto:'全回線'}[cfg?.mode];
    const main=cfg?'<button class="primary" style="width:100%" data-act="r2-sync">今すぐ同期</button>':
      '<button class="outline" style="width:100%" data-act="r2-link">PC とペアリング</button>';
    return main+'<p class="small" id="r2-status" role="status"></p>'+
      '<details><summary>音声の自動同期 · '+(label||'未設定')+'</summary>'+
      '<p class="small">初回は自宅で同期してください。自動同期はアプリ使用中のみ。Wi-Fi を判別できない端末では手動で同期できます。</p>'+
      (cfg?'<button class="outline" data-act="r2-link">再ペアリング</button><button class="outline" data-act="r2-mode">切替 · '+label+'</button><button class="outline" data-act="r2-off">接続解除</button>':'')+
      '</details>';
  }
  window.addEventListener('online',()=>schedule());
  document.addEventListener('visibilitychange',()=>{if (!document.hidden) schedule();});
  schedule(10000);
  return {sync,stop,connect,mode,panel,restore(){
    const el=document.getElementById('r2-status');
    buttonState();
    if (el) el.textContent=sessionStorage.getItem(slot)||(config()?'新しい音声と変更分を取得します。':'PC のペアリングコードを入力してください。');
  }};
}
