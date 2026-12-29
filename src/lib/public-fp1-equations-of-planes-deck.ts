import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PlaneEquationsModel} from "./public-fp1-equations-of-planes-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PlaneEquationsModel>();
const point="fp1PlaneConstant",test="fp1PlanePoint",span="fp1PlaneSpan",three="fp1PlaneCorners",free="fp1PlaneFree";
const start=(...v:number[])=>[...v,0];

section("Fix a plane with a point and a normal",undefined,10,[1,2,4],
  "Let ~\\mathbf r=x\\mathbf i+y\\mathbf j+z\\mathbf k~ be the position vector of a variable point P. A plane through a fixed point A with position vector ~\\mathbf a~ and non-zero normal ~\\mathbf n~ satisfies ~ (\\mathbf r-\\mathbf a)\\cdot\\mathbf n=0~ because every displacement AP in it is perpendicular to n. Hence ~\\mathbf r\\cdot\\mathbf n=d~ where ~d=\\mathbf a\\cdot\\mathbf n~. The components of the normal become the coefficients in ~ax+by+cz=d~.",
  ["Use a fixed point","A plane passes through ~A(2,-1,3)~ with normal ~\\mathbf n=\\mathbf i+3\\mathbf j-2\\mathbf k~. Then ~d=2+3(-1)-2(3)=-7~. The equation is ~x+3y-2z=-7~. The normal does not need to have unit length."]);
ask("Find the constant","A plane goes through ~A(1,0,1)~ and has normal ~\\mathbf n=2\\mathbf i-\\mathbf j+2\\mathbf k~. Find d in ~\\mathbf r\\cdot\\mathbf n=d~.",
  point,start(8,1,0),4,"Substitute the position of A into the scalar product.",
  "Multiply the corresponding components of the position vector and the normal.",
  "The constant is ~d=2(1)-0+2(1)=4~.");
ask("Read a normal","A plane has equation ~4x-3y+2z=11~. Enter the x, y and z components of the normal given directly by these coefficients.",
  point,start(8,-1,0),[4,-3,2],"The coefficients carry their signs.",
  "Expanding ~\\mathbf r\\cdot\\mathbf n~ gives the sum of the three coordinate products.",
  "The coefficients give ~\\mathbf n=4\\mathbf i-3\\mathbf j+2\\mathbf k~. The constant 11 fixes the location of the plane.","ordered");
ask("Reverse the orientation","Keep the plane ~2x-y+2z=6~ and write it as ~\\mathbf r\\cdot(-2\\mathbf i+\\mathbf j-2\\mathbf k)=d~. Find d.",
  point,start(10,2,1),-6,"A reversal multiplies every coefficient by −1.",
  "The whole left side is the negative of the original expression.",
  "Apply the same factor to the right side, giving ~d=-6~.");
ask("Recognise the same plane","Which equation represents the plane ~2x-y+2z=4~?",
  point,start(10,1,1),"−4x + 2y − 4z = −8","Compare all coefficients and the constant using one multiplier.",
  "Multiplying both sides by −2 yields ~-4x+2y-4z=-8~.",
  "A different scale for the constant would change the plane. Changing just one sign could also change its direction.",
  ["4x − 2y + 4z = 4","−4x + 2y − 4z = −8","2x + y + 2z = 4","−2x + y − 2z = 4"]);
ask("Pass through the origin","A plane through ~A(1,0,h)~ has normal ~2\\mathbf i-\\mathbf j+2\\mathbf k~ and contains the origin. Find h.",
  point,start(8,0,0),-1,"The origin makes the scalar product zero.",
  "The equation is ~2x-y+2z=0~.",
  "Substitute A to get ~2+2h=0~, so ~h=-1~.");

