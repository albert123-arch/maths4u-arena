import {advancedLessons} from "./public-advanced-lessons";
import type {FP1MixedMatricesModel} from "./public-fp1-matrix-mixed-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1MixedMatricesModel>();
const a="fp1MixRect",b="fp1MixInverse",c="fp1MixOrder",d="fp1MixArea",e="fp1MixFamily";
const start=(...v:number[])=>[...v,0];

section("Choose the product",undefined,10,[1,2,4],
  "Read the dimensions before multiplying. When only one entry is needed, identify its row and column. Take a determinant only after obtaining a square matrix.",
  ["Two routes through a pair of matrices","Let ~U=\\begin{pmatrix}1&0&2\\\\0&1&1\\end{pmatrix}~ and ~V=\\begin{pmatrix}2&1\\\\1&0\\\\0&1\\end{pmatrix}~. Then ~UV=\\begin{pmatrix}2&3\\\\1&1\\end{pmatrix}~ has determinant ~-1~. The reverse product has order ~3\\times3~ and its last column is twice the first plus the second. It is singular."]);
ask("From two rectangular arrays","Given ~A=\\begin{pmatrix}1&2&-1\\\\0&1&2\\end{pmatrix}~ and ~B=\\begin{pmatrix}1&0\\\\2&1\\\\0&1\\end{pmatrix}~, give the first row of AB in order.",
  a,start(1,0),[5,1],"Use row one of A twice.",
  "Against the first column we obtain ~1+4+0=5~.",
  "Against the second column we get ~0+2-1=1~. The row is ~(5,1)~.","ordered");
ask("Complete the determinant","The first row of AB is ~(5,1)~. The second row of A is ~(0,1,2)~ and ~B=\\begin{pmatrix}1&0\\\\2&1\\\\0&1\\end{pmatrix}~. Calculate ~\\det(AB)~.",
  a,start(3,0),13,"First build the second row of AB.",
  "The missing entries are ~0+2+0=2~ and ~0+1+2=3~.",
  "Thus ~\\det(AB)=5(3)-1(2)=13~.");
ask("One altered cell","A rectangular product has form ~P=\\begin{pmatrix}5&2+t\\\\2&3\\end{pmatrix}~. Find t if the product is singular.",
  a,start(1,1),"11/2","Make the two diagonal products equal.",
  "A zero determinant gives ~15-2(2+t)=0~.",
  "Solving ~11-2t=0~ gives ~t=11/2~.");
ask("The reverse product","A is ~2\\times3~ and B is ~3\\times2~. The third column of A is twice its first column. What must be true of BA?",
  a,start(2,0),"It is singular of order three","Ask what left multiplication does to the column relation.",
  "BA is ~3\\times3~. Multiplying by B takes the third column to twice the new first column.",
  "The columns are dependent, so this square product has determinant zero.",["It has no determinant","It is an identity matrix","It is singular of order three","It is non-singular of order two"]);
ask("Use the result as a map","A product ~AB=\\begin{pmatrix}5&3\\\\2&3\\end{pmatrix}~ represents a plane map. A triangle has image area 54. Find its original area.",
  a,start(0,1),6,"Distinguish the forward map from its inverse.",
  "The area factor is ~\\lvert15-6\\rvert=9~.",
  "Divide the image area by this factor to obtain ~54/9=6~.");

section("Turn an identity into an inverse",undefined,10,[6,7,9,10],
  "Bring the identity term to one side. Factor the other side and divide by the correct non-zero scalar. Check both the sign and the order.",
  ["A shortcut for three rows","Suppose ~T^2+2T=8I~ for a square matrix of order three. Factor to obtain ~T(T+2I)=8I~. Then ~T^{-1}=(T+2I)/8~. The factors commute here because the second factor is a polynomial in T."]);
ask("Inspect a square","For ~A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}~ give the diagonal of ~A^2~ from top to bottom.",
  b,start(0,0),[5,2],"Multiply full rows by full columns.",
  "The first diagonal entry is ~2^2+1^2=5~.",
  "The other is ~1^2+1^2=2~.","ordered");
ask("Use the identity","If ~A^2-3A+I=0~, which expression must be ~A^{-1}~?",
  b,start(1,0),"~3I-A~","Aim for a product equal to I.",
  "Rearrange as ~3A-A^2=I~ and factor.",
  "Since ~A(3I-A)=I~, the inverse is ~3I-A~.",["~3I-A~","~A-3I~","~3A-I~","~A+3I~"]);
