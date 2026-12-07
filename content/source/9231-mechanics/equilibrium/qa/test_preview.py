"""Offline Chromium smoke/numerical tests. Requires playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import math, shutil
ROOT=Path(__file__).resolve().parents[1]; count=0
def test(v, label):
    global count
    assert v,label
    count+=1

def close(x,y):return abs(x-y)<1e-8
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('chromium-browser'),headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1100,'height':950});errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content((ROOT/'assets/interactive-preview.html').read_text(encoding='utf-8'),wait_until='load')
    def mode(v):page.select_option('#mode',v);return result()
    def result():return page.evaluate('window.labResults')
    def slide(name,v):page.locator('#'+name).evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}))}',str(v))
    def verify_mode(name):
        mode(name);test(result()['mode']==name,f'{name} loaded');test(page.locator('#drawing').locator('text').count()>0,f'{name} drawing');test('NaN' not in page.locator('body').inner_text() and 'Infinity' not in page.locator('body').inner_text(),f'{name} finite');test(page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'{name} desktop overflow')
    for name in ['moment','fbd','beam','wire','lamina','solid','suspension','ladder','topple']:verify_mode(name)
    mode('moment');slide('angle',0);test(close(result()['M'],0),'zero moment');slide('angle',-90);test(close(result()['M'],-60),'clockwise moment');slide('angle',90);test(close(result()['arm'],3),'perpendicular arm')
    mode('fbd');page.locator('#check-fbd').click();test(not result()['ok'],'incomplete diagram');
    for k in ['weight','hx','hy','tension']:page.locator('#'+k).check()
    page.locator('#check-fbd').click();test(result()['ok'] and result()['checked'],'correct diagram');page.locator('#friction').check();page.locator('#check-fbd').click();test(not result()['ok'],'fictitious force rejected')
    mode('beam');test(close(result()['RA'],160) and close(result()['RB'],160),'symmetric beam');slide('x',8);test(not result()['valid'] and result()['RA']<0,'support failure');slide('x',0);test(not result()['valid'] and result()['RB']<0,'opposite support failure')
    mode('wire');test(close(result()['xbar'],4/(2+math.pi)),'wire centre');slide('k',4);test(result()['xbar']<result()['arc'] and result()['xbar']>4/(2+math.pi),'wire density')
    mode('lamina');slide('side',2);slide('hx',8);slide('hy',6);test(close(result()['xbar'],92/19) and close(result()['ybar'],74/19),'lamina subtraction');slide('side',4);test(result()['A']==64,'max hole size')
    mode('solid');test(close(result()['centroid'],131/56),'cylinder and hemisphere');page.select_option('#type','cavity');slide('cavity',1);test(close(result()['centroid'],(8-2/3*(4-3/8))/(4-2/3)),'hemispherical cavity')
    mode('suspension');test(close(result()['gx'],2.2) and close(result()['gy'],2.2),'L centroid');
    for pivot in ['top','bottom','right','notch']:
        page.select_option('#pivot',pivot);z=result();t=math.radians(z['rot']);test(close(z['dx']*math.cos(t)-z['dy']*math.sin(t),0) and z['dx']*math.sin(t)+z['dy']*math.cos(t)>0,'G below '+pivot)
    mode('ladder');slide('angle',45);slide('x',2.5);test(close(result()['N'],150) and close(result()['needed'],.5),'ladder reaction');slide('mu',.1);test(not result()['valid'],'friction failure');slide('mu',1);test(result()['valid'],'friction sufficient')
    mode('topple');test(result()['kind']=='Toppling first','topple first');slide('mu',.3);test(result()['kind']=='Sliding first','slide first');slide('mu',.5);test(result()['kind']=='Simultaneous limiting conditions','simultaneous');slide('angle',75);test(close(result()['shown'],result()['lim']) and close(result()['d'],0),'freeze at edge');page.locator('#reset').click();test(close(result()['shown'],20),'reset')
    page.set_viewport_size({'width':360,'height':800});
    for name in ['moment','fbd','beam','wire','lamina','solid','suspension','ladder','topple']:
        mode(name);test(page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'{name} mobile overflow');test(page.locator('#drawing').bounding_box()['width']<=360,f'{name} mobile diagram')
    test(not errors,'no runtime errors: '+str(errors));browser.close()
print(f'PASS: {count} browser and numerical checks (desktop 1100px, mobile 360px).')
