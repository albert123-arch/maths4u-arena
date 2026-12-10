"""Add the reviewed Chapter 8 selections to the current Pure 3 calculus editions."""

import json
from pathlib import Path
import runpy
import sys


helpers = runpy.run_path(str(Path(__file__).with_name('prepare-p3-later-stage12d.py')))
source_chapter, project, build_study, verify_unique, emit = (
    helpers[name] for name in ('source_chapter', 'project', 'build_study', 'verify_unique', 'emit'))
base_dir = helpers['base_dir']
slug = 'further-calculus'

sections = [
    ('differentiation', 'chain', 'inverse', 'SHORT-001', {
        'MCQ-001': 'Recognise the inverse tangent notation', 'MCQ-002': 'Differentiate the inverse tangent of a reciprocal',
        'SHORT-001': 'Evaluate a nested inverse tangent derivative', 'SHORT-002': 'Recover the parameter from a perpendicular slope',
        'SHORT-003': 'Find a stationary point of an inverse tangent', 'EXAM-001': 'Derive the inverse tangent formula and find a tangent',
        'EXAM-002': 'Show that two inverse tangents have a constant sum', 'EXAM-004': 'Find both intercepts of a normal',
    }),
    ('integration', 'trig_log', 'numerator', 'SHORT-006', {
        'MCQ-003': 'Recognise a logarithmic derivative', 'MCQ-004': 'Find the scale on an inverse tangent primitive',
        'SHORT-004': 'Recover the upper bound from an integral', 'SHORT-006': 'Use odd symmetry before integrating',
        'EXAM-005': 'Split a numerator into logarithm and inverse tangent terms', 'EXAM-008': 'Use the original domain at a pole',
    }),
    ('integration', 'substitution', 'substitution', 'SHORT-011', {
        'MCQ-005': 'Reverse limits after an exponential substitution', 'MCQ-006': 'Choose the sign of a root on the given interval',
        'SHORT-011': 'Simplify a reciprocal radical by substitution', 'EXAM-009': 'Reverse the direction of a radical substitution',
        'EXAM-012': 'Use a trigonometric identity before substitution',
    }),
    ('integration', 'partial_fractions', 'rational', 'SHORT-014', {
        'MCQ-007': 'Find a continuous interval between poles', 'MCQ-008': 'Integrate a repeated linear factor',
        'SHORT-012': 'Choose a numerator to remove a reciprocal term', 'SHORT-014': 'Rewrite a rational integrand before evaluating',
        'EXAM-014': 'Find the parameter that simplifies a repeated factor', 'EXAM-016': 'Decompose and integrate a quadratic denominator',
    }),
    ('integration', 'parts', 'parts', 'SHORT-017', {
        'MCQ-009': 'Choose the logarithm to differentiate', 'MCQ-010': 'Predict the next integral after one step',
        'SHORT-015': 'Recover the constant coefficient in a primitive', 'SHORT-017': 'Use a known integral to evaluate a related derivative',
        'EXAM-017': 'Recover a log-square integral from the product rule',
        'EXAM-020': 'Use integration by parts with inverse tangent',
    }),
    ('integration', 'standard', 'geometry', 'SHORT-019', {
        'MCQ-011': 'Identify the odd contribution to an integral', 'MCQ-012': 'Set up the disk integral of a logarithmic curve',
        'SHORT-019': 'Find geometric area on two sides of the axis',
        'EXAM-023': 'Find a maximum and a volume of revolution',
    }),
]


def number(label, expected, log=False):
    return [dict(key='answer', label=label, expected=expected, type='number', **({'constant': {'kind': 'log'}} if log else {}))]


short = {
    'SHORT-001': number('Exact gradient', '3/10'),
    'SHORT-002': number('Value of k', '-1/4'),
    'SHORT-003': number('Stationary x-coordinate', '2'),
    'SHORT-004': number('Exact distance', 'sqrt(3)'),
    'SHORT-006': number('Exact integral', 'pi'),
    'SHORT-011': number('Exact integral', '2*log(3/2)', log=True),
    'SHORT-012': number('Value of p', '-3'),
    'SHORT-014': number('Exact integral', '2-pi/2'),
    'SHORT-015': number('Value of k', '-1/2'),
    'SHORT-017': number('Exact integral', '2'),
    'SHORT-019': number('Exact area', '4'),
}


def load(filename):
    return json.loads((base_dir / filename).read_text(encoding='utf8'))


def main(path):
    destinations = ('differentiation', 'integration')
    bases = {name: load(name + '-v1.json') for name in destinations}
    prior = {name: load(name + '-stage12d.json') for name in destinations}
    prior_study = {name: load(name + '-stage12d-study.json') for name in destinations}
    questions, additions = ({name: [] for name in destinations}, {name: {} for name in destinations})
    archive, prefix, rows = source_chapter(path, 8)
    with archive:
        assert archive.read(prefix + 'README.md').decode().startswith('# 8 · Further calculus\n\nIndependent Maths4U material')
        meta = json.loads(archive.read(prefix + 'chapter.json'))
        lessons = json.loads(archive.read(prefix + 'lessons.json'))
        source = {row['id'].removeprefix('P3-C08-'): row for row in rows}
        assert len(source) == 84
        for lesson, (destination, key, mode, check, selected) in zip(lessons, sections, strict=True):
            lesson_id = next(item['id'] for item in bases[destination]['lessons'] if item['key'] == key)
            source_lesson_id = meta['reference_topic_ids'][lesson['id']]
            assert lesson['arena_topic_id'] == source_lesson_id
            assert lesson_id == (meta['additional_read_only_reference'] if mode == 'inverse' else source_lesson_id)
            batch = {}
            for uid, title in selected.items():
                row = source[uid]
                assert row['arena_topic_id'] == source_lesson_id and row['topic'] == lesson['id']
                assert row['syllabus'] == ('3.4' if mode == 'inverse' else '3.5'), row['id']
                batch[uid] = project(row, title, key, short.get(uid))
            block = build_study(archive, prefix, slug, lesson, prior_study[destination][lesson_id]['revision'], batch[check],
                                'furtherCalculusLab' if lesson['studio'] else None, mode)
            if mode == 'geometry':
                block['sections'][0]['level'] = 'further'
            additions[destination][lesson_id] = block
            questions[destination].extend(batch.values())
    for name in destinations:
        verify_unique(bases[name]['questions'] + prior[name]['questions'], questions[name])
        emit(base_dir / f'{name}-further-calculus-stage12d.json', dict(version='1.2.0', preserveAllQuestions=True,
                                                                     retiredQuestions=[], practicePool=True, questions=questions[name]))
        emit(base_dir / f'{name}-further-calculus-stage12d-study.json', additions[name])


if __name__ == '__main__':
    main(Path(sys.argv[1]))
