import {advancedLessons} from "./public-advanced-lessons";
import type {FP2SpatialEigenvectorsModel} from "./public-fp2-three-by-three-eigenvectors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2SpatialEigenvectorsModel>();
const a="fp2SpatialEigenvectorsTriangular",b="fp2SpatialEigenvectorsBlock",c="fp2SpatialEigenvectorsCubic",d="fp2SpatialEigenvectorsSymmetric",e="fp2SpatialEigenvectorsKernel";
const start=(...v:number[])=>[...v,0];

section("Use the triangular structure",undefined,10,[1,2,4],
  "Solve ~\\det(A-\\lambda I)=0~ first. For a triangular matrix this determinant is the product of the three diagonal differences. For each root, solve ~(A-\\lambda I)\\mathbf v=\\mathbf0~. Keep one component free and choose it non-zero only after finding the constraints.",
  ["Start at the bottom","For ~A=\\begin{pmatrix}1&1&0\\\\0&2&1\\\\0&0&3\\end{pmatrix}~ the eigenvalues are 1, 2 and 3. At 2 the last row gives ~z=0~ and the first gives ~y=x~. Thus ~(1,1,0)^T~ works. At 3, row two gives ~z=y~ and row one gives ~y=2x~, so take ~(1,2,2)^T~. At 1 solve upwards to obtain ~(1,0,0)^T~."]);
ask("Read the diagonal","Give the eigenvalues of ~\\begin{pmatrix}4&1&3\\\\0&-2&5\\\\0&0&1\\end{pmatrix}~ in increasing order.",
  a,start(2,2,0),[-2,1,4],"Look for triangular form before expanding.",
  "The characteristic determinant is ~(4-\\lambda)(-2-\\lambda)(1-\\lambda)~.",
  "Sorting its roots gives ~-2,1,4~.","ordered");
ask("A sign in the cubic","What is the leading coefficient of ~\\det(A-\\lambda I)~ as a polynomial in ~\\lambda~ for a three-by-three matrix?",
  a,start(1,1,0),-1,"Only the diagonal product has degree three.",
  "Its leading term is ~(-\\lambda)^3=-\\lambda^3~.",
  "The coefficient is ~-1~. Reversing the subtraction reverses the sign of the cubic but preserves its roots.");
ask("A forced zero","For ~A=\\begin{pmatrix}1&1&0\\\\0&2&1\\\\0&0&3\\end{pmatrix}~ and eigenvalue 2, what must the third component of any eigenvector be?",
  a,start(4,2,1),0,"Read the third row of the shifted system.",
  "We have ~3z=2z~.",
  "Hence ~z=0~. Choosing z as a non-zero free variable would fail.");
ask("Complete the vector","For ~A=\\begin{pmatrix}1&1&0\\\\0&2&1\\\\0&0&3\\end{pmatrix}~ find the eigenvector for 3 with first component ~-2~.",
  a,start(8,3,0),[-2,-4,-4],"Use the first two rows of ~A\\mathbf v=3\\mathbf v~.",
  "Row one requires ~y=2x=-4~ and row two requires ~z=y=-4~.",
  "The vector ~(-2,-4,-4)^T~ has image ~(-6,-12,-12)^T~.","ordered");
ask("A lower triangular system","For ~A=\\begin{pmatrix}2&0&0\\\\1&3&0\\\\0&2&4\\end{pmatrix}~, give the eigenvector for 2 with first component 1.",
  a,start(3,1,1),[1,-1,1],"Solve from row two downwards.",
  "From ~1+3y=2y~ get ~y=-1~. Then ~2y+4z=2z~ gives ~z=1~.",
  "Multiplication gives ~(2,-2,2)^T~, confirming the vector.","ordered");

section("Separate a block",undefined,10,[6,7,9,10],
  "An isolated row and column can supply a linear factor and leave a two-by-two determinant. For a root from the small block, check what the isolated row forces. For the isolated eigenvalue the small block may instead force both horizontal components to zero.",
  ["Two horizontal directions and a vertical one","Let ~B=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-2\\end{pmatrix}~. The determinant of ~B-\\lambda I~ is ~(-2-\\lambda)((2-\\lambda)^2-1)~. At ~-2~ take ~(0,0,1)^T~. At 1 and 3 the last row forces ~z=0~. The first row gives ~y=-x~ and ~y=x~ respectively, producing ~(1,-1,0)^T~ and ~(1,1,0)^T~."]);
ask("Read the isolated eigenpair","For ~B=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-2\\end{pmatrix}~, what is the eigenvalue for ~(0,0,4)^T~?",
  b,start(1,1,0),-2,"Only column three contributes.",
  "Multiplication gives ~(0,0,-8)^T~.",
  "This is ~-2~ times the supplied vector.");
