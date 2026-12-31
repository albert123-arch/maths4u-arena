import {advancedLessons} from "./public-advanced-lessons";
import type {FP2DiagonalPowersModel} from "./public-fp2-powers-by-diagonalisation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2DiagonalPowersModel>();
const a="fp2DiagonalPowersCollapse",b="fp2DiagonalPowersRule",c="fp2DiagonalPowersThird",d="fp2DiagonalPowersShift",e="fp2DiagonalPowersOrbit";
const start=(...v:number[])=>[...v,0];

section("Cancel neighbouring factors",undefined,10,[1,2,4],
  "If ~A=QDQ^{-1}~, write ~A^2=QD(Q^{-1}Q)DQ^{-1}=QD^2Q^{-1}~. For the induction step, assume ~A^k=QD^kQ^{-1}~. Right multiplication by A gives ~A^{k+1}=QD^k(Q^{-1}Q)DQ^{-1}=QD^{k+1}Q^{-1}~. Together with the given case ~n=1~, this proves the formula for positive integers.",
  ["Compare two ways to square","Let ~Q=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(2,-1)~. The inverse of Q has top row ~(1,-1)~ and bottom row ~(0,1)~. Hence ~A=QDQ^{-1}=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~. Using ~D^2=\\operatorname{diag}(4,1)~ gives ~A^2=\\begin{pmatrix}4&-3\\\\0&1\\end{pmatrix}~. Direct multiplication confirms the top right entry ~-6+3=-3~."]);
ask("Locate the cancellation","In ~QD^kQ^{-1}QDQ^{-1}~, which adjacent pair should be replaced by I to prove the next power?",
  a,start(2,0),"~Q^{-1}Q~","Look at the boundary between the two original factors.",
  "The left power ends in ~Q^{-1}~ and the right copy starts with Q.",
  "Their product is I. This leaves the consecutive factors ~D^kD~.",["~DQ^{-1}~","~Q^{-1}Q~","~QD~"]);
ask("Power the diagonal","A diagonalisation uses ~D=\\operatorname{diag}(-2,3)~. Give the diagonal entries of ~D^5~ in order.",
  a,start(3,0),[-32,243],"Take the fifth power of each scale.",
  "The first is ~(-2)^5=-32~.",
  "The second is ~3^5=243~. Both off-diagonal entries remain zero.","ordered");
ask("Count the inverse pairs","In the unshortened product of eight copies of ~QDQ^{-1}~, how many adjacent ~Q^{-1}Q~ pairs are there?",
  a,start(4,1),7,"There is one pair at each internal boundary.",
  "The first copy supplies the first ending inverse. Each later copy begins with Q.",
  "Eight copies have seven boundaries. The outside factors stay in place.");
ask("Compute one entry directly","Given ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, find the top right entry of ~A^3~ by multiplying ~A^2~ by A.",
  a,start(2,1),-9,"Compute the top row of the square first.",
  "The top row of ~A^2~ is ~(4,-3)~.",
  "Its product with ~(-3,-1)^T~ is ~-12+3=-9~.");
ask("A determinant check","A two-by-two matrix has diagonal form ~D=\\operatorname{diag}(-1,2)~. Find ~\\det(A^5)~.",
  a,start(5,0),-32,"Use determinants of the three factors.",
  "The determinants of Q and its inverse cancel. The determinant of D is ~-2~.",
  "Hence ~\\det(A^5)=(-2)^5=-32~.");

section("Obtain a general power",undefined,10,[6,7,9,10],
  "Find the eigenvalues and eigenvectors, form Q and verify ~AQ=QD~. Keep the powers symbolic as you multiply ~QD^nQ^{-1}~. Check the result at ~n=1~. For ~n=0~ use the identity matrix, since zero applications leave every input unchanged.",
  ["Derive an entry formula","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~ the eigenvalues are 2 and ~-1~ with vectors ~(1,0)^T~ and ~(1,1)^T~. Thus ~Q=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~. The top row of ~QD^n~ is ~(2^n,(-1)^n)~. Multiplication by ~Q^{-1}~ gives ~A^n=\\begin{pmatrix}2^n&(-1)^n-2^n\\\\0&(-1)^n\\end{pmatrix}~. At ~n=1~ the upper right entry is ~-3~."]);
ask("Select the correct difference","Suppose ~Q=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(3,-1)~. Which expression is the top right entry of ~QD^nQ^{-1}~ for every positive integer n?",
  b,start(2,0),"~(-1)^n-3^n~","Use the second column of the inverse.",
  "The top row of ~QD^n~ is ~(3^n,(-1)^n)~.",
  "The inverse column is ~(-1,1)^T~, giving ~(-1)^n-3^n~.",["~(-1)^n-3^n~","~3^n-(-1)^n~","~(-4)^n~"]);
