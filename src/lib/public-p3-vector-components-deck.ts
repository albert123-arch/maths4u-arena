import {advancedLessons} from "./public-advanced-lessons";
import type {P3ComponentsModel} from "./public-p3-vector-components-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ComponentsModel>();
const basis="p3BasisSteps",move="p3PositionDifference",sides="p3SideSum",unit="p3DirectionLength",half="p3HalfSegment";
const start=(...v:number[])=>[...v,0];

section("Read the components",undefined,9,[1,3,5],
  "The unit vectors ~\\mathbf i,\\mathbf j,\\mathbf k~ point along the positive x, y and z axes. A column lists the signed moves in that order. In a plane use two components. In space keep all three, including any zeros. A point P has position vector ~\\overrightarrow{OP}~ from the origin O.",
  ["Match a point to its arrow","For ~P(2,-3,5)~, the position vector is ~\\overrightarrow{OP}=2\\mathbf i-3\\mathbf j+5\\mathbf k~. Its column is ~\\begin{pmatrix}2\\\\-3\\\\5\\end{pmatrix}~. The middle entry describes three units in the negative y direction."]);
ask("Three axis moves","From O move 3 units along positive x, 2 along positive y and 4 along positive z. Enter the coordinates of the endpoint P in x, y, z order.",
  basis,start(1,0,0),[3,2,4],"Read the axes in the small direction diagram. Each step changes one coordinate.",
  "After the first two moves the point is ~(3,2,0)~.",
  "The z move adds 4 to the last coordinate, giving ~P(3,2,4)~.","ordered");
ask("A missing direction","Write ~5\\mathbf i-3\\mathbf k~ as three components in x, y, z order.",
  basis,start(8,1,1),[5,0,-3],"Which basis vector has coefficient zero?",
  "The coefficients of ~\\mathbf i~ and ~\\mathbf k~ are 5 and ~-3~.",
  "There is no ~\\mathbf j~ term, so the column is ~\\begin{pmatrix}5\\\\0\\\\-3\\end{pmatrix}~.","ordered");
ask("Reverse just one component","A point P has position vector ~3\\mathbf i+2\\mathbf j+4\\mathbf k~. Reflect P in the xz-plane. Give the new coordinates in order.",
  basis,start(2,1,0),[3,-2,4],"The xz-plane consists of the points with y-coordinate zero.",
  "Reflection preserves the x and z coordinates and changes the sign of y.",
  "Only the middle coordinate changes. The image is ~(3,-2,4)~.","ordered");
ask("Scale in a plane","For ~\\mathbf a=\\begin{pmatrix}-2\\\\5\\end{pmatrix}~, give the two components of ~-3\\mathbf a~ in order.",
  basis,start(3,0,1),[6,-15],"Apply the scalar to every entry.",
  "The horizontal component is ~(-3)(-2)=6~.",
  "The vertical component is ~(-3)(5)=-15~. The negative scalar reverses the direction.","ordered");
ask("Recover the multiplier","The vector ~p\\mathbf i-9\\mathbf j+6\\mathbf k~ is a multiple of ~2\\mathbf i-3\\mathbf j+2\\mathbf k~. Find p.",
  basis,start(5,1,0),6,"Find one common scale factor from the known coefficients.",
  "Comparing y components gives ~-9\\div(-3)=3~. The z components agree since ~3(2)=6~.",
  "Therefore ~p=3(2)=6~.");

section("Use finish minus start",undefined,10,[6,7,9,10],
  "The displacement ~\\overrightarrow{AB}~ begins at A and ends at B. Since ~\\overrightarrow{OA}+\\overrightarrow{AB}=\\overrightarrow{OB}~, subtract the position of A from the position of B. Translating both points by the same vector preserves their displacement.",
  ["An arrow away from the origin","For ~A(-2,1,4)~ and ~B(3,0,-1)~, the displacement has components ~3-(-2)=5~, ~0-1=-1~ and ~-1-4=-5~. Thus ~\\overrightarrow{AB}=5\\mathbf i-\\mathbf j-5\\mathbf k~."]);
