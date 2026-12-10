"""Adapt the Chapter 11 bank and Argand diagrams to the five existing lessons."""

from collections import defaultdict
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit, combine_study_sections, vector = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit', 'combine_study_sections', 'vector'))
base_dir = helpers['base_dir']
slug = 'complex-numbers'

sections = [
    ('cartesian', 'SHORT-003', {
        'MCQ-002': 'Reduce an integer power of i', 'SHORT-003': 'Recover the real and imaginary parts from the conjugate',
        'EXAM-001': 'Solve an equation involving a conjugate', 'EXAM-002': 'Find a parameter by vanishing imaginary part',
    }),
    ('quotient', 'SHORT-007', {
        'MCQ-005': 'Choose the conjugate that rationalises the denominator', 'SHORT-007': 'Write a quotient in Cartesian form',
        'EXAM-006': 'Calculate a quotient and its principal argument', 'EXAM-007': 'Solve and verify two complex equations',
    }),
    ('argand', 'SHORT-013', {
        'MCQ-010': 'Recognise that zero has no argument', 'SHORT-013': 'Read the modulus and the correct quadrant angle',
        'EXAM-011': 'Give arguments in two specified intervals', 'EXAM-012': 'Find a parameter and a principal argument',
    }),
    ('polar', 'SHORT-019', {
        'MCQ-014': 'Reduce the argument after division', 'SHORT-019': 'Convert exponential form to Cartesian form',
        'EXAM-015': 'Multiply and convert to Cartesian form', 'EXAM-016': 'Divide and return to the principal interval',
    }),
    ('transformations', 'SHORT-025', {
        'MCQ-017': 'Identify a dilation and directed rotation', 'SHORT-025': 'Apply a positive quarter-turn',
        'EXAM-020': 'Relate a quotient to displacement and angle', 'EXAM-021': 'Interpret a complex multiplier geometrically',
    }),
    ('conjugate_roots', 'SHORT-033', {
        'MCQ-021': 'Use the conjugate-root property', 'SHORT-033': 'Find every root of a cubic',
        'EXAM-025': 'Recover a conjugate root and the real root', 'EXAM-026': 'Factor a quartic using a conjugate pair',
    }),
    ('square_roots', 'SHORT-037', {
        'MCQ-025': 'Compare the imaginary coefficient of the square', 'SHORT-037': 'Find both square roots in Cartesian form',
        'EXAM-030': 'Solve a real quartic condition for two square roots', 'EXAM-031': 'Use the modulus to find both square roots',
    }),
    ('loci', 'SHORT-044', {
        'MCQ-030': 'Describe the ray for a zero argument', 'SHORT-044': 'Find the Cartesian equation of a bisector',
        'EXAM-035': 'Read a closed Argand region and its maximum modulus',
        'EXAM-036': 'Read a region with an excluded edge',
    }),
    ('extrema', 'SHORT-053', {
        'MCQ-033': 'Distinguish a supremum from a maximum', 'SHORT-053': 'Intersect a circle and an argument ray',
        'EXAM-040': 'Find a radius at the intersection of a circle and a ray',
    }),
]


def complex_value(label, value):
    return [dict(key='answer', label=label, type='pairs', dimension=2, complex=True, expected=value)]


short = {
    'SHORT-003': complex_value('Complex number z', '7-3*i'),
    'SHORT-007': complex_value('Cartesian form', '2+3*i'),
    'SHORT-013': [dict(key='modulus', label='Exact modulus', type='number', expected='2'),
                  dict(key='argument', label='Principal argument in radians', type='number', expected='5*pi/6')],
    'SHORT-019': complex_value('Cartesian form', '-2+2*i'),
    'SHORT-025': complex_value('Image after rotation', '3+2*i'),
    'SHORT-033': complex_value('All roots', '-1;2*i;-2*i'),
    'SHORT-037': complex_value('Both square roots', '3+i;-3-i'),
    'SHORT-044': [dict(key='line', label='Cartesian equation', type='equation', variables=['x','y'], expected='x-2*y=-3')],
    'SHORT-053': complex_value('Complex number z', '6+8*i'),
}


def argument_diagram(archive, prefix, row, question):
    assert re.fullmatch(r'svg/cx-region-[12]\.svg', row['diagram'])
    original, width, height = vector(archive, prefix + row['diagram'])
    data = re.sub(rb'>\s+<', b'><', original).strip()
    assert b'\r' not in data and b'\n' not in data
    digest = sha256(data).hexdigest()
    target = base_dir / slug / (digest + '.svg')
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    file_id = 'pkg_p3cx_' + digest
    alt = row['diagram_alt']
    question['prompt_html'] = f'<figure><img src="/api/files/{file_id}" alt="{escape(alt)}"></figure>' + question['prompt_html']
    return dict(question_uid=question['id'], file_id=file_id, path=target.as_posix(), sha256=digest, size=len(data),
                width=width, height=height, mime='image/svg+xml', role='STATEMENT', caption=alt)


def main(path):
    base = json.loads((base_dir / f'{slug}-v1.json').read_text(encoding='utf8'))
    base_study = json.loads((base_dir / f'{slug}-study.json').read_text(encoding='utf8'))
    keys = {lesson['id']: lesson['key'] for lesson in base['lessons']}
    archive, prefix, rows = source_chapter(path, 11)
    questions, blocks, assets = [], defaultdict(list), []
    with archive:
        assert 'Independent Maths4U material for Cambridge International 9709' in archive.read(prefix + 'README.md').decode()
        lessons = json.loads(archive.read(prefix + 'lessons.json'))
        source = {row['id'].removeprefix('P3-C11-'): row for row in rows}
        assert len(source) == 192 and set(keys) == {lesson['arena_topic_id'] for lesson in lessons}
        for lesson, (mode, check, selected) in zip(lessons, sections, strict=True):
            lesson_id = lesson['arena_topic_id']
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == lesson_id and row['topic'] == lesson['id'] and row['syllabus'] == '3.9', uid
                question = project(row, title, keys[lesson_id], short.get(uid))
                if 'diagram' in row:
                    assets.append(argument_diagram(archive, prefix, row, question))
                batch[uid] = question
            blocks[lesson_id].append(build_study(archive, prefix, slug, lesson, base_study[lesson_id]['revision'], batch[check],
                                                 'complexNumbersLab' if lesson['studio'] else None, mode))
            questions.extend(batch.values())
    additions = {lesson_id: combine_study_sections(values) for lesson_id, values in blocks.items()}
    verify_unique(base['questions'], questions)
    emit(base_dir / f'{slug}-stage12d.json', dict(version='1.1.0', preserveAllQuestions=True, retiredQuestions=[],
                                                 practicePool=True, questions=questions, assets=assets))
    emit(base_dir / f'{slug}-stage12d-study.json', additions)


if __name__ == '__main__':
    main(Path(sys.argv[1]))
