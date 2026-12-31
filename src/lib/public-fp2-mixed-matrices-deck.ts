import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MatrixProblemsModel} from "./public-fp2-mixed-matrices-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MatrixProblemsModel>();
const a="fp2MatrixProblemsTotals",b="fp2MatrixProblemsPair",c="fp2MatrixProblemsPower",d="fp2MatrixProblemsIdentity",e="fp2MatrixProblemsParameter";
const start=(...v:number[])=>[...v,0];

section("Decide what the equations allow",undefined,10,[1,2,4],
  "Before inverting a coefficient matrix, look for a row relation and test the constants against it. If a parameter can make a pivot vanish, split the problem into cases before dividing. A zero determinant alone does not distinguish inconsistent equations from a family of solutions.",
  ["One total too many","Consider ~x+y=5~, ~y+z=4~ and ~x+2y+kz=h~. Subtracting the first two rows from the last gives ~(k-1)z=h-9~. For ~k\\ne1~ find ~z=(h-9)/(k-1)~, then ~y=4-z~ and ~x=1+z~. At ~k=1~ the system is inconsistent unless ~h=9~. When both equalities hold, all solutions are ~(5-t,t,4-t)~ for real t."]);
ask("Build the coefficient row","In the order ~x,y,z~, the third equation reads ~3z=10-x-2y~. Give its coefficient row when the right side is 10.",
  a,start(2,0),[1,2,3],"Move the variable terms to the same side.",
  "Add ~x+2y~ to both sides to obtain ~x+2y+3z=10~.",
  "The ordered row is ~(1,2,3)~.","ordered");
ask("Identify the exceptional value","Let ~M=\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&2&k\\end{pmatrix}~. Find the value of k for which the system ~M\\mathbf x=\\mathbf b~ cannot have a unique solution.",
  a,start(4,0),1,"Use a row operation that preserves the determinant.",
  "Replace row three by itself minus rows one and two. Its new form is ~(0,0,k-1)~.",
  "The resulting triangular determinant is ~k-1~, so uniqueness fails when ~k=1~.");
ask("Recover the missing total","The first two equations are ~x+y=8~ and ~y+z=3~. Which h makes ~x+2y+z=h~ consistent with them?",
  a,start(3,1),11,"Look for a linear combination of the first two rows.",
  "Adding the left sides gives precisely the third left side.",
  "Add the constants as well, giving ~h=8+3=11~.");
ask("Solve the regular case","Solve ~x+y=5~, ~y+z=4~, ~x+2y+3z=15~. Give ~x,y,z~ in order.",
  a,start(1,0),[4,1,3],"Subtract the sum of the first two equations from the last.",
  "This gives ~2z=6~, hence ~z=3~.",
  "The second gives ~y=1~ and the first gives ~x=4~. The last total is ~4+2+9=15~.","ordered");
ask("Describe all solutions","For ~x+y=5~, ~y+z=4~, ~x+2y+z=9~, put ~y=t~. Give the direction vector in the solution ~\\mathbf x=\\mathbf a+t\\mathbf d~ for this choice of t.",
  a,start(5,0),[-1,1,-1],"Express each coordinate in terms of t.",
  "The coordinates are ~5-t,t,4-t~. Their constant part is ~(5,0,4)^T~.",
  "Reading the coefficients of t gives ~\\mathbf d=(-1,1,-1)^T~. All three homogeneous equations are satisfied.","ordered");

section("Use structure to obtain every pair",undefined,10,[6,7,9,10],
  "A single problem may ask for eigenvalues, eigenvectors and an inverse. Retain the expanded characteristic polynomial as well as its roots. Give a non-zero column with each value. A trace check validates a sum of roots but cannot certify a proposed vector.",
  ["Work with a separate axis","Put ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~. Then ~\\det(tI-T)=(t+1)((t-2)^2-1)=(t+1)(t-1)(t-3)~. For ~-1~ take ~(0,0,1)^T~. At 1 the top entries are opposites, giving ~(1,-1,0)^T~. At 3 they are equal, giving ~(1,1,0)^T~. The three products with T are the stated columns multiplied by ~-1,1,3~ respectively."]);
ask("Extract the roots","Give the roots of the characteristic equation ~(t+1)((t-2)^2-1)=0~ in increasing order.",
  b,start(2,0),[-1,1,3],"Solve the linear and quadratic factors separately.",
  "The first gives ~t=-1~. The second gives ~t-2=\\pm1~.",
  "The increasing list is ~-1,1,3~.","ordered");
