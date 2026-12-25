import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-constructions-midpoints";

const half="s8HalfStep",triangle="s8ThreeSides",diagonal="s8TestDiagonals",recover="s8RecoverEnd";
const point=(x:number,y:number)=>"("+x+", "+y+")";
function midpoint(title:string,x:number,y:number,u:number,v:number,a:number,b:number,mode=0){
  const dx=a-x,dy=b-y;
  ask(title,"Find the midpoint of ~A"+point(x,y)+"~ and ~B"+point(u,v)+"~. Enter x then y.",half,[x,y,u,v,mode],[a,b],
    "Take the mean of the two x coordinates, then the mean of the two y coordinates.",
    "The coordinate sums are ~"+(x+u)+"~ and ~"+(y+v)+"~. Halve them to get ~M"+point(a,b)+"~.",
    "Check by moving from A to M and from M to B. Each move changes x by ~"+dx+"~ and y by ~"+dy+"~.","ordered");
}
section("Find the halfway point",reader,9,[1,2,4,7],
  "The midpoint is on the segment and equally far from its two endpoints. Half of the horizontal change and half of the vertical change take you from either end to the middle.",
  ["An uphill walk","From ~(1,2)~ to ~(9,6)~ move eight right and four up. Half of that move is four right and two up. Starting at ~(1,2)~ gives the midpoint ~(5,4)~."]);
ask("A point on a rail","A rail runs from ~(2,5)~ to ~(12,5)~. Which coordinate is the same at every point on it?",half,[2,5,12,5,0],"y = 5",
  "Look at the second number of each pair.","Both endpoints have height 5.","The rail is horizontal, so its midpoint also has ~y=5~.",["x = 5","y = 5","x = 7"]);
midpoint("Halfway along the rail",2,5,12,5,7,5);
midpoint("A vertical drop",4,11,4,3,4,7);
ask("Half a displacement","A straight route joins ~(3,1)~ to ~(13,7)~. How many units right and how many units up take you from the first endpoint to the midpoint?",half,[3,1,13,7,1],[5,3],
  "Find the changes before halving.","The route moves ten right and six up.","Half of that movement is five right and three up. These are changes, not coordinates.","ordered");
midpoint("Pin the shelter",3,1,13,7,8,4,1);
midpoint("Walk down the slope",2,10,10,4,6,7,1);
midpoint("Start from the right",11,9,3,5,7,7,1);
midpoint("Across a square",1,1,9,9,5,5);

section("Compare three methods",reader,10,[9,11,14,16],
  "Estimate on a grid, count half the change from an endpoint, or average corresponding coordinates. Compare the methods by checking that the point lies on the segment and splits it into equal steps.",
  ["A tempting shortcut","For endpoints ~(6,2)~ and ~(10,8)~, half the displacement is ~(2,3)~. Add this to the first point to obtain ~(8,5)~. Averaging coordinates gives the same result."]);
ask("Which segment shares the centre?","The segment from ~(1,3)~ to ~(9,7)~ has midpoint ~(5,5)~. Which other pair shares it?",half,[2,8,8,2,0],"(2, 8) and (8, 2)",
  "Each coordinate sum must be 10.","For (2, 8) and (8, 2) the x sum and the y sum are both 10.","Halving each gives 5, so the midpoints agree.",["(2, 8) and (8, 2)","(4, 4) and (6, 8)","(1, 4) and (9, 8)"]);
ask("Read a student's method","For ~(2,4)~ and ~(8,12)~, a pupil halves the changes and reports ~(3,4)~. What did the pupil find?",half,[2,4,8,12,1],"The move from the first point to the midpoint",
  "A change is measured relative to the start.","The full movement is ~(6,8)~ and the half movement is ~(3,4)~.","Add it to ~(2,4)~ to locate the midpoint ~(5,8)~.",["The midpoint","The move from the first point to the midpoint","The last endpoint"]);
midpoint("Fix the calculation",2,4,8,12,5,8,2);
ask("A vertical shortcut","Which calculation gives the changing midpoint coordinate for endpoints ~(7,-4)~ and ~(7,10)~?",half,[7,-4,7,10,2],"(-4 + 10) ÷ 2",
  "The x coordinate is constant.","The changing coordinate is y. Average its signed values.","The result is 3, so the midpoint is ~(7,3)~.",["(7 + 7) ÷ 2","(-4 + 10) ÷ 2","(10 + 4) ÷ 2"]);
