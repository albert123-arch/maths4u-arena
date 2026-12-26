import {additionalLessons} from "./public-additional-lessons";
import type {AmLinearBandsModel} from "./public-am-linear-bands-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLinearBandsModel>();
const band="amBandDistance",whole="amBandIntegers",line="amBandLine",pair="amBandPair";
const fixed=(k:number,a:number,b:number,h:number,strict:number,t:number)=>[k,a,b,h,strict,t,0];
const slope=(a:number,b:number,c:number,d:number,t:number)=>[a,b,c,d,0,t,0];
const both=(k:number,a:number,b:number,c:number,d:number,t:number)=>[k,a,b,c,d,0,t,0];

section("Read the graph from left to right",undefined,9,[1,2,4],
  "Draw the two graphs on the same axes. Mark where they meet. For ~\\le~ take the x-values where the first graph is below or on the second. For ~>~ take those where it is strictly above. Check a point in each region and use filled or open circles to show what happens at equality.",
  ["A distance from a marker","For ~|x+1|\\le2~, the vertex is ~(-1,0)~. The line ~y=2~ meets the V at ~x=-3~ and ~x=1~. The vertex is below the line, so keep the middle and both endpoints. The result is ~-3\\le x\\le1~. At ~x=2~ the distance is 3, which is too large."]);
ask("Find the shaded interval","Sketch ~y=|x-2|~ and ~y=3~. The solution of ~|x-2|\\le3~ is ~p\\le x\\le q~. Give p, then q.",band,fixed(1,1,-2,3,0,2),[-1,5],
  "Start at the vertex and move three units in each direction.","The V has vertex ~(2,0)~. Its arms meet the line when ~x-2=-3~ or ~x-2=3~, giving ~-1~ and 5.",
  "At ~x=2~ the first height is 0. The graph stays below the line between the meetings. Include both ends, giving ~-1\\le x\\le5~.","ordered");
ask("Switch the comparison","The same graphs meet at ~x=-1~ and ~x=5~. Which set solves ~|x-2|>3~?",band,fixed(1,1,-2,3,1,5),"~x<-1~ or ~x>5~",
  "Check the position of the V at 2, then at 6. Decide whether 5 belongs.","The height is 0 at 2 and 4 at 6. The V is above the line on the two outer rays.",
  "At both meetings the height is exactly 3, so exclude both. The solution is ~x<-1~ or ~x>5~.",
  ["~-1<x<5~","~x\\le-1~ or ~x\\ge5~","~x<-1~ or ~x>5~","~-1\\le x\\le5~"]);
ask("Check both endpoints","Select every listed input that satisfies ~|2x+1|\\le5~.",band,fixed(1,2,1,5,0,-3),"-3|-1|2",
  "Test the two places where the signed expression equals 5 or −5.","The crossings are at ~2x+1=-5~ and ~2x+1=5~, giving ~x=-3~ and ~x=2~.",
  "The graph lies at or below the line for ~-3\\le x\\le2~. The listed values in this interval are ~-3,-1,2~.",["-4","-3","-1","2","3"]);
ask("A single missing input","Which set solves ~|3x-2|>0~?",band,fixed(1,3,-2,0,1,1),"All real x except ~2/3~",
  "Where does the modulus touch the horizontal axis?","It equals zero only when ~3x-2=0~, so ~x=2/3~.",
  "Every other input gives positive height. The two open rays together include every real number except ~2/3~.",
  ["Only ~x=2/3~","~x>2/3~","All real x","All real x except ~2/3~"]);
ask("When the interval shrinks","Find the only x that satisfies ~|x+4|\\le0~.",band,fixed(1,1,4,0,0,-4),-4,
  "Can the left side fall below zero?","A modulus is non-negative, so the only permitted value of ~|x+4|~ is 0.",
  "The graph touches the axis where ~x+4=0~, giving the single solution ~x=-4~.");

section("Divide by a positive scale",undefined,10,[6,7,8,10],
  "For ~k>0~, divide both sides by k and keep the inequality direction. For ~h\\ge0~, the condition ~|U|\\le h~ means ~-h\\le U\\le h~. The condition ~|U|>h~ gives ~U<-h~ or ~U>h~. When dividing by a negative coefficient of x, reverse each inequality.",
  ["Two outer rays","Solve ~2|3x+1|>8~. Divide by 2. The signed expression must be below ~-4~ or above 4. From ~3x+1<-4~ obtain ~x<-5/3~. From ~3x+1>4~ obtain ~x>1~. Both endpoints give equality, so leave them open."]);
