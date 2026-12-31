import {advancedLessons} from "./public-advanced-lessons";
import type {FP2EigenPairsModel} from "./public-fp2-two-by-two-eigenvectors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2EigenPairsModel>();
const a="fp2EigenPairsDirection",b="fp2EigenPairsRoot",c="fp2EigenPairsScale",d="fp2EigenPairsNull",e="fp2EigenPairsUnknown";
const start=(...v:number[])=>[...v,0];

section("Compare a vector and its image",undefined,10,[1,2,4],
  "A non-zero column ~\\mathbf v~ is an eigenvector of A if ~A\\mathbf v=\\lambda\\mathbf v~ for a single scalar ~\\lambda~. This scalar is its eigenvalue. A negative value reverses the direction. A zero value sends the vector to the origin. Check every coordinate with the same scalar.",
  ["The first component can mislead","For ~A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, the image of ~(1,1)^T~ is ~(3,3)^T~, giving eigenvalue 3. The image of ~(1,2)^T~ is ~(4,5)^T~. The first coordinate suggests 4 but the second would then need to be 8. This vector is not an eigenvector."]);
ask("Test the diagonal","Let ~A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~. Give the eigenvalue for ~(1,-1)^T~.",
  a,start(1,0),1,"Multiply out the two coordinates.",
  "The image is ~(2-1,1-2)^T=(1,-1)^T~.",
  "The vector is unchanged, so its scale is 1.");
ask("Interpret a reversal","A matrix sends ~(2,-2)^T~ to ~(-2,2)^T~. Give the associated eigenvalue.",
  a,start(-1,1),-1,"Compare signs as well as lengths.",
  "The image is the negative of the original non-zero vector.",
  "Both components give the same scale ~-1~.");
ask("Which input fails?","Which is not an eigenvector of ~\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~?",
  a,start(2,0),"~(2,1)^T~","Check whether the image is a scalar multiple.",
  "The first two vectors have images ~(6,6)^T~ and ~(-3,3)^T~ respectively.",
  "The third gives ~(5,4)^T~, whose components require different scales.",["~(2,2)^T~","~(-3,3)^T~","~(2,1)^T~"]);
ask("Avoid dividing by zero","Suppose ~A(0,3)^T=(0,-12)^T~. Find the eigenvalue.",
  a,start(0,0),-4,"Use the coordinate that is non-zero.",
  "The first row merely gives ~0=0~. The second gives ~3\\lambda=-12~.",
  "Thus ~\\lambda=-4~ and both coordinates agree.");
ask("Apply a shift","If ~A\\mathbf v=3\\mathbf v~ for non-zero ~\\mathbf v~, find the eigenvalue of ~A-2I~ for the same vector.",
  a,start(1,1),1,"Apply the new matrix to the eigenvector.",
  "We get ~(A-2I)\\mathbf v=3\\mathbf v-2\\mathbf v~.",
  "The resulting coefficient is 1.");

section("Find possible eigenvalues",undefined,10,[6,7,9,10],
  "Rewrite the defining equation as ~(A-\\lambda I)\\mathbf v=\\mathbf0~. An invertible matrix here would force ~\\mathbf v=\\mathbf0~, so require ~\\det(A-\\lambda I)=0~. For a two-by-two matrix this characteristic equation is ~\\lambda^2-(a+d)\\lambda+ad-bc=0~ with rows ~(a,b),(c,d)~.",
  ["A triangular example","For ~A=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix}~, the determinant is ~(2-\\lambda)(-1-\\lambda)~. Its roots are 2 and ~-1~. When ~\\lambda=2~, the first equation gives ~y=0~. When ~\\lambda=-1~, it gives ~3x+y=0~. Each root has its own line of eigenvectors, excluding the origin."]);
ask("Why a singular matrix?","Why must ~A-\\lambda I~ be singular at an eigenvalue?",
  b,start(2,0),"It must send a non-zero vector to zero","Rearrange the eigenvector equation.",
  "The homogeneous equation needs a non-zero solution.",
  "An inverse would force that vector to be zero, so the determinant must vanish.",["It must send a non-zero vector to zero","Every entry must vanish","A itself must have determinant zero"]);
