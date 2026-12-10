"""Build the additive Pure 3 logarithms edition from the pinned owner archive."""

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
slug = 'logarithmic-and-exponential-functions'
root = '9709_P3_Chapter02_Logarithmic_and_Exponential_Functions/'

lessons = [
    ('laws', 'definitions_laws', 'Write a logarithm as a power', '01_inverse.svg', 43,
     'Express the argument as a power of the base. The exponent is the logarithm.',
     'The base must be positive and different from 1. The argument must be strictly positive.',
     {13: 'Connect the exponential and logarithmic forms', 17: 'Find the domain of a quadratic log argument',
      43: 'Evaluate a logarithm exactly', 45: 'Combine two domain restrictions', 95: 'Expand and evaluate a logarithm',
      96: 'Determine the base before evaluating', 98: 'Retain the domain after applying a log law'}),
    ('log_equations', 'logarithmic_equations', 'Find the admissible roots', '02_domain.svg', 54,
     'Find the domain of the original logs, solve the transformed equation, and keep only the roots in that domain.',
     'A positive product of two arguments cannot establish that both arguments are positive.',
     {19: 'Find the initial restriction', 23: 'Recognise an empty common domain', 51: 'Solve after converting to exponential form',
      54: 'Keep two admissible roots', 99: 'Solve a product equation with a log domain',
      101: 'Solve using the power law and domain', 103: 'Solve a quadratic in the logarithm'}),
    ('exp_equations_inequalities', 'exponential_equations', 'Check the direction of the bound', '03_inequality.svg', 69,
     'When the bases differ, taking logarithms brings down the exponents. Compare the signs before dividing.',
     'Dividing an inequality by a negative coefficient reverses its sign.',
     {25: 'Choose the exponential substitution', 28: 'Compare powers of a base below 1', 69: 'Identify when no real exponential root exists',
      65: 'Factor out a common exponential', 107: 'Solve an equation with different bases',
      110: 'Solve a quadratic after exponential substitution', 114: 'Solve a decreasing exponential inequality'}),
    ('natural', 'natural_logs', 'Read an inverse and its asymptote', '05_natural.svg', 75,
     'The range of the exponential is the domain of its inverse. Reflect the graph in the line y = x.',
     'A constant exponential at rate zero cannot have an inverse on all real inputs.',
     {34: 'Identify the inverse function', 36: 'Identify the limiting value of a decay model',
      75: 'Simplify an exponential of logarithms', 79: 'Find a log intercept and an asymptote',
      117: 'Find the inverse of a scaled exponential', 119: 'Compare a decreasing exponential and its inverse',
      121: 'Find the initial value and doubling time'}),
    ('linearisation', 'linearisation', 'Read the slope and intercept of a transformed graph', '07_linearisation.svg', 90,
     'With a power model, plotting ln y against ln x gives gradient n and intercept ln A.',
     'Recover A by exponentiating the intercept using the base of the plotted logarithms.',
     {37: 'Choose the axes for a power model', 39: 'Identify the gradient of a semi-log plot',
      85: 'Recover the parameters of an exponential model', 90: 'Find a power model from two observations',
      122: 'Recover a power model from transformed points', 124: 'Recover an exponential base from a plot',
      129: 'Use base-10 axes consistently'}),
]


def main(path):
    assert sha256(path.read_bytes()).hexdigest() == 'da6df294482cc6b3582d431e6a03bc532c7afad40fcbceed04904ed454ff7ad2'
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    original = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    questions, study = [], {}
    with ZipFile(path) as archive:
        bank = json.loads(archive.read(root + 'questions/question_bank.json'))
        assert len(bank['questions']) == 160 and bank['source_note'].startswith('Original authored materials.')
        source = {int(row['id'][-3:]): row for row in bank['questions']}
        assert len(source) == 160
        mapping = {topic['key']: topic for topic in json.loads(archive.read(root + 'coverage/topic_mapping.json'))['topics']}
        for lesson, spec in zip(base['lessons'], lessons, strict=True):
            topic, key, title, diagram, check_number, intro, mistake, selected = spec
            lesson_id = lesson['id']
            assert lesson['key'] == key and lesson['title'] == mapping[topic]['existing_title']
            batch = {}
            for number, label in selected.items():
                row = source[number]
                assert row['topic_key'] == topic and row['syllabus_scope'] == '3.2'
                batch[number] = project({**row, 'topic_id': lesson_id}, label, keys, 'Logarithmic and exponential functions')
            content = archive.read(root + mapping[topic]['lesson']).decode('utf8')
            example = re.search(r'^## Worked example 1 [^\n]*\n(.*?)(?=^#|\Z)', content, re.M | re.S)[1].strip()
            prompt, *steps = example.split('\n\n')
            caption = re.search(r'!\[([^\]]+)\]\(\.\./visuals/' + re.escape(diagram), content)[1]
            data, width, height = vector(archive, root + 'visuals/' + diagram)
            figure = Path('public/assets/study/9709-p3/logarithms') / diagram
            figure.parent.mkdir(parents=True, exist_ok=True)
            figure.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', data))
            check = batch[check_number]
            revision = original[lesson_id]['revision']
            study[lesson_id] = dict(
                sections=[dict(id='p3-logarithms-' + topic, title=title, label=title, minutes=8, level='core', intro=render(intro),
                               blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                                   src='/' + figure.relative_to('public').as_posix(), alt=caption, caption=render(caption),
                                   width=width, height=height)),
                                   dict(kind='check', id='p3-logarithms-check-' + topic, title=check['title'],
                                        prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'],
                                        solution=check['solution_html']), dict(kind='mistake', html=render(mistake)),
                                   dict(kind='logarithmLab', id='p3-logarithms-lab-' + topic, lab=topic)])],
                examples=[dict(title=title, question=render(prompt), solution=[render(s) for s in steps if not s.startswith('![')])],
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
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions))
    emit(base_dir / f'{slug}-stage12d-study.json', study)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