ask("A displacement in space","Given ~A(1,-2,1)~ and ~B(4,0,-1)~, find the components of ~\\overrightarrow{AB}~ in order.",
  move,start(4,0,0),[3,2,-2],"Start with the coordinates of B.",
  "The first two components are ~4-1=3~ and ~0-(-2)=2~.",
  "The last one is ~-1-1=-2~, giving ~3\\mathbf i+2\\mathbf j-2\\mathbf k~.","ordered");
ask("Go back along the arrow","For ~A(2,2,1)~ and ~B(5,4,-1)~, give the components of ~\\overrightarrow{BA}~ in order.",
  move,start(4,1,1),[-3,-2,2],"This arrow finishes at A.",
  "Subtract B from A. The first two entries are ~2-5=-3~ and ~2-4=-2~.",
  "The third is ~1-(-1)=2~. The reversed vector is ~-3\\mathbf i-2\\mathbf j+2\\mathbf k~.","ordered");
ask("Recover the destination","A robot leaves ~P(-3,5)~ with displacement ~4\\mathbf i-7\\mathbf j~. Give its final x-coordinate then y-coordinate.",
  move,start(4,1,0),[1,-2],"Add the displacement to the starting position.",
  "The new x-coordinate is ~-3+4=1~.",
  "The new y-coordinate is ~5-7=-2~, giving the point ~(1,-2)~.","ordered");
ask("Recover the starting point","A move of ~-2\\mathbf i+4\\mathbf j+\\mathbf k~ ends at ~C(5,2,0)~. Give the starting coordinates in order.",
  move,start(7,0,1),[7,-2,-1],"Subtract the displacement from the known endpoint.",
  "The first two starting coordinates are ~5-(-2)=7~ and ~2-4=-2~.",
  "The last is ~0-1=-1~. Adding the move to ~(7,-2,-1)~ recovers C.","ordered");
ask("Slide both points","A and B are translated by the same vector ~\\mathbf t~ to P and Q. Which vector is equal to ~\\overrightarrow{PQ}~ for every translation?",
  move,start(8,1,0),"The displacement from A to B","Write the two new position vectors before subtracting.",
  "If the original position vectors are ~\\mathbf a~ and ~\\mathbf b~, then ~\\overrightarrow{OP}=\\mathbf a+\\mathbf t~ and ~\\overrightarrow{OQ}=\\mathbf b+\\mathbf t~.",
  "Subtracting cancels the translation. The result is ~\\mathbf b-\\mathbf a=\\overrightarrow{AB}~.",["The translation vector","The displacement from B to A","The displacement from A to B"]);

section("Choose a route through a parallelogram",undefined,10,[11,12,14,15],
  "When O, A, B and C are consecutive vertices of a parallelogram, opposite sides have equal vectors in matching directions. Put ~\\mathbf a=\\overrightarrow{OA}~ and ~\\mathbf c=\\overrightarrow{OC}~. Then ~\\overrightarrow{OB}=\\mathbf a+\\mathbf c~ and ~\\overrightarrow{AC}=\\mathbf c-\\mathbf a~.",
  ["Go through the origin","Suppose ~\\mathbf a=2\\mathbf i+\\mathbf k~ and ~\\mathbf c=4\\mathbf j-2\\mathbf k~. Going from A to O and then to C gives ~-\\mathbf a+\\mathbf c=-2\\mathbf i+4\\mathbf j-3\\mathbf k~."]);
ask("The far corner","In parallelogram OABC, O is the origin, ~A(3,0,1)~ and ~C(0,3,2)~. Find the coordinates of B in order.",
  sides,start(1,0,0),[3,3,3],"Use the path from O to A and then from A to B.",
  "The second move equals ~\\overrightarrow{OC}=3\\mathbf j+2\\mathbf k~.",
  "Add to ~\\overrightarrow{OA}=3\\mathbf i+\\mathbf k~ to get ~3\\mathbf i+3\\mathbf j+3\\mathbf k~. Thus ~B(3,3,3)~.","ordered");
