"""Generate the immutable Counting edition from the checked owner directory."""

from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-s1-probability-stage12c.py')))
content = helpers['content']
project, paragraphs, vector, emit = (helpers[key] for key in ('project', 'paragraphs', 'vector', 'emit'))
example_step = helpers['helpers']['example_step']

labels = {
    13: 'Assign different medals', 15: 'Handle a leading zero', 19: 'Order the objects inside a block',
    21: 'Distinguish absence of a full block from no adjacent pair', 24: 'Include a named member', 26: 'Count visible selections',
    29: 'Remove group labels', 30: 'Allocate numbered seats', 33: 'Restrict the denominator', 35: 'Account for repeated visible labels',
    38: 'Count even arrangements with zero', 40: 'Fix a position before arranging', 44: 'Arrange two adjacent pairs',
    45: 'Check the number of available gaps', 47: 'Select from three categories', 49: 'Select one complete couple',
    53: 'Split equally sized unnamed groups', 55: 'Choose seats across rows', 56: 'Choose then arrange', 59: 'Count only the feasible compositions',
    61: 'Count restricted digits in cases', 63: 'Fix the relative order of three objects', 67: 'Count forbidden successive choices',
    69: 'Arrange repeated objects with end conditions', 71: 'Find exactly two runs', 76: 'Separate identical objects and fix ends',
    77: 'Count selections with category minima', 79: 'Count selections of complete pairs', 84: 'Recover an unknown group size',
    87: 'Divide into unnamed groups of different sizes', 88: 'Apply constraints across two rows', 89: 'Handle vacant seats and an aisle',
    93: 'Condition on physical selections', 96: 'Find the probability of two seating conditions', 98: 'Test independence by counting',
}
specs = [
    ('slots', 'Assign distinct objects to ordered positions', '02_slots.svg', 2, 38,
     'A shop displays four of its eight distinct posters in four numbered positions. How many displays are possible?',
     'Fill the numbered positions one by one. Each choice removes one poster from the available pool.',
     'Arrange the four chosen posters. The remaining posters play no role in the order.'),
    ('blocks', 'Count the allowed orders inside a block', '08_block.svg', 10, 44,
     'Six distinct people stand in a line. A, B and C must be consecutive, with B between A and C. How many arrangements are possible?',
     'Treat the consecutive people as one unit, then multiply by the number of internal orders that satisfy the restriction.',
     'Here only ABC and CBA are allowed. Counting all six internal orders ignores the condition on B.'),
    ('composition', 'Count one composition at a time', '12_compositions.svg', 16, 49,
     'Select five books from six distinct novels and four distinct textbooks, with at least two of each type. How many selections are possible?',
     'List the feasible compositions. Multiply the two category counts within a composition, then add across disjoint compositions.',
     'A single binomial coefficient ignores the required composition of the selection.'),
    ('groups', 'Divide out only interchangeable groups', '17_mixed_groups.svg', 23, 53,
     'Eight people are divided into unnamed groups of sizes 2, 3 and 3. How many such divisions are possible?',
     'Choose the group distinguished by size. When counting the other groups by order of selection, divide out equivalent orderings.',
     'Only the two triples are interchangeable here. The pair has a different size.'),
    ('conditional', 'Restrict the denominator to allowed selections', '22_condition.svg', 30, 59,
     'Select four people uniformly from seven seniors and five juniors. Given at least three seniors were selected, find the probability of exactly three seniors.',
     'Count favourable selections and all selections compatible with the condition. Use the same outcome units in both counts.',
     'Selections with fewer than three seniors are excluded from the denominator.'),
]


class OwnerDirectory:
    def __init__(self, root):
        self.root = root.resolve()

    def read(self, path):
        target = (self.root / path).resolve()
        assert target.is_relative_to(self.root)
        return target.read_bytes()


