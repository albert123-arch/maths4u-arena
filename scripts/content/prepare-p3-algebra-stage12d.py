"""Adapt original early Pure 3 Algebra material to the existing Arena chapter."""

from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-s1-distributions-stage12c.py')))
emit, render, vector = (helpers[key] for key in ('emit', 'render', 'vector'))
parts_list = helpers['helpers']['parts_list']
markup = helpers['helpers']['markup']
base_dir = Path('content/original/9709-p3')

choices = {13: 'Find the vertex', 17: 'Recover the modulus graph', 20: 'Check the sign before squaring', 22: 'Identify coincident branches',
           24: 'Use the interior interval', 29: 'Include or exclude endpoints', 31: 'Check the degree of a remainder',
           35: 'Recognise a valid remainder', 37: 'Evaluate at the zero of a divisor', 40: 'Compare polynomial remainders'}
short = {43: 'Find intercepts and gradients', 47: 'Find a restricted range',
         54: 'Solve an equality of two moduli', 56: 'Check the sign of the right-hand side', 67: 'Locate strict interval endpoints',
         66: 'Solve with a variable signed bound', 73: 'Find the quotient and remainder', 79: 'Reconstruct the dividend',
         82: 'Evaluate a polynomial remainder', 90: 'Find the coefficient from a factor'}
written = {93: 'Sketch a modulus graph and solve an inequality', 96: 'Use the graph and the boundary points',
           97: 'Compare two equations involving a modulus', 99: 'Keep the valid solutions', 101: 'Analyse a coincident branch',
           103: 'Distinguish endpoint conditions', 105: 'Use sign-consistent regions', 109: 'Compare linear and quadratic division',
           112: 'Find a quotient and its remainder', 114: 'Find a linear remainder from two values',
           115: 'Find coefficients and solve the cubic', 117: 'Use the factor and remainder theorems',
           120: 'Recover coefficients and roots', 121: 'Use the remainder conditions', 122: 'Work with a symbolic parameter'}

specs = [
    ('graph', 'Reflect the negative part of the line', '01_modulus_graphs.md', '01_reflection.svg', 43,
     'Find the zero of the linear expression first. Reflect only the part of its graph below the horizontal axis.',
     'A horizontal shift can move the vertex away from the origin. Solve for the zero before sketching.'),
    ('equations', 'Solve the two branches and check the original equation', '02_modulus_equations.md', '02_extraneous.svg', 56,
     'An equation with a positive constant on the right gives two linear possibilities. If the right-hand side depends on x, also check where it is non-negative.',
     'After squaring, substitute each candidate into the original equation to remove any false solution.'),
    ('inequalities', 'Read both boundaries of the modulus interval', '03_modulus_inequalities.md', '03_interval.svg', 67,
     'For a positive bound, a modulus below that bound gives the interval between the two equalities. A modulus above it gives the outside rays.',
     'A strict sign excludes equality at each endpoint. For two outside rays use OR.'),
    ('division', 'Read the quotient and remainder as separate outputs', '04_polynomial_division.md', '04_division.svg', 73,
     'Subtract the appropriate multiple of the divisor until the remainder has smaller degree. Check the reconstructed dividend.',
     'Include missing powers with zero coefficients, and do not discard a nonzero remainder.'),
    ('remainder', 'Evaluate at the zero of the divisor', '05_factor_remainder.md', '05_remainder.svg', 82,
     'When the divisor is linear, its zero removes the product of divisor and quotient. The polynomial value at that zero equals the remainder.',
     'For a non-monic divisor, find its zero first. The remainder itself is the resulting polynomial value.'),
]

field_labels = {'vertex_x': 'Vertex x-coordinate', 'vertex_y': 'Vertex y-coordinate', 'y_intercept_y': 'y-intercept ordinate',
                'left_gradient': 'Left gradient', 'right_gradient': 'Right gradient', 'quotient': 'Quotient Q(x)',
                'remainder': 'Remainder R(x)'}


def format_set(text):
    if text in ('EmptySet', '∅'):
        return 'empty'
    interval = re.fullmatch(r'Interval(?:\.(open|Lopen|Ropen))?\(([^,]+),\s*([^,]+)\)', text)
    if interval:
        openness, lo, hi = interval.groups()
        left = '(' if openness in ('open', 'Lopen') or lo == '-oo' else '['
        right = ')' if openness in ('open', 'Ropen') or hi == 'oo' else ']'
        return left + lo.replace('oo', 'inf') + ',' + hi.replace('oo', 'inf') + right
    assert text.startswith('{') and text.endswith('}'), text
    return text


def fields(answer, key='answer', label='Answer'):
    mode = answer['type']
    if mode == 'labelled_values':
        return [item for name, value in answer['values'].items()
                for item in fields(value, name, field_labels.get(name, name))]
    exact = answer['exact'].replace('**', '^')
    if mode == 'solution_set':
        return [dict(key=key, label='Complete solution set', type='set', expected=format_set(exact), variables=['x'])]
    assert mode == 'expression' and re.fullmatch(r'[\d x()+*/^\-]+', exact), exact
    polynomial = 'x' in exact or key in ('quotient', 'remainder')
    return [dict(key=key, label=label, type='polynomial' if polynomial else 'number', expected=exact,
                 **({'variables': ['x']} if polynomial else {}))]


def display(answer):
    if answer['type'] == 'labelled_values':
        return render('; '.join(f'${name}={value["latex"]}$' for name, value in answer['values'].items()))
    if 'latex' in answer:
        return render('$' + answer['latex'] + '$')
    return render(answer.get('text', ''))


