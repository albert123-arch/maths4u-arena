import {advancedLessons} from "./public-advanced-lessons";
import type {FP1MatrixEquationsModel} from "./public-fp1-matrix-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1MatrixEquationsModel>();
const a="fp1EqSide",b="fp1EqReverse",c="fp1EqSandwich",d="fp1EqPolynomial",e="fp1EqCancel";
const start=(...v:number[])=>[...v,0];

section("Cancel on the correct side",undefined,10,[1,2,4],
  "If A is invertible, solve ~AX=C~ by multiplying on the left by ~A^{-1}~. For ~XA=C~ multiply on the right instead. Matrix multiplication is associative, so brackets may move but the factors must keep their order.",
  ["The same target, two answers","Let ~A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}~. The inverse of A has rows ~(1,-1)~ and ~(0,1)~. The top-right entry of ~A^{-1}C~ is ~-3~, whereas the top-right entry of ~CA^{-1}~ is ~-2~. The original equation decides which result is needed."]);
ask("Select the first step","For invertible A and ~AX=C~, which expression gives X?",
  a,start(1,0),"~A^{-1}C~","Bring the inverse next to A.",
  "Multiply both sides on the left by ~A^{-1}~.",
  "Then ~A^{-1}AX=IX=X~, giving ~X=A^{-1}C~.",["~CA^{-1}~","~A^{-1}C~","~AC~","~C^{-1}A~"]);
ask("Solve from the left","Let ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}~. Give the first row of X if ~AX=C~.",
  a,start(2,0),[1,0],"Use row one of the inverse of A.",
  "The first row of ~A^{-1}~ is ~(1,-2)~.",
  "Multiplying by C gives ~(3-2,4-4)=(1,0)~.","ordered");
ask("Solve from the right","With ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}~, give the first row of X if ~XA=C~.",
  a,start(2,1),[3,-2],"Multiply C by the inverse on the right.",
  "The row ~(3,4)~ is multiplied by ~\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}~.",
  "This yields ~(3,-6+4)=(3,-2)~.","ordered");
ask("Read an equation by rows","A row ~(u,v)~ of X satisfies ~\\begin{pmatrix}u&v\\end{pmatrix}\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&2\\end{pmatrix}~. Give ~u,v~.",
  a,start(4,1),[1,0],"Form the output row directly.",
  "The two equations are ~u=1~ and ~2u+v=2~.",
  "Substitution gives ~v=0~.","ordered");
ask("Move a constant first","Suppose ~AX+2I=C~, with ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}~. Find entry ~(1,1)~ of X.",
  a,start(3,0),-1,"Subtract the identity term before multiplying.",
  "The first column of ~C-2I~ is ~\\binom{1}{1}~.",
  "Row one of ~A^{-1}~ is ~(1,-2)~, giving ~1-2=-1~.");

section("Reverse an inverse product",undefined,10,[6,7,9,10],
  "For non-singular square matrices of the same order, ~AB(B^{-1}A^{-1})=I~. The reverse multiplication also gives I, so ~(AB)^{-1}=B^{-1}A^{-1}~.",
  ["Three factors","For invertible P, Q and R, multiply ~PQR~ by ~R^{-1}Q^{-1}P^{-1}~. The middle pair ~RR^{-1}~ cancels first. Then ~QQ^{-1}~ and ~PP^{-1}~ cancel. Multiplication in the opposite order cancels the pairs starting with P instead."]);
ask("Check the order","Which formula always gives the inverse of ~ABC~ when the three square matrices of the same order are invertible?",
  b,start(1,0),"~C^{-1}B^{-1}A^{-1}~","The first pair to remove from the right is the C pair.",
  "Attach ~C^{-1}~ to the product, then ~B^{-1}~, then ~A^{-1}~.",
  "The result is I. The inverse factors appear in reverse order.",["~A^{-1}B^{-1}C^{-1}~","~B^{-1}C^{-1}A^{-1}~","~C^{-1}B^{-1}A^{-1}~","~CBA~"]);
