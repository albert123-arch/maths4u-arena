import {advancedLessons} from "./public-advanced-lessons";
import type {FP1VectorBasicsModel} from "./public-fp1-vector-fundamentals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1VectorBasicsModel>();
const arrow="fp1TranslateEnds",unit="fp1Normalise",dot="fp1DotSign",right="fp1PerpendicularTest",foot="fp1ScalarProjection";
const start=(...v:number[])=>[...v,0];

section("Read an arrow from its endpoints",undefined,10,[1,2,4],
  "A point ~A(x,y,z)~ is a place in space. The arrow from the origin ~O~ to A is the position vector ~\\mathbf a=\\overrightarrow{OA}=x\\mathbf i+y\\mathbf j+z\\mathbf k~, where the three letters in bold are unit directions along the axes. If B has position vector ~\\mathbf b~, the displacement from A to B is ~\\overrightarrow{AB}=\\mathbf b-\\mathbf a~. Enter vector components in x, y, z order.",
  ["Follow the arrow","For ~A(2,-1,4)~ and ~B(5,3,2)~, subtract the coordinates of A from those of B. This gives ~\\overrightarrow{AB}=3\\mathbf i+4\\mathbf j-2\\mathbf k~. Adding this displacement to A recovers B."]);
ask("Move between two points","The points are ~A(-1,2,-2)~ and ~B(2,-2,1)~. Find the three components of ~\\overrightarrow{AB}~ in order.",
  arrow,start(1,3,0),[3,-4,3],"B is the destination, so subtract the coordinates of A.",
  "The changes in x and y are ~2-(-1)=3~ and ~-2-2=-4~.",
  "The change in z is ~1-(-2)=3~. Thus ~\\overrightarrow{AB}=3\\mathbf i-4\\mathbf j+3\\mathbf k~.","ordered");
ask("Find the destination","Start at ~P(5,-2,3)~. The displacement ~\\overrightarrow{PQ}~ is ~-3\\mathbf i+3\\mathbf j-4\\mathbf k~. Give the coordinates of Q in order.",
  arrow,start(2,4,1),[2,1,-1],"Add the displacement to the starting position.",
  "Use ~\\overrightarrow{OQ}=\\overrightarrow{OP}+\\overrightarrow{PQ}~.",
  "Hence ~Q=(5-3,-2+3,3-4)=(2,1,-1)~.","ordered");
ask("Reverse the journey","The vector ~\\overrightarrow{RS}=2\\mathbf i-4\\mathbf j+5\\mathbf k~. Give the three components of ~\\overrightarrow{SR}~ in order.",
  arrow,start(4,1,1),[-2,4,-5],"Interchanging the endpoints reverses every component.",
  "Since ~\\overrightarrow{RS}+\\overrightarrow{SR}=\\mathbf0~, the two vectors are negatives of each other.",
  "The reverse displacement is ~-2\\mathbf i+4\\mathbf j-5\\mathbf k~.","ordered");
ask("Translate both ends","The same vector is added to the position vectors of two distinct points A and B to give A′ and B′. Which statement always holds?",
  arrow,start(3,5,0),"The directed displacement from A′ to B′ equals that from A to B","Write the same translation vector in both positions.",
  "Call the translation ~\\mathbf c~. The new displacement is ~(\\mathbf b+\\mathbf c)-(\\mathbf a+\\mathbf c)~.",
  "The two translation terms cancel, leaving ~\\mathbf b-\\mathbf a~.",
  ["The directed displacement from A′ to B′ equals that from A to B","The new points are always farther apart","Both position vectors are unchanged","The new displacement always points the other way"]);
ask("Locate a midpoint","Find the coordinates of the midpoint of ~C(-4,3,7)~ and ~D(2,7,1)~ in order.",
  arrow,start(6,2,0),[-1,5,4],"Travel halfway along the displacement from C to D.",
  "The components of ~\\overrightarrow{CD}~ are 6, 4 and −6.",
  "Add half this vector to C. The midpoint is ~(-4+3,3+2,7-3)=(-1,5,4)~.","ordered");

