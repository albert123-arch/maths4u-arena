"""Run the unchanged supplied browser scripts with an installed browser channel."""
from pathlib import Path
import os,runpy,sys
from playwright.sync_api import BrowserType
ROOT=Path(__file__).resolve().parents[2]
original=BrowserType.launch
def launch(self,**kwargs):
    kwargs.pop('executable_path',None)
    kwargs['channel']=os.environ.get('MECHANICS_QA_BROWSER_CHANNEL','chrome')
    return original(self,**kwargs)
BrowserType.launch=launch
chapters=sys.argv[1:] or ['projectiles','equilibrium']
assert all(c in ['projectiles','equilibrium','circular'] for c in chapters)
for chapter in chapters:
    runpy.run_path(str(ROOT/'content/source/9231-mechanics'/chapter/'qa/test_preview.py'),run_name='__main__')
