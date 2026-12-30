import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PlaneMapsModel} from "./public-fp1-rotations-reflections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PlaneMapsModel>();
const a="fp1MapColumns",b="fp1MapSpin",c="fp1MapMirror",d="fp1MapRational",e="fp1MapTriangle";
const start=(...v:number[])=>[...v,0];

section("Construct a matrix from two images",undefined,10,[1,2,4],
  "Use column vectors for the coordinates. The first and second columns of M are the images of ~\\mathbf e_1=\\binom10~ and ~\\mathbf e_2=\\binom01~. A linear map fixes the origin.",
  ["Build a quarter turn","A rotation of ~90^\\circ~ anticlockwise about O takes the rightward unit vector to ~\\binom01~ and the upward one to ~\\binom{-1}0~. Placing these in order gives ~\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~. Applied to ~\\binom24~, the result is ~\\binom{-4}2~."]);
ask("Read the first column","For ~M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}~, give the image of ~(1,0)~ as ~x,y~.",
  a,start(1,0),[0,1],"Multiply the matrix by the first unit column.",
  "Only column one has a non-zero multiplier.",
  "The image has entries ~0,1~.","ordered");
ask("Construct from two unit rays","A map takes ~(1,0)~ to ~(0,-1)~ and ~(0,1)~ to ~(1,0)~. Give the first row of its matrix.",
  a,start(3,0),[0,1],"Put the images into columns in the stated order.",
  "The columns are ~\\binom0{-1}~ and ~\\binom10~.",
  "Reading across the top gives ~0,1~.","ordered");
ask("A changed second column","A matrix sends ~(1,0)~ to ~(0,1)~ and ~(0,1)~ to ~(1,0)~. Give the image of ~(3,-2)~.",
  a,start(1,1),[-2,3],"Combine three copies of the first image with minus two of the second.",
  "The matrix is ~\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}~.",
  "It exchanges the two coordinates, giving ~(-2,3)~.","ordered");
ask("Test the origin","Which map cannot be represented using only multiplication by a real two by two matrix?",
  a,start(2,0),"Translation by (2, 1)","Find what happens to the zero column.",
  "Every such matrix maps the zero column to itself.",
  "The translation sends O to ~(2,1)~, which rules it out.",["A half turn about O","Reflection in the x-axis","Translation by (2, 1)","Reflection in the line y = x"]);
ask("Follow a linear combination","A linear map takes the unit columns to ~\\binom{-1}0~ and ~\\binom01~ respectively. For what x does ~(x,5)~ map to ~(7,5)~?",
  a,start(2,1),-7,"Only the horizontal component changes.",
  "The first image coordinate is ~-x~.",
  "Solve ~-x=7~ to get ~x=-7~.");

section("Specify a rotation",undefined,10,[6,7,9,10],
  "For an anticlockwise rotation through t about O, the columns are ~\\binom{\\cos t}{\\sin t}~ and ~\\binom{-\\sin t}{\\cos t}~. A clockwise rotation uses a negative angle.",
  ["A non-standard angle","A rotation matrix has first column ~\\binom{3/5}{4/5}~. The length is one. Its second column must be ~\\binom{-4/5}{3/5}~. Thus the rotation is about O through ~\\tan^{-1}(4/3)\\approx53.13^\\circ~ anticlockwise. Checking the second column distinguishes it from a reflection."]);
ask("A quarter turn of a point","Rotate ~(3,1)~ through ~90^\\circ~ anticlockwise about the origin. Give the image coordinates.",
  b,start(3,0),[-1,3],"Use the unit-vector images.",
  "The rule is ~(x,y)\\mapsto(-y,x)~.",
  "Substituting gives ~(-1,3)~.","ordered");
ask("Reverse the direction","Rotate ~(3,1)~ clockwise through ~90^\\circ~ about O. Find the image.",
  b,start(3,1),[1,-3],"Use ~t=-90^\\circ~.",
  "The cosine is zero and the sine is ~-1~.",
  "The rule becomes ~(x,y)\\mapsto(y,-x)~, giving ~(1,-3)~.","ordered");
