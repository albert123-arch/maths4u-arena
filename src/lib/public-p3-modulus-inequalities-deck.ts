import {advancedLessons} from "./public-advanced-lessons";
import type {P3ModulusInequalitiesModel} from "./public-p3-modulus-inequalities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ModulusInequalitiesModel>();
const inside="p3InsideBand",outside="p3OuterRays",scale="p3ScaleBand",compare="p3CompareBands",signed="p3SignedRegion";
const start=(...v:number[])=>[...v,0];


section("Measure from the centre",undefined,10,[1,2,4],
  "Read ~|x-h|~ as the distance from h. A positive upper bound gives a central interval. For ~|x-h|<r~ the two ends are excluded. For ~|x-h|\\le r~ both ends are included. Inspect the bound before drawing an interval.",
  ["A tolerance window","A strip has length x cm and must be within 0.4 cm of 12 cm, including the limit. Then ~|x-12|\\le0.4~ gives ~-0.4\\le x-12\\le0.4~. Add 12 throughout to get ~11.6\\le x\\le12.4~."]);
ask("Open window","Solve ~|x-1|<3~. Which interval is correct?",
  inside,start(-2,0,0),"−2 < x < 4","Move three units from 1 in both directions.",
  "The two limits are ~1-3=-2~ and ~1+3=4~.",
  "The centre qualifies, but the distance at either end is exactly 3. Keep ~-2<x<4~.",
  ["−2 ≤ x ≤ 4","−4 < x < 2","−2 < x < 4","x < −2 or x > 4"]);
ask("Count the integers","How many integers satisfy ~|x+2|\\le2~?",
  inside,start(-4,1,1),5,"Which number is the distance measured from?",
  "Write ~-2\\le x+2\\le2~ and subtract 2 throughout. This gives ~-4\\le x\\le0~.",
  "The five integers are ~-4,-3,-2,-1,0~. The endpoints count.");
ask("Recover the tolerance","The solution of ~|x-h|<r~ is ~-7<x<3~. Find h and r in that order.",
  inside,start(2,2,0),[-2,5],"Take the midpoint and half the width.",
  "The centre is ~h=(-7+3)/2=-2~.",
  "The common distance to the ends is ~r=(3+7)/2=5~. Indeed ~|x+2|<5~ gives the required interval.","ordered");
ask("Zero allowance","Which x satisfy ~|x+1|\\le0~?",
  inside,start(-1,4,1),"x = −1 only","Can a distance be less than zero?",
  "The only possible distance is zero. Thus ~x+1=0~.",
  "This gives the single point ~x=-1~. A strict upper bound of zero would exclude it.",
  ["Every x","x ≤ −1","No x","x = −1 only"]);
ask("Impossible distance","How many real inputs satisfy ~|x-1|<-1~?",
  inside,start(1,5,0),0,"Compare the bound with the least possible distance.",
  "The least value of ~|x-1|~ is zero at ~x=1~.",
  "Even zero exceeds the bound. There are no such inputs.");

section("Choose the two outside regions",undefined,11,[6,7,8,10],
  "For ~r>0~, a distance greater than r puts the input to the left of ~h-r~ or to the right of ~h+r~. Join these with ‘or’. A non-strict lower bound includes the two ends. Always check a zero or negative lower bound separately.",
  ["Outside a safety zone","A cart at x must stay at least 1.5 m from the position 4 on a track. Solve ~|x-4|\\ge1.5~. Either ~x-4\\le-1.5~ or ~x-4\\ge1.5~, so ~x\\le2.5~ or ~x\\ge5.5~."]);
ask("Two open rays","Solve ~|x+1|>3~.",
  outside,start(-4,0,0),"x < −4 or x > 2","Test the centre before choosing the middle or the outside.",
  "Use ~x+1<-3~ or ~x+1>3~.",
  "Subtract 1 in each case. The solution is ~x<-4~ or ~x>2~. Neither endpoint qualifies.",
  ["−4 < x < 2","x < −4 or x > 2","x ≤ −4 or x ≥ 2","x < −2 or x > 4"]);
ask("Test the boundary","Select every listed solution of ~|x-2|\\ge2~.",
  outside,start(4,1,1),"−1|0|4","First write the two rays including their endpoints.",
  "The distance from 2 must be at least 2, so ~x\\le0~ or ~x\\ge4~.",
  "Of the listed inputs, ~-1,0,4~ qualify. The input 3 is only one unit from 2.",
  ["−1","0","3","4"]);
