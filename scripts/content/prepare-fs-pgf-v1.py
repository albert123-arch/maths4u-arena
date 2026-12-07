"""Build an additive, versioned Arena edition from the owner's PGF files."""
from pathlib import Path
from collections import Counter,defaultdict
import json,re,hashlib,sys,copy
import sympy as S
from pgf_owner_presentation import OUT,ROOT,md,compact_tables,prepare_media,figure,stacked
from pgf_owner_models import t,R,verify_auto,moments,coefficient,normal
from pgf_owner_teaching import teaching,diagnostics,mixed,STOP_ANSWERS,C,TX,extract_work,moment_work
from pgf_owner_written import verify_written,STEPS
sys.stdout.reconfigure(encoding='utf-8')
SOURCE=OUT/'pgf-source-v1.md';BASE=json.loads((OUT/'pgf-v1.json').read_text(encoding='utf8'));RAW=SOURCE.read_text(encoding='utf-8-sig')
BANK=json.loads((OUT/'pgf-practice-source-v1.json').read_text(encoding='utf-8-sig'))['questions']
KEYS=['construct','standard','coefficients','moments','sums','transform','copies','modelling'];IDS=['stats_pgf_'+k for k in KEYS]
DESCRIPTIONS=[
'Construct and interpret probability generating functions, read missing powers and test validity in Cambridge 9231 Further Statistics.',
'Derive uniform, binomial, geometric and Poisson PGFs and distinguish trials from failures in Cambridge 9231 Further Statistics.',
'Extract exact and cumulative probabilities from PGFs using suitable expansions, partial fractions and support checks for Cambridge 9231.',
'Use PGF derivatives to find means and variances and recover unknown probabilities in Cambridge 9231 Further Statistics.',
'Combine independent count distributions, extract probabilities and recover a missing summand with PGFs for Cambridge 9231.',
'Shift, scale and combine integer-valued variables with PGFs; distinguish transformed observations from independent copies for Cambridge 9231.',
'Use powers of PGFs for repeated independent observations, selected coefficients and reconstruction in Cambridge 9231 Further Statistics.',
'Build PGFs for alternating trials, capped attempts, mixtures and conditional counts in Cambridge 9231 Further Statistics.']
PREREQS=[
'Recall discrete probability, non-negative integer outcomes, powers and coefficients. Use the optional diagnostic below to choose which prerequisite to revise.',
'Recall the PGF definition, finite and infinite geometric series, binomial expansion and the exponential series.',
'Recall standard PGFs and the expansions of a binomial power, a geometric sum and an exponential. Keep an event separate from the dummy variable.',
'Recall the power, product, chain and quotient differentiation rules. Know the difference between a first moment and a variance.',
'Recall independent events, polynomial multiplication and the coefficient interpretation of a PGF.',
'Recall PGF coefficients and independent sums. Distinguish reusing one observation from collecting new independent observations.',
'Recall independent products, standard distributions, lowest non-zero powers and integer binomial coefficients.',
'Recall support, normalisation, expansions, conditional probability, derivatives and independent products. Start a new model from its stopping rule.']
METHODS=[
'List outcomes and probabilities. Attach each mass to the corresponding power. Check non-negativity and total mass. Read the required coefficient or event.',
'Start from the probability mass function and its support. Select a finite geometric, binomial, geometric or exponential series. Sum and check the value at 1.',
'Identify the support and required degree. Choose the shortest valid expansion. Retain only contributing degrees. Read or sum coefficients and check the event boundaries.',
'Differentiate before substitution. Find the first and second derivatives at 1. Add the mean to the second factorial moment, then subtract its square. Check any recovered parameters.',
'Justify independence. Multiply the component PGFs. Include every pair with the required total. Identify a named law only when all its parameters and form agree.',
'Transform the powers with the integer coefficients. Multiply different variables only under independence. Simplify cancelled powers and inspect the resulting support.',
'Raise the individual PGF to the number of independent copies. Remove leading powers before extracting a coefficient. Check minimum totals and validate any reconstructed root.',
'Define the count. List the first mutually exclusive paths. Encode the stopping or selection rule. Sum the series, check validity and use coefficients or derivatives as requested.']
TERMS=[
[('PGF','The expectation $E(t^X)$, encoding outcomes as powers and masses as coefficients.'),('Dummy variable','The algebraic input $t$, not an observed outcome of $X$.'),('Support','The values with strictly positive probability.'),('Normalisation','The requirement $G_X(1)=1$.'),('Coefficient','The multiplier of a particular power of $t$.')],
[('Trials to first success','A geometric count with support $1,2,\\ldots$.'),('Failures before success','The preceding count minus one; its support includes zero.'),('Geometric ratio','The factor repeated by a geometric series; its absolute value must be below 1.'),('Removable singularity','An apparent undefined point in a fraction where the original finite sum still has a value.'),('Standard PGF','A function obtained by inserting a named mass function into the PGF definition.')],
[('Coefficient extraction','Reading $P(X=r)$ as the coefficient $[t^r]G_X(t)$.'),('Truncated expansion','Keeping only the degrees able to contribute to the event.'),('Cumulative event','An event involving the sum of several supported masses.'),('Partial fractions','Splitting a rational function into terms with simpler expansions.'),('Gapped support','A support omitting some integer values, represented by missing powers.')],
[('First moment','The mean $G_X\'(1)$, when finite.'),('Second factorial moment',"The value $G_X^{\\prime\\prime}(1)=E[X(X-1)]$."),('Second moment',"$E(X^2)=G_X^{\\prime\\prime}(1)+G_X'(1)$."),('Variance',"$G_X^{\\prime\\prime}(1)+G_X'(1)-[G_X'(1)]^2$."),('Inverse moment problem','Recovering unknown probabilities from normalisation and moments.')],
[('Independence','The condition allowing $E(t^Xt^Y)$ to factor into separate expectations.'),('Convolution','Adding the probabilities of every independent pair with the same total.'),('Product PGF','The generating function $G_X(t)G_Y(t)$ for an independent sum.'),('Closure','A sum retaining a named distribution under the required common parameters.'),('Missing summand','An independent component recovered by division followed by a validity check.')],
[('Shift','Adding an integer to every exponent while retaining each probability.'),('Scaling','Multiplying every exponent by an integer.'),('Laurent polynomial','A finite expression that may contain negative integer powers.'),('Independent copies','New mutually independent observations with the same distribution.'),('Linear combination','A constant plus integer-weighted random variables.')],
[('Independent repeated observations','Mutually independent variables sharing one probability law.'),('Leading power','The lowest non-zero power, which determines the minimum possible sum.'),('Selected coefficient','One probability obtained without expanding a whole large product.'),('Non-negative root','The real PGF candidate selected on $0\\leq t\\leq1$, then checked for validity.'),('Weighted copies','Independent copies whose exponents are scaled separately before multiplication.')],
[('Alternating trials','A stopping process with two success probabilities used in turn.'),('Cap','A final allowed attempt, whose mass includes both success and failure at that attempt.'),('Mixture','Choosing one law first, producing a weighted sum of its PGFs.'),('Conditional law','Removing excluded masses and dividing by the remaining total probability.'),('Model check','Verifying the support, coefficients and total mass before using the generating function.')]]
REVISION=[
r'''## Outcomes become powers
$$G_X(t)=\sum_{r\geq0}P(X=r)t^r,\quad G_X(1)=1.$$
Check all coefficients are non-negative. For non-negative support, $G_X(0)=P(X=0)$. Missing powers mean impossible outcomes.
**Example shown below.** $G_X(t)=0.15+0.35t+0.30t^2+0.20t^4$. Its coefficients sum to 1. The missing cubic term gives $P(X=3)=0$; adding the masses at 2 and 4 gives $P(X\geq2)=0.50$.
**Check.** Substituting $t=2$ does not give $P(X=2)$.''',
r'''## Derive the standard forms
$$\begin{gathered}G_{\mathrm{Bin}(n,p)}(t)=(1-p+pt)^n\\G_{\mathrm{Geo}(p)}(t)=\frac{pt}{1-(1-p)t}\\G_{\mathrm{Po}(\lambda)}(t)=e^{\lambda(t-1)}.\end{gathered}$$
For consecutive uniform values $a,\ldots,b$, put $n=b-a+1$:
$$G(t)=\frac{t^a(1-t^n)}{n(1-t)}\quad(t\ne1).$$
At 1 use the finite sum, giving 1. A geometric trial count includes success; failures before success remove the leading $t$.
**Example.** Detection probability $0.3$ gives $\frac{0.3t}{1-0.7t}$ for scans, or $\frac{0.3}{1-0.7t}$ for failed scans.''',
r'''## Choose the coefficient method
Use binomial coefficients for $(a+bt)^n$, geometric or negative-integer binomial expansion for rational factors, and the exponential series for $e^{bt}$. Shift the target degree for every leading power.
**Example.** For $G(t)=\frac4{(3-t)^2}$,
$$P(X=3)=\frac49\cdot4\left(\frac13\right)^3=\frac{16}{243}.$$
A general coefficient is $\binom{m+r-1}{r}a^r$ in $(1-at)^{-m}$. Derivatives at zero divide by $r!$; derivatives at one are for moments.''',
r'''## Differentiate before substituting
$$\begin{gathered}\mu=G_X'(1),\quad G_X^{\prime\prime}(1)=E[X(X-1)]\\\operatorname{Var}(X)=G_X^{\prime\prime}(1)+\mu-\mu^2.\end{gathered}$$
These identities require the relevant finite moments. For unknown coefficients use normalisation as a separate equation.
**Example.** $G_X(t)=0.2+0.3t+0.5t^3$ has $G_X'(1)=1.8$, $G_X^{\prime\prime}(1)=3$, so variance $3+1.8-1.8^2=1.56$.
**Check.** The second derivative alone is not the variance.''',
r'''## Multiply independent PGFs
$$G_{X+Y}(t)=G_X(t)G_Y(t).$$
Include every contributing pair. Means always add when finite; variances add here under independence.
**Example.** If $G_X=0.2+0.3t+0.5t^2$ and $G_Y=0.6+0.4t$, the pairs for total 2 are $(1,1)$ and $(2,0)$:
$$P(X+Y=2)=0.3(0.4)+0.5(0.6)=0.42.$$
Poisson parameters add. Binomial trial counts add only when their success probabilities agree. Recover a missing independent factor by division and check it is a valid PGF.''',
r'''## Change exponents, retain probabilities
$$G_{aX+b}(t)=t^bG_X(t^a).$$
For independent $X,Y$, use $t^cG_X(t^a)G_Y(t^b)$ for $aX+bY+c$. Integer negative outcomes produce signed powers; do not evaluate those at zero.
**Example shown below.** If $G_X=0.2+0.3t+0.5t^2$ and $Y=2X$,
$$G_Y(t)=0.2+0.3t^2+0.5t^4.$$
Thus $P(Y=2)=0.3$ and $P(Y=3)=0$. Distinguish $G_X(t^2)$ for one doubled observation from $G_X(t)^2$ for independent copies.''',
r'''## Independent copies give powers
$$G_{S_n}(t)=G_X(t)^n,\quad E(S_n)=nE(X).$$
Under independence, $\operatorname{Var}(S_n)=n\operatorname{Var}(X)$; a reused variable $nX$ has variance $n^2\operatorname{Var}(X)$.
**Example.** Three independent geometric trial counts with $p=0.4$ have minimum total 3. For total 5,
$$P(S=5)=0.4^3\binom42(0.6)^2=0.13824.$$
The leading $t^3$ means extracting degree 2 from the remaining factor. For reconstruction take the non-negative root and check its coefficients and normalisation.''',
r'''## Build the stopping rule before the PGF
List mutually exclusive paths, then encode each probability. A cap includes every path that reaches the final attempt. A mixture uses a weighted sum, while adding independent counts uses a product.
**Example.** Alternating success probabilities $\frac13,\frac12$ produce repeat probability $\frac13$ after two failures:
$$G_X(t)=\frac{t+t^2}{3-t^2}.$$
Derivatives give mean $\frac52$ and variance $\frac{13}4$.
For a Poisson count conditioned to be positive, remove the zero mass and renormalise:
$$G_{X\mid X>0}(t)=\frac{e^{\lambda t}-1}{e^\lambda-1}.$$
Check $G(0)=0$, $G(1)=1$ and all requested moments.''']

