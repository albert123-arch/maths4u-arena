import {advancedLessons} from "./public-advanced-lessons";
import type {FP1DeterminantsModel} from "./public-fp1-determinants-singularity-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1DeterminantsModel>();
const a="fp1DetCross",b="fp1DetDelete",c="fp1DetExpand",d="fp1DetRows",e="fp1DetFamily";
const start=(...v:number[])=>[...v,0];

section("Decide whether an inverse exists",undefined,10,[1,2,4],
  "A square matrix is singular if its determinant is zero. For ~A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}~, use ~\\det A=ad-bc~. A negative determinant still permits an inverse.",
  ["A sign hidden in the second product","For ~A=\\begin{pmatrix}1&-4\\\\3&-5\\end{pmatrix}~, the two products are ~-5~ and ~-12~. Hence ~\\det A=-5-(-12)=7~. This matrix is non-singular."]);
ask("Subtract in order","Calculate ~\\det\\begin{pmatrix}1&3\\\\2&3\\end{pmatrix}~.",
  a,start(1,0),-3,"The main diagonal runs from the top left to the bottom right.",
  "The products are ~1(3)=3~ and ~3(2)=6~.",
  "The determinant is ~3-6=-3~.");
ask("Test for singularity","For ~A=\\begin{pmatrix}-2&3\\\\-2&3\\end{pmatrix}~, what is the determinant?",
  a,start(-2,1),0,"The two rows agree.",
  "Both products equal ~-6~.",
  "Subtracting gives zero. A is singular.");
ask("A negative contribution","Calculate the determinant of ~\\begin{pmatrix}4&3\\\\-2&3\\end{pmatrix}~.",
  a,start(4,1),18,"Keep the negative entry inside brackets.",
  "The second product is ~3(-2)=-6~.",
  "Thus ~12-(-6)=18~.");
ask("Choose the singular parameter","Find k such that ~\\begin{pmatrix}k&3\\\\2&3\\end{pmatrix}~ is singular.",
  a,start(2,0),2,"Set the determinant equal to zero.",
  "The equation is ~3k-6=0~.",
  "Therefore ~k=2~. Both rows then agree.");
ask("Read a negative determinant","A real square matrix has determinant ~-9~. Which conclusion is forced?",
  a,start(-1,0),"It has an inverse","Compare the determinant with zero.",
  "The criterion for an inverse is a non-zero determinant.",
  "The value ~-9~ meets the criterion. It gives no individual diagonal signs.",["It has no inverse","It has an inverse","Its diagonal entries are negative","It is an identity matrix"]);

section("From a minor to a cofactor",undefined,10,[6,7,9,10],
  "Delete row i and column j. The determinant remaining is the minor ~M_{ij}~. Multiply by ~(-1)^{i+j}~ to obtain the cofactor ~C_{ij}~.",
  ["Follow a middle position","For ~A=\\begin{pmatrix}2&1&3\\\\1&0&4\\\\-1&2&5\\end{pmatrix}~, deleting row one and column two leaves ~\\begin{pmatrix}1&4\\\\-1&5\\end{pmatrix}~. Its determinant is ~5+4=9~. The position sign is negative, so ~C_{12}=-9~."]);
ask("A corner minor","For ~A=\\begin{pmatrix}2&0&-1\\\\3&1&4\\\\0&5&2\\end{pmatrix}~, find ~M_{11}~.",
  b,start(1,0),-18,"Remove the first row and first column.",
  "The remaining rows are ~(1,4)~ and ~(5,2)~.",
  "The minor is ~1(2)-4(5)=-18~.");
ask("A zero entry with a non-zero cofactor","In ~A=\\begin{pmatrix}2&0&-1\\\\3&1&4\\\\0&5&2\\end{pmatrix}~, find ~C_{12}~.",
  b,start(2,0),-6,"The entry being removed does not enter its own cofactor.",
  "The minor is ~3(2)-4(0)=6~.",
  "The sign is ~(-1)^3=-1~, so the cofactor is ~-6~.");
