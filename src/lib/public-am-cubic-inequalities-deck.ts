import {additionalLessons} from "./public-additional-lessons";
import type {AmCubicInequalitiesModel} from "./public-am-cubic-inequalities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCubicInequalitiesModel>();
const sign="amCubicSign",level="amCubicLevel",contact="amCubicContact",transform="amCubicTransform",integers="amCubicIntegers";
const gt=0,ge=1,lt=2,le=3;
const plot=(a:number,b:number,c:number,flip:number,d:number,op:number,extra?:number)=>
  [a,b,c,flip,d,op,...(extra===undefined?[]:[extra]),0];

section("Read a solution along the x-axis",undefined,9,[1,2,4],
  "Sketch the cubic ~y=f(x)~. At height zero the comparison line is the x-axis. For ~f(x)>0~ follow the curve above the axis and read the x-values underneath. For ~f(x)<0~ look below. A strict comparison excludes the meetings. Use filled circles to include them for ~\\ge~ or ~\\le~. Use ‘or’ to connect separate pieces.",
  ["A journey along the axis","Solve ~(x+4)(x+1)(x-2)\\le0~. Mark crossings at ~-4~, ~-1~ and 2. The curve begins below the axis on the left and crosses at each root. Its height at 0 is ~-8~, confirming the second lower piece. Include the three meetings. The answer is ~x\\le-4~ or ~-1\\le x\\le2~."]);
ask("Follow the upper arcs","Sketch ~y=(x+3)(x-1)(x-4)~. Select both parts of the solution to ~(x+3)(x-1)(x-4)>0~.",sign,plot(-3,1,4,0,0,gt,2),"~-3<x<1~|~x>4~",
  "Start on the right where all three brackets are positive. Move left past each crossing.","The curve crosses the axis at ~-3~, 1 and 4. It lies above the axis between the first two crossings and beyond the last one.",
  "Keep ~-3<x<1~ or ~x>4~. The endpoints give zero. At ~x=2~ the height is ~5(1)(-2)=-10~, so the intervening gap is excluded.",
  ["~x<-3~","~-3<x<1~","~1<x<4~","~x>4~"]);
ask("Include a crossing at zero","Use the graph of ~y=x(x+2)(x-3)~ to solve ~x(x+2)(x-3)\\le0~. Select both pieces.",sign,plot(-2,0,3,0,0,le,0),"~x\\le-2~|~0\\le x\\le3~",
  "The factor x gives a crossing of its own.","The three crossings are at ~-2~, 0 and 3. The curve is below the axis to the left of ~-2~ and between 0 and 3.",
  "Include all three boundary values. The solution is ~x\\le-2~ or ~0\\le x\\le3~. In particular ~x=0~ is allowed.",
  ["~x\\le-2~","~-2\\le x\\le0~","~0\\le x\\le3~","~x\\ge3~"]);
ask("A falling right end","For ~f(x)=-(x+1)(x-2)(x-3)~, select all the intervals in the solution to ~f(x)\\ge0~.",sign,plot(-1,2,3,1,0,ge,2),"~x\\le-1~|~2\\le x\\le3~",
  "The minus sign outside the brackets changes the direction of the right-hand end.","The right end falls. Moving left, the graph crosses upwards at 3, downwards at 2 and upwards at ~-1~.",
  "Read the pieces on or above the axis as ~x\\le-1~ or ~2\\le x\\le3~. All three crossings are included.",
  ["~x\\le-1~","~-1\\le x\\le2~","~2\\le x\\le3~","~x\\ge3~"]);
ask("A fractional endpoint","The graph of ~y=(x+2)(x-1/2)(x-3)~ is below the axis on one unbounded interval and one bounded interval. Give the left and right endpoints of the bounded interval, in order.",sign,plot(-2,0.5,3,0,0,lt,-3),["1/2",3],
  "Separate the lower left tail from the finite arc between two roots.","The curve crosses at ~-2~, ~1/2~ and 3. At ~x=1~ its value is ~3(1/2)(-2)=-3~.",
  "The lower intervals are ~x<-2~ and ~1/2<x<3~. The bounded part has endpoints ~1/2~ and 3, both excluded.","ordered");
