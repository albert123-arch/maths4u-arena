"""Recover owner Polar_Coordinates diagrams without rasterisation."""
from fp1_owner_diagrams import ROOT,extract
from pathlib import Path
if __name__=='__main__':
 extract(Path('C:/Users/tash3/Downloads/Maths4U_9231_Chapter05_Polar_Coordinates_Review.pdf'),ROOT/'content/original/9231-fp1/polar-source-v1.md',ROOT/'public/assets/study/9231/fp1-polar-v1',ROOT/'content/original/9231-fp1/polar-diagrams-v1.json',set(),preserve_outer_bounds=True)
