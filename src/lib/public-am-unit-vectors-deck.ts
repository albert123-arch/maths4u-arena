import {additionalLessons} from "./public-additional-lessons";
import type {AmUnitVectorsModel} from "./public-am-unit-vectors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmUnitVectorsModel>();
const place="amMoveOrigin",size="amVectorSize",shrink="amShrinkToOne",scale="amScaleDirection",test="amUnitCandidate";
const start=(...v:number[])=>[...v,0];

section("Where is the origin?",undefined,9,[1,3,4],
  "The position vector of P relative to O is ~\\mathbf p=\\overrightarrow{OP}~. It starts at O. On the map, keep the grid fixed and move the reference point O. The coefficients of ~\\mathbf i~ and ~\\mathbf j~ measure steps in the positive x and y directions.",
  ["Change the origin","A map gives ~P(2,-1)~ and ~O(-1,1)~. Relative to O the position vector is ~3\\mathbf i-2\\mathbf j~. Choose ~O'(1,1)~ instead. The same point now has position vector ~\\mathbf i-2\\mathbf j~."]);
ask("Read a point from the origin","The origin is ~(0,0)~ and ~P(-2,1)~. Enter the coefficients of ~\\mathbf i~ and ~\\mathbf j~ in the position vector of P.",place,start(0,0,-2,1,0),[-2,1],
  "Write the displacement from O to P.","The horizontal step is −2 and the vertical step is 1.",
  "Hence ~\\overrightarrow{OP}=-2\\mathbf i+\\mathbf j~.","ordered");
ask("Read the position from the letters","For distinct points O and P, which expression must give the position vector of P relative to O?",place,start(-2,1,2,-2,1),"~-\\overrightarrow{PO}~",
  "The required arrow ends at P.","The reverse of the journey from P to O is the journey from O to P.",
  "Hence ~-\\overrightarrow{PO}=\\overrightarrow{OP}~. The length alone loses the direction.",
  ["~\\overrightarrow{PO}~","~-\\overrightarrow{PO}~","~|\\overrightarrow{OP}|~"]);
ask("Relocate a survey station","A station O is at ~(-1,-2)~ on a fixed map. A tree P is at ~(2,2)~. Give the position vector of P relative to O as two components.",place,start(-1,-2,2,2,0),[3,4],
  "Subtract the map position of the station.","The change across is ~2-(-1)=3~. The rise is ~2-(-2)=4~.",
  "The tree is at ~3\\mathbf i+4\\mathbf j~ relative to the station.","ordered");
ask("Reconstruct the reference point","A buoy is at ~(1,-1)~ on the map. Its position vector relative to a boat is ~3\\mathbf i-2\\mathbf j~. Find the boat coordinates.",place,start(0,1,1,-1,0),[-2,1],
  "The boat is the start of the given arrow.","Subtract the two changes from the buoy coordinates.",
  "The start is ~(1-3,-1+2)=(-2,1)~.","ordered");
ask("Move the origin only","O moves 2 units to the right while P stays fixed. How does the position vector of P relative to O change?",place,start(-1,2,0,-2,0),"Subtract ~2\\mathbf i~",
  "Move the tail towards the right.","Subtracting the new x-coordinate of O reduces the horizontal component by 2.",
  "The vertical component is unchanged. The vector changes by ~-2\\mathbf i~.",
  ["Add ~2\\mathbf i~","No change","Subtract ~2\\mathbf i~"]);

section("Measure a vector",undefined,9,[6,7,9,10],
  "The magnitude ~|\\mathbf a|~ is the length of the arrow. Pythagoras gives ~|x\\mathbf i+y\\mathbf j|=\\sqrt{x^2+y^2}~. Square each signed component. The length is always non-negative.",
  ["An exact length","For ~\\mathbf a=-2\\mathbf i-4\\mathbf j~, the squared length is ~4+16=20~. Its length is ~\\sqrt{20}=2\\sqrt5~. The opposite vector has the same length."]);
ask("Measure a downhill cable","A cable has displacement ~4\\mathbf i-3\\mathbf j~ metres. Find its straight-line length in metres.",size,start(4,-3,1),5,
  "Use the two perpendicular legs.","The square of the length is ~4^2+(-3)^2=25~.",
  "The length is ~\\sqrt{25}=5~ metres.");
