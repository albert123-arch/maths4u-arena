import {advancedLessons} from "./public-advanced-lessons";
import type {P1TransformationsModel} from "./public-p1-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1TransformationsModel>();
const move="p1GraphShift",flip="p1GraphFlip",bound="p1GraphBounds",scale="p1GraphScale",order="p1GraphOrder",mix="p1MapMix",wave="p1TrigWave";
const start=(...v:number[])=>[...v,0];


section("Follow a point through a translation",undefined,10,[1,2,4,6],
  "Suppose ~(p,q)~ is on ~y=f(x)~. Adding k outside f sends the height to ~q+k~. For ~f(x-h)~ the old input p is reached when ~x-h=p~, so ~x=p+h~. Together these moves translate the graph by the vector ~\\binom{h}{k}~. In the lab, follow the circle to the diamond.",
  ["Translate a minimum","The graph of ~f(x)=(x-1)^2-2~ has minimum ~(1,-2)~. For ~g(x)=f(x-3)+1~ solve ~x-3=1~ to locate the new minimum at ~(4,-1)~. Indeed ~g(x)=(x-4)^2-1~."]);
ask("Lift a minimum","The minimum of ~y=f(x)~ is ~(1,-2)~. Where is the minimum of ~y=f(x)+3~? Give both coordinates.",
  move,start(1,0,3),[1,1],"An outside addition changes every height by the same amount.",
  "Keep the input 1 and add 3 to its output. The new height is ~-2+3=1~.",
  "All heights rise equally, so the point remains the lowest. The new minimum is ~(1,1)~.","ordered");
ask("Read the inner sign","A point ~(2,-1)~ lies on the graph of f. Find the corresponding point on ~y=f(x+3)~.",
  move,start(2,-3,0),[-1,-1],"Ask which new x gives the original input 2.",
  "Solve ~x+3=2~, giving ~x=-1~. No change is made outside the function.",
  "The output remains −1, so the new point is ~(-1,-1)~. This is a translation three units left.","ordered");
ask("Describe a translation vector","The rule changes from ~f(x)~ to ~f(x-2)-3~. Enter the horizontal and vertical components of the translation vector, in that order.",
  move,start(1,2,-3),[2,-3],"Track a general point with input p and output q.",
  "The equation ~x-2=p~ gives ~x=p+2~. The new height is ~q-3~.",
  "Subtract the original coordinates to obtain the components 2 and −3, meaning two right and three down.","ordered");
ask("Construct the translated rule","A translation takes the vertex ~(1,-2)~ to ~(-1,1)~. Choose the new rule in terms of f.",
  move,start(1,-2,3),"~f(x+2)+3~","Calculate new coordinates minus old coordinates.",
  "The horizontal change is −2 and the vertical change is 3.",
  "To move two left use ~x+2~ as the argument. Add 3 afterwards to obtain ~f(x+2)+3~.",
  ["~f(x-2)+3~","~f(x+2)-3~","~f(x+2)+3~","~f(x-3)+2~"]);
ask("Move both zeros","For ~f(x)=(x-1)^2-2~, find both real zeros of ~g(x)=f(x-1)+1~.",
  move,start(2,1,1),[1,3],"Substitute the new argument before solving.",
  "We have ~g(x)=((x-1)-1)^2-2+1=(x-2)^2-1~.",
  "Set ~(x-2)^2=1~. Thus ~x-2=\\pm1~ and the zeros are 1 and 3.");
ask("Recover a translation parameter","The minimum of ~f(x)=(x-1)^2-2~ is moved to ~(-2,0)~ by ~g(x)=f(x+a)+b~. Find a and b, in that order.",
  move,start(1,-3,2),[3,2],"At the new minimum the argument of f must equal 1.",
  "The horizontal condition is ~-2+a=1~, so ~a=3~.",
  "The height condition is ~-2+b=0~, so ~b=2~. The translation itself is three left and two up.","ordered");

