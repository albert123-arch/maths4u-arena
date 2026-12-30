import {advancedLessons} from "./public-advanced-lessons";
import type {FP1CompositionsModel} from "./public-fp1-combined-inverse-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1CompositionsModel>();
const a="fp1ComposeSides",b="fp1ComposeMirrors",c="fp1ComposeRecover",d="fp1ComposeUndo",e="fp1ComposeArea";
const start=(...v:number[])=>[...v,0];

section("Read a product from right to left",undefined,10,[1,2,4],
  "Use position vectors as columns. If A acts first and B second, the final vector is ~B(A\\mathbf v)=(BA)\\mathbf v~. Test a point which is moved by both maps.",
  ["A horizontal stretch and a turn","Stretch parallel to x by factor 3, then rotate anticlockwise by ~90^\\circ~ about O. The rule is ~(x,y)\\mapsto(3x,y)\\mapsto(-y,3x)~. The single matrix is ~\\begin{pmatrix}0&-1\\\\3&0\\end{pmatrix}~. Reversing the steps gives ~(-3y,x)~ instead."]);
ask("Choose the product","R is a quarter turn about O and D is a horizontal stretch. Which matrix performs R first followed by D?",
  a,start(2,0),"~DR~","Write the image of a general column.",
  "The intermediate column is ~R\\mathbf v~.",
  "The final column is ~D(R\\mathbf v)~. The matrix is ~DR~.",["~RD~","~DR~","~R+D~","~D^{-1}R~"]);
ask("Rotate before stretching","Rotate ~(1,1)~ anticlockwise through ~90^\\circ~ about O, then stretch horizontally by factor 2. Give the final point.",
  a,start(2,0),[-2,1],"Find the intermediate point.",
  "The quarter turn takes ~(1,1)~ to ~(-1,1)~.",
  "Doubling the first coordinate gives ~(-2,1)~.","ordered");
ask("Stretch before rotating","Stretch ~(1,1)~ horizontally by factor 2, then rotate anticlockwise through ~90^\\circ~ about O. Give the final point.",
  a,start(2,1),[-1,2],"The stretch now acts on the original x-coordinate.",
  "The stretch gives ~(2,1)~.",
  "Rotating gives ~(-1,2)~.","ordered");
ask("Construct the combined matrix","A rotation of ~90^\\circ~ anticlockwise about O is followed by a stretch parallel to x of factor 4. Give the first row of the combined matrix.",
  a,start(4,0),[0,-4],"Compose the coordinate rules.",
  "The point ~(x,y)~ becomes ~(-y,x)~ and then ~(-4y,x)~.",
  "The coefficients in the first output are ~0,-4~.","ordered");
ask("A case where order agrees","A horizontal stretch by positive factor k and an anticlockwise quarter turn about O give the same result in either order for every point. Find k.",
  a,start(1,1),1,"Compare the two images of ~(1,0)~.",
  "Stretching first gives final point ~(0,k)~. Rotating first gives ~(0,1)~.",
  "Thus ~k=1~. This makes the stretch the identity, which works for all points.");

section("Compose two reflections",undefined,10,[6,7,9,10],
  "A reflection in a line through O at angle t takes a direction u to ~2t-u~. Two such reflections give a rotation through twice the directed angle from the first mirror to the second.",
  ["A clockwise result","First reflect in a line at ~60^\\circ~, then in a line at ~15^\\circ~, both through O. The ray at u goes to ~120^\\circ-u~, then to ~30^\\circ-(120^\\circ-u)=u-90^\\circ~. This is a clockwise quarter turn about O."]);
ask("Track two coordinates","Reflect ~(3,1)~ in the x-axis and then in ~y=x~. Give the final point.",
  b,start(2,0),[-1,3],"The second mirror swaps the two components.",
  "The first image is ~(3,-1)~.",
  "Swapping its coordinates gives ~(-1,3)~.","ordered");
ask("Reverse the mirrors","Reflect ~(3,1)~ in ~y=x~ first and then in the x-axis. Find the image.",
  b,start(2,1),[1,-3],"Keep the intermediate point visible.",
  "Exchanging coordinates gives ~(1,3)~.",
  "The second reflection negates the height, giving ~(1,-3)~.","ordered");