ask("A finite domain","How many integers in ~-6\\le x\\le7~ satisfy ~|x|>4~?",
  outside,start(5,2,0),5,"Intersect each ray with the allowed range.",
  "Use ~x<-4~ or ~x>4~. The restricted parts are ~[-6,-4)~ and ~(4,7]~.",
  "These give two integers ~-6,-5~ and three more ~5,6,7~. The total is 5.");
ask("One missing value","Find the only real input excluded by ~|x-1|>0~.",
  outside,start(1,3,0),1,"Where does the distance vanish?",
  "The distance is positive except at ~x-1=0~.",
  "Thus ~x<1~ or ~x>1~ works. The single missing value is 1.");
ask("Lower than the minimum","Which solution describes ~|x+2|>-1~?",
  outside,start(-2,4,0),"All real x","Compare the height of the corner with the target.",
  "At the corner the left side is zero, which is already greater than ~-1~.",
  "Every other height is larger still. All real inputs work, including ~-2~.",
  ["x ≠ −2","x > −1","All real x","No real x"]);

section("Scale and reverse comparisons",undefined,10,[11,12,13,15],
  "For ~|u|<r~ with positive r, solve ~-r<u<r~ together. For ~|u|>r~, solve ~u<-r~ or ~u>r~. Keep every term when undoing a shift. Reverse each inequality when dividing by a negative number.",
  ["Keep the direction consistent","Solve ~|4-3x|\\le5~. Subtract 4 from ~-5\\le4-3x\\le5~ to get ~-9\\le-3x\\le1~. Division by ~-3~ gives ~3\\ge x\\ge-1/3~. Read the result as ~-1/3\\le x\\le3~."]);
ask("Undo a scale","Solve ~|2x-1|<3~. Enter the lower and upper limits in order.",
  scale,start(0,0,0),[-1,2],"Undo the subtraction in all three parts.",
  "Write ~-3<2x-1<3~ and add 1 to get ~-2<2x<4~.",
  "Divide by 2 to get ~-1<x<2~. Both limits are open.","ordered");
ask("Descending argument","Choose the complete solution of ~|3-2x|\\le5~.",
  scale,start(4,1,1),"−1 ≤ x ≤ 4","Subtract 3 first, then reverse both signs.",
  "From ~-5\\le3-2x\\le5~ obtain ~-8\\le-2x\\le2~.",
  "Divide by ~-2~ to get ~4\\ge x\\ge-1~. Reorder as ~-1\\le x\\le4~.",
  ["−4 ≤ x ≤ 1","−1 < x < 4","−1 ≤ x ≤ 4","x ≤ −1 or x ≥ 4"]);
ask("Rational boundaries","Write ~|3x+2|\\ge4~ as ~x\\le a~ or ~x\\ge b~. Enter a and b in order.",
  scale,start(-2,2,3),[-2,"2/3"],"Subtract 2 from each signed bound.",
  "Use ~3x+2\\le-4~ or ~3x+2\\ge4~.",
  "This gives ~3x\\le-6~ or ~3x\\ge2~, so ~x\\le-2~ or ~x\\ge2/3~.","ordered");
ask("Find the gap","The solution of ~|-3x-1|>2~ excludes a closed interval. What is its length?",
  scale,start(-1,3,2),"4/3","Solve the complementary inequality.",
  "The gap is ~|-3x-1|\\le2~, equivalent to ~-2\\le3x+1\\le2~.",
  "This is ~-1\\le x\\le1/3~. Its length is ~1/3-(-1)=4/3~.");
ask("Subtract a modulus","Solve ~7-2|2x+3|>3~.",
  scale,start(-1,4,0),"−5/2 < x < −1/2","Dividing by the outside coefficient changes the comparison.",
  "Subtract 7 and divide by ~-2~. This gives ~|2x+3|<2~.",
  "From ~-2<2x+3<2~ obtain ~-5<2x<-1~ and hence ~-5/2<x<-1/2~.",
  ["x < −5/2 or x > −1/2","−5/2 < x < −1/2","−5/2 ≤ x ≤ −1/2","−1/2 < x < 5/2"]);

section("Compare two non-negative graphs",undefined,10,[16,17,19],
  "Both moduli are non-negative, so they keep their order when squared. Factor ~u^2-v^2=(u-v)(u+v)~. Mark all distinct zeros, then test each interval. A repeated zero need not change the sign.",
  ["One graph is steeper","Solve ~|x+1|<|2x-1|~. The difference of squares must be negative. Factor it as ~(2-x)(3x)~. For ~x<0~ or ~x>2~ it is negative. Between 0 and 2 both factors are positive. Exclude the two equality points."]);
