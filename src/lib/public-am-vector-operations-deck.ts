import {additionalLessons} from "./public-additional-lessons";
import type {AmVectorOperationsModel} from "./public-am-vector-operations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmVectorOperationsModel>();
const trip="amMeasureTrip",add="amHeadToTail",sub="amTakeAwayVector",scale="amSignedScale",aim="amResultantTarget";
const start=(...v:number[])=>[...v,0];

section("What has a direction?",undefined,9,[1,3,5],
  "A scalar has a numerical value and no direction. A vector records magnitude and direction, except that the zero vector has no direction. In the experiment count the distance along the route and compare it with the straight displacement. East is ~\\mathbf i~ and north is ~\\mathbf j~.",
  ["Return along the path","Walk 5 m east and 2 m west. You travel ~5+2=7~ m. Your displacement is ~(5-2)\\mathbf i=3\\mathbf i~ metres. Draw both legs from head to tail and mark the final position."]);
ask("Sort the measurements","A cyclist records distance, displacement, speed and velocity. Select every vector quantity.",trip,start(3,4,1),"Displacement|Velocity",
  "Which quantities require a direction as well as a size?","Distance and speed are scalars. A speed of 8 m/s is complete without a direction.",
  "Displacement and velocity include a direction, so they are vectors.",["Distance","Displacement","Speed","Velocity"]);
ask("A complete return","A runner goes 4 km east and 4 km west. Give the distance travelled and then the magnitude of the displacement in kilometres.",trip,start(4,-4,0),[8,0],
  "Measure the route first and the gap between its ends second.","The distance is ~4+4=8~. The two signed moves cancel.",
  "The displacement is zero because the runner returns to the start.","ordered");
ask("Two legs at right angles","A trolley moves 3 m west and 4 m north. Give its distance travelled, then the magnitude of its displacement in metres.",trip,start(-3,4,1),[7,5],
  "Draw the triangle formed by the two legs and the direct route.","The total distance is ~3+4=7~.",
  "The displacement is ~-3\\mathbf i+4\\mathbf j~ metres with length ~\\sqrt{9+16}=5~ metres.","ordered");
ask("When do the two lengths agree?","Two non-zero consecutive displacements have total distance equal to the magnitude of their sum. How must the two arrows point?",trip,start(2,3,0),"In the same direction",
  "A bent route is longer than the straight segment joining its ends.","Any turn away from a straight path gives a longer journey. Doubling back also increases the distance travelled.",
  "Both legs must continue along the same straight line in the same direction.",
  ["In opposite directions","In the same direction","At right angles"]);
ask("A reversal after passing the gate","Starting at a gate, a runner moves 2 m west and then 5 m east. Give the distance in metres and the signed eastward displacement in metres.",trip,start(-2,5,0),[7,3],
  "Keep one total for lengths and another for signed steps.","The length total is ~2+5=7~.",
  "The eastward component is ~-2+5=3~. The runner ends east of the gate.","ordered");

section("Add head to tail",undefined,10,[6,7,9,10],
  "Move the tail of the second vector to the head of the first. The resultant goes from the original start to the final point. Add matching components. Switch the order and observe what happens to the endpoint.",
  ["Pass a checkpoint","A trip is ~2\\mathbf i-\\mathbf j~ followed by ~-3\\mathbf i+4\\mathbf j~. The resultant is ~(2-3)\\mathbf i+(-1+4)\\mathbf j=-\\mathbf i+3\\mathbf j~. Reversing the order of the two legs gives the same result."]);
ask("Combine the changes","Add ~3\\mathbf i-2\\mathbf j~ and ~-\\mathbf i+3\\mathbf j~. Enter the horizontal and vertical components of the result.",add,start(3,-2,-1,3,0,0),[2,1],
  "Add across first, then up.","The horizontal total is ~3-1=2~.",
  "The vertical total is ~-2+3=1~, giving ~2\\mathbf i+\\mathbf j~.","ordered");
ask("Join named segments","The points A, B and C are distinct. Which vector always equals ~\\overrightarrow{BC}+\\overrightarrow{AB}~?",add,start(1,3,-2,-1,1,1),"~\\overrightarrow{AC}~",
  "Use commutativity to join a head to a tail.","Reorder the sum as ~\\overrightarrow{AB}+\\overrightarrow{BC}~.",
  "The route is from A to C via B, giving ~\\overrightarrow{AC}~.",
  ["~\\overrightarrow{CA}~","~\\overrightarrow{AC}~","~\\overrightarrow{BA}~"]);
ask("Find the missing second leg","A first move ~-2\\mathbf i+3\\mathbf j~ and a second move sum to ~\\mathbf i+\\mathbf j~. Give the two components of the second move.",add,start(-2,3,0,0,0,0),[3,-2],
  "Find what must be added to each component.","Horizontally, ~-2+x=1~ gives ~x=3~.",
  "Vertically, ~3+y=1~ gives ~y=-2~. The second move is ~3\\mathbf i-2\\mathbf j~.","ordered");
