"""Optional browser smoke checks; requires playwright and Chromium installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,math
root=Path(__file__).resolve().parents[1]
checks=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1150,'height':850})
    errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
    page.set_content((root/'assets/interactive-preview.html').read_text(),wait_until='load')
    def verify():
        global checks
        assert page.locator('#graph path').count()>=1 and page.locator('#results .result').count()>=1
        assert 'NaN' not in page.locator('#graph').inner_html() and 'Infinity' not in page.locator('#graph').inner_html()
        assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
        assert not errors,errors
        checks+=1
    def setv(k,v):page.locator('#input-'+k).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));}',str(v))
    def select(k):page.locator(f'button[data-mode="{k}"]').click()
    for k in ['flight','target','direction','height','wall','plane','rebound']:
        select(k);verify()
    select('flight');setv('theta',-45);setv('h',0);verify();assert 'No positive-time' in page.locator('#explain').inner_text()
    setv('h',20);setv('progress',100);verify()
    select('target');setv('u',5);setv('d',70);setv('target',35);verify();assert 'no admissible' in page.locator('#explain').inner_text()
    select('target');assert '45.0°' in page.locator('#results').inner_text() and '71.6°' in page.locator('#results').inner_text();verify()
    select('height');setv('level',30);verify()
    select('wall');setv('d',70);setv('u',5);verify();assert 'Lands before wall' in page.locator('#results').inner_text()
    select('plane');setv('theta',5);setv('slope',60);verify();assert 'None' in page.locator('#results').inner_text()
    select('rebound');setv('e',0);verify();setv('e',1);verify()
    for k in ['flight','target','direction','height','wall','plane','rebound']:
        page.set_viewport_size({'width':390,'height':844});select(k);verify()
    browser.close()
print(f'Browser smoke tests PASSED: {checks} states (desktop, mobile and edge cases); no page errors.')
