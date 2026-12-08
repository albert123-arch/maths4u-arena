from pathlib import Path
import subprocess,os,sys,json
root=Path(__file__).resolve().parents[2];os.chdir(root);out=root/'.local/linear-momentum-20261208';chapter=sys.argv[1];folder='Linear_Motion_9231_Codex'if chapter=='variable'else'Momentum_9231_Codex';package='content/packages/linear-momentum-9231/'+folder;env={**os.environ,'FM_CHAPTER':chapter,'PYTHONUTF8':'1','PYTHONPATH':str(out/'python')+';'+str(root/'.local/hooke-20261208/python'),'PLAYWRIGHT_CHROMIUM_EXECUTABLE':r'C:\Program Files\Google\Chrome\Application\chrome.exe'};node=str(root/'.local/node22/node.exe')
for stage in map(int,sys.argv[2:]):
 def run(label,args):
  log=out/f'{chapter}-stage{stage}-{label}.log'
  with log.open('w',encoding='utf8')as f:p=subprocess.run(args,stdout=f,stderr=subprocess.STDOUT,env=env)
  if p.returncode:print(log.read_text(encoding='utf8')[-3500:]);raise SystemExit(p.returncode)
 run('adapter',[sys.executable,'scripts/content/integrate-linear-momentum.py',chapter,'--stage',str(stage)])
 run('native',[node,'--import','tsx','--test','tests/linear-momentum-owner.test.ts'])
 run('supplied',[sys.executable,package+'/qa/check_package.py'])
 run('prototype',[sys.executable,package+'/qa/test_preview.py',package])
 run('dto',[node,'--import','tsx','scripts/qa/linear-momentum-preview-dto.mts',chapter])
 run('browser',[node,'--import','tsx','scripts/qa/linear-momentum-stage-browser.mjs',chapter,str(stage)])
 report=json.loads((root/f'docs/audit/{chapter}-9231-integration-20261208.json').read_text());report.update(nativePassed=True,suppliedPassed=True,prototypePassed=True,nativeComponentViews=6);(out/f'{chapter}-stage{stage}-passed.json').write_text(json.dumps(report,indent=2));print(f'{chapter} lesson {stage} PASS, {report["added"]} additions, six native component views.',flush=True)
