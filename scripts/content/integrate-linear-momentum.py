"""Additive stage adapter. Source questions are canonical; native history is immutable."""
import argparse,collections,copy,hashlib,html,json,re,sys
from pathlib import Path
sys.path.insert(0,str(Path('.local/hooke-20261208/python').resolve()))
import markdown
OUT=Path('content/original/9231-mechanics');BASE=Path('content/packages/linear-momentum-9231')
CONFIG={'variable':('Linear_Motion_9231_Codex','lm9231',['time','timeforces','position','resistance','nonlinear','limits','inverse','multistage']),'momentum':('Momentum_9231_Codex','mo9231',['direct','inverse','surfaces','spheres','oblique','successive','walls','combined'])}
def setup(chapter):
 global ROOT,PREFIX,KEYS,PUBLIC,raw,manifest,baseline,oldstudy,CHAPTER
 CHAPTER=chapter;folder,PREFIX,KEYS=CONFIG[chapter];ROOT=BASE/folder;PUBLIC=Path('public/assets/study/9231/mechanics')/(chapter+'-9231')
 raw=json.loads((ROOT/'practice/questions.json').read_text(encoding='utf8'))['questions'];manifest=json.loads((ROOT/'lessons/manifest.json').read_text(encoding='utf8'));baseline=json.loads((OUT/(chapter+'-v1.json')).read_text(encoding='utf8'));oldstudy=json.loads((OUT/(chapter+'-study.json')).read_text(encoding='utf8'))
def md(text):
 maths=[]
 def hold(m):maths.append(m.group());return 'FMFORMULA'+str(len(maths)-1)+'TOKEN'
 text=re.sub(r'\$\$[\s\S]*?\$\$|\$[^$\n]+\$',hold,text)
 text=re.sub(r'!\[([^]]*)\]\(\.\./assets/([^)]*)\.png\)(?:\{[^}]*\})?',lambda m:'<figure><img src="/assets/study/9231/mechanics/'+CHAPTER+'-9231/'+m[2]+'.svg" alt="'+html.escape(m[1],quote=True)+'"><figcaption>'+html.escape(m[1])+'</figcaption></figure>',text)
 out=markdown.markdown(text,extensions=['tables','sane_lists'])
 for i,f in enumerate(maths):out=out.replace('FMFORMULA'+str(i)+'TOKEN',html.escape(f,quote=False))
 return out
def descriptor(a):
 unit=a.get('unit','');unit='degrees'if unit in ['degrees','°','deg']else unit
 if a['type']=='numeric':return dict(kind='scalar',expected=a['expression'],unit=unit,precision='exact'if a.get('exact_required')else'1dp'if a.get('rounding',{}).get('kind')=='decimal_places'else'3sf')
 if a['type']=='symbolic':return dict(kind='formula',expected=a['expression'],variables=sorted(set(re.findall(r'\b[a-z]\b',a['expression']))),positive=[],unit=unit)
 raise ValueError(a['type'])
def field(q):
 if q['mode']=='MC':return dict(key='answer',label='Choose one answer',type='choice',expected=str(q['correct_option_index']),options={str(i):md(s)for i,s in enumerate(q['options_md'])})
 a=q['answer'];return dict(key='answer',label='Answer'+(' ('+a['unit']+')'if a.get('unit')else''),type='number',expected=a['expression'],mechanics=descriptor(a))
