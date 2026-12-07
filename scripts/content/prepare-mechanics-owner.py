# Stage-limited, additive native adaptation of the reviewed owner packages.
from pathlib import Path
import re,json,hashlib,copy,html,argparse,collections
import sympy as S
from fp1_owner_learning import md as basic_md
from pgf_owner_presentation import stacked
from mechanics_owner_teaching import TEACHING,verify_teaching
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'content/original/9231-mechanics';SOURCE=ROOT/'content/source/9231-mechanics'
MAP={
 'projectiles':[('components','fm_projectiles_components','01-components.md'),('flight_events','fm_projectiles_flight_events','02-flight-events.md'),('trajectories','fm_projectiles_trajectories','03-cartesian.md'),('inverse','fm_projectiles_inverse','04-inverse.md'),('direction','fm_projectiles_direction','05-direction.md'),('constraints','fm_projectiles_constraints','06-obstacles.md'),('stages','fm_projectiles_stages','07-meetings-rebounds.md'),('combined','fm_projectiles_combined','08-combined.md')],
 'equilibrium':[('moments','fm_equilibrium_moments','01-moments.md'),('beams','fm_equilibrium_beams','02-beams.md'),('wires','fm_equilibrium_wires','03-wires.md'),('laminas','fm_equilibrium_laminas','04-laminas.md'),('solids','fm_equilibrium_solids','05-solids.md'),('suspension','fm_equilibrium_suspension','06-suspension.md'),('contacts','fm_equilibrium_contacts','07-friction.md'),('toppling','fm_equilibrium_toppling','08-toppling.md'),('modelling','fm_equilibrium_modelling','09-exam-modelling.md')]
}
def dump(p,obj):p.write_bytes((json.dumps(obj,indent=2,ensure_ascii=False)+'\n').encode('utf-8'))
def md(raw,images=None):
 raw=re.sub(r'\{\s*width=\d+%\s*\}','',raw).replace('.png)', '.svg)')
 out=basic_md(raw,images)
 def formula(m):
  value=m[1]if m[1]is not None else m[2]
  value=value.replace(r'\tfrac',r'\frac').replace(r'\mathrm{m/s}',r'\mathrm{m\,s^{-1}}')
  value=re.sub(r'\\sqrt\s*(\d+)',lambda x:r'\sqrt{'+x[1]+'}',value)
  value=re.sub(r'\^([+-])(?=[^0-9]|$)',r'^{\1}',value)
  value=re.sub(r'(\d+)/(\|[^|]+\|)',lambda x:r'\frac{'+x[1]+'}{'+x[2]+'}',value)
  value=stacked(value) if '/'in value else value
  return r'\('+value+r'\)'if m[1]is not None else r'\['+value+r'\]'
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',formula,out)
def media(chapter,path,alt):
 assert re.fullmatch(r'assets/(?:questions/)?[a-z0-9]+(?:[-_][a-z0-9]+)*\.(?:png|svg)',path),path
 source=SOURCE/chapter/path.replace('.png','.svg');assert source.resolve().is_relative_to((SOURCE/chapter).resolve());relative=f'/assets/study/9231-mechanics/{chapter}-v1/'+path.removeprefix('assets/').replace('.png','.svg');dest=ROOT/'public'/relative.lstrip('/');dest.parent.mkdir(parents=True,exist_ok=True)
 svg='\n'.join(line.rstrip()for line in source.read_text(encoding='utf-8').splitlines())+'\n'
 given_radii={'eqb9231-written-014.svg':'a','eqb9231-written-019.svg':'2a','eqb9231-written-028.svg':'3a','eqb9231-written-032.svg':'4 cm'}
 if chapter=='equilibrium'and source.name in given_radii:
  assert '>r</text>'in svg;svg=svg.replace('>r</text>','>'+given_radii[source.name]+'</text>')
 if chapter=='equilibrium'and source.name=='eqb9231-written-045.svg':
  assert '0.666667 m'in svg;svg=svg.replace('0.666667 m','⅔ m')
 dest.write_bytes(svg.encode('utf-8'))
 from xml.etree import ElementTree as E
 root=E.fromstring(source.read_bytes());assert not re.search(rb'<(?:script|foreignObject|image)\b',source.read_bytes())
 box=[float(x)for x in root.attrib['viewBox'].split()];width,height=round(box[2]),round(box[3])
 return '<figure><img src="'+relative+'" width="'+str(width)+'" height="'+str(height)+'" alt="'+html.escape(alt,quote=True)+'"><figcaption>'+html.escape(alt)+'</figcaption></figure>'
