"""Project Chapter 7 using the canonical distributions archive and shared renderer."""

from pathlib import Path
import runpy
import sys


titles = {
    13: 'Find a fixed success count', 17: 'Respect strict and inclusive limits',
    20: 'Recover parameters from moments', 24: 'Compare neighbouring probabilities',
    27: 'Combine two distinct trial groups', 30: 'Condition on a binomial count',
    32: 'Compare a point and tail probability', 33: 'Subtract waiting time tails',
    35: 'Count paths to a second success', 36: 'Count paths to a third success',
    53: 'Find exactly the required successes', 57: 'Use inclusive integer cutoffs',
    38: 'Check compatible binomial moments', 60: 'Recover a binomial parameter',
    40: 'Use a batch qualifying event', 41: 'Distinguish one pattern from all patterns',
    42: 'Recover p from a waiting-time mean', 45: 'Count failures before the first success',
    47: 'Find the chance of reaching a success rank', 49: 'Include the terminal wait case',
    61: 'Justify a binomial model and find its probabilities', 65: 'Evaluate strict and inclusive ranges',
    68: 'Calculate an expectation and an event', 69: 'Recover binomial parameters',
    74: 'Find a minimum trial count', 76: 'Explain inconsistent moments',
    77: 'Combine two independent groups', 80: 'Condition on a success count',
    81: 'Use the probability of a shared source', 85: 'Read a geometric point and tail',
    87: 'Recover a geometric success probability', 92: 'Condition on an elapsed wait',
    93: 'Calculate a second-success event', 95: 'Convert a rank event to a count event',
    97: 'Construct a capped waiting distribution',
}

sections = [
    ('binomial', 'Use the conditions for a binomial count', 53,
     'Check the fixed trial count, independent trials and the common success probability. Apply the binomial coefficient to count which trials succeeded.',
     'The coefficient counts success positions. The probability of one fixed order has no coefficient.'),
    ('inverse', 'Recover the parameters from the two moments', 60,
     'For a positive mean, divide the variance by the mean to find the failure probability. Recover n from the mean and the resulting success probability.',
     'Check that the recovered n is an integer and that p is a valid probability.'),
    ('mixed', 'Combine groups with distinct success probabilities', 40,
     'Write the model of each group separately. For a fixed total, list the disjoint pairs of group counts and multiply the probabilities within each pair.',
     'Different group rates prevent the full count from being a single binomial with a common rate.'),
    ('geometric', 'Separate the first-success point from the tail', 42,
     'A first success on attempt r requires r−1 failures followed by a success. A wait exceeding r requires r failures.',
     'The first attempt has index one. Match “on”, “after” and “by” to the correct event.'),
    ('rank', 'Convert a success-rank deadline to a fixed-trial count', 47,
     'If the second success occurs exactly on trial r, trial r succeeds and there is exactly one earlier success. By trial r, the fixed-trial count must be at least two.',
     'For an exact final trial, the final success has a fixed position and is excluded from the earlier choices.'),
]


if __name__ == '__main__':
    helpers = runpy.run_path(str(Path(__file__).with_name('prepare-s1-distributions-stage12c.py')))
    helpers['generate'](Path(sys.argv[1]), 7, 'binomial-geometric', 's1bg-', 'binomialGeometricLab', titles, sections)
