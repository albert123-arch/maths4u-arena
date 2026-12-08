"""Incremental, repeatable adapter. Run --stage N only after stage N-1 passes QA.

The original release files are inputs, never overwritten. No database access.
"""
import argparse, collections, copy, hashlib, html, json, re, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path('.local/hooke-20261208/python').resolve()))
import markdown

ROOT = Path('content/packages/hookes-law-9231')
OUT = Path('content/original/9231-mechanics')
PUBLIC = Path('public/assets/study/9231/mechanics/hooke-9231')
KEYS = ['models', 'loads', 'systems', 'energy', 'speed', 'friction', 'stages', 'circular', 'exam']
MODES = [['models'], ['load'], ['opposed', 'midpoint'], [], ['energy'], ['rough'], ['slack'], ['pendulum', 'disc'], []]
manifest = json.loads((ROOT/'lessons/manifest.json').read_text(encoding='utf8'))
raw = json.loads((ROOT/'practice/questions.json').read_text(encoding='utf8'))['questions']
baseline = json.loads((OUT/'hooke-v1.json').read_text(encoding='utf8'))
oldstudy = json.loads((OUT/'hooke-study.json').read_text(encoding='utf8'))

def md(text):
    # Protect all maths from Markdown's underscore/backslash processing.
    maths=[]
    def hold(m):
        maths.append(m.group()); return f'HLFORMULA{len(maths)-1}TOKEN'
    text=re.sub(r'\$\$[\s\S]*?\$\$|\$[^$\n]+\$',hold,text)
    text=re.sub(r'!\[([^]]*)\]\(\.\./assets/([^)]*)\.png\)\{[^}]*\}',r'<figure><img src="/assets/study/9231/mechanics/hooke-9231/\2.svg" alt="\1"><figcaption>\1</figcaption></figure>',text)
    rendered=markdown.markdown(text,extensions=['tables','sane_lists'])
    for i,formula in enumerate(maths): rendered=rendered.replace(f'HLFORMULA{i}TOKEN',html.escape(formula,quote=False))
    return rendered

def descriptor(a):
    t=a['type']; unit=a.get('unit','')
    if t=='numeric':
        return dict(kind='scalar',expected=a['expression'],unit=unit,precision='exact' if a.get('exact_required') else '1dp' if a.get('rounding',{}).get('digits')==1 else '3sf')
    if t=='symbolic': return dict(kind='formula',expected=a['expression'],variables=a['variables'],positive=a['variables'],unit=unit)
    if t=='classification': return dict(kind='classification',accepted=a['accepted'])
    if t=='interval':
        def bound(side): return dict(kind='scalar',expected=a[side+'_expression'],unit=unit,precision='3sf')
        return dict(kind='interval',lower=bound('lower'),upper=bound('upper'),lowerInclusive=a['include_lower'],upperInclusive=a['include_upper'],variable=a.get('variable','x').replace('\\',''))
    raise ValueError(t)

def field(q):
    if q['mode']=='MC':
        return dict(key='answer',label='Choose one answer',type='choice',expected=str(q['correct_index']),options={str(i):md(s) for i,s in enumerate(q['options_md'])})
    a=q['answer']; d=descriptor(a)
    expected=a.get('expression',a.get('display',''))
    if a['type']=='classification': expected=a['accepted'][0]
    if a['type']=='interval': expected=('[' if a['include_lower'] else '(')+a['lower_expression']+','+a['upper_expression']+(']' if a['include_upper'] else ')')
    return dict(key='answer',label='Answer'+(' ('+a['unit']+')' if a.get('unit') else ''),type='number',expected=expected,mechanics=d)

