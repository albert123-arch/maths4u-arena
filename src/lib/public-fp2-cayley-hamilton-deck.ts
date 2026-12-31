import {advancedLessons} from "./public-advanced-lessons";
import type {FP2CayleyHamiltonModel} from "./public-fp2-cayley-hamilton-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2CayleyHamiltonModel>();
const a="fp2CayleyHamiltonIdentity",b="fp2CayleyHamiltonReduce",c="fp2CayleyHamiltonReciprocal",d="fp2CayleyHamiltonCubic",e="fp2CayleyHamiltonLast";
const start=(...v:number[])=>[...v,0];

section("Turn a scalar polynomial into a matrix identity",undefined,10,[1,2,4],
  "First expand the scalar polynomial ~p(t)=\\det(tI-A)~. The Cayley–Hamilton theorem states that ~p(A)=O~, where O is the zero matrix. Replace each constant by that multiple of I. In two dimensions ~p(t)=t^2-(\\operatorname{tr}A)t+\\det A~, so the trace and determinant give a quick check on the signs.",
  ["Where does the constant go?","Let ~A=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}~. Expansion gives ~p(t)=(t-1)t-2=t^2-t-2~. Hence ~A^2-A-2I=O~. Check that ~A^2=\\begin{pmatrix}3&2\\\\1&2\\end{pmatrix}=A+2I~. Only the diagonal entries change when adding ~2I~."]);
ask("Identify the coefficients","For ~M=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}~ write ~\\det(tI-M)=t^2+bt+c~. Give b and c in order.",
  a,start(2,0),[-7,10],"Expand the diagonal product, then subtract the off-diagonal product.",
  "The expression is ~(t-4)(t-3)-2~.",
  "Expansion gives ~t^2-7t+10~, so the two coefficients are ~-7,10~.","ordered");
ask("Translate a constant","A matrix has characteristic polynomial ~t^2-5t+4~. Which identity follows from Cayley–Hamilton?",
  a,start(1,0),"~A^2=5A-4I~","Begin with all terms on one side.",
  "The polynomial gives ~A^2-5A+4I=O~.",
  "Rearrangement gives ~A^2=5A-4I~.",["~A^2=5A+4I~","~A^2=5I-4A~","~A^2=5A-4I~"]);
ask("An off-diagonal entry","The identity ~A^2=A+2I~ holds for ~A=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}~. Find the lower left entry of ~A^2~.",
  a,start(3,1),1,"Look at the lower left entry of I.",
  "The lower left entries of A and ~2I~ are 1 and 0.",
  "Their sum is 1. Adding 2 to every entry would give the wrong value.");
ask("Find a missing coefficient","A two-by-two matrix has trace 3 and determinant ~-4~. Write ~A^2=3A+kI~. Find k.",
  a,start(4,0),4,"The constant term of the monic characteristic polynomial is the determinant.",
  "The characteristic identity is ~A^2-3A-4I=O~.",
  "Moving the final two terms gives ~A^2=3A+4I~, so ~k=4~.");
ask("Test a proposed rule","Suppose ~M^2-7M+10I=O~ and ~m_{11}=4~. Find the top left entry of ~M^2~.",
  a,start(1,1),18,"Isolate the square before taking its entry.",
  "The square equals ~7M-10I~.",
  "The required entry is ~7(4)-10=18~.");

section("Reduce successive powers",undefined,10,[6,7,9,10],
  "When ~A^2=A+2I~, every positive power can be written in the form ~aA+bI~. Multiplying by A gives ~aA^2+bA=(a+b)A+2aI~. Use the old pair for both calculations. The same idea works with a different quadratic identity if you change the recurrence.",
  ["A fourth power with two numbers","From ~A^2=A+2I~, obtain ~A^3=A^2+2A=3A+2I~. Then ~A^4=3A^2+2A=5A+6I~. As a check, squaring ~A+2I~ gives ~A^2+4A+4I~, again ~5A+6I~."]);
ask("Reduce a cube","Given ~A^2=A+2I~, reduce ~A^3~ to ~aA+bI~. Give the coefficients obtained in order.",
  b,start(3,0),[3,2],"Multiply the square identity by A.",
  "This gives ~A^3=A^2+2A~.",
  "Replacing ~A^2~ gives ~A+2I+2A=3A+2I~.","ordered");
ask("Change the recurrence","Given ~M^2=M+I~, reduce ~M^5~ to ~aM+bI~. Give a and b in order.",
  b,start(4,1),[5,3],"The pair now updates by ~(a,b)\\mapsto(a+b,a)~.",
  "Starting from ~M^2=M+I~, the next two powers are ~2M+I~ and ~3M+2I~.",
  "One more multiplication gives ~5M+3I~.","ordered");
