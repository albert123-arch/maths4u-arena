"""Map seven Further algebra source sections to the two existing Arena lessons."""

from collections import defaultdict
import json
from pathlib import Path
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit'))
base_dir = helpers['base_dir']
slug = 'algebra-extensions'

sections = [
    ('polynomial', 'MCQ-002', {
        'MCQ-001': 'Check when a constant term is needed', 'MCQ-002': 'Read the quotient from the leading terms',
        'SHORT-010': 'Separate the polynomial part and two fractions',
        'EXAM-014': 'Decompose a rational function with equal degrees', 'EXAM-017': 'Find the quotient and excluded inputs',
    }),
    ('distinct', 'SHORT-002', {
        'MCQ-004': 'Choose a useful value after clearing denominators', 'MCQ-005': 'Compare coefficients of the common numerator',
        'SHORT-002': 'Decompose two different linear factors', 'SHORT-042': 'Find the parameter that cancels the linear term',
        'EXAM-013': 'Decompose three distinct linear factors', 'EXAM-020': 'Clear three nonmatching factors and record restrictions',
    }),
    ('repeated', 'SHORT-004', {
        'MCQ-006': 'Include both powers of a repeated factor', 'MCQ-008': 'Choose a value to isolate a repeated-factor coefficient',
        'SHORT-004': 'Find the two coefficients for a repeated factor',
        'EXAM-016': 'Decompose a repeated factor and evaluate', 'EXAM-019': 'Find the full decomposition and its domain',
    }),
    ('quadratic', 'SHORT-007', {
        'MCQ-009': 'Choose the numerator over an irreducible quadratic', 'MCQ-011': 'Identify the irreducible factor',
        'SHORT-007': 'Find the numerator over a quadratic factor',
        'EXAM-015': 'Decompose a linear factor and an irreducible quadratic', 'EXAM-018': 'Check the quadratic numerator by evaluation',
    }),
    ('normalise', 'SHORT-013', {
        'MCQ-012': 'Factor an outer constant before expanding', 'MCQ-014': 'Find the validity interval for a squared argument',
        'SHORT-013': 'Expand a negative power and give its interval', 'SHORT-017': 'Expand a cube root and state its interval',
    }),
    ('coefficients', 'SHORT-029', {
        'MCQ-017': 'Collect two contributions to a cubic coefficient', 'MCQ-018': 'Find a parameter by cancelling a linear term',
        'SHORT-029': 'Collect the quadratic coefficient of a product', 'SHORT-037': 'Keep both parameter values',
        'EXAM-021': 'Use the first coefficients to find a later term', 'EXAM-030': 'Use a quadratic coefficient to recover a parameter',
    }),
    ('common_interval', 'MCQ-019', {
        'MCQ-019': 'Intersect two validity intervals', 'MCQ-020': 'Distinguish series validity from function domain',
        'EXAM-003': 'Expand a three-term decomposition and intersect the intervals',
        'EXAM-005': 'Expand a decomposition with a repeated factor',
    }),
]


def number(key, label, expected):
    return dict(key=key, label=label, expected=expected, type='number')


def series(expected, bound):
    return [dict(key='series', label='Expansion through the requested power', type='polynomial', variables=['x'], expected=expected,
                 form='expanded'),
            dict(key='interval', label='Interval of validity', type='set', variables=['x'], expected=f'(-{bound},{bound})')]


short = {
    'SHORT-010': [number('constant', 'Constant term', '3'), number('at2', 'Coefficient of 1/(x − 2)', '1'),
                  number('atminus3', 'Coefficient of 1/(x + 3)', '-4')],
    'SHORT-002': [number('at1', 'Coefficient of 1/(2x − 1)', '3'), number('atminus4', 'Coefficient of 1/(x + 4)', '-1')],
    'SHORT-042': [number('k', 'Value of k', '-2')],
    'SHORT-004': [number('linear', 'Coefficient of 1/(x + 1)', '1'), number('squared', 'Coefficient of 1/(x + 1)²', '4')],
    'SHORT-007': [number('linear', 'Coefficient of 1/x', '3'), number('slope', 'Coefficient of x in the quadratic-factor numerator', '2'),
                  number('intercept', 'Constant in the quadratic-factor numerator', '-1')],
    'SHORT-013': series('1-6*x+24*x^2-80*x^3', '1/2'),
    'SHORT-017': series('2+x/3-x^2/18+5*x^3/324', '2'),
    'SHORT-029': [number('coefficient', 'Coefficient of x²', '1/24')],
    'SHORT-037': [dict(key='solutions', label='All values of a', type='set', variables=['a'], expected='{-4,4}')],
}


def main(path):
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    old = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    archive, prefix, rows = source_chapter(path, 7)
    questions, blocks = [], defaultdict(list)
    with archive:
        assert archive.read(prefix + 'README.md').decode().startswith('# 7 · Further algebra\n\nIndependent Maths4U material')
        lessons = json.loads(archive.read(prefix + 'lessons.json'))
        source = {row['id'].removeprefix('P3-C07-'): row for row in rows}
        assert len(source) == 156 and set(keys) == {lesson['arena_topic_id'] for lesson in lessons}
        for source_lesson, (mode, check, selected) in zip(lessons, sections, strict=True):
            lesson_id = source_lesson['arena_topic_id']
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == lesson_id and row['topic'] == source_lesson['id'] and row['syllabus'] == '3.1', uid
                batch[uid] = project(row, title, keys[lesson_id], short.get(uid))
            block = build_study(archive, prefix, slug, source_lesson, old[lesson_id]['revision'], batch[check],
                                'furtherAlgebraLab' if source_lesson['studio'] else None, mode)
            block['sections'][0]['blocks'][1]['index'] = len(blocks[lesson_id])
            blocks[lesson_id].append(block)
            questions.extend(batch.values())
    additions = {
        lesson_id: dict(sections=[block['sections'][0] for block in values], examples=[block['examples'][0] for block in values],
                        extraPractice=[], revision=values[-1]['revision'])
        for lesson_id, values in blocks.items()
    }
    verify_unique(base['questions'], questions)
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions))
    emit(base_dir / f'{slug}-stage12d-study.json', additions)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