ask("Separate the two values","For ~A=\\begin{pmatrix}2&0&-1\\\\3&1&4\\\\0&5&2\\end{pmatrix}~, find ~M_{23},C_{23}~ in order.",
  b,start(6,0),[10,-10],"Remove the second row and third column.",
  "The minor is ~2(5)-0(0)=10~.",
  "The sign at ~(2,3)~ is negative. The pair is ~10,-10~.","ordered");
ask("Keep the corners","For ~A=\\begin{pmatrix}2&0&-1\\\\3&1&4\\\\0&5&2\\end{pmatrix}~, find the cofactor of the centre entry.",
  b,start(5,0),4,"Omit the middle row and column.",
  "The remaining determinant is ~2(2)-(-1)(0)=4~.",
  "Since ~2+2~ is even, the cofactor is 4.");
ask("After a transpose","The matrix ~B=\\begin{pmatrix}2&3&0\\\\0&1&5\\\\-1&4&2\\end{pmatrix}~ is formed by interchanging rows with columns of A. Find ~C_{23}~ of B.",
  b,start(6,1),-11,"Use the entries of B as displayed.",
  "The minor equals ~2(4)-3(-1)=11~.",
  "The position sign is negative, giving cofactor ~-11~.");

section("Choose a short expansion",undefined,11,[11,12,14,15],
  "A determinant is the sum of entries times their cofactors along any one row or column. Pick a line with zeros. Include the position sign exactly once.",
  ["Reduce a full calculation","For ~P=\\begin{pmatrix}1&2&-3\\\\0&0&4\\\\2&1&0\\end{pmatrix}~, expand in row two. The only contribution is ~4C_{23}~. Its minor is ~1(1)-2(2)=-3~. Reversing the sign gives ~C_{23}=3~, hence ~\\det P=12~."]);
ask("Choose the row","For ~A=\\begin{pmatrix}0&3&0\\\\1&-2&4\\\\3&0&-1\\end{pmatrix}~, which row contains just one non-zero entry? Give the row number.",
  c,start(1,0),1,"Compare the numbers of zeros.",
  "Only the first row has two zeros. Row two has none and row three has one.",
  "Row one needs only one cofactor calculation.");
ask("Use the lone term","Evaluate ~\\det\\begin{pmatrix}0&3&0\\\\1&-2&4\\\\3&0&-1\\end{pmatrix}~.",
  c,start(1,0),39,"The cofactor sign at ~(1,2)~ is negative.",
  "The minor is ~1(-1)-4(3)=-13~, giving a cofactor of 13.",
  "The first row contributes ~3(13)=39~.");
ask("Check by another row","For ~A=\\begin{pmatrix}0&3&0\\\\1&-2&4\\\\3&0&-1\\end{pmatrix}~, list the three signed contributions to the determinant from row two in column order.",
  c,start(2,0),[3,0,36],"Multiply each entry by its own cofactor.",
  "The minors in row two are ~-3,0,-9~. The signs are minus, plus, minus.",
  "Thus the products are ~1(3),-2(0),4(9)~, giving ~3,0,36~.","ordered");
ask("Expand down a column","Find the determinant of ~\\begin{pmatrix}2&-1&0\\\\4&3&5\\\\1&2&0\\end{pmatrix}~.",
  c,start(3,1),-25,"Use the final column.",
  "The lone non-zero entry is 5 at ~(2,3)~ with negative cofactor sign.",
  "The determinant is ~-5(2(2)-(-1)(1))=-25~.");
ask("Use all three terms","The first row of a matrix is ~(2,1,3)~ and its corresponding cofactors are ~-8,-9,2~. What is its determinant?",
  c,start(2,1),-19,"The cofactors already contain signs.",
  "Compute ~2(-8)+1(-9)+3(2)~.",
  "The total is ~-16-9+6=-19~.");

