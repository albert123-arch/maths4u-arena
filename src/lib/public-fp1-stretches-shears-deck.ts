import {advancedLessons} from "./public-advanced-lessons";
import type {FP1StretchesShearsModel} from "./public-fp1-stretches-shears-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1StretchesShearsModel>();
const a="fp1ScaleTriangle",b="fp1StretchAxis",c="fp1ShearSigned",d="fp1ShearSlope",e="fp1ScaleAbsolute";
const start=(...v:number[])=>[...v,0];

section("Scale from the origin",undefined,10,[1,2,4],
  "An enlargement about O with signed factor k maps ~(x,y)~ to ~(kx,ky)~. Distances scale by ~\\lvert k\\rvert~ and areas by ~k^2~. A negative factor takes a point to the opposite ray.",
  ["Follow the signs","Under ~M=-\\tfrac32 I~, the point ~(4,-2)~ goes to ~(-6,3)~. The length of the position vector increases by the factor ~3/2~. A triangle of area 8 now has area ~8(9/4)=18~. Both axis directions reverse, so the order of its vertices is preserved."]);
ask("An image across O","An enlargement centred at O has factor ~-3/2~. Find the image of ~(-2,4)~.",
  a,start(-3,0),[3,-6],"Apply the same signed factor twice.",
  "The horizontal image coordinate is ~(-3/2)(-2)=3~.",
  "The vertical one is ~(-3/2)(4)=-6~, giving ~(3,-6)~.","ordered");
ask("An area contraction","A triangle of area 14 is enlarged about O with factor ~1/2~. Find its new area.",
  a,start(1,1),"7/2","Both the base and the height change.",
  "The area factor is ~(1/2)^2=1/4~.",
  "The new area is ~14/4=7/2~.");
ask("Recover the sign","An enlargement about O sends ~(2,-3)~ to ~(-4,6)~. Find the signed scale factor.",
  a,start(-4,0),-2,"Divide corresponding non-zero coordinates.",
  "The first coordinate gives ~k=-4/2=-2~.",
  "The second confirms ~(-2)(-3)=6~.");
ask("A half turn in disguise","Which transformation has the same effect as enlargement about O by factor ~-1~?",
  a,start(-2,1),"Rotation through 180° about O","Check both coordinates.",
  "Every point maps to ~(-x,-y)~.",
  "Both signs reverse, exactly as in a half turn about O.",["Reflection in the x-axis","Reflection in the line y = x","Rotation through 180° about O","Identity"]);
ask("Two possible scales","A triangle of area 20 has image area 45 under a uniform scaling centred at O. Give the two possible signed factors in increasing order.",
  a,start(3,0),["-3/2","3/2"],"The area condition gives a square.",
  "We have ~20k^2=45~, giving ~k^2=9/4~.",
  "Both signs are possible, so the factors are ~-3/2,3/2~.","ordered");

section("Stretch along one direction",undefined,10,[6,7,9,10],
  "A stretch parallel to one axis changes the corresponding coordinate. Points on the perpendicular axis remain fixed. Use the magnitude of the factor for lengths along the stretch direction.",
  ["Height unchanged","The matrix ~\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}~ sends ~(-2,5)~ to ~(-6,5)~. It is a stretch parallel to the x-axis by factor 3 with the y-axis fixed. A rectangle with sides 2 horizontally and 5 vertically becomes 6 by 5, so its area is 30."]);
ask("Track one coordinate","A stretch parallel to the x-axis with factor 2 fixes the y-axis pointwise. Find the image of ~(-3,4)~.",
  b,start(4,0),[-6,4],"Only x changes.",
  "Doubling the horizontal coordinate gives ~-6~.",
  "The vertical coordinate remains 4.","ordered");
ask("Construct a vertical stretch","Give the diagonal entries in order for a stretch parallel to the y-axis of factor ~3/2~ fixing the x-axis.",
  b,start(3,1),[1,"3/2"],"Follow the unit vectors.",
  "The horizontal unit vector is unchanged. The vertical unit vector becomes ~\\binom0{3/2}~.",
  "The diagonal entries are ~1,3/2~.","ordered");