ask("Name the combined turn","The first mirror is the x-axis. The second is a line through O at ~67.5^\\circ~ anticlockwise from the x-axis. Give the resulting anticlockwise rotation angle in degrees in ~[0,360)~.",
  b,start(3,0),135,"Use twice the directed angle.",
  "The directed difference is ~67.5^\\circ-0^\\circ~.",
  "Doubling gives ~135^\\circ~ about O.");
ask("Select a mirror","After reflection in the x-axis, a second reflection in a line through O gives a clockwise rotation of ~90^\\circ~. Find the second line angle in degrees in ~[0,180)~.",
  b,start(6,0),135,"Use an equivalent positive directed angle.",
  "A clockwise quarter turn is ~270^\\circ~ anticlockwise.",
  "Twice the required mirror angle equals ~270^\\circ~, so the angle is ~135^\\circ~.");
ask("Perpendicular mirrors","A point is reflected first in the y-axis and then in the x-axis. Give the diagonal entries of the combined matrix in order.",
  b,start(4,1),[-1,-1],"Track the two signs.",
  "The maps send ~(x,y)~ to ~(-x,y)~ and then to ~(-x,-y)~.",
  "The product is ~-I~, with diagonal ~-1,-1~.","ordered");

section("Reconstruct an unknown transformation",undefined,11,[11,12,14,15],
  "Form P with the two input vectors as columns, and Q with their images in matching order. Since ~TP=Q~, the matrix is ~T=QP^{-1}~ if ~\\det P\\ne0~.",
  ["Non-unit inputs","A map takes ~(1,1)~ to ~(4,1)~ and ~(1,-1)~ to ~(2,3)~. Adding the inputs gives ~(2,0)~, whose image is ~(6,4)~. Subtracting gives ~(0,2)~, whose image is ~(2,-2)~. Halving each produces the columns ~\\binom32~ and ~\\binom1{-1}~."]);
ask("Test independence","For input columns ~\\binom11~ and ~\\binom1{-1}~ in that order, find the determinant of the input matrix.",
  c,start(1,0),-2,"The first row contains two ones.",
  "The determinant is ~1(-1)-1(1)~.",
  "This equals ~-2~, confirming independence.");
ask("Recover column one","A linear transformation takes ~(1,1)~ to ~(2,1)~ and ~(1,-1)~ to ~(2,1)~. Give the first column of its matrix.",
  c,start(2,0),[2,1],"Add the two input vectors.",
  "Their sum is ~(2,0)~ with image ~(4,2)~.",
  "Halving gives the image of ~(1,0)~, namely ~(2,1)~. The coincident outputs do not prevent reconstruction.","ordered");
ask("Recover column two","A linear map sends ~(1,1)~ to ~(2,1)~ and ~(1,-1)~ to ~(-2,1)~. Give its second column from top to bottom.",
  c,start(-2,0),[2,0],"Subtract the second input from the first.",
  "The difference ~(0,2)~ has image ~(4,0)~.",
  "Dividing by two gives ~(2,0)~.","ordered");
ask("Dependent data","A linear map sends ~(1,1)~ to ~(2,1)~ and ~(2,2)~ to ~(4,2)~. How many two by two matrices fit these conditions?",
  c,start(3,1),"Infinitely many","Compare the second input and output with the first.",
  "Both second vectors are twice their corresponding first vectors.",
  "The second pair adds no constraint. For instance, any two matrix columns with sum ~\\binom21~ work.",["None","Exactly one","Infinitely many","Exactly two"]);
ask("An impossible image pair","A proposed linear map takes ~(1,1)~ to ~(2,1)~ and ~(2,2)~ to ~(4,3)~. How many matrices fit?",
  c,start(0,1),0,"A linear map must respect scalar multiplication.",
  "The second input is twice the first, so its image must be ~(4,2)~.",
  "The stated ~(4,3)~ contradicts this. No matrix fits.");