def question(q):
 written=q['mode']=='WRITTEN';prompt=md(q['prompt_md'])
 if q.get('g_m_s2'):prompt+='<p>Use $g=10\\,\\mathrm{m\\,s^{-2}}$ unless stated otherwise.</p>'
 if q.get('cross_topic'):prompt+='<p><strong>Combined application:</strong> '+html.escape(q['cross_topic'])+'. Review the linked prerequisites.</p>'
 if q.get('diagram'):prompt+='<figure><img src="/assets/study/9231/mechanics/'+CHAPTER+'-9231/questions/'+q['id']+'.svg" alt="'+html.escape(q['diagram_alt'],quote=True)+'"><figcaption>Schematic; not to scale.</figcaption></figure>'
 ps=q['parts']if written else[q]
 if written:prompt+='<ol type="a">'+''.join('<li>'+md(p['prompt_md'])+' ['+str(p['marks'])+']</li>'for p in ps)+'</ol>'
 parts=[dict(label=chr(97+i),marking_criteria=[dict(code=r['code'],marks=r['marks'],description_html=md(r['criterion']))for r in p['mark_scheme']])for i,p in enumerate(ps)]
 return dict(id=q['id'],family_uid=q['id']if written else PREFIX+'-'+q['mode'].lower()+'-'+q['skill'],lesson=KEYS[q['lesson']-1],title=q['model_family'],collection='exam'if written else'short',prompt_html=prompt,answer_html=''.join('<p>('+chr(97+i)+')</p>'+md(p['answer']['display'])for i,p in enumerate(ps)),solution_html=''.join(('<h3>Part '+chr(97+i)+'</h3>'if written else'')+md(p['solution_md'])for i,p in enumerate(ps)),hint_html=''.join(md(p['hint_md'])for p in ps),marks=q['marks'],difficulty={'foundation':1,'core':2,'exam':3}.get(q['difficulty'],3),fields=[]if written else[field(q)],parts=parts,verification=PREFIX+'-package-'+q['skill'])
def check(q):return dict(kind='check',id=q['id']+'-check',title='Your turn',prompt=md(q['prompt_md']),fields=[field(q)],hint=md(q['hint_md']),solution=md(q['solution_md']))
def optional(title):return CHAPTER=='momentum'and bool(re.search(r'impulse|force sensor|contact force|impact measurement',title,re.I))
def revision(n,title,text):
 body=text.split('## Key ideas',1)[-1].split('## Worked examples')[0];body=re.sub(r'!\[.*?\]\(.*?\)','',body);equations=[a or b for a,b in re.findall(r'\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$',body)];equations=[part.strip().rstrip(',')for e in equations for part in re.split(r'\\qquad',e)];formulae=list(dict.fromkeys(e for e in equations if len(e)>=8 and re.search(r'=|<|>|\\(?:int|le|ge)',e)))[:5]
 if CHAPTER=='variable'and n==8:formulae=[r'x(T^+)=x(T^-),\quad v(T^+)=v(T^-)',r'\tau=t-T',r'H=x_T+\frac{v_T^2}{2g},\quad v_T>0',r't_{\rm top}=T+\frac{v_T}{g}']
 method='Choose a signed axis and the appropriate independent variable. Set up Newton’s law, separate variables and apply the initial condition. Check domains, physical branches, first events, endpoints and limiting values.'if CHAPTER=='variable'else'Draw the line of centres or surface normal. Check approach, conserve momentum only for an appropriate isolated system and apply restitution normally. Preserve tangential components. Reconstruct signed vectors, check separation and update positions before each further impact.'
 return md('## '+title+'\n\n![Reference diagram](../assets/lesson-'+str(n).zfill(2)+'.png)\n\n### Formulae and conditions\n\n'+'\n\n'.join('$'+f+'$'for f in formulae)+'\n\n### Method\n\n'+method+'\n\n### Check\n\nGive exact expressions or correctly rounded answers to three significant figures; degree angles to one decimal place. Method and proof marks require written working. Marking guidance is authored, not an official Cambridge scheme.')