ask("The other diagonal","For ~A(3,0,1)~ and ~C(0,-3,2)~, give the components of ~\\overrightarrow{AC}~ in order.",
  sides,start(3,1,1),[-3,-3,1],"Follow A to O, then O to C.",
  "The reverse of ~\\overrightarrow{OA}~ is ~-3\\mathbf i-\\mathbf k~.",
  "Adding ~-3\\mathbf j+2\\mathbf k~ gives ~-3\\mathbf i-3\\mathbf j+\\mathbf k~.","ordered");
ask("A missing side","O is the origin in parallelogram OABC. If ~A(2,-1,3)~ and ~B(1,4,5)~, find the coordinates of C in order.",
  sides,start(0,0,0),[-1,5,2],"Find the vector from A to B.",
  "The displacement ~\\overrightarrow{AB}~ has entries ~1-2=-1~, ~4-(-1)=5~, ~5-3=2~.",
  "As ~\\overrightarrow{OC}=\\overrightarrow{AB}~, the point is ~C(-1,5,2)~.","ordered");
ask("Without an origin vertex","A, B, C and D are consecutive vertices of a parallelogram. Given ~A(1,2)~, ~B(5,1)~ and ~D(-2,4)~, find C in x, y order.",
  sides,start(5,1,0),[2,3],"The displacement from B to C equals the one from A to D.",
  "We have ~\\overrightarrow{AD}=-3\\mathbf i+2\\mathbf j~.",
  "Apply this to B to get ~C(5-3,1+2)=(2,3)~.","ordered");
ask("Scale before subtracting","Let ~\\mathbf a=2\\mathbf i-\\mathbf j+3\\mathbf k~ and ~\\mathbf b=\\mathbf i+4\\mathbf k~. Give the three components of ~2\\mathbf a-3\\mathbf b~.",
  sides,start(0,0,1),[1,-2,-6],"Include the zero y component of the second vector.",
  "The scaled vectors are ~4\\mathbf i-2\\mathbf j+6\\mathbf k~ and ~3\\mathbf i+12\\mathbf k~.",
  "Subtract component by component to get ~\\mathbf i-2\\mathbf j-6\\mathbf k~.","ordered");

section("Keep direction and change length",undefined,11,[16,18,20],
  "For ~\\mathbf d=x\\mathbf i+y\\mathbf j+z\\mathbf k~, Pythagoras gives ~|\\mathbf d|=\\sqrt{x^2+y^2+z^2}~. If ~\\mathbf d\\ne\\mathbf0~, divide by this length to get a unit vector in the same direction. Negating that vector gives the opposite direction. A zero vector has no direction.",
  ["Build a vector of length ten","The vector ~-3\\mathbf i+4\\mathbf j~ has length 5. Its unit vector is ~-\\tfrac35\\mathbf i+\\tfrac45\\mathbf j~. Multiply by 10 to obtain ~-6\\mathbf i+8\\mathbf j~, whose length is ~\\sqrt{36+64}=10~."]);
ask("Use all three squares","Find the length of ~2\\mathbf i-\\mathbf j+2\\mathbf k~.",
  unit,start(1,0,0),3,"Square the negative component with its sign inside brackets.",
  "The squared length is ~2^2+(-1)^2+2^2=9~.",
  "The length is the non-negative square root, so it is 3.");
ask("A missing component","The vector ~2\\mathbf i+3\\mathbf j+p\\mathbf k~ has length 7. Find both possible values of p, smaller first.",
  unit,start(7,1,0),[-6,6],"The square determines the magnitude of the missing component.",
  "Squaring gives ~4+9+p^2=49~, hence ~p^2=36~.",
  "Both signs work, so the answers are ~-6~ and 6.","ordered");
ask("Keep the direction","Give the three exact components of the unit vector in the direction of ~2\\mathbf i-\\mathbf j+2\\mathbf k~.",
  unit,start(4,0,0),["2/3","-1/3","2/3"],"Divide all three entries by the same positive length.",
  "The original magnitude is ~\\sqrt{4+1+4}=3~.",
  "The unit vector is ~\\tfrac23\\mathbf i-\\tfrac13\\mathbf j+\\tfrac23\\mathbf k~. Its squared length is ~\\tfrac{4+1+4}{9}=1~.","ordered");