ask("Retain a surd","The image of ~(3,1)~ under a ~60^\\circ~ anticlockwise rotation about O has x-coordinate ~(a-b\\sqrt3)/2~. Give the integers ~a,b~.",
  b,start(2,0),[3,1],"Use row one of the rotation matrix.",
  "The x-coordinate is ~3\\cos60^\\circ-\\sin60^\\circ~.",
  "This is ~(3-\\sqrt3)/2~, giving ~3,1~.","ordered");
ask("Name the transformation fully","What does ~\\tfrac12\\begin{pmatrix}-1&-\\sqrt3\\\\\\sqrt3&-1\\end{pmatrix}~ represent?",
  b,start(4,0),"Rotation 120° anticlockwise about O","Read cosine and sine from column one.",
  "They are ~-1/2~ and ~\\sqrt3/2~ in quadrant two. Column two matches the rotation form.",
  "The directed angle is ~120^\\circ~ anticlockwise about O.",["Rotation 120° anticlockwise about O","Rotation 60° clockwise about O","Reflection in the line y = x","Rotation 120° clockwise about O"]);
ask("Check an alleged image","An unknown rotation about O takes ~(3,1)~ to ~(u,-3)~ where ~u>0~. Find u.",
  b,start(5,1),1,"Rotation preserves the distance to O.",
  "Equate the squared distances, ~u^2+9=10~.",
  "The positive solution is ~u=1~.");

section("Find a mirror through the origin",undefined,11,[11,12,14,15],
  "A reflection in a line making angle t with the positive x-axis has matrix ~\\begin{pmatrix}\\cos2t&\\sin2t\\\\\\sin2t&-\\cos2t\\end{pmatrix}~. The angle of the first image is twice the mirror angle.",
  ["Use a perpendicular bisector","A reflection through a line containing O sends ~(4,2)~ to ~(2,4)~. Their midpoint is ~(3,3)~. The joining segment has slope ~-1~, so its perpendicular bisector is ~y=x~. Its matrix interchanges the two coordinates."]);
ask("A horizontal mirror","Reflect ~(3,1)~ in the x-axis. Give the image coordinates.",
  c,start(0,0),[3,-1],"One component stays fixed.",
  "The horizontal coordinate is unchanged. The vertical coordinate changes sign.",
  "The image is ~(3,-1)~.","ordered");
ask("Read the mirror angle","The first column of a reflection matrix is ~\\binom01~. Find the angle in degrees of its axis measured anticlockwise from the positive x-axis in ~[0^\\circ,180^\\circ)~.",
  c,start(2,0),45,"The first unit vector has turned through twice the axis angle.",
  "We have ~\\cos2t=0~ and ~\\sin2t=1~.",
  "Thus ~2t=90^\\circ~ in one turn and ~t=45^\\circ~.");
ask("A downward diagonal","Find the reflection of ~(1,-2)~ in the line ~y=-x~.",
  c,start(6,1),[2,-1],"The line has angle ~135^\\circ~.",
  "With ~2t=270^\\circ~, the matrix has zeros on the diagonal and ~-1~ elsewhere.",
  "The image is ~(-y,-x)=(2,-1)~.","ordered");
ask("A mirror at half an angle","A reflection has matrix ~\\tfrac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}~. Give its acute mirror angle in degrees.",
  c,start(1,0),22.5,"Use the first column to find the double angle.",
  "The sine and cosine of ~2t~ are equal and positive.",
  "So ~2t=45^\\circ~ and ~t=22.5^\\circ~.");
ask("A vertical mirror","For reflection in the y-axis, find the determinant of the transformation matrix.",
  c,start(4,1),-1,"Write both unit images.",
  "The diagonal entries are ~-1,1~ and the other entries are zero.",
  "The determinant is ~-1(1)-0=-1~.");

section("Identify a sloping mirror",undefined,10,[16,17,19],
  "For a reflection, a point on the mirror maps to itself. Test a non-zero point and check that the joining segment of an off-axis point and its image is perpendicular to the mirror.",
  ["A mirror with slope three","Consider ~S=\\tfrac15\\begin{pmatrix}-4&3\\\\3&4\\end{pmatrix}~. Multiplying ~\\binom13~ gives ~\\binom13~. Also ~S^2=I~ and ~\\det S=-1~. The columns have length one and are perpendicular. This is reflection in ~y=3x~."]);
