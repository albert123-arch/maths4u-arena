"""Project reviewed records from the shared Pure 3 chapters 6–11 archive."""

from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
from zipfile import ZipFile


base_dir = Path('content/original/9709-p3')
helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-algebra-stage12d.py')))
emit, render, vector = (helpers[name] for name in ('emit', 'render', 'vector'))


def source_chapter(path, number):
    assert sha256(path.read_bytes()).hexdigest() == '2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8'
    archive = ZipFile(path)
    try:
        prefix, = [name.removesuffix('question_bank.json') for name in archive.namelist()
                   if name.startswith(f'9709_P3_Chapter{number:02d}_') and name.endswith('/question_bank.json')]
        payload = json.loads(archive.read(prefix + 'question_bank.json'))
        master = json.loads(archive.read('9709_P3_06-11_Bank.json'))
        selected = [q for q in master if q['id'].startswith(f'P3-C{number:02d}-')]
        for row in selected:
            diagram = row.get('diagram', '')
            if diagram.startswith(prefix):
                archive.getinfo(diagram)
                row['diagram'] = diagram.removeprefix(prefix)
        assert payload == selected
        assert len(payload) == len({row['id'] for row in payload})
        return archive, prefix, payload
    except BaseException:
        archive.close()
        raise


def project(row, title, key, short=None):
    kind = row['type']
    fields = []
    criteria = {}
    if kind == 'exam_style':
        for mark in row['mark_scheme']:
            letter = re.match(r'^\(([a-z])\)\s*', mark['criterion'])
            label = letter[1] if letter else 'a'
            criterion = mark['criterion'][letter.end():] if letter else mark['criterion']
            criterion = re.sub(r'^[MAB]\d+\s+', '', criterion)
            criteria.setdefault(label, []).append(dict(code=mark['code'], marks=mark['marks'], description_html=render(criterion),
                **({'guidance_html': render('Follow through when the previous method and result are consistent.')}
                   if mark.get('follow_through') else {})))
    elif kind == 'multiple_choice':
        values = dict(zip('ABCD', row['options'], strict=True))
        assert values[row['correct_option']] == row['correct_answer']
        fields = [dict(key='answer', label='Answer', type='choice', expected=row['correct_option'],
                       options={label: helpers['markup'](value) for label, value in values.items()})]
    else:
        assert kind == 'short_answer' and short
        fields = short
    if kind != 'exam_style':
        assert row['marks'] == 1
        criteria['a'] = [dict(code='B1', marks=1, description_html=render('Give all requested values.' if len(fields) > 1
                                                                        else 'Give the correct answer.'))]
    assert sum(mark['marks'] for group in criteria.values() for mark in group) == row['marks']
    return dict(id=row['id'], family_uid=row['id'], lesson=key, title=title, collection='exam' if kind=='exam_style' else 'short',
                fields=fields, prompt_html=render(row['question']), answer_html=render(row['correct_answer']),
                hint_html=render(row['hint']), solution_html=render('\n\n'.join(row['solution'])), marks=row['marks'],
                parts=[dict(label=label, marking_criteria=marks) for label, marks in criteria.items()],
                difficulty={'Foundation': 1, 'Core': 2, 'Exam Standard': 3}[row['difficulty']],
                verification=f'Owner Pure 3 chapters 6–11 archive item {row["id"]}. Source algebra and Arena checks.')


def build_study(archive, prefix, chapter, lesson, baseline, check, lab_kind, mode):
    example = lesson['worked_examples'][0]
    data, width, height = vector(archive, prefix + lesson['svg'])
    target = Path('public/assets/study/9709-p3') / chapter / Path(lesson['svg']).name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', data))
    cap = lesson['caption']
    ident = 'p3-' + chapter
    return dict(
        sections=[dict(id=ident + '-' + mode, title=lesson['title'], label=lesson['title'], minutes=8, level='core',
                       intro=render(lesson['objective']), blocks=[
                           dict(kind='key', html=render(lesson['idea'])), dict(kind='example', index=0),
                           dict(kind='figure', figure=dict(src='/' + target.relative_to('public').as_posix(), alt=cap,
                                                           caption=render(cap), width=width, height=height)),
                           dict(kind='check', id=ident + '-check-' + mode, title=check['title'], prompt=check['prompt_html'],
                                fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']),
                           dict(kind='mistake', html=render(lesson['mistake'])),
                           *([dict(kind=lab_kind, id=ident + '-lab-' + mode, lab=mode)] if lab_kind else [])])],
        examples=[dict(title=lesson['title'], question=render(example['prompt']), solution=[render(step) for step in example['steps']])],
        extraPractice=[], revision={**baseline, 'examTip': baseline['examTip'] + render(lesson['exam_tip'])},
    )


def verify_unique(existing, new):
    def normal(question):
        return re.sub(r'[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', question['prompt_html']).lower())
    seen = {normal(question): question['id'] for question in existing}
    for question in new:
        key = normal(question)
        assert key not in seen, (question['id'], seen.get(key))
        seen[key] = question['id']


def combine_study_sections(values):
    sections = []
    for index, block in enumerate(values):
        section, = block['sections']
        for item in section['blocks']:
            if item['kind'] == 'example':
                item['index'] = index
        sections.append(section)
    return dict(sections=sections, examples=[block['examples'][0] for block in values],
                extraPractice=[], revision=values[-1]['revision'])
