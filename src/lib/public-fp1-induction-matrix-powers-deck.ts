import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionMatricesModel} from "./public-fp1-induction-matrix-powers-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionMatricesModel>();
const a="fp1ProofShear",b="fp1ProofUnequal",c="fp1ProofRepeated",d="fp1ProofScalar",e="fp1ProofOrder";
const start=(...v:number[])=>[...v,0];

section("Read a product one entry at a time",undefined,10,[1,2,4],
  "For a square matrix A, ~A^{k+1}=A^kA~. In an induction step use the assumed matrix for ~A^k~ and multiply it by A, row by column. The notation ~(A^k)_{12}~ means the entry in row one, column two. A claimed power must agree in every entry.",
  ["A shear that adds three","Let ~A=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~. The first power has upper right entry three. Suppose for any positive k the rows of ~A^k~ are ~(1,3k)~ and ~(0,1)~. Multiplying by A gives top row ~(1,3+3k)~ and bottom row ~(0,1)~. Since ~3+3k=3(k+1)~, induction gives ~A^n=\\begin{pmatrix}1&3n\\\\0&1\\end{pmatrix}~ for all positive n."]);
ask("Calculate the first product","For ~A=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~, find the upper right entry of ~A^2~.",
  a,start(1,0),6,"Use row one and column two.",
  "The required dot product is ~1(3)+3(1)~.",
  "This equals six. Squaring the old entry alone would give nine.");
ask("Check a conjecture","Let ~A=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~. The first two powers have upper right entries three and six. Find the upper right entry of ~A^3~ by multiplication.",
  a,start(2,0),9,"Use the top row of the square.",
  "The row is ~(1,6)~. Column two of A is ~(3,1)~.",
  "Their dot product is ~3+6=9~.");
ask("Check the other row","A matrix power has lower row ~(0,1)~. Multiply on the right by ~\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~. Give the new lower row in order.",
  a,start(3,1),[0,1],"Use both columns of the right factor.",
  "The first new entry is ~0(1)+1(0)=0~.",
  "The next is ~0(3)+1(1)=1~. The row is unchanged.","ordered");
ask("Complete the general step","For ~A=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~, assume the top row of ~A^k~ is ~(1,3k)~. Write the new upper right entry as ~3k+c~. Find c.",
  a,start(4,0),3,"Use the second column of A.",
  "The dot product is ~1(3)+3k(1)~.",
  "It equals ~3k+3~, so ~c=3~.");
ask("Extend the range to zero","The formula ~A^n=\\begin{pmatrix}1&3n\\\\0&1\\end{pmatrix}~ is proposed for every non-negative integer n. What matrix must it produce at zero?",
  a,start(0,0),"The identity matrix","Use the definition of the zeroth power.",
  "Putting zero in the formula makes its upper right entry zero.",
  "The diagonal entries stay one and the other entries are zero, giving the identity.",["The identity matrix","The zero matrix","The original matrix","A matrix of ones"]);

section("Use unequal diagonal powers",undefined,10,[6,7,9,10],
  "For ~B=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}~, try the first few products. The upper left entries are 2, 4, 8. The upper right entries are 1, 3, 7. This suggests a difference of one. The proof must verify it for every index.",
  ["Two contributions to the next entry","Claim ~B^n=\\begin{pmatrix}2^n&2^n-1\\\\0&1\\end{pmatrix}~. The base at one is B. Assume the formula for an arbitrary positive k. In ~B^kB~ the top row is ~(2^{k+1},2^k+2^k-1)~ and the bottom row stays ~(0,1)~. The second entry is ~2^{k+1}-1~, proving the result by induction."]);
ask("Locate a row and column","For ~B=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}~, the top row of ~B^2~ is ~(4,3)~. Find the top row of ~B^2B~ in order.",
  b,start(2,0),[8,7],"Use the columns of B separately.",
  "The first dot product gives ~4(2)+3(0)=8~.",
  "The second gives ~4(1)+3(1)=7~.","ordered");