ask("Scale the height first","Write the solution of ~2|3x-1|\\le10~ as ~p\\le x\\le q~. Enter p, then q.",band,fixed(2,3,-1,10,0,0),["-4/3",2],
  "Divide the inequality by 2 before removing the bars.","We obtain ~|3x-1|\\le5~, so ~-5\\le3x-1\\le5~.",
  "Adding 1 gives ~-4\\le3x\\le6~. Divide by 3 to find ~-4/3\\le x\\le2~.","ordered");
ask("Separate the rays","Solve ~3|2x+5|>12~.",band,fixed(3,2,5,12,1,-2),"~x<-9/2~ or ~x>-1/2~",
  "After dividing by 3, split the comparison with 4 into two alternatives.","The first case is ~2x+5<-4~, giving ~x<-9/2~. The second is ~2x+5>4~, giving ~x>-1/2~.",
  "At ~x=-2~ the left side is 3, so the middle fails. Both endpoints give 12 and are excluded.",
  ["~-9/2<x<-1/2~","~x<-9/2~ or ~x>-1/2~","~x\\le-9/2~ or ~x\\ge-1/2~","~x<-1/2~ or ~x>9/2~"]);
ask("Reverse both signs","Find the lower and upper endpoints, in that order, of the solution interval for ~|7-3x|\\le2~.",band,fixed(1,-3,7,2,0,2),["5/3",3],
  "Subtract 7 in all three parts of the double inequality.","Start with ~-2\\le7-3x\\le2~. Subtract 7 to obtain ~-9\\le-3x\\le-5~.",
  "Dividing by ~-3~ reverses both signs, giving ~3\\ge x\\ge5/3~. In increasing order the endpoints are ~5/3~ and 3.","ordered");
ask("Keep a fractional tolerance","Solve ~4|1-2x|>6~. Write the solution as ~x<p~ or ~x>q~ with ~p<q~. Give p, then q.",band,fixed(4,-2,1,6,1,0.5),["-1/4","5/4"],
  "Use the exact height ~6/4=3/2~.","For ~1-2x>3/2~, we get ~-2x>1/2~ and therefore ~x<-1/4~.",
  "For ~1-2x<-3/2~, we get ~-2x<-5/2~, so ~x>5/4~. Both boundaries are open.","ordered");
ask("Set the width","The interval defined by ~k|2x-5|\\le12~ has length 4, with ~k>0~. Find k.",band,fixed(1,2,-5,12,0,2.5),3,
  "Express the two endpoints in terms of k, then subtract.","From ~-12/k\\le2x-5\\le12/k~, the endpoints are ~5/2-6/k~ and ~5/2+6/k~.",
  "Their difference is ~12/k~. Solving ~12/k=4~ gives ~k=3~. The resulting endpoints are ~1/2~ and ~9/2~.");

section("Test allowed integer inputs",undefined,10,[11,12,14],
  "Solve first on the real line. Restrict the result to the stated range and select only the allowed integers. For strict inequalities, test any integer boundary separately. A fractional boundary can be very close to a valid integer.",
  ["Which samples pass?","A device samples at integer x from ~-4~ to 4. It accepts ~2|2x-1|\\le10~. Solving gives ~-5\\le2x-1\\le5~, hence ~-2\\le x\\le3~. All six integers from ~-2~ through 3 are in the sampling range and both endpoints are accepted."]);
ask("Count from the first integer","How many integers from ~-5~ to 5 inclusive satisfy ~|3x-2|\\le8~?",whole,fixed(1,3,-2,8,0,5),6,
  "The upper real endpoint is a fraction. Find the largest integer below it.","The inequality ~-8\\le3x-2\\le8~ simplifies to ~-2\\le x\\le10/3~.",
  "The integers are ~-2,-1,0,1,2,3~. Both extremes lie within the sampling range. There are six.");
ask("Two pieces in a finite range","List all integers x from ~-5~ to 5 inclusive such that ~2|x+1|>6~.",whole,fixed(2,1,1,6,1,5),[-5,3,4,5],
  "Use both outer rays, then stop at the given limits.","We need ~x+1<-3~ or ~x+1>3~, giving ~x<-4~ or ~x>2~.",
  "Only ~-5~ survives on the left. The right contributes 3, 4 and 5. Neither ~-4~ nor 2 is allowed.");
