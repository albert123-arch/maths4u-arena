"""Project the owner-supplied 0580 archive into the existing Arena chapter."""

from collections import Counter
from ast import literal_eval
from base64 import b64encode
from decimal import Decimal
from fractions import Fraction
from hashlib import sha256
from html import escape, unescape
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
                          for i, part in enumerate(re.split(r'(\$\$?.*?\$\$?|\\\(.*?\\\)|\\\[.*?\\\])', text, flags=re.S))))


def fields(row):
    answer = row['accepted_answer_formats']
    kind = answer['kind']
    base = dict(key='answer', label='Answer')
    if not row['auto_check']:
        return []
    if kind == 'choice':
        assert 2 <= len(row['options']) <= 6
        choices = dict(zip('ABCDEF', row['options']))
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
    return validated_figure(archive.read(path), path)


def validated_figure(data, path):
    root = ElementTree.fromstring(data)
    assert root.tag == '{http://www.w3.org/2000/svg}svg', path
    for node in root.iter():
        tag = node.tag.removeprefix('{http://www.w3.org/2000/svg}')
        assert tag in {'svg', 'style', 'g', 'rect', 'circle', 'text', 'line', 'polygon', 'path', 'polyline', 'ellipse',
                       'defs', 'clipPath', 'mask', 'marker', 'title', 'desc'}, (path, tag)
        for attribute, value in node.attrib.items():
            assert not attribute.startswith('on') and ':' not in attribute and '{' not in attribute, path
            if re.search(r'url\s*\(', value, flags=re.I):
                assert attribute in {'mask', 'clip-path', 'marker-end'} and re.fullmatch(r'url\(#[a-zA-Z][\w-]*\)', value), path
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


def bank_diagram(archive, prefix, name, uid, role, assets, chapter, caption=None, transform=None):
    data, width, height = source_figure(archive, prefix + name)
    if transform:
        data, width, height = validated_figure(transform(data),name)
    # Install exactly the checked bytes independently of git checkout line endings.
    data = data.strip().replace(b'\r', b'').replace(b'\n', b'')
    digest = sha256(data).hexdigest()
    file_id = 'pkg_0580_' + digest
    path = content / chapter / (digest + '.svg')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    caption = caption or ('Venn diagram for the question' if role == 'STATEMENT' else 'Completed Venn diagram')
    assets.append(dict(question_uid=uid, file_id=file_id, path=path.as_posix(), sha256=digest,
                       size=len(data), width=width, height=height, mime='image/svg+xml', role=role, caption=caption))
    return f'<figure><img src="/api/files/{file_id}" alt="{caption}" width="{width}" height="{height}"></figure>'


def public_diagram(archive, prefix, name, chapter, target_name=None):
    data, width, height = source_figure(archive, prefix + 'visuals/' + name)
    target = Path('public/assets/study/0580') / chapter / (target_name or name)
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    return dict(src='/' + target.relative_to('public').as_posix(), width=width, height=height)


set_symbols = {'∪':r'\cup', '∩':r'\cap', '∈':r'\in', '∉':r'\notin', '⊆':r'\subseteq', '⊈':r'\nsubseteq',
               '∅':r'\varnothing', 'ℰ':r'\mathcal{E}', '≤':r'\le', '≥':r'\ge', '′':r'\prime'}
set_regions = ('Neither', 'A only', 'B only', 'Both'), ('Neither', 'A only', 'B only', 'AB only', 'C only', 'AC only', 'BC only', 'All three')


def sets_text(text):
    math = re.compile(r"(?:(?:[A-Z]|\([A-Z] [∪∩] [A-Z]\))[′]?(?:\s*[∪∩⊆⊈]\s*(?:[A-Z][′]?|\([A-Z] [∪∩] [A-Z]\)[′]?))+|[A-Z]′|[∅ℰ≤≥∈∉])")
    return format_text(math.sub(lambda m: '$' + ''.join(set_symbols.get(ch, ch) + (' ' if ch in set_symbols else '')
                                                       for ch in m[0]) + '$', text))


def sets_fields(row):
    kind = row['accepted_answer_formats']['kind']
    value = row['accepted_answer_formats']['value']
    if row['type'] == 'exam-style' or not row['auto_check']:
        return [], ''
    if kind == 'choice':
        options = {str(item['id']): sets_text(item['text']) for item in row['options']}
        assert str(value) in options
        return [dict(key='answer', label='Answer', type='choice', expected=str(value), options=options)], ''
    if kind == 'integer':
        return [dict(key='answer', label='Number of elements', type='number', expected=str(value))], ''
    if kind == 'set':
        return [dict(key='answer', label='Set of elements', type='number', expected=json.dumps(value, separators=(',', ':')),
                     igcse_format={'kind': 'set-values'})], ''
    sets = row['diagram']['sets']
    labels = set_regions[sets - 2]
    if kind == 'regions':
        instruction = 'Enter the name of every shaded region, separated by commas. Region names: ' + ', '.join(labels) + '.'
        out_kind = 'venn-regions'
    else:
        assert kind in ('region-counts', 'region-elements')
        out_kind = 'venn-counts' if kind == 'region-counts' else 'venn-elements'
        instruction = ('Enter one count for each region' if kind == 'region-counts' else 'Enter the set of elements for each region')
        instruction += ', in this order, separated by semicolons: ' + ', '.join(labels) + '.'
    return [dict(key='answer', label='Venn regions', type='number', expected=json.dumps(value, separators=(',', ':')),
                 igcse_format={'kind': out_kind, 'sets': sets})], '<p>' + instruction + '</p>'


def sets_marks(row, markup=sets_text):
    if not row.get('mark_scheme'):
        return [dict(code='B1', marks=1, description_html=markup(row['correct_answer']))]
    result = []
    for mark in row['mark_scheme']:
        guidance = mark.get('dependent_on')
        result.append(dict(code=mark['mark'], marks=mark['marks'], description_html=markup(mark['criterion'])
                           + (render('Depends on ' + str(guidance) + '.') if guidance else '')))
    assert sum(mark['marks'] for mark in result) == row['marks']
    return result


def sets_project(row, key, archive, prefix, assets):
    uid = row['id']
    fields, instruction = sets_fields(row)
    stem, solution = sets_text(row['question']), sets_text(row['solution'])
    if row.get('diagram'):
        stem += bank_diagram(archive, prefix, row['diagram']['student_svg'], uid, 'STATEMENT', assets, 'sets-and-venn')
        solution += bank_diagram(archive, prefix, row['diagram']['solution_svg'], uid, 'SOLUTION', assets, 'sets-and-venn')
    tier = row['tier'] == 'Extended only'
    assert row['tier'] in ('Core and Extended', 'Extended only')
    title = {'mcq': 'Concept check', 'short-answer': 'Short answer', 'exam-style': 'Written practice'}[row['type']]
    return dict(id=uid, family_uid=uid, lesson=key, title=title + (' · Extended' if tier else ''),
                collection='short' if fields else 'exam', fields=fields, marks=row.get('marks', 1),
                prompt_html=stem + instruction, hint_html=sets_text(row['hint']),
                answer_html=sets_text(row['correct_answer']), solution_html=solution,
                difficulty={'Foundation': 1, 'Core': 2, 'Extended': 3, 'Exam Standard': 3, 'Advanced': 4}[row['difficulty']],
                parts=[dict(label='a', marking_criteria=sets_marks(row))],
                verification=f'Original owner item {uid}. {row["tier"]}. {row["calculator"]}. ' + ', '.join(row['calculator_papers']))


def sets_teaching(archive, prefix, lesson, baseline):
    uid, key = baseline['id'], lesson['key']
    separate = key == 'notation'
    advanced_only = key == 'three-set'
    blocks, advanced, examples = [], [], []
    section_blocks = advanced if advanced_only else blocks
    for title, idea in lesson['key_ideas']:
        target = advanced if title.startswith('Extended:') else section_blocks
        target.append(dict(kind='text', title=title.removeprefix('Extended: '), html=sets_text(idea)))
    for i, example in enumerate(lesson['worked_examples']):
        prompt = example['question']
        target = advanced if prompt.startswith('Extended:') else section_blocks
        target.append(dict(kind='example', index=i, tryFirst=True))
        examples.append(dict(title='Apply the method', question=sets_text(prompt.removeprefix('Extended: ')),
                             solution=[sets_text(step) for step in [*example['steps'], example['answer']]]))
    for name in lesson['visuals']:
        caption = name.removesuffix('.svg').replace('-', ' ').capitalize()
        target = advanced if name == 'subset.svg' else section_blocks
        target.append(dict(kind='figure', figure=dict(**public_diagram(archive, prefix, name, 'sets-and-venn'),
                                                     alt=caption, caption=render(caption))))
    for reflection in lesson['stop_and_think']:
        target = advanced if 'Extended' in reflection['answer'] else section_blocks
        text = sets_text(reflection['question'] + '\n\n' + reflection['answer'].replace(' [Extended notation]', ''))
        target.append(dict(kind='further', title='Stop and think', html=text))
    for title, items in [('Common mistakes', lesson['common_mistakes']), ('Exam tips', lesson['exam_tips'])]:
        for item in items:
            target = advanced if item.startswith('Extended:') else section_blocks
            target.append(dict(kind='mistake' if title == 'Common mistakes' else 'tip', html=sets_text(item.removeprefix('Extended: '))))
    for model in {'notation':['roster', 'subset'], 'operations':['shade'], 'two-set':['sort', 'two'],
                  'three-set':['shade', 'sort', 'three']}[key]:
        target = advanced if model == 'subset' else section_blocks
        target.append(dict(kind='setsLab', lab=model, sets=3 if advanced_only else 2, id=uid + '-' + model))
    objectives = lesson['learning_objectives']
    intro = lambda only: ''.join(sets_text(t.removeprefix('Extended: ')) for t in objectives
                                 if not separate or t.startswith('Extended:') == only)
    sections = []
    if blocks:
        sections.append(dict(id=uid + '-owner', title=lesson['title'], label=lesson['title'], minutes=14,
                             level='core', syllabusTier='core', intro=intro(False), blocks=blocks))
    if advanced:
        title = 'Membership and subsets' if separate else lesson['title']
        sections.append(dict(id=uid + '-owner-extended', title=title, label=title, minutes=14,
                             level='extension', syllabusTier='extended', intro=intro(True), blocks=advanced))
    return dict(sections=sections, examples=examples, extraPractice=[])


def sets_paper(archive, prefix, row, index, markup=sets_text, mark=sets_marks):
    problem = markup(row['question'])
    if row['type'] == 'mcq':
        options = [item['text'] if isinstance(item, dict) else item for item in row['options']]
        problem += '<ul>' + ''.join('<li>' + markup(option) + '</li>' for option in options) + '</ul>'
    if row.get('diagram'):
        asset = public_diagram(archive, prefix, Path(row['diagram']['student_svg']).name, 'sets-and-venn')
        problem += f'<p><img src="{asset["src"]}" alt="Venn diagram" width="{asset["width"]}" height="{asset["height"]}"></p>'
    marking = '<ul>' + ''.join('<li>' + mark['code'] + ' ' + mark['description_html'] + '</li>'
                               for mark in mark(row, markup)) + '</ul>'
    return dict(id=row['id'], title=f'Question {index}', marks=row.get('marks', 1), question=problem,
                solution=markup(row['correct_answer'] + '\n\n' + row['solution']), marking=marking)