ask("Predict the next difference","For ~B^n=\\begin{pmatrix}2^n&2^n-1\\\\0&1\\end{pmatrix}~, find the upper left entry minus the upper right entry of ~B^4~.",
  b,start(3,0),1,"Both entries contain the same power.",
  "Subtract ~2^4-1~ from ~2^4~.",
  "The powers cancel, leaving one.");
ask("Evaluate a power directly","Given ~B=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}~ and ~(B^n)_{12}=2^n-1~, find the entry in row one, column two of ~B^5~.",
  b,start(4,0),31,"Use the exponent of the required power.",
  "Substitution gives ~2^5-1~.",
  "The value is ~32-1=31~.");
ask("Multiply in the other order","For ~B=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}~ and ~B^2=\\begin{pmatrix}4&3\\\\0&1\\end{pmatrix}~, find the upper right entry of ~BB^2~.",
  b,start(2,1),7,"Use the first row of B and the second column of its square.",
  "The dot product is ~2(3)+1(1)~.",
  "This equals seven, also obtained in the reverse order for these particular factors.");
ask("Justify the equal results","Why do ~B^kB~ and ~BB^k~ give the same result for a fixed square matrix B and positive k?",
  b,start(5,1),"Both are products of the same k plus one copies of B","Write out the repeated factors.",
  "Each expression consists entirely of copies of B.",
  "Associativity lets us regroup them. There is no claim that different matrices generally commute.",["All square matrices commute","These products are equal only for diagonal matrices","Both are products of the same k plus one copies of B","The products always have zero off-diagonal entries"]);

section("Account for a repeated diagonal",undefined,11,[11,12,14,15],
  "For ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, the upper right entry depends on both the current diagonal power and the earlier upper right entry. The values 1, 4, 12, 32 suggest dividing by ~2^{n-1}~ to expose a simpler sequence.",
  ["Find the factor n","Claim ~C^n=\\begin{pmatrix}2^n&n2^{n-1}\\\\0&2^n\\end{pmatrix}~. At one this is C. Assume the formula at an arbitrary positive k. Right multiplication by C doubles both diagonal entries and leaves zero below the diagonal. The new upper right entry is ~2^k+2k2^{k-1}=(k+1)2^k~. Thus every entry has the required form at the next index."]);
ask("Use both contributions","For ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, suppose the top row of ~C^2~ is ~(4,4)~. Find the upper right entry of ~C^3~.",
  c,start(2,0),12,"Use the second column, including its lower entry two.",
  "The dot product is ~4(1)+4(2)~.",
  "The value is twelve.");
ask("Remove a geometric factor","For powers of ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, the upper right entries begin 1, 4, 12 and 32. Divide the fourth entry by ~2^{4-1}~. What remains?",
  c,start(3,0),4,"Use the power one below the matrix exponent.",
  "The denominator is eight.",
  "The ratio ~32/8=4~ suggests the index itself.");
ask("Calculate a diagonal entry","For ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, each multiplication by C doubles the diagonal entries. Find the upper left entry of ~C^5~.",
  c,start(4,1),32,"The first power already has diagonal two.",
  "After four more doublings the entry is ~2(2^4)~.",
  "This equals ~2^5=32~.");
ask("Factor out the next power","The new upper right entry in ~C^kC~ is ~2^k+2k2^{k-1}~. For ~k=5~, find the coefficient of ~2^k~ after collecting the terms.",
  c,start(5,0),6,"First replace ~2(2^{k-1})~ by ~2^k~.",
  "This gives ~(1+k)2^k~.",
  "At five the coefficient is six.");
ask("Apply the conjecture","A matrix power has upper right entry ~n2^{n-1}~. Find this entry for the seventh power.",
  c,start(6,0),448,"Keep the exponent one less than the index.",
  "The required entry is ~7(2^6)~.",
  "This gives ~7(64)=448~.");

