"""Project the checked Chapter 4 owner ZIP onto existing Probability lessons."""

from fractions import Fraction
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-s1-representation-stage12c.py')))
content = helpers['CONTENT']
markup, paragraphs, parts_list, vector, emit = (helpers[key] for key in ('markup', 'paragraphs', 'parts_list', 'vector', 'emit'))

selections = {
    'MCQ': {1: 'Distinguish labels from outcomes', 6: 'Find the neither region', 7: 'Find the first success',
            9: 'Multiply unequal branches', 12: 'Use the conditional denominator', 14: 'Check independence',
            17: 'Add disjoint paths', 20: 'Recognise a shared source', 21: 'Update after a draw', 23: 'Apply conditional replacement'},
    'SHORT': {1: 'Use a weighted sample space', 4: 'Recover the intersection', 7: 'At most one success',
              8: 'Different probabilities across trials', 11: 'Condition on a complement', 14: 'Use a two-way table',
              16: 'Combine three sources', 17: 'Reverse a conditional probability', 21: 'Sample three in order', 23: 'Transfer a counter'},
    'EXAM': {1: 'Find a probability with a piecewise score', 3: 'Construct a Venn diagram',
             5: 'Pool relative frequencies', 10: 'Model a limited attempt rule', 12: 'Combine three possible scores',
             15: 'Count adjacent successes', 18: 'Recover an independent table cell', 20: 'Condition on grouped frequencies',
             21: 'Condition on more than one restriction', 25: 'Construct and reverse a tree', 28: 'Calculate with a shared source',
             29: 'Calculate with a new source each time', 33: 'Condition after sampling without replacement',
             34: 'Return a counter only on one branch', 35: 'Transfer between two bags'},
}

specs = [
    ('outcomes', 'Count equally likely elementary outcomes', '01_dice_grid.svg', 1, 1,
     'Two fair four-sided dice numbered 1 to 4 are rolled independently. Find the probability that the total is 5.',
     'Count the ordered pairs that produce the required sum. Use all 16 ordered pairs as the denominator.',
     'A roll has 16 equally likely pairs, but the seven possible totals have different probabilities.'),
    ('trials', 'Multiply probabilities along independent paths', '05_sequences.svg', 6, 7,
     'Three independent attempts each succeed with probability $1/4$. Find the probability that exactly one succeeds.',
     'List the successful paths, multiply along each path, and sum the probabilities of the disjoint paths.',
     'Use an equal path multiplier only when the paths have equal weights. Different trial rates can give different path weights.'),
    ('condition', 'Restrict the sample space first', '09_condition.svg', 11, 14,
     r'In a group of 60, 24 satisfy $A$, 30 satisfy $B$ and 18 satisfy both. Find $P(A\mid B)$ and $P(B\mid A)$.',
     'The condition fixes the denominator. The numerator counts the outcomes that also satisfy the requested event.',
     'Interchanging the two events generally changes the denominator.'),
    ('mixture', 'Reverse a conditional probability using the tree', '13_mixture.svg', 16, 16,
     r'Supplier A is chosen with probability $2/5$. A part passes with probability $3/4$ from A and $2/3$ from B. Find $P(\text{Pass})$ and $P(A\mid\text{Pass})$.',
     'Multiply along the two pass paths and add them. To condition on a pass, divide the A-pass path by the total pass probability.',
     'Use every path compatible with the condition in its denominator.'),
    ('inventory', 'Update the sample after a draw', '17_without.svg', 21, 21,
     'A bag contains four red and three blue counters. Draw two without replacement. Find the probability of different colours.',
     'Calculate each second-stage probability from the remaining inventory on that branch. Then add the red-blue and blue-red paths.',
     'Without replacement, both the total and the relevant colour count can change on the second draw.'),
]


def math(value, render=paragraphs):
    try:
        exact = Fraction(value)
    except (TypeError, ValueError, ZeroDivisionError):
        return render(value)
    if exact.denominator == 1:
        return render(f'${exact.numerator}$')
    return render(fr'$\frac{{{exact.numerator}}}{{{exact.denominator}}}$')


def figure(archive, path, uid, role, assets):
    name = Path(path).name
    assert name in {'exam_histogram.svg', 'exam_tree.svg', 'exam_venn.svg'}
    data, width, height = vector(archive, 'svg/' + name)
    digest = sha256(data).hexdigest()
    target = content / 'probability' / (digest + '.svg')
    target.write_bytes(data)
    caption = {'exam_histogram.svg': 'Histogram for the grouped frequency question.', 'exam_tree.svg': 'Completed supplier probability tree.',
               'exam_venn.svg': 'Completed Venn diagram for the survey.'}[name]
    file_id = 'pkg_s1prob_' + digest
    assets.append(dict(question_uid=uid, file_id=file_id, path=target.as_posix(), sha256=digest, size=len(data), width=width,
                       height=height, mime='image/svg+xml', role=role, caption=caption))
    return f'<figure><img src="/api/files/{file_id}" alt="{escape(caption)}"></figure>'