midpoint("A line through the origin",-6,-4,6,4,0,0);
ask("Critique a sketch","A sketch puts the midpoint of ~(0,2)~ and ~(7,6)~ at ~(4,4)~. How far and in which horizontal direction must the mark move?",half,[0,2,7,6,2],"0.5 left",
  "The midpoint need not be at a grid intersection.","The exact x coordinate is ~7/2=3.5~. Its y coordinate is already correct.","Move from 4 to 3.5, half a unit left.",["0.5 right","0.5 left","1 left"]);
midpoint("Improve an estimate",1,6,8,3,4.5,4.5);
ask("A method without a huge grid","The x coordinates of a long segment are 1503 and 2707. Calculate the x coordinate of its midpoint.",half,[3,6,15,10,2],2105,
  "A mean works without a drawing. The lab shows the method with smaller numbers.","The sum of the two coordinates is 4210.","Halving gives 2105. Alternatively, add half the gap of 1204 to 1503.");

section("Take care with signs and halves",reader,12,[17,19,21,24,25],
  "Calculate each mean separately. A pair of negative coordinates has a negative mean. An odd sum of two integers gives a halfway value ending in one half.",
  ["Across zero","From ~(-7,8)~ to ~(2,-3)~ the coordinate sums are ~-5~ and ~5~. The midpoint is ~(-2.5,2.5)~. It lies between the endpoints in both directions."]);
midpoint("Two negative x values",-10,3,-4,9,-7,6);
midpoint("Below the horizontal axis",2,-11,8,-3,5,-7);
midpoint("Opposite quadrants",-9,6,3,-8,-3,-1);
midpoint("A zero in the first point",0,-5,7,7,3.5,1);
midpoint("Unequal signs on both axes",-5,-8,8,3,1.5,-2.5,2);
midpoint("Both halves negative",-8,-7,-3,-2,-5.5,-4.5);
midpoint("Subtract before halving",11,-10,-2,5,4.5,-2.5,1);
midpoint("Starting with halves",-2.5,6.5,4.5,-1.5,1,2.5);
midpoint("Quarter units",-1.5,-4,6,1.5,2.25,-1.25,2);

section("Join midpoints in a triangle",reader,10,[26,28,29,31,34],
  "Label the three segments before averaging. Moving one vertex changes the midpoints of the two sides that meet there. Compare the changes along a segment joining two midpoints with the third side.",
  ["A fixed base","For a triangle with base from ~(0,1)~ to ~(6,1)~, the base midpoint is ~(3,1)~. Moving the top vertex changes the other two side midpoints but keeps this one fixed."]);
const tri="Triangle ABC has A(−4, 0), B(6, 2) and C(2, 8). ";
const abc=[-4,0,6,2,2,8,0];
ask("First side",tri+"Give the midpoint of AB, x then y.",triangle,abc,[1,1],
  "Use A and B only.","Their x sum is 2 and y sum is 2.","Both means are 1.","ordered");
ask("Second side",tri+"Give the midpoint of BC, x then y.",triangle,abc,[4,5],
  "Use the two endpoints named.","The sums are ~6+2=8~ and ~2+8=10~.","The midpoint is ~(4,5)~.","ordered");
ask("Closing side",tri+"Give the midpoint of CA, x then y.",triangle,abc,[-1,4],
  "Include the negative sign on the x coordinate of A.","The sums are ~2-4=-2~ and ~8+0=8~.","Dividing by two gives ~(-1,4)~.","ordered");
ask("Compare two segments",tri+"P and Q are the midpoints of AB and BC. Give the changes in x and y from P to Q.",triangle,[-4,0,6,2,2,8,1],[3,4],
  "Find P and Q before subtracting.","The midpoints are ~(1,1)~ and ~(4,5)~.","The change is ~(3,4)~, exactly half the change from A to C.","ordered");
midpoint("A descending diagonal",-7,5,10,-9,1.5,-2);
midpoint("A horizontal crossing",8,-6,-13,-6,-2.5,-6);
midpoint("A vertical crossing",-9,14,-9,-5,-9,4.5);
midpoint("Check the argument backwards",7.5,4,-4.5,-7,1.5,-1.5);
midpoint("One fixed coordinate",3.5,-8,3.5,9,3.5,.5);
midpoint("Match a fractional average",-6.5,-2.5,1,7,-2.75,2.25);

section("Diagonal tests and missing endpoints",reader,14,[36,38,40,41,43,45],
  "The diagonals of a parallelogram bisect each other. Test both midpoints before drawing a conclusion. To find a missing endpoint, move from the known end to the midpoint and repeat exactly that move.",
  ["Reverse a mean","The segment starts at ~(-2,5)~ and its midpoint is ~(1,4)~. The change to the midpoint is ~(3,-1)~. Repeat this from ~(1,4)~ to reach ~(4,3)~."]);