ask("Challenge a claimed solution","A student says ~(x+3)(x+1)(x-2)\\ge0~ holds for every ~x\\ge-3~. Which listed input disproves the claim?",sign,plot(-3,-1,2,0,0,ge,1),"~x=1~",
  "Test an input strictly between the second and third crossings.","The graph crosses at ~-3~, ~-1~ and 2. It lies below the axis in the gap ~-1<x<2~. At 1 the product is ~4(2)(-1)=-8~.",
  "So 1 is a counterexample. The corrected solution is ~-3\\le x\\le-1~ or ~x\\ge2~.",["~x=-3~","~x=-2~","~x=1~","~x=2~"]);

section("Compare the curve with a horizontal line",undefined,11,[6,7,9,11],
  "For ~f(x)>d~ draw the horizontal line ~y=d~ on the same axes. Mark the meetings and drop a vertical guide from each one. The boundaries now solve ~f(x)=d~. Decide which arcs are higher than the line, even when both graphs lie below zero. Check one input in each gap.",
  ["A level below zero","For ~f(x)=x(x+1)(x-4)~, solve ~f(x)>-12~. The line ~y=-12~ crosses the graph at ~x=-2,2,3~. For instance ~f(2)=2(3)(-2)=-12~. The graph is higher at 0 and again to the right of 3. Exclude all meetings to give ~-2<x<2~ or ~x>3~."]);
ask("Find the new boundaries","Draw ~y=(x+3)(x-1)(x-2)~ and ~y=12~. List the three boundary x-values for ~(x+3)(x-1)(x-2)\\ge12~.",level,plot(-3,1,2,0,12,ge),[-2,-1,3],
  "Read where the two graphs meet. The three zeros are at a different height.","The meetings appear at ~-2~, ~-1~ and 3. Substituting gives ~1(-3)(-4)=12~, ~2(-2)(-3)=12~ and ~6(2)(1)=12~.",
  "All three boundaries are included. The curve lies on or above the line for ~-2\\le x\\le-1~ or ~x\\ge3~.");
ask("Below a negative line","Sketch ~f(x)=(x+2)(x+1)(x-3)~. Which two pieces solve ~f(x)<-12~?",level,plot(-2,-1,3,0,-12,lt),"~x<-3~|~1<x<2~",
  "Compare the graph with the line through ~-12~ on the y-axis.","Mark the three meetings at ~-3~, 1 and 2. The left tail is lower than the line. At 0 the value ~-6~ is above it.",
  "The curve dips below again between 1 and 2. Exclude the crossings to get ~x<-3~ or ~1<x<2~.",
  ["~x<-3~","~-3<x<1~","~1<x<2~","~x>2~"]);
ask("Measure a finite piece","For ~f(x)=x(x+4)(x-1)~, sketch the solution of ~f(x)\\le12~ on a number line. What is the length of its bounded piece?",level,plot(-4,0,1,0,12,le),4,
  "Find the two meetings either side of the origin.","The line at 12 meets the graph at ~-3~, ~-2~ and 2. Since ~f(0)=0~, the middle valley is below the line.",
  "The solution is ~x\\le-3~ or ~-2\\le x\\le2~. The finite piece has length ~2-(-2)=4~.");
ask("Above the line with a negative cubic","Let ~f(x)=-(x+2)(x-2)(x-3)~. Select both parts of the solution to ~f(x)>-12~.",level,plot(-2,2,3,1,-12,gt),"~x<-1~|~0<x<4~",
  "The left tail rises. Test ~x=1~ against the line at ~-12~.","The dashed line crosses at ~-1~, 0 and 4. To the left of ~-1~ the cubic is higher. After crossing at 0 it is higher again, as ~f(1)=-6>-12~.",
  "Keep ~x<-1~ or ~0<x<4~. At ~x=0~ the cubic has height ~-12~, so 0 is excluded.",
  ["~x<-1~","~-1<x<0~","~0<x<4~","~x>4~"]);
