from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, math, os
root=Path(sys.argv[1]).resolve()
path=root/'assets/interactive-preview.html'
checks=0
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    for width in (390,1200):
        page=browser.new_page(viewport={'width':width,'height':900},device_scale_factor=1)
        errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
        page.set_content(path.read_text(encoding='utf8')); page.wait_for_selector('body[data-ready=true]')
        assert page.locator('#mode option').count()==8
        def verify():
            global checks
            z=page.evaluate('window.lastModel.results')
            assert len(z)>=4 and all(not isinstance(v,(float,int)) or math.isfinite(v) for k,v in z),z
            assert not any(x in page.locator('#results').inner_text() for x in ['NaN','undefined','not finite']),z
            assert page.locator('#figure svg').count()==1
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1'), (width,page.locator('#heading').inner_text())
            assert not errors,errors
            checks+=1
        for i in range(8):
            page.select_option('#mode',str(i));verify()
            n=page.locator('input[type=range]').count()
            for j in range(n):
                for side in ('min','max'):
                    page.locator(f'#param{j}').evaluate(f"el=>{{el.value=el.{side};el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
                    verify()
                page.click('#reset');verify()
            for side in ('min','max'):
                page.locator('input[type=range]').evaluate_all(f"els=>els.forEach(el=>{{el.value=el.{side};el.dispatchEvent(new Event('input',{{bubbles:true}}))}})");verify()
            page.click('#reset');verify()
        # independent numerical spot checks of the default lab states, not just finite output
        def result(mode):
            page.select_option('#mode',str(mode));return dict(page.evaluate('window.lastModel.results'))
        if 'Linear_Motion' in root.name:
            z=result(0);assert abs(z['Displacement (m)']-3)<1e-9 and abs(z['Distance (m)']-23/3)<1e-9;checks+=2
            z=result(2);assert abs(z['Turning position (m)']-6/math.sqrt(2))<1e-9;checks+=1
            z=result(4);assert 0<z['Speed (m/s)']<z['Terminal speed (m/s)'];checks+=1
            z=result(6);assert abs(z['Position of greatest speed (m)']-1.5)<1e-9;checks+=1
        else:
            z=result(0);assert abs(2*z['vA (m/s)']+3*z['vB (m/s)']-(2*8+3*(-2)))<1e-9;checks+=1
            assert abs(z['vB (m/s)']-z['vA (m/s)']-5)<1e-9;checks+=1
            z=result(1);assert z['A direction']=='At rest';checks+=1
            z=result(7);assert abs(z['Flight time (s)']-.72)<1e-9 and abs(z['Range (m)']-4.32)<1e-9;checks+=2
        page.close()
    browser.close()
print(f'PASS: {checks} browser model/viewport checks (8 modes, 390px and 1200px, min/max/reset and numerical spot checks).')
