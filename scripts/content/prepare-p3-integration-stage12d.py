"""Build the additive Pure 3 integration edition from the pinned owner archive."""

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
root = ''

sections = [
    ('standard', '01_standard.md', '01_antiderivative_family.svg', 58, 'Reverse the inner scale and keep the constant',
     'Use reverse differentiation to integrate standard functions. An indefinite integral gives a family with a shared derivative.',
     'A definite integral evaluates the same primitive at both limits, so its arbitrary constant cancels.',
     {17: 'Recover the factor from reverse differentiation', 18: 'Explain the constant of integration', 58: 'Evaluate an exponential integral to three significant figures',
      121: 'Expand before integrating', 122: 'Integrate a reciprocal quadratic', 123: 'Integrate on a negative denominator branch',
      125: 'Use a curve point to find the integration constant'}),
    ('trig_log', '02_trig_log.md', '04_trig_identity.svg', 70, 'Reduce squared trigonometric functions',
     'Use a double-angle identity to replace a squared sine or cosine with terms you can integrate directly.',
     'An identity holds before and after the transformation. Carry the same argument and integration limits through the steps.',
     {25: 'Choose the sine-squared identity', 26: 'Rewrite a squared tangent', 70: 'Evaluate a squared cosine exactly',
      73: 'Integrate a fourth power exactly', 127: 'Expand a squared trigonometric sum',
      128: 'Integrate a product of squared functions', 129: 'Use the product-to-sum identity'}),
    ('partial_fractions', '03_partial_fractions.md', '05_partial_fractions.svg', 86, 'Integrate the terms of a partial fraction decomposition',
     'Separate the integrand into simpler terms and integrate each one on the original domain.',
     'Repeated factors need every denominator power in the decomposition. A squared denominator integrates to a reciprocal term.',
     {33: 'Account for a repeated denominator', 34: 'Select a numerator above an irreducible quadratic',
      86: 'Integrate three linear denominators', 90: 'Integrate a repeated denominator exactly',
      136: 'Decompose two distinct linear factors', 138: 'Integrate a repeated linear factor',
      141: 'Decompose a linear and quadratic factor'}),
    ('substitution', '04_substitution.md', '06_decreasing_substitution.svg', 42, 'Transform both endpoints and the differential',
     'Write the whole integrand in the new variable and transform both limits. Keep their order as produced by the substitution.',
     'A decreasing substitution reverses the transformed limits. Keep the minus sign from its differential until you reverse those limits.',
     {41: 'Find the differential of a quadratic substitution', 42: 'Transform the endpoints of a decreasing substitution',
      45: 'Change the differential for an exponential substitution', 146: 'Use a decreasing substitution with a square root',
      147: 'Transform increasing bounds', 149: 'Integrate after an exponential substitution',
      151: 'Use a sine substitution with definite bounds'}),
    ('parts', '05_parts.md', '07_parts_derivation.svg', 116, 'Choose factors so the remaining integral is simpler',
     'Choose a factor that simplifies when differentiated. Integrate the other factor, then evaluate the boundary product and subtract the remaining integral.',
     'Apply both limits to the boundary product. When using integration by parts again, look for a simpler remaining integrand.',
     {49: 'Choose the factor to differentiate', 50: 'Recognise the integration by parts identity',
      116: 'Integrate a logarithm exactly', 156: 'Integrate a linear exponential product',
      159: 'Integrate a linear trigonometric product', 161: 'Use integration by parts with a logarithm',
      163: 'Integrate a product involving inverse tangent'}),
]


def fields(answer):
    if answer['type'] == 'numeric':
        assert answer['rounding'] == dict(mode='significant_figures', digits=3)
        return [dict(key='value', label='Value to 3 significant figures', type='approximate', expected=str(answer['value']),
                     absolute_tolerance=1e-12, significant_figures=3)]
    exact = answer['exact']
    assert answer['type'] == 'expression' and re.fullmatch(r'(?:log|sqrt|pi|[\d()+*/ .-])+', exact)
    return [dict(key='value', label='Exact integral', type='number', expected=exact,
                 **({'constant': {'kind': 'log'}} if 'log' in exact else {}))]


def show_answer(answer):
    if answer['type'] == 'manual':
        return render(answer.get('expected', answer.get('text', '')))
    if answer['type'] == 'numeric' and answer['rounding'] == dict(mode='significant_figures', digits=3):
        return render(format(answer['value'], '.3g'))
    if answer['type'] == 'antiderivative':
        assert answer['requires_constant'] and answer['latex'].endswith('+C')
    return helpers['display'](answer)


def main(path):
    assert sha256(path.read_bytes()).hexdigest() == '7a9e9f7cf3d7888d0203b599316f40343df3ff750684db76bdc1ae1d415e7dea'
    base = json.loads((base_dir / 'integration-v1.json').read_text(encoding='utf8'))
    original = json.loads((base_dir / 'integration-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    questions, study = [], {}
    with ZipFile(path) as archive:
        bank = json.loads(archive.read(root + 'questions/question_bank.json'))
        assert len(bank['questions']) == 200 and bank['source_note'].startswith('Original independently authored questions')
        rows = {int(row['id'][-3:]): row for row in bank['questions']}
        assert len(rows) == 200
        mapping = {topic['topic_key']: topic['candidate_topic_id']
                   for topic in json.loads(archive.read('coverage/topic_mapping.json'))['topics']}
        for lesson, (topic, file, diagram, check_number, title, intro, mistake, selected) in zip(base['lessons'], sections, strict=True):
            lesson_id = lesson['id']
            assert mapping[topic] == lesson_id
            batch = {}
            for n, label in selected.items():
                row = {**rows[n], 'topic_id': lesson_id}
                assert row['topic_key'] == topic and row['syllabus_scope'] == '3.5', row['id']
                if row['kind'] == 'mcq':
                    row['options'] = row['parts'][0]['options']
                    row['correct_option_id'] = row['correct_answer']['option_id']
                batch[n] = project(row, label, keys, 'Integration', fields, show_answer)

            note = archive.read(root + 'lessons/' + file).decode('utf8')
            example = re.search(r'^## Worked example 1 [^\n]*\n(.*?)(?=^#|\Z)', note, re.M | re.S)[1].strip()
            prompt, *steps = [block for block in example.split('\n\n') if not block.startswith('![')]
            caption = re.search(r'!\[([^\]]+)\]\(\.\./visuals/' + re.escape(diagram.replace('.svg', '.png')), note)[1]
            data, width, height = vector(archive, root + 'visuals/' + diagram)
            figure = Path('public/assets/study/9709-p3/integration') / diagram
            figure.parent.mkdir(parents=True, exist_ok=True)
            figure.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', data))
            check = batch[check_number]
            revision = original[lesson_id]['revision']
            study[lesson_id] = dict(
                sections=[dict(id='p3-integration-' + topic, title=title, label=title, minutes=8, level='core', intro=render(intro),
                               blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                                   src='/' + figure.relative_to('public').as_posix(), alt=caption, caption=render(caption),
                                   width=width, height=height)),
                                   dict(kind='check', id='p3-integration-check-' + topic, title=check['title'],
                                        prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'],
                                        solution=check['solution_html']), dict(kind='mistake', html=render(mistake)),
                                   dict(kind='integrationLab', id='p3-integration-lab-' + topic, lab=topic)])],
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
    emit(base_dir / 'integration-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                          practicePool=True, questions=questions))
    emit(base_dir / 'integration-stage12d-study.json', study)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