section("Reverse a sequence",undefined,10,[16,17,19],
  "To undo A followed by B, undo B first and then A. Thus ~(BA)^{-1}=A^{-1}B^{-1}~. For a shear, subtract the displacement using the current perpendicular coordinate.",
  ["Undo a stretch followed by a shear","A map sends ~(x,y)~ to ~(3x-2y,y)~. From the image ~(8,2)~, undo the shear by adding twice the height to obtain ~(12,2)~. Dividing the first coordinate by 3 recovers ~(4,2)~. Substitution gives ~12-4=8~."]);
ask("Find the forward rule","A horizontal stretch of factor two is followed by a horizontal shear of factor two fixing the x-axis. Find the image of ~(1,1)~.",
  d,start(2,0),[4,1],"Stretch first.",
  "The intermediate point is ~(2,1)~.",
  "The shear adds twice its height to x, giving ~(4,1)~.","ordered");
ask("Recover the starting point","A point goes through a horizontal stretch by 2 followed by a horizontal shear of factor ~-1~ fixing the x-axis. Its image is ~(3,1)~. Find the point.",
  d,start(-1,1),[2,1],"Undo the displacement before halving.",
  "The shear changed x by ~-1~. Adding one restores ~x=4~ after the stretch.",
  "Divide the restored x-coordinate by two to obtain ~(2,1)~.","ordered");
ask("Build the inverse row","The map ~F~ sends ~(x,y)~ to ~(2x+y,y)~. Give the first row of its inverse matrix.",
  d,start(1,1),["1/2","-1/2"],"Write the original x in terms of X and Y.",
  "From ~X=2x+y~ and ~Y=y~, obtain ~2x=X-Y~.",
  "The inverse first coordinate is ~X/2-Y/2~, so the row is ~1/2,-1/2~.","ordered");
ask("Fit a reverse rule","For ~F=\\begin{pmatrix}2&k\\\\0&1\\end{pmatrix}~, the top-right entry of ~F^{-1}~ is one. Find k.",
  d,start(-2,1),-2,"Undo the shear and then the scale.",
  "The inverse sends ~(X,Y)~ to ~((X-kY)/2,Y)~.",
  "Its top-right entry is ~-k/2=1~, giving ~k=-2~.");
ask("Reverse three actions","Three invertible transformations A, B and C are applied in that chronological order. Which matrix restores the original column?",
  d,start(0,0),"~A^{-1}B^{-1}C^{-1}~","First identify the forward matrix.",
  "The forward matrix is ~CBA~.",
  "Its inverse is ~A^{-1}B^{-1}C^{-1}~, which acts first with ~C^{-1}~.",["~C^{-1}B^{-1}A^{-1}~","~A^{-1}B^{-1}C^{-1}~","~ABC~","~CBA~"]);

section("Recover area and orientation",undefined,12,[21,22,24,26],
  "If the forward matrix has non-zero determinant d, the reverse matrix has determinant ~1/d~. To recover a positive area divide the given image area by ~\\lvert d\\rvert~.",
  ["A triangle reconstructed backwards","The matrix ~\\begin{pmatrix}3&1\\\\0&-2\\end{pmatrix}~ has determinant ~-6~. An image triangle of area 42 came from a triangle of area 7. The sign shows that its orientation was reversed. The inverse has determinant ~-1/6~."]);
ask("Recover a full triangle area","A triangle maps under ~F=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}~ to vertices ~(0,0),(4,0),(2,2)~. Find the original area.",
  e,start(2,0),2,"Calculate the area of the given image first.",
  "The base is four and the height two, so the image area is 4.",
  "The determinant is 2. Divide by 2 to recover area 2.");
ask("A negative inverse determinant","For ~F=\\begin{pmatrix}4&1\\\\0&-1\\end{pmatrix}~, find the determinant of ~F^{-1}~.",
  e,start(4,1),"-1/4","Keep the sign during reciprocation.",
  "The forward determinant is ~-4~.",
  "The determinant of the inverse is ~1/(-4)=-1/4~.");
ask("An exact area fraction","An image has area 4 and the forward matrix is ~\\begin{pmatrix}3&1\\\\0&1\\end{pmatrix}~. Find its original area.",
  e,start(3,0),"4/3","Use the inverse area multiplier.",
  "The forward area multiplier is 3.",
  "Multiplying the image area by ~1/3~ gives ~4/3~.");