ask("Complete a pair","For ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~, give the eigenvector for 1 whose first coordinate is 3.",
  b,start(1,1),[3,-3,0],"Use rows one and three of the shifted matrix.",
  "The equations are ~3+y=0~ and ~-2z=0~.",
  "The resulting column ~(3,-3,0)^T~ also satisfies row two.","ordered");
ask("Test a candidate","For ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~ and ~\\mathbf v=(1,1,1)^T~, find the last component of ~T\\mathbf v-3\\mathbf v~.",
  b,start(3,0),-4,"The first two coordinates alone may hide an error.",
  "The last image component is ~-1~. Subtract three times the last input.",
  "This gives ~-1-3=-4~, disproving the proposed eigenpair.");
ask("Set the correct order","The columns of Q are ~(1,1,0)^T,(0,0,1)^T,(1,-1,0)^T~. If ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~, give the diagonal of ~Q^{-1}TQ~ in order.",
  b,start(2,1),[3,-1,1],"Test columns of Q in their displayed order.",
  "The first maps to ~(3,3,0)^T~ and the second to ~(0,0,-1)^T~.",
  "The third is fixed. Their scales in order are 3, ~-1~ and 1.","ordered");
ask("Justify the basis","Find the determinant of ~Q=\\begin{pmatrix}1&0&1\\\\1&0&-1\\\\0&1&0\\end{pmatrix}~.",
  b,start(1,0),2,"Expand down column two and include the cofactor sign.",
  "The only contribution is from row three, column two, with negative sign.",
  "The remaining determinant is ~-1-1=-2~. Negating gives 2, so Q is invertible.");

section("Use earlier results for a later power",undefined,11,[11,12,14,15],
  "If only an image is required, decompose the input into eigenvectors. For a whole matrix or an entry, multiply the relevant row and column of ~QD^nQ^{-1}~. Use ~n=1~ and one direct multiplication as checks on signs and order.",
  ["Use the sum and the difference","Let ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~. For the input ~(a,b,c)^T~, the coordinates on ~(1,1,0)^T,(1,-1,0)^T,(0,0,1)^T~ are ~(a+b)/2,(a-b)/2,c~. Multiply these coordinates by ~3^n,1,(-1)^n~ respectively. With ~(a,b,c)=(4,2,3)~ and ~n=3~, they become ~81,1,-3~. The image in the original basis is ~(82,80,-3)^T~."]);
ask("Resolve a column","Express ~(5,-1,4)^T~ as ~a(1,1,0)^T+b(1,-1,0)^T+c(0,0,1)^T~. Give a, b and c.",
  c,start(2,0),[2,3,4],"Add and subtract the equations for the first two coordinates.",
  "From ~a+b=5~, ~a-b=-1~, get ~2a=4~ and ~2b=6~.",
  "The last component is ~c=4~, giving ~2,3,4~.","ordered");
ask("Use the decomposition","A transformation scales ~(1,1,0)^T,(1,-1,0)^T,(0,0,1)^T~ by 3, 1 and ~-1~ respectively. Find the image of ~(5,-1,4)^T~ after three applications.",
  c,start(3,0),[57,51,-4],"The starting coefficients are 2, 3 and 4.",
  "After three applications the coefficients are ~2(27)=54~, 3 and ~-4~.",
  "Recombine to obtain ~(54+3,54-3,-4)^T=(57,51,-4)^T~.","ordered");
ask("Identify a general entry","For positive integers n and ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~, what is the top right entry of the leading two-by-two block of ~T^n~?",
  c,start(4,1),"~(3^n-1)/2~","Apply the power to the second coordinate vector.",
  "Write ~(0,1,0)^T~ as half the difference of ~(1,1,0)^T~ and ~(1,-1,0)^T~.",
  "Their scales become ~3^n~ and 1. The first coordinate of the image is ~(3^n-1)/2~.",["~(3^n+1)/2~","~(3^n-1)/2~","~3^n-1~"]);
ask("A short route to a large power","Let ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~. Give ~T^{99}(2,-2,5)^T~.",
  c,start(1,1),[2,-2,-5],"Check whether the growing direction is present.",
  "The sum of the first entries is zero. Their direction ~(1,-1,0)^T~ is fixed.",
  "The last entry changes sign 99 times, giving ~(2,-2,-5)^T~.","ordered");
ask("A consistency check on powers","A matrix is similar to ~\\operatorname{diag}(3,1,-1)~. Find the trace of its fourth power.",
  c,start(2,0),83,"Use the invariance of trace under a change of basis.",
  "The powered diagonal is ~81,1,1~.",
  "The trace is ~81+1+1=83~.");