ask("Check a point on the mirror","For ~S=\\tfrac15\\begin{pmatrix}3&4\\\\4&-3\\end{pmatrix}~, find the image of ~(2,1)~.",
  d,start(1,0),[2,1],"Use both rows including the factor one fifth.",
  "The numerators are ~6+4=10~ and ~8-3=5~.",
  "After scaling the image is ~(2,1)~, the original point.","ordered");
ask("Recover a slope","The matrix ~\\tfrac15\\begin{pmatrix}3&4\\\\4&-3\\end{pmatrix}~ represents a reflection. Find the gradient of the mirror.",
  d,start(3,0),"1/2","Set the first output coordinate equal to x.",
  "The equation ~3x+4y=5x~ gives ~y=x/2~.",
  "The second coordinate then also remains y. The gradient is ~1/2~.");
ask("A steeper mirror","Find h such that ~(2,h)~ lies on the mirror of ~\\tfrac15\\begin{pmatrix}-3&4\\\\4&3\\end{pmatrix}~.",
  d,start(4,1),4,"A point on the axis retains both coordinates.",
  "Set ~(-6+4h)/5=2~. This gives ~4h=16~.",
  "So ~h=4~, and the other coordinate is ~(8+12)/5=4~ as required.");
ask("Reflect off the axis","Find the image of ~(2,-1)~ under ~\\tfrac15\\begin{pmatrix}-3&4\\\\4&3\\end{pmatrix}~.",
  d,start(-1,1),[-2,1],"Calculate both components before dividing.",
  "The unscaled column has entries ~-6-4=-10~ and ~8-3=5~.",
  "The image is ~(-2,1)~. Its midpoint with the original is O.","ordered");
ask("Recover from the image","The reflection ~S=\\tfrac15\\begin{pmatrix}3&4\\\\4&-3\\end{pmatrix}~ sends P to ~(2,2)~. Find P.",
  d,start(2,0),["14/5","2/5"],"A reflection undoes itself.",
  "Multiply the known image by S, since ~S^{-1}=S~.",
  "This gives ~((6+8)/5,(8-6)/5)=(14/5,2/5)~.","ordered");

section("Transform a polygon",undefined,12,[21,22,24,26],
  "Put the coordinates of the vertices into columns in their labelled order. Multiplication on the left maps every vertex. A rotation preserves orientation and a reflection reverses it. Both preserve area.",
  ["Read a vertex matrix","A triangle has vertices ~(1,0),(3,0),(1,2)~ in that order. Reflection in ~y=x~ gives ~(0,1),(0,3),(2,1)~. The base and perpendicular height both have length two in either triangle. The area stays two square units, while the order changes from anticlockwise to clockwise."]);
ask("Move the marked vertex","Triangle ABC has vertices ~A(1,1),B(3,1),C(1,2)~. Rotate it ~90^\\circ~ anticlockwise about O. Give the image of C.",
  e,start(2,0),[-2,1],"Use the third vertex column.",
  "The position vector of C has entries 1 and 2.",
  "The quarter turn gives ~(-2,1)~.","ordered");
ask("Read the output row","Reflect the triangle with vertices ~(1,1),(3,1),(1,2)~ in ~y=x~. Give the x-coordinates of the image vertices in the same order.",
  e,start(2,1),[1,1,2],"The coordinate rows change places.",
  "Reflection in this line makes the old y-coordinates the new x-coordinates.",
  "They are ~1,1,2~.","ordered");
ask("A half turn of a triangle","Rotate ~A(1,1),B(3,1),C(1,2)~ through ~180^\\circ~ about O. Give the midpoint of the image of AB.",
  e,start(4,0),[-2,-1],"The midpoint can be transformed directly.",
  "The original midpoint is ~(2,1)~.",
  "A half turn changes both signs, so the new midpoint is ~(-2,-1)~.","ordered");
ask("Area after a reflection","A triangle with vertices ~(1,1),(3,1),(1,2)~ is reflected in a line through O. What is its image area?",
  e,start(5,1),1,"Use a horizontal base and vertical height.",
  "The base has length 2 and the height is 1, so its area is ~2(1)/2=1~.",
  "A reflection preserves area. The image also has area 1.");
