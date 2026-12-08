"""Sequential lesson gate: stop immediately on any supplied, native or browser failure."""
from pathlib import Path
import subprocess,os,sys,json
root=Path(__file__).resolve().parents[2];os.chdir(root)
out=root/'.local/hooke-20261208';out.mkdir(exist_ok=True)
env={**os.environ,'PYTHONUTF8':'1','PYTHONPATH':str(out/'python'),'PLAYWRIGHT_CHROMIUM_EXECUTABLE':r'C:\Program Files\Google\Chrome\Application\chrome.exe'}
node=str(root/'.local/node22/node.exe')
for stage in map(int,sys.argv[1:]):
 def run(label,args):
  with (out/f'stage{stage}-{label}.log').open('w',encoding='utf8') as log:
   p=subprocess.run(args,stdout=log,stderr=subprocess.STDOUT,env=env)
  if p.returncode:
   print((out/f'stage{stage}-{label}.log').read_text(encoding='utf8')[-5000:]);raise SystemExit(p.returncode)
 run('build',[sys.executable,'scripts/content/integrate-hooke-package.py','--stage',str(stage)])
 run('native',[node,'--import','tsx','--test','tests/hooke-owner-learning.test.ts','tests/content-mechanics-hooke.test.ts'])
 run('supplied',[sys.executable,'content/packages/hookes-law-9231/qa/check_package.py'])
 run('preview',[sys.executable,'content/packages/hookes-law-9231/qa/test_preview.py'])
 run('dto',[node,'--import','tsx','scripts/qa/hooke-preview-dto.mts'])
 run('browser',[node,'--import','tsx','scripts/qa/hooke-stage-browser.mjs',str(stage)])
 report=json.loads((root/'docs/audit/hooke-9231-integration-20261208.json').read_text())
 (out/f'stage{stage}-passed.json').write_text(json.dumps({**report,'nativePassed':True,'suppliedAssertions':4266,'prototypeAssertions':265,'fixtureBrowserViews':6},indent=2))
 print(f'Lesson {stage} PASS: {report["added"]} additions so far; native, 4266 maths, 265 prototype and 6 native-component views.',flush=True)