section("Reuse a characteristic equation",undefined,10,[16,17,19],
  "The scalar polynomial can supply the eigenvalues for one part and a matrix identity for another. For an inverse, group the positive powers and isolate a non-zero multiple of I. For a high power, reduce the largest exponent first. Check the resulting matrix against a previously verified direction.",
  ["A second route to the inverse","For ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~, expanding ~(t+1)(t-1)(t-3)~ gives ~t^3-3t^2-t+3~. Hence ~T(3T+I-T^2)=3I~. The square has rows ~(5,4,0),(4,5,0),(0,0,1)~. Substitution gives ~T^{-1}=\\frac13\\begin{pmatrix}2&-1&0\\\\-1&2&0\\\\0&0&-3\\end{pmatrix}~. Its action on ~(1,1,0)^T~ divides that vector by 3."]);
ask("Reduce the cube","The characteristic roots of a three-by-three T are ~-1,1,3~. Use its characteristic equation to write ~T^3=aT^2+bT+cI~. Give a, b and c.",
  d,start(2,0),[3,1,-3],"Expand the monic cubic before substituting.",
  "Multiplication gives ~(t^2-1)(t-3)=t^3-3t^2-t+3~.",
  "Rearranging the corresponding matrix identity gives ~T^3=3T^2+T-3I~.","ordered");
ask("Isolate the coefficients","A three-by-three matrix satisfies ~T^3-3T^2-T+3I=O~. Give the coefficients of ~T^2,T,I~ in the expression for its inverse derived from this relation.",
  d,start(4,1),["-1/3",1,"1/3"],"First make the right side ~3I~.",
  "Rearrangement gives ~T(-T^2+3T+I)=3I~.",
  "Divide the second factor by 3, giving ~-1/3,1,1/3~.","ordered");
ask("Detect a missing term","Suppose ~T(3T+I-T^2)=3I~ and ~t_{11}=2~. For ~X=(3T-T^2)/3~, find the first diagonal entry of ~TX-I~.",
  d,start(5,0),"-2/3","Compare the two proposed inverse numerators.",
  "The term I has been omitted, so ~TX=I-T/3~.",
  "Subtract I. The top left entry of ~-T/3~ is ~-2/3~.");
ask("Solve by the derived inverse","If ~T^{-1}=\\frac13\\begin{pmatrix}2&-1&0\\\\-1&2&0\\\\0&0&-3\\end{pmatrix}~, solve ~T\\mathbf x=(8,7,-4)^T~. Give the three components.",
  d,start(7,0),[3,2,4],"Multiply by the inverse on the left.",
  "The three numerator entries are ~16-7=9~, ~-8+14=6~ and 12.",
  "Divide by 3 to obtain ~(3,2,4)^T~.","ordered");
ask("Check by a different route","A three-by-three matrix T has eigenvalues ~3,1,-1~. Find ~\\det(T^{-2})~.",
  d,start(8,1),"1/9","Work with the determinant before taking any inverse.",
  "The product of the eigenvalues is ~-3~, which is non-zero.",
  "The required determinant is ~(-3)^{-2}=1/9~.");

section("Combine a shift and a system",undefined,12,[21,22,24,26],
  "For ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~ the eigenvalues are 3 and 1. A shift ~B-kI~ becomes singular at exactly those values. For each exception, compare the rows of the shifted matrix and the two right sides. A consistent singular system needs the complete family of solutions.",
  ["Two exceptional parameters","Consider ~(B-kI)\\mathbf x=(4,4)^T~. At ~k=1~ both rows give ~x+y=4~, so all solutions are ~(t,4-t)^T~. At ~k=3~ the rows are opposites while the constants are equal and non-zero, so there is no solution. For all other k the vector of ones has scale ~3-k~ and the unique solution is ~\\frac4{3-k}(1,1)^T~."]);
ask("Find the two exceptions","Let ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~. Give in increasing order the real k for which ~B-kI~ has no inverse.",
  e,start(2,0),[1,3],"Compute the determinant of the shifted matrix.",
  "It is ~(2-k)^2-1=(1-k)(3-k)~.",
  "The zero values in order are 1 and 3.","ordered");
ask("Classify equal rows","The equations are ~x+y=5~ and ~x+y=-5~. Which description is correct?",
  e,start(1,1),"No solution","Subtract the equations and compare their constants.",
  "The left sides cancel while the right sides differ by 10.",
  "The resulting contradiction excludes every pair.",["One solution","A line of solutions","No solution"]);
ask("Write a complete family","The equations ~-x+y=6~ and ~x-y=-6~ are imposed together. Put ~x=t~ and write ~y=at+b~. Give a and b.",
  e,start(3,1),[1,6],"Check whether the second equation adds a restriction.",
  "It is minus the first, so t is free.",
  "The first equation gives ~y=t+6~, yielding ~1,6~ for real t.","ordered");