ask("Extract a high entry","For ~A=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}~ with ~A^2=A+2I~, find the top right entry of ~A^5~.",
  b,start(5,0),22,"Start from the fourth power ~5A+6I~.",
  "Multiplication gives ~A^5=5A^2+6A=11A+10I~.",
  "The upper right entry is ~11(2)+10(0)=22~.");
ask("A negative coefficient","For ~M^2=5M-6I~, reduce ~M^3~ to ~aM+bI~. Give the pair in order.",
  b,start(2,0),[19,-30],"Multiply by M, then eliminate its square.",
  "We have ~M^3=5M^2-6M~.",
  "Substitution gives ~5(5M-6I)-6M=19M-30I~.","ordered");
ask("Reduce a polynomial","Under the rule ~A^2=A+2I~, reduce ~A^4-2A^3+I~ to ~aA+bI~. Give a and b.",
  b,start(6,0),[-1,3],"Reduce both powers separately before combining.",
  "Use ~A^4=5A+6I~ and ~A^3=3A+2I~.",
  "The coefficients are ~5-6=-1~ and ~6-4+1=3~.","ordered");

section("Derive the inverse from a quadratic",undefined,11,[11,12,14,15],
  "For ~p(t)=t^2+bt+c~ with ~c\\ne0~, ~A(A+bI)=-cI~. Dividing this product by ~-c~ gives I, so ~A^{-1}=-(A+bI)/c~. If c is zero, the determinant is zero and an inverse does not exist. Derive the expression from the identity to control the signs.",
  ["Recover an inverse without cofactors","For ~A=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}~, ~A^2=A+2I~ implies ~A(A-I)=2I~. Therefore ~A^{-1}=\\frac12(A-I)=\\begin{pmatrix}0&1\\\\1/2&-1/2\\end{pmatrix}~. Multiplying the first row of A by the two columns gives 1 and 0, and the second row gives 0 and 1."]);
ask("Divide by the constant","Given the characteristic polynomial ~t^2-t-2~, write ~A^{-1}=aA+bI~ using the characteristic identity. Give a and b.",
  c,start(1,0),["1/2","-1/2"],"Factor A out of the first two terms.",
  "The identity becomes ~A(A-I)=2I~.",
  "Divide by 2. The required pair is ~1/2,-1/2~.","ordered");
ask("Reverse a sign","The characteristic polynomial of M is ~t^2-7t+10~. Use the identity to express ~M^{-1}=aM+bI~. Give a and b.",
  c,start(3,0),["-1/10","7/10"],"Move the constant term and factor the remaining terms.",
  "From ~M(M-7I)=-10I~, divide by ~-10~.",
  "This gives ~M^{-1}=-M/10+7I/10~.","ordered");
ask("Apply the inverse","For ~A=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}~ use ~A^{-1}=(A-I)/2~ to solve ~A\\mathbf x=(8,2)^T~. Give the components of ~\\mathbf x~.",
  c,start(4,1),[2,3],"Apply A to the right side, then subtract the right side.",
  "We get ~A(8,2)^T=(12,8)^T~. Subtraction gives ~(4,6)^T~.",
  "Divide by 2 to obtain ~(2,3)^T~. Its image is ~(8,2)^T~.","ordered");
ask("A tempting cancellation","A two-by-two matrix has characteristic polynomial ~t^2-6t~. Why is it invalid to cancel A from ~A(A-6I)=O~?",
  c,start(2,0),"The matrix A is singular","Inspect the constant coefficient.",
  "The determinant is zero, so A has no inverse.",
  "Multiplication by an inverse cannot justify the cancellation. For example ~A=\\operatorname{diag}(0,6)~ satisfies the identity but differs from ~6I~.",["The two factors do not commute","The matrix A is singular","A has no characteristic equation"]);
ask("Recover a trace","The two-by-two M has trace 7 and satisfies ~M^{-1}=(7I-M)/10~. Find ~\\operatorname{tr}(M^{-1})~.",
  c,start(4,0),"7/10","Use linearity and the trace of the identity.",
  "The numerator has trace ~7(2)-7=7~.",
  "Divide by 10 to get ~7/10~.");

section("Reduce a cubic relation",undefined,10,[16,17,19],
  "With a three-by-three matrix C, the expanded characteristic equation can replace the cube by a combination of ~C^2,C,I~. To get the next power multiply the whole expression by C and reduce its cube again. Keep a separate coefficient for each of the three terms, including zeros.",
  ["Reduce a fourth power","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-2&1&2\\end{pmatrix}~, expanding ~\\det(tI-C)~ along the first row gives ~t(t^2-2t-1)+2~. Thus ~C^3=2C^2+C-2I~. Multiply by C to get ~C^4=2C^3+C^2-2C~. Substitution gives ~C^4=5C^2-4I~. The coefficient of C vanishes."]);