def figure(source, name, uid, role, assets):
    assert name == 'svg/exam_aisle.svg' and role == 'STATEMENT'
    data, width, height = vector(source, name)
    digest = sha256(data).hexdigest()
    path = content / 'counting' / (digest + '.svg')
    path.write_bytes(data)
    file_id = 'pkg_s1count_' + digest
    caption = 'Eight labelled seats in two rows, with an aisle between the left and right seats.'
    assets.append(dict(question_uid=uid, file_id=file_id, path=path.as_posix(), sha256=digest, size=len(data),
                       width=width, height=height, mime='image/svg+xml', role=role, caption=caption))
    return f'<figure><img src="/api/files/{file_id}" alt="{escape(caption)}"></figure>'


def main():
    source = OwnerDirectory(Path(sys.argv[1]))
    manifest_bytes = source.read('MANIFEST.sha256.json')
    assert sha256(manifest_bytes).hexdigest() == '2d474839a8f1fe536f1db0dca0c44046e69d79ad8a84ca57778e26a29d7a7499'
    for name, digest in json.loads(manifest_bytes).items():
        if not name.lower().endswith('.pdf'):
            assert sha256(source.read(name)).hexdigest() == digest, name
    base = json.loads((content / 'counting-v1.json').read_text(encoding='utf-8'))
    previous = json.loads((content / 'counting-study.json').read_text(encoding='utf-8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    bank = json.loads(source.read('questions/question_bank.json'))['questions']
    records = {int(row['id'][-3:]): row for row in bank}
    assert len(records) == len(bank) == 120 and all(q['chapter'] == 5 for q in bank)
    assets, questions, study = [], {}, {}
    for number, title in labels.items():
        row = records[number]
        if row['type'] == 'exam':
            assert row['context'].strip()
            row = {**row, 'question': row['context']}
        questions[number] = project(source, row, title, assets, keys, figure, 'Owner directory')
    def normal(html):
        return re.sub('[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', html).lower())
    added = [normal(q['prompt_html']) for q in questions.values()]
    assert len(set(added)) == len(added) and not set(added).intersection(normal(q['prompt_html']) for q in base['questions'])
    for index, (lesson, spec) in enumerate(zip(base['lessons'], specs, strict=True), start=1):
        mode, title, name, example, check_index, prompt, intro, mistake = spec
        text = source.read(f'theory/lesson_5_{index}.md').decode('utf-8')
        worked = re.search(rf'^### Worked Example {example} [^\n]*\n(.*?)(?=^#|\Z)', text, re.M | re.S)[1].strip()
        solved = [example_step(piece) for piece in worked.split('\n\n') if piece.strip() and not piece.startswith('![')]
        target = Path('public/assets/study/9709-s1/counting') / name
        target.parent.mkdir(parents=True, exist_ok=True)
        svg, w, h = vector(source, 'svg/' + name)
        target.write_bytes(svg)
        caption = re.search(r'!\[([^\]]+)\]\(\.\./svg/' + re.escape(name), text)[1]
        check, revision = questions[check_index], previous[lesson['id']]['revision']
        study[lesson['id']] = dict(sections=[dict(id='s1count-' + mode, title=title, label=title, minutes=9, level='core',
            intro=paragraphs(intro), blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                src='/' + target.relative_to('public').as_posix(), alt=caption, caption=paragraphs(caption), width=w, height=h)),
                dict(kind='check', id='s1count-check-' + mode, title=check['title'], prompt=check['prompt_html'],
                     fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']),
                dict(kind='mistake', html=paragraphs(mistake)), dict(kind='countingLab', id='s1count-lab-' + mode, lab=mode)])],
            examples=[dict(title=title, question=paragraphs(prompt), solution=solved)], extraPractice=[],
            revision={**revision, 'examTip': revision['examTip'] + paragraphs(mistake)})
    emit(content / 'counting-stage12c.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                practicePool=True, questions=list(questions.values()), assets=assets))
    emit(content / 'counting-stage12c-study.json', study)


if __name__ == '__main__':
    main()
