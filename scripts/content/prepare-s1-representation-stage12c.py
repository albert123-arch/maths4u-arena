"""Project the selected Chapter 1 owner material into Arena's immutable edition."""

from hashlib import sha256
from html import escape
import json
from pathlib import Path, PurePosixPath
import re
import sys
from xml.etree import ElementTree
from zipfile import ZipFile


CONTENT = Path('content/original/9709-s1')
BASE = json.loads((CONTENT / 'representation-v1.json').read_text(encoding='utf-8'))
SVG = '{http://www.w3.org/2000/svg}'
SOURCE = 'S1RD-C01-'
LABELS = {
    'MCQ': {3: 'Read the key', 5: 'Keep an empty stem', 7: 'Compare proportions', 8: 'Paired observations',
            10: 'Zero-frequency class', 12: 'Modal class with unequal widths', 17: 'Read a smooth curve',
            18: 'The initial cumulative point', 21: 'Keep the exact values', 22: 'Use a common scale'},
    'SHORT': {1: 'Order the readings', 2: 'Count leaves on split stems', 4: 'Recover a missing leaf',
              5: 'Use the range and the total', 8: 'Calibrate the printed bar area', 9: 'Recover a missing boundary',
              11: 'Find a largest-quarter threshold', 14: 'Recover a missing frequency', 16: 'Bound the overlap'},
    'EXAM': {1: 'Construct an ordered stem diagram', 2: 'Read split decimal stems', 3: 'Compare route times',
             5: 'Recover two ordered leaves', 6: 'Construct an unequal-width histogram', 8: 'Find the scale of a printed histogram',
             9: 'Find an unknown class boundary', 11: 'Construct and read a cumulative polygon',
             12: 'Recover frequencies and construct a histogram', 15: 'Construct and compare box plots',
             17: 'Read a histogram with exact scales', 18: 'Read a smooth cumulative curve', 19: 'Read two box plots'},
}
CAPTIONS = {
    'EXAM-017': 'Histogram showing the frequency densities of four consecutive length classes.',
    'EXAM-018': 'Smooth cumulative frequency curve for a sample of 100 times.',
    'EXAM-019': 'Horizontal box plots A and B on a shared journey-time scale.',
}
SECTIONS = [
    ('Split stems and decimal keys', 'split-stems', 'stem', '01_stem.svg', 2, 2,
     'Use two rows for each whole-number stem. Put leaves 0–4 on the first row and 5–9 on the second. The key gives the place value and unit.',
     'Keep repeated observations and intervening empty rows. For example, two leaves of 3 represent two observations.'),
    ('Compare groups of different sizes', 'paired-groups', 'comparison', '02_back_to_back.svg', 1, 4,
     'Use common stems and read each side outwards from the stem, starting with its smallest leaf. Divide the count above a threshold by its own group size.',
     'Sorting each group independently removes pairing. The finished diagram cannot identify which two journeys happened on the same day.'),
    ('Bar areas and partial classes', 'bar-areas', 'histogram', '03_histogram.svg', 1, 8,
     'Calculate the width of each class from its continuous boundaries. Divide frequency by width to get the bar height on a frequency density scale.',
     'The frequency is the area. A count over part of a class assumes observations are distributed uniformly within the class.'),
    ('Read a curve or interpolate a polygon', 'cumulative-graphs', 'cumulative', '04_cf.svg', 1, 11,
     'Begin at the lowest class boundary with cumulative frequency zero. Use upper boundaries for the subsequent running totals.',
     'Read a supplied smooth curve directly. If the question specifies a polygon or linear interpolation, use the straight segment between consecutive points.'),
    ('Choose a display and compare on one scale', 'compare-displays', 'box', '05_box.svg', 1, 16,
     'Use a common linear scale. Draw the box from Q₁ to Q₃, mark the median in that box and place whiskers at the stated extremes.',
     'Compare the median and IQR in context. A box plot summarises the sample; it cannot provide its exact mean or pair records across variables.'),
]