ask("Read the cubic","A matrix C has monic characteristic polynomial ~t^3-2t^2-t+2~. Give the coefficients of ~C^2,C,I~ in the expression for ~C^3~.",
  d,start(3,0),[2,1,-2],"Move all terms except the cube to the other side.",
  "The identity is ~C^3-2C^2-C+2I=O~.",
  "Isolate ~C^3=2C^2+C-2I~, giving ~2,1,-2~.","ordered");
ask("A disappearing term","If ~C^3=2C^2+C-2I~, reduce ~C^4~ using that rule. Give all three coefficients of ~C^2,C,I~ in order.",
  d,start(4,0),[5,0,-4],"Multiply by C and reduce the new cube.",
  "We get ~2(2C^2+C-2I)+C^2-2C~.",
  "Collecting terms gives ~5C^2+0C-4I~.","ordered");
ask("One further step","Given ~C^3=2C^2+C-2I~ and ~C^4=5C^2-4I~, reduce ~C^5~. Give the coefficients of ~C^2,C,I~.",
  d,start(5,1),[10,1,-10],"Begin with ~5C^3-4C~.",
  "Substituting for the cube gives ~5(2C^2+C-2I)-4C~.",
  "The result is ~10C^2+C-10I~.","ordered");
ask("Use a sparse row","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-2&1&2\\end{pmatrix}~ and ~C^4=5C^2-4I~, give the first row of ~C^4~.",
  d,start(6,0),[-4,0,5],"The top row of C selects the next row in multiplication.",
  "The first row of ~C^2~ is ~(0,0,1)~.",
  "Multiply by 5 and subtract ~4(1,0,0)~ to get ~(-4,0,5)~.","ordered");
ask("Take a difference","Use ~C^3=2C^2+C-2I~ and ~C^4=5C^2-4I~ to reduce ~C^4-C^3~. Give the coefficients of ~C^2,C,I~.",
  d,start(4,1),[3,-1,-2],"Subtract like terms, including their signs.",
  "The coefficient of the square is ~5-2=3~.",
  "The remaining coefficients are ~0-1=-1~ and ~-4-(-2)=-2~.","ordered");

section("Find a three-by-three inverse",undefined,12,[21,22,24,26],
  "Write the cubic characteristic identity as ~C(C^2+bC+cI)=-dI~. A non-zero d permits division by ~-d~. The resulting inverse contains no power above the square. Multiply back to check the sign of the constant and the divisor.",
  ["A full inverse from a square","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-2&1&2\\end{pmatrix}~, ~C(C^2-2C-I)=-2I~. The rows of ~C^2~ are ~(0,0,1),(-2,1,2),(-4,0,5)~. Therefore ~C^{-1}=(2C+I-C^2)/2=\\begin{pmatrix}1/2&1&-1/2\\\\1&0&0\\\\0&1&0\\end{pmatrix}~. Its product with C in either order is I."]);
ask("Build the inverse","A matrix has characteristic polynomial ~t^3-2t^2-t+2~. Write its inverse as ~aC^2+bC+cI~, where C denotes the matrix. Give the three coefficients obtained from the identity.",
  e,start(1,0),["-1/2",1,"1/2"],"Factor C after moving ~2I~ to the right.",
  "From ~C(C^2-2C-I)=-2I~, divide the second factor by ~-2~.",
  "This gives ~-C^2/2+C+I/2~, with coefficients ~-1/2,1,1/2~.","ordered");
ask("A second cubic","The characteristic polynomial is ~t^3-6t^2+11t-6~. Give the coefficients of ~C^2,C,I~ in the inverse formula obtained from this polynomial.",
  e,start(3,1),["1/6",-1,"11/6"],"The three non-constant terms give a multiple of I.",
  "The identity gives ~C(C^2-6C+11I)=6I~.",
  "Dividing by 6 gives ~C^{-1}=C^2/6-C+11I/6~.","ordered");
ask("A sign in dimension three","With ~p(t)=\\det(tI-C)=t^3-2t^2-t+2~ for a three-by-three C, what is ~\\det C~?",
  e,start(5,0),-2,"Compare the constant with the determinant at zero.",
  "The constant is ~p(0)=\\det(-C)=2~.",
  "Negating all three rows changes the sign, giving ~\\det C=-2~.");
