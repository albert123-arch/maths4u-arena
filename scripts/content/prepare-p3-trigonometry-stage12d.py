"""Build the additive Pure 3 trigonometry edition from the pinned owner archive."""

from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-algebra-stage12d.py')))
flatten_svg = runpy.run_path(str(Path(__file__).with_name('prepare-m1-general-motion-stage12b.py')))['flatten_matplotlib_svg']
emit, project, render, vector = (helpers[name] for name in ('emit', 'project', 'render', 'vector'))
base_dir = helpers['base_dir']
root = '9709_P3_Chapter03_Trigonometry/'

sections = [
    ('reciprocal', 'Map poles and turning points from the denominator', '02_transformed_sec.svg', 52,
     'First find the zeros of the denominator. Its extreme values give the turning points of the reciprocal graph.',
     'An asymptote is excluded from the domain. Split the curve into branches at each asymptote.',
     {16: 'Find where cotangent is undefined', 19: 'Evaluate a secant in quadrant II',
      52: 'Find an exact cotangent', 56: 'Recover a secant from the tangent', 111: 'Solve with the secant and tangent identity',
      113: 'Sketch a transformed secant graph', 116: 'Eliminate an impossible reciprocal root'}),
    ('compound', 'Split an angle into two familiar angles', '03_compound.svg', 61,
     'Use a sum or difference of familiar angles. Apply the corresponding formula with the appropriate signs.',
     'The product of two trigonometric values needs its companion term in a compound-angle identity.',
     {23: 'Expand the cosine of a difference', 25: 'Choose the correct quadrant sign',
      61: 'Evaluate the sine of 165 degrees', 66: 'Use given ratios and signs', 117: 'Reduce a compound sine equation',
      120: 'Recover two ratios and combine angles', 123: 'Recognise a sum that simplifies'}),
    ('double', 'Choose a double-angle identity that uses one ratio', '04_double.svg', 72,
     'Choose the form that expresses the whole equation in one ratio. Reject substitutions outside its range.',
     'Keep all original domain restrictions when using the tangent double-angle identity.',
     {30: 'Choose the sine-only double-angle identity', 33: 'Use the cosine-only form',
      72: 'Calculate the sine of a double angle', 74: 'Recover cosine using the quadrant',
      124: 'Solve the double-angle quadratic in sine', 127: 'Use tangent and retain its domain', 129: 'Treat a repeated cosine root'}),
    ('r_form', 'Recover amplitude and phase from two coefficients', '05_r_form.svg', 87,
     'Expand the proposed shifted wave and match both coefficients. Find the phase using both signs.',
     'The range of a shifted wave on a restricted interval also depends on the permitted endpoints.',
     {37: 'Find the amplitude from the coefficients', 40: 'Find the least value after shifting the wave',
      87: 'Find the amplitude with a doubled argument', 92: 'Check a restricted interval',
      132: 'Find exact roots using the R form', 136: 'Compare the target with the amplitude', 140: 'Find the minimum of a reciprocal square'}),
    ('identities', 'Carry the domain through a proof and a solution', '08_strategy.svg', 103,
     'Simplify using a valid identity, transform both interval endpoints, and check the solutions in the original equation.',
     'Factor a common trigonometric expression before dividing, so that you keep the branch where that expression is zero.',
     {44: 'Recognise a valid proof strategy', 48: 'Reverse the transformed interval',
      103: 'Find every exact root on the transformed interval', 106: 'Keep the roots from both factors',
      141: 'Use an identity with the original domain', 144: 'Apply a triple-angle identity', 148: 'Reject a root excluded by the denominator'}),
]


def fields(answer):
    if answer['type'] == 'solution_set':
        assert answer['exact'] is True and answer['unit'] == 'radians'
        assert all(re.fullmatch(r'[\d*/pi() -]+', v) for v in answer['values'])
        return [dict(key='solutions', label='All x-values in radians', type='set', expected='{' + ','.join(answer['values']) + '}')]
    exact = answer['exact']
    assert answer['type'] == 'expression' and re.fullmatch(r'(?:sqrt|pi|[\d()+*/ .-])+', exact)
    return [dict(key='answer', label='Exact value', type='number', expected=exact)]