section("Track row changes",undefined,10,[16,17,19],
  "Swapping two rows reverses the determinant sign. Multiplying one row by k multiplies the determinant by k. Adding a multiple of another row leaves the determinant unchanged.",
  ["Triangular form with a swap","The rows of A are ~(0,2,1)~, ~(3,1,0)~ and ~(0,4,5)~. Swap the first two rows, then subtract twice row two from row three. The diagonal is now ~3,2,3~ and the triangular determinant is 18. Undoing the sign change gives ~\\det A=-18~."]);
ask("Read a triangular array","Find the determinant of ~\\begin{pmatrix}1&2&-1\\\\0&3&2\\\\0&0&-2\\end{pmatrix}~.",
  d,start(0,0),-6,"Only the main diagonal contributes in triangular form.",
  "The diagonal entries are 1, 3 and ~-2~.",
  "Their product is ~-6~.");
ask("Eliminate without scaling","The determinant of A is 14. Replace row two by row two minus three times row one. Find the new determinant.",
  d,start(-3,0),14,"Check which row operation was applied.",
  "A multiple of a different row was added to row two.",
  "This leaves the determinant unchanged at 14.");
ask("Include one swap","Starting with determinant ~-6~, add twice row one to row two, then swap rows one and two. Give the final determinant.",
  d,start(2,1),6,"Apply each effect separately.",
  "The first operation leaves the value ~-6~.",
  "The swap changes the sign, giving 6.");
ask("Recover the original","A matrix is changed by multiplying row one by ~-3~ and then swapping two rows. The result has determinant 24. Find the original determinant.",
  d,start(1,1),8,"Calculate the combined factor.",
  "The multiplier is ~(-3)(-1)=3~.",
  "Thus ~3\\det A=24~, giving ~\\det A=8~.");
ask("Scale every entry","A matrix A of order three has determinant 5. Find ~\\det(-2A)~.",
  d,start(-1,0),-40,"Each of three rows is scaled.",
  "The determinant multiplier is ~(-2)^3=-8~.",
  "Therefore the result is ~-8(5)=-40~.");

section("Find all singular parameters",undefined,12,[21,22,24,26],
  "Form the determinant as a polynomial. Solve for all real zeros or prove none exist. An inequality can settle the question over the whole real line.",
  ["A non-singular family","The matrix ~\\begin{pmatrix}t+2&-3\\\\3&t+2\\end{pmatrix}~ has determinant ~(t+2)^2+9~. Its minimum is 9 at ~t=-2~. It has an inverse for every real t."]);
ask("Both roots matter","Find every real k for which ~\\begin{pmatrix}k&2\\\\2&k\\end{pmatrix}~ is singular. Give the values in increasing order.",
  e,start(2,0),[-2,2],"Factor a difference of squares.",
  "The determinant is ~k^2-4=(k-2)(k+2)~.",
  "Each factor can vanish, so ~k=-2,2~.","ordered");
ask("A negative determinant interval","For ~A=\\begin{pmatrix}k&2\\\\2&k\\end{pmatrix}~, how many integers k give ~\\det A<0~?",
  e,start(-3,0),3,"Use the roots to split the number line.",
  "The inequality is ~k^2<4~, giving ~-2<k<2~.",
  "The integers are ~-1,0,1~, three values.");
ask("Find the minimum","What is the least determinant of ~\\begin{pmatrix}k-1&2\\\\-2&k-1\\end{pmatrix}~ over all real k?",
  e,start(1,1),4,"Group the repeated diagonal terms.",
  "The determinant is ~(k-1)^2+4~.",
  "The square vanishes at ~k=1~ and cannot be negative. The minimum is 4.");
ask("Prove non-singularity","Which expression proves that ~\\begin{pmatrix}t&-2\\\\2&t+2\\end{pmatrix}~ is non-singular for every real t?",
  e,start(0,1),"~(t+1)^2+3~","Complete a square in the determinant.",
  "The determinant is ~t^2+2t+4~.",
  "Writing this as ~(t+1)^2+3~ shows that it is at least 3.",["~(t+1)^2-3~","~(t+1)^2+3~","~t(t+2)-4~","~(t-1)^2+3~"]);
