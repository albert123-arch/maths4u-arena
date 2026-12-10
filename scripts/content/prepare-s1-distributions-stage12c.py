"""Project a single chapter of the owner's discrete-distribution archive."""

from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-s1-probability-stage12c.py')))
content = helpers['content']
emit, project, vector = (helpers[key] for key in ('emit', 'project', 'vector'))
example_step = helpers['helpers']['example_step']

labels = {
    13: 'Find variance from a distribution table', 18: 'Use the valid normalising root',
    20: 'Count ordered spinner sums', 26: 'Apply a score rule to each pair',
    27: 'Count physical subsets', 31: 'Use the first red position',
    32: 'Redistribute the rerolled mass', 34: 'Use the terminal event in a retry model',
    35: 'Use a fair entry fee', 36: 'Find a missing value from the expectation',
    37: 'Check which parameters give valid probabilities', 53: 'Recover the remaining mass',
    38: 'Find spread for a scoring rule', 60: 'Find a grouped score from spinner results',
    39: 'Count how many labels are represented', 40: 'Find the last red position',
    42: 'Condition a sample distribution', 46: 'Include the capped outcome',
    47: 'Use both valid signs', 50: 'Compare two expected rewards',
    61: 'Complete a probability distribution', 65: 'Solve for two missing probabilities', 68: 'Bound a probability parameter',
    69: 'Group equal sums from ordered pairs', 71: 'Combine repeated products', 76: 'Use least common multiples as scores',
    77: 'Build a distribution without replacement', 81: 'Find the distribution of distinct labels', 83: 'Find when the last red appears',
    85: 'Find a distribution after a reroll', 87: 'Renormalise a restricted distribution', 92: 'Build a finite waiting distribution',
    93: 'Find a fair fee and a variance', 95: 'Find both roots using variance', 100: 'Recover a distribution from two moments',
}

sections = [
    ('mass', 'Complete a table and calculate its moments', 37,
     'Use the sum of probabilities to find the missing mass. Compute the first and second moments from the completed table.',
     'The total mass must be one, and every probability must be non-negative.'),
    ('grid', 'Group equal results of a finite experiment', 38,
     'List equally likely ordered pairs, evaluate the score for every pair, and combine cells with equal scores.',
     'Repeated labels on a spinner represent distinct physical sectors and may contribute to the same score.'),
    ('sample', 'Count the support under sampling without replacement', 39,
     'Find the smallest and largest attainable red counts, then count physical subsets for each attainable number.',
     'Choose numerator and denominator from the same sampling model and retain zero mass outside the support.'),
    ('reroll', 'Combine direct and rerolled paths', 42,
     'Start with the first spinner. For each score, decide whether the process stops or continues. Combine terminal paths with a common result.',
     'Each continuing path is weighted by the probability of reaching its branch.'),
    ('fee', 'Distinguish expected net gain from prize spread', 50,
     'Find the expected gross prize. Use this expectation as the fee for zero expected net gain.',
     'Subtracting a fixed fee shifts the expectation and leaves variance unchanged.'),
]


def render(source):
    parts = []
    for block in re.split(r'\n\s*\n', source.strip()):
        if not block.strip():
            continue
        text = example_step(block)
        parts.append(re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', text))
    return ''.join(parts)


def generate(path, chapter, slug, prefix, lab_kind, titles, specs):
    assert sha256(path.read_bytes()).hexdigest() == 'cb51f01369033f4b8365a162f4770a92eec7b88f3fbd34ee8a1a55040c3d361f'
    base = json.loads((content / f'{slug}-v1.json').read_text(encoding='utf-8'))
    old = json.loads((content / f'{slug}-study.json').read_text(encoding='utf-8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    assets, questions, study = [], {}, {}
    with ZipFile(path) as zip_file:
        master = json.loads(zip_file.read('questions/question_bank.json'))['questions']
        source = [q for q in master if q['chapter'] == chapter]
        subset = json.loads(zip_file.read(f'questions/chapter_{chapter}.json'))['questions']
        assert len(source) == 120 and subset == source
        seen = {int(q['id'][-3:]): q for q in source}
        for n, title in titles.items():
            row = seen[n]
            if row['type'] == 'exam':
                row = {**row, 'question': row['context']}
            questions[n] = project(zip_file, row, title, assets, keys, render=render)
        def normal(html):
            return re.sub('[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', html).lower())
        new_prompts = [normal(q['prompt_html']) for q in questions.values()]
        assert len(set(new_prompts)) == len(new_prompts) and not set(new_prompts).intersection(normal(q['prompt_html']) for q in base['questions'])
        for i, (lesson, spec) in enumerate(zip(base['lessons'], specs, strict=True), start=1):
            mode, title, check_index, intro, mistake = spec
            text = zip_file.read(f'theory/lesson_{chapter}_{i}.md').decode('utf8')
            example = re.search(r'^### Worked Example 1 [^\n]*\n(.*?)(?=^#|\Z)', text, re.M | re.S)[1].strip()
            prompt, solution = example.split('**Solution**', 1)
            clean = re.sub(r'^!\[[^\n]*$', '', solution, flags=re.M).strip()
            asset_filename = f'ex-{chapter}-{i}-01.svg'
            data, w, h = vector(zip_file, 'svg/' + asset_filename)
            target = Path('public/assets/study/9709-s1') / slug / asset_filename
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
            caption = title + '.'
            check, revision = questions[check_index], old[lesson['id']]['revision']
            level = 'further' if chapter == 7 and i == 5 else 'core'
            study[lesson['id']] = dict(sections=[dict(id=prefix + mode, title=title, label=title, minutes=9, level=level,
                intro=render(intro), blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                    src='/' + target.relative_to('public').as_posix(), alt=caption, caption=render(caption), width=w, height=h)),
                    dict(kind='check', id=prefix + 'check-' + mode, title=check['title'], prompt=check['prompt_html'],
                         fields=check['fields'], hint=check['hint_html'], solution=check['solution_html']),
                    dict(kind='mistake', html=render(mistake)), dict(kind=lab_kind, id=prefix+'lab-'+mode, lab=mode)])],
                examples=[dict(title=title, question=render(prompt), solution=[render(clean)])], extraPractice=[],
                revision={**revision, 'examTip': revision['examTip'] + render(mistake)})
    emit(content/f'{slug}-stage12c.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[], practicePool=True,
                                              questions=list(questions.values()), assets=assets))
    emit(content/f'{slug}-stage12c-study.json', study)


if __name__ == '__main__':
    generate(Path(sys.argv[1]), 6, 'distributions', 's1dist-', 'distributionLab', labels, sections)