ask("Scale before reading an entry","For ~A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, use ~A^2-4A+3I=0~ to find the lower left entry of ~A^{-1}~.",
  b,start(2,1),"-1/3","An off-diagonal entry of ~4I~ is zero.",
  "From ~A(4I-A)=3I~ we get ~A^{-1}=(4I-A)/3~.",
  "Its lower left entry is ~(0-1)/3=-1/3~.");
ask("Solve a system in one step","A matrix T satisfies ~T^2+2T=8I~. Given ~T\\mathbf b=(6,-2,10)^{\\mathsf T}~ and ~\\mathbf b=(1,5,3)^{\\mathsf T}~, solve ~T\\mathbf x=\\mathbf b~. Give the three components in order.",
  b,start(3,1),[1,1,2],"Use the identity to write the inverse as a polynomial.",
  "We have ~\\mathbf x=(T\\mathbf b+2\\mathbf b)/8~.",
  "The numerator is ~(8,8,16)^{\\mathsf T}~, giving ~(1,1,2)^{\\mathsf T}~.","ordered");
ask("Invert three stages","Non-singular square matrices A, B and C have the same order. If ~ABC\\mathbf x=\\mathbf y~, which product should act on ~\\mathbf y~ to recover ~\\mathbf x~?",
  b,start(0,0),"~C^{-1}B^{-1}A^{-1}~","Undo the last action first.",
  "Apply ~A^{-1}~ first, obtaining ~BC\\mathbf x~.",
  "Next apply ~B^{-1}~ and then ~C^{-1}~. The resulting product is ~C^{-1}B^{-1}A^{-1}~.",["~A^{-1}B^{-1}C^{-1}~","~C^{-1}B^{-1}A^{-1}~","~B^{-1}A^{-1}C^{-1}~","~CAB~"]);

section("Follow a composite map",undefined,11,[11,12,14,15],
  "Track one point through the maps in time order. Then write the product and use its columns to check the result.",
  ["A reflection following a stretch","Stretch by factor 3 in the x-direction and then reflect in ~y=x~. The point ~(x,y)~ goes to ~(3x,y)~ and then ~(y,3x)~. The matrix is ~\\begin{pmatrix}0&1\\\\3&0\\end{pmatrix}~. Reversing the order would give ~(3y,x)~."]);
ask("Two actions on P","Shear via ~S:(x,y)\\mapsto(x+2y,y)~, then reflect in the y-axis. Give the image of ~P=(1,1)~.",
  c,start(2,0),[-3,1],"Reflect the result of the shear.",
  "First P goes to ~(3,1)~.",
  "Negate the first coordinate to get ~(-3,1)~.","ordered");
ask("Reverse the order","Reflect ~(1,1)~ in the y-axis, then apply ~S:(x,y)\\mapsto(x+2y,y)~. Give the final coordinates.",
  c,start(2,1),[1,1],"Write the intermediate point.",
  "Reflection gives ~(-1,1)~.",
  "The shear gives ~(-1+2,1)=(1,1)~. This particular point returns to its starting position.","ordered");
ask("Recover a shear","A shear ~X=x+ky, Y=y~ followed by reflection in the y-axis sends ~(2,3)~ to ~(4,3)~. Find k.",
  c,start(-2,0),-2,"Reverse the reflection to locate the intermediate point.",
  "Before reflection the point was ~(-4,3)~.",
  "Thus ~2+3k=-4~, giving ~k=-2~.");
ask("An invariant direction of the composite","A horizontal shear of factor 1 followed by reflection in the y-axis gives ~X=-x-y, Y=y~. Find the non-zero finite gradient of an invariant line through O.",
  c,start(1,0),-2,"Use the image of ~(1,m)~ and retain the zero root until the end.",
  "We need ~m=m(-1-m)~, so ~m(m+2)=0~.",
  "The non-zero root is ~-2~. The direction ~(1,-2)~ maps to itself.");