ask("Keep the radical exact","Choose the exact magnitude of ~-5\\mathbf i+2\\mathbf j~.",size,start(-5,2,0),"~\\sqrt{29}~",
  "Square both signed components separately.","The sum of the squares is ~25+4=29~.",
  "Taking the positive square root gives ~\\sqrt{29}~.",["~\\sqrt{21}~","~\\sqrt{29}~","~7~"]);
ask("A vertical position vector","A point lies at ~-5\\mathbf j~ relative to the origin. How far is it from the origin?",size,start(0,-5,0),5,
  "A negative direction does not make the length negative.","The horizontal component is zero.",
  "The magnitude is ~\\sqrt{0^2+(-5)^2}=5~.");
ask("Recover both possible changes","The vector ~k\\mathbf i+3\\mathbf j~ has magnitude 5. Give both possible values of k.",size,start(1,3,0),[-4,4],
  "The length equation gives a square.","Solve ~k^2+9=25~ to get ~k^2=16~.",
  "Both ~k=-4~ and ~k=4~ work. Their arrows mirror each other in the y-axis.");
ask("Use a distance to find a parameter","Point P has position vector ~(t-1)\\mathbf i-4\\mathbf j~. It is 5 units from O and lies to the left of the y-axis. Find t.",size,start(-3,-4,0),-2,
  "The first component is negative.","From ~(t-1)^2+16=25~ we get ~t-1=\\pm3~.",
  "Left of the y-axis requires ~t-1=-3~, giving ~t=-2~.");

section("A similar triangle of length one",undefined,12,[11,12,14,16],
  "For a non-zero vector, shrink or stretch both legs by the same positive factor. To change the hypotenuse from ~|\\mathbf a|~ to 1, use ~1/|\\mathbf a|~. Zoom into the unit circle. The new arrow ends on the circle and keeps its direction.",
  ["Divide each component","For ~\\mathbf a=5\\mathbf i-12\\mathbf j~, the length is 13. A unit vector along it is ~\\frac5{13}\\mathbf i-\\frac{12}{13}\\mathbf j~. Check ~25/169+144/169=1~ and compare the signs."]);
ask("Shrink the arrow","Find the horizontal and vertical components of the unit vector along ~3\\mathbf i-4\\mathbf j~. Use exact fractions.",shrink,start(3,-4,0,0),["3/5","-4/5"],
  "Divide each signed component by the magnitude.","The magnitude is ~\\sqrt{3^2+(-4)^2}=5~.",
  "The components are ~3/5,-4/5~. Their squares add to 1.","ordered");
ask("Choose the direction as well as the length","Which is a unit vector in the direction of ~-2\\mathbf i+2\\mathbf j~?",shrink,start(-2,2,1,1),"~(-\\mathbf i+\\mathbf j)/\\sqrt2~",
  "The arrow goes left and up.","The magnitude is ~\\sqrt8=2\\sqrt2~. Divide both components by this value.",
  "The result is ~(-\\mathbf i+\\mathbf j)/\\sqrt2~. Negating this would reverse the direction.",
  ["~(\\mathbf i-\\mathbf j)/\\sqrt2~","~(-\\mathbf i+\\mathbf j)/2~","~(-\\mathbf i+\\mathbf j)/\\sqrt2~"]);
ask("Identify the basis direction","A vector has components 0 and −3. Which unit vector points along it?",shrink,start(0,-3,0,1),"~-\\mathbf j~",
  "Only the vertical component is present.","The length is 3. Dividing gives components 0 and −1.",
  "The required direction is ~-\\mathbf j~.",["~-\\mathbf j~","~\\mathbf j~","~-\\mathbf i~"]);
ask("Start away from the origin","Take ~A(2,-3)~ and ~B(-2,0)~. Enter the two components of the unit vector pointing from A to B.",shrink,start(-4,3,0,1),["-4/5","3/5"],
  "Find the displacement before its length.","The displacement is ~-4\\mathbf i+3\\mathbf j~ and its magnitude is 5.",
  "Divide by 5. The components are ~-4/5~ and ~3/5~.","ordered");
ask("Explain the scale factor","An arrow of length 4 is reduced to a unit vector in its direction. By what factor is each component multiplied?",shrink,start(4,0,1,0),"1/4",
  "The new length equals the original length times a positive scale factor.","Solve ~4s=1~ for the factor s.",
  "Use ~s=1/4~ on both components. This keeps the arrow pointing right.");