section("Recognise a scalar multiple",undefined,10,[16,17,19],
  "A matrix need not be triangular to have simple powers. If ~D^2=cD~, repeated multiplication suggests ~D^n=c^{n-1}D~ for positive n. Prove this by taking out the scalar in the induction step and replacing the remaining square.",
  ["A square proportional to its base","Let ~D=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}~. Direct multiplication gives ~D^2=\\begin{pmatrix}5&10\\\\10&20\\end{pmatrix}=5D~. At one the proposed formula ~D^n=5^{n-1}D~ gives D. Assume it at an arbitrary positive k. Then ~D^{k+1}=5^{k-1}D^2=5^kD~, proving the formula by induction."]);
ask("Find the constant multiple","For ~D=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}~, the square is ~\\begin{pmatrix}5&10\\\\10&20\\end{pmatrix}~. Find c such that ~D^2=cD~.",
  d,start(1,0),5,"Compare corresponding entries.",
  "The top left entry rises from one to five.",
  "The remaining entries are also multiplied by five, so ~c=5~.");
ask("Check a lower entry","For ~D=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}~, calculate the entry in row two, column one of ~D^2~.",
  d,start(1,1),10,"Use the second row and first column.",
  "Their dot product is ~2(1)+4(2)~.",
  "The entry equals ten.");
ask("Find the next scale","If ~D^2=5D~, find the scalar multiplying D in ~D^3~ for this non-zero matrix.",
  d,start(2,0),25,"Write the cube as the square times D.",
  "Then ~D^3=5D^2=5(5D)~.",
  "The scalar is 25.");
ask("Apply the scaling law","For ~D=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}~ and ~D^n=5^{n-1}D~, calculate the lower right entry of ~D^4~.",
  d,start(3,0),500,"Scale the original lower right entry.",
  "The fourth power uses ~5^3=125~.",
  "The required entry is ~125(4)=500~.");
ask("Check the range of the formula","Why does ~D^n=5^{n-1}D~ for ~D=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}~ fail at zero?",
  d,start(4,0),"One fifth of D is not the identity matrix","Compare the candidate with the zeroth power.",
  "At zero the candidate gives ~D/5~, whose off-diagonal entries are non-zero.",
  "The zeroth power is the identity, so this expression is valid only from the first positive power onwards.",["Zero powers are never defined","One fifth of D is not the identity matrix","The square is zero","The original matrix has only positive entries"]);

section("Keep different matrices in order",undefined,12,[21,22,24,26],
  "Let ~U=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~H=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}~. The power ~U^n~ has rows ~(1,n)~ and ~(0,1)~. Multiplying by H on the right scales the columns. Multiplying on the left scales the rows. Compare the upper right entries to detect a change of order.",
  ["A product with a second matrix","The products are ~U^nH=\\begin{pmatrix}2&3n\\\\0&3\\end{pmatrix}~ and ~HU^n=\\begin{pmatrix}2&2n\\\\0&3\\end{pmatrix}~. To prove the first formula directly, start at zero with H. If it holds at k, left multiply by U to obtain ~U^{k+1}H~. The upper right becomes ~3k+3~, the other entries stay fixed and the result follows by induction."]);
ask("Multiply on the right","Let ~U^3=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~ and ~H=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}~. Find the upper right entry of ~U^3H~.",
  e,start(3,0),9,"The right factor is diagonal.",
  "The second column of the left matrix is multiplied by three.",
  "The upper right entry is ~3(3)=9~.");
ask("Multiply on the left","With ~U^3=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}~ and ~H=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}~, find the upper right entry of ~HU^3~.",
  e,start(3,1),6,"The left factor scales rows.",
  "The first row of the power is multiplied by two.",
  "This gives ~2(3)=6~.");
ask("Measure the effect of order","The upper right entries of ~U^nH~ and ~HU^n~ are ~3n~ and ~2n~. Find the first minus the second at ~n=5~.",
  e,start(5,0),5,"Take the difference in the given order.",
  "It is ~3n-2n=n~.",
  "At five the difference is five.");
ask("Advance a product correctly","The inductive hypothesis gives a formula for ~U^kH~. Which operation produces ~U^{k+1}H~ without moving H past U?",
  e,start(4,0),"Multiply on the left by U","Keep the final H in its position.",
  "The desired expression is ~U(U^kH)~.",
  "The new copy of U must be placed on the left. Right multiplication would give a different order.",["Multiply on the right by H","Multiply on the right by U","Multiply on the left by H","Multiply on the left by U"]);
