"""Stage-limited additive adapter; source files and old task editions are immutable."""
from pathlib import Path
import re,json,copy,hashlib,importlib.util,argparse
from circular_owner_teaching import DATA
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'content/original/9231-mechanics';SOURCE=ROOT/'content/source/9231-mechanics'
sp=importlib.util.spec_from_file_location('mechanics_native',Path(__file__).with_name('prepare-mechanics-owner.py'));shared=importlib.util.module_from_spec(sp);sp.loader.exec_module(shared)
native_md=shared.md
def circular_md(raw,images=None):
 chunks=re.split(r'(\$\$[\s\S]*?\$\$|\$[^$]*?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])',raw)
 for i in range(0,len(chunks),2):chunks[i]=re.sub(r'\b(theta|omega|phi|mu)\b',lambda m:'$'+chr(92)+m[1]+'$',chunks[i])
 raw=''.join(chunks)
 raw=re.sub(r'(?<!\\)\\\\(?=(?:omega|theta|pi|mu|cos|sin|sqrt|frac|tan|lambda|mathrm|text|leq|geq)\b)',lambda m:'\\',raw)
 return native_md(raw,images)
shared.md=circular_md

MAP=[('angular','fm_circular_angular','01-angular-motion.md','angular'),('horizontal','fm_circular_horizontal','02-horizontal-friction.md','friction'),('conical','fm_circular_conical','03-conical-surfaces.md','conical'),('banked','fm_circular_banked','04-banked-roads.md','bank'),('connected','fm_circular_connected','05-multiple-constraints.md','strings'),('vertical','fm_circular_vertical','06-vertical-forces.md','vertical'),('events','fm_circular_events','07-first-events.md','events'),('contact','fm_circular_contact','08-loss-of-contact.md','contact'),('stages','fm_circular_stages','09-subsequent-flight.md','release'),('modelling','fm_circular_modelling','10-exam-modelling.md','peg')]
def dump(path,value):path.write_bytes((json.dumps(value,indent=2,ensure_ascii=False)+'\n').encode())
def adapted(a):
 a=copy.deepcopy(a)
 if a['type']=='numeric'and re.search(r'\b(?:acos|asin|atan|cos|sin)\(',a['expression']):assert not a.get('exact_required');a['expression']=str(a['numeric_value'])
 if a['type']=='interval':
  a['variable']='omega'if a.get('unit')=='rad/s'else'v'
  a['display']=re.sub(r'\bz\b',lambda m:r'\omega'if a['variable']=='omega'else'v',a['display'])
  lo=dict(type='numeric',expression=a['lower_expression'],unit=a.get('unit',''),rounding=a.get('rounding'),exact_required=a.get('exact_required',False));hi={**lo,'expression':a['upper_expression']}
  return dict(type='interval',lower=lo,upper=hi,lower_inclusive=a['include_lower'],upper_inclusive=a['include_upper'],variable=a['variable'],display=a['display'])
 return a

def question(raw,images):
 q=copy.deepcopy(raw);q.setdefault('hint_md',' '.join('('+chr(97+i)+') '+p['hint_md']for i,p in enumerate(q.get('parts',[]))));n=q['lesson'];q['answer']=adapted(q['answer'])if'answer'in q else None
 for part in q.get('parts',[]):part['answer']=adapted(part['answer'])
 if q.get('diagram'):
  q['diagram_path']=q['diagram']['path'];q['diagram_alt']=q['diagram']['alt']
 # Reuse the reviewed field/markdown/marking adapter, with this chapter's stable mapping.
 shared.MAP['circular']=[r[:3]for r in MAP]
 if q.get('answer')and q['answer']['type']=='classification':
  a=q['answer'];accepted=a['accepted'];aliases={'Up the bank':['up the slope','uphill'],'Down the bank':['down the slope','downhill']};a['native_accepted']=accepted+aliases.get(a['display'],[])
  # Shared conversion expects a numeric field; replace only this opted-in result below.
  q['answer']={**a,'type':'numeric','expression':'0','numeric_value':0}
 result=shared.convert_question(q,'circular',images)
 if raw.get('answer',{}).get('type')=='classification':
  accepted=q['answer']['native_accepted'];result['fields']=[dict(key='value',label='Physical direction or state',type='number',expected=accepted[0],mechanics=dict(kind='classification',accepted=accepted))]
 if q.get('cross_topic'):result['prompt_html']='<p><strong>Optional cross-topic '+str(q['cross_topic'])+'</strong>. Review the linked prerequisite first.</p>'+result['prompt_html']
 return result

