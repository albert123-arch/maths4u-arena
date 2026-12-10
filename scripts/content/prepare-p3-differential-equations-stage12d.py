"""Map the separable differential equations source to existing Pure 3 lessons."""

from collections import defaultdict
import json
from pathlib import Path
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit, combine_study_sections = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit', 'combine_study_sections'))
base_dir = helpers['base_dir']
slug = 'differential-equations'

sections = [
    ('formulation', 'SHORT-005', {
        'MCQ-001': 'Model a decrease proportional to a square root', 'MCQ-003': 'Determine units from the equation',
        'SHORT-005': 'Calculate the net inflow of a dissolved substance',
        'EXAM-001': 'Find a proportionality constant and solve the model', 'EXAM-002': 'Find a balance point for an inflow and loss',
    }),
    ('family', 'SHORT-009', {
        'MCQ-006': 'Identify constant solutions lost on division', 'MCQ-007': 'Include the zero solution in the general family',
        'SHORT-009': 'Find all constant solutions', 'EXAM-007': 'Find the general family and test a proposed value',
        'EXAM-009': 'Separate a squared factor and keep its constant solution',
    }),
    ('separation', 'SHORT-016', {
        'MCQ-008': 'Recognise the inverse tangent primitive', 'MCQ-009': 'Divide before integrating',
        'SHORT-016': 'Evaluate the result of a trigonometric separation exactly', 'EXAM-014': 'Combine partial fractions with parts',
        'EXAM-018': 'Separate and use a logarithmic primitive',
    }),
    ('particular', 'SHORT-023', {
        'MCQ-012': 'Choose the branch that passes through the given point', 'MCQ-013': 'Recover the sign after removing the logarithm',
        'SHORT-023': 'Give the particular formula and the connected interval',
        'EXAM-019': 'Select a square-root branch and its interval', 'EXAM-023': 'Use two values to identify the singularity',
    }),
    ('limits', 'SHORT-030', {
        'MCQ-016': 'Explain why a constant observation cannot determine the rate constant',
        'MCQ-017': 'Identify an asymptotic level', 'SHORT-030': 'Find the doubling time',
        'EXAM-025': 'Use one cooling observation to predict a target time', 'EXAM-027': 'Model concentration from inflow and outflow',
    }),
    ('stocks', 'SHORT-034', {
        'MCQ-020': 'Find where a logistic rate is largest', 'MCQ-021': 'Find the limiting stock',
        'SHORT-034': 'Find the constant in a two-stock model',
        'EXAM-031': 'Model two depleting stocks', 'EXAM-032': 'Solve and interpret logistic growth',
    }),
    ('geometry', 'SHORT-040', {
        'MCQ-023': 'Scale a volume using similarity', 'MCQ-024': 'Find the physical endpoint of a depth formula',
        'SHORT-040': 'Use a volume rate to find a radius rate',
        'EXAM-037': 'Use similarity to find the emptying time', 'EXAM-039': 'Solve a depth equation up to the physical endpoint',
    }),
]


def number(label, value):
    return [dict(key='answer', label=label, type='number', expected=value)]


short = {
    'SHORT-005': number('Rate in grams per minute', '7'),
    'SHORT-009': [dict(key='values', label='All constant y-values', type='set', variables=['y'], expected='{-3,0,3}')],
    'SHORT-016': [dict(key='answer', label='Exact value of y at π', type='number', expected='3*exp(pi/2)',
                       constant={'kind': 'exp', 'argument': 'pi/2'})],
    'SHORT-023': [dict(key='solution', label='y as an expression in x', type='expression', variables=['x'], expected='2/(1-2*x)'),
                  dict(key='domain', label='Interval containing zero', type='set', variables=['x'], expected='(-inf,1/2)')],
    'SHORT-030': number('Doubling time in hours', '9/2'),
    'SHORT-034': number('Value of k', '1/50'),
    'SHORT-040': number('Radius rate in centimetres per second', '1/3'),
}


def main(path):
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    old = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    earlier = json.loads((base_dir / f'{slug}-revision.json').read_text(encoding='utf8'))
    corrections = {question['id']: question for question in earlier['questions']}
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    archive, prefix, rows = source_chapter(path, 10)
    questions, blocks = [], defaultdict(list)
    with archive:
        assert 'Independent Maths4U material for Cambridge International 9709' in archive.read(prefix + 'README.md').decode()
        lessons = json.loads(archive.read(prefix + 'lessons.json'))
        source = {row['id'].removeprefix('P3-C10-'): row for row in rows}
        assert len(source) == 160 and set(keys) == {lesson['arena_topic_id'] for lesson in lessons}
        for lesson, (mode, check, selected) in zip(lessons, sections, strict=True):
            lesson_id = lesson['arena_topic_id']
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == lesson_id and row['topic'] == lesson['id'] and row['syllabus'] == '3.8', uid
                batch[uid] = project(row, title, keys[lesson_id], short.get(uid))
            blocks[lesson_id].append(build_study(archive, prefix, slug, lesson, old[lesson_id]['revision'], batch[check],
                                                 'differentialEquationsLab' if lesson['studio'] else None, mode))
            questions.extend(batch.values())
    additions = {lesson_id: combine_study_sections(values) for lesson_id, values in blocks.items()}
    verify_unique([corrections.get(question['id'], question) for question in base['questions']], questions)
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions))
    emit(base_dir / f'{slug}-stage12d-study.json', additions)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
