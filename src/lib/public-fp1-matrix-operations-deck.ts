import {advancedLessons} from "./public-advanced-lessons";
import type {FP1MatrixOperationsModel} from "./public-fp1-matrix-operations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1MatrixOperationsModel>();
const a="fp1MatrixOrders",b="fp1MatrixEntries",c="fp1MatrixMultiply",d="fp1MatrixOrderSwap",e="fp1MatrixPower";
const start=(...v:number[])=>[...v,0];

section("Read an order before calculating",undefined,10,[1,2,4],
  "The order of a matrix lists the number of rows first. In ~a_{ij}~, i selects a row and j a column. A rectangular array can have a product even when the reverse product is impossible.",
  ["Two shifts and three products","A table A records quantities of three products on two shifts. A column p lists the three unit prices. The order of A is ~2\\times3~ and p is ~3\\times1~. The product ~Ap~ gives one cost per shift, so its order is ~2\\times1~. The product ~pA~ would pair one column with two rows and is undefined."]);
ask("Read a rectangular array","For ~A=\\begin{pmatrix}2&0&-1\\\\-3&1&2\\end{pmatrix}~, give the numbers of rows and columns in that order.",
  a,start(2,0),[2,3],"Count horizontal rows first.",
  "The entries 2, 0 and ~-1~ form the first row. A second row appears below it.",
  "There are two rows, each with three entries. The order is ~2\\times3~.","ordered");
ask("Choose an entry","In ~A=\\begin{pmatrix}2&0&-1\\\\-3&1&2\\end{pmatrix}~, find ~a_{21}~.",
  a,start(1,1),-3,"Read the two indices separately.",
  "The first index selects row two, ~(-3,1,2)~.",
  "Column one of that row gives ~-3~.");
ask("Make the product possible","A matrix P has order ~2\\times3~ and Q has order ~m\\times1~. For what m is ~PQ~ defined?",
  a,start(3,1),3,"Compare the two inner dimensions.",
  "Every row of P has three entries and a column of Q has m.",
  "Matching their lengths requires ~m=3~.");
ask("Compare the two output sizes","A is ~2\\times3~ and B is ~3\\times2~. Give the numbers of entries in ~AB~ and ~BA~ respectively.",
  a,start(3,0),[4,9],"Keep the two outer dimensions in each order.",
  "The product ~AB~ has order ~2\\times2~. Reversing gives ~3\\times3~.",
  "The entry counts are 4 and 9.","ordered");
ask("Check two operations","Let C be ~3\\times2~ and D be ~2\\times1~. Which expression is defined?",
  a,start(2,1),"~CD~","Products and sums have different compatibility tests.",
  "The two inner sizes in ~CD~ agree, giving order ~3\\times1~.",
  "In ~DC~ the inner sizes differ. The unequal array shapes also rule out both sums.",["~DC~","~CD~","~C+D~","~C-D~"]);

section("Combine matching entries",undefined,10,[6,7,9,10],
  "Addition and subtraction require equal orders. A scalar multiplies each entry. To solve a matrix equality, compare corresponding positions.",
  ["A negative multiplier","If the same slot in P and Q contains ~-2~ and 5 respectively, the slot in ~3P-2Q~ contains ~3(-2)-2(5)=-16~. The neighbour of either entry has no effect. A zero matrix of this order has a zero in every slot."]);
ask("Double and add","The first row of A is ~(2,0,-1)~ and that of B is ~(1,-2,4)~. The matrices have equal order. Give row one of ~2A+B~ from left to right.",
  b,start(1,0),[5,-2,2],"Double all three values before adding.",
  "Twice the first row of A is ~(4,0,-2)~.",
  "Adding entry by entry gives ~(5,-2,2)~.","ordered");
ask("Subtract a negative value","A and B have order ~2\\times3~. If ~a_{23}=2~ and ~b_{23}=-1~, find entry ~(2,3)~ of ~2A-B~.",
  b,start(6,1),5,"Keep the sign of the subtracted entry.",
  "At this position the first contribution is ~2(2)=4~.",
  "Thus the result is ~4-(-1)=5~.");