def spec(a):
 typ=a['type'];unit=a.get('unit','')
 if typ in ['number','numeric']:
  expected=str(a['value'])if typ=='number'else a['expression'];rounding=a.get('rounding');precision='exact'if a.get('exact_required')else'1dp'if rounding=='1dp'or isinstance(rounding,dict)and rounding.get('kind')=='decimal_places'else'3sf'
  if 'atan'in expected:expected=str(a['numeric_value'])
  return dict(kind='scalar',expected=expected,precision=precision,unit=unit)
 if typ in ['expression','symbolic']:
  expected=a.get('expression',a.get('canonical'));variables=sorted(str(v)for v in S.sympify(expected.replace('^','**')).free_symbols)
  return dict(kind='symbolic',expected=expected,variables=variables,unit=unit)
 if typ in ['ordered_pair','unordered_set']:return dict(kind='pair'if typ=='ordered_pair'else'set',items=[spec(x)for x in a['items']])
 if typ=='coordinate_pair':
  return dict(kind='pair',items=[dict(kind='symbolic',expected=v,variables=sorted(str(s)for s in S.sympify(v).free_symbols),unit=unit)if S.sympify(v).free_symbols else dict(kind='scalar',expected=v,precision='exact'if a.get('exact_required')else'3sf',unit=unit)for v in a['expressions']])
 if typ=='interval':
  endpoint=lambda v:spec(v)if isinstance(v,dict)else dict(kind='scalar',expected=v,unit=unit,precision='exact')
  return dict(kind='interval',lower=endpoint(a['lower']),upper=endpoint(a['upper']),lowerInclusive=a['lower_inclusive'],upperInclusive=a['upper_inclusive'],variable=a.get('variable','theta'if endpoint(a['lower'])['unit']=='degree'else'u'if endpoint(a['lower'])['unit']=='m/s'else'x'))
 raise ValueError(('Manual answer cannot be automatically marked',a))
def answer_field(a,key='value',label='Requested result'):
 m=spec(a);kind=m['kind'];expected=m.get('expected')
 if expected is None:expected='('+','.join(v['expected']for v in m['items'])+')'if kind in ['pair','set']else ('['if m['lowerInclusive']else'(')+m['lower']['expected']+','+m['upper']['expected']+(']'if m['upperInclusive']else')')
 return dict(key=key,label=label,type='pairs'if kind=='pair'else'set'if kind in ['set','interval']else'polynomial'if kind=='symbolic'else'number',expected=expected,**({'variables':m['variables']}if kind=='symbolic'else{}),mechanics=m)