def markup(value):
    # Preserve native inline and display delimiters when escaping prose and inequalities.
    pieces = re.split(r'(\$\$.*?\$\$|\$[^$\n]+\$|`[^`\n]+`)', value, flags=re.S)
    for i in range(1, len(pieces), 2):
        item = pieces[i]
        if item.startswith('$$'):
            pieces[i] = r'\[' + escape(item[2:-2]) + r'\]'
        elif item.startswith('$'):
            pieces[i] = r'\(' + escape(item[1:-1]) + r'\)'
        else:
            pieces[i] = '<code>' + escape(item[1:-1]) + '</code>'
    return ''.join(escape(piece) if i % 2 == 0 else piece for i, piece in enumerate(pieces))


def paragraphs(text):
    return ''.join('<p>' + markup(line) + '</p>' for line in text.strip().splitlines() if line.strip())


def example_step(text):
    if not text.startswith('|'):
        return paragraphs(text)
    rows = [[markup(c.strip()) for c in line.strip().strip('|').split('|')] for line in text.splitlines()]
    def row(cells, tag):
        return '<tr>' + ''.join(f'<{tag}>' + c + f'</{tag}>' for c in cells) + '</tr>'
    return '<table><thead>' + row(rows[0], 'th') + '</thead><tbody>' + ''.join(row(c, 'td') for c in rows[2:]) + '</tbody></table>'


def vector(archive, path):
    original = archive.read(path)
    root = ElementTree.fromstring(original)
    assert root.tag == SVG + 'svg'
    assert not any(node.tag.split('}')[-1] in {'script', 'foreignObject', 'image', 'a'} or
                   node.tag == SVG + 'style' and node.text != '*{stroke-linejoin: round; stroke-linecap: butt}' or
                   any(key.startswith('on') or key.endswith('href') and not val.startswith('#') or
                       any(not target.strip(' \"\'').startswith('#') for target in re.findall(r'url\((.*?)\)', val))
                       for key, val in node.attrib.items()) for node in root.iter())
    _, _, width, height = root.attrib['viewBox'].split()
    # Replace the XML document type with the checked standalone SVG element.
    return original[original.index(b'<svg'):], round(float(width)), round(float(height))


def bank_image(archive, source_path, uid, role, caption, placements):
    name = PurePosixPath(source_path).name
    assert re.fullmatch(r'S1RD-C0[1-3]-[A-Z]+-[0-9]{3}_(?:prompt|[a-z]_solution)\.svg', name)
    data, width, height = vector(archive, 'svg/questions/' + name)
    digest = sha256(data).hexdigest()
    path = CONTENT / 'representation' / (digest + '.svg')
    path.write_bytes(data)
    file_id = 'pkg_s1rd_' + digest
    placements.append(dict(question_uid=uid, file_id=file_id, path=path.as_posix(), sha256=digest, size=len(data),
                           width=width, height=height, mime='image/svg+xml', role=role, caption=caption))
    return f'<figure><img src="/api/files/{file_id}" alt="{escape(caption)}"></figure>'


def parts_list(values):
    return '<ol class="parts" type="a">' + ''.join('<li>' + value + '</li>' for value in values) + '</ol>'


def written_answer(answer):
    if answer['kind'] == 'numeric':
        if answer['rounding']['mode'] == 'graph_interval':
            bounds = answer['rounding']
            return paragraphs(f"Approximately {answer['rounded_3sf']}. Accept a careful graph reading from {bounds['min']:g} to {bounds['max']:g}.")
        return '<p>\\(' + escape(answer['latex']) + '\\)</p>'
    if answer['kind'] == 'sequence':
        return paragraphs(', '.join(answer['values']))
    return ''