section("Separate a direction from its length",undefined,10,[6,7,9,10],
  "For a vector ~\\mathbf a~ with components ~x,y,z~, its magnitude is ~|\\mathbf a|=\\sqrt{x^2+y^2+z^2}~. Divide a non-zero vector by its magnitude to obtain a unit vector in the same direction. A negative multiple points the other way.",
  ["Reach a unit distance","For ~\\mathbf a=2\\mathbf i+3\\mathbf j+6\\mathbf k~, the magnitude is ~\\sqrt{4+9+36}=7~. A unit vector along it is ~\\frac17(2\\mathbf i+3\\mathbf j+6\\mathbf k)~. Its squared magnitude is ~49/49=1~."]);
ask("Measure a direction vector","Find the magnitude of ~3\\mathbf i-6\\mathbf j+6\\mathbf k~.",
  unit,start(1,2,0),9,"Add the squares of all three components.",
  "The sum is ~3^2+(-6)^2+6^2=81~.",
  "The magnitude is the positive square root, 9.");
ask("Normalise the arrow","Give the three components in order of the unit vector in the direction of ~2\\mathbf i-4\\mathbf j+4\\mathbf k~. Give exact fractions.",
  unit,start(3,1,0),["1/3","-2/3","2/3"],"Use the positive length as the divisor.",
  "The length is ~\\sqrt{4+16+16}=6~.",
  "Dividing by 6 gives ~\\tfrac13\\mathbf i-\\tfrac23\\mathbf j+\\tfrac23\\mathbf k~.","ordered");
ask("Find a signed scale factor","Let ~\\mathbf a=\\mathbf i-2\\mathbf j+2\\mathbf k~. Find the real number ~t~ for which ~t\\mathbf a=-2\\mathbf i+4\\mathbf j-4\\mathbf k~.",
  unit,start(5,1,1),-2,"Compare the first components and check the other two.",
  "Matching the coefficient of ~\\mathbf i~ gives ~t=-2~.",
  "The other components become 4 and −4, as required. The direction is reversed.");
ask("Travel to a fixed distance","Starting at ~A(1,-1,3)~, travel 6 units in the direction ~\\mathbf i+2\\mathbf j-2\\mathbf k~. Give the coordinates of the endpoint in order.",
  unit,start(2,4,0),[3,3,-1],"Form a unit vector before multiplying by the travel distance.",
  "The given direction has length 3. The required displacement is twice the given vector.",
  "Adding the components to A gives ~(1+2,-1+4,3-4)=(3,3,-1)~.","ordered");
ask("Recognise an exceptional vector","Which vector has no unit vector in its own direction?",
  unit,start(4,0,0),"The zero vector","A unit vector must have a definite direction.",
  "The zero vector has magnitude zero and no direction.",
  "Dividing by its magnitude would require division by zero.",
  ["A vector pointing downwards","A vector of length less than one but greater than zero","The zero vector","A vector with two zero components and one non-zero component"]);

section("Use the scalar product to read an angle",undefined,11,[11,12,14,15],
  "The scalar product ~\\mathbf a\\cdot\\mathbf b~ is the sum of the products of corresponding components. It is also ~|\\mathbf a||\\mathbf b|\\cos\\theta~, where ~\\theta~ is the angle from 0° to 180° between the two non-zero arrows placed tail to tail. A positive value means an angle below 90°, a negative value an angle above 90°.",
  ["Test an angle before calculating it","Take ~\\mathbf a=2\\mathbf i+\\mathbf j-\\mathbf k~ and ~\\mathbf b=-\\mathbf i+\\mathbf j+2\\mathbf k~. The product is ~-2+1-2=-3~ and both magnitudes are ~\\sqrt6~. Thus ~\\cos\\theta=-1/2~ and ~\\theta=120^\\circ~."]);
ask("Multiply matching components","Find ~\\mathbf a\\cdot\\mathbf b~ for ~\\mathbf a=2\\mathbf i-\\mathbf j+3\\mathbf k~ and ~\\mathbf b=4\\mathbf i+5\\mathbf j-2\\mathbf k~.",
  dot,start(2,2,0),-3,"Retain the signs of the individual terms.",
  "The three products are ~2(4)=8~, ~(-1)5=-5~ and ~3(-2)=-6~.",
  "Their sum is ~8-5-6=-3~.");