ask("Where does the final ray begin?","For ~f(x)=(x+4)(x-1)(x-3)~, solve ~f(x)\\ge24~ graphically. Give the smallest input on the unbounded part of the solution.",level,plot(-4,1,3,0,24,ge),4,
  "Move the comparison line to 24 and look for the rightmost meeting.","The intersections are at ~-3~, ~-1~ and 4. The upper parts give ~-3\\le x\\le-1~ or ~x\\ge4~.",
  "The last ray starts at 4. Indeed ~f(4)=8(3)(1)=24~ and equality is allowed.");
ask("When the line misses both turns","For ~f(x)=x(x+3)(x-3)~, draw the line ~y=12~. How many distinct boundary values does ~f(x)<12~ have?",level,plot(-3,0,3,0,12,lt),1,
  "Compare the top of the left hump with the dashed line.","The local maximum is about 10.4, below the level 12. Only the rising right-hand branch reaches the line.",
  "There is one boundary, at about ~3.52~. The graph lies below the line to the left of this crossing. The crossing itself is excluded.");

section("Read a touch without a crossing",undefined,11,[12,13,15,16],
  "At a tangency the curve meets a horizontal line and turns back. Inspect both sides. If the adjoining arcs fail the comparison, equality may contribute a single point. If both arcs work, allowing equality joins them. A strict comparison always removes the meeting itself.",
  ["One point and a ray","For ~f(x)=(x+4)(x+1)^2~, the line ~y=4~ touches the graph from above at ~x=-3~ and crosses it at 0. Near ~-3~ both adjacent arcs lie below 4. The solution of ~f(x)\\ge4~ is ~x=-3~ or ~x\\ge0~. For ~f(x)>4~, only ~x>0~ remains."]);
ask("A single isolated solution","Solve ~(x+2)(x-1)^2\\ge4~ from its graph. Give just the isolated x-value.",contact,plot(-2,1,1,0,4,ge,0),-1,
  "Find the meeting where neither adjacent arc is high enough.","The graph reaches a local maximum at ~x=-1~ with height ~1(-2)^2=4~. It lies below 4 on either side of that point and crosses upwards at 2.",
  "The solution is ~x=-1~ or ~x\\ge2~. The single isolated input is ~-1~.");
ask("Join across a filled point","For the graph ~y=(x+2)(x-1)^2~, which single statement gives the whole solution to ~y\\le4~?",contact,plot(-2,1,1,0,4,le,0),"~x\\le2~",
  "Inspect the curve on both sides of ~x=-1~.","The curve is below 4 on both sides of the touch at ~-1~ and crosses upwards at 2.",
  "Include the touch itself and the crossing at 2. The adjacent lower pieces join into ~x\\le2~.",
  ["~x<2~","~x\\le2~","~x\\le-1~","~x\\ge2~"]);
ask("A strict test at a minimum","Which statement solves ~(x+1)^2(x-2)<-4~?",contact,plot(-1,-1,2,0,-4,lt,0),"~x<-2~",
  "A point right on the line cannot pass a strict test.","The graph crosses the line at ~x=-2~ and touches it from above at ~x=1~. The left-hand tail is below the line.",
  "At 1 the value is exactly ~-4~, and on both sides it is greater than ~-4~. The only solution interval is ~x<-2~.",
  ["~x\\le-2~","~x<-2~","~x>1~","~-2<x<1~"]);
ask("A hole inside an interval","Select both pieces that solve ~x^2(x+3)<4~.",contact,plot(-3,0,0,0,4,lt,0),"~x<-2~|~-2<x<1~",
  "Look for an excluded input inside the lower part of the graph.","The line at 4 touches the cubic at ~x=-2~ and crosses at ~x=1~. The curve lies below 4 on both sides of ~-2~.",
  "Exclude both meetings. There is a hole at ~-2~ so write ~x<-2~ or ~-2<x<1~.",
  ["~x<-2~","~-2<x<1~","~x=-2~","~x\\ge1~"]);