def question(archive, q, category, number, placements, *, base=BASE, labels=LABELS, captions=CAPTIONS):
    uid = q['id']
    parts = q['parts']
    first = parts[0]
    item = first['answer']
    fields = []
    label = labels[category][number]
    prompt_text = re.split(r'\n\([a-z]\) ', q['question'], maxsplit=1)[0]
    prompt = paragraphs(prompt_text)
    if category == 'MCQ':
        fields = [dict(key='answer', type='choice', label='Answer', expected=item['correct_option'],
                       options={k: markup(v) for k, v in item['options'].items()})]
        answer = paragraphs(item['options'][item['correct_option']])
    elif category == 'SHORT':
        assert item['kind'] == 'numeric'
        exact = item['rounding']['mode'] == 'exact'
        fields = [dict(key='answer', type='number', label='Exact answer' if exact else 'Answer', expected=item['exact'])]
        if not exact:
            assert item['rounding']['mode'] == '3sf_or_exact'
            prompt += '<p>Three significant figures are accepted alongside the exact value.</p>'
        answer = written_answer(item)
    else:
        if 'stimulus_asset' in q:
            prompt += bank_image(archive, q['stimulus_asset'], uid, 'STATEMENT', captions[uid.split('-', 2)[-1]], placements)
        prompt += parts_list(paragraphs(p['question']) for p in parts)
    solutions = []
    criteria = []
    for p in parts:
        worked = paragraphs(p['solution'])
        if 'solution_asset' in p:
            caption = 'Completed ' + p['answer']['graph_type'].replace('_', ' ') + ' for part ' + p['part_id'] + '.'
            worked += bank_image(archive, p['solution_asset'], uid, 'SOLUTION', caption, placements)
        solutions.append(worked)
        marks = [dict(code=m['code'], marks=m['marks'], description_html=paragraphs(m['criterion']),
                      **({'guidance_html': paragraphs('Requires criterion ' + m['depends_on'] + '.')}
                         if m.get('depends_on') else {})) for m in p['mark_scheme']]
        assert sum(m['marks'] for m in marks) == p['marks']
        criteria.append(dict(label=p['part_id'], marking_criteria=marks))
    if category == 'EXAM':
        answer = parts_list(written_answer(p['answer']) or solution for p, solution in zip(parts, solutions, strict=True))
    hint = parts_list(paragraphs(p['hint']) for p in parts) if category == 'EXAM' else paragraphs(first['hint'])
    return dict(id=uid, family_uid=uid, lesson=base['lessons'][int(q['topic'][-1]) - 1]['key'], title=label,
                collection='exam' if category == 'EXAM' else 'short', prompt_html=prompt, answer_html=answer,
                hint_html=hint, solution_html=parts_list(solutions) if category == 'EXAM' else solutions[0],
                fields=fields, marks=q['marks'], parts=criteria, difficulty={'Foundation': 1, 'Core': 2, 'Standard': 2, 'Advanced': 3,
                                                                           'Demanding': 3, 'Exam Standard': 3}[q['difficulty']],
                verification=f"Owner ZIP chapter {q['chapter']}, {uid}. Source math_qa and Arena package checks.")