ask("Compare the heights","Find a and b in order if ~|2x+1|<|x-2|~ has solution ~a<x<b~.",
  compare,start(0,0,0),[-3,"1/3"],"The difference of two squares factors into two linear expressions.",
  "Squaring gives ~(x+3)(3x-1)<0~ with zeros ~-3~ and ~1/3~.",
  "At zero the factors have opposite signs. Outside the two zeros the signs agree. Keep ~-3<x<1/3~.","ordered");
ask("Include both crossings","Which x satisfy ~|3x-2|\\ge|x+2|~?",
  compare,start(2,1,3),"x ≤ 0 or x ≥ 2","Use the sign of the product after squaring.",
  "The product is ~((3x-2)-(x+2))((3x-2)+(x+2))=8x(x-2)~.",
  "It is non-negative for ~x\\le0~ or ~x\\ge2~. Both crossings meet the non-strict condition.",
  ["0 ≤ x ≤ 2","x < 0 or x > 2","x ≥ 0","x ≤ 0 or x ≥ 2"]);
ask("Two fixed points","What is the greatest integer satisfying ~|x+2|<|x-4|~?",
  compare,start(1,2,0),0,"Locate the midpoint of the two centres.",
  "The centres are ~-2~ and 4. Their midpoint is 1, where the distances agree.",
  "Points to the left are nearer to ~-2~, so ~x<1~. The greatest integer is 0.");
ask("A double zero","Which x satisfy ~|2x-2|>|x-1|~?",
  compare,start(1,3,2),"x ≠ 1","Extract a constant factor before cancelling anything.",
  "Rewrite as ~2|x-1|>|x-1|~ and subtract ~|x-1|~.",
  "The result ~|x-1|>0~ holds on both sides of 1. Equality at the corner excludes exactly 1.",
  ["x ≠ 1","x > 1","x < 1","All real x"]);
ask("The steeper graph is on the right","Solve ~|x-3|\\ge|2x+1|~. Give the limits of the closed interval in order.",
  compare,start(-4,4,3),[-4,"2/3"],"The leading coefficient of the difference of squares is negative.",
  "Factor ~(-x-4)(3x-2)\\ge0~. Multiplying by ~-1~ gives ~(x+4)(3x-2)\\le0~.",
  "The product is non-positive between its zeros, including them. Thus ~-4\\le x\\le2/3~.","ordered");

section("Keep the sign of the target",undefined,12,[21,22,23,25],
  "For a signed line v, ~|u|<v~ means both ~u<v~ and ~-u<v~. This forces ~v>0~. For ~|u|>v~ either inequality ~u>v~ or ~-u>v~ suffices, so every negative target works. The same logic applies with equality included.",
  ["Check the negative part","Solve ~|x+2|\\ge2x-1~. Either ~x+2\\ge2x-1~, giving ~x\\le3~, or ~-x-2\\ge2x-1~, giving ~x\\le-1/3~. The second set is inside the first. Keep ~x\\le3~, including all inputs where the target is negative."]);
ask("Meet both requirements","Solve ~|2x-3|<x+1~. Give the two limits in increasing order.",
  signed,start(1,0,0),["2/3",4],"The line must lie above both arms.",
  "Use ~2x-3<x+1~ and ~3-2x<x+1~. These give ~x<4~ and ~2<3x~.",
  "The intersection is ~2/3<x<4~. Here ~x+1~ is positive, as required.","ordered");
ask("One ray is contained","Solve ~|x-1|>2x+1~.",
  signed,start(-1,1,2),"x < 0","Either arm may be higher than the line.",
  "The first comparison ~x-1>2x+1~ gives ~x<-2~. The second ~1-x>2x+1~ gives ~x<0~.",
  "Every input below ~-2~ is already below zero. The union is ~x<0~, with equality of heights at zero.",
  ["x < −2","−2 < x < 0","x < 0","x ≤ 0"]);
ask("Contradictory bounds","How many real x satisfy ~|2x+1|\\le x-2~?",
  signed,start(2,2,1),0,"Combine the sign condition with the upper arm.",
  "A non-negative modulus requires ~x-2\\ge0~, so ~x\\ge2~.",
  "But ~2x+1\\le x-2~ requires ~x\\le-3~. No input meets both requirements.");
ask("Find the least input","Find the least solution of ~|2x+1|\\le3x+2~.",
  signed,start(-1,3,1),"-3/5","Intersect the two lower bounds.",
  "The inequalities ~2x+1\\le3x+2~ and ~-2x-1\\le3x+2~ give ~x\\ge-1~ and ~x\\ge-3/5~.",
  "The stronger bound gives ~x\\ge-3/5~. Both sides equal ~1/5~ at this least input.");