def convert_question(q,chapter,images):
 n=q['lesson'];key,_,_=MAP[chapter][n-1];uid=q['id'];mode=q['mode'];convert=lambda s:md(s,images)
 source_prompt=q['prompt_md']
 if 'these components'in source_prompt and 'ux'in q.get('parameters',{}):
  source_prompt+=' Initial velocity components are $('+str(q['parameters']['ux'])+','+str(q['parameters']['uy'])+')$ m/s.'
 prompt=convert(source_prompt);hint=convert(q['hint_md'].replace('..','.'));parts=[]
 if mode=='WRITTEN':
  rows=[];answers=[];solutions=[]
  for i,p in enumerate(q['parts']):
   label=p.get('label',chr(97+i));rows.append('<li>'+convert(p['prompt_md'])+' <span>['+str(p['marks'])+']</span></li>');answers.append('<p><strong>('+label+')</strong></p>'+convert(p['answer']['display']));solutions.append('<h3>Part ('+label+')</h3>'+convert(p['solution_md'])+convert(p['answer']['display']))
   criteria=[dict(code=c.get('code',c.get('mark')),marks=c.get('marks',1),description_html=convert(c.get('criterion',c.get('description',''))))for c in p['mark_scheme']]
   assert sum(c['marks']for c in criteria)==p['marks'];parts.append(dict(label=label,marking_criteria=criteria))
  prompt+='<ol class="exam-parts">'+''.join(rows)+'</ol>';answer=''.join(answers);solution=''.join(solutions);fields=[];marks=q['marks'];collection='exam';family=uid
  if q.get('diagram_path'):prompt+=media(chapter,q['diagram_path'],q['diagram_alt'])
 else:
  if mode=='MC':
   original=q['options_md'];shift=int(hashlib.sha256(uid.encode()).hexdigest()[:4],16)%len(original);order=list(range(len(original)));order=order[shift:]+order[:shift]
   fields=[dict(key='choice',label='Choose the correct result',type='choice',expected=str(order.index(q['correct_index'])),options={str(i):convert(original[j]).removeprefix('<p>').removesuffix('</p>')for i,j in enumerate(order)})]
  else:fields=[answer_field(q['answer'])]
  answer=convert(q['answer']['display']);solution=convert(q['solution_md'])+answer;marks=1;parts=[dict(label='',marking_criteria=[dict(code='B1',marks=1,description_html=convert('Correct complete result: '+q['answer']['display']))])];collection='variant';family=f'fm-{chapter}-l{n}-{mode.lower()}-'+q['skill'].replace('_','-')
 return dict(id=uid,family_uid=family,lesson=key,title=q['skill'].replace('_',' ').capitalize(),collection=collection,prompt_html=prompt,hint_html=hint,answer_html=answer,solution_html=solution,marks=marks,difficulty=4 if q['difficulty']in ['exam','exam-standard','demanding']else 2,fields=fields,parts=parts,verification=uid)