ask("Compute the inverse product","Let ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}~. Give the bottom row of ~(AB)^{-1}~.",
  b,start(2,0),[-1,3],"Take the bottom row of ~B^{-1}~ first.",
  "This row is ~(-1,1)~. Multiply by ~A^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}~.",
  "The result is ~(-1,2+1)=(-1,3)~.","ordered");
ask("Expose an order error","The matrix ~AB~ has first row ~(3,2)~. A proposed inverse ~A^{-1}B^{-1}~ has first column ~\\binom{3}{-1}~. Find the top-left entry of their product in this order.",
  b,start(1,1),7,"Compare with the one required by I.",
  "The dot product is ~3(3)+2(-1)~.",
  "The result is 7, so this proposal fails.");
ask("Handle an inverse inside a product","For invertible A and B of the same order, simplify ~(AB^{-1})^{-1}~.",
  b,start(3,0),"~BA^{-1}~","Reverse first, then simplify the double inverse.",
  "Write ~(AB^{-1})^{-1}=(B^{-1})^{-1}A^{-1}~.",
  "The inverse of ~B^{-1}~ is B, giving ~BA^{-1}~.",["~BA^{-1}~","~A^{-1}B~","~B^{-1}A~","~AB~"]);
ask("Remove only adjacent pairs","For invertible A and B of the same order, simplify ~(AB)^{-1}A B^2~.",
  b,start(4,0),"~B~","Expand the first inverse.",
  "This gives ~B^{-1}A^{-1}AB^2=B^{-1}B^2~.",
  "Cancel one factor B, leaving B.",["~A~","~B~","~B^{-1}~","~I~"]);

section("Isolate a matrix between factors",undefined,11,[11,12,14,15],
  "For ~AXB=C~, remove A on the left and B on the right. Check the proposed X by computing ~A(XB)~ in the original equation.",
  ["A pair of diagonal factors","If ~A=\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\0&3\\end{pmatrix}~, the first row is doubled by A and the second column tripled by B. Thus ~c_{12}=6x_{12}~. A target entry of 30 requires ~x_{12}=5~."]);
ask("Choose the two-sided result","For non-singular A and B with ~AXB=C~, which expression gives X?",
  c,start(3,0),"~A^{-1}CB^{-1}~","Keep C between the inverse factors.",
  "Left multiplication gives ~XB=A^{-1}C~.",
  "Right multiplication now gives ~X=A^{-1}CB^{-1}~.",["~B^{-1}CA^{-1}~","~A^{-1}B^{-1}C~","~A^{-1}CB^{-1}~","~CAB~"]);
ask("Compute the intermediate matrix","For ~AXB=C~, take ~A^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}~. Give the diagonal entries of ~XB~ in order.",
  c,start(3,0),[1,2],"Only the left inverse is needed.",
  "The product ~A^{-1}C~ has rows ~(1,0)~ and ~(1,2)~.",
  "Its diagonal is ~1,2~.","ordered");
ask("Finish from the right","Suppose ~XB=\\begin{pmatrix}1&0\\\\1&2\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}~. Give the second row of X.",
  c,start(3,1),[-1,2],"Multiply the intermediate result on the right.",
  "The inverse of B has rows ~(1,0)~ and ~(-1,1)~.",
  "The row ~(1,2)~ becomes ~(1-2,2)=(-1,2)~.","ordered");
ask("Adjust one target entry","Let ~AXB=C=\\begin{pmatrix}k&4\\\\1&2\\end{pmatrix}~, where ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}~. Find k if ~x_{11}=3~.",
  c,start(5,0),5,"Find only the first row after applying the left inverse.",
  "Row one of ~A^{-1}C~ is ~(k-2,0)~. The first column of ~B^{-1}~ is ~\\binom{1}{-1}~.",
  "Their product is ~k-2=3~, giving ~k=5~.");
ask("A rectangular unknown","A is invertible of order two, B is invertible of order three and C is ~2\\times3~. How many entries are in the unique solution of ~AXB=C~?",
  c,start(-1,1),6,"Keep the shape through both multiplications.",
  "The expression ~A^{-1}CB^{-1}~ has order ~2\\times3~.",
  "It contains six entries. Multiplying back verifies uniqueness.");