def question(q):
    written=q['mode']=='WRITTEN'
    prompt=md(q['prompt_md'])+'<p>For numerical calculations use $g=10\\,\\mathrm{m\\,s^{-2}}$ unless the question requests symbolic $g$.</p>'
    if q.get('cross_topic','') and 'extension' in q['cross_topic'].lower(): prompt='<p><strong>Extension · §3.6. Not required for §3.4 mastery.</strong></p>'+prompt
    if q.get('diagram'):
        prompt+='<figure><img src="/assets/study/9231/mechanics/hooke-9231/questions/'+q['id']+'.svg" alt="'+html.escape(q['skill'].replace('_',' '))+'; schematic, not for measurement."><figcaption>Schematic; not for measurement.</figcaption></figure>'
    if written:
        prompt+='<ol type="a">'+''.join('<li>'+md(p['prompt_md'])+f' [{p["marks"]}]</li>' for p in q['parts'])+'</ol>'
        parts=[dict(label=chr(97+i),marking_criteria=[dict(code=r['code'],marks=r['marks'],description_html=md(r['criterion'])) for r in p['mark_scheme']]) for i,p in enumerate(q['parts'])]
        solution=''.join('<h3>Part '+chr(97+i)+'</h3>'+md(p['solution_md']) for i,p in enumerate(q['parts']))
        answer=''.join('<p>('+chr(97+i)+') '+md(p['answer']['display'])+'</p>' for i,p in enumerate(q['parts']))
        hint=''.join(md(p['hint_md']) for p in q['parts'])
    else:
        parts=[dict(label='a',marking_criteria=[dict(code='B1',marks=1,description_html='<p>Correct complete answer.</p>')])]
        solution=md(q['solution_md']); answer=md(q['answer']['display']); hint=md(q['hint_md'])
    return dict(id=q['id'],family_uid=q['id'] if written else 'hl9231-'+q['mode'].lower()+'-'+q['skill'],lesson=KEYS[q['lesson']-1],title=q['skill'].replace('_',' ').capitalize(),collection='exam' if written else 'short',prompt_html=prompt,answer_html=answer,solution_html=solution,hint_html=hint,marks=q.get('marks',1),difficulty=3 if written else 2,fields=[] if written else [field(q)],parts=parts,verification='hl9231-package-'+q['skill'])

def check(q):
    return dict(kind='check',id=q['id']+'-check',title='Your turn',prompt=md(q['prompt_md'])+'<p>For numerical calculations use $g=10\\,\\mathrm{m\\,s^{-2}}$ unless the question requests symbolic $g$.</p>',fields=[field(q)],hint=md(q['hint_md']),solution=md(q['solution_md']))

LEGACY_WRITTEN={1:3,2:7,3:8,4:2,5:2,6:3,7:2,8:6,9:5,10:5,11:7,12:7,13:6,14:7,15:3,16:9,17:3,18:8,19:7,20:9,21:6,22:5,23:2,24:2,25:5,26:9,27:9,28:7,29:9,30:9,31:7}

def legacy_lesson(q):
    match=re.search(r'_variant_(\d+)_v1$',q['id'])
    if match: return LEGACY_WRITTEN[int(match[1])]
    name=q['title'].lower()
    if any(w in name for w in ['collision','impact']):return 9
    if 'friction' in name:return 6
    return dict(models=1,energy=4,systems=3,stages=7)[q['lesson']]

def textblocks(body):
    pieces=re.split(r'\*Answer:\*([^\n]+)',body)
    result=[]
    for i,piece in enumerate(pieces):
        if piece.strip(): result.append(dict(kind='further',title='Show answer',html=md(piece)) if i%2 else dict(kind='text',html=md(piece)))
    return result

def revision(n,text):
    title=text.splitlines()[0].lstrip('# ')
    equations=re.findall(r'(?<!\$)\$([^$\n]+)\$(?!\$)',text)
    equations=list(dict.fromkeys(e for e in equations if len(e)>8))[:7]
    image=re.search(r'!\[[^]]*\]\([^)]*\)\{[^}]*\}',text)
    return md('## '+title+'\n\n'+(image[0]+'\n\n' if image else '')+'### Formulae and conditions\n\n'+'; '.join('$'+e+'$' for e in equations)+'.\n\n### Method\n\n1. Draw actual and natural lengths, choose a positive direction and identify taut, slack or compressed elements.\n2. Resolve actual forces for equilibrium or instantaneous acceleration. Use the total energy of all particles and active elements for speed.\n3. Test feasibility, zero speed, zero acceleration and each geometric or slack boundary. Select the first reachable event.\n\n### Check before answering\n\nA slack string has zero tension and EPE. A compressed spring stores positive EPE. Static friction satisfies an inequality. Use actual stretched length for orbit geometry. Give exact values or three significant figures; degree angles to one decimal place. Proof and method marks require written working. Use g = 10 m/s² unless stated otherwise.')

