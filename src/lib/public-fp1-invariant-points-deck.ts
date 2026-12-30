import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InvariantPointsModel} from "./public-fp1-invariant-points-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InvariantPointsModel>();
const a="fp1FixedTest",b="fp1FixedTurn",c="fp1FixedPair",d="fp1FixedParameter",e="fp1FixedLevel";
const start=(...v:number[])=>[...v,0];

section("Test a single point",undefined,10,[1,2,4],
  "An invariant point, or fixed point, has exactly the same coordinates after the transformation. Both changes ~X-x~ and ~Y-y~ must be zero. The origin is always fixed by a matrix acting on position vectors.",
  ["One coordinate agrees","The rule ~(x,y)\\mapsto(x-2y,y)~ takes ~(3,1)~ to ~(1,1)~. The height agrees but the point has moved. For fixed points solve ~x-2y=x~ and ~y=y~. This gives ~y=0~ with no restriction on x, so the whole x-axis is fixed pointwise."]);
ask("Test both coordinates","A map sends ~(x,y)~ to ~(x+y,y)~. Give the horizontal and vertical changes for ~(2,2)~ in that order.",
  a,start(2,0),[2,0],"Subtract the starting point from the image.",
  "The image is ~(4,2)~.",
  "Subtract ~(2,2)~ to get changes ~2,0~. The point moves.","ordered");
ask("A point on a vertical path","For which h is ~(2,h)~ fixed by the transformation ~X=x+y, Y=y~?",
  a,start(0,0),0,"Write the two output coordinates.",
  "They are ~2+h,h~. The height already agrees.",
  "For ~2+h=2~ we need ~h=0~.");
ask("A vertical stretch","The matrix ~\\begin{pmatrix}1&0\\\\0&3/2\\end{pmatrix}~ acts on ~(2,-2)~. Give the change in y.",
  a,start(-2,1),-1,"Use image height minus original height.",
  "The image height is ~-3~.",
  "The change is ~-3-(-2)=-1~, so this point moves.");
ask("Name the full fixed set","What is the complete set of fixed points of ~(x,y)\\mapsto(x,3y/2)~?",
  a,start(1,1),"The x-axis","Which equation restricts the original coordinates?",
  "The first coordinate agrees for all x. The other equation is ~3y/2=y~.",
  "Hence ~y=0~ and x is arbitrary, giving the x-axis.",["The y-axis","The x-axis","Only O","The entire plane"]);
ask("Count points in a window","For the map ~(x,y)\\mapsto(x+y,y)~, how many fixed points have both coordinates integers in ~[-3,3]~?",
  a,start(3,0),7,"First find every fixed point without the window.",
  "The condition is ~y=0~.",
  "The possible x-values are the seven integers from ~-3~ to 3 inclusive.");

section("Use the difference from the identity",undefined,10,[6,7,9,10],
  "For a position vector ~\\mathbf p~, solve ~M\\mathbf p=\\mathbf p~ as ~(M-I)\\mathbf p=\\mathbf0~. If ~M-I~ is invertible the only solution is O. When ~M-I~ is zero every point is fixed.",
  ["Rotation through a half turn","For ~M=-I~, the difference is ~-2I~ with determinant 4. Thus ~-2\\mathbf p=\\mathbf0~ requires ~\\mathbf p=\\mathbf0~. The transformation fixes O alone even though every line through O maps onto itself."]);
ask("Subtract the right matrix","Given ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, give the diagonal entries of ~M-I~ in order.",
  b,start(2,0),[-1,-1],"Only the diagonal changes.",
  "Subtract one from each diagonal zero.",
  "The diagonal of the difference is ~-1,-1~.","ordered");
ask("Apply the determinant test","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, calculate ~\\det(M-I)~.",
  b,start(3,0),2,"Form the difference before taking its determinant.",
  "Its two rows are ~(-1,-1)~ and ~(1,-1)~.",
  "The determinant is ~1-(-1)=2~.");
ask("Count fixed points of a rotation","How many fixed points does a quarter turn anticlockwise about O have in the whole plane?",
  b,start(0,0),1,"Solve the two coordinate equations together.",
  "The conditions are ~x=-y~ and ~y=x~, so ~x=-x~.",
  "They force ~x=y=0~, giving exactly one point.");
ask("An exceptional zero matrix","If ~M-I~ is the two by two zero matrix, which points are fixed by M?",
  b,start(1,1),"Every point","Recover M before interpreting the equation.",
  "Adding I gives ~M=I~.",
  "Every column is unchanged by the identity.",["Only O","A single line through O","Every point","No points"]);
ask("Which determinant matters?","A map has matrix ~M=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}~. How many non-zero fixed points exist?",
  b,start(-1,0),0,"Find the determinant of the difference from I.",
  "The matrix ~M-I~ has diagonal ~1,2~ and determinant 2.",
  "Only O solves the fixed-point equation. There are no non-zero fixed points.");