ask("Add the accepted inputs","Find the sum of all integers x satisfying ~3|2x+1|\\le12~.",whole,fixed(3,2,1,12,0,5),-2,
  "Solve the real interval first. Its endpoints need not be integers.","Dividing by 3 gives ~-4\\le2x+1\\le4~, so ~-5/2\\le x\\le3/2~.",
  "The accepted integers are ~-2,-1,0,1~. Their sum is ~-2~.");
ask("Choose dial settings","A dial has integer settings n from −6 to 6. Its error reading is ~2|5-2n|~. The reading must be at most 6. Give the lowest and highest permitted settings, in that order.",whole,fixed(2,-2,5,6,0,6),[1,4],
  "At most includes the limit. The graph uses x for the setting.","We require ~-3\\le5-2n\\le3~, so ~-8\\le-2n\\le-2~.",
  "Dividing by ~-2~ gives ~4\\ge n\\ge1~. Both 1 and 4 give exactly 6, so both are permitted.","ordered");
ask("A ray beyond the sample","How many integers n from ~-3~ to 3 inclusive satisfy ~|2n-3|>5~?",whole,fixed(1,2,-3,5,1,3),2,
  "A real interval can contribute no integers in the sample.","The two alternatives ~2n-3<-5~ and ~2n-3>5~ give ~n<-1~ or ~n>4~.",
  "Only ~-3~ and ~-2~ lie in the required range. The second ray adds nothing, so the count is 2.");

section("Compare with a sloping line",undefined,12,[16,17,19,20],
  "To solve ~|U|\\le V~, keep the region where the line ~y=V~ lies on or above the V-shaped graph. This requires ~V\\ge0~. Algebraically, both ~U\\le V~ and ~-U\\le V~ must hold together. Take the intersection of the two sets. Check any candidate meeting in the original graphs.",
  ["Two conditions at the same time","Solve ~|2x+1|\\le x+4~. We need ~2x+1\\le x+4~, giving ~x\\le3~, and ~-2x-1\\le x+4~, giving ~x\\ge-5/3~. Their overlap is ~-5/3\\le x\\le3~. Throughout this interval ~x+4~ is positive. Both ends give equality."]);
ask("Read a sloping cut","Graph ~y=|2x-3|~ and ~y=x+1~. Solve ~|2x-3|\\le x+1~. Give the lower and upper endpoints in that order.",line,slope(2,-3,1,1,1),["2/3",4],
  "Find where each arm meets the line. Then check a point between them.","We need ~2x-3\\le x+1~ and ~-2x+3\\le x+1~. These give ~x\\le4~ and ~x\\ge2/3~.",
  "At ~x=1~, the height 1 is below 2. Include both crossings. The solution is ~2/3\\le x\\le4~.","ordered");
ask("Reject the false crossing","Solve ~|x-2|\\le3x-4~. A sketch of the two extended arms suggests candidates 1 and ~3/2~.",line,slope(1,-2,3,-4,1),"~x\\ge3/2~",
  "Check the sign of the right side at 1 before treating it as a meeting.","From ~x-2\\le3x-4~ we get ~x\\ge1~. From ~-x+2\\le3x-4~ we get ~x\\ge3/2~.",
  "Both conditions hold only for ~x\\ge3/2~. At 1 the right side is ~-1~, so the two original graphs cannot meet there.",
  ["~x\\ge1~","~1\\le x\\le3/2~","~x\\ge3/2~","~x>3/2~"]);
ask("A line below an arm","Which set solves ~|x+4|\\le x+1~?",line,slope(1,4,1,1,0),"No real x",
  "The modulus is always at least as large as its signed expression.","One necessary condition is ~x+4\\le x+1~. Subtracting x would give ~4\\le1~.",
  "This condition is impossible. The line stays below the modulus graph for every x, so there is no solution.",
  ["~x\\ge-1~","~x\\le-5/2~","Every real x","No real x"]);
ask("A whole arm in common","Solve ~|2x+6|\\le-2x-6~.",line,slope(2,6,-2,-6,-4),"~x\\le-3~",
  "Decide where the right side is non-negative and compare it with the reflected arm.","For ~x>-3~, the right side is negative, which rules out all these inputs.",
  "For ~x\\le-3~, we have ~2x+6\\le0~. Its modulus equals ~-2x-6~ throughout. The entire shared arm including its endpoint works.",
  ["Only ~x=-3~","~x<-3~","~x\\le-3~","~x\\ge-3~"]);