ask("Read an inverse row","For ~C=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\-2&1&2\\end{pmatrix}~, find row one of ~C^{-1}=(2C+I-C^2)/2~.",
  e,start(7,0),["1/2",1,"-1/2"],"Compute the first row of each term.",
  "Before division, the row is ~(0,2,0)+(1,0,0)-(0,0,1)=(1,2,-1)~.",
  "Halving gives ~(1/2,1,-1/2)~.","ordered");
ask("Recover a column vector","The rows of ~C^{-1}~ are ~(1/2,1,-1/2),(1,0,0),(0,1,0)~. Solve ~C\\mathbf x=(2,3,4)^T~.",
  e,start(9,1),[2,2,3],"Multiply each row of the inverse by the right side.",
  "The first component is ~1+3-2=2~.",
  "The final two rows select 2 and 3. Thus ~\\mathbf x=(2,2,3)^T~.","ordered");
ask("Check the divisor","Suppose ~C(C^2-2C-I)=-2I~. A learner proposes ~X=(C^2-2C-I)/2~. Find the top left entry of ~CX~.",
  e,start(2,0),-1,"Multiply C into the numerator.",
  "That product is ~-2I~, so ~CX=-I~.",
  "Its first diagonal entry is ~-1~, exposing the missing minus sign.");
ask("Reduce an inverse square","A matrix C satisfies ~C^3-2C^2-C+2I=O~ and is invertible. Express ~2C^{-2}~ as ~aC+bI+cC^{-1}~ using this equation. Give a, b and c.",
  e,start(4,1),[-1,2,1],"Multiply the entire equation by the inverse square.",
  "This yields ~C-2I-C^{-1}+2C^{-2}=O~.",
  "Rearrange to obtain ~2C^{-2}=-C+2I+C^{-1}~.","ordered");

section("Choose a reduction and verify it",undefined,7,[28,29,30],
  "Keep the degree below the degree of the characteristic polynomial. For a power multiply by the matrix and reduce. For an inverse isolate a non-zero multiple of I. Substitute the original identity back into the proposed answer as a final check.",
  ["A different quadratic","A matrix has characteristic polynomial ~t^2-4t+3~. Then ~A^2=4A-3I~. Hence ~A^3=4A^2-3A=13A-12I~ and ~A^{-1}=(4I-A)/3~. Checking gives ~A(4I-A)=4A-A^2=3I~."]);
ask("Exit · Reduce a power","Using ~A^2=4A-3I~, reduce ~A^4~ to ~aA+bI~. Give a and b.",
  b,start(4,0),[40,-39],"First reduce ~A^3~.",
  "We get ~A^3=4(4A-3I)-3A=13A-12I~.",
  "The next power is ~13(4A-3I)-12A=40A-39I~.","ordered");
ask("Exit · Find a coefficient","A matrix has characteristic polynomial ~t^2-4t+3~. Find the coefficient of A in the linear expression for its inverse obtained by Cayley–Hamilton.",
  c,start(2,1),"-1/3","Factor A out of ~A^2-4A~.",
  "The identity gives ~A(A-4I)=-3I~.",
  "Division by ~-3~ gives ~A^{-1}=4I/3-A/3~, so the coefficient is ~-1/3~.");
ask("Exit · Inspect a cubic","If ~T^3=3T^2+T-3I~, use that rule to reduce ~T^4~. Give the coefficients of ~T^2,T,I~.",
  d,start(5,0),[10,0,-9],"Multiply by T once.",
  "The result is ~3T^3+T^2-3T~.",
  "Substitution gives ~3(3T^2+T-3I)+T^2-3T=10T^2-9I~.","ordered");

export const fp2CayleyHamiltonDeck=assemble(advancedLessons.find(l=>l.id==="fp2CayleyHamilton")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can a single scalar polynomial give both the seventh power and the inverse of a matrix?",
  objective:"Use the Cayley–Hamilton theorem to reduce matrix powers and derive inverse formulas in two and three dimensions.",
  success:"I can translate constants into identity matrices, reduce a high power and verify an inverse by multiplication.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"For ~M=\\begin{pmatrix}3&1\\\\2&2\\end{pmatrix}~, derive the characteristic identity. Reduce ~M^5~ to a linear expression in M and I. Find the inverse from the same identity and check it by multiplication.",
  examples,notes:[
    ["Polynomial","Expand ~\\det(tI-A)~ as a scalar polynomial first."],
    ["Constant","Use a multiple of I in the matrix identity."],
    ["Reduction","Replace the highest power after each multiplication."],
    ["Inverse","Check the constant term before dividing."],
    ["Verification","Multiply the proposed inverse by the original matrix."]
  ]
});