ask("A falling line","Solve ~|2x+1|<-3x-3~.",
  signed,start(-2,4,0),"x < −2","Check the sign of each coefficient after collecting x.",
  "The two conditions are ~2x+1<-3x-3~ and ~-2x-1<-3x-3~.",
  "They give ~5x<-4~ and ~x<-2~. Both hold exactly when ~x<-2~.",
  ["x < −2","x < −4/5","−2 < x < −4/5","x > −2"]);
ask("Only the corner","How many distinct solutions are there to ~|2x-2|\\le x-1~?",
  signed,start(1,5,1),1,"Try equality at the common zero.",
  "Set ~u=x-1~. Then ~2|u|\\le u~ requires ~u\\ge0~.",
  "Now ~2u\\le u~ requires ~u\\le0~. Hence ~u=0~, so the only solution is ~x=1~.");
ask("Matching graphs","Solve ~|x+1|\\ge|x+1|~.",
  compare,start(-1,5,3),"All real x","Consider whether either graph ever leaves the other.",
  "The difference of the two sides is zero for every input.",
  "Equality is allowed at every point, so the solution is all real x.",
  ["x ≥ −1","All real x","x = −1 only","No real x"]);

section("Check the regions and their edges",undefined,7,[28,29,30],
  "Decide whether you need an intersection or a union. Check a point in each region with the original expressions, then test the boundary values. State exact limits before counting integer solutions.",
  ["Cross-check a boundary","For ~|x-2|>x+1~, the comparison ~x-2>x+1~ is impossible. The other comparison gives ~2-x>x+1~, so ~x<1/2~. At ~1/2~ both heights are ~3/2~. This endpoint stays open."]);
ask("Exit · count a central band","Count the integers satisfying ~|2x-2|\\le4~.",
  scale,start(3,5,1),5,"Convert the modulus into two bounds before counting.",
  "From ~-4\\le2x-2\\le4~ obtain ~-2\\le2x\\le6~ and ~-1\\le x\\le3~.",
  "The integers run from ~-1~ to 3 inclusive, giving ~3-(-1)+1=5~.");
ask("Exit · two distances","Solve ~|2x+1|>|x-2|~.",
  compare,start(-3,0,2),"x < −3 or x > 1/3","Factor the difference of the squared distances.",
  "Both sides are non-negative, so solve ~(x+3)(3x-1)>0~.",
  "The two factors agree in sign for ~x<-3~ or ~x>1/3~. Equality is excluded.",
  ["−3 < x < 1/3","x ≤ −3 or x ≥ 1/3","x < −3 or x > 1/3","x > 1/3"]);
ask("Exit · signed target","Solve ~|2x-3|\\ge x+1~. Enter the limits a and b in order for ~x\\le a~ or ~x\\ge b~.",
  signed,start(-3,0,3),["2/3",4],"Use ‘or’ between the comparisons with the two arms.",
  "Either ~2x-3\\ge x+1~ gives ~x\\ge4~, or ~3-2x\\ge x+1~ gives ~3x\\le2~.",
  "Thus ~x\\le2/3~ or ~x\\ge4~. The first ray includes the region where the line is negative.","ordered");

export const p3ModulusInequalitiesDeck=assemble(advancedLessons.find(l=>l.id==="p3ModulusInequalities")!,groups,cards,{model:signed,seed:start(-2,0,3)},{
  hook:"A line falls below zero. Which comparisons become automatic, and which become impossible?",
  objective:"Solve linear modulus inequalities, justifying strict endpoints and separate sign domains.",
  success:"I can use distances, compare two moduli and solve against a signed line without losing any part of the solution.",
  codes:"9709 P3 · 3.1 Algebra · Modulus inequalities",
  homework:"Find all integers satisfying ~|5-2x|<7~. Solve ~|3x+1|\\le|x-5|~. A pupil squares ~|x-4|>2x+1~ and loses some solutions. Find the full solution and explain the loss.",
  examples,notes:[
    ["Distance","An upper bound keeps the middle. A positive lower bound keeps two outer regions."],
    ["Equality","Test each endpoint against the original comparison, especially for a zero bound."],
    ["Scaling","Dividing by a negative number reverses both comparisons in a chain."],
    ["Two moduli","Squaring is safe here because both heights are non-negative."],
    ["Signed targets","Below both bounds requires an intersection. Either arm above the line gives a union."]
  ]
});