section("Test a point or a direction",undefined,10,[6,7,9,10],
  "A point belongs to ~\\mathbf r\\cdot\\mathbf n=d~ if its position vector gives d. A displacement ~\\mathbf u~ parallel to the plane gives ~\\mathbf u\\cdot\\mathbf n=0~. To see why, subtract the equations for two points on the plane. The constants cancel.",
  ["Use the correct right side","In ~3x-y+z=5~, the point ~(2,1,0)~ works because ~6-1=5~. A step ~\\mathbf i+3\\mathbf j~ stays in the plane since ~3(1)-3=0~. The destination ~(3,4,0)~ still gives 5."]);
ask("Locate a point vertically","The point ~P(2,1,h)~ is on ~x+2y-z=3~. Find h.",
  test,start(1,0,0),1,"Hold x and y fixed.",
  "Substitute ~2+2(1)-h=3~.",
  "This simplifies to ~4-h=3~, so ~h=1~.");
ask("Evaluate the left side","For ~P(2,2,-1)~, evaluate ~x+2y-z~ to decide whether P is on ~x+2y-z=3~.",
  test,start(11,-1,1),7,"Subtract a negative height carefully.",
  "The left side is ~2+2(2)-(-1)~.",
  "This equals 7, so P does not belong to the plane.");
ask("Find the vertical change","A point starts at ~(2,1,1)~ on ~x+2y-z=3~. The x-coordinate stays fixed and y increases by 1. By how much must z increase to keep the point on the plane?",
  test,start(1,1,1),2,"Keep the value of the expression unchanged.",
  "The change in ~2y~ is 2. Write the increase in z as h.",
  "The total change is ~2-h=0~, so z increases by 2.");
ask("Build a direction in the plane","The direction ~\\mathbf u=3\\mathbf i+t\\mathbf j-\\mathbf k~ is parallel to the plane ~x+2y-z=3~. Find t.",
  test,start(0,2,0),-2,"A direction is perpendicular to the normal.",
  "For ~\\mathbf n=\\mathbf i+2\\mathbf j-\\mathbf k~, the condition is ~3+2t+1=0~.",
  "Solving ~4+2t=0~ gives ~t=-2~.");
ask("Read a missing coordinate","The plane ~3x-2z=6~ contains P. Which displacement always takes P to another point of the plane?",
  test,start(1,3,1),"Five units along positive y","Identify the variable that is absent.",
  "There is no term involving y. Changing only y leaves the equation true.",
  "Either x or z alone would change the left side. A step in the direction of the non-zero normal changes it too.",
  ["One unit along positive x","One unit along positive z","Five units along positive y","One unit along its normal"]);

section("Move in two independent directions",undefined,11,[11,12,14,15],
  "A plane can be written ~\\mathbf r=\\mathbf a+s\\mathbf u+t\\mathbf v~, where s and t are independent real parameters. The vectors u and v must be non-parallel and non-zero. Their vector product is a normal. Compute ~\\mathbf n=\\mathbf u\\times\\mathbf v~ and then ~d=\\mathbf a\\cdot\\mathbf n~ to convert to Cartesian form.",
  ["Make the conversion","Let A be ~(2,0,1)~. In ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u+t\\mathbf v~, let ~\\mathbf u=\\mathbf i+\\mathbf k~ and ~\\mathbf v=\\mathbf j-\\mathbf k~. Their product is ~-\\mathbf i+\\mathbf j+\\mathbf k~. Substitution of A gives ~-x+y+z=-1~."]);
ask("Use two sliders","A plane is ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u+t\\mathbf v~ with ~A(1,-1,2)~, ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=\\mathbf j+\\mathbf k~. Give P in coordinate order for ~s=2, t=-1~.",
  span,start(10,2,-1),[3,0,1],"The middle component changes with both parameters.",
  "The coordinates are ~x=1+s~, ~y=-1+s+t~ and ~z=2+t~.",
  "Substitution gives ~x=3, y=0, z=1~, hence ~P(3,0,1)~.","ordered");