ask("Solve an invertible shift","For ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, solve ~(B-4I)\\mathbf x=(6,6)^T~. Give the two components.",
  e,start(4,0),[-6,-6],"The target is along a known eigenvector.",
  "The direction ~(1,1)^T~ has shifted scale ~3-4=-1~.",
  "Divide the target by ~-1~ to obtain ~(-6,-6)^T~. The other scale is ~-3~, so this is unique.","ordered");
ask("An opposite target","For ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, solve ~(B-2I)\\mathbf x=(5,-5)^T~.",
  e,start(0,1),[-5,5],"Inspect what remains after the shift.",
  "The shifted matrix exchanges the coordinates.",
  "Thus ~y=5~ and ~x=-5~, so the solution is ~(-5,5)^T~.","ordered");
ask("A shift inside a power","The eigenvalues of B are 3 and 1 on ~(1,1)^T~ and ~(1,-1)^T~ respectively. Find the scale of ~(B-4I)^{-2}~ on ~(1,-1)^T~.",
  e,start(2,1),"1/9","Check both shifted values before inverting.",
  "Both ~-1~ and ~-3~ are non-zero. The requested direction has scale ~-3~.",
  "The inverse square contributes ~(-3)^{-2}=1/9~.");
ask("Decide from the target","For ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, find h such that ~(B-3I)\\mathbf x=(7,h)^T~ has infinitely many solutions.",
  e,start(3,0),-7,"Compare the rows of the coefficient matrix.",
  "The second row is minus the first, so consistency requires ~h=-7~.",
  "With this value only one independent equation remains and one variable is free.");

section("Explain why the method works",undefined,7,[28,29,30],
  "Distinguish the requested object from the information given. A singular shift may require checking consistency. An image of one vector can be obtained by decomposition. A low-degree inverse expression is often quickest from a characteristic equation. State the relevant restriction and test the result in the original equation.",
  ["A final comparison","For ~B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, the characteristic equation gives ~B^2=4B-3I~. Therefore ~(B-2I)^2=B^2-4B+4I=I~. The shift ~B-2I~ is its own inverse. This agrees with the coordinate swap obtained by subtracting 2 from the diagonal."]);
ask("Exit · Select a total","A system has coefficient rows ~(1,1,0),(0,1,1),(2,3,1)~ and constants ~3,5,h~ in the same order. Find h for consistency.",
  a,start(3,0),11,"Express the last row using the first two.",
  "The last row is twice the first plus the second.",
  "The constants must satisfy ~h=2(3)+5=11~. The first two rows are independent, so this suffices.");
ask("Exit · Select a direction","Let ~T=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-1\\end{pmatrix}~. Give ~T^2(0,2,1)^T~.",
  c,start(2,1),[8,10,1],"Decompose the input as ~(1,1,0)^T-(1,-1,0)^T+(0,0,1)^T~.",
  "After squaring the scales are 9, 1 and 1.",
  "Combining gives ~(9-1,9+1,1)^T=(8,10,1)^T~.","ordered");
ask("Exit · Check an inverse","Suppose ~B^2=4B-3I~. Give the coefficients of B and I, in that order, in the expression for ~(B-2I)^{-1}~ obtained by squaring the shift.",
  d,start(9,0),[1,-2],"Expand the square of the shift and simplify.",
  "It is ~B^2-4B+4I=I~, so the shift is its own inverse.",
  "Hence the coefficients of ~B-2I~ are 1 and ~-2~.","ordered");

export const fp2MatrixProblemsDeck=assemble(advancedLessons.find(l=>l.id==="fp2MatrixProblems")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"When the determinant vanishes, what further calculation tells you whether there are no solutions or a whole family?",
  objective:"Select and justify a method across linked problems involving simultaneous equations, eigenpairs, powers, inverses and singular shifts.",
  success:"I can resolve exceptional cases, use one result to solve a later part and verify my answer by an independent method.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Let ~H=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}~. Classify ~(H-kI)\\mathbf x=(2,-2)^T~ for every real k and give all solutions. Diagonalise H and find ~H^4(2,0)^T~. Derive its inverse from the characteristic equation.",
  examples,notes:[
    ["Systems","Check row dependencies against the right sides."],
    ["Eigenpairs","Test all components on a non-zero column."],
    ["Powers","Use the original column order for every powered scale."],
    ["Inverse","Isolate a non-zero multiple of I and multiply back."],
    ["Shifts","Resolve every exceptional parameter in the original equations."]
  ]
});