ask("Turn the unit vector around","Give the three components of a unit vector opposite to ~2\\mathbf i+3\\mathbf j-6\\mathbf k~.",
  unit,start(5,1,1),["-2/7","-3/7","6/7"],"Reverse all three signs and preserve length one.",
  "The magnitude is ~\\sqrt{4+9+36}=7~.",
  "Divide the negative vector by 7 to get ~-\\tfrac27\\mathbf i-\\tfrac37\\mathbf j+\\tfrac67\\mathbf k~.","ordered");
ask("Travel a specified distance","Starting at ~A(1,0,-1)~, move 6 units in the direction of ~2\\mathbf i-\\mathbf j+2\\mathbf k~. Give the final coordinates in order.",
  unit,start(8,0,0),[5,-2,3],"Find the displacement of length 6 before adding the position of A.",
  "The direction vector has length 3. Twice it is ~4\\mathbf i-2\\mathbf j+4\\mathbf k~, of length 6.",
  "Add the displacement to the position of A. The endpoint is ~(5,-2,3)~.","ordered");

section("Locate a midpoint",undefined,13,[21,23,25,27],
  "For the midpoint M of AB, the two displacements ~\\overrightarrow{AM}~ and ~\\overrightarrow{MB}~ are equal. From the origin travel to A and add half the displacement to B. This gives ~\\overrightarrow{OM}=\\tfrac12(\\overrightarrow{OA}+\\overrightarrow{OB})~. Average each corresponding pair of coordinates.",
  ["Reverse the midpoint calculation","If ~A(-1,4,2)~ and ~M(2,1,3)~, double the position of M and subtract the position of A. This gives ~B(4-(-1),2-4,6-2)=(5,-2,4)~."]);
ask("Halfway along a segment","Given ~A(-2,1,0)~ and ~B(4,3,4)~, find the midpoint M in x, y, z order.",
  half,start(1,0,0),[1,2,2],"Average the x entries, then the y entries, then the z entries.",
  "The coordinate sums are ~-2+4=2~, ~1+3=4~ and ~0+4=4~.",
  "Halving gives ~M(1,2,2)~.","ordered");
ask("Check the two halves","The midpoint of ~A(-2,1,0)~ and ~B(4,3,4)~ is ~M(1,2,2)~. Give the components of ~\\overrightarrow{AM}~.",
  half,start(3,0,0),[3,1,2],"Half the full displacement should give the same answer.",
  "From A to M the changes are ~1-(-2)=3~, ~2-1=1~ and ~2-0=2~.",
  "From M to B the changes are also 3, 1 and 2. Hence ~\\overrightarrow{AM}=3\\mathbf i+\\mathbf j+2\\mathbf k~.","ordered");
ask("A midpoint with fractional coordinates","Find the midpoint of ~A(2,1,-2)~ and ~B(3,-2,5)~. Give its coordinates in order.",
  half,start(6,1,1),["5/2","-1/2","3/2"],"Keep the negative sign when adding the y entries.",
  "The coordinate sums are 5, ~-1~ and 3.",
  "Divide each by 2. The midpoint is ~\\left(\\tfrac52,-\\tfrac12,\\tfrac32\\right)~.","ordered");
ask("Find a missing endpoint","If ~M(1,-3,2)~ is the midpoint of A and B and ~B(4,2,-1)~, find the coordinates of A.",
  half,start(5,0,1),[-2,-8,5],"Twice the midpoint position equals the sum of the two endpoint positions.",
  "Use ~\\overrightarrow{OA}=2\\overrightarrow{OM}-\\overrightarrow{OB}~.",
  "The result is ~A(2-4,-6-2,4-(-1))=(-2,-8,5)~.","ordered");
ask("Move one end only","A remains fixed. B moves by ~4\\mathbf i-6\\mathbf j+2\\mathbf k~. Give the displacement components of the midpoint in order.",
  half,start(8,1,0),[2,-3,1],"Compare the two averages before and after moving B.",
  "Only the second position vector changes in ~\\tfrac12(\\overrightarrow{OA}+\\overrightarrow{OB})~.",
  "The midpoint moves by half the given vector, which is ~2\\mathbf i-3\\mathbf j+\\mathbf k~.","ordered");
