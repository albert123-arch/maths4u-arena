"""Adapt the seven vector study sections to the five existing Arena lessons."""

from collections import defaultdict
import json
from pathlib import Path
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit, combine_study_sections = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit', 'combine_study_sections'))
base_dir = helpers['base_dir']
slug = 'vectors'

sections = [
    ('displacement', 'SHORT-001', {
        'MCQ-001': 'Normalise a direction vector', 'MCQ-002': 'Translate both endpoints of a displacement',
        'SHORT-001': 'Recover the starting point of a displacement', 'EXAM-001': 'Combine displacements and reverse the direction',
        'EXAM-002': 'Recover a component from the length',
    }),
    ('midpoints', 'SHORT-011', {
        'MCQ-005': 'Relate midpoint and endpoint position vectors', 'MCQ-008': 'Compare two midpoint vectors',
        'SHORT-011': 'Divide a segment in a given ratio', 'EXAM-007': 'Find the intersection with a median',
        'EXAM-009': 'Use four midpoints to identify parallel sides',
    }),
    ('line_equations', 'SHORT-016', {
        'MCQ-010': 'Recognise an equivalent vector equation', 'MCQ-011': 'Find the parameter range on a segment',
        'SHORT-016': 'Find the intercept of a vector line with z = 0', 'EXAM-011': 'Find the vector equation and test a point',
        'EXAM-013': 'Convert component equations to vector form',
    }),
    ('angles', 'SHORT-022', {
        'MCQ-013': 'Choose directions at the vertex of an angle', 'MCQ-014': 'Relate the sign of the dot product to the angle',
        'SHORT-022': 'Find a component for perpendicularity', 'EXAM-017': 'Determine a parameter from the angle',
        'EXAM-019': 'Distinguish the vector angle from the smaller line angle',
    }),
    ('relationships', 'SHORT-029', {
        'MCQ-017': 'Distinguish skew lines from parallel lines', 'MCQ-018': 'Check the remaining coordinate',
        'SHORT-029': 'Find a common point in space', 'EXAM-023': 'Find the point of intersection and verify all coordinates',
        'EXAM-025': 'Distinguish coincident and distinct parallel lines',
    }),
    ('projection', 'SHORT-037', {
        'MCQ-021': 'Recognise the condition at a perpendicular foot', 'MCQ-024': 'Compare the distance to any other point',
        'SHORT-037': 'Find the exact point-to-line distance', 'EXAM-029': 'Find the foot and the exact distance',
        'EXAM-032': 'Use a half-turn to recover an axis',
    }),
    ('solids', 'SHORT-043', {
        'MCQ-025': 'Find the length of a space diagonal', 'MCQ-027': 'Find the centre from opposite vertices',
        'SHORT-043': 'Recover a cuboid height from its space diagonal', 'EXAM-035': 'Use midpoints and angles in a cuboid',
        'EXAM-037': 'Use a tetrahedron to construct a segment and find its length',
    }),
]


def number(label, value):
    return [dict(key='answer', label=label, type='number', expected=value)]


def point(label, value):
    return [dict(key='point', label=label, type='pairs', dimension=3, expected=value)]


short = {
    'SHORT-001': point('Coordinates of A', '(1,4,-4)'),
    'SHORT-011': point('Coordinates of P', '(2,3,5)'),
    'SHORT-016': point('Intersection coordinates', '(7/2,7/2,0)'),
    'SHORT-022': number('Value of k', '1'),
    'SHORT-029': point('Intersection coordinates', '(1,2,1)'),
    'SHORT-037': number('Exact distance', 'sqrt(2)'),
    'SHORT-043': number('Height h', '12'),
}


def main(path):
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    old = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    archive, prefix, rows = source_chapter(path, 9)
    questions, blocks = [], defaultdict(list)
    with archive:
        assert archive.read(prefix + 'README.md').decode().startswith('# 9 · Vectors\n\nIndependent Maths4U material')
        lessons = json.loads(archive.read(prefix + 'lessons.json'))
        source = {row['id'].removeprefix('P3-C09-'): row for row in rows}
        assert len(source) == 160 and set(keys) == {lesson['arena_topic_id'] for lesson in lessons}
        for lesson, (mode, check, selected) in zip(lessons, sections, strict=True):
            lesson_id = lesson['arena_topic_id']
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == lesson_id and row['topic'] == lesson['id'] and row['syllabus'] == '3.7', uid
                batch[uid] = project(row, title, keys[lesson_id], short.get(uid))
            blocks[lesson_id].append(build_study(archive, prefix, slug, lesson, old[lesson_id]['revision'], batch[check],
                                                 'vectorsLab' if lesson['studio'] else None, mode))
            questions.extend(batch.values())
    additions = {lesson_id: combine_study_sections(values) for lesson_id, values in blocks.items()}
    verify_unique(base['questions'], questions)
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions))
    emit(base_dir / f'{slug}-stage12d-study.json', additions)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