def build(chapter,stage):
 setup(chapter);lessons=[];study={};added=[]
 for n in range(1,stage+1):
  entry=manifest[n-1];key=KEYS[n-1];tid='fm_'+chapter+'_'+key;text=(ROOT/'lessons'/entry['file']).read_text(encoding='utf8');qs=[q for q in raw if q['lesson']==n];examples=[];sections=[];chunks=re.split(r'^## (.+)$',text,flags=re.M)
  for i in range(1,len(chunks),2):
   heading,body=chunks[i:i+2];blocks=[]
   if heading=='Practice pathway':continue
   if heading=='Worked examples':
    sub=re.split(r'^### (.+)$',body,flags=re.M)
    for k in range(1,len(sub),2):
     title,content=sub[k:k+2];prompt,sep,sol=content.partition('**Worked solution**');assert sep,(chapter,n,title);idx=len(examples);examples.append(dict(title=title,question=md(prompt),solution=[md(sol)]));blocks.append(dict(kind='example',index=idx))
   elif heading=='Your Turn':
    prompt,sep,sol=body.partition('**Check your working**');assert sep;idx=len(examples);examples.append(dict(title='Your turn: work on paper',question=md(prompt),solution=[md(sol)]));blocks=[dict(kind='example',index=idx,tryFirst=True)]
   elif heading=='Stop & Think':
    prompt,sep,sol=body.partition('**Reveal:**');blocks=[dict(kind='text',html=md(prompt)),dict(kind='further',title='Reveal reasoning',html=md(sol))]
   else:blocks=[dict(kind='text',html=md(body))]
   sections.append(dict(id=f'{PREFIX}-{n:02d}-section-{(i+1)//2}',title=heading,label=heading,minutes=7,level='core',requirementStatus='required',intro='',blocks=blocks))
  quick=[q for q in qs if q['mode']!='WRITTEN'];used=min(len(quick),len(sections))
  for i,q in enumerate(quick[:used]):sections[i]['blocks'].append(check(q))
  sections[1]['blocks'].append(dict(kind='motionlab',id=f'{PREFIX}-lab-{n}',chapter=chapter,mode=n-1))
  if n==1:
   textdiagnostic=(ROOT/'practice/diagnostic.md').read_text(encoding='utf8');prompt,sep,answers=textdiagnostic.partition('## Answers and remediation');assert sep;sections.insert(0,dict(id=PREFIX+'-readiness',title='Readiness: 15 prerequisites',label='Readiness',minutes=15,level='further',requirementStatus='optional',intro='',blocks=[dict(kind='text',html=md(prompt)),dict(kind='further',title='Answers and remediation',html=md(answers))]))
  if tid in oldstudy:
   previous=copy.deepcopy(oldstudy[tid]);offset=len(examples);examples+=previous['examples']
   for sec in previous['sections']:
    if optional(sec['title']):sec.update(level='extension',requirementStatus='optional')
    for b in sec['blocks']:
     if b['kind']=='example':b['index']+=offset
   sections+=previous['sections']
  for old in baseline['questions']:
   if old['collection']!='exam'or old['lesson']!=key:continue
   idx=len(examples);examples.append(dict(title='Retained model: '+old['title'],question=old['prompt_html'],solution=[old['solution_html']]));sections.append(dict(id=PREFIX+'-retained-'+old['id'],title=old['title'],label=old['title'],minutes=8,level='extension'if optional(old['title'])else'further',requirementStatus='optional'if optional(old['title'])else'required',intro='<p>Original authored marking guidance; show working.</p>',blocks=[dict(kind='example',index=idx)]))
  if n==8:
   for test in json.loads((ROOT/'practice/chapter_tests.json').read_text(encoding='utf8')):
    papers=[]
    for item in test['questions']:
     c=question(item);papers.append(dict(id=item['id'],title=item['model_family'],marks=item['marks'],question=c['prompt_html'],solution=c['solution_html'],hint=c['hint_html'],marking=''.join('<p><strong>Part '+p['label']+'</strong></p>'+''.join('<p>'+str(r['marks'])+' '+r['code']+': '+r['description_html']+'</p>'for r in p['marking_criteria'])for p in c['parts'])))
    ident=PREFIX+'-chapter-test-'+str(test['test']).lower().replace(' ','-');sections.append(dict(id=ident,title='Chapter Test '+str(test['test']),label='Chapter Test '+str(test['test']),minutes=60,level='further',requirementStatus='optional',intro='<p>Separate holdout assessment; '+str(test['marks'])+' marks. Work on paper before opening solutions. Self-mark or ask a teacher to mark each method and accuracy criterion.</p>',blocks=[dict(kind='paperTest',id=ident+'-paper',questions=papers)]))
  objectives=text.split('## Learning objectives',1)[1].split('##',1)[0].strip();objective=' '.join(x.lstrip('- ').strip()for x in objectives.splitlines());native=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'{PREFIX}-{n}-example-{i}')for i,e in enumerate(examples[:4])]
  while len(native)<3:native.append(copy.deepcopy(native[0]))
  lessons.append(dict(key=key,id=tid,title=entry['title'],summary=objective,objective=objective,before=md(objectives),ideas=sections[0]['blocks'][0].get('html','<p>Choose a physical model.</p>'),method='<p>Model, solve and test the physical domain.</p>',mistakes=['Check the signed direction.','Apply the initial conditions.','Check the physical branch and first event.'],examples=native))
  study[tid]=dict(updatedOn='2026-12-08',description=objective,sections=sections,examples=examples,glossary=[dict(term='Physical domain',definition='The interval on which every mathematical and modelling condition is satisfied.')],revision=dict(body=revision(n,entry['title'],text),checks='<p>Check signs, units, domains and limiting cases.</p>',examTip='<p>Show working. Method and proof marks need human assessment.</p>'),extraPractice=[check(q)for q in quick[used:]]+copy.deepcopy(oldstudy.get(tid,{}).get('extraPractice',[])))
  if chapter=='variable':
   prereq='/courses/maths4u-9709-p3/topics/'
   if n==1:study[tid]['related']=[dict(title='Review separable differential equations',href=prereq+'orig_9709_p3_de_separation'),dict(title='Review standard integration',href=prereq+'orig_9709_p3_int_standard'),dict(title='Review partial fractions',href=prereq+'orig_9709_p3_int_partial_fractions')]
   if n==2:study[tid]['related']=[dict(title='Review integration by parts',href=prereq+'orig_9709_p3_int_parts'),dict(title='Review trigonometric and logarithmic integrals',href=prereq+'orig_9709_p3_int_trig_log')]
   if n==5:study[tid]['related']=[dict(title='Integration by partial fractions',href=prereq+'orig_9709_p3_int_partial_fractions'),dict(title='Integration by substitution',href=prereq+'orig_9709_p3_int_substitution')]
   needs={}
   for item in qs:
    if item.get('cross_topic'):needs[item['id']if item['mode']=='WRITTEN'else PREFIX+'-'+item['mode'].lower()+'-'+item['skill']]=['/courses/maths4u-9231-mechanics/chapters/projectiles']
   if needs:
    study[tid]['examPractice']=dict(starters=[],needs=needs)
    for href in sorted({href for values in needs.values()for href in values}):
     if not any(a['href']==href for a in study[tid].get('related',[])):study[tid].setdefault('related',[]).append(dict(title='Prerequisite: '+href.rsplit('/',1)[-1].replace('-',' ').capitalize(),href=href))
  if chapter=='momentum':
   moved=[]
   def impulse_check(b):return b.get('kind')=='check'and any('impulse'in (f.get('key','')+' '+f.get('label','')).lower()for f in b.get('fields',[b.get('field',{})]))
   for sec in study[tid]['sections']:
    moved.extend(b for b in sec['blocks']if impulse_check(b));sec['blocks']=[b for b in sec['blocks']if not impulse_check(b)]
   extra=study[tid]['extraPractice'];moved.extend(b for b in extra if impulse_check(b));study[tid]['extraPractice']=[b for b in extra if not impulse_check(b)]
   if moved:study[tid]['sections'].append(dict(id=PREFIX+'-impulse-'+str(n),title='Optional prerequisite: impulse calculations',label='Optional impulse',minutes=10,level='extension',requirementStatus='optional',intro='<p>Retained practice; these checks do not block section 3.6 mastery.</p>',blocks=moved))
   links={'3.1':'projectiles','3.3':'circular-motion','3.4':'hookes-law','3.5':'linear-motion-variable-force'};needs={}
   for item in qs:
    if item.get('cross_topic')in links:needs[item['id']if item['mode']=='WRITTEN'else PREFIX+'-'+item['mode'].lower()+'-'+item['skill']]=['/courses/maths4u-9231-mechanics/chapters/'+links[item['cross_topic']]]
   if needs:
    study[tid]['examPractice']=dict(starters=[],needs=needs)
    for href in sorted({href for values in needs.values()for href in values}):
     if not any(a['href']==href for a in study[tid].get('related',[])):study[tid].setdefault('related',[]).append(dict(title='Prerequisite: '+href.rsplit('/',1)[-1].replace('-',' ').capitalize(),href=href))
   if n==1:study[tid]['related']=[dict(title='Review signed components and resolution',href='/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_force_models')]
  converted=[question(q)for q in qs];families=set()
  for q in converted:
   if q['collection']=='exam':continue
   if q['family_uid']in families:q['collection']='variant'
   families.add(q['family_uid'])
  added+=converted
 lessons +=[l for l in baseline['lessons']if l['key']not in KEYS[:stage]]
 for tid,v in oldstudy.items():study.setdefault(tid,v)
 # The source diagnostic includes integration directions, which are not student content.
 for value in study.values():
  for section in value['sections']:
   if section['id']!=PREFIX+'-readiness':continue
   block=section['blocks'][0];block['html']=re.sub(r'^<h1>[\s\S]*?</h1>\s*','',block['html'])
   block['html']=re.sub(r'<p>15 short questions\.[\s\S]*?</p>','<p>Solve these 15 prerequisite questions before opening the answer key. Use the related topic links if you need to revise.</p>',block['html'])
 # Historical solution assets keep their native help-token access control.
 # Teaching examples link to the original task instead of embedding a bare protected URL.
 for asset in baseline.get('assets',[]):
  if asset['role']!='SOLUTION':continue
  task=next(q for q in baseline['questions']if q['id']==asset['question_uid']);href='/courses/maths4u-9231-mechanics/topics/fm_'+chapter+'_'+task['lesson']+'?item='+task['id']+'#practice'
  pattern=r'<figure[^>]*>(?:(?!</figure>)[\s\S])*?<img[^>]*'+re.escape(asset['file_id'])+r'[^>]*>[\s\S]*?</figure>'
  def link(v):
   if isinstance(v,str):return re.sub(pattern,'<p><a href="'+href+'">View this model’s original solution diagram in Practice.</a></p>',v)
   if isinstance(v,list):return [link(x)for x in v]
   if isinstance(v,dict):return {k:link(x)for k,x in v.items()}
   return v
  study=link(study)
 edition=dict(version='2.0.0',preserveAllQuestions=True,preserveRetiredProgress=True,practicePool=True,retiredQuestions=[],lessons=lessons,questions=added)
 (OUT/(chapter+'-learning-v2.json')).write_text(json.dumps(edition,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n');(OUT/(chapter+'-study-v2.json')).write_text(json.dumps(study,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n');PUBLIC.mkdir(parents=True,exist_ok=True)
 for asset in (ROOT/'assets').rglob('*.svg'):
  target=PUBLIC/asset.relative_to(ROOT/'assets');target.parent.mkdir(parents=True,exist_ok=True);target.write_text(asset.read_text(encoding='utf8').replace('m²/s²','m² s⁻²').replace('m/s²','m s⁻²').replace('m/s','m s⁻¹'),encoding='utf8',newline='\n')
 audit=dict(chapter=chapter,stage=stage,retained=len(baseline['questions']),added=len(added),total=len(baseline['questions'])+len(added),newModes=dict(collections.Counter(q['mode']for q in raw if q['lesson']<=stage)),mapping={manifest[i]['id']:'fm_'+chapter+'_'+KEYS[i]for i in range(stage)},sourceSha256=hashlib.sha256((ROOT/'practice/questions.json').read_bytes()).hexdigest());Path('docs/audit/'+chapter+'-9231-integration-20261208.json').write_text(json.dumps(audit,indent=2)+'\n',encoding='utf8',newline='\n');print(json.dumps(audit))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('chapter',choices=CONFIG);p.add_argument('--stage',type=int,choices=range(1,9),required=True);a=p.parse_args();build(a.chapter,a.stage)