ask("Recover a missing value","In ~2A+B=C~, the entries at position ~(1,3)~ in B and C are 5 and ~-2~. Find ~a_{13}~.",
  b,start(3,0),"-7/2","Solve a scalar equation in that slot.",
  "We have ~2a_{13}+5=-2~.",
  "Subtract 5, then divide by 2, giving ~a_{13}=-7/2~.");
ask("Solve a matrix equality","The columns ~\\binom{2x-y}{x+y}~ and ~\\binom{7}{2}~ are equal. Find ~x,y~ in order.",
  b,start(4,1),[3,-1],"Compare both rows.",
  "The equations are ~2x-y=7~ and ~x+y=2~. Addition gives ~3x=9~.",
  "Hence ~x=3~ and ~y=2-3=-1~.","ordered");
ask("Identify the zero matrix","For matrices of the same order, ~3A+2B=0~. If ~a_{12}=4~, what is ~b_{12}~?",
  b,start(5,0),-6,"Here zero means a matrix of zeros.",
  "Use ~3(4)+2b_{12}=0~ in that position.",
  "Dividing ~2b_{12}=-12~ by two gives ~-6~.");

section("Multiply a row by a column",undefined,11,[11,12,14,15],
  "For entry ~(i,j)~ of a product, use row i of the left matrix and column j of the right. Multiply matching values and add, retaining every sign.",
  ["A complete rectangular product","Take ~P=\\begin{pmatrix}1&2&-1\\\\0&3&2\\end{pmatrix}~ and ~Q=\\begin{pmatrix}2&1\\\\-1&4\\\\3&0\\end{pmatrix}~. The first row of ~PQ~ is ~(2-2-3,1+8+0)=(-3,9)~. The second is ~(0-3+6,0+12+0)=(3,12)~. The shape is ~2\\times2~ as expected."]);
ask("Select a column","In ~C=AB~, row one of A is ~(2,0,-1)~ and column two of B is ~\\begin{pmatrix}3\\\\4\\\\-1\\end{pmatrix}~. Find ~c_{12}~.",
  c,start(2,0),7,"The middle pair contributes zero.",
  "Multiply matching entries to obtain ~6,0,1~.",
  "Their sum is ~6+0+1=7~.");
ask("Complete a row","Row two of A is ~(-3,1,2)~ and ~B=\\begin{pmatrix}1&3\\\\-2&4\\\\2&-1\\end{pmatrix}~. Give row two of ~AB~ in order.",
  c,start(3,0),[-1,-7],"Keep the same row for both calculations.",
  "The first entry is ~-3-2+4=-1~.",
  "The second is ~-9+4-2=-7~, giving ~(-1,-7)~.","ordered");
ask("Change one sign in the column","A row ~(-3,1,2)~ multiplies a column whose entries from top to bottom are ~3,-4,-1~. Find the entry of the product.",
  c,start(4,1),-15,"Include the last negative sign.",
  "The products are ~-9,-4,-2~.",
  "The result is ~-9-4-2=-15~.");
ask("A zero from non-zero entries","The row ~(2,-3,1)~ multiplied by the column with entries ~4,k,1~ gives zero. Find k.",
  c,start(1,0),3,"Zero can result from cancellation.",
  "The product is ~8-3k+1~.",
  "Set ~9-3k=0~, giving ~k=3~.");
ask("Prices and quantities","A stall sells 3 small boxes, 2 medium and 5 large. In the same order their prices are 4, 7 and 9 dollars. Use a matrix product to find the revenue in dollars.",
  c,start(2,1),71,"Write quantities as a row and prices as a column.",
  "The contributions are ~3(4)=12~, ~2(7)=14~ and ~5(9)=45~.",
  "The single output is ~12+14+45=71~.");

section("Test the order of a product",undefined,10,[16,17,19],
  "The identity matrix I has ones on its main diagonal and zeros elsewhere. Multiplying by a compatible identity preserves every entry. General matrices can give different products in opposite orders.",
  ["A counterexample in one slot","For ~A=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}~, the top-left entry of ~AB~ is ~1+6=7~. The same entry of ~BA~ is ~1+0=1~. This single difference proves ~AB\\ne BA~."]);