ask("Cancel the horizontal movement","The sum of ~-3\\mathbf i+2\\mathbf j~ and ~k\\mathbf i-\\mathbf j~ points vertically upwards. Find k.",add,start(-3,2,1,-1,0,0),3,
  "A vertical arrow has zero horizontal component.","Set ~-3+k=0~, so ~k=3~.",
  "The remaining component is ~2-1=1~, which points up as required.");
ask("Find the direct distance","A route has successive displacements ~\\begin{pmatrix}3\\\\-2\\end{pmatrix}~ and ~\\begin{pmatrix}1\\\\-1\\end{pmatrix}~ kilometres. Find the direct distance between its endpoints in kilometres.",add,start(3,-2,1,-1,0,1),5,
  "First form a single displacement column.","The components add to 4 and −3.",
  "The distance is ~\\sqrt{4^2+(-3)^2}=5~ kilometres.");

section("Why the order of subtraction matters",undefined,10,[11,12,14,15],
  "Subtract ~\\mathbf b~ by adding ~-\\mathbf b~. With both vectors drawn from the origin, ~\\mathbf a-\\mathbf b~ goes from the head of b to the head of a. Switch constructions to check the direction.",
  ["Two routes to one arrow","Take ~\\mathbf a=\\mathbf i+2\\mathbf j~ and ~\\mathbf b=-2\\mathbf i+\\mathbf j~. The difference has components ~1-(-2)=3~ and ~2-1=1~. It joins ~(-2,1)~ to ~(1,2)~."]);
ask("Subtract a negative component","Let ~\\mathbf a=2\\mathbf i-3\\mathbf j~ and ~\\mathbf b=-\\mathbf i-2\\mathbf j~. Give the components of ~\\mathbf a-\\mathbf b~.",sub,start(2,-3,-1,-2,0,0),[3,-1],
  "Reverse both signs of the second arrow.","The reverse of b is ~\\mathbf i+2\\mathbf j~.",
  "Adding this to a gives ~3\\mathbf i-\\mathbf j~.","ordered");
ask("Join the correct pair of heads","Let ~\\overrightarrow{OA}=\\mathbf a~ and ~\\overrightarrow{OB}=\\mathbf b~. For distinct A and B, which arrow represents ~\\mathbf b-\\mathbf a~?",sub,start(-2,1,3,-1,1,1),"~\\overrightarrow{AB}~",
  "The model joins the heads for a minus b. Reverse this joining arrow.","Travel from A back to O, then from O to B.",
  "The total is ~-\\mathbf a+\\mathbf b=\\overrightarrow{AB}~.",
  ["~\\overrightarrow{AB}~","~\\overrightarrow{BA}~","~\\overrightarrow{AB}+\\overrightarrow{BA}~"]);
ask("Isolate the subtracted arrow","Given ~\\mathbf a=\\mathbf i-\\mathbf j~ and ~\\mathbf a-\\mathbf b=3\\mathbf i-2\\mathbf j~, enter the components of b.",sub,start(1,-1,1,1,0,0),[-2,1],
  "Rearrange to get the first arrow minus the given difference.","We have ~\\mathbf b=\\mathbf a-(3\\mathbf i-2\\mathbf j)~.",
  "This gives ~\\mathbf b=-2\\mathbf i+\\mathbf j~.","ordered");
ask("Compare the two orders","For distinct vectors a and b, select all statements true for every such pair.",sub,start(3,2,-2,-1,1,0),"The two differences have equal length.|Their sum is zero.",
  "Add the two differences and collect like terms.","The reverse difference ~\\mathbf b-\\mathbf a~ is the negative of ~\\mathbf a-\\mathbf b~.",
  "They have equal length, opposite directions and a zero sum.",
  ["The two differences have equal length.","They point in the same direction.","Their sum is zero.","Both differences vanish."]);
ask("Compare distances from two sites","Two sites have position vectors ~-2\\mathbf i+\\mathbf j~ and ~2\\mathbf i-2\\mathbf j~ in kilometres. Find the distance between them.",sub,start(2,-2,-2,1,1,0),5,
  "The difference of the position vectors joins the sites.","From the first to the second, the changes are 4 and −3.",
  "The length is ~\\sqrt{16+9}=5~ kilometres.");

section("Multiply by a scalar",undefined,10,[16,18,19],
  "Multiplying by k scales both components. With a non-zero vector, a negative k reverses direction and a positive k preserves it. The length is multiplied by ~|k|~. Experiment with half steps and with zero.",
  ["A negative fraction","Let ~\\mathbf p=4\\mathbf i-2\\mathbf j~. Then ~-\\frac32\\mathbf p=-6\\mathbf i+3\\mathbf j~. The length increases by a factor of ~3/2~ and the direction reverses."]);
