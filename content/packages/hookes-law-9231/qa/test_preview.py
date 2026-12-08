"""Run actual HTML in Chromium, assert displayed controls and independently computed boundaries."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import math,json,os
D=Path(__file__).resolve().parents[1]
checks=0
def ok(cond,msg):
 global checks
 assert cond,msg
 checks+=1
def close(x,y):return abs(x-y)<1e-7*max(1,abs(y))
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE', '/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1100,'height':900});errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((D/'assets/interactive-preview.html').read_text()); page.wait_for_selector('#metrics .metric')
 modes=page.locator('#mode option').evaluate_all('(xs)=>xs.map(x=>x.value)')
 ok(len(modes)==9,'nine modes')
 for width in [1100,375]:
  page.set_viewport_size({'width':width,'height':900})
  for mode in modes:
   page.select_option('#mode',mode);ok(page.locator('#metrics .metric').count()>=2,f'{mode} metrics')
   ok(page.locator('#figure').evaluate('(e)=>e.children.length>1'),f'{mode} figure')
   ok(page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),f'{mode} horizontal overflow at {width}')
   sliders=page.locator('#controls input[type=range]')
   for i in range(sliders.count()):
    inp=sliders.nth(i)
    for bound in ['min','max']:
     inp.evaluate(f'(e)=>{{e.value=e.{bound}; e.dispatchEvent(new Event("input",{{bubbles:true}}));}}')
     ok(page.evaluate('!/(NaN|Infinity)/.test(document.getElementById("metrics").textContent+document.getElementById("figure").innerHTML)'),f'{mode} {i} {bound} finite')
   page.click('#reset');ok(page.locator('#title').inner_text().startswith(str(modes.index(mode)+1)),f'{mode} reset')
 # Independent boundary cases against browser compute function.
 def c(id,p):return page.evaluate('([id,p])=>compute(id,p)',[id,p])
 a=c('models',dict(kind='String',l=1,k=50,x=-.2));ok(a['F']==0 and a['E']==0,'slack')
 a=c('models',dict(kind='Spring',l=1,k=50,x=-.2));ok(close(a['F'],-10) and close(a['E'],1),'compressed')
 a=c('load',dict(l=1,k=50,m=2,extra=1));ok(close(a['L0'],1.6) and close(a['L1'],1.4) and close(a['a'],5),'load change')
 a=c('opposed',dict(d=4,l1=1,l2=1,k1=40,k2=20,m=2));ok(a['feasible'] and close(a['y'],2) and close(a['T1'],40) and close(a['T2'],20),'opposed')
 a=c('opposed',dict(d=2,l1=1.8,l2=1.8,k1=20,k2=20,m=4));ok(not a['feasible'],'opposed impossible')
 a=c('midpoint',dict(b=3,l=2,y=4,k=5,m=2));ok(close(a['L'],5) and close(a['T'],15) and close(a['up'],24),'midpoint')
 a=c('midpoint',dict(b=1,l=2,y=0,k=40,m=2));ok(a['T']==a['E']==0,'midpoint slack')
 a=c('energy',dict(m=1,l=1.5,k=20,p=100));ok(close(a['xm'],(1+math.sqrt(7))/2) and close(a['v2'],0) and close(a['vmax'],math.sqrt(35)),'drop')
 a=c('rough',dict(m=2,l=1,k=30,d=.6,mu=.5,a=0));ok(a['mode']=='taut stop' and close(a['s'],8/15),'rough taut stop')
 a=c('rough',dict(m=4,l=1,k=50,d=.8,mu=.5,a=0));ok(a['mode']=='taut stop' and close(a['xf'],0),'rough natural boundary')
 a=c('rough',dict(m=1,l=3,k=40,d=1,mu=1/(5*math.sqrt(3)),a=30));ok(a['mode']=='slack stop' and close(a['s'],10/3),'rough slack stop')
 a=c('rough',dict(m=2,l=1,k=20,d=.1,mu=.8,a=0));ok(a['mode']=='static','rough no start')
 a=c('rough',dict(m=2,l=1,k=10,d=.1,mu=0,a=60));ok(a['mode']=='downhill tendency','rough downhill flag')
 a=c('rough',dict(m=2,l=1,k=20,d=.5,mu=0,a=0));ok(a['mode']=='slack to anchor','zero friction no stop')
 a=c('slack',dict(m=1,l=1,k=20,d=.4,p=100));ok(close(a['end'],1+(5+math.sqrt(281))/10) and close(a['v2'],0),'signed coordinate stop')
 a=c('pendulum',dict(l=1,k=40,m=1.2,a=math.degrees(math.acos(.6))));ok(close(a['T'],20) and close(a['r'],1.2) and close(a['w'],10/3),'pendulum')
 a=c('disc',dict(l=1,k=30,m=2,r=1.5,mu=.4,w=math.sqrt(7/3)));ok(a['feasible'] and close(a['F'],-8) and close(a['lo'],math.sqrt(7/3)),'lower disc bound')
 a=c('disc',dict(l=1,k=30,m=2,r=1.5,mu=.4,w=math.sqrt(23/3)));ok(a['feasible'] and close(a['F'],8),'upper disc bound')
 a=c('disc',dict(l=2,k=30,m=2,r=1,mu=.4,w=0));ok(a['T']==0 and a['lo']==0 and a['feasible'],'slack disc')
 ok(not errors,f'No uncaught browser errors: {errors}')
 browser.close()
print(f'{checks} browser, responsive layout and numerical assertions passed.')