def lesson(chapter,n,old_study):
 key,ident,filename=MAP[chapter][n-1];raw=(SOURCE/chapter/'lessons'/filename).read_text(encoding='utf-8-sig');data=TEACHING[chapter,n];ledger=verify_teaching(chapter,n)
 title=re.search(r'^# \d+\. (.+)',raw)[1];goal=re.search(r'\*\*Learning objectives\.\*\* ([^\n]+)',raw)[1]
 images={p.replace('.png','.svg'):media(chapter,p,a)for a,p in re.findall(r'!\[([^\]]*)\]\((assets/[^)]+)\)',raw)};convert=lambda x:md(x,images)
 stop_match=re.search(r'\*\*Stop & Think\.\*\* (.*?) \*\*Reveal:\*\* ([^\n]+)',raw);assert stop_match
 def check(uid,prompt,fields,hint,solution,title):return dict(kind='check',id=f'fm-{chapter}-v1-l{n:02d}-'+uid,title=title,prompt=convert(prompt),fields=fields,hint=convert(hint),solution=convert(solution))
 stop=check('stop',stop_match[1],data['stop'],'Use the signed model and the stated event.',stop_match[2],'Stop and Think')
 turns=[]
 for m in re.finditer(r'\*\*Your Turn (\d+)\.\*\* (.+)',raw):
  i=int(m[1])-1;prompt=m[2].split('**Answer:**')[0].split('**Hint:**')[0].strip();solution=data['yt_solutions'][i]if 'yt_solutions'in data else m[2].split('**Answer:**')[1].strip();hint=m[2].split('**Hint:**')[1].split('**Answer:**')[0].strip()if'**Hint:**'in m[2]else data.get('method','Choose axes, draw the model and apply the relevant equation.');hint=data.get('yt_hints',[hint,hint])[i];turns.append(check('your-turn-'+str(i+1),prompt,data['yt'][i],hint,solution,'Your turn '+str(i+1)))
 assert len(turns)==2
 main=raw[:stop_match.start()];tokens=list(re.finditer(r'^## ([^\n]+)\n',main,re.M));blocks=[];examples=[]
 for i,t in enumerate(tokens):
  text=main[t.end():tokens[i+1].start()if i+1<len(tokens)else len(main)].strip();label=t[1]
  if label.lower().startswith('worked '):
   question,body=text.split('**Solution and authored marking guidance.**',1)if'**Solution and authored marking guidance.**'in text else text.split('\n\n',1)if'\n\n'in text else re.split(r'(?<=\.)\s+',text,maxsplit=1);body=re.sub(r'^\*\*(?:Method|Solution)\.\*\*\s*','',body)
   steps=[v.strip()for v in re.split(r'\n\s*\n',body)if v.strip()]
   if len(steps)==1:steps=[v.strip()for v in re.split(r'(?<=\.) (?=(?:Therefore|The |Its |Using |A |So |Find |At |Taking |Hence ))',body)if v.strip()]
   if chapter=='equilibrium'and n==7 and len(examples)==2:label='Optional single-body two-contact application — '+label
   examples.append(dict(title=label,question=convert(question),solution=[convert(v)for v in steps]));blocks.append(dict(kind='example',index=len(examples)-1))
  else:blocks.append(dict(kind='key'if label.lower().startswith('key idea')else'text',**({'title':label}if not label.lower().startswith('key idea')else{}),html=convert(text)))
 if 'extra_example'in data:
  question,steps=data['extra_example'];examples.append(dict(title='Worked example '+str(len(examples)+1)+' — check the physical event',question=convert(question),solution=[convert(v)for v in steps]));blocks.append(dict(kind='example',index=len(examples)-1))
 mistake_match=re.search(r'\*\*Common mistake\.\*\* ([^\n]+)',raw);mistake=mistake_match[1]if mistake_match else data['mistake'];tip=re.search(r'\*\*Exam tip\.\*\* ([^\n]+)',raw)[1];first=next(i for i,b in enumerate(blocks)if b['kind']=='example')+1
 optional=chapter=='projectiles'and n>=7;level='extension'if optional else'core';before=data['prerequisite'];old=old_study.get(ident,{})
 if optional:before='Optional cross-topic application. Complete the linked momentum/energy/circular-motion prerequisites first. This is not required for section 3.1 mastery. '+before
 sections=[dict(id='understand-v1',label='Understand and try',title='What model should I use?',minutes=12,level=level,requirementStatus='optional'if optional else'required',previousIds=[s['id']for s in old.get('sections',[])],intro=convert(goal),blocks=[dict(kind='text',title='Before you begin',html=convert(before))]+blocks[:first]+[turns[0]]),dict(id='reason-v1',label='Examples and decisions',title='How do I justify the method?',minutes=18,level=level,requirementStatus='optional'if optional else'required',intro=convert('Predict the first step before opening the worked example. Keep exact values until the last calculation.'),blocks=blocks[first:]+[dict(kind='mistake',html=convert(mistake)),stop,dict(kind='tip',html=convert(tip))]),dict(id='independent-v1',label='Independent practice',title='Can I apply this independently?',minutes=15,level=level,requirementStatus='optional'if optional else'required',intro=convert('Write complete working on paper. These fields check the requested final results; they do not assess a proof or award method marks.'),blocks=[turns[1]])]
 if data.get('explorer'):sections[0]['blocks'].insert(-1,dict(kind='mechanics',id=f'fm-{chapter}-v1-l{n:02d}-explorer',chapter=chapter,exploration=data['explorer']))
 for extra in data.get('extra_explorers',[]):sections[1]['blocks'].insert(0,dict(kind='mechanics',id=f'fm-{chapter}-v1-l{n:02d}-'+extra,chapter=chapter,exploration=extra))
 revision=dict(body=convert(data['revision'])+next(iter(images.values()),''),checks=convert(data['revision_check']),examTip=convert(tip))
 study=dict(updatedOn='2026-12-07',description=(title+' with worked examples, diagrams and independent practice for Cambridge 9231 Further Mechanics.')[:160],sections=sections,glossary=[dict(term=k,definition=convert(v))for k,v in data['glossary']],examples=examples,revision=revision,previousChecks=[b for sec in old.get('sections',[])for b in sec['blocks']if b['kind']=='check']+old.get('extraPractice',[]))
 packaged=dict(key=key,id=ident,title=title,summary=goal,objective=goal,before=convert(before),ideas=''.join(b['html']for b in blocks if 'html'in b),method=convert(data.get('method','Define the model and sign convention. Select the event. Solve the equations, check physical constraints and round only at the end.')),mistakes=[mistake,'Check the sign convention and units.','Reject a root outside the physical model.'],examples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'fm-{chapter}-v1-l{n:02d}-example-{j+1}')for j,e in enumerate(examples[:4])])
 return study,packaged,ledger,images