ask("Handle an arrow with no direction","An arrow begins and ends at the same point. Why is there no unit vector in its direction?",shrink,start(0,0,0,0),"Its length is zero, so the division is undefined.",
  "Check the denominator in the unit vector rule.","The displacement has two zero components. Its magnitude is 0.",
  "Dividing by zero is undefined, and there is no direction to preserve.",
  ["Its unit vector is the zero vector.","Its length is zero, so the division is undefined.","Every vector must have two non-zero components."]);

section("Choose a length and a direction",undefined,11,[17,18,20],
  "To build an arrow of length L in a given direction, multiply the unit vector by L. For the opposite direction multiply by ~-L~. Check the resulting length and both signs.",
  ["Go back twice as far","An outward journey is ~-3\\mathbf i+4\\mathbf j~. An arrow of length 10 in the opposite direction is ~-10(-3\\mathbf i+4\\mathbf j)/5=6\\mathbf i-8\\mathbf j~."]);
ask("Stretch to the requested length","Find the components of the vector of magnitude 2 in the direction of ~4\\mathbf i+3\\mathbf j~.",scale,start(4,3,2,0),["8/5","6/5"],
  "Make a unit vector, then double it.","The unit vector has components ~4/5~ and ~3/5~.",
  "Multiplying by 2 gives ~8/5~ and ~6/5~. The squared length is ~100/25=4~.","ordered");
ask("Reverse after normalising","Find the components of a vector of length 3 opposite to ~-3\\mathbf i-4\\mathbf j~.",scale,start(-3,-4,3,1),["9/5","12/5"],
  "The target points right and up.","The initial length is 5. Multiply the given vector by ~-3/5~.",
  "The components become ~9/5~ and ~12/5~.","ordered");
ask("A vector parallel to an axis","Choose the vector of length 4 pointing opposite to ~2\\mathbf j~.",scale,start(0,2,4,1),"~-4\\mathbf j~",
  "The starting unit direction is upwards.","The opposite unit direction is ~-\\mathbf j~.",
  "Multiply by 4 to get ~-4\\mathbf j~.",["~-2\\mathbf j~","~4\\mathbf j~","~-4\\mathbf j~"]);
ask("Place a marker on a ray","A marker M is 2 units from ~A(-1,3)~ in the direction ~3\\mathbf i-4\\mathbf j~. Give the coordinates of M.",scale,start(3,-4,2,0),["1/5","7/5"],
  "Add a displacement of length 2 to A.","Scale the direction by ~2/5~. The displacement is ~\\begin{pmatrix}6/5\\\\-8/5\\end{pmatrix}~.",
  "The marker is at ~(-1+6/5,3-8/5)=(1/5,7/5)~.","ordered");
ask("Find both allowed multipliers","The vector ~k(4\\mathbf i-3\\mathbf j)~ has length 2. Give all possible values of k.",scale,start(4,-3,2,1),["-2/5","2/5"],
  "The question allows either direction.","A scalar k multiplies the length by ~|k|~. Thus ~5|k|=2~.",
  "Both ~k=-2/5~ and ~k=2/5~ work.");

section("Test a unit vector",undefined,11,[22,24,25,27],
  "For components x and y, the unit condition is ~x^2+y^2=1~. In the model choose a common denominator and try to land on the circle using integer numerator steps. Only a direction condition can select a sign when a square is known.",
  ["Use a quadrant","Let ~\\mathbf u=-\\frac8{17}\\mathbf i+k\\mathbf j~ be a unit vector pointing upwards. Then ~k^2=1-64/289=225/289~. The positive vertical component gives ~k=15/17~."]);
ask("Pick every unit vector","Select all vectors with magnitude 1.",test,start(-3,4,5,0),"~\\mathbf i~|~(-3\\mathbf i+4\\mathbf j)/5~|~-\\mathbf j~",
  "Check the sum of the squared components.","The axis vectors have length 1. The vector with components ~-3/5,4/5~ has squared length ~25/25=1~.",
  "The vector ~\\mathbf i+\\mathbf j~ has squared length 2, so omit it.",
  ["~\\mathbf i~","~\\mathbf i+\\mathbf j~","~(-3\\mathbf i+4\\mathbf j)/5~","~-\\mathbf j~"]);
ask("Use a downward direction","A unit vector is ~\\frac45\\mathbf i+k\\mathbf j~ and points down. Find k.",test,start(4,0,5,1),"-3/5",
  "The vertical component is negative.","Solve ~16/25+k^2=1~. Then ~k^2=9/25~.",
  "Use the negative root ~k=-3/5~.");