def project(row, title, keys, chapter='Algebra', make_fields=fields, show_answer=display):
    uid, kind = row['id'], row['kind']
    parts = row['parts']
    question_fields = []
    if kind == 'exam_style':
        prompt = render(row.get('context', '')) + parts_list(render(p['question']) for p in parts)
        hint = parts_list(render(p['hint']) for p in parts)
        solution = parts_list(render(p['solution']) for p in parts)
        answer = parts_list(show_answer(p['correct_answer']) or render(p['solution']) for p in parts)
        marking = []
        for i, part in enumerate(parts):
            criteria = [dict(code=m['code'], marks=int(re.search(r'\d+$',m['code']).group()), description_html=render(m.get('criterion', m.get('description'))),
                             **({'guidance_html': render('Follow through on the preceding method when appropriate.')}
                                if m.get('follow_through') else {})) for m in part['mark_scheme']]
            assert sum(m['marks'] for m in criteria) == part['marks']
            marking.append(dict(label=chr(97 + i), marking_criteria=criteria))
        marks = sum(p['marks'] for p in parts)
        assert marks == row['marks']
    else:
        assert len(parts) == 1
        first = parts[0]
        prompt, hint, solution = [render(first[name]) for name in ('question','hint','solution')]
        answer = show_answer(first['correct_answer'])
        if kind == 'mcq':
            opts = {item['id']: markup(item['text']) for item in row['options']}
            answer = answer or '<p>' + opts[row['correct_option_id']] + '</p>'
            question_fields = [dict(key='answer', label='Answer', type='choice', expected=row['correct_option_id'], options=opts)]
            descriptions = ['Select the correct option.']
        else:
            question_fields = make_fields(first['correct_answer'])
            if first['question'].startswith('Find the range'):
                question_fields[0]['label'] = 'Range'
            descriptions = [f'Give the correct {field["label"].lower()}.' for field in question_fields]
        marks = len(question_fields)
        marking = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=render(text))])
                   for i,text in enumerate(descriptions)]
    return dict(id=uid, family_uid=uid, lesson=keys[row['topic_id']], title=title, collection='exam' if kind=='exam_style' else 'short',
                fields=question_fields, prompt_html=prompt, answer_html=answer, hint_html=hint, solution_html=solution,
                marks=marks, parts=marking, difficulty=3 if kind=='exam_style' else 2 if kind=='short_answer' else 1,
                verification=f'Owner ZIP Pure 3 {chapter} item {uid}. Exact model and Arena checks.')


def main():
    path=Path(sys.argv[1]); assert sha256(path.read_bytes()).hexdigest()=='b8d32a78d763c66f6b9c1c8f120d09d4436c58c4d6b3d4266d949432fd22cc01'
    base=json.loads((base_dir/'algebra-v1.json').read_text(encoding='utf8'))
    old=json.loads((base_dir/'algebra-study.json').read_text(encoding='utf8'))
    keys={lesson['id']:lesson['key'] for lesson in base['lessons']}
    questions, study={},{}
    with ZipFile(path) as archive:
        bank=json.loads(archive.read('questions/question_bank.json'))
        assert len(bank['questions'])==150 and bank['source_note'].startswith('Original educational material')
        by_num={int(row['id'][-3:]):row for row in bank['questions']}
        for n,title in {**choices,**short,**written}.items():
            row=by_num[n]; assert row['syllabus_scope']=='core_or_pure1_connection'
            questions[n]=project(row,title,keys)
        def normal(html):
            return re.sub('[^a-z0-9]+','',re.sub(r'<[^>]+>','',html).lower())
        added=[normal(q['prompt_html']) for q in questions.values()]
        assert len(set(added))==len(added) and not set(added).intersection(normal(q['prompt_html']) for q in base['questions'])
        for lesson,(mode,title,file,diagram,n,intro,mistake) in zip(base['lessons'],specs,strict=True):
            source=archive.read('lessons/'+file).decode('utf8')
            worked=re.search(r'^## Worked example 1 [^\n]*\n(.*?)(?=^#|\Z)',source,re.M|re.S)[1].strip().split('\n\n')
            prompt=render(worked[0]); steps=[render(chunk) for chunk in worked[1:] if chunk.strip() and not chunk.startswith('![')]
            data,w,h=vector(archive,'visuals/'+diagram)
            figure=Path('public/assets/study/9709-p3/algebra')/diagram
            figure.parent.mkdir(parents=True,exist_ok=True)
            figure.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)',b'',data))
            caption=re.search(r'!\[([^\]]+)\]\(\.\./visuals/'+re.escape(diagram),source)[1]
            check,revision=questions[n],old[lesson['id']]['revision']
            study[lesson['id']]=dict(sections=[dict(id='p3-algebra-'+mode,title=title,label=title,minutes=8,level='core',
                intro=render(intro),blocks=[dict(kind='example',index=0),dict(kind='figure',figure=dict(
                    src='/'+figure.relative_to('public').as_posix(),alt=caption,caption=render(caption),width=w,height=h)),
                    dict(kind='check',id='p3-algebra-check-'+mode,title=check['title'],prompt=check['prompt_html'],fields=check['fields'],
                         hint=check['hint_html'],solution=check['solution_html']),dict(kind='mistake',html=render(mistake)),
                    dict(kind='algebraLab',id='p3-algebra-lab-'+mode,lab=mode)])],examples=[dict(title=title,question=prompt,solution=steps)],
                extraPractice=[], revision={**revision,'examTip':revision['examTip']+render(mistake)})
    emit(base_dir/'algebra-stage12d.json',dict(version='1.1.0',preserveAllQuestions=True,retiredQuestions=[],practicePool=True,questions=list(questions.values())))
    emit(base_dir/'algebra-stage12d-study.json',study)


if __name__=='__main__':
    main()