ask("Form the characteristic polynomial","For ~A=\\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}~, write ~\\det(A-\\lambda I)=\\lambda^2+p\\lambda+q~. Enter p and q.",
  b,start(-1,0),[-7,10],"Subtract the trial value from the diagonal entries only.",
  "The determinant is ~(4-\\lambda)(3-\\lambda)-2~.",
  "Expanding gives ~\\lambda^2-7\\lambda+10~.","ordered");
ask("Find both eigenvalues","Give the eigenvalues of ~\\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}~ in increasing order.",
  b,start(1,1),[2,5],"Factor the monic quadratic.",
  "The characteristic equation is ~\\lambda^2-7\\lambda+10=0~.",
  "It factors as ~(\\lambda-2)(\\lambda-5)=0~, giving 2 and 5.","ordered");
ask("Check a trial value","For ~A=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix}~, find ~\\det(A-3I)~.",
  b,start(0,0),4,"Work down the diagonal.",
  "The shifted matrix has diagonal ~-1,-4~ and lower left entry zero.",
  "The determinant is 4, so 3 is not an eigenvalue.");
ask("Reject a mismatched vector","For ~A=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix}~, the value ~-1~ is an eigenvalue. Give the first component of ~A\\mathbf v-(-1)\\mathbf v~ for ~\\mathbf v=(1,0)^T~.",
  b,start(-1,1),3,"Check this vector specifically.",
  "Its image is ~(2,0)^T~ while ~-\\mathbf v=(-1,0)^T~.",
  "The first component of the difference is 3. An eigenvalue alone does not validate a proposed pair.");

section("Recover complete eigenpairs",undefined,11,[11,12,14,15],
  "For each root solve one independent equation of ~(A-\\lambda I)\\mathbf v=\\mathbf0~, then check the other. Give a non-zero representative. All non-zero scalar multiples also work. State which vector goes with each eigenvalue.",
  ["A symmetric matrix","With ~A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}~, solve ~(1-\\lambda)^2-4=0~ to obtain ~-1,3~. At ~-1~ the first row gives ~2x+2y=0~, so take ~(1,-1)^T~. At 3 it gives ~-2x+2y=0~, so take ~(1,1)^T~. Multiplication gives ~(-1,1)^T~ and ~(3,3)^T~ as required."]);
ask("Fix the first coordinate","For ~A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}~ and eigenvalue 3, find y for an eigenvector ~(4,y)^T~.",
  c,start(2,0),4,"Use the first row.",
  "The equation is ~4+2y=12~, giving ~y=4~.",
  "The second row yields ~8+4=12~, confirming it.");
ask("A negative eigenvalue","For ~A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}~ and ~\\lambda=-1~, give the eigenvector whose second component is 5. Enter both components.",
  c,start(1,1),[-5,5],"Use the relation between the two components.",
  "The shifted equations both reduce to ~x+y=0~.",
  "Setting ~y=5~ gives ~x=-5~. The image is ~(5,-5)^T~.","ordered");
ask("Scale without changing the value","Given ~A\\mathbf v=7\\mathbf v~ with ~\\mathbf v\\ne\\mathbf0~, what eigenvalue belongs to ~-3\\mathbf v~?",
  c,start(-2,0),7,"Use linearity before comparing.",
  "The new image is ~-3A\\mathbf v=-21\\mathbf v~.",
  "This equals ~7(-3\\mathbf v)~, so the eigenvalue stays 7.");
ask("The excluded vector","Why is the zero vector excluded from the definition of an eigenvector?",
  c,start(0,1),"It satisfies the equation for every scalar","Consider ~A\\mathbf0=\\lambda\\mathbf0~.",
  "Both sides are zero whatever scalar is chosen.",
  "Including this vector would make every scalar pass the test for every matrix.",["It has no image","It satisfies the equation for every scalar","Only negative eigenvalues send it to zero"]);
ask("Match a pair from the earlier polynomial","For ~A=\\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}~, choose eigenvectors with first component 2. Enter their second components for eigenvalues 2 and 5 respectively.",
  c,start(2,1),[-2,1],"Write ~8+2y=2\\lambda~.",
  "At 2 we get ~8+2y=4~, so ~y=-2~. At 5 we get ~8+2y=10~, so ~y=1~.",
  "The second row gives ~2-6=-4~ and ~2+3=5~, confirming both choices.","ordered");

