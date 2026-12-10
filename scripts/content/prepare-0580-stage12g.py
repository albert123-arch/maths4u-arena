"""Project the owner-supplied 0580 archive into the existing Arena chapter."""

from collections import Counter
from hashlib import sha256
from html import unescape
import json
from pathlib import Path
import re
import runpy
import sys
import unicodedata
from xml.etree import ElementTree
from zipfile import ZipFile

helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-algebra-stage12d.py')))
emit, render = (helpers[key] for key in ('emit', 'render'))
content = Path('content/original/0580')

types = dict(zip(
    ('classification', 'factors', 'prime-powers', 'hcf-lcm', 'squares-cubes-reciprocals'),
    ('classify', 'factors', 'prime-products', 'hcf-lcm', 'powers-and-reciprocals'), strict=True))

# These are number substitutions in the same mathematical model. Keep index
# form 052 because the previous exercise grades written work, not typed form.
types_model_duplicates = {
    44: 'igcse-0580-number-factors-P4-1',
    55: 'igcse-0580-number-prime-products-P3-0',
    61: 'igcse-0580-number-hcf-lcm-P3-0',
    63: 'igcse-0580-number-hcf-lcm-P2-0',
    125: 'ig0580-new-types-v1-052',
    127: 'ig0580-new-types-v1-062',
}


def format_text(text):
    """The source bank uses plain Unicode in prose alongside LaTeX in notes."""
    superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹'
    digits = str.maketrans(superscripts, '0123456789')
    math = re.compile(r'(?<!\w)(?:[−-]?\d+/\d+|(?:√|∛)\d+|[A-Za-z0-9]+[⁰¹²³⁴⁵⁶⁷⁸⁹]+)(?!\w)')

    def token(match):
        value = match[0].replace('−', '-')
        if '/' in value:
            negative = '-' if value.startswith('-') else ''
            a, b = value.lstrip('-').split('/')
            return '$' + negative + r'\frac{' + a + '}{' + b + '}$'
        if value.startswith(('√', '∛')):
            return ('$\\sqrt[3]{' if value[0] == '∛' else '$\\sqrt{') + value[1:] + '}$'
        base, exponent = re.fullmatch(r'(.+?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)', value).groups()
        return '$' + base + '^{' + exponent.translate(digits) + '}$'

    return render(''.join(part if i % 2 else math.sub(token, part)
                          for i, part in enumerate(re.split(r'(\$\$?.*?\$\$?)', text, flags=re.S))))


def fields(row):
    answer = row['accepted_answer_formats']
    kind = answer['kind']
    base = dict(key='answer', label='Answer')
    if not row['auto_check']:
        return []
    if kind == 'choice':
        choices = dict(zip('ABCD', row['options'], strict=True))
        expected, = [key for key, value in choices.items() if value == row['correct_answer']]
        return [dict(base, type='choice', expected=expected, options={key: format_text(value) for key, value in choices.items()})]
    if kind == 'numeric':
        return [dict(base, type='number', expected=answer['value'])]
    if kind == 'set':
        return [dict(base, type='set', label='Set of values', expected='{' + ','.join(map(str, answer['values'])) + '}')]
    if kind == 'ordered-list':
        return [dict(base, type='number', label='Values in order', expected=','.join(map(str, answer['values'])),
                     igcse_format={'kind': kind})]
    if kind == 'prime-product':
        label = 'Prime product in index form' if answer.get('require_index_form') else 'Product of prime factors'
        return [dict(base, type='number', label=label, expected=str(answer['integer']),
                     igcse_format={'kind': kind, 'indexForm': answer.get('require_index_form', False)})]
    assert kind in ('simplest-fraction', 'decimal-form'), row['id']
    descriptor = {'kind': kind}
    if 'required_dp' in answer:
        descriptor['places'] = answer['required_dp']
    return [dict(base, type='number', label='Simplest fraction' if kind == 'simplest-fraction' else 'Decimal',
                 expected=answer['value'], igcse_format=descriptor)]


def criteria(row):
    source = row.get('mark_scheme')
    if not source:
        return [dict(code='B1', marks=1, description_html=format_text(row['correct_answer']))]
    marks = []
    for entry in source:
        guidance = []
        if entry.get('depends_on'):
            guidance.append('Depends on ' + ', '.join(entry['depends_on']) + '.')
        if entry.get('follow_through'):
            guidance.append('Allow follow through from the previous result when the method is correct.')
        marks.append(dict(code=entry['code'], marks=int(entry['code'][1:]),
                          description_html=format_text(entry['id'] + '. ' + entry['criterion'])
                          + (render(' '.join(guidance)) if guidance else '')))
    assert sum(mark['marks'] for mark in marks) == row['marks'], row['id']
    return marks