ask("Evaluate an even power","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, give the first row of ~A^6~.",
  b,start(4,0),[64,-63],"Use ~2^n~ and ~(-1)^n~ with their difference.",
  "The two scales after six steps are 64 and 1.",
  "The first row is ~(64,1-64)=(64,-63)~.","ordered");
ask("Test the initial case","For invertible Q and ~D=\\operatorname{diag}(-2,-1)~, what is the entry in row one, column two of ~QD^0Q^{-1}~?",
  b,start(0,0),0,"Both diagonal powers equal one.",
  "Since ~D^0=I~, the product is ~QIQ^{-1}=I~.",
  "The entry in row one and column two of I is zero.");
ask("Change the eigenvector","Set ~Q=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~, ~D=\\operatorname{diag}(3,1)~. Find the upper right entry of ~QD^4Q^{-1}~.",
  b,start(3,1),-160,"The second inverse column is ~(-2,1)^T~.",
  "The powered left factor ~QD^4~ has top row ~(81,2)~.",
  "The required entry is ~-2(81)+2=-160~.");
ask("Recover the exponent","The upper right entry of ~A^n~ is ~(-1)^n-2^n~. Find the positive integer n for which that entry equals ~-33~.",
  b,start(1,1),5,"Separate even and odd possibilities.",
  "Even n would require ~2^n=34~, which is impossible for integer n.",
  "Odd n requires ~2^n=32~, giving ~n=5~.");

section("Extend to three dimensions",undefined,11,[11,12,14,15],
  "Use the same product with three columns and three diagonal powers. To find a single entry, multiply just the required row of ~QD^n~ by the relevant column of ~Q^{-1}~. This also works when one eigenvalue is zero and n is positive.",
  ["A difference of two powers","Let ~Q=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(1,-1,2)~. Then ~Q^{-1}=\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\0&0&1\\end{pmatrix}~. For ~T=QDQ^{-1}~, the last column of ~T^n~ is obtained by subtracting column two of ~QD^n~ from column three. The result is ~(2^n-(-1)^n,2^n-(-1)^n,2^n)^T~. At ~n=3~ this gives ~(9,9,8)^T~."]);
ask("Three powered values","The diagonal entries of D are ~-1,2,0~ in order. Give the diagonal of ~D^4~.",
  c,start(2,0),[1,16,0],"Take the fourth power of each diagonal entry.",
  "The first two powers are 1 and 16.",
  "The zero entry remains zero, giving ~1,16,0~.","ordered");
ask("A sparse inverse column","For ~Q=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}~, find column three of ~Q^{-1}~.",
  c,start(3,0),[0,-1,1],"Solve ~Q\\mathbf x=(0,0,1)^T~ by working upwards.",
  "Row three gives ~z=1~ and row two gives ~y=-1~.",
  "Row one gives ~x=0~, so the column is ~(0,-1,1)^T~.","ordered");
ask("One entry from three scales","The first row of ~QD^5~ is ~(1,-1,32)~ and the last column of ~Q^{-1}~ is ~(0,-1,1)^T~. Find the entry in row one, column three of ~QD^5Q^{-1}~.",
  c,start(4,1),33,"Pair the three terms in order.",
  "The scalar product is ~1(0)+(-1)(-1)+32(1)~.",
  "This gives ~0+1+32=33~.");
ask("A whole column","For ~T=Q\\operatorname{diag}(1,-1,2)Q^{-1}~ with ~Q=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}~, give the final column of ~T^4~.",
  c,start(5,0),[15,15,16],"The last column of the inverse is ~(0,-1,1)^T~.",
  "The last two columns of ~QD^4~ are ~(1,1,0)^T~ and ~(16,16,16)^T~.",
  "Subtract the former from the latter to get ~(15,15,16)^T~.","ordered");
ask("A singular power","A three-by-three matrix T has distinct eigenvalues ~1,-1,0~. What is ~\\det(T^{11})~?",
  c,start(2,1),0,"Keep the zero eigenvalue in the product.",
  "One diagonal entry of the eleventh power is ~0^{11}=0~.",
  "The determinant is the product of all three powered values, hence zero.");