ask("Leave the sign open","A unit vector has horizontal component ~-3/5~. Find all its possible vertical components.",test,start(-3,0,5,1),["-4/5","4/5"],
  "Two points on the circle can have the same horizontal coordinate.","The squared vertical component is ~1-9/25=16/25~.",
  "The two values are ~-4/5~ and ~4/5~. No quadrant has been specified.");
ask("A common denominator","For positive d, ~(-3\\mathbf i-4\\mathbf j)/d~ has length 1. Find d.",test,start(-3,-4,4,0),5,
  "Compare the length of the numerator vector with d.","The squared magnitude is ~25/d^2~. Equate this to 1.",
  "Only the positive solution ~d=5~ is permitted.");
ask("Disprove an incorrect shortcut","A student divides ~3\\mathbf i+4\\mathbf j~ by 7 because the components add to 7. Give the squared magnitude of the result.",test,start(3,4,7,0),"25/49",
  "Compute the squares after dividing.","The components are ~3/7~ and ~4/7~.",
  "The squared length is ~9/49+16/49=25/49~, below 1. Use the magnitude 5 as divisor instead.");
ask("A parameter on the circle","A unit vector has components ~t~ and ~1-t~. Find all possible values of t.",test,start(0,1,1,0),[0,1],
  "Use the squared length condition and keep the zero solution.","Expand ~t^2+(1-t)^2=1~ to give ~2t^2-2t=0~.",
  "Factorising gives ~2t(t-1)=0~. The solutions 0 and 1 give the two positive basis vectors.");

section("Exit check",undefined,8,[28,29,30],
  "Decide whether a task asks for a position, a length or a direction. Check a unit vector by squaring and adding its components.",
  ["Read then scale","The position vectors of A and B are ~2\\mathbf i+\\mathbf j~ and ~2\\mathbf i-2\\mathbf j~. The arrow from A to B is ~-3\\mathbf j~. The unit direction is ~-\\mathbf j~."]);
ask("Exit · a new origin","On a fixed grid ~P(-2,2)~ is observed from ~O(1,-2)~. Give the components of the position vector of P relative to O.",place,start(1,-2,-2,2,1),[-3,4],
  "Start at O.","The changes are ~-2-1=-3~ and ~2-(-2)=4~.",
  "The required vector is ~-3\\mathbf i+4\\mathbf j~.","ordered");
ask("Exit · choose the return direction","The outward vector is ~-4\\mathbf i+3\\mathbf j~. Give the components of the unit vector for the return.",scale,start(-4,3,1,1),["4/5","-3/5"],
  "Reverse the journey before normalising.","The reversed components are 4 and −3. The magnitude is 5.",
  "After division by 5 the components are ~4/5~ and ~-3/5~.","ordered");
ask("Exit · an exact test","A unit vector points left and has vertical component ~-12/13~. Find its horizontal component.",test,start(0,-12,13,0),"-5/13",
  "The horizontal component must be negative.","Its square is ~1-144/169=25/169~.",
  "The negative root is ~-5/13~. The vector points into the third quadrant.");

export const amUnitVectorsDeck=assemble(additionalLessons[82],groups,cards,{model:shrink,seed:start(3,4,0,0)},{
  hook:"Two arrows point towards the same star. One is four times as long. How could you remove the difference in length while preserving the direction?",
  objective:"Locate a point relative to an origin, use similarity to construct a unit vector and build a displacement of a specified length.",
  success:"I can use both components to check the length, direction and sign of a proposed answer.",
  codes:"0606 · 13.2 · Position and unit vectors",
  homework:"Given ~A(-5,4)~ and ~B(7,-1)~, find the unit vector along AB. Locate a point 26 units from A towards B on the same ray. Find both vertical components of a unit vector with first component ~-7/25~.",
  examples,notes:[
    ["Position","A position vector starts at the chosen origin."],
    ["Length","Use ~\\sqrt{x^2+y^2}~ for an arrow with components x and y."],
    ["Direction","Divide a non-zero vector by its magnitude to obtain a unit vector."],
    ["Scale","To reverse a direction and give it length L, multiply its unit vector by ~-L~."],
    ["Proof","A vector is a unit vector exactly when its squared length equals 1."]
  ]
});