def study(archive, lesson, spec, projected, previous):
    title, section, lab, filename, example_index, check_index, method, pitfall = spec
    index = int(lesson['topic'][-1])
    source = archive.read(f'theory/lesson_1_{index}.md').decode('utf-8')
    selected = re.split(r'^### Worked example \d+.+$', source, flags=re.M)[example_index].split('**Stop & Think:**')[0].strip()
    chunks = selected.split('\n\n')
    prompt, *steps = chunks
    if lab == 'stem':
        prompt = 'The readings 2.1, 2.3, 2.3, 2.8, 3.0, 3.6 and 4.2 are recorded to one decimal place. Construct split stems and find the count below 3.5.'
        steps = chunks
    elif lab == 'histogram':
        prompt = 'Times in the classes 0–4, 4–10 and 10–20 minutes have frequencies 8, 30 and 24. Construct a histogram and estimate the number of times from 6 to 15 minutes.'
        steps = chunks
    elif lab == 'cumulative':
        prompt = 'A distribution of 80 times has cumulative counts 0, 10, 30, 60, 75 and 80 at boundaries 0, 10, 20, 30, 40 and 50 seconds. Draw a polygon and estimate the median.'
        steps = chunks
    elif lab == 'box':
        prompt += '\nConstruct and compare both plots on the same scale.'
        prompt = paragraphs(prompt) + example_step(steps.pop(0))
    figure_alt = re.search(r'!\[([^\]]+)\]', selected)
    figure_path = Path('public/assets/study/9709-s1/representation') / filename
    figure_path.parent.mkdir(parents=True, exist_ok=True)
    data, w, h = vector(archive, 'svg/' + filename)
    figure_path.write_bytes(data)
    alt = figure_alt[1] if figure_alt else 'Stem-and-leaf diagram with key and repeated leaves from the first example.'
    improvements = [example_step(chunk) for chunk in steps if not chunk.startswith('![')]
    check = projected[SOURCE + f'SHORT-{check_index:03}']
    check_block = dict(kind='check', id='s1rd-check-' + section, title=check['title'], prompt=check['prompt_html'],
                       fields=check['fields'], hint=check['hint_html'], solution=check['solution_html'])
    assert improvements
    blocks = [dict(kind='example', index=0)]
    blocks += [dict(kind='figure', figure=dict(src='/' + figure_path.relative_to('public').as_posix(), alt=alt,
                                               caption=paragraphs(alt), width=w, height=h))]
    blocks += [check_block, dict(kind='mistake', html=paragraphs(pitfall)), dict(kind='representationLab', id='s1rd-' + lab, lab=lab)]
    return dict(sections=[dict(id='s1rd-' + section, title=title, label=title, minutes=9, level='core',
                               intro=paragraphs(method), blocks=blocks)],
                examples=[dict(title=title, question=prompt if lab == 'box' else example_step(prompt), solution=improvements)], extraPractice=[],
                revision=dict(body=previous['revision']['body'], checks=previous['revision']['checks'],
                              examTip=previous['revision']['examTip'] + paragraphs(pitfall)))


def emit(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')


def main():
    archive_path = Path(sys.argv[1])
    assert sha256(archive_path.read_bytes()).hexdigest() == '28579612ae4e2f8711dc8b515a74d28835747a347ba9618a72afb07acd92aace'
    previous = json.loads((CONTENT / 'representation-study.json').read_text(encoding='utf-8'))
    with ZipFile(archive_path) as archive:
        qbank = json.loads(archive.read('questions/chapter_01.json'))
        assert len(qbank) == 103 and len({q['id'] for q in qbank}) == 103 and all(q['chapter'] == 1 for q in qbank)
        candidates = {q['id']: q for q in qbank}
        assets = []
        questions = {uid: question(archive, candidates[uid], category, number, assets)
                     for category, selection in LABELS.items() for number in selection
                     for uid in [SOURCE + f'{category}-{number:03}']}
        def normal(text):
            return re.sub(r'[^a-z0-9]+', '', re.sub(r'<[^>]+>', '', text).lower())
        prior = {normal(q['prompt_html']) for q in BASE['questions']}
        added = [normal(q['prompt_html']) for q in questions.values()]
        assert len(set(added)) == len(added) and not prior.intersection(added)
        study_data = {lesson['id']: study(archive, dict(topic=f'1.{index}'), spec, questions, previous[lesson['id']])
                      for index, (lesson, spec) in enumerate(zip(BASE['lessons'], SECTIONS, strict=True), start=1)}
    emit(CONTENT / 'representation-stage12c.json', dict(version='1.1.0', retiredQuestions=[], preserveAllQuestions=True,
                                                        practicePool=True, questions=list(questions.values()), assets=assets))
    emit(CONTENT / 'representation-stage12c-study.json', study_data)


if __name__ == '__main__':
    main()