ask("When can order be ignored?","For which k do the shear ~S:(x,y)\\mapsto(x+ky,y)~ and reflection in the y-axis give identical composites in either order for every point?",
  c,start(-1,1),0,"Compare the coefficients of y in the two first coordinates.",
  "The composite first coordinates are ~-x-ky~ and ~-x+ky~. Their second coordinates agree.",
  "Hence ~-k=k~, giving ~k=0~. The shear is then the identity.");

section("Interpret both signs",undefined,10,[16,17,19],
  "A determinant provides a test for collapse, orientation and area. An area alone may lead to more than one equation.",
  ["Two determinant equations","If ~D=\\begin{pmatrix}t&2\\\\1&1\\end{pmatrix}~ maps area 5 to area 15, then ~\\lvert t-2\\rvert=3~. Thus ~t=5~ or ~t=-1~. Only the latter reverses orientation."]);
ask("Locate both collapses","Find in increasing order both values of k for which ~M=\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~ maps a triangle of positive area to a line segment.",
  d,start(1,0),[-1,1],"Require zero image area.",
  "The determinant is ~k^2-1~. A zero determinant requires ~k=\\pm1~.",
  "Both matrices have non-zero columns on one line, so both values ~-1,1~ cause a line image.","ordered");
ask("Identify the motion","At ~k=0~ the matrix ~\\begin{pmatrix}k&-1\\\\-1&k\\end{pmatrix}~ represents which transformation?",
  d,start(0,1),"Reflection in the line ~y=-x~","Test a point on each diagonal.",
  "The image is ~(-y,-x)~. Points on ~y=-x~ stay fixed.",
  "The perpendicular direction ~(1,1)~ is reversed. This identifies reflection in ~y=-x~.",["A half-turn about O","Reflection in the x-axis","Reflection in the y-axis","Reflection in the line ~y=-x~"]);
ask("A determinant and an inverse","For ~A=\\begin{pmatrix}-2&1\\\\1&-2\\end{pmatrix}~ find the first row of its inverse in order.",
  d,start(-2,0),["-2/3","-1/3"],"Use the signed determinant in the inverse formula.",
  "The determinant is ~4-1=3~. Interchange the diagonal entries and negate both others.",
  "Dividing by 3 gives first row ~(-2/3,-1/3)~.","ordered");
ask("How many real parameters?","For how many real values of k does ~\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~ send area 8 to area 4?",
  d,start(2,0),4,"Solve both signed equations before counting roots.",
  "We need ~\\lvert k^2-1\\rvert=1/2~, giving ~k^2=3/2~ or ~k^2=1/2~.",
  "Both positive right sides yield two distinct real roots. There are four in all.");
ask("A second area restriction","The determinant of a map is ~k^2-1~. The map reverses orientation and preserves area. Find k.",
  d,start(0,0),0,"Choose the correct signed area factor.",
  "Orientation reversal requires ~k^2-1=-1~.",
  "This gives ~k^2=0~, so only ~k=0~ works.");

section("Link direction, position and area",undefined,12,[21,22,24,26],
  "Keep earlier results visible through a chain of deductions. Test an invariant line separately from its fixed points.",
  ["An offset gives a further test","Consider ~X=3x+y, Y=kx+2y~. The line ~y=x~ is invariant when ~k+2=4~, so ~k=2~. Now ~Y-X=y-x~ for every point. Each parallel line is preserved and the area factor is ~6-2=4~."]);
ask("Fit a diagonal","Under ~X=2x+y, Y=kx+2y~ the line ~y=x~ is invariant. Find k.",
  e,start(1,0),1,"Use a direction vector with equal entries.",
  "The image of ~(1,1)~ is ~(3,k+2)~. Its coordinates must agree.",
  "Thus ~k=1~. The multiplier is 3, so the line remains a line.");
ask("A preserved difference","For ~X=2x+y, Y=x+2y~ find the value of ~Y-X~ on ~y=x+7~.",
  e,start(1,1),7,"Subtract without first substituting a particular point.",
  "The difference simplifies to ~Y-X=y-x~.",
  "The original difference is 7, so the image difference is 7 for every point.");
ask("Find the stationary point","For ~X=2x+y, Y=x+2y~ give the fixed point on ~y=x+6~. Enter x then y.",
  e,start(1,1),[-3,3],"The fixed points satisfy one linear condition.",
  "Both fixed equations give ~x+y=0~.",
  "Substitute ~y=x+6~ to obtain ~2x=-6~, giving ~(-3,3)~.","ordered");