def lesson(n,old):
 key,ident,filename,mode=MAP[n-1];d=DATA[n];raw=(SOURCE/'circular/lessons'/filename).read_text(encoding='utf8');title=re.search(r'^# \d+\. (.+)',raw)[1];goal=re.search(r'\*\*Learning objectives\.\*\* ([^\n]+)',raw)[1]
 images={path.replace('.png','.svg'):shared.media('circular',path,alt)for alt,path in re.findall(r'!\[([^\]]*)\]\((?:\.\./)?(assets/[^)]+)\)',raw)}
 md=lambda s:shared.md(s.replace('(../assets/','(assets/'),images)
 source_examples=list(re.finditer(r'^## (Worked example [^\n]+)\n',raw,re.M));examples=[]
 for i,m in enumerate(source_examples):
  body=raw[m.end():source_examples[i+1].start()if i+1<len(source_examples)else len(raw)];body=re.split(r'\*\*(?:Stop & Think|Your Turn|Common mistake|Exam tip)',body)[0].strip();boundary=d['boundaries'][i];assert boundary in body,(n,i,boundary);a,b=body.split(boundary,1);question_text=d.get('question_overrides',{}).get(i,a+boundary+d.get('question_additions',{}).get(i,''));steps=[v for v in re.split(r'\n\s*\n',b.strip())if v.strip()];assert steps,(n,i);examples.append(dict(title=m[1],question=md(question_text),solution=[md(s)for s in steps]))
 for title1,prompt,steps in d.get('extra',[]):examples.append(dict(title=title1,question=md(prompt),solution=[md(s)for s in steps]))
 assert len(examples)>=3
 intro=raw[raw.index('\n',raw.index('## Key idea'))+1:source_examples[0].start()].strip()
 def check(name,title,prompt,fields,hint,solution):return dict(kind='check',id=f'fm-circular-v1-l{n:02d}-'+name,title=title,prompt=md(prompt),fields=fields,hint=md(hint),solution=md(solution))
 yt_prompt=re.search(r'\*\*Your Turn\.\*\* ([\s\S]+?)\*\*Answer',raw)[1].strip();yt=check('your-turn-1','Your turn 1',yt_prompt,d['yt'],d['yt_hint'],d['yt_solution']);stop=check('stop','Stop and Think',d['stop_prompt'],d['stop'],'Choose the physical definition or first feasible event.',d['stop_solution']);ind=check('your-turn-2','Your turn 2',d['independent'],d['independent_fields'],d['independent_hint'],d['independent_solution'])
 sections=[dict(id='understand-circular-v1',label='Understand and try',title='Which model and equations do I need?',minutes=12,level='core',requirementStatus='required',previousIds=[s['id']for s in old.get('sections',[])],intro=md(goal),blocks=[dict(kind='text',title='Before you begin',html=md(d['prerequisite']+r' For numerical calculations take $g=10\,\mathrm{m\,s^{-2}}$, unless stated otherwise. Keep $g$ symbolic when requested.')),dict(kind='key',html=md(intro)),dict(kind='example',index=0),yt]),dict(id='reason-circular-v1',label='Examples and decisions',title='How do I justify the physical conditions?',minutes=15,level='core',requirementStatus='required',intro=md('Choose a direction and predict the first step. Keep exact values until the final calculation.'),blocks=[dict(kind='example',index=i)for i in range(1,len(examples))]+[dict(kind='mechanics',id=f'fm-circular-v1-l{n:02d}-explorer',chapter='circular',exploration=mode),stop,dict(kind='mistake',html=md(d['mistake'])),dict(kind='tip',html=md(d['tip']))]),dict(id='independent-circular-v1',label='Independent practice',title='Can I solve a fresh problem?',minutes=12,level='core',requirementStatus='required',intro=md('Work on paper. These fields check final results; proofs, diagrams and method marks require comparison with the written guidance.'),blocks=[ind])]
 optional=set(d.get('optional_examples',[]))
 if optional:
  for section in sections:section['blocks']=[b for b in section['blocks']if not(b['kind']=='example'and b['index']in optional)]
  sections.append(dict(id='optional-circular-v1',label='Optional cross-topic application',title=d.get('optional_title','Further mechanics prerequisites'),minutes=12,level='extension',requirementStatus='optional',intro=md(d.get('optional_intro','Complete the linked prerequisite before attempting this application.')),blocks=[dict(kind='example',index=i)for i in sorted(optional)]+([check('optional-stop','Optional cross-topic reflection',d['optional_stop']['prompt'],d['optional_stop']['fields'],'Use the appropriate impact law, then resume the smooth-stage energy model.',d['optional_stop']['solution'])]if d.get('optional_stop')else[])))
 study=dict(updatedOn='2026-12-08',description=(title+' for 9231 Further Mechanics: clear methods, worked examples, diagrams and independent practice.')[:160],sections=sections,examples=examples,glossary=[dict(term=t,definition=md(v))for t,v in d['glossary']],revision=dict(body=md(r'Use $g=10\,\mathrm{m\,s^{-2}}$ for numerical work unless stated otherwise. '+d['revision'])+next(iter(images.values())),checks=md(d['revision_check']),examTip=md(d['tip'])),examPractice=dict(starters=[],needs={}),related=[dict(href=r['href'],title=r.get('title',r.get('label','Related lesson')))for r in d.get('related',[])],previousChecks=[b for s in old.get('sections',[])for b in s['blocks']if b['kind']=='check'])
 summary=dict(key=key,id=ident,title=title,summary=goal,objective=goal,before=md(d['prerequisite']),ideas=md(intro),method=md('Choose the geometry and inward direction. Resolve real forces, apply energy where appropriate, solve and check physical constraints.'),mistakes=[d['mistake'],'Check the positive direction and units.','Check that the assumed constraint remains physically possible.'],examples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'fm-circular-v1-l{n:02d}-example-{i+1}')for i,e in enumerate(examples)])
 return study,summary