def write(name,obj):(OUT/name).write_bytes((json.dumps(obj,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
def plain(value):return re.sub(r'<[^>]*>','',value)

def build():
 images,derived,manifest=prepare_media();auto,auto_ledger=verify_auto(BANK);written_ledger=verify_written(BANK);example_ledger=__import__('pgf_owner_teaching').verify_teaching();specs,check_ledger=teaching();diag=diagnostics();mixed_specs=mixed()
 def convert(s):return compact_tables(md(s,images))
 def check(n,key,prompt,data,title):
  fields=copy.deepcopy(data['fields']);working=any(w in prompt.lower()for w in ['derive','prove','show that','explain','sketch','identify','check whether'])
  return dict(kind='check',id=f'fs-pgf-v1-l{n:02d}-{key}',title=title,prompt=convert(prompt)+('<p>Write the full argument on paper. These fields check the named results; compare your reasoning with the worked solution.</p>'if working else'')+('<p>Give exact values.</p>'if any(f['type']!='choice'for f in fields)else''),fields=fields,hint=convert(data.get('hint',METHODS[n-1])),solution=convert(data['solution']))
 matches=list(re.finditer(r'^# ([1-8])\. (.+)$',RAW,re.M));assert len(matches)==8
 studies={};lessons=[];source_coverage=[]
 for idx,match in enumerate(matches):
  n=idx+1;raw=RAW[match.end():matches[idx+1].start()if n<8 else RAW.index('# Diagnostic and revision')];title=match[2];goal=re.search(r'\*\*Learning objectives:\*\* ([^\n]+)',raw)[1];raw=re.sub(r'^\*\*Core[^\n]*|^\*\*Exam standard[^\n]*|^\*\*Learning objectives:[^\n]*','',raw,flags=re.M).strip()
  stop_raw=re.search(r'^## Stop & Think\n(.*?)(?=^##|\Z)',raw,re.M|re.S)[1].strip();stop_prompt,reveal=stop_raw.split('**Reveal:**',1)
  if n==4:reveal+=' The second derivative gives $E[X(X-1)]$, so add the mean before subtracting its square.'
  if n==7:reveal+=' Every observation is at least 2. Adding three such values gives a total at least $2+2+2=6$; 5 is impossible.'
  stop=check(n,'stop',stop_prompt.strip(),dict(fields=[C('decision','Choose the justified conclusion',*STOP_ANSWERS[idx])],solution=reveal.strip()),'Stop and Think')
  yt_raw=re.search(r'^## Your Turn\n(.*?)(?=^\*\*Common mistake:|\Z)',raw,re.M|re.S)[1]
  yt=[]
  for m in re.finditer(r'^(\d+)\. (.+)$',yt_raw,re.M):
   j=int(m[1]);prompt=m[2].split('**Answer:**')[0];prompt=prompt.split('**Hint:**')[0].strip();data=specs[n,j]
   if '**Hint:**'in m[2]:data['hint']=m[2].split('**Hint:**')[1].split('**Answer:**')[0].strip()
   yt.append(check(n,'your-turn-'+str(j),prompt,data,'Your turn '+str(j)))
  assert len(yt)==(3 if n==1 else 4)
  mistake=re.search(r'\*\*Common mistake:\*\* ([^\n]+)',raw)[1];tip=re.search(r'\*\*Exam tip:\*\* ([^\n]+)',raw)[1]
  main=raw.split('## Stop & Think')[0];tokens=list(re.finditer(r'^(## [^\n]+|### Worked example (\d+) [—–] ([^\n]+))\n',main,re.M));blocks=[];examples=[]
  pre=main[:tokens[0].start()]if tokens else main
  if pre.strip():blocks.append(dict(kind='text',html=convert(pre)))
  for i,m in enumerate(tokens):
   body=main[m.end():tokens[i+1].start()if i+1<len(tokens)else len(main)].strip()
   if m[2]is None:blocks.append(dict(kind='key'if 'Key idea'in m[1]else'text',**({}if 'Key idea'in m[1]else{'title':m[1].lstrip('# ')}),html=convert(body)))
   else:
    j=int(m[2]);parts=body.split('\n\n',1);prompt=parts[0];solution=parts[1]if len(parts)>1 else parts[0]
    overrides={
    (2,3):(r'Given $G_Y(t)=(0.65+0.35t)^7$, identify the distribution of $Y$. Also identify the distribution with PGF $e^{2.4t-2.4}$.',body),
    (3,4):(r'Given $G_X(t)=(t+t^2)/(3-t^2)$, describe its probabilities at odd and even values. Find $P(X=5)$.',body),
    (4,1):(r'For $G_X(t)=0.2+0.3t+0.5t^3$, use derivatives to find the mean and variance. Check using the distribution.',body),
    (4,4):(r'For a Poisson variable with PGF $e^{\lambda(t-1)}$, prove using derivatives that its mean and variance are both $\lambda$.',body),
    (6,1):(r'Let $G_X(t)=(1+2t+t^2)/4$ and $Y=3X+2$. Find $G_Y(t)$, the support of $Y$, $P(Y=5)$ and $P(Y=6)$.',body),
    (6,4):(r'Let $X$ be a fair Bernoulli variable. Compare the PGFs of $2X$ and $X_1+X_2$ for two independent copies. Compare their probabilities of total 1.',body),
    (7,1):(r'A fair spinner has scores 2, 4 and 7. Four independent spins are made. Find the minimum and next possible totals and their probabilities.',body),
    (7,3):(r'Three independent identically distributed counts sum to $S$ with PGF $(0.4+0.6t)^9$. Find the individual PGF and distribution, explaining the choice of root.',body),
    (7,4):(r'Let $X_1,X_2,X_3$ be independent fair Bernoulli variables and $S=X_1+2X_2+3X_3$. Find $G_S(t)$ and $P(S=3)$.',body),
    (8,1):(parts[0].split(' A failed pair')[0]+' Find the PGF, mean, variance and probability of exactly four tests.',body[max(0,body.find('A failed pair')):]),
    (8,3):(parts[0]+' Find its PGF, mean and variance.',solution),
    (8,4):(parts[0].split(' Remove the zero')[0]+' Find its PGF and the probability of a count of 2.',body[max(0,body.find('Remove the zero')):])}
    if (n,j)in overrides:prompt,solution=overrides[n,j]
    # Always-visible geometry is separate from steps; its equations remain KaTeX.
    imgs=re.findall(r'!\[[^\]]*\]\([^\n)]+\.svg\)',solution);solution=re.sub(r'!\[[^\]]*\]\([^\n)]+\.svg\)','',solution)
    steps=[s.strip()for s in re.split(r'\n\n(?=\*\*Step \d)',solution)if s.strip()]
    if len(steps)==1:steps=[s.strip()for s in solution.split('\n\n')if s.strip()]
    examples.append(dict(title=str(j)+' · '+m[3],question=convert(prompt),solution=[convert(s)for s in steps]))
    blocks.append(dict(kind='example',index=len(examples)-1))
    if imgs:blocks.append(dict(kind='text',html=convert('\n\n'.join(imgs))))
  first=next(i for i,b in enumerate(blocks)if b['kind']=='example')+1
  sections=[dict(id='understand-v1',label='Understand and try',title='What is the mathematical idea?',minutes=[10,15,15,15,15,12,12,15][idx],level='core',intro=convert(goal),blocks=[dict(kind='text',title='Before you begin',html=convert(PREREQS[idx]))]+blocks[:first]+[yt[0]]),dict(id='reason-v1',label='Examples and decisions',title='How do I choose and justify the method?',minutes=[10,20,25,20,20,18,18,25][idx],level='core',intro=convert('Pause before the steps. Choose a method and predict the first line before opening the worked solution.'),blocks=blocks[first:]+[dict(kind='mistake',html=convert(mistake)),stop,yt[1],dict(kind='tip',html=convert(tip))]),dict(id='independent-v1',label='Independent practice',title='Can I apply this independently?',minutes=[10,15,15,15,15,15,15,20][idx],level='core',intro=convert('Write complete working first. Use the named fields to check your results. Practice provides additional questions with fresh data; Review revisits the same skills later.'),blocks=yt[2:])]
  widgets={1:('pgf-builder',False),4:('pgf-builder',True),5:('pgf-convolution',False),6:('pgf-transform',False),7:('pgf-series',False)}
  if n in widgets:
   kind,mom=widgets[n];sections[0]['blocks'].insert(-1,dict(kind='exploration',id=f'fs-pgf-v1-l{n:02d}-explorer',exploration=kind,**({'moments':True}if mom else{})))
  add_figs={2:['geometric-trials.svg','geometric-failures.svg'],3:['recovering.svg'],4:['moments.svg'],7:['repeated-geometric.svg'],8:['alternating-distribution.svg']}
  captions={'alternating-distribution.svg':'With alternating success probabilities $\\frac13$ and $\\frac12$, the first two masses are each $\\frac13$; each failed pair multiplies later masses by $\\frac13$. The tail continues.','geometric-trials.svg':'With $p=0.3$, trials start at 1; shown masses continue beyond 5.','geometric-failures.svg':'Failures start at 0, with the same geometric decay; shown masses continue beyond 4.','recovering.svg':'For $G_X(t)=4/(3-t)^2$, the highlighted coefficient is $P(X=3)=16/243$.','moments.svg':'For $G_X(t)=0.2+0.3t+0.5t^3$, the mean is $1.8$, between supported outcomes.','repeated-geometric.svg':'Three independent $\\mathrm{Geo}(0.4)$ counts have minimum total 3; the highlighted mass at 5 is $0.13824$. The tail continues.'}
  if n in add_figs:sections[0]['blocks'].insert(1,dict(kind='text',html=''.join(figure(derived[name],captions[name],plain(captions[name]).replace('$',''))for name in add_figs[n])))
  extra=[]
  if n==1:
   diagnostic_raw=RAW.split('## Before starting: 12 quick checks')[1].split('**Diagnostic answers:**')[0]
   prompts=re.findall(r'^\d+\. (.+)$',diagnostic_raw,re.M);assert len(prompts)==12
   extra=[check(n,'diagnostic-'+str(j),prompt,data,'Prerequisite check '+str(j))for j,(prompt,data)in enumerate(zip(prompts,diag),1)]
  if n==8:
   review_raw=RAW.split('## Mixed review (original questions)')[1].split('### Solutions')[0];prompts=re.findall(r'^\d+\. (.+)$',review_raw,re.M);assert len(prompts)==4
   extra=[check(n,'mixed-'+str(j),prompt,data,'Mixed review '+str(j))for j,(prompt,data)in enumerate(zip(prompts,mixed_specs),1)]
   sections[-1]['blocks'].append(dict(kind='text',title='Chapter revision checklist',html=convert(RAW.split('## Revision card')[1].split('**Source:**')[0])))
  for check_ in [b for sec in sections for b in sec['blocks']if b['kind']=='check']+extra:source_coverage.append(dict(lesson=n,id=check_['id'],fields=[f['key']for f in check_['fields']]))
  rev=convert(REVISION[idx]);figref={1:manifest['assets'][0],2:derived['geometric-trials.svg'],3:derived['recovering.svg'],4:derived['moments.svg'],6:next(a for a in manifest['assets']if a['src'].endswith('transform-3.svg')),7:derived['repeated-geometric.svg'],8:derived['alternating-distribution.svg']}
  if n in figref:rev+=figure(figref[n],'Read the support and keep each probability attached to its outcome.','Revision probability model')
  if n==5:rev+=images['assets/02-convolution.svg']
  studies[IDS[idx]]=dict(updatedOn='2026-12-07',description=DESCRIPTIONS[idx],sections=sections,examples=examples,extraPractice=extra,glossary=[dict(term=k,definition=convert(v))for k,v in TERMS[idx]],revision=dict(body=rev,checks=convert(METHODS[idx]),examTip=convert(tip)),related=[dict(title='Probability generating functions: all lessons',href='/courses/maths4u-9231-statistics/chapters/probability-generating-functions')]+([dict(title=matches[n][2],href='/courses/maths4u-9231-statistics/topics/'+IDS[n])]if n<8 else[]))
  lessons.append(dict(key=KEYS[idx],id=IDS[idx],title=title,summary=DESCRIPTIONS[idx],objective=goal,before=convert(PREREQS[idx]),ideas=''.join(b['html']for b in blocks if b['kind']in ['text','key']),method=convert(METHODS[idx]),mistakes=[mistake,'Check the support and the meaning of every event.','Keep independent copies distinct from reusing the same observation.'],examples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=f'PGF-OWNER-L{n}-E{j}')for j,e in enumerate(examples,1)]))
 # Actual source questions, grouped by skill rather than clones with copied keys.
 groups=defaultdict(list)
 for q in BANK:
  if q['mode']!='WRITTEN':groups[q['lesson'],('polynomial_moments'if q['skill'].startswith('polynomial_moments_')else q['skill'])].append(q['id'])
 assert all(len(v)>=2 for v in groups.values())
 primary={k:next((qid for qid in ids if '-short-'in qid),ids[0])for k,ids in groups.items()};questions=[]
 for q in BANK:
  n=q['lesson'];uid=q['id'];fields=[];parts=[]
  if q['mode']=='WRITTEN':
   wn=int(uid.split('-')[-1]);prompt=convert(q['prompt_md'])+'<ol class="parts">'+''.join('<li>'+convert(p['prompt_md'])+f' <span class="marks">[{p["marks"]}]</span></li>'for p in q['parts'])+'</ol>'
   answer=''.join('<p><strong>('+p['label']+')</strong></p>'+convert(p['answer_md'])for p in q['parts']);sol=[]
   for j,p in enumerate(q['parts']):
    steps=STEPS[wn][j];codes=re.findall(r'([MAB]1)\b',p['mark_scheme'])
    if 'each'in p['mark_scheme']:
     if p['mark_scheme'].startswith('M1'):codes=['M1']+['A1']*(p['marks']-1)
     else:codes=['B1']*p['marks']
    assert len(codes)==p['marks'],(uid,p['label'],codes,p['marks'])
    descriptors=[]
    for k,code in enumerate(codes):
     if code=='A1':d=('Correct first derivative.'if wn in range(16,20)and j==0 and k==1 else'Correct second derivative.'if wn in range(16,20)and j==0 else'Correct exact result for this part: '+p['answer_md'])
     elif code=='B1':
      components={(1,1):['Support $\\{0,1,4\\}$.','Probability $P(X>1)=\\frac12$.'],(4,0):['Distinct outcomes $0,1,3,5$.','Masses $\\frac13,\\frac16,\\frac13,\\frac16$ in that order.'],(7,0):['Binomial model.','Parameters $n=7$, $p=\\frac25$.'],(20,0):['Normalisation $a+b+c=1$.','Mean equation $b+2c=0.8$.','Second factorial moment $2c=0.4$.'],(23,2):['Mean $\\frac83$.','Variance $\\frac{22}9$.'],(25,1):['Poisson distribution with parameter 2.','Mean 2.'],(26,1):['Support $\\{1,5,9\\}$.','Probability $P(Y=5)=\\frac13$.'],(29,1):['Mean $-1$.','Variance 5.'],(30,1):['Probability $P(A=1)=0$.','Probability $P(B=1)=\\frac49$.'],(31,1):['Minimum total 5.','Minimum probability $\\frac1{243}$.'],(33,1):['Binomial law with $n=2$, $p=\\frac14$.','Variance $\\frac38$.'],(35,0):['Probability $P(X=1)=\\frac12$.','Probability $P(X=2)=\\frac16$.'],(36,0):['Probability at 1: $\\frac23$.','Probability at 2: $\\frac29$.','Probability at 3: $\\frac2{27}$.','Cap probability at 4: $\\frac1{27}$; all four masses encoded in the PGF.']}
      d=components.get((wn,j),['Correct stated result: '+p['answer_md']]*len(codes))[k]
     else:d=('Select and apply the method: 'if k==0 else'Complete the contributing terms or intermediate calculation: ')+steps.split('\n\n')[0]
     descriptors.append(dict(code=code,marks=1,description_html=convert(d)))
    parts.append(dict(label=p['label'],marking_criteria=descriptors))
    sol.append('<h3>Part ('+p['label']+')</h3>'+convert(steps)+'<p><strong>Answer</strong></p>'+convert(p['answer_md']))
   solution=''.join(sol);hint=convert('Start with the support and model. '+METHODS[n-1]);marks=q['total_marks'];collection='exam';family=uid
  else:
   m=auto[uid];skill=q['skill'];group=(n,'polynomial_moments'if skill.startswith('polynomial_moments_')else skill);collection='short'if uid==primary[group]else'variant';family='pgf9231-review-l'+str(n)+'-'+group[1].replace('_','-')
   if q['mode']=='MC':fields=[dict(key='choice',label='Choose the correct result',type='choice',expected=str(q['correct_index']),options={str(i):convert(s).removeprefix('<p>').removesuffix('</p>')for i,s in enumerate(q['options_md'])})]
   elif m['kind']=='pgf':fields=[dict(key='g',label='Generating function in t',type='expression',expected=str(m['answer']).replace('**','^').replace('E','e'),variables=['t'],pgf=True)]
   else:fields=[__import__('pgf_owner_teaching').E('value','Exact value',m['answer'])]
   prompt=convert(q['prompt_md'])+('<p>Give an exact answer.</p>'if q['mode']=='SHORT'else'')
   answer=convert('$'+q['answer']['latex']+'$');source_sol=re.sub(r'\$(\d+) times this, or \$',r'$\1$ times this, or $',q['solution_md']);details=''
   if '_moments_'in skill:details=moment_work(m['g'])
   elif skill=='inverse_moments':details='Normalisation gives $a+b+c=1$. The mean gives $b+2c='+TX(m['mean'])+'$. Rearrange variance: $$2c='+TX(m['variance'])+'+('+TX(m['mean'])+')^2-'+TX(m['mean'])+'='+TX(2*m['c'])+'.$$ Then $c='+TX(m['c'])+'$, $b='+TX(m['b'])+'$, $a='+TX(m['a'])+'$. Check all three are non-negative.'
   elif skill=='cumulative_probability':details='Add the supported coefficients in the requested tail: $$P(X\\geq'+str(m['event'])+')='+TX(m['answer'])+'.$$ Check the event includes its boundary; do not take only the coefficient at that boundary.'
   elif 'event'in m and skill not in ['missing_power','minimum_sum']and m['event']<=10:details=extract_work(m['g'],m['event'])
   elif m['kind']=='pgf':
    details='The resulting function is $$G(t)='+TX(m['g'])+'.$$ Its coefficients have the stated support and its value at 1 is 1.'
    if skill=='construct_from_table':details='The given masses become the coefficients of their corresponding powers:\n\n$$G(t)='+TX(m['g'])+'.$$ Missing powers have probability zero. Check $G(1)=1$.'
    if skill in ['shift','scale','negative_transform','weighted_difference']:details='Apply the transformation to powers, keeping probabilities unchanged:\n\n$$G_{aX+bY+c}(t)=t^cG_X(t^a)G_Y(t^b).$$ Here $a='+TX(m['a'])+'$, $b='+TX(m['b'])+'$, $c='+TX(m['c'])+'$. Thus $$G(t)='+TX(m['g'])+'.$$'+(' For one variable omit the Y factor.'if m.get('gy')is None else' Independence justifies multiplying the factors.')
   elif skill in ['normalise','missing_coefficient']:details='Use $G(1)=1$ to solve the missing coefficient, then check the resulting distribution:\n\n$$G(t)='+TX(m['g'])+'.$$ All coefficients are non-negative and sum to 1.'
   solution=convert(source_sol)+convert(details)+answer;hint=convert(q['hint_md']);marks=1;parts=[dict(label='',marking_criteria=[dict(code='B1',marks=1,description_html=convert('Correct exact result: $'+q['answer']['latex']+'$.'))])]
  questions.append(dict(id=uid,family_uid=family,lesson=KEYS[n-1],title=matches[n-1][2]+' · '+q['skill'].replace('_',' '),collection=collection,prompt_html=prompt,answer_html=answer,solution_html=solution,hint_html=hint,marks=marks,difficulty=4 if q['difficulty']=='exam-standard'else 2,fields=fields,parts=parts,verification=uid))
 assert len(questions)==228 and len(source_coverage)==55
 retained_ids=set(q['id']for q in BASE['questions']);assert not retained_ids.intersection(q['id']for q in questions)
 fingerprints=[re.sub(r'\s+',' ',plain(q['prompt_html'])).strip()for q in questions];duplicates=[k for k,v in Counter(fingerprints).items()if v>1]
 # MC/SHORT prompts can share a skill but must use distinct data. Flag exact duplicates for review.
 assert not duplicates,duplicates
 for study in studies.values():
  assert len(study['description'])<=160
  for c in [b for sec in study['sections']for b in sec['blocks']if b['kind']=='check']+study['extraPractice']:assert 0<len(c['fields'])<=12
 edition=dict(version='1.1.0',preserveAllQuestions=True,preserveRetiredProgress=True,practicePool=True,sourceMarkdownSha256=hashlib.sha256(SOURCE.read_bytes()).hexdigest(),retiredQuestions=[],lessons=lessons,questions=questions)
 report=dict(sourceSha256=edition['sourceMarkdownSha256'],lessons=8,workedExamples=30,yourTurn=31,stopAndThink=8,prerequisiteChecks=12,mixedReview=4,sourceForms=55,sourceQuestions=228,sourceModes=dict(Counter(q['mode']for q in BANK)),retainedBankQuestions=90,currentBankQuestions=318,newReviewFamilies=len(groups),reviewFamilies={str(k):v for k,v in groups.items()},autoVerification=auto_ledger,writtenVerification=written_ledger,workedVerification=example_ledger,sourceCheckVerification=check_ledger,coverage=source_coverage,sourceIllustrations=manifest['illustrations'],nativeSvg=manifest['assets'],sourceErrata=[dict(id=q['id'],field='solution_md',correction='Close the inline integer before the words times this; no mathematical value changes.')for q in BANK if q.get('solution_md','').count('$')%2],adaptations=['Standalone preview rebuilt as four native scoped exploration types; no external HTML, PNG, CDN or stylesheet.','All 90 existing bank questions retained verbatim. New owner package is additive.','Thirty worked examples and 31 Your turn tasks retained, with full intermediate steps and explicit named-result checks for proofs.','Twelve source diagnostic and four marked mixed-review questions retained as optional chapter checks.','Source rubric each-allocations expanded into explicit one-mark criteria with part totals.','SVGs contain geometry only; the convolution grid is HTML and all solution equations are KaTeX.'])
 write('pgf-learning-v1.json',edition);write('pgf-study-v1.json',studies);write('pgf-learning-v1-verification.json',report)
 print(json.dumps({k:report[k]for k in ['lessons','workedExamples','sourceForms','sourceQuestions','sourceModes','retainedBankQuestions','currentBankQuestions','newReviewFamilies']},ensure_ascii=False))

if __name__=='__main__':build()
