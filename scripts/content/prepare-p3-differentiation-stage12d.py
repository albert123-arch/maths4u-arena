"""Build the additive Pure 3 differentiation edition from the pinned owner archive."""

from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-algebra-stage12d.py')))
emit, project, render, vector = (helpers[name] for name in ('emit', 'project', 'render', 'vector'))
base_dir = helpers['base_dir']
root = '9709_P3_Chapter04_Differentiation/'

sections = [
    ('chain', '01_chain.md', '03_chain_layers.svg', 57, 'Multiply the derivatives of the nested functions',
     'Identify the outer function and its argument. Multiply the derivative of the outer function by the derivative of its argument.',
     'The argument stays in the outer derivative. Remember the derivative of the argument as a separate factor.',
     {16: 'Differentiate an exponential with a linear exponent', 19: 'Recognise the derivative of arctangent',
      57: 'Differentiate a logarithm of a linear function', 67: 'Differentiate a log while preserving its domain',
      121: 'Differentiate an inverse tangent and evaluate', 122: 'Differentiate a nested exponential',
      126: 'Differentiate on a restricted log domain'}),
    ('product_quotient', '02_product_quotient.md', '04_product_area.svg', 74, 'Identify each factor and its derivative',
     'For a product, hold one factor fixed in each derivative term. For a quotient, preserve the order of subtraction.',
     'Simplifying a quotient can leave a hole in its original domain.',
     {24: 'Recognise the product rule', 26: 'Preserve the hole after simplifying',
      74: 'Differentiate a rational quotient', 81: 'Differentiate a quotient with a removable hole',
      128: 'Differentiate a power times a decaying exponential', 130: 'Use the quotient rule before evaluating',
      135: 'Combine chain and product rules'}),
    ('implicit', '03_implicit.md', '06_implicit_ellipse.svg', 88, 'Find the tangent slope on the chosen branch',
     'Treat y as a function of x. Collect the terms with dy/dx, then substitute the coordinates of the given point.',
     'A zero denominator can indicate a vertical tangent when the numerator is nonzero.',
     {32: 'Apply the chain rule to a power of y', 36: 'Recognise a regular vertical tangent',
      88: 'Evaluate the gradient on an implicit curve', 89: 'Use the implicit gradient to find a normal',
      136: 'Differentiate an implicit product', 139: 'Find the slope and tangents of a circle',
      144: 'Carry the domain through an implicit logarithm'}),
    ('parametric', '04_parametric.md', '07_parametric_ellipse.svg', 102, 'Use the two rates to determine a tangent',
     'Differentiate both coordinates with respect to the parameter and divide where the x-rate is nonzero.',
     'Check each original parameter restriction. When the x-rate is zero and the y-rate is nonzero, the tangent is vertical.',
     {40: 'Choose the ratio of the parametric rates', 42: 'Recognise a regular vertical tangent',
      95: 'Find a parametric slope in terms of the parameter', 102: 'Evaluate the gradient at a given parameter',
      146: 'Find and interpret a parametric gradient', 149: 'Find tangent directions on a parametric ellipse',
      155: 'Trace the rates of a reciprocal parametrisation'}),
    ('applications', '05_applications.md', '09_stationary_signs.svg', 108, 'Read tangent and normal directions from a gradient',
     'Find the coordinates and the derivative at the same point. Use the negative reciprocal of a nonzero slope for the normal.',
     'When both first and second derivatives are zero, inspect the first derivative on both sides before classifying a stationary point.',
     {48: 'Find the normal to a horizontal tangent', 50: 'Interpret an inconclusive second derivative test',
      108: 'Combine a trigonometric and exponential derivative', 111: 'Find a tangent to an exponential product',
      156: 'Classify the stationary value of a sum of exponentials', 159: 'Recover two parameters from a point and a gradient',
      163: 'Find where a logarithmic curve has a specified slope'}),
]