ask("Advance the reversed product","To pass from ~HU^k~ to ~HU^{k+1}~ without commuting factors, where should a new copy of U go?",
  e,start(4,1),"On the right","Write the desired order explicitly.",
  "We need ~H(U^kU)~.",
  "Associativity makes this ~(HU^k)U~, a multiplication on the right.",["On the right","On the left","Before H only","In place of H"]);
ask("Locate the exceptional index","For a non-negative integer n the upper right entries are ~3n~ and ~2n~ and the other entries coincide. At which n are the two products equal?",
  e,start(0,0),0,"Set the remaining entries equal.",
  "The condition is ~3n=2n~.",
  "Subtracting gives ~n=0~. Both products then reduce to H.");
ask("Inspect a determinant argument","Two matrices ~\\begin{pmatrix}2&15\\\\0&3\\end{pmatrix}~ and ~\\begin{pmatrix}2&10\\\\0&3\\end{pmatrix}~ have equal determinants. Why are they unequal?",
  e,start(5,1),"Their upper right entries are different","Compare corresponding entries.",
  "Both determinants equal six, so that check alone cannot detect the difference.",
  "The upper right entries are 15 and 10, so the matrices are different.",["Their traces are different","Their lower rows are different","Their upper right entries are different","Their determinants have opposite signs"]);

section("Finish the proof in every entry",undefined,7,[28,29,30],
  "Write down the proposed matrix at the starting power, then at k and at its successor. Perform the multiplication in the correct order. A useful pattern in one entry still requires a check of the other entries.",
  ["Audit a repeated diagonal","With ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, the given form of ~C^k~ gives lower row ~(0,2^k)~. The new lower row is ~(0,2^{k+1})~. The new upper row is ~(2^{k+1},(k+1)2^k)~. These two rows together establish the required next power."]);
ask("Exit · evaluate both top entries","For ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, the upper row of ~C^n~ is ~(2^n,n2^{n-1})~. Give the upper row of ~C^4~ in order.",
  c,start(3,0),[16,32],"Use the same n in both expressions.",
  "The first entry is ~2^4=16~.",
  "The second entry is ~4(2^3)=32~.","ordered");
ask("Exit · verify the second row","If the lower row of ~C^4~ is ~(0,16)~ and ~C=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}~, give the lower row of ~C^5~ in order.",
  c,start(4,1),[0,32],"Multiply the lower row by each column.",
  "With column one the result is zero.",
  "With column two we get ~0(1)+16(2)=32~.","ordered");
ask("Exit · justify equality","An induction proof for a two by two matrix has checked the base case and has established only the two diagonal entries at the next step. How many other entries still need justification in general?",
  c,start(5,0),2,"Count the entries not on the main diagonal.",
  "A two by two matrix has four entries and two are on the diagonal.",
  "The upper right and lower left entries both remain, so two justifications are needed.");

export const fp1InductionMatricesDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionMatrices")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"When can changing the order of a matrix product change just one entry and leave the determinant unchanged?",
  objective:"Conjecture formulas from small powers and prove them using the correct order of matrix multiplication.",
  success:"I can calculate each entry, preserve the order of the factors and justify the full proposed matrix by induction.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Matrix powers",
  homework:"Let ~R=\\begin{pmatrix}3&2\\\\0&1\\end{pmatrix}~. Compute the square and cube. Use the observed pattern to conjecture the whole matrix for a positive integer power. Prove the formula by induction and check separately whether it extends to zero.",
  examples,notes:[
    ["Products","Use each row of the left matrix with each column of the right."],
    ["Base","Test the first index in the specified range."],
    ["Order","A matrix commutes with its own powers. A different factor may change the result."],
    ["Scaling","A square proportional to its base can reduce a power to a scalar multiple."],
    ["Equality","Check every entry before closing the proof."]
  ]
});