def show_answer(answer):
    if answer['type'] == 'solution_set':
        return render('$' + answer['display'] + ('$ degrees' if answer['unit'] == 'degrees' else '$'))
    if answer['type'] == 'manual':
        return render(answer['expected'])
    return helpers['display'](answer)


def main(path):
    assert sha256(path.read_bytes()).hexdigest() == 'ddede74d9217b7eb5d5682b982239a7ebef3c77279e2442a62c105c4961a748c'
    base = json.loads((base_dir / 'trigonometry-v1.json').read_text(encoding='utf8'))
    original = json.loads((base_dir / 'trigonometry-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    questions, study, assets = [], {}, []
    with ZipFile(path) as archive:
        bank = json.loads(archive.read(root + 'questions/question_bank.json'))
        assert len(bank['questions']) == 180 and bank['source_note'].startswith('Original materials')
        rows = {int(row['id'][-3:]): row for row in bank['questions']}
        assert len(rows) == 180
        mapping = {topic['topic_key']: topic for topic in json.loads(archive.read(root + 'coverage/topic_mapping.json'))['topics']}
        for lesson, (topic, title, diagram, check_number, intro, mistake, selected) in zip(base['lessons'], sections, strict=True):
            lesson_id = lesson['id']
            assert mapping[topic]['candidate_existing_id'] == lesson_id
            batch = {}
            for n, label in selected.items():
                row = rows[n]
                assert row['topic_key'] == topic and row['syllabus_scope'] == '3.3'
                question = project({**row, 'topic_id': lesson_id}, label, keys, 'Trigonometry', fields, show_answer)
                for asset in row.get('solution_assets', []):
                    assert asset['visibility'] == 'solution_only' and re.fullmatch(r'visuals/q\d+_graph\.svg', asset['path'])
                    name = root + asset['path']
                    data, _, width, height = flatten_svg(archive.read(name), name)
                    digest = sha256(data).hexdigest()
                    target = base_dir / 'trigonometry' / (digest + '.svg')
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(data)
                    file_id = 'pkg_p3trig_' + digest
                    assets.append(dict(question_uid=row['id'], file_id=file_id, path=target.as_posix(), sha256=digest, size=len(data),
                                       width=width, height=height, mime='image/svg+xml', role='SOLUTION', caption=asset['alt']))
                    question['solution_html'] += f'<figure><img src="/api/files/{file_id}" alt="{escape(asset["alt"])}"></figure>'
                batch[n] = question

            note = archive.read(root + mapping[topic]['lesson']).decode('utf8')
            example = re.search(r'^## Worked example 1 [^\n]*\n(.*?)(?=^#|\Z)', note, re.M | re.S)[1].strip()
            blocks = [line for line in example.split('\n\n') if not line.startswith('![')]
            # This example contains both a proof and a subsequent equation.
            if topic == 'identities':
                prompt = re.findall(r'^\([ab]\).+$', example, re.M)
                steps = [line for line in blocks if line not in prompt]
            else:
                prompt, steps = blocks[:1], blocks[1:]
            caption = re.search(r'!\[([^\]]+)\]\(\.\./visuals/' + re.escape(diagram), note)[1]
            data, width, height = vector(archive, root + 'visuals/' + diagram)
            figure = Path('public/assets/study/9709-p3/trigonometry') / diagram
            figure.parent.mkdir(parents=True, exist_ok=True)
            figure.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', data))
            check = batch[check_number]
            revision = original[lesson_id]['revision']
            study[lesson_id] = dict(
                sections=[dict(id='p3-trigonometry-' + topic, title=title, label=title, minutes=8, level='core', intro=render(intro),
                               blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                                   src='/' + figure.relative_to('public').as_posix(), alt=caption, caption=render(caption),
                                   width=width, height=height)),
                                   dict(kind='check', id='p3-trigonometry-check-' + topic, title=check['title'],
                                        prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'],
                                        solution=check['solution_html']), dict(kind='mistake', html=render(mistake)),
                                   dict(kind='trigonometryLab', id='p3-trigonometry-lab-' + topic, lab=topic)])],
                examples=[dict(title=title, question=render('\n\n'.join(prompt)), solution=[render(step) for step in steps])],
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
    emit(base_dir / 'trigonometry-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                       practicePool=True, questions=questions, assets=assets))
    emit(base_dir / 'trigonometry-stage12d-study.json', study)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