ask("Recover both parameters","A plane is described by ~x=1+s~, ~y=-1+s+t~, ~z=2+t~. Find s then t for ~P(-1,-2,3)~.",
  span,start(9,0,0),[-2,1],"Use x for s and z for t. Check y last.",
  "From ~1+s=-1~ get ~s=-2~. From ~2+t=3~ get ~t=1~.",
  "The check ~-1-2+1=-2~ confirms the y-coordinate.","ordered");
ask("Extract the second direction","A plane has coordinate equations ~x=4+2s-t~, ~y=1+t~, ~z=3-s+5t~. Give the ordered displacement for a unit increase in t with s fixed.",
  span,start(11,1,1),[-1,1,5],"Read the three coefficients of t.",
  "The constant and s terms cancel between the two positions.",
  "The displacement is ~-\\mathbf i+\\mathbf j+5\\mathbf k~.","ordered");
ask("Construct the normal","A plane has directions ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=\\mathbf j+\\mathbf k~. Give the ordered components of ~\\mathbf u\\times\\mathbf v~.",
  span,start(9,1,-1),[1,-1,1],"Cycle through component pairs 2,3 then 3,1 then 1,2.",
  "The components are ~1(1)-0(1)=1~, ~0(0)-1(1)=-1~ and ~1(1)-1(0)=1~.",
  "The normal ~\\mathbf i-\\mathbf j+\\mathbf k~ has zero scalar product with both directions.","ordered");
ask("Determine the constant after conversion","A plane runs through ~A(1,-1,2)~ along ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+\\mathbf k~. Its equation is ~x-y+z=d~. Find d.",
  span,start(10,0,0),4,"Use the starting point where both parameters vanish.",
  "The normal from the coefficients is perpendicular to both directions.",
  "Substitute A to obtain ~d=1-(-1)+2=4~.");

section("Build a plane through three points",undefined,10,[16,17,19],
  "For points A, B and C, find ~\\overrightarrow{AB}~ and ~\\overrightarrow{AC}~ with a common tail. Their vector product is a possible normal. Check it is non-zero before writing a plane equation. If the points are collinear, infinitely many planes contain their line.",
  ["Use a shared vertex","Take ~A(1,0,0), B(1,2,0), C(1,0,3)~. The sides from A are ~2\\mathbf j~ and ~3\\mathbf k~. Their product is ~6\\mathbf i~, so the plane is ~6x=6~, or ~x=1~."]);
ask("Calculate from the corners","A panel has corners ~A(1,0,1)~, ~B(2,1,1)~ and ~C(3,3,2)~. Give the ordered components of ~\\overrightarrow{AB}\\times\\overrightarrow{AC}~.",
  three,start(9,1,1),[1,-1,1],"Make the two displacements first.",
  "Subtract A to get ~\\overrightarrow{AB}=\\mathbf i+\\mathbf j~ and ~\\overrightarrow{AC}=2\\mathbf i+3\\mathbf j+\\mathbf k~.",
  "The product has components ~1, -1, 3-2~, giving ~\\mathbf i-\\mathbf j+\\mathbf k~.","ordered");
ask("Complete the equation","The plane through ~A(1,0,1)~, ~B(2,1,1)~ and ~C(3,3,2)~ has the form ~x-y+z=d~. Find d.",
  three,start(4,1,1),2,"Use one vertex to obtain d and check the others.",
  "Point A gives ~1-0+1=2~.",
  "For B the result is ~2-1+1=2~, and C gives ~3-3+2=2~. All three lie on ~x-y+z=2~.");
ask("Find the degeneracy","Points ~A(1,0,1)~, ~B(2,1,1)~ and ~C(3,2,h)~ fail to determine a unique plane. Find h.",
  three,start(10,2,0),1,"Compare AC with twice AB.",
  "The first two entries of AC are twice those of AB. Collinearity requires the last entry to agree as well.",
  "Since AB has zero z-component, ~h-1=0~, giving ~h=1~.");
