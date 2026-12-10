"""Project the checked Normal Distribution package without exposing solution art in prompts."""

from hashlib import sha256
from html import escape
import json
from math import exp
from pathlib import Path
import re
import runpy
import sys
from zipfile import ZipFile


shared = runpy.run_path(str(Path(__file__).with_name('prepare-s1-distributions-stage12c.py')))
content = shared['content']
emit, project, render, vector = (shared[key] for key in ('emit', 'project', 'render', 'vector'))
parts_list = shared['helpers']['parts_list']

labels = {
    13: 'Read the variance in normal notation', 18: 'Choose the sign of the standardised cutoff',
    20: 'Locate a central probability interval', 23: 'Check the number of parameter equations',
    26: 'Choose the conditional region', 27: 'Model a count of qualifying observations',
    29: 'Correct a strict upper tail', 32: 'Apply the strict approximation conditions',
    34: 'Convert a rounded value to an interval', 36: 'Choose an exact or approximate model',
    37: 'Find a left-tail probability', 38: 'Find a right-tail probability',
    42: 'Find a lower quantile', 44: 'Recover the mean from an area',
    47: 'Estimate a count', 49: 'Link a normal event to a geometric model',
    51: 'Apply a continuity correction', 55: 'Check the minimum sample size for approximation',
    56: 'Find the probability of a rounded measurement', 59: 'Find the minimum number of trials',
    61: 'Standardise and use a complement', 64: 'Compare matching probability regions', 66: 'Convert measurement units',
    69: 'Find two percentiles', 73: 'Recover both parameters from opposite tails', 75: 'Find the mean and standard deviation from quartiles',
    77: 'Use a single-measurement probability in a binomial model', 80: 'Condition on a restricted interval', 83: 'Compare independent measurements',
    85: 'Apply the normal approximation and justify its use', 87: 'Correct both limits of an interval', 91: 'Check the approximation at its boundary',
    93: 'Choose a model at each stage', 94: 'Convert rounded measurements before modelling a count', 99: 'Reverse a symmetric conditional interval',
}

sections = [
    ('areas', 'Read a shaded area after standardising', 'a', 37,
     'Use the standard deviation to measure how far the boundary lies from the mean. Choose the correct shaded side before evaluating an area.',
     'The second parameter of the normal notation is the variance. The standardisation denominator is its square root.'),
    ('inverse', 'Go from a probability to its measurement cutoff', 'a', 42,
     'Convert the required area to a left-tail probability, recover its standard normal quantile, then return to the original units.',
     'A lower-tail probability below one half gives a cutoff below the mean.'),
    ('counts', 'Use one probability to estimate a count', 'a', 47,
     'Calculate the probability for one measurement first. Multiply by the number of observations to find the expected count.',
     'Keep the unrounded probability until the count is calculated. An expected count describes an average across repeated samples.'),
    ('correction', 'Translate discrete integers into a continuous region', 'b', 51,
     'Check the two binomial expected counts. Find the last integer included and place the continuous cutoff half a unit beyond it.',
     'For a strict event such as fewer than 33 successes, 32 is the last included integer and the corrected boundary is 32.5.'),
    ('mixed', 'Change the random variable when the question changes', 'a', 56,
     'Start with the normal model for one measurement to find its qualifying probability. Then model a count of independent qualifying observations.',
     'Use continuity correction for a normal approximation to a binomial count. A rounded measurement instead needs its actual rounding boundaries.'),
]


def figure_for(specs):
    def generate(_archive, name, identity, role, assets):
        spec = specs[name]
        assert role == 'SOLUTION' and re.fullmatch(r'svg/s1norm-bank-\d{3}-[a-z]\.svg', name)
        mu, sd = spec['mu'], spec['sd']
        assert sd > 0
        z_bounds = [(bound - mu) / sd for bound in spec['bounds']]
        assert len(z_bounds) in (1, 2)
        lo, hi = min(-4, *z_bounds), max(4, *z_bounds)
        def x(z):
            return 50 + 510 * (z - lo) / (hi - lo)
        def y(z):
            return 162 - 125 * exp(-z*z/2)
        def curve(left, right):
            return ' '.join(f'{x(z):.2f},{y(z):.2f}' for z in (left + i*(right-left)/100 for i in range(101)))
        region = spec['region']
        left, right = (lo, z_bounds[0]) if region == 'left' else (z_bounds[0], hi) if region == 'right' else tuple(z_bounds)
        caption = {'left': 'Normal curve with the lower-tail region shaded.', 'right': 'Normal curve with the upper-tail region shaded.',
                   'between': 'Normal curve with the requested interval shaded.'}[region]
        grid = ''.join(f'<path d="M{x(z):.2f} 162V{y(z):.2f}" stroke="#385778" stroke-dasharray="3 3"/>'
                       f'<text x="{x(z):.2f}" y="181" text-anchor="middle" font-size="13" fill="#253850">{value:.4g}</text>'
                       for z, value in zip(z_bounds, spec['bounds'], strict=True))
        raw = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 206" role="img" aria-label="{caption}">'
               f'<title>{caption}</title><rect width="600" height="206" fill="#ffffff"/>'
               f'<polygon points="{x(left):.2f},162 {curve(left,right)} {x(right):.2f},162" fill="#a9c8ed"/>'
               f'<polyline points="{curve(lo,hi)}" fill="none" stroke="#253850" stroke-width="2"/>'
               f'<path d="M50 162H560" stroke="#253850"/>{grid}'
               f'<text x="50" y="22" font-size="13" fill="#253850">Mean {mu:.4g}; standard deviation {sd:.4g}</text>'
               '</svg>').encode('utf8')
        digest = sha256(raw).hexdigest()
        output = content / 'normal' / (digest + '.svg')
        output.write_bytes(raw)
        file_id = 'pkg_s1norm_' + digest
        assets.append(dict(question_uid=identity, file_id=file_id, path=output.as_posix(), sha256=digest, size=len(raw),
                           width=600, height=206, mime='image/svg+xml', role=role, caption=caption))
        return f'<figure><img src="/api/files/{file_id}" alt="{escape(caption)}"></figure>'
    return generate