def project(row, key):
    check = fields(row)
    skills = ', '.join(row['syllabus']) + ' · ' + row['tier'] + ' · ' + row['calculator']
    return dict(id=row['id'], family_uid=row['id'], lesson=key, title=(
        'Concept check' if row['type'] == 'mcq' else 'Short answer' if row['type'] == 'short-answer' else 'Written practice'),
        collection='short' if check else 'exam', fields=check, marks=row.get('marks', 1),
        prompt_html=format_text(row['question']), hint_html=format_text(row['hint']),
        answer_html=format_text(row['correct_answer']), solution_html=format_text(row['solution']),
        difficulty={'Foundation': 1, 'Core': 2, 'Exam Standard': 3, 'Advanced': 4}[row['difficulty']],
        parts=[dict(label='a', marking_criteria=criteria(row))],
        verification=f'Original owner item {row["id"]}. {skills}. ' + ', '.join(row['calculator_papers']))


def normal(html):
    text = unicodedata.normalize('NFKC', unescape(re.sub(r'<[^>]+>', '', html))).casefold()
    return re.sub(r'\s+|[\\(){}.,;:?!]+', '', text.replace('−', '-'))


def source_figure(archive, path):
    data = archive.read(path)
    root = ElementTree.fromstring(data)
    for node in root.iter():
        tag = node.tag.removeprefix('{http://www.w3.org/2000/svg}')
        assert tag in {'svg', 'style', 'g', 'rect', 'circle', 'text', 'line', 'polygon', 'path', 'polyline', 'ellipse'}, (path, tag)
        assert all(not attribute.startswith('on') and ':' not in attribute and '{' not in attribute
                   and not re.search(r'url\s*\(', value, flags=re.I) for attribute, value in node.attrib.items()), path
        if tag == 'style':
            assert re.fullmatch(r'[\w\s.#,:;{}-]+', node.text or ''), path
    _, _, width, height = (int(value) for value in root.attrib['viewBox'].split())
    return data, width, height


def paper(row):
    marking = '<ul>' + ''.join('<li>' + mark['code'] + ' ' + mark['description_html']
                              + '</li>' for mark in criteria(row)) + '</ul>'
    return dict(id=row['id'], title='Question ' + row['id'][-3:].lstrip('0'), marks=row.get('marks', 1),
                question=format_text(row['question']), hint=format_text(row['hint']),
                solution=format_text(row['correct_answer'] + '\n\n' + row['solution']), marking=marking)


