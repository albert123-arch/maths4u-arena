import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InverseMatricesModel} from "./public-fp1-inverse-matrices-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InverseMatricesModel>();
const a="fp1InvTwo",b="fp1InvTranspose",c="fp1InvParameter",d="fp1InvEliminate",e="fp1InvCheck";
const start=(...v:number[])=>[...v,0];

section("Invert a two by two matrix",undefined,10,[1,2,4],
  "A square matrix A has inverse B when ~AB=BA=I~. Check the determinant first. For order two, interchange the diagonal entries, negate both off-diagonal entries and divide the entire array by the determinant.",
  ["A negative determinant","For ~A=\\begin{pmatrix}1&3\\\\2&4\\end{pmatrix}~, the determinant is ~4-6=-2~. Thus ~A^{-1}=-\\tfrac12\\begin{pmatrix}4&-3\\\\-2&1\\end{pmatrix}~. Row one of A times the first column gives ~-2+3=1~. Its product with column two is ~3/2-3/2=0~."]);
ask("Start with the denominator","For ~A=\\begin{pmatrix}4&2\\\\1&1\\end{pmatrix}~, give the scalar multiplying the adjugate in the inverse formula.",
  a,start(4,0),"1/2","The adjugate is scaled by the reciprocal determinant.",
  "The determinant is ~4(1)-2(1)=2~.",
  "Thus the required multiplier is ~1/2~.");
ask("Find the first row","Calculate the first row of the inverse of ~\\begin{pmatrix}3&2\\\\1&1\\end{pmatrix}~ from left to right.",
  a,start(3,0),[1,-2],"Interchange the diagonal entries and change the other signs.",
  "The determinant is ~3-2=1~.",
  "The first row of the adjugate is ~(1,-2)~. Division by one leaves it unchanged.","ordered");
ask("Watch the overall sign","For ~A=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~, give the bottom row of ~A^{-1}~ in order.",
  a,start(1,0),[1,-1],"Use the signed determinant.",
  "The adjugate has bottom row ~(-1,1)~ and the determinant is ~-1~.",
  "Divide both entries by ~-1~ to obtain ~(1,-1)~.","ordered");
ask("Recognise the exception","For which k does ~\\begin{pmatrix}k&2\\\\1&1\\end{pmatrix}~ have no inverse?",
  a,start(2,0),2,"Find when the denominator vanishes.",
  "The determinant is ~k-2~.",
  "It vanishes only at ~k=2~, when the rows are proportional.");
ask("Invert after a sign change","Give the two diagonal entries of ~\\begin{pmatrix}2&2\\\\-1&1\\end{pmatrix}^{-1}~ in order.",
  a,start(2,1),["1/4","1/2"],"The two diagonal products now have opposite signs.",
  "The determinant is ~2-(-2)=4~ and the adjugate diagonal is ~1,2~.",
  "Scaling gives ~1/4,1/2~.","ordered");

section("Transpose the cofactor matrix",undefined,10,[6,7,9,10],
  "The minor ~M_{ij}~ is the determinant after deleting row i and column j. Form ~C_{ij}=(-1)^{i+j}M_{ij}~. The adjugate is ~C^{\\mathsf T}~, obtained by interchanging rows and columns.",
  ["Move a cofactor to its destination","Suppose ~\\det A=5~ and the minor ~M_{12}=7~. Then ~C_{12}=-7~. Its destination in the adjugate is row two, column one. The corresponding entry of ~A^{-1}~ is ~-7/5~."]);
ask("Obtain the determinant","For ~A=\\begin{pmatrix}1&2&0\\\\0&1&1\\\\1&0&2\\end{pmatrix}~, find the divisor used to turn the adjugate into the inverse.",
  b,start(1,0),4,"Expand along row one.",
  "The first two minors are 2 and ~-1~. Their contributions are ~1(2)~ and ~-2(-1)~.",
  "The determinant is ~2+2=4~.");
ask("A cofactor off the diagonal","For ~A=\\begin{pmatrix}1&2&0\\\\0&1&1\\\\1&0&2\\end{pmatrix}~, find the cofactor ~C_{12}~.",
  b,start(2,0),1,"Remove row one and column two.",
  "The minor is ~0(2)-1(1)=-1~.",
  "Its sign is negative at this position, giving ~C_{12}=1~.");
