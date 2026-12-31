import {advancedLessons} from "./public-advanced-lessons";
import type {FP2EigenPropertiesModel} from "./public-fp2-eigenvalue-properties-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2EigenPropertiesModel>();
const a="fp2EigenPropertiesShift",b="fp2EigenPropertiesPower",c="fp2EigenPropertiesInverse",d="fp2EigenPropertiesPolynomial",e="fp2EigenPropertiesCommon";
const start=(...v:number[])=>[...v,0];

section("Change a matrix, keep the vector",undefined,10,[1,2,4],
  "Start with ~A\\mathbf v=\\lambda\\mathbf v~ and ~\\mathbf v\\ne\\mathbf0~. Since ~I\\mathbf v=\\mathbf v~, distributivity gives ~(aA+bI)\\mathbf v=a\\lambda\\mathbf v+b\\mathbf v=(a\\lambda+b)\\mathbf v~. This proves a new eigenpair, including cases where the new scale is zero.",
  ["Make a matrix singular","Let ~A=\\begin{pmatrix}0&-2\\\\-1&-1\\end{pmatrix}~. Its rows sum to ~-2~, so ~\\mathbf v=(1,1)^T~ has eigenvalue ~-2~. The scale for ~3A+kI~ is ~-6+k~. At ~k=6~ this matrix kills a non-zero vector, hence is singular. This argument targets a specified direction."]);
ask("Shift the image","Suppose ~A\\mathbf v=-3\\mathbf v~ with ~\\mathbf v\\ne\\mathbf0~. Find the eigenvalue of ~A+7I~ on this vector.",
  a,start(1,0),4,"Expand the product on the given vector.",
  "The two contributions are ~-3\\mathbf v~ and ~7\\mathbf v~.",
  "Their sum is ~4\\mathbf v~, so the scale is 4.");
ask("A negative multiplier","An eigenvector of A has eigenvalue 5. What is its eigenvalue for ~4I-3A~?",
  a,start(3,1),-11,"Let I act on the vector before combining terms.",
  "The identity term contributes 4 and the matrix term contributes ~-3(5)~.",
  "The net factor is ~4-15=-11~.");
ask("Map to the origin","A has eigenvector ~\\mathbf u~ for ~-4~. Find k if ~(2A+kI)\\mathbf u=\\mathbf0~.",
  a,start(2,0),8,"Factor out the non-zero vector.",
  "The image is ~(k-8)\\mathbf u~.",
  "A scalar multiple of this non-zero vector vanishes only when ~k=8~.");
ask("Recover the original value","For a non-zero column ~\\mathbf v~, ~(5A-2I)\\mathbf v=13\\mathbf v~. Find its eigenvalue for A.",
  a,start(4,1),3,"Move the identity term to the right.",
  "Adding ~2\\mathbf v~ gives ~5A\\mathbf v=15\\mathbf v~.",
  "Division by 5 gives ~A\\mathbf v=3\\mathbf v~.");
ask("Which entries move?","To ensure that every eigenvalue is shifted up by 3 on the same vector, which operation works for any square A?",
  a,start(0,0),"Add 3 to each diagonal entry only","Ask which matrix acts as three times the identity.",
  "The extra image must be ~3\\mathbf v~ for every eigenvector.",
  "The matrix ~3I~ supplies exactly this image, so add it to A.",["Add 3 to every entry","Add 3 to each diagonal entry only","Multiply each row by 3"]);

section("Prove the power rule",undefined,10,[6,7,9,10],
  "For a positive integer n claim ~A^n\\mathbf v=\\lambda^n\\mathbf v~. The case ~n=1~ is the definition. If true at k then ~A^{k+1}\\mathbf v=A(A^k\\mathbf v)=A(\\lambda^k\\mathbf v)=\\lambda^k A\\mathbf v=\\lambda^{k+1}\\mathbf v~. Induction proves the claim for every positive n.",
  ["Two directions, one input","Suppose ~A\\mathbf u=-2\\mathbf u~ and ~A\\mathbf w=\\mathbf w~. Linearity gives ~A^5(3\\mathbf u-\\mathbf w)=3(-2)^5\\mathbf u-1^5\\mathbf w=-96\\mathbf u-\\mathbf w~. The two parts of the input scale separately. There need be no single scale for the sum."]);
ask("An odd power","A has eigenvector ~\\mathbf u~ with eigenvalue ~-3~. Find the eigenvalue of ~A^5~ for ~\\mathbf u~.",
  b,start(2,0),-243,"Count factors of the negative number.",
  "Five applications contribute five factors of ~-3~.",
  "The odd power is negative and ~3^5=243~, giving ~-243~.");