section("Choose the correct mirror",undefined,9,[7,9,11],
  "Reflection in the x-axis changes the sign of y, giving ~-f(x)~. Reflection in the y-axis changes the sign of x, giving ~f(-x)~. In the next experiments the dashed graph joins ~(-2,-1)~, ~(-1,2)~, ~(1,0)~ and ~(2,1)~ with straight segments. Use it to test each rule.",
  ["Distinguish the two mirrors","If ~f(-1)=2~, then ~-f(-1)=-2~, so reflection in the x-axis gives ~(-1,-2)~. For the y-axis reflection, ~g(1)=f(-1)=2~, giving ~(1,2)~."]);
ask("Keep the input","The graph of f contains ~(-2,-1)~. Find the image of this point on ~y=-f(x)~.",
  flip,start(-2,0,1),[-2,1],"Negate only the coordinate measuring height.",
  "The outer minus leaves the input at −2 and takes the output from −1 to 1.",
  "The image is ~(-2,1)~, the reflection of the given point in the x-axis.","ordered");
ask("Keep the height","Given ~f(2)=1~, find the corresponding input to ~g(x)=f(-x)~.",
  flip,start(2,1,0),-2,"Solve for the input to g that gives argument 2.",
  "Require ~-x=2~, so ~x=-2~.",
  "Indeed ~g(-2)=f(2)=1~. The original point has reflected in the y-axis.");
ask("Move the highest point","On a finite graph the unique maximum is ~(-1,2)~. Which statements hold for ~y=-f(-x)~? Select all that apply.",
  flip,start(-1,1,1),"The new minimum is (1, −2)|Both coordinates change sign|The two reflections give a half-turn","Use one axis at a time.",
  "The inner minus sends the maximum to ~(1,2)~. The outer minus then reverses the heights, producing a minimum at ~(1,-2)~.",
  "Both coordinates change sign. The combined motion is a rotation through 180 degrees about the origin.",
  ["The new minimum is (1, −2)","Both coordinates change sign","The new maximum is (1, −2)","The two reflections give a half-turn"]);
ask("Test a fixed point","For the broken line through ~(-2,-1)~, ~(-1,2)~, ~(1,0)~ and ~(2,1)~, which listed point stays fixed under reflection in the x-axis?",
  flip,start(1,0,1),"(1, 0)","The distance to the mirror must be zero.",
  "Reflection sends ~(p,q)~ to ~(p,-q)~. Equality requires ~q=-q~, so ~q=0~.",
  "Only ~(1,0)~ has zero height in the given list.",
  ["(−2, −1)","(−1, 2)","(1, 0)","(2, 1)"]);
ask("Reflect a restricted domain","The domain of f is ~-2<x\\le1~. Choose the domain of ~g(x)=f(-x)~.",
  bound,start(-2,1,0),"~{-1}\\le x<2~","Apply the original bounds to the new argument.",
  "Require ~-2<-x\\le1~. Multiplying by −1 reverses both inequalities, giving ~2>x\\ge-1~.",
  "Write the result in increasing order as ~-1\\le x<2~. The closed endpoint has moved to the left.",
  ["~{-2}<x\\le1~","~{-1}<x\\le2~","~{-1}\\le x<2~","~{-2}\\le x<1~"]);

section("Separate the two scale factors",undefined,11,[12,13,15,16],
  "A vertical stretch parallel to the y-axis with scale factor A gives ~Af(x)~. A horizontal stretch parallel to the x-axis with scale factor S gives ~f(x/S)~. Here A and S are positive. If the argument is ~Bx~, then solve ~Bx=p~ to find the corresponding input ~p/B~.",
  ["Two different factors","If f contains ~(6,-2)~, the graph of ~3f(x)~ contains ~(6,-6)~. The graph of ~f(3x)~ contains ~(2,-2)~ instead. The second change has horizontal scale factor ~1/3~."]);
ask("Triple the vertical distance","A graph has the point ~(-1,2)~. Which point corresponds to it on ~y=3f(x)~?",
  scale,start(-1,2,4),[-1,6],"Multiply the output by 3.",
  "At ~x=-1~ the original height is 2. The new height is ~3\\times2=6~.",
  "A vertical stretch leaves the x-coordinate alone. The point becomes ~(-1,6)~.","ordered");