ask("Calculate the first product","Let ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\-1&1\\end{pmatrix}~. Give the first row of ~AB~.",
  d,start(1,0),[-1,2],"Use the first row of A twice.",
  "The first entry is ~1(1)+2(-1)=-1~.",
  "The next entry is ~1(0)+2(1)=2~.","ordered");
ask("Reverse the factors","Given ~A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\-1&1\\end{pmatrix}~, give the two diagonal entries of ~BA~ from top left to bottom right.",
  d,start(1,1),[1,-1],"B supplies the rows now.",
  "The top-left entry is ~1(1)+0(0)=1~.",
  "The bottom-right entry is ~(-1)(2)+1(1)=-1~.","ordered");
ask("Choose the correct identity","For a ~2\\times3~ matrix M, the equation ~I_p M I_q=M~ uses identity matrices of orders p and q. Give ~p,q~.",
  d,start(2,0),[2,3],"Match the inner dimensions on both sides.",
  "The left identity needs two columns to match the rows of M.",
  "The right identity needs three rows, giving ~p=2,q=3~.","ordered");
ask("A zero product","Let ~U=\\begin{pmatrix}1&-1\\\\2&-2\\end{pmatrix}~ and ~V=\\begin{pmatrix}3&4\\\\3&4\\end{pmatrix}~. How many entries of ~UV~ are non-zero?",
  d,start(4,0),0,"The two rows of V agree.",
  "Row one of the product is the difference of these equal rows.",
  "Row two is twice the difference. The product is zero although neither factor is zero.");
ask("A tempting expansion","For square matrices of equal order, which expression always equals ~(A+B)^2~?",
  d,start(4,1),"~A^2+AB+BA+B^2~","Distribute the two factors in their original order.",
  "Multiplying ~A+B~ on the right by A gives ~A^2+BA~.",
  "The other contribution is ~AB+B^2~. Collect all four terms without swapping factors.",["~A^2+2AB+B^2~","~A^2+B^2~","~A^2+AB+BA+B^2~","~A^2+2BA+B^2~"]);

section("Reduce a power to a short cycle",undefined,12,[21,22,24,26],
  "Compute successive powers until a pattern can be proved. If ~M^d=I~, write the exponent as ~qd+s~. Then ~M^{qd+s}=(M^d)^qM^s=M^s~.",
  ["A two-step return","The matrix ~T=\\begin{pmatrix}0&2\\\\1/2&0\\end{pmatrix}~ satisfies ~T^2=I~ by direct multiplication. Thus ~T^{103}=T~. The first entry of ~T^{103}\\binom{4}{5}~ is ~2(5)=10~. No list of 103 powers is needed."]);
ask("Square the matrix","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, find k such that ~M^2=kI~.",
  e,start(2,0),-1,"Multiply M by itself.",
  "Both diagonal products are ~-1~ and both off-diagonal entries vanish.",
  "Hence ~M^2=-I~, giving ~k=-1~.");
ask("Find the least period","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, find the smallest positive n with ~M^n=I~.",
  e,start(4,0),4,"Check the powers before the first identity.",
  "We have ~M^2=-I~ and ~M^3=-M~. Neither equals I and ~M\\ne I~.",
  "Then ~M^4=(-I)^2=I~, so the least n is 4.");
ask("Use the remainder","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, give the first row of ~M^{2031}~.",
  e,start(3,0),[0,1],"Divide the exponent by four.",
  "As ~M^2=-I~, the fourth power is I. Now ~2031=4(507)+3~.",
  "The result is ~M^3=-M~, whose first row is ~(0,1)~.","ordered");
ask("A different cycle","For ~N=\\begin{pmatrix}0&-1\\\\1&-1\\end{pmatrix}~, calculate the least positive integer n for which ~N^n=I~.",
  e,start(3,1),3,"Calculate the square, then multiply on the right by N.",
  "Direct multiplication gives ~N^2=\\begin{pmatrix}-1&1\\\\-1&0\\end{pmatrix}~.",
  "Multiplying once more gives I. Neither N nor its square is I, so the period is 3.");