section("Deduce an inverse from an identity",undefined,10,[16,17,19],
  "Rearrange a polynomial identity to get a product equal to a non-zero multiple of I. Divide the candidate by that scalar. A polynomial in M commutes with M.",
  ["Isolate an inverse without cofactors","Suppose ~P^2+2P-3I=0~. Rearranging gives ~P(P+2I)=3I~. In the other order the same product appears. Therefore ~P^{-1}=(P+2I)/3~. The scalar divisor applies to both terms."]);
ask("Form the target identity","Given ~M^2-5M+4I=0~, find k such that ~M(5I-M)=kI~.",
  d,start(5,0),4,"Move the constant term across and reverse the signs.",
  "The identity gives ~5M-M^2=4I~.",
  "Factoring out M shows ~k=4~.");
ask("Keep the negative divisor","For ~M^2-5M+4I=0~, write ~M^{-1}=k(M-5I)~. Find k.",
  d,start(5,1),"-1/4","Multiply the proposed expression by M.",
  "The product becomes ~k(M^2-5M)=-4kI~.",
  "Set ~-4k=1~, hence ~k=-1/4~.");
ask("Verify a polynomial relation","For ~M=\\begin{pmatrix}2&1\\\\2&3\\end{pmatrix}~, find the first row of ~M^2-5M~.",
  d,start(3,0),[-4,0],"Calculate row one of the square.",
  "The first row of ~M^2~ is ~(6,5)~.",
  "Subtract ~(10,5)~ to obtain ~(-4,0)~.","ordered");
ask("Use the relation numerically","For ~M=\\begin{pmatrix}2&1\\\\2&3\\end{pmatrix}~ satisfying ~M^2-5M+4I=0~, give the second row of ~M^{-1}~.",
  d,start(5,0),["-1/2","1/2"],"Use the relation instead of computing cofactors.",
  "Since ~M(5I-M)=4I~, the inverse is ~(5I-M)/4~.",
  "The bottom row is ~(-2,2)/4=(-1/2,1/2)~.","ordered");
ask("A cubic relation","Suppose ~T^3-2T^2+T-6I=0~. In ~T^{-1}=aT^2+bT+cI~, give the coefficients obtained by factoring the cubic in descending powers.",
  d,start(7,0),["1/6","-1/3","1/6"],"Move the constant to the other side.",
  "Then ~T(T^2-2T+I)=6I~ and the bracket commutes with T.",
  "Dividing the bracket by 6 gives ~1/6,-1/3,1/6~.","ordered");

section("Test whether cancellation is allowed",undefined,12,[21,22,24,26],
  "Before cancelling a matrix, establish that it is invertible. A singular factor can erase a difference between two inputs. To disprove a general claim, one working counterexample suffices.",
  ["A lost component","For ~D=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}~, the two columns ~\\binom{2}{3}~ and ~\\binom{2}{-4}~ both become ~\\binom{2}{0}~. Thus equal outputs do not force equal inputs in this case."]);
ask("Locate the missing row","For ~A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}~, how many entries of a general two by two matrix X can vary freely while ~AX~ stays fixed?",
  e,start(2,0),2,"Write X as two rows.",
  "The first row of ~AX~ is the first row of X. The second row is zero.",
  "Both entries of row two of X can vary, so there are two free entries.");
ask("Construct a counterexample","Let ~A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}~ and ~X-Y=\\begin{pmatrix}0&0\\\\-1&0\\end{pmatrix}~. How many entries of ~AX-AY~ are non-zero?",
  e,start(-1,0),0,"Factor A on the left.",
  "The first row of the difference is zero, and A discards the second row.",
  "The entire output is zero although X and Y differ.");
ask("Restore the missing direction","For ~A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}~ and ~X-Y=\\begin{pmatrix}0&0\\\\k&0\\end{pmatrix}~, find k if ~AX=AY~.",
  e,start(1,1),0,"Check whether A is invertible.",
  "A is the identity, so ~AX-AY=X-Y~.",
  "The only possible value making every entry zero is ~k=0~.");