section("Distinguish two different zeros",undefined,10,[16,17,19],
  "A zero eigenvalue is allowed. It means the matrix sends at least one non-zero vector to zero. Equivalently the original matrix is singular. The entire line of such vectors collapses to the origin, but only the non-zero vectors are eigenvectors.",
  ["One direction disappears","Take ~A=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}~. Its characteristic equation is ~\\lambda(\\lambda-2)=0~. The image of ~(1,-1)^T~ is zero, so it belongs to 0. The image of ~(1,1)^T~ is ~(2,2)^T~, so it belongs to 2. The zero input belongs to neither pair."]);
ask("Find the collapsed slope","If ~A=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}~, find m so that ~A(1,m)^T=\\mathbf0~.",
  d,start(-1,0),-1,"The two rows give the same condition.",
  "Both components of the image are ~1+m~.",
  "They vanish at ~m=-1~. The input is still non-zero.");
ask("Reverse two signs","With ~A=\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}~, find the eigenvalue belonging to ~(3,3)^T~.",
  d,start(1,1),0,"Compute both row differences.",
  "They give ~3-3=0~ and ~-3+3=0~.",
  "The non-zero vector maps to zero, hence the eigenvalue is 0.");
ask("Get the other eigenvalue","A two-by-two matrix has determinant zero and diagonal entries 5 and ~-2~. Find its non-zero eigenvalue.",
  d,start(1,0),3,"Use the sum and product of the roots.",
  "The characteristic equation is ~\\lambda^2-3\\lambda=0~.",
  "One root is 0 and the other is 3.");
ask("Recover a singular matrix","For which p does ~\\begin{pmatrix}2&p\\\\3&6\\end{pmatrix}~ have eigenvalue zero?",
  d,start(2,1),4,"Use the determinant of A.",
  "The condition is ~12-3p=0~.",
  "Thus ~p=4~. For example the matrix then kills ~(2,-1)^T~.");
ask("A zero component in the image","A matrix sends ~(1,2)^T~ to ~(0,4)^T~. Which statement is correct?",
  d,start(0,0),"The input is not an eigenvector","Compare the required scale in each row.",
  "The first component would need scale 0 while the second would need scale 2.",
  "No one scalar satisfies both components.",["The eigenvalue is zero","The eigenvalue is two","The input is not an eigenvector"]);

section("Work backwards from a pair",undefined,12,[21,22,24,26],
  "An unknown matrix entry can often be found by comparing components of ~A\\mathbf v=\\lambda\\mathbf v~ directly. If one row determines the eigenvalue, use it first. The trace and determinant give checks on the second eigenvalue.",
  ["One off-diagonal entry","Let ~A=\\begin{pmatrix}1&p\\\\0&-1\\end{pmatrix}~. If ~(1,1)^T~ is an eigenvector, row two gives ~\\lambda=-1~. Then ~1+p=-1~ gives ~p=-2~. The other eigenvalue is 1 with eigenvector ~(1,0)^T~. Verify both by multiplying."]);
ask("A specified slope","For ~A=\\begin{pmatrix}1&p\\\\0&-1\\end{pmatrix}~, determine p when ~(1,-1)^T~ is an eigenvector.",
  e,start(0,0),2,"Row two must scale the component ~-1~.",
  "The image is ~(1-p,1)^T~, requiring ~\\lambda=-1~.",
  "Then ~1-p=-1~ gives ~p=2~.");
ask("Determine two unknowns","For ~A=\\begin{pmatrix}3&p\\\\2&0\\end{pmatrix}~, suppose ~(2,1)^T~ is an eigenvector. Give the eigenvalue followed by p.",
  e,start(-1,0),[4,2],"The lower component of the image is known.",
  "The second row gives ~4=\\lambda~.",
  "The first row gives ~6+p=8~, so ~p=2~.","ordered");
ask("A fixed spectrum","For ~A=\\begin{pmatrix}1&p\\\\0&-1\\end{pmatrix}~, enter both eigenvalues in increasing order for any real p.",
  e,start(2,1),[-1,1],"Inspect the shifted triangular matrix.",
  "The characteristic determinant is ~(1-\\lambda)(-1-\\lambda)~.",
  "The two roots are ~-1,1~, independent of p.","ordered");
ask("Recover the trace","A two-by-two matrix has eigenvalues ~-2~ and 5. If the first diagonal entry is 7, find the second diagonal entry.",
  e,start(-2,0),-4,"Sum the two eigenvalues.",
  "The trace is ~-2+5=3~.",
  "The missing diagonal entry is ~3-7=-4~.");