def generate_sets(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'c36471505e6a1109d8c787389a038422999c20b36f0687e4901ceaade4747493'
    bank = json.loads((content / 'number-sets-v1.json').read_bytes())
    base = json.loads((content / 'number-sets-study.json').read_bytes())
    keys = dict(zip(('notation', 'operations', 'two-set', 'three-set'),
                    ('notation', 'two-regions', 'two-counts', 'three-regions'), strict=True))
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        assert len(rows) == len({row['id'] for row in rows}) == 120
        source = {keys[lesson['key']]: lesson for lesson in load('theory/lessons.json')}
        assert list(source) == [lesson['key'] for lesson in bank['lessons']]
        assert {keys[t['key']] for t in load('coverage/topic_map.json')['topics']} == set(source)
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, assets, skipped = [], [], {}
        for row in rows:
            if row['type'] in ('chapter-test', 'diagnostic'):
                continue
            fingerprint = normal(sets_text(row['question']))
            if row['id'] == 'ig0580-new-sets-v1-040':
                kept = 'M4U-0580-SETS-notation-P4-0'
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            questions.append(sets_project(row, keys[row['topic_key']], archive, prefix, assets))
        edition = {l['id']: dict(sets_teaching(archive, prefix, source[l['key']], l), revision=base[l['id']]['revision'])
                   for l in bank['lessons']}
        first, last = (edition[bank['lessons'][i]['id']]['sections'] for i in (0, -1))
        def assessment(ident, title, minutes, items, intro, target, tier='core', gated=False):
            questions = [sets_paper(archive, prefix, row, index) for index, row in enumerate(items, 1)]
            target.append(dict(id=ident, title=title, label=title, minutes=minutes, level='further' if tier == 'core' else 'extension',
                               syllabusTier=tier, intro=render(intro),
                               blocks=[dict(kind='paperTest', id=ident, questions=questions, **({'gated': True} if gated else {}))]))
        assessment('0580-sets-diagnostic', 'Prerequisite diagnostic', 12, [row for row in rows if row['type'] == 'diagnostic'],
                   'Complete these ten short questions before studying the chapter.', first)
        for name, tier, target in [('A', 'core', first), ('B', 'extended', last)]:
            test = [row for row in rows if row.get('assessment') == name]
            assert len(test) == 10 and sum(row['marks'] for row in test) == 30
            assert name != 'A' or all(row['tier'] == 'Core and Extended' for row in test)
            assessment(f'0580-sets-test-{name}', f'Chapter Test {name}', 36, test,
                       'Non-calculator. Allow 36 minutes for 30 marks. Show your working.', target, tier, gated=True)
        mixed = load('assessments/Mixed_Practice.json')
        core_ids = set(mixed['core_ids'])
        extension_ids = set(mixed['extended_ids']) - core_ids
        for tier, ids, target in [('core', core_ids, first), ('extended', extension_ids, last)]:
            selected = sorted((r for r in rows if r['id'] in ids and r['id'] not in skipped),
                              key=lambda r: sha256(r['id'].encode()).hexdigest())
            assert all(r['type'] not in ('chapter-test', 'diagnostic') for r in selected)
            assert tier != 'core' or all(r['tier'] == 'Core and Extended' for r in selected)
            assessment('0580-sets-mixed-' + tier, 'Mixed practice' if tier == 'core' else 'Extended mixed practice',
                       25, selected, 'Choose a method before opening the solution.', target, tier)
    emit(content / 'number-sets-stage12g-bank.json', dict(version='1.1.0', questions=questions, assets=assets))
    emit(content / 'number-sets-stage12g-study.json', edition)
    print(json.dumps(dict(sha256=digest, imported=len(questions), assets=len(assets), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def numeric_fields(row):
    spec = row['accepted_answer_formats']
    kind = spec['kind']
    if not row['auto_check'] or row['type'] == 'exam-style':
        return []
    if kind == 'choice':
        return fields(row)
    field = dict(key='answer', type='number', label='Answer')
    canonical = spec.get('value', spec['canonical'])
    assert isinstance(canonical, (str, int)), row['id']
    field['expected'] = str(canonical).replace('−', '-')
    if kind == 'rounded-number':
        field['label'] = f'Answer to {spec["significant_figures"]} significant figures'
        field['igcse_format'] = {'kind': 'significant-figures', 'figures': spec['significant_figures']}
    else:
        assert kind == 'exact-number', row['id']
    return [field]


def numeric_project(row, key, make_fields=numeric_fields, markup=format_text):
    uid = row['id']
    check = make_fields(row)
    title = {'mcq': 'Concept check', 'short-answer': 'Short answer', 'exam-style': 'Written practice'}[row['type']]
    return dict(id=uid, family_uid=uid, lesson=key, title=title + (' · Extended' if row['tier'] == 'Extended only' else ''),
                collection='short' if check else 'exam',
                fields=check, marks=row.get('marks', 1), prompt_html=markup(row['question']),
                hint_html=markup(row['hint']), answer_html=markup(row['correct_answer']),
                solution_html=markup(row['solution']),
                difficulty={'Foundation': 1, 'Core': 2, 'Extended': 3, 'Exam Standard': 3, 'Advanced': 4}[row['difficulty']],
                parts=[dict(label='a', marking_criteria=sets_marks(row, markup))],
                verification=f'Original owner item {uid}. {row["tier"]}. {row["calculator"]}. '
                             + ', '.join(row['calculator_papers']))


def numeric_sections(markdown, archive, prefix, uid, chapter, models, split_example, level='core', kind='powersRootsLab', markup=format_text):
    blocks, examples = [], []
    objective = ''
    for heading, body in re.findall(r'^#{2,3} (.+)\n([\s\S]*?)(?=^#{2,3} |\Z)', markdown, flags=re.M):
        if heading.lower() == 'learning objectives':
            objective = markup(body.strip())
            continue
        if heading.lower() in ('your turn', 'explore'):
            continue
        parts = re.split(r'(!\[[^\]]+\]\(\.\./visuals/[\w.-]+\.svg\))', body.strip())
        for part in parts:
            if not part.strip():
                continue
            figure = re.fullmatch(r'!\[([^\]]+)\]\(\.\./visuals/([\w.-]+\.svg)\)', part)
            if figure:
                caption, name = figure.groups()
                blocks.append(dict(kind='figure', figure=dict(**public_diagram(archive, prefix, name, chapter),
                                                             alt=caption, caption=markup(caption))))
                continue
            if m := re.match(r'^([1-9]\d*)\. (.+)', heading):
                question, solution = split_example(uid, int(m[1]), part)
                blocks.append(dict(kind='example', index=len(examples), tryFirst=True))
                examples.append(dict(title=m[2], question=markup(question), solution=[markup(solution)]))
                continue
            block_kind = {'stop & think': 'further', 'common mistakes': 'mistake', 'exam tips': 'tip'}.get(heading.lower(), 'text')
            block = dict(kind=block_kind, html=markup(part))
            if block_kind in ('text', 'further'):
                block['title'] = heading
            blocks.append(block)
    for model in models:
        blocks.append(dict(kind=kind, id=uid + '-' + model, lab=model))
    return dict(sections=[dict(id=uid + '-owner', title='Develop the method', label='Develop the method', minutes=14,
                               level=level, intro=objective, blocks=blocks)],
                examples=examples, extraPractice=[])


def split_powers_example(uid, index, text):
    suffix = uid.rsplit('-', 1)[-1]
    if (suffix, index) == ('cubes', 1):
        return 'Calculate $(-6)^3$.', text.strip()
    if (suffix, index) == ('cubes', 3):
        return 'A cube-shaped tank holds $2197\\,\\text{cm}^3$. Find the inside edge and the area of one face.', text.strip()
    count = 2 if (suffix, index) in (('squares', 4), ('mixed', 3), ('mixed', 4)) else 1
    parts = re.split(r'(?<=[.?])\s+(?=[A-Z])', text.strip())
    assert len(parts) > count, (uid, index, text)
    return ' '.join(parts[:count]), ' '.join(parts[count:])


def generate_powers(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '63fd678ff0e43d89404fe56c4b90df6360dc9de0794bd56f7efe9ab288df989b'
    bank = json.loads((content / 'powers-roots-v1.json').read_bytes())
    base = json.loads((content / 'powers-roots-study.json').read_bytes())
    keys = {'square': 'squares', 'cube': 'cubes', 'higher': 'higher', 'mixed': 'mixed'}
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        assert len(rows) == len({row['id'] for row in rows}) == 120
        source = {keys[lesson['key']]: lesson for lesson in load('theory/lessons.json')}
        assert list(source) == [lesson['key'] for lesson in bank['lessons']]
        assert {keys[t['key']] for t in load('coverage/topic_map.json')['topics']} == set(source)
        legacy = [*bank['questions'], *json.loads((content / 'number-types-v1.json').read_bytes())['questions'],
                  *json.loads((content / 'number-types-stage12g-bank.json').read_bytes())['questions']]
        seen = {normal(q['prompt_html']): q['id'] for q in legacy}
        questions, skipped = [], {}
        duplicates = {
            32: 'igcse-0580-powers-mixed-P3-0',
            37: 'igcse-0580-powers-squares-P2-0',
            55: 'igcse-0580-powers-cubes-P2-0',
            58: 'igcse-0580-powers-higher-P2-0',
        }
        for row in rows:
            if row['type'] in ('chapter-test', 'diagnostic'):
                continue
            fingerprint = normal(format_text(row['question']))
            if kept := duplicates.get(int(row['id'][-3:])):
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            questions.append(numeric_project(row, keys[row['topic_key']]))
        edition = {}
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        methods = literal_eval(re.search(r'function methodUI\(host\)\{const scenarios=(\[.+?\]);', interactive)[1])
        assert len(methods) == 10 and all(len(row) == 3 for row in methods)
        for lesson in bank['lessons']:
            uid = lesson['id']
            row = source[lesson['key']]
            markdown = archive.read(prefix + 'theory/' + row['file']).decode('utf-8')
            augmented = numeric_sections(markdown, archive, prefix, uid, 'powers-and-roots', row['interactive_ids'], split_powers_example)
            for block in augmented['sections'][0]['blocks']:
                if block.get('lab') == 'method-challenge':
                    block['methods'] = methods
            check = next(q for q in questions if q['lesson'] == lesson['key'] and q['collection'] == 'short'
                         and q['fields'][0]['type'] == 'number')
            augmented['sections'][0]['blocks'].append(dict(kind='check', id=uid + '-check', title='Your turn',
                prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
            edition[uid] = dict(augmented, revision=base[uid]['revision'])
        first, last = (edition[bank['lessons'][i]['id']]['sections'] for i in (0, -1))
        def paper_section(ident, title, minutes, records, intro, target, gated=False):
            questions = [sets_paper(archive, prefix, row, i, format_text) for i, row in enumerate(records, 1)]
            target.append(dict(id=ident, title=title, label=title, minutes=minutes, level='further', intro=render(intro),
                               blocks=[dict(kind='paperTest', id=ident, questions=questions, **({'gated': True} if gated else {}))]))
        paper_section('0580-powers-diagnostic', 'Prerequisite diagnostic', 12, [r for r in rows if r['type']=='diagnostic'],
                      'Complete these ten questions before studying the chapter.', first)
        for name, mode in [('A', 'Non-calculator.'), ('B', 'Calculator allowed.')]:
            test = [r for r in rows if r.get('assessment') == name]
            assert len(test) == 10 and sum(r['marks'] for r in test) == 30
            paper_section('0580-powers-test-' + name, 'Chapter Test ' + name, 36, test,
                          mode + ' Allow 36 minutes for 30 marks. Show your working.', last, gated=True)
        mixed = load('assessments/Mixed_Practice.json')
        selected = sorted((r for r in rows if r['id'] in mixed['ids'] and r['id'] not in skipped),
                          key=lambda r: sha256(r['id'].encode()).hexdigest())
        paper_section('0580-powers-mixed', 'Mixed practice', 30, selected, mixed['instruction'], last)
    emit(content / 'powers-roots-stage12g-bank.json', dict(version='1.1.0', questions=questions))
    emit(content / 'powers-roots-stage12g-study.json', edition)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def equivalent_text(text):
    # Preserve the authored bar notation and display keyboard periods as bars.
    pattern = re.compile(r'(?<!\w)([−-]?\d+\.\d*)\((\d+)\)')
    return format_text(''.join(part if i % 2 else pattern.sub(lambda m: '$' + m[1] + r'\overline{' + m[2] + '}$', part)
                               for i, part in enumerate(re.split(r'(\$.*?\$)', text, flags=re.S))))


def equivalent_fields(row):
    spec = row['accepted_answer_formats']
    kind = spec['kind']
    if kind in ('choice', 'exact-number', 'manual') or row['type'] == 'exam-style':
        return numeric_fields(row)
    if not row['auto_check']:
        return []
    expected = spec['canonical'].replace('−', '-')
    if kind == 'recurring-decimal':
        head, prefix, period = re.fullmatch(r'(\d+)\.(\d*)\((\d+)\)', expected).groups()
        expected = str(Fraction(int(head + prefix + period) - int(head + prefix),
                                10 ** len(prefix) * (10 ** len(period) - 1)))
    elif kind == 'mixed-number':
        whole, numerator, denominator = re.fullmatch(r'(\d+) (\d+)/(\d+)', expected).groups()
        expected = str(int(whole) + Fraction(int(numerator), int(denominator)))
    elif kind == 'percent':
        assert expected.endswith('%')
        expected = expected[:-1]
    descriptor = {
        'simplest-fraction': {'kind': 'simplest-fraction', 'allowInteger': True},
        'improper-fraction': {'kind': 'simplest-fraction', 'improper': True},
        'decimal': {'kind': 'decimal-form', 'allowInteger': True},
        'percent': {'kind': 'percent'},
        'mixed-number': {'kind': 'mixed-number'},
        'recurring-decimal': {'kind': 'recurring-decimal'},
    }[kind]
    label = {'simplest-fraction': 'Fraction in simplest form', 'improper-fraction': 'Improper fraction',
             'decimal': 'Decimal', 'percent': 'Percentage', 'mixed-number': 'Mixed number in simplest form',
             'recurring-decimal': 'Recurring decimal, for example 0.1(6)'}[kind]
    return [dict(key='answer', label=label, type='number', expected=expected, igcse_format=descriptor)]


def lesson_paper(archive, prefix, ident, title, minutes, rows, intro, tier, markup, gated=False, mark=sets_marks):
    questions = [sets_paper(archive, prefix, row, i, markup, mark) for i, row in enumerate(rows, 1)]
    return dict(id=ident, title=title, label=title, minutes=minutes, level='extension' if tier == 'extended' else 'further',
                syllabusTier=tier, intro=render(intro),
                blocks=[dict(kind='paperTest', id=ident, questions=questions, **({'gated': True} if gated else {}))])


def generate_equivalent_forms(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'a97acf8cc974db338adad8b91fd4779caa7803f12e7e0535bc5a9167fd916c25'
    slug = 'fractions-decimals-percentages'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {lesson['key']: lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['fractions', 'decimals', 'percent', 'repeat']

    def mapping(row):
        skill = row['topic_key']
        if skill == 'convert':
            return 'percent' if '%' in row['question'] or 'percent' in row['question'].lower() else 'decimals'
        return {'equiv':'fractions', 'mixed':'fractions', 'recurring':'repeat'}[skill]

    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        source = load('theory/lessons.json')
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert [row['key'] for row in source] == [row['key'] for row in load('coverage/topic_map.json')['topics']]
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        duplicates = {
            36: 'ig0580-new-fdp-v1-035',
            46: 'ig0580-new-fdp-v1-045',
            49: 'ig0580-new-fdp-v1-048',
            50: 'ig0580-new-fdp-v1-047',
            55: 'igcse-0580-fdp-terminating-decimals-P4-1',
        }
        for row in rows:
            if row['type'] in ('chapter-test', 'diagnostic'):
                continue
            key = mapping(row)
            assert (key == 'repeat') == (row['tier'] == 'Extended only'), row['id']
            fingerprint = normal(equivalent_text(row['question']))
            if kept := duplicates.get(int(row['id'][-3:])):
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            questions.append(numeric_project(row, key, equivalent_fields, equivalent_text))
        lessons = {uid: dict(sections=[], examples=[], extraPractice=[], revision=baseline[uid]['revision'])
                   for uid in active.values()}
        chapter = 'equivalent-forms'
        series = {key: [model['id'] for model in load('interactive/catalogue.json') if model['topic_key'] == key]
                  for key in ('equiv', 'mixed', 'convert', 'recurring')}
        for row in source:
            key = row['key']
            uid = active[{'equiv':'fractions', 'mixed':'fractions', 'convert':'decimals', 'recurring':'repeat'}[key]]
            def split(_, index, body):
                if (key, index) == ('recurring', 1):
                    return r'Convert $0.\overline6$ to a fraction.', body.strip()
                parts = re.split(r'(?<=[.?])\s+(?=[A-Z])', body.strip())
                count = 2 if (key, index) in (('equiv', 4), ('mixed', 4)) else 1
                assert len(parts) > count, (key, index, body)
                question = ' '.join(parts[:count])
                suffix = {('equiv', 2): ' Find the missing numerator.',
                          ('equiv', 4): ' How many squares should be coloured?',
                          ('mixed', 1): ' Give the result as a mixed number.',
                          ('mixed', 2): ' Give the result as an improper fraction.',
                          ('convert', 1): ' Give a decimal and a percentage.',
                          ('recurring', 3): ' Give a recurring decimal.'}
                return question + suffix.get((key, index), ''), ' '.join(parts[count:])
            section_data = numeric_sections(row['markdown'], archive, prefix, uid + '-' + key, chapter, series[key], split,
                                            level='extension' if key == 'recurring' else 'core',
                                            kind='equivalentFormsLab', markup=equivalent_text)
            section, = section_data['sections']
            section['title'] = section['label'] = row['title']
            section['syllabusTier'] = 'extended' if key == 'recurring' else 'core'
            examples = section_data['examples']
            if key == 'convert':
                percent_uid = active['percent']
                core_blocks, percent_blocks = [], []
                for block in section['blocks']:
                    if block['kind'] == 'example':
                        if block['index'] == 1:
                            core_blocks.append(dict(block, index=0))
                        else:
                            percent_blocks.append(dict(block, index=0 if block['index'] == 0 else block['index'] - 1))
                    elif block['kind'] == 'figure':
                        (core_blocks if block['figure']['src'].endswith('/place-value.svg') else percent_blocks).append(block)
                    elif block['kind'] == 'equivalentFormsLab':
                        (core_blocks if block['lab'] == 'cv' else percent_blocks).append(block)
                    elif block.get('title') in ('Prerequisite Knowledge', 'Key Ideas'):
                        html = block['html']
                        position = html.find('<p>Percent means per hundred.')
                        if position >= 0:
                            core_blocks.append(dict(block, html=html[:position]))
                            percent_blocks.append(dict(block, html=html[position:]))
                        else:
                            core_blocks.append(block)
                    else:
                        percent_blocks.append(block)
                lessons[percent_uid]['examples'] = [examples[i] for i in (0, 2, 3)]
                lessons[percent_uid]['sections'].append(dict(section, id=percent_uid + '-owner',
                    title='Percentages and equivalent forms', label='Percentages and equivalent forms', blocks=percent_blocks))
                section = dict(section, title='Fractions and terminating decimals', label='Fractions and terminating decimals',
                               intro=render('Use place value and powers of ten to convert a terminating decimal exactly.'),
                               blocks=core_blocks)
                examples = [examples[1]]
            offset = len(lessons[uid]['examples'])
            for block in section['blocks']:
                if block['kind'] == 'example':
                    block['index'] += offset
            lessons[uid]['examples'].extend(examples)
            lessons[uid]['sections'].append(section)
        for key, uid in active.items():
            check = next(q for q in questions if q['lesson'] == key and q['collection'] == 'short' and q['fields'][0]['type']=='number')
            lessons[uid]['sections'][0]['blocks'].append(dict(kind='check', id=uid + '-check', title='Your turn',
                prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        methods = literal_eval(re.search(r'const methods=(\[.+?\]);', interactive)[1])
        assert len(methods) == 10
        labels = {'hcf':'Reduce using the HCF', 'scale':'Scale both terms', 'divide':'Find the quotient and remainder',
                  'count':'Count fractional units', 'pow10':'Use a power of ten', 'percent':'Convert using 100',
                  'align':'Align the repeating tails', 'remainder':'Track long division remainders'}
        for key, extended in [('percent', False), ('repeat', True)]:
            uid = active[key]
            choices = [[p, labels[m], s] for p, m, s in methods if (m in ('align', 'remainder')) == extended]
            lessons[uid]['sections'][0]['blocks'].append(dict(kind='equivalentFormsLab', id=uid + '-method',
                                                             lab='method', methods=choices))
        diagnostic = [r for r in rows if r['type'] == 'diagnostic']
        lessons[active['fractions']]['sections'].append(lesson_paper(archive, prefix, '0580-fdp-diagnostic',
            'Prerequisite diagnostic', 12, diagnostic, 'Complete these ten questions before studying the chapter.', 'core', equivalent_text))
        mixed = load('assessments/Mixed_Practice.json')
        for name, tier, key in [('A','core','percent'), ('B','extended','repeat')]:
            test = [r for r in rows if r.get('assessment') == name]
            assert len(test) == 10 and sum(r['marks'] for r in test) == 30
            target = lessons[active[key]]['sections']
            target.append(lesson_paper(archive, prefix, '0580-fdp-test-' + name,
                'Chapter Test ' + name, 36, test, 'Non-calculator. Allow 36 minutes for 30 marks. Show your working.', tier, equivalent_text, True))
            ids = set(mixed['Core' if name == 'A' else 'Extended'])
            if name == 'B':
                ids -= set(mixed['Core'])
            records = sorted((r for r in rows if r['id'] in ids and r['id'] not in skipped),
                             key=lambda r: sha256(r['id'].encode()).hexdigest())
            assert name == 'B' or all(r['tier'] != 'Extended only' for r in records)
            target.append(lesson_paper(archive, prefix, '0580-fdp-mixed-' + tier,
                'Mixed practice' if name == 'A' else 'Extended mixed practice', 25, records,
                'Choose a conversion method before opening the solution.', tier, equivalent_text))
    emit(content / (slug + '-stage12g-bank.json'), dict(version='1.1.0', questions=questions))
    emit(content / (slug + '-stage12g-study.json'), lessons)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def ordering_fields(row):
    spec = row['accepted_answer_formats']
    kind = spec['kind']
    if kind == 'choice' and row['type'] == 'mcq':
        return fields({**row, 'auto_check': True})
    if kind not in ('ordered-list', 'symbol') or not row['auto_check'] or row['type'] == 'exam-style':
        return numeric_fields(row)
    variants = {'<', '>', '=', '≠', '≤', '≥'}
    label = 'Comparison symbol' if kind == 'symbol' else 'Values in order, separated by commas'
    canonical = spec['canonical']
    if kind == 'symbol':
        assert canonical in variants, row['id']
        expected = canonical
    else:
        expected = json.dumps([value.strip() for value in canonical.split(',')], separators=(',', ':'))
    return [dict(key='answer', type='number', label=label, expected=expected,
                 igcse_format={'kind': 'comparison-symbol' if kind == 'symbol' else 'ordered-values'})]


def generate_ordering(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '1ed4fc0c74cf77470b6e57bedf4736d693535771582a0c50f8e52fcba8f58039'
    bank = json.loads((content / 'ordering-v1.json').read_bytes())
    baseline = json.loads((content / 'ordering-study.json').read_bytes())
    active = {lesson['key']: lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['signed-values', 'same-form', 'mixed-forms']
    chapter = 'ordering'
    same_form = {36, 37, 39, 42, 43, 44, 46, 47, 48}
    mixed_comparison = {59, 60, 61}
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        source = load('theory/lessons.json')
        assert len(rows) == len({r['id'] for r in rows}) == 110
        assert [row['key'] for row in source] == [row['key'] for row in load('coverage/topic_map.json')['topics']]
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, extra, skipped = [], [], {}
        duplicates = {40: 'ig0580-new-order-v1-035', 48: 'ig0580-new-order-v1-047'}
        for row in rows:
            if row['type'] in ('chapter-test', 'diagnostic'):
                continue
            if row['tier'] == 'Extended only':
                extra.append(row)
                continue
            number = int(row['id'][-3:])
            if kept := duplicates.get(number):
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            key = ('same-form' if number in same_form else
                   'mixed-forms' if row['topic_key'] == 'mixed' or number in mixed_comparison else 'signed-values')
            fingerprint = normal(equivalent_text(row['question']))
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            questions.append(numeric_project(row, key, ordering_fields, equivalent_text))
        assert len(extra) == 6
        lessons = {uid: dict(sections=[], examples=[], extraPractice=[], revision=baseline[uid]['revision'])
                   for uid in active.values()}
        variants = {key: [model['id'] for model in load('interactive/catalogue.json') if model['topic_key'] == key]
                    for key in ('signed', 'mixed', 'symbols')}
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        methods = literal_eval(re.search(r'\{let Q=(\[.+?\]);', interactive)[1])
        cards = literal_eval(re.search(r'\{let sets=(\[.+?\]);', interactive)[1])
        assert len(methods) == 8 and len(cards) == 4

        def add(key, title, slug, blocks, examples, intro, tier='core'):
            lesson = lessons[active[key]]
            output = []
            for block in blocks:
                if block['kind'] == 'example':
                    output.append(dict(block, index=len(lesson['examples'])))
                    lesson['examples'].append(examples[block['index']])
                else:
                    output.append(block)
            lesson['sections'].append(dict(id=active[key] + '-' + slug, title=title, label=title, minutes=12,
                level='core' if tier == 'core' else 'extension', syllabusTier=tier, intro=intro, blocks=output))

        for row in source:
            key = row['key']
            def split(_, index, body):
                parts = re.split(r'(?<=[.?])\s+(?=[A-Z])', body.strip())
                count = 2 if (key, index) in (('signed', 4), ('symbols', 2)) else 1
                assert len(parts) > count, (key, index, body)
                return ' '.join(parts[:count]) + (' Write the two comparison signs.' if (key, index)==('symbols', 2) else ''), ' '.join(parts[count:])
            markdown = row['markdown'].replace(' Extended: recurring decimal conversion from Chapter 4.', '')
            parsed = numeric_sections(markdown, archive, prefix, '0580-ordering-' + key, chapter, variants[key], split,
                                      kind='orderingLab', markup=equivalent_text)
            section, = parsed['sections']
            examples, intro = parsed['examples'], section['intro']
            signed, same, mixed, extended = [], [], [], []
            for item in section['blocks']:
                if key == 'symbols':
                    signed.append(dict(item, methods=methods) if item.get('lab') == 'method' else item)
                elif key == 'signed':
                    in_same = item.get('lab') == 'decimal' or item.get('figure', {}).get('src', '').endswith('/place-value.svg')
                    in_same |= item['kind'] == 'example' and item['index'] in (1, 2)
                    (same if in_same else signed).append(item)
                elif item['kind'] == 'example':
                    (same if item['index'] < 2 else extended if item['index'] == 4 else mixed).append(item)
                elif item.get('lab') == 'fraction' or item.get('figure', {}).get('src', '').endswith('/fraction-bars.svg'):
                    same.append(item)
                elif item.get('lab') == 'sort':
                    mixed.append(dict(item, cards=cards))
                elif item['kind'] == 'text' and '<strong>Extended link:</strong>' in item['html']:
                    paragraph = item['html'].find('<p><strong>Extended link:</strong>')
                    assert paragraph >= 0
                    mixed.append(dict(item, html=item['html'][:paragraph]))
                    extended.append(dict(item, html=item['html'][paragraph:]))
                else:
                    mixed.append(item)
            if signed:
                add('signed-values', row['title'], key, signed, examples, intro)
            if same:
                add('same-form', 'Align place values' if key == 'signed' else 'Compare fractions', key,
                    same, examples, render('Compare values in the same representation.'))
            if mixed:
                add('mixed-forms', row['title'], key, mixed, examples, intro)
            if extended:
                add('mixed-forms', 'Order recurring values', 'recurring', extended, examples,
                    render('Use exact recurring conversions before deciding the order.'), 'extended')
        for key, uid in active.items():
            check = next(q for q in questions if q['lesson'] == key and q['collection'] == 'short' and q['fields'][0]['type']=='number')
            lessons[uid]['sections'][0]['blocks'].append(dict(kind='check', id=uid + '-check', title='Your turn',
                prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
        diagnostic = [r for r in rows if r['type'] == 'diagnostic']
        lessons[active['signed-values']]['sections'].append(lesson_paper(archive, prefix, '0580-ordering-diagnostic',
            'Prerequisite diagnostic', 12, diagnostic, 'Complete these ten questions before studying the chapter.', 'core', equivalent_text))
        target = lessons[active['mixed-forms']]['sections']
        mixed_ids = set(load('assessments/Mixed_Practice.json')['Core'])
        records = sorted((r for r in rows if r['id'] in mixed_ids and r['id'] not in skipped),
                         key=lambda r: sha256(r['id'].encode()).hexdigest())
        assert all(r['tier']=='Core and Extended' for r in records)
        target.append(lesson_paper(archive, prefix, '0580-ordering-mixed', 'Mixed practice', 25, records,
            'Choose a method before opening the solution.', 'core', equivalent_text))
        target.append(lesson_paper(archive, prefix, '0580-ordering-extended-practice',
            'Recurring comparison practice', 20, extra, 'Use exact conversions and keep equal-value entries.', 'extended', equivalent_text))
        for name, tier in [('A', 'core'), ('B', 'extended')]:
            test = [r for r in rows if r.get('assessment') == name]
            assert len(test) == 10 and sum(r['marks'] for r in test) == 30
            target.append(lesson_paper(archive, prefix, '0580-ordering-test-' + name, 'Chapter Test ' + name, 36, test,
                'Non-calculator. Allow 36 minutes for 30 marks. Show your working.', tier, equivalent_text, True))
    emit(content / 'ordering-stage12g-bank.json', dict(version='1.1.0', questions=questions))
    emit(content / 'ordering-stage12g-study.json', lessons)
    print(json.dumps(dict(sha256=digest, imported=len(questions), extension=len(extra), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def operations_text(text):
    # This source uses the TeX parenthesis delimiters and literal currency dollars.
    return format_text(text.replace('$', 'CURRENCYDOLLAR')).replace('CURRENCYDOLLAR', '&#36;')


def operations_marks(row, markup):
    if not row.get('mark_scheme'):
        return [dict(code='B1', marks=1, description_html=markup(row['correct_answer']))]
    marks = []
    available = set()
    for entry in row['mark_scheme']:
        parts = [entry['id'] + '. ' + entry['criterion']]
        if dep := entry.get('dependent_on'):
            assert dep in available
            parts.append('Depends on ' + dep + '.')
        if entry.get('follow_through'):
            parts.append('Allow the specified follow through from the preceding result.')
        available.add(entry['id'])
        marks.append(dict(code=entry['code'], marks=entry['marks'], description_html=markup(' '.join(parts))))
    assert sum(mark['marks'] for mark in marks) == row['marks']
    return marks


def operations_question(row, key, short_fields=None, markup=operations_text):
    uid = row['id']
    fields = []
    form = row['accepted_answer_formats']['kind']
    if row['type'] == 'mcq':
        assert row['correct_answer'] in row['options']
        options = dict(zip('ABCDE', row['options']))
        answer, = (k for k, value in options.items() if value == row['correct_answer'])
        fields = [dict(key='answer', label='Answer', type='choice', expected=answer,
                       options={k: markup(value) for k, value in options.items()})]
    elif row['type'] == 'short_answer':
        if short_fields is not None:
            fields = short_fields(row)
        elif form == 'exact-number':
            fields = [dict(key='answer', type='number', label='Exact answer',
                           expected=row['correct_answer'].replace('−', '-'), igcse_format={'kind': 'exact-rational'})]
        else:
            converted = {'type':'short-answer', 'accepted_answer_formats':{**row['accepted_answer_formats'],
                         'kind':'simplest-fraction' if form == 'fraction' else form}}
            fields = equivalent_fields({**row, **converted})
    else:
        assert row['type'] == 'exam'
    markings = operations_marks(row, markup)
    parts = {}
    for original, criterion in zip(row.get('mark_scheme') or [{}], markings, strict=True):
        parts.setdefault(original.get('part_id', 'a'), []).append(criterion)
    for part in row.get('parts', []):
        assert sum(m['marks'] for m in parts[part['part_id']]) == part['marks']
    mode = 'Calculator' if row['calculator'] == 'calculator' else 'Non-calculator'
    label = {'mcq':'Concept check', 'short_answer':'Short answer', 'exam':'Written practice'}[row['type']]
    return dict(id=uid, family_uid=uid, lesson=key, title=label + (' · ' + mode if mode == 'Calculator' else ''),
        collection='short' if fields else 'exam', fields=fields, marks=row.get('marks', 1),
        prompt_html=markup(row['question']), hint_html=markup(row['hint']),
        answer_html=markup(row['correct_answer']), solution_html=markup(row['solution']),
        difficulty={'Foundation': 1, 'Core': 2, 'Exam Standard': 3, 'Advanced': 4}[row['difficulty']],
        parts=[dict(label=label, marking_criteria=marks) for label, marks in parts.items()],
        verification=f'Original owner item {uid}. {row["tier"]}. {mode}. {row["ao"]}. '
                     + ', '.join([*row['calculator_papers'], *row['skill_tags']]))


def generate_operations(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'd1fbef88844ecc724f63f2ce2499fe3793f0b11fd439c1f8c73ac0d6dcb3d159'
    slug = 'four-operations'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {l['key']: l['id'] for l in bank['lessons']}
    keys = {'signed_add':'signed', 'signed_mult':'signed', 'fraction_add':'fraction-add-subtract',
            'fraction_mult':'fraction-multiply-divide', 'order':'operation-order'}
    decimal_add = {25, 27, 59, 60, 64, 101, 104}
    assert set(active) == set(keys.values()) | {'decimal-add-subtract', 'decimal-multiply-divide'}
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = load('questions/question_bank.json')
        source = load('theory/lessons.json')
        assert len(rows) == len({r['id'] for r in rows}) == 140
        assert [r['topic_key'] for r in source] == [r['proposed_topic_key'] for r in load('coverage/topic_map.json')]
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        duplicates = {
            45: 'igcse-0580-operations-signed-P2-0',
            51: 'igcse-0580-operations-signed-P3-0',
            52: 'igcse-0580-operations-signed-P5-0',
            60: 'igcse-0580-operations-decimal-add-subtract-P1-0',
            90: 'igcse-0580-operations-operation-order-P3-0',
        }
        for row in rows:
            if row['type'] in ('diagnostic', 'test'):
                continue
            number = int(row['id'][-3:])
            if kept := duplicates.get(number):
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            key = keys[row['topic_key']] if row['topic_key'] != 'decimal' else (
                'decimal-add-subtract' if number in decimal_add else 'decimal-multiply-divide')
            fingerprint = normal(operations_text(row['question']))
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            questions.append(operations_question(row, key))

        lessons = {uid: dict(sections=[], examples=[], extraPractice=[], revision=baseline[uid]['revision'])
                   for uid in active.values()}
        catalogue = load('interactive/catalogue.json')
        executable_reference = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        order_literal = re.search(r'const ORDER=(\[.+?\]);', executable_reference)[1]
        orders = literal_eval(re.sub(r'(?<=\{|,)(name|steps):', r'"\1":', order_literal))
        methods = literal_eval(re.search(r'const CASES=(\[.+?\]);', executable_reference)[1])
        assert len(orders) == 4 and len(methods) == 10
        for order in orders:
            assert all(step[2] in step[1] for step in order['steps'])
            assert all(first[3] == second[0] for first, second in zip(order['steps'], order['steps'][1:]))
        extras = {'decimal':['decimal-scaling.svg'], 'fraction_add':['mixed-number.svg']}

        def teaching(row, key, heading, examples, ideas, visual_names, models):
            uid = active[key]
            lesson = lessons[uid]
            blocks = [dict(kind='text', title='Prerequisite knowledge', html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key', html=operations_text('\n\n'.join(ideas)))]
            if key == 'decimal-add-subtract':
                table = '| Units | Tenths | Hundredths | Thousandths |\n|---|---|---|---|\n| 6 | 3 | 0 | 7 |\n| 2 | 8 | 0 | 0 |'
                blocks.append(dict(kind='text', title='Align the decimal places', html=render(table)))
            for name in visual_names:
                caption = name.removesuffix('.svg').replace('-', ' ').capitalize()
                blocks.append(dict(kind='figure', figure=dict(**public_diagram(archive, prefix, name, slug),
                                                             alt=caption, caption=render(caption))))
            for example in examples:
                blocks.append(dict(kind='example', index=len(lesson['examples']), tryFirst=True))
                lesson['examples'].append(dict(title='Apply the method', question=operations_text(example['question']),
                                               solution=[operations_text(example['solution'])]))
            if key != 'decimal-add-subtract':
                question, answer = row['stop_and_think']
                blocks.append(dict(kind='further', title='Stop and think', html=operations_text(question + '\n\n' + answer)))
            blocks.extend(dict(kind='mistake', html=operations_text(text)) for text in row['common_mistakes']
                          if key != 'decimal-add-subtract' or 'align' in text.lower())
            blocks.extend(dict(kind='tip', html=operations_text(text)) for text in row['exam_tips'])
            for model in models:
                data = {'orders': orders} if model == 'orderlab' else {'methods': methods} if model == 'methodlab' else {}
                blocks.append(dict(kind='operationsLab', id=uid + '-' + model, lab=model, **data))
            check = next(q for q in questions if q['lesson'] == key and q['collection'] == 'short'
                         and q['fields'][0]['type']=='number'
                         and (key != 'signed' or (int(q['id'][-3:]) >= 51) == (row['topic_key'] == 'signed_mult')))
            blocks.append(dict(kind='check', id=uid + '-' + row['topic_key'] + '-check', title='Your turn',
                               prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
            blocks.append(dict(kind='text', title='Summary', html=operations_text(row['summary'])))
            lesson['sections'].append(dict(id=uid + '-' + row['topic_key'], title=heading, label=heading,
                minutes=13, level='core', intro=operations_text('\n\n'.join(row['learning_objectives'])), blocks=blocks))

        for row in source:
            key = row['topic_key']
            models = [m['id'] for m in catalogue if m['topic_key'] == key]
            visuals = [row['visual'], *extras.get(key, [])]
            if key == 'decimal':
                teaching(row, 'decimal-add-subtract', 'Align decimal places', row['worked_examples'][:2], row['key_ideas'][:1], [], [])
                teaching(row, 'decimal-multiply-divide', 'Scale products and quotients', row['worked_examples'][2:], row['key_ideas'][1:], visuals, models)
            else:
                teaching(row, keys[key], row['title'], row['worked_examples'], row['key_ideas'], visuals, models)

        first, last = (lessons[active[key]]['sections'] for key in ('signed', 'operation-order'))
        diagnostics = [r for r in rows if r['type'] == 'diagnostic']
        assert len(diagnostics) == 12
        first.append(lesson_paper(archive, prefix, '0580-operations-diagnostic', 'Prerequisite diagnostic', 14, diagnostics,
            'Complete these twelve short questions before studying the chapter.', 'core', operations_text, mark=operations_marks))
        for name, mode in [('A', 'Non-calculator'), ('B', 'Calculator allowed')]:
            test = [r for r in rows if r.get('assessment') == name]
            assert len(test) == 10 and sum(r['marks'] for r in test) == 30
            last.append(lesson_paper(archive, prefix, '0580-operations-test-' + name, 'Chapter Test ' + name,
                36, test, mode + '. Allow 36 minutes for 30 marks. Show your working.', 'core', operations_text, True, mark=operations_marks))
        mixed_ids = set(load('assessments/Mixed_Practice.json')['question_ids'])
        practice = sorted((r for r in rows if r['id'] in mixed_ids and r['id'] not in skipped),
                          key=lambda r: sha256(r['id'].encode()).hexdigest())
        last.append(lesson_paper(archive, prefix, '0580-operations-mixed', 'Mixed practice', 30, practice,
            'Choose a method before opening the solution.', 'core', operations_text, mark=operations_marks))
    emit(content / (slug + '-stage12g-bank.json'), dict(version='1.1.0', questions=questions))
    emit(content / (slug + '-stage12g-study.json'), lessons)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def indices_record(row):
    parts = [dict(part, part_id=part['label']) for part in row.get('parts', [])]
    remaining = [(part['part_id'], part['marks']) for part in parts]
    labels = [label for label, marks in remaining for _ in range(marks)]
    offset = 0
    marks = []
    for index, criterion in enumerate(row.get('mark_scheme', []), 1):
        label = labels[offset] if labels else 'a'
        assert not labels or all(x == label for x in labels[offset:offset + criterion['marks']])
        wording = criterion['criterion']
        if dep := criterion.get('dependent_on'):
            wording += ' This accuracy mark depends on ' + dep + '.'
        offset += criterion['marks']
        marks.append(dict(code=criterion['code'], marks=criterion['marks'], criterion=wording,
                          id=f'{label}-{index}', part_id=label))
    if marks and row.get('mark_scheme_note'):
        marks[-1]['criterion'] += ' ' + row['mark_scheme_note']
    return dict(row, parts=parts, mark_scheme=marks) if marks else row


def generate_indices(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'c815292cfb4c7306d404599deee81459653c7cc15e2aede4f83046e52788c567'
    slug = 'indices-i'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {l['key']: l['id'] for l in bank['lessons']}
    assert list(active) == ['integer-laws', 'zero-negative', 'mixed-integer', 'fractional-extended']
    with ZipFile(path) as archive:
        name, = [name for name in archive.namelist() if name.endswith('questions/question_bank.json')]
        prefix = name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = [indices_record(r) for r in load('questions/question_bank.json')]
        source = {r['topic_key']:r for r in load('theory/lessons.json')}
        assert len(rows) == len({r['id'] for r in rows}) == 120
        assert list(source) == [r['proposed_topic_key'] for r in load('coverage/topic_map.json')]
        legacy = [*bank['questions'], *json.loads((content / 'powers-roots-v1.json').read_bytes())['questions'],
                  *json.loads((content / 'powers-roots-stage12g-bank.json').read_bytes())['questions']]
        seen = {normal(q['prompt_html']): q['id'] for q in legacy}
        questions, skipped = [], {}
        mixed_ids = {48,49,50,51,52,57,58,59,60,61,62,74,84,85,86,89,90,91,92,93,94}
        duplicates = {35:'ig0580-new-powers-v1-035', 36:'ig0580-new-powers-v1-048',
                      37:'igcse-0580-powers-squares-P5-0', 38:'igcse-0580-powers-mixed-P3-0',
                      73:'igcse-0580-powers-cubes-P2-0'}
        for row in rows:
            if row['type'] in ('diagnostic', 'test'):
                continue
            number, skill = int(row['id'][-3:]), row['topic_key']
            key = ('fractional-extended' if skill=='fractional' else 'mixed-integer' if number in mixed_ids
                   else 'integer-laws' if skill=='laws' else 'zero-negative')
            assert (key=='fractional-extended') == (row['tier']=='Extended only'), row['id']
            fingerprint = normal(operations_text(row['question']))
            if kept := duplicates.get(number, seen.get(fingerprint)):
                assert kept in seen.values()
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row, key)
            if key == 'fractional-extended':
                question['title'] += ' · Extended'
            questions.append(question)

        lessons = {uid: dict(sections=[], examples=[], extraPractice=[], revision=baseline[uid]['revision'])
                   for uid in active.values()}
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        methods = literal_eval(re.search(r'const CASES=(\[.+?\]);', interactive)[1])
        assert len(methods) == 10
        for method in methods:
            method.append(['Take a reciprocal'] if method[1] == 'Take the indicated root first' and method[0].startswith('(25/36)') else [])
        assert {m['id'] for m in load('interactive/catalogue.json')} == {'factor','stairs','cancel','groups','common','reciprocal','fractional','method'}

        def teaching(key, source_key, suffix, title, examples, ideas, diagrams, models):
            uid, row = active[key], source[source_key]
            lesson = lessons[uid]
            extended = key == 'fractional-extended'
            blocks = [dict(kind='text', title='Prerequisite knowledge', html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key', html=operations_text('\n\n'.join(ideas)))]
            for name in diagrams:
                caption = name.removesuffix('.svg').replace('-', ' ').capitalize()
                blocks.append(dict(kind='figure', figure=dict(**public_diagram(archive, prefix, name, slug),
                                                             alt=caption, caption=render(caption))))
            for example in examples:
                blocks.append(dict(kind='example', index=len(lesson['examples']), tryFirst=True))
                lesson['examples'].append(dict(title='Apply the index rule', question=operations_text(example['question']),
                                               solution=[operations_text(example['solution'])]))
            prompt, feedback = row['stop_and_think']
            blocks.append(dict(kind='further', title='Stop and think', html=operations_text(prompt + '\n\n' + feedback)))
            blocks.extend(dict(kind='mistake', html=operations_text(t)) for t in row['common_mistakes'])
            blocks.extend(dict(kind='tip', html=operations_text(t)) for t in row['exam_tips'])
            for model in models:
                metadata = {'methodCases': [m for m in methods if (m[3]=='Extended') == extended]} if model=='method' else {}
                blocks.append(dict(kind='indicesLab', id=uid + '-' + model, lab=model, **metadata))
            blocks.append(dict(kind='text', title='Summary', html=operations_text(row['summary'])))
            lesson['sections'].append(dict(id=uid + '-' + suffix, title=title, label=title, minutes=13,
                level='extension' if extended else 'core', syllabusTier='extended' if extended else 'core',
                intro=operations_text('\n\n'.join(row['learning_objectives'])), blocks=blocks))

        laws, negative, positive, fraction = (source[k] for k in ('laws','negative','positive_zero','fractional'))
        teaching('integer-laws','laws','rules','Combine powers of the same base',laws['worked_examples'][:3],laws['key_ideas'][:2],
                 [laws['visual'],'power-grid.svg'], ['cancel','groups'])
        teaching('zero-negative','positive_zero','zero','Positive and zero indices',positive['worked_examples'],positive['key_ideas'],
                 [positive['visual']], ['factor','stairs'])
        teaching('zero-negative','negative','reciprocal','Negative integer indices',negative['worked_examples'][:3],negative['key_ideas'],
                 [negative['visual'],'reciprocal-sign.svg'], ['reciprocal'])
        teaching('mixed-integer','laws','common','Rewrite a common base',laws['worked_examples'][3:] + negative['worked_examples'][3:],
                 laws['key_ideas'][2:], ['common-base.svg'], ['common','method'])
        teaching('fractional-extended','fractional','roots','Fractional indices',fraction['worked_examples'],fraction['key_ideas'],
                 [fraction['visual']], ['fractional','method'])
        for key, uid in active.items():
            check = next(q for q in questions if q['lesson'] == key and q['collection']=='short' and q['fields'][0]['type']=='number')
            lessons[uid]['sections'][0]['blocks'].append(dict(kind='check', id=uid + '-check', title='Your turn',
                prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
        first = lessons[active['zero-negative']]['sections']
        first.append(lesson_paper(archive,prefix,'0580-indices-diagnostic','Prerequisite diagnostic',12,
            [r for r in rows if r['type']=='diagnostic'],'Complete these ten questions before studying the chapter.',
            'core', operations_text, mark=operations_marks))
        practice_ids = set(load('assessments/Mixed_Practice.json')['ids'])
        for name, tier, key in [('A','core','mixed-integer'), ('B','extended','fractional-extended')]:
            test = [r for r in rows if r.get('assessment')==name]
            assert len(test) == 10 and sum(r['marks'] for r in test)==30
            allowed = name == 'B'
            assert all(r.get('assessment_calculator_allowed', False) == allowed for r in test)
            mode = 'Calculator allowed. Try efficient methods on the non-calculator-style examples.' if allowed else 'Non-calculator.'
            target = lessons[active[key]]['sections']
            target.append(lesson_paper(archive,prefix,'0580-indices-test-'+name,'Chapter Test '+name,40,test,
                mode + ' Allow 40 minutes for 30 marks. Show your working.',tier,operations_text,True,mark=operations_marks))
            mixed = sorted((r for r in rows if r['id'] in practice_ids and r['id'] not in skipped
                           and (r['tier']=='Extended only')==allowed), key=lambda r: sha256(r['id'].encode()).hexdigest())
            target.append(lesson_paper(archive,prefix,'0580-indices-mixed-'+tier,
                'Mixed practice' if name=='A' else 'Extended mixed practice',25,mixed,
                'Choose a method before opening the worked solution.',tier,operations_text,mark=operations_marks))
    emit(content / (slug + '-stage12g-bank.json'), dict(version='1.1.0', questions=questions))
    emit(content / (slug + '-stage12g-study.json'), lessons)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def paper_numbers(row):
    papers = [int(label.removeprefix('Paper ')) for label in row['calculator_papers']]
    assert papers and len(papers) == len(set(papers)) and all(1 <= p <= 4 for p in papers)
    return papers


def standard_fields(row):
    kind = row['accepted_answer_formats']['kind']
    expected = row['correct_answer'].replace('−', '-')
    label = 'Exact answer'
    if kind == 'manual':
        return []
    if kind == 'standard-form':
        a, n = re.fullmatch(r'(\d+(?:\.\d+)?)\s*×\s*10\^(-?\d+)', expected).groups()
        assert 1 <= Decimal(a) < 10
        expected, label = format(Decimal(a).scaleb(int(n)), 'f'), 'Standard form, for example 3.5 × 10^-4'
    elif kind == 'ordinary':
        kind, label = 'ordinary-decimal', 'Ordinary number'
        expected = expected.replace(' ', '')
    else:
        assert kind == 'exact-number'
        kind = 'exact-rational'
    return [dict(key='answer', type='number', label=label, expected=expected, igcse_format={'kind': kind})]


def standard_record(row):
    return dict(row, mark_scheme=[dict(m, id=m['mark_id']) for m in row.get('mark_scheme', [])])


def generate_standard_form(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'fdf7f96b04790bdf8c53153f782a628b483f9be5a8e0d4fba4271e1144bc18cc'
    slug = 'standard-form'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {lesson['key']: lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['large-numbers', 'small-numbers', 'multiply-divide', 'add-subtract']
    small = {11,14,15,17,19,20,39,40,41,45,46,47,48,50,51,52,54,57,58,78,79,89}
    with ZipFile(path) as archive:
        bank_name, = [n for n in archive.namelist() if n.endswith('questions/question_bank.json')]
        prefix = bank_name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = [standard_record(r) for r in load('questions/question_bank.json')]
        source = {r['topic_key']:r for r in load('theory/lessons.json')}
        assert len(rows) == len({r['id'] for r in rows}) == 120
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for row in rows:
            if row['type'] in ('diagnostic', 'test'):
                continue
            skill = row['topic_key']
            key = {'multiply_divide':'multiply-divide', 'add_subtract':'add-subtract'}.get(skill)
            if key is None:
                key = 'small-numbers' if int(row['id'][-3:]) in small else 'large-numbers'
            fingerprint = normal(operations_text(row['question']))
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row, key, short_fields=standard_fields)
            question['paper_numbers'] = paper_numbers(row)
            if row['tier'] == 'Extended only':
                question['title'] += ' · Extended'
            questions.append(question)
        lessons = {uid: dict(sections=[], examples=[], extraPractice=[], revision=baseline[uid]['revision'])
                   for uid in active.values()}
        revision = archive.read(prefix + 'theory/Revision_Sheet.md').decode('utf-8').split('\n\n', 1)[1]
        for lesson in lessons.values():
            lesson['revision']['body'] = operations_text(revision)
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        samples = literal_eval(re.search(r'const samples=(\[.+?\]);', interactive)[1])
        methods = literal_eval(re.search(r'const methodCases=(\[.+?\]);', interactive)[1])
        assert len(samples) == len(methods) == 8
        assert {m['id'] for m in load('interactive/catalogue.json')} == {
            'shuttle','convert','balance','compare','product','power','align','method'}

        def teaching(key, skills, section, title, examples, diagrams, models, papers=None):
            uid = active[key]
            lesson, topic = lessons[uid], source[skills[0]]
            extended = section == 'root'
            blocks = []
            if not extended:
                blocks.extend([
                    dict(kind='text', title='Prerequisite knowledge', html=operations_text(topic['prerequisite_knowledge'])),
                    dict(kind='key', html=operations_text('\n\n'.join(
                        idea for skill in skills for idea in source[skill]['key_ideas'] if 'extended' not in idea.lower())))])
            for name in diagrams:
                caption = name.removesuffix('.svg').replace('-', ' ').capitalize()
                target = 'place-value-stage12g.svg' if name == 'place-value.svg' else name
                blocks.append(dict(kind='figure', figure=dict(**public_diagram(archive, prefix, name, slug, target),
                    alt=caption, caption=render(caption))))
            for example in examples:
                blocks.append(dict(kind='example', index=len(lesson['examples']), tryFirst=True))
                lesson['examples'].append(dict(title='Worked example', question=operations_text(example['question']),
                    solution=[operations_text(example['solution'])]))
            if not extended:
                prompt, feedback = topic['stop_and_think']
                blocks.append(dict(kind='further', title='Stop and think', html=operations_text(prompt + '\n\n' + feedback)))
                blocks.extend(dict(kind='mistake', html=operations_text(t)) for t in topic['common_mistakes'])
                blocks.extend(dict(kind='tip', html=operations_text(t)) for t in topic['exam_tips'])
            for model in models:
                metadata = {'cases': samples} if model == 'convert' else {'methods': methods} if model == 'method' else {}
                blocks.append(dict(kind='standardFormLab', id=uid + '-' + model, lab=model, **metadata))
            blocks.append(dict(kind='text', title='Summary', html=operations_text(
                'Rewrite the power of ten using an exponent divisible by the root index.' if extended else topic['summary'])))
            lesson['sections'].append(dict(id=uid + '-' + section, title=title, label=title, minutes=13,
                level='extension' if extended else 'core', syllabusTier='extended' if extended else 'core',
                intro=operations_text('Apply the square or cube root to both factors.' if extended else
                    '\n\n'.join(topic['learning_objectives'])),
                blocks=blocks, **({'paperNumbers':papers} if papers else {})))

        conversion, compare, product, align = (source[k]['worked_examples'] for k in
            ('conversion','normalize_compare','multiply_divide','add_subtract'))
        teaching('large-numbers',['conversion','normalize_compare'],'positive','Whole numbers and non-negative powers',
            [conversion[0],conversion[2],compare[0],compare[3]], ['place-value.svg','normalise.svg'], ['shuttle','convert'])
        teaching('small-numbers',['normalize_compare','conversion'],'negative','Small numbers and comparisons',
            [conversion[1],conversion[3],compare[1],compare[2]], ['magnitude.svg'], ['balance','compare'])
        teaching('multiply-divide',['multiply_divide'],'products','Products, quotients and powers',
            product[:3], ['multiply.svg'], ['product','power'], [2,3,4])
        teaching('multiply-divide',['multiply_divide'],'root','Square and cube roots · Extended',
            product[3:], ['root.svg'], ['root'], [2,4])
        teaching('add-subtract',['add_subtract'],'sums','Align powers and calculate',
            align, ['alignment.svg','cancellation.svg'], ['align','method'], [2,3,4])
        for key, uid in active.items():
            check = next(q for q in questions if q['lesson'] == key and q['fields'] and q['fields'][0]['type']=='number')
            lessons[uid]['sections'][0]['blocks'].append(dict(kind='check', id=uid+'-check', title='Your turn',
                prompt=check['prompt_html'], fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
        lessons[active['large-numbers']]['sections'].append(lesson_paper(archive,prefix,'0580-standard-diagnostic',
            'Prerequisite diagnostic',12,[r for r in rows if r['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        target = lessons[active['add-subtract']]['sections']
        for name, paper, tier, direction in [('A',3,'core','Calculator allowed.'), ('B',2,'extended','Non-calculator.')]:
            test = [r for r in rows if r.get('assessment') == name]
            assert len(test) == 10 and sum(r['marks'] for r in test) == 30
            assert all(paper_numbers(r)==[paper] for r in test)
            section = lesson_paper(archive,prefix,'0580-standard-test-'+name,
                f'Chapter Test {name} · Paper {paper}',40,test,
                direction + ' Allow 40 minutes for 30 marks. Show your working.',tier,operations_text,True,mark=operations_marks)
            target.append(dict(section,paperNumbers=[paper]))
        mixed_ids = load('assessments/Mixed_Practice.json')['question_ids']
        mixed = sorted((r for r in rows if r['id'] in mixed_ids and r['id'] not in skipped),
                       key=lambda r: sha256(r['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-standard-mixed','Mixed practice',28,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        for item, row in zip(section['blocks'][0]['questions'],mixed,strict=True):
            item['paperNumbers'] = paper_numbers(row)
        target.append(section)
    emit(content / (slug + '-stage12g-bank.json'), dict(version='1.1.0', questions=questions))
    emit(content / (slug + '-stage12g-study.json'), lessons)
    print(json.dumps(dict(sha256=digest, imported=len(questions), skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def estimation_fields(row):
    spec = row['accepted_answer_formats']
    kind, expected = spec['kind'], spec['canonical'].replace('−', '-').replace(' ', '')
    if kind == 'dp':
        descriptor = {'kind':'decimal-form','places':spec['digits']}
        label = f"Answer to {spec['digits']} d.p."
    elif kind == 'sf':
        descriptor = {'kind':'significant-figures','figures':spec['digits']}
        label = f"Answer to {spec['digits']} s.f."
    else:
        assert kind == 'exact-number'
        descriptor, label = {'kind':'exact-rational'}, 'Exact answer'
    return [dict(key='answer', label=label, type='number', expected=expected, igcse_format=descriptor)]


def estimation_record(row):
    marks = []
    for i, m in enumerate(row.get('mark_scheme', []), 1):
        dep = m.get('dependent_on')
        assert dep is None or 1 <= dep < i
        marks.append(dict(m, id=f'm{i}', **({'dependent_on':f'm{dep}'} if dep else {})))
    return dict(row, mark_scheme=marks)


def generate_estimation(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '954e1eb790ed451998af56bd92b04e5877c0eeb6a43a8924b6f91fcc0d034782'
    slug = 'estimation'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {l['key']: l['id'] for l in bank['lessons']}
    mapping = dict(decimal_places='rounding-places', significant_figures='significant-figures',
                   estimation='estimate-calculations', context='appropriate-accuracy')
    assert list(active) == list(mapping.values())
    with ZipFile(path) as archive:
        bank_name, = [n for n in archive.namelist() if n.endswith('questions/question_bank.json')]
        prefix = bank_name.removesuffix('questions/question_bank.json')
        load = lambda name: json.loads(archive.read(prefix + name))
        rows = [estimation_record(r) for r in load('questions/question_bank.json')]
        assert len(rows) == len({r['id'] for r in rows}) == 120
        seen = {normal(q['prompt_html']): q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for row in rows:
            if row['type'] in ('diagnostic', 'test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            if fingerprint in seen:
                skipped[row['id']] = seen[fingerprint]
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row, mapping[row['topic_key']], short_fields=estimation_fields)
            question['paper_numbers'] = paper_numbers(row)
            questions.append(question)

        titles = {'line','dp','sf','carry','estimate','direction','context','reasonable','method'}
        models = load('interactive/catalogue.json')
        assert {m['id'] for m in models} == titles
        interactive = archive.read(prefix + 'interactive/ui.js').decode('utf-8')
        cases = {}
        for lab, identifier in [('estimate','EX'),('direction','ERR'),('reasonable','REAS'),('method','METHODS')]:
            raw = re.search(r'const ' + identifier + r'=(.+?);\n', interactive)[1]
            if lab == 'estimate':
                raw = raw.replace('{v:',"{'v':").replace(',op:',",'op':")
                cases[lab] = [[*r['v'], r['op']] for r in literal_eval(raw)]
            else:
                cases[lab] = literal_eval(raw)
        for lab in ('dp','sf','carry'):
            cases[lab] = literal_eval(re.search(r"'" + lab + r"-x','Value',choices\((\[.+?\])\)", interactive)[1])
        revision = archive.read(prefix + 'theory/Revision_Sheet.md').decode('utf-8').split('\n\n', 1)[1]
        extra_figures = {'significant_figures':['carry.svg'], 'estimation':['direction.svg','cancellation.svg']}
        lessons = {}
        for row in load('theory/lessons.json'):
            skill, title = row['topic_key'], row['title']
            key, uid = mapping[skill], active[mapping[skill]]
            examples = [dict(title=f'Worked example {i}', question=operations_text(e['question']),
                             solution=[operations_text(e['solution'])]) for i, e in enumerate(row['worked_examples'], 1)]
            blocks = [dict(kind='text', title='Prerequisite knowledge', html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            for name in [row['visual'], *extra_figures.get(skill, [])]:
                caption = name.removesuffix('.svg').replace('-', ' ').capitalize()
                blocks.append(dict(kind='figure', figure=dict(**public_diagram(archive,prefix,name,slug),
                    alt=caption, caption=render(caption))))
            blocks.extend(dict(kind='example',index=i,tryFirst=True) for i in range(len(examples)))
            prompt, feedback = row['stop_and_think']
            blocks.append(dict(kind='further',title='Stop and think',html=operations_text(prompt+'\n\n'+feedback)))
            blocks.extend(dict(kind='mistake',html=operations_text(t)) for t in row['common_mistakes'])
            blocks.extend(dict(kind='tip',html=operations_text(t)) for t in row['exam_tips'])
            for m in models:
                if m['topic_key']==skill:
                    lab = m['id']
                    blocks.append(dict(kind='estimationLab',id=uid+'-'+lab,lab=lab,
                                       **({lab+'Cases': cases[lab]} if lab in cases else {})))
            check = next(q for q in questions if q['lesson']==key and q['fields'] and q['fields'][0]['type']=='number')
            blocks.append(dict(kind='check',id=uid+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            practice, answer = row['your_turn']
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice+'\n\n'+answer)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            section = dict(id=uid+'-owner',title=title,label=title,minutes=16,level='core',syllabusTier='core',
                            intro=operations_text('\n\n'.join(row['learning_objectives'])),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],
                                revision=dict(baseline[uid]['revision'],body=operations_text(revision)))
        first = lessons[active['rounding-places']]['sections']
        first.append(lesson_paper(archive,prefix,'0580-estimation-diagnostic','Prerequisite diagnostic',12,
            [r for r in rows if r['type']=='diagnostic'],'Complete these ten questions before studying the chapter.',
            'core',operations_text,mark=operations_marks))
        target = lessons[active['appropriate-accuracy']]['sections']
        for name, papers, mode in [('A',[1,2],'Non-calculator.'),('B',[3,4],'Calculator allowed.')]:
            test = [r for r in rows if r.get('assessment')==name]
            assert len(test)==10 and sum(r['marks'] for r in test)==30
            assert all(paper_numbers(r)==papers for r in test)
            section = lesson_paper(archive,prefix,'0580-estimation-test-'+name,f'Chapter Test {name}',40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.','core',operations_text,True,mark=operations_marks)
            target.append(dict(section,paperNumbers=papers))
        mixed_ids = set(load('assessments/Mixed_Practice.json'))
        mixed = sorted((r for r in rows if r['id'] in mixed_ids and r['id'] not in skipped),
                       key=lambda r: sha256(r['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-estimation-mixed','Mixed practice',28,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        for item, row in zip(section['blocks'][0]['questions'],mixed,strict=True):
            item['paperNumbers'] = paper_numbers(row)
        target.append(section)
    emit(content / (slug + '-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content / (slug + '-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def accuracy_fields(row):
    spec = row['accepted_answer_formats']
    kind = spec['kind']
    if kind == 'manual':
        return []
    expected = spec['canonical'].replace('−', '-')
    if kind == 'interval':
        lower, variable, upper = re.fullmatch(r'(.+?)\s*≤\s*([a-z])\s*<\s*(.+)', expected).groups()
        return [dict(key='interval', label=f'Error interval for values of {variable}', type='set',
                     variables=[variable], expected=f'[{lower},{upper})')]
    if kind == 'ordered-values':
        expected = json.dumps([value.strip() for value in expected.split(';')])
        label = 'Lower; upper'
    else:
        assert kind == 'exact-number'
        kind, label = 'exact-rational', 'Exact answer'
    return [dict(key='answer', label=label, type='number', expected=expected, igcse_format={'kind':kind})]


def generate_limits(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a'
    slug = 'limits-of-accuracy'
    bank = json.loads((content / (slug + '-v1.json')).read_bytes())
    baseline = json.loads((content / (slug + '-study.json')).read_bytes())
    active = {l['key']:l['id'] for l in bank['lessons']}
    mapping = dict(rounding_unit='single-measurements',error_intervals='error-intervals',
                   sum_product='sums-products',quotient='quotients-decisions')
    assert list(active) == list(mapping.values())
    with ZipFile(path) as archive:
        prefix = '0580_Chapter10_Limits_of_Accuracy/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [estimation_record(r) for r in load('questions/question_bank.json')]
        assert len(rows) == len({r['id'] for r in rows}) == 120
        assert {r['proposed_title'] for r in load('coverage/topic_map.json')} == {
            l['title'] for l in load('theory/lessons.json')}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = seen.get(fingerprint)
            if row['id'].endswith('-100'):
                # Both fit questions use an exact opening equal to the same upper-bound offset.
                kept = row['id'].removesuffix('100')+'088'
                assert kept in seen.values()
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            extended = row['tier'] == 'Extended only'
            key = mapping[row['topic_key']]
            if key == 'quotients-decisions' and not extended:
                key = 'error-intervals'
            assert extended == (key in ('sums-products','quotients-decisions')), row['id']
            question = operations_question(row, key, short_fields=accuracy_fields)
            question['paper_numbers'] = paper_numbers(row)
            if extended:
                question['title'] += ' · Extended'
            questions.append(question)

        catalogue = {m['id']:m for m in load('interactive/catalogue.json')}
        assert set(catalogue) == {'rounding-window','precision-ladder','endpoint','endpoint-ops','rect-bounds','quotient','fit','method'}
        methods = archive.read(prefix+'interactive/models.js').decode('utf-8')
        methods = literal_eval(re.search(r"choice\('method','Choose the Method','Core and Extended',(\[.+?\])\)\],",methods)[1])
        revision = archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8').split('\n\n',1)[1]
        labs = {'rounding_unit':['rounding-window','precision-ladder'], 'error_intervals':['endpoint','method'],
                'sum_product':['endpoint-ops','rect-bounds'], 'quotient':['quotient','fit']}
        source = {l['topic_key']:l for l in load('theory/lessons.json')}
        lessons = {}
        for skill, row in source.items():
            key, uid = mapping[skill], active[mapping[skill]]
            extended = skill in ('sum_product','quotient')
            examples = [example for example in row['worked_examples'] if not example['question'].startswith('Core:')]
            if skill == 'error_intervals':
                examples += [example for example in source['quotient']['worked_examples'] if example['question'].startswith('Core:')]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figure = public_diagram(archive,prefix,row['visual'],slug)
            blocks.append(dict(kind='figure',figure=dict(**figure,alt=row['title'],caption=render(row['title']))))
            blocks.extend(dict(kind='example',index=i,tryFirst=True) for i in range(len(examples)))
            check = next(q for q in questions if q['lesson']==key and q['fields'] and q['fields'][0]['type']!='choice')
            blocks.append(dict(kind='check',id=uid+'-bounds-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            prompt, feedback = row['stop_and_think']
            blocks.append(dict(kind='further',title='Stop and think',html=operations_text(prompt+'\n\n'+feedback)))
            for model in labs[skill]:
                controls = catalogue[model]['controls']
                blocks.append(dict(kind='limitsLab',id=uid+'-'+model,lab=model,controls=controls,
                    **({'methods':methods} if model=='method' else {})))
            blocks.extend(dict(kind='mistake',html=operations_text(t)) for t in row['common_mistakes'])
            blocks.extend(dict(kind='tip',html=operations_text(t)) for t in row['exam_tips'])
            practice, answer = row['your_turn']
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice+'\n\n'+answer)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            section = dict(id=uid+'-owner',title=row['title'],label=row['title'],minutes=16,
                level='extension' if extended else 'core', syllabusTier='extended' if extended else 'core',
                intro=operations_text('\n\n'.join(row['learning_objectives'])),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=[dict(title=f'Worked example {i}',question=operations_text(e['question']),
                solution=[operations_text(e['solution'])]) for i,e in enumerate(examples,1)],
                extraPractice=[],revision=dict(baseline[uid]['revision'],body=operations_text(revision)))
        lessons[active['single-measurements']]['sections'].append(lesson_paper(archive,prefix,'0580-bounds-diagnostic',
            'Prerequisite diagnostic',12,[r for r in rows if r['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        mixed_ids = set(load('assessments/Mixed_Practice.json')['question_ids'])
        for name,papers,tier,key,mode in [
            ('A',[1,2],'core','error-intervals','Core non-calculator.'),
            ('B',[4],'extended','quotients-decisions','Extended, calculator allowed.'),
        ]:
            test = [r for r in rows if r.get('assessment')==name]
            assert len(test)==10 and sum(r['marks'] for r in test)==30
            assert all(paper_numbers(r)==papers for r in test)
            target = lessons[active[key]]['sections']
            section = lesson_paper(archive,prefix,'0580-bounds-test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.',tier,operations_text,True,mark=operations_marks)
            target.append(dict(section,paperNumbers=papers))
            mixed = sorted((r for r in rows if r['id'] in mixed_ids and r['id'] not in skipped
                            and (r['tier']=='Extended only')==(tier=='extended')),key=lambda r:sha256(r['id'].encode()).hexdigest())
            section = lesson_paper(archive,prefix,'0580-bounds-mixed-'+tier,
                'Extended mixed practice' if tier=='extended' else 'Mixed practice',25,mixed,
                'Choose a method before opening the worked solution.',tier,operations_text,mark=operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],mixed,strict=True):
                item['paperNumbers'] = paper_numbers(row)
            target.append(section)
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def ratio_fields(row):
    if row['accepted_answer_formats']['kind'] == 'ratio':
        answer = row['accepted_answer_formats']['canonical']
        assert re.fullmatch(r'\d+(?::\d+){1,2}', answer), answer
        return [dict(key='answer', label='Simplest ratio (use colons)', type='number', expected=answer,
                     igcse_format={'kind':'integer-ratio'})]
    fields = accuracy_fields(row)
    if row['accepted_answer_formats']['kind'] == 'ordered-values':
        fields[0]['label'] = 'Shares in order (separate with semicolons)'
    return fields


def generate_ratio(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a'
    slug = 'ratio-proportion'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert tuple(active) == ('simplifying','sharing','scale','best-value')
    best_value_items = {31,32,42,52,56,70,86,100,114}
    duplicates = {36:80, 50:80, 64:80, 94:80, 60:90, 74:90}

    def question_lesson(row, number):
        if number in best_value_items:
            assert row['topic_key'] == 'scale_value'
            return 'best-value'
        if number in {57,58,71}:
            return 'simplifying'
        return {'ratio_language':'simplifying', 'sharing':'sharing',
                'proportional_reasoning':'scale', 'scale_value':'scale'}[row['topic_key']]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter11_Ratio_and_Proportion/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [estimation_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        by_number = {int(row['id'][-3:]):row for row in rows}
        for old, replacement in duplicates.items():
            assert by_number[old]['topic_key'] == by_number[replacement]['topic_key']
            assert by_number[old]['correct_answer'].split('; ')[-1] == by_number[replacement]['correct_answer'].split('; ')[-1]
        source = {row['topic_key']:row for row in load('theory/lessons.json')}
        assert list(source) == [row['topic_key'] for row in load('coverage/topic_map.json')]
        catalogue = {model['title']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue) == {name for row in source.values() for name in row['interactive_models']}
        source_js = archive.read(prefix+'interactive/models.js').decode('utf-8')
        methods = literal_eval(re.findall(r"choice\('method','Choose the Method','Core and Extended',(\[.+?\])\)\],",source_js)[1])
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for number,row in by_number.items():
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = by_number[duplicates[number]]['id'] if number in duplicates else seen.get(fingerprint)
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            if number in (41,69):
                row['question'] += ' Give an exact value.'
            question = operations_question(row, question_lesson(row,number), short_fields=ratio_fields)
            question['paper_numbers'] = paper_numbers(row)
            questions.append(question)
        assert all(kept in seen.values() for kept in skipped.values())

        revision = archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8').split('\n\n',1)[1]
        lessons = {uid:dict(sections=[], examples=[], extraPractice=[],
                           revision=dict(baseline[uid]['revision'],body=operations_text(revision))) for uid in active.values()}
        scale_value = source['scale_value']
        map_practice, value_practice = scale_value['your_turn'][0].split(' Compare ',1)
        map_answer, value_answer = scale_value['your_turn'][1].split('; ',1)
        map_summary, value_summary = scale_value['summary'].split('; ',1)
        scale = dict(scale_value, title='Map scales', visual='scale_value.svg',
                     learning_objectives=scale_value['learning_objectives'][:2], key_ideas=scale_value['key_ideas'][:2],
                     worked_examples=scale_value['worked_examples'][:3], stop_and_think=None,
                     your_turn=(map_practice,map_answer), common_mistakes=scale_value['common_mistakes'][:2],
                     summary=map_summary+'.', interactive_models=scale_value['interactive_models'][:1])
        value = dict(scale_value, title='Comparing best value', visual='model_value.svg',
                     learning_objectives=['Compare value using equal quantities.'], key_ideas=scale_value['key_ideas'][2:],
                     worked_examples=scale_value['worked_examples'][3:], your_turn=('Compare '+value_practice,value_answer),
                     common_mistakes=scale_value['common_mistakes'][2:], summary=value_summary.capitalize(),
                     interactive_models=scale_value['interactive_models'][1:])
        sections = [('simplifying','language',source['ratio_language'],57), ('sharing','share',source['sharing'],47),
                    ('scale','reasoning',source['proportional_reasoning'],39), ('scale','map',scale,54),
                    ('best-value','unit-price',value,31)]
        by_id = {question['id']:question for question in questions}
        for key,handle,row,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+handle
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figure = public_diagram(archive,prefix,row['visual'],slug)
            blocks.append(dict(kind='figure',figure=dict(**figure,alt=row['title'],caption=render(row['title']))))
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=operations_text(item['question']),
                                               solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            check = by_id[by_number[check_number]['id']]
            assert check['lesson'] == key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']))
            if row['stop_and_think']:
                prompt, feedback = row['stop_and_think']
                blocks.append(dict(kind='further',title='Stop and think',html=operations_text(prompt+'\n\n'+feedback)))
            for name in row['interactive_models']:
                model = catalogue[name]
                blocks.append(dict(kind='ratioLab',id=section_id+'-'+model['id'],lab=model['id'],title=name,
                                   controls=model['controls'], **({'methods':methods} if model['id']=='method' else {})))
            blocks.extend(dict(kind='mistake',html=operations_text(text)) for text in row['common_mistakes'])
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tips'])))
            practice, answer = row['your_turn']
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice+'\n\n'+answer)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                syllabusTier='core',intro=operations_text('\n\n'.join(row['learning_objectives'])),blocks=blocks))

        lessons[active['simplifying']]['sections'].append(lesson_paper(archive,prefix,'0580-ratio-diagnostic',
            'Prerequisite diagnostic',12,[row for row in rows if row['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        for name,papers,key,mode in [('A',[1,2],'sharing','Non-calculator.'), ('B',[3,4],'best-value','Calculator allowed.')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper_numbers(row)==papers for row in test)
            section = lesson_paper(archive,prefix,'0580-ratio-test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.','core',operations_text,True,mark=operations_marks)
            lessons[active[key]]['sections'].append(dict(section,paperNumbers=papers))
        mixed_ids = load('assessments/Mixed_Practice.json')['question_ids']
        replacements = {skipped.get(uid,uid) for uid in mixed_ids}
        mixed = sorted((row for row in rows if row['id'] in replacements),key=lambda row:sha256(row['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-ratio-mixed','Mixed practice',25,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        for item,row in zip(section['blocks'][0]['questions'],mixed,strict=True):
            item['paperNumbers'] = paper_numbers(row)
        lessons[active['best-value']]['sections'].insert(1,section)
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def generate_rates(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a'
    slug = 'rates'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    mapping = dict(unit_rate='pay-exchange', flow_fuel='flow-fuel', compound_measures='compound-measures',
                   speed='speed-units', average_speed='average-journeys')
    assert list(active) == list(mapping.values())
    checks = dict(unit_rate=39, flow_fuel=44, compound_measures=45, speed=50, average_speed=36)
    duplicates = {42:80, 74:80, 96:80, 69:53}

    with ZipFile(path) as archive:
        prefix = '0580_Chapter12_Rates/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [estimation_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        by_number = {int(row['id'][-3:]):row for row in rows}
        for duplicate, kept in duplicates.items():
            assert by_number[duplicate]['topic_key'] == by_number[kept]['topic_key']
            assert by_number[duplicate]['correct_answer'] == by_number[kept]['correct_answer']
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for number,row in by_number.items():
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = by_number[duplicates[number]]['id'] if number in duplicates else seen.get(fingerprint)
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row,mapping[row['topic_key']],short_fields=accuracy_fields)
            question['paper_numbers'] = paper_numbers(row)
            questions.append(question)
        assert all(kept in seen.values() for kept in skipped.values())

        source = load('theory/lessons.json')
        assert list(mapping) == [row['topic_key'] for row in source] == [row['topic_key'] for row in load('coverage/topic_map.json')]
        catalogue = {model['title']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue) == {name for row in source for name in row['interactive_models']}
        source_js = archive.read(prefix+'interactive/models.js').decode('utf-8')
        methods = literal_eval(re.findall(r"choice\('method','Choose the Method','Core and Extended',(\[.+?\])\)\]",source_js)[2])
        revision = archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8').split('\n\n',1)[1]
        by_id = {question['id']:question for question in questions}
        lessons = {}
        for row in source:
            skill = row['topic_key']
            key, uid = mapping[skill], active[mapping[skill]]
            section_id = uid+'-rates'
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisite_knowledge'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figure = public_diagram(archive,prefix,row['visual'],slug)
            blocks.append(dict(kind='figure',figure=dict(**figure,alt=row['title'],caption=render(row['title']))))
            examples = []
            for index,item in enumerate(row['worked_examples']):
                examples.append(dict(title=f'Worked example {index+1}',question=operations_text(item['question']),
                                     solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            check = by_id[by_number[checks[skill]]['id']]
            assert check['lesson'] == key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            prompt, feedback = row['stop_and_think']
            blocks.append(dict(kind='further',title='Stop and think',html=operations_text(prompt+'\n\n'+feedback)))
            for name in row['interactive_models']:
                model = catalogue[name]
                blocks.append(dict(kind='ratesLab',id=section_id+'-'+model['id'],lab=model['id'],title=name,
                                   controls=model['controls'], **({'methods':methods} if model['id']=='method' else {})))
            blocks.extend(dict(kind='mistake',html=operations_text(message)) for message in row['common_mistakes'])
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tips'])))
            practice, answer = row['your_turn']
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice+'\n\n'+answer)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            section = dict(id=section_id,title=row['title'],label=row['title'],minutes=16,level='core',syllabusTier='core',
                           intro=operations_text('\n\n'.join(row['learning_objectives'])),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],
                                revision=dict(baseline[uid]['revision'],body=operations_text(revision)))

        lessons[active['pay-exchange']]['sections'].append(lesson_paper(archive,prefix,'0580-rates-diagnostic',
            'Prerequisite diagnostic',12,[row for row in rows if row['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        final_sections = lessons[active['average-journeys']]['sections']
        for name,papers,mode in [('A',[1,2],'Non-calculator.'), ('B',[3,4],'Calculator allowed.')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper_numbers(row)==papers for row in test)
            section = lesson_paper(archive,prefix,'0580-rates-test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.','core',operations_text,True,mark=operations_marks)
            final_sections.append(dict(section,paperNumbers=papers))
        mixed_ids = {skipped.get(uid,uid) for uid in load('assessments/Mixed_Practice.json')['question_ids']}
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-rates-mixed','Mixed practice',25,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        for item,row in zip(section['blocks'][0]['questions'],mixed,strict=True):
            item['paperNumbers'] = paper_numbers(row)
        final_sections.append(section)
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def number_assessment_record(row):
    record = estimation_record(row)
    if not row.get('parts'):
        return record
    marks = iter(record['mark_scheme'])
    parts = []
    for part in row['parts']:
        remaining = part['marks']
        parts.append(dict(part,part_id=part['label']))
        while remaining:
            criterion = next(marks)
            criterion['part_id'] = part['label']
            if isinstance(criterion.get('follow_through'),str):
                criterion['criterion'] += ' ' + criterion.pop('follow_through')
            remaining -= criterion['marks']
            assert remaining >= 0
    assert next(marks,None) is None
    return dict(record,parts=parts)


def generate_percentages(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e'
    slug = 'percentages'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    prior = json.loads((content/(slug+'-curriculum-revision.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['amounts','increase-decrease','change-and-points','reverse','successive']
    revised = {question['id']:question for question in prior['questions']}
    seen = {normal(revised.get(q['id'],q)['prompt_html']):q['id'] for q in bank['questions']}
    reverse_ids = {29,31,33,34,65,66,67,74,75,76,98,118,120}
    percentage_ids = set(range(41,50)) | {53,54,55,62,68,69,70,74,75,76}
    duplicates = {33:74,49:47,91:79}

    def percentage_fields(row):
        fields = estimation_fields(row)
        if int(row['id'][-3:]) in percentage_ids:
            assert fields[0]['igcse_format']['kind'] == 'exact-rational'
            fields[0].update(label='Percentage',igcse_format={'kind':'percentage-value'})
        return fields

    with ZipFile(path) as archive:
        prefix = '0580_Chapter13_Percentages/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        by_number = {int(row['id'][-3:]):row for row in rows}
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = {row['topic_key']:key for row,key in zip(source,
            ['amounts','change-and-points','increase-decrease','increase-decrease','successive'],strict=True)}
        questions, skipped = [], {}
        for number,row in by_number.items():
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = by_number[duplicates[number]]['id'] if number in duplicates else seen.get(fingerprint)
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = 'reverse' if number in reverse_ids else mapping[row['topic_key']]
            assert (key in ('reverse','successive')) == (row['tier']=='Extended only')
            question = operations_question(row,key,short_fields=percentage_fields)
            question['paper_numbers'] = paper_numbers(row)
            questions.append(question)
        assert all(kept in seen.values() for kept in skipped.values())

        revision = archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8')
        summary = re.split(r'\n(?=## )',revision)[1:]
        assert len(summary)==5
        revision_for = dict(amounts=summary[0], **{'change-and-points':summary[1],
            'increase-decrease':summary[2]+'\n'+summary[3]},reverse=summary[4],successive=summary[4])
        lessons = {uid:dict(sections=[],examples=[],extraPractice=[],
                           revision=dict(baseline[uid]['revision'],body=operations_text(revision_for[key])))
                   for key,uid in active.items()}
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        assert len(catalogue)==6
        extended = source[4]
        reverse_mistake, successive_mistakes = extended['common_mistakes'].split('. ',1)
        reverse = dict(extended,title='Reverse percentages',objectives=extended['objectives'][:1],
                      key_ideas=extended['key_ideas'][:1],worked_examples=extended['worked_examples'][:2],
                      common_mistakes=reverse_mistake+'.',exam_tip='Write the multiplier equation first.',
                      summary='Recover the original by dividing by the multiplier.',your_turn=extended['your_turn'][:1])
        successive = dict(extended,title='Repeated percentage change',objectives=extended['objectives'][1:],
                         key_ideas=extended['key_ideas'][1:],worked_examples=extended['worked_examples'][2:],
                         common_mistakes=successive_mistakes,stop_think=None,your_turn=extended['your_turn'][1:])
        sections = [
            ('amounts',source[0],'percentage-bar',35), ('change-and-points',source[1],'reference',42),
            ('increase-decrease',source[2],'change',50), ('increase-decrease',source[3],'interest',59),
            ('reverse',reverse,'reverse',65), ('successive',successive,'repeated',70),
        ]
        by_id = {question['id']:question for question in questions}
        for key,row,model_id,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+model_id
            layout = lessons[uid]
            model = catalogue[model_id]
            is_extended = model['extended']
            tier = 'extended' if is_extended else 'core'
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisites'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figure = public_diagram(archive,prefix,model_id+'.svg',slug)
            blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(row['title']))))
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=operations_text(item['question']),
                                               solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            check = by_id[by_number[check_number]['id']]
            assert check['lesson'] == key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=operations_text(stop['question']+'\n\n'+stop['answer'])))
            blocks.append(dict(kind='percentagesLab',id=section_id+'-explorer',lab=model_id,title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=operations_text(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,
                level='extension' if is_extended else 'core',syllabusTier=tier,
                intro=operations_text('\n\n'.join(row['objectives'])),blocks=blocks))

        lessons[active['amounts']]['sections'].append(lesson_paper(archive,prefix,'0580-percentages-diagnostic',
            'Prerequisite diagnostic',12,[row for row in rows if row['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        mixed_ids = {skipped.get(uid,uid) for uid in load('questions/Mixed_Practice.json')['question_ids']}
        for name,paper,key,tier in [('A',3,'change-and-points','core'),('B',4,'successive','extended')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper in paper_numbers(row) for row in test)
            target = lessons[active[key]]['sections']
            section = lesson_paper(archive,prefix,'0580-percentages-test-'+name,'Chapter Test '+name,40,test,
                f'{tier.capitalize()} · Calculator permitted. Allow 40 minutes for 30 marks. Show your working.',tier,
                operations_text,True,mark=operations_marks)
            target.append(dict(section,paperNumbers=[paper]))
            mixed = sorted((row for row in rows if row['id'] in mixed_ids and (row['tier']=='Extended only')==(tier=='extended')),
                           key=lambda row:sha256(row['id'].encode()).hexdigest())
            section = lesson_paper(archive,prefix,'0580-percentages-mixed-'+tier,
                'Extended mixed practice' if tier=='extended' else 'Mixed practice',25,mixed,
                'Choose a method before opening the worked solution.',tier,operations_text,mark=operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],mixed,strict=True):
                item['paperNumbers'] = paper_numbers(row)
            target.append(section)
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def calculator_fields(row):
    fields = estimation_fields(row)
    if 'as an ordinary number' in row['question']:
        assert fields[0]['igcse_format']['kind'] == 'significant-figures'
        fields[0]['igcse_format']['ordinary'] = True
        fields[0]['label'] += ' (ordinary number)'
    return fields


def generate_calculator(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e'
    slug = 'using-a-calculator'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['enter-expressions','read-display','precision-and-checking','money-and-time-display']
    duplicates = {76:74,85:97}
    papers = [3,4]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter14_Using_a_Calculator/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(paper_numbers(row)==papers and row['tier']=='Core and Extended' for row in rows)
        by_number = {int(row['id'][-3:]):row for row in rows}
        for duplicate,kept in duplicates.items():
            assert by_number[duplicate]['topic_key'] == by_number[kept]['topic_key']
            assert by_number[duplicate]['correct_answer'] == by_number[kept]['correct_answer']
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = {row['topic_key']:key for row,key in zip(source,active,strict=True)}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for number,row in by_number.items():
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = by_number[duplicates[number]]['id'] if number in duplicates else seen.get(fingerprint)
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row,mapping[row['topic_key']],short_fields=calculator_fields)
            question['paper_numbers'] = papers
            questions.append(question)
        assert all(kept in seen.values() for kept in skipped.values())

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        catalogue = load('interactive/catalogue.json')
        assert {model['id'] for model in catalogue} == {'grouping','signroot','exp','precision','decimalhours','interpret'}
        by_id = {question['id']:question for question in questions}
        lessons = {}
        for index,(row,summary,check_number) in enumerate(zip(source,revision,[35,47,59,65],strict=True)):
            key = mapping[row['topic_key']]
            uid = active[key]
            section_id = uid+'-calculator'
            models = [model for model in catalogue if model['lesson']==index]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisites'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            illustrations = [dict(kind='figure',figure=dict(**public_diagram(archive,prefix,model['id']+'.svg',slug),
                alt=model['name'],caption=render(model['name']))) for model in models]
            blocks.append(illustrations[0])
            examples = []
            for offset,item in enumerate(row['worked_examples']):
                examples.append(dict(title=f'Worked example {offset+1}',question=operations_text(item['question']),
                                     solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = by_id[by_number[check_number]['id']]
            assert check['lesson'] == key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            stop = row['stop_think']
            blocks.append(dict(kind='further',title='Stop and think',html=operations_text(stop['question']+'\n\n'+stop['answer'])))
            for offset,model in enumerate(models):
                if offset:
                    blocks.append(illustrations[offset])
                blocks.append(dict(kind='calculatorLab',id=uid+'-'+model['id'],lab=model['id'],title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=operations_text(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            section = dict(id=section_id,title=row['title'],label=row['title'],minutes=16,level='core',syllabusTier='core',
                intro=operations_text('\n\n'.join(row['objectives'])),blocks=blocks,paperNumbers=papers)
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],
                                revision=dict(baseline[uid]['revision'],body=operations_text(summary)))

        diagnostic = lesson_paper(archive,prefix,'0580-calculator-diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.',
            'core',operations_text,mark=operations_marks)
        lessons[active['enter-expressions']]['sections'].append(dict(diagnostic,paperNumbers=papers))
        final_sections = lessons[active['money-and-time-display']]['sections']
        for name in ('A','B'):
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30
            section = lesson_paper(archive,prefix,'0580-calculator-test-'+name,'Chapter Test '+name,40,test,
                'Calculator permitted. Allow 40 minutes for 30 marks. Show your working.','core',
                operations_text,True,mark=operations_marks)
            final_sections.append(dict(section,paperNumbers=papers))
        mixed_ids = {skipped.get(uid,uid) for uid in load('questions/Mixed_Practice.json')['question_ids']}
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-calculator-mixed','Mixed practice',25,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        final_sections.append(dict(section,paperNumbers=papers))
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def time_fields(row):
    spec = row['accepted_answer_formats']
    kind = spec['kind']
    if kind in ('clock','text'):
        clock_24 = kind == 'clock'
        return [dict(key='answer',label='24-hour time' if clock_24 else '12-hour time with a.m. or p.m.',
                     type='number',expected=spec['canonical'],
                     igcse_format={'kind':'clock-time','notation':'24-hour' if clock_24 else '12-hour'})]
    fields = estimation_fields(row)
    if row['id'][-3:] in ('038','039','040','041','042','043'):
        fields[0].update(label='Answer as a decimal',igcse_format={'kind':'ordinary-decimal'})
    return fields


def time_question_media(archive,prefix,row):
    if table := row.get('table'):
        head = ''.join(f'<th scope="col">{escape(value)}</th>' for value in table['headers'])
        body = []
        for first,*remaining in table['rows']:
            assert len(remaining)+1==len(table['headers'])
            cells = ''.join(f'<td>{escape(value)}</td>' for value in remaining)
            body.append(f'<tr><th scope="row">{escape(first)}</th>{cells}</tr>')
        return f'<div class="table-scroll"><table><thead><tr>{head}</tr></thead><tbody>{"".join(body)}</tbody></table></div>'
    if diagram := row.get('diagram'):
        assert diagram['kind']=='clock'
        source, = row['visuals']
        assert source == 'visuals/clock-'+row['id'][-3:]+'.svg'
        figure = public_diagram(archive,prefix,Path(source).name,'time')
        hour, minute = diagram['hours'] or 12, diagram['minutes']
        short = f'points at {hour}' if minute==0 else f'is between {hour} and {hour%12+1}'
        dial, ticks = divmod(minute,5)
        long = f'points at {dial or 12}' if ticks==0 else f'is {ticks} small tick marks past {dial or 12}'
        alt = escape(f'Analogue clock. The short hand {short}. The long hand {long}.',quote=True)
        return f'<p><img src="{figure["src"]}" alt="{alt}" width="{figure["width"]}" height="{figure["height"]}"></p>'
    return ''


def generate_time(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e'
    slug = 'time'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['units','clocks','elapsed','timetables']
    with ZipFile(path) as archive:
        prefix = '0580_Chapter15_Time/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(paper_numbers(row)==[1,2,3,4] and row['tier']=='Core and Extended' for row in rows)
        media = {row['id']:time_question_media(archive,prefix,row) for row in rows}
        for row in rows:
            if row.get('diagram'):
                row['question'] = re.sub(r' \[Clock \d+\]$','',row['question'])

        def assessment(ident,title,minutes,items,intro,gated=False,papers=None):
            section = lesson_paper(archive,prefix,ident,title,minutes,
                [dict(row,diagram=None) for row in items],intro,'core',operations_text,gated,mark=operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['question'] += media[row['id']]
            return dict(section,paperNumbers=papers) if papers else section

        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = {row['topic_key']:key for row,key in zip(source,active,strict=True)}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            prompt = operations_text(row['question'])+media[row['id']]
            fingerprint = normal(prompt)
            if diagram := row.get('diagram'):
                fingerprint += f' analogue {diagram["hours"]}:{diagram["minutes"]:02d}'
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = 'timetables' if row.get('table') or int(row['id'][-3:]) in (25,28,65,66,67) else mapping[row['topic_key']]
            question = operations_question(row,key,short_fields=time_fields)
            question.update(paper_numbers=paper_numbers(row),prompt_html=prompt)
            questions.append(question)

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==4
        revision_for = dict(zip(active,revision,strict=True))
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue)=={'units','clock','twelve','timeline','timetable','zones'}
        by_number = {int(q['id'][-3:]):q for q in questions}
        lessons = {uid:dict(sections=[],examples=[],extraPractice=[],
                           revision=dict(baseline[uid]['revision'],body=operations_text(revision_for[key])))
                   for key,uid in active.items()}
        elapsed = source[2]
        example = elapsed['worked_examples']
        duration = dict(elapsed,title='Elapsed time and crossing midnight',objectives=elapsed['objectives'][:1],
                        key_ideas=elapsed['key_ideas'][:2],worked_examples=[example[i] for i in (0,1,3)],
                        your_turn=elapsed['your_turn'][:2],summary=elapsed['summary'].split('. ',1)[0]+'.')
        connections = dict(elapsed,title='Reading timetables and planning connections',objectives=elapsed['objectives'][1:],
                           key_ideas=elapsed['key_ideas'][2:],worked_examples=example[2:3],stop_think=None,
                           your_turn=elapsed['your_turn'][2:],summary='Use the transfer time or deadline to choose a feasible service.')
        sections = [
            ('units',source[0],['units'],35),('clocks',source[1],['clock','twelve'],53),
            ('elapsed',duration,['timeline'],58),('timetables',connections,['timetable'],65),('timetables',source[3],['zones'],70),
        ]
        for key,row,models,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+models[0]
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisites'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figures = [dict(kind='figure',figure=dict(**public_diagram(
                archive,prefix,name+'.svg',slug,'clock-explorer.svg' if name=='clock' else None),
                alt=catalogue[name]['name'],caption=render(catalogue[name]['name']))) for name in models]
            blocks.append(figures[0])
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=operations_text(item['question']),
                                               solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            check = by_number[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=operations_text(stop['question']+'\n\n'+stop['answer'])))
            for offset,name in enumerate(models):
                if offset:
                    blocks.append(figures[offset])
                model = catalogue[name]
                blocks.append(dict(kind='timeLab',id=section_id+'-'+name,lab=name,title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=operations_text(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',syllabusTier='core',
                intro=operations_text('\n\n'.join(row['objectives'])),blocks=blocks))

        lessons[active['units']]['sections'].append(assessment('0580-time-diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.'))
        final = lessons[active['timetables']]['sections']
        for name,papers,mode in [('A',[1,2],'Non-calculator.'),('B',[3,4],'Calculator permitted.')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30
            final.append(assessment('0580-time-test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.',True,papers))
        mixed_ids = {skipped.get(uid,uid) for uid in load('questions/Mixed_Practice.json')['question_ids']}
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        final.append(assessment('0580-time-mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def generate_money(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e'
    slug = 'money'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['totals-and-change','exchange-rates','simple-interest','compound-interest']
    destinations = ['totals-and-change','totals-and-change','exchange-rates','exchange-rates']

    with ZipFile(path) as archive:
        prefix = '0580_Chapter16_Money/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(row['tier']=='Core and Extended' for row in rows)
        by_number = {int(row['id'][-3:]):row for row in rows}
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = {row['topic_key']:key for row,key in zip(source,destinations,strict=True)}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = [], {}
        for number,row in by_number.items():
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(operations_text(row['question']))
            kept = seen.get(fingerprint)
            if number == 70:
                # These two whole-pack exercises use the same calculation and reach the same cost.
                assert row['correct_answer'] == by_number[68]['correct_answer']
                kept = by_number[68]['id']
            if kept:
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            question = operations_question(row,mapping[row['topic_key']],short_fields=estimation_fields)
            question['paper_numbers'] = paper_numbers(row)
            questions.append(question)
        assert all(kept in seen.values() for kept in skipped.values())

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==4
        revision_for = {'totals-and-change':'\n'.join(revision[:2]), 'exchange-rates':'\n'.join(revision[2:])}
        catalogue = load('interactive/catalogue.json')
        assert {m['id'] for m in catalogue}=={'receipt','bill','wages','exchange','trip','pack'}
        imported = {int(q['id'][-3:]):q for q in questions}
        lessons = {active[key]:dict(sections=[],examples=[],extraPractice=[],
                   revision=dict(baseline[active[key]]['revision'],body=operations_text(summary)))
                   for key,summary in revision_for.items()}
        for index,(row,key,check_number) in enumerate(zip(source,destinations,[35,62,50,68],strict=True)):
            uid = active[key]
            models = [model for model in catalogue if model['lesson']==index]
            section_id = uid+'-'+models[0]['id']
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=operations_text(row['prerequisites'])),
                      dict(kind='key',html=operations_text('\n\n'.join(row['key_ideas'])))]
            figures = [dict(kind='figure',figure=dict(**public_diagram(archive,prefix,model['id']+'.svg',slug),
                alt=model['name'],caption=render(model['name']))) for model in models]
            blocks.append(figures[0])
            for item in row['worked_examples']:
                offset = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=operations_text(item['question']),
                                               solution=[operations_text(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = imported[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            stop = row['stop_think']
            blocks.append(dict(kind='further',title='Stop and think',html=operations_text(stop['question']+'\n\n'+stop['answer'])))
            for offset,model in enumerate(models):
                if offset:
                    blocks.append(figures[offset])
                blocks.append(dict(kind='moneyLab',id=uid+'-'+model['id'],lab=model['id'],title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=operations_text(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=operations_text(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=operations_text(practice)))
            blocks.append(dict(kind='text',title='Summary',html=operations_text(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',syllabusTier='core',
                intro=operations_text('\n\n'.join(row['objectives'])),blocks=blocks))

        lessons[active['totals-and-change']]['sections'].append(lesson_paper(archive,prefix,'0580-money-diagnostic',
            'Prerequisite diagnostic',12,[row for row in rows if row['type']=='diagnostic'],
            'Complete these ten questions before studying the chapter.','core',operations_text,mark=operations_marks))
        final = lessons[active['exchange-rates']]['sections']
        for name,papers,mode in [('A',[1,2],'Non-calculator.'),('B',[3,4],'Calculator permitted.')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(set(papers)<=set(paper_numbers(row)) for row in test)
            section = lesson_paper(archive,prefix,'0580-money-test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.','core',operations_text,True,mark=operations_marks)
            final.append(dict(section,paperNumbers=papers))
        mixed_ids = {skipped.get(uid,uid) for uid in load('questions/Mixed_Practice.json')['question_ids']}
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        section = lesson_paper(archive,prefix,'0580-money-mixed','Mixed practice',25,mixed,
            'Choose a method before opening the worked solution.','core',operations_text,mark=operations_marks)
        for item,row in zip(section['blocks'][0]['questions'],mixed,strict=True):
            item['paperNumbers'] = paper_numbers(row)
        final.append(section)
    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions))))


def growth_decay_text(text):
    # Keep supplied TeX intact and convert the source's Unicode exponential notation.
    symbols = {'V₀': r'\(V_0\)', 'Vₙ': r'\(V_n\)'}
    power = re.compile(r'(\(1/2\)|\d+(?:\.\d+)?|[A-Za-z]+)[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+')
    exponents = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ', '0123456789n')

    def write_power(match):
        base = match[1]
        if base == '(1/2)':
            base = r'\left(\frac12\right)'
        return r'\(' + base + '^{' + match[0][len(match[1]):].translate(exponents) + r'}\)'

    parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])', text, flags=re.S)
    for index in range(0, len(parts), 2):
        for symbol, tex in symbols.items():
            parts[index] = parts[index].replace(symbol, tex)
        parts[index] = power.sub(write_power, parts[index])
    return operations_text(''.join(parts))


def generate_growth_decay(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e'
    slug = 'exponential-growth-decay'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['growth','decay','recover-model','thresholds']
    markup = growth_decay_text

    def short_fields(row):
        result = estimation_fields(row)
        if int(row['id'][-3:]) in {59,60,61,71,72,73,74,75,76}:
            result[0].update(label='Percentage',igcse_format={'kind':'percentage-value'})
        return result

    with ZipFile(path) as archive:
        prefix = '0580_Chapter17_Exponential_Growth_and_Decay/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(row['tier']=='Extended only' and set(paper_numbers(row)) <= {2,4} for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = {row['topic_key']:key for row,key in zip(source,['growth','growth','decay','recover-model'],strict=True)}
        threshold_numbers = {32,34,62,63,64,95,96,100}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            number = int(row['id'][-3:])
            fingerprint = normal(markup(row['question']))
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = mapping[row['topic_key']]
            if number in threshold_numbers:
                key = 'thresholds'
            elif number in {12,15,38,39,40}:
                key = 'decay'
            elif number == 33:
                key = 'growth'
            question = operations_question(row,key,short_fields=short_fields,markup=markup)
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==4
        revision_for = {
            'growth':'\n'.join(revision[:2]), 'decay':revision[2],
            'recover-model':r'Recover the initial value with \(A=F/m^n\). Recover the per-period multiplier with the positive root \(m=\sqrt[n]{F/A}\). For growth, use \(100(m-1)\%\). For decay, use \(100(1-m)\%\).',
            'thresholds':revision[3],
        }
        lessons = {active[key]:dict(sections=[],examples=[],extraPractice=[],
                   revision=dict(baseline[active[key]]['revision'],body=markup(summary)))
                   for key,summary in revision_for.items()}
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue)=={'multiplier','linear-exp','doubling','decay','reverse','threshold'}
        sections = [
            (source[0],'growth',['multiplier','linear-exp'],35),
            (source[1],'growth',['doubling'],41),
            (source[2],'decay',['decay'],50),
        ]
        reverse = source[3]
        sections.extend([
            (dict(reverse,title='Recovering the initial value and rate',objectives=reverse['objectives'][:2],
                  key_ideas=reverse['key_ideas'][:1],worked_examples=reverse['worked_examples'][:2],
                  your_turn=reverse['your_turn'][:2],stop_think=None,summary=revision_for['recover-model'],
                  common_mistakes='Divide by the multiplier raised to the number of periods. Use the positive root for the multiplier.',
                  exam_tip='State the multiplier first and convert it to a percentage growth or depreciation rate.'),
             'recover-model',['reverse'],59),
            (dict(reverse,title='Finding the first qualifying period',objectives=reverse['objectives'][2:],
                  key_ideas=reverse['key_ideas'][1:],worked_examples=reverse['worked_examples'][2:],
                  your_turn=reverse['your_turn'][2:]),'thresholds',['threshold'],62),
        ])
        for row,key,models,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+models[0]
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model_id in models:
                model = catalogue[model_id]
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                offset = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=markup(item['question']),
                                               solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            for model_id in models:
                model = catalogue[model_id]
                blocks.append(dict(kind='growthDecayLab',id=uid+'-'+model_id,lab=model_id,
                                   title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=markup(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=markup(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=markup(practice)))
            blocks.append(dict(kind='text',title='Summary',html=markup(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='extension',
                syllabusTier='extended',paperNumbers=[2,4],intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,papers,gated=False):
            section = lesson_paper(archive,prefix,'0580-growth-decay-'+ident,title,minutes,items,intro,
                                   'extended',markup,gated,mark=operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['paperNumbers'] = paper_numbers(row)
            return dict(section,paperNumbers=papers)

        lessons[active['growth']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.',[2,4]))
        final = lessons[active['thresholds']]['sections']
        for name,paper,mode in [('A',2,'Non-calculator.'),('B',4,'Calculator permitted.')]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper in paper_numbers(row) for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                mode+' Allow 40 minutes for 30 marks. Show your working.',[paper],True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids'])
        mixed = [row for row in rows if row['id'] in mixed_ids]
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.',[2,4]))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def surds_text(text):
    # Some source strings use a tab in place of the backslash and t in \times.
    text = text.replace('\times', r'\times')
    parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S)

    def root(match):
        coefficient, radicand = match.groups()
        radicand = radicand.removeprefix('(').removesuffix(')').replace('−','-')
        if fraction := re.fullmatch(r'(\d+)/(\d+)',radicand):
            radicand = r'\frac{' + fraction[1] + '}{' + fraction[2] + '}'
        return r'\(' + coefficient + r'\sqrt{' + radicand + r'}\)'

    for i in range(0,len(parts),2):
        parts[i] = re.sub(r'(\d+)?\*?sqrt\((\d+)\)',lambda m:(m[1] or '')+'√'+m[2],parts[i])
        parts[i] = re.sub(r'(\d*)√(\([^()]+\)|\d+|[a-z]+)',root,parts[i])
    return operations_text(''.join(parts))


def generate_surds(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e'
    slug = 'surds'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['exact-roots','surds-operations','surds-brackets','single-denominators','conjugates']

    def short_fields(row):
        spec = row['accepted_answer_formats']
        assert spec['kind']=='surd'
        label = 'Exact answer in cm' if int(row['id'][-3:]) in {62,63,64,74,75,76} else 'Exact answer'
        return [dict(key='answer',label=label,type='number',expected=spec['canonical'],igcse_format={'kind':'simplified-surd'})]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter18_Surds/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(row['tier']=='Extended only' and paper_numbers(row)==[2,4] for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = dict(zip((row['topic_key'] for row in source),
            ['exact-roots','surds-operations','surds-operations','surds-brackets','conjugates'],strict=True))
        single_denominator = {30,33,53,54,55,89,90}
        exact_geometry = {34,62,63,64,95,96,99}
        examples = {normal(surds_text(item['question'])) for row in source for item in row['worked_examples']}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            number = int(row['id'][-3:])
            fingerprint = normal(surds_text(row['question']))
            # The operands of 038 occur in the opposite order in the worked example.
            if number==38:
                assert row['question']==r'Simplify \(\sqrt{112}+\sqrt{63}\).'
                assert normal(surds_text(r'Simplify \(\sqrt{63}+\sqrt{112}\).')) in examples
            if number==38 or fingerprint in examples or fingerprint in seen:
                skipped[row['id']] = seen.get(fingerprint,'worked example')
                continue
            seen[fingerprint] = row['id']
            key = mapping[row['topic_key']]
            if number in single_denominator:
                key = 'single-denominators'
            elif number in exact_geometry:
                key = 'exact-roots'
            question = operations_question(row,key,short_fields=short_fields,markup=surds_text)
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        summaries = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(summaries)==5
        revision = {
            'exact-roots':summaries[0], 'surds-operations':'\n'.join(summaries[1:3]), 'surds-brackets':summaries[3],
            'single-denominators':r'Multiply both numerator and denominator by the radical in the denominator. For \(b\ne0\) and \(d>0\), \(\frac{a}{b\sqrt d}=\frac{a\sqrt d}{bd}\). Simplify the resulting fraction and check the denominator is rational.',
            'conjugates':summaries[4].replace('Cambridge 2025 specimen Paper 2 rewards simplification and use of a conjugate. ',''),
        }
        lessons = {active[key]:dict(sections=[],examples=[],extraPractice=[],
                   revision=dict(baseline[active[key]]['revision'],body=surds_text(summary)))
                   for key,summary in revision.items()}
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue)=={'extract','collect','product','grid','conjugate','rationalise','conjfrac'}
        rationalising = source[4]
        sections = [
            (source[0],'exact-roots',['extract'],35),
            (source[1],'surds-operations',['collect'],39),
            (source[2],'surds-operations',['product'],44),
            (source[3],'surds-brackets',['grid','conjugate'],47),
            (dict(rationalising,title='Rationalising a single surd denominator',
                  objectives=['Rationalise a denominator containing a single surd.',rationalising['objectives'][1]],
                  key_ideas=rationalising['key_ideas'][::2],worked_examples=rationalising['worked_examples'][:2],
                  your_turn=rationalising['your_turn'][:1],summary=revision['single-denominators']),
             'single-denominators',['rationalise'],53),
            (dict(rationalising,title='Rationalising with a conjugate',
                  objectives=['Rationalise a binomial denominator with its conjugate.'],
                  key_ideas=rationalising['key_ideas'][1:],worked_examples=rationalising['worked_examples'][2:],
                  your_turn=rationalising['your_turn'][1:],stop_think=None),
             'conjugates',['conjfrac'],56),
        ]
        for row,key,models,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+models[0]
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=surds_text(row['prerequisites'])),
                      dict(kind='key',html=surds_text('\n\n'.join(row['key_ideas'])))]
            for model_id in models:
                model = catalogue[model_id]
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                offset = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=surds_text(item['question']),
                                               solution=[surds_text(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=surds_text(stop['question']+'\n\n'+stop['answer'])))
            for model_id in models:
                model = catalogue[model_id]
                blocks.append(dict(kind='surdsLab',id=uid+'-'+model_id,lab=model_id,title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=surds_text(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=surds_text(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=surds_text(practice)))
            blocks.append(dict(kind='text',title='Summary',html=surds_text(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='extended',paperNumbers=[2,4],
                intro=surds_text('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,gated=False):
            section = lesson_paper(archive,prefix,'0580-surds-'+ident,title,minutes,items,intro,
                                   'extended',surds_text,gated,mark=operations_marks)
            return dict(section,paperNumbers=[2,4])

        lessons[active['exact-roots']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.'))
        final = lessons[active['conjugates']]['sections']
        for name in ('A','B'):
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(row['calculator']=='non-calculator' for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def intro_algebra_tex(expression):
    operand = r'(\([^()]+\)|[\w.]+)'
    expression = re.sub(operand+'/'+operand,
        lambda m:r'\frac{' + m[1].removeprefix('(').removesuffix(')') + '}{'
                           + m[2].removeprefix('(').removesuffix(')') + '}',expression)
    return (expression.replace('−','-').replace('×',r'\times ').replace('÷',r'\div ')
            .replace('*',r'\cdot ').replace('ρ',r'\rho ').replace('²','^2').replace('³','^3'))


def intro_algebra_text(text):
    # The source combines delimited LaTeX, compact expressions and ordinary prose.
    compact = re.compile(r'(?<![\w\\])(?:[a-zA-Zρ]\s*=\s*)?[-−]?[a-zA-Zρ0-9().+\-−×÷^²³/*=]+')

    def math(match):
        token = match[0]
        clean = token.rstrip('.=')
        if not re.search(r'[a-zA-Zρ0-9]',clean):
            return token
        if re.fullmatch(r'(?:cm|m)[²³]',clean):
            return r'\(\mathrm{' + clean[:-1] + '}^' + ('2' if clean[-1]=='²' else '3') + r'\)' + token[len(clean):]
        if clean.count('(')!=clean.count(')') or any(len(word)>3 for word in re.findall(r'[a-zA-Z]+',clean)):
            return token
        if re.search(r'[=+−×÷^²³*]|(?<=\w)-(?=\d)|(?<=\d)[a-zA-Z](?!\w)|/(?=[\d(])',clean):
            return r'\(' + intro_algebra_tex(clean) + r'\)' + token[len(clean):]
        if re.fullmatch(r'[-−]?\w+/[a-z]',clean) and clean!='km/h':
            return r'\(' + intro_algebra_tex(clean) + r'\)' + token[len(clean):]
        return token

    return operations_text(''.join(part if i%2 else compact.sub(math,part)
                      for i,part in enumerate(re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S))))


def generate_intro_algebra(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f'
    slug = 'introduction-to-algebra'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active) == ['letters','substitution','formulae']
    markup = intro_algebra_text

    def short_fields(row):
        spec = row['accepted_answer_formats']
        if spec['kind']!='expression':
            return estimation_fields(row)
        variables = sorted(set(re.findall(r'[a-z]',spec['canonical'])))
        assert 1<=len(variables)<=3
        return [dict(key='answer',label='Expression in '+', '.join(variables),type='polynomial',
                     expected=spec['canonical'],variables=variables)]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter19_Introduction_to_Algebra/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(row['tier']=='Core and Extended' and paper_numbers(row)==[1,2,3,4] for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = dict(zip((row['topic_key'] for row in source),active,strict=True))
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(markup(row['question']))
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            number = int(row['id'][-3:])
            question = operations_question(row,mapping[row['topic_key']],short_fields=short_fields,markup=markup)
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            if row.get('answer_display'):
                question['answer_html'] = markup(row['answer_display'])
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==len(active)
        catalogue = load('interactive/catalogue.json')
        assert {model['id'] for model in catalogue}=={'language','coefficient','substitution','sign-square','formula'}
        lessons = {}
        for uid,summary in zip(active.values(),revision,strict=True):
            heading,body,checks,tip = summary.strip().split('\n\n')
            assert heading.startswith('## ') and checks.startswith('**Avoid:** ') and tip.startswith('**Exam tip:** ')
            previous = baseline[uid]['revision']
            lessons[uid] = dict(sections=[],examples=[],extraPractice=[],revision=dict(
                body=previous['body']+markup(body),checks=previous['checks']+markup(checks.removeprefix('**Avoid:** ')),
                examTip=previous['examTip']+markup(tip.removeprefix('**Exam tip:** '))))
        for index,(row,key,check_number) in enumerate(zip(source,active,[36,56,69],strict=True)):
            uid = active[key]
            models = [model for model in catalogue if model['lesson']==index]
            section_id = uid+'-'+models[0]['id']
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model in models:
                model_id = model['id']
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                offset = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=markup(item['question']),
                                               solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            stop = row['stop_think']
            blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            for model in models:
                blocks.append(dict(kind='introAlgebraLab',id=uid+'-'+model['id'],lab=model['id'],
                                   title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=markup(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=markup(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=markup(practice)))
            blocks.append(dict(kind='text',title='Summary',html=markup(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='core',intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,gated=False):
            return lesson_paper(archive,prefix,'0580-intro-algebra-'+ident,title,minutes,items,intro,
                               'core',markup,gated,mark=operations_marks)

        lessons[active['letters']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.'))
        final = lessons[active['formulae']]['sections']
        for name in ('A','B'):
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(row['calculator']=='non-calculator' for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def generate_algebraic_manipulation(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f'
    slug = 'algebraic-manipulation'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    destinations = ['collect-like-terms','single-brackets','double-brackets','common-factors',
                    'grouping-identities','quadratic-cubic-factors','extended-products','complete-square']
    assert set(active)==set(destinations)
    markup = intro_algebra_text

    def short_fields(row):
        spec = row['accepted_answer_formats']
        form,label = {'expanded':('collected','Expanded and collected expression'),
                      'factorised':('factorised','Fully factorised expression'),
                      'completed-square':('completed-square','Completed square')}[spec['kind']]
        variables = sorted(set(re.findall(r'[a-z]',spec['canonical'])))
        assert 1<=len(variables)<=4
        return [dict(key='answer',label=label,type='polynomial',expected=spec['canonical'],variables=variables,form=form)]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter20_Algebraic_Manipulation/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(paper_numbers(row)==([2,4] if row['tier']=='Extended only' else [1,2,3,4]) for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        mapping = dict(zip((row['topic_key'] for row in source),destinations,strict=True))
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            fingerprint = normal(markup(row['question']))
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            number = int(row['id'][-3:])
            question = operations_question(row,mapping[row['topic_key']],short_fields=short_fields,markup=markup)
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            if row.get('answer_display'):
                question['answer_html'] = markup(row['answer_display'])
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==len(active)
        catalogue = load('interactive/catalogue.json')
        assert {m['id'] for m in catalogue}=={'like','distribute','double','hcf','diffsquare','group','ac','three','square-area','vertex'}
        lessons = {}
        for index,(row,key,summary,check_number) in enumerate(zip(source,destinations,revision,[35,41,47,52,57,62,67,74],strict=True)):
            uid = active[key]
            heading,body,checks,tip = summary.strip().split('\n\n')
            assert heading.startswith('## ') and checks.startswith('**Avoid:** ') and tip.startswith('**Exam tip:** ')
            previous = baseline[uid]['revision']
            layout = dict(sections=[],examples=[],extraPractice=[],revision=dict(
                body=previous['body']+markup(body),checks=previous['checks']+markup(checks.removeprefix('**Avoid:** ')),
                examTip=previous['examTip']+markup(tip.removeprefix('**Exam tip:** '))))
            lessons[uid] = layout
            models = [model for model in catalogue if model['lesson']==index]
            section_id = uid+'-'+models[0]['id']
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model in models:
                figure = public_diagram(archive,prefix,model['id']+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for offset,item in enumerate(row['worked_examples']):
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=markup(item['question']),
                                               solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            stop = row['stop_think']
            blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            for model in models:
                blocks.append(dict(kind='manipulationLab',id=uid+'-'+model['id'],lab=model['id'],
                                   title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=markup(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=markup(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=markup(practice)))
            blocks.append(dict(kind='text',title='Summary',html=markup(row['summary'])))
            tier = 'extended' if row['extended'] else 'core'
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier=tier,paperNumbers=check['paper_numbers'],
                intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,papers,gated=False):
            tier = 'extended' if papers==[2,4] else 'core'
            section = lesson_paper(archive,prefix,'0580-manipulation-'+ident,title,minutes,items,intro,
                                   tier,markup,gated,mark=operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['paperNumbers'] = paper_numbers(row)
            return dict(section,paperNumbers=papers)

        lessons[active['collect-like-terms']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.',[1,2,3,4]))
        final = lessons[active['common-factors']]['sections']
        for name,papers in [('A',[1,2,3,4]),('B',[2,4])]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30
            assert all(row['calculator']=='non-calculator' and set(papers)<=set(paper_numbers(row)) for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',papers,True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.',[1,2,3,4]))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def algebraic_fraction_text(text):
    value = r'[−-]?\d+(?:/\d+)?'
    exclusions = re.compile(r'([a-z](?:,[a-z])*)\s*≠\s*(' + value + r'(?:,\s*' + value + r')*)')
    parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S)
    for i in range(0,len(parts),2):
        parts[i] = exclusions.sub(lambda m:r'\('+m[1]+r'\ne '+intro_algebra_tex(m[2])+r'\)',parts[i])
    return intro_algebra_text(''.join(parts))


def generate_algebraic_fractions(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f'
    slug = 'algebraic-fractions'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    assert list(active)==['numerical-denominators','multiply-and-divide','algebraic-denominators','factorise-and-restrict']
    markup = algebraic_fraction_text

    def short_fields(row):
        spec = row['accepted_answer_formats']
        assert spec['kind']=='single-fraction'
        variables = sorted(set(re.findall(r'[a-z]',spec['canonical']))|set(re.findall(r'([a-z])\s*≠',row['domain_notes'])))
        return [dict(key='answer',label='One reduced fraction or expression',type='polynomial',
                     expected=spec['canonical'],variables=variables or ['x'],form='reduced-fraction')]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter21_Algebraic_Fractions/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows) == len({row['id'] for row in rows}) == 120
        assert all(row['tier']=='Extended only' and paper_numbers(row)==[2,4] for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source] == [row['proposed_key'] for row in load('coverage/topic_map.json')]
        destinations = ['factorise-and-restrict','multiply-and-divide','algebraic-denominators','factorise-and-restrict']
        mapping = dict(zip((row['topic_key'] for row in source),destinations,strict=True))
        numerical = {13,23,24,27,43,57,58,61,62,89,90}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions,skipped = {},{}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            number = int(row['id'][-3:])
            fingerprint = normal(markup(row['question']))
            if number==35:
                assert r'\frac{18 x}{24}' in row['question'] and r'\frac{18x}{24}' in source[0]['key_ideas'][0]
                skipped[row['id']] = 'simplifying lesson example'
                continue
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = 'numerical-denominators' if number in numerical else mapping[row['topic_key']]
            question = operations_question(row,key,short_fields=short_fields,markup=markup)
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            if row.get('answer_display'):
                question['answer_html'] = markup(row['answer_display'])
            if domain := row.get('domain_notes'):
                if domain not in row['solution']:
                    question['solution_html'] += markup('Original domain: '+domain+'.')
            questions[number] = dict(question,paper_numbers=[2,4])

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        assert len(revision)==len(active)
        summaries = {'numerical-denominators':[revision[2]],'multiply-and-divide':[revision[1]],
                     'algebraic-denominators':[revision[2]],'factorise-and-restrict':[revision[0],revision[3]]}
        lessons = {}
        for key,summaries_for_lesson in summaries.items():
            uid = active[key]
            previous = baseline[uid]['revision']
            updated = dict(previous)
            for summary in summaries_for_lesson:
                heading,body,checks,tip = summary.strip().split('\n\n')
                assert heading.startswith('## ') and checks.startswith('**Avoid:** ') and tip.startswith('**Exam tip:** ')
                updated['body'] += markup(body)
                updated['checks'] += markup(checks.removeprefix('**Avoid:** '))
                updated['examTip'] += markup(tip.removeprefix('**Exam tip:** '))
            if key=='factorise-and-restrict':
                # Two source sections share this A4 sheet. Retain the complete
                # example and diagram and combine their overlapping reminders.
                _,heading,example = previous['body'].partition('<h2>Quick worked example</h2>')
                assert heading and example
                updated = dict(
                    body='<h2>Factor, cancel and keep the original domain</h2>'+markup(
                        r'Factor the whole numerator and denominator. Extract common factors, as in \(3x^2+21x=3x(x+7)\), '
                        r'or use \(A^2-B^2=(A-B)(A+B)\). Cancel only a common nonzero factor.'+'\n\n'+
                        r'List zeros of the original denominator before cancelling. A cancelled factor \(x-9\) still excludes \(x=9\).'
                    )+heading+example,
                    checks=previous['checks'],examTip=previous['examTip'],
                )
            lessons[uid] = dict(sections=[],examples=[],extraPractice=[],revision=updated)

        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        assert set(catalogue)=={'cancel','domain','multiply-divide','align','subtract','quadratic','variable-lcd'}
        addition = source[2]
        rational = source[3]
        sections = [
            (dict(addition,title='Adding and subtracting with numerical denominators',
                  worked_examples=addition['worked_examples'][:2],your_turn=addition['your_turn'][::2],stop_think=None),
             'numerical-denominators',['align','subtract'],58),
            (source[1],'multiply-and-divide',['multiply-divide'],48),
            (dict(addition,title='Combining fractions with algebraic denominators',
                  worked_examples=addition['worked_examples'][2:]+rational['worked_examples'][2:3],
                  your_turn=addition['your_turn'][1:2]+rational['your_turn'][2:]),
             'algebraic-denominators',['variable-lcd'],59),
            (source[0],'factorise-and-restrict',['cancel','domain'],38),
            (dict(rational,title='Factorising and simplifying rational expressions',
                  worked_examples=rational['worked_examples'][:2]+rational['worked_examples'][3:],your_turn=rational['your_turn'][:2]),
             'factorise-and-restrict',['quadratic'],67),
        ]
        for row,key,models,check_number in sections:
            uid = active[key]
            section_id = uid+'-'+models[0]
            layout = lessons[uid]
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model_id in models:
                model = catalogue[model_id]
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                offset = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {offset+1}',question=markup(item['question']),
                                               solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=offset,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields']
            blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                               fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            for model_id in models:
                model = catalogue[model_id]
                blocks.append(dict(kind='algebraicFractionsLab',id=uid+'-'+model_id,lab=model_id,
                                   title=model['name'],controls=model['controls']))
            blocks.append(dict(kind='mistake',html=markup(row['common_mistakes'])))
            blocks.append(dict(kind='tip',html=markup(row['exam_tip'])))
            practice = '\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn'])
            blocks.append(dict(kind='further',title='More practice',html=markup(practice)))
            blocks.append(dict(kind='text',title='Summary',html=markup(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='extended',paperNumbers=[2,4],
                intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,gated=False):
            section = lesson_paper(archive,prefix,'0580-algebraic-fractions-'+ident,title,minutes,items,intro,
                                   'extended',markup,gated,mark=operations_marks)
            return dict(section,paperNumbers=[2,4])

        lessons[active['numerical-denominators']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Complete these ten questions before studying the chapter.'))
        final = lessons[active['factorise-and-restrict']]['sections']
        for name in ('A','B'):
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(row['calculator']=='non-calculator' for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def indices_ii_text(text):
    superscript = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', '0123456789-+')
    tokens = re.compile(r'(?<![\w\\])[-−]?[a-zA-Z0-9()^²³⁰¹⁴⁵⁶⁷⁸⁹⁻⁺*/.+−=<>≠-]+')

    def formula(match):
        token = match[0]
        value = token.rstrip('.')
        if (value.count('(')!=value.count(')') or not re.search(r'[a-zA-Z0-9]',value)
                or any(len(word)>2 for word in re.findall('[a-zA-Z]+',value))):
            return token
        if not re.search(r'[\dxyabnpq][*/^²³⁰¹⁴⁵⁶⁷⁸⁹⁻⁺=<>≠+−-]|\d[a-z]|^[-−]\d',value):
            return token
        value = re.sub(r'[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+',lambda m:'^{'+m[0].translate(superscript)+'}',value)
        value = re.sub(r'\^\(([^()]+)\)',r'^{\1}',value)
        value = re.sub(r'(?<![\w}])(\d+)/(\d+)(?![\w}])',r'\\frac{\1}{\2}',value)
        value = value.replace('−','-').replace('≠',r'\ne ').replace('*',r'\cdot ')
        return r'\('+value+r'\)'+token[len(token.rstrip('.')):]

    return operations_text(''.join(part if i%2 else tokens.sub(formula,part)
        for i,part in enumerate(re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S))))


def generate_indices_ii(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d'
    slug = 'indices-ii'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    markup = indices_ii_text
    all_papers, extended = [1,2,3,4], [2,4]

    def short_fields(row):
        spec = row['accepted_answer_formats']
        if spec['kind']=='exact-number':
            solve = re.search(r'\bfor ([nx])\b',row['question'])
            label = solve[1] if solve else 'Exact answer'
            form = {'kind':'exact-rational'}
        else:
            assert spec['kind']=='monomial', row['id']
            variables = sorted(set(re.findall(r'[xy]',row['qa_checks'][0]['expr'])))
            label = 'Single monomial or equivalent fraction'
            form = {'kind':'index-monomial','variables':variables}
        return [dict(key='answer',label=label,type='number',expected=spec['canonical'],igcse_format=form)]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter22_Indices_II/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows)==len({row['id'] for row in rows})==120
        assert all(row['calculator']=='non-calculator' and paper_numbers(row) in (all_papers,extended) for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source]==[row['source_key'] for row in load('coverage/topic_map.json')]
        destinations = ['zero-negative-powers','products-quotients','zero-negative-powers','algebraic-fractional','direct-index-equations']
        mapping = dict(zip((row['topic_key'] for row in source),destinations,strict=True))
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        previous = {q['id']:q for q in bank['questions']}
        repeated_equations = {
            34: (r'6^{x}=\frac{1}{36}', 'igcse-0580-indices-ii-direct-index-equations-E3-2'),
            55: ('4^{x}=256', 'igcse-0580-indices-ii-direct-index-equations-E1-1'),
        }
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            number = int(row['id'][-3:])
            if repeated := repeated_equations.get(number):
                formula, kept = repeated
                assert formula in previous[kept]['prompt_html']
                skipped[row['id']] = kept
                continue
            fingerprint = normal(markup(row['question']))
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = mapping[row['topic_key']]
            if key=='direct-index-equations' and row['tier']=='Extended only':
                key = 'common-base-equations'
            question = operations_question(row,key,short_fields=short_fields,markup=markup)
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            question['answer_html'] = markup(row['answer_display'])
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        lessons = {uid:dict(sections=[],examples=[],extraPractice=[],revision=dict(baseline[uid]['revision']))
                   for uid in active.values()}
        for key, row in [*zip(destinations,revision,strict=True),('common-base-equations',revision[4])]:
            _, body, tip = row.strip().split('\n\n')
            updated = lessons[active[key]]['revision']
            updated['body'] += markup(body)
            updated['examTip'] += markup(tip.removeprefix('**Exam tip:** '))

        equations = source[4]
        sections = [
            (source[0],destinations[0],'idx-stair',35,all_papers),
            (source[1],destinations[1],'idx-cancel',36,all_papers),
            (source[2],destinations[2],'idx-power',37,all_papers),
            (source[3],destinations[3],'idx-root',38,extended),
            (dict(equations,key_ideas=[equations['key_ideas'][0]],worked_examples=equations['worked_examples'][:2],
                  objectives=equations['objectives'][:1]),destinations[4],'idx-common',39,all_papers),
            (dict(equations,title='Equate linear indices in a common base',key_ideas=equations['key_ideas'][1:],
                  worked_examples=equations['worked_examples'][2:],objectives=equations['objectives'][1:],
                  your_turn=[]),'common-base-equations','idx-affine',49,extended),
        ]
        for row,key,model_id,check_number,papers in sections:
            uid = active[key]
            section_id = uid+'-'+model_id
            layout = lessons[uid]
            model = catalogue[model_id]
            assert model['extended']==(papers==extended)
            figure = public_diagram(archive,prefix,model_id+'.svg',slug)
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas']))),
                      dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name'])))]
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=markup(item['question']),
                                               solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            check = questions[check_number]
            assert check['lesson']==key and check['fields'] and check['paper_numbers']==papers
            blocks.extend([dict(kind='check',id=section_id+'-check',title='Your turn',prompt=check['prompt_html'],
                                fields=check['fields'],hint=check['hint_html'],solution=check['solution_html']),
                           dict(kind='indicesIILab',id=section_id+'-lab',lab=model_id,title=model['name'],controls=model['controls']),
                           dict(kind='further',title='Stop and think',html=markup(row['stop_think']['question']+'\n\n'+row['stop_think']['answer'])),
                           dict(kind='mistake',html=markup(row['common_mistakes'])),
                           dict(kind='tip',html=markup(row['exam_tip']))])
            if row['your_turn']:
                blocks.append(dict(kind='further',title='More practice',
                    html=markup('\n\n'.join(item['question']+' '+item['answer'] for item in row['your_turn']))))
            if model_id not in ('idx-common','idx-affine'):
                blocks.append(dict(kind='text',title='Summary',html=markup(row['summary'])))
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='extended' if papers==extended else 'core',
                paperNumbers=papers,intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,papers=all_papers,gated=False):
            tier = 'extended' if papers==extended else 'core'
            section = lesson_paper(archive,prefix,'0580-indices-ii-'+ident,title,minutes,items,intro,tier,markup,gated,operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['paperNumbers'] = paper_numbers(row)
                item['solution'] = markup(row['answer_display']+'\n\n'+row['solution'])
            return dict(section,paperNumbers=papers)

        lessons[active['zero-negative-powers']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Try the questions for your paper before starting the chapter.'))
        final = lessons[active['direct-index-equations']]['sections']
        for name,papers in [('A',all_papers),('B',extended)]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper_numbers(row)==papers for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',papers,True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def equations_text(text):
    # Keep complete equations and ordered pairs together when the source uses plain notation.
    text = re.sub(r'(?:\\\((-\d+)\\\)|(-?\d+))±(?:sqrt\((\d+)\)|(\d+))',
        lambda m:r'\('+(m[1] or m[2])+r'\pm '+(r'\sqrt{'+m[3]+'}' if m[3] else m[4])+r'\)',text)
    compact = re.compile(r'(?<![\w\\])(?:\(-?\d+\s*,\s*-?\d+\)|[\w.()+−±√²*/^-]+(?:\s*[=≠≥≤]\s*[\w.()+−±√²*/^-]+)+)')

    def radicals(value):
        value = re.sub(r'√\(([^()]+)\)',r'\\sqrt{\1}',value)
        return re.sub(r'√(\d+)',r'\\sqrt{\1}',value)

    def math(match):
        value = match[0].rstrip('.')
        if (value.count('(')!=value.count(')') or any(len(word)>2 for word in re.findall('[A-Za-z]+',value))):
            return match[0]
        value = radicals(value)
        value = value.replace('²','^2').replace('±',r'\pm ').replace('−','-')
        value = value.replace('≥',r'\ge ').replace('≤',r'\le ').replace('≠',r'\ne ')
        return r'\('+value+r'\)'+match[0][len(match[0].rstrip('.')):]

    return indices_ii_text(''.join(
        radicals(part) if i%2 else compact.sub(math,part)
        for i,part in enumerate(re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S))))


def generate_equations(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d'
    slug = 'equations'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    markup = equations_text
    all_papers, extended = [1,2,3,4], [2,4]

    def field(kind,expected,label='Exact answer',key='answer',**options):
        return dict(key=key,label=label,type=kind,expected=expected,**options)

    def short_fields(row):
        spec = row['accepted_answer_formats']
        kind, value = spec['kind'],spec['canonical']
        if kind=='exact-number':
            return [field('number',value,igcse_format={'kind':'exact-rational'})]
        if kind=='root-set':
            return [field('set',value,'All distinct roots',variables=['x'])]
        if kind=='pair':
            return [field('pairs','('+value+')','Ordered pair (x, y)',dimension=2)]
        assert kind=='expression', row['id']
        return [field('polynomial',value,'Right-hand side only',variables=sorted(set(re.findall(r'[a-z]',value))))]

    with ZipFile(path) as archive:
        prefix = '0580_Chapter23_Equations_and_Formulae/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows)==len({row['id'] for row in rows})==120
        assert all(row['calculator']=='non-calculator' and paper_numbers(row) in (all_papers,extended) for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source]==[row['source_key'] for row in load('coverage/topic_map.json')]
        destinations = ['model','linear','formulae','linear-simultaneous','fractional','quadratic','quadratic','nonlinear']
        mapping = dict(zip((row['topic_key'] for row in source),destinations,strict=True))
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        # After dividing by the common factor, the same equation uses the same specified method.
        scaled_duplicates = {57:41,73:65}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            number = int(row['id'][-3:])
            if duplicate := scaled_duplicates.get(number):
                skipped[row['id']] = questions[duplicate]['id']
                continue
            fingerprint = normal(markup(row['question']))
            if kept := seen.get(fingerprint):
                skipped[row['id']] = kept
                continue
            seen[fingerprint] = row['id']
            key = mapping[row['topic_key']]
            if key=='nonlinear' and row['question'].lstrip().startswith('Make '):
                key = 'advanced-formulae'
            manual_short = row['type']=='short_answer' and not row['auto_check']
            projected = dict(row,type='exam') if manual_short else row
            question = operations_question(projected,key,short_fields=short_fields,markup=markup)
            if manual_short:
                question['title'] = 'Short answer · written review'
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            question['answer_html'] = markup(row['answer_display'])
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revisions = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        lessons = {uid:dict(sections=[],examples=[],extraPractice=[],revision=dict(baseline[uid]['revision']))
                   for uid in active.values()}
        for key, row in [*zip(destinations,revisions,strict=True),('advanced-formulae',revisions[7])]:
            _, body, tip = row.strip().split('\n\n')
            updated = lessons[active[key]]['revision']
            updated['body'] += markup(body)
            updated['examTip'] += markup(tip.removeprefix('**Exam tip:** '))

        models = [
            ['eq-context'],['eq-balance'],['eq-formula'],['eq-linear-system'],['eq-denom'],
            ['eq-factor'],['eq-square','eq-discriminant'],['eq-nonlinear'],['eq-repeat'],
        ]
        advanced = source[7]
        sections = [*source[:7],
            dict(advanced,title='Solve a line and a quadratic simultaneously',objectives=advanced['objectives'][:1],
                 key_ideas=advanced['key_ideas'][:1],worked_examples=advanced['worked_examples'][:2]),
            dict(advanced,title='Change the subject with repeated terms or a square',objectives=advanced['objectives'][1:],
                 key_ideas=advanced['key_ideas'][1:],worked_examples=advanced['worked_examples'][2:],your_turn=[],stop_think=None)]
        checks = [
            ('17',[field('number','17',igcse_format={'kind':'exact-rational'})]),
            (r'\(10x-5=3x+16\), hence \(7x=21\) and \(x=3\).',[field('number','3','x',igcse_format={'kind':'exact-rational'})]),
            (r'\(p-2t=6s\), so \(s=(p-2t)/6\).',[field('polynomial','(p-2t)/6','Right-hand side only',variables=['p','t'])]),
            (r'Add the equations to get \(3x=15\). Substitute \(x=5\) to find \(y=6\).',
                [field('pairs','(5,6)','Ordered pair (x, y)',dimension=2)]),
            (r'Exclude \(x=1\). Then \(x+2=2x-2\), giving \(x=4\).',
                [field('set','4','All allowed solutions',key='solutions',variables=['x']),
                 field('number','1','Excluded value',key='excluded',igcse_format={'kind':'exact-rational'})]),
            (r'\((2x+1)(x+3)=0\), so \(x=-\frac12\) or \(x=-3\).',
                [field('set','-3,-1/2','All distinct roots',variables=['x'])]),
            (r'\((x-3)^2=7\), so \(x=3\pm\sqrt{7}\).',
                [field('set','3-sqrt(7),3+sqrt(7)','All exact roots',variables=['x'])]),
            (r'\(x^2-x-2=0\), so \(x=-1\) or \(x=2\). Substitute for \(y\) to get \((-1,1)\) and \((2,4)\).',
                [field('pairs','(-1,1);(2,4)','All ordered pairs (x, y)',dimension=2)]),
            (r'\(p-6=(a+b)x\), so \(x=(p-6)/(a+b)\) when \(a+b\ne 0\).',[]),
        ]
        for row,key,model_ids,(solution,fields) in zip(sections,[*destinations,'advanced-formulae'],models,checks,strict=True):
            uid = active[key]
            section_id = uid+'-'+model_ids[0]
            layout = lessons[uid]
            papers = extended if row['extended'] else all_papers
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model_id in model_ids:
                model = catalogue[model_id]
                assert model['extended']==row['extended']
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=markup(item['question']),solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            if fields:
                prompt = row['your_turn'][0]['question']
                if key=='fractional':
                    prompt += ' Give the allowed solution and the excluded value separately.'
                if key=='formulae':
                    prompt = prompt.replace(r'\(P=',r'\(p=')+' Enter the right-hand side only.'
                if key=='nonlinear':
                    prompt += ' Give all ordered pairs.'
                blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=markup(prompt),
                                   fields=fields,hint=markup(row['exam_tip']),solution=markup(solution)))
            else:
                prompt = r'Make \(x\) the subject of \(p=ax+bx+6\). State the condition on \(a+b\).'
                blocks.append(dict(kind='further',title='Try it on paper',html=markup(prompt+'\n\n'+solution)))
            for model_id in model_ids:
                model = catalogue[model_id]
                blocks.append(dict(kind='equationsLab',id=section_id+'-'+model_id,lab=model_id,title=model['name'],controls=model['controls']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            blocks.extend([dict(kind='mistake',html=markup(row['common_mistakes'])),
                           dict(kind='tip',html=markup(row['exam_tip'])),
                           dict(kind='text',title='Summary',html=markup(row['summary']))])
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='extended' if papers==extended else 'core',paperNumbers=papers,
                intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,papers=all_papers,gated=False):
            tier = 'extended' if papers==extended else 'core'
            section = lesson_paper(archive,prefix,'0580-equations-'+ident,title,minutes,items,intro,tier,markup,gated,operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['paperNumbers'] = paper_numbers(row)
                item['solution'] = markup(row['answer_display']+'\n\n'+row['solution'])
            return dict(section,paperNumbers=papers)

        lessons[active['model']]['sections'].append(assessment('diagnostic','Prerequisite diagnostic',12,
            [row for row in rows if row['type']=='diagnostic'],'Try the questions for your paper before starting the chapter.'))
        final = lessons[active['linear-simultaneous']]['sections']
        for name,papers in [('A',all_papers),('B',extended)]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper_numbers(row)==papers for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',papers,True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def inequalities_text(text):
    # Normalise comparison glyphs within TeX and keep complete mixed-format comparisons together.
    relation = re.compile(r'[≤≥≠]')
    signs = {'≤':r'\le ','≥':r'\ge ','≠':r'\ne ','−':'-','×':r'\times '}
    delim = r'(\\\(.*?\\\)|\\\[.*?\\\])'
    operand = r'(?:\\\([^\n]+?\\\)|[-−]?[0-9a-z]+(?:[.+−-][0-9a-z]+)*(?:/[0-9]+)?)'
    comparison = re.compile(r'(?P<comparison>(?<![\w\\])'+operand+r'(?:\s*[<>≤≥≠]\s*'+operand+r')+(?![\w\\]))|'+delim)

    def tex(value):
        return ''.join(signs.get(ch,ch) for ch in value)

    def wrap(match):
        value = match[0]
        if match['comparison'] is None or any(len(word)>2 for word in re.findall('[A-Za-z]+',re.sub(r'\\frac|\\left|\\right','',value))):
            return value
        return r'\('+tex(value.replace(r'\(','').replace(r'\)',''))+r'\)'

    # Pull neighbouring TeX spans into the same comparison before converting prose.
    if text.strip() in '<>≤≥≠' and text.strip():
        return equations_text(r'\('+tex(text.strip())+r'\)')
    text = comparison.sub(wrap,text)
    def prose(part):
        return relation.sub(lambda m:r'\('+signs[m[0]].strip()+r'\)',part)

    return equations_text(''.join(tex(part) if i%2 else prose(part)
        for i,part in enumerate(re.split(delim,text,flags=re.S))))


def generate_inequalities(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d'
    slug = 'inequalities'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['key']:lesson['id'] for lesson in bank['lessons']}
    markup = inequalities_text
    all_papers, extended = [1,2,3,4], [2,4]
    assets, statements = [], {}

    def field(kind,value,label,**options):
        return dict(key='answer',label=label,type=kind,expected=value,**options)

    def short_fields(row):
        spec = row['accepted_answer_formats']
        kind,value = spec['kind'],spec['canonical']
        if kind=='interval':
            return [field('set',value,'Solution set',variables=['x'])]
        if kind=='root-set':
            return [field('number',json.dumps([int(n) for n in value.split(',')]),'All integer values',
                          igcse_format={'kind':'set-values'})]
        assert kind=='exact-number', row['id']
        return [field('number',value,'Exact answer',igcse_format={'kind':'exact-rational'})]

    def description(spec, solution=False):
        if spec['kind']=='numberline':
            if spec['blank'] and not solution:
                return 'Blank labelled number line'
            interval = spec['interval']
            marks = [f"{'Filled' if interval[key+'_closed'] else 'Open'} circle at {interval[key]}"
                     for key in ('lower','upper') if interval[key] is not None]
            track = ('A ray extends left' if interval['lower'] is None else 'A ray extends right'
                     if interval['upper'] is None else 'A segment joins the two circles')
            return '. '.join([*marks,track])+'.'
        if spec['blank'] and not solution:
            return 'Blank labelled coordinate grid'
        lines = []
        for line in spec['lines']:
            a,b,c = (line[k] for k in ('a','b','c'))
            style = 'Dashed' if line['op'] in '<>' else 'Solid'
            vertical = b==0
            if vertical:
                boundary = f'vertical line at {Fraction(c,a)} on the x-axis'
            else:
                boundary = f'line with gradient {Fraction(-a,b)} and y-intercept {Fraction(c,b)}'
            keep_greater = (line['op'] in ('>','≥'))==((a if vertical else b)>0)
            shaded = ('left' if keep_greater else 'right') if vertical else ('below' if keep_greater else 'above')
            lines.append(f'{style} {boundary}. Shaded {shaded}.')
        return ' '.join(lines)

    with ZipFile(path) as archive:
        prefix = '0580_Chapter24_Inequalities/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = [number_assessment_record(row) for row in load('questions/question_bank.json')]
        assert len(rows)==len({row['id'] for row in rows})==120
        assert all(row['calculator']=='non-calculator' and paper_numbers(row) in (all_papers,extended) for row in rows)
        source = load('theory/lessons.json')
        assert [row['topic_key'] for row in source]==[row['source_key'] for row in load('coverage/topic_map.json')]
        destinations = list(active)
        assert destinations==['one-sided-number-line','bounded-number-line','solving-linear','chained-inequalities','graph-one-boundary','graph-regions']
        mapping = dict(zip((row['topic_key'] for row in source),destinations,strict=True))
        catalogue = {model['id']:model for model in load('interactive/catalogue.json')}
        seen = {(normal(q['prompt_html']), ''):q['id'] for q in bank['questions'] if '<img' not in q['prompt_html']}
        previous = {q['id']:q for q in bank['questions']}
        questions, skipped = {}, {}
        for row in rows:
            if row['type'] in ('diagnostic','test'):
                continue
            uid = row['id']
            number = int(uid[-3:])
            spec = row.get('visual_spec',{})
            if number==71:
                kept = 'igcse-0580-inequalities-bounded-number-line-P1-0'
                assert previous[kept]['fields'][0]['expected']==row['correct_answer']=='[0,6]' and '<img' in previous[kept]['prompt_html']
                skipped[uid] = kept
                continue
            fingerprint = (normal(markup(row['question'])),json.dumps(spec,sort_keys=True) if spec else '')
            if kept := seen.get(fingerprint):
                skipped[uid] = kept
                continue
            seen[fingerprint] = uid
            key = mapping[row['topic_key']]
            interval = spec.get('interval',{})
            if key=='one-sided-number-line' and interval.get('lower') is not None and interval.get('upper') is not None:
                key = 'bounded-number-line'
            manual_short = row['type']=='short_answer' and not row['auto_check']
            question = operations_question(dict(row,type='exam') if manual_short else row,key,short_fields=short_fields,markup=markup)
            if manual_short:
                question['title'] = 'Short answer · written review'
            if row.get('parts'):
                question['prompt_html'] = '<ol class="parts" type="a">' + ''.join(
                    f'<li>{markup(part["question"])}<span class="marks">[{part["marks"]}]</span></li>'
                    for part in row['parts']) + '</ol>'
            if row.get('visuals'):
                name, = row['visuals']
                statement = bank_diagram(archive,prefix,name,uid,'STATEMENT',assets,slug,description(spec))
                statements[uid] = statement
                question['prompt_html'] += statement
            if graphic := row.get('solution_visual'):
                question['solution_html'] += bank_diagram(archive,prefix,graphic,uid,'SOLUTION',assets,slug,description(spec,True))
            question['answer_html'] = markup(row['answer_display'])
            questions[number] = dict(question,paper_numbers=paper_numbers(row))

        revision = re.split(r'\n(?=## )',archive.read(prefix+'theory/Revision_Sheet.md').decode('utf-8'))[1:]
        lessons = {}
        for key,row in zip(destinations,revision,strict=True):
            uid = active[key]
            _,body,tip = row.strip().split('\n\n')
            updated = dict(baseline[uid]['revision'])
            updated['body'] += markup(body)
            updated['examTip'] += markup(tip.removeprefix('**Exam tip:** '))
            lessons[uid] = dict(sections=[],examples=[],extraPractice=[],revision=updated)

        models = [['ineq-ray'],['ineq-integers'],['ineq-flip'],['ineq-compound'],['ineq-point','ineq-interpret'],['ineq-region']]
        checks = [
            ('Filled at −7, open at −4. Join the points.',[]),
            ('The integers are −1, 0, 1, 2 and 3.',[field('number','[-1,0,1,2,3]','All integer values',igcse_format={'kind':'set-values'})]),
            (r'\(-4x\ge 8\). Divide by \(-4\) and reverse the sign to obtain \(x\le-2\).',
                [field('set','(-inf,-2]','Solution set',variables=['x'])]),
            (r'\(3\le 3x<12\), so \(1\le x<4\).',[field('set','[1,4)','Solution set',variables=['x'])]),
            ('Shade above the solid line.',[]),
            (r'No. The point gives \(x+y=2\), and equality is excluded.',
                [field('choice','no','Is the point allowed?',options={'yes':'Yes','no':'No'})]),
        ]
        for row,key,model_ids,(solution,fields) in zip(source,destinations,models,checks,strict=True):
            uid = active[key]
            layout = lessons[uid]
            section_id = uid+'-'+model_ids[0]
            papers = extended if row['extended'] else all_papers
            blocks = [dict(kind='text',title='Prerequisite knowledge',html=markup(row['prerequisites'])),
                      dict(kind='key',html=markup('\n\n'.join(row['key_ideas'])))]
            for model_id in model_ids:
                model = catalogue[model_id]
                assert model['extended']==row['extended']
                figure = public_diagram(archive,prefix,model_id+'.svg',slug)
                blocks.append(dict(kind='figure',figure=dict(**figure,alt=model['name'],caption=render(model['name']))))
            for item in row['worked_examples']:
                index = len(layout['examples'])
                layout['examples'].append(dict(title=f'Worked example {index+1}',question=markup(item['question']),solution=[markup(item['solution'])]))
                blocks.append(dict(kind='example',index=index,tryFirst=True))
            prompt = row['your_turn'][0]['question']
            if fields:
                blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=markup(prompt),fields=fields,
                                   hint=markup(row['exam_tip']),solution=markup(solution)))
            else:
                blocks.append(dict(kind='further',title='Try it on paper',html=markup(prompt+'\n\n'+solution)))
            for model_id in model_ids:
                model = catalogue[model_id]
                blocks.append(dict(kind='inequalitiesLab',id=section_id+'-'+model_id,lab=model_id,title=model['name'],controls=model['controls']))
            if stop := row['stop_think']:
                blocks.append(dict(kind='further',title='Stop and think',html=markup(stop['question']+'\n\n'+stop['answer'])))
            blocks.extend([dict(kind='mistake',html=markup(row['common_mistakes'])),dict(kind='tip',html=markup(row['exam_tip'])),
                           dict(kind='text',title='Summary',html=markup(row['summary']))])
            layout['sections'].append(dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier='extended' if papers==extended else 'core',paperNumbers=papers,
                intro=markup('\n\n'.join(row['objectives'])),blocks=blocks))

        def assessment(ident,title,minutes,items,intro,papers=all_papers,gated=False):
            section = lesson_paper(archive,prefix,'0580-inequalities-'+ident,title,minutes,items,intro,
                                   'extended' if papers==extended else 'core',markup,gated,operations_marks)
            for item,row in zip(section['blocks'][0]['questions'],items,strict=True):
                item['paperNumbers'] = paper_numbers(row)
                item['solution'] = markup(row['answer_display']+'\n\n'+row['solution'])
                if row.get('visuals'):
                    uid = row['id']
                    spec = row['visual_spec']
                    if uid in statements:
                        item['question'] += statements[uid]
                    else:
                        name, = row['visuals']
                        figure = public_diagram(archive,prefix,Path(name).name,slug)
                        alt = escape(description(spec),quote=True)
                        item['question'] += f'<p><img src="{figure["src"]}" alt="{alt}" width="{figure["width"]}" height="{figure["height"]}"></p>'
                    if graphic := row.get('solution_visual'):
                        data,width,height = source_figure(archive,prefix+graphic)
                        item['solutionGraphic'] = dict(svgBase64=b64encode(data).decode('ascii'),alt=description(spec,True),
                                                       width=width,height=height)
            return dict(section,paperNumbers=papers)

        first = lessons[active['one-sided-number-line']]['sections']
        final = lessons[active['bounded-number-line']]['sections']
        first.append(assessment('diagnostic','Prerequisite diagnostic',12,[row for row in rows if row['type']=='diagnostic'],
                                'Try the questions for your paper before starting the chapter.'))
        for name,papers in [('A',all_papers),('B',extended)]:
            test = [row for row in rows if row.get('assessment')==name]
            assert len(test)==10 and sum(row['marks'] for row in test)==30 and all(paper_numbers(row)==papers for row in test)
            final.append(assessment('test-'+name,'Chapter Test '+name,40,test,
                                    'Non-calculator ready. Allow 40 minutes for 30 marks. Show your working.',papers,True))
        mixed_ids = set(load('questions/Mixed_Practice.json')['question_ids']) - skipped.keys()
        mixed = sorted((row for row in rows if row['id'] in mixed_ids),key=lambda row:sha256(row['id'].encode()).hexdigest())
        assert len(mixed)==len(mixed_ids)
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values()),assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),assets=len(assets),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def sequence_text(text):
    notation = re.compile(r'\b([TUV])_(?:\((n[+−-]\d+)\)|(\d+|n))(?!\w)')

    def indexed(match):
        name,shift,index = match.groups()
        return r'\('+name+'_{'+(shift or index).replace('−','-')+'}'+r'\)'

    return equations_text(''.join(part if i%2 else notation.sub(indexed,part)
        for i,part in enumerate(re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S))))


def algebra_proportion_text(text):
    compact = re.compile(r'(?<![\w\\])(?:y\s*[=∝]\s*(?:k\s*)?(?:/\s*)?[∛√]?x[²³]?|xy\s*=\s*k|yx[²³]\s*=\s*k|k\s*=\s*y/x|[∛√]x)')

    def math(match):
        formula = match[0].replace('√x',r'\sqrt{x}').replace('∛x',r'\sqrt[3]{x}')
        formula = formula.replace('∝',r'\propto ').replace('²','^2').replace('³','^3')
        return r'\('+formula+r'\)'

    return equations_text(''.join(part if i%2 else compact.sub(math,part)
        for i,part in enumerate(re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text,flags=re.S))))


def generate_batch_practice(path, chapter):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'bf6cfe109a9e2cd5f3aca07c547e9a5579849e4616473139d60342b293510bc1'
    proportion = chapter==26
    slug = 'algebra-proportion' if proportion else 'sequences'
    section_prefix = '0580-proportion-' if proportion else '0580-sequences-'
    lab_kind = 'algebraProportionLab' if proportion else 'sequencesLab'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in bank['lessons']}
    markup = algebra_proportion_text if proportion else sequence_text
    all_papers,extended,calculator = [1,2,3,4],[2,4],[4]
    chapter_papers = extended if proportion else all_papers

    def papers(row):
        if proportion:
            assert row['tier']=='Extended'
            return calculator if row['calculator'] else extended
        assert row['tier'] in ('Core','Extended') and not row['calculator']
        return all_papers if row['tier']=='Core' else extended

    def fields(row):
        spec = row['answer']
        kind = spec['kind']
        if kind=='teacher_review':
            return []
        key = dict(key='answer',type='number')
        if kind=='ordered_list':
            return [dict(key,label='Terms in order',expected=json.dumps(spec['exact']),igcse_format={'kind':'ordered-values'})]
        if kind=='numeric':
            return [dict(key,label='Exact answer',expected=spec['exact'],igcse_format={'kind':'exact-rational'})]
        if proportion:
            assert kind=='expression' and spec['variable']=='x' and spec['domain']=='positive real values'
            return [dict(key,label='Formula for y',expected=spec['exact'].replace('**','^'),
                         igcse_format={'kind':'index-monomial','variables':['x'],'subject':'y'})]
        assert kind=='expression' and spec['variable']=='n' and spec['domain']=='positive integers'
        value = spec['exact'].replace('**','^')
        if re.search(r'\^\s*(?:n\b|\([^)]*\bn\b)',value):
            return [dict(key,label='Nth term in n',expected=value,igcse_format={'kind':'sequence-exponential'})]
        return [dict(key,label='Nth term in n',expected=value,type='polynomial',variables=['n'])]

    def marks(row):
        values = []
        for criterion in row['mark_scheme']:
            code,points,text = re.fullmatch(r'([MABR](\d+)):\s*(.+)',criterion).groups()
            values.append(dict(code=code,marks=int(points),description_html=markup(text)))
        assert sum(value['marks'] for value in values)==row['marks'],row['uid']
        return values

    def answer(row):
        spec = row['answer']
        return markup(spec['expected'] if spec['kind']=='teacher_review' else r'\('+spec['latex']+r'\)')

    def solution(row):
        return '<ol>'+''.join('<li>'+markup(step)+'</li>' for step in row['solution'])+'</ol>'

    def prompt(row):
        text = row['prompt']
        if proportion and row['answer']['kind']=='expression':
            text += r' Assume \(x>0\).'
        return markup(text)

    with ZipFile(path) as archive:
        prefix = '0580_Chapter26_Direct_and_inverse_proportion/' if proportion else '0580_Chapter25_Sequences/'
        load = lambda name: json.loads(archive.read(prefix+name))
        rows = load('question_bank/questions.json')
        source = load('lessons.json')
        tests = load('assessments/heldout_tests.json')
        assert [row['topic_slug'] for row in source]==list(active)
        assert len(rows)==len({row['uid'] for row in rows})==120
        assert all(row['source']=='original author-created' and not row.get('diagram') and not row.get('answer_diagram') for row in rows)
        seen = {normal(q['prompt_html']):q['id'] for q in bank['questions']}
        questions,skipped = {},{}
        for row in rows:
            uid = row['uid']
            fingerprint = normal(markup(row['prompt']))
            if kept := seen.get(fingerprint):
                skipped[uid] = kept
                continue
            seen[fingerprint] = uid
            checks = fields(row)
            assert bool(checks)==(row['grading']=='structured')
            mode = 'Calculator' if row['calculator'] else 'Non-calculator'
            title = 'Short answer' if checks else 'Written reasoning'
            if row['calculator']:
                title += ' · Calculator'
            questions[uid] = dict(id=uid,family_uid=uid,lesson=active[row['topic_slug']],
                title=title, collection='short' if checks else 'exam',
                fields=checks,marks=row['marks'],difficulty={'foundation':1,'application':2,'reasoning':3}[row['difficulty']],
                prompt_html=prompt(row),answer_html=answer(row),solution_html=solution(row),
                hint_html=markup(next(l['study_notes']['exam_tip'] for l in source if l['topic_slug']==row['topic_slug'])),
                parts=[dict(label='a',marking_criteria=marks(row))],paper_numbers=papers(row),
                verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}. {mode}.')

        lessons = {}
        for row in source:
            uid = row['topic_slug']
            model = row['model']
            note = row['study_notes']
            eligible = [q['uid'] for q in rows if q['topic_slug']==uid]
            assert eligible==row['practice_question_ids'] and len(eligible)==20
            examples,blocks = [],[dict(kind='key',html=markup(note['key_idea']))]
            for item in row['worked_examples']:
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=f'Worked example {len(examples)+1}',question=prompt(item),
                                     solution=[markup(step) for step in item['solution']]))
            check = row['stop_and_think']
            section_id = uid+'-owner'
            if checks := fields(check):
                blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=markup(check['prompt']),
                    fields=checks,hint=markup(note['exam_tip']),solution=solution(check)))
            else:
                blocks.append(dict(kind='further',title='Stop and think',html=markup(check['prompt'])+solution(check)))
            blocks.extend([dict(kind=lab_kind,id=uid+'-lab',lab=model['id'],title=model['title']),
                           dict(kind='mistake',html=markup(note['common_mistake'])),
                           dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=section_id,title=row['title'],label=row['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier=row['tier'].lower(),paperNumbers=all_papers if row['tier']=='Core' else extended,
                intro=markup(row['objective']),blocks=blocks)
            retrieval = next(q for q in rows if q['uid']==eligible[1])
            # The bundled sheet adds one retrieval question to the existing revision.
            previous = baseline[uid]['revision']
            revision = dict(body=previous['body']+'<h3>Quick check</h3>'+markup(retrieval['prompt']),
                            checks=previous['checks']+answer(retrieval),examTip=previous['examTip'])
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],revision=revision)

        def assessment(ident,title,minutes,items,intro,paper_numbers=chapter_papers,gated=False):
            questions = []
            for i,row in enumerate(items,1):
                marking = '<ul>'+''.join('<li>'+item['code']+' '+item['description_html']+'</li>' for item in marks(row))+'</ul>'
                questions.append(dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=prompt(row),
                                      solution=answer(row)+solution(row),marking=marking,paperNumbers=paper_numbers if gated else papers(row)))
            return dict(id=section_prefix+ident,title=title,label=title,minutes=minutes,level='further',
                syllabusTier='core' if paper_numbers==all_papers else 'extended',paperNumbers=paper_numbers,intro=markup(intro),
                blocks=[dict(kind='paperTest',id=section_prefix+ident,questions=questions,**({'gated':True} if gated else {}))])

        final = lessons[('igcse-0580-proportion-direct-linear' if proportion else 'igcse-0580-sequences-linear-nth')]['sections']
        assert [test['id'] for test in tests]==['A','B']
        test_options = [(calculator,36),(calculator,36)] if proportion else [(all_papers,27),(extended,29)]
        for test,(test_papers,total) in zip(tests,test_options,strict=True):
            name,items = test['id'],test['questions']
            assert len(items)==12 and sum(row['marks'] for row in items)==test['marks']==total
            if proportion:
                assert all(row['tier']=='Extended' for row in items) and sum(row['calculator'] for row in items)==6
            else:
                assert all(not row['calculator'] for row in items) and (name=='B' or all(row['tier']=='Core' for row in items))
            minutes,mode = (45,'Calculator allowed') if proportion else (40,'Non-calculator')
            final.append(assessment('test-'+name,'Chapter Test '+name,minutes,items,
                f'{mode}. Allow {minutes} minutes for {total} marks. Show your working.',test_papers,True))
        mixed = [row for row in rows if row['uid'] in questions and row['uid'][-4:] in {'Q006','Q009','Q012','Q018','Q020'}]
        mixed.sort(key=lambda row:sha256(row['uid'].encode()).hexdigest())
        final.append(assessment('mixed','Mixed practice',25,mixed,'Choose a method before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values())))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def generate_sequences(path):
    generate_batch_practice(path,25)


def generate_algebra_proportion(path):
    generate_batch_practice(path,26)


def practical_graph_description(diagram):
    def coordinates(points):
        return ', '.join(f'({x:g}, {y:g})' for x,y in points)

    axes = f"Horizontal axis: {diagram['xlabel']}. Vertical axis: {diagram['ylabel']}."
    if diagram['kind']=='blank':
        return f"Blank grid. {axes} Axis ranges: 0 to {diagram['xmax']} and 0 to {diagram['ymax']}."
    if diagram['kind']=='curve':
        whole = [(x,y) for x,y in diagram['points'] if x==int(x)]
        text = f"{axes} Curve readings at whole seconds: {coordinates(whole)}."
        if point := diagram.get('point'):
            text += f' Marked point: {coordinates([point])}.'
        if line := diagram.get('tangent'):
            (x0,y0),(x1,y1) = line
            slope = Fraction(y1-y0)/Fraction(x1-x0)
            visible = [(x,y0+slope*(x-x0)) for x,_ in whole if 0<=y0+slope*(x-x0)<=diagram['ymax']]
            first,last = visible[0],visible[-1]
            text += f' Drawn tangent passes through {coordinates([(float(x),float(y)) for x,y in (first,last)])}.'
        return text
    if second := diagram.get('second'):
        return f"{axes} Plan A, solid: {coordinates(diagram['points'])}. Plan B, dashed: {coordinates(second)}."
    return f"{axes} Straight segments join {coordinates(diagram['points'])}."


def generate_practical_graphs(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'bf6cfe109a9e2cd5f3aca07c547e9a5579849e4616473139d60342b293510bc1'
    slug = 'practical-graphs'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in bank['lessons']}
    prefix = '0580_Chapter27_Graphs_in_practical_situations/'
    all_papers,extended = [1,2,3,4],[2,4]
    section_prefix = '0580-practical-graphs-'

    def markup(text):
        return equations_text(text.replace('(v_start + v_end) × time / 2',
            r'\(\frac{v_{\text{start}}+v_{\text{end}}}{2}\times\text{time}\)'))

    def papers(row):
        assert row['tier'] in ('Core','Extended')
        options = all_papers if row['tier']=='Core' else extended
        return [p for p in options if p>=3] if row['calculator'] else options

    def fields(row):
        spec = row['answer']
        if spec['kind']=='teacher_review':
            return []
        assert spec['kind']=='numeric'
        unit = f" ({spec['unit']})" if spec.get('unit') else ''
        if tolerance := spec.get('tolerance'):
            assert 0<tolerance<=2 and row['diagram']['kind']=='curve' and row['diagram']['tangent']
            return [dict(key='answer',type='approximate',label='Estimated speed'+unit,expected=spec['exact'],
                         absolute_tolerance=tolerance,graph_estimate=True,minimum=0)]
        return [dict(key='answer',type='number',label='Exact answer'+unit,expected=spec['exact'],
                     igcse_format={'kind':'exact-rational'})]

    def prompt(row):
        text = row['prompt']
        spec = row['answer']
        if spec['kind']=='numeric' and '/' in spec['exact']:
            text += ' Give an exact value.'
        return markup(text)

    def answer(row):
        spec = row['answer']
        if spec['kind']=='teacher_review':
            return markup(spec['expected'])
        unit = (' '+spec['unit']) if spec.get('unit') else ''
        return markup(r'\('+spec['latex']+r'\)'+unit)

    def solution_steps(row):
        return [markup(step) for step in row['solution']]

    def solution(row):
        return '<ol>'+''.join('<li>'+step+'</li>' for step in solution_steps(row))+'</ol>'

    def criteria(row):
        marks = []
        for value in row['mark_scheme']:
            code,points,text = re.fullmatch(r'([MABR](\d+)):\s*(.+)',value).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(text)))
        assert sum(item['marks'] for item in marks)==row['marks'],row['uid']
        return marks

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records = load('question_bank/questions.json')
        assert len(records)==len({row['uid'] for row in records})==120
        sources = load('lessons.json')
        assert {row['topic_slug'] for row in sources}==active.keys()
        notes = {row['topic_slug']:row['study_notes'] for row in sources}
        assets,statements,questions,skipped = [],{},{},{}
        seen = {}
        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            drawing = row['diagram']
            fingerprint = (normal(markup(row['prompt'])),json.dumps(drawing,sort_keys=True))
            if kept := seen.get(fingerprint):
                skipped[uid] = kept
                continue
            seen[fingerprint] = uid
            label = practical_graph_description(drawing)
            statements[uid] = bank_diagram(archive,prefix,row['diagram_asset'],uid,'STATEMENT',assets,slug,escape(label,quote=True))
            support = solution(row)
            if graphic := row.get('answer_diagram_asset'):
                alt = practical_graph_description(row['answer_diagram'])
                support += bank_diagram(archive,prefix,graphic,uid,'SOLUTION',assets,slug,escape(alt,quote=True))
            check = fields(row)
            assert bool(check)==(row['grading']=='structured')
            title = ('Graph estimate' if row['answer'].get('tolerance') else 'Short answer') if check else 'Written graph work'
            mode = 'Calculator' if row['calculator'] else 'Non-calculator'
            questions[uid] = dict(id=uid,family_uid=uid,lesson=active[topic],
                title=title+(' · Calculator' if row['calculator'] else ''),collection='short' if check else 'exam',
                fields=check,marks=row['marks'],difficulty={'foundation':1,'application':2,'reasoning':3}[row['difficulty']],
                prompt_html=prompt(row)+statements[uid],answer_html=answer(row),solution_html=support,
                hint_html=markup(notes[topic]['exam_tip']),parts=[dict(label='a',marking_criteria=criteria(row))],
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}. {mode}.')

        def statement(row):
            uid = row['uid']
            if uid in statements:
                return statements[uid]
            data,w,h = source_figure(archive,prefix+row['diagram_asset'])
            public = Path('public/assets/study/0580')/slug/'stage12g'/Path(row['diagram_asset']).name
            public.parent.mkdir(parents=True,exist_ok=True)
            public.write_bytes(data)
            alt = escape(practical_graph_description(row['diagram']),quote=True)
            return f'<figure><img src="/{public.relative_to("public").as_posix()}" alt="{alt}" width="{w}" height="{h}"></figure>'

        def written(row,index):
            updated = dict(id=row['uid'],title=f'Question {index}',marks=row['marks'],question=prompt(row)+statement(row),
                           solution=answer(row)+solution(row),paperNumbers=papers(row))
            updated['marking'] = '<ul>'+''.join(f'<li>{item["code"]} {item["description_html"]}</li>' for item in criteria(row))+'</ul>'
            if graphic := row.get('answer_diagram_asset'):
                data,w,h = source_figure(archive,prefix+graphic)
                updated['solutionGraphic'] = dict(svgBase64=b64encode(data).decode('ascii'),
                    alt=practical_graph_description(row['answer_diagram']),width=w,height=h)
            return updated

        lessons = {}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],source['model']
            section_id = uid+'-owner'
            examples,blocks = [],[dict(kind='key',html=markup(note['key_idea']))]
            for item in source['worked_examples']:
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=f'Worked example {len(examples)+1}',
                    question=prompt(item)+statement(item),solution=solution_steps(item)))
            check = source['stop_and_think']
            if auto := fields(check):
                blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=prompt(check)+statement(check),
                    fields=auto,hint=markup(note['exam_tip']),solution=solution(check)))
            else:
                blocks.append(dict(kind='paperTest',id=section_id+'-draw',questions=[dict(written(check,1),title='Try it on paper')]))
            blocks.extend([dict(kind='practicalGraphsLab',id=section_id+'-lab',lab=model['id'],title=model['title']),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=section_id,title=source['title'],label=source['title'],minutes=15,level='core',
                requirementStatus='required',syllabusTier=source['tier'].lower(),paperNumbers=all_papers if source['tier']=='Core' else extended,
                intro=markup(source['objective']),blocks=blocks)
            previous = baseline[uid]['revision']
            revision = dict(previous,examTip=previous['examTip']+markup(note['exam_tip']))
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],revision=revision)

        def assessment(ident,title,minutes,items,intro,applicable=all_papers,gated=False):
            questions = [written(row,i) for i,row in enumerate(items,1)]
            if gated:
                for item in questions:
                    item['paperNumbers'] = applicable
            return dict(id=section_prefix+ident,title=title,label=title,minutes=minutes,level='further',
                syllabusTier='core' if applicable==all_papers else 'extended',paperNumbers=applicable,intro=markup(intro),
                blocks=[dict(kind='paperTest',id=section_prefix+ident,questions=questions,**({'gated':True} if gated else {}))])

        anchor = lessons['igcse-0580-practical-graphs-conversion']['sections']
        tests = load('assessments/heldout_tests.json')
        for test,(name,applicable,marks,minutes) in zip(tests,[('A',all_papers,20,25),('B',[4],23,30)],strict=True):
            items = test['questions']
            assert test['id']==name and len(items)==9 and sum(row['marks'] for row in items)==test['marks']==marks
            assert sum(row['calculator'] for row in items)==(0 if name=='A' else 4)
            assert all(set(applicable)<=set(papers(row)) for row in items)
            mode = 'Non-calculator' if name=='A' else 'Calculator allowed'
            anchor.append(assessment('test-'+name,'Chapter Test '+name,minutes,items,
                f'{mode}. Allow {minutes} minutes for {marks} marks. Show your working.',applicable,True))
        mixed = [row for row in records if row['uid'] in questions and row['uid'][-4:] in {'Q002','Q005','Q009','Q018','Q024'}]
        mixed.sort(key=lambda row:sha256(row['uid'].encode()).hexdigest())
        anchor.append(assessment('mixed','Mixed practice',25,mixed,'Use the axes and units before opening the worked solution.'))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values()),assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),assets=len(assets),skipped=skipped,
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def generate_graphs_of_functions(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '08552ac2d66859cdc86ab94bf1c20c00012819138afd3cde129dfe17267070d6'
    slug = 'graphs-of-functions'
    prefix = '0580_Chapter28_Graphs_of_functions/'
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    all_papers,extended,calculator = [1,2,3,4],[2,4],[3,4]
    entries = r'(?:\\\([^\n]*?\\\)|\?)(?:, (?:\\\([^\n]*?\\\)|\?))*'
    grid_table = re.compile(r'\bx: ('+entries+r'); y: ('+entries+r')\.?(?!\S)')

    def markup(text):
        if match := grid_table.search(text):
            x,y = (re.findall(r'\\\(.*?\\\)|\?',entry) for entry in match.groups())
            assert len(x)==len(y)>1
            header = ''.join('<th scope="col">'+equations_text(cell).removeprefix('<p>').removesuffix('</p>')+'</th>' for cell in x)
            cells = ''.join('<td>'+equations_text(cell).removeprefix('<p>').removesuffix('</p>')+'</td>' for cell in y)
            table = '<div class="table-scroll"><table><thead><tr><th scope="row">Input x</th>'+header+'</tr></thead>'
            table += '<tbody><tr><th scope="row">Output y</th>'+cells+'</tr></tbody></table></div>'
            return equations_text(text[:match.start()].strip())+table+equations_text(text[match.end():].strip())
        return equations_text(text)

    def papers(row):
        assert row['tier'] in ('Core','Extended')
        options = all_papers if row['tier']=='Core' else extended
        return [n for n in options if n>=3] if row['calculator'] else options

    def fields(row):
        spec = row['answer']
        kind = spec['kind']
        if kind=='teacher_review':
            return []
        key = spec['exact']
        if tolerance := spec.get('tolerance'):
            graph = row['diagram']
            axis = 'y' if row['oracle']['type']=='evaluate' else 'x'
            assert abs(tolerance-graph[axis+'tick']/10)<1e-9
            fmt = dict(kind='graph-reading',tolerance=tolerance,interval=graph[axis+'lim'])
            if kind=='unordered_set':
                fmt['roots'] = True
                key = json.dumps(key)
            label = 'All distinct x-values' if kind=='unordered_set' else 'Estimated value'
        elif kind=='ordered_list':
            fmt, label, key = dict(kind='ordered-values'),'Missing values in table order',json.dumps(key)
        else:
            assert kind=='numeric'
            fmt = dict(kind='exact-rational')
            label = 'First whole hour' if row['oracle']['type']=='whole_threshold' else 'Exact answer'
        return [dict(key='answer',type='number',label=label,expected=key,igcse_format=fmt)]

    def prompt(row):
        text = row['prompt']
        if row['uid']=='M4U-0580-PKG28-06-Q005':
            text = text.replace('a negative exponent','a fractional exponent')
        return markup(text)

    def solution(row):
        steps = row['solution']
        if row['uid']=='M4U-0580-PKG28-06-Q005':
            steps = [steps[0],r'The exponent \(\frac12\) denotes a square root. Here the output is positive.',steps[1]]
        return [markup(value) for value in steps]

    def answer(row):
        spec = row['answer']
        return markup(r'\('+spec['latex']+r'\)' if 'latex' in spec else spec['expected'])

    def solution_list(row):
        return '<ol>'+''.join('<li>'+step+'</li>' for step in solution(row))+'</ol>'

    def criteria(row):
        marks = []
        for item in row['mark_scheme']:
            code,points,text = re.fullmatch(r'([MABR](\d+)):\s*(.+)',item).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(text)))
        assert sum(item['marks'] for item in marks)==row['marks'],row['uid']
        return marks

    def alt(graph):
        lo,hi = graph['xlim']
        bottom,top = graph['ylim']
        name = 'Blank coordinate grid' if graph['kind']=='blank' else 'Function graph'
        scale = f'{name}. Horizontal x-axis from {lo:g} to {hi:g}. Vertical y-axis from {bottom:g} to {top:g}.'
        scale += f' Minor divisions: {graph["xtick"]/5:g} horizontally and {graph["ytick"]/5:g} vertically.'
        if points := graph.get('points'):
            scale += ' Marked points: '+', '.join(f'({x:g}, {y:g})' for x,y in points)+'.'
        if points := graph.get('comparison'):
            scale += ' Dashed line through '+ ' and '.join(f'({x:g}, {y:g})' for x,y in points)+'.'
        return scale

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records = load('question_bank/questions.json')
        sources = load('lessons.json')
        tests = load('assessments/heldout_tests.json')
        reserve = load('assessments/extension_reserve.json')
        assert len(records)==140 and len(reserve)==3
        uid_sets = [{row['uid'] for row in group} for group in [records,reserve,*[test['questions'] for test in tests]]]
        assert sum(map(len,uid_sets))==len(set.union(*uid_sets))==168
        assert {row['topic_slug'] for row in sources}==active.keys()
        notes = {row['topic_slug']:row['study_notes'] for row in sources}
        statements,questions,assets,seen = {},{},[],set()
        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            signature = (normal(prompt(row)),json.dumps(row['diagram'],sort_keys=True))
            assert signature not in seen,uid
            seen.add(signature)
            statement = ''
            if graphic := row.get('diagram_asset'):
                statement = bank_diagram(archive,prefix,graphic,uid,'STATEMENT',assets,slug,escape(alt(row['diagram']),quote=True))
            statements[uid] = statement
            support = solution_list(row)
            if graphic := row.get('answer_diagram_asset'):
                support += bank_diagram(archive,prefix,graphic,uid,'SOLUTION',assets,slug,escape(alt(row['answer_diagram']),quote=True))
            check = fields(row)
            title = ('Graph reading' if row['answer'].get('tolerance') else 'Short answer') if check else 'Written graph work'
            mode = 'Calculator' if row['calculator'] else 'Non-calculator'
            questions[uid] = dict(id=uid,family_uid=uid,lesson=active[topic],title=title+(' · Calculator' if row['calculator'] else ''),
                collection='short' if check else 'exam',fields=check,marks=row['marks'],
                difficulty={'foundation':1,'application':2,'reasoning':3}[row['difficulty']],
                prompt_html=prompt(row)+statement,answer_html=answer(row),solution_html=support,
                hint_html=markup(notes[topic]['exam_tip']),parts=[dict(label='a',marking_criteria=criteria(row))],
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}. {mode}.')

        def statement_for(row):
            uid = row['uid']
            if uid in statements:
                return statements[uid]
            if not (asset := row.get('diagram_asset')):
                return ''
            data,w,h = source_figure(archive,prefix+asset)
            public = Path('public/assets/study/0580')/slug/('edition-'+Path(asset).name.lower())
            public.parent.mkdir(parents=True,exist_ok=True)
            public.write_bytes(data)
            caption = escape(alt(row['diagram']),quote=True)
            return f'<figure><img src="/{public.relative_to("public").as_posix()}" alt="{caption}" width="{w}" height="{h}"></figure>'

        def written(row,index):
            item = dict(id=row['uid'],title=f'Question {index}',marks=row['marks'],question=prompt(row)+statement_for(row),
                        solution=answer(row)+solution_list(row),paperNumbers=papers(row))
            item['marking'] = '<ul>'+''.join(f'<li>{mark["code"]} {mark["description_html"]}</li>' for mark in criteria(row))+'</ul>'
            if graphic := row.get('answer_diagram_asset'):
                data,w,h = source_figure(archive,prefix+graphic)
                item['solutionGraphic'] = dict(svgBase64=b64encode(data).decode('ascii'),alt=alt(row['answer_diagram']),width=w,height=h)
            return item

        lessons = {}
        editorial_sections = {'Independent construction','Core/Extended boundary','Syllabus scope','Avoid leakage'}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],source['model']
            section_id = uid+'-owner'
            tier = source['tier'].lower()
            blocks = [dict(kind='key',html=markup(note['key_idea']))]
            blocks.extend(dict(kind='text',title=step['title'],html=markup(step['body']))
                          for step in note['sections'] if step['title'] not in editorial_sections)
            examples = []
            for item in source['worked_examples']:
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                title = f'Worked example {len(examples)+1}'+(' · Calculator' if item['calculator'] else '')
                examples.append(dict(title=title,question=prompt(item)+statement_for(item),solution=solution(item)))
            blocks.append(dict(kind='functionGraphsLab',id=section_id+'-lab',lab=active[uid],title=model['title']))
            stop = source['stop_and_think']
            assert set(papers(stop))<=set(all_papers if tier=='core' else extended)
            if auto := fields(stop):
                # The calculator stop is retained in the authored Paper 4 practice bank.
                if not stop['calculator']:
                    blocks.append(dict(kind='check',id=section_id+'-check',title='Your turn',prompt=prompt(stop)+statement_for(stop),
                        fields=auto,hint=markup(note['exam_tip']),solution=solution_list(stop)))
            else:
                blocks.append(dict(kind='paperTest',id=section_id+'-check',questions=[dict(written(stop,1),title='Try it on paper')]))
            blocks.extend([dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=section_id,title=source['title'],label=source['title'],minutes=20,level='core',requirementStatus='required',
                syllabusTier=tier,paperNumbers=all_papers if tier=='core' else extended,intro=markup(source['objective']),blocks=blocks)
            prev = baseline[uid]['revision']
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],revision=dict(prev,examTip=prev['examTip']+markup(note['exam_tip'])))

        def assessment(ident,title,minutes,rows,intro,applicable,gated=False):
            key = '0580-graphs-functions-'+ident
            items = [written(row,i) for i,row in enumerate(rows,1)]
            if gated:
                for item in items:
                    item['paperNumbers'] = applicable
            return dict(id=key,title=title,label=title,minutes=minutes,level='further',
                syllabusTier='extended' if applicable==[4] else 'core',paperNumbers=applicable,intro=markup(intro),
                blocks=[dict(kind='paperTest',id=key,questions=items,**({'gated':True} if gated else {}))])

        anchor = lessons['igcse-0580-graphs-functions-straight-lines']['sections']
        for test,(name,paper,number,total,minutes) in zip(tests,[('A',calculator,12,29,36),('B',[4],13,33,42)],strict=True):
            rows = test['questions']
            assert test['id']==name and len(rows)==number and sum(row['marks'] for row in rows)==test['marks']==total
            assert all(set(paper)<=set(papers(row)) for row in rows)
            anchor.append(assessment('test-'+name,'Chapter Test '+name,minutes,rows,
                f'Calculator allowed. Allow {minutes} minutes for {total} marks. Show your working.',paper,True))
        mixed = [row for row in records if row['uid'][-4:] in {'Q003','Q007','Q011','Q016','Q020'}]
        mixed.sort(key=lambda row:sha256(row['uid'].encode()).hexdigest())
        anchor.append(assessment('mixed','Mixed practice',30,mixed,'Read the axes and check the domain before opening a solution.',all_papers))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values()),assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),assets=len(assets),
                          checks=Counter(q['fields'][0]['type'] if q['fields'] else 'written' for q in questions.values()))))


def generate_sketching_curves(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '5df94548e19098942354b9c4055ee31396318cc317900a3edfb41b046b01541c'
    slug = 'sketching-curves'
    prefix = '0580_Chapter29_Sketching_curves/'
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    all_papers, extended = [1,2,3,4],[2,4]
    markup = equations_text

    def papers(row):
        assert not row['calculator'] and row['tier'] in ('Core','Extended')
        return all_papers if row['tier']=='Core' else extended

    def fields(items):
        checks = []
        for i,item in enumerate(items,1):
            kind,expected,label = (item[k] for k in ('kind','exact','label'))
            label = label.removesuffix(' (set; type empty if none)')
            check = dict(key='feature'+str(i),label=label)
            if kind=='choice':
                choices = {f'option{n}':markup(option) for n,option in enumerate(item['options'],1)}
                value = f'option{item["options"].index(expected)+1}'
                check.update(type='choice',options=choices,expected=value)
            else:
                fmt = dict(kind={'numeric':'exact-feature','ordered_list':'exact-coordinate-pair','unordered_set':'exact-root-set'}[kind])
                if kind=='numeric' and label in ('Symmetry line x-value','Vertical asymptote x-value','Horizontal asymptote y-value','y-intercept value'):
                    fmt['axis'] = 'x' if 'x-value' in label else 'y'
                check.update(type='number',expected=expected if isinstance(expected,str) else json.dumps(expected),igcse_format=fmt)
            checks.append(check)
        return checks

    def prompt(row):
        text = row['prompt']
        if row['grading']=='structured':
            text = text.replace(' Use the equation and justify each feature.',' Work out your reasons on paper.')
        return markup(text)

    def display_fields(items):
        values = []
        for item in items:
            if item['kind']=='choice':
                value = item['exact']
            elif item['kind']=='unordered_set' and not item['exact']:
                value = 'No real x-intercepts'
            else:
                value = r'\('+item['latex']+r'\)'
            values.append('<li>'+markup(item['label'].removesuffix(' (set; type empty if none)')+' = '+value)+'</li>')
        return '<ul>'+''.join(values)+'</ul>' if values else ''

    def answer(row):
        spec = row['answer']
        return (markup(spec['expected']) if spec.get('expected') else '')+display_fields(spec.get('fields',[]))

    def steps(row):
        return [markup(step) for step in row['solution']]

    def solution_list(steps):
        return '<ol>'+''.join('<li>'+step+'</li>' for step in steps)+'</ol>'

    def criteria(row):
        marks = []
        for item in row['mark_scheme']:
            code,points,text = re.fullmatch(r'([MABR](\d+)):\s*(.+)',item).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(text)))
        assert sum(item['marks'] for item in marks)==row['marks'],row['uid']
        return marks

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records = load('question_bank/questions.json')
        sources = load('lessons.json')
        tests = load('assessments/heldout_tests.json')
        held = [r for test in tests for r in test['questions']]
        examples = [r for lesson in sources for r in lesson['worked_examples']]
        assert len(records)==120 and len(examples)==12 and len(held)==22
        assert len({r['uid'] for r in records+examples+held})==154
        assert {row['topic_slug'] for row in sources}==active.keys()
        notes = {row['topic_slug']:row['study_notes'] for row in sources}
        questions,seen,statements,assets = {},set(),{},[]

        def caption(asset,role):
            if asset.endswith('-axes.svg'):
                return 'Blank sketch axes'
            data,_,_ = source_figure(archive,prefix+asset)
            root = ElementTree.fromstring(data)
            labels = [node.text for node in root.iter('{http://www.w3.org/2000/svg}text') if node.text and node.text not in ('x','y')]
            title = 'Reference sketch' if role=='SOLUTION' else 'Sketch on coordinate axes'
            return title+('. Marked features: '+', '.join(labels)+'.' if labels else '')

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            signature = (topic,row['skill'],row['oracle']['expression'],normal(prompt(row)))
            assert signature not in seen,uid
            seen.add(signature)
            statement = ''
            if graphic := row.get('diagram_asset'):
                statement = bank_diagram(archive,prefix,graphic,uid,'STATEMENT',assets,slug,escape(caption(graphic,'STATEMENT'),quote=True))
            statements[uid] = statement
            support = solution_list(steps(row))
            if graphic := row.get('answer_diagram_asset'):
                support += bank_diagram(archive,prefix,graphic,uid,'SOLUTION',assets,slug,escape(caption(graphic,'SOLUTION'),quote=True))
            checks = fields(row['answer'].get('fields',[])) if row['grading']=='structured' else []
            marks = criteria(row)
            if checks:
                assert len(checks)==len(marks) and all(mark['marks']==1 for mark in marks),uid
                parts = [dict(label=chr(97+i),marking_criteria=[mark]) for i,mark in enumerate(marks)]
            else:
                parts = [dict(label='a',marking_criteria=marks)]
            questions[uid] = dict(id=uid,family_uid=uid,lesson=active[topic],title='Feature check' if checks else 'Written sketch work',
                collection='short' if checks else 'exam',fields=checks,marks=row['marks'],
                difficulty={'foundation':1,'standard':2,'exam':3}[row['difficulty']],
                prompt_html=prompt(row)+statement,answer_html=answer(row),solution_html=support,
                hint_html=markup(notes[topic]['exam_tip']),parts=parts,paper_numbers=papers(row),
                verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}. Non-calculator.')

        def public_asset(asset):
            data,w,h = source_figure(archive,prefix+asset)
            target = Path('public/assets/study/0580')/slug/('edition-'+Path(asset).name.lower())
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
            return dict(src='/'+target.relative_to('public').as_posix(),width=w,height=h)

        def public_art(asset,role):
            if not asset:
                return ''
            info = public_asset(asset)
            label = escape(caption(asset,role),quote=True)
            return f'<p><img src="{info["src"]}" alt="{label}" width="{info["width"]}" height="{info["height"]}"></p>'

        def written(row,index):
            uid = row['uid']
            statement = statements[uid] if uid in statements else public_art(row.get('diagram_asset'),'STATEMENT')
            item = dict(id=uid,title=f'Question {index}',marks=row['marks'],question=prompt(row)+statement,
                        solution=answer(row)+solution_list(steps(row)),paperNumbers=papers(row))
            item['marking'] = '<ul>'+''.join(f'<li>{mark["code"]} {mark["description_html"]}</li>' for mark in criteria(row))+'</ul>'
            if graphic := row.get('answer_diagram_asset'):
                data,w,h = source_figure(archive,prefix+graphic)
                item['solutionGraphic'] = dict(svgBase64=b64encode(data).decode('ascii'),alt=caption(graphic,'SOLUTION'),width=w,height=h)
            return item

        lessons = {}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],source['interactive_model']
            section_id = uid+'-owner'
            blocks = [dict(kind='key',html=markup(note['key_idea']))]
            chosen = source['worked_examples']
            cover = chosen[0]['answer_diagram_asset']
            blocks.append(dict(kind='figure',figure=dict(**public_asset(cover),alt=caption(cover,'SOLUTION'),caption=prompt(chosen[0]))))
            blocks.extend(dict(kind='text',title=step['title'],html=markup(step['body'])) for step in note['sections'])
            examples = []
            for item in chosen:
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=f'Worked sketch {len(examples)+1}',question=prompt(item)+public_art(item['diagram_asset'],'STATEMENT'),
                    solution=steps(item)+[public_art(item['answer_diagram_asset'],'SOLUTION')]))

            variants = []
            for case in model['variants']:
                axes,reference = public_asset(case['axes_asset']),public_asset(case['reference_asset'])
                assert (axes['width'],axes['height'])==(reference['width'],reference['height'])==(640,400)
                check = dict(kind='check',id=case['id']+'-features',title='Predict the features',prompt=markup(case['formula']),
                    fields=fields(case['fields']),hint=markup(note['exam_tip']),solution=solution_list([markup(step) for step in case['explanation']]))
                variants.append(dict(id=case['id'],axes=axes['src'],reference=reference['src'],check=check))
            blocks.extend([dict(kind='sketchCurvesLab',id=section_id+'-lab',lessonId=uid,title=model['title'],variants=variants),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            assert len(variants)==10
            tier = source['tier'].lower()
            section = dict(id=section_id,title=source['title'],label=source['title'],minutes=25,level='core',requirementStatus='required',
                syllabusTier=tier,paperNumbers=all_papers if tier=='core' else extended,intro=markup(source['objective']),blocks=blocks)
            prev = baseline[uid]['revision']
            lessons[uid] = dict(sections=[section],examples=examples,extraPractice=[],revision=dict(prev,examTip=prev['examTip']+markup(note['exam_tip'])))

        def assessment(ident,title,minutes,rows,intro,applicable,gated=False):
            key = '0580-sketch-curves-'+ident
            items = [written(row,i) for i,row in enumerate(rows,1)]
            if gated:
                for item in items:
                    item['paperNumbers'] = applicable
            return dict(id=key,title=title,label=title,minutes=minutes,level='further',
                syllabusTier='extended' if applicable==extended else 'core',paperNumbers=applicable,intro=markup(intro),
                blocks=[dict(kind='paperTest',id=key,questions=items,**({'gated':True} if gated else {}))])

        anchor = lessons['igcse-0580-sketch-lines']['sections']
        for test,(name,paper,number,total,minutes) in zip(tests,[('A',all_papers,6,25,30),('B',extended,16,79,95)],strict=True):
            rows = test['questions']
            assert test['id']==name and len(rows)==number and sum(row['marks'] for row in rows)==test['total_marks']==total
            assert all(set(paper)<=set(papers(row)) for row in rows)
            anchor.append(assessment('test-'+name,'Chapter Test '+name,minutes,rows,
                f'Non-calculator. Allow {minutes} minutes for {total} marks. Show your working.',paper,True))
        mixed = [row for row in records if row['uid'][-4:] in {'Q003','Q007','Q011','Q016','Q020'}]
        mixed.sort(key=lambda row:sha256(row['uid'].encode()).hexdigest())
        anchor.append(assessment('mixed','Mixed practice',30,mixed,'Identify the family and predict its features before sketching.',all_papers))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=list(questions.values()),assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    print(json.dumps(dict(sha256=digest,imported=len(questions),assets=len(assets),
                          structured=sum(bool(q['fields']) for q in questions.values()))))


def generate_differentiation(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'e36b502cf129158fbb5bb7bf3b652a9999796320570850e6c0dc40b0dad51c6a'
    slug, prefix = 'differentiation', '0580_Chapter30_Differentiation/'
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    statements = {normal(q['prompt_html']) for q in legacy['questions']}

    def markup(text):
        text = text.replace(r'f\prime(a)', "f'(a)")
        pieces = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])', text)
        for i in range(0,len(pieces),2):
            piece = pieces[i].replace('dy/dx=0', r'\(\frac{dy}{dx}=0\)').replace('dy/dx = 0', r'\(\frac{dy}{dx}=0\)')
            pieces[i] = piece.replace('dy/dx', r'\(\frac{dy}{dx}\)').replace('y = mx + c', r'\(y=mx+c\)')
        return equations_text(''.join(pieces))

    def prompt(row):
        text = row['prompt'].replace('all stationary point.', 'the stationary point.')
        if any(f['label']=='Left stationary point x' for f in row['answer']['fields']):
            text = text.replace('all stationary points.', 'both stationary points, in increasing order of x.')
        if row['skill'] == 'tangent_equation':
            text = text.replace('Find the equation', r'Find \(\frac{dy}{dx}\), the gradient at the given point and the equation')
        return markup(text)

    def papers(row):
        assert row['tier']=='Extended'
        return [4] if row['calculator'] else [2,4]

    def criteria(row):
        marks = []
        for line in row['mark_scheme']:
            code,points,description = re.fullmatch(r'([MABR](\d+)):\s*(.+)',line).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(item['marks'] for item in marks)==row['marks'],row['uid']
        return marks

    def rubric(marks):
        return '<ul>'+''.join(f'<li>{mark["code"]} {mark["description_html"].removeprefix("<p>").removesuffix("</p>")}</li>' for mark in marks)+'</ul>'

    def steps(row):
        return [markup(step) for step in row['solution']]

    def solution(row):
        return '<ol>'+''.join('<li>'+step+'</li>' for step in steps(row))+'</ol>'

    labels = {'dy/dx':'Derivative expression','Tangent RHS (mx+c)':'Tangent expression (right side of y = mx + c)'}

    def checks(row):
        result = []
        for i,field in enumerate(row['answer']['fields'],1):
            kind,expected,label = (field[k] for k in ('kind','exact','label'))
            label = labels.get(label,label)
            if kind=='polynomial':
                result.append(dict(key=f'answer{i}', label=label, type='polynomial', variables=['x'], expected=expected.replace('**','^')))
            else:
                assert kind=='numeric'
                if label=='y-intercept value':
                    result.append(dict(key=f'answer{i}',label='y-intercept coordinates',type='number',expected=json.dumps(['0',expected]),
                                       igcse_format=dict(kind='exact-coordinate-pair')))
                else:
                    result.append(dict(key=f'answer{i}',label=label,type='number',expected=expected,igcse_format=dict(kind='exact-feature')))
        return result

    def summary(row):
        items = []
        for field in row['answer']['fields']:
            label = labels.get(field['label'],field['label'])
            value = field['exact'] if field['kind']=='choice' else r'\('+field['latex']+r'\)'
            items.append('<li>'+markup(label+(': approximately ' if field['kind']=='estimate' else ': ')+value)
                         .removeprefix('<p>').removesuffix('</p>')+'</li>')
        return '<ul>'+''.join(items)+'</ul>'

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records = load('question_bank/questions.json')
        sources = load('lessons.json')
        tests = load('assessments/heldout_tests.json')
        held = [row for test in tests for row in test['questions']]
        examples = [row for lesson in sources for row in lesson['worked_examples']]
        assert len(records)==120 and len(examples)==10 and len(held)==20
        assert len({r['uid'] for r in records+examples+held})==150
        assert {row['topic_slug'] for row in sources}==active.keys()
        for row in records+examples+held:
            key = normal(prompt(row))
            assert key not in statements,row['uid']
            statements.add(key)

        notes = {row['topic_slug']:row['study_notes'] for row in sources}
        questions,assets,question_art = [],[],{}

        def caption(row,role):
            if row['skill'] in ('draw_tangent','read_tangent'):
                if role=='SOLUTION':
                    return 'Reference tangent with two points and a rise/run triangle'
                if row['skill']=='read_tangent':
                    return 'Curve with point P and two marked points on its tangent'
                return 'Curve and point P for constructing a tangent'
            if role=='STATEMENT':
                return 'Coordinate grid for sketching the curve'
            return 'Reference curve with labelled stationary points'

        def public_art(row,role):
            asset = row['diagram_asset' if role=='STATEMENT' else 'answer_diagram_asset']
            if not asset:
                return ''
            data,w,h = source_figure(archive,prefix+asset)
            target = Path('public/assets/study/0580')/slug/('edition-'+Path(asset).name.lower())
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
            return f'<p><img src="/{target.relative_to("public").as_posix()}" alt="{caption(row,role)}" width="{w}" height="{h}"></p>'

        def graphic(row,role):
            if asset := row['diagram_asset' if role=='STATEMENT' else 'answer_diagram_asset']:
                data,w,h = source_figure(archive,prefix+asset)
                return dict(svgBase64=b64encode(data).decode('ascii'),alt=caption(row,role),width=w,height=h)

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            statement,support = '',solution(row)
            if art := row['diagram_asset']:
                statement = bank_diagram(archive,prefix,art,uid,'STATEMENT',assets,slug,caption(row,'STATEMENT'))
            if art := row['answer_diagram_asset']:
                support += bank_diagram(archive,prefix,art,uid,'SOLUTION',assets,slug,caption(row,'SOLUTION'))
            question_art[uid] = statement
            fields = checks(row) if row['grading']=='structured' else []
            marks = criteria(row)
            if fields:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(marks)+'</details>'
                parts = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(field['label']))])
                         for i,field in enumerate(fields)]
            else:
                parts = [dict(label='a',marking_criteria=marks)]
            title = {'read_tangent':'Read the tangent gradient','draw_tangent':'Draw and measure the tangent',
                'differentiate':'Differentiate the expression','evaluate_gradient':'Find the gradient',
                'gradient_locations':'Find both locations','unknown_coefficient':'Find the coefficient',
                'stationary_coordinates':'Find stationary coordinates','classify':'Classify and justify the turns',
                'sketch':'Sketch the curve with its turns','tangent_equation':'Find the tangent equation'}[row['skill']]
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=title,
                collection='short' if fields else 'exam',fields=fields,marks=len(fields) if fields else row['marks'],
                difficulty={'foundation':1,'standard':2,'exam':3}[row['difficulty']],prompt_html=prompt(row)+statement,
                solution_html=support,answer_html=summary(row),hint_html=markup(notes[topic]['exam_tip']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. Extended. E2.12.'))

        lessons = {}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],source['interactive_model']
            prev = baseline[uid]
            blocks = [dict(kind='key',html=markup(note['key_idea']))]
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            worked = []
            for row in source['worked_examples']:
                blocks.append(dict(kind='example',index=len(worked),tryFirst=True))
                worked.append(dict(title=f'Worked example {len(worked)+1}',question=prompt(row)+public_art(row,'STATEMENT'),
                    solution=steps(row)+([public_art(row,'SOLUTION')] if row['answer_diagram_asset'] else [])))
            # Show a learning figure before the model without giving away a Try-first example.
            figure_row = next((row for row in records if row['topic_slug']==uid and row['skill']=='read_tangent'),None)
            if figure_row:
                blocks.insert(1,dict(kind='text',html=question_art[figure_row['uid']]))
            blocks.extend([dict(kind='igcseDifferentiationLab',id=uid+'-lab',title=model['title'],lab=active[uid],
                                introduction=model['description']),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section_id = uid+'-owner'
            section = dict(id=section_id,title=source['title'],label=source['title'],minutes=25,level='core',requirementStatus='required',
                syllabusTier='extended',paperNumbers=[2,4],intro=markup(source['objective']),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=worked,
                revision=dict(prev['revision'],examTip=prev['revision']['examTip']+markup(note['exam_tip'])))

        staff_papers = []
        for test,name,total in zip(tests,['A','B'],[45,44],strict=True):
            assert test['id']==name and sum(row['marks'] for row in test['questions'])==test['total_marks']==total
            items = []
            for i,row in enumerate(test['questions'],1):
                item = dict(id=row['uid'], title=f'Question {i}', marks=row['marks'], question=prompt(row),
                            solution=summary(row)+solution(row),marking=rubric(criteria(row)))
                for role,key in [('STATEMENT','statementGraphic'),('SOLUTION','solutionGraphic')]:
                    if image := graphic(row,role):
                        item[key] = image
                items.append(item)
            staff_papers.append(dict(id=name,title=f'Chapter Test {name}',calculatorPolicy=test['calculator_policy'],marks=total,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff_papers)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets))))


def generate_functions(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '2b7f0f4950e2382666ceae525312b7b968702d5cf1191ac42ed856bd66d06ce8'
    slug, prefix = 'functions', '0580_Chapter31_Functions/'
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    statements = {normal(q['prompt_html']) for q in legacy['questions']}
    titles = {
        'compare_composites':'Compare the two orders', 'composite_quadratic_equation':'Solve the quadratic composition',
        'equal_function_values':'Find where the outputs agree', 'excluded_input':'Find the excluded input',
        'finite_range':'Find the distinct outputs', 'interval_range':'Find the interval range',
        'inverse_domain_range':'Swap domain and range', 'inverse_equation':'Solve the inverse equation',
        'inverse_exponential_value':'Reverse the exponential output', 'inverse_value':'Find the inverse value',
        'linear_inverse':'Find the linear inverse', 'mapping_read':'Read the mapping diagram',
        'negative_substitution':'Substitute a negative input', 'nonlinear_fraction_composite':'Compose as one fraction',
        'not_one_to_one':'Justify whether an inverse exists', 'numeric_composite':'Evaluate the composition',
        'quadratic_range':'Find the quadratic range boundary', 'rational_composite':'Simplify the rational composition',
        'rational_equation':'Solve and check the denominator', 'rational_inverse':'Find the rational inverse',
        'reflection':'Reflect the point across the diagonal', 'restricted_inverse':'Choose the inverse branch',
        'restricted_value':'Evaluate the permitted branch', 'self_composite':'Compose the function with itself',
        'self_composite_equation':'Solve the repeated composition', 'solve_value':'Find the original input',
        'sqrt_domain':'Find the square-root boundary', 'symbolic_substitution':'Substitute a whole expression',
        'two_inputs':'Find both inputs',
    }

    def markup(text):
        parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text)
        for i in range(1,len(parts),2):
            parts[i] = re.sub(r'\+\s*-','-',parts[i])
        return equations_text(''.join(parts))

    def criteria(row):
        marks = []
        for entry in row['mark_scheme']:
            code,points,description = re.fullmatch(r'([MABR](\d+)):\s*(.+)',entry).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'],row['uid']
        return marks

    def items_html(items):
        return ''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)

    def rubric(marks):
        return '<ul>'+items_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks])+'</ul>'

    def steps(row):
        return [markup(step) for step in row['solution']]

    def summary(row):
        values = [markup(f['label']+' = '+(f['exact'] if f['kind']=='choice' else r'\('+f['latex']+r'\)'))
                  for f in row['answer']['fields']]
        return '<ul>'+items_html(values)+'</ul>'

    def checks(row):
        fields = row['answer']['fields']
        if row['skill'] in ('reflection','finite_range'):
            pair = row['skill']=='reflection'
            return [dict(key='answer1',label='Coordinates on the inverse graph' if pair else 'Distinct outputs in increasing order',
                         type='number',expected=json.dumps([field['exact'] for field in fields]),
                         igcse_format=dict(kind='exact-coordinate-pair' if pair else 'ordered-values'))]
        result = []
        for i,field in enumerate(fields,1):
            kind,expected,label = (field[key] for key in ('kind','exact','label'))
            question = dict(key=f'answer{i}',label=label)
            if kind=='polynomial':
                question.update(type='polynomial',variables=['x'],expected=expected)
            elif kind=='choice':
                # Vary the presentation order independently of the correct option.
                choices = field['options'][::-1] if int(row['uid'][-3:]) % 2 else field['options']
                question.update(type='choice',expected=f'option{choices.index(expected)+1}',
                                options={f'option{j}':option.capitalize() for j,option in enumerate(choices,1)})
            else:
                assert kind=='number'
                question.update(type='number',expected=expected,igcse_format=dict(kind='exact-feature',**({'axis':'x'} if label=='x' else {})))
            result.append(question)
        return result

    def mapping_caption(row):
        data = row['oracle']
        return 'Mapping arrows: '+ '; '.join(f'{x} maps to {y}' for x,y in zip(data['inputs'],data['outputs'],strict=True))+'.'

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests = (load(name) for name in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json'))
        examples = [row for source in sources for row in source['worked_examples']]
        held = [row for test in tests for row in test['questions']]
        assert (len(records),len(examples),len(held))==(120,12,24)
        assert len({row['uid'] for row in records+examples+held})==156
        assert {source['topic_slug'] for source in sources}==active.keys()
        known = set()
        for row in records+examples+held:
            assert row['tier']=='Extended' and row['syllabus']=='E2.13' and not row['calculator']
            prompt = normal(markup(row['prompt']))
            fingerprint = (row['skill'],json.dumps(row['oracle'],sort_keys=True))
            assert prompt not in statements and fingerprint not in known,row['uid']
            statements.add(prompt)
            known.add(fingerprint)

        notes = {source['topic_slug']:source['study_notes'] for source in sources}
        questions,assets = [],[]
        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            statement = ''
            if art := row['diagram_asset']:
                statement = bank_diagram(archive,prefix,art,uid,'STATEMENT',assets,slug,escape(mapping_caption(row),quote=True))
            fields = checks(row) if row['grading']=='auto_final_teacher_method' else []
            marks = criteria(row)
            support = '<ol>'+items_html(steps(row))+'</ol>'
            if fields:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(marks)+'</details>'
                parts = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(field['label']))])
                         for i,field in enumerate(fields)]
            else:
                parts = [dict(label='a',marking_criteria=marks)]
            assert len(fields)!=1 or fields[0]['type']!='choice'
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=titles[row['skill']],
                collection='short' if fields else 'exam',fields=fields,marks=len(fields) if fields else row['marks'],
                difficulty={'foundation':1,'standard':2,'exam':3}[row['difficulty']],
                prompt_html=markup(row['prompt'])+statement,answer_html=summary(row),solution_html=support,
                hint_html=markup(notes[topic]['exam_tip']),parts=parts,paper_numbers=[2,4],
                verification=f'Original owner item {uid}. Extended. E2.13. Non-calculator.'))

        lessons = {}
        names = ('Function machine','Range and endpoints','Reflect an inverse','Choose an inverse branch','Composition machine','Solve by intersecting')
        for source,title in zip(sources,names,strict=True):
            uid = source['topic_slug']
            note = notes[uid]
            data,w,h = source_figure(archive,prefix+note['diagram_asset'])
            target = Path('public/assets/study/0580')/slug/('edition-'+Path(note['diagram_asset']).name)
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
            figure = dict(src='/'+target.relative_to('public').as_posix(),width=w,height=h,alt=note['diagram_caption'],caption=markup(note['diagram_caption']))
            blocks = [dict(kind='key',html=markup(note['key_idea'])),dict(kind='figure',figure=figure)]
            blocks.extend(dict(kind='text',title=section['title'],html=markup(section['body'])) for section in note['sections'])
            worked = []
            for row in source['worked_examples']:
                blocks.append(dict(kind='example',index=len(worked),tryFirst=bool(worked)))
                worked.append(dict(title=titles[row['skill']],question=markup(row['prompt']),solution=steps(row)))
            blocks.extend([dict(kind='igcseFunctionsLab',id=uid+'-lab',title=title,lab=active[uid]),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=uid+'-owner',title=source['title'],label=source['title'],minutes=25,level='core',
                           requirementStatus='required',syllabusTier='extended',paperNumbers=[2,4],intro=markup(source['objective']),blocks=blocks)
            prev = baseline[uid]['revision']
            lessons[uid] = dict(sections=[section],examples=worked,revision=dict(prev,examTip=prev['examTip']+markup(note['exam_tip'])))

        staff_papers = []
        for test,name in zip(tests,['A','B'],strict=True):
            assert test['id']==name and len(test['questions'])==12 and sum(row['marks'] for row in test['questions'])==test['total_marks']==28
            items = []
            for i,row in enumerate(test['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+'<ol>'+items_html(steps(row))+'</ol>',marking=rubric(criteria(row)))
                if asset := row['diagram_asset']:
                    data,w,h = source_figure(archive,prefix+asset)
                    item['statementGraphic'] = dict(svgBase64=b64encode(data).decode('ascii'),alt=mapping_caption(row),width=w,height=h)
                items.append(item)
            staff_papers.append(dict(id=name,title=f'Chapter Test {name}',calculatorPolicy=test['calculator_policy'],marks=28,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff_papers)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets))))


def generate_coordinate_geometry(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '09fa24698b82b9d06a66a65eee729d75786fbd74b32fd9cf26cf770785cc6da6'
    slug, prefix = 'coordinate-geometry', '0580_Chapter32_Coordinate_geometry/'
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    all_papers = [1,2,3,4]
    titles = {
        'bisector':'Find the perpendicular bisector','bisector_intercept':'Find the bisector and its intercept',
        'coordinate_gradient':'Find gradient from coordinates','draw_line':'Draw the line on the interval',
        'general_plot':'Draw the general-form line','general_read_mc':'Read the gradient and intercept',
        'general_to_slope':'Rearrange into slope–intercept form','graph_equation_prediction':'Read and use the line equation',
        'grid_gradient':'Measure signed gradient','length_exact':'Find the exact length','length_rounded':'Round the length',
        'line_from_grid':'Find the equation from the graph','line_point_gradient':'Use a point and gradient',
        'midpoint':'Find the midpoint','missing_coordinate':'Find the missing coordinate','missing_endpoint':'Find the other endpoint',
        'parallel_intercept':'Find the parallel line and its intercept','parallel_through_point':'Find the parallel line',
        'parallel_vertical':'Find the parallel vertical line','perpendicular_from_points':'Use a gradient and its perpendicular',
        'perpendicular_horizontal':'Find a horizontal perpendicular line','perpendicular_through_point':'Find the perpendicular line',
        'perpendicular_vertical':'Find a vertical perpendicular line','plot_coordinates':'Plot and label two points',
        'quadrants':'Identify the quadrant','read_coordinates':'Read the coordinates','read_mc':'Read the gradient and intercept',
        'slope_to_general':'Write a primitive integer equation','table_plot':'Complete the table and draw the line',
        'vertical_equation':'Read the vertical line equation',
    }
    model_titles = {
        'coordinates':'Coordinate locator','drawing-lines':'Line constructor','grid-gradients':'Signed gradient triangle',
        'coordinate-gradients':'Two-point gradient','midpoint-length':'Midpoint and distance','equations':'Gradient and intercept',
        'general-form-lines':'General form converter','parallel':'Parallel line translator','perpendicular':'90° rotation',
        'perpendicular-bisectors':'Perpendicular bisector',
    }

    def markup(text,row=None):
        if row and row['skill']=='slope_to_general':
            text = re.sub(r'\b1\.0\s*(?=y\b)','',text)
            text = re.sub(r'(?<=\d)\.0\b','',text)
        text = text.replace('−4 ≤ x ≤ 4',r'\(-4\leq x\leq 4\)').replace('−2, 0, 2',r'\(-2,0,2\)')
        return equations_text(text)

    def papers(row):
        assert row['tier'] in ('Core & Extended','Extended')
        if row['tier']=='Core & Extended':
            return [3,4] if row['calculator'] else all_papers
        return [4] if row['calculator'] else [2,4]

    def criteria(row):
        marks = []
        for entry in row['mark_scheme']:
            code,points,description = re.fullmatch(r'([MABR](\d+)):\s*(.+)',entry).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'],row['uid']
        return marks

    def list_html(items,tag):
        return '<'+tag+'>'+''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)+'</'+tag+'>'

    def steps(row):
        return [markup(step,row) for step in row['solution']]

    def summary(row):
        items = []
        for f in row['answer']['fields']:
            value = f['exact'] if f['kind'] in ('manual','choice') else r'\('+f['latex']+r'\)'
            items.append(markup(f['label']+': '+value,row))
        return list_html(items,'ul')

    def checks(row):
        fields = row['answer']['fields']
        if any(field['kind']=='manual' for field in fields):
            return []
        checks = []
        index = 0
        while index < len(fields):
            field = fields[index]
            label,kind,expected = (field[k] for k in ('label','kind','exact'))
            item = dict(key='answer'+str(len(checks)+1),label=label)
            if label in ('x','Part (a): x') and index+1<len(fields) and fields[index+1]['label']==label[:-1]+'y':
                p = 'Midpoint coordinates' if row['skill'] in ('midpoint','bisector_intercept') else 'Coordinates (x, y)'
                item.update(label=p,type='number',expected=json.dumps([expected,fields[index+1]['exact']]),
                            igcse_format=dict(kind='exact-coordinate-pair'))
                index += 1
            elif kind=='line':
                expected = re.sub(r'(?<=\d)\.0\b','',expected) if field['form']=='general' else expected
                item.update(type='equation',variables=['x','y'],expected=expected,form='line-'+field['form'])
            else:
                fmt = dict(kind='exact-feature')
                if kind=='estimate':
                    assert '2 decimal places' in row['prompt'] and field['tolerance']==0.004999999
                    fmt = dict(kind='decimal-form',places=2)
                elif kind=='choice':
                    assert expected=='undefined'
                    fmt = dict(kind='undefined-gradient')
                elif 'intercept' in label:
                    fmt['axis'] = 'y' if label=='y-intercept' else 'x'
                else:
                    assert kind in ('number','manual_exact')
                item.update(type='number',expected=expected,igcse_format=fmt)
            checks.append(item)
            index += 1
        return checks

    def pair(point):
        return '('+', '.join(map(str,point))+')'

    def caption(row,role):
        skill,oracle = row['skill'],row['oracle']
        if role=='SOLUTION':
            return 'Reference coordinate diagram for '+titles[skill].lower()+'.'
        if skill in ('draw_line','table_plot','plot_coordinates','general_plot'):
            return 'Blank labelled coordinate axes for the construction.'
        if 'point' in oracle and skill in ('quadrants','read_coordinates'):
            return 'On the coordinate grid, point P is at '+pair(oracle['point'])+'.'
        if skill=='grid_gradient':
            return 'The grid shows A at '+pair(oracle['A'])+' and B at '+pair(oracle['B'])+'.'
        if 'line' in oracle:
            slope,intercept = oracle['line']
            if slope is None:
                points = [(intercept,0),(intercept,2)]
            else:
                m,c = Fraction(slope),Fraction(intercept)
                points = [(x,m*x+c) for x in range(-8,9) if abs(m*x+c)<=8]
            if len(points)>1:
                return 'The grid shows a straight line through '+pair(points[0])+' and '+pair(points[-1])+'.'
        return 'Labelled coordinate grid for this problem.'

    with ZipFile(path) as archive:
        load = lambda name:json.loads(archive.read(prefix+name))
        records,sources,tests = (load(name) for name in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json'))
        examples = [row for source in sources for row in source['worked_examples']]
        held = [row for test in tests for row in test['questions']]
        assert (len(records),len(examples),len(held))==(168,20,26)
        assert len({row['uid'] for row in records+examples+held})==214
        assert {source['topic_slug'] for source in sources}==active.keys()
        signatures = {(row['skill'],json.dumps(row['oracle'],sort_keys=True)) for row in records+examples+held}
        assert len(signatures)==214
        notes = {source['topic_slug']:source['study_notes'] for source in sources}
        questions,assets = [],[]

        def public_art(row,key,role):
            if not (asset := row[key]):
                return ''
            data,w,h = source_figure(archive,prefix+asset)
            target = Path('public/assets/study/0580')/slug/('edition-'+Path(asset).name.lower())
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
            return f'<p><img src="/{target.relative_to("public").as_posix()}" alt="{escape(caption(row,role),quote=True)}" width="{w}" height="{h}"></p>'

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            statement = markup(row['prompt'],row)
            support = list_html(steps(row),'ol')
            for key,role in [('diagram_asset','STATEMENT'),('answer_diagram_asset','SOLUTION')]:
                if asset := row[key]:
                    image = bank_diagram(archive,prefix,asset,uid,role,assets,slug,escape(caption(row,role),quote=True))
                    if role=='STATEMENT':
                        statement += image
                    else:
                        support += image
            fields,marks = checks(row),criteria(row)
            if fields:
                rubric = list_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks],'ul')
                support += '<details><summary>Suggested marks for written working</summary>'+rubric+'</details>'
                parts = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(field['label']))])
                         for i,field in enumerate(fields)]
            else:
                parts = [dict(label='a',marking_criteria=marks)]
            codes = [row['syllabus'].replace('C/E',tier) for tier in ('C','E')] if 'C/E' in row['syllabus'] else [row['syllabus']]
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=titles[row['skill']],
                collection='short' if fields else 'exam',fields=fields,marks=len(fields) if fields else row['marks'],
                difficulty={'foundation':1,'standard':2,'exam':3}[row['difficulty']],prompt_html=statement,
                answer_html=summary(row),solution_html=support,hint_html=markup(notes[topic]['exam_tip']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {", ".join(codes)}.'))

        lessons = {}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],source['interactive_model']
            blocks = [dict(kind='key',html=markup(note['key_idea']))]
            blocks.extend(dict(kind='text',title=section['title'],html=markup(section['body'])) for section in note['sections'])
            worked = []
            for row in source['worked_examples']:
                blocks.append(dict(kind='example',index=len(worked),tryFirst=bool(worked)))
                figure = public_art(row,'answer_diagram_asset','SOLUTION')
                worked.append(dict(title=titles[row['skill']],question=markup(row['prompt'],row)+public_art(row,'diagram_asset','STATEMENT'),
                                   solution=steps(row)+([figure] if figure else [])))
            blocks.extend([dict(kind='igcseCoordinatesLab',id=uid+'-lab',title=model_titles[model['id']],lab=model['id']),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            tier = 'extended' if source['tier']=='Extended' else 'core'
            section = dict(id=uid+'-owner',title=source['title'],label=source['title'],minutes=25,level='core',
                           requirementStatus='required',syllabusTier=tier,paperNumbers=[2,4] if tier=='extended' else all_papers,
                           intro=markup(source['objective']),blocks=blocks)
            prev = baseline[uid]['revision']
            lessons[uid] = dict(sections=[section],examples=worked,revision=dict(prev,examTip=prev['examTip']+markup(note['exam_tip'])))

        staff_papers = []
        for test,name in zip(tests,['A','B'],strict=True):
            assert test['id']==name and len(test['questions'])==13 and sum(r['marks'] for r in test['questions'])==test['total_marks']==33
            assert sum(r['marks'] for r in test['questions'] if r['tier']=='Core & Extended')==test['core_marks']==12
            items = []
            for i,row in enumerate(test['questions'],1):
                marks = criteria(row)
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt'],row),
                            solution=summary(row)+list_html(steps(row),'ol'),paperNumbers=[3,4] if row['tier']=='Core & Extended' else [4],
                            marking=list_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks],'ul'))
                for key,role,target in [('diagram_asset','STATEMENT','statementGraphic'),('answer_diagram_asset','SOLUTION','solutionGraphic')]:
                    if asset := row[key]:
                        data,w,h = source_figure(archive,prefix+asset)
                        item[target] = dict(svgBase64=b64encode(data).decode('ascii'),alt=caption(row,role),width=w,height=h)
                items.append(item)
            staff_papers.append(dict(id=name,title=f'Chapter Test {name}',calculatorPolicy=test['calculator_policy'],
                                     marks=33,coreMarks=12,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.2.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff_papers)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets))))


def generate_geometry(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'b00aa64d135bb13ac36942771fc6349c8b86df912ffa813f858db6157a2feae2'
    slug, prefix = 'geometry', '0580_Chapter33_Geometry/'
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    all_papers = [1,2,3,4]
    # These cases ask for the same geometric fact or the same calculation
    # with the same givens as the existing chapter, including subquestions.
    duplicate_groups = {
        '01': [4,7,8,9,10,11,12,16,19,20,22],
        '02': [1,2,3,4,5,6,7,8,9,10,12,19,22,23],
        '03': [1,5,9],
        '10': [9],
        '12': [1,2,5,6,9],
        '13': [1,2,5,6,9,10,12],
        '14': [6,10],
    }
    duplicates = {f'M4U-0580-PKG33-{topic}-Q{n:03}' for topic,items in duplicate_groups.items() for n in items}
    titles = {
        'plane-figures':'Recognise a plane figure','solids-circle-terms':'Identify a solid or circle feature',
        'geometrical-constructions':'Measure or construct a figure','nets-of-solids':'Reason from a net',
        'scale-and-bearings':'Use a scale or bearing','similar-lengths':'Match corresponding lengths',
        'similar-areas-volumes':'Use area and volume scale factors','plane-symmetry':'Use reflection and rotation',
        'solid-symmetry':'Identify solid symmetry','angle-facts':'Use the angle facts',
        'parallel-line-angles':'Use angles on parallel lines','polygon-angles':'Find polygon angles',
        'circle-core-theorems':'Use a diameter or tangent','circle-angle-theorems':'Apply the circle-angle theorems',
        'circle-chords-tangents':'Reason with chords and tangents',
    }

    def markup(text):
        # Keep angle names and degree measurements in the same notation
        # across the question, solution and explanation.
        parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',text)
        for i in range(0,len(parts),2):
            chunk = re.sub(r'(?:\bAngle\s+|∠)([A-Z]{3})',r'\\(\\angle \1\\)',parts[i])
            parts[i] = re.sub(r'(?<![\w.])(\d+(?:\.\d+)?)°',r'\\(\1^\\circ\\)',chunk)
        return equations_text(''.join(parts))

    def core(row):
        return row['tier']=='Core & Extended' and row.get('uid')!='M4U-0580-PKG33-01-W014'

    def papers(row,assessment=False):
        assert row['tier'] in ('Core & Extended','Extended')
        return ([3,4] if assessment else all_papers) if core(row) else ([4] if assessment else [2,4])

    def list_html(items,tag):
        return '<'+tag+'>'+''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)+'</'+tag+'>'

    def criteria(row):
        marks = []
        for entry in row['mark_scheme']:
            code,points,description = re.fullmatch(r'([MABR](\d+)):\s*(.+)',entry).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'],row['uid']
        return marks

    def rubric(marks):
        return list_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks],'ul')

    def summary(row):
        return list_html([markup(f['label']+': '+f['exact']) for f in row['answer']['fields']],'ul')

    def steps(row):
        return [markup(step) for step in row['solution']]

    def checks(row):
        source = row['answer']['fields']
        if any(f['kind']=='manual' and f['label']!='Geometrical reason' for f in source):
            return []
        result = []
        for f in source:
            kind,label,expected = (f[k] for k in ('kind','label','exact'))
            if kind=='manual':
                continue
            if kind=='text':
                if re.fullmatch(r'\d{3}',expected) and 'bearing' in label.lower():
                    assert int(expected)<360
                    fmt = dict(kind='three-figure-bearing')
                elif re.fullmatch(r'\d+:\d+',expected):
                    fmt = dict(kind='integer-ratio')
                else:
                    fmt = dict(kind='geometry-term',**({'aliases':f['aliases']} if f.get('aliases') else {}))
            else:
                assert kind=='number'
                fmt = dict(kind='geometry-number')
                if unit := re.search(r'\((degrees|cm|km|cm²|cm³)\)$',label):
                    fmt['unit'] = unit[1]
                if f.get('tolerance',0)>1e-6:
                    assert f['tolerance'] in (0.1,2) and row['skill']=='geometrical-constructions'
                    fmt['tolerance'] = f['tolerance']
            result.append(dict(key='answer'+str(len(result)+1),label=label,type='number',expected=expected,igcse_format=fmt))
        return result

    def caption(row,role):
        skill = row['skill']
        return ('Reference diagram for ' if role=='SOLUTION' else 'Question diagram for ')+titles[skill].lower()+'.'

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests,models = (load(name) for name in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json','assets/models.json'))
        examples = [r for lesson in sources for r in lesson['worked_examples']]
        held = [r for test in tests for r in test['questions']]
        assert (len(records),len(examples),len(held),len(models))==(241,30,30,15)
        assert len({r['uid'] for r in records+examples+held})==301
        assert {r['topic_slug'] for r in sources}=={r['topic_slug'] for r in models}==active.keys()
        assert duplicates<={r['uid'] for r in records}
        notes = {r['topic_slug']:r['study_notes'] for r in sources}
        questions,assets = [],[]
        target = Path('public/assets/study/0580')/slug
        target.mkdir(parents=True,exist_ok=True)

        def public_asset(data,w,h,alt,name):
            (target/name).write_bytes(data)
            return dict(src='/'+(target/name).relative_to('public').as_posix(),width=w,height=h,alt=alt)

        def image_html(fig):
            return f'<figure><img src="{fig["src"]}" alt="{escape(fig["alt"],quote=True)}" width="{fig["width"]}" height="{fig["height"]}"></figure>'

        def public_art(row,key,role):
            if not (asset := row[key]):
                return ''
            data,w,h = source_figure(archive,prefix+asset)
            return image_html(public_asset(data,w,h,caption(row,role),'edition-'+Path(asset).name.lower()))

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            if uid in duplicates:
                continue
            assert not row['calculator']
            statement = markup(row['prompt'])
            support = list_html(steps(row),'ol')
            for key,role in [('diagram_asset','STATEMENT'),('answer_diagram_asset','SOLUTION')]:
                if asset := row[key]:
                    diagram = bank_diagram(archive,prefix,asset,uid,role,assets,slug,escape(caption(row,role),quote=True))
                    if role=='STATEMENT':
                        statement += diagram
                    else:
                        support += diagram
            fields,marks = checks(row),criteria(row)
            if fields:
                if any(f['kind']=='manual' for f in row['answer']['fields']):
                    statement += '<p>Record the geometrical reason on paper for review.</p>'
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(marks)+'</details>'
                parts = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(field['label']))])
                         for i,field in enumerate(fields)]
            else:
                parts = [dict(label='a',marking_criteria=marks)]
            syllabus = row['syllabus']
            codes = ', '.join(syllabus.replace('C/E',tier) for tier in ('C','E')) if 'C/E' in syllabus else syllabus
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=titles[row['skill']],collection='short' if fields else 'exam',
                fields=fields,marks=len(fields) if fields else row['marks'],difficulty={'foundation':1,'standard':2,'exam-style':3}[row['difficulty']],
                prompt_html=statement,answer_html=summary(row),solution_html=support,hint_html=markup(notes[topic]['exam_tip']),parts=parts,paper_numbers=papers(row),
                verification=f'Original owner item {uid}. {row["tier"]}. {codes}.'))

        model_by_lesson = {m['topic_slug']:m for m in models}
        lessons = {}
        for source in sources:
            uid = source['topic_slug']
            note,model = notes[uid],model_by_lesson[uid]
            variants = []
            for i,case in enumerate(model['states'],1):
                key = f'geometry-model-{model["id"]}-{i:02}'
                def model_art(source,label):
                    data,w,h = validated_figure(source.encode(),key)
                    name = f'edition-model-{sha256(data).hexdigest()[:20]}.svg'
                    if key=='geometry-model-scale-and-bearings-10' and label.startswith('Reference'):
                        # Separate the two north labels at a bearing of 355°.
                        original = b'x="186.073" y="13.000"'
                        assert data.count(original)==1
                        data = data.replace(original,b'x="164.073" y="13.000"')
                    return public_asset(data,w,h,label,name)
                fig = model_art(case['svg'],model['title']+' · '+case['label'])
                solution = markup(case['feedback'])
                if case['reveal_svg']:
                    solution += image_html(model_art(case['reveal_svg'],'Reference diagram · '+case['label']))
                variant = dict(id=key,label=case['label'],prediction=markup(case['prediction']),figure=fig,solution=solution)
                if model['id']=='geometrical-constructions':
                    a,b,c = (int(n) for n in re.fullmatch(r'AB (\d+), AC (\d+), BC (\d+)',case['label']).groups())
                    assert abs(b-c)<a<b+c and max(a,b,c)<=9
                    variant['construction'] = [a,b,c]
                variants.append(variant)
            blocks = [dict(kind='key',html=markup(note['key_idea']))]
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            worked,extended_examples = [],[]
            for row in source['worked_examples']:
                example = dict(kind='example',index=len(worked),tryFirst=bool(worked))
                (extended_examples if core(source) and not core(row) else blocks).append(example)
                figure = public_art(row,'answer_diagram_asset','SOLUTION')
                worked.append(dict(title=f'Worked example {len(worked)+1}',question=markup(row['prompt'])+public_art(row,'diagram_asset','STATEMENT'),
                                   solution=steps(row)+([figure] if figure else [])))
            blocks.extend([dict(kind='igcseGeometryLab',id=uid+'-lab',lessonId=uid,title=model['title'],description=model['description'],variants=variants),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            tier = 'core' if core(source) else 'extended'
            section = dict(id=uid+'-owner',title=source['title'],label=source['title'],minutes=25,level='core',requirementStatus='required',
                           syllabusTier=tier,paperNumbers=papers(source),intro=markup(source['objective']),blocks=blocks)
            sections = [section]
            if extended_examples:
                sections.append(dict(section,id=uid+'-extended-example',title='Congruent figures',label='Congruent figures',minutes=5,
                                     syllabusTier='extended',paperNumbers=[2,4],intro='',blocks=extended_examples))
            prev = baseline[uid]['revision']
            lessons[uid] = dict(sections=sections,examples=worked,revision=dict(prev,examTip=prev['examTip']+markup(note['exam_tip'])))
        assert sum(len(b['variants']) for l in lessons.values() for s in l['sections'] for b in s['blocks'] if b['kind']=='igcseGeometryLab')==138

        staff_papers = []
        for test,name in zip(tests,['A','B'],strict=True):
            assert test['id']==name and len(test['questions'])==15 and sum(r['marks'] for r in test['questions'])==test['total_marks']==35
            assert sum(r['marks'] for r in test['questions'] if core(r))==test['core_marks']==25
            items = []
            for i,row in enumerate(test['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+list_html(steps(row),'ol'),marking=rubric(criteria(row)),paperNumbers=papers(row,True))
                for key,role,graphic in [('diagram_asset','STATEMENT','statementGraphic'),('answer_diagram_asset','SOLUTION','solutionGraphic')]:
                    if asset := row[key]:
                        data,w,h = source_figure(archive,prefix+asset)
                        item[graphic] = dict(svgBase64=b64encode(data).decode('ascii'),alt=caption(row,role),width=w,height=h)
                items.append(item)
            staff_papers.append(dict(id=name,title=f'Chapter Test {name}',calculatorPolicy=test['calculator_policy'],
                                     marks=35,coreMarks=25,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff_papers)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets),duplicates=len(duplicates))))


def generate_mensuration(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'c7dbf308a8b90301444b8bd87f21d610048e9cdfea6c6e9a729d6795c9154169'
    slug, prefix = 'mensuration', '0580_Chapter34_Mensuration/'
    legacy = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in legacy['lessons']}
    lesson_prefix = 'igcse-0580-mensuration-'
    sector_id, circle_id = (lesson_prefix+key for key in ('sectors','circles'))
    titles = {
        'metric':('Convert to a smaller unit','Convert to a larger unit','Combine masses','Subtract lengths','Convert grams to kilograms'),
        'units':('Convert square units','Convert cubic units','Convert volume to capacity','Convert cubic centimetres to litres','Convert square kilometres'),
        'flat':('Find rectangle area','Find triangle area','Find parallelogram area','Find trapezium area','Find perpendicular height'),
        'edges':('Find rectangle perimeter','Find the width','Find parallelogram perimeter','Find the missing edge','Find the equal sides'),
        'notch':('Find the area after a cut','Trace the notch','Find the area of a ring','Add a semicircular region','Trace a curved boundary'),
        'circles':('Find circumference','Find circle area','Find the diameter','Round a circumference','Find area from circumference'),
        'sectors':('Find arc length','Find sector area','Find sector perimeter','Find sector area and arc length','Find the sector angle'),
        'prisms':('Find triangular prism volume','Find cylinder volume','Find prism length','Find tank capacity','Use a sector cross-section'),
        'prism-surface':('Find cuboid surface area','Find an open cylinder surface','Find curved cylinder area','Find a closed cylinder surface','Find the prism surface'),
        'cones':('Find cone volume','Find a cone surface','Find pyramid volume','Find a pyramid surface','Use the slant height'),
        'spheres':('Find sphere volume','Find closed hemisphere area','Find hemisphere volume','Find the sphere radius','Compare sphere volumes'),
        'solids':('Add the volumes','Find the exposed surface','Remove a cylindrical hole','Find the surface of a hollow cylinder','Find the material left over'),
        'frustum':('Recover the full and removed heights','Subtract two cone volumes','Find the frustum surfaces','Find a pyramid-frustum volume','Find a pyramid-frustum surface'),
    }

    def markup(value):
        # Keep dimensions and the source's exact pi coefficients in KaTeX.
        tokens = re.compile(r'(?:(?:\d+(?:\.\d+)?)?π(?:/\d+)?|\d+(?:\.\d+)?°|(?:mm|cm|km|m)[²³]|√\([^()]+\)|√\d+|θ(?:/360)?|×|÷|≈)(?![A-Za-z])')
        def tex(match):
            v = match[0].replace('π',r'\pi').replace('°',r'^\circ').replace('θ',r'\theta')
            v = v.replace('×',r'\times').replace('÷',r'\div').replace('≈',r'\approx')
            if v.endswith(('²','³')):
                v = r'\mathrm{'+v[:-1]+'}^'+('2' if v.endswith('²') else '3')
            if v.startswith('√'):
                v = r'\sqrt{'+v[1:].strip('()')+'}'
            if '/' in v:
                v = r'\frac{'+v.replace('/','}{')+'}'
            return r'\('+v+r'\)'
        value = re.sub(r'(?<=\d) (?=\d{3}\b)','',value)
        rendered = equations_text(tokens.sub(tex,value))
        symbols = str.maketrans({'²':'^2','³':'^3','−':'-','π':r'\pi ','½':r'\frac{1}{2}','⅓':r'\frac{1}{3}'})
        return re.sub(r'\\\((.*?)\\\)',lambda m:r'\('+m[1].translate(symbols)+r'\)',rendered)

    def list_html(items, tag):
        return '<'+tag+'>'+''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)+'</'+tag+'>'

    def core(row):
        assert row['tier'] in ('Core & Extended','Extended')
        return row['tier']=='Core & Extended'

    def papers(row, assessment=False):
        return ([3,4] if core(row) else [4]) if assessment or row['calculator'] else ([1,2,3,4] if core(row) else [2,4])

    def criteria(row):
        marks = []
        for mark in row['mark_scheme']:
            code, points, description = re.fullmatch(r'([MAB](\d+)):\s*(.+)',mark).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'], row['uid']
        return marks

    def rubric(marks):
        return list_html([mark['code']+' '+mark['description_html'] for mark in marks],'ul')

    def fields(row):
        result = []
        for f in row['answer']['fields']:
            suffix = re.search(r'\(([^()]+)\)$',f['label'])
            unit = {'litres':'L','ml':'mL'}.get(suffix[1],suffix[1]) if suffix else None
            assert unit in (None,'mm','cm','m','km','g','kg','cm²','m²','km²','mm³','cm³','m³','L','mL','°','$'), f
            assert f['kind'] in ('number','pi') and f.get('precision') in (None,'3sf'), f
            mode = 'pi' if f['kind']=='pi' else 'rounded' if f.get('precision') or 'nearest dollar' in row['prompt'] else 'number'
            fmt = dict(kind='mensuration-value',notation=mode,**({'unit':unit} if unit else {}))
            label = f['label'] + (' · 3 s.f.' if f.get('precision') else ' · nearest dollar' if mode=='rounded' else ' · exact π' if mode=='pi' else '')
            result.append(dict(key='answer'+str(len(result)+1),label=label,type='number',expected=f['exact'],igcse_format=fmt))
        return result

    def summary(row):
        return list_html([markup(f['label']+' · '+f['exact']) for f in row['answer']['fields']],'ul')

    def steps(row):
        return [markup(step) for step in row['solution']]

    def fix_open_cylinder(data):
        if b'<title>Open top; circular base only</title>' not in data:
            return data
        radius = re.search(rb'<line\b[^>]*/><text\b[^>]*>r = [\d.]+</text>',data)
        aperture = re.search(rb'<ellipse\b[^>]* fill="white"[^>]*/>',data)
        assert radius and aperture and radius.end()<aperture.start()
        return data[:radius.start()]+aperture[0]+data[radius.start():aperture.start()]+data[aperture.end():]

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests,models = (load(name) for name in ('question_bank/questions.json','lessons.json',
                                                              'assessments/heldout_tests.json','assets/models.json'))
        examples = [row for lesson in sources for row in lesson['worked_examples']]
        held = [row for test in tests for row in test['questions']]
        source_records = {r['uid']:r for r in records}
        assert (len(records),len(examples),len(held),len(models))==(284,26,28,13)
        assert len({r['uid'] for r in records+examples+held})==338
        assert {r['topic_slug'] for r in sources}=={r['topic_slug'] for r in models}==active.keys()
        states = [state for model in models for state in model['states']]
        assert len(states)==len({c['question_uid'] for c in states})==96
        assert all(c['prediction']==source_records[c['question_uid']]['prompt'] for c in states)
        owner_notes = {r['topic_slug']:r['study_notes'] for r in sources}
        model_by_lesson = {r['topic_slug']:r for r in models}
        existing = {normal(q['prompt_html']) for q in legacy['questions']}
        kept_prompt = {normal(r['prompt']) for r in examples+held}
        assert len(kept_prompt)==len(examples+held)
        question_bank, assets, skipped, diagram_repairs = [], [], [], []
        public = Path('public/assets/study/0580')/slug

        def example_image(row):
            if not (asset := row['diagram_asset']):
                return ''
            data,w,h = source_figure(archive,prefix+asset)
            target = public/('edition-'+Path(asset).name.lower())
            target.write_bytes(data)
            return f'<figure><img src="/{target.relative_to("public").as_posix()}" alt="Schematic for this worked example" width="{w}" height="{h}"></figure>'

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            assert row['source']=='original author-created' and not row['answer_diagram_asset']
            prompt = normal(row['prompt'])
            if prompt in existing or prompt in kept_prompt:
                skipped.append(uid)
                continue
            kept_prompt.add(prompt)
            lesson = circle_id if topic==sector_id and core(row) else topic
            statement = markup(row['prompt'])
            if asset := row['diagram_asset']:
                statement += bank_diagram(archive,prefix,asset,uid,'STATEMENT',assets,slug,'Question schematic with the stated measurements')
                original = assets[-1]
                source_svg = Path(original['path']).read_bytes()
                repaired = fix_open_cylinder(source_svg)
                if repaired != source_svg:
                    checksum = sha256(repaired).hexdigest()
                    corrected = content/slug/(checksum+'.svg')
                    corrected.write_bytes(repaired)
                    diagram_repairs.append(dict(originalFileId=original['file_id'],asset=dict(original,
                        file_id='pkg_0580_'+checksum,path=corrected.as_posix(),sha256=checksum,size=len(repaired))))
            source_marks = criteria(row)
            written = row['difficulty']=='exam-style'
            check_fields = fields(row)
            support = list_html(steps(row),'ol')
            if not written:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(source_marks)+'</details>'
            parts = [dict(label='a',marking_criteria=source_marks)] if written else [
                dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(field['label']))])
                for i,field in enumerate(check_fields)
            ]
            skill_type = re.search(r'-type-([1-5])$',row['skill'])
            title = titles[active[topic]][int(skill_type[1])-1] if skill_type else 'Apply mensuration in context'
            question_bank.append(dict(id=uid,family_uid=uid,lesson=active[lesson],title=title,collection='exam' if written else 'short',
                fields=[] if written else check_fields,marks=row['marks'] if written else len(check_fields),
                difficulty={'foundation':1,'developing':2,'exam-style':3}[row['difficulty']],prompt_html=statement,answer_html=summary(row),
                solution_html=support,hint_html=markup(owner_notes[topic]['exam_tip']),parts=parts,paper_numbers=papers(row),
                verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}.'))

        lessons = {uid:dict(sections=[],examples=[],revision=baseline[uid]['revision']) for uid in active}
        for source in sources:
            topic = source['topic_slug']
            model = model_by_lesson[topic]
            notes = owner_notes[topic]
            for uid in ([circle_id,sector_id] if topic==sector_id else [topic]):
                shared = core(source) and uid!=sector_id
                core_sector = topic==sector_id and uid==circle_id
                key = model['id']
                title = ('Familiar arcs and sectors' if core_sector else 'Major and minor arcs and sectors' if uid==sector_id else source['title'])
                blocks = [dict(kind='key',html=markup(notes['key_idea'])),
                          dict(kind='text',html=r'<p>\['+notes['formula_latex']+r'\]</p>')]
                for section in notes['sections']:
                    if core_sector and section['title']=='Core and Extended':
                        continue
                    body = section['body'].split(' A major sector')[0] if core_sector else section['body'].replace(
                        'Use the intended angle, not its complement unless asked.',
                        'Subtract the minor angle from the full turn to find the corresponding major angle.')
                    blocks.append(dict(kind='text',title=section['title'],html=markup(body)))
                for row in source['worked_examples']:
                    if (topic==sector_id and core(row)!=shared):
                        continue
                    items = lessons[uid]['examples']
                    blocks.append(dict(kind='example',index=len(items),tryFirst=True))
                    items.append(dict(title=title+' · Worked example '+str(len(items)+1),
                                      question=markup(row['prompt'])+example_image(row),solution=steps(row)))
                blocks.append(dict(kind='igcseMensurationLab',id=uid+'-'+key+'-lab',model=key,core=core_sector,
                                   title=title+' explorer'))
                mistake = notes['common_mistake'].split(';')[0]+'.' if core_sector else notes['common_mistake']
                blocks.extend([dict(kind='mistake',html=markup(mistake)),dict(kind='tip',html=markup(notes['exam_tip']))])
                lessons[uid]['sections'].append(dict(id=uid+'-'+key+'-owner',title=title,label=title,minutes=25,level='core',
                    requirementStatus='required',syllabusTier='core' if shared else 'extended',
                    paperNumbers=[1,2,3,4] if shared else [2,4],intro=markup(source['objective']),blocks=blocks))
                if not core_sector:
                    lessons[uid]['revision'] = dict(baseline[uid]['revision'],examTip=markup(notes['exam_tip']))

        staff_papers = []
        for test in tests:
            assert len(test['questions'])==14 and sum(r['marks'] for r in test['questions'])==test['total_marks']==35
            assert sum(r['marks'] for r in test['questions'] if core(r))==test['core_marks']==28
            items = []
            for i,row in enumerate(test['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+list_html(steps(row),'ol'),marking=rubric(criteria(row)),paperNumbers=papers(row,True))
                if asset := row['diagram_asset']:
                    data,w,h = source_figure(archive,prefix+asset)
                    item['statementGraphic'] = dict(svgBase64=b64encode(fix_open_cylinder(data)).decode('ascii'),
                                                     alt='Question schematic with the stated measurements',width=w,height=h)
                items.append(item)
            staff_papers.append(dict(id=test['id'],title='Chapter Test '+test['id'],calculatorPolicy=test['calculator_policy'].rstrip('.'),
                                     marks=35,coreMarks=28,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.3.0',questions=question_bank,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff_papers)
    assert len(diagram_repairs)==4
    emit(content/(slug+'-stage12g-diagrams.json'),diagram_repairs)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in question_bank),
                          assets=len(assets),skipped=skipped,duplicate_guided_states=len(states))))


def generate_trigonometry(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'e57092ab24633856153a3ea58640216324ec57bdf5d868c57af0704c5174925f'
    slug, prefix = 'trigonometry', '0580_Chapter35_Trigonometry/'
    base = json.loads((content/(slug+'-v1.json')).read_bytes())
    previous = json.loads((content/(slug+'-curriculum-revision.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in base['lessons']}
    # Equivalent direct calculations, including already demonstrated equations
    # after isolating the ratio. Keep distinct transfer and graph-reading tasks.
    duplicate_groups = {'01': [3], '05': [11], '06': [4,18], '07': [5,7,11,14,15,22,23,25]}
    duplicates = {f'M4U-0580-PKG35-{group}-Q{number:03}' for group, nums in duplicate_groups.items() for number in nums}
    titles = dict(pythag_hyp='Find the hypotenuse or diagonal',pythag_leg='Find the missing leg',pythag_check='Test for a right angle',
                  ratio_mul='Find the missing length',ratio_div='Rearrange a trig ratio',inverse_ratio='Find the reference angle',
                  bearing='Calculate a distance and bearing',reverse_bearing='Reverse the bearing',bearing_components='Resolve a journey',
                  elevation='Include the observer height',exact_single='Find an exact trig value',exact_scale='Use an exact trig ratio',
                  exact_sum='Combine exact trig values',graph_identify='Identify and justify the graph',graph_value='Read a trig value',
                  graph_sketch='Sketch the trig graph',trig_roots='Find all the angles',graph_zeros='Find every zero',
                  sine_side='Use opposite side–angle pairs',ssa='Test all possible triangles',cosine_side='Find the third side',
                  cosine_angle='Find the included angle',triangle_area='Find the area',reverse_area='Find the obtuse angle',
                  cosine_and_area='Choose a rule and find the area',reverse_area_both='Find both possible angles',mixed_route='Solve a two-stage journey',
                  space_diag='Find the space diagonal',space_angle='Find the line–plane angle',space_height='Recover the vertical height',
                  pyramid_angle='Project a pyramid edge',space_two_angles='Compare horizontal and vertical reference angles')

    def markup(value):
        tokens = re.compile(r'(?:\b(?:sin|cos|tan)(?:⁻¹)?\s+(?:\d+(?:\.\d+)?°|[AxBCθ])|\d+(?:\.\d+)?°|'
                            r'√(?:\([^()]+\)|\d+)|(?:cm|km|m)²|(?:[A-Za-z0-9]+)[²³]|±|θ|≤|≥|≈|×|÷)')
        def tex(m):
            raw = m[0].replace('°',r'^\circ').replace('θ',r'\theta').replace('⁻¹','^{-1}')
            raw = re.sub(r'^(sin|cos|tan)',r'\\\1',raw)
            if raw.startswith('√'):
                raw = r'\sqrt{'+raw[1:].strip('()')+'}'
            if raw.endswith('²') and raw[:-1] in ('cm','m','km'):
                raw = r'\mathrm{'+raw[:-1]+'}^2'
            return r'\('+raw.translate(str.maketrans({
                '²':'^2','³':'^3','−':'-','±':r'\pm','≤':r'\le','≥':r'\ge','≈':r'\approx','×':r'\times','÷':r'\div',
            }))+r'\)'
        split = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',value)
        html = equations_text(''.join(part if i%2 else tokens.sub(tex,part) for i,part in enumerate(split)))
        return re.sub(r'\\\((.*?)\\\)',lambda m:r'\('+m[1].translate(str.maketrans({
            '²':'^2','³':'^3','−':'-','°':r'^\circ','½':r'\frac{1}{2}','θ':r'\theta ',
        }))+r'\)',html)

    def list_html(items, tag):
        return '<'+tag+'>'+''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)+'</'+tag+'>'

    def core(row):
        assert row['tier'] in ('Core & Extended','Extended')
        return row['tier']=='Core & Extended'

    def papers(row, assessment=False):
        return ([3,4] if core(row) else [4]) if assessment or row['calculator'] else ([1,2,3,4] if core(row) else [2,4])

    def criteria(row):
        marks = []
        for mark in row['mark_scheme']:
            code, points, description = re.fullmatch(r'([MABR](\d+)):\s*(.+)',mark).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'], row['uid']
        return marks

    def rubric(marks):
        return list_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks],'ul')

    def summary(row):
        return list_html([markup(f['label']+' · '+(r'\('+f['latex']+r'\)' if 'latex' in f else f['display']))
                          for f in row['answer']['fields']],'ul')

    def steps(row):
        return [markup(step) for step in row['solution']]

    aliases = {'sin':['sine'],'cos':['cosine'],'tan':['tangent'], 'Pythagoras':["Pythagoras' theorem","Pythagoras’s theorem"]}

    def fields(row):
        result = []
        for i,f in enumerate(row['answer']['fields'],1):
            label,kind = f['label'],f['kind']
            suffix = re.search(r'\(([^()]+)\)$',label)
            unit = suffix[1] if suffix else None
            expected = f['display']
            if kind=='number':
                assert f['precision'] in ('dp','sf','int','bearing'), f
                fmt = dict(kind='three-figure-bearing') if f['precision']=='bearing' else dict(kind='mensuration-value',notation='rounded',
                    **({'unit':unit} if unit else {}))
                label += {'dp':' · 1 d.p.','sf':' · 3 s.f.','int':'','bearing':' · three digits'}[f['precision']]
            elif kind=='set':
                assert f['precision']=='dp'
                fmt = dict(kind='trig-angles')
                expected = json.dumps(expected.split(', ') if f['reference'] else [])
            elif kind=='exact':
                fmt = dict(kind='trig-exact',**({'unit':unit} if unit else {}))
                expected = f['exact']
            else:
                assert kind=='text', f
                fmt = dict(kind='geometry-term',**({'aliases':aliases[expected]} if expected in aliases else {}))
            result.append(dict(key='answer'+str(i),label=label,type='number',expected=expected,igcse_format=fmt))
        return result

    def repair_svg(data, topic):
        if topic.endswith('-bearings-and-two-dimensions'):
            # Leave room for the east/west distance below the starting point.
            data = re.sub(rb'<text x="202.00" y="139.00"([^>]*)>A</text>',rb'<text x="198.00" y="109.00"\1>A</text>',data)
        if topic.endswith('-three-dimensional-trigonometry'):
            # Separate vertex C from the dimension printed beside the depth edge.
            def move(m):
                old_x,old_y = float(m[1]),float(m[2])
                return f'<text x="{min(old_x+25,391):.2f}" y="{old_y:.2f}"'.encode()+m[3]+b'>C</text>'
            data = re.sub(rb'<text x="([\d.]+)" y="([\d.]+)"([^>]*)>C</text>',move,data)
        return data

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests,models = (load(name) for name in ('question_bank/questions.json','lessons.json',
                                                              'assessments/heldout_tests.json','assets/models.json'))
        worked = [row for lesson in sources for row in lesson['worked_examples']]
        held = [row for test in tests for row in test['questions']]
        assert (len(records),len(worked),len(held),len(models))==(261,20,26,10)
        assert {r['topic_slug'] for r in sources}=={r['topic_slug'] for r in models}==active.keys()
        assert len({q['uid'] for q in records+worked+held})==307
        assert duplicates<={q['uid'] for q in records}
        notes = {l['topic_slug']:l['study_notes'] for l in sources}
        model_by_lesson = {model['topic_slug']:model for model in models}
        existing = {normal(row['prompt_html']) for row in base['questions']+previous['questions']}
        existing.update(normal(row['prompt']) for row in worked+held)
        question_bank,assets,skipped,lessons = [],[],[],{}
        audited = {}
        public = Path('public/assets/study/0580')/slug

        def artwork(data,w,h,alt,name):
            art = public/name
            art.write_bytes(data)
            return dict(src='/'+art.relative_to('public').as_posix(),width=w,height=h,alt=alt)

        def image(fig):
            return f'<figure><img src="{fig["src"]}" alt="{escape(fig["alt"],quote=True)}" width="{fig["width"]}" height="{fig["height"]}"></figure>'

        def figure(asset,topic):
            return validated_figure(repair_svg(archive.read(prefix+asset),topic),asset)

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            assert row['source']=='original author-created'
            prompt = normal(row['prompt'])
            if uid in duplicates or prompt in existing:
                skipped.append(uid)
                continue
            existing.add(prompt)
            audited[uid]=row
            title = titles[row['skill']]
            caption = title+' diagram'
            statement,support = markup(row['prompt']),list_html(steps(row),'ol')
            for key,role in [('diagram_asset','STATEMENT'),('answer_diagram_asset','SOLUTION')]:
                if asset := row[key]:
                    diagram = bank_diagram(archive,prefix,asset,uid,role,assets,slug,escape(caption,quote=True),
                                            lambda data:repair_svg(data,topic))
                    if role=='STATEMENT':
                        statement += diagram
                    else:
                        support += diagram
            marks = criteria(row)
            written = (any(f['kind']=='manual' for f in row['answer']['fields']) or row['prompt'].startswith('Explain')
                       or topic.endswith('-right-triangle-ratios') and row['difficulty']=='exam-style'
                       or row['skill'] in ('mixed_route','space_two_angles','bearing_components','cosine_and_area'))
            checks = [] if written else fields(row)
            if not written:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(marks)+'</details>'
            parts = [dict(label='a',marking_criteria=marks)] if written else [
              dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(f['label']))])
              for i,f in enumerate(checks)]
            question_bank.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=title,collection='exam' if written else 'short',
                fields=checks,marks=row['marks'] if written else len(checks),difficulty={'foundation':1,'developing':2,'exam-style':3}[row['difficulty']],
                prompt_html=statement,answer_html=summary(row),solution_html=support,hint_html=markup(notes[topic]['exam_tip']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}.'))

        for lesson in sources:
            uid,title = lesson['topic_slug'],lesson['title']
            note,model = notes[uid],model_by_lesson[uid]
            blocks = [dict(kind='key',html=markup(note['key_idea'])),dict(kind='text',html=r'<p>\['+note['formula_latex']+r'\]</p>')]
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            examples = []
            for row in lesson['worked_examples']:
                prompt,support = markup(row['prompt']),steps(row)
                for key,target in [('diagram_asset',None),('answer_diagram_asset',support)]:
                    if asset := row[key]:
                        rendered = image(artwork(*figure(asset,uid),titles[row['skill']]+' diagram','edition-'+Path(asset).name.lower()))
                        if target is None:
                            prompt += rendered
                        else:
                            target.append(rendered)
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=titles[row['skill']],question=prompt,solution=support))
            blocks.append(dict(kind='igcseTrigonometryLab',id=uid+'-lab',model=model['id'],title=model['title']))
            variants = []
            for index,state in enumerate(model['states'],1):
                if not (row := audited.get(state['question_uid'])):
                    continue
                assert row['topic_slug']==uid and state['tier']==row['tier']
                state_id = f'trigonometry-model-{model["id"]}-{index:02}'
                data,w,h = validated_figure(repair_svg(state['svg'].encode(),uid),state_id)
                fig = artwork(data,w,h,titles[row['skill']]+' schematic',f'edition-case-{sha256(data).hexdigest()[:20]}.svg')
                variants.append(dict(id=state_id,label=f'{index}. {titles[row["skill"]]}',prediction=markup(state['prediction']),
                                     figure=fig,solution=list_html(steps(row),'ol')))
            blocks.extend([dict(kind='igcseGeometryLab',id=uid+'-guided',lessonId=uid,title='Guided predictions',
                                description='Choose a case, record an estimate or method, and compare it with the worked steps.',variants=variants),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=uid+'-owner',title=title,label=title,minutes=26,level='core',requirementStatus='required',
                           syllabusTier='core' if core(lesson) else 'extended',paperNumbers=[1,2,3,4] if core(lesson) else [2,4],
                           intro=markup(lesson['objective']),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=examples,
                revision=dict(baseline[uid]['revision'],examTip=markup(note['exam_tip'])))

        staff = []
        for paper in tests:
            assert len(paper['questions'])==13 and sum(q['marks'] for q in paper['questions'])==paper['total_marks']==33
            assert sum(q['marks'] for q in paper['questions'] if core(q))==paper['core_marks']==12
            items = []
            for i,row in enumerate(paper['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+list_html(steps(row),'ol'),marking=rubric(criteria(row)),paperNumbers=papers(row,True))
                for key,graphic in [('diagram_asset','statementGraphic'),('answer_diagram_asset','solutionGraphic')]:
                    if asset := row[key]:
                        data,w,h = figure(asset,row['topic_slug'])
                        item[graphic] = dict(svgBase64=b64encode(data).decode('ascii'),alt=titles[row['skill']]+' diagram',width=w,height=h)
                items.append(item)
            staff.append(dict(id=paper['id'],title='Chapter Test '+paper['id'],calculatorPolicy=paper['calculator_policy'].rstrip('.'),
                              marks=33,coreMarks=12,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=question_bank,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in question_bank),assets=len(assets),skipped=skipped,
                          guided=sum(len(b['variants']) for item in lessons.values() for b in item['sections'][0]['blocks'] if b['kind']=='igcseGeometryLab'))))


def generate_transformations_vectors(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == '239b4dd1c8c512d7bca330a0b77438a092fe3d233d76d4e1d7e248dfe33f3362'
    slug, prefix = 'transformations-vectors', '0580_Chapter36_Transformations_and_vectors/'
    base = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in base['lessons']}
    titles = dict(draw_transformation='Draw the image',describe_transformation='Describe the transformation',
                  vector_arithmetic='Calculate a column vector',vector_magnitude='Use the magnitude of a vector',
                  vector_routes='Express a vector in terms of a and b',vector_proof='Prove a vector relationship')

    def markup(raw):
        def fraction(term):
            neg, numerator, denominator = re.fullmatch(r'(-?)(\d+)(?:/(\d+))?',term).groups()
            return neg + (r'\frac{'+numerator+'}{'+denominator+'}' if denominator else numerator)
        raw = re.sub(r'(\b(?:vector|components)\s+|\b[uvw]\s*=\s*|\b[uvw] has components\s+)'
                     r'\((-?\d+(?:/\d+)?),\s*(-?\d+(?:/\d+)?)\)(?: \(horizontal, vertical(?: components)?\))?',
                     lambda m:m[1]+r'\(\begin{pmatrix}'+fraction(m[2])+r'\\'+fraction(m[3])+r'\end{pmatrix}\)',raw)
        tokens = re.compile(r'√(?:\([^()]+\)|\d+)|(?<![\w/])-?\d+/\d+(?![\d/])|\d+°|[²]|\b[OPABPRQ]{2}\b')
        def tex(m):
            s=m[0]
            if s.startswith('√'):
                s=r'\sqrt{'+s[1:].strip('()')+'}'
            elif '/' in s:
                s=fraction(s)
            elif s.endswith('°'):
                s=s[:-1]+r'^\circ'
            elif s=='²':
                return '²'
            else:
                s=r'\overrightarrow{'+s+'}'
            return r'\('+s+r'\)'
        tokens_in_math = str.maketrans({'²':'^2','−':'-','°':r'^\circ','′':r'\prime ','×':r'\times ','→':r'\to '})
        parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',raw)
        text = equations_text(''.join(part if i%2 else tokens.sub(tex,part) for i,part in enumerate(parts)))
        return re.sub(r'\\\((.*?)\\\)',lambda m:r'\('+m[1].translate(tokens_in_math)+r'\)',text)

    def list_html(items, tag):
        return '<'+tag+'>'+''.join('<li>'+item.removeprefix('<p>').removesuffix('</p>')+'</li>' for item in items)+'</'+tag+'>'

    def core(row):
        assert row['tier'] in ('Core & Extended','Extended')
        return row['tier']=='Core & Extended'

    def papers(row):
        return ([3,4] if core(row) else [4]) if row['calculator'] else ([1,2,3,4] if core(row) else [2,4])

    def criteria(row):
        marks = []
        for item in row['mark_scheme']:
            code,points,description = re.fullmatch(r'([MAB](\d+)):\s*(.+)',item).groups()
            marks.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(mark['marks'] for mark in marks)==row['marks'],row['uid']
        return marks

    def rubric(marks):
        return list_html([mark['code']+' '+mark['description_html'].removeprefix('<p>').removesuffix('</p>') for mark in marks],'ul')

    def summary(row):
        if row['answer']['kind']=='polygon':
            vs = ', '.join('('+', '.join(map(str,p))+')' for p in row['answer']['vertices'])
            return markup('Closed image with vertices '+vs+' in boundary order.')
        return list_html([markup(f['label']+' · '+f['display']) for f in row['answer']['fields']],'ul')

    def drawing(row):
        draw = row['drawing']
        assert draw['unlabelled'] and row['answer']['closed_required']
        assert draw['stage_count'] in (1,2) and row['marks']==draw['stage_count']+1
        refs = []
        for operation in draw['operations']:
            if operation['kind'] in ('rotate','enlarge'):
                ref = dict(kind='centre',point=operation['center'])
            elif operation['kind']=='reflect':
                ref = dict(kind='mirror',line=[operation[key] for key in ('a','b','c')])
            else:
                continue
            if ref not in refs:
                refs.append(ref)
        grid = dict(source=draw['source'],extent=draw['extent'],snap=draw['snap'],references=refs,intermediate=draw['stage_count']==2)
        key = dict(final=row['answer']['vertices'])
        if grid['intermediate']:
            key['stage'] = draw['stages'][0]
        return dict(key='image',label='Draw the image',type='number',expected=json.dumps(key,separators=(',',':')),
                    igcse_format=dict(kind='transformation-drawing',grid=grid))

    def fields(row):
        checks = []
        for i,f in enumerate(row['answer']['fields'],1):
            kind,label = f['kind'],f['label']
            expected = f.get('exact',f['display'])
            field = dict(key='answer'+str(i),label=label,type='number',expected=expected)
            if kind=='line':
                a,b,c = f['reference']
                field.update(type='equation',variables=['x','y'],expected=f'{a}x+({b})y={c}')
            else:
                if kind=='pair':
                    fmt = dict(kind='transformation-pair')
                    field['expected'] = json.dumps(expected)
                elif kind=='basis':
                    fmt = dict(kind='transformation-basis')
                    field['label'] = 'Vector in terms of a and b'
                    field['expected'] = f'({expected[0]})a+({expected[1]})b'
                elif kind=='set':
                    fmt = dict(kind='exact-root-set')
                    field['expected'] = json.dumps([str(n) for n in f['reference']])
                elif kind=='text' and label=='Angle and direction':
                    fmt = dict(kind='transformation-turn')
                    field['expected'] = {'90° anticlockwise':'1','180°':'2','90° clockwise':'3'}[f['reference']]
                elif kind=='text':
                    fmt = dict(kind='geometry-term',**({'aliases':f['aliases']} if f['aliases'] else {}))
                    field['expected'] = f['reference']
                elif kind=='radical':
                    fmt = dict(kind='trig-exact')
                elif kind=='rounded':
                    assert f['precision']=='3sf'
                    fmt = dict(kind='mensuration-value',notation='rounded')
                else:
                    assert kind=='rational', f
                    fmt = dict(kind='exact-rational')
                field['igcse_format'] = fmt
            checks.append(field)
        return checks

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests = (load(name) for name in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json'))
        worked = [row for lesson in sources for row in lesson['worked_examples']]
        held = [row for test in tests for row in test['questions']]
        assert (len(records),len(worked),len(held))==(244,20,32)
        assert len({row['uid'] for row in records+worked+held})==296
        assert {l['topic_slug'] for l in sources}==active.keys()
        notes = {l['topic_slug']:l['study_notes'] for l in sources}
        existing = {normal(q['prompt_html']) for q in base['questions']}
        signatures,skipped,questions,assets = set(),[],[],[]
        public = Path('public/assets/study/0580')/slug
        public.mkdir(parents=True,exist_ok=True)
        def arrow_svg(data):
            if b'orient="auto-start-reverse"' in data:
                assert b'marker-start=' not in data
                data = data.replace(b'orient="auto-start-reverse"',b'orient="auto"')
            return data

        def reference_image(asset):
            data,w,h = source_figure(archive,prefix+asset)
            name = public/('edition-'+Path(asset).name.lower())
            name.write_bytes(arrow_svg(data))
            return f'<figure><img src="/{name.relative_to("public").as_posix()}" alt="Worked example diagram" width="{w}" height="{h}"></figure>'

        def role_svg(data):
            # Disjoint file identities keep the solution route protected even
            # if the same geometric image illustrates another statement.
            return re.sub(rb'(<svg\b[^>]*>)',rb'\1<desc>Worked solution diagram</desc>',arrow_svg(data),count=1)

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            assert row['source']=='original author-created'
            oracle = row['oracle']
            if oracle['family']=='transform':
                # Description prompts may have identical wording and different figures.
                signature = json.dumps([oracle['mode'],sorted(oracle['source']),sorted(oracle['expected']),
                                        oracle['steps'] if oracle['mode']=='draw' else None],sort_keys=True)
            else:
                signature = normal(row['prompt'])
            if signature in signatures or signature in existing:
                skipped.append(uid)
                continue
            signatures.add(signature)
            polygon = row['answer']['kind']=='polygon'
            written = not polygon and any(f['kind']=='manual' for f in row['answer']['fields'])
            marks = criteria(row)
            checks = [drawing(row)] if polygon else [] if written else fields(row)
            statement,support = markup(row['prompt']),list_html([markup(step) for step in row['solution']],'ol')
            if polygon:
                source_vertices = ', '.join('('+', '.join(map(str,p))+')' for p in row['drawing']['source'])
                statement += markup('The vertices of shape A in boundary order are '+source_vertices+'.')
            for key,role in [('diagram_asset','STATEMENT'),('answer_diagram_asset','SOLUTION')]:
                if polygon and role=='STATEMENT':
                    continue
                if asset := row[key]:
                    diagram = bank_diagram(archive,prefix,asset,uid,role,assets,slug,'Coordinate or vector diagram',
                                            role_svg if role=='SOLUTION' else arrow_svg)
                    if role=='STATEMENT':
                        statement += diagram
                    else:
                        support += diagram
            if not written:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(marks)+'</details>'
            if written or polygon:
                parts = [dict(label='a',marking_criteria=marks)]
            else:
                parts = [dict(label=chr(97+i),marking_criteria=[dict(code='B1',marks=1,description_html=markup(f['label']))])
                         for i,f in enumerate(checks)]
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=titles[row['skill']],collection='exam' if written else 'short',
                fields=checks,marks=row['marks'] if written or polygon else len(checks),difficulty={'developing':2,'exam-style':3,'foundation':1}[row['difficulty']],
                prompt_html=statement,answer_html=summary(row),solution_html=support,hint_html=markup(notes[topic]['exam_tip']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}.'))

        lessons = {}
        for lesson in sources:
            uid,title = lesson['topic_slug'],lesson['title']
            note = notes[uid]
            blocks = [dict(kind='key',html=markup(note['key_idea'])),dict(kind='text',html=r'<p>\['+note['formula_latex']+r'\]</p>')]
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            examples = []
            for row in lesson['worked_examples']:
                prompt,support = markup(row['prompt']),[markup(step) for step in row['solution']]
                if asset := row['diagram_asset']:
                    prompt += reference_image(asset)
                if asset := row['answer_diagram_asset']:
                    support.append(reference_image(asset))
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=titles[row['skill']],question=prompt,solution=support))
            blocks.extend([dict(kind='igcseTransformationsLab',id=uid+'-lab',model=active[uid],title=title+' explorer'),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=uid+'-owner',title=title,label=title,minutes=25,level='core',requirementStatus='required',
                           syllabusTier='core' if core(lesson) else 'extended',paperNumbers=[1,2,3,4] if core(lesson) else [2,4],
                           intro=markup(lesson['objective']),blocks=blocks)
            lessons[uid] = dict(sections=[section],examples=examples,revision=dict(baseline[uid]['revision'],examTip=markup(note['exam_tip'])))

        staff = []
        for paper in tests:
            assert len(paper['questions'])==16 and sum(r['marks'] for r in paper['questions'])==paper['total_marks']==40
            assert sum(r['marks'] for r in paper['questions'] if core(r))==paper['core_marks']==18
            items = []
            for i,row in enumerate(paper['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+list_html([markup(step) for step in row['solution']],'ol'),
                            marking=rubric(criteria(row)),paperNumbers=papers(row))
                for key,graphic in [('diagram_asset','statementGraphic'),('answer_diagram_asset','solutionGraphic')]:
                    if asset := row[key]:
                        data,w,h = source_figure(archive,prefix+asset)
                        item[graphic] = dict(svgBase64=b64encode(arrow_svg(data)).decode('ascii'),alt='Coordinate or vector diagram',width=w,height=h)
                items.append(item)
            staff.append(dict(id=paper['id'],title='Chapter Test '+paper['id'],calculatorPolicy='Complete the test without a calculator. Use a ruler for straight edges',
                              marks=40,coreMarks=18,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets),skipped=skipped,
                          drawings=sum(q['fields'] and q['fields'][0].get('igcse_format',{}).get('kind')=='transformation-drawing' for q in questions if q['fields']))))


def generate_probability(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest == 'bec00f9d2b5724279059ed92e463365785ab9700b0cc24ea430a0148782447ae'
    slug, prefix = 'probability', '0580_Chapter37_Probability/'
    base = json.loads((content/(slug+'-v1.json')).read_bytes())
    baseline = json.loads((content/(slug+'-study.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in base['lessons']}
    duplicate_ids = {'M4U-0580-PKG37-05-P009':'M4U-0580-PR-trees-with-replacement-P3-1'}
    assert set(duplicate_ids.values()) <= {q['id'] for q in base['questions']}
    titles = dict(single_probability='Find a probability',reverse_count='Find the number of outcomes',
                  expected_count='Estimate an expected frequency',relative_frequency='Estimate a probability',
                  theoretical_vs_observed='Compare expectation and observation',reasoning_frequency='Explain variation',
                  select_sample_space='Select outcomes in a sample space',complete_venn='Complete a Venn diagram',
                  complete_tree='Complete a probability tree',conditional_group='Restrict to the known group',
                  conditional_tree='Condition on a set of paths',transfer='Apply probability in a new situation')
    diagram_names = dict(grid='Sample space of ordered outcomes',venn='Venn diagram of disjoint regions',
                         tree='Two-stage probability tree',table='Two-way frequency table')

    def markup(raw):
        def math(m):
            token = m[0]
            if '/' in token:
                tex = r'\frac{' + token.replace('/', '}{') + '}'
            elif '%' in token:
                tex = token.replace('%',r'\%')
            else:
                tex = token.translate(str.maketrans({'∪':r'\cup ', '∩':r'\cap ', '′':r'\prime ', 'ξ':r'\xi '}))
            return r'\('+tex+r'\)'
        return equations_text(re.sub(r'\b\d+/\d+\b|\b\d+(?:\.\d+)?%|\b[A-C] [∪∩] [A-C](?: [∪∩] [A-C])?|ξ|\b[A-C]′',math,raw))

    def listing(rows, tag='ol'):
        return '<'+tag+'>'+''.join('<li>'+r.removeprefix('<p>').removesuffix('</p>')+'</li>' for r in rows)+'</'+tag+'>'

    def core(row):
        assert row['tier'] in ('Core & Extended','Extended')
        return row['tier']=='Core & Extended'

    def papers(row, assessment=False):
        return ([3,4] if core(row) else [4]) if not assessment and row['calculator'] else ([1,2,3,4] if core(row) else [2,4])

    def marks(row):
        criteria = []
        for item in row.get('manual_rubric',row['mark_scheme']):
            code,points,description = re.fullmatch(r'([MAB](\d+)):\s*(.+)',item).groups()
            criteria.append(dict(code=code,marks=int(points),description_html=markup(description)))
        assert sum(c['marks'] for c in criteria)==row['marks'],row['uid']
        return criteria

    def rubric(criteria):
        return listing([c['code']+' '+c['description_html'].removeprefix('<p>').removesuffix('</p>') for c in criteria],'ul')

    def summary(row):
        return listing([markup(f['label']+' · '+f['display']) for f in row['answer']['fields']],'ul')

    def diagram_field(row,criteria):
        src = row['diagram']
        fields = row['answer']['fields']
        assert len(fields)==1 and fields[0]['kind']=='probability'
        diagram = dict(kind=src['kind'],selectionLabel=row['selection']['label'],
                       slots=[dict(id=s['id'],label=s['label'],**({} if s['blank'] else {'given':str(s['value'])})) for s in src['slots']])
        for name in ('first','second','names','rows','cols'):
            if name in src:
                diagram[name] = list(map(str,src[name]))
        if src['kind']=='table':
            diagram.update(rowTotals=list(map(str,src['row_totals'])),colTotals=list(map(str,src['col_totals'])),total=str(src['total']))
        key = dict(slots={s['id']:str(s['value']) for s in src['slots'] if s['blank']},
                   target=row['selection']['target'],answer=fields[0]['reference'],
                   entryMarks=sum(c['marks'] for c in criteria if c['code'].startswith('B')))
        return dict(key='probability-diagram', label='Diagram and probability', type='number',expected=json.dumps(key,separators=(',',':')),
                    igcse_format=dict(kind='probability-diagram',diagram=diagram))

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,sources,tests = (load(n) for n in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json'))
        all_records = records+[row for lesson in sources for row in lesson['worked_examples']]+[row for paper in tests for row in paper['questions']]
        assert len(records)==196 and len({row['uid'] for row in all_records})==len(all_records)==242
        assert all(row['source']=='original author-created' for row in records)
        assert {lesson['topic_slug'] for lesson in sources}==active.keys()
        notes = {lesson['topic_slug']:lesson['study_notes'] for lesson in sources}
        existing = {normal(q['prompt_html']) for q in base['questions']}
        signatures,skipped,questions,assets = set(),[],[],[]
        public = Path('public/assets/study/0580')/slug
        public.mkdir(parents=True,exist_ok=True)

        def role_svg(data):
            return re.sub(rb'(<svg\b[^>]*>)',rb'\1<desc>Worked probability solution</desc>',data,count=1)

        def reference_image(asset,caption):
            data,w,h = source_figure(archive,prefix+asset)
            name = public/('edition-'+Path(asset).name.lower())
            name.write_bytes(data)
            return f'<figure><img src="/{name.relative_to("public").as_posix()}" alt="{caption}" width="{w}" height="{h}"></figure>'

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            stem = normal(row['prompt'])
            # The same wording may accompany a different set of table givens.
            signature = (stem, json.dumps(row.get('diagram'),sort_keys=True))
            if stem in existing or signature in signatures or uid in duplicate_ids:
                skipped.append(uid)
                continue
            signatures.add(signature)
            criteria = marks(row)
            written = row['grading']=='teacher_review'
            prompt,support = markup(row['prompt']),listing([markup(step) for step in row['solution']])
            if diagram := row.get('diagram'):
                fields = [diagram_field(row,criteria)]
                caption = 'Completed '+diagram_names[diagram['kind']].lower()
                support += bank_diagram(archive,prefix,row['answer_diagram_asset'],uid,'SOLUTION',assets,'probability-assets',caption,role_svg)
                parts = [dict(label='a',marking_criteria=criteria)]
            elif written:
                fields = []
                parts = [dict(label='a',marking_criteria=criteria)]
            else:
                fields = [dict(key=f'answer{i}',label=f['label'],type='number',expected=f['reference'],
                               igcse_format=dict(kind='probability-value',valueKind=f['kind']))
                          for i,f in enumerate(row['answer']['fields'],1)]
                automatic = [c for c in criteria if c['code'].startswith('A') or len(fields)==2 and c['code']=='B1']
                manual = [c for c in criteria if c not in automatic]
                assert sum(c['marks'] for c in automatic)==len(fields)
                parts = [dict(label=chr(97+i),marking_criteria=[c]) for i,c in enumerate(automatic)]
                parts.append(dict(label=chr(97+len(automatic)),marking_criteria=manual))
            if not written:
                support += '<details><summary>Suggested marks for written working</summary>'+rubric(criteria)+'</details>'
            questions.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=titles[row['skill']],collection='exam' if written else 'short',
                fields=fields,marks=row['marks'],difficulty={'developing':2,'exam':3,'foundation':1}[row['difficulty']],
                prompt_html=prompt,answer_html=summary(row),solution_html=support,hint_html=markup(notes[topic]['exam_tip']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}.'))

        lessons = {}
        for lesson in sources:
            uid,title = lesson['topic_slug'],lesson['title']
            note = notes[uid]
            formula = note['formula_latex']
            if active[uid]=='sample-spaces':
                formula = r'P(A)=\frac{\text{favourable outcomes}}{\text{all outcomes}}\quad(\text{equally likely})'
            elif active[uid]=='trees-with-replacement':
                formula = r'P(\text{path})=p_1p_2'
            elif active[uid]=='conditional-trees':
                formula = r'\frac{\text{probability of favourable paths within group}}{\text{probability of all paths in group}}'
            blocks = [dict(kind='key',html=markup(note['key_idea'])),dict(kind='text',html=r'<p>\['+formula+r'\]</p>')]
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            examples = []
            for row in lesson['worked_examples']:
                prompt,support = markup(row['prompt']),[markup(step) for step in row['solution']]
                if row.get('diagram'):
                    caption = diagram_names[row['diagram']['kind']]
                    prompt += reference_image(row['diagram_asset'],caption)
                    support.append(reference_image(row['answer_diagram_asset'],'Completed '+caption.lower()))
                blocks.append(dict(kind='example',index=len(examples),tryFirst=True))
                examples.append(dict(title=titles[row['skill']],question=prompt,solution=support))
            blocks.extend([dict(kind='igcseProbabilityLab',id=uid+'-lab',model=active[uid],title=title+' explorer'),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            section = dict(id=uid+'-owner',title=title,label=title,minutes=24,level='core',requirementStatus='required',
                           syllabusTier='core' if core(lesson) else 'extended',paperNumbers=papers(lesson,True),
                           intro=markup(lesson['objective']),blocks=blocks)
            revision = dict(baseline[uid]['revision'],examTip=markup(note['exam_tip']))
            if active[uid]=='extended-venn':
                # The labelled figure already gives every disjoint region count.
                revision['body'] = re.sub(r'<table>.*?</table>','',revision['body'],count=1).replace('groups in the table','groups in the diagram below')
            lessons[uid] = dict(sections=[section],examples=examples,revision=revision)

        staff = []
        for paper in tests:
            assert len(paper['questions'])==14 and sum(r['marks'] for r in paper['questions'])==paper['total_marks']==50
            assert sum(r['marks'] for r in paper['questions'] if core(r))==paper['core_marks']==23
            items = []
            for i,row in enumerate(paper['questions'],1):
                item = dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=markup(row['prompt']),
                            solution=summary(row)+listing([markup(step) for step in row['solution']]),marking=rubric(marks(row)),paperNumbers=papers(row,True))
                for key,graphic in [('diagram_asset','statementGraphic'),('answer_diagram_asset','solutionGraphic')]:
                    if asset := row.get(key):
                        data,w,h = source_figure(archive,prefix+asset)
                        item[graphic] = dict(svgBase64=b64encode(data).decode('ascii'),alt=diagram_names[row['diagram']['kind']],width=w,height=h)
                items.append(item)
            staff.append(dict(id=paper['id'],title=paper['title'],calculatorPolicy='Follow the calculator policy for your selected paper',
                              marks=50,coreMarks=23,questions=items))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=questions,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),lessons)
    emit(content/(slug+'-stage12g-assessments.json'),staff)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in questions),assets=len(assets),skipped=skipped)))

def generate_statistics(path):
    digest = sha256(path.read_bytes()).hexdigest()
    assert digest=='29e8b5942b212f9928e111a0315a521eb87e848e035e87a8fee4dcd8936ca8ec'
    slug, prefix = 'statistics', '0580_Chapter38_Statistics/'
    bank = json.loads((content/(slug+'-v1.json')).read_bytes())
    active = {lesson['id']:lesson['key'] for lesson in bank['lessons']}
    public = Path('public/assets/study/0580')/slug
    public.mkdir(parents=True,exist_ok=True)
    pictures = dict(bar='Bar chart',dual='Dual bar chart',stack='Stacked bar chart',pie='Pie chart',pictogram='Pictogram',
                    stem='Stem-and-leaf diagram',scatter='Scatter diagram',cf='Cumulative frequency curve',hist='Histogram',box='Box plot')

    def markup(raw):
        parts = re.split(r'(\\\(.*?\\\)|\\\[.*?\\\])',raw)
        fraction = lambda m: r'\('+m[1]+r'\frac{'+m[2]+'}{'+m[3]+r'}\)'
        return equations_text(''.join(part if i%2 else re.sub(r'(?<![\d/])(-?)(\d+)/(\d+)(?![\d/])',fraction,part)
                                      for i,part in enumerate(parts)))

    def short_title(row):
        return row['skill'].replace('_',' ').capitalize()

    def listing(rows, tag='ol'):
        return '<'+tag+'>'+''.join('<li>'+r.removeprefix('<p>').removesuffix('</p>')+'</li>' for r in rows)+'</'+tag+'>'

    def figure_name(row,solution):
        return 'assets/diagrams/'+row['uid']+('_answer' if solution else '')+'.svg'

    def picture_caption(row,solution):
        return ('Worked solution · ' if solution else '')+pictures[row['chart']['type']]

    def core(row):
        return row['tier']=='Core & Extended'

    def papers(row):
        assert row['tier'] in ('Core & Extended','Extended')
        return [1,2,3,4] if core(row) else [2,4]

    def criteria(row):
        result = []
        for item in row['mark_scheme']:
            code,n,description = re.fullmatch(r'([MAB](\d+)):\s*(.+)',item).groups()
            result.append(dict(code=code,marks=int(n),description_html=markup(description)))
        assert sum(x['marks'] for x in result)==row['marks'],row['uid']
        return result

    def rubric(marks):
        return listing([x['code']+' '+x['description_html'].removeprefix('<p>').removesuffix('</p>') for x in marks],'ul')

    def summary(row):
        return listing([markup(f['label']+' · '+f['display']) for f in row['answer']['fields']],'ul') if row['answer']['fields'] else '<p>See the completed construction.</p>'

    def chart_field(row):
        s = row['chart']
        kind = s['type']
        chart = dict(kind=kind)
        if kind in ('bar','dual','stack'):
            chart.update(categories=s['categories'],series=s['series_names'],yMax=20,step=s['step'])
            key = {'values':sum(s['series'],[])}
        elif kind in ('cf','scatter'):
            chart.update(xLabel=s['x_label'],yLabel=s['y_label'],xMax=s['x_max'],yMax=s['y_max'],stepX=s['step_x'],stepY=s['step_y'])
            if kind=='scatter':
                chart['fit'] = bool(s['line'])
            key = {'points':s['points']}
        elif kind=='hist':
            chart.update(bounds=s['bounds'],xLabel=s['x_label'],yMax=6,step=s['step'])
            key = {'values':s['heights']}
        elif kind=='pie':
            chart.update(categories=s['categories'])
            key = {'values':s['angles']}
        elif kind=='pictogram':
            chart.update(categories=s['categories'],key=s['key'])
            key = {'values':s['values']}
        elif kind=='stem':
            chart.update(stems=s['stems'])
            key = {'values':s['leaves']}
        else:
            assert kind=='box'
            chart.update(xMax=s['x_max'],step=s['step'])
            key = {'values':s['values']}
        return dict(key='statistics-chart',label='Construct the chart',type='number',expected=json.dumps(key,separators=(',',':')),
                    igcse_format=dict(kind='statistics-chart',chart=chart))

    def fields(row):
        result = []
        if row.get('chart',{}).get('build'):
            result.append(chart_field(row))
        for i,f in enumerate(row['answer']['fields'],1):
            kind,expected = f['kind'],str(f['reference'])
            if kind=='list':
                expected = json.dumps(list(map(str,f['reference'])))
                fmt = dict(kind='exact-root-set')
            elif kind=='text':
                aliases={'no correlation':['zero correlation','none','zero'],'positive':['positive correlation'],'negative':['negative correlation'],
                         'categorical':['qualitative'],'A':['Team A','Route A']}
                fmt = dict(kind='geometry-term',**({'aliases':aliases[expected]} if expected in aliases else {}))
            elif 'tolerance' in f:
                fmt = dict(kind='graph-reading',tolerance=f['tolerance'])
            elif 'rounded_3sf' in f or f['label']=='Percentage':
                fmt = dict(kind='statistics-number',percent=f['label']=='Percentage')
                expected = json.dumps(dict(exact=expected,rounded=f.get('rounded_3sf')))
            else:
                fmt = dict(kind='exact-rational')
            result.append(dict(key=f'answer{i}',label=f['label'],type='number',expected=expected,igcse_format=fmt))
        return result

    def grouped_prompt(row):
        prompt = row['prompt']
        if row['skill'] not in ('grouped_discrete','grouped_continuous','grouped_unequal'):
            return markup(prompt)
        first,rest = prompt.split(': ',1)
        data,ask = rest.split('. ',1)
        groups = [part.split(': ') for part in data.split('; ')]
        assert all(len(pair)==2 for pair in groups), row['uid']
        return '<table><caption>'+escape(first)+'</caption><thead><tr><th scope="col">Class</th><th scope="col">Frequency</th></tr></thead><tbody>'+''.join(
            '<tr><th scope="row">'+markup(interval).removeprefix('<p>').removesuffix('</p>')+'</th><td>'+escape(frequency)+'</td></tr>'
            for interval,frequency in groups)+'</tbody></table>'+markup(ask)

    def role_svg(data):
        return re.sub(rb'(<svg\b[^>]*>)',rb'\1<desc>Worked statistics solution</desc>',data,count=1)

    with ZipFile(path) as archive:
        load = lambda name: json.loads(archive.read(prefix+name))
        records,lessons,tests = (load(name) for name in ('question_bank/questions.json','lessons.json','assessments/heldout_tests.json'))
        all_rows = records+[r for l in lessons for r in l['worked_examples']]+sum(tests.values(),[])
        assert len(records)==216 and len({r['uid'] for r in all_rows})==len(all_rows)==264
        assert set(active)=={l['topic_slug'] for l in lessons}
        assert all(r['source']=='original author-created' for r in records)
        members=set(archive.namelist())
        note_of={lesson['topic_slug']:lesson['study_notes'] for lesson in lessons}
        existing={normal(q['prompt_html']) for q in bank['questions']}
        signatures, skipped, tasks, assets = set(),[],[],[]
        optional={}

        def worked_figure(row,solution):
            name=figure_name(row,solution)
            if prefix+name not in members:
                return ''
            data,w,h=source_figure(archive,prefix+name)
            target=public/('edition-'+Path(name).name.lower())
            target.write_bytes(data)
            caption=picture_caption(row,solution)
            return f'<figure><img src="/{target.relative_to("public").as_posix()}" alt="{caption}" width="{w}" height="{h}"></figure>'

        def staff_figure(row,solution):
            name=figure_name(row,solution)
            if prefix+name in members:
                data,w,h=source_figure(archive,prefix+name)
                return dict(svgBase64=b64encode(data).decode('ascii'),alt=picture_caption(row,solution),width=w,height=h)

        for row in records:
            uid,topic = row['uid'],row['topic_slug']
            chart = row.get('chart',{})
            title = pictures[chart['type']] if chart.get('build') else short_title(row)
            if row['assessment']=='enrichment':
                f=chart_field(row)
                optional[uid]=dict(id=uid,title='Box plot '+str(len(optional)+1),prompt=markup(row['prompt'].removeprefix('Optional enrichment: ')),
                    chart=f['igcse_format']['chart'],expected=f['expected'],solution=listing([markup(s) for s in row['solution']]))
                continue
            stem=normal(row['prompt'])
            # A shared reading stem can refer to different displayed data.
            signature=(stem,json.dumps(chart,sort_keys=True))
            if signature in signatures or stem in existing:
                skipped.append(uid)
                continue
            signatures.add(signature)
            prompt,support=grouped_prompt(row),listing([markup(s) for s in row['solution']])
            for solution in (False,True):
                if chart.get('build') and not solution:
                    continue
                name=figure_name(row,solution)
                if prefix+name in members:
                    diagram=bank_diagram(archive,prefix,name,uid,'SOLUTION' if solution else 'STATEMENT',assets,'statistics-assets',
                        picture_caption(row,solution),role_svg if solution else None)
                    if solution: support+=diagram
                    else: prompt+=diagram
            checks=fields(row)
            marks=criteria(row)
            award=[x for x in marks if x['code']=='A1']
            assert len(award)==len(row['answer']['fields']),uid
            if chart.get('build'):
                # The last independently checkable B mark rewards the complete chart/plot.
                construction=[x for x in marks if x['code']=='B1' and 'Review line' not in x['description_html']
                              and 'smooth non-decreasing' not in x['description_html']]
                award=[construction[-1]]+award
            manual=[x for x in marks if x not in award]
            parts=[dict(label=chr(97+i),marking_criteria=[x]) for i,x in enumerate(award)]
            if manual:
                parts.append(dict(label=chr(97+len(award)),marking_criteria=manual))
                support+='<details><summary>Suggested marks for working</summary>'+rubric(marks)+'</details>'
            assert len(checks)==len(award)
            tasks.append(dict(id=uid,family_uid=uid,lesson=active[topic],title=title,collection='short',
                fields=checks,marks=row['marks'],difficulty={'foundation':1,'developing':2,'standard':2,'exam':3,'exam-style':3}[row['difficulty']],
                prompt_html=prompt,answer_html=summary(row),solution_html=support,hint_html=markup(note_of[topic]['common_mistake']),parts=parts,
                paper_numbers=papers(row),verification=f'Original owner item {uid}. {row["tier"]}. {row["syllabus"]}.'))

        study={}
        for lesson in lessons:
            uid,title=lesson['topic_slug'],lesson['title']
            note=lesson['study_notes']
            blocks=[dict(kind='key',html=markup(note['key_idea']))]
            if formula:=note['formula_latex']:
                blocks.append(dict(kind='text',html=r'<p>\['+formula+r'\]</p>'))
            blocks.extend(dict(kind='text',title=s['title'],html=markup(s['body'])) for s in note['sections'])
            examples=[]
            for row in lesson['worked_examples']:
                prompt,support=grouped_prompt(row)+worked_figure(row,False),[markup(s) for s in row['solution']]
                if fig:=worked_figure(row,True):
                    support.append(fig)
                blocks.append(dict(kind='example',index=len(examples),tryFirst=bool(examples)))
                examples.append(dict(title=short_title(row),question=prompt,solution=support))
            stop=note['stop_and_think']
            blocks.extend([dict(kind='text',html='<details><summary>Stop and think</summary>'+markup(stop['prompt'])+
                               '<details><summary>Check your thinking</summary>'+markup(stop['answer'])+'</details></details>'),
                           dict(kind='igcseStatisticsLab',id=uid+'-lab',model=active[uid],title=title+' explorer'),
                           dict(kind='mistake',html=markup(note['common_mistake'])),dict(kind='tip',html=markup(note['exam_tip']))])
            if active[uid]=='quartiles-and-spread':
                blocks.append(dict(kind='statisticsEnrichment',id=uid+'-box-plots',items=[{k:r[k] for k in ('id','title','prompt','chart')} for r in optional.values()]))
            section=dict(id=uid+'-owner',title=title,label=title,minutes=25,level='core',requirementStatus='required',
                         syllabusTier=lesson['syllabusTier'],paperNumbers=papers(lesson),blocks=blocks)
            revision='<h2>Method</h2>'+listing([markup(s['body']) for s in note['sections']],'ul')
            row=lesson['worked_examples'][0]
            revision+='<h2>Worked example</h2>'+grouped_prompt(row)+listing([markup(s) for s in row['solution']])+worked_figure(row,True)
            study[uid]=dict(sections=[section],examples=examples,revision=dict(body=revision,checks=markup(note['common_mistake']),examTip=markup(note['exam_tip'])))

        staff=[]
        for letter,rows in tests.items():
            assert len(rows)==12 and sum(r['marks'] for r in rows)==37 and sum(r['marks'] for r in rows if core(r))==18
            questions=[]
            for i,row in enumerate(rows,1):
                item=dict(id=row['uid'],title=f'Question {i}',marks=row['marks'],question=grouped_prompt(row),paperNumbers=papers(row),
                          solution=summary(row)+listing([markup(s) for s in row['solution']]),marking=rubric(criteria(row)))
                for key,is_solution in [('statementGraphic',False),('solutionGraphic',True)]:
                    if image:=staff_figure(row,is_solution):
                        item[key]=image
                questions.append(item)
            staff.append(dict(id=letter,title='Statistics — Test '+letter,marks=37,coreMarks=18,
                              calculatorPolicy='Follow the calculator policy for your selected paper',questions=questions))

    emit(content/(slug+'-stage12g-bank.json'),dict(version='1.1.0',questions=tasks,assets=assets))
    emit(content/(slug+'-stage12g-study.json'),study)
    emit(content/(slug+'-stage12g-assessments.json'),staff)
    emit(content/(slug+'-stage12g-enrichment.json'),optional)
    print(json.dumps(dict(sha256=digest,items=Counter(q['collection'] for q in tasks),assets=len(assets),optional=len(optional),skipped=skipped)))

if __name__ == '__main__':
    generator = {'--sets': generate_sets, '--powers': generate_powers, '--equivalent-forms': generate_equivalent_forms,
                 '--ordering': generate_ordering, '--four-operations': generate_operations, '--indices': generate_indices,
                 '--standard-form': generate_standard_form, '--estimation': generate_estimation,
                 '--limits': generate_limits, '--ratio': generate_ratio, '--rates': generate_rates,
                 '--percentages': generate_percentages, '--calculator': generate_calculator,
                 '--time': generate_time, '--money': generate_money, '--growth-decay': generate_growth_decay,
                 '--surds': generate_surds, '--intro-algebra': generate_intro_algebra,
                 '--algebraic-manipulation': generate_algebraic_manipulation,
                 '--algebraic-fractions': generate_algebraic_fractions, '--indices-ii': generate_indices_ii,
                 '--equations': generate_equations, '--inequalities': generate_inequalities, '--sequences': generate_sequences,
                 '--algebra-proportion': generate_algebra_proportion, '--practical-graphs': generate_practical_graphs,
                 '--graphs-of-functions': generate_graphs_of_functions, '--sketching-curves': generate_sketching_curves,
                 '--differentiation': generate_differentiation, '--functions': generate_functions,
                 '--coordinate-geometry': generate_coordinate_geometry, '--geometry': generate_geometry,
                 '--mensuration': generate_mensuration, '--trigonometry': generate_trigonometry,
                 '--transformations-vectors': generate_transformations_vectors, '--probability': generate_probability, '--statistics': generate_statistics}.get(
        sys.argv[2] if len(sys.argv) > 2 else '', generate_types)
    generator(Path(sys.argv[1]))