ask("A single surviving point","Find the only solution of ~|3x-3|\\le x-1~.",line,slope(3,-3,1,-1,1),1,
  "The two inequalities may meet at a single endpoint.","The conditions ~3x-3\\le x-1~ and ~-3x+3\\le x-1~ give ~x\\le1~ and ~x\\ge1~.",
  "Only ~x=1~ satisfies both. There the two heights are zero.");
ask("A falling upper bound","How many integers satisfy ~|2x-1|\\le5-x~?",line,slope(2,-1,-1,5,2),7,
  "Solve both linear inequalities before counting.","The conditions ~2x-1\\le5-x~ and ~1-2x\\le5-x~ give ~x\\le2~ and ~x\\ge-4~ respectively.",
  "All integers from ~-4~ to 2 inclusive work. The number of integers is ~2-(-4)+1=7~.");

section("Compare two V-shaped graphs",undefined,12,[22,23,24,25],
  "When both sides are non-negative, squaring preserves their order. For ~k>0~, the inequality ~k|U|\\le|V|~ is equivalent to ~(kU-V)(kU+V)\\le0~. Locate the factor zeros. Inspect the sign in each region and include zeros. Do not assume that the middle region always works.",
  ["A single ray from two distances","Solve ~|x-3|\\le|x+5|~. Squaring and subtracting gives ~(-8)(2x+2)\\le0~. Division by a negative constant reverses the inequality, so ~x\\ge-1~. The midpoint ~-1~ is equally far from 3 and ~-5~. All points to its right are nearer to 3."]);
ask("The steeper V is on the left","Solve ~|2x-1|\\le|x+5|~. Find the lower and upper endpoints of the interval in that order.",pair,both(1,2,-1,1,5,0),["-4/3",6],
  "Square both non-negative sides and factor the difference.","The inequality becomes ~[(2x-1)-(x+5)][(2x-1)+(x+5)]\\le0~, or ~(x-6)(3x+4)\\le0~.",
  "The product is negative at 0 and positive outside its roots. Include the two zeros to get ~-4/3\\le x\\le6~.","ordered");
ask("Two outer regions","Solve ~|x-4|\\le|2x+1|~.",pair,both(1,1,-4,2,1,0),"~x\\le-5~ or ~x\\ge1~",
  "Try zero before selecting the region between the crossings.","The difference of squares gives ~(-x-5)(3x-3)\\le0~. Dividing by ~-3~ gives ~(x+5)(x-1)\\ge0~.",
  "The middle fails since ~x=0~ would require ~4\\le1~. The outer regions and their endpoints work, giving ~x\\le-5~ or ~x\\ge1~.",
  ["~-5\\le x\\le1~","~x<-5~ or ~x>1~","~x\\le-5~ or ~x\\ge1~","~x\\le-1~ or ~x\\ge5~"]);
ask("Include the multiplier","For ~2|x-3|\\le|x+3|~, find the least and greatest possible values of x, in that order.",pair,both(2,1,-3,1,3,3),[1,9],
  "Use ~[2(x-3)]^2~ for the square on the left.","Factor the difference of squares to get ~[2(x-3)-(x+3)][2(x-3)+(x+3)]\\le0~.",
  "This gives ~(x-9)(3x-3)\\le0~. The product is non-positive between and at the zeros, so ~1\\le x\\le9~.","ordered");
ask("Choose a nearer station","Stations A and B lie at −6 km and 2 km on a straight route. Where is a traveller at x km at least as close to A as to B?",pair,both(1,1,6,1,-2,-2),"~x\\le-2~",
  "Write both distances, then decide which station is closer on each side of the midpoint.","The comparison is ~|x+6|\\le|x-2|~. Subtracting the squares gives ~8(2x+4)\\le0~.",
  "Hence ~x\\le-2~. At the midpoint both distances are 4 km, so equality belongs.",
  ["~x<-2~","~x\\le-2~","~x\\ge-2~","~-6\\le x\\le-2~"]);
ask("Scaled copies","For which x does ~3|x-1|\\le|3-3x|~ hold?",pair,both(3,1,-1,-3,3,2),"Every real x",
  "Factor the number multiplying the whole expression inside the second modulus.","We have ~3-3x=-3(x-1)~, so ~|3-3x|=3|x-1|~.",
  "Equality holds at every input. The inequality includes equality, so every real number works.",
  ["Only ~x=1~","~x\\ge1~","Every real x","No real x"]);