ask("Read the inverse in the correct order","For a matrix A with determinant 4 and ~C_{21}=-4~, give entry ~(1,2)~ of ~A^{-1}~.",
  b,start(4,0),-1,"Use the cofactor with its indices reversed.",
  "Entry ~(1,2)~ of the adjugate is ~C_{21}=-4~.",
  "Division by the determinant gives ~-4/4=-1~.");
ask("Compute an inverse column","A matrix has determinant 4 and the third row of its cofactor matrix is ~(2,-1,1)~. Give column three of the inverse from top to bottom.",
  b,start(8,0),["1/2","-1/4","1/4"],"Transpose converts this row into the required column.",
  "The third column of the adjugate has entries ~2,-1,1~.",
  "Divide each by 4 to get ~1/2,-1/4,1/4~.","ordered");
ask("Work backwards","For an invertible matrix A with ~\\det A=-12~, entry ~(3,2)~ of ~A^{-1}~ is ~1/3~. Find the minor ~M_{23}~.",
  b,start(6,1),4,"Recover the signed cofactor first.",
  "The cofactor ~C_{23}~ equals ~-12(1/3)=-4~.",
  "Since ~2+3~ is odd, the minor is the negative of this value, namely 4.");

section("A family of order three",undefined,11,[11,12,14,15],
  "For an upper triangular matrix check the diagonal product. Find one inverse column at a time by solving ~A\\mathbf x=\\mathbf e_j~, where ~\\mathbf e_j~ is column j of the identity.",
  ["A last column by substitution","Let ~A=\\begin{pmatrix}1&2&0\\\\0&3&1\\\\0&0&2\\end{pmatrix}~. For the third column of its inverse, solve ~2z=1~, ~3y+z=0~ and ~x+2y=0~. This gives ~z=1/2~, ~y=-1/6~ and ~x=1/3~. Multiplication checks the target column ~\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}~."]);
ask("Exclude a pivot","For ~A=\\begin{pmatrix}1&1&0\\\\0&k&1\\\\0&0&2\\end{pmatrix}~, find the only parameter k for which the inverse fails to exist.",
  c,start(0,0),0,"The array is triangular.",
  "The determinant is ~1(k)(2)=2k~.",
  "Only ~k=0~ is excluded.");
ask("A full final column","For ~A=\\begin{pmatrix}1&1&0\\\\0&2&1\\\\0&0&2\\end{pmatrix}~, give column three of the inverse from top to bottom.",
  c,start(2,0),["1/4","-1/4","1/2"],"The product should give the third identity column.",
  "Solving upwards, ~2z=1~ gives ~z=1/2~ and ~2y+z=0~ gives ~y=-1/4~.",
  "The first row requires ~x=-y=1/4~. Hence the column entries are ~1/4,-1/4,1/2~.","ordered");
ask("A negative pivot","For ~A=\\begin{pmatrix}1&1&0\\\\0&-2&1\\\\0&0&2\\end{pmatrix}~, give the entry in row one, column two of the inverse.",
  c,start(-2,0),"1/2","Solve for a product with column entries ~0,1,0~.",
  "The third equation gives ~z=0~. Then ~-2y=1~, so ~y=-1/2~.",
  "The first equation gives ~x=-y=1/2~.");
ask("Recover k from an inverse","For ~A=\\begin{pmatrix}1&1&0\\\\0&k&1\\\\0&0&2\\end{pmatrix}~, entry ~(1,3)~ of its inverse is ~1/6~. Find k.",
  c,start(3,0),3,"Use the final identity column as the target.",
  "Back substitution gives ~z=1/2~, ~y=-1/(2k)~ and ~x=1/(2k)~.",
  "Thus ~1/(2k)=1/6~ and ~k=3~, which is non-zero.");
ask("A row swap and its consequence","If S swaps rows one and two and B is obtained from invertible A by that swap, how is ~B^{-1}~ obtained from ~A^{-1}~?",
  c,start(2,1),"Swap columns one and two","Write ~B=SA~ and note that ~S^2=I~.",
  "The product ~SA(A^{-1}S)=S^2=I~.",
  "So ~B^{-1}=A^{-1}S~. Right multiplication swaps the columns.",["Swap the same rows","Swap columns one and two","Negate the first column","Leave it unchanged"]);