ask("Use the product","A two-by-two matrix with eigenvalues ~-2~ and 5 has rows ~(1,p),(3,2)~. Find p.",
  e,start(1,1),4,"Equate the determinant to the product of the eigenvalues.",
  "The equation is ~2-3p=-10~.",
  "Solving gives ~p=4~. The trace is also correct since ~1+2=3~.");
ask("An unknown lower entry","The matrix ~\\begin{pmatrix}2&1\\\\p&3\\end{pmatrix}~ has eigenvalue 4. Find p and then give the second component of the corresponding eigenvector with first component 1.",
  e,start(1,0),[2,2],"Set the characteristic determinant at 4 equal to zero.",
  "We get ~(-2)(-1)-p=0~, giving ~p=2~.",
  "Row one gives ~2+y=4~, so ~y=2~. Row two gives ~2+6=8~, as required.","ordered");
ask("Distinct roots and directions","Suppose one non-zero vector is claimed to be an eigenvector of the same matrix with eigenvalues 2 and ~-3~. Subtraction gives ~k\\mathbf v=\\mathbf0~ with ~k=2-(-3)~. Find k.",
  e,start(0,1),5,"Both images must equal the same vector.",
  "Subtraction gives ~2\\mathbf v+3\\mathbf v=\\mathbf0~.",
  "As ~k=5\\ne0~, this forces the forbidden zero vector. The claim is impossible.");

section("Confirm both pairs",undefined,7,[28,29,30],
  "Match every eigenvalue with a non-zero vector and check the product. For a two-by-two matrix the sum and product of the eigenvalues must be the trace and determinant. These checks detect missing signs and mismatched vectors.",
  ["A final audit","For ~A=\\begin{pmatrix}0&2\\\\1&1\\end{pmatrix}~, the equation is ~\\lambda^2-\\lambda-2=0~. The roots are ~-1,2~. The images of ~(-2,1)^T~ and ~(1,1)^T~ are ~(2,-1)^T~ and ~(2,2)^T~. Their scales match the two roots. Sum 1 and product ~-2~ agree with the matrix."]);
ask("Exit · Solve the polynomial","For ~A=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}~, enter the eigenvalues in increasing order.",
  b,start(0,0),[1,5],"The characteristic equation is a difference of squares.",
  "Solve ~(3-\\lambda)^2-4=0~.",
  "Thus ~3-\\lambda=\\pm2~, giving 1 and 5.","ordered");
ask("Exit · Pair the smaller root","Give an eigenvector for eigenvalue 1 of ~\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}~ with first coordinate ~-3~.",
  c,start(-1,1),[-3,3],"Put the eigenvalue into the shifted system.",
  "The first equation gives ~2x+2y=0~, so ~y=-x~.",
  "Choosing ~x=-3~ gives ~(-3,3)^T~ and the second row agrees.","ordered");
ask("Exit · Interpret a singular pair","A non-zero vector ~\\mathbf v~ satisfies ~A\\mathbf v=\\mathbf0~ for a two-by-two matrix with trace ~-6~. Find the other eigenvalue.",
  d,start(-1,1),-6,"Identify the first eigenvalue and use the trace.",
  "The zero image gives eigenvalue 0.",
  "The other root must make the sum ~-6~, so it is ~-6~.");

export const fp2EigenPairsDeck=assemble(advancedLessons.find(l=>l.id==="fp2EigenPairs")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can the same matrix reverse one direction, stretch another or send a non-zero vector to zero?",
  objective:"Derive the characteristic equation and find both eigenpairs of a two-by-two real matrix with distinct real roots.",
  success:"I can test the two coordinates, justify the determinant condition and pair each root with a non-zero eigenvector.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"For ~A=\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}~ find both eigenvalues. Give an eigenvector for each. Find the eigenvalues of ~A-3I~ without expanding another determinant.",
  examples,notes:[
    ["Definition","A single scale factor must work in every component of a non-zero vector."],
    ["Characteristic equation","Use ~\\det(A-\\lambda I)=0~."],
    ["Directions","Non-zero multiples of an eigenvector have the same eigenvalue."],
    ["Zero","The eigenvalue may be zero. The eigenvector may not."],
    ["Verification","Multiply every proposed vector by the original matrix."]
  ]
});