ask("A fraction inside f","Describe the change from ~y=f(x)~ to ~y=f(x/2)~.",
  scale,start(2,3,2),"Horizontal stretch of scale factor 2","Which input makes the new argument equal to 2?",
  "If ~x/2=p~, then ~x=2p~. The height remains unchanged.",
  "Distances from the y-axis double. This is a stretch parallel to the x-axis of scale factor 2.",
  ["Vertical stretch of scale factor 2","Horizontal stretch of scale factor 2","Horizontal stretch of scale factor ½","Translation 2 right"]);
ask("Watch the width","The original graph is defined for ~-2\\le x\\le2~. Find the width of the domain of ~g(x)=f(2x)~.",
  scale,start(2,1,2),2,"Find the two new boundary inputs.",
  "The allowed condition ~-2\\le2x\\le2~ becomes ~-1\\le x\\le1~.",
  "The new width is ~1-(-1)=2~, half of the original width.");
ask("Combine two stretches","For the point ~(2,1)~ on the original graph, give the coordinates of its image on ~y=2f(x/3)~.",
  scale,start(2,4,3),[6,2],"Match the old input 2 and double its output.",
  "Solve ~x/3=2~ to obtain 6. The vertical factor gives ~2\\times1=2~.",
  "The image is ~(6,2)~. The horizontal factor is 3 and the vertical factor is 2.","ordered");
ask("Identify both coefficients","The point ~(-1,2)~ becomes ~(-2,1)~ under ~y=Af(Bx)~. Find A and B in that order.",
  scale,start(-1,3,1),[0.5,0.5],"Write a separate equation for each coordinate.",
  "The height equation is ~2A=1~, so ~A=1/2~.",
  "The new input −2 must satisfy ~-2B=-1~, so ~B=1/2~. The horizontal scale is 2 even though the two coefficients are equal.","ordered");

section("Order the transformations",undefined,12,[17,18,20,22],
  "For ~g(x)=Af(B(x-h))+k~ with non-zero A and B, solve ~B(x-h)=p~ and change the height q to ~Aq+k~. The point map is ~(p,q)\\mapsto(h+p/B,Aq+k)~. A shift made before a stretch in the same direction is itself stretched.",
  ["Why order matters","Start at ~(1,3)~. Doubling the heights then adding 2 gives ~(1,8)~ and rule ~2f(x)+2~. Adding 2 first then doubling gives ~(1,10)~ and rule ~2(f(x)+2)~. The order changes every height by 2."]);
ask("Stretch first or shift first?","The original point is ~(-1,2)~. Compare a horizontal stretch of factor 2 followed by translation 2 right with the reverse order. Give the two final x-coordinates in that order.",
  order,start(-1,1,0),[0,2],"Apply each move to the point, then swap the order.",
  "Stretch first to obtain ~2(-1)=-2~. Adding 2 gives 0.",
  "Translate first to obtain ~-1+2=1~. Doubling gives 2, so the two answers are 0 and 2.","ordered");
ask("Translate before scaling vertically","A graph moves 1 down and is then stretched vertically by factor 2. Choose its final equation.",
  order,start(-1,2,1),"~y=2f(x)-2~","The stretch acts on the entire translated height.",
  "After the translation the rule is ~f(x)-1~. A vertical stretch multiplies this whole expression by 2.",
  "Expand ~2(f(x)-1)~ to obtain ~2f(x)-2~. Subtracting 1 last would describe the other order.",
  ["~y=2f(x)-1~","~y=f(2x)-1~","~y=2f(x)-2~","~y=2f(x-1)~"]);
ask("A two-direction comparison","Start at ~(2,1)~. Double both coordinates about the origin, then translate 2 right and 1 down. Give the final point.",
  order,start(2,3,0),[6,1],"Apply the scale to each original coordinate.",
  "The two stretches send ~(2,1)~ to ~(4,2)~.",
  "Add ~\\binom{2}{-1}~ to obtain ~(6,1)~. Translating first would have given ~(8,0)~.","ordered");
ask("Trace a signed combination","A maximum at ~(-1,2)~ is transformed by ~g(x)=-2f(2(x-1))+1~. Give the coordinates of the new turning point.",
  mix,start(-1,1,1),[0.5,-3],"Match the argument to −1 and apply the signed output coefficient.",
  "Solve ~2(x-1)=-1~ to obtain ~x=1/2~.",
  "The new height is ~-2(2)+1=-3~. The negative factor reverses the heights, so the image is a minimum at ~(1/2,-3)~.","ordered");