def project(archive, row, label, assets, topic_keys, figure_for=figure, source_label='Owner ZIP', render=paragraphs,
            numeric_answer=lambda answer: math(answer['value'])):
    uid, mode, raw_parts = row['id'], row['type'], row['parts']
    first = raw_parts[0]['answer']
    assert row['source'] in {'Original Maths4U practice; not an official Cambridge question.',
                             'Original Maths4U Arena practice; not an official Cambridge question.'} and row['scope'] == 'bank'
    fields = []
    prompt = render(row['question'])
    if mode == 'mcq':
        options = {item['id']: math(item['text'], markup) for item in first['options']}
        fields = [dict(type='choice', key='answer', label='Answer', expected=first['value'], options=options)]
        answer = '<p>' + options[first['value']] + '</p>'
    elif mode == 'short':
        assert first['kind'] == 'numeric'
        exact = first['rounding']['mode'] == 'exact'
        fields = [dict(type='number', key='answer', label='Exact answer' if exact else 'Answer', expected=first['value'])]
        answer = numeric_answer(first)
    else:
        prompt += ''.join(figure_for(archive, asset, uid, 'STATEMENT', assets) for asset in row.get('assets', []))
        prompt += parts_list(render(part['question']) for part in raw_parts)
    solutions, marks, answers = [], [], []
    for part in raw_parts:
        worked = render(part['solution'].split(' Calculation: ')[0])
        if part.get('calculation_latex'):
            worked += paragraphs('$$' + part['calculation_latex'] + '$$')
        asset = part['answer'].get('solution_asset')
        if asset:
            worked += figure_for(archive, asset, uid, 'SOLUTION', assets)
        solutions.append(worked)
        answers.append(numeric_answer(part['answer']) if part['answer']['kind'] == 'numeric' else worked)
        criteria = [dict(code=m['code'], marks=m['marks'], description_html=render(m['criterion']),
                         **({'guidance_html': paragraphs('Requires the corresponding method mark.')} if m.get('depends_on') else {}))
                    for m in part['mark_scheme']]
        assert sum(m['marks'] for m in criteria) == part['marks']
        marks.append(dict(label=part['part_id'], marking_criteria=criteria))
    if mode == 'exam':
        answer = parts_list(answers)
    return dict(id=uid, family_uid=uid, lesson=topic_keys[row['proposed_arena_topic_id']], title=label,
                collection='exam' if mode == 'exam' else 'short', fields=fields, prompt_html=prompt, answer_html=answer,
                hint_html=parts_list(paragraphs(p['hint']) for p in raw_parts) if mode == 'exam' else paragraphs(raw_parts[0]['hint']),
                solution_html=parts_list(solutions) if mode == 'exam' else solutions[0], parts=marks, marks=row['marks'],
                difficulty=3 if mode == 'exam' else 2 if mode == 'short' else 1,
                verification=f"{source_label} chapter {row['chapter']}, {uid}. Source arithmetic and Arena package checks.")


def main():
    path = Path(sys.argv[1])
    assert sha256(path.read_bytes()).hexdigest() == '7c2b3427b133e00425ad657fce63faf1b597b69d46d249cba27b983c19a84ffc'
    base = json.loads((content / 'probability-v1.json').read_text(encoding='utf-8'))
    previous = json.loads((content / 'probability-study.json').read_text(encoding='utf-8'))
    topic_keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    assets, study = [], {}
    with ZipFile(path) as archive:
        bank = json.loads(archive.read('questions/question_bank.json'))['questions']
        records = {row['id']: row for row in bank}
        assert len(records) == len(bank) == 120 and all(row['chapter'] == 4 for row in bank)
        selected = {uid: project(archive, records[uid], label, assets, topic_keys) for mode, values in selections.items()
                    for n, label in values.items() for uid in [f'S1PROB-{mode}-{n:03}']}
        def normal(html):
            return re.sub(r'[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', html).lower())
        added = [normal(q['prompt_html']) for q in selected.values()]
        assert len(set(added)) == len(added) and not set(added).intersection(normal(q['prompt_html']) for q in base['questions'])
        for i, (lesson, spec) in enumerate(zip(base['lessons'], specs, strict=True), start=1):
            mode, title, file, example, check_number, prompt, intro, mistake = spec
            text = archive.read(f'theory/lesson_4_{i}.md').decode('utf-8')
            worked = re.search(rf'^## Worked example {example} [^\n]*\n(.*?)(?=^## Worked example |\Z)', text, re.M | re.S)[1].strip()
            caption = re.search(r'!\[([^\]]+)\]', worked)[1]
            solution = [paragraphs(block) for block in worked.split('\n\n') if block.strip() and not block.startswith('![')][-1]
            target = Path('public/assets/study/9709-s1/probability') / file
            target.parent.mkdir(parents=True, exist_ok=True)
            svg, w, h = vector(archive, 'svg/' + file)
            target.write_bytes(svg)
            check = selected[f'S1PROB-SHORT-{check_number:03}']
            revision = previous[lesson['id']]['revision']
            study[lesson['id']] = dict(sections=[dict(id='s1prob-' + mode, title=title, label=title, minutes=9, level='core',
                intro=paragraphs(intro), blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                    src='/' + target.relative_to('public').as_posix(), alt=caption, caption=paragraphs(caption), width=w, height=h)),
                    dict(kind='check', id='s1prob-check-' + mode, title=check['title'], prompt=check['prompt_html'],
                         fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']),
                    dict(kind='mistake', html=paragraphs(mistake)), dict(kind='probabilityLab', id='s1prob-lab-' + mode, lab=mode)])],
                examples=[dict(title=title, question=paragraphs(prompt), solution=[solution])], extraPractice=[],
                revision={**revision, 'examTip': revision['examTip'] + paragraphs(mistake)})
    emit(content / 'probability-stage12c.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[], practicePool=True,
                                                    questions=list(selected.values()), assets=assets))
    emit(content / 'probability-stage12c-study.json', study)


if __name__ == '__main__':
    main()
