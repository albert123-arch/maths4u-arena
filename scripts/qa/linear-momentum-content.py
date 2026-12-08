"""Inventory, deduplication and reviewed source manifest for the two requested chapters."""
from pathlib import Path
import json,re,hashlib,collections,difflib,zipfile
base=Path('content/packages/linear-momentum-9231');out=Path('docs/audit');zip_path=Path(r'D:/new_books/my books/further 9231/Mechanics/Linear_Motion_and_Momentum_9231_Codex.zip');reports={};seen_all={};cross=[]
def tokens(s):return re.findall(r'[a-z]+|\d+(?:\.\d+)?|[=<>]',re.sub(r'<[^>]*>',' ',s).replace('\\',' ').lower())
with zipfile.ZipFile(zip_path)as archive:
 for chapter,folder in [('variable','Linear_Motion_9231_Codex'),('momentum','Momentum_9231_Codex')]:
  root=base/folder;data=(root/'practice/questions.json').read_bytes();assert data==archive.read(folder+'/practice/questions.json'),'Canonical source changed';raw=json.loads(data)['questions'];old=json.loads(Path('content/original/9231-mechanics/'+chapter+'-v1.json').read_text(encoding='utf8'));edition=json.loads(Path('content/original/9231-mechanics/'+chapter+'-learning-v2.json').read_text(encoding='utf8'));allq=old['questions']+edition['questions'];seen={};duplicates=[];models={};same=[];closest=[]
  for q in allq:
   key=tuple(tokens(q['prompt_html'].split('<p>Use $g=10')[0]));
   if key in seen:duplicates.append([q['id'],seen[key]])
   seen[key]=q['id']
   if key in seen_all:cross.append([q['id'],seen_all[key]])
   seen_all[key]=q['id']
  for q in raw:
   targets=[p['prompt_md']for p in q.get('parts',[])]or[q['prompt_md']];key=(q['model_family'],q['mode'],tuple(tokens(q['prompt_md'])),tuple(tuple(tokens(p))for p in targets))
   if key in models:same.append([q['id'],models[key]])
   models[key]=q['id']
  for q in edition['questions']:
   similarity,ident=max((difflib.SequenceMatcher(None,tokens(q['prompt_html']),tokens(b['prompt_html'])).ratio(),b['id'])for b in old['questions']);b=next(b for b in old['questions']if b['id']==ident);closest.append(dict(new=q['id'],retained=ident,similarity=round(similarity,4),newTitle=q['title'],retainedTitle=b['title'],newGivens=re.findall(r'\d+(?:\.\d+)?',q['prompt_html'].split('<p>Use $g=10')[0])[:25],retainedGivens=re.findall(r'\d+(?:\.\d+)?',b['prompt_html'])[:25]))
  def mode(q):return 'WRITTEN'if q['collection']=='exam'else'MC'if any(f['type']=='choice'for f in q['fields'])else'SHORT'
  tests=json.loads((root/'practice/chapter_tests.json').read_text(encoding='utf8'));report=dict(retained=len(old['questions']),added=len(raw),total=len(allq),oldModes=dict(collections.Counter(mode(q)for q in old['questions'])),newModes=dict(collections.Counter(q['mode']for q in raw)),finalModes=dict(collections.Counter(mode(q)for q in allq)),newDifficulty=dict(collections.Counter(q['difficulty']for q in raw)),skillCounts=dict(collections.Counter(q['skill']for q in raw)),exactDuplicates=duplicates,sameModelDataTargetWithinMode=same,closestPairs=sorted(closest,key=lambda x:-x['similarity'])[:12],sourceModelFamilies=len({q['model_family']for q in raw}),retainedWrittenModels=sum(q['collection']=='exam'for q in old['questions']),chapterTests=[dict(test=t['test'],marks=t['marks'],questions=len(t['questions']))for t in tests],diagnostics=15,newSvg=len(list((Path('public/assets/study/9231/mechanics')/(chapter+'-9231')).rglob('*.svg'))),sourceQuestionsByteIdenticalToZip=True)
  assert not duplicates and not same and len(raw)==len(edition['questions']);reports[chapter]=report
assert not cross,cross
record=dict(sourceZipSha256=hashlib.sha256(zip_path.read_bytes()).hexdigest(),chapters=reports,allQuestionIds=len({x for x in seen_all.values()}),crossChapterExactDuplicates=cross,review='Same family and parameter variants are intentional; they are not additional distinct models. Main-bank and holdout variant indices are separated by the supplied generator. Closest old/new candidates are reported with their givens for review. No old question was replaced, merged or removed.')
(out/'linear-momentum-content-audit-20261208.json').write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n',encoding='utf8');print(json.dumps({k:{n:v for n,v in r.items()if n in ['retained','added','total','oldModes','newModes','finalModes','newSvg']}for k,r in reports.items()}));print('Closest Momentum candidates:',json.dumps(reports['momentum']['closestPairs'][:5]))