def main():
    path = Path(sys.argv[1])
    assert sha256(path.read_bytes()).hexdigest() == 'cc83ce674a5e2317916df85b222fa2b321c50925974383395359c4cf4cc51f5f'
    base = json.loads((content/'normal-v1.json').read_text(encoding='utf8'))
    old = json.loads((content/'normal-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    assets, questions, study, diagrams = [], {}, {}, {}
    with ZipFile(path) as archive:
        bank = json.loads(archive.read('questions/question_bank.json'))['questions']
        assert len(bank) == 120 and all(q['chapter'] == 8 for q in bank)
        records = {int(q['id'][-3:]): q for q in bank}
        alt = {(q['id'], q['part']): q['MF19'] for q in json.loads(archive.read('qa/mf19_alternatives.json'))['records']}
        for number, title in labels.items():
            row = records[number]
            if row['type'] == 'exam':
                row = {**row, 'question': row['context']}
            if row['type'] == 'short':
                assert (row['id'], 'a') not in alt
                rounding = row['parts'][0]['answer']['rounding']
                assert rounding['mode'] == 'exact' or rounding['mode'] == 'significant_figures' and rounding['digits'] == 3
            parts = []
            for part in row['parts']:
                answer = dict(part['answer'])
                solution = part['solution']
                if answer['kind'] == 'choice':
                    answer['options'] = [dict(id=letter, text=value) for letter, value in zip('ABCD', part['options'], strict=True)]
                if part.get('solution_figure'):
                    fig = part['solution_figure']
                    diagrams[fig] = part['diagram_spec']
                    answer['solution_asset'] = fig
                if (row['id'], part['part_id']) in alt:
                    solution += '\n\nAccept the equivalent MF19 calculation giving $' + alt[(row['id'], part['part_id'])] + '$ before final rounding.'
                parts.append({**part, 'answer': answer, 'solution': solution})
            questions[number] = project(archive, {**row, 'parts': parts}, title, assets, keys, figure_for(diagrams),
                                        render=render, numeric_answer=lambda answer: render('$'+answer['display']+'$'))
        def normal(html):
            return re.sub('[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', html).lower())
        new_prompts = [normal(q['prompt_html']) for q in questions.values()]
        assert len(new_prompts) == len(set(new_prompts)) and not set(new_prompts).intersection(normal(q['prompt_html']) for q in base['questions'])
        for i, (lesson, spec) in enumerate(zip(base['lessons'], sections, strict=True), start=1):
            name, title, part, check_index, intro, mistake = spec
            source = archive.read(f'theory/lesson_8_{i}.md').decode('utf8')
            worked = re.search(rf'^### Worked Example 8\.{i}\.1 [^\n]*\n(.*?)(?=^#|\Z)', source, re.M | re.S)[1].strip()
            clean = re.sub(r'^!\[[^\n]*$', '', worked, flags=re.M).strip().split('\n\n')
            if i in (3, 4, 5):
                prompts, steps = [], []
                for chunk in clean[1:]:
                    part_title = re.match(r'^\*\*\(([a-z])\)\*\*\s+(.*)$', chunk, re.S)
                    if part_title:
                        prompts.append(render(part_title[2]))
                        steps.append([])
                    elif chunk.strip():
                        steps[-1].append(chunk)
                combined = [render('\n\n'.join(group)) for group in steps]
                prompt = render(clean[0]) + parts_list(prompts)
            else:
                combined = [render(chunk) for chunk in clean[2:] if chunk.strip()]
                prompt = render('\n\n'.join(clean[:2]))
            filename = f's1norm-ex-{i}-01-{part}.svg'
            data,w,h = vector(archive, 'svg/' + filename)
            target=Path('public/assets/study/9709-s1/normal')/filename
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(re.sub(rb'[ \t]+(?=\r?\n)',b'',data))
            caption = 'Normal curve and probability region from the worked example.'
            check, revision=questions[check_index], old[lesson['id']]['revision']
            study[lesson['id']]=dict(sections=[dict(id='s1norm-' + name, title=title, label=title, minutes=9, level='core',
                intro=render(intro), blocks=[dict(kind='example', index=0), dict(kind='figure', figure=dict(
                    src='/'+target.relative_to('public').as_posix(), alt=caption, caption=render(caption), width=w,height=h)),
                    dict(kind='check',id='s1norm-check-'+name,title=check['title'],prompt=check['prompt_html'],fields=check['fields'],
                         hint=check['hint_html'],solution=check['solution_html']),
                    dict(kind='mistake',html=render(mistake)),dict(kind='normalLab',id='s1norm-lab-'+name,lab=name)])],
                examples=[dict(title=title,question=prompt,solution=[step for step in combined if step])], extraPractice=[],
                revision={**revision,'examTip':revision['examTip']+render(mistake)})
    emit(content/'normal-stage12c.json',dict(version='1.1.0',preserveAllQuestions=True,retiredQuestions=[],practicePool=True,
                                             questions=list(questions.values()),assets=assets))
    emit(content/'normal-stage12c-study.json',study)


if __name__ == '__main__':
    main()
