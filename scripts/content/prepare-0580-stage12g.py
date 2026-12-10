"""Project the owner-supplied 0580 archive into the existing Arena chapter."""

from collections import Counter
from ast import literal_eval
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
    data = archive.read(path)
    root = ElementTree.fromstring(data)
    for node in root.iter():
        tag = node.tag.removeprefix('{http://www.w3.org/2000/svg}')
        assert tag in {'svg', 'style', 'g', 'rect', 'circle', 'text', 'line', 'polygon', 'path', 'polyline', 'ellipse',
                       'defs', 'clipPath', 'mask'}, (path, tag)
        for attribute, value in node.attrib.items():
            assert not attribute.startswith('on') and ':' not in attribute and '{' not in attribute, path
            if re.search(r'url\s*\(', value, flags=re.I):
                assert attribute in {'mask', 'clip-path'} and re.fullmatch(r'url\(#[a-zA-Z][\w-]*\)', value), path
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


def bank_diagram(archive, prefix, name, uid, role, assets, chapter):
    data, width, height = source_figure(archive, prefix + name)
    # Install exactly the checked bytes independently of git checkout line endings.
    data = data.strip().replace(b'\r', b'').replace(b'\n', b'')
    digest = sha256(data).hexdigest()
    file_id = 'pkg_0580_' + digest
    path = content / chapter / (digest + '.svg')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    caption = 'Venn diagram for the question' if role == 'STATEMENT' else 'Completed Venn diagram'
    assets.append(dict(question_uid=uid, file_id=file_id, path=path.as_posix(), sha256=digest,
                       size=len(data), width=width, height=height, mime='image/svg+xml', role=role, caption=caption))
    return f'<figure><img src="/api/files/{file_id}" alt="{caption}" width="{width}" height="{height}"></figure>'


def public_diagram(archive, prefix, name, chapter):
    data, width, height = source_figure(archive, prefix + 'visuals/' + name)
    target = Path('public/assets/study/0580') / chapter / name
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


def sets_paper(archive, prefix, row, index, markup=sets_text):
    problem = markup(row['question'])
    if row.get('diagram'):
        asset = public_diagram(archive, prefix, Path(row['diagram']['student_svg']).name, 'sets-and-venn')
        problem += f'<p><img src="{asset["src"]}" alt="Venn diagram" width="{asset["width"]}" height="{asset["height"]}"></p>'
    marking = '<ul>' + ''.join('<li>' + mark['code'] + ' ' + mark['description_html'] + '</li>'
                               for mark in sets_marks(row, markup)) + '</ul>'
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


def numeric_project(row, key):
    uid = row['id']
    check = numeric_fields(row)
    title = {'mcq': 'Concept check', 'short-answer': 'Short answer', 'exam-style': 'Written practice'}[row['type']]
    return dict(id=uid, family_uid=uid, lesson=key, title=title, collection='short' if check else 'exam',
                fields=check, marks=row.get('marks', 1), prompt_html=format_text(row['question']),
                hint_html=format_text(row['hint']), answer_html=format_text(row['correct_answer']),
                solution_html=format_text(row['solution']),
                difficulty={'Foundation': 1, 'Core': 2, 'Extended': 3, 'Exam Standard': 3, 'Advanced': 4}[row['difficulty']],
                parts=[dict(label='a', marking_criteria=sets_marks(row, format_text))],
                verification=f'Original owner item {uid}. {row["tier"]}. {row["calculator"]}. '
                             + ', '.join(row['calculator_papers']))


def numeric_sections(markdown, archive, prefix, uid, chapter, models, split_example, level='core'):
    blocks, examples = [], []
    objective = ''
    for heading, body in re.findall(r'^#{2,3} (.+)\n([\s\S]*?)(?=^#{2,3} |\Z)', markdown, flags=re.M):
        if heading.lower() == 'learning objectives':
            objective = format_text(body.strip())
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
                                                             alt=caption, caption=format_text(caption))))
                continue
            if m := re.match(r'^([1-9]\d*)\. (.+)', heading):
                question, solution = split_example(uid, int(m[1]), part)
                blocks.append(dict(kind='example', index=len(examples), tryFirst=True))
                examples.append(dict(title=m[2], question=format_text(question), solution=[format_text(solution)]))
                continue
            kind = {'stop & think': 'further', 'common mistakes': 'mistake', 'exam tips': 'tip'}.get(heading.lower(), 'text')
            block = dict(kind=kind, html=format_text(part))
            if kind in ('text', 'further'):
                block['title'] = heading
            blocks.append(block)
    for model in models:
        blocks.append(dict(kind='powersRootsLab', id=uid + '-' + model, lab=model))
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


if __name__ == '__main__':
    generator = {'--sets': generate_sets, '--powers': generate_powers}.get(sys.argv[2] if len(sys.argv) > 2 else '', generate_types)
    generator(Path(sys.argv[1]))