ask("Describe a negative entry","Which description fits ~\\begin{pmatrix}-2&0\\\\0&1\\end{pmatrix}~?",
  b,start(-4,0),"Horizontal stretch by 2 then reflection in the y-axis","Check which coordinate changes sign.",
  "A horizontal stretch by two gives ~(2x,y)~.",
  "Reflection in the y-axis then gives ~(-2x,y)~.",["Uniform enlargement by −2 about O","Horizontal stretch by 2 then reflection in the y-axis","Vertical stretch by 2 then reflection in the x-axis","Horizontal shear of factor −2"]);
ask("Recover the original area","A triangle has image area 9 under a vertical stretch by factor ~1/2~. Find its original area.",
  b,start(1,1),18,"Only one direction is scaled.",
  "The image area is half of the original area A.",
  "Solving ~A/2=9~ gives ~A=18~.");
ask("The limiting matrix","For ~M=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}~, onto which line does the whole plane map?",
  b,start(0,0),"The y-axis","Write the image coordinates.",
  "The rule is ~(x,y)\\mapsto(0,y)~.",
  "All y-values remain possible but the x-coordinate is zero, so the image is the y-axis.",["The y-axis","The x-axis","The line y = x","The line y = −x"]);

section("Read the displacement of a shear",undefined,11,[11,12,14,15],
  "A horizontal shear of factor k fixing the x-axis sends ~(x,y)~ to ~(x+ky,y)~. A vertical shear fixing the y-axis adds ~kx~ to y. The displacement uses the signed coordinate across the axis.",
  ["A point below the fixed line","A horizontal shear sends ~(1,-3)~ to ~(7,-3)~. The displacement is 6, so ~-3k=6~ and ~k=-2~. The matrix is ~\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}~. At height 3 the displacement would be ~-6~."]);
ask("Shear below the axis","A horizontal shear fixes the x-axis with factor 2. Find the image of ~(1,-1)~.",
  c,start(2,0),[-1,-1],"The signed height is negative.",
  "The displacement is ~2(-1)=-2~.",
  "Add it to 1, leaving the height unchanged. The image is ~(-1,-1)~.","ordered");
ask("A vertical shear","Find the image of ~(2,1)~ under ~\\begin{pmatrix}1&0\\\\-1&1\\end{pmatrix}~.",
  c,start(-1,1),[2,-1],"The first row preserves x.",
  "The new height is ~-2+1=-1~.",
  "Together the coordinates are ~(2,-1)~.","ordered");
ask("Obtain a signed factor","A horizontal shear fixing the x-axis takes ~(-2,3)~ to ~(-8,3)~. Find its factor.",
  c,start(-2,0),-2,"Subtract original x from image x.",
  "The displacement is ~-8-(-2)=-6~.",
  "Since ~3k=-6~, the factor is ~-2~.");
ask("Build the reverse movement","A vertical shear fixing the y-axis has factor ~5/2~. What vertical shear factor reverses it?",
  c,start(1,1),"-5/2","The x-coordinate stays fixed during both operations.",
  "The total displacement after a second shear of factor h is ~(5/2+h)x~.",
  "This vanishes for all x when ~h=-5/2~.");
ask("An area check","A triangular frame of area 17 is transformed by ~\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}~. Find its area after the transformation.",
  c,start(2,1),17,"Find the determinant before calculating lengths.",
  "The determinant is ~1(1)-0(2)=1~.",
  "The area scale is one, giving area 17.");

section("Identify a shear along a sloping line",undefined,10,[16,17,19],
  "A shear can have an oblique fixed line. Find where the displacement vanishes. Check that every other displacement is parallel to that line and proportional to signed perpendicular distance.",
  ["A diagonal sliding motion","For ~M=\\begin{pmatrix}-1&2\\\\-2&3\\end{pmatrix}~, subtract the original coordinates from the image. The change is ~2(y-x)(1,1)~. It vanishes on ~y=x~ and otherwise runs parallel to that line. The determinant is 1, confirming the area check."]);