ask("Read the hidden horizontal move","Which sequence changes ~y=f(x)~ into ~y=f(3-x)-2~?",
  mix,start(2,2,1),"Reflect in the y-axis, move 3 right and 2 down","Factor out the minus sign from the argument.",
  "Reflection in the y-axis gives ~f(-x)~. Translation 3 right replaces x by ~x-3~, producing ~f(-(x-3))=f(3-x)~.",
  "Move 2 down to get the required graph. Translating right before reflecting would give ~f(-x-3)~ instead.",
  ["Reflect in the x-axis, move 3 right and 2 down","Reflect in the y-axis, move 3 right and 2 down","Move 3 right, reflect in the y-axis and move 2 down","Reflect in the y-axis, move 3 left and 2 up"]);
ask("Recover two ranges","A graph has domain ~-2\\le x\\le2~ and range ~-1\\le y\\le2~. For ~g(x)=\\tfrac12 f(-x/2)+2~, select every true statement.",
  mix,start(-1,3,1),"Domain ~{-4}\\le x\\le4~|Range ~1.5\\le y\\le3~|Horizontal scale factor 2","Apply the input condition and the height rule separately.",
  "The restriction ~-2\\le-x/2\\le2~ gives ~-4\\le x\\le4~ after reversing the bounds. Reflection is accompanied by a horizontal factor of 2.",
  "The original heights are halved, then 2 is added. The bounds become ~1.5~ and 3.",
  ["Domain ~{-4}\\le x\\le4~","Range ~1.5\\le y\\le3~","Horizontal scale factor ½","Horizontal scale factor 2"]);

section("Measure transformed waves",undefined,10,[23,25,27],
  "Use degrees here. For ~y=A\\sin(B(x-h))+k~ or the corresponding cosine, the amplitude is ~\\lvert A\\rvert~, period ~360^\\circ/\\lvert B\\rvert~ and midline ~y=k~. Read the horizontal shift after factoring out B. In radians the base period would be ~2\\pi~.",
  ["From one crest to the next","For ~y=3\\cos(2(x-20^\\circ))-1~, one maximum occurs at ~20^\\circ~. A full turn inside the cosine needs an x-change of ~180^\\circ~, so the next crest is at ~200^\\circ~. The heights run from −4 to 2."]);
ask("Find a period and amplitude","For ~y=2\\sin(3x)+1~ with x in degrees, enter the period in degrees followed by the amplitude.",
  wave,start(1,4,1),[120,2],"The angular multiplier affects the width, and the outside multiplier affects the height.",
  "One cycle means a change of 360° in the argument. Thus ~3T=360^\\circ~ gives ~T=120^\\circ~.",
  "The amplitude is ~\\lvert2\\rvert=2~. Adding 1 moves the midline only.","ordered");
ask("Reflect a crest","For ~y=-2\\sin x+1~ in degrees, find the y-values at ~90^\\circ~ and ~270^\\circ~ in that order.",
  wave,start(1,2,2),[-1,3],"Use the sine values 1 and −1.",
  "At 90° the result is ~-2(1)+1=-1~.",
  "At 270° the result is ~-2(-1)+1=3~. The negative multiplier puts a trough at the original crest.","ordered");
ask("Place the first crest","For ~y=2\\cos(2x-60^\\circ)+1~, find the smallest non-negative angle x in degrees giving the maximum.",
  wave,start(0,3,3),30,"A positive cosine coefficient gives a maximum when the angle inside is a whole number of turns.",
  "Factor the angle as ~2(x-30^\\circ)~. Setting it to 0 gives ~x=30^\\circ~.",
  "The period is ~180^\\circ~. The previous maximum at ~-150^\\circ~ is negative, so the first permitted answer is 30.");