ask("Keep a low isolated point","Sketch ~y=-(x+1)(x-2)^2~. Select the two parts where ~y\\le-4~.",contact,plot(-1,2,2,1,-4,le,0),"~x=0~|~x\\ge3~",
  "Check whether the graph is lower or higher than the line close to the y-axis.","The graph touches the line at ~(0,-4)~. Both adjacent arcs are higher than the line. The right-hand branch crosses downwards at ~x=3~.",
  "Both meetings count. Include 0 by itself and all ~x\\ge3~.",["~x<0~","~x=0~","~0<x<3~","~x\\ge3~"]);

section("Use a graph you already have",undefined,11,[17,19,21],
  "If the graph is labelled ~y=f(x)~, rearrange the inequality until f(x) is alone. Subtract a constant from both sides. Dividing by a negative number reverses the inequality. Draw the line for the new height, then read the required arcs of the given curve.",
  ["Undo a negative scale","Let ~f(x)=(x+2)(x-2)(x-3)~. Solve ~3-2f(x)<-21~. Subtract 3 to give ~-2f(x)<-24~ and divide by ~-2~ to obtain ~f(x)>12~. The line at 12 crosses at ~-1~, 0 and 4. The graph lies above it for ~-1<x<0~ or ~x>4~."]);
ask("Choose the correct horizontal line","Use ~f(x)=(x+3)(x-1)(x-2)~ to solve ~3+2f(x)>27~. What height should you draw on the graph of f?",transform,plot(-3,1,2,0,12,gt,0),12,
  "Isolate f(x) before marking any intersections.","Subtract 3 to obtain ~2f(x)>24~. Divide by 2 to get ~f(x)>12~.",
  "Draw ~y=12~. From the crossings at ~-2~, ~-1~ and 3, keep the higher arcs ~-2<x<-1~ or ~x>3~.");
ask("Decide which side survives","For ~f(x)=x(x+4)(x-1)~, which comparison with f is equivalent to ~3-2f(x)\\le-21~?",transform,plot(-4,0,1,0,12,le,1),"~f(x)\\ge12~",
  "Track the direction when dividing by a negative number.","Subtract 3 to get ~-2f(x)\\le-24~. Dividing by ~-2~ gives ~f(x)\\ge12~.",
  "Read the arcs on or above the line through the meetings at ~-3~, ~-2~ and 2. The solution is ~-3\\le x\\le-2~ or ~x\\ge2~.",
  ["~f(x)\\le12~","~f(x)\\ge12~","~f(x)\\ge-12~","~f(x)>12~"]);
ask("Reverse and retain equality","Let ~f(x)=(x+2)(x+1)(x-3)~. Select both parts of the solution to ~3-2f(x)\\ge27~.",transform,plot(-2,-1,3,0,-12,ge,1),"~x\\le-3~|~1\\le x\\le2~",
  "Put the line at a negative height after dividing.","From ~-2f(x)\\ge24~ get ~f(x)\\le-12~. The cubic meets ~y=-12~ at ~-3~, 1 and 2.",
  "Keep the lower left tail and the lower arc between the last two meetings. Include equality to give ~x\\le-3~ or ~1\\le x\\le2~.",
  ["~x\\le-3~","~-3\\le x\\le1~","~1\\le x\\le2~","~x\\ge2~"]);
ask("A touch after rearranging","For ~f(x)=(x+1)^2(x-2)~, solve ~3+2f(x)<-5~. Give the boundary of the solution ray.",transform,plot(-1,-1,2,0,-4,lt,0),-2,
  "One of the meetings contributes no interval or isolated point.","The comparison is ~f(x)<-4~. The line crosses at ~-2~ and touches at 1. Near 1 the curve is on or above the line.",
  "The strict solution is ~x<-2~. Its only boundary is ~-2~.");
ask("Match an inequality to two arcs","Given ~f(x)=(x+2)(x-2)(x-3)~, solve ~3-2f(x)>-21~. Select both solution intervals.",transform,plot(-2,2,3,0,12,gt,1),"~x<-1~|~0<x<4~",
  "After isolating f(x), decide whether to look above or below the line.","Rearrange to ~-2f(x)>-24~, hence ~f(x)<12~. Mark the meetings at ~-1~, 0 and 4.",
  "The lower intervals are ~x<-1~ or ~0<x<4~. For a check, ~f(2)=0~ gives ~3-2(0)>-21~.",
  ["~x<-1~","~-1<x<0~","~0<x<4~","~x>4~"]);

