"""Project original central-tendency examples, diagrams and selected questions."""

from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


source = runpy.run_path(str(Path(__file__).with_name('prepare-s1-representation-stage12c.py')))
content = source['CONTENT']
emit, paragraphs, example_step, vector = (source[key] for key in ('emit', 'paragraphs', 'example_step', 'vector'))
prefix = 'S1RD-C02-'
labels = {
    'MCQ': {3: 'Identify a mode', 5: 'Interpret a skewed distribution', 7: 'Recover the original total',
            9: 'Undo a linear code', 11: 'Distinguish exact and estimated results', 14: 'Locate an interpolated median',
            16: 'Bound a weighted mean', 17: 'Combine medians', 19: 'Correct a recorded value', 22: 'Use a rounded mean'},
    'SHORT': {1: 'Find the original mean', 4: 'Decode the mean', 6: 'Find the coding origin',
              9: 'Recover a missing frequency', 11: 'Combine two means', 12: 'Recover the size of a group',
              16: 'Correct the total', 17: 'Recover the sum of two missing values'},
    'EXAM': {1: 'Compare the effect of an extreme value', 3: 'Choose a representative repair cost',
             4: 'Decode a shifted total', 6: 'Find the coding origin', 7: 'Use grouped midpoints',
             10: 'Recover frequencies from running totals', 11: 'Justify a weighted mean', 13: 'Combine separately coded groups',
             15: 'Find a removed observation', 17: 'Recover two missing records', 18: 'Bound a total from rounding',
             19: 'Estimate a mean from a histogram'},
}
captions = {'EXAM-019': 'Histogram showing the frequency density of each class of object masses.'}

sections = [
    ('outlier', 'When an extreme value changes the mean', '06_centre.svg', 1, 1,
     'For 6, 8, 12, 14 and 20, find the mean and median. Replace 20 with 80 and find both again.',
     'A large record adds directly to the total. Keep the data ordered when checking whether the middle observation moves.',
     'An extreme value often leaves the median unchanged. Inspect the positions before assuming that it will.'),
    ('coding', 'Undo a linear code in the correct order', '07_coding.svg', 2, 4,
     r'For 16 readings, $\sum(2x-5)=144$. Find $\bar x$. If $\sum(x-c)=16$ for those readings, find $c$.',
     r'Divide the coded sum by the number of readings first. Then invert the equation for the coded mean.',
     'When undoing a code, distinguish the offset per observation from the offset in the total.'),
    ('grouping', 'Estimate the mean from class midpoints', '08_grouping.svg', 2, 9,
     'The mass classes 10–14 g, 14–20 g and 20–30 g have frequencies 12, 15 and 10. Estimate the mean mass.',
     'Use one representative value per class. Find the midpoint of each class, multiply by its frequency, add the products and divide by the total frequency.',
     'An exact calculation from midpoint data is still an estimate of the original mean.'),
    ('weighted', 'Combine group totals before dividing', '09_weighted.svg', 1, 11,
     'Ten students score a mean of 60. Thirty students score a mean of 80. Find the overall mean.',
     'Multiply each mean by its group size. Add those totals, then divide by the total group size.',
     'The simple average of the two means applies when the two groups have equal sizes.'),
    ('records', 'Correct one entry by correcting the total', '10_records.svg', 1, 16,
     'Eighteen readings have a recorded mean of 12. A value of 9 was entered as 19. Find the corrected mean.',
     'Find the old total, subtract the wrong entry and add the correct entry. Use the original count because the same record is replaced.',
     'For a replacement, leave the count fixed. For an addition or removal, also update the count.'),
]


def main():
    archive_path = Path(sys.argv[1])
    assert sha256(archive_path.read_bytes()).hexdigest() == '28579612ae4e2f8711dc8b515a74d28835747a347ba9618a72afb07acd92aace'
    base = json.loads((content / 'central-tendency-v1.json').read_text(encoding='utf-8'))
    previous = json.loads((content / 'central-tendency-study.json').read_text(encoding='utf-8'))
    assets, edition_study = [], {}
    with ZipFile(archive_path) as archive:
        bank = json.loads(archive.read('questions/chapter_02.json'))
        records = {q['id']: q for q in bank}
        assert len(records) == len(bank) == 100 and all(q['chapter'] == 2 for q in bank)
        selected = {uid: source['question'](archive, records[uid], category, n, assets, base=base, labels=labels, captions=captions)
                    for category, choices in labels.items() for n in choices for uid in [prefix + f'{category}-{n:03}']}
        def normal(html):
            return re.sub('[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', html).lower())
        existing = {normal(q['prompt_html']) for q in base['questions']}
        prompts = [normal(q['prompt_html']) for q in selected.values()]
        assert not existing.intersection(prompts) and len(prompts) == len(set(prompts))
        for index, (lesson, spec) in enumerate(zip(base['lessons'], sections, strict=True), start=1):
            lab, title, filename, example, check_num, prompt, intro, mistake = spec
            text = archive.read(f'theory/lesson_2_{index}.md').decode('utf-8')
            examples = re.split(r'^### Worked example \d+.+$', text, flags=re.M)
            worked = examples[example].split('**Stop & Think:**')[0].strip()
            steps = [example_step(chunk) for chunk in worked.split('\n\n') if not chunk.startswith('![')]
            figure_data, width, height = vector(archive, 'svg/' + filename)
            target = Path('public/assets/study/9709-s1/central-tendency') / filename
            target.parent.mkdir(parents=True, exist_ok=True)
            # The inline figure is unaddressed; remove Matplotlib's trailing path whitespace.
            target.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)', b'', figure_data))
            caption = re.search(r'!\[([^\]]+)\]', text)[1]
            check = selected[prefix + f'SHORT-{check_num:03}']
            revision = previous[lesson['id']]['revision']
            edition_study[lesson['id']] = dict(sections=[dict(id='s1ct-' + lab, title=title, label=title, minutes=8,
                level='core', intro=paragraphs(intro), blocks=[dict(kind='example', index=0),
                dict(kind='figure', figure=dict(src='/' + target.relative_to('public').as_posix(), alt=caption,
                                                caption=paragraphs(caption), width=width, height=height)),
                dict(kind='check', id='s1ct-check-' + lab, title=check['title'], prompt=check['prompt_html'], fields=check['fields'],
                     hint=check['hint_html'], solution=check['solution_html']), dict(kind='mistake', html=paragraphs(mistake)),
                dict(kind='centreLab', id='s1ct-lab-' + lab, lab=lab)])],
                examples=[dict(title=title, question=paragraphs(prompt), solution=steps)], extraPractice=[],
                revision={**revision, 'examTip': revision['examTip'] + paragraphs(mistake)})
    emit(content / 'central-tendency-stage12c.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                         practicePool=True, questions=list(selected.values()), assets=assets))
    emit(content / 'central-tendency-stage12c-study.json', edition_study)


if __name__ == '__main__':
    main()