ask("Expand along the sparse row","A characteristic determinant factors as ~(5-\\lambda)((3-\\lambda)(1-\\lambda)-3)~. Give the eigenvalues in increasing order.",
  b,start(4,2,0),[0,4,5],"Simplify the quadratic first.",
  "The bracket is ~\\lambda^2-4\\lambda=\\lambda(\\lambda-4)~.",
  "The three roots are 0, 4 and 5.","ordered");
ask("Fix a horizontal component","For ~B=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-2\\end{pmatrix}~, find an eigenvector for 3 with second component 2.",
  b,start(7,3,0),[2,2,0],"The last row forces the altitude.",
  "Since ~-2z=3z~, we have ~z=0~. The first row gives ~2x+2=3x~.",
  "Thus ~x=2~ and the second equation ~x+4=6~ checks.","ordered");
ask("Test a mixed vector","Let ~B=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&-2\\end{pmatrix}~. Find the last component of ~B\\mathbf v-\\mathbf v~ for ~\\mathbf v=(1,-1,1)^T~.",
  b,start(9,2,1),-3,"The trial scale is 1.",
  "Row three of the product gives ~-2~.",
  "Subtract the input component 1 to obtain ~-3~. The first two rows alone would have accepted the pair.");
ask("A block away from the corner","Give the eigenvalues of ~\\begin{pmatrix}2&0&1\\\\0&-3&0\\\\1&0&2\\end{pmatrix}~ in increasing order.",
  b,start(2,3,1),[-3,1,3],"Expand along row two.",
  "The determinant is ~(-3-\\lambda)((2-\\lambda)^2-1)~.",
  "The roots are ~-3,1,3~. The isolated direction is now the y axis.","ordered");

section("Factor a cubic and return to the rows",undefined,11,[11,12,14,15],
  "For convenience take ~p(t)=\\det(tI-A)~, which has leading coefficient 1. A known root gives a linear factor. Divide, solve the quadratic and use each root in the original matrix equation. The characteristic equation alone gives no vector.",
  ["Use the first two rows","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-6&-1&4\\end{pmatrix}~, ~p(t)=t(t(t-4)+1)+6=t^3-4t^2+t+6~. Testing ~t=-1~ gives zero. Division by ~t+1~ leaves ~(t-2)(t-3)~. Rows one and two give ~y=tx,z=t^2x~. Take ~x=1~. Row three now requires ~-6-t+4t^2=t^3~, exactly the cubic."]);
ask("Find the quadratic quotient","Divide ~t^3-4t^2+t+6~ by ~t+1~. Give the coefficients of the monic quotient in descending order, including the leading coefficient.",
  c,start(2,1,0),[1,-5,6],"Use synthetic division at ~-1~.",
  "Bring down 1, then obtain ~-4-1=-5~ and ~1+5=6~.",
  "The remainder is ~6-6=0~, yielding ~t^2-5t+6~.","ordered");
ask("A complete root list","Give the increasing eigenvalues of a matrix with ~\\det(tI-A)=(t+1)(t^2-5t+6)~.",
  c,start(4,2,0),[-1,2,3],"Factor the quadratic.",
  "The factors are ~t+1,t-2,t-3~.",
  "The three roots are ~-1,2,3~ and are distinct.","ordered");
ask("Rebuild the eigenvector","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-6&-1&4\\end{pmatrix}~, find the eigenvector for 2 with first component 1.",
  c,start(1,2,0),[1,2,4],"Use the two shift rows in succession.",
  "They force ~y=2~ and ~z=2y=4~.",
  "The last row gives ~-6-2+16=8~, which equals ~2z~.","ordered");
ask("Verify the last equation","For the matrix with last row ~(-6,-1,4)~, find the last component of the image of ~(1,3,9)^T~.",
  c,start(7,3,0),27,"Take the row times the column.",
  "The contribution is ~-6-3+4(9)~.",
  "It equals ~27=3(9)~, as the third row requires for eigenvalue 3.");
ask("A negative root and its square","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-6&-1&4\\end{pmatrix}~, suppose ~\\lambda=-1~ and ~x=2~. Give y and z.",
  c,start(3,1,1),[-2,2],"Square the eigenvalue before using it for z.",
  "We obtain ~y=-x=-2~ and ~z=-y=2~.",
  "The last product is ~-12+2+8=-2~, agreeing with ~-z~.","ordered");