section("Read estimates and restrict the inputs",undefined,11,[22,24,25,27],
  "Distinguish a graphical estimate from an exact endpoint. Zoom in or compare nearby heights to refine a reading. If x must be an integer, first locate the real intervals, then keep only whole-number steps within the stated limits. Check any integer near a boundary in the original comparison.",
  ["One graph, two answer formats","For ~x(x+2)(x-2)\\le0~, the lower pieces including the crossings give ~x\\le-2~ or ~0\\le x\\le2~. Restricting to integers from ~-3~ to 3 leaves ~-3,-2,0,1,2~. The left ray has become two points."]);
ask("Count a finite selection","How many integers from ~-4~ to 4 inclusive satisfy ~(x+3)(x+1)(x-4)\\ge-24~?",integers,plot(-3,-1,4,0,-24,ge,4),8,
  "The graph meets the line at three integer inputs. Include all three.","At height ~-24~ the crossings are ~-4~, 1 and 3. The graph is on or above the line for ~-4\\le x\\le1~ or ~x\\ge3~.",
  "The allowed integers are ~-4,-3,-2,-1,0,1,3,4~. There are eight. The only missing integer in the window is 2.");
ask("An interval with no integer inside","Find the only integer from ~-3~ to 3 inclusive satisfying ~x(x+1)(x-4)<-12~.",integers,plot(-1,0,4,0,-12,lt,3),-3,
  "A strict gap between consecutive integers contains no integer.","The graph lies below the line for ~x<-2~ or ~2<x<3~. All three crossings are excluded.",
  "The second interval contributes no integer. The first contributes ~-3~ alone in the window, with height ~(-3)(-2)(-7)=-42~.");
ask("Count the isolated point too","List all integer inputs from ~-3~ to 3 inclusive for which ~(x+2)(x-1)^2\\ge4~.",integers,plot(-2,1,1,0,4,ge,3),[-1,2,3],
  "Check the local maximum even if the graph never passes above the line there.","The curve touches the line at ~-1~ and crosses at 2. It reaches at least 4 for ~x=-1~ or ~x\\ge2~.",
  "Within the window this gives ~-1,2,3~. The corresponding heights are 4, 4 and 20.");
ask("Estimate the last crossing","Solve ~x(x+2)(x-2)>1~ graphically. Give the rightmost boundary to one decimal place.",level,plot(-2,0,2,0,1,gt),2.1,
  "Read the rising branch beyond 2. Compare the heights at 2.10 and 2.15.","The three meetings are at approximately ~-1.861~, ~-0.254~ and ~2.115~. Keep the gap between the first two and the ray beyond the third, excluding all meetings.",
  "At ~2.10~ the height is ~0.861~. At ~2.15~ it is ~1.338375~. The final crossing lies between them, so the boundary rounds to ~2.1~.","precision");
ask("Estimate a single threshold","Sketch ~y=x(x+1)(x-1)~. Give the greatest real solution of ~x(x+1)(x-1)\\le3~ to one decimal place.",level,plot(-1,0,1,0,3,le),1.7,
  "Find the last point where the cubic is still on the line or below it.","The line at 3 meets the graph once, at about ~1.672~. The whole graph to the left lies below the line. Equality includes the meeting.",
  "At ~1.65~ the height is ~2.842125~, and at ~1.70~ it is ~3.213~. The crossing rounds to ~1.7~. The rounded reading is an estimate of the boundary.","precision");
ask("Avoid rounding into the answer","List the integers from ~-4~ to 4 inclusive that satisfy ~x(x+2)(x-2)>1~.",integers,plot(-2,0,2,0,1,gt,4),[-1,3,4],
  "First mark the three non-integer crossings. Test the neighbouring integers exactly.","The upper parts extend between the readings ~-1.861~ and ~-0.254~, and to the right of ~2.115~. The inputs ~-2~, 0 and 2 each give height zero.",
  "Only ~-1~, 3 and 4 work. They give heights 3, 15 and 48 respectively, all greater than 1.");