ask("Double and reverse","Enter the components of ~-2(-3\\mathbf i+2\\mathbf j)~.",scale,start(-3,2,-4),[6,-4],
  "Distribute −2 to both terms.","The horizontal component becomes ~(-2)(-3)=6~.",
  "The vertical one becomes ~(-2)(2)=-4~. The result is ~6\\mathbf i-4\\mathbf j~.","ordered");
ask("Scale by a fraction","Find the components of ~\\frac32(\\mathbf i-3\\mathbf j)~ as exact fractions.",scale,start(1,-3,3),["3/2","-9/2"],
  "Apply the same multiplier to both components.","The horizontal change is ~3/2~.",
  "The vertical change is ~-3(3/2)=-9/2~.","ordered");
ask("Measure the scaled vector","If ~\\mathbf a=-3\\mathbf i+4\\mathbf j~, find ~|-\\frac32\\mathbf a|~.",scale,start(-3,4,-3),"15/2",
  "Use the absolute value of the multiplier.","The original magnitude is 5.",
  "The new magnitude is ~\\frac32\\times5=15/2~. Reversing an arrow never gives a negative length.");
ask("Determine the signed scale","Given ~k(2\\mathbf i-4\\mathbf j)=-\\mathbf i+2\\mathbf j~, find k.",scale,start(2,-4,1),"-1/2",
  "Use one non-zero component and verify with the other.","From ~2k=-1~ we get ~k=-1/2~.",
  "The other component is ~-4(-1/2)=2~, so the multiplier works.");
ask("Collapse the arrow","For any non-zero vector, what is the result of multiplying by zero?",scale,start(2,1,0),"The zero vector with no direction",
  "Scale both components by zero.","Every component becomes zero and the length is zero.",
  "The result is the zero vector, which has no direction.",
  ["A unit vector","The zero vector with no direction","An arrow pointing backwards"]);

section("Build a target vector",undefined,13,[21,22,24,27],
  "To find two multipliers, compare the horizontal and vertical components. Solve the resulting pair of equations. Test the answer on the diagram. A second successful pair means the target has more than one construction.",
  ["Choose both multipliers","Set ~\\mathbf a=2\\mathbf i+\\mathbf j~ and ~\\mathbf b=\\mathbf i-\\mathbf j~. To make ~7\\mathbf i+2\\mathbf j=m\\mathbf a+n\\mathbf b~, solve ~2m+n=7~ and ~m-n=2~. Adding gives ~3m=9~, so ~m=3,n=1~."]);
ask("Combine scaled arrows","For ~\\mathbf a=\\mathbf i-2\\mathbf j~ and ~\\mathbf b=-2\\mathbf i+\\mathbf j~, enter the components of ~3\\mathbf a-2\\mathbf b~.",aim,start(1,-2,-2,1,3,-2,0),[7,-8],
  "Calculate the two scaled columns first.","The scaled components are 3, −6 and 4, −2 respectively.",
  "Adding gives ~7\\mathbf i-8\\mathbf j~.","ordered");
ask("Force a horizontal resultant","Let ~\\mathbf a=2\\mathbf i-\\mathbf j~ and ~\\mathbf b=\\mathbf i+3\\mathbf j~. Find k so that ~k\\mathbf a+\\mathbf b~ is horizontal.",aim,start(2,-1,1,3,1,1,0),3,
  "A horizontal arrow has zero vertical change.","Solve ~-k+3=0~, giving ~k=3~.",
  "Its horizontal component is ~2(3)+1=7~, so this is a non-zero horizontal vector.");
ask("Recover a hidden vector","Given ~2\\mathbf a-\\mathbf b=5\\mathbf i-3\\mathbf j~ and ~\\mathbf b=\\mathbf i+\\mathbf j~, find both components of a.",aim,start(3,-1,1,1,2,-1,1),[3,-1],
  "Add b to both sides before dividing.","The components of ~2\\mathbf a~ are ~5+1=6~ and ~-3+1=-2~.",
  "Halving both entries gives ~\\mathbf a=3\\mathbf i-\\mathbf j~.","ordered");
ask("Reach a target with two multipliers","Find m and n in order if ~m(\\mathbf i+2\\mathbf j)+n(2\\mathbf i-\\mathbf j)=5\\mathbf j~.",aim,start(1,2,2,-1,1,1,1),[2,-1],
  "The right-hand side has zero horizontal component.","The equations are ~m+2n=0~ and ~2m-n=5~. Substitute ~m=-2n~ into the second.",
  "This gives ~-5n=5~, so ~n=-1~ and ~m=2~.","ordered");