ask("Find an exact cosine","The vectors are ~\\mathbf a=\\mathbf i+2\\mathbf j+2\\mathbf k~ and ~\\mathbf b=2\\mathbf i+2\\mathbf j+\\mathbf k~. Find the cosine of the angle between them as a fraction.",
  dot,start(1,5,0),"8/9","Divide the scalar product by the product of the lengths.",
  "The scalar product is ~2+4+2=8~ and each length is 3.",
  "Thus ~\\cos\\theta=8/(3\\times3)=8/9~.");
ask("Interpret an obtuse angle","Two non-parallel non-zero vectors have scalar product −7. What type of angle do the directed vectors make when placed tail to tail?",
  dot,start(3,1,0),"Obtuse","The two lengths in the denominator are positive.",
  "The cosine has the same sign as the scalar product, so it is negative.",
  "The angle is greater than 90° and, since the vectors are not parallel, less than 180°.",
  ["Acute","Right","Obtuse","Zero"]);
ask("Locate the angle at a point","Given ~A(1,1,0)~, ~B(3,1,0)~ and ~C(2,2,0)~, find the angle BAC in degrees.",
  dot,start(5,6,1),45,"The middle letter A is the common tail.",
  "Use ~\\overrightarrow{AB}=2\\mathbf i~ and ~\\overrightarrow{AC}=\\mathbf i+\\mathbf j~. Their scalar product is 2.",
  "The cosine is ~2/(2\\sqrt2)=1/\\sqrt2~, so the angle is 45°.");
ask("Reverse one arrow only","Non-zero vectors ~\\mathbf a~ and ~\\mathbf b~ make an angle of 38°. Find the angle between ~-\\mathbf a~ and ~\\mathbf b~ in degrees.",
  dot,start(5,0,0),142,"Reversing one vector negates the scalar product.",
  "The magnitudes are unchanged, so the new cosine is ~-\\cos38^\\circ~.",
  "The supplementary angle is ~180^\\circ-38^\\circ=142^\\circ~.");

section("Solve a perpendicularity condition",undefined,10,[16,17,19],
  "For two non-zero vectors, a right angle is equivalent to a zero scalar product. A parameter is a number we can vary. Write the scalar product as an expression in that number, set it to zero and check the resulting vectors. The zero vector has no direction.",
  ["Choose a component","The vectors ~2\\mathbf i+\\mathbf j-\\mathbf k~ and ~\\mathbf i+t\\mathbf j+5\\mathbf k~ are perpendicular when ~2+t-5=0~. Hence ~t=3~. Checking gives ~2+3-5=0~."]);
ask("Find a parameter","Let ~\\mathbf a=2\\mathbf i-\\mathbf j+\\mathbf k~ and ~\\mathbf b=\\mathbf i+t\\mathbf j+\\mathbf k~. Find ~t~ so that these vectors are perpendicular.",
  right,start(1,4,0),3,"The second component of the first vector is negative.",
  "The scalar product is ~2-t+1=3-t~.",
  "Setting this equal to zero gives ~t=3~. Neither vector is zero.");
ask("Set a right angle at B","The points are ~A(3,0,2)~, ~B(1,1,1)~ and ~C(2,t,0)~. Find ~t~ such that angle ABC is a right angle.",
  right,start(2,3,1),2,"Use the displacements from B to the other two points.",
  "The components of ~\\overrightarrow{BA}~ are 2, −1, 1 and those of ~\\overrightarrow{BC}~ are ~1,t-1,-1~.",
  "The equation ~2-(t-1)-1=0~ gives ~t=2~.");
ask("Two possible settings","The vectors ~t\\mathbf i+2\\mathbf j~ and ~t\\mathbf i-8\\mathbf j~ are perpendicular. Give both possible real values of ~t~ in increasing order.",
  right,start(3,6,0),[-4,4],"Here the parameter occurs in both vectors.",
  "The scalar product gives ~t^2-16=0~.",
  "The two factors ~t-4~ and ~t+4~ give ~-4~ and ~4~. Both vector pairs are non-zero.","ordered");
