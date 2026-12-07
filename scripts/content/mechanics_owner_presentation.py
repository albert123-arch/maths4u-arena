"""Deterministic display-only answer typesetting; never changes canonical questions."""
import html,json,re
import sympy as S
UNITS={'m':r'\mathrm{m}','m/s':r'\mathrm{m\,s^{-1}}','m/s²':r'\mathrm{m\,s^{-2}}','s':r'\mathrm{s}','J':r'\mathrm{J}','degree':r'^\circ','':''}
def answer(a,q,md):
 display=a['display'];kind=a['type']
 if '$'in display:return md(display)
 if kind=='choice':return md(display.replace('10 m/s² vertically downwards',r'$10\,\mathrm{m\,s^{-2}}$ vertically downwards'))
 if kind=='number':
  m=re.fullmatch(r'([+-]?(?:\d+\.?\d*|\.\d+))\s*(m/s²|m/s|m|s|J|°)?',display);assert m,(q['id'],display)
  number=m[1];unit=UNITS[a['unit']];return md('$'+number+((''if a['unit']=='degree'else r'\,')+unit if unit else'')+'$')
 if kind=='expression':
  value=S.latex(S.sympify(a['canonical'].replace('^','**'),rational=True));return md('$'+('y='if display.lstrip().startswith('y =')else'')+value+'$')
 if kind in ['ordered_pair','unordered_set']:
  values=[answer(item,q,md).removeprefix('<p>').removesuffix('</p>')for item in a['items']];labels=a.get('labels',[])
  return '<p>'+'; '.join((html.escape(labels[i])+': 'if labels else'')+v for i,v in enumerate(values))+'</p>'
 if kind=='interval':
  assert isinstance(a['lower'],dict)and isinstance(a['upper'],dict)
  def n(v):return re.fullmatch(r'([+-]?(?:\d+\.?\d*|\.\d+))\s*(?:°|m/s|m|s)?',v['display'])[1]
  return md('$'+('['if a['lower_inclusive']else'(')+n(a['lower'])+','+n(a['upper'])+(']'if a['upper_inclusive']else')')+(''if a['lower']['unit']=='degree'else r'\,')+UNITS[a['lower']['unit']]+'$')
 if kind=='manual':
  if q['id']in ['prj9231-written-023','prj9231-written-028','prj9231-written-044','prj9231-written-049']and re.match(r'\([\d.]+\)k²',display):
   v=q['parameters'];k=S.Symbol('k');u,d=S.Rational(str(v['u'])),S.Rational(str(v['d']));c=5*d*d/(u*u);h=S.Rational(str(v.get('h',v.get('w'))));expr=c*k*k-d*k+c+h;return md('$'+S.latex(expr)+(r'\leq'if'≤'in display else'=')+'0$ (or equivalent)')
  if display.startswith('v² = u²'):return md(r'$v^2=u^2-20r(1-\cos\phi)$; $T-mg\cos\phi=mv^2/r$.')
 return md(display)
def prepare(chapter,md,out,source):
 native=json.loads((out/(chapter+'-learning-v1.json')).read_text(encoding='utf8'));ids={q['id']for q in native['questions']};raw=json.loads((source/chapter/'practice/questions.json').read_text(encoding='utf8'));result={}
 for q in raw['questions']:
  if q['id']not in ids:continue
  replacements=[]
  for p in q['parts']if q['mode']=='WRITTEN'else[dict(answer=q['answer'])]:
   old=md(p['answer']['display']);new=answer(p['answer'],q,md)
   if old!=new:replacements.append(dict(original=old,html=new))
  if replacements:result[q['id']]=replacements
 (out/(chapter+'-presentation-v1.json')).write_bytes((json.dumps(result,ensure_ascii=False,indent=2)+'\n').encode())
 return len(result)