def fields(answer):
    exact = answer['exact']
    if answer['type'] == 'line':
        assert len(exact) == 3 and all(re.fullmatch(r'[\d/-]+', v) for v in exact)
        a, b, c = exact
        return [dict(key='equation', label='Line equation', type='equation', variables=['x', 'y'],
                     expected=f'({a})*x+({b})*y+({c})=0')]
    assert answer['type'] == 'expression' and re.fullmatch(r'[\dxt^()+*/ -]+', exact)
    variables = sorted(set(re.findall(r'[xt]', exact)))
    exact = exact.replace('**', '^')
    if variables:
        assert len(variables) == 1
        return [dict(key='derivative', label='Exact derivative', type='expression', expected=exact, variables=variables)]
    return [dict(key='answer', label='Exact value', type='number', expected=exact)]


def show_answer(answer):
    if answer['type'] == 'manual':
        return render(answer['exact'])
    return helpers['display'](answer)


def main(path):
    assert sha256(path.read_bytes()).hexdigest() == '64a022e9fffd975ea8d4e26ae48030da52a29ab969a064171ca1c4779901e00b'
    base = json.loads((base_dir / 'differentiation-v1.json').read_text(encoding='utf8'))
    original = json.loads((base_dir / 'differentiation-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    questions, study = [], {}
    with ZipFile(path) as archive:
        bank = json.loads(archive.read(root + 'questions/question_bank.json'))
        assert len(bank['questions']) == 200 and bank['source_note'].startswith('Original material')
        rows = {int(row['id'][-3:]): row for row in bank['questions']}
        assert len(rows) == 200
        mapping = json.loads(archive.read(root + 'coverage/topic_mapping.json'))['topic_map']
        for lesson, (topic, file, diagram, check_number, title, intro, mistake, selected) in zip(base['lessons'], sections, strict=True):
            lesson_id = lesson['id']
            assert mapping[topic] == lesson_id
            batch = {}
            for n, label in selected.items():
                row = {**rows[n], 'topic_id': lesson_id}
                assert row['topic_key'] == topic and row['syllabus_scope'] == 'core'
                if row['kind'] == 'mcq':
                    row['options'] = row['parts'][0]['options']
                    row['correct_option_id'] = row['correct_answer']['exact']
                batch[n] = project(row, label, keys, 'Differentiation', fields, show_answer)

            note = archive.read(root + 'lessons/' + file).decode('utf8')
            example = re.search(r'^## Worked example 1 [^\n]*\n(.*?)(?=^#|\Z)', note, re.M | re.S)[1].strip()
            prompt, *steps = [block for block in example.split('\n\n') if not block.startswith('![')]
            caption = re.search(r'!\[([^\]]+)\]\(\.\./visuals/' + re.escape(diagram), note)[1]
            data, width, height = vector(archive, root + 'visuals/' + diagram)
            figure = Path('public/assets/study/9709-p3/differentiation') / diagram
            figure.parent.mkdir(parents=True, exist_ok=True)
            figure.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', data))
            check = batch[check_number]
            revision = original[lesson_id]['revision']
            study[lesson_id] = dict(
                sections=[dict(id='p3-differentiation-' + topic, title=title, label=title, minutes=8, level='core', intro=render(intro),
                               blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                                   src='/' + figure.relative_to('public').as_posix(), alt=caption, caption=render(caption),
                                   width=width, height=height)),
                                   dict(kind='check', id='p3-differentiation-check-' + topic, title=check['title'],
                                        prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'],
                                        solution=check['solution_html']), dict(kind='mistake', html=render(mistake)),
                                   dict(kind='differentiationLab', id='p3-differentiation-lab-' + topic, lab=topic)])],
                examples=[dict(title=title, question=render(prompt), solution=[render(step) for step in steps])],
                extraPractice=[], revision={**revision, 'examTip': revision['examTip'] + render(mistake)},
            )
            questions.extend(batch.values())

    def normal(question):
        return re.sub(r'[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', question['prompt_html']).lower())

    seen = {normal(question): question['id'] for question in base['questions']}
    for question in questions:
        key = normal(question)
        assert key not in seen, (question['id'], seen.get(key))
        seen[key] = question['id']
    emit(base_dir / 'differentiation-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                          practicePool=True, questions=questions))
    emit(base_dir / 'differentiation-stage12d-study.json', study)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
