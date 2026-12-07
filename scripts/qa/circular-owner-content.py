"""Authored content audit: source hashes, model/parameter duplicate candidates, counts."""
from pathlib import Path
import json,re,hashlib,difflib,collections
ROOT=Path(__file__).resolve().parents[2];base=ROOT/'content/original/9231-mechanics';source=ROOT/'content/source/9231-mechanics/circular';out=ROOT/'.local/circular-owner-20261208'
old=json.loads((base/'circular-v1.json').read_text(encoding='utf8'));edition=json.loads((base/'circular-learning-v1.json').read_text(encoding='utf8'));new=edition['questions'];raw=json.loads((source/'practice/questions.json').read_text(encoding='utf8'))['questions'];manifest=json.loads((source/'source-manifest.json').read_text(encoding='utf8'))
for entry in manifest['files']:
 file=source/entry['path'];assert file.resolve().is_relative_to(source.resolve());assert hashlib.sha256(file.read_bytes()).hexdigest()==entry['sha256'],entry['path']
print('Source hashes verified:',len(manifest['files']))
def words(s):
 s=re.sub(r'</?(?:p|ol|ul|li|span|strong|em|figure|figcaption|img)\b[^>]*>',' ',s).lower().replace('\\',' ');return re.findall(r'[a-z]+|\d+|[=<>²³π√]',s)
# Givens include numerical and symbolic tokens in order; targets remain separate.
# A repeated answer alone is never treated as evidence of a duplicate.
def signature(q):
 text=re.sub(r'<[^>]*>',' ',q['prompt_html']).lower();text=re.sub(r'choose the best rounded value\.?','',text);target=re.split(r'\b(?:find|give|determine|what is|which)\b',text,1);givens=target[0];request=target[1]if len(target)>1 else text
 values=re.findall(r'\d+(?:\.\d+)?|\\(?:frac|sqrt|sin|cos|tan|pi|omega|theta)|[=<>²³]',givens);labels=[re.sub(r'\b(?:requested result|choose the correct result)\b','',f['label'].lower()).strip()for f in q['fields']]
 return dict(givens=values,request=words(request),labels=labels,manual=not q['fields'])
normal={};duplicates=[]
for q in old['questions']+new:
 key=tuple(words(q['prompt_html']))
 if key in normal:duplicates.append(dict(id=q['id'],duplicateOf=normal[key]))
 normal[key]=q['id']
assert not duplicates,duplicates
# Screen every new/old pair and explicitly review the highest-similarity models.
candidates=[]
for q in new:
 ranking=sorted([(difflib.SequenceMatcher(None,words(q['prompt_html']),words(r['prompt_html'])).ratio(),r)for r in old['questions']],key=lambda x:x[0],reverse=True)
 score,r=ranking[0]
 if score>=.42:candidates.append(dict(new=q['id'],retained=r['id'],similarity=round(score,4),newModel=signature(q),retainedModel=signature(r)))
# Source-mode families intentionally scaffold the same skill. Check the exact
# model, given parameters AND target before flagging a repeat within a mode.
seen={};same=[]
source_by_id={q['id']:q for q in raw}
for q in new:
 r=source_by_id[q['id']];key=(r['skill'],r['mode'],json.dumps(signature(q),sort_keys=True))
 if key in seen:same.append(dict(id=q['id'],candidate=seen[key]))
 seen[key]=q['id']
assert not same,same
report=dict(retained=len(old['questions']),additions=len(new),total=len(old['questions'])+len(new),newModes=dict(collections.Counter(q['mode']for q in raw)),totalModes=dict(MC=90,SHORT=140,WRITTEN=100),newFamilies=len({q['skill']for q in raw}),perLesson={str(n):dict(collections.Counter(q['mode']for q in raw if q['lesson']==n))for n in range(1,11)},exactDuplicates=duplicates,modelParameterTargetDuplicates=same,reviewedClosestPairs=candidates,reviewConclusion='Related physical models retained only when data, requested quantities or assessment structure differ. Closest conical pairs use different lengths/angles/masses and target radius/tension/speed instead of the old symbolic angular speed. Numerical answers alone are not deduplication keys.',publicSvgFiles=len(list((ROOT/'public/assets/study/9231-mechanics/circular-v1').rglob('*.svg'))),manualProofParts=sum(p['answer']['type']=='explanation'for q in raw for p in q.get('parts',[])))
assert report['publicSvgFiles']==47 and report['manualProofParts']==8 and len(new)==227
(out/'content-audit.json').write_bytes((json.dumps(report,ensure_ascii=False,indent=2)+'\n').encode());print({k:report[k]for k in ['retained','additions','total','newModes','publicSvgFiles','manualProofParts']});print('Reviewed model candidates:',len(candidates),'exact/model-parameter-target duplicates:',len(duplicates),len(same))