ask("A slower wave","The wave is ~y=2\\sin(x/2)+1~. What is the distance in degrees between consecutive upward crossings of its midline?",
  wave,start(0,1,1),720,"Successive crossings in the same direction are a complete cycle apart.",
  "For a full cycle the argument must advance by ~360^\\circ~, so ~T/2=360^\\circ~.",
  "Thus ~T=720^\\circ~. After 360° the graph crosses the midline in the opposite direction.");
ask("Read a reflected cosine","For ~y=-2\\cos(2(x-30^\\circ))+1~, select all statements that hold.",
  wave,start(0,3,4),"Minimum −1|Period 180°|A trough at 30°","Identify the midline and the value when the argument is zero.",
  "The range is ~1-2\\le y\\le1+2~, giving a minimum of −1 and amplitude 2. At 30° the cosine is 1, so this is a trough.",
  "The angular factor is 2 and the period is ~360^\\circ/2=180^\\circ~.",
  ["Minimum −1","Amplitude 3","Period 180°","A trough at 30°"]);

section("Exit check · reverse the reasoning",undefined,8,[28,29,30],
  "Use a known point to verify the order, sign and size of each change. When reading an inside expression, solve for the new input instead of treating it like an output.",
  ["A backwards check","For ~g(x)=-f((x+1)/2)~, the point ~(5,4)~ on g implies ~f(3)=-4~. The original point ~(3,-4)~ stretches horizontally to ~(6,-4)~, moves one left and reflects in the x-axis to give ~(5,4)~."]);
ask("Exit · map a point","The original graph contains ~(2,1)~. Find its image under ~y=-f((x+1)/2)~.",
  mix,start(2,4,1),[3,-1],"Set the inner expression equal to 2.",
  "From ~(x+1)/2=2~ obtain ~x=3~.",
  "The new output is ~-1~. Hence the image is ~(3,-1)~.","ordered");
ask("Exit · undo the order","A minimum moves 1 down, then a vertical stretch of factor 2 brings its height to −4. What was its original height?",
  order,start(-2,2,1),-1,"Undo the last change first.",
  "Before the stretch the height was ~-4/2=-2~.",
  "Undo the downward translation by adding 1. The starting height was ~-2+1=-1~.");
ask("Exit · choose the wave","Which rule has amplitude 2, midline ~y=1~, period 180° and a maximum at 30°?",
  wave,start(0,3,3),"~2\\cos(2(x-30^\\circ))+1~","Use the period to fix the angular factor, then test the height at 30°.",
  "The period requires a factor of 2 inside the cosine. The amplitude and midline require a maximum of 3.",
  "At 30° the shifted cosine must equal 1 with a positive outer coefficient. Only ~2\\cos(2(x-30^\\circ))+1~ meets all four conditions.",
  ["~2\\cos(x-30^\\circ)+1~","~2\\cos(2(x-30^\\circ))+1~","~{-2}\\cos(2(x-30^\\circ))+1~","~2\\cos(2x-30^\\circ)+1~"]);

export const p1TransformationsDeck=assemble(advancedLessons.find(l=>l.id==="p1Transformations")!,groups,cards,{model:move,seed:start(1,3,1)},{
  hook:"One student doubles the width of a graph, then moves it right. Another swaps the two steps. Which point could settle their disagreement?",
  objective:"Describe and apply translations, reflections and stretches to given, algebraic and trigonometric graphs.",
  success:"I can locate transformed points, justify the reciprocal horizontal factor and check the order of changes with a sketch.",
  codes:"9709 P1 · 1.2 Functions · Graph transformations",
  homework:"Translate ~y=x^2~ so its vertex becomes ~(-3,4)~. A point ~(4,-1)~ lies on f. Locate its image under ~y=-3f(2x+4)+2~. Sketch one cycle of ~y=2\\sin(3x)-1~ in degrees, labelling the two extremes and the midline.",
  examples,notes:[
    ["Translation","A positive h in f(x − h) moves the graph right by h."],
    ["Reflection","Negate the input for a reflection in the y-axis or the output for a reflection in the x-axis."],
    ["Stretch","A multiplier B inside f changes horizontal distances by a factor of 1 divided by the magnitude of B."],
    ["Order","A translation can itself be scaled if it is carried out before a stretch."],
    ["Waves","Amplitude is the distance from the midline. One period is the gap between consecutive crests."]
  ]
});