ask("Supply the induction step","Suppose ~A^k\\mathbf u=4^k\\mathbf u~ and ~A\\mathbf u=4\\mathbf u~ for a non-zero vector. Which expression for ~A^{k+1}\\mathbf u~ follows by linearity?",
  b,start(3,1),"~4^k A\\mathbf u~","Apply A to the induction hypothesis.",
  "Associativity gives ~A(A^k\\mathbf u)=A(4^k\\mathbf u)~.",
  "Pull out the scalar to obtain ~4^k A\\mathbf u~, equal to ~4^{k+1}\\mathbf u~.",["~4^k\\mathbf u+4\\mathbf u~","~k4^{k+1}\\mathbf u~","~4^k A\\mathbf u~"]);
ask("Two components","Given ~A(2,-1)^T=-2(2,-1)^T~, find the two components of ~A^4(2,-1)^T~ in order.",
  b,start(4,0),[32,-16],"Evaluate the scale before multiplying the vector.",
  "Four factors of ~-2~ give 16.",
  "Multiply each component by 16 to obtain ~(32,-16)^T~.","ordered");
ask("Resolve a sum","Given eigenvectors ~\\mathbf u,\\mathbf w~ for values ~2,-1~ respectively, write ~A^3(2\\mathbf u+5\\mathbf w)=a\\mathbf u+b\\mathbf w~. Give a and b in order.",
  b,start(5,0),[16,-5],"Distribute the power over the vector sum.",
  "The first coefficient is ~2(2^3)=16~.",
  "The second is ~5(-1)^3=-5~, so the pair is ~16,-5~.","ordered");
ask("Identify the exponent","The eigenvalue of A for a particular vector is ~-2~. Find the positive integer n if the eigenvalue of ~A^n~ on that vector is 64.",
  b,start(2,1),6,"Use the magnitude, then test the sign.",
  "Solve ~2^n=64~ to get ~n=6~.",
  "This exponent is even, so ~(-2)^6=64~ as required.");

section("Reverse a transformation",undefined,11,[11,12,14,15],
  "If A is invertible then ~\\lambda\\ne0~, since otherwise the non-zero eigenvector would lie in its kernel. Premultiplying ~A\\mathbf v=\\lambda\\mathbf v~ by ~A^{-1}~ gives ~\\mathbf v=\\lambda A^{-1}\\mathbf v~. Divide by ~\\lambda~ to prove the reciprocal rule. Apply positive powers of the inverse for negative exponents.",
  ["A reciprocal with a sign","If A is invertible and ~A\\mathbf v=-3\\mathbf v~, then ~A^{-1}\\mathbf v=-\\frac13\\mathbf v~. Applying the inverse three times gives ~A^{-3}\\mathbf v=-\\frac1{27}\\mathbf v~. Applying ~A^3~ multiplies by ~-27~ and recovers the original vector."]);
ask("One inverse step","An invertible matrix has eigenvalue ~-5~ on an eigenvector. What is the eigenvalue of its inverse on the same vector?",
  c,start(2,0),"-1/5","Which scale undoes multiplication by ~-5~?",
  "Write ~-5s=1~ for the inverse scale.",
  "Hence ~s=-1/5~.");
ask("Undo two steps","For invertible A, ~A(4,-8)^T=2(4,-8)^T~. Give ~A^{-2}(4,-8)^T~ as two components.",
  c,start(3,0),[1,-2],"Each inverse step halves both coordinates.",
  "The two steps together multiply by ~1/4~.",
  "The image is ~(1,-2)^T~.","ordered");
ask("Read a reciprocal backwards","~A^{-1}\\mathbf v=-\\frac32\\mathbf v~ with ~\\mathbf v\\ne\\mathbf0~. Find the eigenvalue of A on this vector.",
  c,start(1,1),"-2/3","Multiply the equation on the left by A.",
  "This gives ~\\mathbf v=-\\frac32 A\\mathbf v~.",
  "Isolate ~A\\mathbf v=-\\frac23\\mathbf v~.");
ask("Spot the missing hypothesis","A square matrix A has a known eigenvalue 3. Does this alone justify writing ~A^{-1}\\mathbf v=\\frac13\\mathbf v~ for its eigenvector?",
  c,start(4,0),"No, A could also have eigenvalue zero","Consider a diagonal example with another entry.",
  "The matrix ~\\operatorname{diag}(3,0)~ has a non-zero eigenvector for 3.",
  "Its determinant is zero so it has no inverse. Invertibility is an extra requirement.",["Yes, because 3 is positive","No, A could also have eigenvalue zero","No, inverse matrices never preserve eigenvectors"]);