ask("Compare left and right multiplication","For ~D=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}~, which part of X is retained unchanged in ~XD~ for every square X of order two?",
  e,start(3,0),"First column","Think about the two columns of D.",
  "The first column selects the first column of X.",
  "The second column produces zero. Right multiplication retains the first column.",["First row","First column","Second row","Second column"]);
ask("Identify an inconsistent target","With ~A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}~, how many matrices X of order two solve ~AX=I~?",
  e,start(0,0),0,"The last row of every product is fixed.",
  "The second row of ~AX~ is always zero.",
  "The identity has a one there. No solution exists.");
ask("A parameter in the factor","For ~A=\\begin{pmatrix}2&1\\\\t&3\\end{pmatrix}~, find the only t for which left cancellation can fail.",
  e,start(2,1),6,"Check for a singular matrix.",
  "The determinant is ~6-t~.",
  "It vanishes only at ~t=6~, when row two is three times row one.");
ask("Cancel a difference","Square matrices of the same order satisfy ~AX=BX~ and ~\\det(A-B)=5~. How many non-zero entries can X contain?",
  e,start(1,1),0,"Factor X on the right.",
  "We have ~(A-B)X=0~ and the factor on the left is invertible.",
  "Multiplying by its inverse gives ~X=0~, so there are no non-zero entries.");

section("Exit check",undefined,7,[28,29,30],
  "Classify the equation, justify every cancellation and verify by substitution.",
  ["A shifted unknown","If ~A(X-I)=B~ and A is invertible, multiply on the left to obtain ~X-I=A^{-1}B~. Thus ~X=I+A^{-1}B~. Subtracting I and multiplying by A returns B."]);
ask("Exit · remove a right factor","A square matrix X satisfies ~X\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}=I~. Find the top-right entry of X.",
  a,start(1,1),-2,"Solve by multiplying on the right by the inverse.",
  "The inverse of the given factor has rows ~(1,-2)~ and ~(0,1)~.",
  "It equals X, giving top-right entry ~-2~.");
ask("Exit · a two-sided scale","A and B are diagonal matrices with diagonals ~2,3~ and ~4,5~ respectively. Entry ~(2,1)~ of ~AXB~ equals 30. Find ~x_{21}~.",
  c,start(2,0),"5/2","Identify the multiplier for that row and column.",
  "Row two receives factor 3 and column one receives factor 4.",
  "Thus ~12x_{21}=30~, giving ~5/2~.");
ask("Exit · read the multiplier","Given ~H^2+3H=7I~, write the inverse deduced from this identity as ~aH+bI~. Give ~a,b~.",
  d,start(5,0),["1/7","3/7"],"Factor out H.",
  "We have ~H(H+3I)=7I~ in either order.",
  "Divide the bracket by 7 to obtain ~a=1/7,b=3/7~.","ordered");

export const fp1MatrixEquationsDeck=assemble(advancedLessons.find(l=>l.id==="fp1MatrixEquations")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"The same two matrices occur in ~AX=C~ and ~XA=C~. When can switching the side of A change the solution?",
  objective:"Undo left and right factors, prove the inverse-product rule and test the assumptions behind a cancellation.",
  success:"I can isolate a matrix in the correct order, justify an inverse identity and give a counterexample when cancellation fails.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Matrix algebra and equations",
  homework:"For ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~, ~B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}~ and ~C=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}~, solve ~BXA=C~. Verify it by both bracketings of the original product. If ~U^2+U=2I~, derive a formula for ~U^{-1}~ and verify it in both orders.",
  examples,notes:[
    ["Left factor","~AX=C~ gives ~X=A^{-1}C~ if A is invertible."],
    ["Right factor","~XA=C~ gives ~X=CA^{-1}~ if A is invertible."],
    ["Two factors","~AXB=C~ gives ~X=A^{-1}CB^{-1}~ for invertible A and B."],
    ["Product inverse","Reverse the order of the factors and invert each one."],
    ["Cancellation","Check the determinant before removing a factor."]
  ]
});
