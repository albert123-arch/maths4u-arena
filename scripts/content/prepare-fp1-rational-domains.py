"""Controlled eight-question erratum; never rewrite the published owner edition."""
from pathlib import Path
import argparse,copy,json,re
import sympy as sp
root=Path(__file__).resolve().parents[2]/'content/original/9231-fp1'
source=json.loads((root/'rational-learning-v2.json').read_text(encoding='utf-8'));changes=[]
for q in source['questions']:
 fs={f['key']:f for f in q['fields']}
 if not ('domain' in fs and 'poles' in fs and fs['domain']['expected']=='(-inf,inf)' and fs['poles']['expected']!='none'):continue
 fixed=copy.deepcopy(q);pole=fs['poles']['expected'];assert pole in ['1','2'] and '{x - '+pole+'}' in q['prompt_html']
 for f in fixed['fields']:
  if f['key']=='domain':f['expected']=f'(-inf,{pole}) U ({pole},inf)'
 row='<p>Domain (values of x): \\(x\\in\\mathbb{R},\\ x\\ne '+pole+'\\)</p>'
 for field in ['answer_html','solution_html']:
  fixed[field],count=re.subn(r'<p>Domain \(values of x\): .*?</p>',lambda _:row,fixed[field],flags=re.S);assert count==1
 first=re.search(r'<p>Start with the original denominator\..*?</p>',fixed['solution_html'],re.S);assert first
 fixed['solution_html']=fixed['solution_html'].replace(first.group(),'<p>The original denominator is zero at \\(x='+pole+'\\). The numerator is non-zero there, so exclude this value from the domain: \\(x\\in\\mathbb{R},\\ x\\ne '+pole+'\\).</p>')
 changes.append(fixed)
assert len(changes)==8
revision={'version':'1.1.1','reason':'Exclude the original denominator zero from eight newly authored practice domains; keep the 1.1.0 release immutable.','questions':changes}
text=json.dumps(revision,ensure_ascii=False,indent=2)+'\n';target=root/'rational-domains-v1.1.1.json'
parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args()
if args.check:assert target.read_text(encoding='utf-8')==text,'Revision regeneration changed bytes'
else:target.write_text(text,encoding='utf-8',newline='\n')
fixed={q['id']:q for q in changes};domains=0;exclusions=0
for original in source['questions']:
 q=fixed.get(original['id'],original);fs={f['key']:f for f in q['fields']}
 if 'domain' not in fs:continue
 domains+=1;intervals=[]
 for piece in fs['domain']['expected'].split(' U '):
  left,right=piece[1:-1].split(',');bound=lambda v: -sp.oo if v.strip()=='-inf' else sp.oo if v.strip()=='inf' else sp.sympify(v)
  intervals.append(sp.Interval(bound(left),bound(right),left_open=piece[0]=='(',right_open=piece[-1]==')'))
 domain=sp.Union(*intervals)
 if fs.get('poles',{}).get('expected','none')!='none':
  for pole in fs['poles']['expected'].split(','):assert domain.contains(sp.sympify(pole))==sp.S.false,q['id'];exclusions+=1
 if fs.get('holes',{}).get('expected','none')!='none':
  for x in re.findall(r'\(([^,()]+),',fs['holes']['expected']):assert domain.contains(sp.sympify(x))==sp.S.false,q['id'];exclusions+=1
print(json.dumps({'version':'1.1.1','corrected':len(changes),'freshTasksReviewed':len(source['questions']),'domainsChecked':domains,'excludedPolesAndHoles':exclusions,'immutableOwnerEdition':True}))