section("Reduce an augmented matrix",undefined,10,[16,17,19],
  "Start with ~[A\\mid I]~. Every row operation must act on both halves. When the left half is I the right half is the inverse. At any intermediate step check ~RA=L~ for the current two halves.",
  ["Eliminate in a single step","Start with ~A=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}~. Apply ~R_2\\leftarrow R_2-3R_1~. The left half becomes I. Applying the same change to I gives ~\\begin{pmatrix}1&0\\\\-3&1\\end{pmatrix}~ on the right. Its product with A is I."]);
ask("First change on the right","Start from ~[A\\mid I_3]~. After ~R_2\\leftarrow R_2-R_1~, list the entries in row two of the right half.",
  d,start(1,0),[-1,1,0],"Use the identity rows on the right.",
  "Subtract ~(1,0,0)~ from ~(0,1,0)~.",
  "The new row is ~(-1,1,0)~.","ordered");
ask("Keep the updated row","Starting from ~I_3~, first replace row two by row two minus row one. Then replace row three by row three minus the new row two. Give row three.",
  d,start(2,0),[1,-1,1],"The second operation uses the current array.",
  "The new row two is ~(-1,1,0)~.",
  "Subtract it from ~(0,0,1)~ to obtain ~(1,-1,1)~.","ordered");
ask("Clear above the pivot","In an augmented calculation, rows two and three on the right are ~(-1,1,0)~ and ~(1,-1,1)~. Replace row two by row two minus row three. Give the resulting row.",
  d,start(3,0),[-2,2,-1],"Subtract corresponding entries.",
  "The first two entries become ~-1-1=-2~ and ~1-(-1)=2~.",
  "The last entry becomes ~0-1=-1~, giving ~(-2,2,-1)~.","ordered");
ask("The final row operation","Rows one and two of the right half are ~(0,1,-1)~ and ~(-2,2,-1)~. For ~R_1\\leftarrow R_1-2R_2~, give the new first row.",
  d,start(5,0),[4,-3,1],"Multiply the complete second row by two.",
  "Twice row two is ~(-4,4,-2)~.",
  "Subtracting from row one gives ~(4,-3,1)~.","ordered");
ask("Detect an inconsistent calculation","During row reduction of ~[A\\mid I]~, the current blocks are L and R. Which relation must hold if every operation was applied correctly?",
  d,start(5,1),"~RA=L~","Think of each operation as multiplication on the left.",
  "If the combined operation is E, the blocks are ~EA~ and ~EI=E~.",
  "So ~L=EA=RA~. A mismatch proves that some step went wrong.",["~AR=L~","~LR=A~","~RA=L~","~RL=I~"]);

section("Verify the proposed inverse",undefined,12,[21,22,24,26],
  "Calculate the entire product. An incorrect position can be detected by its row and column. Once verified, use the inverse to recover an input from a known output.",
  ["Check the off-diagonal entries too","For ~A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}~, the diagonal entries of ~AB~ are both one. The top-right entry is one instead of zero, so B fails the inverse test. Changing ~b_{12}~ to ~-1~ corrects the product."]);
ask("Check the first diagonal entry","A row ~(1,2,0)~ multiplies a proposed inverse column with entries ~1/2,1/4,-1/4~. Find the resulting first diagonal entry.",
  e,start(1,0),1,"Pair matching positions.",
  "Compute ~1(1/2)+2(1/4)+0(-1/4)~.",
  "The sum is ~1/2+1/2=1~, as required.");
ask("Spot the incorrect sign","Row one of A is ~(1,2,0)~. A proposed third inverse column has entries ~1/2,1/4,1/4~. Find entry ~(1,3)~ of the product.",
  e,start(3,1),1,"Compare the result with the target zero.",
  "The product is ~1/2+2(1/4)+0=1~.",
  "The value is one. The proposed inverse fails because this slot should be zero.");
ask("Repair the column","Row one of A is ~(1,2,0)~. Its product with a third inverse column containing ~1/2,t,1/4~ must be zero. Find t.",
  e,start(3,0),"-1/4","Use the target at position ~(1,3)~.",
  "Solve ~1/2+2t=0~.",
  "The necessary correction is ~t=-1/4~.");