def build(chapter,through):
 base=json.loads((OUT/(chapter+'-v1.json')).read_text(encoding='utf-8'));old_study=json.loads((OUT/(chapter+'-study.json')).read_text(encoding='utf-8'));studies=copy.deepcopy(old_study);lessons={l['id']:l for l in base['lessons']};ledgers={};images={}
 for n in range(1,through+1):
  study,packaged,ledger,imgs=lesson(chapter,n,old_study);studies[packaged['id']]=study;lessons[packaged['id']]=packaged;ledgers[str(n)]=ledger;images.update(imgs)
 if chapter=='projectiles':
  from mechanics_owner_supplements import projectiles_diagnostic,projectiles_mixed
  studies[MAP[chapter][0][1]]['extraPractice']=projectiles_diagnostic(md,SOURCE/chapter)
  if through==8:studies[MAP[chapter][7][1]]['examPractice']=projectiles_mixed(md,SOURCE/chapter)
 if chapter=='equilibrium':
  from mechanics_owner_supplements import equilibrium_diagnostic
  studies[MAP[chapter][0][1]]['extraPractice']=equilibrium_diagnostic(md,SOURCE/chapter)
 from mechanics_owner_supplements import legacy_review_paths
 legacy_review_paths(chapter,base,studies,MAP[chapter],ROOT)
 source=json.loads((SOURCE/chapter/'practice/questions.json').read_text(encoding='utf-8'));qs=[convert_question(q,chapter,images)for q in source['questions']if q['lesson']<=through]
 normalize=lambda s:re.sub(r'\s+',' ',re.sub(r'</?(?:p|div|span|h[1-6]|ol|ul|li|strong|em|figure|figcaption|img|table|thead|tbody|tr|td|th)\b[^>]*>','',s)).strip().lower()
 seen={normalize(q['prompt_html']):q['id']for q in base['questions']};held=[];unique=[]
 for q in qs:
  fingerprint=normalize(q['prompt_html'])
  if fingerprint in seen:held.append(dict(id=q['id'],duplicateOf=seen[fingerprint]));continue
  seen[fingerprint]=q['id'];unique.append(q)
 families=collections.defaultdict(list)
 for q in unique:
  if q['collection']!='exam':families[q['family_uid']].append(q)
 for family in families.values():family[0]['collection']='short'
 order=[l[1]for l in MAP[chapter]]
 edition=dict(version='1.1.0',preserveAllQuestions=True,preserveRetiredProgress=True,practicePool=True,retiredQuestions=[],lessons=[lessons[i]for i in order if i in lessons],questions=unique)
 dump(OUT/(chapter+'-study-v1.json'),studies);dump(OUT/(chapter+'-learning-v1.json'),edition)
 from mechanics_owner_presentation import prepare
 prepare(chapter,md,OUT,SOURCE)
 report=dict(chapter=chapter,completedLessons=through,sourceQuestionCount=len(source['questions']),newQuestionCount=len(unique),retainedQuestionCount=len(base['questions']),totalQuestionCount=len(unique)+len(base['questions']),heldDuplicates=held,lessonVerification=ledgers,sourceSha256=hashlib.sha256((SOURCE/chapter/'practice/questions.json').read_bytes()).hexdigest())
 dump(OUT/(chapter+'-owner-verification-v1.json'),report);print(json.dumps({k:v for k,v in report.items()if k not in ['lessonVerification','sourceSha256']}))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('chapter',choices=MAP);p.add_argument('--through',type=int,required=True);a=p.parse_args();build(a.chapter,a.through)