def build(through):
 base=json.loads((OUT/'circular-v1.json').read_text(encoding='utf8'));old=json.loads((OUT/'circular-study.json').read_text(encoding='utf8'));studies=copy.deepcopy(old);lessons={l['id']:copy.deepcopy(l)for l in base['lessons']};images={}
 for n in range(1,through+1):
  s,l=lesson(n,old.get(MAP[n-1][1],{}));studies[l['id']]=s;lessons[l['id']]=l
 from circular_owner_supplements import diagnostic,legacy_paths
 studies[MAP[0][1]]['extraPractice']=diagnostic(shared.md,SOURCE/'circular')
 legacy=legacy_paths(base,studies,MAP)if through==10 else[]
 source=json.loads((SOURCE/'circular/practice/questions.json').read_text(encoding='utf8'));qs=[question(q,images)for q in source['questions']if q['lesson']<=through]
 normal=lambda s:re.sub(r'\s+',' ',re.sub(r'</?(?:p|div|span|h[1-6]|ol|ul|li|strong|em|figure|figcaption|img|table|thead|tbody|tr|td|th)\b[^>]*>','',s)).lower().strip();seen={normal(q['prompt_html']):q['id']for q in base['questions']};held=[];unique=[]
 for q in qs:
  k=normal(q['prompt_html'])
  if k in seen:held.append(dict(id=q['id'],duplicateOf=seen[k]));continue
  seen[k]=q['id'];unique.append(q)
 families={}
 for q in unique:
  if q['collection']!='exam':families.setdefault(q['family_uid'],[]).append(q)
 optional_ids={q['id']for q in source['questions']if q.get('cross_topic')}
 for qs1 in families.values():
  core=[q for q in qs1 if q['id']not in optional_ids]
  if core:core[0]['collection']='short'
 for q in source['questions']:
  if q['lesson']>through or not q.get('cross_topic'):continue
  ident=MAP[q['lesson']-1][1];study=studies[ident];href='/courses/maths4u-9231-mechanics/chapters/'+{'3.1':'projectiles','3.4':'hookes-law','3.6':'momentum-and-impacts'}[str(q['cross_topic'])];family=next(x['family_uid']for x in unique if x['id']==q['id']);study['examPractice']['needs'][family]=[href]
  if not any(r['href']==href for r in study['related']):study['related'].append(dict(href=href,title=('Projectiles — linked method'if href.endswith('projectiles')else'Optional cross-topic prerequisite: '+('Hooke’s law'if href.endswith('hookes-law')else'Momentum'))))
 if through==10:
  dump(OUT/'circular-legacy-skill-map-v1.json',legacy)
  applications=[]
  for raw in source['questions']:
   if str(raw.get('cross_topic'))!='3.1':continue
   q=copy.deepcopy(next(q for q in unique if q['id']==raw['id']));prefix='<p><strong>Optional cross-topic 3.1</strong>. Review the linked prerequisite first.</p>';assert q['prompt_html'].startswith(prefix)
   q['prompt_html']='<p><strong>Circular-motion application · Projectiles (§3.1)</strong>. Review the linked projectile method before this stage.</p>'+q['prompt_html'][len(prefix):];applications.append(q)
  assert len(applications)==20
  dump(OUT/'circular-applications-revision-v1.json',dict(version='1.1.1',questions=applications))
 edition=dict(version='1.1.0',preserveAllQuestions=True,preserveRetiredProgress=True,practicePool=True,retiredQuestions=[],lessons=[lessons[r[1]]for r in MAP if r[1]in lessons],questions=unique);dump(OUT/'circular-learning-v1.json',edition);dump(OUT/'circular-study-v1.json',studies);dump(OUT/'circular-owner-verification-v1.json',dict(completedLessons=through,new=len(unique),retained=103,total=103+len(unique),heldDuplicates=held,sourceSha256=hashlib.sha256((SOURCE/'circular/practice/questions.json').read_bytes()).hexdigest()));print(dict(completedLessons=through,new=len(unique),retained=103,total=103+len(unique),duplicates=len(held)))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--through',type=int,required=True);a=p.parse_args();assert 1<=a.through<=10;build(a.through)