section("Exit check",undefined,7,[28,29,30],
  "For each problem draw the comparison line, mark the meetings and test the arcs. Write a complete answer before using Shade x. Account for any single points and mark every included endpoint.",
  ["One missing input","For ~x(x+3)^2>-4~, the graph crosses the line at ~-4~ and touches it at ~-1~. The cubic stays above the line on both sides of the touch. Exclude both meetings to get ~-4<x<-1~ or ~x>-1~."]);
ask("Exit · below a negative height","Select the two parts of the solution to ~(x+3)(x+2)(x-2)\\le-12~.",level,plot(-3,-2,2,0,-12,le),"~x\\le-4~|~0\\le x\\le1~",
  "Mark the horizontal line first. A root of the cubic itself has height zero.","The meetings at height ~-12~ have x-coordinates ~-4~, 0 and 1. At ~x=1/2~ the product is ~-13.125~, which lies below the line.",
  "Keep the left tail and the arc from 0 to 1, including the meetings. The solution is ~x\\le-4~ or ~0\\le x\\le1~.",
  ["~x\\le-4~","~-4\\le x\\le0~","~0\\le x\\le1~","~x\\ge1~"]);
ask("Exit · a point and a ray","Solve ~x(x-3)^2\\ge4~ graphically. Enter the isolated input followed by the start of the ray.",contact,plot(0,3,3,0,4,ge,0),[1,4],
  "Check where the curve reaches the line and turns back.","The cubic touches the line at ~x=1~ and crosses upwards at ~x=4~. The adjacent arcs on both sides of 1 lie below the line.",
  "Keep ~x=1~ or ~x\\ge4~. Both endpoints give height 4, so both belong to the solution.","ordered");
ask("Exit · reverse the comparison","Let ~f(x)=(x+4)(x-1)(x-3)~. Use its graph to solve ~3-2f(x)\\le-45~. Select both parts.",transform,plot(-4,1,3,0,24,le,1),"~-3\\le x\\le-1~|~x\\ge4~",
  "After subtracting 3, divide by the negative multiplier and check the direction.","The inequality becomes ~-2f(x)\\le-48~, hence ~f(x)\\ge24~. The horizontal line meets the curve at ~-3~, ~-1~ and 4.",
  "The higher arcs with their endpoints give ~-3\\le x\\le-1~ or ~x\\ge4~. As a check, ~f(-2)=30~ gives ~3-60=-57\\le-45~.",
  ["~x\\le-3~","~-3\\le x\\le-1~","~-1\\le x\\le4~","~x\\ge4~"]);

export const amCubicInequalitiesDeck=assemble(additionalLessons[25],groups,cards,{model:level,seed:plot(-4,-1,2,0,0,le)},{
  hook:"A horizontal line touches a cubic in one place and crosses it in another. Can a single point belong to the solution even when all the inputs immediately around it fail?",
  objective:"Use a graph to solve cubic inequalities at zero and non-zero heights, including strict comparisons, tangencies and restrictions on x.",
  success:"I can rearrange a comparison, locate its boundaries on a graph, justify each interval or isolated point and distinguish exact endpoints from estimates.",
  codes:"0606 · 4.5 · Graphical solutions of cubic inequalities",
  homework:"Draw ~f(x)=(x+2)^2(x-4)~ with ~y=-32~. Solve ~f(x)<-32~ and ~f(x)\\le-32~. Explain why the second answer gains two inputs. Now solve ~3-2f(x)\\le67~ with the same graph, then list its integer solutions from ~-5~ to 5.",
  examples,notes:[
    ["Line","Draw ~y=d~. Read the x-coordinates where the curve and the line meet."],
    ["Side","Look above for ~>~ or ~\\ge~ and below for ~<~ or ~\\le~. Test a point in each gap."],
    ["Boundaries","Exclude meetings for strict comparisons. Include them when equality is allowed. Check each tangent separately."],
    ["Rearrange","Isolate f(x) before reading the graph. Dividing by a negative number reverses the comparison."],
    ["Estimate","Mark approximate readings clearly. Test nearby integers in the original inequality before including them."]
  ]
});