section("Solve both equations",undefined,11,[11,12,14,15],
  "A non-zero row of ~M-I~ gives a candidate line through O. Substitute into the second row. If that equation follows automatically, the entire line is fixed.",
  ["Check dependence","For ~M=\\begin{pmatrix}3&-1\\\\4&-1\\end{pmatrix}~, the equations are ~2x-y=0~ and ~4x-2y=0~. The second is twice the first. Hence all points on ~y=2x~ are fixed. Direct substitution of ~(t,2t)~ confirms the result for every real t."]);
ask("Find the candidate slope","For ~M=\\begin{pmatrix}2&-1\\\\2&-1\\end{pmatrix}~, the fixed points form a line. Find its gradient.",
  c,start(1,0),1,"Set each output equal to its corresponding input.",
  "The equations are ~x-y=0~ and ~2x-2y=0~.",
  "Both give ~y=x~, with gradient 1.");
ask("A singular map with many fixed points","For ~M=\\begin{pmatrix}2&-1\\\\2&-1\\end{pmatrix}~, calculate ~\\det M~.",
  c,start(2,0),0,"Use the original matrix this time.",
  "The two rows of M coincide.",
  "Thus ~\\det M=0~. This is consistent with a line of fixed points.");
ask("Follow a point twice","The map sends ~(x,y)~ to ~(2x-y,2x-y)~. Find the image of ~(1,3)~ after two applications.",
  c,start(3,0),[-1,-1],"After the first step the coordinates agree.",
  "The first image is ~(-1,-1)~.",
  "Every point on ~y=x~ is fixed, so the second image is again ~(-1,-1)~.","ordered");
ask("Test a misleading candidate","For ~M=\\begin{pmatrix}2&-1\\\\1&-1\\end{pmatrix}~, the point ~(1,1)~ satisfies the first fixed-point equation. What is the image y-coordinate?",
  c,start(1,1),0,"Use the second row separately.",
  "The second row gives ~x-y=1-1=0~.",
  "The image is ~(1,0)~, so the proposed point is not fixed.");
ask("Find the surviving point","For ~M=\\begin{pmatrix}2&-1\\\\1&-1\\end{pmatrix}~, give the coordinates of its unique fixed point.",
  c,start(-1,1),[0,0],"Solve ~x-y=0~ and ~x-2y=0~.",
  "Subtracting the equations gives ~y=0~.",
  "Then ~x=0~ and only the origin survives.","ordered");

section("Find exceptional parameters",undefined,10,[16,17,19],
  "For non-zero fixed points require ~\\det(M-I)=0~. Substitute each parameter value back. Distinguish one equation for a line from two identities for the whole plane.",
  ["A parameter with two outcomes","For ~M=\\begin{pmatrix}k&1\\\\0&k\\end{pmatrix}~, the determinant of ~M-I~ is ~(k-1)^2~. At ~k=1~, the first equation gives ~y=0~ and the second is automatic. At every other k the only fixed point is O."]);
ask("Build the condition","For ~M=\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~, write ~\\det(M-I)=k^2+ak+b~. Give ~a,b~.",
  d,start(1,0),[-2,0],"Subtract the identity on the diagonal.",
  "The determinant is ~(k-1)^2-1~.",
  "Expanding gives ~k^2-2k~, so ~a=-2~ and ~b=0~.","ordered");
ask("Find every exceptional value","For ~M=\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~, give all k admitting a non-zero fixed point in increasing order.",
  d,start(0,0),[0,2],"Factor the determinant condition.",
  "Solve ~(k-1)^2-1=k(k-2)=0~.",
  "The two values are 0 and 2. Both make the two equations dependent.","ordered");
ask("Use the smaller root","For ~M=\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~ at ~k=0~, find the gradient of the fixed line.",
  d,start(0,0),1,"Check how the two coordinates change.",
  "The rule becomes ~(x,y)\\mapsto(y,x)~.",
  "The coordinates must be equal. Thus ~y=x~ and the gradient is 1.");
ask("Use the larger root","For ~M=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~, find the gradient of the line of fixed points.",
  d,start(2,1),-1,"Subtract matching coordinates.",
  "Both conditions reduce to ~x+y=0~.",
  "Hence ~y=-x~, with gradient ~-1~.");
ask("A different family","The matrix ~\\begin{pmatrix}k&3\\\\2&2\\end{pmatrix}~ fixes a non-zero point. Find k.",
  d,start(-2,0),7,"Use the determinant of ~M-I~.",
  "The equation is ~(k-1)(1)-6=0~.",
  "It gives ~k=7~. Both equations then require ~2x+y=0~.");

section("A fixed point or an invariant line",undefined,12,[21,22,24,26],
  "A line is invariant when its image is that same line. Its points may move. A line of fixed points requires every point to remain at its own coordinates.",
  ["Motion along a line","Under ~(x,y)\\mapsto(x+2y,y)~, a point ~(t,3)~ goes to ~(t+6,3)~. Every real x-coordinate is still reached as t varies, so ~y=3~ is invariant. No point on it is fixed, because the displacement is six. On ~y=0~ every point is fixed."]);
ask("Measure a slide","For ~X=x+y, Y=y~, find the signed horizontal change for a point on ~y=2~.",
  e,start(2,0),2,"Subtract x from X.",
  "The difference is ~X-x=y~.",
  "Substituting ~y=2~ gives a change of 2.");