section("Shift, then invert when possible",undefined,10,[16,17,19],
  "Since ~I=QIQ^{-1}~, subtracting ~cI~ gives ~A-cI=Q(D-cI)Q^{-1}~. Negative integer powers are allowed precisely when the matrix being powered is invertible. In that case invert each shifted eigenvalue before taking a positive power. For a polynomial ~p~, the same argument gives ~p(A)=Qp(D)Q^{-1}~.",
  ["An inverse square","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, use ~Q=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~. The shifted scales for ~A-I~ are 1 and ~-2~. Both are non-zero. Raising to power ~-2~ gives 1 and ~1/4~. Hence ~(A-I)^{-2}=\\begin{pmatrix}1&-3/4\\\\0&1/4\\end{pmatrix}~. Multiplication by ~(A-I)^2~ returns I."]);
ask("Apply the shift first","A has diagonal entries 2 and ~-1~ in an eigenvector basis. Give the corresponding diagonal entries for ~(A-I)^3~.",
  d,start(2,0),[1,-8],"Subtract one before cubing.",
  "The shifted entries are 1 and ~-2~.",
  "Their cubes are 1 and ~-8~ in that order.","ordered");
ask("Spot a forbidden shift","A is two-by-two with eigenvalues 2 and ~-1~. Which expression is undefined?",
  d,start(3,0),"~(A-2I)^{-1}~","Check the shifts for a zero eigenvalue.",
  "The first two shifts have pairs ~1,-2~ and ~4,1~.",
  "The last has values ~0,-3~, so the matrix has no inverse.",["~(A-I)^{-1}~","~(A+2I)^{-1}~","~(A-2I)^{-1}~"]);
ask("Take a negative power","A has eigenvalues ~3,-2~ in the chosen column order. Give the corresponding diagonal entries for ~A^{-3}~ as fractions.",
  d,start(1,1),["1/27","-1/8"],"Invert both non-zero scales first.",
  "Cubing ~1/3~ gives ~1/27~.",
  "Cubing ~-1/2~ gives ~-1/8~.","ordered");
ask("Recover a row after inversion","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, give the top row of ~(A-I)^{-2}~.",
  d,start(2,1),[1,"-3/4"],"Take the difference of the second and first inverse squares.",
  "The shifted diagonal powers are 1 and ~1/4~ with basis columns ~(1,0)^T,(1,1)^T~.",
  "Multiplying back gives the top row ~(1,1/4-1)=(1,-3/4)~.","ordered");
ask("A polynomial power","The eigenvalues of A are 2 and ~-1~. In the same basis and order give the diagonal of ~(A^2+2A+2I)^2~.",
  d,start(3,1),[100,1],"Evaluate the polynomial before taking the final square.",
  "Substituting 2 gives ~4+4+2=10~. Substituting ~-1~ gives ~1-2+2=1~.",
  "Squaring gives 100 and 1.","ordered");

section("Model repeated updates",undefined,12,[21,22,24,26],
  "If ~\\mathbf x_{n+1}=A\\mathbf x_n~, then ~\\mathbf x_n=QD^nQ^{-1}\\mathbf x_0~. Start on the right. Find the coordinates of the initial vector in the eigenvector basis, raise each scale to the required power, then return to the original coordinates. A growing direction only contributes if its initial coefficient is non-zero.",
  ["A mixture of growth and oscillation","Let ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~ and ~\\mathbf x_0=(3,1)^T~. Write ~\\mathbf x_0=2(1,0)^T+(1,1)^T~. The eigenvalues are 2 and ~-1~ respectively. Hence ~\\mathbf x_n=(2^{n+1}+(-1)^n,(-1)^n)^T~. At step three this is ~(15,-1)^T~. Starting at ~(1,1)^T~ instead removes the growth term entirely."]);
ask("Resolve an initial vector","Write ~(7,2)^T=a(1,0)^T+b(1,1)^T~. Give a and b in order.",
  e,start(1,0),[5,2],"Compare the lower entries first.",
  "They give ~b=2~.",
  "The upper entries give ~a+2=7~, hence ~a=5~.","ordered");
ask("Two updates","Let ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~. Find ~A^2(7,2)^T~.",
  e,start(2,0),[22,2],"Separate the initial vector into eigenvectors.",
  "The initial coefficients are 5 and 2. After two steps they are ~5(4)=20~ and ~2(1)=2~.",
  "Reconstruct ~20(1,0)^T+2(1,1)^T=(22,2)^T~.","ordered");
ask("A bounded start","Let ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~. Find ~A^{101}(1,1)^T~.",
  e,start(4,1),[-1,-1],"Test the input itself as an eigenvector.",
  "One application gives ~(-1,-1)^T~, so the eigenvalue is ~-1~.",
  "An odd number of applications reverses the vector, giving ~(-1,-1)^T~.","ordered");
