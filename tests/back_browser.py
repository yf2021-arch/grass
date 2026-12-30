"""Playwright navigation regression with no external network requests."""
import os, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
base='https://grass.test/'
def serve(route):
    url=route.request.url
    if url.startswith(base+'audio/'):
        import hashlib,json
        clip=b'test-clip'
        sha=hashlib.sha256(clip).hexdigest()
        data=json.dumps({'files':{'a:ex':{'hash':sha,'source':'a.mp3'}},'type':'audio/mpeg'}).encode()
        rev=hashlib.sha256(data).hexdigest()
        name=url.split('/audio/')[1]
        audio.append(name)
        return route.fulfill(body={'latest':rev.encode(),'objects/'+sha:clip,'index/'+rev:data}[name])
    if url.startswith('https://script.google.com/'):
        pulls.append(route.request.method)
        return route.fulfill(json={'ok':True,'cards':[]},headers={'Access-Control-Allow-Origin':'*'})
    if url==base+'outside.html':
        return route.fulfill(content_type='text/html',body='outside')
    name=url.removeprefix(base).split('?')[0] or 'index.html'
    if url.startswith(base) and (name=='index.html' or name.startswith('js/')) and Path(name).is_file():
        return route.fulfill(path=name)
    route.abort()
pulls=[]
audio=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    ctx=browser.new_context(service_workers='block')
    ctx.route('**/*',serve)
    p=ctx.new_page()
    p.set_default_timeout(4000)
    p.on('pageerror',lambda e:print('error',e))
    def guard():
        p.wait_for_function('history.state?.grassTrap && document.querySelector("#app").children.length')
    def first():
        p.evaluate('history.back()')
        p.wait_for_selector('#toast.show')
        assert p.evaluate('history.state.grassRoot && location.hash==="#/today"')
    p.goto(base+'outside.html')
    p.goto(base+'#/today')
    guard()
    idx=p.evaluate('navigation.currentEntry.index')
    p.reload()
    guard()
    assert p.evaluate('navigation.currentEntry.index')==idx
    p.evaluate("location.hash='#/settings'")
    p.wait_for_selector('input[name=token]')
    p.evaluate("location.hash='#/today'")
    guard()
    assert p.evaluate('navigation.currentEntry.index')==idx
    first()
    guard()
    first()
    p.go_back()
    assert p.url==base+'outside.html'
    p.goto(base+'#/settings')
    p.wait_for_selector('input[name=token]')
    p.go_back()
    guard()
    assert not p.locator('#toast.show').count()
    first()
    p.go_back()
    assert p.url==base+'outside.html'
    print('OK: reload, home, timeout, double back and deep link')
    p.goto(base+'#/today')
    guard()
    p.evaluate('''async()=> (await import('./js/store.js')).settings({apiUrl:'https://script.google.com/macros/s/fixture/exec',token:'test'})''')
    p.reload()
    p.wait_for_function("sessionStorage.getItem('grass.sheet.syncedAt')")
    guard()
    p.goto(base+'outside.html')
    p.goto(base+'#/today')
    guard()
    p.wait_for_timeout(500)
    assert pulls==['POST'],pulls
    p.evaluate("location.hash='#/settings'")
    p.click('[data-act=sync]')
    p.wait_for_timeout(400)
    assert pulls==['POST','POST'],pulls
    print('OK: one pull across documents, manual sync still works')
    p.wait_for_selector('[data-act=r2-link]')
    p.evaluate("localStorage.setItem('grass.cloud.audio.v1',JSON.stringify({url:location.origin+'/audio',key:'fixture',mode:'manual'}))")
    p.reload()
    p.wait_for_selector('[data-act=r2-sync]')
    assert p.locator('section button').first.get_attribute('data-act')=='r2-sync'
    p.get_by_role('button',name='今すぐ同期',exact=True).click()
    p.wait_for_function("document.querySelector('#r2-status')?.textContent.includes('受信 1 件')")
    assert len(audio)==3 and len(pulls)==2
    p.click('[data-act=r2-sync]')
    p.wait_for_function("document.querySelector('#r2-status')?.textContent.includes('受信 0 件')")
    assert len(audio)==5 and len(pulls)==2
    print('OK: top sync only requests R2, then reuses the clip')
    browser.close()
