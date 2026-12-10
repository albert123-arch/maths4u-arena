"""Build the additive Pure 3 numerical methods edition."""

import json
from pathlib import Path
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit'))
base_dir = helpers['base_dir']
slug = 'numerical-methods'

sections = {
    'bracketing': ('SHORT-001', {
        'MCQ-001': 'Match the graphs to an equation', 'MCQ-002': 'Prove uniqueness by monotonicity',
        'MCQ-004': 'Count intersections with an exponential',
        'SHORT-001': 'Count the intersections with a horizontal line',
        'EXAM-019': 'Use two graphs to count positive solutions', 'EXAM-020': 'Count intersections with a modulus graph',
    }),
    'sign_limits': ('SHORT-013', {
        'MCQ-005': 'State the conclusion of a sign change', 'MCQ-006': 'Spot a sign change at a pole',
        'MCQ-007': 'Spot a zero without a sign change', 'SHORT-013': 'Bracket a cubic root',
        'SHORT-020': 'Bracket a negative exponential root', 'EXAM-021': 'Bracket each root of a cubic',
        'EXAM-022': 'Explain why a discontinuity invalidates a bracket',
    }),
    'accuracy': ('SHORT-008', {
        'MCQ-009': 'Select the half-unit test values', 'MCQ-010': 'Display three significant figures',
        'MCQ-012': 'Preserve precision through the iterations', 'SHORT-008': 'Find rounding boundaries for a negative report',
        'SHORT-009': 'Find significant-figure boundaries', 'EXAM-023': 'Verify rounding with square bounds',
        'EXAM-024': 'Explain why a small residual can mislead',
    }),
    'iteration': ('SHORT-027', {
        'MCQ-013': 'Recover the equation satisfied by the limit', 'MCQ-015': 'Count iteration updates',
        'MCQ-016': 'Find a starting point outside the domain', 'SHORT-011': 'Recover an earlier iterate',
        'SHORT-027': 'Record three ordered square-root iterates', 'SHORT-032': 'Record four ordered trigonometric iterates',
        'EXAM-001': 'Find a fixed point for a cubic', 'EXAM-004': 'Set up iteration from a rectangle area',
        'EXAM-026': 'Compare accuracy from logarithmic iterates',
    }),
    'convergence': ('MCQ-017', {
        'MCQ-017': 'Detect a two-cycle', 'MCQ-018': 'Recognise alternating convergence',
        'MCQ-019': 'Start at an unstable fixed point', 'EXAM-013': 'Find a stationary point by iteration',
        'EXAM-027': 'Diagnose why an update fails', 'EXAM-028': 'Compare two updates for the same root',
    }),
}


def numbers(*entries):
    return [dict(key=f'value{i}', label=label, type='number', expected=value)
            for i, (label, value) in enumerate(entries, 1)]


short = {
    'SHORT-001': numbers(('For k below zero', '0'), ('For k equal to zero', '1'), ('For k above zero', '2')),
    'SHORT-013': numbers(('Lower endpoint', '1'), ('Upper endpoint', '2')),
    'SHORT-020': numbers(('Lower endpoint', '-3'), ('Upper endpoint', '-2')),
    'SHORT-008': numbers(('Lower test value', '-0.0845'), ('Upper test value', '-0.0835')),
    'SHORT-009': numbers(('Lower boundary in metres', '12350'), ('Upper boundary in metres', '12450')),
    'SHORT-011': numbers(('Value of x₁', '4')),
    'SHORT-027': numbers(('x₁ to 5 d.p.', '2.64575'), ('x₂ to 5 d.p.', '2.76510'), ('x₃ to 5 d.p.', '2.78659')),
    'SHORT-032': numbers(('x₁ to 5 d.p.', '0.93879'), ('x₂ to 5 d.p.', '0.79538'), ('x₃ to 5 d.p.', '0.85001'),
                         ('x₄ to 5 d.p.', '0.82999')),
}


def main(path):
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    study = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    archive, prefix, rows = source_chapter(path, 6)
    questions, additions = [], {}
    with archive:
        assert archive.read(prefix + 'README.md').decode().startswith('# 6 · Numerical solution of equations\n\nIndependent Maths4U material')
        lessons = {lesson['arena_topic_id']: lesson for lesson in json.loads(archive.read(prefix + 'lessons.json'))}
        source = {row['id'].removeprefix('P3-C06-'): row for row in rows}
        assert len(source) == 120 and set(lessons) == {lesson['id'] for lesson in base['lessons']}
        for lesson in base['lessons']:
            key, lesson_id = lesson['key'], lesson['id']
            check, selected = sections[key]
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == lesson_id and row['syllabus'] == '3.6', row['id']
                batch[uid] = project(row, title, key, short.get(uid))
            additions[lesson_id] = build_study(archive, prefix, slug, lessons[lesson_id], study[lesson_id]['revision'],
                                               batch[check], 'numericalMethodsLab', key)
            questions.extend(batch.values())
    verify_unique(base['questions'], questions)
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions))
    emit(base_dir / f'{slug}-stage12d-study.json', additions)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