ask("Decide whether there is enough information","Three distinct points have ~\\overrightarrow{AB}\\times\\overrightarrow{AC}=\\mathbf0~. How many planes contain all three?",
  three,start(10,0,0),"Infinitely many","Imagine rotating a panel around a straight edge.",
  "The two sides are parallel and share a starting point, so all three points lie on a line.",
  "Any plane through that line contains all three points. There are infinitely many choices.",
  ["None","Exactly one","Exactly two","Infinitely many"]);
ask("Combine a line and an extra point","A plane contains the line ~\\mathbf r=\\mathbf k+s(\\mathbf i+\\mathbf j)~ and the point ~C(1,0,3)~. Its equation is ~2x-2y+cz=d~. Find c then d.",
  three,start(4,2,1),[-1,-1],"Use the line point with s equal to zero, then substitute C.",
  "The line starts at ~(0,0,1)~, so ~d=c~. Its direction is perpendicular to the proposed normal for every c.",
  "Point C gives ~2+3c=c~, hence ~c=d=-1~. The point is off the given line, so the plane is unique.","ordered");

section("Choose free coordinates and convert back",undefined,12,[21,22,24,26],
  "Choose a variable with a non-zero coefficient to solve for. Give the other two coordinates independent real parameters. Collect the constant entries into the starting vector and the coefficients of each parameter into one direction. Check both directions against the original normal.",
  ["Avoid division by zero","For ~2x+z=5~, y is already free. Choose ~x=s, y=t~ and get ~z=5-2s~. In vector form ~\\mathbf r=5\\mathbf k+s(\\mathbf i-2\\mathbf k)+t\\mathbf j~. Both directions have scalar product zero with ~2\\mathbf i+\\mathbf k~."]);
ask("Solve for the third coordinate","In ~2x-y+z=4~, choose ~x=2, y=-1~. Find z.",
  free,start(9,2,-1),-1,"Isolate z before inserting the coordinates.",
  "Rearrange to ~z=4-2x+y~.",
  "Now ~z=4-4-1=-1~.");
ask("Read the starting point","Write ~2x-y+z=4~ using ~x=s, y=t~. Give the ordered coordinates of the starting point when both parameters are zero.",
  free,start(10,0,0),[0,0,4],"Set x and y to zero.",
  "The equation becomes ~2(0)-0+z=4~, giving ~z=4~.",
  "The starting position is ~4\\mathbf k~, corresponding to the point ~(0,0,4)~.","ordered");
ask("Collect the first parameter","For ~2x-y+z=4~ choose ~x=s, y=t~. Give the ordered components of the vector multiplying s.",
  free,start(8,1,0),[1,0,-2],"Read each coordinate as a function of s with t held fixed.",
  "Use ~x=s, y=t, z=4-2s+t~.",
  "The coefficients of s are 1, 0 and −2, giving ~\\mathbf i-2\\mathbf k~.","ordered");
ask("Check that both directions are available","A plane is ~2x-y+z=4~. Which second direction together with ~\\mathbf i-2\\mathbf k~ spans this plane from ~(0,0,4)~?",
  free,start(11,0,1),"j + k","Check a zero dot product and rule out parallel directions.",
  "For ~\\mathbf j+\\mathbf k~, the dot product with ~2\\mathbf i-\\mathbf j+\\mathbf k~ is ~-1+1=0~.",
  "It is independent of the first direction. The multiple ~2\\mathbf i-4\\mathbf k~ cannot supply a second direction.",
  ["2i − 4k","j + k","j − k","i"]);
ask("Treat an absent coefficient","The plane ~2x-3y=12~ is written with ~y=s, z=t~. What is the coefficient of s in x?",
  free,start(9,-1,2),"3/2","Use x as the dependent coordinate because its coefficient is non-zero.",
  "Rearrange to ~2x=12+3s~.",
  "Then ~x=6+\\tfrac32s~, giving coefficient ~3/2~. The coordinate z is unrestricted.");