ask("Reconstruct a vertex","Under ~F=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix}~, the point P maps to ~(2,2)~. Recover P.",
  e,start(2,1),[2,-2],"Use the second equation first.",
  "Since ~-y=2~, we have ~y=-2~.",
  "Then ~2x-2=2~, giving ~x=2~ and ~P=(2,-2)~.","ordered");
ask("Check the orientation","A labelled triangle is clockwise in its image. The forward transformation has determinant ~-1~. How were its original labels ordered?",
  e,start(1,1),"Anticlockwise","Use the sign of the determinant.",
  "A negative determinant reverses orientation.",
  "The original must have been anticlockwise.",["Anticlockwise","Clockwise","Collinear","Impossible to tell"]);
ask("Recover a scale from two areas","A triangle of area ~3/2~ maps to area 6 under ~\\begin{pmatrix}k&1\\\\0&1\\end{pmatrix}~ with ~k>0~. Find k.",
  e,start(4,0),4,"Use the ratio of the two areas.",
  "The forward factor is ~6/(3/2)=4~.",
  "The positive determinant equals k, so ~k=4~.");
ask("Two area changes","A stretch of factor 3 is followed by a reflection and then a uniform enlargement by factor 2 about O. The final area is 84. Find the initial area.",
  e,start(3,1),7,"Multiply the three positive area factors.",
  "The factors are 3, 1 and ~2^2=4~, giving total 12.",
  "The original area is ~84/12=7~.");

section("Exit check",undefined,7,[28,29,30],
  "State the order of application, use the input columns in the correct order and distinguish recovering a map from undoing it.",
  ["A fixed image can determine a singular map","The two unit vectors both map to ~(1,2)~. Their images uniquely give the matrix ~\\begin{pmatrix}1&1\\\\2&2\\end{pmatrix}~. The determinant is zero, so the original vector cannot be recovered uniquely from the image."]);
ask("Exit · read the first image","A quarter turn anticlockwise about O is followed by a horizontal stretch by 3. Give the final image of ~(0,1)~.",
  a,start(3,0),[-3,0],"The rotation acts before the stretch.",
  "The unit point maps to ~(-1,0)~.",
  "The stretch changes this to ~(-3,0)~.","ordered");
ask("Exit · reconstruct from a sum","A linear map sends ~(1,1)~ to ~(2,1)~ and ~(1,-1)~ to ~(0,1)~. Give the image of ~(1,0)~.",
  c,start(0,0),[1,1],"Use half the sum of the two vectors.",
  "The sum has image ~(2,2)~.",
  "The required unit image is half of this, namely ~(1,1)~.","ordered");
ask("Exit · reverse the action","A map sends ~(x,y)~ to ~(2x+2y,y)~. Recover the original point with image ~(6,-1)~.",
  d,start(2,1),[4,-1],"First recover the unchanged height.",
  "Substitute ~y=-1~ to get ~2x-2=6~.",
  "Then ~x=4~ and the original point is ~(4,-1)~.","ordered");

export const fp1CompositionsDeck=assemble(advancedLessons.find(l=>l.id==="fp1Compositions")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Would a horizontal stretch followed by a quarter turn have the same effect as a quarter turn followed by the stretch?",
  objective:"Build and undo ordered transformations, recover a matrix from point images and check original areas.",
  success:"I can place factors in order, test independence of source vectors and distinguish an inverse area factor from a signed determinant.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Combined and inverse transformations",
  homework:"Compare the images of ~(2,-1)~ when a clockwise quarter turn about O and a vertical stretch by 3 are applied in opposite orders. Recover T from ~T\\binom12=\\binom34~ and ~T\\binom21=\\binom05~ using column vectors. Under T, an image has area 35. Find the original area.",
  examples,notes:[
    ["Order","First A and then B gives ~BA~ on column vectors."],
    ["Two mirrors","The turn is twice the directed angle between the mirrors through O."],
    ["Recovery","For input columns P and matching output columns Q, use ~T=QP^{-1}~ if P is invertible."],
    ["Inverse","Undo the most recent action first."],
    ["Area","Original area equals image area divided by the absolute forward determinant."]
  ]
});