ask("Find a rotated height","The point ~B(3,1)~ rotates through ~45^\\circ~ anticlockwise about O. Its image has y-coordinate ~k\\sqrt2~. Give the rational number k.",
  e,start(1,0),2,"Use row two of the rotation matrix.",
  "The height is ~3\\sin45^\\circ+\\cos45^\\circ=4/\\sqrt2~.",
  "Rationalising gives ~2\\sqrt2~, so ~k=2~.");
ask("Distinguish the two movements","A triangle with vertices labelled anticlockwise is mapped to a congruent triangle with labels clockwise. Which single transformation could do this?",
  e,start(3,1),"Reflection in a line through O","Compare the signs of the determinants.",
  "Every rotation, including a full turn, has determinant one.",
  "A reflection has determinant ~-1~ and reverses the orientation.",["Rotation about O","Reflection in a line through O","Identity","A full turn about O"]);
ask("Recover a rotation","A rotation about O takes ~A(1,1)~ to ~(1,-1)~ and ~B(3,1)~ to ~(1,-3)~. Give its anticlockwise angle in degrees in ~[0,360)~.",
  e,start(6,0),270,"Recognise the coordinate rule.",
  "The rule ~(x,y)\\mapsto(y,-x)~ sends both points to their stated images.",
  "This is ~90^\\circ~ clockwise, equivalent to ~270^\\circ~ anticlockwise.");

section("Exit check",undefined,7,[28,29,30],
  "Give a rotation centre, direction and angle, or the equation of the mirror line. Check the result using a second independent point.",
  ["Same first column, different maps","The columns ~\\binom01,\\binom{-1}0~ define an anticlockwise quarter turn about O. Replacing the second column by ~\\binom10~ gives reflection in ~y=x~. Both transformations agree on the horizontal axis, but they send ~(0,1)~ to opposite points."]);
ask("Exit · recover a column","A transformation sends ~(1,0)~ to ~(1,0)~ and ~(0,1)~ to ~(0,-1)~. Give its two diagonal entries in order.",
  a,start(0,1),[1,-1],"The images are the columns.",
  "The first column has upper entry one. The second has lower entry ~-1~.",
  "The diagonal is ~1,-1~, identifying reflection in the x-axis.","ordered");
ask("Exit · a clockwise turn","For a clockwise rotation by ~30^\\circ~ about O, find the lower-left matrix entry.",
  b,start(1,1),"-1/2","Use the sine of the directed angle.",
  "The first column is the image of the rightward unit vector.",
  "Its lower entry is ~\\sin(-30^\\circ)=-1/2~.");
ask("Exit · the double-angle rule","A reflection in a line through O sends the positive x-ray to the ray at ~135^\\circ~ measured anticlockwise. Give the mirror angle in ~[0^\\circ,180^\\circ)~ in degrees.",
  c,start(3,0),67.5,"Reflect the zero-angle ray in a line at angle t.",
  "Its image direction is ~2t~ modulo ~360^\\circ~.",
  "Solving ~2t=135^\\circ~ in the stated range gives ~t=67.5^\\circ~.");

export const fp1PlaneMapsDeck=assemble(advancedLessons.find(l=>l.id==="fp1PlaneMaps")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Two transformations agree on the first unit vector. What extra image tells you which way the plane turns?",
  objective:"Construct matrices for rotations and reflections, transform points and polygons, and give complete geometric descriptions.",
  success:"I can build the columns from unit images, distinguish two maps with the same first column and check lengths, area and orientation.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Rotations and reflections",
  homework:"Rotate ~(-2,4)~ clockwise through ~60^\\circ~ about O. Construct the reflection matrix for the line ~y=-2x~. Apply it to ~(1,2),(2,0),(0,1)~ and compare the areas and vertex orders.",
  examples,notes:[
    ["Columns","The two unit images are columns one and two."],
    ["Rotation","Positive angles are anticlockwise about the origin."],
    ["Reflection","A mirror at angle t sends the horizontal unit ray to angle ~2t~."],
    ["Inverse","Reverse a rotation angle. A reflection is its own inverse."],
    ["Orientation","A rotation has determinant 1. A reflection has determinant ~-1~."]
  ]
});