ask("An invariant line without fixed points","Under ~(x,y)\\mapsto(x+y,y)~, how many points on ~y=-1~ are fixed?",
  e,start(-1,0),0,"Parametrise the line as ~(t,-1)~.",
  "The image is ~(t-1,-1)~.",
  "The first coordinate always changes. No point on the line is fixed.");
ask("Identify a fixed horizontal line","For ~X=x+y, Y=y~, the line ~y=h~ is fixed pointwise. Find h.",
  e,start(0,0),0,"Require ~X=x~ for every x on that line.",
  "The change in x is h for every point.",
  "The change vanishes exactly at ~h=0~.");
ask("A single fixed point on an invariant line","The map sends ~(x,y)~ to ~(2x,y)~. Give the unique fixed point on ~y=3~.",
  e,start(3,1),[0,3],"Both coordinates must agree.",
  "Solving ~2x=x~ gives ~x=0~.",
  "The prescribed height is 3, so the point is ~(0,3)~.","ordered");
ask("Check that a whole line is reached","Under ~(x,y)\\mapsto(2x,y)~, what x-coordinate on the line ~y=1~ maps to the point ~(7,1)~?",
  e,start(1,1),"7/2","Solve for the source before considering invariance.",
  "For an arbitrary target ~(u,1)~, the source is ~(u/2,1)~.",
  "With ~u=7~, the original horizontal coordinate is ~7/2~.");
ask("Choose the precise description","Under ~(x,y)\\mapsto(2x,y)~, which statement about ~y=-2~ is true?",
  e,start(-2,1),"The line is invariant with one fixed point","Check where the parameter can go.",
  "The map sends ~(t,-2)~ to ~(2t,-2)~, covering the whole line.",
  "Only ~t=0~ is unchanged. This gives one fixed point on the invariant line.",["Every point is fixed","The line is invariant with one fixed point","The line moves to a parallel line","There is no fixed point on it"]);
ask("Check a claim about pairs","A linear map fixes both ~(1,2)~ and ~(2,1)~. How many points in the set ~\\{(1,0),(0,1),(3,3)\\}~ must be fixed?",
  e,start(2,0),3,"Determine whether the two fixed columns are independent.",
  "The determinant of the two given columns is ~1-4=-3~. They span the plane.",
  "Every linear combination is fixed. All three listed points must be fixed.");

section("Exit check",undefined,7,[28,29,30],
  "Start by subtracting the identity. Check each exceptional case in the original coordinate equations and state the full fixed set.",
  ["A collapse onto the fixed line","For ~M=\\begin{pmatrix}1&0\\\\3&0\\end{pmatrix}~, every point maps to ~(x,3x)~. A point in this image maps to itself on the next application. The fixed set is precisely ~y=3x~."]);
ask("Exit · a horizontal shear","A shear sends ~(x,y)~ to ~(x-4y,y)~. For which m is ~(5,m)~ fixed?",
  a,start(1,0),0,"Require a zero horizontal displacement.",
  "The displacement is ~-4m~.",
  "Solving ~-4m=0~ gives ~m=0~.");
ask("Exit · find the fixed gradient","For ~M=\\begin{pmatrix}4&-1\\\\6&-1\\end{pmatrix}~, find the gradient of the line fixed pointwise.",
  c,start(2,0),3,"Check whether the second equation repeats the first.",
  "The equations are ~3x-y=0~ and ~6x-2y=0~.",
  "They both give ~y=3x~, so the gradient is 3.");
ask("Exit · a prescribed point","For which k does ~\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}~ fix ~(3,-3)~?",
  d,start(2,1),2,"Substitute the actual coordinates.",
  "The first coordinate requires ~3k-3=3~, giving ~k=2~.",
  "The second then becomes ~3-6=-3~, confirming the value.");

export const fp1InvariantPointsDeck=assemble(advancedLessons.find(l=>l.id==="fp1InvariantPoints")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can a transformation move every point on a line while leaving the line itself unchanged?",
  objective:"Solve the fixed-point equations, find exceptional parameter values and distinguish pointwise invariance from line invariance.",
  success:"I can justify whether the fixed set is the origin, a full line or the entire plane.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Invariant points",
  homework:"Find the fixed set of ~\\begin{pmatrix}3&-1\\\\6&-2\\end{pmatrix}~. Find all real k for which ~\\begin{pmatrix}k&2\\\\2&k\\end{pmatrix}~ has non-zero fixed points and give the corresponding lines. Describe the motion of every point on ~y=4~ under ~X=x-3y, Y=y~.",
  examples,notes:[
    ["Definition","A fixed point has zero displacement in both coordinates."],
    ["Difference","Form ~M-I~ by subtracting one from each diagonal entry only."],
    ["Only O","If ~\\det(M-I)\\ne0~, no non-zero point is fixed."],
    ["Exceptional cases","A zero determinant of ~M-I~ requires a check for a line or the entire plane."],
    ["Lines","An invariant line can contain points that move."]
  ]
});