ask("Find both coordinate changes","For ~M=\\begin{pmatrix}0&1\\\\-1&2\\end{pmatrix}~, give the change in x followed by the change in y for ~P(1,2)~.",
  d,start(2,0),[1,1],"First calculate the image.",
  "The image is ~(2,-1+4)=(2,3)~.",
  "Subtracting ~(1,2)~ gives displacement ~(1,1)~.","ordered");
ask("Locate the fixed line","For ~M=\\tfrac12\\begin{pmatrix}1&1\\\\-1&3\\end{pmatrix}~, find the gradient of the line of fixed points.",
  d,start(1,0),1,"Compare the new x-coordinate with x.",
  "The equation ~(x+y)/2=x~ gives ~y=x~.",
  "Then ~(-x+3y)/2=y~ as well. The gradient is 1.");
ask("Follow the other diagonal","A shear sends ~(x,y)~ to ~(2x+y,-x)~. Find the image of ~(1,2)~.",
  d,start(2,1),[4,-1],"Apply the two coordinate rules.",
  "The first coordinate becomes ~2(1)+2=4~ and the second ~-1~.",
  "The displacement ~(3,-3)~ is parallel to ~y=-x~. The image is ~(4,-1)~.","ordered");
ask("Measure movement against distance","A shear has displacement ~-\\tfrac12(y-x)(1,1)~. For a point off ~y=x~, find the displacement length divided by the perpendicular distance to that line.",
  d,start(-1,0),1,"The distance to ~y=x~ is ~\\lvert y-x\\rvert/\\sqrt2~.",
  "The displacement length is ~\\tfrac12\\lvert y-x\\rvert\\sqrt2~.",
  "Dividing the two positive lengths gives 1.");
ask("Determine the oblique parameter","The coordinate change is ~k(y+x)(1,-1)~. If ~(1,3)~ goes to ~(3,1)~, find k.",
  d,start(1,1),"1/2","Compare the first component of the displacement.",
  "The observed change is ~(2,-2)~ and ~y+x=4~.",
  "Thus ~4k=2~ and ~k=1/2~.");

section("Use the determinant as an area check",undefined,12,[21,22,24,26],
  "The area multiplier of a plane matrix M is ~\\lvert\\det M\\rvert~. A negative sign indicates reversed orientation. Zero means the image has no two-dimensional area.",
  ["Two parameters for one area","The matrix ~\\begin{pmatrix}p&2\\\\1&3\\end{pmatrix}~ changes area 5 to area 20. Thus ~\\lvert3p-2\\rvert=4~. The two cases give ~p=2~ or ~p=-2/3~. The second case reverses orientation."]);
ask("An area multiplier","Find the area multiplier of ~\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~.",
  e,start(4,0),3,"Use the two diagonal products.",
  "The determinant is ~4-1=3~.",
  "Its magnitude is 3.");
ask("A reversed image","A triangle has area 2. Find its image area under ~\\begin{pmatrix}-1&1\\\\1&2\\end{pmatrix}~.",
  e,start(-2,0),6,"Take the magnitude after evaluating the determinant.",
  "The determinant is ~-2-1=-3~, so the order of the vertices reverses.",
  "The area is ~2(3)=6~.");
ask("Locate a collapse","For which k does ~\\begin{pmatrix}k&1\\\\1&2\\end{pmatrix}~ map a triangle of positive area to one of area zero?",
  e,start(1,0),"1/2","The determinant must vanish.",
  "The equation is ~2k-1=0~.",
  "Thus ~k=1/2~ and the columns are proportional.");
ask("Recover both possibilities","For ~M=\\begin{pmatrix}k&1\\\\1&2\\end{pmatrix}~, a triangle of area 2 maps to one of area 4. Give both values of k in increasing order.",
  e,start(3,0),["-1/2","3/2"],"The area factor is two.",
  "Solve ~2k-1=2~ or ~2k-1=-2~.",
  "The increasing pair is ~-1/2,3/2~.","ordered");