ask("Filter a short interval","List every integer solution of ~2|2x+1|\\le|x-4|~.",pair,both(2,2,1,1,-4,0),[-2,-1,0],
  "Find the two zeros of the difference of squares using ~4x+2~ and ~x-4~.","The inequality is ~(3x+6)(5x-2)\\le0~, giving ~-2\\le x\\le2/5~.",
  "The integers in this interval are ~-2,-1,0~. At the left endpoint the magnitudes are both 6.");

section("Exit check",undefined,7,[28,29,30],
  "Choose a method by looking at the right side. Explain why your endpoint is open or closed. Test at least one input against the original inequality in each proposed region.",
  ["One last sign check","For ~|x+2|\\le2-x~, the two conditions are ~x+2\\le2-x~ and ~-x-2\\le2-x~. The first gives ~x\\le0~ and the second is always true. At 0 both heights are 2. At 1 the comparison fails, confirming which ray to keep."]);
ask("Exit · leave the endpoints out","Solve ~3|4-x|>9~.",band,fixed(3,-1,4,9,1,4),"~x<1~ or ~x>7~",
  "Measure distance from 4 after dividing by 3.","The condition is ~|4-x|>3~, so the distance from 4 must exceed 3.",
  "This means ~x<1~ or ~x>7~. At 1 and 7 the original left side equals 9, so neither endpoint works.",
  ["~1<x<7~","~x\\le1~ or ~x\\ge7~","~x<1~ or ~x>7~","~1\\le x\\le7~"]);
ask("Exit · satisfy both conditions","Solve ~|3x+2|\\le4-x~. Enter the lower endpoint, then the upper endpoint.",line,slope(3,2,-1,4,0),[-3,"1/2"],
  "Compare both ~3x+2~ and its negative with the line.","We require ~3x+2\\le4-x~ and ~-3x-2\\le4-x~. These give ~4x\\le2~ and ~-2x\\le6~.",
  "Intersecting the conditions gives ~-3\\le x\\le1/2~. At the endpoints the common heights are 7 and ~7/2~ respectively.","ordered");
ask("Exit · two separated groups","A device tests ~2|x+1|\\le|3x-4|~ at integer x from 0 to 8 inclusive. Enter all settings that pass.",pair,both(2,1,1,3,-4,1),[0,6,7,8],
  "Use the signs of the factors after squaring. Apply the sampling range last.","Squaring and subtracting gives ~(6-x)(5x-2)\\le0~. The zeros are ~2/5~ and 6. Testing 1 gives a positive product, ruling out the middle.",
  "The solution is ~x\\le2/5~ or ~x\\ge6~. Within the sampling range the integers are 0, 6, 7 and 8.");

export const amLinearBandsDeck=assemble(additionalLessons[21],groups,cards,{model:band,seed:fixed(1,1,1,2,0,-1)},{
  hook:"Two warning lights switch at exactly the same positions. One lights between them and the other lights outside. Which light should be on at the switching points?",
  objective:"Compare a linear modulus with a fixed level, a line or another modulus. Show the solution on a number line and check its endpoints.",
  success:"I can explain when to take an intersection or two rays, justify squaring, and choose exactly the permitted integer inputs.",
  codes:"0606 · 4.2 · Linear modulus inequalities",
  homework:"Solve ~2|x-2|\\le|x+4|~ by sketching both graphs and by factorising. Give the integer solutions from −5 to 6 inclusive. Then replace the right side by ~x+4~ and explain whether the solution changes.",
  examples,notes:[
    ["Compare heights","Choose x where the first graph is at or below the second for ~\\le~, strictly above for ~>~."],
    ["Constant level","For ~h\\ge0~, use ~-h\\le U\\le h~ for ~|U|\\le h~. For ~|U|>h~, use ~U<-h~ or ~U>h~."],
    ["Sloping line","For ~|U|\\le V~, require both ~U\\le V~ and ~-U\\le V~. Together these force ~V\\ge0~."],
    ["Two magnitudes","For ~k>0~, squaring gives ~k|U|\\le|V|~ exactly when ~(kU-V)(kU+V)\\le0~."],
    ["Boundaries","Include equality for ~\\le~. Omit equality for ~>~. Check integer limits only after finding the real intervals."]
  ]
});