ask("Invert a shift","Let ~A\\mathbf v=4\\mathbf v~ with ~\\mathbf v\\ne\\mathbf0~ and assume ~2I-A~ is invertible. What is the scale of ~(2I-A)^{-1}~ on ~\\mathbf v~?",
  c,start(2,1),"-1/2","Evaluate the shift first.",
  "The scale for ~2I-A~ is ~2-4=-2~.",
  "The reciprocal of that whole expression is ~-1/2~.");

section("Evaluate a polynomial",undefined,10,[16,17,19],
  "For ~p(t)=at^2+bt+c~, set ~p(A)=aA^2+bA+cI~. Acting on an eigenvector gives ~p(A)\\mathbf v=(a\\lambda^2+b\\lambda+c)\\mathbf v=p(\\lambda)\\mathbf v~. Linearity and the power rule give the same conclusion for every polynomial. A root at one eigenvalue proves singularity, but the matrix may still act on other directions.",
  ["A polynomial with a kernel","A has eigenvalues ~-2~ and 1. Take ~p(t)=t^2+t-2~. For the first vector the scale is ~4-2-2=0~. For the second it is ~1+1-2=0~. These two independent vectors span the plane, so for a two-by-two A the matrix ~p(A)~ is zero."]);
ask("Evaluate on a vector","For ~A\\mathbf v=3\\mathbf v~, ~\\mathbf v\\ne\\mathbf0~, find the scale of ~2A^2-5A+4I~ on this vector.",
  d,start(1,0),7,"Replace each occurrence of A by the same eigenvalue.",
  "The three terms give ~2(9)-5(3)+4~.",
  "This is ~18-15+4=7~.");
ask("Choose a coefficient","Let ~A\\mathbf u=-2\\mathbf u~ for a non-zero vector. Find k if ~(A^2+kA-2I)\\mathbf u=\\mathbf0~.",
  d,start(2,0),1,"Evaluate the polynomial at ~-2~.",
  "Its value must be zero, giving ~4-2k-2=0~.",
  "Therefore ~2k=2~ and ~k=1~.");
ask("Keep two scales separate","For A with eigenvalues ~-1~ and 3, give the corresponding eigenvalues of ~A^2-2I~ in that order.",
  d,start(4,1),[-1,7],"Evaluate at each original value separately.",
  "The first gives ~(-1)^2-2=-1~.",
  "The second gives ~3^2-2=7~.","ordered");
ask("A determinant without expansion","A two-by-two matrix has distinct eigenvalues 2 and 5. Find ~\\det(A^2-3A+I)~.",
  d,start(3,0),-11,"Multiply the two new eigenvalues.",
  "The original eigenvectors are independent. Their new scales are ~4-6+1=-1~ and ~25-15+1=11~.",
  "Their product is ~-11~, the determinant.");
ask("One root is enough","A has eigenvalue ~-3~. What can you conclude about ~A^2+3A~ from this information alone?",
  d,start(5,1),"It is singular","What happens to the given eigenvector?",
  "The new scale is ~9-9=0~, so the matrix kills a non-zero vector.",
  "This proves singularity. On an additional direction with eigenvalue 1 the scale would be 4, so the matrix need not be zero.",["It is invertible","It is the zero matrix","It is singular"]);

section("Require a common eigenvector",undefined,12,[21,22,24,26],
  "Suppose ~A\\mathbf v=\\lambda\\mathbf v~ and ~B\\mathbf v=\\mu\\mathbf v~ for the same non-zero vector. Then ~(A+B)\\mathbf v=(\\lambda+\\mu)\\mathbf v~ and ~AB\\mathbf v=A(\\mu\\mathbf v)=\\mu\\lambda\\mathbf v~. Reversing the order gives the same scale on this vector. Equality on one direction does not prove that the matrices commute.",
  ["Compare the two orders","Take ~A=\\begin{pmatrix}0&-2\\\\-1&-1\\end{pmatrix}~ and ~B=\\begin{pmatrix}3&0\\\\2&1\\end{pmatrix}~. The row sums give scales ~-2~ and 3 on ~(1,1)^T~. Both products have scale ~-6~ there. But the top left entries of ~AB~ and ~BA~ are ~-4~ and 0 respectively, so the matrices differ."]);
ask("Scale a sum","A common eigenvector has eigenvalues 7 for A and ~-2~ for B. Find its eigenvalue for ~A+3B~.",
  e,start(2,0),1,"Apply both summands to that vector.",
  "The first contributes 7 and the second contributes ~3(-2)~.",
  "Their sum is ~7-6=1~.");
ask("Reverse the order","If the same eigenvector has eigenvalues ~-4~ under A and 3 under B, what is its scale under ~BA~?",
  e,start(1,0),-12,"Apply A first.",
  "A contributes ~-4~ and B contributes 3 to the product.",
  "The new value is ~(-4)(3)=-12~.");
