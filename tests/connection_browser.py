"""Run from the repo root with Python Playwright and Chromium. No external traffic."""
from pathlib import Path
import shutil, os, json, struct, base64
from playwright.sync_api import sync_playwright

BASE = 'https://grass.test/'
URL = 'https://script.google.com/macros/s/example/exec'
PAIR = dict(apiUrl=URL, token='test-only')
def serve(route):
    url=route.request.url
    if url.startswith(URL) and route.request.method=='POST':
        req=json.loads(route.request.post_data)
        if req.get('action')=='audioUploadRead':
            header=json.dumps({'files':{'test:ex':{'name':'test.mp3','off':0,'len':3}}}).encode()
            pack=b'GRASSPK1'+struct.pack('<I',len(header))+header+b'abc'
            reply=dict(ok=True,version='test',size=len(pack))
            if 'offset' in req:
                reply.update(offset=req['offset'],data=base64.b64encode(pack[req['offset']:]).decode())
            return route.fulfill(json=reply,headers={'Access-Control-Allow-Origin':'*'})
    if url.startswith(URL):
        return route.fulfill(status=503,headers={'Access-Control-Allow-Origin':'*'},body='offline')
    file=url.removeprefix(BASE).split('?')[0] or 'index.html'
    if url.startswith(BASE) and (file=='index.html' or file.startswith('js/')) and Path(file).is_file():
        return route.fulfill(path=file)
    route.abort()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    ctx=browser.new_context(service_workers='block')
    ctx.route('**/*',serve)
    def open_page():
        page=ctx.new_page()
        page.set_default_timeout(3500)
        page.on('pageerror',lambda e:print('page error',e))
        page.goto(BASE+'#/settings')
        page.wait_for_selector('[name=apiUrl]')
        return page
    p=open_page()
    def state():
        return p.evaluate("""()=>[!!document.querySelector('[name=apiUrl]').value,
          !!document.querySelector('[name=token]').value,!document.querySelector('[data-act=ca-drive]').disabled]""")
    def seed(primary,backup):
        p.evaluate("""async ([s,b])=>{const m=await import('./js/store.js');
          await m.put('meta',s,'settings');await m.put('meta',b,'sheetConnection')}""",[primary,backup])
        p.reload()
        p.wait_for_selector('[name=apiUrl]')
        p.wait_for_timeout(170)
    on=[True,True,True]
    assert state()==[False]*3
    seed(PAIR,PAIR)
    assert state()==on
    assert p.evaluate("async()=> (await (await import('./js/store.js')).get('meta','sync')).ok===false")
    print('HTTP 503 retained credentials')
    p.locator('[data-act=ca-drive]').click()
    p.wait_for_function("document.body.innerText.includes('保存 1件')")
    assert state()==on
    p.reload()
    p.wait_for_selector('[name=apiUrl]')
    assert state()==on
    print('Drive pack imported, connection retained after reload')
    for partial in [{},{'token':PAIR['token']},{'apiUrl':URL}]:
        seed(partial,PAIR)
        print('primary',list(partial),'URL/token/Drive',state())
        assert state()==on
    seed({'apiUrl':URL+'2'},PAIR)
    assert state()[2] is False
    seed({},None)
    other=open_page()
    other.evaluate("async pair=> (await import('./js/store.js')).settings(pair)",PAIR)
    p.evaluate("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
    p.wait_for_timeout(250)
    print('restored window',state())
    assert state()==on
    p.locator('[name=apiUrl]').fill(URL+'-draft')
    p.locator('[data-act=limit]').first.click()
    assert p.locator('[name=apiUrl]').input_value()==URL+'-draft'
    p.reload()
    p.wait_for_selector('[name=apiUrl]')
    assert p.locator('[name=apiUrl]').input_value()==URL
    print('draft survived render without changing saved pair')
    browser.close()