ask("Recover an original area","Under ~M=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~ a triangle maps to one of area 33. What was the original area?",
  e,start(1,0),11,"Find the scale of M, then undo it.",
  "The determinant is ~4-1=3~.",
  "The inverse has area factor ~1/3~, so the original area is ~33/3=11~.");
ask("Reverse the motion of a point","Under ~X=2x+y, Y=x+2y~, a point maps to ~(9,12)~. Give its original coordinates in order.",
  e,start(1,1),[2,5],"Use the preserved difference or the inverse matrix.",
  "Subtracting gives ~y-x=3~, so ~y=x+3~.",
  "Now ~3x+3=9~, giving ~x=2~ and ~y=5~.","ordered");
ask("Change the condition","For which k is ~M=\\begin{pmatrix}2&1\\\\k&2\\end{pmatrix}~ singular?",
  e,start(4,0),4,"A singularity check uses M itself.",
  "The determinant is ~4-k~.",
  "Setting it equal to zero gives ~k=4~. The two image coordinates then satisfy ~Y=2X~.");
ask("A different determinant","For which k does ~M=\\begin{pmatrix}2&1\\\\k&2\\end{pmatrix}~ have a non-zero fixed point?",
  e,start(2,0),1,"A fixed-point equation uses ~M-I~.",
  "Here ~\\det(M-I)=1-k~. A non-zero solution requires ~k=1~.",
  "At that value the equations reduce to ~x+y=0~, which contains non-zero points.");

section("Exit check",undefined,7,[28,29,30],
  "Select a method from the required output. Verify an inverse, follow a point and include every invariant direction.",
  ["A last independent check","A linear map sends ~(1,0)~ to ~(1,2)~ and ~(0,1)~ to ~(-2,1)~. Its matrix has determinant 5. The images of those unit vectors are perpendicular with length ~\\sqrt5~, so the area scale is also ~\\sqrt5\\cdot\\sqrt5=5~."]);
ask("Exit · an inverse entry","A matrix A of order three satisfies ~A^2-5A=6I~. Its bottom right entry is 2. Find the bottom right entry of ~A^{-1}~.",
  b,start(3,1),"-1/2","Factor A out of the identity.",
  "From ~A(A-5I)=6I~ obtain ~A^{-1}=(A-5I)/6~.",
  "The required entry is ~(2-5)/6=-1/2~.");
ask("Exit · follow a point","Reflect ~(3,-2)~ in the y-axis and then apply the shear ~X=x+3y, Y=y~. Give the final coordinates.",
  c,start(1,1),[-9,-2],"Carry out the operations in the specified order.",
  "The reflection gives ~(-3,-2)~.",
  "The shear gives ~(-3-6,-2)=(-9,-2)~.","ordered");
ask("Exit · a missed direction","How many distinct invariant lines pass through O under ~X=2x, Y=3x-y~?",
  e,start(0,1),2,"Remember the possibility of a vertical line.",
  "For finite gradient m, ~3-m=2m~ gives only ~m=1~.",
  "The vertical direction maps to ~(0,-1)~, also non-zero and vertical. There are two invariant lines.");

export const fp1MixedMatricesDeck=assemble(advancedLessons.find(l=>l.id==="fp1MixedMatrices")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Can two transformations have the same area scale and still carry the same point to different places?",
  objective:"Choose and connect rectangular products, inverse identities, composite maps, determinant conditions and invariant lines.",
  success:"I can select the right matrix calculation, check all parameter cases and interpret the result geometrically.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Mixed problems",
  homework:"Find the inverse of ~\\begin{pmatrix}1&2&0\\\\0&1&3\\\\0&0&1\\end{pmatrix}~ and verify the product. Reflect in the y-axis after a horizontal shear of factor 2 and find all invariant lines through O. For ~X=2x+y, Y=kx+2y~, find all k that double area and decide which reverse orientation.",
  examples,notes:[
    ["Order","Use the inner dimensions for compatibility and the outer dimensions for the result."],
    ["Identity","Factor out the matrix before dividing by a non-zero scalar."],
    ["Composition","The rightmost factor acts first on a column."],
    ["Area","Use the absolute determinant for size and its sign for orientation."],
    ["Invariance","Test ~M-I~ for fixed points. Test a whole line, including image coverage, for line invariance."]
  ]
});