def study_lesson(archive, prefix, lesson, source, old_revision, catalogue, practice):
    key = source['topic_key']
    path = f'{prefix}theory/lesson_{source["number"]:02d}.md'
    markdown = archive.read(path).decode('utf-8').replace('\r\n', '\n')
    assert markdown.strip() == source['markdown'].strip(), path
    blocks, examples = [], []
    for heading, body in re.findall(r'^#{2,3} (.+)\n([\s\S]*?)(?=^#{2,3} |\Z)', markdown, flags=re.M):
        if heading.startswith(('Your Turn', 'Explore', 'Learning objectives')):
            continue
        if heading.startswith('Worked example'):
            problem, steps = body.strip().removeprefix('**Question.** ').split('\n\n', 1)
            if '\n\n**Stop & Think.**' in steps:
                steps, reflection = steps.split('\n\n**Stop & Think.** ', 1)
            else:
                reflection = ''
            blocks.append(dict(kind='example', index=len(examples), tryFirst=True))
            examples.append(dict(title=heading.split(' — ', 1)[-1], question=render(problem),
                                 solution=[render(step) for step in steps.strip().split('\n\n')]))
            if reflection:
                blocks.append(dict(kind='further', title='Stop and think', html=render(reflection)))
            continue
        parts = re.split(r'(!\[[^\]]+\]\(\.\./visuals/[\w.-]+\.svg\))', body.strip())
        for part in parts:
            if not part.strip():
                continue
            asset = re.fullmatch(r'!\[([^\]]+)\]\(\.\./visuals/([\w.-]+\.svg)\)', part)
            if not asset:
                blocks.append(dict(kind='text', title=heading, html=render(part)))
                continue
            caption, name = asset.groups()
            image, width, height = source_figure(archive, prefix + 'visuals/' + name)
            target = Path('public/assets/study/0580/types-of-number') / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(b'\n'.join(line.rstrip() for line in image.splitlines()) + b'\n')
            blocks.append(dict(kind='figure', figure=dict(src='/' + target.relative_to('public').as_posix(),
                                                          caption=render(caption), alt=caption, width=width, height=height)))
    for model in catalogue:
        if model['topic_key'] == key:
            blocks.append(dict(kind='numberTypesLab', id='0580-types-' + model['id'], lab=model['id']))
    check = next(q for q in practice if q['lesson'] == lesson['key'] and q['collection'] == 'short')
    blocks.append(dict(kind='check', id=lesson['id'] + '-check', title='Your turn', prompt=check['prompt_html'],
                       fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
    return dict(sections=[dict(id=lesson['id'] + '-owner', title='Develop the method', label='Develop the method',
                               intro=render(lesson['objective']), minutes=12, level='core', blocks=blocks)],
                examples=examples, extraPractice=[], revision=old_revision)


def generate_types(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '05e2c436f706d0590a7abb3ec70d41aa21db2da8c97bebc6377ddd56672f84ca'
    bank = json.loads((content / 'number-types-v1.json').read_bytes())
    study = json.loads((content / 'number-types-study.json').read_bytes())
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        assert Counter(q['type'] for q in rows) == {'mcq':25, 'short-answer':50, 'exam-style':25, 'chapter-test':20, 'diagnostic':10}
        assert len({q['id'] for q in rows}) == len(rows)
        source_lessons = {types[row['topic_key']]: row for row in load('theory/lessons.json')}
        assert list(source_lessons) == [lesson['key'] for lesson in bank['lessons']]
        assert {types[row['topic_key']] for row in load('coverage/topic_map.json')} == set(source_lessons)
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for row in rows:
            if row['type'] in ('chapter-test', 'diagnostic'):
                continue
            model = types_model_duplicates.get(int(row['id'][-3:]))
            if model:
                assert model in seen.values(), (row['id'], model)
                skipped[row['id']] = model
                continue
            q = project(row, types[row['topic_key']])
            fingerprint = normal(q['prompt_html'])
            if fingerprint in seen:
                skipped[q['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = q['id']
            questions.append(q)
        edition = {}
        for lesson in bank['lessons']:
            key, uid = lesson['key'], lesson['id']
            edition[uid] = study_lesson(archive, prefix, lesson, source_lessons[key], study[uid]['revision'],
                                        load('interactive/catalogue.json'), questions)
        first, last = (edition[bank['lessons'][i]['id']]['sections'] for i in (0, -1))
        diagnostic = [paper(q) for q in rows if q['type'] == 'diagnostic']
        first.append(dict(id='0580-types-diagnostic', title='Prerequisite diagnostic', label='Diagnostic',
                          minutes=12, level='further', intro=render('Complete these ten short questions before studying the chapter.'),
                          blocks=[dict(kind='paperTest', id='0580-types-diagnostic', questions=diagnostic)]))
        for name in ('A', 'B'):
            test = [paper(q) for q in rows if q.get('assessment') == name]
            assert len(test) == 10 and sum(q['marks'] for q in test) == 30
            last.append(dict(id=f'0580-types-test-{name}', title=f'Chapter Test {name}', label=f'Test {name}', minutes=36,
                             level='further', intro=render('Non-calculator. Allow 36 minutes for 30 marks. Show your working.'),
                             blocks=[dict(kind='paperTest', id=f'0580-types-test-{name}', questions=test)]))
        for group in last:
            if 'test-' in group['id']:
                for i, q in enumerate(group['blocks'][0]['questions'], 1):
                    q['title'] = f'Question {i}'
        mixed_ids = set(load('assessments/Mixed_Practice.json')['question_ids'])
        mixed = sorted((q for q in rows if q['id'] in mixed_ids and q['id'] not in skipped),
                       key=lambda q: sha256(q['id'].encode()).hexdigest())
        assert len(mixed_ids) == 35 and len(mixed) == len(mixed_ids - skipped.keys())
        mixed_questions = [dict(paper(q), title=f'Question {i}') for i, q in enumerate(mixed, 1)]
        last.append(dict(id='0580-types-mixed', title='Mixed practice', label='Mixed practice', minutes=30,
                         level='further', intro=render('Choose a method for each problem before opening the hint.'),
                         blocks=[dict(kind='paperTest', id='0580-types-mixed', questions=mixed_questions)]))
    emit(content / 'number-types-stage12g-bank.json', dict(version='1.2.0', questions=questions))
    emit(content / 'number-types-stage12g-study.json', edition)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


if __name__ == '__main__':
    generate_types(Path(sys.argv[1]))
