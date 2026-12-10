"""Convert the selected Chapter 3 source models to an immutable edition."""

from pathlib import Path
import runpy
import sys


labels = {
    'MCQ': {2: 'Units for variance', 5: 'Sum deviations from the mean', 11: 'Scale a variance', 13: 'Reflect a data set',
            15: 'Check feasibility', 17: 'Spread of one value', 19: 'Update a squared total',
            21: 'Interpret pooled spread', 24: 'Find a central interval', 25: 'Explain a grouped estimate'},
    'SHORT': {2: 'Find descriptive variance', 5: 'Recover variance from a shifted origin', 7: 'Convert standard deviation',
              9: 'Reconstruct the total', 12: 'Detect impossible moments', 13: 'Find a combined standard deviation',
              15: 'Recalculate after a correction', 18: 'Recover a group standard deviation', 23: 'Transform grouped spread',
              26: 'Recover a missing frequency'},
    'EXAM': {1: 'Compute exact quartiles and spread', 2: 'Calculate all three summary statistics', 3: 'Bound the range',
             5: 'Decode shifted totals', 8: 'Recover an original second moment', 10: 'Check both algebraic branches',
             11: 'Find the feasible sample size', 13: 'Combine two summaries', 15: 'Correct a value and its square',
             17: 'Combine groups coded from different origins', 18: 'Recover a missing group standard deviation',
             20: 'Estimate central percentiles', 21: 'Bound quartiles from grouped counts',
             25: 'Read the histogram and estimate spread'},
}

sections = [
    ('raw', 'Variance measures spread around the mean', '11_spread.svg', 2, 2,
     'The readings are 2, 4, 6, 8 and 10. Calculate their variance and standard deviation.',
     'Subtract the mean from each observation, square the deviations, and average those squares. The square root restores the original units.',
     'Use the divisor n for these descriptive statistics. Keep the mean unrounded until the calculation is complete.'),
    ('transform', 'Separate a shift from a change of scale', '12_transform.svg', 2, 5,
     r'A data set has mean 8 and standard deviation 2. Find the mean and standard deviation after applying $y=3x-7$. Repeat for $y=7-3x$.',
     r'Apply the full linear code to the mean. Multiply the standard deviation by $|a|$ and the variance by $a^2$ for $y=ax+b$.',
     'A vertical shift moves the centre and leaves the spread unchanged. A negative scale still gives a non-negative standard deviation.'),
    ('moments', 'Reconstruct a total and a sum of squares', '13_moments.svg', 1, 9,
     'A set of 16 measurements has mean 5 and variance 9. Recover the total and the sum of squares.',
     r'Use the count $n$, total $T=n\bar x$ and sum of squares $U=n(\sigma^2+\bar x^2)$. Check feasibility against $U\ge T^2/n$.',
     'A count is a positive integer. A negative variance signals incompatible summaries or premature rounding.'),
    ('pooled', 'Combine summaries on a common scale', '14_pooled.svg', 1, 13,
     'Group A has 20 times, mean 30 min, SD 4 min. Group B has 30 times, mean 40 min, SD 6 min. Find the pooled mean and spread.',
     'Convert both groups to totals and sums of squares in matching units. Add their counts, totals and sums of squares before finding the pooled variance.',
     'Group differences can contribute further spread. Averaging the group standard deviations loses this contribution.'),
    ('grouped', 'Link a grouped table to a spread estimate', '15_linked.svg', 1, 23,
     'Lengths in the classes 0–4, 4–10 and 10–14 cm occur 8, 9 and 3 times. Estimate the mean and standard deviation.',
     r'Calculate $\sum fm$ and $\sum fm^2$ using class midpoints. Use those totals and the total frequency to estimate the mean and standard deviation.',
     'The grouped values estimate the original spread. Individual values can move within their classes without changing the grouped estimate.'),
]

if __name__ == '__main__':
    source = runpy.run_path(str(Path(__file__).with_name('prepare-s1-central-tendency-stage12c.py')))
    source['generate'](Path(sys.argv[1]), chapter=3, slug='variation', chapter_size=139, edition_prefix='s1var-',
                       lab_kind='variationLab', section_specs=sections, question_labels=labels,
                       asset_captions={'EXAM-025': 'Histogram showing class boundaries and exact bar heights for grouped measurements.'})