ask("Trace the error","If entry ~(2,3)~ of an inverse B increases by ~1/2~ and the second column of A has entries ~2,1,0~, how many entries of ~AB~ change?",
  e,start(6,1),2,"Only one output column can be affected.",
  "Column three of the product gains half of column two of A.",
  "The changes are ~1,1/2,0~. Exactly two entries change.");
ask("Recover an input","Suppose ~A\\mathbf x~ has column entries ~5,3,3~ and the second row of ~A^{-1}~ is ~(1/4,1/2,-1/4)~. Find the second entry of ~\\mathbf x~.",
  e,start(5,0),2,"Multiply the output on the left by the inverse.",
  "The second entry is ~5/4+3/2-3/4~.",
  "Combining the fractions gives ~8/4=2~.");
ask("Recover a determinant","A matrix A has determinant 4. Given ~\\det(AB)=\\det A\\det B~, find ~\\det(A^{-1})~.",
  e,start(9,0),"1/4","Set ~B=A^{-1}~.",
  "The determinant of the identity is one.",
  "Thus ~4\\det(A^{-1})=1~, giving ~1/4~.");
ask("Which checks suffice?","For square matrices A and B of the same order, which test guarantees that B is the inverse of A?",
  e,start(7,0),"Both AB and BA equal I","Recall the definition of an inverse.",
  "The identity must be recovered in both multiplication orders.",
  "Each partial entry check can miss an error elsewhere. The two full identities guarantee the inverse.",["All diagonal entries of AB equal one","The determinants are equal","Both AB and BA equal I","The first product column is correct"]);

section("Exit check",undefined,7,[28,29,30],
  "Select the shortest reliable method. A zero determinant must be reported before attempting a division, and a proposed inverse should be checked by multiplication.",
  ["A diagonal shortcut","For ~D=\\operatorname{diag}(2,-1,4)~, meaning a diagonal matrix with these three entries, take their reciprocals. The matrix with diagonal ~1/2,-1,1/4~ and zeros elsewhere gives the identity in both orders."]);
ask("Exit · a signed entry","Find the top-right entry of the inverse of ~\\begin{pmatrix}3&2\\\\-1&1\\end{pmatrix}~.",
  a,start(3,1),"-2/5","Find the determinant and change the off-diagonal sign.",
  "The determinant is ~3+2=5~.",
  "The required entry is ~-2/5~.");
ask("Exit · reverse indices","For a matrix with determinant 6 and ~C_{31}=-9~, find entry ~(1,3)~ of its inverse.",
  b,start(7,0),"-3/2","The adjugate transposes the cofactor array.",
  "At position ~(1,3)~ the numerator is ~C_{31}=-9~.",
  "Scaling gives ~-9/6=-3/2~.");
ask("Exit · solve one column","For ~A=\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&2\\end{pmatrix}~, give the last entry of column three of ~A^{-1}~.",
  c,start(1,0),"1/2","Only the bottom equation is needed.",
  "For the final identity column, the bottom row requires ~2z=1~.",
  "Thus ~z=1/2~.");

export const fp1InverseMatricesDeck=assemble(advancedLessons.find(l=>l.id==="fp1InverseMatrices")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"If a proposed inverse gives ones all the way down the main diagonal of the product, what could still go wrong?",
  objective:"Find and verify inverses of orders two and three using the adjugate and simultaneous row operations.",
  success:"I can check the determinant, follow a cofactor into its transposed position and use a product to locate an error.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Inverse matrices",
  homework:"Invert ~\\begin{pmatrix}2&-1\\\\3&1\\end{pmatrix}~ and check both orders. For ~A=\\begin{pmatrix}1&2&1\\\\1&3&2\\\\0&1&2\\end{pmatrix}~, use row reduction to obtain the whole inverse. Verify its first row independently using cofactors.",
  examples,notes:[
    ["Existence","A square matrix is invertible exactly when ~\\det A\\ne0~."],
    ["Order two","Swap the diagonal entries, negate the others and divide by the determinant."],
    ["Order three","~A^{-1}=C^{\\mathsf T}/\\det A~ for the cofactor matrix C when ~\\det A\\ne0~."],
    ["Row operations","Apply each step to the complete augmented array."],
    ["Verification","Test the full identity, including all its zero entries."]
  ]
});
