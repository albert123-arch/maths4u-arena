from pathlib import Path
from playwright.sync_api import sync_playwright
import math
P=Path(__file__).resolve().parents[1];checks=0

def ck(v,msg):
 global checks;checks+=1;assert v,msg

def near(a,b):ck(math.isclose(a,b,rel_tol=1e-8,abs_tol=1e-8),(a,b))
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1120,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((P/'assets/interactive-preview.html').read_text())
 def mode(i):page.select_option('#mode',str(i))
 def setv(key,v):page.locator('#ctrl-'+key).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}',v)
 def res():return page.evaluate('Object.fromEntries(window.labState.results.map(a=>[a[0],a[1]]))')
 for width in [1120,390]:
  page.set_viewport_size({'width':width,'height':900})
  for i in range(10):
   mode(i);ck(page.locator('#drawing').locator('path, circle, line').count()>0,('drawing',i));ck(page.evaluate('document.documentElement.scrollWidth<=innerWidth'),('overflow',i,width));ck(page.locator('#results .result').count()>=4,('results',i));ck(not page.locator('#drawing').evaluate("e=>/NaN|Infinity/.test(e.innerHTML)"),('bad svg',i));page.locator('#reset').click();ck(page.evaluate('window.labState.mode')==i,'reset')
 mode(0);setv('r',2);setv('w',3);r=res();near(r['Speed'],6);near(r['Inward acceleration'],18);near(r['Period'],2*math.pi/3)
 mode(1);setv('m',2);setv('r',2);setv('mu',.5);setv('w',1.5);r=res();near(r['Required friction'],9);near(r['Maximum friction'],10);ck(r['State']=='Co-rotation possible','disc low');setv('w',2);ck(res()['State']=='Co-rotation impossible','disc high')
 mode(2);setv('m',2);setv('M',3);setv('r',1.5);setv('mu',.4);setv('w',3);r=res();near(r['Tension'],30);near(r['Signed inward friction'],-3);near(r['Minimum ω'],math.sqrt(22/3));near(r['Maximum ω'],math.sqrt(38/3));ck(r['Friction direction']=='Outward','direction');setv('w',3.5);ck(res()['Friction direction']=='Inward','direction reverse')
 mode(3);setv('L',2);setv('a',60);r=res();near(r['Orbit radius'],math.sqrt(3));near(r['Angular speed'],math.sqrt(10));setv('b',1);near(res()['Angular speed'],r['Angular speed'])
 mode(4);setv('a',30);setv('mu',.2);setv('r',40);setv('v',0);r=res();near(r['R / mg'],math.sqrt(3)/2);near(r['Signed down-bank F / mg'],-.5);ck(r['State']=='Infeasible','rest');setv('mu',1);near(res()['Minimum speed'],0);setv('a',55);setv('mu',1.5);ck(math.isinf(res()['Maximum speed']),'unbounded')
 mode(5);setv('r',3);setv('h1',4);setv('h2',2);setv('m',1);setv('w',1);ck(res()['Computed lower tension']<0,'lower slack');setv('w',3);ck(res()['Computed lower tension']>0,'lower taut')
 mode(6);setv('k',3.5);setv('a',180);r=res();near(r['Displayed θ'],120);near(r['Tension / mg'],0);near(r['Speed squared / gr'],.5)
 mode(7)
 for k,state in [(1,'Turning point'),(2,'Zero speed and tension; limiting turn'),(3,'Slackening at positive speed'),(5,'Limiting complete circle'),(6,'Complete circle')]:
  setv('k',k);ck(res()['Outcome']==state,(k,res()))
 setv('rod',1);setv('k',4);ck(res()['Outcome']=='Asymptotic top; no full turn','rod threshold');setv('k',4.5);near(res()['Signed inward Q / mg'],-.5)
 mode(8);setv('k',.25);near(res()['Release angle'],math.degrees(math.acos(.75)));setv('k',1);ck(res()['Exterior outcome']=='Immediate separation','outside limit');setv('b',60);ck(res()['Passage possible']=='No','joined infeasible');setv('b',30);ck(res()['Passage possible']=='Yes','joined feasible')
 mode(9);setv('k',4);setv('r',2);r=res();near(r['Maximum height above bottom'],100/27);ck(r['Signed horizontal velocity']<0,'leftward');near(r['Release angle'],math.degrees(math.acos(-2/3)))
 ck(not errors,errors);browser.close()
print(f'PASS: {checks} browser, responsive-layout and numerical checks.')