ask("Remove the growing term","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, find t so the sequence ~A^n(t,4)^T~ stays bounded as n increases.",
  e,start(3,0),4,"Which part of the initial vector is multiplied by ~2^n~?",
  "Decompose the input as ~(t-4)(1,0)^T+4(1,1)^T~.",
  "The second term alternates. The growing first coefficient must vanish, so ~t=4~.");
ask("Find a step number","In the sequence ~\\mathbf x_n=(2^{n+1}+(-1)^n,(-1)^n)^T~, at which non-negative integer step is ~\\mathbf x_n=(33,1)^T~?",
  e,start(6,0),4,"Use the lower coordinate to determine parity.",
  "We need an even n. Then ~2^{n+1}=32~.",
  "Thus ~n+1=5~ and ~n=4~, which is even.");
ask("Run one update backwards","With ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, one update produces ~(11,-1)^T~. Find the previous vector.",
  e,start(2,1),[7,1],"Solve the triangular system for the previous state.",
  "The second row gives ~-y=-1~, so ~y=1~.",
  "Then ~2x-3=11~ gives ~x=7~, so the input was ~(7,1)^T~.","ordered");
ask("Compare two runs","Under ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, two initial columns differ by ~(3,0)^T~. Give the difference in the same order after five applications.",
  e,start(5,0),[96,0],"The update is linear, so it acts on the difference.",
  "The given difference has eigenvalue 2.",
  "Five steps multiply it by 32, giving ~(96,0)^T~.","ordered");

section("Check the formula and its domain",undefined,7,[28,29,30],
  "Test a proposed expression at zero and one when applicable. Check ~A^{n+1}=A^n A~ for a proof valid at all non-negative integer steps. For any inverse step establish invertibility of the exact factor being inverted.",
  ["A second triangular family","Let ~B=\\begin{pmatrix}3&2\\\\0&1\\end{pmatrix}~. Its columns of eigenvectors can be ~(1,0)^T,(-1,1)^T~ with scales 3 and 1. Thus the top row of ~B^n~ is ~(3^n,3^n-1)~ and the bottom row is ~(0,1)~. At zero this gives I. Multiplication by B sends the upper right entry to ~2(3^n)+(3^n-1)=3^{n+1}-1~, verifying the next step."]);
ask("Exit · Read the formula","For ~B=\\begin{pmatrix}3&2\\\\0&1\\end{pmatrix}~, find the upper right entry of ~B^5~.",
  b,start(3,0),242,"Use the eigenvectors ~(1,0)^T~ and ~(-1,1)^T~.",
  "The powered scales are ~3^5~ and 1. The upper right entry is their difference.",
  "Hence the entry is ~243-1=242~.");
ask("Exit · Invert a polynomial","A has eigenvalues 2 and ~-1~ in the chosen order. Give the diagonal entries of ~(A^2+I)^{-1}~ in that basis.",
  d,start(2,0),["1/5","1/2"],"Square, add one and then invert.",
  "The diagonal entries before inversion are 5 and 2. Both are non-zero.",
  "The reciprocals are ~1/5~ and ~1/2~ in order.","ordered");
ask("Exit · Apply the power","For ~A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix}~, find ~A^4(3,1)^T~.",
  e,start(4,0),[33,1],"Use the two eigenvector coefficients 2 and 1.",
  "After four steps they become 32 and 1.",
  "Return to the original coordinates to obtain ~(33,1)^T~.","ordered");

export const fp2DiagonalPowersDeck=assemble(advancedLessons.find(l=>l.id==="fp2DiagonalPowers")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"How could you predict the hundredth update of a two-component system using only two scalar powers?",
  objective:"Derive general and inverse powers by diagonalisation and use them to predict repeated transformations.",
  success:"I can find an entry or a transformed vector efficiently and identify which shifted matrices can be inverted.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Diagonalise ~C=\\begin{pmatrix}3&-2\\\\0&1\\end{pmatrix}~. Derive a formula for every integer power of C and justify the negative cases. Compute ~C^{-2}(10,1)^T~ and check by applying ~C^2~.",
  examples,notes:[
    ["Cancellation","Keep the order in ~QD^nQ^{-1}~."],
    ["Zero","The zeroth power of a square matrix is I."],
    ["Shift","Subtract the shift before applying the exponent."],
    ["Inverse","Test every shifted scale for zero."],
    ["Iteration","Transform the initial column into eigenvector coordinates first."]
  ]
});