section("Use the structure of a dense matrix",undefined,10,[16,17,19],
  "Equal row sums give an immediate eigenvector with all components 1. Look for a second direction by comparing rows. For the remaining eigenvalue, use a factor or the trace and verify a vector explicitly.",
  ["A dense symmetric matrix","Let ~D=\\begin{pmatrix}2&1&2\\\\1&2&2\\\\2&2&1\\end{pmatrix}~. Row sums give eigenvalue 5 with ~(1,1,1)^T~. Direct multiplication gives ~D(1,-1,0)^T=(1,-1,0)^T~. The trace is 5, so the remaining root is ~5-5-1=-1~. The vector ~(1,1,-2)^T~ maps to ~(-1,-1,2)^T~, verifying the third pair."]);
ask("A fast eigenvalue","All three rows of a matrix sum to ~-4~. What eigenvalue belongs to ~(1,1,1)^T~?",
  d,start(2,3,0),-4,"Multiply by the column of ones.",
  "Each output component is its row sum, namely ~-4~.",
  "The image is ~-4(1,1,1)^T~, giving scale ~-4~.");
ask("Use a column difference","Let ~D=\\begin{pmatrix}2&1&2\\\\1&2&2\\\\2&2&1\\end{pmatrix}~. Find the eigenvalue belonging to ~(1,-1,0)^T~.",
  d,start(5,2,0),1,"Subtract column two from column one.",
  "Their difference is ~(1,-1,0)^T~.",
  "This equals the input, giving scale 1.");
ask("Use the trace","A three-by-three matrix has trace 5 and two of its distinct eigenvalues are 1 and 5. What is the third?",
  d,start(7,1,0),-1,"The sum of all three roots is the trace.",
  "The missing value is ~5-(1+5)~.",
  "It equals ~-1~, so the three values are distinct.");
ask("Solve the shifted equations","For ~D=\\begin{pmatrix}2&1&2\\\\1&2&2\\\\2&2&1\\end{pmatrix}~ and eigenvalue ~-1~, find the eigenvector with first component 2.",
  d,start(3,1,1),[2,2,-4],"Subtract the first two equations of ~(D+I)\\mathbf v=\\mathbf0~.",
  "The difference gives ~2x-2y=0~, so ~y=2~. The third equation then gives ~2x+2y+2z=0~.",
  "Thus ~z=-4~ and the image is ~(-2,-2,4)^T~.","ordered");
ask("Use two independent rows","The first two rows of ~D+I~ are ~(3,1,2)~ and ~(1,3,2)~. Find their vector product in this order.",
  d,start(8,2,1),[-4,-4,8],"A vector perpendicular to both rows solves the first two homogeneous equations.",
  "Compute the components ~2-6~, ~2-6~ and ~9-1~.",
  "The result is ~(-4,-4,8)~, a non-zero multiple of ~(1,1,-2)~. Always check the last row too.","ordered");

section("Verify the complete set",undefined,12,[21,22,24,26],
  "Check a proposed triple of eigenpairs using multiplication. Check the sum and product of the eigenvalues against the trace and determinant. If zero is a root, find a non-zero vector in the kernel by solving ~A\\mathbf v=\\mathbf0~.",
  ["A singular example","For ~E=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\0&0&3\\end{pmatrix}~, the roots are 0, 2 and 3. The vectors ~(1,-1,0)^T,(1,1,0)^T,(0,0,1)^T~ give images ~\\mathbf0,(2,2,0)^T,(0,0,3)^T~. The root sum is 5 and the product is 0, matching the trace and determinant."]);
ask("Detect a zero root","A real three-by-three matrix has eigenvalues ~-3,0,4~. Find its determinant.",
  e,start(1,1,0),0,"Use the product of the eigenvalues.",
  "The product is ~(-3)(0)(4)~.",
  "The determinant is zero even though two eigenvalues are non-zero.");
ask("Fix a kernel representative","For ~E=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\0&0&3\\end{pmatrix}~, find an eigenvector for zero whose first component is 3.",
  e,start(5,1,0),[3,-3,0],"Solve both independent equations in the kernel.",
  "The conditions are ~x+y=0~ and ~3z=0~.",
  "They give ~(3,-3,0)^T~, a non-zero vector mapped to zero.","ordered");
ask("Reject the input","A learner chooses ~\\mathbf v=\\mathbf0~ to verify a claimed eigenvalue 6 of a three-by-three matrix. What has been established?",
  e,start(3,3,1),"Nothing about whether six is an eigenvalue","Consider the product of any matrix with the zero column.",
  "The equality ~A\\mathbf0=6\\mathbf0~ holds for every A.",
  "A non-zero vector is essential, so the calculation does not test the claim.",["Six is an eigenvalue","Nothing about whether six is an eigenvalue","The matrix is singular"]);
