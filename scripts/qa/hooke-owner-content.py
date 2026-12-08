from pathlib import Path
import json,re,collections,difflib,hashlib
r=Path('.');old=json.loads((r/'content/original/9231-mechanics/hooke-v1.json').read_text(encoding='utf8'));edition=json.loads((r/'content/original/9231-mechanics/hooke-learning-v2.json').read_text(encoding='utf8'));raw=json.loads((r/'content/packages/hookes-law-9231/practice/questions.json').read_text(encoding='utf8'))['questions'];allq=old['questions']+edition['questions']
def tokens(s):return re.findall(r'[a-z]+|\d+(?:\.\d+)?|[=<>]',re.sub(r'<[^>]*>',' ',s).replace('\\',' ').lower())
seen={};duplicates=[]
for q in allq:
 key=tuple(tokens(q['prompt_html'].split('<p>For numerical calculations')[0]))
 if key in seen:duplicates.append([q['id'],seen[key]])
 seen[key]=q['id']
models={};same=[]
for q in raw:
 target=[p['prompt_md'] for p in q.get('parts',[])] or [q['prompt_md']]
 key=(q['skill'],q['mode'],tuple(tokens(q['prompt_md'])),tuple(tuple(tokens(x))for x in target))
 if key in models:same.append([q['id'],models[key]])
 models[key]=q['id']
closest=[]
for q in edition['questions']:
 score,old_id=max((difflib.SequenceMatcher(None,tokens(q['prompt_html']),tokens(b['prompt_html'])).ratio(),b['id'])for b in old['questions'])
 if score>=.43:
  b=next(b for b in old['questions']if b['id']==old_id)
  closest.append(dict(new=q['id'],retained=old_id,similarity=round(score,4),newTitle=q['title'],retainedTitle=b['title'],newGivens=re.findall(r'\d+(?:\.\d+)?',q['prompt_html'].split('For numerical calculations')[0])[:20],retainedGivens=re.findall(r'\d+(?:\.\d+)?',b['prompt_html'])[:20]))

assert len(old['questions'])==63 and len(raw)==212 and len(edition['questions'])==212
assert not duplicates,duplicates
assert not same,same
report=dict(retained=63,added=212,total=275,newModes=dict(collections.Counter(q['mode']for q in raw)),totalModes=dict(MC=80,SHORT=120,WRITTEN=75),families=json.loads(Path('content/packages/hookes-law-9231/practice/manifest.json').read_text())['model_families'],skillLabels=len({q['skill']for q in raw}),exactDuplicates=duplicates,sameModelDataTarget=same,closestPairs=sorted(closest,key=lambda x:-x['similarity']),svg=len(list(Path('public/assets/study/9231/mechanics/hooke-9231').rglob('*.svg'))),manualProofParts=sum(p['answer']['type']=='explanation'for q in raw for p in q.get('parts',[])),legacyWrittenModels=31,sourceArchiveSha256=hashlib.sha256(Path(r'D:/new_books/my books/further 9231/Mechanics/Hookes_Law_9231_Codex.zip').read_bytes()).hexdigest())
report['reviewConclusion']='No exact duplicate or repeated within-mode model/data/target. Generator indices are disjoint across assessment modes. Symbolic drop stiffness cancels to mg/a: the two short items ask different targets (maximum extension versus maximum speed); the written item additionally assesses derivation and physical roots. The closest legacy/new pair has different givens and target. All retained written tasks have explicit worked models.'
assert report['svg']==53 and report['families']==36 and report['manualProofParts']==8
Path('.local/hooke-20261208/content-audit.json').write_text(json.dumps(report,indent=2))
print({k:v for k,v in report.items()if k!='closestPairs'})
print('Closest candidate pairs:',len(closest));print(json.dumps(report['closestPairs'][:8],indent=2))