ask("A common centre","A quadrilateral has A(−3, −2), B(3, −1), C(5, 5), D(−1, 4). Find the common midpoint of AC and BD, x then y.",diagonal,[-3,-2,6,1,2,6,0,0],[1,1.5],
  "Pair opposite vertices.","AC has coordinate sums 2 and 3. BD has exactly the same sums.","Both diagonals have midpoint ~(1,1.5)~.","ordered");
midpoint("Diagonal AC",-5,-3,5,5,0,1);
midpoint("Diagonal BD",2,-3,-2,5,0,1);
ask("A midpoint stays fixed","A segment has endpoints ~(-5,-3)~ and ~(5,5)~. The first moves two units left. What must happen to the second to keep the midpoint unchanged?",half,[-7,-3,7,5,1],"Move 2 right",
  "Keep both coordinate sums fixed.","The first x coordinate decreases by 2.","Increase the other x coordinate by 2 to restore the total.",["Move 2 right","Move 1 right","Move 2 left"]);
ask("A false parallelogram","A quadrilateral has A(0, 0), B(6, 0), C(8, 6), D(1, 6). Give the x coordinate of the midpoint of AC, then that of BD.",diagonal,[0,0,6,0,1,6,1,0],[4,3.5],
  "The two midway heights agree. Check the horizontal positions.","AC has midpoint ~(4,3)~. BD has midpoint ~(3.5,3)~.","The x coordinates differ by half a unit. The diagonals do not bisect each other.","ordered");
function endpoint(title:string,x:number,y:number,u:number,v:number,a:number,b:number){
  ask(title,"A segment has endpoint ~A"+point(x,y)+"~ and midpoint ~M"+point(u,v)+"~. Give the other endpoint B, x then y.",recover,[x,y,u,v,0],[a,b],
    "Repeat the move from A to M, starting this time at M.",
    "The change from A to M is ~"+point(u-x,v-y)+"~. Add that change to M to get ~B"+point(a,b)+"~.",
    "Checking the mean gives ~"+point((x+a)/2,(y+b)/2)+"~, as required.","ordered");
}
endpoint("Extend a route",2,3,7,4,12,5);
endpoint("Pass through zero",-4,7,1,-1,6,-9);
endpoint("A fractional centre",7,-5,1.5,-2.5,-4,0);
endpoint("Work south-west",5,6,-3,-2,-11,-10);
ask("Find the partner","Which endpoint pairs with ~(-6,7)~ to give the same midpoint as the segment from ~(1,2)~ to ~(7,-4)~? Enter x then y.",recover,[-6,7,4,-1,0],[14,-9],
  "Both pairs must have the same coordinate sums.","The required sums are 8 and −2. Subtract the known coordinates −6 and 7.","The other point is ~(14,-9)~. Both pairs have midpoint ~(4,-1)~.","ordered");

section("Exit · choose and check a method",reader,5,[46,47,48],"Estimate the location, calculate both means and use equal signed changes as a check.");
midpoint("Exit · crossed signs",-12,3,5,-8,-3.5,-2.5);
endpoint("Exit · a missing end",-8,-2,-1,3,6,8);
ask("Exit · moving one end","One endpoint of a segment moves 6 units west and 3 north. The other stays fixed. Give the changes in the x and y coordinates of the midpoint.",half,[-4,1,6,5,1],[-3,1.5],
  "Only one coordinate in each mean changes.","The x sum falls by 6 and the y sum rises by 3.","Halve these changes. The midpoint moves 3 west and 1.5 north.","ordered");

export const midpointSegment8Deck=assemble(lowerLessons[152],groups,cards,{model:half,seed:[-4,2,8,6,1]},{
  hook:"Two surveyors mark a meeting point. One halves the change and the other averages the coordinates. How can both methods agree?",
  objective:"Locate a midpoint by eye, by equal changes and by averaging. Reverse the process when an endpoint is missing.",
  success:"I can choose an efficient method for signed coordinates, explain a misplaced midpoint and test a claim about diagonals.",
  codes:"8Gp.02 · TWM.07 · TWM.08",
  homework:"Draw three different segments whose midpoint is (2, −1). Use one horizontal segment, one diagonal and one segment with fractional endpoints. Check by two methods and explain which method was quicker in each case.",
  examples,notes:[
    ["Midpoint","The point halfway along the segment, equally far from each end."],
    ["Coordinates","~M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)~."],
    ["Step","Halve each coordinate change and add it to the starting point."],
    ["Inverse","Double each midpoint coordinate and subtract the known endpoint coordinate."],
    ["Diagonals","In a parallelogram the two diagonals have a common midpoint."]
  ]
});