ask("Add an orientation condition","The matrix ~\\begin{pmatrix}1&2\\\\k&1\\end{pmatrix}~ doubles area and preserves orientation. Find k.",
  e,start(-1,1),"-1/2","Preserving orientation selects the positive determinant.",
  "The equation is ~1-2k=2~.",
  "This gives ~k=-1/2~.");
ask("Recover an input area","A polygon maps to area 45 under ~\\begin{pmatrix}1&2\\\\3&1\\end{pmatrix}~. Find its original area.",
  e,start(0,1),9,"Use image area divided by the area multiplier.",
  "The determinant is ~1-6=-5~.",
  "The multiplier is 5. The original area is ~45/5=9~.");
ask("A similarity trap","Which conclusion always follows from ~\\det M=1~ for a plane matrix?",
  e,start(2,0),"Every triangle keeps its area","Compare with a non-zero shear.",
  "A shear with matrix ~\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ changes lengths and angles while its determinant is one.",
  "The determinant guarantees area preservation in this case.",["Every length is preserved","Every angle is preserved","Every triangle keeps its area","Every point stays fixed"]);

section("Exit check",undefined,7,[28,29,30],
  "Give a complete description, including the fixed axis and signed factor for an axial shear. Use a second point or the area to test your matrix.",
  ["Combine two scales","A stretch parallel to x of factor 3 followed by a stretch parallel to y of factor 2 gives diagonal entries ~3,2~. A square of area 4 becomes a rectangle of area 24. An enlargement with the same area effect would require factor ~\\sqrt6~ or ~-\\sqrt6~."]);
ask("Exit · shrink and reverse","Under an enlargement about O, ~(6,-4)~ maps to ~(-3,2)~. Find the area factor.",
  a,start(-1,0),"1/4","Recover the signed length factor.",
  "Both coordinate ratios give ~-1/2~.",
  "The area factor is ~(-1/2)^2=1/4~.");
ask("Exit · direction of displacement","A vertical shear fixing the y-axis sends ~(-3,2)~ to ~(-3,8)~. Find the factor.",
  c,start(-2,1),-2,"Use the signed horizontal coordinate.",
  "The vertical displacement is 6, so ~-3k=6~.",
  "The factor is ~-2~.");
ask("Exit · lost orientation","A matrix ~\\begin{pmatrix}p&1\\\\2&1\\end{pmatrix}~ transforms area 3 to area 12 and reverses orientation. Find p.",
  e,start(3,0),-2,"The signed determinant is negative.",
  "The area multiplier is 4, giving ~p-2=-4~.",
  "Thus ~p=-2~.");

export const fp1StretchesShearsDeck=assemble(advancedLessons.find(l=>l.id==="fp1StretchesShears")!,groups,cards,{model:a,seed:start(-3,0)},{
  hook:"Two maps double a horizontal length. How could one double the area of a rectangle while the other quadruples it?",
  objective:"Construct and describe enlargements, stretches and shears. Use the determinant to recover area and direction information.",
  success:"I can read a signed displacement, find a shear axis and distinguish area change from orientation.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Enlargements, stretches and shears",
  homework:"Find the image of ~(-4,2)~ under enlargement about O by ~-3/4~. Describe the displacement and fixed line of ~\\begin{pmatrix}3&2\\\\-2&-1\\end{pmatrix}~. For ~\\begin{pmatrix}k&2\\\\2&3\\end{pmatrix}~, find all k that triple area.",
  examples,notes:[
    ["Enlargement","Apply k to both coordinates. The area scale is ~k^2~."],
    ["Stretch","Change one coordinate and state which axis stays fixed."],
    ["Horizontal shear","The signed displacement is ~ky~ for fixed x-axis."],
    ["Vertical shear","The signed displacement is ~kx~ for fixed y-axis."],
    ["Area","Use the absolute determinant and check its sign separately for orientation."]
  ]
});
