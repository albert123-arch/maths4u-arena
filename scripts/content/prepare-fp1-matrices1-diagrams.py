"""Recover owner Matrices_1 diagrams without rasterisation."""
from fp1_owner_diagrams import ROOT,extract
from pathlib import Path
if __name__=='__main__':
 extract(Path('C:/Users/tash3/Downloads/Maths4U_9231_Chapter04_Matrices_1_Review.pdf'),ROOT/'content/original/9231-fp1/matrices1-source-v1.md',ROOT/'public/assets/study/9231/fp1-matrices1-v1',ROOT/'content/original/9231-fp1/matrices1-diagrams-v1.json',{'row_column','minors'})