ask("Test a proposed shortcut","~A=\\operatorname{diag}(2,5)~ and ~B=\\operatorname{diag}(7,3)~. A learner multiplies 2 and 3. What is the actual eigenvalue of ~AB~ for ~(1,0)^T~?",
  e,start(3,1),14,"Which entry of B belongs to the first coordinate?",
  "The first coordinate direction has eigenvalues 2 under A and 7 under B.",
  "They give 14. The value 3 belongs to the second direction.");
ask("Two products, one vector","On a common eigenvector, A and B have scales 2 and 5. Find the eigenvalue of ~AB-BA~ on that vector.",
  e,start(4,0),0,"Compute both product scales.",
  "They are ~2(5)=10~ and ~5(2)=10~.",
  "Their difference is zero. This does not give the action on other directions.");
ask("Restore the common vector","~B=\\begin{pmatrix}3&p\\\\1&2\\end{pmatrix}~. Find p if ~(1,1)^T~ is to be an eigenvector of B.",
  e,start(1,1),0,"Compare row sums.",
  "The output is ~(3+p,3)^T~.",
  "Equal components require ~3+p=3~, giving ~p=0~.");
ask("Product and inverse","An eigenvector has eigenvalues 6 under A and ~-2~ under invertible B. What is its eigenvalue for ~A^2 B^{-1}~?",
  e,start(2,0),-18,"Combine the square and reciprocal rules on the shared vector.",
  "The right factor gives ~-1/2~.",
  "The left factor gives 36, so the result is ~-18~.");
ask("A parameter in a product","A and B share an eigenvector with respective scales ~-2~ and 3. Find k if ~AB+kA+4I~ sends this vector to zero.",
  e,start(3,0),-1,"Form a scalar equation on that direction.",
  "The new scale is ~-6-2k+4~.",
  "Setting it to zero gives ~-2k=2~, so ~k=-1~.");

section("Combine the rules with their conditions",undefined,7,[28,29,30],
  "Choose a non-zero vector and keep it throughout. Before dividing, check that an inverse exists and that the proposed denominator is non-zero. State which vector each conclusion concerns.",
  ["An inverse of a polynomial","Suppose ~A\\mathbf v=-2\\mathbf v~ for a non-zero vector and ~A^2+I~ is invertible. Then ~(A^2+I)\\mathbf v=5\\mathbf v~. Premultiplying by the inverse gives ~(A^2+I)^{-1}\\mathbf v=\\frac15\\mathbf v~. Consequently ~A(A^2+I)^{-1}~ has scale ~-2/5~ on this vector."]);
ask("Exit · A signed power","For an eigenvalue ~-2~ of A, find the corresponding eigenvalue of ~A^5+3I~.",
  b,start(3,0),-29,"Evaluate the fifth power first.",
  "The fifth power has scale ~-32~.",
  "The identity term adds 3 to give ~-29~.");
ask("Exit · Interpret the inverse","A is invertible and ~A\\mathbf u=3\\mathbf u~ with ~\\mathbf u\\ne\\mathbf0~. Find the scale of ~A-2A^{-1}~ on ~\\mathbf u~.",
  c,start(2,0),"7/3","Use the reciprocal only in the second term.",
  "The scale is ~3-2(1/3)~.",
  "Combine over 3 to get ~7/3~.");
ask("Exit · One common direction","A and B have eigenvalues ~-3~ and 2 on the same eigenvector. Compute the scale of ~A^2 B-BA+I~ there.",
  e,start(4,0),25,"Substitute the two scales in order.",
  "The first product contributes ~9(2)=18~ and the second contributes ~2(-3)=-6~.",
  "Subtracting the second and adding 1 gives ~18+6+1=25~.");

export const fp2EigenPropertiesDeck=assemble(advancedLessons.find(l=>l.id==="fp2EigenProperties")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can you predict the image under a matrix raised to the hundredth power without multiplying out the matrix?",
  objective:"Prove and apply eigenvalue rules for linear combinations, powers, inverses, polynomials and matrices with a shared eigenvector.",
  success:"I can derive the scale from the defining equation and explain exactly when an inverse or a common vector is required.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Let ~A=\\begin{pmatrix}0&-2\\\\-1&-1\\end{pmatrix}~. Verify its two eigenpairs using ~(1,1)^T~ and ~(-2,1)^T~. Prove the inverse power rule for A. Use it to find the scale of ~A^{-3}+2A~ on each vector.",
  examples,notes:[
    ["Definition","Keep the original vector non-zero in every argument."],
    ["Powers","Use induction to show ~A^n\\mathbf v=\\lambda^n\\mathbf v~ for positive n."],
    ["Inverse","Establish invertibility before using a reciprocal."],
    ["Polynomial","A constant contributes a multiple of I."],
    ["Products","Pair the scales using one shared vector."]
  ]
});