ask("Detect an impossible target","Can real multiples of ~\\mathbf i-\\mathbf j~ and ~-2\\mathbf i+2\\mathbf j~ add to ~3\\mathbf i+\\mathbf j~?",aim,start(1,-1,-2,2,1,-1,0),"No, every sum has opposite components.",
  "Compare the vertical component with the horizontal one.","Every possible sum is ~(m-2n)\\mathbf i+(-m+2n)\\mathbf j~.",
  "The vertical coefficient is the negative of the horizontal one. The target fails this test.",
  ["Yes, uniquely.","Yes, in many ways.","No, every sum has opposite components."]);
ask("Compare the lengths of two sums","Let ~\\mathbf a=2\\mathbf i+\\mathbf j~ and ~\\mathbf b=\\mathbf i+2\\mathbf j~. Find ~|\\mathbf a+\\mathbf b|^2-|\\mathbf a-\\mathbf b|^2~.",aim,start(2,1,1,2,1,1,1),16,
  "Calculate the two component pairs first.","The sum has components 3, 3 and the difference has components 1, −1.",
  "Their squared lengths are 18 and 2. Subtracting gives 16.");
ask("Find two possible strengths","Let ~\\mathbf a=\\mathbf i+\\mathbf j~ and ~\\mathbf b=\\mathbf i-\\mathbf j~. Find all k for which ~|k\\mathbf a+\\mathbf b|=\\sqrt{10}~.",aim,start(1,1,1,-1,0,1,0),[-2,2],
  "Form a length equation and square both sides.","We get ~(k+1)^2+(k-1)^2=10~. This simplifies to ~2k^2+2=10~.",
  "Then ~k^2=4~. Both −2 and 2 give squared length 10.");

section("Exit check",undefined,8,[28,29,30],
  "Distinguish a length from an arrow. Use signed components for the operations and check the direction of each subtraction.",
  ["Check by undoing","If ~\\mathbf c=2\\mathbf a-\\mathbf b~, then ~\\mathbf c+\\mathbf b=2\\mathbf a~. For ~\\mathbf c=5\\mathbf i~ and ~\\mathbf b=-\\mathbf i+2\\mathbf j~, this gives ~\\mathbf a=2\\mathbf i+\\mathbf j~."]);
ask("Exit · compare two paths","A walk goes 4 m south then 3 m east. By how many metres does the distance exceed the magnitude of the displacement?",trip,start(3,-4,1),2,
  "Interchanging the order of the legs leaves both lengths unchanged.","The distance is 7 m and the displacement has length ~\\sqrt{16+9}=5~ m.",
  "The difference is ~7-5=2~ metres.");
ask("Exit · a scaled difference","Give the components of ~2(\\mathbf i-3\\mathbf j)-(-2\\mathbf i-\\mathbf j)~.",aim,start(1,-3,-2,-1,2,-1,0),[4,-5],
  "Apply the outer minus to the whole second vector.","The first term has components 2, −6. The second contributes 2, 1 after reversing.",
  "The combined vector has components 4, −5.","ordered");
ask("Exit · pin down both coefficients","Solve ~p(2\\mathbf i+\\mathbf j)+q(-\\mathbf i+\\mathbf j)=8\\mathbf i+\\mathbf j~. Enter p then q.",aim,start(2,1,-1,1,1,1,1),[3,-2],
  "Match the components to make two equations.","From ~2p-q=8~ and ~p+q=1~, adding gives ~3p=9~.",
  "Hence ~p=3~ and ~q=1-3=-2~. Substitution gives 8 and 1 as required.","ordered");

export const amVectorOperationsDeck=assemble(additionalLessons[83],groups,cards,{model:trip,seed:start(5,-2,0)},{
  hook:"Can a longer walk leave you closer to the gate? Trace a route, then replace the whole journey with a single arrow.",
  objective:"Distinguish scalars from vectors, combine and scale arrows, and solve for unknown components and multipliers.",
  success:"I can draw a sum or difference, calculate its magnitude and verify a combination using both components.",
  codes:"0606 · 13.3 · Vector operations",
  homework:"For ~\\mathbf a=2\\mathbf i-3\\mathbf j~ and ~\\mathbf b=-\\mathbf i+2\\mathbf j~, find ~3\\mathbf a+2\\mathbf b~ and its magnitude. Find p and q such that ~p\\mathbf a+q\\mathbf b=\\mathbf i+\\mathbf j~. Decide whether the same target can be made using only a and its reverse.",
  examples,notes:[
    ["Quantities","Distance and speed are scalars. Displacement and velocity are vectors."],
    ["Addition","Move the next arrow to the end of the previous one."],
    ["Subtraction","With a common tail, b minus a points from the head of a to the head of b."],
    ["Multiplier","Use ~|k|~ on the length when multiplying a vector by k."],
    ["Equations","The same multipliers must work in both components."]
  ]
});