ask("A triangular parameter","For ~A=\\begin{pmatrix}k-3&1&2\\\\0&k+1&4\\\\0&0&k\\end{pmatrix}~, give all singular values of k in increasing order.",
  e,start(3,0),[-1,0,3],"Use the three diagonal factors.",
  "The determinant is ~(k-3)(k+1)k~.",
  "Equating each factor to zero gives ~-1,0,3~.","ordered");
ask("One repeated root","How many distinct real values of t make ~\\begin{pmatrix}t&-1\\\\4&t+4\\end{pmatrix}~ singular?",
  e,start(-2,0),1,"Check the discriminant or factor the determinant.",
  "Its determinant is ~t^2+4t+4=(t+2)^2~.",
  "The only value is ~-2~. It counts once despite the repeated factor.");
ask("An unknown entry in order three","For ~\\begin{pmatrix}1&0&2\\\\3&k&1\\\\0&2&1\\end{pmatrix}~, find the value of k which makes the matrix singular.",
  e,start(4,0),-10,"Choose the first row.",
  "The determinant is ~1(k-2)+2(6)=k+10~.",
  "The unique zero is ~k=-10~.");

section("Exit check",undefined,7,[28,29,30],
  "Select a calculation, track signs and state whether the resulting matrix has an inverse.",
  ["Spot proportional rows","If row three is twice row one, subtracting twice row one from row three produces a zero row without changing the determinant. Expansion along that row gives zero, so the original matrix is singular."]);
ask("Exit · sign of a cofactor","A minor ~M_{32}~ has value ~-7~. What is ~C_{32}~?",
  b,start(8,0),7,"Use the parity of the index sum.",
  "Here ~3+2=5~ is odd.",
  "So ~C_{32}=-M_{32}=7~.");
ask("Exit · combine operations","Begin with determinant 9. Double a single row, interchange two rows, then add twice row one to row three. Give the final determinant.",
  d,start(2,1),-18,"Keep a running multiplier.",
  "Doubling gives 18. The interchange gives ~-18~.",
  "The final addition leaves ~-18~ unchanged.");
ask("Exit · exclude a singular value","For ~\\begin{pmatrix}t&5\\\\-2&1\\end{pmatrix}~, find the single value of t that must be excluded for an inverse to exist.",
  e,start(-1,0),-10,"The two diagonal products are t and ~-10~.",
  "The determinant is ~t+10~.",
  "Exclude ~t=-10~ because the determinant then vanishes.");

export const fp1DeterminantsDeck=assemble(advancedLessons.find(l=>l.id==="fp1Determinants")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Can a matrix with no zero entries still fail to have an inverse?",
  objective:"Calculate a determinant efficiently and decide exactly when a square matrix is invertible.",
  success:"I can use signed cofactors, account for row changes and prove whether a parameter can make the determinant zero.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Determinants and singularity",
  homework:"Expand ~\\begin{vmatrix}1&2&0\\\\-3&4&2\\\\1&0&-1\\end{vmatrix}~ along two different lines. Find all singular values for ~\\begin{pmatrix}x&3\\\\3&x+2\\end{pmatrix}~. Prove that ~\\begin{pmatrix}x-3&-1\\\\5&x-3\\end{pmatrix}~ is non-singular for every real x.",
  examples,notes:[
    ["Order two","Multiply the diagonal pairs and subtract in the order ~ad-bc~."],
    ["Minor","~M_{ij}~ is the determinant after deleting row i and column j."],
    ["Cofactor","~C_{ij}=(-1)^{i+j}M_{ij}~ includes the position sign."],
    ["Row operations","Record each swap and each scaling separately."],
    ["Singular","Solve ~\\det A=0~. Test all real roots in the original conditions."]
  ]
});