ask("Include a whole line","A plane contains ~L:\\mathbf r=\\overrightarrow{OA}+s(\\mathbf i+2\\mathbf j)~, with ~A(2,1,3)~. Its normal is ~2\\mathbf i-\\mathbf j+\\mathbf k~. Find the constant d in ~2x-y+z=d~.",
  free,start(10,2,1),6,"Substitute the whole line and check that s disappears.",
  "Use ~x=2+s, y=1+2s, z=3~.",
  "Then ~2(2+s)-(1+2s)+3=6~ for every s. Thus ~d=6~.");
ask("Recover the plane from a different pair","A plane has equations ~x=1+s+t~, ~y=2+s-t~, ~z=3+2t~. Write it as ~x-y+cz=d~. Find c then d.",
  free,start(9,1,1),[-1,-4],"The coefficients of both parameters must vanish on substitution.",
  "Substitution gives ~-1+2t+c(3+2t)=d~. Thus ~2+2c=0~ and ~c=-1~.",
  "The constant is ~d=-1+3(-1)=-4~. The two parameter directions are independent.","ordered");

section("Check a plane in more than one form",undefined,7,[28,29,30],
  "A complete check includes a point on the plane, two independent directions perpendicular to its normal and a consistent scale for the constant. A shaded patch shows only a small part of an infinite plane.",
  ["Check the scale","The equations ~3x+6y-3z=9~ and ~x+2y-z=3~ describe the same plane. The second comes from dividing every term of the first equation by 3. The point ~(1,1,0)~ satisfies both."]);
ask("Exit · scale the constant","The plane ~x-2y+3z=7~ is written ~\\mathbf r\\cdot\\mathbf n=d~ with ~\\mathbf n=-2\\mathbf i+4\\mathbf j-6\\mathbf k~. Find d.",
  point,start(8,-2,1),-14,"Compare the first coefficient of each equation.",
  "The normal is −2 times the normal read from the Cartesian equation.",
  "Multiply 7 by −2 too, giving ~d=-14~.");
ask("Exit · recover the point","The plane is ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u+t\\mathbf v~, with ~A(0,1,2)~, ~\\mathbf u=\\mathbf i+\\mathbf k~ and ~\\mathbf v=\\mathbf j-\\mathbf k~. Find z at ~x=3, y=-1~.",
  span,start(9,3,-2),7,"Recover s and t from the first two coordinates.",
  "The x equation gives ~s=3~ and the y equation gives ~1+t=-1~, so ~t=-2~.",
  "Substitute into ~z=2+s-t=2+3+2=7~.");
ask("Exit · use three intercepts","A plane passes through ~(2,0,0)~, ~(0,3,0)~ and ~(0,0,6)~. Write it as ~ax+by+cz=6~. Give a, b, c in order.",
  three,start(4,3,1),[3,2,1],"Each intercept fixes one coefficient.",
  "The first two points give ~2a=6~ and ~3b=6~, so ~a=3, b=2~.",
  "The third gives ~6c=6~, so ~c=1~. The points are non-collinear and the equation is ~3x+2y+z=6~.","ordered");

export const fp1PlaneEquationsDeck=assemble(advancedLessons.find(l=>l.id==="fp1PlaneEquations")!,groups,cards,{model:span,seed:start(10,1,1)},{
  hook:"Two sliders can move a point across a sheet. Why can two different arrows sometimes leave you moving along just one line?",
  objective:"Construct a plane from points, directions or a normal and convert between Cartesian, scalar-product and two-parameter equations.",
  success:"I can test a point and a direction correctly, explain a degenerate case and verify two equivalent equations.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Equations of planes",
  homework:"Use A(1, 0, 2), B(2, 1, 2) and C(1, 1, 3). Form a plane equation with two parameters from the sides at A. Convert it to Cartesian form. Find the point on this plane with x = 4 and y = 2.",
  examples,notes:[
    ["Normal","The three coefficients of x, y and z give a normal."],
    ["Constant","Insert one known point into the left side."],
    ["Direction","An in-plane displacement has zero scalar product with the normal."],
    ["Independence","A zero vector product rules out a pair of spanning directions."],
    ["Conversion","Solve for a variable with a non-zero coefficient."]
  ]
});