ask("Check a claim involving zero","A student calculates that the scalar product of the zero vector and a non-zero vector is zero. What can be concluded about the angle between them?",
  right,start(1,4,1),"The angle is undefined","Check both magnitudes before dividing by them.",
  "The scalar product is indeed zero, but the product of the magnitudes is also zero.",
  "There is no direction for the zero vector, so there is no defined angle.",
  ["The angle is 0°","The angle is 90°","The angle is 180°","The angle is undefined"]);
ask("Find a perpendicular displacement","A point P has coordinates ~P(t,2,-1)~. The vector from ~A(3,0,1)~ to P is perpendicular to ~\\mathbf i+2\\mathbf j+3\\mathbf k~. Find the x-coordinate of P.",
  right,start(2,5,1),5,"First write the displacement from A.",
  "The components of ~\\overrightarrow{AP}~ are ~t-3,2,-2~.",
  "Hence ~(t-3)+4-6=0~, which gives ~t=5~.");

section("Project onto a directed axis",undefined,12,[21,22,24,26],
  "Let the axis pass through O in the direction of a non-zero vector ~\\mathbf b~. Its unit vector is ~\\mathbf e=\\mathbf b/|\\mathbf b|~. The signed scalar component of ~\\mathbf a~ is the number ~s=\\mathbf a\\cdot\\mathbf e~. The projected vector is ~s\\mathbf e~. If ~\\mathbf a=\\overrightarrow{OP}~, the point H with ~\\overrightarrow{OH}=s\\mathbf e~ is the foot of the perpendicular from P.",
  ["Distinguish a number from an arrow","For ~\\mathbf a=5\\mathbf i~ and ~\\mathbf b=3\\mathbf i+4\\mathbf j~, the unit direction is ~\\mathbf e=(3\\mathbf i+4\\mathbf j)/5~. The signed component is 3. The projected vector is ~\\frac95\\mathbf i+\\frac{12}5\\mathbf j~."]);
ask("Find a signed component","The point P is ~(1,2,1)~. Find the signed scalar component of ~\\overrightarrow{OP}~ along ~\\mathbf b=2\\mathbf i+\\mathbf j+2\\mathbf k~.",
  foot,start(2,4,0),2,"Divide the scalar product by the length of the direction vector.",
  "The scalar product is ~1(2)+2(1)+1(2)=6~. The length of the direction vector is 3.",
  "The signed component is ~6/3=2~.");
ask("Locate the projected point","The point P is ~(1,2,1)~. H is the foot of the perpendicular from P to the line through O in direction ~2\\mathbf i+\\mathbf j+2\\mathbf k~. Give the coordinates of H in order.",
  foot,start(3,4,0),["4/3","2/3","4/3"],"Multiply the signed component by the unit vector along the line.",
  "The scalar product with the direction vector is 6 and its squared length is 9.",
  "The projection is ~\\frac69(2\\mathbf i+\\mathbf j+2\\mathbf k)~, so ~H=(4/3,2/3,4/3)~.","ordered");
ask("Project against an axis","Find the signed component of ~-3\\mathbf i+2\\mathbf j+\\mathbf k~ along ~2\\mathbf i+\\mathbf j+2\\mathbf k~.",
  foot,start(1,0,0),"-2/3","A signed component can be negative.",
  "The scalar product is ~-6+2+2=-2~ and the direction has magnitude 3.",
  "The component is ~-2/3~. The foot is on the opposite side of the origin to the positive direction.");
ask("Reverse the axis","A vector has signed component 7 along a unit vector. The unit vector is reversed. What happens to the signed component and the projected vector?",
  foot,start(4,6,1),"The component becomes −7 and the projected vector is unchanged","Both factors in the projection can change sign.",
  "If the original unit direction is ~\\mathbf e~, the new scalar component is ~-7~.",
  "The projected vector becomes ~(-7)(-\\mathbf e)=7\\mathbf e~, the same as before.",
  ["Both stay unchanged","Both reverse","The component becomes −7 and the projected vector is unchanged","The component stays 7 and the projected vector reverses"]);
ask("Find the perpendicular remainder","The projection of ~\\mathbf a=3\\mathbf i+4\\mathbf j+5\\mathbf k~ onto the z-axis is ~5\\mathbf k~. Find the magnitude of the component perpendicular to that axis.",
  foot,start(6,3,0),5,"Subtract the projected vector before finding a length.",
  "The remainder is ~\\mathbf a-5\\mathbf k=3\\mathbf i+4\\mathbf j~.",
  "Its magnitude is ~\\sqrt{3^2+4^2}=5~.");