def build(stage):
    lessons=[]; study={}; added=[]
    for n in range(1,stage+1):
        entry=manifest[n-1]; key=KEYS[n-1]; tid='fm_hooke_'+key
        text=(ROOT/'lessons'/entry['file']).read_text(encoding='utf8')
        if n==7: text=text.replace('on a smooth line','on a smooth horizontal line')
        qs=[q for q in raw if q['lesson']==n]
        legacy=next((copy.deepcopy(l) for l in baseline['lessons'] if l['key']==key),None)
        examples=[]; sections=[]
        chunks=re.split(r'^## (.+)$',text,flags=re.M)
        preamble=re.sub(r'^# .+\n|\*\*Learning objectives\.\*\*[^\n]+', '', chunks[0], flags=re.M).strip()
        if preamble: sections.append(dict(id=f'hl9231-{n:02d}-introduction',title='Model and conditions',label='Model and conditions',minutes=7,level='core',requirementStatus='required',intro='',blocks=[dict(kind='text',html=md(preamble))]))
        for i in range(1,len(chunks),2):
            heading,body=chunks[i:i+2]; blocks=[]
            if heading.startswith(('Worked example','Worked exam-style')):
                split=re.split(r'\*\*Solution(?: and author-created mark guidance)?\.\*\*',body,maxsplit=1)
                prompt=split[0]; sep=len(split)==2; solution=split[1] if sep else ''
                if sep:
                    examples.append(dict(title=heading,question=md(prompt),solution=[md(solution)]))
                    blocks.append(dict(kind='example',index=len(examples)-1))
                else: blocks.extend(textblocks(body))
            else: blocks.extend(textblocks(body))
            optional='cross-topic' in heading.lower() or 'optional' in heading.lower()
            sections.append(dict(id=f'hl9231-{n:02d}-section-{(i+1)//2}',title=heading,label=heading,minutes=7,level='extension' if optional else 'core',requirementStatus='optional' if optional else 'required',intro='',blocks=blocks))
        # Every taught method gets fresh native formative practice, solutions hidden by native controls.
        quick=[q for q in qs if q['mode']!='WRITTEN' and 'extension' not in (q.get('cross_topic') or '')]
        extension=[q for q in qs if q['mode']!='WRITTEN' and 'extension' in (q.get('cross_topic') or '')]
        if extension: sections.append(dict(id=f'hl9231-{n:02d}-impact-extension',title='Optional impact practice: section 3.6',label='Impact extension',minutes=10,level='extension',requirementStatus='optional',intro='<p>Study Momentum first. These checks do not block section 3.4 mastery.</p>',blocks=[check(q) for q in extension]))
        core=[section for section in sections if section.get('requirementStatus')!='optional']
        used=min(len(quick),len(core))
        for i,q in enumerate(quick[:used]): core[i]['blocks'].append(check(q))
        for mode in MODES[n-1]: core[-1]['blocks'].append(dict(kind='hooke',id='hl9231-lab-'+mode,exploration=mode))
        if n==1:
            diagnostic=(ROOT/'practice/diagnostic.md').read_text(encoding='utf8')
            questions,_,answers=diagnostic.partition('## Answers and remediation')
            sections.insert(0,dict(id='hl9231-readiness',title='Readiness check: 15 prerequisites',label='Readiness check',minutes=15,level='core',blocks=[dict(kind='text',html=md(questions)),dict(kind='further',title='Answers and remediation',html=md(answers))]))
        # Keep existing anchors and checkpoints, with their historical IDs and answers.
        if tid in oldstudy:
            previous=copy.deepcopy(oldstudy[tid]); offset=len(examples); examples+=previous['examples']
            for section in previous['sections']:
                for block in section['blocks']:
                    if block['kind']=='example': block['index']+=offset
            sections+=previous['sections']
        # Every retained written item has an explicit taught model and original solution.
        for item in baseline['questions']:
            if item['collection']!='exam' or legacy_lesson(item)!=n: continue
            optional=bool(re.search(r'impact|collision|coalesc',item['title'],re.I))
            idx=len(examples)
            examples.append(dict(title='Retained exam model: '+item['title'],question=item['prompt_html'],solution=[re.sub(r'<figure[^>]*>[^<]*<img[^>]*pkg_mh_18_1_[\s\S]*?</figure>','',item['solution_html'])]))
            sections.append(dict(id='hl9231-retained-'+item['id'],title='Model: '+item['title'],label=item['title'],minutes=8,level='extension' if optional else 'further',requirementStatus='optional' if optional else 'required',intro='<p>Work through this retained model before attempting its independent variants. Marking guidance is authored.</p>',blocks=[dict(kind='example',index=idx)]))
        for section in sections:
            if section['id']=='impact-then-compression': section.update(level='extension',requirementStatus='optional')
        objective=re.search(r'\*\*Learning objectives\.\*\* (.+)',text).group(1)
        native_examples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'hl9231-{n}-example-{i}') for i,e in enumerate(examples[:4])]
        for q in [q for q in qs if q['mode']=='WRITTEN']:
            if len(native_examples)>=3: break
            native_examples.append(dict(title='Worked model: '+q['skill'].replace('_',' '),question=md(q['prompt_md']),solution=''.join(md(p['prompt_md'])+md(p['solution_md']) for p in q['parts']),verification=q['id']))
        lessons.append(dict(key=key,id=tid,title=entry['title'],summary=objective,objective=objective,before='<p>Use g = 10 m s⁻² unless stated otherwise. Review the readiness check when needed.</p>',ideas=md(preamble or chunks[2]),method='<p>Draw the geometry; identify active elements and real force directions; choose force balance or energy; check the physical domain and first reachable event.</p>',mistakes=legacy['mistakes'] if legacy else ['Use actual length minus natural length.','A slack string cannot push or store elastic energy.','Check feasibility and the first reachable event.'],examples=native_examples))
        study[tid]=dict(updatedOn='2026-12-08',description=objective,sections=sections,examples=examples,glossary=[dict(term='Natural length',definition='Length with no elastic force.'),dict(term='Actual length',definition='Current separation measured along the active element.'),dict(term='Stiffness',definition='$k=\\lambda/l$, in N/m.')],revision=dict(body=revision(n,text),checks='<p>Check lengths, force directions, units and physical bounds.</p>',examTip='<p>Show working. Authored marking guidance is not an official Cambridge mark scheme.</p>'),related=([dict(title='Circular Motion: prerequisite for elastic orbits',href='/courses/maths4u-9231-mechanics/chapters/circular-motion')] if n==8 else []),extraPractice=[check(q) for q in quick[used:]]+copy.deepcopy(oldstudy.get(tid,{}).get('extraPractice',[])))
        converted=[question(q) for q in qs]
        families=set()
        for item in converted:
            if item['collection']=='exam': continue
            if item['family_uid'] in families or 'extension' in (next(q.get('cross_topic') for q in qs if q['id']==item['id']) or ''): item['collection']='variant'
            families.add(item['family_uid'])
        added += converted
    # During staged authoring, untouched legacy lessons remain available.
    lessons += [l for l in baseline['lessons'] if l['key'] not in KEYS[:stage]]
    for tid,value in oldstudy.items(): study.setdefault(tid,value)
    momentum='/courses/maths4u-9231-mechanics/topics/fm_momentum_direct'
    study['fm_hooke_models']['related']=[dict(title='Review forces and resolution',href='/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_force_models'),dict(title='Review Newton’s law',href='/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_resultant'),dict(title='Review work and energy',href='/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_work_done')]
    if stage==9: study['fm_hooke_exam']['related']=[dict(title='Optional section 3.6 prerequisite: Momentum',href=momentum)]
    for item in baseline['questions']+added:
        if re.search(r'impact|collision|coalesc',item['title'],re.I)and not re.search(r'without an impact',item['title'],re.I):
            study['fm_hooke_'+item['lesson']].setdefault('examPractice',dict(starters=[],needs={}))['needs'][item['family_uid']]=[momentum]
    edition=dict(version='2.0.0',preserveAllQuestions=True,preserveRetiredProgress=True,practicePool=True,retiredQuestions=[],lessons=lessons,questions=added)
    (OUT/'hooke-learning-v2.json').write_text(json.dumps(edition,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    (OUT/'hooke-study-v2.json').write_text(json.dumps(study,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    PUBLIC.mkdir(parents=True,exist_ok=True)
    for asset in (ROOT/'assets').rglob('*.svg'):
        target=PUBLIC/asset.relative_to(ROOT/'assets'); target.parent.mkdir(parents=True,exist_ok=True); target.write_text(asset.read_text(encoding='utf8').replace('N/m','N m⁻¹').replace('Actual length / state','Actual length and state').replace('Tension / thrust','Tension or thrust'),encoding='utf8')
    audit=dict(stage=stage,retained=len(baseline['questions']),added=len(added),total=len(baseline['questions'])+len(added),newModes=dict(collections.Counter(q['mode'] for q in raw if q['lesson']<=stage)),mapping={manifest[i]['id']:'fm_hooke_'+KEYS[i] for i in range(stage)},sourceSha256=hashlib.sha256((ROOT/'practice/questions.json').read_bytes()).hexdigest())
    Path('docs/audit/hooke-9231-integration-20261208.json').write_text(json.dumps(audit,indent=2)+'\n',encoding='utf8')
    print(json.dumps(audit))

if __name__=='__main__':
    parser=argparse.ArgumentParser(); parser.add_argument('--stage',type=int,choices=range(1,10),required=True)
    build(parser.parse_args().stage)