ask("Apply a large power to a vector","For ~N=\\begin{pmatrix}0&-1\\\\1&-1\\end{pmatrix}~ with ~N^3=I~, give the entries of ~N^{2027}\\binom{2}{5}~ from top to bottom.",
  e,start(5,1),[3,-2],"The exponent has remainder two.",
  "Use ~N^{2027}=N^2~. The first application gives ~(-5,-3)~ as column entries.",
  "A second application gives ~3,-5+3~, hence ~3,-2~.","ordered");
ask("Sum complete cycles","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, how many non-zero entries does ~I+M+\\cdots+M^{11}~ have?",
  e,start(8,0),0,"Group twelve consecutive powers into blocks of four.",
  "Since ~M^2=-I~ and ~M^3=-M~, each block sums to the zero matrix.",
  "All three blocks vanish, so every entry is zero.");
ask("A polynomial in a matrix","For ~N=\\begin{pmatrix}0&-1\\\\1&-1\\end{pmatrix}~ with ~N^2+N+I=0~, write ~N^4+2N^2=aI+bN~ by reducing powers. Give the coefficients ~a,b~.",
  e,start(7,1),[-2,-1],"First obtain a relation for the cube.",
  "Multiplying by ~N-I~ gives ~N^3-I=0~, so ~N^4=N~.",
  "Replace ~N^2~ by ~-N-I~. The result is ~-2I-N~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Verify compatibility, preserve the operation order and reduce powers only after establishing an identity.",
  ["A complete expression","For ~P=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~, squaring gives ~P^2=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}~. Subtracting ~2P~ leaves ~-I~. Adding I therefore gives the zero matrix, confirming ~P^2-2P+I=0~."]);
ask("Exit · size of an intermediate product","Let A, B and C have orders ~3\\times2~, ~2\\times3~ and ~3\\times1~. How many entries does ~A(BC)~ have?",
  a,start(3,1),3,"Work inside the brackets first.",
  "The order of ~BC~ is ~2\\times1~.",
  "Multiplication on the left by A gives a ~3\\times1~ column with three entries.");
ask("Exit · one slot of a matrix expression","Row one of A is ~(2,-1)~ and column one of B has entries ~3,4~. Both matrices are square of order two. Find entry ~(1,1)~ of ~2AB-I~.",
  c,start(1,0),3,"Form the product before subtracting the identity.",
  "The first entry of ~AB~ is ~2(3)-4=2~.",
  "Double to get 4 and subtract one to obtain 3.");
ask("Exit · an exponent with no remainder","For ~R=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, give the diagonal of ~R^{2040}~ from top left to bottom right.",
  e,start(4,0),[1,1],"A complete cycle returns to the identity.",
  "We have ~R^2=-I~ and ~R^4=I~. Since ~2040=4(510)~, the power equals I.",
  "The two diagonal entries are both one.","ordered");

export const fp1MatrixOperationsDeck=assemble(advancedLessons.find(l=>l.id==="fp1MatrixOperations")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"A row of prices is multiplied by a column of quantities. If the two factors are reversed, is the result still a single total?",
  objective:"Read matrix orders, calculate entries and use a verified repeating power to simplify a larger expression.",
  success:"I can check dimensions before calculating, distinguish the two product orders and justify a reduction of the exponent.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Matrix operations",
  homework:"Multiply ~\\begin{pmatrix}1&-2&1\\\\3&0&-1\\end{pmatrix}~ by the column with entries ~2,1,4~. Find both products of ~\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}~. For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, evaluate ~M^{57}+M^{59}~.",
  examples,notes:[
    ["Order","State rows first and columns second."],
    ["Addition","Use matching entries in matrices of equal order."],
    ["Product","Match inner dimensions and keep the outer dimensions."],
    ["Identity","~I_n~ is square with ones on the main diagonal and zeros elsewhere."],
    ["Powers","Once ~M^d=I~, reduce the exponent modulo d."]
  ]
});