ask("Use both diagonals","In a parallelogram ABCD, ~A(2,1)~, ~C(6,7)~ and ~B(8,3)~. Give D in x, y order.",
  sides,start(2,0,1),[0,5],"The diagonals of a parallelogram have the same midpoint.",
  "The midpoint of AC is ~(4,4)~. This must also be the midpoint of BD.",
  "Double that point and subtract the position of B to get ~D(8-8,8-3)=(0,5)~.","ordered");
ask("Midpoint to endpoint distance","A segment joins ~P(-2,1,0)~ to ~Q(2,-3,2)~. Find the distance from its midpoint to Q.",
  half,start(4,0,0),3,"Use half the magnitude of the full displacement.",
  "The displacement is ~4\\mathbf i-4\\mathbf j+2\\mathbf k~. Its length is ~\\sqrt{16+16+4}=6~.",
  "The midpoint divides the length in half. The required distance is 3.");

section("Exit check",undefined,7,[28,29,30],
  "Check which point starts each arrow. Use a difference for displacement, a sum for a route and an average for a midpoint. Check unit vectors by squaring their components and adding.",
  ["Compare displacement and position","From ~P(1,1,1)~ to ~Q(4,5,1)~ the displacement is ~3\\mathbf i+4\\mathbf j~. The zero z component gives a length of ~\\sqrt{9+16}=5~. The position vector of Q would instead be ~4\\mathbf i+5\\mathbf j+\\mathbf k~."]);
ask("Exit · directed displacement","For ~P(-1,2,4)~ and ~Q(3,-2,1)~, find the components of ~\\overrightarrow{QP}~.",
  move,start(4,1,1),[-4,4,3],"Start at Q, then subtract its coordinates from the coordinates of P.",
  "The first two changes are ~-1-3=-4~ and ~2-(-2)=4~.",
  "The final change is ~4-1=3~, so the column has entries ~-4,4,3~.","ordered");
ask("Exit · a unit direction","Find the three components of the unit vector in the direction of ~-4\\mathbf i+4\\mathbf j+7\\mathbf k~.",
  unit,start(5,1,0),["-4/9","4/9","7/9"],"The sum of the squared components is a perfect square.",
  "The magnitude is ~\\sqrt{16+16+49}=9~.",
  "Divide each component by 9 to obtain ~-\\tfrac49\\mathbf i+\\tfrac49\\mathbf j+\\tfrac79\\mathbf k~.","ordered");
ask("Exit · midpoint condition","The midpoint of ~A(3,-2,k)~ and ~B(1,6,5)~ lies in the xy-plane. Find k.",
  half,start(6,0,1),-5,"The z-coordinate of any point in the xy-plane is zero.",
  "The midpoint has z-coordinate ~\\tfrac12(k+5)~.",
  "Set this equal to zero. Then ~k+5=0~, giving ~k=-5~.");

export const p3ComponentsDeck=assemble(advancedLessons.find(l=>l.id==="p3Components")!,groups,cards,{model:move,seed:start(4,0,0)},{
  hook:"Translate both endpoints of the arrow and turn the drawing. Which changes affect the three numbers that describe the displacement?",
  objective:"Read components in two and three dimensions, calculate displacements and unit vectors and locate midpoints.",
  success:"I can distinguish a point from a vector, follow a route and check both the length and direction of my answer.",
  codes:"9709 P3 · 3.7 Vectors · Components, displacement, length and midpoint",
  homework:"Find the displacement and distance from ~A(-1,2,0)~ to ~B(1,5,6)~. Give a unit vector opposite to this displacement. If ~C(3,-2,4)~ is the midpoint of BD, find D.",
  examples,notes:[
    ["Basis","The three coefficients follow x, y and z in order."],
    ["Displacement","Use the final position minus the initial position."],
    ["Routes","Add arrows placed end to end."],
    ["Unit vector","Divide a non-zero vector by its magnitude."],
    ["Midpoint","Take the average of the two position vectors."]
  ]
});