ask("A determinant check","The determinant is ~-30~ and two eigenvalues are ~-2~ and 3. Find the third.",
  e,start(7,2,0),5,"The product of all three equals the determinant.",
  "Writing the unknown as t gives ~(-2)(3)t=-30~.",
  "Divide by ~-6~ to get 5.");
ask("Test a proposed list","A matrix has trace 6 and determinant zero. Which proposed list could be its three distinct real eigenvalues?",
  e,start(2,3,0),"~0,2,4~","Test both sum and product.",
  "The second list has non-zero product. The last has sum 5.",
  "The first has sum 6 and product 0. A diagonal matrix with those entries provides an example.",["~0,2,4~","~1,2,3~","~-1,0,6~"]);
ask("Do not force a coordinate","For ~E=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\0&0&3\\end{pmatrix}~, what first component is forced for every eigenvector belonging to 3?",
  e,start(4,2,1),0,"Compare ~x+y=3x~ and ~x+y=3y~.",
  "The two equations give ~x=y~, then ~2x=3x~.",
  "Hence ~x=0~ and y is also zero. Choose z non-zero.");
ask("Recover a missing entry","The matrix ~\\begin{pmatrix}1&p&0\\\\1&1&0\\\\0&0&3\\end{pmatrix}~ has eigenvector ~(2,-2,0)^T~ for zero. Find p.",
  e,start(6,1,0),1,"Its first image coordinate must vanish.",
  "The first row gives ~2-2p=0~.",
  "Solving gives ~p=1~. The other two rows already give zero.");

section("Present the answer as pairs",undefined,7,[28,29,30],
  "State the characteristic equation, account for all its roots and solve the homogeneous system for each. If using a vector product, choose independent rows and verify the remaining equation. A zero vector product can indicate a poor choice of rows.",
  ["A quick reconstruction","For ~F=\\begin{pmatrix}4&1&0\\\\0&2&0\\\\0&0&-1\\end{pmatrix}~, the roots are ~4,2,-1~. Corresponding vectors are ~(1,0,0)^T,(1,-2,0)^T,(0,0,1)^T~. Their images are ~(4,0,0)^T,(2,-4,0)^T,(0,0,-1)^T~, so each scale is correct."]);
ask("Exit · Fill the missing coordinate","For ~F=\\begin{pmatrix}4&1&0\\\\0&2&0\\\\0&0&-1\\end{pmatrix}~, a vector for eigenvalue 2 has first component 3. Give the remaining two components.",
  a,start(2,2,0),[-6,0],"Start with the third and first rows.",
  "The last equation gives ~-z=2z~, so ~z=0~.",
  "Then ~4(3)+y=2(3)~ gives ~y=-6~.","ordered");
ask("Exit · Recover the determinant","A three-by-three matrix has characteristic polynomial ~\\det(tI-A)=t^3-4t^2+t+6~. Find ~\\det A~.",
  c,start(6,3,0),-6,"Set t to zero and remember the dimension.",
  "The constant is ~\\det(-A)=6~.",
  "In dimension three this equals ~-\\det A~, so ~\\det A=-6~.");
ask("Exit · Match a row-sum vector","For ~D=\\begin{pmatrix}2&1&2\\\\1&2&2\\\\2&2&1\\end{pmatrix}~, give the image of ~(2,2,2)^T~.",
  d,start(3,3,1),[10,10,10],"Start with the vector of ones.",
  "Each row sums to 5, so the vector of ones has image ~(5,5,5)^T~.",
  "Doubling gives ~(10,10,10)^T~.","ordered");

export const fp2SpatialEigenvectorsDeck=assemble(advancedLessons.find(l=>l.id==="fp2SpatialEigenvectors")!,groups,cards,{model:a,seed:start(2,2,0)},{
  hook:"When does a component have to be zero before you have even chosen a scale for the eigenvector?",
  objective:"Factor three-by-three characteristic polynomials and recover a verified eigenvector for each distinct real eigenvalue.",
  success:"I can exploit sparse rows or row sums, keep a suitable component free and check all three eigenpairs.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Find all eigenvalues of ~\\begin{pmatrix}3&1&0\\\\1&3&0\\\\0&0&-1\\end{pmatrix}~. Give one vector for each. Check the determinant in two ways.",
  examples,notes:[
    ["Choice","Expand along a sparse row when possible."],
    ["Sign","For three dimensions, ~\\det(tI-A)~ has constant ~-\\det A~."],
    ["Freedom","Confirm a component can be non-zero before giving it a value."],
    ["Vector product","Cross independent rows of the shifted matrix, then check all rows."],
    ["Certification","Verify each image, then check the trace and determinant."]
  ]
});
