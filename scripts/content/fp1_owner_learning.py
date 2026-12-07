"""Shared, deterministic conversion of owner-reviewed Further Mathematics chapter manuscripts.
Formulae remain TeX; source tables become HTML, and geometry uses reviewed SVG.
"""
from pathlib import Path
import re,json,html,hashlib,copy
import sympy as S
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'content/original/9231-fp1'
def writejson(name,value):
 (OUT/name).write_bytes((json.dumps(value,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
def val(v):return str(S.sympify(v)).replace('**','^')
def tex(v):return S.latex(S.sympify(v)).replace(r'\frac',r'\dfrac')
def math(t):return r'\('+t+r'\)'
def para(t):return '<p>'+t+'</p>'
def field(key,label,expected,kind='number',**kw):
 return dict(key=key,label=label,type=kind,expected=val(expected)if not isinstance(expected,(str,list))else expected,**kw)
def number(k,l,v):return field(k,l,v)
def poly(k,l,v,var='n'):return field(k,l,v,'polynomial',variables=[var])
def expr(k,l,v,var='n'):return field(k,l,v,'expression',variables=[var])
def choice(k,l,answer,options):return field(k,l,answer,'choice',options={a:md(b)for a,b in options.items()})
def md(raw,images=None):
 slots=[]
 def stash(m):
  t=m[0];slots.append((r'\['+t[2:-2].strip()+r'\]')if t.startswith('$$')else math(t[1:-1].strip()));return 'OWNERMATHSLOT'+str(len(slots)-1)+'END'
 raw=re.sub(r'\$\$[\s\S]*?\$\$|(?<!\\)\$(?!\$)[\s\S]*?(?<!\\)\$',stash,raw.strip())
 im=[]
 def image(m):
  assert images and m[2]in images,('Missing source diagram',m[2]);im.append(images[m[2]]);return '\n\nOWNERIMAGE'+str(len(im)-1)+'END\n\n'
 raw=re.sub(r'!\[([^\]]*)\]\(([^)]+\.svg)\)',image,raw)
 def inline(s):
  s=html.escape(s,quote=False);s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s);s=re.sub(r'\*(.+?)\*',r'<em>\1</em>',s);return s
 lines=raw.splitlines();out=[];i=0
 while i<len(lines):
  line=lines[i].strip()
  if not line or line=='---':i+=1;continue
  if re.fullmatch(r'OWNERIMAGE\d+END',line):out.append(line);i+=1;continue
  if re.match(r'^#{2,5} ',line):
   level=min(4,len(line.split(' ')[0]));out.append('<h'+str(level)+'>'+inline(line.lstrip('# '))+'</h'+str(level)+'>');i+=1;continue
  if line.startswith('|'):
   rows=[]
   while i<len(lines)and lines[i].strip().startswith('|'):
    row=[c.strip()for c in lines[i].strip().strip('|').split('|')];i+=1
    if all(re.fullmatch(r'[: -]+',c)for c in row):continue
    rows.append(row)
   out.append('<div class="table-scroll"><table><thead><tr>'+''.join('<th scope="col">'+inline(c)+'</th>'for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+inline(c)+'</td>'for c in row)+'</tr>'for row in rows[1:])+'</tbody></table></div>');continue
  if re.match(r'^(?:\d+\.\s+|- )',line):
   ordered=bool(re.match(r'^\d+\.',line));tag='ol'if ordered else'ul';items=[]
   while i<len(lines):
    l=lines[i].strip()
    if not l:i+=1;continue
    if not re.match(r'^(?:\d+\.\s+|- )',l):break
    items.append(re.sub(r'^(?:\d+\.\s+|- )','',l));i+=1
   out.append('<'+tag+'>'+''.join('<li>'+inline(v)+'</li>'for v in items)+'</'+tag+'>');continue
  buf=[line];i+=1
  while i<len(lines)and lines[i].strip()and not re.match(r'^(?:#{2,5} |\||OWNERIMAGE)',lines[i].strip()):buf.append(lines[i].strip());i+=1
  out.append(para(inline(' '.join(buf))))
 result=''.join(out)
 for j,v in enumerate(im):result=result.replace('OWNERIMAGE'+str(j)+'END',v)
 for j,v in enumerate(slots):result=result.replace('OWNERMATHSLOT'+str(j)+'END',v)
 assert '$'not in result and ':::'not in result,result[:180]
 return result

def parse_source(text,chapter):
 matches=list(re.finditer(r'^## Lesson '+str(chapter)+r'\.(\d+): (.+)$',text,re.M))
 solutions={}
 chunks=re.split(r'^### Solutions '+str(chapter)+r'\.(\d+) [^\n]*\n',text,flags=re.M)
 for i in range(1,len(chunks),2):
  n=int(chunks[i]);raw=chunks[i+1]
  entries=list(re.finditer(r'^\*\*((?:YT )?'+str(chapter)+r'\.\d+\.\d+|Stop and Think)\.\*\*\s*',raw,re.M))
  for j,m in enumerate(entries):
   body=raw[m.end():entries[j+1].start()if j+1<len(entries)else len(raw)]
   body=re.sub(r'^#{2,5} [^\n]*\n','',body,flags=re.M).strip().removesuffix('---').strip();solutions[n,m[1]]=body
 parsed=[]
 for i,m in enumerate(matches):
  n=int(m[1]);raw=text[m.end():matches[i+1].start()if i+1<len(matches)else re.search(r'^## Revision [^\n]*',text,re.M|re.I).start()]
  main,tail=raw.split('### Your Turn',1);your,independent=re.split(r'^### Lesson [^\n]*practice[^\n]*\n',tail,maxsplit=1,flags=re.M)
  def questions(block,prefix):
   entries=list(re.finditer(r'^\*\*('+prefix+str(chapter)+r'\.'+str(n)+r'\.(\d+))\.\*\*\s*',block,re.M));qs={}
   for j,e in enumerate(entries):qs[int(e[2])]=dict(source=e[1],prompt=block[e.end():entries[j+1].start()if j+1<len(entries)else len(block)].strip().removesuffix('---').strip(),solution=solutions[n,e[1]])
   return qs
  parsed.append(dict(n=n,title=m[2],main=main,yt=questions(your,'YT '),practice=questions(independent,''),stopSolution=solutions[n,'Stop and Think']))
 return parsed

def parse_review_source(text,chapter,min_practice=6):
 """Owner review editions with stable Y/P labels and a separate full solution appendix."""
 theory,teachers=text.split('## Teacher solutions and self-assessment',1)
 theory=theory.split('## Revision Sheet',1)[0]
 solutions={}
 sections=list(re.finditer(r'^### Lesson '+str(chapter)+r'\.(\d+): [^\n]+\n',teachers,re.M))
 for i,m in enumerate(sections):
  n=int(m[1]);body=teachers[m.end():sections[i+1].start()if i+1<len(sections)else len(teachers)]
  entries=list(re.finditer(r'^\*\*(Stop and Think|'+str(chapter)+r'\.'+str(n)+r'-(?:Y|P)\d+)\.\*\*\s*',body,re.M))
  for j,e in enumerate(entries):solutions[n,e[1]]=body[e.end():entries[j+1].start()if j+1<len(entries)else len(body)].strip().removesuffix('---').strip()
 matches=list(re.finditer(r'^## Lesson '+str(chapter)+r'\.(\d+): (.+)$',theory,re.M));parsed=[]
 for i,m in enumerate(matches):
  n=int(m[1]);raw=theory[m.end():matches[i+1].start()if i+1<len(matches)else len(theory)]
  main,tail=raw.split('### Your Turn',1);your,independent=re.split(r'^### (?:Independent Practice|Examination practice)\s*$',tail,maxsplit=1,flags=re.M)
  def questions(body,prefix):
   entries=list(re.finditer(r'^\*\*('+str(chapter)+r'\.'+str(n)+'-'+prefix+r'(\d+))\.\*\*\s*',body,re.M));result={}
   for j,e in enumerate(entries):result[int(e[2])]=dict(source=e[1],prompt=body[e.end():entries[j+1].start()if j+1<len(entries)else len(body)].strip().removesuffix('---').strip(),solution=solutions[n,e[1]])
   return result
  parsed.append(dict(n=n,title=m[2],main=main,yt=questions(your,'Y'),practice=questions(independent,'P'),stopSolution=solutions[n,'Stop and Think']))
 assert len(parsed)==len(matches) and all(len(l['yt'])==2 and len(l['practice'])>=min_practice for l in parsed)
 return parsed

def worked_review(raw):
 """Keep all question parts visible; reveal a complete explicitly marked solution."""
 raw=raw.strip().removesuffix('---').strip();m=re.search(r'\*\*Solution\.\*\*\s*',raw)
 assert m,raw[:180]
 prompt=raw[:m.start()].strip();solution=raw[m.end():].strip()
 # The builder places source geometry outside collapsed solution steps.
 solution=re.sub(r'!\[[^\]]*\]\([^)]+\.svg\)','',solution)
 chunks=re.split(r'(?=\*\*(?:Base case|Inductive hypothesis|Inductive step|Conclusion)\.\*\*)',solution)
 if len(chunks)==1:chunks=re.split(r'\n\s*\n',solution)
 return prompt,[c.strip()for c in chunks if c.strip()]

def worked(raw):
 raw=raw.strip().removesuffix('---').strip()
 marker=re.search(r'^\*\*(?:Step \d|Part \(|Solution \()',raw,re.M)
 if marker:q=raw[:marker.start()].strip();rest=raw[marker.start():]
 else:
  parts=re.split(r'\n\s*\n',raw,maxsplit=1);q=parts[0];rest=parts[1]if len(parts)>1 else ''
  # Keep a second paragraph of mixed-question instructions visible.
  if re.match(r'^\(a\) (?:Sketch|Show|Find|State|Determine|Calculate)',rest):
   parts=re.split(r'\n\s*\n',rest,maxsplit=1);q+='\n\n'+parts[0];rest=parts[1]if len(parts)>1 else''
  # A directive followed by its displayed expression is one question.
  if re.search(r'(?:that|for|terms of|following|series|sum|given by|where|Find|find|Evaluate|evaluate)[.:]?$',q)and rest.startswith('$$'):
   end=rest.index('$$',2)+2;q+='\n\n'+rest[:end];rest=rest[end:].strip()
 # Some source examples place the first explanation in the prompt paragraph.
 clue=re.search(r' (?=The (?:images of the unit|matrix has the|rule is|coordinate rule is|area factor is)|Let \$y=)',q)
 if clue:rest=q[clue.start():].strip()+'\n\n'+rest;q=q[:clue.start()].strip()
 chunks=re.split(r'(?=^\*\*(?:Step \d|Part \(|Solution \())',rest,flags=re.M)
 if len(chunks)<=1:chunks=re.split(r'\n\s*\n',rest)
 return q,[c.strip()for c in chunks if c.strip()and c.strip()!='---']

def answer_html(fs):
 out=[]
 for f in fs:
  if f['type']=='choice':show=f['options'][str(f['expected'])]
  elif f['type']=='matrix':
   rows=f['expected'].split(';');show=math(r'\begin{pmatrix}'+r'\\'.join(' & '.join(tex(v.replace('^','**'))for v in row.split(','))for row in rows)+r'\end{pmatrix}')
  elif f['type']=='set'and re.search(r'[\[\]()U]',f['expected']):
   def bounds(raw):
    raw=raw.strip()
    if raw in ['inf','+inf']:return r'\infty'
    if raw=='-inf':return r'-\infty'
    return tex(raw.replace('^','**'))
   pieces=[]
   for piece in f['expected'].split('U'):
    part=piece.strip()
    if part[0]in '(['and part[-1]in ')]':
     lo,hi=part[1:-1].split(',');pieces.append(r'\left'+part[0]+bounds(lo)+','+bounds(hi)+r'\right'+part[-1])
    else:pieces.append(r'\{'+','.join(bounds(v)for v in part.strip('{}').split(','))+r'\}')
   show=math(r'\cup'.join(pieces))
  elif f['type']=='set':show=math(r'\varnothing')if f['expected']=='none'else math(r'\{'+','.join(tex(v.replace('^','**'))for v in f['expected'].split(','))+r'\}')
  elif f['type']=='pairs':show=math(tex(S.sympify(f['expected'].replace('^','**'))))
  elif f['type']=='equation':show=math(tex(str(f['expected']).replace('^','**'))+'=0')
  else:show=math(tex(str(f['expected']).replace('^','**')))
  out.append(para(html.escape(f['label'])+': '+show))
 return ''.join(out)

def build(config):
 parsed=config['parsed'];cells=config['cells'];study={};lessons=[];questions=[];coverage=[];exreport=[];prefix=config['prefix'];images=config.get('images',{});course=config.get('courseKey','maths4u-9231-fp1')
 def convert(raw):return md(raw,images)
 def checkpoint(n,key,prompt,fs,solution,title):
  assert fs and len(fs)<=12 and len({f['key']for f in fs})==len(fs),(n,key)
  paper=para('Show your working on paper. These fields check the named results; compare the full argument with the solution before moving on.')
  if any(w in prompt.lower()for w in ['show that','prove','sketch','explain','justify','describe','state any']):prompt+= '\n\nA correct final value alone does not establish a proof or a complete description.'
  return dict(kind='check',id=f'{prefix}-l{n:02d}-{key}',title=title,prompt=convert(prompt)+paper,fields=copy.deepcopy(fs),hint=convert(config['hint'](n,key)),solution=convert(solution))
 for lesson in parsed:
  n=lesson['n'];idx=n-1;lid=config['ids'][idx];key=config['keys'][idx];main=lesson['main'];title=lesson['title']
  goals=re.search(r'\*\*Learning goals\.\*\*\s*(.+)',main)[1];fences=[]
  def inset(m):fences.append((m[1],m[2],m[3]));return '\n\n### __INSET'+str(len(fences)-1)+'__\n\n'
  main=re.sub(r'::: \{\.([a-z]+) title="([^"]+)"\}\n(.*?)\n:::',inset,main,flags=re.S);blocks=[];examples=[];stop=None;tip=None;mistakes=[]
  if config.get('preservePreamble'):
   preamble=re.split(r'^### ',main,maxsplit=1,flags=re.M)[0]
   preamble=re.sub(r'\*\*Learning goals\.\*\*[^\n]*','',preamble).strip()
   if preamble:blocks.append(dict(kind='text',html=convert(preamble)))
  for seg in re.finditer(r'^### ([^\n]+)\n(.*?)(?=^### |\Z)',main,re.M|re.S):
   head,raw=seg[1],seg[2].strip();im=re.fullmatch(r'__INSET(\d+)__',head)
   if im:
    tone,name,body=fences[int(im[1])]
    if name=='Stop and Think':
     stop=checkpoint(n,'stop',body,config['stops'][n],lesson['stopSolution'],'Stop and Think')
     if config.get('preserveInsetTail')and raw:blocks.append(dict(kind='text',html=convert(raw)))
     continue
    kind='mistake'if 'mistake'in name.lower()else'tip'if 'Exam tip'in name else'key'
    if kind=='mistake':mistakes.append(re.sub(r'\$[^$]+\$','the stated expression',body))
    if kind=='tip':tip=convert(body)
    blocks.append(dict(kind=kind,html=convert(body)))
    # A source box may be followed by ordinary prose or a graph before the next heading.
    if config.get('preserveInsetTail')and raw:blocks.append(dict(kind='text',html=convert(raw)))
   elif head.startswith('Worked Example'):
    label,etitle=head.split(':',1);q,steps=config.get('workedParser',worked)(raw);assert steps,(n,head)
    examples.append(dict(title=label.replace('Worked Example ','')+' · '+etitle.strip(),question=convert(q),solution=[convert(s)for s in steps]));blocks.append(dict(kind='example',index=len(examples)-1))
    exreport.append(dict(lesson=n,source=label,steps=len(steps),prompt=q))
    # Geometry remains visible before steps are opened. Formula-only diagrams
    # have already been replaced by real KaTeX/HTML in the image mapping.
    imgs=re.findall(r'!\[[^\]]*\]\([^)]+\.svg\)',raw)
    if imgs:blocks.append(dict(kind='text',html=convert('\n\n'.join(imgs))))
   else:blocks.append(dict(kind='text',title=re.sub(r'^\d+\.\s*','',head),html=convert(raw)))
  assert stop and len(examples)>=3,(n,len(examples))
  yt=[checkpoint(n,'your-turn-'+str(j),v['prompt'],cells[n,'yt'+str(j)],v['solution'],'Your turn '+str(j))for j,v in lesson['yt'].items()]
  independent=[checkpoint(n,'practice-'+str(j),v['prompt'],cells[n,j],v['solution'],'Independent question '+str(j))for j,v in lesson['practice'].items()]
  for group in [yt,independent]:
   for c in group:coverage.append(dict(lesson=n,id=c['id'],fields=[f['key']for f in c['fields']]))
  first=next(i for i,b in enumerate(blocks)if b['kind']=='example')+1
  if first<len(blocks)and blocks[first]['kind']=='text'and '<img'in blocks[first].get('html',''):first+=1
  firstblocks=blocks[:first]+[yt[0]];applyblocks=blocks[first:]+[stop,yt[1]]
  study[lid]=dict(updatedOn=config.get('updatedOn','2026-12-06'),description=config['descriptions'][idx],sections=[
   dict(id='understand-'+config['edition'],label='Understand and try',title=config['headings'][idx][0],minutes=12,level='core',intro=convert(goals),blocks=firstblocks),
   dict(id='reason-'+config['edition'],label='Examples and decisions',title=config['headings'][idx][1],minutes=18,level='core',intro=convert('Pause before each solution. Predict the next step, then compare it with your own working.'),blocks=applyblocks),
   dict(id='independent-'+config['edition'],label='Independent practice',title='Can I apply this independently?',minutes=25 if n==len(parsed)else 20,level='core',intro=convert('Work through the questions in order, including the remaining independent questions below. Use Practice for new data and Review to return to the skills later.'),blocks=independent[:2])
   ],examples=examples,extraPractice=independent[2:],glossary=[dict(term=t,definition=convert(d))for t,d in config['terms'][idx]],revision=dict(body=convert(config['revision'][idx]),checks=convert(config['revisionChecks'][idx]),examTip=tip or convert(config['hints'][idx])),related=[dict(title=config['title']+': all lessons',href='/courses/'+course+'/chapters/'+config['base']['chapter']['slug'])]+([dict(title=parsed[n]['title'],href='/courses/'+course+'/topics/'+config['ids'][n])]if n<len(parsed)else[]))
  while len(mistakes)<3:mistakes.append(config['mistakes'][idx][len(mistakes)])
  lessons.append(dict(key=key,id=lid,title=title,summary=config['descriptions'][idx],objective=goals,before=convert(config['prerequisites'][idx]),ideas=''.join(b['html']for b in blocks if b['kind']in ['text','key']),method=convert(config['methods'][idx]),mistakes=mistakes[:4],examples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'{config["code"]}-L{n:02d}-E{j+1}')for j,e in enumerate(examples[:3])]))
  for j in range(1,4):
   for v in [0,1]:
    data=config['variants'][n,j,v];fs=data['fields'];uid=f'M4U-9231-{config["code"]}-L{n:02d}-'+('V'if v else'P')+f'{j:02d}';answer=answer_html(fs)
    questions.append(dict(id=uid,family_uid=f'M4U-9231-{config["code"]}-L{n:02d}-F{j:02d}',lesson=key,title=title+' · '+str(j),collection='variant'if v else'short',prompt_html=convert(data['prompt']),answer_html=answer,solution_html=convert(data['solution'])+answer,hint_html=convert(data['hint']),marks=len(fs),difficulty=2 if j==1 else 3 if n<len(parsed)else 4,fields=fs,parts=[dict(label='',marking_criteria=[dict(code='B1',marks=1,description_html=para('Correct checked result: '+html.escape(f['label'])))for f in fs])],verification=uid))
 base=config['base'];retired=[q['id']for q in base['questions']if q['collection']!='exam'];edition=dict(version=config.get('version','1.1.0'),preserveRetiredProgress=True,sourceMarkdownSha256=hashlib.sha256(config['source'].read_bytes()).hexdigest(),lessons=lessons,questions=questions,retiredQuestions=retired)
 report=dict(sourceSha256=edition['sourceMarkdownSha256'],lessons=len(parsed),workedExamples=len(exreport),yourTurn=sum(len(l['yt'])for l in parsed),independentPractice=sum(len(l['practice'])for l in parsed),stopAndThink=len(parsed),shortPractice=len(questions)//2,freshVariants=len(questions)//2,preservedAuthoredExams=sum(q['collection']=='exam'for q in base['questions']),retiredLearningChecks=retired,coverage=coverage,examples=exreport,checks=config['checks'])
 for name,value in [(config['name']+'-learning-'+config['edition']+'.json',edition),(config['name']+'-study-'+config['edition']+'.json',study),(config['name']+'-learning-'+config['edition']+'-verification.json',report)]:writejson(name,value)
 print(json.dumps({k:v for k,v in report.items()if k not in ['retiredLearningChecks','coverage','examples','checks']},ensure_ascii=False));return report