ask("Perpendicular displacement from a line","A point P is ~(1,2,1)~ and the foot H on a line through O is ~(4/3,2/3,4/3)~. Find the square of the perpendicular distance PH.",
  foot,start(5,4,0),2,"Use either the three differences or the right triangle OPH.",
  "The squared displacement is ~(1-4/3)^2+(2-2/3)^2+(1-4/3)^2~.",
  "This equals ~1/9+16/9+1/9=2~.");
ask("Move the foot to the origin","A point P has coordinates ~(t,2,1)~. Its projection on the line through O in direction ~2\\mathbf i+\\mathbf j+2\\mathbf k~ is O. Find ~t~.",
  foot,start(2,1,0),-2,"The position vector of P must be perpendicular to the direction.",
  "The scalar product with the direction is ~2t+2+2~.",
  "Setting the expression to zero gives ~t=-2~.");

section("Exit check · specify the direction",undefined,7,[28,29,30],
  "Decide whether an answer is a point, a vector or a single number. Choose the correct starting point, check the order of subtraction and use a unit vector for a signed component.",
  ["Check a projection geometrically","The point P is ~(4,3,0)~ and the axis is the positive y-axis. The projection is ~3\\mathbf j~ and the foot is ~H(0,3,0)~. The remaining vector ~\\overrightarrow{HP}=4\\mathbf i~ is perpendicular to the axis."]);
ask("Normalise a displacement","For ~A(4,-1,2)~ and ~B(2,0,4)~, give the components of the unit vector in the direction from A to B, in order.",
  unit,start(4,2,1),["-2/3","1/3","2/3"],"Use B minus A, then divide by the magnitude.",
  "The displacement has components −2, 1 and 2. Its length is ~\\sqrt{4+1+4}=3~.",
  "The unit vector is ~-\\tfrac23\\mathbf i+\\tfrac13\\mathbf j+\\tfrac23\\mathbf k~.","ordered");
ask("Recover a coordinate","Let ~P(1,-1,0)~, ~Q(3,0,2)~ and ~R(t,3,1)~. Find ~t~ if the segments PQ and PR meet at a right angle.",
  right,start(1,4,1),-2,"Use P as the tail of both arrows.",
  "The two displacements have components ~2,1,2~ and ~t-1,4,1~.",
  "Perpendicularity requires ~2(t-1)+4+2=0~, giving ~t=-2~.");
ask("Separate length from sign","A displacement has components −6, 8 and 0. The positive axis direction is ~3\\mathbf i-4\\mathbf j~. Give its signed component along that axis and then the length of its projection.",
  foot,start(3,0,0),[-10,10],"The length of the projection is the absolute value of the signed component.",
  "The signed component is ~((-6)3+8(-4))/5=-10~.",
  "The projection has length ~|-10|=10~. Its direction is opposite to the given axis.","ordered");

export const fp1VectorBasicsDeck=assemble(advancedLessons.find(l=>l.id==="fp1VectorBasics")!,groups,cards,{model:foot,seed:start(1,4,0)},{
  hook:"Rotate the picture until two arrows seem perpendicular. How could you check the angle without trusting the view?",
  objective:"Build a displacement from two points, find a unit direction and use the scalar product to measure angles and projections.",
  success:"I can distinguish a position, a displacement and a signed component and verify the foot of a perpendicular.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Foundations for lines and planes",
  homework:"Let A be (2, 1, −1) and B be (4, 0, 1). Find the unit vector from A to B. Calculate the signed component of AB along the positive y-axis. Find the coordinates of the foot of the perpendicular from B to the x-axis.",
  examples,notes:[
    ["Position","A position vector starts at the origin."],
    ["Displacement","Subtract the starting position from the finishing position."],
    ["Unit vector","Divide by the non-zero magnitude."],
    ["Angle","For non-zero vectors a zero scalar product gives a right angle."],
    ["Projection","Multiply a signed component by its unit direction."]
  ]
});
